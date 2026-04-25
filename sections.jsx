/* global React */
const { useState, useEffect, useMemo } = React;

// ── Helpers ───────────────────────────────────────────
const fmt = {
  inr(n) {
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(n % 10000000 ? 2 : 0)} Cr`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(n % 100000 ? 2 : 0)} L`;
    if (n >= 1000) return `₹${(n / 1000).toFixed(0)}K`;
    return `₹${n}`;
  },
  inrFull(n) {
    return `₹${n.toLocaleString('en-IN')}`;
  },
};

// ── Nav ───────────────────────────────────────────────
function Nav({ founder }) {
  return (
    <nav className="nav">
      <div className="nav-brand">
        <span className="dot">O</span>
        <span>Optiro AI</span>
        <span style={{ color: 'var(--ink-mute)', marginLeft: 6 }}>/ Partner Proposal</span>
      </div>
      <div className="nav-meta">CONFIDENTIAL · {founder}</div>
    </nav>
  );
}

// ── Hero ──────────────────────────────────────────────
function Hero({ founder }) {
  return (
    <section className="hero">
      <div className="hero-grid" />
      <div className="shell hero-content">
        <div className="eyebrow" style={{ marginBottom: 32 }}>
          PARTNER PROPOSAL · 2026 · {founder.toUpperCase()}
        </div>
        <h1 className="h-display">
          Build the marketing OS<br/>
          India's SMBs <em>actually</em> want.
        </h1>
        <p className="lede" style={{ marginTop: 32 }}>
          Optiro AI replaces a stack of marketing tools with one automation-first platform.
          We're raising <b style={{ color: 'var(--ink)' }}>₹8L</b> across two partners for a six-month sprint
          to thirty paying clients — and a recurring-revenue base that compounds from there.
        </p>
        <div className="hero-meta">
          <span><b>RAISE</b> · ₹8,00,000</span>
          <span><b>RUNWAY</b> · 6 months</span>
          <span><b>PARTNERS</b> · 2 × ₹4,00,000</span>
          <span><b>TARGET</b> · 30 clients in 90 days</span>
        </div>
      </div>
    </section>
  );
}

// ── Why partner ───────────────────────────────────────
function WhyPartner() {
  const reasons = [
    {
      n: '01',
      title: 'A live product, not a deck',
      desc: 'Optiroai.com is shipped. Funnels, CRM, WhatsApp, email, courses, automations — the platform earns revenue today. You join a working business, not an idea.',
    },
    {
      n: '02',
      title: 'Recurring revenue, by design',
      desc: 'Plans starting at ₹2,916/mo and scaling to ₹16,500/mo. Custom setup adds ₹1L upfront. Every closed client compounds the MRR base.',
    },
    {
      n: '03',
      title: 'A market that buys',
      desc: 'Indian SMBs already pay for ClickFunnels, GoHighLevel, TagMango. We undercut all three in INR with WhatsApp and Indian payments built in.',
    },
    {
      n: '04',
      title: 'Skin-in-the-game equity',
      desc: '22.5% each, 24-month vest, 3-month cliff. Salary scales with milestones, not with promises. The structure aligns us all to MRR.',
    },
  ];
  return (
    <section className="section">
      <div className="shell">
        <div className="sec-head">
          <span className="eyebrow">01 · The opportunity</span>
          <h2 className="h-section">Why <em>partner</em> with Optiro now.</h2>
          <p className="lede">Four reasons this is a different conversation than every other partner pitch in your inbox.</p>
        </div>
        <div className="grid-4">
          {reasons.map((r) => (
            <div key={r.n} className="why-card">
              <div className="why-num">{r.n}</div>
              <div className="why-title">{r.title}</div>
              <div className="why-desc">{r.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Investment plan ──────────────────────────────────
function Investment() {
  return (
    <section className="section">
      <div className="shell">
        <div className="sec-head">
          <span className="eyebrow">02 · Investment plan</span>
          <h2 className="h-section">₹8 Lakh <em>for</em> six months of runway.</h2>
          <p className="lede">Two partners contribute ₹4 Lakh each. Capital is allocated against a fixed deployment plan — no surprises, no scope creep.</p>
        </div>

        <div className="grid-3" style={{ marginBottom: 40 }}>
          <div className="card glow">
            <span className="card-corner tl"/><span className="card-corner tr"/>
            <span className="card-corner bl"/><span className="card-corner br"/>
            <div className="stat-label">Total raise</div>
            <div className="stat-value mono" style={{ marginTop: 12 }}>₹8<span className="unit">LAKH</span></div>
            <div className="stat-sub">Combined partner contribution</div>
          </div>
          <div className="card">
            <div className="stat-label">Per partner</div>
            <div className="stat-value mono" style={{ marginTop: 12 }}>₹4<span className="unit">LAKH</span></div>
            <div className="stat-sub">2 partners × ₹4,00,000</div>
          </div>
          <div className="card">
            <div className="stat-label">Runway</div>
            <div className="stat-value mono" style={{ marginTop: 12 }}>6<span className="unit">MONTHS</span></div>
            <div className="stat-sub">To break-even on MRR</div>
          </div>
        </div>

        <div style={{ marginBottom: 16 }} className="stat-label">USE OF FUNDS</div>
        <div className="use-of-funds">
          <div className="fund-cell">
            <div className="fund-pct">45<span style={{ color: 'var(--ink-mute)', fontSize: '0.5em' }}>%</span></div>
            <div className="fund-name">Hiring & team</div>
            <div className="fund-desc">Setup engineers, customer success, content. The hands that close and onboard our first 30 clients.</div>
          </div>
          <div className="fund-cell">
            <div className="fund-pct">35<span style={{ color: 'var(--ink-mute)', fontSize: '0.5em' }}>%</span></div>
            <div className="fund-name">Marketing & ads</div>
            <div className="fund-desc">Performance ads, funnels, content, founder-led outreach. Direct cost-per-acquisition we can model and tune.</div>
          </div>
          <div className="fund-cell">
            <div className="fund-pct">20<span style={{ color: 'var(--ink-mute)', fontSize: '0.5em' }}>%</span></div>
            <div className="fund-name">Operations</div>
            <div className="fund-desc">Tooling, infra, compliance, contingency. The unglamorous line items that keep the lights on.</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Equity donut ─────────────────────────────────────
function EquityDonut({ founder, partner1, partner2, splits }) {
  const data = [
    { name: founder, role: 'Founder', pct: splits.founder, color: 'var(--accent)' },
    { name: partner1, role: 'Partner 1', pct: splits.partner1, color: '#a78bfa' },
    { name: partner2, role: 'Partner 2', pct: splits.partner2, color: '#f472b6' },
  ];
  const total = data.reduce((s, d) => s + d.pct, 0) || 1;
  const R = 80, C = 2 * Math.PI * R;
  let acc = 0;
  return (
    <section className="section">
      <div className="shell">
        <div className="sec-head">
          <span className="eyebrow">03 · Equity structure</span>
          <h2 className="h-section">A clean cap table. <em>No drama.</em></h2>
          <p className="lede">Founder retains majority for product direction. Partners hold meaningful, equal stakes — both economically and in vote.</p>
        </div>
        <div className="equity-wrap">
          <div className="card" style={{ padding: 40 }}>
            <svg className="donut" viewBox="-100 -100 200 200" style={{ transform: 'rotate(-90deg)' }}>
              <circle r={R} fill="none" stroke="var(--line)" strokeWidth="22" />
              {data.map((d, i) => {
                const len = (d.pct / total) * C;
                const offset = (acc / total) * C;
                acc += d.pct;
                return (
                  <circle key={i} r={R} fill="none"
                    stroke={d.color} strokeWidth="22"
                    strokeDasharray={`${len} ${C - len}`}
                    strokeDashoffset={-offset}
                    style={{ filter: i === 0 ? 'drop-shadow(0 0 6px var(--accent-glow))' : 'none', transition: 'stroke-dasharray 0.6s ease' }}
                  />
                );
              })}
            </svg>
          </div>
          <div className="equity-list">
            {data.map((d, i) => (
              <div key={i} className="equity-row">
                <span className="equity-swatch" style={{ background: d.color }} />
                <div className="equity-name">
                  {d.name}
                  <small>{d.role}</small>
                </div>
                <span className="equity-pct">{d.pct.toFixed(1)}%</span>
              </div>
            ))}
            <div className="equity-row" style={{ borderTop: '1px solid var(--line-strong)', marginTop: 8, color: 'var(--ink-dim)' }}>
              <span style={{ width: 14 }} />
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase' }}>Total</div>
              <span className="equity-pct" style={{ color: 'var(--ink-dim)' }}>{total.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Vesting ──────────────────────────────────────────
function Vesting() {
  const W = 800, H = 220, PAD = { l: 48, r: 16, t: 24, b: 36 };
  const months = 24;
  const points = [];
  for (let m = 0; m <= months; m++) {
    let v;
    if (m < 3) v = 0;
    else v = (m / months) * 100;
    const x = PAD.l + ((W - PAD.l - PAD.r) * m) / months;
    const y = H - PAD.b - ((H - PAD.t - PAD.b) * v) / 100;
    points.push({ x, y, m, v });
  }
  const linePath = points.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L${points[points.length - 1].x},${H - PAD.b} L${points[0].x},${H - PAD.b} Z`;
  const cliffX = PAD.l + ((W - PAD.l - PAD.r) * 3) / months;

  return (
    <section className="section">
      <div className="shell">
        <div className="sec-head">
          <span className="eyebrow">04 · Vesting schedule</span>
          <h2 className="h-section">Earn it over <em>24 months.</em></h2>
          <p className="lede">A three-month cliff filters commitment. After that, equity vests monthly. Exit early — unvested shares return to the company. Fair to everyone who stays.</p>
        </div>

        <div className="vesting-chart">
          <svg className="vesting-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet">
            {[0, 25, 50, 75, 100].map((p) => {
              const y = H - PAD.b - ((H - PAD.t - PAD.b) * p) / 100;
              return (
                <g key={p}>
                  <line x1={PAD.l} x2={W - PAD.r} y1={y} y2={y} stroke="var(--line)" strokeDasharray="2 4"/>
                  <text x={PAD.l - 8} y={y + 3} textAnchor="end" fill="var(--ink-mute)" fontFamily="var(--font-mono)" fontSize="10">{p}%</text>
                </g>
              );
            })}
            {[0, 3, 6, 12, 18, 24].map((m) => {
              const x = PAD.l + ((W - PAD.l - PAD.r) * m) / months;
              return <text key={m} x={x} y={H - PAD.b + 18} textAnchor="middle" fill="var(--ink-mute)" fontFamily="var(--font-mono)" fontSize="10">M{m}</text>;
            })}
            <line className="vesting-cliff" x1={cliffX} x2={cliffX} y1={PAD.t} y2={H - PAD.b} />
            <text x={cliffX + 6} y={PAD.t + 12} fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.1em">CLIFF · M3</text>
            <path d={areaPath} className="vesting-area" />
            <path d={linePath} className="vesting-line" />
            <circle cx={points[points.length - 1].x} cy={points[points.length - 1].y} r="4" fill="var(--accent)" style={{ filter: 'drop-shadow(0 0 6px var(--accent-glow))' }} />
            <circle cx={cliffX} cy={H - PAD.b - ((H - PAD.t - PAD.b) * 12.5) / 100} r="3" fill="var(--accent)" />
          </svg>
        </div>

        <div className="grid-3" style={{ marginTop: 32 }}>
          <div className="card">
            <div className="stat-label">Cliff</div>
            <div className="stat-value mono" style={{ marginTop: 8, fontSize: 36 }}>3<span className="unit">MO</span></div>
            <div className="stat-sub">Exit before M3 — 0% equity. Period.</div>
          </div>
          <div className="card">
            <div className="stat-label">Total vest</div>
            <div className="stat-value mono" style={{ marginTop: 8, fontSize: 36 }}>24<span className="unit">MO</span></div>
            <div className="stat-sub">Linear monthly accrual after the cliff.</div>
          </div>
          <div className="card">
            <div className="stat-label">Reversion</div>
            <div className="stat-value mono" style={{ marginTop: 8, fontSize: 36 }}>100<span className="unit">%</span></div>
            <div className="stat-sub">Unvested shares return to the company on exit.</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Salary ladder ────────────────────────────────────
function Salary() {
  const tiers = [
    { mrr: '0–50K MRR', founder: '₹15K', partners: '₹10–15K', fill: 12 },
    { mrr: '50K–1L MRR', founder: '₹20K', partners: '₹15–20K', fill: 28 },
    { mrr: '1L–2L MRR', founder: '₹30–40K', partners: '₹25–30K', fill: 48 },
    { mrr: '2L–3L MRR', founder: '₹50K', partners: '₹35–45K', fill: 72 },
    { mrr: '3L+ MRR', founder: '₹70K+', partners: '₹50K+', fill: 100 },
  ];
  return (
    <section className="section">
      <div className="shell">
        <div className="sec-head">
          <span className="eyebrow">05 · Compensation</span>
          <h2 className="h-section">Pay scales with <em>MRR.</em></h2>
          <p className="lede">No theoretical salaries. As recurring revenue grows, so does what we pay ourselves. Each rung is locked to a milestone, not a calendar date.</p>
        </div>

        <div className="ladder">
          <div className="rung" style={{ background: 'transparent', padding: '14px 28px' }}>
            <div className="stat-label">TIER</div>
            <div className="stat-label">MILESTONE</div>
            <div className="stat-label">SCALE</div>
            <div className="stat-label" style={{ textAlign: 'right' }}>FOUNDER</div>
            <div className="stat-label" style={{ textAlign: 'right' }}>PARTNERS</div>
          </div>
          {tiers.map((t, i) => (
            <div key={i} className="rung">
              <div className="rung-idx">T{(i + 1).toString().padStart(2, '0')}</div>
              <div className="rung-tier"><b>{t.mrr.split(' ')[0]}</b> {t.mrr.split(' ').slice(1).join(' ')}</div>
              <div className="rung-bar"><div className="rung-bar-fill" style={{ width: `${t.fill}%` }} /></div>
              <div className="rung-pay" style={{ textAlign: 'right' }}>
                {t.founder}
                <small>monthly</small>
              </div>
              <div className="rung-pay" style={{ textAlign: 'right' }}>
                {t.partners}
                <small>each</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Incentives ───────────────────────────────────────
function Incentives() {
  return (
    <section className="section">
      <div className="shell">
        <div className="sec-head">
          <span className="eyebrow">06 · Performance incentives</span>
          <h2 className="h-section">Outperform. <em>Get paid for it.</em></h2>
          <p className="lede">Beyond salary, partners earn against the revenue they directly drive. Win the deal, win the upside.</p>
        </div>
        <div className="grid-2">
          <div className="incentive">
            <span className="incentive-role">Sales Partner</span>
            <div className="incentive-num">10<small>% setup fee</small></div>
            <div style={{ height: 1, background: 'var(--line)' }} />
            <div className="incentive-num">5<small>% recurring · 3 mo</small></div>
            <p className="incentive-detail">A clean override on every deal you close. Setup fee paid on signing; recurring share for the first three months of MRR. Predictable, transparent, deal-by-deal.</p>
          </div>
          <div className="incentive">
            <span className="incentive-role">Marketing Partner</span>
            <div className="incentive-num">CPL<small>· lead-based bonus</small></div>
            <div style={{ height: 1, background: 'var(--line)' }} />
            <div className="incentive-num">OR<small>· revenue share</small></div>
            <p className="incentive-detail">Pick the structure that fits the channel. Cost-per-lead bonuses on funnels and ads, or a recurring revenue share on attributable pipeline. Locked at the start of each quarter.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Roadmap ──────────────────────────────────────────
function Roadmap() {
  const milestones = [
    {
      m: 'Month 01 · Outreach',
      target: 10,
      title: 'Close the first 10 clients',
      desc: 'Founder-led calls, warm intros, and a focused offer. We sell what we already built — no new product to ship. Tight feedback loop on objections, pricing, onboarding.',
    },
    {
      m: 'Month 02 · Scale',
      target: 20,
      title: 'Layer in paid ads & funnels',
      desc: 'Performance marketing turns on once we have ICP-validated copy and 10 case studies. Standard-setup plan does the heavy lifting — low-touch, high-margin acquisition.',
    },
    {
      m: 'Month 03 · Compound',
      target: 30,
      title: 'Referrals & social proof',
      desc: 'Active customers refer adjacent SMBs in their network. Case studies and short-form video become the primary CAC channel. By M3 we are MRR-positive and self-funding.',
    },
  ];
  return (
    <section className="section">
      <div className="shell">
        <div className="sec-head">
          <span className="eyebrow">07 · 90-day plan</span>
          <h2 className="h-section">From <em>10</em> to <em>30</em> clients<br/>in three sharp moves.</h2>
          <p className="lede">A boring, executable 90 days. Each month has one job. The plan compounds: outreach feeds case studies, case studies feed ads, ads feed referrals.</p>
        </div>
        <div className="roadmap">
          {milestones.map((m, i) => (
            <div key={i} className="milestone">
              <div className="milestone-month">{m.m}</div>
              <div className="milestone-target mono">{m.target}<span className="unit">CLIENTS</span></div>
              <div className="milestone-title">{m.title}</div>
              <div className="milestone-desc">{m.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA ──────────────────────────────────────────────
function CTA({ founder }) {
  return (
    <section className="cta">
      <div className="shell">
        <span className="eyebrow">08 · Next step</span>
        <h2 className="h-section" style={{ marginTop: 24 }}>
          Let's build a <em>recurring-revenue</em><br/>business together.
        </h2>
        <p className="lede" style={{ margin: '24px auto 0' }}>
          If you've read this far, the structure either fits you or it doesn't. Either way — let's talk for thirty minutes and find out.
        </p>
        <div className="cta-actions">
          <a className="btn btn-primary" href="https://optiroai.com/book-demo">
            Book a 30-min call →
          </a>
          <a className="btn btn-secondary" href="https://optiroai.com">
            Visit optiroai.com
          </a>
        </div>

        <div className="contact-grid">
          <div className="contact-cell">
            <div className="stat-label">FOUNDER</div>
            <div className="contact-cell-val">{founder}</div>
          </div>
          <div className="contact-cell">
            <div className="stat-label">PHONE</div>
            <div className="contact-cell-val">+91 7222 888 338</div>
          </div>
          <div className="contact-cell">
            <div className="stat-label">WEB</div>
            <div className="contact-cell-val">optiroai.com</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Footer ───────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <span>© 2026 OPTIRO AI · CONFIDENTIAL PARTNER PROPOSAL</span>
      <span className="mono">REV. 04.2026</span>
    </footer>
  );
}

Object.assign(window, { Nav, Hero, WhyPartner, Investment, EquityDonut, Vesting, Salary, Incentives, Roadmap, CTA, Footer, fmt });
