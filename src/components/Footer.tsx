import { Link } from 'react-router-dom'
import '../styles/Footer.css'

function Footer() {
  return <footer className="site-footer">
    <div className="container site-footer-content">
      <div className="site-footer-brand">
        <img src="/logo.png" alt="HamsaTech — AI with Empathy" width="82" height="82" />
        <h3>HamsaTech</h3>
        <p>AI with Empathy—building practical capability and accountable AI with people at the centre.</p>
      </div>
      <div className="site-footer-column"><h4>Our work</h4><ul><li><Link to="/ai-labs">AI Labs</Link></li><li><Link to="/ai-governance">AI Governance Consulting</Link></li><li><Link to="/products">Products</Link></li><li><Link to="/insights">Insights</Link></li></ul></div>
      <div className="site-footer-column"><h4>Company</h4><ul><li><Link to="/about">About</Link></li><li><Link to="/contact">Contact</Link></li><li><a href="mailto:contact@hamsatech.ai">contact@hamsatech.ai</a></li></ul></div>
    </div>
    <div className="site-footer-bottom"><p>&copy; {new Date().getFullYear()} HamsaTech. All rights reserved.</p></div>
  </footer>
}
export default Footer
