import { AnimatePresence, motion } from 'framer-motion';
import { useLocation, Routes, Route } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import LandingPage from './views/LandingPage';
import AssessmentPage from './views/AssessmentPage';
import DashboardPage from './views/DashboardPage';
import CareerDetailsPage from './views/CareerDetailsPage';

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.45, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

function App() {
  const location = useLocation();

  return (
    <AppShell>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageWrapper>
                <LandingPage />
              </PageWrapper>
            }
          />
          <Route
            path="/assessment"
            element={
              <PageWrapper>
                <AssessmentPage />
              </PageWrapper>
            }
          />
          <Route
            path="/dashboard"
            element={
              <PageWrapper>
                <DashboardPage />
              </PageWrapper>
            }
          />
          <Route
            path="/careers/:careerId"
            element={
              <PageWrapper>
                <CareerDetailsPage />
              </PageWrapper>
            }
          />
        </Routes>
      </AnimatePresence>
    </AppShell>
  );
}

export default App;
