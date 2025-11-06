This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Working Instrumentation

Run the development server:

```bash
pnpm install
pnpm dev
```

1. Open [http://localhost:3000](http://localhost:3000) with your browser.

1. Open [http://localhost:9464](http://localhost:9464) with your browser to see the collected metrics.

1. Note that `http_server_duration` metrics are collected.

## Missing Next.js Instrumentation

Run the development server with the integrated Next.js server:

```bash
npx next dev
```

1. Open [http://localhost:3000](http://localhost:3000) with your browser.

1. Open [http://localhost:9464](http://localhost:9464) with your browser to see the collected metrics.

1. Note that `http_server_duration` metrics are not collected.
