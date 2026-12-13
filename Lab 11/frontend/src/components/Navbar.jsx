export default function Navbar({
  currentUser,
  cartCount,
  onNavigate,
  onOpenCart,
  onLogout,
}) {
  return (
    <nav className="navbar navbar-expand-md sticky-top">
      <div className="container">
        <a
          className="brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          Quirk<span>box</span>
        </a>
        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <a
                className="nav-link"
                href="#home"
                onClick={() => onNavigate('home')}
              >
                Home
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link"
                href="#shop"
                onClick={() => onNavigate('home')}
              >
                Shop
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link"
                href="#story"
                onClick={() => onNavigate('home')}
              >
                Our story
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link"
                href="#reviews"
                onClick={() => onNavigate('home')}
              >
                Reviews
              </a>
            </li>
          </ul>
          <div className="d-flex align-items-center gap-2">
            {currentUser ? (
              <>
                <span className="small fw-semibold me-1">
                  Hi, {currentUser.name}
                </span>
                <button className="btn btn-line btn-sm" onClick={onLogout}>
                  Log out
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn btn-line btn-sm"
                  onClick={() => onNavigate('login')}
                >
                  Log in
                </button>
                <button
                  className="btn btn-ink btn-sm"
                  onClick={() => onNavigate('signup')}
                >
                  Sign up
                </button>
              </>
            )}
            <button className="btn btn-line btn-sm" onClick={onOpenCart}>
              Cart <span className="badge bg-dark">{cartCount}</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}