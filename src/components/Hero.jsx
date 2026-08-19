import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";
import ivanPortrait from "../assets/ivan-portrait.png";

const Hero = () => {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reducedMotion) {
        gsap.set("[data-hero-reveal]", { autoAlpha: 1 });
        return;
      }

      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

      timeline
        .fromTo(
          "[data-hero-reveal]",
          { y: 26, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.08 },
        )
        .fromTo(
          ".portrait-panel__image",
          { scale: 1.04, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, duration: 1.1 },
          "-=0.7",
        )
        .fromTo(
          ".profile-card",
          { x: 18, autoAlpha: 0 },
          { x: 0, autoAlpha: 1, duration: 0.65, stagger: 0.09 },
          "-=0.75",
        );
    }, heroRef);

    return () => context.revert();
  }, []);

  return (
    <section ref={heroRef} className="ivan-hero" id="hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="ivan-hero__inner">
        <div className="hero-copy">
          <div className="availability-label" data-hero-reveal>
            <span aria-hidden="true" /> Available for select projects
          </div>

          <p className="hero-kicker" data-hero-reveal>
            Ivan Amparo — Graphic Designer
          </p>

          <h1 data-hero-reveal>
            Design made
            <br />
            <span>to be noticed.</span>
          </h1>

          <p className="hero-summary" data-hero-reveal>
            I’m a Baguio-based graphic designer creating sharp, effective
            visuals for brands, campaigns, and digital experiences.
          </p>

          <div className="hero-actions" data-hero-reveal>
            <a className="button button--primary" href="#work">
              View selected work <FiArrowDownRight aria-hidden="true" />
            </a>
            <a className="button button--secondary" href="#contact">
              Start a project <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <div className="hero-index" data-hero-reveal>
            <span>01 / Introduction</span>
            <span>Baguio City, PH</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Profile of Ivan Amparo">
          <div className="portrait-panel">
            <div className="portrait-panel__label">
              <span>Visual designer</span>
              <span>2026</span>
            </div>
            <img
              className="portrait-panel__image"
              src={ivanPortrait}
              alt="Ivan Amparo"
            />
            <div className="portrait-panel__corner" aria-hidden="true">
              IA
            </div>
          </div>

          <aside className="profile-card profile-card--identity">
            <span className="profile-card__eyebrow">Profile / 001</span>
            <strong>Ivan Amparo</strong>
            <span>Graphic design & visual communication</span>
          </aside>

          <aside className="profile-card profile-card--tools">
            <span className="profile-card__eyebrow">Core tools</span>
            <div>
              <strong>Ps</strong>
              <strong>Ai</strong>
              <strong>Ca</strong>
            </div>
          </aside>

          <div className="visual-crosshair" aria-hidden="true">
            <span />
            <span />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
