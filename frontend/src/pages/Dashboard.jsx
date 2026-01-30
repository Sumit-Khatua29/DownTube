import { motion } from 'framer-motion';
import Downloader from '../Components/Downloader'; // Assuming usage of existing component

const Dashboard = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition container"
    >
      <div style={{ marginTop: '2rem', marginBottom: '2rem' }}>
        <h2 className="gradient-text" style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Dashboard</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Welcome back! Ready to download?</p>
      </div>

      <div className="glass-panel" style={{ padding: '2rem', minHeight: '400px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        {/* We wrap the existing Downloader or use a new UI for it */}
        <div style={{ width: '100%', maxWidth: '800px' }}>
           {/* If Downloader component exists and is compatible, we use it. Clean usage: */}
           <Downloader />
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
