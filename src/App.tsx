import { FormEvent, useEffect, useRef, useState } from "react";
import Signup from "./Signup";
import { ArrowIcon, SearchIcon } from "./icons";

type Story = {
  category: string;
  title: string;
  excerpt: string;
  date: string;
  read: string;
  tone: string;
  visual: string;
};

const stories: Story[] = [
  {
    category: "Field Notes",
    title: "The quiet ritual of a very long lunch",
    excerpt:
      "On an island where time is measured in shared plates, a table by the water teaches us how to slow down.",
    date: "May 24, 2025",
    read: "6 min read",
    tone: "#CF5C3F",
    visual: "table",
  },
  {
    category: "Design",
    title: "Rooms that remember",
    excerpt:
      "Inside the thoughtful restoration of a centuries-old house, where every worn surface has a story.",
    date: "May 18, 2025",
    read: "8 min read",
    tone: "#86967E",
    visual: "room",
  },
  {
    category: "People",
    title: "A maker, a loom, and the color blue",
    excerpt:
      "Meeting the textile artist keeping a family language alive, one patient thread at a time.",
    date: "May 10, 2025",
    read: "5 min read",
    tone: "#B99A68",
    visual: "loom",
  },
];

function StoryVisual({ story, index }: { story: Story; index: number }) {
  return (
    <div className={`story-visual story-visual--${story.visual}`}>
      {index === 0 && (
        <>
          <div className="plate plate-one" />
          <div className="plate plate-two" />
          <div className="glass" />
          <div className="napkin" />
        </>
      )}
      {index === 1 && (
        <>
          <div className="arch" />
          <div className="chair" />
          <div className="sun-patch" />
        </>
      )}
      {index === 2 && (
        <>
          <div className="thread thread-one" />
          <div className="thread thread-two" />
          <div className="thread thread-three" />
          <div className="wood-bar" />
        </>
      )}
      <span className="story-number">0{index + 1}</span>
    </div>
  );
}

const isSignupRoute = () => /^#\/?signup\/?$/.test(window.location.hash);

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const [signup, setSignup] = useState(isSignupRoute);
  const previousRoute = useRef(signup);

  useEffect(() => {
    const syncRoute = () => setSignup(isSignupRoute());
    window.addEventListener("hashchange", syncRoute);
    return () => window.removeEventListener("hashchange", syncRoute);
  }, []);

  useEffect(() => {
    if (previousRoute.current === signup) return;
    previousRoute.current = signup;
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [signup]);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  const submitNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setNotice(`You're on the list, ${data.get("email")}.`);
    form.reset();
  };

  const scrollToStories = () => {
    document.getElementById("stories")?.scrollIntoView({ behavior: "smooth" });
  };

  const filteredStories = stories.filter((story) =>
    `${story.title} ${story.category} ${story.excerpt}`.toLowerCase().includes(query.toLowerCase()),
  );

  if (signup) return <Signup />;

  return (
    <main>
      <header className="site-header">
        <button
          className="menu-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <a href="#" className="wordmark" aria-label="Morrow home">
          MORROW
        </a>
        <nav className={menuOpen ? "nav-links nav-links--open" : "nav-links"}>
          <a href="#stories" onClick={() => setMenuOpen(false)}>
            Stories
          </a>
          <a href="#journal" onClick={() => setMenuOpen(false)}>
            Journal
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
          <a href="#/signup" onClick={() => setMenuOpen(false)}>
            Sign up
          </a>
        </nav>
        <button
          className="search-button"
          aria-label="Search stories"
          onClick={() => setSearchOpen(true)}
        >
          <SearchIcon />
        </button>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <img
          src="/images/aegean-dusk.png"
          alt="A whitewashed coastal village overlooking the Aegean Sea at dusk"
          className="hero-image"
        />
        <div className="hero-shade" />
        <div className="hero-kicker">Volume 08 · The Mediterranean</div>
        <div className="hero-copy">
          <p className="eyebrow">Dispatches from the Aegean</p>
          <h1 id="hero-title">
            Where the light
            <br />
            <em>lingers</em>
          </h1>
          <p className="hero-deck">
            A slow journey through the islands, in search of old stories, generous tables, and the
            particular magic of the evening hour.
          </p>
          <button className="text-link text-link--light" onClick={scrollToStories}>
            Read the story <ArrowIcon />
          </button>
        </div>
        <p className="hero-credit">Photographed in the Cyclades</p>
        <button className="hero-scroll" onClick={scrollToStories} aria-label="Scroll to stories">
          <span>Explore</span>
          <span className="scroll-line" />
        </button>
      </section>

      <section className="intro" id="journal">
        <p className="section-label">The latest</p>
        <div className="intro-copy">
          <h2>
            Stories for the
            <br />
            curious at heart.
          </h2>
          <p>
            Morrow is an independent journal about places, people, and the quiet details that give
            life its texture. We travel slowly, look closely, and tell stories worth keeping.
          </p>
        </div>
      </section>

      <section className="stories-grid" id="stories">
        {stories.map((story, index) => (
          <article className="story-card" key={story.title}>
            <a href={`#story-${index + 1}`} aria-label={`Read ${story.title}`}>
              <StoryVisual story={story} index={index} />
            </a>
            <div className="story-meta">
              <span style={{ color: story.tone }}>{story.category}</span>
              <span>{story.read}</span>
            </div>
            <h3 id={`story-${index + 1}`}>
              <a href={`#story-${index + 1}`}>{story.title}</a>
            </h3>
            <p>{story.excerpt}</p>
            <div className="story-footer">
              <time>{story.date}</time>
              <a href={`#story-${index + 1}`} aria-label={`Open ${story.title}`}>
                <ArrowIcon diagonal />
              </a>
            </div>
          </article>
        ))}
      </section>

      <section className="quote-band" id="about">
        <p className="section-label">A note from the road</p>
        <blockquote>
          “Travel makes the familiar strange,
          <br />
          and the strange feel like <em>home</em>.”
        </blockquote>
        <p className="quote-signoff">— The editors</p>
      </section>

      <section className="newsletter">
        <div>
          <p className="section-label">Letters from Morrow</p>
          <h2>
            A little wonder,
            <br />
            delivered slowly.
          </h2>
        </div>
        <div className="newsletter-right">
          <p>
            Occasional notes from the road, new stories, and beautiful things we think are worth
            your time.
          </p>
          <form onSubmit={submitNewsletter}>
            <label htmlFor="email">Email address</label>
            <div className="input-row">
              <input id="email" name="email" type="email" placeholder="you@example.com" required />
              <button type="submit" aria-label="Subscribe">
                <ArrowIcon />
              </button>
            </div>
          </form>
          <p className="form-notice" aria-live="polite">
            {notice}
          </p>
        </div>
      </section>

      <footer>
        <a href="#" className="wordmark wordmark--footer">
          MORROW
        </a>
        <p>Independent stories for curious minds.</p>
        <div className="footer-links">
          <a href="#about">Instagram</a>
          <a href="#about">Pinterest</a>
          <a href="#about">Contact</a>
          <a href="#/signup">Sign up</a>
        </div>
        <span>© 2025 Morrow Journal</span>
      </footer>

      {searchOpen && (
        <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search stories">
          <button
            className="search-close"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
          >
            Close
          </button>
          <div className="search-inner">
            <p className="section-label">Search the journal</p>
            <div className="search-field">
              <SearchIcon />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Type a word or place"
                aria-label="Search query"
              />
            </div>
            {query && (
              <div className="search-results">
                {filteredStories.length ? (
                  filteredStories.map((story) => (
                    <button
                      key={story.title}
                      onClick={() => {
                        setSearchOpen(false);
                        setTimeout(scrollToStories, 0);
                      }}
                    >
                      <span>{story.category}</span>
                      {story.title}
                    </button>
                  ))
                ) : (
                  <p>No stories found. Try another search.</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
