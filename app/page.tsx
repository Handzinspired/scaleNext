import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StackedSections } from "./stacked-sections";
import { HeroVideo } from "./hero-video";
import { MediaVideo } from "./media-video";

const areas = ["Sales & customer growth", "Finance & performance", "Operations & systems", "People & leadership", "Strategy & growth"];
const steps = [
  ["01", "Diagnose", "Understand the business and identify its most important growth constraint."],
  ["02", "Recommend", "Turn the diagnosis into clear, prioritised next steps."],
  ["03", "Match", "Connect the business with relevant expertise."],
  ["04", "Execute", "Put practical solutions to work, track progress and learn."],
];
const faqs = [
  ["Is ScaleNext open for business?", "ScaleNext is currently developing and validating its model. The forms collect expressions of interest; services and matching are not yet generally available."],
  ["Who can take part in the validation process?", "African micro and small business owners can share the challenges they face. Consultants, specialists, coaches and experienced professionals can share their expertise and perspective."],
  ["What do I get by taking part?", "Your input helps shape the questions, growth areas and support journey ScaleNext develops. Taking part does not guarantee early access, paid work, selection or a client engagement."],
  ["How is ScaleNext different from consulting firms or directories?", "Consulting can be useful when a business already knows the problem and scope. Directories help businesses browse providers. ScaleNext is being designed to start with understanding the business, then help prioritise a need and connect it to relevant expertise."],
  ["Do I need to know exactly what support I need?", "No. Part of the idea is to help business owners understand what may be holding growth back before deciding what kind of expertise could help."],
];

export default function Home() {
  return <main><StackedSections>
    <section className="hero"><HeroVideo /><div className="hero-overlay" aria-hidden="true" />
      <div className="container hero-grid"><div data-reveal>
        <span className="eyebrow">THE BUSINESS GROWTH INFRASTRUCTURE FOR AFRICA</span>
        <h1>Find what’s holding your business back. <em>Build what’s next.</em></h1>
        <p className="lead">ScaleNext is developing a practical way for African micro and small businesses to identify growth challenges, connect with relevant expertise, put solutions into action and track progress.</p>
        <div className="actions"><Button asChild><a className="button primary" href="https://tally.so/r/Z9apAy" target="_blank" rel="noopener noreferrer">I run a business</a></Button><Button asChild variant="secondary"><a className="button secondary" href="https://tally.so/r/e5RdGO" target="_blank" rel="noopener noreferrer">I’m an expert</a></Button></div>
        <p className="small-note">We’re shaping and validating the model with businesses and professionals.</p>
      </div><div className="hero-art" data-reveal><div className="orbit orbit-one"/><div className="orbit orbit-two"/><Card className="growth-card"><span>GROWTH IS A PROCESS</span><div className="bars"><i/><i/><i/><i/><i/></div><strong>Clarity. Expertise. Action.</strong></Card></div></div>
    </section>

    <section className="section"><div className="container feature-split">
      <div className="feature-copy" data-reveal><span className="eyebrow">THE CHALLENGE</span><h2>Good businesses can get stuck without the right support.</h2><p>Finding the real constraint, choosing the right expertise and putting a solution into practice can be difficult. ScaleNext is designed to connect those steps in one guided growth journey.</p></div>
      <figure className="photo-frame challenge-photo" data-reveal><Image src="/business-challenge.jpg" alt="A small-business owner pausing to think through a challenge" fill unoptimized sizes="(max-width: 900px) 100vw, 50vw"/><figcaption>Every growth plan should start with the business’s real situation.</figcaption></figure>
    </div></section>

    <section className="section pale"><div className="container" data-reveal><span className="eyebrow">WHY SCALENEXT</span><h2>Start with the business, then find the right support.</h2><p className="section-intro">Different kinds of support solve different problems. ScaleNext is being designed to help businesses work out what they need first.</p>
      <div className="difference-grid">
        <Card className="difference-card"><span>01 / ADVISORY</span><h3>Traditional consulting</h3><p>Often works well when the business already knows the challenge and the expertise it wants to bring in.</p></Card>
        <Card className="difference-card"><span>02 / DISCOVERY</span><h3>Consultant directories</h3><p>Help businesses browse providers. The business still has to diagnose the challenge and decide which support fits.</p></Card>
        <Card className="difference-card difference-card-highlight"><span>03 / GUIDED JOURNEY</span><h3>ScaleNext</h3><p>Begins by understanding the business, then is designed to prioritise a constraint, connect relevant expertise and support action.</p></Card>
      </div>
    </div></section>

    <section className="section"><div className="container" data-reveal><span className="eyebrow">A GUIDED GROWTH JOURNEY</span><h2>From business challenge to practical action.</h2>
      <div className="steps">{steps.map(([number, title, detail], index) => <Card className="step" data-reveal key={number} style={{ transitionDelay: `${index * 70}ms` }}><b>{number}</b><h3>{title}</h3><p>{detail}</p></Card>)}</div>
      <div className="journey-media"><div data-reveal><h3>Good support starts by listening.</h3><p>ScaleNext is being shaped around the questions business owners ask and the decisions they face.</p></div><MediaVideo src="/video-lady-writing.mp4" poster="/team-meeting.jpg" title="A professional writing notes" caption="Planning and reflection as part of a guided growth journey."/></div>
      <p className="disclaimer">ScaleNext is developing and validating this model. Services and matching are not yet generally available.</p>
    </div></section>

    <section className="section pale"><div className="container" data-reveal><span className="eyebrow">AREAS OF GROWTH</span><h2>Support shaped around real business needs.</h2><div className="area-grid">{areas.map((area, index) => <Card className="area" data-reveal key={area} style={{ transitionDelay: `${index * 70}ms` }}><span>0{index + 1}</span><h3>{area}</h3></Card>)}</div></div></section>

    <section className="section validation-section"><div className="container feature-split validation-split">
      <div className="feature-copy" data-reveal><span className="eyebrow">HELP SHAPE WHAT COMES NEXT</span><h2>Your experience can help build better growth support.</h2><p>Share what running a business is really like, or tell us where your expertise could help. Your perspective will help us test whether the questions, focus areas and proposed journey reflect real needs.</p><p className="disclaimer">Taking part does not guarantee early access, paid work, selection or client engagements.</p><div className="actions"><Button asChild><a className="button primary" href="https://tally.so/r/Z9apAy" target="_blank" rel="noopener noreferrer">Share a business perspective</a></Button><Button asChild variant="secondary"><a className="button secondary" href="https://tally.so/r/e5RdGO" target="_blank" rel="noopener noreferrer">Share an expert perspective</a></Button></div></div>
      <figure className="photo-frame validation-photo" data-reveal><Image src="/business-owner-shop.jpg" alt="A business owner working in a local shop" fill unoptimized sizes="(max-width: 900px) 100vw, 50vw"/><figcaption>Real business experiences should shape what ScaleNext builds.</figcaption></figure>
    </div></section>

    <section className="section faq-section"><div className="container faq-layout"><div data-reveal><span className="eyebrow">COMMON QUESTIONS</span><h2>A few things to know.</h2><p>ScaleNext is still being shaped. Here’s what taking part means today.</p></div><div className="faq-list">{faqs.map(([question, answer]) => <details className="faq-item" key={question} data-reveal><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>

    <section className="cta-band"><div className="container cta-content" data-reveal><div><span className="eyebrow">TAKE PART IN THE VALIDATION</span><h2>Help make business growth support more accessible.</h2></div><div className="actions"><Button asChild><a className="button light" href="https://tally.so/r/Z9apAy" target="_blank" rel="noopener noreferrer">I’m a business owner</a></Button><Button asChild variant="outline"><a className="button outline-light" href="https://tally.so/r/e5RdGO" target="_blank" rel="noopener noreferrer">I’m an expert</a></Button></div></div></section>
  </StackedSections></main>;
}
