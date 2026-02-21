function AssessmentStepProgress({ steps, currentStep }) {
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="glass-card" style={{ padding: '1rem', marginBottom: '1rem' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '0.65rem',
          color: '#d4d9e7',
          fontSize: '0.92rem'
        }}
      >
        <span>{steps[currentStep]}</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div style={{ width: '100%', height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.12)' }}>
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            borderRadius: '999px',
            background: 'linear-gradient(90deg, rgba(255,255,255,0.5), #fff)',
            boxShadow: '0 0 12px rgba(255,255,255,0.35)',
            transition: 'width .4s ease'
          }}
        />
      </div>
    </div>
  );
}

export default AssessmentStepProgress;
