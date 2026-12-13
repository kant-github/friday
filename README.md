# friday

A Turborepo with two apps:

- `apps/cli` — the Friday coding agent for the terminal
- `apps/web` — the Friday website

Install:

```bash
bun install
```

Run the website:

```bash
bun run dev
```

Run the CLI (it reads `apps/cli/.env`):

```bash
bun run cli
```

Check everything:

```bash
bun run lint
bun run typecheck
bun run build
```
