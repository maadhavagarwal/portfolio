'use client';

import { useEffect, useRef } from 'react';
import styles from './Contact.module.css';

export default function Contact() {
    const ref = useRef(null);

    useEffect(() => {
        const obs = new IntersectionObserver(
            (e) => e.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')),
            { threshold: 0.1 }
        );
        ref.current?.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, []);

    return (
        <section id="contact" className={`section ${styles.contact}`} ref={ref}>
            <div className="section-grid-bg" />
            <div className="orb orb-purple" style={{ width: 450, height: 450, top: '-10%', left: '5%' }} />
            <div className="orb orb-blue" style={{ width: 350, height: 350, bottom: '-5%', right: '5%' }} />
            {[...Array(6)].map((_, i) => (
                <div key={i} className="floating-particle" style={{ left: `${8 + i * 16}%`, bottom: `${5 + i * 12}%`, animationDelay: `${i * 1.3}s` }} />
            ))}

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div className="section-divider" style={{ marginBottom: '4rem' }} />
                <div className={`${styles.header} reveal`}>
                    <div className="section-tag"><span className="dot" />Get In Touch</div>
                    <h2 className="section-title">Let&apos;s Build Something <span className="gradient-text">Amazing</span></h2>
                    <p className="section-subtitle">Open to full-time roles, internships, freelance projects, and collaboration.</p>
                </div>

                <div className={`${styles.grid} reveal`}>
                    <div className={styles.info}>
                        <h3 className={styles.infoTitle}>Contact Information</h3>
                        {[
                            { icon: '📧', label: 'Email', value: 'amaadhav938@gmail.com', href: 'mailto:amaadhav938@gmail.com' },
                            { icon: '📱', label: 'Phone', value: '+91 9833978177', href: 'tel:+919833978177' },
                            { icon: '🐙', label: 'GitHub', value: 'github.com/maadhav', href: 'https://github.com' },
                            { icon: '📍', label: 'Location', value: 'Mumbai, India', href: null },
                        ].map(({ icon, label, value, href }) => (
                            <div key={label} className={styles.contactItem}>
                                <div className={styles.contactIcon}>{icon}</div>
                                <div>
                                    <div className={styles.contactLabel}>{label}</div>
                                    {href ? (
                                        <a href={href} className={styles.contactValue} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{value}</a>
                                    ) : (
                                        <span className={styles.contactValue2}>{value}</span>
                                    )}
                                </div>
                            </div>
                        ))}
                        <div className={styles.availability}>
                            <div className={styles.availDot} />
                            <div>
                                <div className={styles.availTitle}>Available for hire</div>
                                <div className={styles.availSub}>Open to full-time, part-time & freelance</div>
                            </div>
                        </div>
                    </div>

                    <div className={`glass-card ${styles.formCard}`}>
                        <div className={styles.formStripe} />
                        <div className={styles.formInner}>
                            <h3 className={styles.formTitle}>Send a Message</h3>
                            <p className={styles.formSub}>I&apos;ll get back within 24 hours</p>
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    const formData = new FormData(e.target);
                                    const subject = formData.get('subject') || 'Portfolio Inquiry';
                                    const message = formData.get('message') || '';
                                    window.location.href = `mailto:amaadhav938@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
                                }}
                                className={styles.form}
                            >
                                <div className={styles.row}>
                                    <div className={styles.field}><label className={styles.label}>Name</label><input className={styles.input} name="name" type="text" placeholder="Your Name" required /></div>
                                    <div className={styles.field}><label className={styles.label}>Email</label><input className={styles.input} name="email" type="email" placeholder="your@email.com" required /></div>
                                </div>
                                <div className={styles.field}><label className={styles.label}>Subject</label><input className={styles.input} name="subject" type="text" placeholder="Project Inquiry / Opportunity" required /></div>
                                <div className={styles.field}><label className={styles.label}>Message</label><textarea className={styles.textarea} name="message" placeholder="Tell me about your project or opportunity..." rows={5} required /></div>
                                <button type="submit" className={`btn-primary ${styles.submit}`}>
                                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
