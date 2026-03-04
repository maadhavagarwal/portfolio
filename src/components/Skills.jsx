'use client';

import { useEffect, useRef } from 'react';
import styles from './Skills.module.css';

const skillGroups = [
    { category: 'Frontend', color: '#7c3aed', icon: '🎨', skills: ['React.js', 'Next.js', 'HTML/CSS', 'JavaScript', 'TypeScript', 'Responsive Design'] },
    { category: 'Backend', color: '#3b82f6', icon: '⚙️', skills: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'Web Hosting'] },
    { category: 'Languages', color: '#06b6d4', icon: '💻', skills: ['JavaScript', 'Python', 'Java', 'C', 'C++'] },
    { category: 'AI / ML', color: '#a78bfa', icon: '🤖', skills: ['Machine Learning', 'Pandas', 'NumPy', 'Matplotlib', 'Data Analysis', 'Speech AI'] },
    { category: 'Tools', color: '#34d399', icon: '🛠️', skills: ['Git & GitHub', 'SolidWorks', 'Figma', 'VS Code', 'Postman'] },
    { category: 'Concepts', color: '#f59e0b', icon: '🧠', skills: ['DSA', 'OOP', 'System Design', 'Technical Troubleshooting', 'Agile'] },
];

const proficiencies = [
    { label: 'Full Stack (MERN)', pct: 88, color: '#7c3aed' },
    { label: 'Python & ML', pct: 78, color: '#3b82f6' },
    { label: 'React.js', pct: 85, color: '#06b6d4' },
    { label: 'Java / C++', pct: 70, color: '#a78bfa' },
    { label: 'Data Structures', pct: 75, color: '#34d399' },
    { label: 'UI / UX Design', pct: 72, color: '#f59e0b' },
];

export default function Skills() {
    const ref = useRef(null);

    useEffect(() => {
        const obs = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add('visible');
                        ref.current?.querySelectorAll(`.${styles.barFill}`).forEach((bar) => {
                            const target = bar.dataset.pct || '0';
                            bar.style.width = `${target}%`;
                        });
                    }
                });
            },
            { threshold: 0.05 }
        );
        ref.current?.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, []);

    return (
        <section id="skills" className={`section ${styles.skills}`} ref={ref}>
            <div className="section-grid-bg" />
            <div className="orb orb-blue" style={{ width: 400, height: 400, top: '15%', right: '-10%' }} />
            <div className="orb orb-purple" style={{ width: 300, height: 300, bottom: '15%', left: '-8%' }} />
            {[...Array(5)].map((_, i) => (
                <div key={i} className="floating-particle" style={{ right: `${10 + i * 16}%`, top: `${10 + i * 18}%`, animationDelay: `${i * 1.5}s` }} />
            ))}

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div className="section-divider" style={{ marginBottom: '4rem' }} />
                <div className={styles.header}>
                    <div className="section-tag reveal"><span className="dot" />Technical Expertise</div>
                    <h2 className="section-title reveal">Skills & <span className="gradient-text">Technologies</span></h2>
                    <p className="section-subtitle reveal">From full-stack web development to machine learning — a versatile toolkit for modern engineering.</p>
                </div>

                <div className={`${styles.grid} reveal`}>
                    {skillGroups.map(({ category, color, icon, skills }, idx) => (
                        <div key={category} className={`glass-card ${styles.card}`} style={{ '--accent': color, animationDelay: `${idx * 0.08}s` }}>
                            <div className={styles.cardAccentLine} style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
                            <div className={styles.cardContent}>
                                <div className={styles.cardHeader}>
                                    <span className={styles.cardIcon} style={{ background: `${color}15`, border: `1px solid ${color}30`, boxShadow: `0 0 20px ${color}15` }}>{icon}</span>
                                    <h3 className={styles.cardTitle}>{category}</h3>
                                    <span className={styles.cardCount}>{skills.length}</span>
                                </div>
                                <div className={styles.tags}>
                                    {skills.map((s) => (<span key={s} className={styles.skillTag} style={{ '--tag-color': color }}>{s}</span>))}
                                </div>
                            </div>
                            <div className={styles.cardGlow} style={{ background: `radial-gradient(circle at 30% 30%, ${color} 0%, transparent 70%)` }} />
                        </div>
                    ))}
                </div>

                <div className={`${styles.barsSection} reveal`}>
                    <div className={styles.barsHeader}>
                        <h3 className={styles.barsTitle}>Proficiency Levels</h3>
                        <div className={styles.barsSubtitle}>Based on project experience &amp; depth</div>
                    </div>
                    <div className={styles.bars}>
                        {proficiencies.map(({ label, pct, color }) => (
                            <div key={label} className={styles.barItem}>
                                <div className={styles.barMeta}>
                                    <span className={styles.barLabel}>{label}</span>
                                    <span className={styles.barPct} style={{ color }}>{pct}%</span>
                                </div>
                                <div className={styles.barTrack}>
                                    <div className={styles.barFill} data-pct={pct} style={{ background: `linear-gradient(90deg, ${color}40, ${color})`, width: 0 }} />
                                    <div className={styles.barGlow} style={{ background: color }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
