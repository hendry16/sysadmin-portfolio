import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="space-y-4">
      {/* 1. Hero Section */}
      <section className="py-10 sm:py-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tn-card border border-tn-border text-xs font-mono text-tn-green mb-6">
          <span className="w-2 h-2 rounded-full bg-tn-green" />
          Available for Junior SysAdmin / IT Support
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
          Hendri <span className="text-tn-dim font-normal">—</span>{' '}
          <span className="text-tn-blue">Linux System Administrator</span>
        </h1>

        <p className="text-tn-muted text-base sm:text-lg max-w-2xl leading-relaxed mb-8">
          Membangun, mengamankan, dan mengotomatisasi server Linux. Terbiasa dengan lingkungan Ubuntu/Debian,
          Bash scripting, analisis log, serta konfigurasi jaringan dasar melalui praktik langsung di VPS dan VM lab.
        </p>

        <div className="flex flex-wrap gap-3 font-mono text-sm">
          <Link
            to="/blog"
            className="px-5 py-2.5 rounded-lg bg-tn-blue text-tn-bg font-semibold hover:opacity-90 transition-opacity"
          >
            Lihat Lab &amp; Blog
          </Link>
          <a
            href="https://github.com/username-kamu"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-lg bg-tn-card border border-tn-border text-tn-text hover:border-tn-blue transition-colors"
          >
            GitHub ↗
          </a>
        </div>
      </section>

      {/* 2. About & System Specs */}
      <section id="about" className="py-12 border-t border-tn-border/50">
        <h2 className="font-mono text-sm text-tn-purple mb-6 flex items-center gap-2">
          <span className="text-tn-green">$</span> whoami
        </h2>

        <div className="grid md:grid-cols-5 gap-6 items-start">
          <div className="md:col-span-3 space-y-4 text-tn-muted leading-relaxed">
            <p>
              Saya lulusan D3 Manajemen Informatika dengan latar belakang 8 tahun bekerja di industri
              manufaktur yang melatih kedisiplinan, ketekunan, dan ketelitian operasional.
            </p>
            <p>
              Saat ini saya fokus bertransisi ke bidang infrastruktur IT dengan memperdalam administrasi
              sistem Linux secara <em>hands-on</em>—mulai dari manajemen user dan permission, hardening SSH,
              firewall UFW, Docker, hingga otomasi pemantauan server dengan shell scripting.
            </p>
          </div>

          <div className="md:col-span-2 bg-tn-card border border-tn-border rounded-lg overflow-hidden font-mono text-xs sm:text-sm">
            <div className="px-4 py-2 bg-tn-bg/60 border-b border-tn-border flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#f7768e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#e0af68]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#9ece6a]" />
              <span className="ml-2 text-tn-dim text-xs">sysinfo.sh</span>
            </div>
            <div className="p-4 space-y-2 text-tn-text">
              <p><span className="text-tn-blue">OS</span>       : Ubuntu / Debian</p>
              <p><span className="text-tn-blue">Shell</span>    : Zsh / Bash</p>
              <p><span className="text-tn-blue">Editor</span>   : Neovim / Vim</p>
              <p><span className="text-tn-blue">Focus</span>    : SysAdmin, Security, Bash</p>
              <p><span className="text-tn-blue">Location</span> : Indonesia</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Skills */}
      <section id="skills" className="py-12 border-t border-tn-border/50">
        <h2 className="font-mono text-sm text-tn-purple mb-6 flex items-center gap-2">
          <span className="text-tn-green">$</span> ls -la /skills
        </h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-tn-card border border-tn-border rounded-lg p-5">
            <h3 className="font-mono text-tn-cyan text-sm font-semibold mb-3">01. OS &amp; Administration</h3>
            <p className="text-tn-muted text-sm leading-relaxed">
              Linux CLI, User &amp; Group Permissions, <code className="text-tn-text font-mono text-xs">systemd</code>,
              Service Management, dan Log Analysis (<code className="text-tn-text font-mono text-xs">journalctl</code>,{' '}
              <code className="text-tn-text font-mono text-xs">/var/log/</code>).
            </p>
          </div>
          <div className="bg-tn-card border border-tn-border rounded-lg p-5">
            <h3 className="font-mono text-tn-cyan text-sm font-semibold mb-3">02. Networking &amp; Security</h3>
            <p className="text-tn-muted text-sm leading-relaxed">
              SSH Hardening (key-based, non-root), UFW Subnet Firewall Rules, Virtual Network Namespaces,
              serta dasar DNS &amp; HTTP/HTTPS.
            </p>
          </div>
          <div className="bg-tn-card border border-tn-border rounded-lg p-5">
            <h3 className="font-mono text-tn-cyan text-sm font-semibold mb-3">03. Automation &amp; Text Processing</h3>
            <p className="text-tn-muted text-sm leading-relaxed">
              Bash Scripting, <code className="text-tn-text font-mono text-xs">awk</code>,{' '}
              <code className="text-tn-text font-mono text-xs">sed</code>,{' '}
              <code className="text-tn-text font-mono text-xs">grep</code>, piping &amp; redirection, serta Cron.
            </p>
          </div>
          <div className="bg-tn-card border border-tn-border rounded-lg p-5">
            <h3 className="font-mono text-tn-cyan text-sm font-semibold mb-3">04. Web &amp; Dev Tools</h3>
            <p className="text-tn-muted text-sm leading-relaxed">
              Nginx (static &amp; reverse proxy), Docker &amp; Docker Compose, Git, tmux, PostgreSQL/MariaDB, React &amp; Hapi.js.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Labs & Case Studies */}
      <section id="labs" className="py-12 border-t border-tn-border/50">
        <h2 className="font-mono text-sm text-tn-purple mb-6 flex items-center gap-2">
          <span className="text-tn-green">$</span> cat /var/log/projects.md
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          <article className="bg-tn-card border border-tn-border rounded-lg p-5 flex flex-col justify-between hover:border-tn-blue/80 transition-colors">
            <div>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px] mb-3">
                <span className="px-2 py-0.5 rounded bg-tn-bg text-tn-green">Bash</span>
                <span className="px-2 py-0.5 rounded bg-tn-bg text-tn-yellow">awk</span>
                <span className="px-2 py-0.5 rounded bg-tn-bg text-tn-blue">systemd</span>
              </div>
              <h3 className="text-white font-semibold mb-2">Automated Service &amp; RAM Monitor</h3>
              <p className="text-tn-muted text-sm leading-relaxed mb-4">
                Skrip Bash untuk memeriksa status layanan <code className="text-tn-text font-mono text-xs">nginx</code>,{' '}
                <code className="text-tn-text font-mono text-xs">mariadb</code>, dan{' '}
                <code className="text-tn-text font-mono text-xs">php-fpm</code> sekaligus menghitung persentase RAM tersedia.
              </p>
            </div>
            <div className="pt-3 border-t border-tn-border/60 font-mono text-xs flex items-center justify-between">
              <Link to="/blog" className="text-tn-blue hover:underline">Dokumentasi →</Link>
              <a href="https://github.com/username-kamu" target="_blank" rel="noopener noreferrer" className="text-tn-dim hover:text-tn-text">Source</a>
            </div>
          </article>

          <article className="bg-tn-card border border-tn-border rounded-lg p-5 flex flex-col justify-between hover:border-tn-blue/80 transition-colors">
            <div>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px] mb-3">
                <span className="px-2 py-0.5 rounded bg-tn-bg text-tn-green">SSH</span>
                <span className="px-2 py-0.5 rounded bg-tn-bg text-tn-yellow">UFW</span>
                <span className="px-2 py-0.5 rounded bg-tn-bg text-tn-purple">Security</span>
              </div>
              <h3 className="text-white font-semibold mb-2">Linux Server Hardening &amp; Firewall</h3>
              <p className="text-tn-muted text-sm leading-relaxed mb-4">
                Dokumentasi pengamanan server Ubuntu di VPS: menonaktifkan login root, SSH key-based, aturan UFW, dan audit log.
              </p>
            </div>
            <div className="pt-3 border-t border-tn-border/60 font-mono text-xs flex items-center justify-between">
              <Link to="/blog" className="text-tn-blue hover:underline">Dokumentasi →</Link>
              <a href="https://github.com/username-kamu" target="_blank" rel="noopener noreferrer" className="text-tn-dim hover:text-tn-text">Source</a>
            </div>
          </article>

          <article className="bg-tn-card border border-tn-border rounded-lg p-5 flex flex-col justify-between hover:border-tn-blue/80 transition-colors">
            <div>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px] mb-3">
                <span className="px-2 py-0.5 rounded bg-tn-bg text-tn-blue">Nginx</span>
                <span className="px-2 py-0.5 rounded bg-tn-bg text-tn-cyan">Docker</span>
                <span className="px-2 py-0.5 rounded bg-tn-bg text-tn-green">PostgreSQL</span>
              </div>
              <h3 className="text-white font-semibold mb-2">Full-Stack Blog &amp; Docker Compose</h3>
              <p className="text-tn-muted text-sm leading-relaxed mb-4">
                Deployment portfolio &amp; blog CRUD (React, Hapi.js, PostgreSQL) menggunakan Docker Compose dan Nginx reverse proxy.
              </p>
            </div>
            <div className="pt-3 border-t border-tn-border/60 font-mono text-xs flex items-center justify-between">
              <Link to="/blog" className="text-tn-blue hover:underline">Dokumentasi →</Link>
              <a href="https://github.com/username-kamu" target="_blank" rel="noopener noreferrer" className="text-tn-dim hover:text-tn-text">Source</a>
            </div>
          </article>
        </div>
      </section>

      {/* 5. Contact */}
      <section id="contact" className="py-12 border-t border-tn-border/50">
        <h2 className="font-mono text-sm text-tn-purple mb-4 flex items-center gap-2">
          <span className="text-tn-green">$</span> uptime --contact
        </h2>
        <p className="text-tn-muted text-sm sm:text-base max-w-xl mb-6">
          Tertarik berdiskusi mengenai posisi Junior Linux System Administrator, IT Support, atau kolaborasi lab?
          Silakan hubungi saya melalui tautan di bawah ini.
        </p>
        <div className="flex flex-wrap gap-4 font-mono text-sm">
          <a
            href="mailto:emailkamu@example.com"
            className="px-4 py-2 rounded bg-tn-card border border-tn-border hover:border-tn-green text-tn-text transition-colors"
          >
            emailkamu@example.com
          </a>
          <a
            href="https://linkedin.com/in/username-kamu"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded bg-tn-card border border-tn-border hover:border-tn-blue text-tn-text transition-colors"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/username-kamu"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded bg-tn-card border border-tn-border hover:border-tn-purple text-tn-text transition-colors"
          >
            GitHub ↗
          </a>
        </div>
      </section>
    </div>
  );
}
