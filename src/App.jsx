import "./App.css";

const HERO_IMAGE =
  "https://volzero.com/img/article/105582_75266.jpg";

const GALLERY_IMAGES = [
  "https://volzero.com/img/article/105582_37378.jpg",
  "https://volzero.com/img/article/105582_10284.jpg",
  "https://volzero.com/img/article/105582_51432.jpg",
];

function App() {
  const callFeranoz = () => {
    window.location.href = "tel:+918978387668";
  };

  const openDirections = () => {
    window.open(
      "https://www.google.com/maps/search/?api=1&query=Feranoz+Banjara+Hills+Hyderabad",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="site-shell">
      <div className="concept-bar">
        CONCEPT REDESIGN • UNOFFICIAL DEMO FOR FERANOZ
      </div>

      <header className="navbar">
        <a
          href="#home"
          className="brand"
          aria-label="Feranoz home"
        >
          <span className="brand-script">
            Feranoz
          </span>

          <small>
            PATISSERIE & CAFÉ
          </small>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#experience">Experience</a>
          <a href="#gallery">Gallery</a>
          <a href="#visit">Visit</a>
        </nav>

        <button
          className="nav-cta"
          onClick={openDirections}
        >
          Visit Feranoz
        </button>
      </header>

      <main>
        <section
          className="hero"
          id="home"
        >
          <img
            src={HERO_IMAGE}
            alt="Feranoz cafe interior"
            className="hero-image"
          />

          <div className="hero-overlay" />

          <div className="hero-copy">
            <p className="eyebrow">
              BANJARA HILLS • HYDERABAD
            </p>

            <h1>
              Patisserie,
              <br />
              perfected.
            </h1>

            <p className="hero-text">
              Elegant desserts, specialty coffee and comforting
              savouries in a warm European-inspired café setting.
            </p>

            <div className="hero-actions">
              <a
                href="#menu"
                className="primary-btn"
              >
                Explore Menu
              </a>

              <button
                className="secondary-btn"
                onClick={openDirections}
              >
                Get Directions
              </button>
            </div>

            <div className="hero-meta">
              <div>
                <span>OPEN</span>
                <strong>
                  11:00 AM – 10:30 PM
                </strong>
              </div>

              <div>
                <span>LOCATION</span>
                <strong>
                  Road 7, Banjara Hills
                </strong>
              </div>

              <div>
                <span>CALL</span>
                <strong>
                  +91 89783 87668
                </strong>
              </div>
            </div>
          </div>

          <div className="hero-card">
            <p className="mini-label">
              A FERANOZ CLASSIC
            </p>

            <h3>
              Belgian Hot Chocolate
            </h3>

            <p>
              Rich, indulgent Belgian chocolate made for slow
              evenings and sweet conversations.
            </p>

            <div className="hero-card-line" />

            <p className="mini-label">
              ALSO EXPLORE
            </p>

            <ul>
              <li>Opera Cake</li>
              <li>Blueberry Cheesecake</li>
              <li>Croissants</li>
              <li>Italian favourites</li>
            </ul>

            <a href="#menu">
              See featured menu →
            </a>
          </div>
        </section>

        <section className="story-strip">
          <span>PASTRY</span>
          <i>•</i>
          <span>COFFEE</span>
          <i>•</i>
          <span>ITALIAN</span>
          <i>•</i>
          <span>DESSERTS</span>
          <i>•</i>
          <span>CAFÉ CULTURE</span>
        </section>

        <section
          className="menu-section"
          id="menu"
        >
          <div className="section-head">
            <p>
              FEATURED MENU
            </p>

            <h2>
              Something for every mood.
            </h2>

            <span>
              A selection inspired by Feranoz&apos;s current public
              menu.
            </span>
          </div>

          <div className="menu-grid">
            <article className="menu-card">
              <img
                className="menu-image"
                src="https://images.unsplash.com/photo-1783473797073-b5b803694685?auto=format&fit=crop&w=1200&q=80"
                alt="Blueberry cheesecake"
              />

              <div className="menu-card-body">
                <div className="menu-number">
                  01
                </div>

                <p className="menu-tag">
                  DESSERT
                </p>

                <h3>
                  Blueberry Cheesecake
                </h3>

                <p>
                  New York-style cheesecake with a biscuit base and
                  blueberry topping.
                </p>
              </div>
            </article>

            <article className="menu-card featured-card">
              <img
                className="menu-image"
                src="https://images.unsplash.com/photo-1541781304420-38fd3dd748ac?auto=format&fit=crop&w=1200&q=80"
                alt="Opera cake"
              />

              <div className="menu-card-body">
                <div className="menu-number">
                  02
                </div>

                <p className="menu-tag">
                  CAKE
                </p>

                <h3>
                  Opera Cake
                </h3>

                <p>
                  A French classic with almond sponge, coffee notes
                  and elegant layered richness.
                </p>
              </div>
            </article>

            <article className="menu-card">
              <img
                className="menu-image"
                src="https://images.unsplash.com/photo-1646388022965-2bfa12635f01?auto=format&fit=crop&w=1200&q=80"
                alt="Belgian hot chocolate"
              />

              <div className="menu-card-body">
                <div className="menu-number">
                  03
                </div>

                <p className="menu-tag">
                  BEVERAGE
                </p>

                <h3>
                  Belgian Hot Chocolate
                </h3>

                <p>
                  Signature hot chocolate made with a rich Belgian
                  chocolate blend.
                </p>
              </div>
            </article>

            <article className="menu-card">
              <img
                className="menu-image"
                src="https://images.unsplash.com/photo-1774806189229-ed02b4f77de1?auto=format&fit=crop&w=1200&q=80"
                alt="Margherita pizza"
              />

              <div className="menu-card-body">
                <div className="menu-number">
                  04
                </div>

                <p className="menu-tag">
                  SAVOURY
                </p>

                <h3>
                  Margherita Pizza
                </h3>

                <p>
                  Classic Italian comfort with marinara, mozzarella
                  and a crisp base.
                </p>
              </div>
            </article>
          </div>

          <div className="category-row">
            <span>Cakes</span>
            <span>Desserts</span>
            <span>Croissants</span>
            <span>Pizza</span>
            <span>Pasta</span>
            <span>Iced Coffee</span>
          </div>
        </section>

        <section
          className="experience"
          id="experience"
        >
          <div className="experience-copy">
            <p className="eyebrow dark">
              THE EXPERIENCE
            </p>

            <h2>
              More than a café stop.
            </h2>

            <p>
              Feranoz pairs classic European details with warm wood,
              cane seating and elegant patisserie displays — creating
              a space that feels polished without losing comfort.
            </p>

            <div className="experience-points">
              <div>
                <strong>01</strong>
                <span>
                  Refined patisserie experience
                </span>
              </div>

              <div>
                <strong>02</strong>
                <span>
                  European-inspired interiors
                </span>
              </div>

              <div>
                <strong>03</strong>
                <span>
                  Coffee, desserts & savouries
                </span>
              </div>
            </div>
          </div>

          <div className="experience-visual">
            <img
              src="https://volzero.com/img/article/105582_10284.jpg"
              alt="Feranoz patisserie counter"
            />
          </div>
        </section>

        <section
          className="gallery-section"
          id="gallery"
        >
          <div className="section-head centered">
            <p>
              INSIDE FERANOZ
            </p>

            <h2>
              A café worth staying for.
            </h2>
          </div>

          <div className="gallery-grid">
            {GALLERY_IMAGES.map((src, index) => (
              <div
                className="gallery-card"
                key={src}
              >
                <img
                  src={src}
                  alt={`Feranoz interior view ${index + 1}`}
                />
              </div>
            ))}
          </div>
        </section>

        <section
          className="visit-section"
          id="visit"
        >
          <div className="visit-card">
            <p className="eyebrow dark">
              VISIT FERANOZ
            </p>

            <h2>
              Banjara Hills
            </h2>

            <p className="visit-address">
              8-2-542/V/8, Road 7,
              <br />
              Banjara Hills, Hyderabad
            </p>

            <div className="visit-info">
              <div>
                <span>
                  Hours
                </span>

                <strong>
                  11:00 AM – 10:30 PM
                </strong>
              </div>

              <div>
                <span>
                  Phone
                </span>

                <strong>
                  +91 89783 87668
                </strong>
              </div>
            </div>

            <div className="visit-actions">
              <button
                className="primary-dark"
                onClick={openDirections}
              >
                Get Directions
              </button>

              <button
                className="outline-dark"
                onClick={callFeranoz}
              >
                Call Café
              </button>
            </div>
          </div>

          <div className="visit-note">
            <span>
              Feranoz
            </span>

            <p>
              Concept website created as an independent redesign
              proposal. Branding, photography and business details
              remain the property of their respective owners.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <span className="brand-script footer-logo">
            Feranoz
          </span>

          <small>
            CONCEPT REDESIGN
          </small>
        </div>

        <p>
          Designed as a portfolio/demo concept for presentation
          purposes.
        </p>
      </footer>
    </div>
  );
}

export default App;