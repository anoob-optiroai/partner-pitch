/* global React, ReactDOM */
const { useEffect } = React;

const TWEAK_DEFAULTS = {
  "accent": "#22d3ee",
  "fontMode": "sans",
  "theme": "dark",
  "density": "regular",
  "founderName": "Anoob",
  "partner1Name": "Partner 01",
  "partner2Name": "Partner 02",
  "founderPct": 55,
  "partner1Pct": 22.5,
  "partner2Pct": 22.5
};

function hexToGlow(hex, alpha = 0.45) {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function App() {
  const [t, setT] = useTweaks(TWEAK_DEFAULTS);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = t.theme;
    root.dataset.density = t.density;
    root.style.setProperty('--accent', t.accent);
    root.style.setProperty('--accent-dim', hexToGlow(t.accent, 0.18));
    root.style.setProperty('--accent-glow', hexToGlow(t.accent, 0.45));
    if (t.fontMode === 'serif') {
      root.style.setProperty('--font-display', "'Instrument Serif', Georgia, serif");
    } else {
      root.style.setProperty('--font-display', "'Inter Tight', 'Inter', system-ui, sans-serif");
    }
  }, [t.theme, t.density, t.accent, t.fontMode]);

  const splits = {
    founder: Number(t.founderPct) || 0,
    partner1: Number(t.partner1Pct) || 0,
    partner2: Number(t.partner2Pct) || 0,
  };

  return (
    <>
      <Nav founder={t.founderName} />
      <Hero founder={t.founderName} />
      <WhyPartner />
      <Investment />
      <EquityDonut
        founder={t.founderName}
        partner1={t.partner1Name}
        partner2={t.partner2Name}
        splits={splits}
      />
      <Vesting />
      <Salary />
      <Incentives />
      <Roadmap />
      <CTA founder={t.founderName} />
      <Footer />

      <TweaksPanel title="Optiro Tweaks">
        <TweakSection label="Theme" />
        <TweakRadio label="Mode" value={t.theme} options={['dark', 'light']}
                    onChange={(v) => setT('theme', v)} />
        <TweakColor label="Accent" value={t.accent}
                    onChange={(v) => setT('accent', v)} />
        <TweakRadio label="Density" value={t.density} options={['compact', 'regular', 'spacious']}
                    onChange={(v) => setT('density', v)} />

        <TweakSection label="Typography" />
        <TweakRadio label="Headings" value={t.fontMode} options={['sans', 'serif']}
                    onChange={(v) => setT('fontMode', v)} />

        <TweakSection label="People" />
        <TweakText label="Founder" value={t.founderName}
                   onChange={(v) => setT('founderName', v)} />
        <TweakText label="Partner 1" value={t.partner1Name}
                   onChange={(v) => setT('partner1Name', v)} />
        <TweakText label="Partner 2" value={t.partner2Name}
                   onChange={(v) => setT('partner2Name', v)} />

        <TweakSection label="Equity split (%)" />
        <TweakSlider label="Founder" value={t.founderPct} min={40} max={80} step={0.5} unit="%"
                     onChange={(v) => setT('founderPct', v)} />
        <TweakSlider label="Partner 1" value={t.partner1Pct} min={5} max={30} step={0.5} unit="%"
                     onChange={(v) => setT('partner1Pct', v)} />
        <TweakSlider label="Partner 2" value={t.partner2Pct} min={5} max={30} step={0.5} unit="%"
                     onChange={(v) => setT('partner2Pct', v)} />
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
