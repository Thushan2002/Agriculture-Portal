function PageIntro({ eyebrow, title, description }) {
  return (
    <div className="page-intro">
      <span className="overline">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default PageIntro;
