import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

import {
  Whatsapp,
  TelephoneFill,
  ArrowUpShort,
} from "react-bootstrap-icons";

export default function MainLayout() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="rd-layout">
      <Header />

      <Outlet />

      <Footer />

      <a
        href="tel:+442086780520"
        className="phone-float"
        aria-label="Call Us"
      >
        <TelephoneFill />
      </a>

      <a
        href="https://wa.me/442086780520"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="WhatsApp Chat"
      >
        <Whatsapp />
      </a>

      {showScrollTop && (
        <button
          className="scroll-top-btn"
          onClick={scrollToTop}
          aria-label="Scroll To Top"
        >
          <ArrowUpShort />
        </button>
      )}

      <style>{`
        .rd-layout {
          min-height: 100vh;
          background:
            radial-gradient(circle at top right, rgba(215,170,95,.08), transparent 30%),
            #f7f9fc;
        }

        .phone-float,
        .whatsapp-float,
        .scroll-top-btn {
          position: fixed;
          right: 34px;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff !important;
          z-index: 999999;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.24);
          backdrop-filter: blur(12px);
          transition: all 0.35s ease;
        }

        .phone-float::before,
        .whatsapp-float::before,
        .scroll-top-btn::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            linear-gradient(
              135deg,
              rgba(255,255,255,.36),
              rgba(255,255,255,0)
            );
          opacity: 0.75;
        }

        .phone-float svg,
        .whatsapp-float svg,
        .scroll-top-btn svg {
          position: relative;
          z-index: 2;
        }

        .phone-float {
          bottom: 108px;
          background: linear-gradient(135deg, #0a2342, #071b34);
          box-shadow: 0 18px 40px rgba(10,35,66,.35);
        }

        .phone-float svg {
          width: 28px;
          height: 28px;
        }

        .whatsapp-float {
          bottom: 34px;
          background: linear-gradient(135deg, #d7aa5f, #a77835);
          box-shadow: 0 18px 40px rgba(167,120,53,.35);
          animation: whatsappPulse 2.2s infinite;
        }

        .whatsapp-float svg {
          width: 30px;
          height: 30px;
        }

        .scroll-top-btn {
          bottom: 182px;
          border: none;
          cursor: pointer;
          background: linear-gradient(135deg, #d7aa5f, #a77835);
          box-shadow: 0 18px 40px rgba(167,120,53,.35);
          animation: scrollFade 0.35s ease;
        }

        .scroll-top-btn svg {
          width: 38px;
          height: 38px;
        }

        .phone-float:hover,
        .whatsapp-float:hover,
        .scroll-top-btn:hover {
          transform: translateY(-7px) scale(1.08);
          color: #ffffff !important;
        }

        .phone-float:hover {
          box-shadow: 0 26px 56px rgba(10,35,66,.45);
        }

        .whatsapp-float:hover,
        .scroll-top-btn:hover {
          box-shadow: 0 26px 56px rgba(167,120,53,.46);
        }

        @keyframes scrollFade {
          from {
            opacity: 0;
            transform: translateY(20px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes whatsappPulse {
          0% {
            box-shadow:
              0 0 0 0 rgba(215,170,95,.45),
              0 18px 40px rgba(167,120,53,.35);
          }

          70% {
            box-shadow:
              0 0 0 22px rgba(215,170,95,0),
              0 18px 40px rgba(167,120,53,.35);
          }

          100% {
            box-shadow:
              0 0 0 0 rgba(215,170,95,0),
              0 18px 40px rgba(167,120,53,.35);
          }
        }

        @media (max-width: 991px) {
          .phone-float,
          .whatsapp-float,
          .scroll-top-btn {
            right: 18px;
          }
        }

        @media (max-width: 575px) {
          .phone-float,
          .whatsapp-float,
          .scroll-top-btn {
            width: 52px;
            height: 52px;
            right: 10px;
          }

          .phone-float {
            bottom: 82px;
          }

          .whatsapp-float {
            bottom: 12px;
          }

          .scroll-top-btn {
            bottom: 150px;
          }

          .phone-float svg {
            width: 24px;
            height: 24px;
          }

          .whatsapp-float svg {
            width: 25px;
            height: 25px;
          }

          .scroll-top-btn svg {
            width: 33px;
            height: 33px;
          }
        }
      `}</style>
    </div>
  );
}