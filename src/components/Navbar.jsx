import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { usuario, perfil, signOut } = useAuth();
  const [busqueda, setBusqueda] = useState('');
  const navigate = useNavigate();

  const linkClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`;

  function buscarVideojuegos(e) {
    e.preventDefault();
    const termino = busqueda.trim();
    navigate(termino ? `/productos?buscar=${encodeURIComponent(termino)}` : '/productos');
    setBusqueda('');
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-light cl-navbar sticky-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/" aria-label="CLstore, inicio">
          <img src="/img/Logo.png" alt="" height="38" />
          <span>CLstore</span>
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Abrir menú de navegación"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mx-lg-auto mb-3 mb-lg-0">
            <li className="nav-item"><NavLink end className={linkClass} to="/">Inicio</NavLink></li>
            <li className="nav-item"><NavLink className={linkClass} to="/productos">Videojuegos</NavLink></li>
            <li className="nav-item"><NavLink className={linkClass} to="/ofertas">Ofertas</NavLink></li>
            <li className="nav-item"><NavLink className={linkClass} to="/contacto">Ayuda</NavLink></li>
            {usuario && (perfil?.tipo === 'Administrador' || perfil?.tipo === 'Vendedor') && (
              <li className="nav-item"><NavLink className={linkClass} to="/admin">Administración</NavLink></li>
            )}
          </ul>

          <div className="cl-navbar-actions">
            <form className="cl-nav-search" role="search" onSubmit={buscarVideojuegos}>
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
              <input
                type="search"
                aria-label="Buscar videojuegos"
                placeholder="Buscar juegos..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </form>

            <NavLink to="/carrito" className="cl-cart-link" aria-label="Ver carrito">
              <i className="fa-solid fa-bag-shopping" aria-hidden="true" />
              <span>Carrito</span>
            </NavLink>

            {!usuario ? (
              <NavLink to="/iniciar-sesion" className="btn btn-dark cl-account-btn">Iniciar sesión</NavLink>
            ) : (
              <div className="cl-user-actions">
                <span className="cl-user-greeting">{perfil?.nombre || perfil?.correo || 'Mi cuenta'}</span>
                <button type="button" className="btn btn-link cl-signout" onClick={signOut}>Salir</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
