import { AuthShellProps } from "@/lib/types";

export function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

        .auth-root * { box-sizing: border-box; }
        .auth-root {
          font-family: 'DM Sans', sans-serif;
          display: grid;
          min-height: 100vh;
          grid-template-columns: 1fr;
        }
        @media (min-width: 1024px) {
          .auth-root { grid-template-columns: 1.25fr 0.75fr; }
        }

        /* LEFT PANEL */
        .panel-left {
          display: none;
          position: relative; overflow: hidden;
          background: #f8f9fc;
        }
        @media (min-width: 1024px) {
          .panel-left { display: flex; flex-direction: column; }
        }
        .bg-circle-1 {
          position: absolute; border-radius: 50%; pointer-events: none;
          width: 600px; height: 600px; top: -180px; right: -160px;
          background: radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 65%);
        }
        .bg-circle-2 {
          position: absolute; border-radius: 50%; pointer-events: none;
          width: 400px; height: 400px; bottom: -120px; left: -80px;
          background: radial-gradient(circle, rgba(217,119,6,0.08) 0%, transparent 65%);
        }
        .bg-dots {
          position: absolute; inset: 0; pointer-events: none;
          background-image: radial-gradient(circle, #1e3a8a18 1px, transparent 1px);
          background-size: 28px 28px;
        }
        .bg-stripe {
          position: absolute; pointer-events: none; top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(118deg, transparent 55%, rgba(37,99,235,0.03) 55%, rgba(37,99,235,0.03) 60%, transparent 60%);
        }

        .left-topbar {
          position: relative; z-index: 10;
          display: flex; align-items: center; justify-content: space-between;
          padding: 28px 44px 0;
        }
        .brand-logo { display: flex; align-items: center; gap: 10px; }
        .brand-icon {
          width: 34px; height: 34px; border-radius: 9px;
          background: linear-gradient(135deg, #1e3a8a, #2563eb);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 14px rgba(37,99,235,0.35);
        }
        .brand-name {
          font-family: 'Sora', sans-serif;
          font-size: 15px; font-weight: 700; color: #0f172a; letter-spacing: -0.02em;
        }
        .brand-badge {
          font-size: 10px; font-weight: 600;
          letter-spacing: 0.16em; text-transform: uppercase; color: #b45309;
          background: rgba(217,119,6,0.09); border: 1px solid rgba(217,119,6,0.2);
          padding: 3px 10px; border-radius: 100px;
        }

        .left-hero {
          position: relative; z-index: 10; flex: 1;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          padding: 32px 60px; gap: 0;
        }
        .illus-frame { position: relative; width: 360px; height: 260px; margin-bottom: 0; }
        .illus-backdrop {
          position: absolute; inset: 20px; border-radius: 24px;
          background: linear-gradient(145deg, rgba(37,99,235,0.06), rgba(37,99,235,0.02));
          border: 1px solid rgba(37,99,235,0.1);
          box-shadow: 0 8px 40px rgba(37,99,235,0.06);
        }
        .illus-frame img {
          position: absolute; width: 100%; height: 100%; object-fit: contain; z-index: 2;
          filter: drop-shadow(0 12px 32px rgba(30,58,138,0.15));
        }
        .hero-text {
          position: relative; text-align: center; margin-top: -8px;
          padding: 28px 32px 36px;
          background: rgba(248,249,252,0.85); backdrop-filter: blur(8px);
          border-radius: 20px; border: 1px solid rgba(30,58,138,0.07);
          box-shadow: 0 2px 20px rgba(30,58,138,0.05); max-width: 400px;
        }
        .hero-eyebrow {
          font-size: 10.5px; font-weight: 600;
          letter-spacing: 0.2em; text-transform: uppercase; color: #b45309;
          margin: 0 0 10px;
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        .hero-eyebrow::before, .hero-eyebrow::after {
          content: ''; display: block; height: 1px; width: 20px;
          background: currentColor; opacity: 0.5;
        }
        .hero-welcome {
          font-size: 12px; font-weight: 300;
          color: rgba(15,23,42,0.4); margin: 0 0 6px; letter-spacing: 0.04em;
        }
        .hero-title {
          font-family: 'Sora', sans-serif;
          font-size: clamp(2rem, 3.2vw, 2.8rem); font-weight: 800;
          color: #0f172a; line-height: 1.05; letter-spacing: -0.04em; margin: 0 0 14px;
        }
        .hero-title span {
          background: linear-gradient(135deg, #1e3a8a 10%, #3b82f6 90%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .hero-divider {
          width: 36px; height: 2.5px; border-radius: 2px;
          background: linear-gradient(90deg, #d97706, #fbbf24); margin: 0 auto 14px;
        }
        .hero-tagline {
          font-size: 13px; font-weight: 300;
          line-height: 1.75; color: rgba(15,23,42,0.45); margin: 0;
        }

        .left-stats {
          position: relative; z-index: 10;
          display: flex; align-items: center; justify-content: center;
          padding: 0 44px 32px;
        }
        .stat-item { flex: 1; text-align: center; padding: 16px 8px; }
        .stat-item + .stat-item { border-left: 1px solid rgba(15,23,42,0.08); }
        .stat-num {
          font-family: 'Sora', sans-serif;
          font-size: 22px; font-weight: 700; color: #1e3a8a; letter-spacing: -0.03em;
        }
        .stat-label {
          font-size: 11px; font-weight: 400;
          color: rgba(15,23,42,0.4); margin-top: 2px; letter-spacing: 0.02em;
        }

        /* RIGHT PANEL */
        .panel-right {
          display: flex; align-items: center; justify-content: center;
          padding: 2rem 1.5rem; position: relative; overflow: hidden;
          background: #07122b;
        }
        .right-bg-glow {
          position: absolute; pointer-events: none; border-radius: 50%;
          width: 500px; height: 500px; top: -200px; right: -200px;
          background: radial-gradient(circle, rgba(37,99,235,0.18) 0%, transparent 60%);
        }
        .right-bg-glow2 {
          position: absolute; pointer-events: none; border-radius: 50%;
          width: 400px; height: 400px; bottom: -180px; left: -150px;
          background: radial-gradient(circle, rgba(217,119,6,0.1) 0%, transparent 60%);
        }
        .right-grid {
          position: absolute; inset: 0; pointer-events: none;
          background-image: linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 36px 36px;
        }
        .auth-card {
          position: relative; z-index: 10;
          width: 100%; max-width: 400px; border-radius: 22px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
          padding: 2.5rem;
          box-shadow: 0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04) inset, 0 1px 0 rgba(255,255,255,0.1) inset;
        }
        .card-top-shine {
          position: absolute; top: 0; left: 15%; right: 15%; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(251,191,36,0.6), transparent);
          border-radius: 1px;
        }
        .card-header { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 2rem; }
        .card-icon {
          flex-shrink: 0; width: 44px; height: 44px; border-radius: 12px;
          background: linear-gradient(145deg, rgba(37,99,235,0.5), rgba(29,78,216,0.7));
          border: 1px solid rgba(255,255,255,0.12);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 6px 20px rgba(37,99,235,0.3);
        }
        .card-titles { flex: 1; }
        .card-title {
          font-family: 'Sora', sans-serif;
          font-size: 1.5rem; font-weight: 700; color: #f1f5f9;
          letter-spacing: -0.03em; margin: 0 0 4px;
        }
        .card-subtitle {
          font-size: 12.5px; font-weight: 300;
          color: rgba(241,245,249,0.4); line-height: 1.5; margin: 0;
        }
        .card-separator {
          height: 1px; margin-bottom: 1.75rem;
          background: linear-gradient(90deg, rgba(255,255,255,0.08), transparent);
        }
      `}</style>

      <div className="auth-root">
        <section className="panel-left">
          <div className="bg-circle-1" />
          <div className="bg-circle-2" />
          <div className="bg-dots" />
          <div className="bg-stripe" />

          <div className="left-topbar">
            <div className="brand-logo">
              <div className="brand-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                    stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="brand-name">Mis Pasantías</span>
            </div>
            <span className="brand-badge">Plataforma Institucional</span>
          </div>

          <div className="left-hero">
            <div className="illus-frame">
              <div className="illus-backdrop" />
              <img src="/image/concepto-pasantia.gif" alt="Concepto de pasantía" />
            </div>
            <div className="hero-text">
              <p className="hero-eyebrow">Porque nos importa tu futuro</p>
              <p className="hero-welcome">Bienvenido a</p>
              <h1 className="hero-title">Mis <span>Pasantías</span></h1>
              <div className="hero-divider" />
              <p className="hero-tagline">
                Aquí es donde comienzan tus primeros pasos<br />
                hacia tu carrera profesional.
              </p>
            </div>
          </div>

          <div className="left-stats">
            <div className="stat-item">
              <div className="stat-num">Esfuerzo</div>
              {/* <div className="stat-label">Espuerzo</div> */}
            </div>
            <div className="stat-item">
              <div className="stat-num">Responsabilidad</div>
              {/* <div className="stat-label">Empresas aliadas</div> */}
            </div>
            <div className="stat-item">
              <div className="stat-num">Honestidad</div>
              {/* <div className="stat-label">Tasa de colocación</div> */}
            </div>
          </div>

        </section>

        <section className="panel-right">
          <div className="right-bg-glow" />
          <div className="right-bg-glow2" />
          <div className="right-grid" />
          <div className="auth-card">
            <div className="card-top-shine" />
            <div className="card-header">
              <div className="card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                    stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="card-titles">
                <h2 className="card-title">{title}</h2>
                <p className="card-subtitle">{subtitle}</p>
              </div>
            </div>
            <div className="card-separator" />
            <div>{children}</div>
          </div>
        </section>
      </div>
    </>
  );
}