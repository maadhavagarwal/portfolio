'use client';

import { useEffect, useRef } from 'react';
import styles from './Experience.module.css';

const experiences = [
    { role: 'Executive – Research & Development', org: 'Microsoft Student Club, MPSTME', period: '2025 – 2026', type: 'Leadership', color: '#7c3aed', icon: '🔬', points: ['Applied research methodologies in tech-driven initiatives', 'Collaborated on Microsoft-backed student projects'] },
    { role: 'Technical Head', org: 'Thakur Polytechnic – IIC', period: '2024 – 2025', type: 'Leadership', color: '#3b82f6', icon: '👨‍💻', points: ['Led 140+ technical and non-technical events', 'Applied responsive design on real-world web projects', 'Managed hosting, event coordination, and team leadership'] },
    { role: 'Web Development & ML Intern', org: 'Static Int', period: 'Jun 2024 – Aug 2024', type: 'Internship', color: '#06b6d4', icon: '🧠', points: ['Built and tested multiple full-stack MERN apps', 'Engaged in ML projects, enhancing algorithmic thinking', 'Strengthened problem-solving across cross-functional teams'] },
    { role: 'Software Testing Intern', org: 'Horizon View', period: 'May 2024 – Aug 2024', type: 'Internship', color: '#a78bfa', icon: '🔍', points: ['Performed end-to-end testing on production software', 'Identified critical bugs via QA best practices'] },
    { role: 'Management Intern', org: 'Agastya Tutorials', period: 'Mar 2022 – Jun 2022', type: 'Internship', color: '#34d399', icon: '📋', points: ['Oversaw day-to-day operations and team coordination', 'Developed project management and communication skills'] },
];

export default function Experience() {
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
        <section id="experience" className={`section ${styles.exp}`} ref={ref}>
            <div className="section-grid-bg" />
            <div className="orb orb-purple" style={{ width: 350, height: 350, bottom: '10%', left: '-8%' }} />
            <div className="orb orb-cyan" style={{ width: 250, height: 250, top: '20%', right: '-5%' }} />
            {[...Array(4)].map((_, i) => (
                <div key={i} className="floating-particle" style={{ left: `${20 + i * 20}%`, bottom: `${10 + i * 15}%`, animationDelay: `${i * 2}s` }} />
            ))}

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div className="section-divider" style={{ marginBottom: '4rem' }} />
                <div className={styles.header}>
                    <div className="section-tag reveal"><span className="dot" />Work History</div>
                    <h2 className="section-title reveal">Professional <span className="gradient-text">Experience</span></h2>
                    <p className="section-subtitle reveal">From hands-on internships to leading innovation councils.</p>
                </div>

                <div className={styles.timeline}>
                    <div className={styles.track}><div className={styles.trackGlow} /></div>
                    {experiences.map(({ role, org, period, type, color, icon, points }, i) => (
                        <div key={role} className={`${styles.item} reveal`} style={{ animationDelay: `${i * 0.1}s`, '--color': color }}>
                            <div className={styles.dotWrap}>
                                <div className={styles.dot} style={{ background: color, boxShadow: `0 0 20px ${color}50` }}>
                                    <span className={styles.dotIcon}>{icon}</span>
                                </div>
                            </div>
                            <div className={`glass-card ${styles.card}`}>
                                <div className={styles.cardStripe} style={{ background: `linear-gradient(180deg, ${color}, transparent)` }} />
                                <div className={styles.cardBody}>
                                    <div className={styles.cardTop}>
                                        <div>
                                            <h3 className={styles.role}>{role}</h3>
                                            <p className={styles.org}>{org}</p>
                                        </div>
                                        <div className={styles.meta}>
                                            <span className={styles.period}>{period}</span>
                                            <span className={styles.typeBadge} style={{ background: `${color}18`, border: `1px solid ${color}35`, color }}>{type}</span>
                                        </div>
                                    </div>
                                    <ul className={styles.points}>
                                        {points.map((p) => (
                                            <li key={p} className={styles.point}>
                                                <span className={styles.pointDot} style={{ background: color, boxShadow: `0 0 6px ${color}50` }} />
                                                {p}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
