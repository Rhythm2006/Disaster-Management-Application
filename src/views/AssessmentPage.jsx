import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AssessmentStepProgress from '../components/forms/AssessmentStepProgress';

import GlassCard from '../components/ui/GlassCard';
import NeonButton from '../components/ui/NeonButton';







const steps = ['Professional Profile', 'Career Aspirations', 'Work Preferences'];

const questions = {
  step0: [
    { id: 'currentRole', label: '1. Current Role & Background', placeholder: 'Describe your current role, years of experience, and key responsibilities.' },
    { id: 'topSkills', label: '2. Top Technical Skills', placeholder: 'List your strongest technical skills and tools.' },
    { id: 'softSkills', label: '3. Top Soft Skills', placeholder: 'What are your key interpersonal or leadership strengths?' },
    { id: 'interests', label: '4. Primary Professional Interests', placeholder: 'What topics or domains excite you the most?' },
    { id: 'values', label: '5. Core Professional Values', placeholder: 'What matters most to you in your work (e.g., impact, autonomy, stability)?' }
  ],
  step1: [
    { id: 'shortTermGoals', label: '6. Short-term Career Goals (1-2 years)', placeholder: 'What do you want to achieve in the near future?' },
    { id: 'longTermVision', label: '7. Long-term Career Vision (5+ years)', placeholder: 'Where do you see yourself in the long run?' },
    { id: 'challenges', label: '8. Key Challenges & Deal Breakers', placeholder: 'What are your biggest hurdles or things you absolutely want to avoid?' },
    { id: 'learningStyle', label: '9. Learning Style & Adaptability', placeholder: 'How do you prefer to learn new things? How do you handle change?' },
    { id: 'compensation', label: '10. Salary & Compensation Expectations', placeholder: 'What are your expectations regarding salary and benefits?' }
  ],
  step2: [
    { id: 'environment', label: '11. Preferred Work Environment', placeholder: 'Do you prefer remote, hybrid, or on-site? startup or corporate?' },
    { id: 'culture', label: '12. Ideal Company Culture', placeholder: 'Describe the type of culture you thrive in.' },
    { id: 'leadership', label: '13. Leadership & Management Preferences', placeholder: 'What kind of management style works best for you? Do you want to lead?' },
    { id: 'location', label: '14. Geographic Preferences', placeholder: 'Where do you want to work? Are you open to relocation?' },
    { id: 'hobbies', label: '15. Hobbies & Passions', placeholder: 'What do you enjoy doing outside of work? This helps matches regarding culture.' }
  ]
};

function AssessmentPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [form, setForm] = useState({
    currentRole: '',
    topSkills: '',
    softSkills: '',
    interests: '',
    values: '',
    shortTermGoals: '',
    longTermVision: '',
    challenges: '',
    learningStyle: '',
    compensation: '',
    environment: '',
    culture: '',
    leadership: '',
    location: '',
    hobbies: ''
  });

  const handleChange = (id, value) => {
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const submitAssessment = () => {
    navigate('/dashboard', { state: { assessment: form } });
  };

  const currentQuestions = questions[`step${currentStep}`] || [];

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto' }}>
      <AssessmentStepProgress steps={steps} currentStep={currentStep} />

      <GlassCard style={{ padding: '1.5rem' }}>
        <h2 className="section-title">{steps[currentStep]}</h2>
        <p className="section-copy" style={{ marginBottom: '1.5rem' }}>
          Please provide detailed answers to help our AI analyze your profile accurately.
        </p>

        <div style={{ display: 'grid', gap: '1.2rem' }}>
          {currentQuestions.map((q) => (
            <div key={q.id}>
              <label style={{ display: 'block', color: '#ecf0ff', marginBottom: '0.4rem', fontSize: '0.95rem', fontWeight: 500 }}>
                {q.label}
              </label>
              <textarea
                className="glass-input"
                rows={3}
                placeholder={q.placeholder}
                value={form[q.id]}
                onChange={(e) => handleChange(q.id, e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.9rem',
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '10px',
                  color: '#fff',
                  fontSize: '0.95rem',
                  resize: 'vertical',
                  lineHeight: '1.5'
                }}
              />
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', gap: '.8rem', flexWrap: 'wrap' }}>
          <NeonButton type="button" onClick={prevStep} disabled={currentStep === 0} style={{ opacity: currentStep === 0 ? 0.4 : 1 }}>
            Previous
          </NeonButton>
          {currentStep < steps.length - 1 ? (
            <NeonButton type="button" onClick={nextStep}>
              Next Step
            </NeonButton>
          ) : (
            <NeonButton type="button" onClick={submitAssessment}>
              Analyze Profile
            </NeonButton>
          )}
        </div>
      </GlassCard>
    </div>
  );
}

export default AssessmentPage;
