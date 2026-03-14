import { MapPin, Target, MonitorPlay } from 'lucide-react';
import './Features.css';

const Features = () => {
    return (
        <section className="features-section section-padding">
            <div className="container">
                <div className="features-header text-center mb-16">
                    <h2 className="section-title reveal animate-in">
                        How digital marketing services <br /> <span className="text-muted" style={{ fontWeight: 400 }}>drive business growth</span>
                    </h2>
                </div>

                {/* Metrics Grid */}
                <div className="metrics-grid">
                    {/* Maps / Stats Card */}
                    <div className="metric-card map-card card reveal animate-in" style={{ animationDelay: '0.1s' }}>
                        <div className="map-image-wrapper" style={{ background: 'rgba(255, 255, 255, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Map Image Removed</span>
                        </div>
                        <div className="map-stats">
                            <div className="icon-badge">
                                <MapPin size={24} />
                            </div>
                            <div className="stats-row">
                                <div className="stat-item">
                                    <div className="stat-value">+ 237 %</div>
                                    <div className="stat-label">Year Incremental</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-value">+ 124 %</div>
                                    <div className="stat-label">MoM Growth</div>
                                </div>
                            </div>
                            <h4 className="card-heading">Multi-Location Practice Group</h4>
                            <p className="card-text text-muted">
                                We've helped this multi-location practice group increase by allowing 237% more appointments and a 124% increase in their new patient flow since we started our partnership.
                            </p>
                        </div>
                    </div>

                    {/* Small Vertical Cards */}
                    <div className="small-cards-col">
                        <div className="metric-card card reveal animate-in" style={{ animationDelay: '0.2s' }}>
                            <div className="icon-wrapper-small mb-4">
                                <Target size={20} />
                            </div>
                            <h4 className="card-heading">Material Analysis, SEO, and CRO</h4>
                            <p className="card-text text-muted">
                                Through comprehensive analysis, we uncover opportunities to align with algorithms and increase conversions.
                            </p>
                        </div>

                        <div className="metric-card card reveal animate-in" style={{ animationDelay: '0.3s' }}>
                            <div className="icon-wrapper-small mb-4">
                                <MonitorPlay size={20} />
                            </div>
                            <h4 className="card-heading">3D Image Universe Assembling</h4>
                            <p className="card-text text-muted">
                                Our highly specialized team uses 3D image analysis to create immersive experiences and drive engagement.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Why Need Digital Marketing (Split Section) */}
                <div className="why-us-grid mt-32">
                    <div className="why-img-col reveal animate-in">
                        <div className="why-img-wrapper" style={{ background: 'rgba(255, 255, 255, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Visual Content Removed</span>
                            {/* Small floating element to mimic the clipboard in the design */}
                            <div className="floating-badge shadow-md">
                                ✨ Data Driven
                            </div>
                        </div>
                    </div>

                    <div className="why-text-col reveal-right animate-in" style={{ animationDelay: '0.2s' }}>
                        <h2 className="section-title mb-6">Why need digital <br /><span className="text-muted" style={{ fontWeight: 400 }}>marketing services</span></h2>
                        <p className="section-text text-muted mb-8">
                            The online marketing industry is growing at an unprecedented rate. According to eMarketer, businesses in the US spend more than $110 billion on digital advertising alone.
                        </p>
                        <button className="btn btn-primary">Try it free</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
