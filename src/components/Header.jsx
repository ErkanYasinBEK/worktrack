function Header() {
  return (
    <header>
      <nav className="navbar bg-white border-bottom">
        <div className="container py-2">
          <a
            className="navbar-brand d-flex align-items-center gap-2 m-0"
            href="/"
          >
            <span className="brand-icon">
              <i className="bi bi-check2-square"></i>
            </span>

            <span>
              <span className="fw-bold text-dark">Work</span>
              <span className="fw-bold text-primary">Track</span>
            </span>
          </a>

          <span className="badge rounded-pill text-bg-light border text-secondary px-3 py-2">
            Staj Görev Takip
          </span>
        </div>
      </nav>
    </header>
  );
}

export default Header;