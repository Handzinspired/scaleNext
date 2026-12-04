import { ArrowDown, MoveUpRight } from "lucide-react";
import { BackgroundVideo } from "./background-video";
import { ReviewsWall } from "./reviews-wall";

const steps = [
  { number: "01", title: "Diagnose", detail: "Understand the business and identify its most important growth constraint." },
  { number: "02", title: "Recommend", detail: "Turn the diagnosis into clear, prioritised next steps." },
  { number: "03", title: "Match", detail: "Connect the business with relevant expertise." },
  { number: "04", title: "Execute", detail: "Put practical solutions to work, track progress and learn." },
];
const areas = ["Sales & customer growth", "Finance & performance", "Operations & systems", "People & leadership", "Strategy & growth"];
const faqs = [
  ["Is ScaleNext already offering services?", "Not yet. We’re developing and validating the diagnostic, expert network, and support journey. Submitting interest helps us learn; it does not guarantee a service or match."],
  ["Who can take part in the validation process?", "African micro and small business owners can share their growth challenges. Consultants and specialists can share their expertise and perspective on how support should work."],
  ["What happens after I submit the form?", "Your response helps us understand needs and shape the model. If we have a relevant next step or follow-up question, we may contact you using the details you provide."],
  ["How is ScaleNext different from a consulting firm or directory?", "Consulting firms can deliver valuable specialist work, and directories help people find providers. ScaleNext is designed to start with the business’s constraint, then connect diagnosis, recommendations, relevant expertise, implementation, and outcome learning."],
  ["Do I need to know exactly what support I need?", "No. The approach starts by understanding the business and the challenge before recommending a possible next step."],
];

export default function Home() {
  return (
    <main className="dark-site">
      <section className="market-hero" aria-labelledby="hero-title">
        <div className="hero-media"><BackgroundVideo src="/hero%20video.mp4" className="hero-video" /><div className="hero-scrim" /></div>
        <div className="hero-content" data-reveal>
          <p className="eyebrow hero-eyebrow"><span className="live-dot" /> ScaleNext</p>
          <h1 id="hero-title">Find what’s holding your business back.<br /><em>Build what’s next.</em></h1>
          <p className="hero-subtitle">ScaleNext is developing a practical way for African micro and small businesses to identify growth challenges, connect with relevant expertise, put solutions into action and track progress.</p>
          <div className="hero-actions">
            <a className="button button-bright" href="https://tally.so/r/Z9apAy" target="_blank" rel="noopener noreferrer">I run a business <MoveUpRight size={16} /></a>
            <a className="button button-quiet" href="https://tally.so/r/e5RdGO" target="_blank" rel="noopener noreferrer">I’m an expert <MoveUpRight size={16} /></a>
          </div>
          <p className="hero-note">We’re shaping and validating the model with businesses and professionals.</p>
          <aside className="hero-growth-card"><span>GROWTH IS A PROCESS</span><strong>Clarity. Expertise. Action.</strong></aside>
        </div>
        <a className="scroll-cue" href="#challenge-title" aria-label="THE CHALLENGE"><ArrowDown size={15} /></a>
        <span className="hero-coordinate">ScaleNext&nbsp; / &nbsp;01—05</span>
      </section>

      <ReviewsWall />

      <section className="challenge-section page-section" aria-labelledby="challenge-title">
        <div className="section-topline" data-reveal><span>THE CHALLENGE</span><span>ScaleNext</span></div>
        <div className="challenge-content" data-reveal>
          <h2 id="challenge-title">Good businesses can get stuck without the right support.</h2>
          <p className="section-note">Finding the real constraint, choosing the right expertise and putting a solution into practice can be difficult. ScaleNext is designed to connect those steps in one guided growth journey.</p>
        </div>
      </section>

      <section className="difference-section page-section" aria-labelledby="difference-title">
        <div className="section-topline" data-reveal><span>WHY SCALENEXT</span><span>DIAGNOSIS FIRST</span></div>
        <div className="difference-intro" data-reveal>
          <h2 id="difference-title">Not just advice. A path from the real problem to practical action.</h2>
          <p>Consultants and directories each play a useful role. ScaleNext is designed to connect the steps around them, so a business can start with its needs instead of guessing which service to buy or profile to browse.</p>
        </div>
        <div className="difference-grid">
          <article data-reveal><span>01 / ADVISORY</span><h3>Traditional consulting</h3><p>Often begins with a known assignment or specialist engagement. This can work well when a business already knows what expertise it needs.</p></article>
          <article data-reveal><span>02 / DISCOVERY</span><h3>Consultant directories</h3><p>Help people browse providers and credentials. The business still has to diagnose its challenge and decide which kind of support fits.</p></article>
          <article data-reveal><span>03 / CONNECTED JOURNEY</span><h3>ScaleNext</h3><p>Starts by understanding the business, then is designed to prioritize a constraint, recommend a next step, connect relevant expertise, and support implementation and learning.</p></article>
        </div>
      </section>

      <section id="expertise" className="expertise-section page-section" aria-labelledby="expertise-title">
        <div className="section-topline" data-reveal><span>A GUIDED GROWTH JOURNEY</span><span>01 — 04</span></div>
        <div className="expertise-heading" data-reveal>
          <div><p className="eyebrow">ScaleNext</p><h2 id="expertise-title">From business challenge<br />to practical action.</h2></div>
        </div>
        <div className="expertise-grid">
          {steps.map((step) => <article className="expertise-card" key={step.number} data-reveal><div className="expertise-copy"><span className="expertise-number">{step.number}</span><h3>{step.title}</h3><p>{step.detail}</p></div></article>)}
        </div>
        <p className="journey-disclaimer" data-reveal>ScaleNext is developing and validating this model. Services and matching are not yet generally available.</p>
      </section>

      <section className="areas-section page-section" aria-labelledby="areas-title">
        <div className="section-topline" data-reveal><span>AREAS OF GROWTH</span><span>01 — 05</span></div>
        <div className="expertise-heading" data-reveal><div><p className="eyebrow">ScaleNext</p><h2 id="areas-title">Support shaped around real business needs.</h2></div></div>
        <div className="areas-grid">{areas.map((area, index) => <article className="area-card" key={area} data-reveal><span>{String(index + 1).padStart(2, "0")}</span><h3>{area}</h3></article>)}</div>
      </section>

      <section className="validation-section page-section" aria-labelledby="validation-title">
        <div className="section-topline" data-reveal><span>JOIN THE VALIDATION PROCESS</span><span>FOUNDERS + EXPERTS</span></div>
        <div className="validation-content" data-reveal>
          <div><p className="eyebrow">YOUR EXPERIENCE CAN SHAPE THE MODEL</p><h2 id="validation-title">Help make the next step more useful.</h2></div>
          <div><p>We’re asking business owners and specialists to help test whether the questions, recommendations, and support journey reflect real needs.</p><ul><li>Business owners can share where growth gets stuck and what practical support would help.</li><li>Experts can help us understand what makes a business brief clear and a match worth considering.</li><li>Feedback can help us improve the model before services are more widely offered.</li></ul><p className="validation-note">Submitting interest does not promise early access, selection, payment, or a client engagement.</p></div>
        </div>
        <div className="validation-actions" data-reveal><a className="button button-bright" href="https://tally.so/r/Z9apAy" target="_blank" rel="noopener noreferrer">Share a business perspective <MoveUpRight size={16} /></a><a className="button button-outline" href="https://tally.so/r/e5RdGO" target="_blank" rel="noopener noreferrer">Share an expert perspective <MoveUpRight size={16} /></a></div>
      </section>

      <section className="faq-section page-section" aria-labelledby="faq-title">
        <div className="section-topline" data-reveal><span>COMMON QUESTIONS</span><span>FAQ</span></div>
        <div className="faq-layout">
          <div data-reveal><p className="eyebrow">BEFORE YOU JOIN</p><h2 id="faq-title">A few things to know.</h2></div>
          <div className="faq-list">{faqs.map(([question, answer]) => <details className="faq-item" key={question} data-reveal><summary>{question}</summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="join-section page-section" aria-labelledby="join-title">
        <div className="join-backdrop"><BackgroundVideo src="/0ea3c260f825709b935a6a72bfa5b491_720w.mp4" /><div className="join-scrim" /></div>
        <div className="join-content" data-reveal>
          <p className="eyebrow">HELP SHAPE WHAT COMES NEXT</p>
          <h2 id="join-title">Make business growth support more accessible.</h2>
          <div className="join-actions"><a className="button button-bright" href="https://tally.so/r/Z9apAy" target="_blank" rel="noopener noreferrer">I’m a business owner <MoveUpRight size={16} /></a><a className="button button-outline" href="https://tally.so/r/e5RdGO" target="_blank" rel="noopener noreferrer">I’m an expert <MoveUpRight size={16} /></a></div>
        </div>
      </section>
    </main>
  );
}
