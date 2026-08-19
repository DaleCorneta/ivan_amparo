import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { FiArrowDownRight } from "react-icons/fi";

const capabilities = [
  {
    number: "01",
    title: "Graphic design & layout",
    detail: "Campaign visuals, posters, flyers, and branded materials.",
  },
  {
    number: "02",
    title: "Digital advertising",
    detail: "Clear, conversion-minded creative for online audiences.",
  },
  {
    number: "03",
    title: "Visual identity & logos",
    detail: "Recognizable marks and visual systems built with purpose.",
  },
  {
    number: "04",
    title: "Social media content",
    detail: "Consistent brand communication across digital platforms.",
  },
];

const About = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const revealItems = section.querySelectorAll("[data-about-reveal]");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let timeline;

    if (reducedMotion) {
      gsap.set(revealItems, { autoAlpha: 1 });
      return undefined;
    }

    gsap.set(revealItems, { y: 24, autoAlpha: 0 });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
        timeline
          .to(revealItems, {
            y: 0,
            autoAlpha: 1,
            duration: 0.75,
            stagger: 0.07,
          })
          .fromTo(
            ".about-statement__rule",
            { scaleX: 0 },
            { scaleX: 1, duration: 0.8, transformOrigin: "left" },
            "-=0.5",
          );

        observer.disconnect();
      },
      { threshold: 0.16 },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      timeline?.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="ivan-about" id="about">
      <div className="ivan-about__inner">
        <div className="section-heading" data-about-reveal>
          <span>02 / About</span>
          <span className="section-heading__line" aria-hidden="true" />
          <a href="#work">
            Explore the work <FiArrowDownRight aria-hidden="true" />
          </a>
        </div>

        <div className="about-intro">
          <h2 data-about-reveal>
            Built for clarity.
            <br />
            <span>Designed for impact.</span>
          </h2>
          <div className="about-intro__copy" data-about-reveal>
            <p>
              I’m Ivan, a graphic designer based in Baguio City. I work across
              brand graphics, digital marketing, and social media—turning
              practical business needs into visual communication that feels
              focused and memorable.
            </p>
            <div className="about-intro__meta">
              <span>Based in</span>
              <strong>Baguio City, Philippines</strong>
            </div>
          </div>
        </div>

        <article className="about-statement" data-about-reveal>
          <div className="about-statement__topline">
            <span>Design approach</span>
            <span>Visual communication / Digital / Brand</span>
          </div>
          <div className="about-statement__rule" aria-hidden="true" />
          <blockquote>
            “Strong design should look considered, communicate quickly, and
            give every brand a distinct visual edge.”
          </blockquote>
          <div className="about-statement__footer">
            <span>Ivan Amparo</span>
            <span>Graphic Designer</span>
          </div>
        </article>

        <div className="about-details">
          <div className="about-details__intro" data-about-reveal>
            <span className="detail-label">Capabilities</span>
            <h3>What I bring to the work.</h3>
            <p>
              A well-rounded design practice supported by the tools and
              platform experience needed to take ideas from concept to rollout.
            </p>
            <div className="tool-list" aria-label="Primary design tools">
              <span>Photoshop</span>
              <span>Illustrator</span>
              <span>Canva</span>
            </div>
          </div>

          <div className="capability-list">
            {capabilities.map((capability) => (
              <article
                className="capability-item"
                data-about-reveal
                key={capability.number}
              >
                <span>{capability.number}</span>
                <div>
                  <h4>{capability.title}</h4>
                  <p>{capability.detail}</p>
                </div>
                <FiArrowDownRight aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
