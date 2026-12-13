export const landingPage = (): string => {
  const year = new Date().getFullYear();
  const site = process.env.MAIL_SITE_URL?.trim() || 'https://zuhrbd.com';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>ZUHR API</title>
  <style>
    :root {
      --page: #f4f1ec;
      --card: #ffffff;
      --text: #1f1d1a;
      --muted: #6b665e;
      --line: #e6dfd3;
      --accent: #b08d57;
    }
    * { box-sizing: border-box; }
    html, body { height: 100%; margin: 0; }
    body {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: var(--page);
      color: var(--text);
      font-family: -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    }
    main {
      width: 100%;
      max-width: 520px;
      text-align: center;
    }
    .brand {
      margin: 0 0 28px 0;
      padding-left: 10px;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 34px;
      font-weight: bold;
      letter-spacing: 10px;
    }
    .card {
      background: var(--card);
      border: 1px solid var(--line);
      border-top: 3px solid var(--accent);
      border-radius: 10px;
      padding: 40px 32px;
      box-shadow: 0 10px 30px rgba(31, 29, 26, 0.06);
    }
    .status {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin: 0 0 20px 0;
      padding: 6px 14px;
      border: 1px solid var(--line);
      border-radius: 999px;
      font-size: 13px;
      color: var(--muted);
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #2e9e5b;
      animation: pulse 2s ease-in-out infinite;
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }
    h1 {
      margin: 0 0 12px 0;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 26px;
      line-height: 34px;
      font-weight: normal;
    }
    p {
      margin: 0 0 24px 0;
      font-size: 15px;
      line-height: 24px;
      color: var(--muted);
    }
    .divider {
      width: 48px;
      height: 2px;
      margin: 0 auto 24px auto;
      background: var(--accent);
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      justify-content: center;
    }
    .btn {
      display: inline-block;
      padding: 12px 26px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: bold;
      text-decoration: none;
      border: 1px solid var(--text);
    }
    .btn-primary { background: var(--text); color: #ffffff; }
    .btn-ghost { background: transparent; color: var(--text); }
    .btn:hover { opacity: 0.85; }
    footer {
      margin-top: 24px;
      font-size: 12px;
      color: var(--muted);
    }
  </style>
</head>
<body>
  <main>
    <div class="brand">ZUHR</div>
    <section class="card">
      <div class="status"><span class="dot"></span>API is online</div>
      <h1>Luxury attar, crafted for you</h1>
      <div class="divider"></div>
      <p>This is the ZUHR backend service. It powers the store, orders and accounts behind the scenes.</p>
      <div class="actions">
        <a class="btn btn-primary" href="${site}">Visit the store</a>
        <a class="btn btn-ghost" href="/api/v1/products?limit=12">API check</a>
      </div>
    </section>
    <footer>&copy; ${year} ZUHR. All rights reserved.</footer>
  </main>
</body>
</html>`;
};
