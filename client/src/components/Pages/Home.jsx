import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  Shirt,
  Sparkles,
  Leaf,
  Star,
  CheckCircle,
  Truck,
  Clock3,
  Scissors,
  ShieldCheck,
  ArrowRight,
  Phone,
  MapPin,
  Droplets,
  BadgeCheck,
  PackageCheck,
} from "lucide-react";

export default function Home() {
  const services = [
    {
      icon: Shirt,
      title: "Dry Cleaning",
      text: "Professional cleaning for suits, coats, dresses, jackets and delicate garments.",
    },
    {
      icon: Sparkles,
      title: "Laundry Service",
      text: "Freshly washed, dried and folded laundry for everyday clothing.",
    },
    {
      icon: Star,
      title: "Ironing & Pressing",
      text: "Sharp steam pressing for shirts, trousers, uniforms and formalwear.",
    },
    {
      icon: Scissors,
      title: "Alterations",
      text: "Garment repairs, fitting adjustments and basic tailoring support.",
    },
  ];

  const process = [
    "Book Collection",
    "Garment Inspection",
    "Cleaning & Pressing",
    "Fresh Delivery",
  ];

  return (
    <>
      <section className="rd-home-hero">
        <div className="rd-hero-overlay"></div>

        <Container>
          <Row className="align-items-center rd-hero-row">
            <Col lg={7} className="rd-reveal">
              <span className="rd-badge">
                <Droplets size={16} />
                Premium London Dry Cleaning Service
              </span>

              <h1>
                Luxury Dry Cleaning With A <em>Fresh Royal Finish.</em>
              </h1>

              <p>
                The Laundry Service provides premium dry cleaning, laundry,
                ironing, alterations and garment care for customers who want
                clean presentation, trusted handling and a professional finish.
              </p>

              <div className="rd-actions">
                <Link to="/contact" className="rd-btn">
                  Book Collection <ArrowRight size={18} />
                </Link>

                <a href="tel:+447908915437" className="rd-btn-outline">
                  <Phone size={18} /> Call Now
                </a>
              </div>

              <div className="rd-hero-points">
                <span>
                  <CheckCircle size={18} /> Fast Turnaround
                </span>
                <span>
                  <CheckCircle size={18} /> Collection Available
                </span>
                <span>
                  <CheckCircle size={18} /> Premium Finish
                </span>
              </div>
            </Col>

            <Col lg={5} className="rd-reveal">
              <div className="rd-hero-card">
                <h3>Luxury Garment Care</h3>

                <p>
                  Suits, dresses, coats, shirts, uniforms and delicate fabrics
                  cleaned, pressed and finished with professional care.
                </p>

                <div className="rd-mini-list">
                  <span>
                    <Clock3 size={18} /> Mon - Sat: 8am - 7pm
                  </span>
                  <span>
                    <Truck size={18} /> Pickup & Delivery
                  </span>
                  <span>
                    <MapPin size={18} /> London Local Service
                  </span>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="rd-stats-strip">
        <Container>
          <Row className="g-4">
            {[
              ["10+", "Years Experience"],
              ["5k+", "Garments Cleaned"],
              ["98%", "Customer Satisfaction"],
              ["24h", "Fast Turnaround"],
            ].map(([num, text]) => (
              <Col lg={3} md={6} xs={6} key={text} className="rd-reveal">
                <div className="rd-stat-box">
                  <h3>{num}</h3>
                  <p>{text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="rd-services-section">
        <Container>
          <div className="rd-section-title rd-reveal">
            <span>What We Do</span>
            <h2>Complete Garment Care Services</h2>
            <p>
              From daily laundry to delicate dry cleaning, we handle every item
              with care, freshness and a premium finish.
            </p>
          </div>

          <Row className="g-4">
            {services.map((item, index) => {
              const Icon = item.icon;

              return (
                <Col lg={3} md={6} key={index} className="rd-reveal">
                  <Card className="rd-service-card">
                    <div className="rd-service-icon">
                      <Icon size={34} />
                    </div>

                    <h4>{item.title}</h4>
                    <p>{item.text}</p>

                    <Link to="/services">
                      View Service <ArrowRight size={16} />
                    </Link>
                  </Card>
                </Col>
              );
            })}
          </Row>
        </Container>
      </section>

      <section className="rd-about-preview">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6} className="rd-reveal">
              <div className="rd-image-stack">
                <img
                  className="main-img"
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&q=80"
                  alt="Premium dry cleaning garments"
                />

                <div className="rd-floating-note">
                  <ShieldCheck size={26} />
                  <div>
                    <strong>Quality Checked</strong>
                    <span>Every garment inspected before return</span>
                  </div>
                </div>
              </div>
            </Col>

            <Col lg={6} className="rd-reveal">
              <span className="rd-badge dark">About The Laundry Service</span>

              <h2>
                Fresh, Reliable & Premium Cleaning Built Around Care.
              </h2>

              <p>
                We focus on fabric protection, stain attention, careful steam
                pressing and a professional finish that makes every garment feel
                clean, fresh and ready to wear.
              </p>

              <div className="rd-check-grid">
                {[
                  "Delicate fabric handling",
                  "Professional steam pressing",
                  "Reliable collection service",
                  "Friendly customer support",
                ].map((item) => (
                  <div className="rd-check" key={item}>
                    <CheckCircle size={19} /> {item}
                  </div>
                ))}
              </div>

              <Link to="/about" className="rd-btn dark-btn">
                Learn More <ArrowRight size={18} />
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="rd-feature-banner">
        <Container>
          <Row className="g-4">
            <Col lg={4} className="rd-reveal">
              <div className="rd-feature-card">
                <Droplets size={40} />
                <h3>Fresh Clean Finish</h3>
                <p>
                  Clean, soft and carefully finished clothing with a premium
                  fresh feel.
                </p>
              </div>
            </Col>

            <Col lg={4} className="rd-reveal">
              <div className="rd-feature-card active">
                <BadgeCheck size={40} />
                <h3>Trusted Quality Control</h3>
                <p>
                  Every garment is checked, cleaned, pressed and packed with
                  care.
                </p>
              </div>
            </Col>

            <Col lg={4} className="rd-reveal">
              <div className="rd-feature-card">
                <PackageCheck size={40} />
                <h3>Ready To Wear Return</h3>
                <p>
                  Your clothes return fresh, pressed, packed and ready to use.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="rd-process-section">
        <div className="rd-process-overlay"></div>

        <Container className="position-relative">
          <div className="rd-section-title light rd-reveal">
            <span>How It Works</span>
            <h2>Simple, Fast & Convenient</h2>
          </div>

          <Row className="g-4">
            {process.map((item, index) => (
              <Col lg={3} md={6} key={item} className="rd-reveal">
                <div className="rd-process-card">
                  <div className="rd-process-num">0{index + 1}</div>
                  <h4>{item}</h4>
                  <p>
                    A smooth professional process designed to save time and
                    protect your garments.
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="rd-premium-section">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6} className="rd-reveal">
              <span className="rd-badge dark">Why Customers Choose Us</span>

              <h2>Premium Results For Everyday & Luxury Clothing</h2>

              <p>
                We combine careful garment inspection, professional cleaning,
                stain treatment and final pressing to deliver a polished result
                every time.
              </p>

              <div className="rd-premium-list">
                <div>
                  <Leaf size={24} />
                  <span>Fabric-safe cleaning approach</span>
                </div>

                <div>
                  <Sparkles size={24} />
                  <span>Fresh fragrance and luxury finish</span>
                </div>

                <div>
                  <Truck size={24} />
                  <span>Collection and delivery available</span>
                </div>
              </div>
            </Col>

            <Col lg={6} className="rd-reveal">
              <img
                className="rd-premium-img"
                src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1400&q=80"
                alt="Premium clothing and garment care"
              />
            </Col>
          </Row>
        </Container>
      </section>

      <section className="rd-final-cta">
        <Container>
          <div className="rd-final-box rd-reveal">
            <h2>Ready To Give Your Clothes The Royal Treatment?</h2>
            <p>
              Book your dry cleaning, laundry or ironing service today and enjoy
              fresh professional garment care with a premium finish.
            </p>

            <div className="rd-actions center">
              <Link to="/contact" className="rd-btn">
                Book Collection <ArrowRight size={18} />
              </Link>

              <a href="tel:+442086780520" className="rd-btn-outline dark-outline">
                Call Now
              </a>
            </div>
          </div>
        </Container>
      </section>

      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800;900&display=swap");

        * {
          font-family: "Manrope", sans-serif;
        }

        a,
        a:hover,
        a:focus,
        a:active,
        .rd-btn,
        .rd-btn:hover,
        .rd-btn:focus,
        .rd-btn:active,
        .rd-btn-outline,
        .rd-btn-outline:hover,
        .rd-btn-outline:focus,
        .rd-btn-outline:active,
        .rd-service-card a,
        .rd-service-card a:hover,
        .rd-service-card a:focus,
        .rd-service-card a:active {
          text-decoration: none !important;
        }

        .rd-reveal {
          animation: rdFadeUp 0.85s ease both;
        }

        @keyframes rdFadeUp {
          from {
            opacity: 0;
            transform: translateY(34px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .rd-home-hero {
          position: relative;
          min-height: 100vh;
          overflow: hidden;
          background:
            url("https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=1900&q=85")
            center/cover no-repeat;
        }

        .rd-home-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 12% 18%, rgba(212, 161, 92, 0.24), transparent 26%),
            radial-gradient(circle at 85% 28%, rgba(255, 246, 229, 0.16), transparent 28%);
          z-index: 1;
        }

        .rd-hero-overlay {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(
              115deg,
              rgba(22, 16, 12, 0.94) 0%,
              rgba(48, 34, 23, 0.82) 44%,
              rgba(255, 244, 226, 0.18) 100%
            );
          z-index: 1;
        }

        .rd-hero-row {
          position: relative;
          z-index: 2;
          min-height: 100vh;
          padding: 95px 0;
        }

        .rd-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 18px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.12);
          color: #f7dfbd;
          font-weight: 900;
          margin-bottom: 22px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          backdrop-filter: blur(12px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.14);
        }

        .rd-badge.dark {
          background: #fff7eb;
          color: #9b7047;
          border: 1px solid rgba(154, 112, 71, 0.16);
          box-shadow: none;
        }

        .rd-home-hero h1 {
          font-size: clamp(46px, 6.4vw, 90px);
          font-weight: 900;
          line-height: 0.98;
          letter-spacing: -3px;
          color: #fff8ed;
          max-width: 930px;
          text-shadow: 0 18px 50px rgba(0, 0, 0, 0.32);
        }

        .rd-home-hero h1 em {
          color: #e4b36f;
          font-style: normal;
        }

        .rd-home-hero p {
          margin-top: 24px;
          color: #ead8bd;
          font-size: 18px;
          line-height: 1.9;
          max-width: 720px;
        }

        .rd-actions {
          display: flex;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          margin-top: 34px;
        }

        .rd-actions.center {
          justify-content: center;
        }

        .rd-btn,
        .rd-btn-outline {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 15px 27px;
          border-radius: 999px;
          font-weight: 900;
          transition: 0.35s ease;
        }

        .rd-btn {
          color: #ffffff !important;
          background: linear-gradient(135deg, #d3a164, #8a5a31);
          box-shadow: 0 18px 38px rgba(138, 90, 49, 0.35);
        }

        .rd-btn:hover {
          transform: translateY(-5px);
          box-shadow: 0 24px 50px rgba(138, 90, 49, 0.45);
        }

        .rd-btn-outline {
          color: #fff8ed !important;
          border: 1px solid rgba(255, 255, 255, 0.55);
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(12px);
        }

        .rd-btn-outline:hover {
          transform: translateY(-5px);
          background: rgba(255, 255, 255, 0.16);
        }

        .dark-outline {
          color: #2b2119 !important;
          border-color: rgba(154, 112, 71, 0.35);
          background: #fff7eb;
        }

        .dark-btn {
          margin-top: 24px;
        }

        .rd-hero-points {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 30px;
        }

        .rd-hero-points span {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #fff8ed;
          font-weight: 850;
          font-size: 14px;
        }

        .rd-hero-points svg {
          color: #e4b36f;
        }

        .rd-hero-card {
          position: relative;
          overflow: hidden;
          padding: 34px;
          border-radius: 34px;
          background: rgba(255, 248, 237, 0.14);
          border: 1px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(18px);
          color: #fff;
          box-shadow: 0 35px 90px rgba(0, 0, 0, 0.28);
          animation: rdFloat 5s ease-in-out infinite;
        }

        @keyframes rdFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        .rd-hero-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at top right, rgba(228, 179, 111, 0.26), transparent 36%);
          pointer-events: none;
        }

        .rd-hero-card h3 {
          position: relative;
          z-index: 1;
          font-weight: 900;
          font-size: 34px;
          color: #fff8ed;
          letter-spacing: -1px;
        }

        .rd-hero-card p {
          position: relative;
          z-index: 1;
          color: #ead8bd;
          font-size: 16px;
          line-height: 1.75;
        }

        .rd-mini-list {
          position: relative;
          z-index: 1;
          display: grid;
          gap: 14px;
          margin-top: 26px;
        }

        .rd-mini-list span {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 13px 14px;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.12);
          color: #fff8ed;
          font-weight: 850;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .rd-mini-list svg {
          color: #e4b36f;
        }

        .rd-stats-strip {
          position: relative;
          padding: 44px 0;
          background:
            radial-gradient(circle at top left, rgba(211, 161, 100, 0.16), transparent 30%),
            linear-gradient(135deg, #fffaf2, #f2e5d3);
        }

        .rd-stat-box {
          text-align: center;
          padding: 31px 18px;
          border-radius: 30px;
          background: rgba(255, 255, 255, 0.74);
          border: 1px solid rgba(154, 112, 71, 0.13);
          box-shadow: 0 18px 42px rgba(88, 61, 35, 0.1);
          transition: 0.35s ease;
        }

        .rd-stat-box:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 55px rgba(88, 61, 35, 0.16);
        }

        .rd-stat-box h3 {
          margin: 0;
          font-size: 46px;
          color: #9b7047;
          font-weight: 900;
          letter-spacing: -1px;
        }

        .rd-stat-box p {
          margin: 8px 0 0;
          color: #5b4634;
          font-weight: 850;
        }

        .rd-services-section,
        .rd-about-preview,
        .rd-feature-banner,
        .rd-process-section,
        .rd-premium-section,
        .rd-final-cta {
          padding: 96px 0;
        }

        .rd-services-section {
          background:
            radial-gradient(circle at 90% 8%, rgba(211, 161, 100, 0.12), transparent 28%),
            #fffaf2;
        }

        .rd-section-title {
          text-align: center;
          margin-bottom: 55px;
        }

        .rd-section-title span {
          color: #9b7047;
          font-weight: 900;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .rd-section-title h2,
        .rd-about-preview h2,
        .rd-premium-section h2,
        .rd-final-box h2 {
          font-size: clamp(34px, 4.5vw, 60px);
          font-weight: 900;
          color: #2b2119;
          line-height: 1.08;
          letter-spacing: -1.8px;
        }

        .rd-section-title p {
          max-width: 720px;
          margin: 14px auto 0;
          color: #745b43;
          line-height: 1.8;
        }

        .rd-service-card {
          position: relative;
          overflow: hidden;
          height: 100%;
          border: 0;
          border-radius: 32px;
          padding: 35px 29px;
          background:
            linear-gradient(145deg, #ffffff, #f6ead8);
          box-shadow: 0 20px 48px rgba(88, 61, 35, 0.1);
          transition: 0.4s ease;
        }

        .rd-service-card::before {
          content: "";
          position: absolute;
          top: -70px;
          right: -70px;
          width: 150px;
          height: 150px;
          border-radius: 999px;
          background: rgba(211, 161, 100, 0.18);
          transition: 0.4s ease;
        }

        .rd-service-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 28px 65px rgba(88, 61, 35, 0.16);
        }

        .rd-service-card:hover::before {
          transform: scale(1.4);
        }

        .rd-service-icon {
          position: relative;
          z-index: 1;
          width: 76px;
          height: 76px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 24px;
          background: linear-gradient(135deg, #d3a164, #8a5a31);
          color: #fff;
          margin-bottom: 23px;
          box-shadow: 0 16px 32px rgba(138, 90, 49, 0.25);
        }

        .rd-service-card h4 {
          position: relative;
          z-index: 1;
          color: #2b2119;
          font-weight: 900;
          margin-bottom: 12px;
        }

        .rd-service-card p {
          position: relative;
          z-index: 1;
          color: #745b43;
          line-height: 1.8;
        }

        .rd-service-card a {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 8px;
          color: #9b7047;
          font-weight: 900;
        }

        .rd-about-preview {
          background:
            linear-gradient(135deg, #f3e6d4, #fffaf2);
        }

        .rd-image-stack {
          position: relative;
        }

        .main-img,
        .rd-premium-img {
          width: 100%;
          height: 560px;
          object-fit: cover;
          border-radius: 38px;
          box-shadow: 0 30px 80px rgba(88, 61, 35, 0.18);
        }

        .rd-floating-note {
          position: absolute;
          left: 25px;
          bottom: 25px;
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 18px 20px;
          border-radius: 24px;
          background: rgba(255, 250, 242, 0.9);
          color: #2b2119;
          backdrop-filter: blur(16px);
          box-shadow: 0 20px 44px rgba(0, 0, 0, 0.16);
          border: 1px solid rgba(154, 112, 71, 0.16);
        }

        .rd-floating-note svg {
          color: #9b7047;
        }

        .rd-floating-note strong,
        .rd-floating-note span {
          display: block;
        }

        .rd-floating-note span {
          color: #745b43;
          font-size: 13px;
        }

        .rd-about-preview p,
        .rd-premium-section p {
          color: #745b43;
          line-height: 1.9;
          font-size: 17px;
        }

        .rd-check-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
          margin-top: 25px;
        }

        .rd-check {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #2b2119;
          font-weight: 850;
        }

        .rd-check svg {
          color: #9b7047;
        }

        .rd-feature-banner {
          background:
            radial-gradient(circle at top right, rgba(211, 161, 100, 0.13), transparent 32%),
            #fffaf2;
        }

        .rd-feature-card {
          height: 100%;
          padding: 35px 29px;
          border-radius: 32px;
          background: #ffffff;
          border: 1px solid rgba(154, 112, 71, 0.12);
          box-shadow: 0 20px 48px rgba(88, 61, 35, 0.1);
          transition: 0.38s ease;
        }

        .rd-feature-card.active,
        .rd-feature-card:hover {
          transform: translateY(-12px);
          background:
            linear-gradient(145deg, #2b2119, #4b3322);
          color: #fff;
        }

        .rd-feature-card svg {
          color: #9b7047;
          margin-bottom: 18px;
        }

        .rd-feature-card.active svg,
        .rd-feature-card:hover svg {
          color: #e4b36f;
        }

        .rd-feature-card h3 {
          color: #2b2119;
          font-weight: 900;
          margin-bottom: 10px;
        }

        .rd-feature-card.active h3,
        .rd-feature-card:hover h3 {
          color: #fff8ed;
        }

        .rd-feature-card p {
          color: #745b43;
          line-height: 1.8;
          margin: 0;
        }

        .rd-feature-card.active p,
        .rd-feature-card:hover p {
          color: #ead8bd;
        }

        .rd-process-section {
          position: relative;
          overflow: hidden;
          background:
            url("https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1900&q=85")
            center/cover fixed no-repeat;
        }

        .rd-process-overlay {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(
              135deg,
              rgba(22, 16, 12, 0.92),
              rgba(74, 48, 29, 0.82)
            );
        }

        .rd-section-title.light h2 {
          color: #fff8ed;
        }

        .rd-section-title.light span {
          color: #e4b36f;
        }

        .rd-process-card {
          height: 100%;
          padding: 33px 27px;
          border-radius: 32px;
          background: rgba(255, 248, 237, 0.13);
          border: 1px solid rgba(255, 255, 255, 0.16);
          backdrop-filter: blur(14px);
          color: #fff;
          transition: 0.38s ease;
        }

        .rd-process-card:hover {
          transform: translateY(-12px);
          background: rgba(255, 248, 237, 0.2);
        }

        .rd-process-num {
          width: 64px;
          height: 64px;
          border-radius: 21px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #fff8ed, #d3a164);
          color: #2b2119;
          font-size: 22px;
          font-weight: 900;
          margin-bottom: 22px;
        }

        .rd-process-card h4 {
          color: #fff8ed;
          font-weight: 900;
          margin-bottom: 12px;
        }

        .rd-process-card p {
          color: #ead8bd;
          line-height: 1.75;
        }

        .rd-premium-section {
          background:
            linear-gradient(135deg, #fffaf2, #f3e6d4);
        }

        .rd-premium-list {
          display: grid;
          gap: 18px;
          margin-top: 28px;
        }

        .rd-premium-list div {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 18px;
          border-radius: 23px;
          background: #ffffff;
          box-shadow: 0 16px 38px rgba(88, 61, 35, 0.1);
          font-weight: 900;
          color: #2b2119;
          transition: 0.35s ease;
        }

        .rd-premium-list div:hover {
          transform: translateX(8px);
          background: #fff7eb;
        }

        .rd-premium-list svg {
          color: #9b7047;
        }

        .rd-final-cta {
          background:
            radial-gradient(circle at 20% 10%, rgba(211, 161, 100, 0.14), transparent 30%),
            linear-gradient(135deg, #17110d, #3c2b1d);
        }

        .rd-final-box {
          position: relative;
          overflow: hidden;
          text-align: center;
          padding: 64px 30px;
          border-radius: 40px;
          background:
            linear-gradient(135deg, rgba(255, 248, 237, 0.14), rgba(255, 255, 255, 0.05));
          border: 1px solid rgba(255, 255, 255, 0.12);
          box-shadow: 0 28px 75px rgba(0, 0, 0, 0.28);
          backdrop-filter: blur(18px);
        }

        .rd-final-box::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at top right, rgba(228, 179, 111, 0.22), transparent 34%);
          pointer-events: none;
        }

        .rd-final-box h2,
        .rd-final-box p,
        .rd-final-box .rd-actions {
          position: relative;
          z-index: 1;
        }

        .rd-final-box h2 {
          color: #fff8ed;
        }

        .rd-final-box p {
          max-width: 720px;
          margin: 16px auto 0;
          color: #ead8bd;
          line-height: 1.8;
        }

        @media(max-width: 991px) {
          .rd-hero-card {
            margin-top: 38px;
          }

          .main-img,
          .rd-premium-img {
            height: 460px;
          }

          .rd-check-grid {
            grid-template-columns: 1fr;
          }

          .rd-process-section {
            background-attachment: scroll;
          }
        }

        @media(max-width: 575px) {
          .rd-home-hero h1 {
            font-size: 42px;
            letter-spacing: -1.6px;
          }

          .rd-home-hero p {
            font-size: 16px;
          }

          .rd-hero-row {
            padding: 64px 0;
          }

          .rd-services-section,
          .rd-about-preview,
          .rd-feature-banner,
          .rd-process-section,
          .rd-premium-section,
          .rd-final-cta {
            padding: 66px 0;
          }

          .main-img,
          .rd-premium-img {
            height: 360px;
            border-radius: 29px;
          }

          .rd-floating-note {
            left: 15px;
            right: 15px;
            bottom: 15px;
          }

          .rd-hero-card {
            padding: 25px;
            border-radius: 28px;
          }

          .rd-stat-box {
            padding: 25px 10px;
          }

          .rd-stat-box h3 {
            font-size: 35px;
          }

          .rd-final-box {
            padding: 44px 20px;
            border-radius: 30px;
          }

          .rd-btn,
          .rd-btn-outline {
            width: 100%;
          }
        }
      `}</style>
    </>
  );
}