import Image from "next/image";
import { ArrowDown } from "lucide-react";
import TallyForm from "../tally";
import { BackgroundVideo } from "../background-video";

export default function Consultants() {
  return <main className="dark-site dark-subpage">
    <section className="subhero advisor-hero" aria-labelledby="advisor-title">
      <BackgroundVideo src="/aa78a8838f4e1247daa1c7c19a905880_720w.mp4" />
      <div className="subhero-scrim" />
      <div className="subhero-content" data-reveal>
        <p className="eyebrow">For Experts</p>
        <h1 id="advisor-title">Access the right expertise.</h1>
        <p>Connect businesses with relevant consultants and specialists.</p>
        <a className="button button-bright" href="#advisor-form">I’m an expert <ArrowDown size={16} /></a>
      </div>
    </section>
    <section className="form-section page-section" id="advisor-form">
      <div className="form-layout container" data-reveal>
        <div className="form-intro">
          <p className="eyebrow">A GUIDED GROWTH JOURNEY</p>
          <h2>Connect businesses with relevant expertise.</h2>
          <p className="section-note">ScaleNext is developing and validating this model. Services and matching are not yet generally available.</p>
          <div className="form-photo"><Image src="/Ustudy Academy _ Social media designs.jpg" alt="A chess piece representing strategy" width={736} height={1104} /></div>
        </div>
        <div className="dark-tally"><TallyForm id="e5RdGO" title="Network of professionals" purpose="understand professional expertise and shape how ScaleNext may work with specialists." /></div>
      </div>
    </section>
  </main>;
}
