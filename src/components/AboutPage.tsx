import SEO from './SEO'
import '../styles/Company.css'

function AboutPage() {
  return <div className="company-page">
    <SEO title="About Anita Ayyagari and HamsaTech" description="Meet HamsaTech founder Anita Ayyagari and learn why HamsaTech is building useful, responsible and deeply human AI." path="/about" />
    <section className="company-hero inner">
      <p className="company-kicker">About HamsaTech</p>
      <h1>Useful AI should also be deeply human.</h1>
      <p className="company-lede">“AI with Empathy” is our commitment to build capability, confidence and accountability—not technology for its own sake.</p>
    </section>
    <section className="company-section founder-profile">
      <div className="founder-photo-wrap"><img className="founder-photo" src="/anita-ayyagari.jpg" alt="Anita Ayyagari, founder of HamsaTech" /></div>
      <div>
        <p className="company-kicker">Founder</p>
        <h2>Anita Ayyagari</h2>
        <p>Anita is an enterprise data and AI governance leader with 17 years of experience, including work at Salesforce and Informatica. Her responsible-AI PhD research explores how AI can be governed with both rigour and humanity.</p>
        <p>She founded HamsaTech to close two connected gaps: helping people participate confidently in the AI era, and helping organisations use AI responsibly.</p>
        <a className="company-button" href="https://anita-portfolio.hamsatech.ai/" target="_blank" rel="noreferrer">View Anita’s portfolio <span aria-hidden="true">↗</span></a>
      </div>
    </section>
    <section className="company-section pale">
      <p className="company-kicker">Our mission</p><h2>AI progress people can trust.</h2>
      <div className="company-grid three"><article><h3>Empathy</h3><p>Start with people, their context and the outcomes that matter to them.</p></article><article><h3>Agency</h3><p>Give learners and teams the understanding to make informed choices.</p></article><article><h3>Accountability</h3><p>Make responsible practice visible through clear ownership and evidence.</p></article></div>
    </section>
  </div>
}
export default AboutPage
