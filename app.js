const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <meta charset="utf-8">
        <title>DevOps Project</title>
        <style>
          body { margin: 0; height: 100vh; display: flex; justify-content: center; align-items: center;
                 font-family: Arial, sans-serif; background: #ef7c2b; color: white; text-align: center; }
          .card { background: #15e57a; padding: 40px 60px; border-radius: 16px; }
          h1 { color: #38bdf8; }
          .badge { background: #22c55e; color: #f2ecec; padding: 8px 16px; border-radius: 20px; }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>🚀 My DevOps CI/CD Project</h1>
          <p>GitHub Actions → Docker → Kubernetes → AWS EC2</p>
          <p class="badge">✅ Deployed automatically</p>
        </div>
      </body>
    </html>
  `);
});

app.listen(3000, () => console.log('App running on port 3000'));