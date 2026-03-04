'use client';

import dynamic from 'next/dynamic';
import styles from './Hero.module.css';

const ThreeCanvas = dynamic(() => import('./ThreeCanvas'), { ssr: false });

export default function Hero() {
    return (
        <section className={styles.hero} id="hero">
            <div className={styles.canvasWrapper}>
                <ThreeCanvas />
            </div>
            <div className={styles.overlay} />
            <div className={styles.content}>
                <div className={styles.badge}>
                    <span className={styles.badgeDot} />
                    Available for opportunities
                </div>
                <h1 className={styles.name}>
                    <span className={styles.nameHi}>Hi, I&apos;m</span>
                    <br />
                    <span className={styles.namePrimary}>Maadhav</span>{' '}
                    <span className={styles.nameSecondary}>Agarwal</span>
                </h1>
                <div className={styles.roles}>
                    <span className={styles.roleStatic}>Full Stack &amp;</span>
                    <span className={styles.roleHighlight}>&nbsp;ML Engineer</span>
                </div>
                <p className={styles.tagline}>
                    Building dynamic web applications and intelligent systems that make a difference.
                    MERN Stack specialist at NMIMS, passionate about turning ideas into scalable products.
                </p>
                <div className={styles.stats}>
                    <div className={styles.stat}>
                        <span className={styles.statNum}>19+</span>
                        <span className={styles.statLabel}>Projects</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                        <span className={styles.statNum}>3+</span>
                        <span className={styles.statLabel}>Internships</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                        <span className={styles.statNum}>82<span className={styles.statSub}>/16.5k</span></span>
                        <span className={styles.statLabel}>NJCL Rank</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                        <span className={styles.statNum}>140+</span>
                        <span className={styles.statLabel}>Events Hosted</span>
                    </div>
                </div>
                <div className={styles.actions}>
                    <a href="#projects" className="btn-primary">
                        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                        View Projects
                    </a>
                    <a href="mailto:amaadhav938@gmail.com" className="btn-secondary">
                        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                        Contact Me
                    </a>
                </div>
                <div className={styles.socials}>
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.social} aria-label="GitHub">
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" /></svg>
                    </a>
                    <a href="tel:+919833978177" className={styles.social} aria-label="Phone">
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18H6.6a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                    </a>
                </div>
            </div>
            <div className={styles.scrollIndicator}>
                <span className={styles.scrollText}>Scroll</span>
                <div className={styles.scrollLine}><div className={styles.scrollDot} /></div>
            </div>
        </section>
    );
}
