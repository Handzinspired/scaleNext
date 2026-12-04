export default function TallyForm({id,title,purpose}:{id:string;title:string;purpose:string}) {
  const privacyId = `${id}-privacy-note`;
  return <div className="tally-wrap">
    <p className="form-privacy-note" id={privacyId}><strong>How we use your response:</strong> {purpose} This form is hosted by Tally. Please share only relevant information; do not include passwords, payment details, sensitive personal details, or confidential business information.</p>
    <iframe title={title} aria-describedby={privacyId} src={`https://tally.so/embed/${id}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`} loading="lazy" width="100%" height="950" frameBorder="0" marginHeight={0} marginWidth={0}>Loading…</iframe>
  </div>;
}
