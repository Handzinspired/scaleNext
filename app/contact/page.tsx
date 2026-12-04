import TallyForm from "../tally";

export default function Contact() {
  return <main className="dark-site dark-subpage">
    <section className="contact-hero" aria-labelledby="contact-title" data-reveal>
      <p className="eyebrow">ScaleNext</p>
      <h1 id="contact-title">Contact</h1>
    </section>
    <section className="contact-form-section page-section">
      <div className="container contact-form-layout">
        <div data-reveal><h2>Contact form</h2></div>
        <div className="dark-tally"><TallyForm id="xVYe8G" title="Contact form" purpose="respond to your inquiry and understand partnership or general questions about ScaleNext." /></div>
      </div>
    </section>
  </main>;
}
