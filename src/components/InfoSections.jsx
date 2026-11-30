import { ArrowUpRight, Github, Linkedin, Twitter, Code2, Layers, Rocket, ShieldCheck } from 'lucide-react'

export function ProjectSection() {
  return (
    <section className="project-section section-space" id="projects">
      <div className="container project-card">
        <div className="project-copy"><span className="section-kicker">FROM IDEAS TO IMPACT</span><h2>Your next project<br />starts with <span className="gradient-text">the right tools.</span></h2><p>A thoughtful technology stack helps you move from a rough idea to a polished product. Start small, keep learning, and choose tools that solve real problems.</p><a className="text-link" href="#technologies">Explore the collection <ArrowUpRight size={16} /></a></div>
        <div className="project-visual"><div className="project-orbit orbit-a" /><div className="project-orbit orbit-b" /><div className="project-center"><Code2 size={36} /></div><div className="project-node node-a"><Layers size={20} /><span>Build</span></div><div className="project-node node-b"><Rocket size={20} /><span>Launch</span></div><div className="project-node node-c"><ShieldCheck size={20} /><span>Scale</span></div></div>
      </div>
    </section>
  )
}

export function AboutSection() {
  const items = [
    ['Curated choices', 'A focused collection of useful tools across the modern development workflow.', Layers],
    ['Build with clarity', 'Understand each technology before adding it to your personal stack.', Code2],
    ['Made to explore', 'Filter, compare, and experiment as your skills and projects grow.', Rocket],
  ]
  return (
    <section className="about-section section-space" id="about">
      <div className="container">
        <div className="center-heading"><span className="section-kicker">WHY DEV STACK</span><h2>Less guesswork.<br /><span className="gradient-text">More building.</span></h2><p>Dev Stack is a simple space to explore the tools that make modern development possible.</p></div>
        <div className="value-grid">{items.map(([title, description, Icon]) => <article className="value-card" key={title}><span className="value-icon"><Icon size={20} /></span><h3>{title}</h3><p>{description}</p></article>)}</div>
      </div>
    </section>
  )
} 

export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-block"><a className="brand brand-footer" href="#home"><span className="brand-mark"><Code2 size={20} /></span><span className="brand-name">Dev <span>Stack</span></span></a><p>A little clarity for your next big build. Discover the tools, shape your stack, and make something meaningful.</p><div className="social-links"><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter"><Twitter size={17} /></a><a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a></div></div>
          <div className="footer-links"><div><h4>PRODUCT</h4><a href="#technologies">Technologies</a><a href="#projects">Projects</a><a href="#about">Features</a></div><div><h4>COMPANY</h4><a href="#about">About us</a><a href="#contact">Contact</a><a href="#home">Our story</a></div><div><h4>LEGAL</h4><a href="#contact">Privacy policy</a><a href="#contact">Terms of use</a><a href="#contact">Guidelines</a></div></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Dev Stack. Built for curious minds.</span><div><a href="#contact">Privacy</a><a href="#contact">Terms</a><span className="footer-made">Made with curiosity <span>✦</span></span></div></div>
      </div>
    </footer>
  )
}