function SectionTitle({ title, copy }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <h2 className="section-title">{title}</h2>
      {copy ? <p className="section-copy">{copy}</p> : null}
    </div>
  );
}

export default SectionTitle;
