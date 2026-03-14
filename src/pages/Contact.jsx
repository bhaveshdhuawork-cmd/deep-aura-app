import React, { useEffect } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

const Contact = () => {
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <div className="container" style={{ paddingTop: '160px', paddingBottom: '100px', minHeight: '80vh' }}>
            <div className="text-center reveal" style={{ maxWidth: '600px', margin: '0 auto 60px' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '20px', letterSpacing: '-1px' }}>
                    Let's start a <span className="text-gradient" style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>conversation.</span>
                </h1>
                <p className="text-muted" style={{ fontSize: '1.1rem' }}>
                    Whether you have a question about our services, pricing, or anything else, our team is ready to answer all your questions.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'flex-start' }}>

                {/* Contact Info */}
                <div className="reveal">
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '30px' }}>Contact Information</h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(14, 165, 233, 0.08)', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <Mail size={20} />
                            </div>
                            <div>
                                <h4 style={{ fontWeight: '600', marginBottom: '4px' }}>Email Us</h4>
                                <p className="text-muted" style={{ fontSize: '0.95rem', marginBottom: '4px' }}>Our friendly team is here to help.</p>
                                <a href="mailto:hr@deepaurainnovations.org" style={{ color: 'var(--text-main)', fontWeight: '500' }}>hr@deepaurainnovations.org</a>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.08)', color: 'var(--accent-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <MapPin size={20} />
                            </div>
                            <div>
                                <h4 style={{ fontWeight: '600', marginBottom: '4px' }}>Visit Us</h4>
                                <p className="text-muted" style={{ fontSize: '0.95rem', marginBottom: '4px' }}>Come say hello at our office HQ.</p>
                                <address style={{ fontStyle: 'normal', color: 'var(--text-main)', fontWeight: '500' }}>444 Metroplex Dr, Ste B-120<br />Nashville, TN 37211</address>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(14, 165, 233, 0.08)', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <Phone size={20} />
                            </div>
                            <div>
                                <h4 style={{ fontWeight: '600', marginBottom: '4px' }}>Call Us</h4>
                                <p className="text-muted" style={{ fontSize: '0.95rem', marginBottom: '4px' }}>Mon-Fri from 8am to 5pm.</p>
                                <a href="tel:6154364052" style={{ color: 'var(--text-main)', fontWeight: '500' }}>615-436-4052</a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="glass-card reveal" style={{ transitionDelay: '200ms' }}>
                    <form onSubmit={(e) => { e.preventDefault(); window.location.href = "mailto:hr@deepaurainnovations.org?subject=Website Contact Inquiry"; alert("Thank you for your message! We will get back to you shortly."); }} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', marginBottom: '8px' }}>First Name</label>
                                <input type="text" placeholder="John" style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-light)', background: 'var(--bg-surface)', color: 'var(--text-main)', fontFamily: 'inherit', outline: 'none' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', marginBottom: '8px' }}>Last Name</label>
                                <input type="text" placeholder="Doe" style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-light)', background: 'var(--bg-surface)', color: 'var(--text-main)', fontFamily: 'inherit', outline: 'none' }} />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', marginBottom: '8px' }}>Email</label>
                            <input type="email" placeholder="john@company.com" style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-light)', background: 'var(--bg-surface)', color: 'var(--text-main)', fontFamily: 'inherit', outline: 'none' }} />
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', marginBottom: '8px' }}>Message</label>
                            <textarea rows="4" placeholder="How can we help you?" style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-light)', background: 'var(--bg-surface)', color: 'var(--text-main)', fontFamily: 'inherit', outline: 'none', resize: 'vertical' }}></textarea>
                        </div>

                        <button className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                            Send Message <Send size={16} />
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
};

export default Contact;
