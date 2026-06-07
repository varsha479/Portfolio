import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="hero-intro">
          ASPIRING FULL STACK DEVELOPER
        </p>

        <h1 className="hero-name">
          VARSHA
        </h1>

        <h2 className="hero-role">
          Building modern digital experiences.
        </h2>

        <p className="hero-description">
          Passionate MERN Stack Developer focused on
          creating responsive, scalable, and user-friendly
          web applications.
        </p>

        <div className="hero-buttons">
          <button>View Projects</button>
          <button>Contact Me</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;