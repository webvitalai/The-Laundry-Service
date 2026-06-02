import React, { useState } from "react";
import { Container, Row, Col, Modal } from "react-bootstrap";
import {
  Droplets,
  Sparkles,
  Shirt,
  Scissors,
  Truck,
  X,
  ZoomIn,
} from "lucide-react";

export default function Gallery() {
  const galleryItems = [
    {
      category: "Dry Cleaning",
      title: "Premium Suit Care",
      text: "Formalwear cleaned and finished with professional attention.",
      image:
        "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=1200&q=85",
      icon: Shirt,
    },
    {
      category: "Laundry",
      title: "Fresh Folded Laundry",
      text: "Everyday laundry washed, dried and neatly folded.",
      image:
        "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1200&q=85",
      icon: Sparkles,
    },
    {
      category: "Pressing",
      title: "Crisp Shirt Finish",
      text: "Clean shirts and garments pressed for a sharp look.",
      image:
        "https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=1200&q=85",
      icon: Droplets,
    },
    {
      category: "Alterations",
      title: "Tailoring Support",
      text: "Minor repairs and adjustments for better garment fit.",
      image:
        "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1200&q=85",
      icon: Scissors,
    },
    {
      category: "Garment Care",
      title: "Luxury Wardrobe Care",
      text: "Premium clothing refreshed with careful handling.",
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=85",
      icon: Shirt,
    },
    {
      category: "Delivery",
      title: "Ready To Wear Return",
      text: "Fresh garments packed, prepared and returned with care.",
      image:
        "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=85",
      icon: Truck,
    },
    {
      category: "Delicate Care",
      title: "Soft Fabric Cleaning",
      text: "Gentle treatment for clothes that need extra attention.",
      image:
        "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=85",
      icon: Sparkles,
    },
    {
      category: "Premium Finish",
      title: "Clothes On Hangers",
      text: "Cleaned garments returned smooth and presentation ready.",
      image:
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=85",
      icon: Droplets,
    },
    {
      category: "Quality Check",
      title: "Professional Inspection",
      text: "Every garment checked before final packing and return.",
      image:
        "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=1200&q=85",
      icon: Sparkles,
    },
  ];

  const categories = ["All", ...new Set(galleryItems.map((item) => item.category))];

  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <section className="rd-gallery-hero">
        <div className="rd-gallery-overlay"></div>

        <Container>
          <div className="rd-gallery-hero-content rd-reveal">
            <span className="rd-gallery-badge">
              <Droplets size={16} />
              Fresh Work Gallery
            </span>

            <h1>
              Clean, Pressed & Professionally Finished <em>Garment Care.</em>
            </h1>

            <p>
              Explore our dry cleaning, laundry, pressing, delicate fabric care
              and ready-to-wear finishing style for modern customers.
            </p>
          </div>
        </Container>
      </section>

      <section className="rd-gallery-page">
        <Container>
          <div className="rd-section-title rd-reveal">
            <span>Our Work</span>
            <h2>Fresh Clothing Results & Premium Finish</h2>
            <p>
              A visual showcase of clean garments, careful handling, laundry
              preparation and premium garment finishing.
            </p>
          </div>

          <div className="rd-gallery-tabs rd-reveal">
            {categories.map((cat) => (
              <button
                type="button"
                key={cat}
                className={activeCategory === cat ? "active" : ""}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <Row className="g-4">
            {filteredItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <Col lg={4} md={6} key={index} className="rd-reveal">
                  <div
                    className="rd-gallery-card"
                    onClick={() => setSelectedItem(item)}
                  >
                    <img src={item.image} alt={item.title} />

                    <div className="rd-gallery-category">
                      <Icon size={16} />
                      {item.category}
                    </div>

                    <div className="rd-gallery-zoom">
                      <ZoomIn size={22} />
                    </div>

                    <div className="rd-gallery-content">
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </div>
                  </div>
                </Col>
              );
            })}
          </Row>
        </Container>
      </section>

      <section className="rd-gallery-cta">
        <Container>
          <div className="rd-gallery-cta-box rd-reveal">
            <Sparkles size={44} />

            <h2>Want Your Clothes To Look Fresh & Ready To Wear?</h2>

            <p>
              Book dry cleaning, laundry, ironing or collection service and get
              your garments returned with a professional finish.
            </p>
          </div>
        </Container>
      </section>

      <Modal
        show={!!selectedItem}
        onHide={() => setSelectedItem(null)}
        centered
        size="lg"
        className="rd-gallery-modal"
      >
        {selectedItem && (
          <div className="rd-modal-content">
            <button
              type="button"
              className="rd-modal-close"
              onClick={() => setSelectedItem(null)}
            >
              <X size={22} />
            </button>

            <img src={selectedItem.image} alt={selectedItem.title} />

            <div className="rd-modal-info">
              <span>{selectedItem.category}</span>
              <h3>{selectedItem.title}</h3>
              <p>{selectedItem.text}</p>
            </div>
          </div>
        )}
      </Modal>

      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800;900&display=swap");

        * {
          font-family: "Manrope", sans-serif;
        }

        button,
        a,
        a:hover,
        a:focus,
        a:active {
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

        .rd-gallery-hero {
          position: relative;
          min-height: 76vh;
          display: flex;
          align-items: center;
          overflow: hidden;
          background:
            url("https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1900&q=85")
            center/cover no-repeat;
        }

        .rd-gallery-overlay {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 15% 20%, rgba(215,170,95,.28), transparent 28%),
            linear-gradient(
              115deg,
              rgba(5,24,46,.96),
              rgba(9,38,70,.9),
              rgba(43,30,18,.55)
            );
        }

        .rd-gallery-hero-content {
          position: relative;
          z-index: 2;
          max-width: 850px;
          padding: 85px 0;
        }

        .rd-gallery-badge {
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

        .rd-gallery-hero h1 {
          font-size: clamp(44px, 6vw, 82px);
          line-height: 0.98;
          font-weight: 900;
          color: #fff;
          letter-spacing: -2.6px;
          text-shadow: 0 18px 48px rgba(0,0,0,.35);
        }

        .rd-gallery-hero h1 em {
          display: inline-block;
          color: #d7aa5f;
          font-style: italic;
          font-family: Georgia, serif;
        }

        .rd-gallery-hero p {
          margin-top: 22px;
          color: #e8eef8;
          font-size: 18px;
          line-height: 1.9;
          max-width: 720px;
        }

        .rd-gallery-page {
          padding: 95px 0;
          background:
            radial-gradient(circle at top right, rgba(215,170,95,.12), transparent 28%),
            #f7f9fc;
        }

        .rd-section-title {
          text-align: center;
          margin-bottom: 40px;
        }

        .rd-section-title span {
          color: #c79543;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .rd-section-title h2,
        .rd-gallery-cta-box h2 {
          font-size: clamp(34px, 4vw, 58px);
          font-weight: 900;
          color: #0a2342;
          line-height: 1.08;
          letter-spacing: -1.6px;
        }

        .rd-section-title p,
        .rd-gallery-cta-box p {
          margin: 12px auto 0;
          color: #566171;
          max-width: 760px;
          line-height: 1.8;
        }

        .rd-gallery-tabs {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 45px;
        }

        .rd-gallery-tabs button {
          border: 1px solid rgba(10,35,66,.12);
          background: #ffffff;
          color: #0a2342;
          padding: 11px 18px;
          border-radius: 999px;
          font-weight: 900;
          transition: 0.3s ease;
          box-shadow: 0 10px 25px rgba(10,35,66,.05);
        }

        .rd-gallery-tabs button.active,
        .rd-gallery-tabs button:hover {
          background: linear-gradient(135deg, #d7aa5f, #a77835);
          color: #ffffff;
          transform: translateY(-3px);
          box-shadow: 0 16px 34px rgba(167,120,53,.28);
        }

        .rd-gallery-card {
          position: relative;
          overflow: hidden;
          border-radius: 30px;
          height: 380px;
          cursor: pointer;
          box-shadow: 0 22px 60px rgba(10,35,66,.14);
          background: #ffffff;
          transition: 0.38s ease;
        }

        .rd-gallery-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 30px 75px rgba(10,35,66,.2);
        }

        .rd-gallery-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: 0.5s ease;
        }

        .rd-gallery-card:hover img {
          transform: scale(1.1);
        }

        .rd-gallery-card::after {
          content: "";
          position: absolute;
          inset: 0;
          background:
            linear-gradient(
              180deg,
              rgba(7,27,52,.02),
              rgba(7,27,52,.82)
            );
        }

        .rd-gallery-category {
          position: absolute;
          top: 18px;
          left: 18px;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 9px 13px;
          border-radius: 999px;
          background: rgba(255,255,255,.92);
          color: #0a2342;
          font-size: 13px;
          font-weight: 900;
          backdrop-filter: blur(10px);
        }

        .rd-gallery-category svg {
          color: #c79543;
        }

        .rd-gallery-zoom {
          position: absolute;
          top: 18px;
          right: 18px;
          z-index: 2;
          width: 44px;
          height: 44px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,.92);
          color: #c79543;
          opacity: 0;
          transform: translateY(-8px);
          transition: 0.3s ease;
        }

        .rd-gallery-card:hover .rd-gallery-zoom {
          opacity: 1;
          transform: translateY(0);
        }

        .rd-gallery-content {
          position: absolute;
          left: 18px;
          right: 18px;
          bottom: 18px;
          z-index: 2;
          padding: 18px;
          border-radius: 22px;
          background: rgba(255,255,255,.92);
          color: #0a2342;
          backdrop-filter: blur(12px);
        }

        .rd-gallery-content h4 {
          margin: 0;
          font-weight: 900;
        }

        .rd-gallery-content p {
          margin: 5px 0 0;
          color: #566171;
          font-size: 14px;
          line-height: 1.5;
        }

        .rd-gallery-cta {
          padding: 95px 0;
          background:
            radial-gradient(circle at 20% 10%, rgba(215,170,95,.16), transparent 30%),
            linear-gradient(135deg, #071b34, #0a2342);
        }

        .rd-gallery-cta-box {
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

        .rd-gallery-cta-box::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at top right, rgba(215,170,95,.22), transparent 34%);
          pointer-events: none;
        }

        .rd-gallery-cta-box svg,
        .rd-gallery-cta-box h2,
        .rd-gallery-cta-box p {
          position: relative;
          z-index: 1;
        }

        .rd-gallery-cta-box svg {
          color: #d7aa5f;
          margin-bottom: 18px;
        }

        .rd-gallery-cta-box h2 {
          color: #ffffff;
        }

        .rd-gallery-cta-box p {
          color: #dbe4f0;
        }

        .rd-gallery-modal .modal-content {
          border: 0;
          border-radius: 30px;
          overflow: hidden;
          background: transparent;
        }

        .rd-modal-content {
          position: relative;
          background: #ffffff;
          border-radius: 30px;
          overflow: hidden;
          box-shadow: 0 30px 90px rgba(0,0,0,.3);
        }

        .rd-modal-close {
          position: absolute;
          top: 18px;
          right: 18px;
          z-index: 3;
          width: 44px;
          height: 44px;
          border: 0;
          border-radius: 50%;
          background: rgba(255,255,255,.92);
          color: #0a2342;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .rd-modal-content img {
          width: 100%;
          height: 520px;
          object-fit: cover;
        }

        .rd-modal-info {
          padding: 28px;
        }

        .rd-modal-info span {
          color: #c79543;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 1.5px;
        }

        .rd-modal-info h3 {
          margin: 8px 0;
          color: #0a2342;
          font-weight: 900;
        }

        .rd-modal-info p {
          margin: 0;
          color: #566171;
          line-height: 1.8;
        }

        @media(max-width: 575px) {
          .rd-gallery-page,
          .rd-gallery-cta {
            padding: 65px 0;
          }

          .rd-gallery-card {
            height: 315px;
          }

          .rd-modal-content img {
            height: 330px;
          }

          .rd-gallery-hero h1 {
            font-size: 42px;
            letter-spacing: -1.4px;
          }

          .rd-gallery-hero p {
            font-size: 16px;
          }

          .rd-gallery-cta-box {
            padding: 44px 20px;
            border-radius: 30px;
          }
        }
      `}</style>
    </>
  );
}