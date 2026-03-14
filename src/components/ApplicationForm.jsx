import React from 'react';
import { Send } from 'lucide-react';

const ApplicationForm = ({ jobTitle }) => {
    return (
        <div className="glass-card" style={{ marginTop: '40px', padding: '40px' }} id="apply-form">
            <h3 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Apply for this role</h3>
            <p className="text-muted" style={{ marginBottom: '30px' }}>
                Submit your application for the <strong>{jobTitle}</strong> position below.
            </p>

            <form onSubmit={(e) => { e.preventDefault(); window.location.href = "mailto:hr@deepaurainnovations.org?subject=Job Application - " + encodeURIComponent(jobTitle); alert("Your application has been received! Our recruiting team will review it shortly."); }} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', marginBottom: '8px' }}>First Name *</label>
                        <input type="text" placeholder="Jane" required style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-light)', background: '#fff', color: 'var(--text-main)', fontFamily: 'inherit', outline: 'none' }} />
                    </div>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', marginBottom: '8px' }}>Last Name *</label>
                        <input type="text" placeholder="Doe" required style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-light)', background: '#fff', color: 'var(--text-main)', fontFamily: 'inherit', outline: 'none' }} />
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', marginBottom: '8px' }}>Email Address *</label>
                        <input type="email" placeholder="jane.doe@example.com" required style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-light)', background: '#fff', color: 'var(--text-main)', fontFamily: 'inherit', outline: 'none' }} />
                    </div>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', marginBottom: '8px' }}>Phone Number *</label>
                        <input type="tel" placeholder="(555) 000-0000" required style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-light)', background: '#fff', color: 'var(--text-main)', fontFamily: 'inherit', outline: 'none' }} />
                    </div>
                </div>

                <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', marginBottom: '8px' }}>LinkedIn Profile URL</label>
                    <input type="url" placeholder="https://linkedin.com/in/janedoe" style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-light)', background: '#fff', color: 'var(--text-main)', fontFamily: 'inherit', outline: 'none' }} />
                </div>

                <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', marginBottom: '8px' }}>Cover Letter / Additional Information</label>
                    <textarea rows="4" placeholder="Tell us why you are a great fit for this role..." style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-light)', background: '#fff', color: 'var(--text-main)', fontFamily: 'inherit', outline: 'none', resize: 'vertical' }}></textarea>
                </div>

                {/* Simulated File Upload */}
                <div style={{ padding: '24px', border: '2px dashed var(--border-light)', borderRadius: '8px', textAlign: 'center', backgroundColor: 'rgba(0,0,0,0.01)', cursor: 'pointer' }}>
                    <p style={{ fontWeight: '500', marginBottom: '4px' }}>Upload Resume *</p>
                    <p className="text-muted" style={{ fontSize: '0.85rem' }}>(PDF, DOCX up to 5MB)</p>
                </div>

                <button className="btn btn-primary" style={{ width: '100%', marginTop: '10px', padding: '16px' }}>
                    Submit Application <Send size={18} />
                </button>
            </form>
        </div>
    );
};

export default ApplicationForm;
