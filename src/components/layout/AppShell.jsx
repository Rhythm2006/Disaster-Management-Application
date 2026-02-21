import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ThreeBackground from '../three/ThreeBackground';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/assessment', label: 'Assessment' },
  { to: '/dashboard', label: 'Dashboard' }
];

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000',
        zIndex: 30,
        display: 'grid',
        placeItems: 'center'
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 2.2 }}
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            border: '2px solid rgba(255,255,255,0.26)',
            borderTopColor: '#fff',
            margin: '0 auto 1rem',
            boxShadow: '0 0 24px rgba(255,255,255,0.35)'
          }}
        />
        <p style={{ margin: 0, letterSpacing: '0.2em', color: '#d0d7e6' }}>LOADING AI INTERFACE</p>
      </div>
    </motion.div>
  );
}

function AppShell({ children }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app-root">
      <ThreeBackground />
      <div className="neon-grid" />
      <div className="light-streaks" aria-hidden="true">
        <span className="streak streak-a" />
        <span className="streak streak-b" />
      </div>

      <AnimatePresence>{loading ? <LoadingScreen key="loader" /> : null}</AnimatePresence>

      <div className="main-layer">
        <header
          className="glass-card"
          style={{
            marginBottom: '2rem',
            padding: '0.8rem 1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap'
          }}
        >
          <Link to="/" style={{ fontWeight: 600, letterSpacing: '0.05em' }}>
            PCEA // AI
          </Link>
          <nav style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                style={({ isActive }) => ({
                  border: `1px solid ${isActive ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.18)'}`,
                  borderRadius: '999px',
                  padding: '0.45rem 0.9rem',
                  color: isActive ? '#fff' : '#c5cada',
                  boxShadow: isActive ? '0 0 14px rgba(255,255,255,0.25)' : 'none',
                  transition: 'all .25s ease'
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </header>

        <main style={{ maxWidth: '1220px', margin: '0 auto' }}>{children}</main>
      </div>
    </div>
  );
}

export default AppShell;
