import Image from "next/image";
import { StackedSections } from "../stacked-sections";
import TallyForm from "../tally";
export default function Businesses() {
  return <main><StackedSections>
    <section className="page-hero"><div data-reveal className="container narrow"><span className="eyebrow">FOR BUSINESS OWNERS</span><h1>Tell us what your business needs to grow.</h1><p className="lead">We’re developing a practical way for African micro and small businesses to identify growth challenges and access relevant expertise. Share a little about your business and what support would help.</p></div></section>
    <section className="section form-section"><div data-reveal className="container form-layout"><div className="form-intro"><h2>Business Growth Interest Form</h2><p>Your answers will help us understand business needs and shape the support ScaleNext develops.</p><ul className="check-list"><li>Tell us about your business</li><li>Share the challenges you’re navigating</li><li>Let us know what support would help</li></ul><p className="disclaimer">Submitting this form expresses interest; it does not guarantee immediate access to services.</p><figure className="photo-frame form-photo"><Image src="/cafe-owner-tablet.jpg" alt="A shop owner using a tablet at work" fill unoptimized sizes="(max-width: 900px) 100vw, 38vw"/><figcaption>Help us understand the realities of running a business.</figcaption></figure></div><TallyForm id="Z9apAy" title="Business Growth Interest Form" purpose="understand business growth challenges and shape the ScaleNext validation process."/></div></section>
  </StackedSections></main>;
}
