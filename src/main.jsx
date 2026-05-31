import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { article, articleImages, introText, videos } from "./content.js";

const sectionIds = ["intro", "film", "article", "cases"];

function useActiveSection() {
  const [activeSection, setActiveSection] = React.useState("intro");

  React.useEffect(() => {
    const readActiveSection = () => {
      const offset = window.innerHeight * 0.45;
      const current = sectionIds.reduce((activeId, id) => {
        const section = document.getElementById(id);
        if (!section) return activeId;
        return section.getBoundingClientRect().top <= offset ? id : activeId;
      }, "intro");

      setActiveSection(current);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top))[0];

        if (visible?.target?.dataset?.navMarker) {
          setActiveSection(visible.target.dataset.navMarker);
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
    );

    document.querySelectorAll("[data-nav-marker]").forEach((marker) => observer.observe(marker));
    readActiveSection();
    const activeSectionTimer = window.setInterval(readActiveSection, 280);
    window.addEventListener("resize", readActiveSection);

    return () => {
      window.clearInterval(activeSectionTimer);
      observer.disconnect();
      window.removeEventListener("resize", readActiveSection);
    };
  }, []);

  return activeSection;
}

function useRevealOnView() {
  React.useEffect(() => {
    const items = Array.from(document.querySelectorAll("[data-reveal]"));
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      items.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.18 }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

function App() {
  const activeSection = useActiveSection();
  const [selectedCase, setSelectedCase] = React.useState(videos.find((video) => video.type === "short")?.id);
  const mainVideo = videos.find((video) => video.type === "main");
  const shortVideos = videos.filter((video) => video.type === "short");

  useRevealOnView();

  return (
    <>
      <SiteNav activeSection={activeSection} />
      <main>
        <Hero />
        <IntroSection />
        <MainVideoSection video={mainVideo} />
        <ArticleSection />
        <CaseVideosSection
          videos={shortVideos}
          selectedCase={selectedCase}
          onSelectCase={setSelectedCase}
        />
      </main>
      <SiteFooter />
    </>
  );
}

function SiteNav({ activeSection }) {
  const navItems = [
    { id: "intro", label: "Intro" },
    { id: "film", label: "Film" },
    { id: "article", label: "Article" },
    { id: "cases", label: "Cases" }
  ];

  return (
    <header className="site-nav" aria-label="Project navigation">
      <a className="brand-pill" href="#top" aria-label="Seeing Isn't Believing home">
        Seeing Isn't Believing
      </a>
      <nav className="nav-pill" aria-label="Section navigation">
        {navItems.map((item) => (
          <a
            className={activeSection === item.id ? "nav-link is-active" : "nav-link"}
            href={`#${item.id}`}
            key={item.id}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <a className="nav-cta" href="#article">
        Read article
      </a>
    </header>
  );
}

function Hero() {
  const heroVideo = videos.find((video) => video.type === "main");

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <video
          className="hero-background-video"
          src={heroVideo?.src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-copy" data-reveal>
        <p className="hero-kicker">AI ethics showcase</p>
        <h1 id="hero-title">Seeing Isn't Believing</h1>
        <p className="hero-subtitle">
          Three AI deception stories across family chats, classrooms, and online marketplaces.
        </p>
        <div className="hero-actions" aria-label="Primary actions">
          <a className="button button-primary" href="#film">
            Watch video
          </a>
          <a className="button button-glass" href="#article">
            Read article
          </a>
        </div>
      </div>
    </section>
  );
}

function IntroSection() {
  return (
    <section className="intro-section" id="intro" aria-labelledby="intro-title">
      <span className="nav-marker" data-nav-marker="intro" aria-hidden="true" />
      <div className="intro-shell">
        <div className="intro-copy" data-reveal>
          <span className="section-chip">Before the article</span>
          <h2 id="intro-title">A project about ordinary lies made easier by AI.</h2>
          <p>{introText}</p>
        </div>
        <div className="intro-collage" data-reveal aria-label="Investigation image collage">
          <figure className="collage-card collage-card-wide">
            <img src={articleImages.image3.src} alt={articleImages.image3.alt} />
          </figure>
          <figure className="collage-card collage-card-phone">
            <img src={articleImages.image2.src} alt={articleImages.image2.alt} />
          </figure>
          <figure className="collage-card collage-card-small">
            <img src={articleImages.image5.src} alt={articleImages.image5.alt} />
          </figure>
        </div>
      </div>
    </section>
  );
}

function ArticleSection() {
  return (
    <article className="article-section" id="article" aria-labelledby="article-title">
      <span className="nav-marker" data-nav-marker="article" aria-hidden="true" />
      <header className="article-hero" data-reveal>
        <span className="section-chip">News article</span>
        <h2 id="article-title">{article.title}</h2>
        <p className="article-byline">{article.byline}</p>
      </header>
      <div className="article-body">
        <div className="article-lead" data-reveal>
          {article.lead.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ArticleImage imageId="image1" variant="full" />
        {article.sections.map((section, index) => (
          <ArticleStorySection key={section.title} section={section} index={index} />
        ))}
      </div>
    </article>
  );
}

function ArticleStorySection({ section, index }) {
  const nodes = buildStoryNodes(section);
  const storyLabels = ["Family group chat", "Academic integrity", "Marketplace trust", "Response", "Conclusion"];

  return (
    <section className={section.closing ? "story-section story-section-closing" : "story-section"}>
      <header className="story-header" data-reveal>
        <span className="story-label">{storyLabels[index]}</span>
        <h3>{section.title}</h3>
      </header>
      {section.closing ? (
        <aside className="closing-note" data-reveal>
          Doubt is not a weakness. It is a survival skill.
        </aside>
      ) : null}
      {nodes}
    </section>
  );
}

function buildStoryNodes(section) {
  const nodes = [];
  const placements = section.imagePlacements || {};
  const explicitImageIds = section.images || [];

  section.paragraphs.forEach((paragraph, paragraphIndex) => {
    nodes.push(
      <p className="story-paragraph" data-reveal key={`${section.title}-p-${paragraphIndex}`}>
        {paragraph}
      </p>
    );

    Object.entries(placements).forEach(([imageId, placement]) => {
      if (placement === paragraphIndex + 1) {
        nodes.push(
          <ArticleImage
            imageId={imageId}
            key={imageId}
            variant={imageId === "image4" ? "wide" : "full"}
          />
        );
      }
    });

    if (section.imageAfterParagraph === paragraphIndex + 1 && explicitImageIds[0]) {
      nodes.push(<ArticleImage imageId={explicitImageIds[0]} key={explicitImageIds[0]} variant="wide" />);
    }
  });

  if (!section.imageAfterParagraph && !section.imagePlacements) {
    explicitImageIds.forEach((imageId) => {
      nodes.push(
        <ArticleImage
          imageId={imageId}
          key={imageId}
          variant={imageId === "image2" ? "phone" : "wide"}
        />
      );
    });
  }

  return nodes;
}

function ArticleImage({ imageId, variant = "wide" }) {
  const image = articleImages[imageId];

  return (
    <figure className={`article-figure article-figure-${variant}`} data-reveal>
      <img src={image.src} alt={image.alt} loading="lazy" />
      <figcaption>{image.caption}</figcaption>
    </figure>
  );
}

function MainVideoSection({ video }) {
  return (
    <section className="film-section" id="film" aria-labelledby="film-title">
      <span className="nav-marker" data-nav-marker="film" aria-hidden="true" />
      <div className="film-shell">
        <div className="film-copy" data-reveal>
          <span className="section-chip">Video essay</span>
          <h2 id="film-title">The full investigation, told on screen.</h2>
          <p>
            A horizontal video essay connects the three cases into one question about truth, trust, and responsibility.
          </p>
        </div>
        <MediaFigure video={video} className="main-video" />
      </div>
    </section>
  );
}

function CaseVideosSection({ videos, selectedCase, onSelectCase }) {
  const activeVideo = videos.find((video) => video.id === selectedCase) || videos[0];
  const [videoVersion, setVideoVersion] = React.useState(0);
  const firstVideoId = videos[0]?.id;
  const caseListRef = React.useRef(null);
  const caseButtonRefs = React.useRef({});

  React.useEffect(() => {
    const list = caseListRef.current;
    const button = caseButtonRefs.current[activeVideo.id];
    if (!list || !button) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = prefersReducedMotion ? "auto" : "smooth";

    if (activeVideo.id === firstVideoId) {
      list.scrollTo({ left: 0, behavior });
      return;
    }

    button.scrollIntoView({ behavior, block: "nearest", inline: "center" });
  }, [activeVideo.id, videoVersion, firstVideoId]);

  const handleCaseSelect = (videoId) => {
    onSelectCase(videoId);
    setVideoVersion((version) => version + 1);
  };

  return (
    <section className="cases-section" id="cases" aria-labelledby="cases-title">
      <span className="nav-marker" data-nav-marker="cases" aria-hidden="true" />
      <div className="cases-shell">
        <header className="cases-header" data-reveal>
          <span className="section-chip">Case videos</span>
          <h2 id="cases-title">Three short cases, one shared trust problem.</h2>
        </header>
        <div className="case-layout">
          <div className="case-list" role="tablist" aria-label="Case video selector" ref={caseListRef}>
            {videos.map((video) => (
              <button
                className={activeVideo.id === video.id ? "case-button is-active" : "case-button"}
                key={video.id}
                ref={(element) => {
                  caseButtonRefs.current[video.id] = element;
                }}
                type="button"
                role="tab"
                aria-selected={activeVideo.id === video.id}
                aria-controls="case-video-panel"
                onClick={() => handleCaseSelect(video.id)}
              >
                <span>{video.kicker}</span>
                <strong>{video.title}</strong>
              </button>
            ))}
          </div>
          <div className="case-panel" id="case-video-panel" role="tabpanel" data-reveal>
            <MediaFigure
              video={activeVideo}
              className="case-video"
              mediaKey={`${activeVideo.id}-${videoVersion}`}
              actions={
                <button className="case-replay-button" type="button" onClick={() => handleCaseSelect(activeVideo.id)}>
                  Replay video
                </button>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function MediaFigure({ video, className = "", mediaKey, actions }) {
  return (
    <figure className={`media-figure ${className}`} data-reveal>
      <div className="video-frame">
        <video key={mediaKey} src={video.src} controls preload="metadata" playsInline />
      </div>
      <figcaption>
        <span>{video.kicker}</span>
        <strong>{video.caption}</strong>
        {actions ? <div className="media-actions">{actions}</div> : null}
      </figcaption>
    </figure>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>Created by Yijun Liu, Junming Zhang, Shuozhen Zhang, Wanqi Cai, Xinyuan Zhang, and Xinger Zhong.</p>
      <a href="#top">Back to top</a>
    </footer>
  );
}

createRoot(document.getElementById("root")).render(<App />);
