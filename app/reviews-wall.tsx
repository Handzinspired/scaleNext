import { networkComments } from "./reviews-data";

export function ReviewsWall() {
  const comments = networkComments.slice(0, 100);

  if (comments.length === 0) return null;

  return (
    <section id="voices" className="voices-section page-section" aria-labelledby="voices-title">
      <div className="section-topline" data-reveal>
        <span>GROWTH IS A PROCESS</span>
        <span>{String(comments.length).padStart(2, "0")} / 100</span>
      </div>
      <div className="voices-heading" data-reveal>
        <h2 id="voices-title">Clarity. Expertise. Action.</h2>
      </div>
      <div className="comment-wall">
        {comments.map((comment, index) => (
          <article className={`comment-card comment-card-${index % 4}`} key={`${comment.name}-${index}`} data-reveal>
            <span className="comment-index">{String(index + 1).padStart(2, "0")}</span>
            <blockquote>“{comment.quote}”</blockquote>
            <div className="comment-credit"><strong>{comment.name}</strong><span>{comment.organization}</span><span>{comment.country}</span></div>
          </article>
        ))}
      </div>
    </section>
  );
}
