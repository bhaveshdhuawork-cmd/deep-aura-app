import { CheckCircle2 } from 'lucide-react';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
    const reasons = [
        "Unprecedented 99.4% predictive accuracy",
        "Military-grade security and compliance out of the box",
        "Seamless integration with existing data pipelines",
        "Dedicated MLOps engineering support team"
    ];

    return (
        <section className="why-section section-padding" id="company">
            <div className="container relative z-10">
                <div className="why-grid">

                    {/* Left: Text & Staggered List */}
                    <div className="why-content">
                        <span className="text-muted text-sm uppercase tracking-wider font-semibold reveal">Why DeepAura Innovations</span>
                        <h2 className="section-title reveal" style={{ animationDelay: '0.1s' }}>
                            Engineered for <br />
                            <span className="text-gradient">mission-critical scale</span>
                        </h2>
                        <p className="why-desc text-muted reveal" style={{ animationDelay: '0.2s' }}>
                            We don't just provide an API. We architect end-to-end cognitive solutions that become the central nervous system of your enterprise.
                        </p>

                        <ul className="why-list mt-8">
                            {reasons.map((reason, index) => (
                                <li
                                    key={index}
                                    className="why-list-item reveal"
                                    style={{ animationDelay: `${0.3 + (index * 0.1)}s` }}
                                >
                                    <div className="check-icon-wrapper">
                                        <CheckCircle2 size={20} />
                                    </div>
                                    <span className="reason-text">{reason}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-12 reveal" style={{ animationDelay: '0.7s' }}>
                            <button className="btn btn-glow">View Architecture</button>
                        </div>
                    </div>

                    {/* Right: Soft 3D Tilt Image */}
                    <div className="why-image-col reveal-right" style={{ animationDelay: '0.4s' }}>
                        <div className="tilt-image-wrapper">
                            {/* Light gradient overlay animation inside the wrapper */}
                            <div className="gradient-sweep"></div>

                            <div style={{ width: '100%', aspectRatio: '4/3', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Visual Component Removed</span>
                            </div>

                            {/* Glass badge overlaying the image */}
                            <div className="glass-badge absolute-bottom-left">
                                <span className="highlight-text">SOC 2 Type II</span>
                                <span className="sub-text">Certified</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
