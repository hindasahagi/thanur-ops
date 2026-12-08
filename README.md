# Tanur Ops

Production: https://tanur-ops.pages.dev/

## Cloudflare Pages deployment

- Project and production branch: `tanur-ops`, `main`.
- Static output: `dist` (configured in `wrangler.toml`).
- Pages Function: `functions/api/state.js`, serving `/api/state`.
- `TANUR_KV` binds to the existing namespace in the Tanur Cloudflare account. Do not replace its ID with a placeholder or create a new namespace when updating this deployment.
- After editing `index.html`, copy it to `dist/index.html` before committing.

Deploy from the repository root with an authenticated Wrangler CLI:

```sh
npx wrangler pages deploy dist --project-name=tanur-ops --branch=main
```

After deployment, `GET /api/state?room=tanur-pusat-2026` must return JSON. `{"state":null}` means the room has no saved cloud data; it is not a deployment failure.

Deployment configuration does not provide server authentication or conflict protection; these still require separate implementation.
