import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
    const testimonials = [
        {
            quote: "DeepAura Innovations hasn't just improved our data velocity; it fundamentally changed how our C-suite predicts quarterly market shifts.",
            author: "Elena Rodriguez",
            role: "CTO, Global Logistics Corp"
        },
        {
            quote: "The seamless integration of their neural models into our legacy systems was astonishing. The ROI was evident within three weeks.",
            author: "Marcus Chen",
            role: "VP Engineering, HealthTech AI"
        },
        {
            quote: "Their team doesn't just deliver an API. They deliver a complete cognitive architecture that scales instantly.",
            author: "Sarah Jenkins",
            role: "Director of Product, FinServe"
        }
    ];

    const [activeIndex, setActiveIndex] = useState(0);

    const nextSlide = () => {
        setActiveIndex((current) => (current + 1) % testimonials.length);
    };

    const prevSlide = () => {
        setActiveIndex((current) => (current === 0 ? testimonials.length - 1 : current - 1));
    };

    // Smooth auto-slide logic
    useEffect(() => {
        const timer = setInterval(nextSlide, 5000); // Change every 5 seconds
        return () => clearInterval(timer);
    }, [activeIndex, testimonials.length]);

    return (
        <section className="testimonials-section section-padding">
            <div className="container">
                <div className="testimonials-inner">
                    <span className="text-muted text-sm uppercase tracking-wider font-semibold reveal text-center" style={{ display: 'block', marginBottom: '48px' }}>Partner Perspectives</span>

                    <div className="testimonial-slider relative reveal" style={{ animationDelay: '0.2s', position: 'relative' }}>

                        <button className="slider-arrow left" onClick={prevSlide} aria-label="Previous Testimonial">
                            <ChevronLeft size={24} />
                        </button>
                        <button className="slider-arrow right" onClick={nextSlide} aria-label="Next Testimonial">
                            <ChevronRight size={24} />
                        </button>

                        {testimonials.map((test, index) => (
                            <div
                                key={index}
                                className={`testimonial-slide glass-card ${index === activeIndex ? 'active' : ''}`}
                            >
                                <h3 className="testimonial-quote">"{test.quote}"</h3>
                                <div className="testimonial-author mt-8">
                                    <div className="author-info">
                                        <h5 className="author-name">{test.author}</h5>
                                        <p className="author-role text-accent">{test.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Pagination Dots */}
                        <div className="slider-dots mt-8">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    className={`dot ${index === activeIndex ? 'active' : ''}`}
                                    onClick={() => setActiveIndex(index)}
                                    aria-label={`Go to slide ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
