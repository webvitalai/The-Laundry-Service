import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  Sparkles,
  CheckCircle,
  Shirt,
  Clock3,
  Award,
  Truck,
  Droplets,
  ShieldCheck,
  ArrowRight,
  Users,
  HeartHandshake,
  CalendarCheck,
  SearchCheck,
  WashingMachine,
  PackageCheck,
} from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Shirt,
      title: "Premium Garment Care",
      text: "Professional cleaning and finishing for delicate, luxury and everyday fabrics.",
    },
    {
      icon: Clock3,
      title: "Fast Turnaround",
      text: "Quick, reliable service designed for busy London customers.",
    },
    {
      icon: Truck,
      title: "Collection & Delivery",
      text: "Convenient pickup and delivery service for homes and businesses.",
    },
    {
      icon: Award,
      title: "Quality Standard",
      text: "Every garment is inspected, cleaned, pressed and finished carefully.",
    },
  ];

  const steps = [
    {
      icon: CalendarCheck,
      title: "Book Collection",
      text: "Schedule your pickup at your convenience.",
    },
    {
      icon: SearchCheck,
      title: "Garment Inspection",
      text: "We inspect every item before cleaning.",
    },
    {
      icon: WashingMachine,
      title: "Cleaning & Pressing",
      text: "Professional cleaning and steam pressing.",
    },
    {
      icon: PackageCheck,
      title: "Fresh Delivery",
      text: "Delivered fresh, pressed and ready to wear.",
    },
  ];

  return (
    <>
      <section className="rd-about-hero">
        <div className="rd-about-overlay"></div>

        <Container>
          <Row className="align-items-center rd-about-row">
            <Col lg={7} className="rd-reveal">
              <span className="rd-about-badge">
                <Sparkles size={16} />
                Premium Dry Cleaning & Laundry Services
              </span>

              <h1>
                Clean Care. <br />
                Royal Quality. <em>Every Time.</em>
              </h1>

              <p>
                The Laundry Service delivers premium dry cleaning, laundry,
                ironing, alterations and garment care services with a fresh,
                professional and trusted finish.
              </p>

              <div className="rd-about-actions">
                <Link to="/contact" className="rd-about-btn">
                  Book Collection <ArrowRight size={18} />
                </Link>

                <Link to="/services" className="rd-about-btn-outline">
                  View Services
                </Link>
              </div>
            </Col>

            <Col lg={5} className="rd-reveal">
              <div className="rd-hero-medal">
                <ShieldCheck size={44} />
                <h3>London’s Trusted Cleaning Experts</h3>
                <p>Premium garment care with reliable service.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="rd-about-stats">
        <Container>
          <Row className="g-4">
            {[
              ["10+", "Years Experience"],
              ["5K+", "Garments Cleaned"],
              ["98%", "Customer Satisfaction"],
              ["24H", "Fast Turnaround"],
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

      <section className="rd-about-story">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6} className="rd-reveal">
              <div className="rd-about-image-wrap">
                <img
                  src="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=1400&q=85"
                  alt="Modern laundrette interior"
                />

                <div className="rd-about-floating">
                  <ShieldCheck size={30} />
                  <div>
                    <h3>Quality Checked</h3>
                    <p>Every garment inspected before return</p>
                  </div>
                </div>
              </div>
            </Col>

            <Col lg={6} className="rd-reveal">
              <span className="rd-section-mini">About Us</span>

              <h2>Fresh, Reliable & Premium Cleaning Built Around Care</h2>

              <p>
                We believe your garments deserve more than basic cleaning. Our
                team focuses on fabric protection, stain attention, professional
                pressing and premium finishing to ensure every item looks fresh,
                clean and ready to wear.
              </p>

              <div className="rd-about-checks">
                {[
                  "Delicate fabric handling",
                  "Professional steam pressing",
                  "Reliable collection service",
                  "Friendly customer support",
                ].map((item) => (
                  <div className="rd-check-item" key={item}>
                    <CheckCircle size={20} />
                    {item}
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="rd-about-steps">
        <Container>
          <div className="rd-title-center light rd-reveal">
            <span>Following Steps</span>
            <h2>Simple, Fast & Convenient</h2>
          </div>

          <Row className="g-4">
            {steps.map((item, index) => {
              const Icon = item.icon;

              return (
                <Col lg={3} md={6} key={item.title} className="rd-reveal">
                  <div className="rd-step-card">
                    <div className="rd-step-icon">
                      <Icon size={30} />
                    </div>

                    <span className="rd-step-number">0{index + 1}</span>

                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                </Col>
              );
            })}
          </Row>
        </Container>
      </section>

      <section className="rd-about-mission">
        <Container>
          <Row className="g-4">
            <Col lg={4} className="rd-reveal">
              <div className="rd-mission-card">
                <Droplets size={42} />
                <h3>Our Mission</h3>
                <p>
                  To provide clean, fresh and premium garment care that makes
                  every customer feel confident in their clothes.
                </p>
              </div>
            </Col>

            <Col lg={4} className="rd-reveal">
              <div className="rd-mission-card active">
                <Users size={42} />
                <h3>Our Customers</h3>
                <p>
                  We serve busy professionals, families, businesses and anyone
                  who wants reliable clothing care.
                </p>
              </div>
            </Col>

            <Col lg={4} className="rd-reveal">
              <div className="rd-mission-card">
                <HeartHandshake size={42} />
                <h3>Our Promise</h3>
                <p>
                  Careful handling, honest service, fresh finishing and garments
                  returned ready to wear.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="rd-about-features">
        <Container>
          <div className="rd-title-center rd-reveal">
            <span>Why Choose Us</span>
            <h2>Reliable Service With Premium Quality</h2>
          </div>

          <Row className="g-4">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <Col lg={3} md={6} key={index} className="rd-reveal">
                  <div className="rd-feature-card">
                    <div className="rd-feature-icon">
                      <Icon size={34} />
                    </div>

                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                </Col>
              );
            })}
          </Row>
        </Container>
      </section>

      <section className="rd-about-gallery">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6} className="rd-reveal">
              <span className="rd-section-mini">Fresh Results</span>

              <h2>Cleaned, Pressed & Ready To Wear</h2>

              <p>
                From hanging garments to carefully pressed clothing, our process
                is designed to give your clothes a crisp, fresh and premium
                appearance.
              </p>

              <Link to="/gallery" className="rd-about-btn">
                View Gallery <ArrowRight size={18} />
              </Link>
            </Col>

            <Col lg={6} className="rd-reveal">
              <div className="rd-gallery-stack">
                <img
                  src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=85"
                  alt="Clothes on rail"
                />

                <img
                  src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1000&q=85"
                  alt="Fresh laundry"
                />
              </div>
            </Col>
          </Row>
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
        .rd-about-btn,
        .rd-about-btn:hover,
        .rd-about-btn-outline,
        .rd-about-btn-outline:hover {
          text-decoration: none !important;
        }

        .rd-reveal {
          animation: rdFadeUp .85s ease both;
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

        .rd-about-hero {
          position: relative;
          min-height: 88vh;
          overflow: hidden;
          background:
            url("https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=1900&q=85")
            center/cover no-repeat;
        }

        .rd-about-overlay {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 15% 20%, rgba(213, 170, 97, .28), transparent 28%),
            linear-gradient(
              115deg,
              rgba(5, 24, 46, .96),
              rgba(9, 38, 70, .9),
              rgba(43, 30, 18, .55)
            );
        }

        .rd-about-row {
          min-height: 88vh;
          position: relative;
          z-index: 2;
          padding: 90px 0;
        }

        .rd-about-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 18px;
          border-radius: 999px;
          background: rgba(255,255,255,.14);
          border: 1px solid rgba(255,255,255,.2);
          color: #f4d39b;
          font-weight: 900;
          margin-bottom: 22px;
          backdrop-filter: blur(12px);
        }

        .rd-about-hero h1 {
          font-size: clamp(46px, 6vw, 86px);
          line-height: .98;
          font-weight: 900;
          color: #fff;
          max-width: 860px;
          letter-spacing: -2.8px;
          text-shadow: 0 18px 48px rgba(0,0,0,.35);
        }

        .rd-about-hero h1 em {
          display: block;
          margin-top: 8px;
          color: #d7aa5f;
          font-style: italic;
          font-family: Georgia, serif;
          letter-spacing: -1px;
        }

        .rd-about-hero p {
          color: #e8eef8;
          font-size: 18px;
          line-height: 1.9;
          max-width: 680px;
          margin-top: 22px;
        }

        .rd-about-actions {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          margin-top: 35px;
        }

        .rd-about-btn,
        .rd-about-btn-outline {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 15px 27px;
          border-radius: 999px;
          font-weight: 900;
          transition: .35s ease;
        }

        .rd-about-btn {
          background: linear-gradient(135deg, #d7aa5f, #a77835);
          color: #fff !important;
          box-shadow: 0 18px 38px rgba(167, 120, 53, .35);
        }

        .rd-about-btn:hover {
          transform: translateY(-5px);
          box-shadow: 0 24px 48px rgba(167, 120, 53, .45);
        }

        .rd-about-btn-outline {
          border: 1px solid rgba(255,255,255,.45);
          color: #fff !important;
          background: rgba(255,255,255,.08);
          backdrop-filter: blur(12px);
        }

        .rd-about-btn-outline:hover {
          transform: translateY(-5px);
          background: rgba(255,255,255,.15);
        }

        .rd-hero-medal {
          max-width: 340px;
          margin-left: auto;
          padding: 36px 30px;
          border-radius: 50%;
          aspect-ratio: 1 / 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: #10233f;
          background:
            radial-gradient(circle, #f8d28a, #c79543);
          border: 8px solid rgba(255,255,255,.22);
          box-shadow: 0 30px 80px rgba(0,0,0,.35);
          animation: rdFloat 5s ease-in-out infinite;
        }

        .rd-hero-medal h3 {
          margin: 14px 0 8px;
          font-size: 25px;
          font-weight: 900;
          line-height: 1.1;
        }

        .rd-hero-medal p {
          margin: 0;
          color: #10233f;
          font-size: 14px;
          line-height: 1.5;
          font-weight: 800;
        }

        @keyframes rdFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-12px);
          }
        }

        .rd-about-story,
        .rd-about-mission,
        .rd-about-features,
        .rd-about-gallery,
        .rd-about-stats,
        .rd-about-steps {
          padding: 95px 0;
        }

        .rd-about-stats {
          background: #fff;
          box-shadow: 0 16px 45px rgba(0,0,0,.06);
        }

        .rd-stat-box {
          text-align: center;
          padding: 32px 18px;
          border-right: 1px solid rgba(10, 35, 66, .14);
        }

        .rd-stat-box h3 {
          margin: 0;
          color: #0a2342;
          font-size: 48px;
          font-weight: 900;
          letter-spacing: -1px;
        }

        .rd-stat-box p {
          margin: 8px 0 0;
          color: #5b6575;
          font-weight: 800;
        }

        .rd-about-story {
          background:
            radial-gradient(circle at top right, rgba(215,170,95,.12), transparent 28%),
            #f7f9fc;
        }

        .rd-about-image-wrap {
          position: relative;
        }

        .rd-about-image-wrap img {
          width: 100%;
          height: 620px;
          object-fit: cover;
          border-radius: 34px;
          box-shadow: 0 28px 75px rgba(10,35,66,.18);
        }

        .rd-about-floating {
          position: absolute;
          bottom: 25px;
          left: 25px;
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 20px;
          border-radius: 26px;
          background: rgba(255,255,255,.92);
          color: #0a2342;
          backdrop-filter: blur(14px);
          min-width: 250px;
          box-shadow: 0 18px 42px rgba(0,0,0,.14);
        }

        .rd-about-floating svg {
          color: #c79543;
        }

        .rd-about-floating h3 {
          margin: 0;
          color: #0a2342;
          font-weight: 900;
          font-size: 24px;
        }

        .rd-about-floating p {
          margin: 3px 0 0;
          color: #657080;
          font-weight: 700;
          font-size: 13px;
        }

        .rd-section-mini,
        .rd-title-center span {
          display: inline-block;
          color: #c79543;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 16px;
        }

        .rd-about-story h2,
        .rd-title-center h2,
        .rd-about-gallery h2 {
          font-size: clamp(34px,4vw,58px);
          line-height: 1.08;
          font-weight: 900;
          color: #0a2342;
          letter-spacing: -1.6px;
        }

        .rd-about-story p,
        .rd-about-gallery p {
          color: #566171;
          line-height: 1.9;
          font-size: 17px;
        }

        .rd-about-checks {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
          margin-top: 30px;
        }

        .rd-check-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 18px;
          border-radius: 22px;
          background: #fff;
          color: #0a2342;
          font-weight: 850;
          box-shadow: 0 14px 36px rgba(10,35,66,.08);
        }

        .rd-check-item svg {
          color: #c79543;
          min-width: 20px;
        }

        .rd-about-steps {
          position: relative;
          background:
            linear-gradient(rgba(7,27,52,.92), rgba(7,27,52,.92)),
            url("https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1900&q=85")
            center/cover fixed no-repeat;
        }

        .rd-title-center {
          text-align: center;
          margin-bottom: 55px;
        }

        .rd-title-center.light h2 {
          color: #fff;
        }

        .rd-title-center.light span {
          color: #d7aa5f;
        }

        .rd-step-card {
          position: relative;
          height: 100%;
          padding: 34px 26px;
          border-radius: 30px;
          background: rgba(255,255,255,.12);
          border: 1px solid rgba(255,255,255,.16);
          color: #fff;
          backdrop-filter: blur(14px);
          transition: .35s ease;
        }

        .rd-step-card:hover {
          transform: translateY(-12px);
          background: rgba(255,255,255,.18);
        }

        .rd-step-icon {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #d7aa5f, #a77835);
          color: #fff;
          margin-bottom: 22px;
          box-shadow: 0 18px 36px rgba(0,0,0,.25);
        }

        .rd-step-number {
          position: absolute;
          top: 26px;
          right: 26px;
          font-size: 28px;
          font-weight: 900;
          color: rgba(255,255,255,.22);
        }

        .rd-step-card h4 {
          color: #fff;
          font-weight: 900;
          margin-bottom: 10px;
        }

        .rd-step-card p {
          margin: 0;
          color: #dbe4f0;
          line-height: 1.7;
        }

        .rd-about-mission {
          background: #fff;
        }

        .rd-mission-card {
          height: 100%;
          padding: 35px 29px;
          border-radius: 30px;
          background: #f7f9fc;
          border: 1px solid rgba(10,35,66,.08);
          box-shadow: 0 18px 45px rgba(10,35,66,.08);
          transition: .35s ease;
        }

        .rd-mission-card.active,
        .rd-mission-card:hover {
          transform: translateY(-10px);
          background: linear-gradient(145deg, #0a2342, #071b34);
        }

        .rd-mission-card svg {
          color: #c79543;
          margin-bottom: 18px;
        }

        .rd-mission-card h3 {
          color: #0a2342;
          font-weight: 900;
          margin-bottom: 10px;
        }

        .rd-mission-card p {
          color: #566171;
          line-height: 1.8;
          margin: 0;
        }

        .rd-mission-card.active h3,
        .rd-mission-card:hover h3 {
          color: #fff;
        }

        .rd-mission-card.active p,
        .rd-mission-card:hover p {
          color: #dbe4f0;
        }

        .rd-about-features {
          background:
            radial-gradient(circle at top right, rgba(215,170,95,.12), transparent 28%),
            #f7f9fc;
        }

        .rd-feature-card {
          height: 100%;
          padding: 34px 28px;
          border-radius: 30px;
          background: #fff;
          box-shadow: 0 18px 45px rgba(10,35,66,.08);
          transition: .35s;
        }

        .rd-feature-card:hover {
          transform: translateY(-10px);
        }

        .rd-feature-icon {
          width: 76px;
          height: 76px;
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
          background: linear-gradient(135deg, #0a2342, #071b34);
          color: #d7aa5f;
        }

        .rd-feature-card h4 {
          font-weight: 900;
          color: #0a2342;
          margin-bottom: 14px;
        }

        .rd-feature-card p {
          color: #566171;
          line-height: 1.8;
        }

        .rd-about-gallery {
          background: linear-gradient(135deg, #ffffff, #f7f2ea);
        }

        .rd-gallery-stack {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }

        .rd-gallery-stack img {
          width: 100%;
          height: 430px;
          object-fit: cover;
          border-radius: 30px;
          box-shadow: 0 24px 60px rgba(10,35,66,.14);
        }

        .rd-gallery-stack img:nth-child(2) {
          margin-top: 60px;
        }

        @media(max-width:991px) {
          .rd-hero-medal {
            margin: 35px 0 0;
          }

          .rd-about-image-wrap img {
            height: 500px;
          }

          .rd-gallery-stack img {
            height: 360px;
          }

          .rd-about-steps {
            background-attachment: scroll;
          }
        }

        @media(max-width:575px) {
          .rd-about-story,
          .rd-about-mission,
          .rd-about-features,
          .rd-about-gallery,
          .rd-about-stats,
          .rd-about-steps {
            padding: 65px 0;
          }

          .rd-about-hero h1 {
            font-size: 42px;
            letter-spacing: -1.5px;
          }

          .rd-about-hero p {
            font-size: 16px;
          }

          .rd-about-actions a {
            width: 100%;
          }

          .rd-hero-medal {
            max-width: 280px;
          }

          .rd-about-image-wrap img {
            height: 380px;
          }

          .rd-about-floating {
            left: 15px;
            right: 15px;
            bottom: 15px;
            min-width: unset;
          }

          .rd-about-checks {
            grid-template-columns: 1fr;
          }

          .rd-gallery-stack {
            grid-template-columns: 1fr;
          }

          .rd-gallery-stack img,
          .rd-gallery-stack img:nth-child(2) {
            height: 320px;
            margin-top: 0;
          }

          .rd-stat-box {
            border-right: 0;
            padding: 24px 10px;
          }

          .rd-stat-box h3 {
            font-size: 34px;
          }
        }
      `}</style>
    </>
  );
}