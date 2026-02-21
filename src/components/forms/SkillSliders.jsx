function SkillSliders({ skills, onChange }) {
  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {Object.entries(skills).map(([skill, value]) => (
        <label key={skill} style={{ display: 'grid', gap: '0.55rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#e5e8f2' }}>
            <span>{skill}</span>
            <span>{value}</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={value}
            onChange={(event) => onChange(skill, Number(event.target.value))}
            style={{ accentColor: '#ffffff', cursor: 'pointer' }}
          />
        </label>
      ))}
    </div>
  );
}

export default SkillSliders;
