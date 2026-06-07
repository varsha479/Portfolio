import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Let's Build Something Amazing</h2>

      <p>
        I'm open to internships, freelance projects,
        and full-time opportunities.
      </p>

      <div className="contact-info">
        <p>Email: varsha@example.com</p>
        <p>GitHub: github.com/yourusername</p>
        <p>LinkedIn: linkedin.com/in/yourusername</p>
      </div>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" />

        <input type="email" placeholder="Your Email" />

        <textarea
          rows="5"
          placeholder="Your Message"
        ></textarea>

        <button type="submit">
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;