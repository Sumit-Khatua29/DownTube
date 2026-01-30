import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCloudDownloadAlt, FaShieldAlt, FaBolt } from 'react-icons/fa';

const Home = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="page-transition"
    >
      {/* Hero Section */}
      <section style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '4rem 1rem' }}>
        <motion.h1 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="gradient-text"
          style={{ fontSize: '4rem', fontWeight: '800', marginBottom: '1.5rem', lineHeight: 1.1 }}
        >
          Download Videos <br /> In Lighting Speed.
        </motion.h1>
        
        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', marginBottom: '3rem' }}
        >
          The most advanced YouTube video downloader. Fast, secure, and completely free. Experience the future of downloading today.
        </motion.p>
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Link to="/dashboard" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem' }}>
            Get Started <FaArrowRight />
          </Link>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="container" style={{ paddingBottom: '4rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <FeatureCard 
            icon={<FaBolt style={{ color: '#f59e0b' }} />} 
            title="Super Fast" 
            desc="Optimized for speed. Download 4K videos in seconds."
            delay={0.8}
          />
          <FeatureCard 
            icon={<FaShieldAlt style={{ color: '#10b981' }} />} 
            title="Secure & Safe" 
            desc="No malware, no ads. Just pure downloading experience."
            delay={1.0}
          />
          <FeatureCard 
            icon={<FaCloudDownloadAlt style={{ color: '#3b82f6' }} />} 
            title="High Quality" 
            desc="Support for 1080p, 4K, and even 8K resolutions."
            delay={1.2}
          />
        </div>
      </section>
    </motion.div>
  );
};

const FeatureCard = ({ icon, title, desc, delay }) => (
  <motion.div
    initial={{ y: 30, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="glass-panel"
    style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
  >
    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{icon}</div>
    <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{title}</h3>
    <p style={{ color: 'var(--text-secondary)' }}>{desc}</p>
  </motion.div>
);

export default Home;
