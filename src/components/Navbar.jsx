// src/components/Navbar.jsx
const Navbar = () => {
  return (
    <nav
      className="navbar navbar-dark shadow-sm mb-4 py-3"
      style={{ background: 'linear-gradient(135deg, #0b2e59 0%, #1656a3 100%)' }}
    >
      <div className="container d-flex justify-content-between align-items-center">
        <a className="navbar-brand d-flex align-items-center gap-2 m-0" href="#top">
          <span
            className="d-inline-flex align-items-center justify-content-center rounded-3 bg-white text-primary fw-bold"
            style={{ width: '36px', height: '36px', fontSize: '18px' }}
          >
            S
          </span>
          <div className="d-flex flex-column lh-1">
            <span className="fw-bold fs-5">Sistema de Matrícula</span>
            <small className="text-white-50" style={{ fontSize: '11px' }}>
              Portal Académico • SENATI
            </small>
          </div>
        </a>

        <button type="button" className="btn btn-outline-light btn-sm rounded-pill px-3 fw-semibold">
          Cerrar Sesión
        </button>
      </div>
    </nav>
  );
};

export default Navbar;