import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import DataOrb from '../components/three/DataOrb';
import NeonButton from '../components/ui/NeonButton';
import GlassCard from '../components/ui/GlassCard';

const features = [
  {
    title: 'Adaptive Intelligence Layer',
    copy: 'Transforms your interests, strengths, and goals into personalized role-matching signals.'
  },
  {
    title: 'Career-Readiness Diagnostics',
    copy: 'Highlights immediate skill gaps and provides concrete upskilling priorities.'
  },
  {
    title: 'Learning Pathway Engine',
    copy: 'Builds a roadmap with practical milestones to accelerate your career transition.'
  }
];

function LandingPage() {
  return (
    <div style={{ display: 'grid', gap: '1.4rem' }}>
      <section
        className="glass-card"
        style={{
          padding: 'clamp(1rem, 2vw, 2rem)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1rem',
          alignItems: 'center'
        }}
      >
        <motion.div initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <p style={{ margin: 0, color: '#c8cdde', letterSpacing: '0.18em', fontSize: '.85rem' }}>AI ADVISORY PLATFORM</p>
          <h1 style={{ margin: '0.7rem 0', fontSize: 'clamp(1.8rem, 3.5vw, 3.4rem)', lineHeight: 1.08 }}>
            Intelligent Career Navigation Powered by AI
          </h1>
          <p className="section-copy" style={{ maxWidth: '58ch', marginBottom: '1.3rem' }}>
            A premium, data-driven experience that evaluates your profile and maps the most strategic path across careers,
            skills, and education milestones.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
            <NeonButton as={Link} to="/assessment">
              Start Assessment
            </NeonButton>
            <NeonButton as={Link} to="/dashboard" style={{ background: 'transparent' }}>
              Explore Careers
            </NeonButton>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
          <DataOrb />
        </motion.div>
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
          >
            <GlassCard style={{ height: '100%' }}>
              <p style={{ margin: 0, color: '#f4f7ff', fontWeight: 600 }}>{feature.title}</p>
              <p className="section-copy" style={{ marginTop: '0.65rem' }}>
                {feature.copy}
              </p>
            </GlassCard>
          </motion.div>
        ))}
      </section>
    </div>
  );
}

export default LandingPage;
