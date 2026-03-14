import React, { useEffect } from 'react';

const Privacy = () => {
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
            <div className="reveal" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '20px', letterSpacing: '-1px' }}>Privacy Policy</h1>
                <p className="text-muted" style={{ marginBottom: '40px' }}>Last updated: {new Date().toLocaleDateString()}</p>

                <div className="glass-card" style={{ padding: '40px' }}>
                    <p className="text-muted" style={{ marginBottom: '24px', fontSize: '1.1rem', lineHeight: '1.8' }}>
                        Your privacy is important to us. It is DeepAura Innovations, Inc. policy to respect your privacy regarding any information we may collect from you across our website, and other platforms we own and operate.
                    </p>
                    
                    <p className="text-muted" style={{ marginBottom: '24px', fontSize: '1.1rem', lineHeight: '1.8' }}>
                        We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent. We also let you know why we're collecting it and how it will be used.
                    </p>

                    <p className="text-muted" style={{ marginBottom: '24px', fontSize: '1.1rem', lineHeight: '1.8' }}>
                        We only retain collected information for as long as necessary to provide you with your requested service. What data we store, we'll protect within commercially acceptable means to prevent loss and theft, as well as unauthorized access, disclosure, copying, use, or modification.
                    </p>

                    <p className="text-muted" style={{ marginBottom: '24px', fontSize: '1.1rem', lineHeight: '1.8' }}>
                        We don't share any personally identifying information publicly or with third parties, except when required to by law. Text messaging opt-in data will not be shared with any third-party agencies.
                    </p>

                    <p className="text-muted" style={{ marginBottom: '24px', fontSize: '1.1rem', lineHeight: '1.8' }}>
                        Our website may link to external sites that are not operated by us. Please be aware that we have no control over the content and practices of these sites and cannot accept responsibility or liability for their respective privacy policies.
                    </p>

                    <p className="text-muted" style={{ marginBottom: '24px', fontSize: '1.1rem', lineHeight: '1.8' }}>
                        You are free to refuse our request for your personal information, with the understanding that we may be unable to provide you with some of your desired services.
                    </p>

                    <p className="text-muted" style={{ marginBottom: '24px', fontSize: '1.1rem', lineHeight: '1.8' }}>
                        Mobile information will not be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
                    </p>

                    <p className="text-muted" style={{ marginBottom: '24px', fontSize: '1.1rem', lineHeight: '1.8' }}>
                        If you wish to be removed from receiving future communications, you can opt out by texting STOP, QUIT, END, OPT OUT, CANCEL or UNSUBSCRIBE.
                    </p>

                    <p className="text-muted" style={{ marginBottom: '24px', fontSize: '1.1rem', lineHeight: '1.8' }}>
                        Your continued use of our website will be regarded as an acceptance of our practices around privacy and personal information. If you have any questions about how we handle user data and personal information, feel free to contact us.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Privacy;
