# Reembolso2027

Calcula tu reembolso federal del IRS 2027 en segundos con deducción estándar, hijos, horas extras, EITC y calendario Ley PATH.

**Live Web App:** [https://reembolso2027.com/](https://reembolso2027.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://reembolso2027.com/mcp` (server card: `https://reembolso2027.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://reembolso2027.com/
