import { Link } from 'react-router-dom';
import '../styles/pages/Footer.css';

export default function Footer() {
  return (
    <footer className="cl-footer mt-auto">
      {/* 1. Barra superior de confianza y beneficios */}
      <div className="footer-trust-bar">
        <div className="container">
          <div className="row g-3 text-center text-md-start">
            <div className="col-12 col-md-4 d-flex align-items-center justify-content-center justify-content-md-start gap-3">
              <div className="trust-icon">
                <i className="fa-solid fa-truck-fast" aria-hidden="true"></i>
              </div>
              <div>
                <h6 className="mb-0 text-white fw-bold">Despachos a todo Chile</h6>
                <small className="text-slate-400">Envíos rápidos y seguimiento en línea</small>
              </div>
            </div>

            <div className="col-12 col-md-4 d-flex align-items-center justify-content-center justify-content-md-start gap-3">
              <div className="trust-icon">
                <i className="fa-solid fa-shield-halved" aria-hidden="true"></i>
              </div>
              <div>
                <h6 className="mb-0 text-white fw-bold">Compra 100% Segura</h6>
                <small className="text-slate-400">Garantía legal y respaldo en cada orden</small>
              </div>
            </div>

            <div className="col-12 col-md-4 d-flex align-items-center justify-content-center justify-content-md-start gap-3">
              <div className="trust-icon">
                <i className="fa-solid fa-headset" aria-hidden="true"></i>
              </div>
              <div>
                <h6 className="mb-0 text-white fw-bold">Soporte Especializado</h6>
                <small className="text-slate-400">Atención personalizada pre y postventa</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Cuerpo principal en 4 columnas */}
      <div className="footer-main">
        <div className="container">
          <div className="row g-4">
            {/* Columna 1: Identidad de marca */}
            <div className="col-12 col-lg-4 pe-lg-5">
              <Link to="/" className="footer-brand d-inline-flex align-items-center gap-2 mb-3">
                <span className="brand-badge">CL</span>
                <span className="fw-bold fs-4 text-white">CLstore</span>
              </Link>
              <p className="footer-desc mb-4">
                Tu tienda online de confianza en Chile. Encuentra productos seleccionados con despacho rápido, precios transparentes y atención dedicada.
              </p>
              <div className="footer-socials d-flex gap-2">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="social-btn">
                  <i className="fa-brands fa-instagram" aria-hidden="true"></i>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="social-btn">
                  <i className="fa-brands fa-facebook-f" aria-hidden="true"></i>
                </a>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer" aria-label="TikTok" className="social-btn">
                  <i className="fa-brands fa-tiktok" aria-hidden="true"></i>
                </a>
                <a href="https://wa.me/56900000000" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="social-btn">
                  <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
                </a>
              </div>
            </div>

            {/* Columna 2: Navegación de Tienda */}
            <div className="col-6 col-md-4 col-lg-2">
              <h6 className="footer-heading">Tienda</h6>
              <ul className="footer-links list-unstyled mb-0">
                <li><Link to="/">Inicio</Link></li>
                <li><Link to="/productos">Productos</Link></li>
                <li><Link to="/ofertas">Ofertas</Link></li>
                <li><Link to="/blogs">Blog</Link></li>
                <li><Link to="/nosotros">Nosotros</Link></li>
              </ul>
            </div>

            {/* Columna 3: Ayuda y Cuenta */}
            <div className="col-6 col-md-4 col-lg-3">
              <h6 className="footer-heading">Servicio al Cliente</h6>
              <ul className="footer-links list-unstyled mb-0">
                <li><Link to="/contacto">Contacto</Link></li>
                <li><Link to="/carrito">Mi Carrito</Link></li>
                <li><Link to="/login">Iniciar Sesión</Link></li>
                <li><Link to="/registro">Crear Cuenta</Link></li>
                <li><Link to="/nosotros">Garantía y Despachos</Link></li>
              </ul>
            </div>

            {/* Columna 4: Datos de contacto y horarios */}
            <div className="col-12 col-md-4 col-lg-3">
              <h6 className="footer-heading">Información</h6>
              <ul className="footer-contact list-unstyled mb-0">
                <li>
                  <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                  <span>Santiago, Región Metropolitana, Chile</span>
                </li>
                <li>
                  <i className="fa-solid fa-envelope" aria-hidden="true"></i>
                  <a href="mailto:contacto@clstore.cl">contacto@clstore.cl</a>
                </li>
                <li>
                  <i className="fa-solid fa-phone" aria-hidden="true"></i>
                  <a href="tel:+56223456789">+56 2 2345 6789</a>
                </li>
                <li>
                  <i className="fa-regular fa-clock" aria-hidden="true"></i>
                  <span>Lun - Vie: 09:00 a 18:30 hrs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Barra inferior: Copyright y Medios de Pago */}
      <div className="footer-bottom">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <p className="mb-0 small text-slate-400">
            © 2026 CLstore. Todos los derechos reservados.
          </p>

          <div className="payment-methods d-flex align-items-center gap-2 flex-wrap justify-content-center">
            <span className="small text-slate-400 me-1">Medios de pago:</span>
            <span className="payment-badge">
              <i className="fa-regular fa-credit-card me-1" aria-hidden="true"></i>Webpay
            </span>
            <span className="payment-badge">
              <i className="fa-brands fa-cc-visa me-1" aria-hidden="true"></i>Visa
            </span>
            <span className="payment-badge">
              <i className="fa-brands fa-cc-mastercard me-1" aria-hidden="true"></i>Mastercard
            </span>
            <span className="payment-badge">
              <i className="fa-solid fa-building-columns me-1" aria-hidden="true"></i>Transferencia
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}