import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Cpu, Globe, Zap, Database, Lock, Cloud, RefreshCw, Timer, Network, CheckCircle2, Sparkles, ChevronRight, ChevronLeft } from 'lucide-react';
import './HomePage.css';
import './FAQ.css';

/* ─── VISIBLE HOOK ──────────────────────────────────────── */
const useVisible = (threshold = 0.2) => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const obs = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
        }, { threshold });
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, [threshold]);
    return [ref, visible];
};

/* ─── DATA ──────────────────────────────────────────────── */

const workflowSteps = [
    { num: "01", title: "Brand Discovery", desc: "We start by understanding your brand, product, and target customer to build the right in-store strategy.", perf: "Tailored to every brand" },
    { num: "02", title: "Retail Placement", desc: "Our team secures high-traffic retail positions inside Fortune 500 partner stores to maximize visibility.", perf: "Top-tier retail locations" },
    { num: "03", title: "Face-to-Face Engagement", desc: "Trained representatives create real conversations that convert foot traffic into genuine interest and sales.", perf: "Real human connection" },
    { num: "04", title: "Performance Tracking", desc: "We measure every interaction and outcome to ensure campaigns are hitting their targets and maximizing ROI.", perf: "Measurable results" },
    { num: "05", title: "Growth & Scale", desc: "Successful campaigns are expanded to new markets, new retail partners, and broader customer segments.", perf: "Continuous expansion" },
];

const whyFeatures = [
    { title: "Performance-driven execution", desc: "Every campaign is built around measurable outcomes — not impressions, but real customer interactions and conversions." },
    { title: "Human-first approach", desc: "We believe real conversations outperform digital ads. Our team creates genuine connections that build lasting brand loyalty." },
    { title: "Retail environment expertise", desc: "We operate inside Fortune 500 retail stores where customers already have buying intent and decisions happen in real time." },
    { title: "Telecom brand specialists", desc: "Deep expertise in telecommunications product launches, plan promotions, and consumer education in retail settings." },
    { title: "Leadership & team culture", desc: "Our internal growth model means every team member is developed, mentored, and empowered to lead." },
    { title: "Scalable market expansion", desc: "From one city to many markets, our model scales quickly without sacrificing quality or consistency." },
];

const techEdge = [
    { icon: Network, title: "Direct Marketing", desc: "We connect brands directly with consumers through active, face-to-face engagement that drives real results." },
    { icon: Zap, title: "Retail Event Execution", desc: "In-person retail events designed to increase product visibility, generate leads, and create lasting brand impressions." },
    { icon: Cloud, title: "Strategic Communication", desc: "Our reps are trained in brand messaging, objection handling, and persuasive communication for every interaction." },
    { icon: RefreshCw, title: "Customer Acquisition", desc: "We turn retail foot traffic into qualified customers through structured, relationship-driven acquisition processes." },
    { icon: Timer, title: "Product Launch Support", desc: "Full execution support for new product launches, from in-store positioning to consumer education and sales activation." },
    { icon: Cpu, title: "Leadership Development", desc: "We invest in our people — every team member receives mentorship, immersive training, and a clear growth pathway." },
];

const testimonials = [
    { quote: "DeepAura Innovations' team showed up, connected with our customers in the most genuine way, and delivered results we hadn't seen from any other channel. Their face-to-face approach is unmatched.", author: "Abby", role: "National consultant", company: "" },
    { quote: "Working with DeepAura Innovations transformed our retail presence. Their reps know how to have real conversations that convert. Sales at our partner locations went up significantly within the first month.", author: "National Captain of AT&T program", role: "", company: "" },
    { quote: "What sets DeepAura Innovations apart is their people. Every representative is trained, motivated, and driven. They don't just show up — they perform. We've expanded our partnership across multiple markets.", author: "Regional Consultant", role: "", company: "" },
];

const securityItems = [
    { icon: Shield, title: "Integrity First", desc: "Every interaction is built on honesty, transparency, and genuine brand representation — no shortcuts, no pressure tactics." },
    { icon: Globe, title: "Diversity & Inclusion", desc: "Our teams reflect the communities we serve, bringing diverse perspectives and authentic connections to every market." },
    { icon: CheckCircle2, title: "Accountability", desc: "We hold ourselves to high standards and deliver on our commitments to both brand partners and customers." },
    { icon: Lock, title: "Consistency", desc: "Our execution is reliable and repeatable — every retail location, every campaign, every day." },
    { icon: Network, title: "Growth & Opportunity", desc: "We grow together — as a company, as a team, and as individuals dedicated to creating opportunity." },
];

const researchItems = [
    { title: "Immersive Training Programs", desc: "Every new team member goes through hands-on, real-world training that prepares them to perform from day one." },
    { title: "One-on-One Mentorship", desc: "Senior leaders invest personally in developing our people, creating career pathways built on real guidance and shared experience." },
    { title: "Leadership Development", desc: "We identify high performers early and give them the tools, responsibility, and exposure to grow into leadership roles." },
    { title: "Market Expansion Opportunities", desc: "High performers gain access to new markets, new cities, and new opportunities as the company continues to scale." },
];

/* ─── MAIN COMPONENT ────────────────────────────────────── */
const HomePage = () => {
    const [workflowRef, workflowVisible] = useVisible(0.1);
    const [tpmIndex, setTpmIndex] = useState(0);
    // FAQ toggle

    // Testimonial auto-rotate
    useEffect(() => {
        const t = setInterval(() => setTpmIndex(i => (i + 1) % testimonials.length), 6000);
        return () => clearInterval(t);
    }, [tpmIndex]);

    const handlePrevTestimonial = () => {
        setTpmIndex(i => (i === 0 ? testimonials.length - 1 : i - 1));
    };

    const handleNextTestimonial = () => {
        setTpmIndex(i => (i + 1) % testimonials.length);
    };



    return (
        <>


            {/* ── SECTION 3 ─ How DeepAura Innovations Works ─────────────────── */}
            <section className="workflow-section section-padding" id="how-it-works">
                <div className="container">
                    <div className="text-center">
                        <span className="section-label reveal">How We Work</span>
                        <h2 className="section-title reveal" style={{ animationDelay: '0.1s' }}>
                            How DeepAura Innovations <span className="text-gradient">Delivers Results</span>
                        </h2>
                        <p className="text-muted reveal" style={{ fontSize: '17px', maxWidth: '520px', margin: '0 auto', animationDelay: '0.2s' }}>
                            From brand strategy to in-store execution, every step is designed for measurable performance.
                        </p>
                    </div>
                    <div
                        ref={workflowRef}
                        className={`workflow-steps ${workflowVisible ? 'line-animated' : ''}`}
                    >
                        {workflowSteps.map((s, i) => (
                            <div key={i} className="workflow-step reveal" style={{ animationDelay: `${0.1 * i}s` }}>
                                <div className="step-number">{s.num}</div>
                                <div className="step-title">{s.title}</div>
                                <div className="step-desc">{s.desc}</div>
                                <div className="step-perf">{s.perf}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── SECTION 4 ─ Why DeepAura Innovations ───────────────────────── */}
            <section className="why-advanced-section section-padding" id="why-deepaura">
                <div className="container">
                    <span className="section-label reveal">Why DeepAura Innovations</span>
                    <h2 className="section-title reveal" style={{ animationDelay: '0.1s' }}>
                        Built on <span className="text-gradient">real results</span>
                    </h2>
                    <p className="text-muted reveal" style={{ fontSize: '17px', maxWidth: '560px', animationDelay: '0.2s', marginBottom: '0' }}>
                        We don't run passive campaigns. We put trained people in front of real customers where buying decisions happen — and we deliver results that matter.
                    </p>
                    <div className="why-advanced-grid">
                        <div className="why-features-list">
                            {whyFeatures.map((f, i) => (
                                <div key={i} className="why-feature-item reveal" style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
                                    <div className="why-feature-icon"><CheckCircle2 size={17} /></div>
                                    <div className="why-feature-text">
                                        <h4>{f.title}</h4>
                                        <p>{f.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="why-visual reveal" style={{ animationDelay: '0.4s' }}>
                            <div className="why-visual-inner">
                                <div className="why-visual-badge">
                                    <Sparkles size={12} />
                                    Performance-Driven Marketing
                                </div>
                                <div className="why-visual-headline">
                                    Real people. Real conversations. Real results.
                                </div>
                                <div className="why-visual-sub">
                                    Built for brands that want more than impressions — we deliver genuine customer connections that drive measurable growth.
                                </div>
                                <div className="why-visual-stats">
                                    {[
                                        { value: 'Face-to-Face', label: 'Engagement Model' },
                                        { value: 'Fortune 500', label: 'Retail Partners' },
                                        { value: 'Multi-Market', label: 'Reach & Scale' },
                                        { value: '100%', label: 'Performance-Led' },
                                    ].map((s, i) => (
                                        <div key={i} className="why-vis-stat">
                                            <div className="why-vis-stat-value">{s.value}</div>
                                            <div className="why-vis-stat-label">{s.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* ── SECTION 11 ─ Careers & Growth ─────────────────── */}
            <section className="research-section section-padding" id="research">
                <div className="container">
                    <div className="research-grid">
                        <div>
                            <span className="section-label reveal">Careers & Growth</span>
                            <h2 className="section-title reveal" style={{ animationDelay: '0.1s' }}>
                                Grow with <span className="text-gradient">DeepAura Innovations</span>
                            </h2>
                            <p className="text-muted reveal" style={{ animationDelay: '0.2s', marginBottom: '36px', fontSize: '16px', lineHeight: '1.6' }}>
                                We don't just hire people — we develop leaders. Every team member receives the mentorship, training, and opportunity they need to grow personally and professionally.
                            </p>
                            <div className="research-items">
                                {researchItems.map((r, i) => (
                                    <div key={i} className="research-item reveal" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
                                        <div className="research-item-dot" />
                                        <div className="research-item-content">
                                            <h4>{r.title}</h4>
                                            <p>{r.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="research-visual reveal" style={{ animationDelay: '0.4s', position: 'relative', overflow: 'hidden' }}>
                            <div style={{ position: 'relative', zIndex: 1 }}>
                                <div className="research-logo-text">DeepAura Innovations Careers</div>
                                <div className="research-big-number">3+</div>
                                <div className="research-big-label" style={{ color: 'rgba(255,255,255,0.55)', marginBottom: '32px' }}>Career Pathways Available</div>
                                {[
                                    { num: 'Entry Level', label: 'Associate — Start & Learn' },
                                    { num: 'Sales Manager', label: 'Lead & Develop Teams' },
                                    { num: 'Director', label: 'Sales & Marketing Director' },
                                ].map((s, i) => (
                                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.07)', position: 'relative' }}>
                                        <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px' }}>{s.label}</span>
                                        <span style={{ color: '#a78bfa', fontWeight: '700', fontSize: '15px' }}>{s.num}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SECTION 14 ─ Final CTA ───────────────────────────── */}
            <section className="final-cta-section" id="contact-cta">
                <div className="final-cta-inner reveal">
                    <div className="final-cta-label">
                        <Sparkles size={13} />
                        Direct Marketing & Retail Events
                    </div>
                    <h2 className="final-cta-headline">
                        Climb Higher. <span className="cta-gradient">Grow Stronger.</span><br />
                        Win Bigger.
                    </h2>
                    <p className="final-cta-sub">
                        Ready to grow your brand through real conversations and retail execution? Let's build something together.
                    </p>
                    <div className="final-cta-actions">
                        <Link to="/contact">
                            <button className="btn-cta-primary">
                                Partner With Us <ArrowRight size={17} />
                            </button>
                        </Link>
                        <Link to="/career">
                            <button className="btn-cta-outline">
                                Explore Careers <ChevronRight size={17} />
                            </button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── SECTION 9.5 ─ Founder Section ─────────────────── */}
            <section className="section-padding" id="founder">
                <div className="container">
                    <div className="reveal glass-card" style={{ padding: '80px', borderRadius: '32px', position: 'relative', overflow: 'hidden' }}>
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
                                <span className="tag-badge" style={{ background: 'rgba(14, 165, 233, 0.08)', color: 'var(--accent-blue)', border: '1px solid rgba(14, 165, 233, 0.2)', padding: '6px 16px', borderRadius: '50px', fontSize: '14px', fontWeight: '500', margin: '0 0 24px', display: 'inline-block' }}>Leadership</span>
                                <h2 style={{ fontSize: 'var(--text-3xl, 3.5rem)', fontWeight: '800', margin: '0 0 16px', letterSpacing: '-1.5px', lineHeight: '1.2' }}>Meet the Founder</h2>
                                <h3 style={{ fontSize: '1.4rem', fontWeight: '600', color: 'var(--accent-blue)', margin: '0 0 32px' }}>Deep Malhotra</h3>

                                <p className="text-muted" style={{ fontSize: '1.15rem', lineHeight: '1.8', margin: '0 0 24px' }}>
                                    Deep Malhotra envisioned DeepAura Innovations as a company where performance meets purpose. With a strong background in direct marketing and retail event execution, Deep built the organization to bridge the gap between ambitious brands and their customers through highly-trained, face-to-face interactions.
                                </p>
                                <p className="text-muted" style={{ fontSize: '1.15rem', lineHeight: '1.8', margin: '0 0 40px' }}>
                                    Under Deep's leadership, DeepAura prioritizes not just client success, but the continuous mentorship and growth of every team member. The foundational philosophy is simple: when we build people, our people build the business.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SECTION 6 ─ Our Services ────────────────────────── */}
            <section className="tech-edge-section section-padding" id="technology">
                <div className="container">
                    <div className="text-center">
                        <span className="section-label reveal">Our Services</span>
                        <h2 className="section-title reveal" style={{ animationDelay: '0.1s' }}>
                            What we <span className="text-gradient">do best</span>
                        </h2>
                        <p className="text-muted reveal" style={{ fontSize: '17px', maxWidth: '560px', margin: '0 auto', animationDelay: '0.2s' }}>
                            Six core capabilities that help brands grow through direct marketing, retail execution, and human connection.
                        </p>
                    </div>
                    <div className="tech-edge-grid reveal" style={{ animationDelay: '0.3s' }}>
                        {techEdge.map((t, i) => (
                            <div key={i} className="tech-card">
                                <div className="tech-icon"><t.icon size={20} /></div>
                                <div className="tech-title">{t.title}</div>
                                <div className="tech-desc">{t.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── SECTION 10 ─ Our Values ───────────────────────── */}
            <section className="security-section section-padding" id="security">
                <div className="container">
                    <div className="text-center">
                        <span className="section-label reveal">Our Values</span>
                        <h2 className="section-title reveal" style={{ animationDelay: '0.1s' }}>
                            Built on <span className="text-gradient">integrity & growth</span>
                        </h2>
                        <p className="text-muted reveal" style={{ fontSize: '17px', maxWidth: '520px', margin: '0 auto', animationDelay: '0.2s' }}>
                            Everything we do is grounded in values that drive performance, build trust, and create real opportunity.
                        </p>
                    </div>
                    <div className="security-grid reveal" style={{ animationDelay: '0.3s' }}>
                        {securityItems.map((s, i) => (
                            <div key={i} className="security-card">
                                <div className="security-badge"><s.icon size={22} /></div>
                                <div className="security-title">{s.title}</div>
                                <div className="security-desc">{s.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── SECTION 9 ─ Testimonials ───────────────────────── */}
            <section className="testimonials-premium-section section-padding" id="testimonials">
                <div className="container">
                    <div className="text-center">
                        <span className="section-label reveal">Partner Feedback</span>
                        <h2 className="section-title reveal" style={{ animationDelay: '0.1s' }}>
                            Trusted by brands who demand <span className="text-gradient">real results</span>
                        </h2>
                    </div>
                    <div className="testimonial-premium-slider reveal" style={{ animationDelay: '0.25s' }}>
                        {testimonials.map((t, i) => (
                            <div key={i} className={`testimonial-premium-slide ${i === tpmIndex ? 'active' : ''}`}>
                                <div className="testimonial-premium-card">
                                    <span className="tpm-quote-mark">"</span>
                                    <p className="tpm-quote">{t.quote}</p>
                                    <div>
                                        <div className="tpm-author-name">{t.author}</div>
                                        <div className="tpm-author-role">{t.role}</div>
                                        <div className="tpm-company">{t.company}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <div className="tpm-controls">
                            <button className="tpm-arrow tpm-prev" onClick={handlePrevTestimonial} aria-label="Previous Testimonial">
                                <ChevronLeft size={20} />
                            </button>
                            <div className="tpm-dots">
                                {testimonials.map((_, i) => (
                                    <button key={i} className={`tpm-dot ${i === tpmIndex ? 'active' : ''}`} onClick={() => setTpmIndex(i)} aria-label={`Testimonial ${i + 1}`} />
                                ))}
                            </div>
                            <button className="tpm-arrow tpm-next" onClick={handleNextTestimonial} aria-label="Next Testimonial">
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SECTION 15 ─ Team Culture ───────────────────────── */}
            <section className="team-culture-section section-padding" id="culture">
                <div className="container">
                    <div className="team-culture-grid">
                        <div className="culture-content">
                            <span className="section-label reveal">Our Culture</span>
                            <h2 className="section-title reveal" style={{ animationDelay: '0.1s' }}>
                                A Workplace Built on <span className="text-gradient">Growth & Connection</span>
                            </h2>
                            <p className="text-muted reveal" style={{ animationDelay: '0.2s', marginBottom: '32px', fontSize: '18px', lineHeight: '1.7' }}>
                                At DeepAura Innovations, we believe that a strong, supportive culture is the foundation of our success. We invest in our people, celebrate our wins together, and foster an environment of continuous growth and collaboration.
                            </p>
                            <div className="reveal" style={{ animationDelay: '0.3s' }}>
                                <Link to="/about">
                                    <button className="btn btn-glow btn-lg">
                                        View More <ArrowRight size={18} />
                                    </button>
                                </Link>
                            </div>
                        </div>
                        <div className="culture-gallery reveal" style={{ animationDelay: '0.4s' }}>
                            <div className="gallery-item-large">
                                <img src="asset/teamcul01.jpeg" alt="Team Culture 1" />
                            </div>
                            <div className="gallery-stack">
                                <div className="gallery-item-small">
                                    <img src="asset/teamcul02.jpeg" alt="Team Culture 2" />
                                </div>
                                <div className="gallery-item-small">
                                    <img src="asset/teamcul03.jpeg" alt="Team Culture 3" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default HomePage;
