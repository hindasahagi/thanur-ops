export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const room = url.searchParams.get('room') || 'tanur-pusat-2026';
  const data = await env.TANUR_KV.get('state:' + room);
  return new Response(data || JSON.stringify({ state: null }), { headers: { 'Content-Type': 'application/json' } });
}
export async function onRequestPost({ request, env }) {
  const url = new URL(request.url);
  const room = url.searchParams.get('room') || 'tanur-pusat-2026';
  const body = await request.text();
  await env.TANUR_KV.put('state:' + room, body);
  return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
}
