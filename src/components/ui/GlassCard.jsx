function GlassCard({ children, style = {}, className = '' }) {
  return (
    <article className={`glass-card ${className}`} style={{ padding: '1.1rem', ...style }}>
      {children}
    </article>
  );
}

export default GlassCard;
