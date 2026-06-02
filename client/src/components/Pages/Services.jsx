import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  Shirt,
  Sparkles,
  Star,
  Scissors,
  Leaf,
  Truck,
  ArrowRight,
  CheckCircle,
  Droplets,
  Clock3,
  ShieldCheck,
  PackageCheck,
  BadgeCheck,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Shirt,
      title: "Premium Dry Cleaning",
      image:
        "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=1000&q=85",
      text: "Specialist care for suits, coats, dresses, blazers and delicate garments.",
      points: ["Formalwear care", "Fabric inspection", "Luxury finishing"],
    },
    {
      icon: Sparkles,
      title: "Wash & Fold Laundry",
      image:
        "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1000&q=85",
      text: "Fresh everyday laundry washed, dried, folded and prepared neatly.",
      points: ["Fresh washing", "Neat folding", "Weekly laundry"],
    },
    {
      icon: Star,
      title: "Ironing & Pressing",
      image:
        "https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=1000&q=85",
      text: "Crisp steam pressing for shirts, trousers, uniforms and formalwear.",
      points: ["Steam pressing", "Office shirts", "Sharp finish"],
    },
    {
      icon: Scissors,
      title: "Repairs & Alterations",
      image:
        "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1000&q=85",
      text: "Hems, button replacement, repairs and basic fitting adjustments.",
      points: ["Hems", "Buttons", "Minor repairs"],
    },
    {
      icon: Leaf,
      title: "Delicate Fabric Care",
      image:
        "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=85",
      text: "Gentle cleaning for soft, delicate and luxury fabrics needing extra care.",
      points: ["Gentle handling", "Soft finish", "Careful cleaning"],
    },
    {
      icon: Truck,
      title: "Pickup & Delivery",
      image:
        "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1000&q=85",
      text: "Convenient collection and fresh return for homes, offices and busy customers.",
      points: ["Doorstep pickup", "Easy booking", "Fresh return"],
    },
  ];

  const process = [
    {
      icon: Clock3,
      title: "Schedule Collection",
      text: "Contact us and select the cleaning service you need.",
    },
    {
      icon: ShieldCheck,
      title: "Sort & Inspect",
      text: "We check stains, fabric type, labels and finishing needs.",
    },
    {
      icon: Droplets,
      title: "Clean & Finish",
      text: "Items are professionally cleaned, pressed and prepared.",
    },
    {
      icon: PackageCheck,
      title: "Return Ready",
      text: "Your garments return fresh, packed and ready to wear.",
    },
  ];

  return (
    <>
      <section className="rd-services-hero">
        <div className="rd-services-overlay"></div>

        <Container>
          <Row className="align-items-center rd-services-hero-row">
            <Col lg={8} className="rd-reveal">
              <span className="rd-services-badge">
                <Droplets size={16} />
                Premium Dry Cleaning Services
              </span>

              <h1>
                Tailored Cleaning For Every <em>Garment Type.</em>
              </h1>

              <p>
                From office shirts and family laundry to delicate fabrics,
                alterations and collection service — our cleaning solutions are
                designed for freshness, convenience and premium results.
              </p>

              <div className="rd-services-actions">
                <Link to="/contact" className="rd-main-btn">
                  Book A Service <ArrowRight size={18} />
                </Link>

                <Link to="/gallery" className="rd-outline-btn">
                  View Gallery
                </Link>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="rd-services-page">
        <Container>
          <div className="rd-section-title rd-reveal">
            <span>Service Menu</span>
            <h2>Fresh, Pressed & Professionally Finished</h2>
            <p>
              Choose the right service for your garment, schedule and lifestyle.
            </p>
          </div>

          <Row className="g-4">
            {services.map((item, index) => {
              const Icon = item.icon;

              return (
                <Col lg={4} md={6} key={index} className="rd-reveal">
                  <Card className="rd-service-card large">
                    <div className="rd-service-img">
                      <img src={item.image} alt={item.title} />

                      <div className="rd-card-icon">
                        <Icon size={34} />
                      </div>
                    </div>

                    <div className="rd-card-body">
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>

                      <div className="rd-service-points">
                        {item.points.map((point) => (
                          <span key={point}>
                            <CheckCircle size={16} />
                            {point}
                          </span>
                        ))}
                      </div>

                      <Link to="/contact" className="rd-card-link">
                        Book This Service <ArrowRight size={16} />
                      </Link>
                    </div>
                  </Card>
                </Col>
              );
            })}
          </Row>
        </Container>
      </section>

      <section className="rd-service-showcase">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6} className="rd-reveal">
              <div className="rd-showcase-img">
                <img
                  src="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=1300&q=85"
                  alt="Premium garment care service"
                />

                <div className="rd-showcase-floating">
                  <BadgeCheck size={26} />
                  <div>
                    <strong>Fresh Finish</strong>
                    <span>Cleaned, pressed and checked</span>
                  </div>
                </div>
              </div>
            </Col>

            <Col lg={6} className="rd-reveal">
              <span className="rd-mini-title">Service Quality</span>

              <h2>More Than Cleaning — We Protect The Look Of Your Clothes</h2>

              <p>
                Every item is handled according to fabric type, condition and
                required finish. Our aim is to return garments looking fresh,
                smooth and ready for your next day, meeting or event.
              </p>

              <div className="rd-check-list">
                {[
                  "Fabric sorting before cleaning",
                  "Stain and care-label checking",
                  "Fresh pressing and neat packing",
                  "Pickup and return options available",
                ].map((item) => (
                  <div key={item}>
                    <CheckCircle size={20} />
                    {item}
                  </div>
                ))}
              </div>

              <Link to="/contact" className="rd-main-btn dark">
                Request Collection <ArrowRight size={18} />
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="rd-process-section">
        <div className="rd-process-overlay"></div>

        <Container className="position-relative">
          <div className="rd-section-title light rd-reveal">
            <span>Simple Process</span>
            <h2>From Collection To Fresh Return</h2>
          </div>

          <Row className="g-4">
            {process.map((item, index) => {
              const Icon = item.icon;

              return (
                <Col lg={3} md={6} key={index} className="rd-reveal">
                  <div className="rd-process-card">
                    <div className="rd-process-number">0{index + 1}</div>

                    <div className="rd-process-icon">
                      <Icon size={30} />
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

      <section className="rd-service-gallery-strip">
        <Container>
          <div className="rd-section-title rd-reveal">
            <span>Service Results</span>
            <h2>Clean Clothing, Crisp Finish, Fresh Feel</h2>
          </div>

          <Row className="g-4">
            {[
              {
                img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=85",
                title: "Formalwear Care",
                text: "Suits and premium clothing handled carefully.",
              },
              {
                img: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1000&q=85",
                title: "Fresh Laundry",
                text: "Washed, folded and ready for daily use.",
              },
              {
                img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=85",
                title: "Premium Garments",
                text: "Outerwear refreshed with a clean finish.",
              },
            ].map((item, index) => (
              <Col lg={4} md={6} key={index} className="rd-reveal">
                <div className="rd-gallery-img-card">
                  <img src={item.img} alt={item.title} />

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="rd-service-cta">
        <Container>
          <div className="rd-cta-box rd-reveal">
            <h2>Not Sure Which Service You Need?</h2>

            <p>
              Tell us about your garments and we will recommend the right
              cleaning, pressing or collection option for you.
            </p>

            <Link to="/contact" className="rd-main-btn">
              Ask For Advice <ArrowRight size={18} />
            </Link>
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
        .rd-main-btn,
        .rd-main-btn:hover,
        .rd-outline-btn,
        .rd-outline-btn:hover,
        .rd-card-link,
        .rd-card-link:hover {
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

        .rd-services-hero {
          position: relative;
          min-height: 82vh;
          overflow: hidden;
          background:
            url("https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1900&q=85")
            center/cover no-repeat;
        }

        .rd-services-overlay {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 14% 18%, rgba(215,170,95,.28), transparent 28%),
            linear-gradient(
              115deg,
              rgba(5,24,46,.96),
              rgba(9,38,70,.9),
              rgba(43,30,18,.55)
            );
        }

        .rd-services-hero-row {
          min-height: 82vh;
          position: relative;
          z-index: 2;
          padding: 90px 0;
        }

        .rd-services-badge {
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

        .rd-services-hero h1 {
          font-size: clamp(44px, 6vw, 82px);
          line-height: 0.98;
          font-weight: 900;
          color: #fff;
          max-width: 950px;
          letter-spacing: -2.6px;
          text-shadow: 0 18px 48px rgba(0,0,0,.35);
        }

        .rd-services-hero h1 em {
          display: inline-block;
          color: #d7aa5f;
          font-style: italic;
          font-family: Georgia, serif;
        }

        .rd-services-hero p {
          margin-top: 22px;
          color: #e8eef8;
          font-size: 18px;
          line-height: 1.9;
          max-width: 720px;
        }

        .rd-services-actions {
          display: flex;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          margin-top: 34px;
        }

        .rd-main-btn,
        .rd-outline-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 15px 27px;
          border-radius: 999px;
          font-weight: 900;
          transition: 0.35s ease;
        }

        .rd-main-btn {
          color: #fff !important;
          background: linear-gradient(135deg, #d7aa5f, #a77835);
          box-shadow: 0 18px 38px rgba(167,120,53,.35);
        }

        .rd-main-btn.dark {
          margin-top: 24px;
        }

        .rd-main-btn:hover {
          transform: translateY(-5px);
          box-shadow: 0 24px 48px rgba(167,120,53,.45);
        }

        .rd-outline-btn {
          color: #fff !important;
          border: 1px solid rgba(255,255,255,.45);
          background: rgba(255,255,255,.08);
          backdrop-filter: blur(12px);
        }

        .rd-outline-btn:hover {
          transform: translateY(-5px);
          background: rgba(255,255,255,.15);
        }

        .rd-services-page,
        .rd-service-showcase,
        .rd-process-section,
        .rd-service-gallery-strip,
        .rd-service-cta {
          padding: 95px 0;
        }

        .rd-services-page {
          background:
            radial-gradient(circle at top right, rgba(215,170,95,.12), transparent 28%),
            #f7f9fc;
        }

        .rd-section-title {
          text-align: center;
          margin-bottom: 55px;
        }

        .rd-section-title span,
        .rd-mini-title {
          color: #c79543;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .rd-section-title h2,
        .rd-service-showcase h2,
        .rd-cta-box h2 {
          font-size: clamp(34px, 4vw, 58px);
          font-weight: 900;
          color: #0a2342;
          line-height: 1.08;
          letter-spacing: -1.6px;
        }

        .rd-section-title p,
        .rd-service-showcase p,
        .rd-cta-box p {
          margin: 12px auto 0;
          color: #566171;
          max-width: 760px;
          line-height: 1.8;
        }

        .rd-service-card {
          position: relative;
          height: 100%;
          border: 0;
          border-radius: 30px;
          overflow: hidden;
          background: #ffffff;
          box-shadow: 0 18px 45px rgba(10,35,66,.08);
          transition: 0.38s ease;
        }

        .rd-service-card.large {
          min-height: 465px;
          display: flex;
          flex-direction: column;
        }

        .rd-service-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 26px 65px rgba(10,35,66,.15);
        }

        .rd-service-img {
          position: relative;
          height: 220px;
          overflow: hidden;
        }

        .rd-service-img::after {
          content: "";
          position: absolute;
          inset: 0;
          background:
            linear-gradient(to bottom, rgba(10,35,66,.05), rgba(10,35,66,.48));
        }

        .rd-service-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: 0.5s ease;
        }

        .rd-service-card:hover .rd-service-img img {
          transform: scale(1.1);
        }

        .rd-card-icon {
          position: absolute;
          left: 22px;
          bottom: -31px;
          z-index: 2;
          width: 68px;
          height: 68px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #0a2342, #071b34);
          color: #d7aa5f;
          box-shadow: 0 18px 38px rgba(10,35,66,.22);
          border: 5px solid #ffffff;
        }

        .rd-card-body {
          padding: 46px 28px 30px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .rd-service-card h4 {
          font-weight: 900;
          color: #0a2342;
          margin-bottom: 12px;
        }

        .rd-service-card p {
          color: #566171;
          line-height: 1.8;
        }

        .rd-service-points {
          display: grid;
          gap: 10px;
          margin: 12px 0 20px;
        }

        .rd-service-points span {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #0a2342;
          font-weight: 800;
          font-size: 14px;
        }

        .rd-service-points svg {
          color: #c79543;
        }

        .rd-card-link {
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #c79543;
          font-weight: 900;
        }

        .rd-service-showcase {
          background: linear-gradient(135deg, #ffffff, #f7f2ea);
        }

        .rd-showcase-img {
          position: relative;
        }

        .rd-showcase-img img {
          width: 100%;
          height: 560px;
          object-fit: cover;
          border-radius: 36px;
          box-shadow: 0 28px 75px rgba(10,35,66,.16);
        }

        .rd-showcase-floating {
          position: absolute;
          left: 25px;
          bottom: 25px;
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 18px 20px;
          border-radius: 24px;
          background: rgba(255,255,255,.92);
          color: #0a2342;
          backdrop-filter: blur(14px);
          box-shadow: 0 18px 40px rgba(0,0,0,.12);
        }

        .rd-showcase-floating svg {
          color: #c79543;
        }

        .rd-showcase-floating strong,
        .rd-showcase-floating span {
          display: block;
        }

        .rd-showcase-floating span {
          color: #657080;
          font-size: 13px;
        }

        .rd-check-list {
          display: grid;
          gap: 14px;
          margin-top: 25px;
        }

        .rd-check-list div {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #0a2342;
          font-weight: 850;
        }

        .rd-check-list svg {
          color: #c79543;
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
              rgba(7,27,52,.94),
              rgba(7,27,52,.88),
              rgba(51,35,20,.75)
            );
        }

        .rd-section-title.light h2 {
          color: #ffffff;
        }

        .rd-section-title.light span {
          color: #d7aa5f;
        }

        .rd-process-card {
          position: relative;
          height: 100%;
          padding: 34px 26px;
          border-radius: 30px;
          background: rgba(255,255,255,.12);
          border: 1px solid rgba(255,255,255,.16);
          backdrop-filter: blur(14px);
          color: #fff;
          transition: 0.38s ease;
          overflow: hidden;
        }

        .rd-process-card:hover {
          transform: translateY(-12px);
          background: rgba(255,255,255,.18);
        }

        .rd-process-number {
          position: absolute;
          top: 18px;
          right: 22px;
          font-size: 48px;
          font-weight: 900;
          color: rgba(255,255,255,.16);
        }

        .rd-process-icon {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #d7aa5f, #a77835);
          color: #ffffff;
          margin-bottom: 22px;
          box-shadow: 0 18px 36px rgba(0,0,0,.25);
        }

        .rd-process-card h4 {
          font-weight: 900;
          margin-bottom: 12px;
          color: #fff;
        }

        .rd-process-card p {
          color: #dbe4f0;
          line-height: 1.75;
        }

        .rd-service-gallery-strip {
          background:
            radial-gradient(circle at top right, rgba(215,170,95,.12), transparent 28%),
            #f7f9fc;
        }

        .rd-gallery-img-card {
          position: relative;
          overflow: hidden;
          height: 360px;
          border-radius: 32px;
          box-shadow: 0 22px 60px rgba(10,35,66,.14);
        }

        .rd-gallery-img-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: 0.5s ease;
        }

        .rd-gallery-img-card:hover img {
          transform: scale(1.1);
        }

        .rd-gallery-img-card::after {
          content: "";
          position: absolute;
          inset: 0;
          background:
            linear-gradient(to top, rgba(7,27,52,.78), rgba(7,27,52,.08));
        }

        .rd-gallery-img-card div {
          position: absolute;
          z-index: 2;
          left: 18px;
          right: 18px;
          bottom: 18px;
          padding: 18px;
          border-radius: 22px;
          background: rgba(255,255,255,.92);
          backdrop-filter: blur(12px);
        }

        .rd-gallery-img-card h4 {
          margin: 0;
          color: #0a2342;
          font-weight: 900;
        }

        .rd-gallery-img-card p {
          margin: 4px 0 0;
          color: #566171;
        }

        .rd-service-cta {
          background:
            radial-gradient(circle at 20% 10%, rgba(215,170,95,.16), transparent 30%),
            linear-gradient(135deg, #071b34, #0a2342);
        }

        .rd-cta-box {
          position: relative;
          overflow: hidden;
          text-align: center;
          padding: 64px 30px;
          border-radius: 40px;
          background:
            linear-gradient(135deg, rgba(255,255,255,.13), rgba(255,255,255,.05));
          border: 1px solid rgba(255,255,255,.14);
          box-shadow: 0 28px 75px rgba(0,0,0,.28);
          backdrop-filter: blur(18px);
        }

        .rd-cta-box::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at top right, rgba(215,170,95,.22), transparent 34%);
          pointer-events: none;
        }

        .rd-cta-box h2,
        .rd-cta-box p,
        .rd-cta-box a {
          position: relative;
          z-index: 1;
        }

        .rd-cta-box h2 {
          color: #ffffff;
        }

        .rd-cta-box p {
          margin-bottom: 26px;
          color: #dbe4f0;
        }

        @media(max-width: 991px) {
          .rd-showcase-img img {
            height: 460px;
          }

          .rd-process-section {
            background-attachment: scroll;
          }
        }

        @media(max-width: 575px) {
          .rd-services-hero h1 {
            font-size: 42px;
            letter-spacing: -1.4px;
          }

          .rd-services-hero p {
            font-size: 16px;
          }

          .rd-services-actions a {
            width: 100%;
          }

          .rd-services-page,
          .rd-service-showcase,
          .rd-process-section,
          .rd-service-gallery-strip,
          .rd-service-cta {
            padding: 65px 0;
          }

          .rd-showcase-img img {
            height: 360px;
            border-radius: 28px;
          }

          .rd-showcase-floating {
            left: 15px;
            right: 15px;
            bottom: 15px;
          }

          .rd-gallery-img-card {
            height: 300px;
          }

          .rd-cta-box {
            padding: 44px 20px;
            border-radius: 30px;
          }

          .rd-main-btn,
          .rd-outline-btn {
            width: 100%;
          }
        }
      `}</style>
    </>
  );
}