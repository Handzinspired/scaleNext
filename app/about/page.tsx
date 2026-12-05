import Image from "next/image";
import { StackedSections } from "../stacked-sections";
import { MediaVideo } from "../media-video";

export default function About() {
  return <main><StackedSections>
    <section className="page-hero"><div data-reveal className="container narrow"><span className="eyebrow">ABOUT SCALENEXT</span><h1>Growth support should be practical, connected and accessible.</h1><p className="lead">ScaleNext is building a guided growth system for African micro and small businesses, bringing diagnosis, expertise, execution and learning together.</p></div></section>
    <section className="section"><div data-reveal className="container feature-split">
      <div className="feature-copy"><span className="eyebrow">WHY WE EXIST</span><h2>Help businesses move from uncertainty to progress.</h2><p>Many business owners know something needs to improve, but identifying the real problem, finding relevant expertise and implementing a solution can be difficult.</p><p>ScaleNext is designed to help close that gap through a structured approach that starts with diagnosis and focuses on practical action.</p></div>
      <figure className="photo-frame about-photo"><Image src="/about-africa-team.jpg" alt="A team discussing business growth with a map of Africa" fill unoptimized sizes="(max-width: 900px) 100vw, 50vw"/><figcaption>Built around the growth needs of African businesses.</figcaption></figure>
    </div></section>
    <section className="section pale"><div data-reveal className="container values"><article><span className="eyebrow">OUR MISSION</span><h2>Make growth support more accessible.</h2><p>Help African micro and small businesses identify growth constraints, access relevant expertise and implement practical solutions.</p></article><article><span className="eyebrow">OUR VISION</span><h2>A stronger ecosystem of growing businesses.</h2><p>Build the infrastructure that connects businesses, specialists and institutions around measurable growth progress.</p></article></div></section>
    <section className="section"><div className="container founder-layout">
      <div className="founder-note" data-reveal><span className="eyebrow">A NOTE FROM OUR FOUNDER</span><h2>Understand first. Recommend with care.</h2><p>Business owners shouldn’t need to know the name of their problem before asking for help. We’re shaping ScaleNext around listening first, finding the real constraint and making the next step clearer.</p><p className="founder-signoff">The belief behind ScaleNext</p></div>
      <MediaVideo src="/video-two-ladies.mp4" poster="/about-africa-team.jpg" title="Two colleagues reviewing information together" caption="A collaborative approach starts with paying attention to what businesses actually need." />
    </div></section>
    <section className="section pale"><div data-reveal className="container narrow"><span className="eyebrow">OUR APPROACH</span><h2>Diagnose. Recommend. Match. Execute. Measure. Learn.</h2><p>We are designing ScaleNext around understanding each business before recommending support. The approach combines a guided digital journey with human expertise and a focus on implementation and outcomes.</p><p className="disclaimer">The model and its assumptions are being developed and validated. The service is not yet generally available.</p></div></section>
  </StackedSections></main>;
}
