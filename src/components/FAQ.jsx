import React, { useState } from 'react';
import './FAQ.css';

const faqData = [
    {
        question: "What does DeepAura Innovations do?",
        answer: "DeepAura Innovations is a performance-focused direct marketing company that specializes in direct marketing, retail events, strategic communication, and face-to-face customer engagement to help brands grow and create measurable results."
    },
    {
        question: "How does DeepAura Innovations help brands grow?",
        answer: "DeepAura helps brands grow by creating real, in-person connections with consumers inside retail environments, increasing visibility, building brand loyalty, and turning foot traffic into meaningful customer engagement."
    },
    {
        question: "What makes DeepAura Innovations different from other marketing companies?",
        answer: "DeepAura stands out because it focuses on real people, real conversations, and real results. The company combines direct communication, consistent execution, and strong partnerships to deliver measurable impact for clients."
    },
    {
        question: "Who does DeepAura Innovations work with?",
        answer: "DeepAura Innovations works with brands in retail environments, including telecommunications-related partnerships, and helps support visibility, customer interaction, and event-based growth initiatives."
    },
    {
        question: "Does DeepAura Innovations offer career growth opportunities?",
        answer: "Yes. DeepAura Innovations promotes individual growth through one-on-one mentorship, leadership conferences, networking events, and development opportunities for team members who want to learn, improve, and grow professionally."
    }
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    // Generate JSON-LD schema for SEO
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqData.map((item) => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": item.answer
            }
        }))
    };

    return (
        <section className="faq-section section-padding">
            {/* SEO Schema Injection */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <div className="container">
                <div className="faq-split-layout reveal">
                    <div className="faq-header-side">
                        <h2>FAQs</h2>
                    </div>

                    <div className="faq-content-side">
                        <div className="faq-list">
                            {faqData.map((faq, index) => (
                                <div
                                    key={index}
                                    className={`faq-item ${openIndex === index ? 'active' : ''}`}
                                >
                                    <button
                                        className="faq-question"
                                        onClick={() => toggleFAQ(index)}
                                        aria-expanded={openIndex === index}
                                    >
                                        <span>{faq.question}</span>
                                        <span className="faq-icon">
                                            {/* Using simple + / - icons to match the reference */}
                                            {openIndex === index ? '−' : '+'}
                                        </span>
                                    </button>
                                    <div className="faq-answer-wrapper">
                                        <div className="faq-answer">
                                            <div className="faq-answer-content">
                                                {faq.answer}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
