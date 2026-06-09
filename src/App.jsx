import { useEffect, useMemo, useState } from "react";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "services", label: "Services" },
  { id: "testimonials", label: "Testimonials" },
  { id: "gallery", label: "Gallery" },
  { id: "rules", label: "Rules" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact Us" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  const sections = useMemo(() => NAV_ITEMS.map((x) => x.id), []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("show"));
      return;
    }
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("show"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );

    const observeReveals = (root = document) => {
      root.querySelectorAll?.(".reveal").forEach((el) => {
        if (!el.classList.contains("show")) io.observe(el);
      });
    };

    observeReveals(document);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.classList.contains("reveal") && !node.classList.contains("show")) {
            io.observe(node);
          }
          observeReveals(node);
        });
      }
    });

    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    function navHeight() {
      const nav = document.querySelector(".nav");
      return nav ? nav.getBoundingClientRect().height : 78;
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const offset = navHeight() + 24;
        const y = window.scrollY + offset;

        let current = "home";
        for (const id of sections) {
          const sec = document.getElementById(id);
          if (sec && y >= sec.offsetTop) current = id;
        }
        setActiveId(current);
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const nav = document.querySelector(".nav");
    const navH = nav ? nav.getBoundingClientRect().height : 78;
    const top = window.scrollY + el.getBoundingClientRect().top - (navH + 10);
    window.scrollTo({ top, behavior: "smooth" });
  };

  const onNavClick = (e, id) => {
    e.preventDefault();
    window.history.pushState(null, "", `#${id}`);
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header className="nav" id="top">
        <div className="container nav-inner" aria-label="Primary navigation">
          <a className="brand" href="#home" onClick={(e) => onNavClick(e, "home")} aria-label="Shree Ram Library home">
            <span className="logo-frame" aria-hidden="true">
              <img src="/assets/images/logo.webp" alt="Shree Ram Library logo" />
            </span>
            <span className="brand-text">
              <span className="name">Shree Ram Library</span>
              <span className="tag">Premium Study Space • Abu Road</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Section links">
            {NAV_ITEMS.map((x) => (
              <a
                key={x.id}
                className={activeId === x.id ? "active" : undefined}
                href={`#${x.id}`}
                onClick={(e) => onNavClick(e, x.id)}
              >
                {x.label}
              </a>
            ))}
          </nav>

          <div className="nav-cta">
            <a className="btn primary" href="#contact" onClick={(e) => onNavClick(e, "contact")}>
              Enquire Now
            </a>
            <button
              className="hamburger"
              type="button"
              aria-label="Open menu"
              aria-controls="mobileMenu"
              aria-expanded={menuOpen ? "true" : "false"}
              onClick={() => setMenuOpen(true)}
            >
              <span className="bars" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`overlay${menuOpen ? " open" : ""}`}
        id="mobileMenu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile menu"
        onClick={(e) => {
          if (e.target?.id === "mobileMenu") setMenuOpen(false);
        }}
      >
        <button className="overlay-close" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
          ✕
        </button>
        <div className="overlay-inner">
          <div className="overlay-nav" role="navigation" aria-label="Mobile navigation">
            {NAV_ITEMS.map((x) => (
              <a key={x.id} href={`#${x.id}`} onClick={(e) => onNavClick(e, x.id)}>
                {x.id === "rules" ? "Rules & Guidelines" : x.label}
              </a>
            ))}
            <div className="overlay-cta">
              <a className="btn primary" href="#contact" onClick={(e) => onNavClick(e, "contact")}>
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      </div>

      <main>
        <section className="hero" id="home" aria-label="Hero">
          <div className="container hero-grid">
            <div className="reveal">
              <div className="h-eyebrow">
                <span className="line"></span>
                <span>Abu Road, Rajasthan</span>
              </div>
              <h1 className="title lg">
                Your Perfect <span className="gold">Study Sanctuary</span>
              </h1>
              <p className="subtitle">
                A premium, distraction-free study space crafted for serious students. Individual cabins, high-speed WiFi, fully air-conditioned — everything you need to achieve your goals.
              </p>
              <div className="btn-row">
                <a className="btn primary" href="#services" onClick={(e) => onNavClick(e, "services")}>
                  Explore Facilities
                </a>
                <a className="btn outline-gold" href="#contact" onClick={(e) => onNavClick(e, "contact")}>
                  Get in Touch
                </a>
              </div>
            </div>

            <aside className="hero-card reveal" aria-label="Premium note">
              <h3>Luxury. Discipline. Results.</h3>
              <p>Designed for deep focus with a refined, calm ambiance — so your preparation feels effortless and consistent, every day.</p>
            </aside>
          </div>

          <div className="stats" aria-label="Key highlights">
            <div className="stat reveal">
              <div className="k">2 Flexible Shifts</div>
              <div className="v">Choose what fits you</div>
            </div>
            <div className="stat reveal">
              <div className="k">AC</div>
              <div className="v">Fully Air-Conditioned</div>
            </div>
            <div className="stat reveal">
              <div className="k">24/7 Security</div>
              <div className="v">CCTV monitored spaces</div>
            </div>
          </div>
        </section>

        <section className="section" id="about" aria-label="About Shree Ram Library">
          <div className="container about-grid">
            <div className="photo-card reveal">
              <img src="/assets/images/hall1.jpg" alt="Library interior wide hall" />
              <div className="badge">★ Premium Study Space</div>
            </div>

            <div className="reveal">
              <div className="kicker">About Us</div>
              <h2 className="title md">More Than a Library — A Place to Grow</h2>
              <p className="about-lead">
                Shree Ram Library is a premium study space in Abu Road, built for students who value discipline, comfort, and consistency. Whether you're preparing for competitive exams or building daily study habits, our calm environment and thoughtful facilities help you stay focused and progress faster.
              </p>

              <div className="bullets" aria-label="Key features">
                <div className="bullet">
                  <img className="icon-img" src="/assets/icons/infrastructure.svg" alt="" aria-hidden="true" />
                  <div>
                    <div className="t">Premium Infrastructure</div>
                    <div className="d">AC rooms, individual cabins, cushioned chairs, charging points</div>
                  </div>
                </div>
                <div className="bullet">
                  <img className="icon-img" src="/assets/icons/focus.svg" alt="" aria-hidden="true" />
                  <div>
                    <div className="t">Focused Environment</div>
                    <div className="d">Soundless, distraction-free ambiance</div>
                  </div>
                </div>
                <div className="bullet">
                  <img className="icon-img" src="/assets/icons/advantages.svg" alt="" aria-hidden="true" />
                  <div>
                    <div className="t">Extra Advantages</div>
                    <div className="d">Free competition counselling, newspapers, magazines, CCTV parking</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section services" id="services" aria-label="Services and facilities">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="kicker">Services</div>
                <h2 className="title md" style={{ marginBottom: 0 }}>
                  Everything You Need to Study Better
                </h2>
              </div>
              <p>Premium essentials that remove daily friction — so your energy stays where it matters: on learning.</p>
            </div>

            <div className="grid-3" aria-label="Service list">
              {[
                { icon: "ac.svg", title: "Fully Air-Conditioned", desc: "Comfortable temperature for long, consistent study hours." },
                { icon: "wifi.svg", title: "High-Speed Wi‑Fi", desc: "Reliable connectivity for online tests, lectures, and research." },
                { icon: "water.svg", title: "RO Pure Water", desc: "Clean, safe drinking water throughout the day." },
                { icon: "cabin.svg", title: "Individual Cabins", desc: "Private cabins with cushioned chairs and charging points." },
                { icon: "shifts.svg", title: "Flexible Shifts", desc: "Plans designed to match your daily schedule." },
                { icon: "news.svg", title: "Newspaper & Magazine", desc: "Stay updated with current affairs and reading material." },
                { icon: "counselling.svg", title: "Competition Counselling", desc: "Free guidance from an experienced counsellor." },
                { icon: "parking.svg", title: "Parking & CCTV", desc: "Secure parking with CCTV coverage for peace of mind." },
                { icon: "washroom.svg", title: "Separate Washrooms", desc: "Separate facilities for male and female students." },
              ].map((s) => (
                <div className="card service-card reveal" key={s.title}>
                  <div className="top">
                    <div className="emoji" aria-hidden="true">
                      <img src={`/assets/icons/${s.icon}`} alt="" />
                    </div>
                    <h3 className="title-sm">{s.title}</h3>
                  </div>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Testimonials />

        <section className="section gallery" id="gallery" aria-label="Gallery">
          <div className="container">
            <div className="section-head gallery-head reveal">
              <div>
                <div className="kicker kicker-on-dark">Gallery</div>
                <h2 className="title md title-on-dark" style={{ marginBottom: 0 }}>
                  A Glimpse Inside Shree Ram Library
                </h2>
              </div>
              <p>Real spaces, real focus — crafted to feel premium and calm.</p>
            </div>

            <div className="mosaic" aria-label="Gallery mosaic">
              <figure className="tile span-2 reveal" aria-label="Main Study Hall" style={{ height: "280px" }}>
                <img src="/assets/images/hall1.jpg" alt="Main Study Hall" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <figcaption className="label">Main Study Hall</figcaption>
              </figure>
              <figure className="tile reveal" aria-label="Individual Cabins" style={{ height: "280px" }}>
                <img src="/assets/images/cabins.webp" alt="Individual Cabins" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <figcaption className="label">Individual Cabins</figcaption>
              </figure>

              <figure className="tile reveal" aria-label="Cabin Study Zone" style={{ height: "280px" }}>
                <img src="/assets/images/zone.webp" alt="Cabin Study Zone" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <figcaption className="label">Cabin Study Zone</figcaption>
              </figure>
              <figure className="tile span-2 reveal" aria-label="Library Entrance" style={{ height: "280px" }}>
                <img src="/assets/images/entrance.webp" alt="Library Entrance" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <figcaption className="label">Library Entrance</figcaption>
              </figure>

              <figure className="tile row-3 reveal" aria-label="Building Exterior" style={{ height: "280px" }}>
                <img src="/assets/images/building.webp" alt="Building Exterior" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <figcaption className="label">Building Exterior</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="section" id="rules" aria-label="Rules and guidelines">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="kicker">Rules &amp; Guidelines</div>
                <h2 className="title md" style={{ marginBottom: 0 }}>
                  A calm space needs shared discipline
                </h2>
              </div>
              <p>These guidelines keep the environment quiet, respectful, and focused for everyone.</p>
            </div>

            <div className="rules-grid">
              <div className="panel cream reveal" aria-label="Code of conduct">
                <h3>⚖️ Code of Conduct</h3>
                <ul>
                  <li>🔇 Maintain complete silence in the study hall</li>
                  <li>📳 Mobile phones must be on silent mode at all times</li>
                  <li>🚫 Food and beverages are not allowed inside</li>
                  <li>🐾 Pets are not allowed inside the library</li>
                  <li>📚 Students must carry their own study materials</li>
                  <li>🔒 Personal belongings are the student's own responsibility</li>
                </ul>
              </div>

              <div className="panel navy reveal" aria-label="Library timings">
                <h3>🕐 Library Timings</h3>
                <table className="timings-table" aria-label="Weekly timings">
                  <thead>
                    <tr>
                      <th>Day</th>
                      <th>Timing</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Monday</td><td>8:00 AM – 12:00 AM</td></tr>
                    <tr><td>Tuesday</td><td>8:00 AM – 12:00 AM</td></tr>
                    <tr><td>Wednesday</td><td>8:00 AM – 12:00 AM</td></tr>
                    <tr><td>Thursday</td><td>8:00 AM – 12:00 PM</td></tr>
                    <tr><td>Friday</td><td>8:00 AM – 12:00 AM</td></tr>
                    <tr><td>Saturday</td><td>8:00 AM – 12:00 PM</td></tr>
                    <tr><td>Sunday</td><td>8:00 AM – 12:00 AM</td></tr>
                  </tbody>
                </table>
              </div>

              <div className="panel navy reveal" aria-label="Membership and fee policy">
                <h3>💳 Membership &amp; Fee Policy</h3>
                <div className="on-dark-muted text-semibold">
                  Membership fees are determined by the library management. We offer flexible plans tailored to your study requirements.
                </div>
                <a className="contact-card" href="tel:+918823916722" aria-label="Call Anil Kumar for membership">
                  <div className="who">
                    <div className="n">👤 Anil Kumar</div>
                    <div className="p">+91 88239 16722</div>
                  </div>
                  <div className="tap">Tap to call</div>
                </a>
                <div className="warning">⚠️ Late or absent days do not carry forward in daily plans.</div>
              </div>

              <div className="panel gold reveal" aria-label="General reminders">
                <h3>ℹ️ General Reminders</h3>
                <ul>
                  <li>✅ Arrive on time for your registered shift</li>
                  <li>🪑 Do not occupy seats beyond your registered shift</li>
                  <li>🧹 Keep your cabin clean before leaving</li>
                  <li>🤝 Treat fellow students and staff with respect</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <FAQ />

        <section className="section services" id="contact" aria-label="Contact">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="kicker">Contact Us</div>
                <h2 className="title md" style={{ marginBottom: 0 }}>
                  Get in Touch
                </h2>
              </div>
              <p>Tap to WhatsApp or call — no forms, no waiting.</p>
            </div>

            <div className="contact-grid">
              <div className="info-cards">
                <div className="info reveal">
                  <div className="ico" aria-hidden="true">
                    <img src="/assets/icons/location.svg" alt="" />
                  </div>
                  <div>
                    <p className="k">Address</p>
                    <p className="v">2nd Floor, Above Stylox Showroom, Near Arbuda School, Parsichal, Abu Road, Rajasthan</p>
                  </div>
                </div>
                <div className="info reveal">
                  <div className="ico" aria-hidden="true">
                    <img src="/assets/icons/phone.svg" alt="" />
                  </div>
                  <div>
                    <p className="k">Phone</p>
                    <p className="v">
                      <a href="tel:+919782774534">+91 97827 74534</a>
                      <span style={{ opacity: 0.6 }}> / </span>
                      <a href="tel:+919079129743">+91 90791 29743</a>
                    </p>
                  </div>
                </div>
                <div className="info reveal">
                  <div className="ico" aria-hidden="true">
                    <img src="/assets/icons/clock.svg" alt="" />
                  </div>
                  <div>
                    <p className="k">Hours</p>
                    <p className="v">Monday–Sunday, 6:00 AM – 10:00 PM</p>
                  </div>
                </div>
              </div>

              <aside className="actions reveal" aria-label="Quick actions">
                <h3>Fast enquiry</h3>
                <p>Choose your preferred way to connect.</p>
                <div className="btn-col">
                  <a
                    className="btn whatsapp"
                    href="https://wa.me/919782774534?text=Hello%2C%20I%20want%20to%20enquire%20about%20membership%20at%20Shree%20Ram%20Library%2C%20Abu%20Road."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    🟢 WhatsApp
                  </a>
                  <a className="btn navy" href="tel:+919782774534">
                    📞 Call
                  </a>
                  <a className="btn outline" href="tel:+919079129743">
                    📞 Alternate Call
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <footer aria-label="Footer">
        <div className="container footer-top">
          <div className="footer-brand">
            <a className="brand" href="#home" onClick={(e) => onNavClick(e, "home")} aria-label="Back to home">
              <span className="logo-frame" aria-hidden="true">
                <img src="/assets/images/logo.webp" alt="Shree Ram Library logo" />
              </span>
              <span className="brand-text">
                <span className="name">Shree Ram Library</span>
                <span className="tag">Abu Road, Rajasthan</span>
              </span>
            </a>
            <div className="tagline">Abu Road's premium study space — where silence meets success.</div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <div className="footer-links">
              {NAV_ITEMS.map((x) => (
                <a key={x.id} href={`#${x.id}`} onClick={(e) => onNavClick(e, x.id)}>
                  {x.id === "rules" ? "Rules & Guidelines" : x.label}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <div className="footer-links">
              <a href="tel:+919782774534">📞 +91 97827 74534</a>
              <a href="tel:+919079129743">📞 +91 90791 29743</a>
              <a
                href="https://wa.me/919782774534?text=Hello%2C%20I%20want%20to%20enquire%20about%20membership%20at%20Shree%20Ram%20Library%2C%20Abu%20Road."
                target="_blank"
                rel="noopener noreferrer"
              >
                🟢 WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container">
            <div className="row">
              <div>© 2025 Shree Ram Library, Abu Road. All rights reserved.</div>
              <div style={{ opacity: 0.95 }}>
                2nd Floor, Above Stylox Showroom, Near Arbuda School, Parsichal, Abu Road, Rajasthan
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
