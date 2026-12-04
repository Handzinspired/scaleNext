import Image from "next/image";
import { ArrowDown } from "lucide-react";
import TallyForm from "../tally";
import { BackgroundVideo } from "../background-video";

export default function Businesses() {
  return <main className="dark-site dark-subpage">
    <section className="subhero" aria-labelledby="business-title">
      <BackgroundVideo src="/5c7da0bdfb8adfde444ba12d9cc2605d_720w.mp4" />
      <div className="subhero-scrim" />
      <div className="subhero-content" data-reveal>
        <p className="eyebrow">For Businesses</p>
        <h1 id="business-title">Good businesses can get stuck without the right support.</h1>
        <p>Finding the real constraint, choosing the right expertise and putting a solution into practice can be difficult. ScaleNext is designed to connect those steps in one guided growth journey.</p>
        <a className="button button-bright" href="#interest-form">I run a business <ArrowDown size={16} /></a>
      </div>
    </section>
    <section className="form-section page-section" id="interest-form">
      <div className="form-layout container" data-reveal>
        <div className="form-intro">
          <p className="eyebrow">A GUIDED GROWTH JOURNEY</p>
          <h2>From business challenge to practical action.</h2>
          <p className="section-note">ScaleNext is developing and validating this model. Services and matching are not yet generally available.</p>
          <div className="form-photo"><Image src="/download.jpg" alt="Business owners in conversation" width={736} height={1104} /></div>
        </div>
        <div className="dark-tally"><TallyForm id="Z9apAy" title="Business Growth Interest Form" purpose="understand business growth challenges and improve the ScaleNext model." /></div>
      </div>
    </section>
  </main>;
}
