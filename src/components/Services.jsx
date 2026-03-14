import { Target, Layers, Cpu, Zap, TrendingUp } from 'lucide-react';
import { BentoGrid, BentoCard } from './ui/bento-grid';
import './Services.css';

const features = [
    {
        Icon: Layers,
        name: "Neural Architecture",
        description: "Custom AI infrastructure designed specifically for your organization's unique data taxonomy.",
        href: "/",
        cta: "View Infrastructure",
        background: <div />,
        className: "card-center",
    },
    {
        Icon: Cpu,
        name: "Predictive Intelligence",
        description: "Our models analyze millions of data points to forecast market trends with 99.4% accuracy.",
        href: "/",
        cta: "Explore Models",
        background: <div />,
        className: "card-left-top",
    },
    {
        Icon: Target,
        name: "Cognitive Automation",
        description: "Automate complex, decision-heavy workflows with systems that learn and adapt over time.",
        href: "/",
        cta: "See it in Action",
        background: <div />,
        className: "card-left-bottom",
    },
    {
        Icon: TrendingUp,
        name: "Market Insights",
        description: "Turn raw market signals into clear, actionable business intelligence in real time.",
        href: "/",
        cta: "Learn More",
        background: <div />,
        className: "card-right-top",
    },
    {
        Icon: Zap,
        name: "Real-time Inference",
        description: "Process and act upon massive data streams instantly at the edge or in the cloud.",
        href: "/",
        cta: "Discover Processing",
        background: <div />,
        className: "card-right-bottom",
    },
];

const Services = () => {
    return (
        <section className="services-section section-padding" id="solutions">
            <div className="services-bg-grid"></div>
            <div className="container relative z-10">
                <div className="services-header text-center mb-16">
                    <span className="text-muted text-sm uppercase tracking-wider font-semibold reveal">Platform Capabilities</span>
                    <h2 className="section-title reveal" style={{ animationDelay: '0.1s' }}>
                        Transform unstructured data <br />
                        <span className="text-gradient">into decisive action</span>
                    </h2>
                </div>

                <div className="reveal" style={{ animationDelay: '0.2s' }}>
                    <BentoGrid>
                        {features.map((feature, idx) => (
                            <BentoCard key={idx} {...feature} />
                        ))}
                    </BentoGrid>
                </div>
            </div>
        </section>
    );
};

export default Services;
