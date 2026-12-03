# Database package

This package owns the Prisma schema and exports the shared Prisma client.

1. Copy the root `.env.example` to `.env`.
2. Set `DATABASE_URL` to a reachable PostgreSQL database.
3. For local PostgreSQL, start the Compose service:

   ```sh
   bun run db:up
   ```

4. From the repository root, install packages and run the Prisma commands:

   ```sh
   bun install
   bun run db:generate
   bun run db:migrate
   ```

Use `bun run db:studio` to open Prisma Studio and `bun run db:down` to stop the local database.
