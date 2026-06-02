import React from "react";
import { Container, Image } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";
import { Clock, Phone, Menu, Sparkles } from "lucide-react";

export default function Header() {
  const closeNavbar = () => {
    const navbar = document.getElementById("royalMenu");
    if (navbar && navbar.classList.contains("show")) {
      navbar.classList.remove("show");
    }
  };

  return (
    <>
      <header className="rd-header">
        <div className="rd-topbar">
          <Container>
            <div className="rd-topbar-inner">
              <span>
                <Clock size={15} />
                Mon - Sat: 8:00 AM - 7:00 PM
              </span>

              <span className="rd-top-note">
                <Sparkles size={14} />
                Premium Dry Cleaning & Garment Care
              </span>

              <a href="tel:+442086780520">
                <Phone size={15} />
                +44 2086 780 520
              </a>
            </div>
          </Container>
        </div>

        <nav className="navbar navbar-expand-lg rd-navbar">
          <Container>
            <Link className="rd-brand" to="/" onClick={closeNavbar}>
              <div className="rd-logo">
                <Image
                  src="/Images/Logo.webp"
                  alt="The Laundry Service Logo"
                  fluid
                />
              </div>

              <span className="rd-brand-text">
                <strong>The Laundry Service</strong>
                <small>Luxury Laundry & Dry Cleaning</small>
              </span>
            </Link>

            <button
              className="navbar-toggler rd-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#royalMenu"
              aria-controls="royalMenu"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <Menu size={24} />
            </button>

            <div className="collapse navbar-collapse rd-collapse" id="royalMenu">
              <ul className="navbar-nav ms-auto rd-menu">
                <li>
                  <NavLink className="nav-link" to="/" onClick={closeNavbar}>
                    Home
                  </NavLink>
                </li>

                <li>
                  <NavLink className="nav-link" to="/about" onClick={closeNavbar}>
                    About
                  </NavLink>
                </li>

                <li>
                  <NavLink className="nav-link" to="/services" onClick={closeNavbar}>
                    Services
                  </NavLink>
                </li>

                <li>
                  <NavLink className="nav-link" to="/gallery" onClick={closeNavbar}>
                    Gallery
                  </NavLink>
                </li>

                <li>
                  <NavLink className="nav-link" to="/contact" onClick={closeNavbar}>
                    Contact
                  </NavLink>
                </li>
              </ul>

              <Link to="/contact" className="rd-header-btn" onClick={closeNavbar}>
                Book Collection
              </Link>
            </div>
          </Container>
        </nav>
      </header>

      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800;900&display=swap");

        * {
          font-family: "Manrope", sans-serif;
        }

        a,
        a:hover,
        a:focus,
        a:active,
        .rd-brand,
        .rd-brand:hover,
        .rd-brand:focus,
        .rd-brand:active,
        .rd-header-btn,
        .rd-header-btn:hover,
        .rd-header-btn:focus,
        .rd-header-btn:active,
        .rd-menu .nav-link,
        .rd-menu .nav-link:hover,
        .rd-menu .nav-link:focus,
        .rd-menu .nav-link:active,
        .rd-menu .nav-link.active {
          text-decoration: none !important;
        }

        .rd-header {
          position: sticky;
          top: 0;
          z-index: 9999;
          background:
            radial-gradient(circle at top left, rgba(202, 158, 103, 0.22), transparent 32%),
            linear-gradient(135deg, #fffaf2 0%, #f3eadc 45%, #e9ddca 100%);
          border-bottom: 1px solid rgba(62, 46, 32, 0.1);
          box-shadow: 0 14px 45px rgba(41, 31, 22, 0.12);
        }

        .rd-topbar {
          padding: 9px 0;
          background: linear-gradient(90deg, #211b16, #3a2b20, #211b16);
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        .rd-topbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          color: #ead8bd;
          font-size: 13px;
          font-weight: 800;
        }

        .rd-topbar-inner span,
        .rd-topbar-inner a {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #ead8bd;
          white-space: nowrap;
          transition: 0.3s ease;
        }

        .rd-topbar-inner a:hover {
          color: #ffffff;
        }

        .rd-top-note {
          color: #f6c982 !important;
          letter-spacing: 0.3px;
        }

        .rd-navbar {
          padding: 12px 0;
        }

        .rd-brand {
          display: flex;
          align-items: center;
          gap: 15px;
          min-width: 0;
          max-width: 58%;
        }

        .rd-logo {
          width: 104px;
          height: 92px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: visible;
          flex-shrink: 0;
          background: transparent !important;
          border: 0 !important;
          box-shadow: none !important;
          border-radius: 0 !important;
        }

        .rd-logo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transform: scale(1.22);
          mix-blend-mode: multiply;
          filter:
            contrast(1.12)
            saturate(1.08)
            drop-shadow(0 5px 10px rgba(138, 90, 49, 0.18));
        }

        .rd-brand-text {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .rd-brand strong {
          display: block;
          font-size: clamp(20px, 2.3vw, 31px);
          font-weight: 900;
          color: #2b2119;
          line-height: 1.05;
          letter-spacing: -1px;
          white-space: normal;
        }

        .rd-brand small {
          margin-top: 6px;
          color: #9b7047;
          font-size: 11px;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          font-weight: 900;
          white-space: nowrap;
        }

        .rd-collapse {
          align-items: center;
        }

        .rd-menu {
          gap: 22px;
          align-items: center;
        }

        .rd-menu .nav-link {
          position: relative;
          color: #382b22 !important;
          font-size: 14px;
          font-weight: 900;
          text-transform: uppercase;
          padding: 8px 0 !important;
          transition: 0.35s ease;
          white-space: nowrap;
        }

        .rd-menu .nav-link:hover,
        .rd-menu .nav-link.active {
          color: #a8733f !important;
          transform: translateY(-2px);
        }

        .rd-menu .nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 1px;
          width: 0;
          height: 2px;
          border-radius: 99px;
          background: linear-gradient(90deg, #c99a63, #8a5a31);
          transition: 0.35s ease;
        }

        .rd-menu .nav-link:hover::after,
        .rd-menu .nav-link.active::after {
          width: 100%;
        }

        .rd-header-btn {
          margin-left: 24px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 14px 24px;
          border-radius: 999px;
          color: #ffffff !important;
          font-size: 14px;
          font-weight: 900;
          white-space: nowrap;
          background: linear-gradient(135deg, #c89a62, #8a5a31);
          box-shadow: 0 18px 34px rgba(138, 90, 49, 0.32);
          transition: 0.35s ease;
        }

        .rd-header-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 24px 46px rgba(138, 90, 49, 0.4);
        }

        .rd-toggler {
          border: 0 !important;
          width: 46px;
          height: 46px;
          border-radius: 16px !important;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #ffffff, #f4e5d2) !important;
          color: #3a2a1f !important;
          box-shadow: 0 12px 26px rgba(48, 35, 24, 0.12) !important;
          flex-shrink: 0;
        }

        .navbar-toggler:focus {
          box-shadow: none !important;
        }

        @media(max-width: 1199px) {
          .rd-brand {
            max-width: 50%;
          }

          .rd-logo {
            width: 94px;
            height: 82px;
          }

          .rd-menu {
            gap: 14px;
          }

          .rd-header-btn {
            margin-left: 16px;
            padding: 13px 18px;
          }
        }

        @media(max-width: 991px) {
          .rd-navbar {
            padding: 10px 0;
          }

          .rd-brand {
            max-width: calc(100% - 58px);
          }

          .rd-logo {
            width: 86px;
            height: 76px;
          }

          .rd-brand strong {
            font-size: 24px;
          }

          .rd-collapse {
            margin-top: 14px;
            padding: 18px;
            border-radius: 26px;
            background: rgba(255, 250, 243, 0.9);
            border: 1px solid rgba(151, 113, 70, 0.14);
            box-shadow: 0 20px 50px rgba(63, 43, 25, 0.12);
            backdrop-filter: blur(18px);
          }

          .rd-menu {
            gap: 4px;
            align-items: stretch;
          }

          .rd-menu li {
            width: 100%;
          }

          .rd-menu .nav-link {
            width: 100%;
            padding: 14px 15px !important;
            border-radius: 16px;
          }

          .rd-menu .nav-link:hover,
          .rd-menu .nav-link.active {
            background: linear-gradient(135deg, #f6ead8, #fffaf2);
            transform: none;
          }

          .rd-menu .nav-link::after {
            display: none;
          }

          .rd-header-btn {
            width: 100%;
            margin-left: 0;
            margin-top: 15px;
            padding: 15px 20px;
          }
        }

        @media(max-width: 575px) {
          .rd-topbar {
            display: none;
          }

          .rd-brand {
            gap: 10px;
            max-width: calc(100% - 54px);
          }

          .rd-logo {
            width: 72px;
            height: 62px;
          }

          .rd-logo img {
            transform: scale(1.18);
          }

          .rd-brand strong {
            font-size: 17px;
            line-height: 1.05;
            letter-spacing: -0.4px;
          }

          .rd-brand small {
            font-size: 7.8px;
            letter-spacing: 0.9px;
            margin-top: 4px;
          }

          .rd-toggler {
            width: 42px;
            height: 42px;
            border-radius: 14px !important;
          }

          .rd-collapse {
            padding: 14px;
            border-radius: 22px;
          }
        }

        @media(max-width: 390px) {
          .rd-logo {
            width: 62px;
            height: 54px;
          }

          .rd-brand strong {
            font-size: 14.5px;
          }

          .rd-brand small {
            font-size: 7px;
            letter-spacing: 0.5px;
          }

          .rd-toggler {
            width: 40px;
            height: 40px;
          }
        }
      `}</style>
    </>
  );
}