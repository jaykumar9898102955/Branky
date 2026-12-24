export default function ContactCards() {
  return (
    <div className="b-ways">
      <div className="b-rv">
        <h2 className="b-h3">Visit Our Centre</h2>
        <p className="b-p">
          Branky STEM Labs<br />
          A-5, Shivangi Society,<br />
          Opp. Time Square, Ashwamegh Nagar,<br />
          Tandalja, Vadodara – 390020
        </p>
        <a href="https://maps.app.goo.gl/h4HwoN54xdgM5zEL6" target="_blank" rel="noopener noreferrer" className="b-btn b-btn-line">Get Directions →</a>
      </div>

      <div className="b-rv">
        <h2 className="b-h3">Contact Us</h2>
        <div>
          <a href="tel:+919104401104">+91 91044 01104</a>
          <a href="tel:+917567878715">+91 75678 78715</a>
        </div>
        <p className="b-p">For admissions, demos, programs &amp; general inquiries.</p>
        <a href="tel:+919104401104" className="b-btn">Call Now →</a>
      </div>

      <div className="b-rv">
        <h2 className="b-h3">Email Us</h2>
        <a href="mailto:brankystemlab@gmail.com">brankystemlab@gmail.com</a>
        <p className="b-p">Reach out for program details, partnerships, workshops or support.</p>
        <a href="mailto:brankystemlab@gmail.com" className="b-btn b-btn-line">Send Email →</a>
      </div>
    </div>
  )
}
