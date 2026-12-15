import '../styles/AppSplash.css'

function AppSplash() {
  return (
    <div className="app-splash" role="status" aria-live="polite" aria-label="Loading application">
      <img
        className="app-splash-logo"
        src="/logo.png"
        alt="HamsaTech — AI with Empathy"
        width={140}
        height={140}
        decoding="async"
        fetchPriority="high"
      />
    </div>
  )
}

export default AppSplash
