import React, { useEffect } from 'react';
import { ArrowUpRight, Compass, Plane, TrendingUp, Users, Handshake, Landmark, MapPin, Map, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { jobs } from '../data/jobs';

const Career = () => {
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
            {/* Header / Hero */}
            <div className="text-center reveal" style={{ maxWidth: '900px', margin: '0 auto 80px' }}>
                <span className="tag-badge" style={{ background: 'rgba(14, 165, 233, 0.08)', color: 'var(--accent-blue)', border: '1px solid rgba(14, 165, 233, 0.2)', padding: '6px 16px', borderRadius: '50px', fontSize: '14px', fontWeight: '500', marginBottom: '20px', display: 'inline-block' }}>Growth From Within</span>
                <h1 style={{ fontSize: '3.5rem', fontWeight: '700', marginBottom: '24px', letterSpacing: '-1px', lineHeight: '1.2' }}>
                    Empowering our team to <span style={{ color: 'var(--accent-purple)' }}>succeed and advance.</span>
                </h1>
                <p className="text-muted" style={{ fontSize: '1.1rem', lineHeight: '1.8', maxWidth: '800px', margin: '0 auto' }}>
                    At Credence Innovations, we’re committed to promoting growth from within. Our career development programs are specifically designed to equip every team member—no matter where they start—with the resources, skills, and opportunities needed to succeed in their careers.
                </p>
                <a href="#roles" className="btn btn-primary" style={{ marginTop: '30px' }}>
                    View Open Roles
                </a>
            </div>

            {/* What You Gain */}
            <div className="reveal" style={{ marginBottom: '100px' }}>
                <h2 style={{ fontSize: '2.4rem', marginBottom: '40px', textAlign: 'center', fontWeight: '700' }}>What You Gain as Part of Our Team</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                    {[
                        { icon: <Compass size={24} />, title: 'Training Programs', desc: 'Comprehensive initial training equips you with the skills and support needed to succeed from day one. We are committed to making sure you are fully supported.' },
                        { icon: <Plane size={24} />, title: 'Travel Opportunities', desc: 'Explore the country, network with industry leaders, and attend exclusive conferences and retreats to broaden your professional horizons.' },
                        { icon: <TrendingUp size={24} />, title: 'Career Growth', desc: 'An environment where hard work and innovation lead to both company growth and personal success. Advance your career in a dedicated team.' },
                        { icon: <Users size={24} />, title: 'Management Opportunities', desc: 'Gain expertise in managing projects, leading teams, and honing decision-making through mentorship and real-world challenges.' },
                        { icon: <Handshake size={24} />, title: 'Mentorship Positions', desc: 'A collaborative environment where everyone can rely on those above them. A culture of mentorship ensures no one faces challenges alone.' },
                        { icon: <Landmark size={24} />, title: 'Planning for the Future', desc: 'We help secure your financial future with 401(k) matching and guidance on growing retirement savings so you are on track for a secure retirement.' }
                    ].map((benefit, i) => (
                        <div key={i} className="glass-card" style={{ padding: '30px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.08)', color: 'var(--accent-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                                {benefit.icon}
                            </div>
                            <h4 style={{ fontWeight: '600', marginBottom: '12px', fontSize: '1.2rem' }}>{benefit.title}</h4>
                            <p className="text-muted" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>{benefit.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Travel Opportunities */}
            <div className="reveal" style={{ marginBottom: '100px' }}>
                <div className="glass-card" style={{ padding: '50px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '300px', height: '300px', background: 'var(--accent-blue)', opacity: '0.05', filter: 'blur(100px)', borderRadius: '50%' }}></div>
                    <div style={{ position: 'absolute', bottom: '-10%', left: '-5%', width: '300px', height: '300px', background: 'var(--accent-purple)', opacity: '0.05', filter: 'blur(100px)', borderRadius: '50%' }}></div>

                    <h2 style={{ fontSize: '2.4rem', marginBottom: '40px', fontWeight: '700' }}>Travel Opportunities</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px', position: 'relative', zIndex: 1 }}>

                        <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', background: 'rgba(255, 255, 255, 0.02)', padding: '24px', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                            <div style={{ padding: '14px', background: 'rgba(14, 165, 233, 0.08)', color: 'var(--accent-blue)', borderRadius: '12px' }}>
                                <MapPin size={28} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '8px' }}>Chicago Regional Conference</h3>
                                <p className="text-muted" style={{ lineHeight: '1.6' }}>Held twice a year in Chicago, this event brings together leading consultants from across the nation. It features panels and discussions designed to guide emerging leaders, while offering networking and educational opportunities that support advancement across the marketing industry.</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', background: 'rgba(255, 255, 255, 0.02)', padding: '24px', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                            <div style={{ padding: '14px', background: 'rgba(168, 85, 247, 0.08)', color: 'var(--accent-purple)', borderRadius: '12px' }}>
                                <Sun size={28} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '8px' }}>Rest and Retreat Conference</h3>
                                <p className="text-muted" style={{ lineHeight: '1.6' }}>Our annual Rest and Retreat is an all-expenses-paid trip designed to recharge and inspire. It offers the chance to connect with top industry leaders, build lasting relationships, and enjoy breathtaking destinations that combine relaxation with professional growth.</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', background: 'rgba(255, 255, 255, 0.02)', padding: '24px', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                            <div style={{ padding: '14px', background: 'rgba(14, 165, 233, 0.08)', color: 'var(--accent-blue)', borderRadius: '12px' }}>
                                <Map size={28} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '8px' }}>Seattle Conference</h3>
                                <p className="text-muted" style={{ lineHeight: '1.6' }}>The Seattle Conference is a dynamic event that unites Directors, Assistant Directors, and top leaders nationwide. Focused on growth and collaboration, it provides exclusive opportunities to exchange ideas, strengthen networks, and gain insights from accomplished professionals in marketing and sales.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Open Roles (Mapped from jobs.js) */}
            <div className="reveal" id="roles">
                <h2 style={{ fontSize: '2.4rem', marginBottom: '30px', fontWeight: '700' }}>Open Positions</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {jobs.map((job) => (
                        <div key={job.id} className="glass-card job-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px', transition: 'all 0.3s ease' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.4rem', marginBottom: '8px', fontWeight: '600' }}>{job.title}</h3>
                                    <div style={{ display: 'flex', gap: '16px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                        <span>{job.department}</span> • <span>{job.location}</span> • <span>{job.type}</span>
                                    </div>
                                </div>
                                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(14, 165, 233, 0.08)', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s ease' }} className="job-icon-container">
                                    <ArrowUpRight size={20} />
                                </div>
                            </div>

                            <p className="text-muted" style={{ lineHeight: '1.6' }}>
                                {job.shortDescription}
                            </p>

                            <div style={{ marginTop: '10px' }}>
                                <Link to={`/career/${job.id}`} className="btn btn-primary" style={{ padding: '10px 24px', fontSize: '0.9rem' }}>
                                    View Details & Apply
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default Career;
