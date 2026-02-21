import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import CircularScore from '../components/ui/CircularScore';
import SectionTitle from '../components/ui/SectionTitle';
import GlassCard from '../components/ui/GlassCard';
import NeonButton from '../components/ui/NeonButton';
import SkillGapChart from '../components/dashboard/SkillGapChart';
import LearningRoadmap from '../components/dashboard/LearningRoadmap';
import CareerComparisonTable from '../components/dashboard/CareerComparisonTable';
import { getCareerRecommendations, getCareerComparison } from '../services/careerService';

function DashboardPage() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [careers, setCareers] = useState([]);
  const [comparison, setComparison] = useState([]);
  const [aiMeta, setAiMeta] = useState(null);
  const [narrative, setNarrative] = useState('');
  const [detailedAnalysis, setDetailedAnalysis] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      setError('');

      try {
        const [recommendationRes, comparisonRes] = await Promise.all([
          getCareerRecommendations(location.state?.assessment),
          getCareerComparison()
        ]);

        if (!mounted) return;
        setCareers(recommendationRes.data || []);
        setComparison(comparisonRes.data || []);
        setAiMeta(recommendationRes.aiMeta || null);
        setNarrative(recommendationRes.narrative || '');
        setDetailedAnalysis(recommendationRes.detailedAnalysis || '');
      } catch (err) {
        if (!mounted) return;
        setError(err instanceof Error ? err.message : 'Failed to load recommendations');
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, [location.state?.assessment]);

  if (loading) {
    return (
      <GlassCard>
        <p style={{ margin: 0, color: '#d8dcec' }}>Running AI compatibility analysis...</p>
      </GlassCard>
    );
  }

  if (error) {
    return (
      <GlassCard>
        <p style={{ margin: 0, color: '#f2d6d6' }}>Recommendation service error: {error}</p>
      </GlassCard>
    );
  }

  const topCareer = careers[0];
  if (!topCareer) {
    return (
      <GlassCard>
        <p style={{ margin: 0 }}>No recommendations available yet.</p>
      </GlassCard>
    );
  }

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <SectionTitle
        title="Career Recommendation Dashboard"
        copy="Your profile has been mapped against role trajectories, market demand, and skill alignment models."
      />

      <section style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        <GlassCard>
          <p style={{ margin: 0, color: '#d0d6e8', fontSize: '.9rem', letterSpacing: '.08em' }}>TOP MATCH</p>
          <h3 style={{ margin: '.4rem 0 .55rem', fontSize: '1.5rem' }}>{topCareer.title}</h3>
          <p className="section-copy" style={{ marginBottom: '0.9rem' }}>
            {topCareer.summary}
          </p>
          <NeonButton as={Link} to={`/careers/${topCareer.id}`}>
            Open Career Details
          </NeonButton>
        </GlassCard>

        <GlassCard style={{ display: 'grid', placeItems: 'center' }}>
          <p style={{ margin: '0 0 .7rem', color: '#d0d6e8' }}>Compatibility Score</p>
          <CircularScore score={topCareer.compatibilityScore} />
        </GlassCard>
      </section>

      <section style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        {careers.map((career) => (
          <GlassCard key={career.id}>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{career.title}</h3>
            <p className="section-copy" style={{ margin: '.65rem 0 .8rem', minHeight: '70px' }}>
              {career.summary}
            </p>
            <p style={{ margin: 0, color: '#ecf0ff' }}>Match: {career.compatibilityScore}%</p>
            {career.aiReason ? (
              <p style={{ margin: '.45rem 0 0', color: '#cfd5e6', fontSize: '0.88rem', lineHeight: 1.5 }}>
                Why: {career.aiReason}
              </p>
            ) : null}
          </GlassCard>
        ))}
      </section>

      <section style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
        <GlassCard>
          <h3 style={{ marginTop: 0 }}>Skill Gap Visualization</h3>
          <SkillGapChart skillGaps={topCareer.skillGaps} />
        </GlassCard>

        <GlassCard>
          <h3 style={{ marginTop: 0 }}>Suggested Learning Roadmap</h3>
          <LearningRoadmap steps={topCareer.roadmap} />
        </GlassCard>
      </section>

      {narrative ? (
        <GlassCard>
          <h3 style={{ marginTop: 0 }}>AI Guidance Summary</h3>
          <p className="section-copy" style={{ marginBottom: 0 }}>
            {narrative}
          </p>
        </GlassCard>
      ) : null}

      {detailedAnalysis ? (
        <GlassCard>
          <h3 style={{ marginTop: 0 }}>Personalized Deep Dive</h3>
          <div className="markdown-content" style={{ color: '#d0d6e8', lineHeight: '1.6' }}>
            {detailedAnalysis.split('\n').map((line, i) => (
              <p key={i} style={{ marginBottom: '0.8rem' }}>
                {line}
              </p>
            ))}
          </div>
        </GlassCard>
      ) : null}

      <GlassCard>
        <h3 style={{ marginTop: 0 }}>Career Comparison</h3>
        <CareerComparisonTable rows={comparison} />
        {aiMeta ? (
          <p style={{ margin: '0.9rem 0 0', color: '#cbd2e3', fontSize: '0.88rem' }}>
            Model: {aiMeta.model} | Reasoning: {aiMeta.usedReasoning ? 'enabled' : 'disabled'} | Parsed:{' '}
            {aiMeta.parseSuccess ? 'yes' : 'no'}
          </p>
        ) : null}
      </GlassCard>
    </div>
  );
}

export default DashboardPage;
