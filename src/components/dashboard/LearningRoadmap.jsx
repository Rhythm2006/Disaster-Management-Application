function LearningRoadmap({ steps }) {
  return (
    <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '0.8rem' }}>
      {steps.map((step, index) => (
        <li
          key={step}
          style={{
            display: 'grid',
            gridTemplateColumns: '32px 1fr',
            gap: '0.7rem',
            alignItems: 'start'
          }}
        >
          <span
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.42)',
              display: 'grid',
              placeItems: 'center',
              color: '#fff',
              boxShadow: '0 0 12px rgba(255,255,255,0.18)'
            }}
          >
            {index + 1}
          </span>
          <p style={{ margin: 0, color: '#d5daea', lineHeight: 1.45 }}>{step}</p>
        </li>
      ))}
    </ol>
  );
}

export default LearningRoadmap;
