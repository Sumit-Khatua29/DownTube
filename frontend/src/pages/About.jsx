import { motion } from 'framer-motion';

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="page-transition container"
      style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}
    >
      <div className="glass-panel" style={{ padding: '4rem', maxWidth: '800px', width: '100%', marginTop: '4rem' }}>
        <motion.h2 
          className="gradient-text" 
          style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '2rem' }}
        >
          About DownTube
        </motion.h2>
        
        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
          DownTube is born from a desire to make video downloading simple, elegant, and fast. We believe that tools should not only function well but also be a joy to use.
        </p>

        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
          Our team allows you to save your favorite moments from the web directly to your device, ensuring you have access to content offline, anytime, anywhere.
        </p>

        <div style={{ marginTop: '3rem', display: 'flex', gap: '2rem', justifyContent: 'center' }}>
          <Stat value="1M+" label="Downloads" />
          <Stat value="50K+" label="Users" />
          <Stat value="99.9%" label="Uptime" />
        </div>
      </div>
    </motion.div>
  );
};

const Stat = ({ value, label }) => (
  <div>
    <h3 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{value}</h3>
    <p style={{ color: 'var(--text-secondary)' }}>{label}</p>
  </div>
);

export default About;
