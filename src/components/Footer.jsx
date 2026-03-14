import { Twitter, Linkedin, Github, Sparkles } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="ai-footer">
            <div className="container relative z-10">
                {/* Animated Divider Line */}
                <div className="footer-divider reveal"></div>

                <div className="footer-content section-padding">
                    <div className="footer-brand reveal" style={{ animationDelay: '0.1s' }}>
                        <div className="nav-logo mb-6" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Sparkles size={20} style={{ color: 'var(--accent-blue)' }} />
                            <span className="logo-text">DeepAura Innovations<span className="accent">.</span></span>
                        </div>
                        <p className="footer-desc text-muted">
                            Pioneering enterprise cognitive architecture and autonomous systems.
                        </p>
                    </div>

                    <div className="footer-links reveal" style={{ animationDelay: '0.2s' }}>
                        <h4 className="footer-heading">Platform</h4>
                        <ul>
                            <li><a href="#">Neural Engine</a></li>
                            <li><a href="#">Security</a></li>
                            <li><a href="#">Integrations</a></li>
                            <li><a href="#">Documentation</a></li>
                        </ul>
                    </div>

                    <div className="footer-links reveal" style={{ animationDelay: '0.3s' }}>
                        <h4 className="footer-heading">Company</h4>
                        <ul>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Research</a></li>
                            <li><a href="#">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer-links reveal" style={{ animationDelay: '0.4s' }}>
                        <h4 className="footer-heading">Legal</h4>
                        <ul>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms of Service</a></li>
                            <li><a href="#">Security Whitepaper</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom flex justify-between items-center reveal" style={{ animationDelay: '0.5s' }}>
                    <p className="copyright text-muted text-sm">
                        &copy; 2024 DeepAura Innovations. All rights reserved.
                    </p>

                    <div className="social-links flex gap-6">
                        <a href="#" aria-label="Github" className="social-icon"><Github size={18} /></a>
                        <a href="#" aria-label="LinkedIn" className="social-icon"><Linkedin size={18} /></a>
                        <a href="#" aria-label="Twitter" className="social-icon"><Twitter size={18} /></a>
                    </div>
                </div>
            </div>

            {/* Subtle Gradient Glow at the bottom edge */}
            <div className="footer-glow-base"></div>
        </footer>
    );
};

export default Footer;
