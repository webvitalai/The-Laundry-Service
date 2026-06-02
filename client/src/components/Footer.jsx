import React from "react";
import { Container, Row, Col, Image } from "react-bootstrap";
import { Link } from "react-router-dom";

import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  Sparkles,
  Shirt,
  Truck,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaTiktok,
} from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <footer className="rd-footer">
        <div className="rd-footer-glow rd-glow-one"></div>
        <div className="rd-footer-glow rd-glow-two"></div>

        <Container className="position-relative">
          <div className="rd-footer-top-card">
            <div>
              <span className="rd-footer-badge">
                <Sparkles size={15} />
                Premium Garment Care
              </span>

              <h2>Fresh, clean & perfectly pressed garments.</h2>

              <p>
                Professional dry cleaning, laundry, ironing and collection
                service for homes, offices and busy customers across London.
              </p>
            </div>

            <Link to="/contact" className="rd-footer-cta">
              Book Collection
              <ArrowRight size={18} />
            </Link>
          </div>

          <Row className="g-5 rd-footer-main">
            <Col lg={4} className="rd-reveal">
              <div className="rd-footer-brand">
                <div className="rd-footer-logo">
                  <Image
                    src="/Images/Logo.webp"
                    alt="The Laundry Service Logo"
                    fluid
                  />
                </div>

                <div>
                  <h3><i>The Laundry Service</i></h3>
                  <span>Luxury Laundry & Dry Cleaning</span>
                </div>
              </div>

              <p className="rd-footer-text">
                Premium laundry, dry cleaning, ironing, alterations and garment
                care services designed for customers who value freshness,
                presentation and reliable service.
              </p>

              <div className="rd-footer-mini-services">
                <div>
                  <Shirt size={19} />
                  Dry Cleaning
                </div>

                <div>
                  <Truck size={19} />
                  Pickup & Delivery
                </div>
              </div>

              <div className="rd-footer-socials">
                <a href="/" aria-label="Facebook">
                  <FaFacebookF />
                </a>

                <a href="/" aria-label="Instagram">
                  <FaInstagram />
                </a>

                <a href="/" aria-label="Twitter">
                  <FaTwitter />
                </a>

                <a href="/" aria-label="TikTok">
                  <FaTiktok />
                </a>
              </div>
            </Col>

            <Col lg={2} md={4} className="rd-reveal">
              <h5>Quick Links</h5>

              <div className="rd-footer-links">
                <Link to="/">
                  <ArrowRight size={15} /> Home
                </Link>

                <Link to="/about">
                  <ArrowRight size={15} /> About
                </Link>

                <Link to="/services">
                  <ArrowRight size={15} /> Services
                </Link>

                <Link to="/gallery">
                  <ArrowRight size={15} /> Gallery
                </Link>

                <Link to="/contact">
                  <ArrowRight size={15} /> Contact
                </Link>
              </div>
            </Col>

            <Col lg={3} md={4} className="rd-reveal">
              <h5>Our Services</h5>

              <div className="rd-footer-services">
                <p>Dry Cleaning</p>
                <p>Laundry Service</p>
                <p>Ironing & Pressing</p>
                <p>Alterations & Repairs</p>
                <p>Collection & Delivery</p>
              </div>
            </Col>

            <Col lg={3} md={4} className="rd-reveal">
              <h5>Contact Info</h5>

              <div className="rd-contact-list">
                <a href="tel:+44208/6780520">
                  <Phone size={17} />
                  +44 2086 780 520
                </a>

                <a href="mailto:info@thelaundryservice.co.uk">
                  <Mail size={17} />
                  info@thelaundryservice.co.uk
                </a>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=204%20Upper%20Tulse%20Hill%20London%20SW2%202NS%20UK"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin size={17} />
                  204 Upper Tulse Hill, London SW2 2NS, UK
                </a>

                <p>
                  <Clock size={17} />
                  Mon - Sat: 8:00 AM - 7:00 PM
                </p>
              </div>
            </Col>
          </Row>

          <div className="rd-footer-bottom">
            <p>
              © {new Date().getFullYear()} The Laundry Service. All Rights
              Reserved.
            </p>

            <div className="rd-footer-bottom-links">
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms">Terms & Conditions</Link>
            </div>
          </div>
        </Container>
      </footer>

      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800;900&display=swap");

        * {
          font-family: "Manrope", sans-serif;
        }

        a,
        a:hover,
        a:focus,
        a:active,
        .rd-footer a,
        .rd-footer a:hover,
        .rd-footer a:focus,
        .rd-footer a:active {
          text-decoration: none !important;
        }

        .rd-footer {
          position: relative;
          overflow: hidden;
          padding: 80px 0 30px;
          color: #fff;
          background:
            radial-gradient(circle at 10% 5%, rgba(211, 164, 104, 0.18), transparent 30%),
            radial-gradient(circle at 90% 20%, rgba(255, 236, 204, 0.1), transparent 26%),
            linear-gradient(135deg, #17110d 0%, #2a2018 45%, #3c2b1d 100%);
        }

        .rd-footer-glow {
          position: absolute;
          width: 340px;
          height: 340px;
          border-radius: 999px;
          filter: blur(35px);
          opacity: 0.35;
          pointer-events: none;
        }

        .rd-glow-one {
          top: -130px;
          left: -120px;
          background: #c99a63;
        }

        .rd-glow-two {
          bottom: -160px;
          right: -120px;
          background: #9b7047;
        }

        .rd-footer-top-card {
          position: relative;
          overflow: hidden;
          margin-bottom: 65px;
          padding: 34px;
          border-radius: 34px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 28px;
          background:
            linear-gradient(135deg, rgba(255, 250, 242, 0.14), rgba(255, 255, 255, 0.05));
          border: 1px solid rgba(255, 255, 255, 0.13);
          box-shadow: 0 22px 60px rgba(0, 0, 0, 0.22);
          backdrop-filter: blur(18px);
        }

        .rd-footer-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          margin-bottom: 14px;
          padding: 9px 14px;
          border-radius: 999px;
          color: #f6d6a8;
          font-size: 13px;
          font-weight: 900;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.12);
        }

        .rd-footer-top-card h2 {
          margin: 0 0 10px;
          color: #fff8ed;
          font-size: clamp(28px, 4vw, 46px);
          font-weight: 900;
          line-height: 1.08;
          letter-spacing: -1.5px;
        }

        .rd-footer-top-card p {
          margin: 0;
          max-width: 680px;
          color: #d9c4aa;
          font-size: 16px;
          line-height: 1.8;
        }

        .rd-footer-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-width: 180px;
          padding: 15px 24px;
          border-radius: 999px;
          color: #fff !important;
          font-weight: 900;
          background: linear-gradient(135deg, #c99a63, #8a5a31);
          box-shadow: 0 18px 36px rgba(0, 0, 0, 0.24);
          transition: 0.35s ease;
        }

        .rd-footer-cta:hover {
          transform: translateY(-4px);
        }

        .rd-footer-brand {
          display: flex;
          align-items: center;
          gap: 17px;
          margin-bottom: 22px;
        }

        .rd-footer-logo {
          width: 104px;
          height: 92px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: visible;
          background: transparent !important;
          border: 0 !important;
          box-shadow: none !important;
        }

        .rd-footer-logo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transform: scale(1.18);
          mix-blend-mode: multiply;
          filter:
            contrast(1.12)
            saturate(1.08)
            drop-shadow(0 5px 10px rgba(138, 90, 49, 0.18));
        }

        .rd-footer-brand h3 {
          margin: 0;
          font-size: 30px;
          font-weight: 900;
          line-height: 1.05;
          color: #fff8ed;
          letter-spacing: -1px;
        }

        .rd-footer-brand span {
          display: inline-block;
          margin-top: 7px;
          color: #d4a975;
          letter-spacing: 1.6px;
          font-size: 10px;
          text-transform: uppercase;
          font-weight: 900;
        }

        .rd-footer-text {
          max-width: 430px;
          color: #d9c4aa;
          line-height: 1.9;
          font-size: 15.8px;
          margin: 0;
        }

        .rd-footer-mini-services {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 24px;
        }

        .rd-footer-mini-services div {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 14px;
          border-radius: 999px;
          color: #f7dfbd;
          font-size: 13px;
          font-weight: 800;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .rd-footer-socials {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-top: 28px;
        }

        .rd-footer-socials a {
          width: 46px;
          height: 46px;
          border-radius: 17px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff7eb;
          font-size: 17px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(12px);
          transition: 0.35s ease;
        }

        .rd-footer-socials a:hover {
          transform: translateY(-6px);
          color: #22170f;
          background: #f4c27e;
        }

        .rd-footer h5 {
          margin: 0 0 30px;
          color: #fff8ed;
          font-size: 21px;
          font-weight: 900;
        }

        .rd-footer-links,
        .rd-footer-services,
        .rd-contact-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .rd-footer-links a,
        .rd-contact-list a {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #d9c4aa;
          font-weight: 800;
          transition: 0.3s ease;
        }

        .rd-footer-links a:hover,
        .rd-contact-list a:hover {
          color: #f6d6a8;
          transform: translateX(5px);
        }

        .rd-footer-services p,
        .rd-contact-list p {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin: 0;
          color: #d9c4aa;
          line-height: 1.7;
          font-weight: 700;
        }

        .rd-contact-list svg,
        .rd-footer-links svg {
          color: #d2a164;
          min-width: 17px;
          margin-top: 3px;
        }

        .rd-footer-bottom {
          margin-top: 65px;
          padding-top: 26px;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }

        .rd-footer-bottom p {
          margin: 0;
          color: #cdb89f;
          font-weight: 700;
          font-size: 14px;
        }

        .rd-footer-bottom-links {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .rd-footer-bottom-links a {
          color: #cdb89f;
          font-weight: 800;
          font-size: 14px;
          transition: 0.3s ease;
        }

        .rd-footer-bottom-links a:hover {
          color: #f6d6a8;
        }

        @media(max-width:991px) {
          .rd-footer-top-card {
            flex-direction: column;
            align-items: flex-start;
          }

          .rd-footer-cta {
            width: 100%;
          }
        }

        @media(max-width:575px) {
          .rd-footer {
            padding: 58px 0 24px;
          }

          .rd-footer-top-card {
            padding: 24px;
            border-radius: 24px;
          }

          .rd-footer-logo {
            width: 74px;
            height: 66px;
          }

          .rd-footer-brand h3 {
            font-size: 22px;
          }

          .rd-footer-brand span {
            font-size: 8px;
          }

          .rd-footer-bottom {
            text-align: center;
            justify-content: center;
          }
        }
      `}</style>
    </>
  );
}