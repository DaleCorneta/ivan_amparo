import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FiMaximize2, FiPlus, FiX } from "react-icons/fi";

const PAGE_SIZE = 12;

const categoryConfig = [
  { slug: "photoshop", label: "Photoshop" },
  { slug: "canva", label: "Canva" },
  { slug: "logo-design", label: "Logo design" },
  { slug: "events", label: "Events" },
  { slug: "digital-ads", label: "Digital ads" },
  { slug: "vouchers-flyers", label: "Vouchers & flyers" },
  { slug: "idea-implementation", label: "Idea implementation" },
];

const categoryLabels = Object.fromEntries(
  categoryConfig.map((category) => [category.slug, category.label]),
);

const archiveModules = import.meta.glob(
  "../assets/work/archive/*.webp",
  { eager: true, import: "default" },
);

const archiveWorks = Object.entries(archiveModules)
  .map(([path, image]) => {
    const fileName = path.split("/").pop().replace(".webp", "");
    const match = fileName.match(/^(.*)-(\d+)$/);
    const category = match?.[1] ?? "photoshop";
    const number = Number(match?.[2] ?? 0);
    const label = categoryLabels[category] ?? category;

    return {
      id: fileName,
      category,
      categoryLabel: label,
      image,
      number,
      title: `${label} work ${String(number).padStart(2, "0")}`,
    };
  })
  .sort((first, second) => {
    const firstCategory = categoryConfig.findIndex(
      (category) => category.slug === first.category,
    );
    const secondCategory = categoryConfig.findIndex(
      (category) => category.slug === second.category,
    );

    return firstCategory - secondCategory || first.number - second.number;
  });

const ArchiveLightbox = ({ work, onClose }) => {
  useEffect(() => {
    if (!work) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, work]);

  if (!work) return null;

  return (
    <div
      className="archive-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Preview of ${work.title}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="archive-lightbox__panel">
        <div className="archive-lightbox__header">
          <div>
            <span>{work.categoryLabel}</span>
            <strong>{work.title}</strong>
          </div>
          <button type="button" onClick={onClose} aria-label="Close preview">
            <FiX aria-hidden="true" />
          </button>
        </div>
        <div className="archive-lightbox__media">
          <img src={work.image} alt={work.title} />
        </div>
      </div>
    </div>
  );
};

const Work = () => {
  const sectionRef = useRef(null);
  const archiveGridRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedArchiveWork, setSelectedArchiveWork] = useState(null);

  const filteredArchive =
    activeCategory === "all"
      ? archiveWorks
      : archiveWorks.filter((work) => work.category === activeCategory);
  const visibleWorks = filteredArchive.slice(0, visibleCount);
  const hasMore = visibleCount < filteredArchive.length;

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setVisibleCount(PAGE_SIZE);
  };

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const revealItems = section.querySelectorAll("[data-work-reveal]");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let timeline;

    if (reducedMotion) {
      gsap.set(revealItems, { autoAlpha: 1 });
      return undefined;
    }

    gsap.set(revealItems, { y: 28, autoAlpha: 0 });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        timeline = gsap.to(revealItems, {
          y: 0,
          autoAlpha: 1,
          duration: 0.78,
          stagger: 0.07,
          ease: "power3.out",
        });
        observer.disconnect();
      },
      { threshold: 0.08 },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      timeline?.kill();
    };
  }, []);

  useLayoutEffect(() => {
    const allItems = archiveGridRef.current?.querySelectorAll(".archive-card");

    if (!allItems?.length) return undefined;

    const items = Array.from(allItems).slice(-PAGE_SIZE);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(items, { autoAlpha: 1 });
      return undefined;
    }

    const animation = gsap.fromTo(
      items,
      { y: 16, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.5,
        stagger: 0.025,
        ease: "power2.out",
      },
    );

    return () => animation.kill();
  }, [activeCategory, visibleCount]);

  return (
    <section ref={sectionRef} className="ivan-work" id="work">
      <div className="ivan-work__inner">
        <div className="section-heading" data-work-reveal>
          <span>03 / Portfolio</span>
          <span className="section-heading__line" aria-hidden="true" />
          <span>Graphic design / Campaigns / Identity</span>
        </div>

        <div className="work-intro">
          <h2 data-work-reveal>
            Work with a
            <br />
            <span>clear purpose.</span>
          </h2>
          <div className="work-intro__copy" data-work-reveal>
            <p>
              A complete collection of commercial design, digital campaigns,
              brand identity, and concept development—created to communicate
              quickly and work effectively in the real world.
            </p>
            <span>
              {archiveWorks.length} works / Seven creative disciplines
            </span>
          </div>
        </div>

        <div className="work-catalog" data-work-reveal>
          <div className="work-catalog__topline">
            <span>Complete portfolio</span>
            <span>Filter by discipline / Click to view</span>
          </div>

          <div className="archive-filters" aria-label="Filter portfolio works">
            <button
              type="button"
              className={activeCategory === "all" ? "is-active" : ""}
              onClick={() => handleCategoryChange("all")}
              aria-pressed={activeCategory === "all"}
            >
              All works <span>{archiveWorks.length}</span>
            </button>
            {categoryConfig.map((category) => {
              const count = archiveWorks.filter(
                (work) => work.category === category.slug,
              ).length;

              return (
                <button
                  type="button"
                  className={
                    activeCategory === category.slug ? "is-active" : ""
                  }
                  onClick={() => handleCategoryChange(category.slug)}
                  aria-pressed={activeCategory === category.slug}
                  key={category.slug}
                >
                  {category.label} <span>{count}</span>
                </button>
              );
            })}
          </div>

          <div className="archive-progress" aria-live="polite">
            <span>
              Showing {visibleWorks.length} of {filteredArchive.length}
            </span>
            <span className="archive-progress__track" aria-hidden="true">
              <span
                style={{
                  width: `${(visibleWorks.length / filteredArchive.length) * 100}%`,
                }}
              />
            </span>
          </div>

          <div className="archive-grid" ref={archiveGridRef}>
            {visibleWorks.map((work, index) => (
              <article className="archive-card" key={work.id}>
                <button
                  type="button"
                  onClick={() => setSelectedArchiveWork(work)}
                  aria-label={`Open ${work.title}`}
                >
                  <div className="archive-card__media">
                    <img
                      src={work.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="archive-card__expand" aria-hidden="true">
                      <FiMaximize2 />
                    </span>
                  </div>
                  <footer>
                    <span>{work.categoryLabel}</span>
                    <strong>
                      {String(index + 1).padStart(2, "0")} / {work.title}
                    </strong>
                  </footer>
                </button>
              </article>
            ))}
          </div>

          <div className="archive-load-more">
            {hasMore ? (
              <button
                type="button"
                onClick={() =>
                  setVisibleCount((currentCount) =>
                    Math.min(currentCount + PAGE_SIZE, filteredArchive.length),
                  )
                }
              >
                <span>
                  Show more
                  <small>
                    {Math.min(PAGE_SIZE, filteredArchive.length - visibleCount)}
                    &nbsp;next works
                  </small>
                </span>
                <FiPlus aria-hidden="true" />
              </button>
            ) : (
              <span>All works displayed</span>
            )}
          </div>
        </div>
      </div>

      <ArchiveLightbox
        work={selectedArchiveWork}
        onClose={() => setSelectedArchiveWork(null)}
      />
    </section>
  );
};

export default Work;
