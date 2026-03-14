import React, { useEffect } from 'react';
import { Target, Users, TrendingUp, Presentation, Briefcase, Network, UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
    // Re-trigger scroll reveal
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

            {/* Section 1: Hero / Who We Are */}
            <div className="text-center reveal" style={{ maxWidth: '900px', margin: '0 auto 100px', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)', width: '400px', height: '400px', background: 'var(--accent-blue)', opacity: '0.08', filter: 'blur(100px)', borderRadius: '50%', zIndex: -1 }}></div>

                <span className="tag-badge" style={{ background: 'rgba(99, 102, 241, 0.08)', color: 'var(--accent-purple)', border: '1px solid rgba(99, 102, 241, 0.2)', padding: '6px 16px', borderRadius: '50px', fontSize: '14px', fontWeight: '500', marginBottom: '24px', display: 'inline-block' }}>Who We Are</span>
                <h1 style={{ fontSize: '4rem', fontWeight: '800', marginBottom: '24px', letterSpacing: '-1.5px', lineHeight: '1.1' }}>
                    Driven by purpose. <br /><span style={{ color: 'var(--accent-blue)' }}>Built on people.</span>
                </h1>
                <p className="text-muted" style={{ fontSize: '1.2rem', lineHeight: '1.8', maxWidth: '700px', margin: '0 auto 40px' }}>
                    At DeepAura Innovations, we help brands grow through direct marketing, retail event execution, and face-to-face customer engagement. We turn ambition into action and ideas into measurable impact.
                </p>
                <Link to="/career" className="btn btn-primary" style={{ padding: '14px 32px', fontSize: '1.05rem', borderRadius: '50px' }}>
                    Company Culture
                </Link>
            </div>

            {/* Who We Are: Bento Grid Story */}
            <div className="reveal" style={{ marginBottom: '150px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '24px', gridAutoRows: 'minmax(200px, auto)' }}>

                    {/* Core Identity */}
                    <div className="glass-card" style={{ gridColumn: 'span 8', padding: '40px', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <div style={{ position: 'absolute', bottom: '-20px', right: '-20px', opacity: '0.05' }}>
                            <Network size={200} />
                        </div>
                        <h3 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '16px', zIndex: 1 }}>Our Team</h3>
                        <p className="text-muted" style={{ fontSize: '1.1rem', maxWidth: '500px', zIndex: 1, lineHeight: '1.6' }}>
                            We are DeepAura Innovations. A unified ecosystem of visionary professionals connecting the dots between ambitious brands and their target audiences through real, in-person interactions.
                        </p>
                    </div>

                    {/* Stats/Prof */}
                    <div className="glass-card" style={{ gridColumn: 'span 4', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', borderTop: '2px solid var(--accent-purple)' }}>
                        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(168, 85, 247, 0.1)', color: 'var(--accent-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                            <Briefcase size={32} />
                        </div>
                        <h4 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '8px' }}>Experienced Professionals</h4>
                    </div>

                    {/* Geography */}
                    <div className="glass-card" style={{ gridColumn: 'span 4', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', borderTop: '2px solid var(--accent-blue)' }}>
                        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(14, 165, 233, 0.1)', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                            <Target size={32} />
                        </div>
                        <h4 style={{ fontSize: '1.4rem', fontWeight: '700', margin: '8px 0' }}>National Reach</h4>
                        <p className="text-muted" style={{ fontSize: '0.9rem' }}>Executing in top retail environments</p>
                    </div>

                    {/* Results table transformed into a metric card */}
                    <div className="glass-card" style={{ gridColumn: 'span 8', padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0) 100%)' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', textAlign: 'center' }}>
                            <div>
                                <h5 className="text-muted" style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>Client Focus</h5>
                                <div style={{ fontSize: '1.25rem', fontWeight: '600' }}>Telecommunications</div>
                            </div>
                            <div style={{ borderLeft: '1px solid var(--border-light)', borderRight: '1px solid var(--border-light)' }}>
                                <h5 className="text-muted" style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>Service Provided</h5>
                                <div style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--accent-blue)' }}>Direct Marketing</div>
                            </div>
                            <div>
                                <h5 className="text-muted" style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>Ultimate Result</h5>
                                <div style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--accent-purple)' }}>Successful Campaign</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Section 2: Services Grid */}
            <div className="reveal" style={{ marginBottom: '150px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '60px' }}>
                    <div>
                        <h2 style={{ fontSize: '3rem', fontWeight: '800', letterSpacing: '-1px' }}>Our Services</h2>
                        <p className="text-muted" style={{ fontSize: '1.1rem', marginTop: '16px' }}>Precision-engineered strategies for exponential reach.</p>
                    </div>
                    <Link to="/">
                        <button className="btn btn-outline" style={{ borderRadius: '50px', padding: '10px 24px' }}>
                            See More
                        </button>
                    </Link>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>

                    {[
                        { icon: <TrendingUp size={32} />, title: "Direct Marketing", desc: "We bring your product or service directly to your target audience through personalized, one-on-one interactions that drive verifiable conversions." },
                        { icon: <Presentation size={32} />, title: "Face-to-Face Campaigns", desc: "Our highly-trained team meets customers where they are—in retail spaces, exclusive events, or high-traffic locations—to present your brand with absolute clarity and unmatched enthusiasm." },
                        { icon: <Users size={32} />, title: "Experiential Marketing", desc: "We design highly interactive, memorable brand experiences that deeply immerse your target audience in your story." },
                        { icon: <Target size={32} />, title: "Custom Strategy Design", desc: "Every brand has completely unique needs. We meticulously engineer tailored marketing playbooks that align perfectly with your objectives and audience architecture." }
                    ].map((svc, i) => (
                        <div key={i} className="glass-card" style={{ padding: '50px', transition: 'transform 0.3s ease, box-shadow 0.3s ease', cursor: 'pointer' }}
                            onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)'; }}
                            onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                        >
                            <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'rgba(14, 165, 233, 0.08)', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '30px' }}>
                                {svc.icon}
                            </div>
                            <h3 style={{ fontSize: '1.6rem', fontWeight: '700', marginBottom: '16px' }}>{svc.title}</h3>
                            <p className="text-muted" style={{ fontSize: '1.05rem', lineHeight: '1.7' }}>{svc.desc}</p>
                        </div>
                    ))}

                </div>
            </div>

            {/* Section 3: Founder Section */}
            <div className="reveal glass-card" style={{ padding: '80px', borderRadius: '32px', position: 'relative', overflow: 'hidden', marginBottom: '150px' }}>
                {/* Glow Effects */}
                <div style={{ position: 'absolute', top: '10%', left: '-10%', width: '400px', height: '400px', background: 'var(--accent-blue)', opacity: '0.06', filter: 'blur(100px)', borderRadius: '50%', zIndex: 0 }}></div>
                <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '400px', height: '400px', background: 'var(--accent-purple)', opacity: '0.06', filter: 'blur(100px)', borderRadius: '50%', zIndex: 0 }}></div>

                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(350px, 1fr) minmax(400px, 1.2fr)', gap: '80px', alignItems: 'center', position: 'relative', zIndex: 1 }}>

                    {/* Founder Image Area */}
                    <div style={{ width: '100%', aspectRatio: '3/4', background: 'url(asset/IMG_7760.JPG.jpeg) center/cover no-repeat', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', order: 2 }}>
                        {!window.location.origin.includes('localhost') && <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Portrait Image</span>}
                    </div>

                    {/* Founder Copy Area */}
                    <div style={{ order: 1 }}>
                        <span className="tag-badge" style={{ background: 'rgba(14, 165, 233, 0.08)', color: 'var(--accent-blue)', border: '1px solid rgba(14, 165, 233, 0.2)', padding: '6px 16px', borderRadius: '50px', fontSize: '14px', fontWeight: '500', marginBottom: '24px', display: 'inline-block' }}>Leadership</span>
                        <h2 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '16px', letterSpacing: '-1.5px', lineHeight: '1.1' }}>Meet the Founder</h2>
                        <h3 style={{ fontSize: '1.4rem', fontWeight: '600', color: 'var(--accent-blue)', marginBottom: '32px' }}>Deep Malhotra</h3>

                        <p className="text-muted" style={{ fontSize: '1.15rem', lineHeight: '1.8', marginBottom: '24px' }}>
                            Deep Malhotra envisioned DeepAura Innovations as a company where performance meets purpose. With a strong background in direct marketing and retail event execution, Deep built the organization to bridge the gap between ambitious brands and their customers through highly-trained, face-to-face interactions.
                        </p>
                        <p className="text-muted" style={{ fontSize: '1.15rem', lineHeight: '1.8', marginBottom: '40px' }}>
                            Under Deep's leadership, DeepAura prioritizes not just client success, but the continuous mentorship and growth of every team member. The foundational philosophy is simple: when we build people, our people build the business.
                        </p>
                    </div>
                </div>
            </div>

            {/* Section 4: Team Culture Drop */}
            <div className="reveal glass-card" style={{ padding: '80px', borderRadius: '32px', position: 'relative', overflow: 'hidden' }}>
                {/* Glow Effects */}
                <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '400px', height: '400px', background: 'var(--accent-purple)', opacity: '0.08', filter: 'blur(100px)', borderRadius: '50%', zIndex: 0 }}></div>
                <div style={{ position: 'absolute', bottom: '-100px', left: '-100px', width: '400px', height: '400px', background: 'var(--accent-blue)', opacity: '0.08', filter: 'blur(100px)', borderRadius: '50%', zIndex: 0 }}></div>

                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) minmax(400px, 1fr)', gap: '80px', alignItems: 'center', position: 'relative', zIndex: 1 }}>
                    {/*  Image Area */}
                    <div style={{ width: '100%', aspectRatio: '3/4', background: 'url(asset/teamcul01.jpeg) center/cover no-repeat', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', order: 2 }}>
                        {!window.location.origin.includes('localhost') && <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Portrait Image</span>}
                    </div>

                    {/* Copy */}
                    <div style={{ order: 1 }}>
                        <span className="tag-badge" style={{ background: 'rgba(168, 85, 247, 0.08)', color: 'var(--accent-purple)', border: '1px solid rgba(168, 85, 247, 0.2)', padding: '6px 16px', borderRadius: '50px', fontSize: '14px', fontWeight: '500', marginBottom: '24px', display: 'inline-block' }}>Driven Professionals</span>
                        <h2 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '32px', letterSpacing: '-1.5px', lineHeight: '1.1' }}>Team Culture</h2>

                        <p className="text-muted" style={{ fontSize: '1.15rem', lineHeight: '1.8', marginBottom: '24px' }}>
                            At <span style={{ color: 'var(--accent-blue)', fontWeight: '600' }}>DEEPAURA INNOVATIONS,</span> our team is the absolute backbone of our success. We believe real conversations outperform digital ads, and we invest heavily in mentorship and leadership development for our people.
                        </p>
                        <p className="text-muted" style={{ fontSize: '1.15rem', lineHeight: '1.8', marginBottom: '40px' }}>
                            Get to know the driven professionals who are passionate about delivering exceptional results for our clients.
                        </p>

                        <Link to="/career" className="btn btn-primary" style={{ padding: '14px 36px', fontSize: '1.05rem', borderRadius: '50px' }}>
                            Meet Our Team
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
