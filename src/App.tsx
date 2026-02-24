import './App.css'

function App() {
  return (
    <div className="lightningx">
      {/* Lightning flash overlay */}
      <div className="lightning-flash" aria-hidden="true" />
      <div className="lightning-flash lightning-flash--alt" aria-hidden="true" />

      {/* Storm background */}
      <div className="storm-bg">
        <div className="storm-gradient" />
        <div className="storm-noise" />
      </div>

      {/* Navigation */}
      <nav className="nav">
        <div className="nav__logo">
          <span className="logo-text">Lightning<span className="logo-text--accent">X</span></span>
          <span className="ticker">$LTX</span>
        </div>
        <div className="nav__links">
          <a href="#manifesto">Manifesto</a>
          <a href="#roadmap">Strike Phases</a>
          <a href="#community">Community</a>
        </div>
      </nav>

      {/* Hero */}
      <header className="hero">
        <img src="/image.png" alt="LightningX" className="hero__main-image" />
        <div className="hero__logo-container">
          <div className="logo-glow" />
          <svg className="hero__lightning" viewBox="0 0 24 24" fill="url(#lightningGrad)" aria-hidden="true">
            <defs>
              <linearGradient id="lightningGrad" x1="3" y1="2" x2="21" y2="22">
                <stop stopColor="#00d4ff" />
                <stop offset="1" stopColor="#7df9ff" />
              </linearGradient>
            </defs>
            <path d="M13 2L3 14h8l-2 8 10-12h-8l2-8z" />
          </svg>
          <h1 className="hero__logo">
            Lightning<span className="hero__logo--accent">X</span>
          </h1>
          <p className="hero__ticker">$LTX</p>
        </div>
        <p className="hero__tagline">Unleash the Voltage</p>
        <p className="hero__subtagline">Strike the Chain. Electrify the Future.</p>
        <div className="hero__cta">
          <a href="https://jup.ag/swap/SOL-6CPapnggUbTZxi5GEVPzb48k2xwtmi1vWyFoSdXFpump" target="_blank" rel="noopener noreferrer" className="btn btn--primary">
            <span className="btn__glow" />
            Buy $LTX
          </a>
          <a href="#manifesto" className="btn btn--secondary">
            <span className="btn__glow" />
            Enter the Storm
          </a>
          <a href="https://x.com/LightningX_Real" target="_blank" rel="noopener noreferrer" className="btn btn--secondary">
            <span className="btn__glow" />
            Twitter
          </a>
          <a href="https://dexscreener.com/solana/6CPapnggUbTZxi5GEVPzb48k2xwtmi1vWyFoSdXFpump" target="_blank" rel="noopener noreferrer" className="btn btn--secondary">
            <span className="btn__glow" />
            Chart
          </a>
        </div>
      </header>

      {/* Manifesto */}
      <section id="manifesto" className="section section--manifesto">
        <h2 className="section__title">
          <span className="section__title-line" />
          The Manifesto
        </h2>
        <div className="manifesto">
          <p className="manifesto__lead">
            In the storm, there is no hesitation. Only <em>speed</em>. Only <em>power</em>.
          </p>
          <div className="manifesto__content">
            <p>
              LightningX was forged in the chaos of the chain—where milliseconds decide fate and voltage defines victory. 
              We reject the slow. We reject the weak. We are the bolt that splits the sky.
            </p>
            <p>
              Every transaction is a strike. Every holder carries the charge. This isn't just a token—it's raw energy 
              captured in code, ready to electrify the future of decentralized finance.
            </p>
            <p className="manifesto__closing">
              <strong>Strike fast. Hold the line. Unleash the voltage.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Roadmap - Strike Phases */}
      <section id="roadmap" className="section section--roadmap">
        <h2 className="section__title">
          <span className="section__title-line" />
          Strike Phases
        </h2>
        <div className="roadmap">
          <div className="roadmap__phase">
            <div className="roadmap__phase-marker" />
            <div className="roadmap__phase-content">
              <span className="roadmap__phase-label">Phase 1</span>
              <h3>Genesis Strike</h3>
              <p>Launch, DEX listing, community building. The storm begins.</p>
            </div>
          </div>
          <div className="roadmap__phase">
            <div className="roadmap__phase-marker" />
            <div className="roadmap__phase-content">
              <span className="roadmap__phase-label">Phase 2</span>
              <h3>Voltage Surge</h3>
              <p>CEX listings, partnerships, marketing blitz. Lightning spreads.</p>
            </div>
          </div>
          <div className="roadmap__phase">
            <div className="roadmap__phase-marker" />
            <div className="roadmap__phase-content">
              <span className="roadmap__phase-label">Phase 3</span>
              <h3>Chain Storm</h3>
              <p>Cross-chain expansion, staking, utilities. The storm goes global.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Community */}
      <section id="community" className="section section--community">
        <h2 className="section__title">
          <span className="section__title-line" />
          Join the Storm
        </h2>
        <p className="community__lead">Connect with thousands of holders. Ride the lightning together.</p>
        <div className="community__links">
          <a href="https://x.com/LightningX_Real" target="_blank" rel="noopener noreferrer" className="community-link">
            <span className="community-link__icon">𝕏</span>
            Twitter / X
          </a>
          <a href="#" className="community-link">
            <span className="community-link__icon">◇</span>
            Telegram
          </a>
          <a href="#" className="community-link">
            <span className="community-link__icon">◆</span>
            Discord
          </a>
        </div>
      </section>

    </div>
  )
}

export default App
