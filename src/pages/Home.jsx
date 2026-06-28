import hero from "../assets/hero.jpg";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";
function Home() {
  return (
    <>
      <section className="hero container">
        <div className="hero-text">
          <h1>Luxury Nail Art for Every Occasion</h1>

          <p>
            Beautiful nails, premium care, and professional service at Glow Nails Studio.
          </p>
<div className="hero-buttons">
  <button className="btn">Book Appointment</button>
 <button className="btn">View Gallery</button>
  
</div>
        </div>

        <div className="hero-image">
          <img src={hero} alt="Nail Studio" />
        </div>
      </section>

      <section id="services" className="services container">
        <h2>Our Services</h2>

        <div className="service-box">
          <div className="card">
            <h3>Gel Nails</h3>
            <p>Long lasting glossy nails.</p>
          </div>

          <div className="card">
            <h3>Acrylic Nails</h3>
            <p>Strong and stylish nails.</p>
          </div>

          <div className="card">
            <h3>Nail Art</h3>
            <p>Creative custom designs.</p>
          </div>
        </div>
      </section>
      <section id="gallery" className="gallery container">
  <h2>Our Gallery</h2>

  <div className="gallery-box">
    <img src={hero} alt="Nail 1" />
    <img src={hero} alt="Nail 2" />
    <img src={hero} alt="Nail 3" />
    <img src={hero} alt="Nail 4" />
    <img src={hero} alt="Nail 5" />
    <img src={hero} alt="Nail 6" />
  </div>
</section>
<section className="testimonials container">
  <h2>What Our Clients Say</h2>

  <div className="review-box">
    <div className="review">
      <h3>Sarah</h3>
      <p>"Amazing nail art and friendly service!"</p>
    </div>

    <div className="review">
      <h3>Emma</h3>
      <p>"Best nail studio. Highly recommended."</p>
    </div>

    <div className="review">
      <h3>Olivia</h3>
      <p>"Beautiful designs and long-lasting nails."</p>
    </div>
  </div>
</section>
<section id="contact" className="contact container">
  <h2>Contact Us</h2>

  <form className="contact-form">
    <input type="text" placeholder="Your Name" />
    <input type="email" placeholder="Your Email" />
    <textarea placeholder="Your Message"></textarea>

    <button className="btn">Send Message</button>
  </form>
</section>
<footer className="footer">
  <h3>Glow Nails Studio</h3>

  <p><FaPhone /> +91 98765 43210</p>

  <p><FaEnvelope /> glownails@gmail.com</p>

  <p><FaMapMarkerAlt /> Ludhiana, Punjab</p>

  <p>
    <FaInstagram /> Instagram &nbsp;&nbsp;
    <FaFacebook /> Facebook
  </p>

  <p>© 2026 All Rights Reserved.</p>
</footer>

    </>
  );
}

export default Home;