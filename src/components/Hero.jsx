import { ArrowRight, Sparkles } from 'lucide-react'

export default function Hero({ technologyCount }) {
  return (
    <section className="hero-section" id="home">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={14} /> YOUR CAREER, YOUR TOOLKIT</div>
          <h1>Build a stack that<br />builds <span className="gradient-text">your future.</span></h1>
          <p className="hero-description">Explore the tools behind great digital products. Pick your technologies, shape your ideal workflow, and create a developer stack that feels like yours.</p>
          <div className="hero-actions">
            <a href="#technologies" className="button button-gradient">Explore Technologies <ArrowRight size={17} /></a>
            <a href="#about" className="button button-outline">Learn More</a>
          </div>
          <div className="hero-proof">
            <div className="proof-avatars"><span>JS</span><span>⚛</span><span>TS</span><span>＋</span></div>
            <div><strong>{technologyCount}+ technologies</strong><small>Curated tools for modern builders</small></div>
          </div>
        </div>
        <div className="hero-art" aria-label="Illustration of a developer technology stack">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="hero-window">
            <div className="window-top"><span /><span /><span /><small>my-dev-stack.jsx</small></div>
            <div className="code-lines">
              <div><i>01</i><span className="code-purple">const</span> <b>myStack</b> = [</div>
              <div><i>02</i><span className="code-orange">  'React'</span>,</div>
              <div><i>03</i><span className="code-orange">  'Node.js'</span>,</div>
              <div><i>04</i><span className="code-orange">  'TypeScript'</span>,</div>
              <div><i>05</i><span className="code-orange">  'PostgreSQL'</span></div>
              <div><i>06</i>];</div>
              <div className="code-spacer"><i>07</i></div>
              <div><i>08</i><span className="code-purple">export default</span> myStack;</div>
            </div>
            <div className="window-status"><span className="status-dot" /> Stack compiled successfully <span>✓</span></div>
          </div>
          <div className="float-chip chip-react"><span className="mini-react">⚛</span> React</div>
          <div className="float-chip chip-ts"><span className="mini-ts">TS</span> TypeScript</div>
          <div className="float-chip chip-node"><span className="mini-node">⬡</span> Node.js</div>
          <div className="float-chip chip-db"><span className="mini-db">◈</span> Database</div>
          <div className="hero-art-caption"><span className="caption-line" /> A stack made for you</div>
        </div>
      </div>
      <div className="container hero-bottom"><span>BUILT FOR THE CURIOUS</span><span className="bottom-line" /><span>DESIGNED FOR WHAT'S NEXT</span></div>
    </section>
  )
}