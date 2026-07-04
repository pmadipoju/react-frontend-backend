import "./App.css";

function App() {
  return (
    <div>
      <header className="header">
        <h1>My Website</h1>
        <nav>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <h2>Welcome to My React Website</h2>
        <p>This website is built using React JS and Node JS.</p>
        <button>Learn More</button>
      </section>

      <section className="about">
        <h2>About Us</h2>
        <p>We create modern websites using React and Node.js.</p>
      </section>

      <section className="services">
        <h2>Our Services</h2>
        <ul>
          <li>Web Development</li>
          <li>React Development</li>
          <li>Node.js Backend</li>
        </ul>
      </section>

      <section className="contact">
        <h2>Contact Us</h2>
        <input type="text" placeholder="Your Name" />
        <br /><br />
        <input type="email" placeholder="Your Email" />
        <br /><br />
        <textarea placeholder="Your Message"></textarea>
        <br /><br />
        <button>Send</button>
      </section>
    </div>
  );
}

export default App;