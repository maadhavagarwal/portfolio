'use client';

import useReveal from './useReveal';

export default function About() {
    const ref = useReveal();

    return (
        <section id="about" className="section" ref={ref}>
            <div className="container">
                <div className="section-head">
                    <div className="reveal">
                        <div className="eyebrow">
                            <span className="num">01</span> About
                        </div>
                        <h2 className="h2">
                            Driven by curiosity,
                            <br />
                            <em>built on code</em>
                        </h2>
                    </div>
                    <div className="section-head-meta reveal">DOC_REF: BIO-01<br />REV: 2026.07</div>
                </div>

                <div className="about-grid about-grid-single">
                    <div className="about-copy">
                        <p className="reveal">
                            <strong>Maadhav Manish Agarwal</strong> is a Computer Engineering student at <span className="mark">NMIMS (MBAtech)</span>, Mumbai. His work started with hands-on hardware - IoT smart-parking systems - and has since grown into AI-powered analysis tools and full-stack products used by real teams.
                        </p>
                        <p className="reveal" style={{ '--d': '.08s' }}>
                            As a Full Stack developer with a deep interest in Machine Learning, he bridges the gap between intelligent backends and polished frontends - interning at startups, leading college tech clubs, and ranking <strong>#82 out of 16,500+</strong> participants in the National Junior Coding League.
                        </p>

                        <div className="info-grid reveal" style={{ '--d': '.16s' }}>
                            <div className="info-cell">
                                <div className="k">Education</div>
                                <div className="v">NMIMS MBAtech · CS<small>2025 - 2029</small></div>
                            </div>
                            <div className="info-cell">
                                <div className="k">Recognition</div>
                                <div className="v">State-Level 1st Runner-Up<small>Project Exhibition</small></div>
                            </div>
                            <div className="info-cell">
                                <div className="k">Experience</div>
                                <div className="v">4+ Internships<small>Web Dev · ML · QA · BD</small></div>
                            </div>
                            <div className="info-cell">
                                <div className="k">Base</div>
                                <div className="v">Mumbai, India<small>Open to Remote</small></div>
                            </div>
                        </div>

                        <div className="hero-actions reveal" style={{ '--d': '.2s' }}>
                            <a href="mailto:amaadhav938@gmail.com" className="btn btn-primary">
                                Get in Touch
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2L11 13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
                            </a>
                            <a href="tel:+919833978177" className="btn btn-ghost">+91 9833978177</a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
