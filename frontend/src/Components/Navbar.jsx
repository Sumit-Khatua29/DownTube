import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBars, FaTimes, FaYoutube } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const { isAuthenticated, logout } = useAuth();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        ...(isAuthenticated 
            ? [{ name: 'Dashboard', path: '/dashboard' }] 
            : [
                { name: 'Login', path: '/login' },
                { name: 'Register', path: '/register' }
              ]
        ),
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="sticky top-0 z-50 w-full" style={{ background: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
                {/* Logo */}
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
                    <FaYoutube style={{ color: '#ef4444', fontSize: '2rem' }} />
                    <span className="gradient-text" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #94a3b8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        DownTube
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="hidden-mobile">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            style={{
                                color: isActive(link.path) ? '#3b82f6' : '#94a3b8',
                                fontWeight: isActive(link.path) ? '600' : '400',
                                position: 'relative'
                            }}
                        >
                            {link.name}
                            {isActive(link.path) && (
                                <motion.div
                                    layoutId="underline"
                                    style={{
                                        position: 'absolute',
                                        bottom: '-4px',
                                        left: 0,
                                        width: '100%',
                                        height: '2px',
                                        background: '#3b82f6',
                                        borderRadius: '1px'
                                    }}
                                />
                            )}
                        </Link>
                    ))}
                    
                    {isAuthenticated && (
                        <button 
                            onClick={logout}
                            style={{ 
                                background: 'transparent',
                                color: '#ef4444',
                                fontWeight: '500',
                                border: '1px solid rgba(239, 68, 68, 0.3)',
                                padding: '0.5rem 1rem',
                                borderRadius: '0.5rem',
                                marginLeft: '1rem',
                                transition: 'all 0.2s'
                            }}
                        >
                            Logout
                        </button>
                    )}
                </div>

                {/* Mobile Menu Button - Placeholder */}
                <div className="md:hidden" style={{ display: 'none' }}> 
                   {/* Mobile toggle implementation */}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
