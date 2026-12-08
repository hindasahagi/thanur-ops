const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization'
};

function isAuthorized(request, env) {
  if (!env.API_SECRET_TOKEN) return true;
  const auth = request.headers.get('Authorization') || '';
  return auth === 'Bearer ' + env.API_SECRET_TOKEN;
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestGet({ request, env }) {
  if (!isAuthorized(request, env)) {
    return new Response(JSON.stringify({ error: 'Unauthorized: Bearer Token tidak valid' }), {
      status: 401,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
    });
  }
  const url = new URL(request.url);
  const room = url.searchParams.get('room') || 'tanur-pusat-2026';

  // Prioritas 1: Cloudflare D1 Database (env.DB) jika terpasang
  if (env.DB) {
    try {
      await env.DB.prepare('CREATE TABLE IF NOT EXISTS app_state_rooms (room_id TEXT PRIMARY KEY, payload TEXT NOT NULL, revision INTEGER DEFAULT 1, updated_at INTEGER)').run();
      const row = await env.DB.prepare('SELECT payload FROM app_state_rooms WHERE room_id = ?').bind(room).first();
      if (row && row.payload) {
        return new Response(row.payload, { headers: { ...CORS_HEADERS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
      }
    } catch (e) {}
  }

  // Prioritas 2: Cloudflare KV Fallback (env.TANUR_KV)
  if (env.TANUR_KV) {
    const data = await env.TANUR_KV.get('state:' + room);
    return new Response(data || JSON.stringify({ state: null }), {
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
    });
  }

  return new Response(JSON.stringify({ error: 'Binding DB (D1) maupun TANUR_KV belum dipasang' }), {
    status: 500,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
  });
}

export async function onRequestPost({ request, env }) {
  if (!isAuthorized(request, env)) {
    return new Response(JSON.stringify({ error: 'Unauthorized: Bearer Token tidak valid' }), {
      status: 401,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
    });
  }
  const url = new URL(request.url);
  const room = url.searchParams.get('room') || 'tanur-pusat-2026';
  const incomingRaw = await request.text();
  const incoming = JSON.parse(incomingRaw);

  if (env.DB) {
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS app_state_rooms (room_id TEXT PRIMARY KEY, payload TEXT NOT NULL, revision INTEGER DEFAULT 1, updated_at INTEGER)').run();
    const existing = await env.DB.prepare('SELECT revision FROM app_state_rooms WHERE room_id = ?').bind(room).first();
    if (existing && (existing.revision || 0) > (incoming.revision || 0)) {
      return new Response(JSON.stringify({ error: 'Conflict: Server D1 memiliki revisi lebih baru', serverRevision: existing.revision }), {
        status: 409,
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
      });
    }
    await env.DB.prepare('INSERT INTO app_state_rooms (room_id, payload, revision, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(room_id) DO UPDATE SET payload=excluded.payload, revision=excluded.revision, updated_at=excluded.updated_at')
      .bind(room, incomingRaw, incoming.revision || 1, Date.now()).run();
  }

  if (env.TANUR_KV) {
    await env.TANUR_KV.put('state:' + room, incomingRaw);
  }

  if (!env.DB && !env.TANUR_KV) {
    return new Response(JSON.stringify({ error: 'Binding DB (D1) maupun TANUR_KV belum dipasang' }), {
      status: 500,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
    });
  }

  return new Response(JSON.stringify({ ok: true, storage: env.DB ? 'D1+KV' : 'KV', revision: incoming.revision, savedAt: Date.now() }), {
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
  });
}