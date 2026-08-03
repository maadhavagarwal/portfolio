'use client';

import { experiences } from '@/lib/portfolioData';
import useReveal from './useReveal';

export default function Experience() {
    const ref = useReveal();

    return (
        <section id="experience" className="section" ref={ref}>
            <div className="container">
                <div className="section-head">
                    <div className="reveal">
                        <div className="eyebrow">
                            <span className="num">03</span> Work History
                        </div>
                        <h2 className="h2">
                            Professional <em>experience</em>
                        </h2>
                        <p className="lede">From hands-on internships to leading innovation councils.</p>
                    </div>
                    <div className="section-head-meta reveal">DOC_REF: EXP-03<br />REV: 2026.07</div>
                </div>

                <div className="timeline">
                    <div className="timeline-spine">
                        <div className="timeline-spine-fill" />
                    </div>
                    {experiences.map((item, index) => (
                        <div key={`${item.role}-${item.org}`} className="t-item reveal" style={{ '--node-color': item.color, '--node-glow': `${item.color}80`, '--d': `${index * 0.06}s` }}>
                            <div className="t-node" style={{ color: item.color }} />
                            <div className="t-card bracket scan-hover">
                                <div className="t-card-top">
                                    <div>
                                        <div className="t-role">{item.role}</div>
                                        <div className="t-org">{item.org}</div>
                                    </div>
                                    <div className="t-meta">
                                        <span className="t-period">{item.period}</span>
                                        <span className="t-type" style={{ '--node-color': item.color }}>{item.type}</span>
                                    </div>
                                </div>
                                <ul className="t-points">
                                    {item.points.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
