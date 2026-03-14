import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Portfolio.css';

const Portfolio = () => {
    const cases = [
        {
            title: "Global FinTech Scaling",
            metric: "+340%",
            desc: "Increase in automated fraud detection accuracy using custom neural models.",
            img: "/images/IMG_7760.jpg"
        },
        {
            title: "Healthcare Diagnostic AI",
            metric: "<1s",
            desc: "Reduction in tumor identification latency across 40+ hospital networks.",
            img: "/images/IMG_7935.jpg"
        },
        {
            title: "Autonomous Logistics",
            metric: "42%",
            desc: "Supply chain optimization leading to massive reduction in transport overhead.",
            img: "/images/IMG_7937.jpg"
        },
        {
            title: "Retail Personalization",
            metric: "12x",
            desc: "Growth in customer engagement through predictive product-matching algorithms.",
            img: "/images/IMG_7939.jpg"
        }
    ];

    return (
        <section className="portfolio-section section-padding" id="customers">
            <div className="container">
                <div className="portfolio-header flex justify-between items-end mb-16">
                    <div>
                        <span className="text-muted text-sm uppercase tracking-wider font-semibold reveal">Case Studies</span>
                        <h2 className="section-title reveal" style={{ animationDelay: '0.1s', marginTop: '8px' }}>
                            Proven Impact
                        </h2>
                    </div>
                    <Link to="/">
                        <button className="btn btn-outline reveal" style={{ animationDelay: '0.2s', padding: '10px 24px' }}>
                            View All Work
                        </button>
                    </Link>
                </div>
            </div>

            {/* Horizontal Snapping Carousel */}
            <div className="portfolio-carousel-wrapper reveal" style={{ animationDelay: '0.3s' }}>
                <div className="portfolio-carousel">
                    {cases.map((study, index) => (
                        <div key={index} className="portfolio-card glass">
                            <div className="portfolio-img-wrapper" style={{ background: 'rgba(255, 255, 255, 0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Case Study Visual Removed</span>
                            </div>
                            <div className="portfolio-content">
                                <div className="portfolio-metric text-gradient">{study.metric}</div>
                                <h4 className="portfolio-title">{study.title}</h4>
                                <p className="portfolio-desc text-muted">{study.desc}</p>

                                <Link to="/" className="portfolio-link mt-4">
                                    Read Case Study <ArrowRight size={16} />
                                </Link>
                            </div>
                        </div>
                    ))}

                    {/* Spacer for the end of scroll to allow overshoot */}
                    <div className="carousel-spacer"></div>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
