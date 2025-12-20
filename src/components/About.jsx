function About() {
  return (
    <section id="about">
      <div className="about-container">
        <div className="about-image">
          <img
          src={`${import.meta.env.BASE_URL}website.png`}
          alt="Profile"
          />

        </div>

        <div className="about-text">
          <h1>Hi, I'm Rehan</h1>
          <p>
            I am a second year Computer Science student at Toronto Metropolitan University
            with a deep passion for software development, machine learning, and creating
            interactive applications that bridge both software and hardware.
          </p>

          <p>
            Outside of Computer Science, I enjoy playing soccer, basketball, traveling,
            and binge-watching my favorite TV shows.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
