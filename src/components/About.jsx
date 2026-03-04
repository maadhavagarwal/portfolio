'use client';

import { useEffect, useRef } from 'react';
import styles from './About.module.css';

export default function About() {
    const ref = useRef(null);

    useEffect(() => {
        const obs = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
            { threshold: 0.1 }
        );
        ref.current?.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, []);

    return (
        <section id="about" className={`section ${styles.about}`} ref={ref}>
            <div className="section-grid-bg" />
            <div className="orb orb-purple" style={{ width: 450, height: 450, top: '5%', left: '-12%' }} />
            <div className="orb orb-blue" style={{ width: 300, height: 300, bottom: '10%', right: '-8%' }} />

            {[...Array(6)].map((_, i) => (
                <div
                    key={i}
                    className="floating-particle"
                    style={{ left: `${15 + i * 14}%`, top: `${20 + (i % 3) * 25}%`, animationDelay: `${i * 1.2}s`, animationDuration: `${6 + i * 1.5}s` }}
                />
            ))}

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div className="section-divider" style={{ marginBottom: '4rem' }} />
                <div className={styles.grid}>
                    <div className={styles.left}>
                        <div className="section-tag reveal"><span className="dot" />About Me</div>
                        <h2 className="section-title reveal">Driven by curiosity,<br /><span className="gradient-text">built on code</span></h2>
                        <p className={`${styles.body} reveal`}>
                            I&apos;m <strong>Maadhav Manish Agarwal</strong>, a Computer Engineering student at{' '}
                            <span className={styles.highlight}>NMIMS (MBAtech)</span>, Mumbai. My journey in tech started
                            early, and since then I&apos;ve built everything from IoT smart-parking systems to
                            AI-powered sales analysis tools.
                        </p>
                        <p className={`${styles.body} reveal`}>
                            As a Full Stack developer with a deep interest in Machine Learning, I love bridging
                            the gap between intelligent backends and polished frontends. I&apos;ve interned at
                            startups, led college tech clubs, and ranked <strong>#82 out of 16,500+</strong>{' '}
                            participants in the National Junior Coding League.
                        </p>
                        <div className={`${styles.highlights} reveal`}>
                            {[
                                { icon: '🎓', label: 'NMIMS MBAtech · CS', sub: '2025–2029' },
                                { icon: '🏆', label: 'State-Level 1st Runner-Up', sub: 'Project Exhibition' },
                                { icon: '💼', label: '3+ Internships', sub: 'Web Dev · ML · QA' },
                                { icon: '📍', label: 'Mumbai, India', sub: 'Open to Remote' },
                            ].map(({ icon, label, sub }) => (
                                <div key={label} className={styles.highlight2}>
                                    <span className={styles.highlightIcon}>{icon}</span>
                                    <div>
                                        <div className={styles.highlightLabel}>{label}</div>
                                        <div className={styles.highlightSub}>{sub}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className={`${styles.ctaRow} reveal`}>
                            <a href="mailto:amaadhav938@gmail.com" className="btn-primary">
                                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 2L11 13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
                                Get in Touch
                            </a>
                            <a href="tel:+919833978177" className="btn-secondary">+91 9833978177</a>
                        </div>
                    </div>

                    <div className={`${styles.right} reveal`}>
                        <div className={styles.cardWrap}>
                            <div className={styles.cardBgRing} />
                            <div className={styles.card3d}>
                                <div className={styles.cardInner}>
                                    <div className={styles.cardTopStripe} />
                                    <div className={styles.avatar}>
                                        <span>MA</span>
                                        <div className={styles.avatarRing} />
                                        <div className={styles.avatarRing2} />
                                    </div>
                                    <h3 className={styles.cardName}>Maadhav Agarwal</h3>
                                    <p className={styles.cardRole}>Full Stack & ML Engineer</p>
                                    <div className={styles.cardTags}>
                                        {['MERN Stack', 'Python / ML', 'React.js', 'Node.js', 'MongoDB'].map(t => (
                                            <span key={t} className="tag">{t}</span>
                                        ))}
                                    </div>
                                    <div className={styles.cardDivider} />
                                    <div className={styles.cardStats}>
                                        <div className={styles.cardStat}><span className={styles.csNum}>19+</span><span className={styles.csLabel}>Projects</span></div>
                                        <div className={styles.statDiv} />
                                        <div className={styles.cardStat}><span className={styles.csNum}>3+</span><span className={styles.csLabel}>Internships</span></div>
                                        <div className={styles.statDiv} />
                                        <div className={styles.cardStat}><span className={styles.csNum}>5+</span><span className={styles.csLabel}>Languages</span></div>
                                    </div>
                                </div>
                                <div className={`${styles.ring} ${styles.ring1}`} />
                                <div className={`${styles.ring} ${styles.ring2}`} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
