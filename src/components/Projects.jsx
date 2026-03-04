'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Projects.module.css';

const projects = [
    { title: 'Parkvox – Smart Parking', desc: 'IoT-based real-time parking detection using ESP32-CAM and sensors with a live web dashboard.', tags: ['IoT', 'ESP32', 'Python', 'Web'], color: '#7c3aed', icon: '🅿️', featured: true },
    { title: 'AI Sales Call Analyzer', desc: 'Detects customer sentiment in real-time sales calls, provides feedback, and auto-generates documents.', tags: ['AI', 'Python', 'NLP', 'MERN'], color: '#3b82f6', icon: '📊', featured: true },
    { title: 'Certi-AI Certificate Checker', desc: 'AI-powered system to verify and validate certificates using image recognition and ML.', tags: ['AI', 'Python', 'ML', 'React'], color: '#06b6d4', icon: '🏅', featured: true },
    { title: 'AI Voice Assistant', desc: 'Voice-controlled assistant for automation using speech recognition and NLP pipeline.', tags: ['Python', 'NLP', 'Speech'], color: '#a78bfa', icon: '🎙️', featured: true },
    { title: 'AI Travel Planner', desc: 'Intelligent system suggesting optimized travel routes and schedules using AI recommendations.', tags: ['AI', 'Python', 'React'], color: '#34d399', icon: '✈️', featured: false },
    { title: 'Gram Panchayat Portal', desc: 'Digital village service system with user, staff, and admin modules for e-governance.', tags: ['MERN', 'MongoDB', 'React'], color: '#f59e0b', icon: '🏛️', featured: false },
    { title: 'E-Commerce Website', desc: 'Full online shopping system with cart, checkout, and order management.', tags: ['MERN', 'MongoDB', 'React'], color: '#7c3aed', icon: '🛒', featured: false },
    { title: 'Advanced Weather App', desc: 'Real-time weather forecasting with location analytics and 7-day forecast charts.', tags: ['React', 'API', 'Charts'], color: '#3b82f6', icon: '🌦️', featured: false },
    { title: 'Social Media Scheduler', desc: 'Tool for scheduling, managing, and analyzing social media engagement.', tags: ['MERN', 'API', 'Automation'], color: '#06b6d4', icon: '📅', featured: false },
    { title: 'Farmers Support Platform', desc: 'Agricultural information and government schemes portal for rural farmers.', tags: ['React', 'Node.js', 'MongoDB'], color: '#34d399', icon: '🌾', featured: false },
    { title: 'Expense Tracker', desc: 'Record, categorize, and analyze daily expenses with visual chart breakdowns.', tags: ['React', 'Charts', 'MongoDB'], color: '#a78bfa', icon: '💰', featured: false },
    { title: 'HTML Car Driving Game', desc: 'Interactive browser game with physics-based controls using HTML, CSS, and JS.', tags: ['HTML', 'CSS', 'JavaScript'], color: '#f59e0b', icon: '🚗', featured: false },
];

export default function Projects() {
    const ref = useRef(null);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        const obs = new IntersectionObserver(
            (e) => e.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')),
            { threshold: 0.05 }
        );
        ref.current?.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, []);

    const displayed = filter === 'featured' ? projects.filter((p) => p.featured) : projects;

    return (
        <section id="projects" className={`section ${styles.projects}`} ref={ref}>
            <div className="section-grid-bg" />
            <div className="orb orb-cyan" style={{ width: 450, height: 450, top: '5%', right: '-12%' }} />
            <div className="orb orb-purple" style={{ width: 300, height: 300, bottom: '10%', left: '-8%' }} />
            {[...Array(5)].map((_, i) => (
                <div key={i} className="floating-particle" style={{ left: `${5 + i * 20}%`, top: `${15 + i * 14}%`, animationDelay: `${i * 1.8}s` }} />
            ))}

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div className="section-divider" style={{ marginBottom: '4rem' }} />
                <div className={styles.header}>
                    <div className="section-tag reveal"><span className="dot" />Portfolio</div>
                    <h2 className="section-title reveal">Projects & <span className="gradient-text">Builds</span></h2>
                    <p className="section-subtitle reveal">19+ projects spanning IoT, AI, full-stack web apps, and browser games.</p>
                    <div className={`${styles.filters} reveal`}>
                        <button className={`${styles.filterBtn} ${filter === 'all' ? styles.active : ''}`} onClick={() => setFilter('all')}>All Projects ({projects.length})</button>
                        <button className={`${styles.filterBtn} ${filter === 'featured' ? styles.active : ''}`} onClick={() => setFilter('featured')}>⭐ Featured</button>
                    </div>
                </div>

                <div className={styles.grid}>
                    {displayed.map(({ title, desc, tags, color, icon, featured }, idx) => (
                        <div key={title} className={`glass-card ${styles.card} ${featured ? styles.featured : ''} reveal`} style={{ '--color': color, animationDelay: `${idx * 0.06}s` }}>
                            <div className={styles.cardTopLine} style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
                            {featured && (
                                <div className={styles.featuredBadge}><span className={styles.featuredDot} style={{ background: color }} />Featured</div>
                            )}
                            <div className={styles.cardContent}>
                                <div className={styles.cardIcon} style={{ background: `${color}12`, border: `1px solid ${color}25`, boxShadow: `0 4px 20px ${color}12` }}><span>{icon}</span></div>
                                <h3 className={styles.cardTitle}>{title}</h3>
                                <p className={styles.cardDesc}>{desc}</p>
                                <div className={styles.cardTags}>
                                    {tags.map((t) => (<span key={t} className={styles.tag} style={{ '--tagColor': color }}>{t}</span>))}
                                </div>
                            </div>
                            <div className={styles.cardGlow} style={{ background: `radial-gradient(circle at 20% 20%, ${color} 0%, transparent 65%)` }} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
