import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import './Hero.css';

// Words that cycle in place of "Grow"
const CYCLING_WORDS = ["Grow", "Connect", "Win", "Expand", "Thrive"];

const AnimatedWord = ({ words }) => {
    const [index, setIndex] = useState(0);
    const [animating, setAnimating] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setAnimating(true);
            setTimeout(() => {
                setIndex(prev => (prev + 1) % words.length);
                setAnimating(false);
            }, 300);
        }, 2500);
        return () => clearInterval(interval);
    }, [words]);

    return (
        <span className={`cycling-word text-gradient ${animating ? 'cycling-out' : 'cycling-in'}`}>
            {words[index]}
        </span>
    );
};

const Hero = () => {
    const [wordsFaded, setWordsFaded] = useState(false);

    useEffect(() => {
        const t1 = setTimeout(() => setWordsFaded(true), 300);
        return () => { clearTimeout(t1); };
    }, []);

    const trustedLogos = [
        { name: "BJ's", url: "/images/logos/bjs.svg" },
        { name: "Costco", url: "/images/logos/costco.svg" },
        { name: "AT&T", url: "/images/logos/att.svg" }
    ];

    return (
        <section className="premium-hero" id="home">
            <div className="ambient-glow glow-1"></div>
            <div className="ambient-glow glow-2"></div>
            <div className="grid-overlay"></div>

            <div className="container hero-inner">
                <div className="hero-content text-center">

                    {/* Top Badge */}
                    <div className={`tag-badge mx-auto hero-entry ${wordsFaded ? 'entered' : ''}`} style={{ transitionDelay: '0.1s' }}>
                        <Sparkles size={14} className="badge-icon" />
                        <span>With trust By fortune 500 organization</span>
                    </div>

                    {/* Headline with animated word switcher */}
                    <h1 className={`hero-headline hero-entry ${wordsFaded ? 'entered' : ''}`} style={{ transitionDelay: '0.3s' }}>
                        Climb <span className="text-gradient">Higher.</span>{' '}
                        <AnimatedWord words={CYCLING_WORDS} />{' '}
                        <span className="text-gradient">Stronger.</span>{' '}
                        Win <span className="text-gradient">Bigger.</span>
                    </h1>

                    <p className={`hero-subtext hero-entry ${wordsFaded ? 'entered' : ''}`} style={{ transitionDelay: '1s' }}>
                        DeepAura Innovations is a performance-focused direct marketing company delivering real results for brands through face-to-face, human-led retail event strategies.
                    </p>

                    <div className={`hero-cta hero-entry ${wordsFaded ? 'entered' : ''}`} style={{ transitionDelay: '1.1s' }}>
                        <Link to="/contact">
                            <button className="btn btn-primary">
                                Get Started <ArrowRight size={18} />
                            </button>
                        </Link>
                        <Link to="/about">
                            <button className="btn btn-glow">
                                Learn More
                            </button>
                        </Link>
                    </div>

                    {/* Trusted By Strip */}
                    <div className={`trust-strip hero-entry ${wordsFaded ? 'entered' : ''}`} style={{ transitionDelay: '1.3s' }}>
                        <span className="trust-label">Trusted by teams at</span>
                        <div className="trust-logos">
                            {trustedLogos.map((logo, i) => (
                                <img key={i} src={logo.url} alt={logo.name} className="trust-logo-img" />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
};

export default Hero;
