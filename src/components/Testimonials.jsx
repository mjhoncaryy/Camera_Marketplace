import ScrollReveal from "./ScrollReveal";

function Testimonials({ testimonials }) {
  return (
    <section className="testimonials section-shell" id="film">
      <ScrollReveal className="section-heading">
        <p className="section-kicker">Seller trust</p>
        <h2>Restrained signals for buyers who know what they are looking at.</h2>
      </ScrollReveal>

      <div className="testimonial-grid">
        {testimonials.map((testimonial, index) => (
          <ScrollReveal className="testimonial-card" delay={index * 0.06} key={testimonial.name}>
            <blockquote>“{testimonial.quote}”</blockquote>
            <p>
              <strong>{testimonial.name}</strong>
              <span>{testimonial.role}</span>
              <span>{testimonial.location}</span>
            </p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
