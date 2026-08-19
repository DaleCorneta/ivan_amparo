import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";

const services = [
  {
    number: "01",
    title: "Brand & visual identity",
    description:
      "Logo development and cohesive visual systems that give a business a recognizable presence.",
    outputs: ["Logo design", "Brand graphics", "Visual direction"],
  },
  {
    number: "02",
    title: "Campaign & advertising design",
    description:
      "Promotional creative built to communicate offers clearly across digital and printed touchpoints.",
    outputs: ["Digital ads", "Posters", "Flyers"],
  },
  {
    number: "03",
    title: "Social media design",
    description:
      "Consistent, platform-aware visuals for ongoing content, launches, and audience engagement.",
    outputs: ["Content systems", "Campaign posts", "Social assets"],
  },
  {
    number: "04",
    title: "Photo manipulation & layout",
    description:
      "Polished image treatments and structured layouts that bring products and ideas into focus.",
    outputs: ["Image editing", "Compositing", "Marketing layouts"],
  },
  {
    number: "05",
    title: "Email marketing",
    description:
      "Branded email creative designed to communicate offers clearly, support campaigns, and encourage action.",
    outputs: ["Email campaigns", "Newsletter design", "Promotional creative"],
  },
];

const Services = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const revealItems = section.querySelectorAll("[data-service-reveal]");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let timeline;

    if (reducedMotion) {
      gsap.set(revealItems, { autoAlpha: 1 });
      return undefined;
    }

    gsap.set(revealItems, { y: 26, autoAlpha: 0 });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        timeline = gsap.to(revealItems, {
          y: 0,
          autoAlpha: 1,
          duration: 0.76,
          stagger: 0.065,
          ease: "power3.out",
        });
        observer.disconnect();
      },
      { threshold: 0.1 },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      timeline?.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="ivan-services" id="services">
      <div className="ivan-services__inner">
        <div className="section-heading" data-service-reveal>
          <span>04 / Services</span>
          <span className="section-heading__line" aria-hidden="true" />
          <a href="#contact">
            Start a conversation <FiArrowDownRight aria-hidden="true" />
          </a>
        </div>

        <div className="services-intro">
          <h2 data-service-reveal>
            How can I help
            <br />
            <span>your brand?</span>
          </h2>
          <p data-service-reveal>
            Flexible design support for businesses that need stronger visual
            communication—from a single campaign asset to a more consistent
            brand presence.
          </p>
        </div>

        <div className="services-layout">
          <aside className="services-callout" data-service-reveal>
            <div className="services-callout__topline">
              <span>Design support</span>
              <span>Available remotely</span>
            </div>
            <h3>One clear visual partner, from concept to rollout.</h3>
            <p>
              Every engagement can be shaped around the actual objective,
              platform, timeline, and deliverables your project needs.
            </p>
            <a href="#contact">
              Tell me about your project <FiArrowUpRight aria-hidden="true" />
            </a>
          </aside>

          <div className="service-list">
            {services.map((service) => (
              <article
                className="service-item"
                data-service-reveal
                key={service.number}
              >
                <div className="service-item__heading">
                  <span>{service.number}</span>
                  <h3>{service.title}</h3>
                  <FiArrowUpRight aria-hidden="true" />
                </div>
                <p>{service.description}</p>
                <div className="service-item__outputs">
                  {service.outputs.map((output) => (
                    <span key={output}>{output}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
