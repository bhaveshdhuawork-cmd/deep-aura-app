import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Briefcase, Clock, FileText } from 'lucide-react';
import { jobs } from '../data/jobs';
import ApplicationForm from '../components/ApplicationForm';

const JobDetails = () => {
    const { id } = useParams();
    const job = jobs.find(j => j.id === id);

    useEffect(() => {
        window.scrollTo(0, 0);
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
    }, [id]);

    if (!job) {
        return (
            <div className="container" style={{ paddingTop: '160px', paddingBottom: '100px', minHeight: '80vh', textAlign: 'center' }}>
                <h2>Job not found</h2>
                <Link to="/career" className="btn btn-glow mt-4">Back to Careers</Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ paddingTop: '160px', paddingBottom: '100px', minHeight: '80vh' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                {/* Back Link */}
                <Link to="/career" className="reveal text-muted" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '40px', fontSize: '0.95rem', fontWeight: '500' }}>
                    <ArrowLeft size={16} /> Back to Open Positions
                </Link>

                {/* Job Header */}
                <div className="reveal">
                    <span className="tag-badge" style={{ background: 'rgba(14, 165, 233, 0.08)', color: 'var(--accent-blue)', border: '1px solid rgba(14, 165, 233, 0.2)', padding: '6px 16px', borderRadius: '50px', fontSize: '13px', fontWeight: '500', marginBottom: '20px', display: 'inline-block' }}>{job.department}</span>
                    <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '24px', letterSpacing: '-1px', lineHeight: '1.2' }}>{job.title}</h1>

                    <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '40px', borderBottom: '1px solid var(--border-light)', paddingBottom: '40px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                            <MapPin size={18} /> {job.location}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                            <Briefcase size={18} /> {job.type}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                            <Clock size={18} /> Full-time
                        </div>
                    </div>
                </div>

                {/* Job Description */}
                <div className="reveal" style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-muted)', marginBottom: '60px' }}>
                    {job.fullDescription.split('\n\n').map((paragraph, index) => (
                        <p key={index} style={{ marginBottom: '24px' }}>
                            {paragraph}
                        </p>
                    ))}
                </div>

                {/* Application Section */}
                <div className="reveal">
                    <hr style={{ border: 'none', borderTop: '1px solid var(--border-light)', marginBottom: '40px' }} />
                    <ApplicationForm jobTitle={job.title} />
                </div>
            </div>
        </div>
    );
};

export default JobDetails;
