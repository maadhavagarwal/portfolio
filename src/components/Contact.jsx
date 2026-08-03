'use client';

import { useState } from 'react';
import { contactLinks } from '@/lib/portfolioData';
import useReveal from './useReveal';

export default function Contact() {
    const ref = useReveal();
    const [note, setNote] = useState('');

    return (
        <section id="contact" className="section" ref={ref}>
            <div className="container">
                <div className="reveal" style={{ marginBottom: 64 }}>
                    <div className="eyebrow">
                        <span className="num">06</span> Get In Touch
                    </div>
                    <h2 className="h2">
                        Let&apos;s build something <em>amazing</em>
                    </h2>
                    <p className="lede">Open to full-time roles, internships, freelance projects, and collaboration.</p>
                </div>

                <div className="contact-grid">
                    <div className="reveal-l">
                        {contactLinks.map((item) => (
                            <div key={item.label} className="contact-item">
                                <div>
                                    <div className="contact-label">{item.label}</div>
                                    {item.href ? (
                                        <a href={item.href} className="contact-value" target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                                            {item.value}
                                        </a>
                                    ) : (
                                        <span className="contact-value">{item.value}</span>
                                    )}
                                </div>
                            </div>
                        ))}

                        <div className="avail">
                            <span className="radar">
                                <span className="radar-core" />
                                <span className="radar-ring" />
                            </span>
                            <div>
                                <b>Available for hire</b>
                                <small>Open to full-time, part-time &amp; freelance</small>
                            </div>
                        </div>
                    </div>

                    <div className="form bracket reveal-r">
                        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, marginBottom: 6 }}>Send a message</h3>
                        <p style={{ color: 'var(--ink-faint)', fontSize: 13, fontFamily: 'var(--font-mono)', marginBottom: 26 }}>I&apos;ll get back within 24 hours</p>
                        <form
                            onSubmit={(event) => {
                                event.preventDefault();
                                const formData = new FormData(event.currentTarget);
                                const subject = formData.get('subject') || 'Portfolio Inquiry';
                                const message = formData.get('message') || '';
                                const name = formData.get('name') || '';
                                setNote('Opening your email client…');
                                window.location.href = `mailto:amaadhav938@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name}\n\n${message}`)}`;
                                window.setTimeout(() => setNote('Thanks - draft ready in your mail app.'), 600);
                            }}
                        >
                            <div className="form-row">
                                <div className="field">
                                    <label>Name</label>
                                    <input type="text" name="name" placeholder="Your name" required />
                                </div>
                                <div className="field">
                                    <label>Email</label>
                                    <input type="email" name="email" placeholder="your@email.com" required />
                                </div>
                            </div>
                            <div className="field">
                                <label>Subject</label>
                                <input type="text" name="subject" placeholder="Project inquiry / opportunity" required />
                            </div>
                            <div className="field">
                                <label>Message</label>
                                <textarea name="message" rows="5" placeholder="Tell me about your project or opportunity..." required />
                            </div>
                            <button type="submit" className="btn btn-primary form-submit">
                                Send Message
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
                            </button>
                            <div className="form-note">{note}</div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
