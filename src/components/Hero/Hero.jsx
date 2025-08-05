import "./Hero.css";

const Hero = () => {
  return (
    <>
      <header className="header">
        <div className="header-logo">MovieMate2.0</div>
        <nav className="header-nav">
          <a href="#">Home</a>
          <a href="#">Movies</a>
          <a href="#">TV-Series</a>
        </nav>
        <div className="header-search">
          <span role="img" aria-label="search-icon">
            <img src="data:image/svg+xml,%3Csvg%20stroke%3D%22currentColor%22%20fill%3D%22currentColor%22%20stroke-width%3D%220%22%20viewBox%3D%220%200%201024%201024%22%20class%3D%22text-white%2F50%20group-hover%3Atext-gray-500%22%20height%3D%2220%22%20width%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M909.6%20854.5L649.9%20594.8C690.2%20542.7%20712%20479%20712%20412c0-80.2-31.3-155.4-87.9-212.1-56.6-56.7-132-87.9-212.1-87.9s-155.5%2031.3-212.1%2087.9C143.2%20256.5%20112%20331.8%20112%20412c0%2080.1%2031.3%20155.5%2087.9%20212.1C256.5%20680.8%20331.8%20712%20412%20712c67%200%20130.6-21.8%20182.7-62l259.7%20259.6a8.2%208.2%200%200%200%2011.6%200l43.6-43.5a8.2%208.2%200%200%200%200-11.6zM570.4%20570.4C528%20612.7%20471.8%20636%20412%20636s-116-23.3-158.4-65.6C211.3%20528%20188%20471.8%20188%20412s23.3-116.1%2065.6-158.4C296%20211.3%20352.2%20188%20412%20188s116.1%2023.2%20158.4%2065.6S636%20352.2%20636%20412s-23.3%20116.1-65.6%20158.4z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E" />
          </span>
        </div>
      </header>

      <div className="hero-section">
        <div className="hero-content">
          <h1>Eyes of Wakanda</h1>
          <div className="hero-meta">
            <div className="rating">
              <span role="img" aria-label="star">
                ⭐
              </span>
              <span>5.5</span>
            </div>
            <div className="genres">
              <span>Action & Adventure</span>
              <span>Animation</span>
              <span>Sci-Fi & Fantasy</span>
            </div>
          </div>
          <p className="description">
            "Eyes of Wakanda" is an official, upcoming animated series from
            Marvel Studios, set to premiere on Disney+. The show is an expansion
            of the Marvel Cinematic Universe (MCU), delving into the rich
            history and lore of the nation of Wakanda.
          </p>
          <div className="hero-actions">
            <a href="#" className="btn btn-primary">
              <img
                src="data:image/svg+xml,%3Csvg%20stroke%3D%22currentColor%22%20fill%3D%22currentColor%22%20stroke-width%3D%220%22%20viewBox%3D%220%200%2016%2016%22%20height%3D%2220%22%20width%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22m11.596%208.697-6.363%203.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01%201.233-.696l6.363%203.692a.802.802%200%200%201%200%201.393z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E"
                className="movie"
              />
              Watch now
            </a>
            <a href="#" className="btn btn-secondary">
              <img src="data:image/svg+xml,%3Csvg%20stroke%3D%22currentColor%22%20fill%3D%22currentColor%22%20stroke-width%3D%220%22%20viewBox%3D%220%200%2024%2024%22%20height%3D%2216%22%20width%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M20%203H4c-1.103%200-2%20.897-2%202v14c0%201.103.897%202%202%202h16c1.103%200%202-.897%202-2V5c0-1.103-.897-2-2-2zm.001%206c-.001%200-.001%200%200%200h-.465l-2.667-4H20l.001%204zM9.536%209%206.869%205h2.596l2.667%204H9.536zm5%200-2.667-4h2.596l2.667%204h-2.596zM4%205h.465l2.667%204H4V5zm0%2014v-8h16l.002%208H4z%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22m10%2018%205.5-3-5.5-3z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E" />
              Trailer
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
