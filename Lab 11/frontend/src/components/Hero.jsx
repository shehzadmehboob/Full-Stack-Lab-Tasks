export default function Hero({ onSelectTag }) {
  const tags = ['Builder', 'Collector', 'Prankster', 'Thinker', 'Explorer'];

  return (
    <div className="container mt-2" id="home">
      <header className="hero">
        <div className="row g-0 align-items-stretch">
          <div className="col-lg-6 p-4 p-md-5">
            <h1>Small cool stuff, chosen for who you are.</h1>
            <p
              className="my-3"
              style={{ color: '#aab3b6', maxWidth: '30rem' }}
            >
              Bricks, minions, puzzles and pocket gadgets. Find the one that
              sounds like you.
            </p>
            <div className="types mt-4">
              {tags.map((tag) => (
                <a
                  key={tag}
                  href="#shop"
                  onClick={() => onSelectTag(tag)}
                >
                  {tag}
                </a>
              ))}
            </div>
            <a
              href="#shop"
              className="btn btn-ink mt-4"
              onClick={() => onSelectTag('All')}
            >
              Browse the shop
            </a>
          </div>
          <div className="col-lg-6">
            <div className="d-flex align-items-end justify-content-center h-100">
              <img
                className="hero-png"
                src="/img/hero.png"
                alt="Hero image"
              />
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}