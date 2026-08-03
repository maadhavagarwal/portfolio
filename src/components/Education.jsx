'use client';

import { achievements, education } from '@/lib/portfolioData';
import useReveal from './useReveal';

export default function Education() {
    const ref = useReveal();

    return (
        <section id="education" className="section" ref={ref}>
            <div className="container">
                <div className="section-head">
                    <div className="reveal">
                        <div className="eyebrow">
                            <span className="num">05</span> Learning Journey
                        </div>
                        <h2 className="h2">
                            Education &amp; <em>achievements</em>
                        </h2>
                    </div>
                    <div className="section-head-meta reveal">DOC_REF: EDU-05<br />REV: 2026.07</div>
                </div>

                <div className="edu-layout">
                    <div>
                        <div className="col-title">Education</div>
                        <div>
                            {education.map((item) => (
                                <div key={item.degree} className="edu-card bracket reveal" style={{ '--edu-color': item.color }}>
                                    <div className="edu-top">
                                        <span className="edu-grade">{item.grade}</span>
                                    </div>
                                    <span className="edu-period">{item.period}</span>
                                    <div className="edu-degree">{item.degree}</div>
                                    <div className="edu-inst">{item.institution}</div>
                                    <ul className="edu-highlights">
                                        {item.highlights.map((highlight) => (
                                            <li key={highlight}>{highlight}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="col-title">Awards &amp; Certifications</div>
                        <div className="ach-grid">
                            {achievements.map((item) => (
                                <div key={item.title} className="ach-card reveal">
                                    <div className="ach-title">{item.title}</div>
                                    <div className="ach-sub">{item.sub}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
