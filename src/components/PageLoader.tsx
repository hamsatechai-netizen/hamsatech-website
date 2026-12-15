import '../styles/PageLoader.css'

function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite" aria-label="Loading page">
      <div className="page-loader-badge" aria-hidden="true">
        <img
          src="/logo.png"
          alt=""
          width={96}
          height={96}
          decoding="async"
        />
      </div>
      <div className="page-loader-spinner" aria-hidden="true" />
      <p className="page-loader-text">Loading…</p>
    </div>
  )
}

export default PageLoader
