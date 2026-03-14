import { useEffect, useState } from 'react';
import './Loader.css';

const Loader = ({ onComplete }) => {
    const [isFading, setIsFading] = useState(false);

    useEffect(() => {
        // Total loader duration is 2.5s to fit the 2-3s requirement.
        const timer1 = setTimeout(() => {
            setIsFading(true); // Trigger fade out
        }, 2000);

        const timer2 = setTimeout(() => {
            onComplete(); // Remove from DOM entirely
        }, 2500);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    }, [onComplete]);

    return (
        <div className={`ai-loader-overlay ${isFading ? 'fade-out' : ''}`}>
            <div className="ai-loader-content">
                <div className="pulse-ring"></div>
                <div className="pulse-core"></div>

                {/* Logo trace animation */}
                <div className="logo-trace">
                    <span className="trace-text">DeepAura Innovations<span className="accent">.</span></span>
                </div>
            </div>
        </div>
    );
};

export default Loader;
