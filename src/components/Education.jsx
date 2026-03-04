'use client';

import { useEffect, useRef } from 'react';
import styles from './Education.module.css';

const education = [
    { degree: 'MBAtech – Computer Engineering', institution: 'NMIMS (MPSTME), Mumbai', period: '2025 – 2029', grade: 'Ongoing', color: '#7c3aed', icon: '🎓', highlights: ['Full Stack & AI specialization', 'Microsoft Student Club Executive', 'Building enterprise-grade projects'] },
    { degree: 'Diploma in Computer Engineering', institution: 'Thakur Polytechnic, Mumbai', period: '2022 – 2025', grade: '80.91%', color: '#3b82f6', icon: '🏫', highlights: ['Technical Head – IIC', '140+ events hosted', 'State-level project exhibition runner-up'] },
    { degree: 'IGCSE Board – Commerce', institution: 'D.G. Khetan International School', period: '2021 – 2022', grade: '66%', color: '#06b6d4', icon: '📚', highlights: ['International curriculum foundation', 'Commerce & business fundamentals'] },
];

const achievements = [
    { icon: '🥇', title: 'Rank 82 / 16,500+', sub: 'National Junior Coding League 2024 – Newton School', color: '#f59e0b' },
    { icon: '🥈', title: '1st Runner-Up', sub: 'State-Level Project Exhibition', color: '#7c3aed' },
    { icon: '🚀', title: 'DataAstra Yatri', sub: '1st Round Qualifier – Hackathon', color: '#3b82f6' },
    { icon: '⚡', title: 'Google Build & Grow', sub: 'Google Hackathon Participant', color: '#34d399' },
    { icon: '💡', title: 'Internal Hackathon', sub: 'Thakur Polytechnic', color: '#a78bfa' },
    { icon: '🏆', title: 'National Coding League', sub: 'by Scaler – 2024', color: '#06b6d4' },
];

export default function Education() {
    const ref = useRef(null);

    useEffect(() => {
        const obs = new IntersectionObserver(
            (e) => e.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')),
            { threshold: 0.05 }
        );
        ref.current?.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, []);

    return (
        <section id="education" className={`section ${styles.edu}`} ref={ref}>
            <div className="section-grid-bg" />
            <div className="orb orb-blue" style={{ width: 400, height: 400, bottom: '15%', left: '-10%' }} />
            <div className="orb orb-purple" style={{ width: 280, height: 280, top: '10%', right: '-6%' }} />
            {[...Array(4)].map((_, i) => (
                <div key={i} className="floating-particle" style={{ right: `${10 + i * 20}%`, bottom: `${20 + i * 15}%`, animationDelay: `${i * 2.2}s` }} />
            ))}

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div className="section-divider" style={{ marginBottom: '4rem' }} />
                <div className={styles.header}>
                    <div className="section-tag reveal"><span className="dot" />Learning Journey</div>
                    <h2 className="section-title reveal">Education & <span className="gradient-text">Achievements</span></h2>
                </div>

                <div className={styles.grid}>
                    <div className={styles.eduCol}>
                        <h3 className={`${styles.colTitle} reveal`}><span className={styles.colIcon}>📖</span>Education</h3>
                        <div className={styles.eduList}>
                            {education.map(({ degree, institution, period, grade, color, icon, highlights }) => (
                                <div key={degree} className={`glass-card ${styles.eduCard} reveal`} style={{ '--color': color }}>
                                    <div className={styles.eduStripe} style={{ background: `linear-gradient(180deg, ${color}, transparent)` }} />
                                    <div className={styles.eduBody}>
                                        <div className={styles.eduTop}>
                                            <div className={styles.eduIcon} style={{ background: `${color}15`, border: `1px solid ${color}30`, boxShadow: `0 0 16px ${color}10` }}>{icon}</div>
                                            <div className={styles.eduMeta}>
                                                <span className={styles.eduPeriod}>{period}</span>
                                                <span className={styles.eduGrade} style={{ color, background: `${color}12`, border: `1px solid ${color}25`, padding: '0.15rem 0.6rem', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 700 }}>{grade}</span>
                                            </div>
                                        </div>
                                        <h4 className={styles.eduDegree}>{degree}</h4>
                                        <p className={styles.eduInst}>{institution}</p>
                                        <ul className={styles.eduHighlights}>
                                            {highlights.map((h) => (
                                                <li key={h} className={styles.eduHighlight}>
                                                    <span className={styles.eduBullet} style={{ background: color, boxShadow: `0 0 6px ${color}50` }} />{h}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={styles.achCol}>
                        <h3 className={`${styles.colTitle} reveal`}><span className={styles.colIcon}>🏆</span>Awards & Certifications</h3>
                        <div className={styles.achGrid}>
                            {achievements.map(({ icon, title, sub, color }) => (
                                <div key={title} className={`glass-card ${styles.achCard} reveal`} style={{ '--color': color }}>
                                    <div className={styles.achTopLine} style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
                                    <div className={styles.achContent}>
                                        <div className={styles.achIcon} style={{ background: `${color}12`, border: `1px solid ${color}25`, boxShadow: `0 4px 16px ${color}10` }}>{icon}</div>
                                        <h4 className={styles.achTitle}>{title}</h4>
                                        <p className={styles.achSub}>{sub}</p>
                                    </div>
                                    <div className={styles.achGlow} style={{ background: `radial-gradient(circle at 30% 30%, ${color} 0%, transparent 65%)` }} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
