function SkillGapChart({ skillGaps }) {
  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {skillGaps.map((gap) => (
        <div key={gap.skill}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '0.4rem',
              fontSize: '0.93rem',
              color: '#dde1ef'
            }}
          >
            <span>{gap.skill}</span>
            <span>
              {gap.current}% {'->'} {gap.target}%
            </span>
          </div>
          <div style={{ position: 'relative', height: '10px', borderRadius: '999px', background: 'rgba(255,255,255,0.1)' }}>
            <div
              style={{
                width: `${gap.target}%`,
                height: '100%',
                borderRadius: '999px',
                background: 'rgba(255,255,255,0.2)'
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                width: `${gap.current}%`,
                height: '100%',
                borderRadius: '999px',
                background: 'linear-gradient(90deg, #ffffff, rgba(255,255,255,0.6))',
                boxShadow: '0 0 14px rgba(255,255,255,0.35)'
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default SkillGapChart;
