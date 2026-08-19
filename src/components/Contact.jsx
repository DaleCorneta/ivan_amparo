import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import {
  FiArrowUpRight,
  FiFacebook,
  FiHeart,
  FiInstagram,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";

const contactDetails = [
  {
    label: "Email",
    value: "ivanamparo77@gmail.com",
    href: "mailto:ivanamparo77@gmail.com",
    icon: FiMail,
  },
  {
    label: "Phone",
    value: "0956 306 1848",
    href: "tel:+639563061848",
    icon: FiPhone,
  },
  {
    label: "Based in",
    value: "Baguio City, Philippines",
    icon: FiMapPin,
  },
];

const socialLinks = [
  {
    label: "Facebook",
    handle: "/7ivana",
    href: "https://www.facebook.com/7ivana",
    icon: FiFacebook,
  },
  {
    label: "Instagram",
    handle: "@ivaaaaanz",
    href: "https://www.instagram.com/ivaaaaanz/",
    icon: FiInstagram,
  },
];

const Contact = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const revealItems = section.querySelectorAll("[data-contact-reveal]");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let animation;
    let promptAnimation;

    if (reducedMotion) {
      gsap.set(revealItems, { autoAlpha: 1 });
      return undefined;
    }

    gsap.set(revealItems, { y: 28, autoAlpha: 0 });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        animation = gsap.to(revealItems, {
          y: 0,
          autoAlpha: 1,
          duration: 0.78,
          stagger: 0.08,
          ease: "power3.out",
        });
        promptAnimation = gsap.to(".contact-cta__prompt svg", {
          x: 3,
          y: -3,
          duration: 0.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        observer.disconnect();
      },
      { threshold: 0.08 },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      animation?.kill();
      promptAnimation?.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="ivan-contact" id="contact">
      <div className="ivan-contact__inner">
        <div className="section-heading" data-contact-reveal>
          <span>05 / Contact</span>
          <span className="section-heading__line" aria-hidden="true" />
          <span>Available for select projects</span>
        </div>

        <div className="contact-intro">
          <h2 data-contact-reveal>
            Let’s create something
            <br />
            <span>worth noticing.</span>
          </h2>
          <p data-contact-reveal>
            Have a campaign, identity, or visual idea in mind? Share the brief
            and let’s turn it into clear, purposeful design.
          </p>
        </div>

        <div className="contact-layout">
          <a
            className="contact-cta"
            href="mailto:ivanamparo77@gmail.com?subject=Project%20inquiry"
            data-contact-reveal
          >
            <div className="contact-cta__topline">
              <span>Start a conversation</span>
              <span>Open for inquiries / 2026</span>
            </div>
            <div className="contact-cta__body">
              <span>Tell me about your project</span>
              <h3>Start a project.</h3>
              <span className="contact-cta__prompt">
                <span className="contact-cta__prompt-dot" aria-hidden="true" />
                Click me to send an email
                <FiArrowUpRight aria-hidden="true" />
              </span>
            </div>
            <div className="contact-cta__footer">
              <span>ivanamparo77@gmail.com</span>
              <span className="contact-cta__arrow" aria-hidden="true">
                <FiArrowUpRight />
              </span>
            </div>
          </a>

          <div className="contact-directory" data-contact-reveal>
            <div className="contact-directory__label">
              <span>Direct contact</span>
              <span>03 channels</span>
            </div>

            <div className="contact-list">
              {contactDetails.map((detail, index) => {
                const Icon = detail.icon;
                const content = (
                  <>
                    <span className="contact-item__number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="contact-item__icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="contact-item__content">
                      <small>{detail.label}</small>
                      <strong>{detail.value}</strong>
                    </span>
                    {detail.href && <FiArrowUpRight aria-hidden="true" />}
                  </>
                );

                return detail.href ? (
                  <a className="contact-item" href={detail.href} key={detail.label}>
                    {content}
                  </a>
                ) : (
                  <div className="contact-item" key={detail.label}>
                    {content}
                  </div>
                );
              })}
            </div>

            <div className="contact-socials">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    key={social.label}
                  >
                    <span>
                      <Icon aria-hidden="true" />
                      {social.label}
                    </span>
                    <span>{social.handle}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <footer className="contact-footer" data-contact-reveal>
          <span>© 2026 Ivan Amparo</span>
          <a
            className="contact-footer__credit"
            href="https://corneta-dale-portfolio.vercel.app/"
            target="_blank"
            rel="noreferrer"
          >
            <FiHeart aria-hidden="true" />
            <span>Made with love by Christian Dale Corneta</span>
            <FiArrowUpRight aria-hidden="true" />
          </a>
          <a href="#hero">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
