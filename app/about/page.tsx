import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BackgroundVideo } from "../background-video";

const pillars = [
  { title: "Understand the challenge", description: "Start with the business context and identify the constraints that matter most." },
  { title: "Access the right expertise", description: "Connect businesses with relevant consultants and specialists." },
  { title: "Turn advice into action", description: "Support implementation with clear steps, accountability, and milestones." },
  { title: "Make progress visible", description: "Track outcomes and use learning to improve future recommendations." },
];

export default function About() {
  return <main className="dark-site dark-subpage">
    <section className="subhero about-hero" aria-labelledby="about-title">
      <BackgroundVideo src="/0ea3c260f825709b935a6a72bfa5b491_720w.mp4" />
      <div className="subhero-scrim" />
      <div className="subhero-content" data-reveal>
        <p className="eyebrow">ScaleNext</p>
        <h1 id="about-title">The Business Growth<br /><em>Infrastructure for Africa.</em></h1>
        <p>ScaleNext helps African micro and small businesses identify what is holding them back, connect with the right expertise, put practical solutions into action, and track progress.</p>
        <Link className="button button-outline" href="/businesses">I run a business <ArrowRight size={16} /></Link>
      </div>
    </section>
    <section className="about-statement page-section">
      <div className="about-statement-copy" data-reveal>
        <p className="eyebrow">A GUIDED GROWTH JOURNEY</p>
        <h2>From business challenge to practical action.</h2>
        <p className="section-note">ScaleNext is developing and validating this model. Services and matching are not yet generally available.</p>
      </div>
      <figure className="about-photo" data-reveal>
        <Image src="/download.jpg" alt="Business owners in conversation" width={736} height={1104} />
      </figure>
    </section>
    <section className="founder-note page-section" aria-labelledby="founder-note-title">
      <div className="section-topline" data-reveal><span>A NOTE FROM OUR FOUNDER</span><span>THE BELIEF BEHIND THE WORK</span></div>
      <div className="founder-note-copy" data-reveal>
        <h2 id="founder-note-title">Support should begin with understanding the business, not selling a predefined service.</h2>
        <p>That belief is shaping ScaleNext. We’re building and testing a practical way to identify what is holding a business back, then connect it with relevant expertise and action. We want founders and specialists to help keep the approach grounded in the problems businesses actually face.</p>
        <p className="founder-signature">Founder <span>ScaleNext</span></p>
      </div>
    </section>
    <section className="principles-section page-section">
      <div className="section-topline" data-reveal><span>ScaleNext</span><span>01 / 04</span></div>
      <div className="principles-grid">
        {pillars.map((pillar, index) => <article data-reveal key={pillar.title}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <h3>{pillar.title}</h3>
          <p>{pillar.description}</p>
        </article>)}
      </div>
    </section>
  </main>;
}
