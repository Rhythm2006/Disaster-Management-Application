import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import GlassCard from '../components/ui/GlassCard';
import SectionTitle from '../components/ui/SectionTitle';
import NeonButton from '../components/ui/NeonButton';
import { getCareerById } from '../services/careerService';

function CareerDetailsPage() {
  const { careerId } = useParams();
  const [career, setCareer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      const res = await getCareerById(careerId);
      if (!mounted) return;
      setCareer(res.data || null);
      setLoading(false);
    };

    load();
    return () => {
      mounted = false;
    };
  }, [careerId]);

  if (loading) {
    return (
      <GlassCard>
        <p style={{ margin: 0 }}>Loading career intelligence profile...</p>
      </GlassCard>
    );
  }

  if (!career) {
    return (
      <GlassCard>
        <p style={{ margin: '0 0 0.8rem' }}>Career not found.</p>
        <NeonButton as={Link} to="/dashboard">
          Return to Dashboard
        </NeonButton>
      </GlassCard>
    );
  }

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <SectionTitle title={career.title} copy={career.summary} />

      <section style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        <GlassCard>
          <h3 style={{ marginTop: 0 }}>Required Skills</h3>
          <ul style={{ margin: 0, paddingLeft: '1rem', color: '#d8deed', lineHeight: 1.7 }}>
            {career.requiredSkills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard>
          <h3 style={{ marginTop: 0 }}>Salary Insights</h3>
          <p style={{ margin: '0 0 .45rem', color: '#d8deed' }}>
            <strong>Median:</strong> {career.salaryInsights.usMedian}
          </p>
          <p style={{ margin: '0 0 .45rem', color: '#d8deed' }}>
            <strong>Top Percentile:</strong> {career.salaryInsights.topPercentile}
          </p>
          <p style={{ margin: 0, color: '#d8deed' }}>
            <strong>Entry Range:</strong> {career.salaryInsights.entryRange}
          </p>
        </GlassCard>

        <GlassCard>
          <h3 style={{ marginTop: 0 }}>Growth Outlook</h3>
          <p className="section-copy" style={{ margin: 0 }}>
            {career.growthOutlook}
          </p>
        </GlassCard>
      </section>

      <GlassCard>
        <h3 style={{ marginTop: 0 }}>Action Steps</h3>
        <ol style={{ margin: 0, paddingLeft: '1rem', color: '#dbe0ee', lineHeight: 1.7 }}>
          {career.actionSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </GlassCard>

      <NeonButton as={Link} to="/dashboard" style={{ width: 'fit-content' }}>
        Back to Recommendation Dashboard
      </NeonButton>
    </div>
  );
}

export default CareerDetailsPage;
