import { CONTACT_EMAIL } from '../data/content';

export function downloadProfile() {
    const profileHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Freelance Web Developer Profile — DevStudio</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a; max-width: 800px; margin: 40px auto; padding: 0 24px; line-height: 1.6; }
    header { border-bottom: 2px solid #4f46e5; padding-bottom: 16px; margin-bottom: 24px; }
    h1 { margin: 0; font-size: 28px; color: #0f172a; }
    .subtitle { color: #4f46e5; font-weight: 600; margin-top: 4px; }
    .meta { font-size: 14px; color: #475569; margin-top: 8px; }
    h2 { font-size: 18px; color: #1e293b; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; margin-top: 28px; }
    ul { padding-left: 20px; }
    li { margin-bottom: 6px; }
    .tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
    .tag { background: #f1f5f9; border: 1px solid #cbd5e1; padding: 4px 10px; border-radius: 999px; font-size: 13px; }
  </style>
</head>
<body>
  <header>
    <h1>Independent Freelance Web Developer</h1>
    <div class="subtitle">Full-Stack Web Development • UI/UX Design • Custom Digital Solutions</div>
    <div class="meta">Email: ${CONTACT_EMAIL} | Available for Freelance & Contract Projects</div>
  </header>
  <section>
    <h2>Overview</h2>
    <p>Independent freelance web developer providing end-to-end website design and full-stack development solutions for businesses, startups, entrepreneurs, and individuals. Focused on building fast, scalable, and conversion-oriented digital products tailored to each client's goals.</p>
  </section>
  <section>
    <h2>Core Services</h2>
    <ul>
      <li><strong>Business Website Development:</strong> Corporate sites, service websites, and high-converting landing pages.</li>
      <li><strong>E-commerce Development:</strong> Custom online stores, cart & checkout flows, payment gateway integration, order management.</li>
      <li><strong>Full-Stack Web Applications:</strong> Custom apps with Node.js backends, PostgreSQL/Supabase databases, and authentication.</li>
      <li><strong>Dashboard & Admin Panels:</strong> Analytics, customer & inventory management, and role-based access control.</li>
      <li><strong>UI/UX & Website Redesign:</strong> Modern responsive interfaces and user experience optimization.</li>
      <li><strong>Maintenance & Support:</strong> Ongoing updates, performance tuning, security patches, and technical care.</li>
    </ul>
  </section>
  <section>
    <h2>Technology Stack</h2>
    <div class="tags">
      <span class="tag">TypeScript</span><span class="tag">React</span><span class="tag">Next.js</span>
      <span class="tag">Tailwind CSS</span><span class="tag">Framer Motion</span><span class="tag">Node.js</span>
      <span class="tag">PostgreSQL</span><span class="tag">Supabase</span><span class="tag">Auth.js</span>
      <span class="tag">Git & GitHub</span><span class="tag">Vercel</span><span class="tag">Payment Gateways</span>
    </div>
  </section>
  <section>
    <h2>Development Process</h2>
    <p>1. Discovery &rarr; 2. Planning &rarr; 3. Design &rarr; 4. Development &rarr; 5. Testing &rarr; 6. Launch & Handover</p>
  </section>
</body>
</html>`;

    const blob = new Blob([profileHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Freelance-Web-Developer-Profile.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    
  };
