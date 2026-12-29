"use client";

import { useEffect, useState } from "react";

const navigation = [
  { href: "#home", icon: "⌂", label: "Overview" },
  { href: "#services", icon: "◇", label: "What we do" },
  { href: "#approach", icon: "↗", label: "Our approach" },
  { href: "#about", icon: "○", label: "About us" },
];

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? " footer-brand" : ""}`} href="#home" aria-label="Securefront home">
      <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
      <span>securefront<span className="brand-period">.</span></span>
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="site-shell">
      <aside className={`sidebar${menuOpen ? " is-open" : ""}`} id="site-sidebar" aria-label="Main sidebar">
        <Brand />
        <div className="sidebar-label">Navigate</div>
        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map((item, index) => (
            <a
              className={`side-link${index === 0 ? " active" : ""}`}
              href={item.href}
              key={item.href}
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-icon" aria-hidden="true">{item.icon}</span>{item.label}
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <span className="status-dot" />
            <div><strong>On your side.</strong><span>From first question to clear next step.</span></div>
          </div>
          <a className="sidebar-contact" href="mailto:hello@securefront.co.ke">
            <span className="contact-icon" aria-hidden="true">↗</span>
            <span><strong>Let’s talk</strong><small>hello@securefront.co.ke</small></span>
          </a>
          <div className="sidebar-location"><span aria-hidden="true">◎</span> Nairobi, Kenya</div>
        </div>
      </aside>

      <button
        className={`sidebar-backdrop${menuOpen ? " is-visible" : ""}`}
        type="button"
        aria-label="Close navigation"
        onClick={() => setMenuOpen(false)}
        tabIndex={menuOpen ? 0 : -1}
      />

      <div className="page">
        <header className="topbar">
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="site-sidebar"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>
          <div className="breadcrumb"><span>Securefront</span><span className="crumb-slash">/</span><strong>Business confidence</strong></div>
          <a className="topbar-link" href="mailto:hello@securefront.co.ke">Get in touch <span aria-hidden="true">↗</span></a>
        </header>

        <main id="main">
          <section className="hero section-wrap" id="home">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> INDEPENDENT BUSINESS CONSULTANCY <span className="eyebrow-city">· NAIROBI</span></div>
              <h1>Clarity for<br />what comes <span className="serif-word">next.</span></h1>
              <p className="hero-intro">When the stakes are high, the right insight changes everything. We help businesses uncover the facts, strengthen their controls, and move forward with confidence.</p>
              <div className="hero-actions">
                <a className="button button-dark" href="mailto:hello@securefront.co.ke">Talk to our team <span aria-hidden="true">↗</span></a>
                <a className="text-link" href="#services">Explore our services <span aria-hidden="true">↓</span></a>
              </div>
              <div className="hero-proof">
                <div className="proof-avatars" aria-hidden="true"><span>S</span><span>F</span><span>+</span></div>
                <p><strong>Discreet. Thorough. On your side.</strong><br />Practical guidance for complex moments.</p>
              </div>
            </div>

            <div className="hero-art" aria-label="Illustration of a business insight report">
              <div className="art-orbit orbit-one" />
              <div className="art-orbit orbit-two" />
              <div className="art-sun" />
              <div className="art-caption"><span className="caption-dot" /> INSIGHT IN MOTION <span>01 — 03</span></div>
              <div className="report-card">
                <div className="report-top"><span className="report-symbol">sf<span>.</span></span><span className="report-tag">FIELD NOTES&nbsp; / &nbsp;01</span></div>
                <div className="report-rule" />
                <p className="report-kicker">THE CLEAR PICTURE</p>
                <h2>Look closer.<br />Move smarter.</h2>
                <div className="report-graph">
                  <div className="graph-axis"><span>TRUST</span><span>CLARITY</span></div>
                  <svg viewBox="0 0 360 102" role="img" aria-label="Rising insight line graph">
                    <path className="graph-grid" d="M0 22H360M0 51H360M0 80H360" />
                    <path className="graph-area" d="M0 83 C37 79 42 57 78 64 S127 77 163 47 S223 57 251 32 S308 39 360 9V102H0Z" />
                    <path className="graph-line" d="M0 83 C37 79 42 57 78 64 S127 77 163 47 S223 57 251 32 S308 39 360 9" />
                    <circle cx="251" cy="32" r="4" /><circle cx="360" cy="9" r="4" />
                  </svg>
                </div>
                <div className="report-bottom"><span>Good decisions start with good questions.</span><span>↗</span></div>
              </div>
              <div className="art-stamp"><span>SF</span><small>SECUREFRONT<br />NAIROBI · KE</small></div>
            </div>
            <div className="hero-index"><span>01</span><span className="index-line" /><span>04</span></div>
          </section>

          <section className="trust-strip" aria-label="Our services at a glance">
            <div className="trust-inner">
              <span className="trust-label">A steady hand<br />for complex matters</span>
              <span className="trust-item"><span>01</span> Investigations</span>
              <span className="trust-item"><span>02</span> Audits &amp; assurance</span>
              <span className="trust-item"><span>03</span> Legal &amp; regulatory support</span>
            </div>
          </section>

          <section className="services section-wrap" id="services">
            <div className="section-heading">
              <div><div className="eyebrow"><span className="eyebrow-line" /> HOW WE HELP</div><h2>See the whole picture.<br /><span className="serif-word">Then act.</span></h2></div>
              <p>Clear-eyed support when your business needs answers, assurance, or a more confident path through a complex issue.</p>
            </div>
            <div className="service-grid">
              <article className="service-card">
                <div className="service-card-top"><span className="service-number">01 / INVESTIGATIONS</span><span className="service-arrow" aria-hidden="true">↗</span></div>
                <div className="service-icon investigation-icon" aria-hidden="true"><span /><i /></div>
                <h3>Find out what<br />really happened.</h3>
                <p>Independent, discreet fact-finding to help you understand concerns, assess exposure, and decide what to do next.</p>
                <a href="mailto:hello@securefront.co.ke?subject=Investigation%20support" className="card-link">Explore investigations <span aria-hidden="true">→</span></a>
              </article>
              <article className="service-card">
                <div className="service-card-top"><span className="service-number">02 / AUDITS &amp; ASSURANCE</span><span className="service-arrow" aria-hidden="true">↗</span></div>
                <div className="service-icon audit-icon" aria-hidden="true"><span /><span /><span /></div>
                <h3>Make your controls<br />work harder.</h3>
                <p>Practical reviews that surface gaps, test processes, and give your team a stronger foundation for accountability.</p>
                <a href="mailto:hello@securefront.co.ke?subject=Audit%20support" className="card-link">Explore audits <span aria-hidden="true">→</span></a>
              </article>
              <article className="service-card">
                <div className="service-card-top"><span className="service-number">03 / LEGAL &amp; REGULATORY</span><span className="service-arrow" aria-hidden="true">↗</span></div>
                <div className="service-icon legal-icon" aria-hidden="true"><span>§</span></div>
                <h3>Navigate the<br />fine print.</h3>
                <p>Organized, informed support for legal and regulatory challenges, working alongside your leadership and legal counsel.</p>
                <a href="mailto:hello@securefront.co.ke?subject=Legal%20and%20regulatory%20support" className="card-link">Explore legal support <span aria-hidden="true">→</span></a>
              </article>
            </div>
          </section>

          <section className="approach" id="approach">
            <div className="approach-inner section-wrap">
              <div className="approach-visual">
                <div className="approach-ring ring-a" /><div className="approach-ring ring-b" />
                <div className="approach-core"><span>SF</span><small>FOCUS<br />FORWARD</small></div>
                <span className="visual-label label-top">LISTEN FIRST</span><span className="visual-label label-bottom">ACT WITH PURPOSE</span>
                <span className="visual-cross cross-one">+</span><span className="visual-cross cross-two">+</span>
              </div>
              <div className="approach-copy">
                <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> A BETTER WAY THROUGH</div>
                <h2>Serious about the work.<br /><span className="serif-word">Human about it.</span></h2>
                <p>We bring a calm, independent perspective to situations that can feel anything but simple. No noise. No guesswork. Just careful work and useful answers.</p>
                <div className="approach-points">
                  <div><span>01</span><p><strong>Listen without assumptions</strong><small>We start by understanding your context.</small></p></div>
                  <div><span>02</span><p><strong>Follow the facts</strong><small>We look carefully, work discreetly, and explain what we find.</small></p></div>
                  <div><span>03</span><p><strong>Make the next step clear</strong><small>We turn insight into practical options for your team.</small></p></div>
                </div>
              </div>
            </div>
          </section>

          <section className="about section-wrap" id="about">
            <div className="about-label"><span className="eyebrow"><span className="eyebrow-line" /> ROOTED IN NAIROBI</span><span className="about-coordinate">1°17′S&nbsp; 36°49′E</span></div>
            <div className="about-content"><h2>Local perspective.<br /><span className="serif-word">Business-first thinking.</span></h2>
              <div className="about-detail"><p>Securefront is an independent consultancy based in Nairobi, partnering with organizations across Kenya to protect what they’ve built and make decisions with confidence.</p><a className="button button-outline" href="mailto:hello@securefront.co.ke">Start a conversation <span aria-hidden="true">↗</span></a></div>
            </div>
          </section>

          <section className="closing-cta">
            <div className="closing-inner section-wrap"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> A GOOD PLACE TO START</div><h2>Let’s make the<br /><span className="serif-word">next move</span> a clear one.</h2></div>
              <a className="button button-lime" href="mailto:hello@securefront.co.ke">Tell us what’s on your mind <span aria-hidden="true">↗</span></a>
            </div>
          </section>
        </main>

        <footer className="footer section-wrap">
          <Brand footer />
          <span className="footer-copy">Independent thinking. Confident decisions.</span>
          <div className="footer-right"><a href="mailto:hello@securefront.co.ke">hello@securefront.co.ke</a><span>© {new Date().getFullYear()} Securefront</span></div>
        </footer>
      </div>
    </div>
    </>
  );
}
