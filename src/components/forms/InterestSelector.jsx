const defaultInterests = ['AI & Data', 'Product Design', 'Business Strategy', 'Software Engineering', 'Research', 'Education', 'Finance', 'Healthcare'];

function InterestSelector({ selected, onToggle, interests = defaultInterests }) {
  return (
    <div style={{ display: 'grid', gap: '0.7rem', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
      {interests.map((interest) => {
        const active = selected.includes(interest);
        return (
          <button
            key={interest}
            type="button"
            onClick={() => onToggle(interest)}
            className="glass-card"
            style={{
              padding: '0.8rem 0.9rem',
              textAlign: 'left',
              color: active ? '#fff' : '#d4d9e8',
              border: `1px solid ${active ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.2)'}`,
              boxShadow: active ? '0 0 18px rgba(255,255,255,0.35)' : 'none',
              cursor: 'pointer',
              transition: 'all .25s ease'
            }}
          >
            {interest}
          </button>
        );
      })}
    </div>
  );
}

export default InterestSelector;
