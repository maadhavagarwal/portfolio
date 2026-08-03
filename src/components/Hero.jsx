'use client';

import { useEffect, useState } from 'react';
import { heroRoles, heroStats } from '@/lib/portfolioData';

const termCommands = {
    help: 'Commands: about, skills, experience, projects, contact, whoami, stats, clear',
    whoami: "guest - visiting Maadhav Agarwal's portfolio.",
    about: 'Computer Engineering student at NMIMS (MPSTME), Mumbai. Full Stack (MERN) developer with a deep interest in Machine Learning.',
    skills: 'React.js · Node.js · MongoDB · Python · Machine Learning · Next.js · Express · IoT/ESP32 · NLP',
    experience: 'Business Dev @ Galaxy Home Automation · R&D Exec @ Microsoft Student Club · Technical Head @ Thakur Polytechnic IIC · 2 more internships below ↓',
    projects: '12 shipped: Parkvox Smart Parking, AI Sales Call Analyzer, Certi-AI, AI Voice Assistant + 8 more ↓',
    contact: 'amaadhav938@gmail.com · +91 98339 78177 · github.com/maadhavagarwal',
};

export default function Hero() {
    const [clock, setClock] = useState('--:--:--');
    const [loaded, setLoaded] = useState(false);
    const [roleIndex, setRoleIndex] = useState(0);
    const [roleText, setRoleText] = useState('');
    const [deleting, setDeleting] = useState(false);
    const [termInput, setTermInput] = useState('');
    const [termLines, setTermLines] = useState([]);

    useEffect(() => {
        setLoaded(true);
    }, []);

    useEffect(() => {
        const tick = () => {
            const now = new Date();
            const options = { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
            let value;
            try {
                value = new Intl.DateTimeFormat('en-GB', options).format(now);
            } catch {
                value = now.toTimeString().slice(0, 8);
            }
            setClock(`${value} IST`);
        };

        tick();
        const timer = window.setInterval(tick, 1000);
        return () => window.clearInterval(timer);
    }, []);

    useEffect(() => {
        const delay = deleting ? 45 : 65;
        const current = heroRoles[roleIndex];
        const timer = window.setTimeout(() => {
            if (!deleting) {
                const next = current.slice(0, roleText.length + 1);
                setRoleText(next);
                if (next === current) {
                    setDeleting(true);
                }
            } else {
                const next = current.slice(0, Math.max(0, roleText.length - 1));
                setRoleText(next);
                if (!next) {
                    setRoleIndex((value) => (value + 1) % heroRoles.length);
                    setDeleting(false);
                }
            }
        }, delay);

        return () => window.clearTimeout(timer);
    }, [deleting, roleIndex, roleText]);

    const submitCommand = (event) => {
        event.preventDefault();
        const raw = termInput.trim();
        if (!raw) return;

        const cmd = raw.toLowerCase();
        if (cmd === 'clear') {
            setTermLines([]);
        } else if (cmd === 'stats') {
            setTermLines([
                'Projects shipped: 19',
                'Internships: 04',
                'NJCL rank: 82/16.5k',
                'Events led: 140+',
                'Status: ONLINE',
            ]);
        } else if (termCommands[cmd]) {
            setTermLines((value) => [...value, `> ${raw}`, termCommands[cmd]]);
        } else {
            setTermLines((value) => [...value, `> ${raw}`, `command not found: ${raw} - try 'help'`]);
        }

        setTermInput('');
    };

    return (
        <section className={`hero ${loaded ? 'loaded' : ''}`} id="hero">
            <div className="container">
                <div className="hero-coords">
                    MUMBAI, IN
                    <br />
                    19.0760° N, 72.8777° E
                    <br />
                    LOCAL_TIME: {clock}
                </div>

                <div className="hero-kicker">
                    <span className="dot" />SYSTEM STATUS: OPEN TO OPPORTUNITIES
                </div>

                <h1 className="hero-title">
                    <span className="line">
                        <span>Maadhav</span>
                    </span>
                    <span className="line">
                        <span>Agarwal</span>
                    </span>
                    <span className="line">
                        <span>builds <span className="accent-word">reliable</span> software.</span>
                    </span>
                </h1>

                <div className="hero-grid">
                    <div>
                        <div className="hero-role">
                            &gt; <span>{roleText}</span>
                            <span className="cursor-blink" />
                        </div>
                        <p className="hero-copy">
                            Computer Engineering student at NMIMS (MPSTME), Mumbai, building dynamic web applications and intelligent systems. MERN Stack specialist with a deep interest in Machine Learning - turning ideas into scalable, production-shaped products.
                        </p>
                        <div className="hero-actions">
                            <a href="#projects" className="btn btn-primary">
                                View Projects
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H9M17 7v8" /></svg>
                            </a>
                            <a href="mailto:amaadhav938@gmail.com" className="btn btn-ghost">
                                Contact Me
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H9M17 7v8" /></svg>
                            </a>
                        </div>
                        <div className="hero-socials">
                            <a href="https://github.com/maadhavagarwal" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                                <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" /></svg>
                            </a>
                            <a href="mailto:amaadhav938@gmail.com" aria-label="Email">
                                <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                            </a>
                            <a href="tel:+919833978177" aria-label="Phone">
                                <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18H6.6a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                            </a>
                        </div>
                    </div>

                    <div className="telemetry bracket scan-hover" id="tiltTerm">
                        <div className="telemetry-head">
                            <span>readout.log</span>
                            <span>{clock}</span>
                        </div>
                        <svg className="waveform" viewBox="0 0 260 34" preserveAspectRatio="none"><path d="M0,17 L260,17" /></svg>
                        <div>
                            {heroStats.map((stat) => (
                                <div key={stat.label} className="telemetry-row">
                                    <span>{stat.label}</span>
                                    <b className={stat.accent || ''}>{stat.value}</b>
                                </div>
                            ))}
                        </div>
                        {termLines.length > 0 && (
                            <div className="term-output" aria-live="polite">
                                {termLines.map((line, index) => (
                                    <div key={`${line}-${index}`} className="term-line">
                                        {line}
                                    </div>
                                ))}
                            </div>
                        )}
                        <form className="term-input-row" onSubmit={submitCommand}>
                            <span className="term-prompt">guest@maadhav:~$</span>
                            <input
                                type="text"
                                value={termInput}
                                onChange={(event) => setTermInput(event.target.value)}
                                className="term-input"
                                placeholder="try 'help'"
                                autoComplete="off"
                                spellCheck="false"
                            />
                        </form>
                    </div>
                </div>
            </div>

            <div className="hero-scroll">
                <div className="hero-scroll-line" />
                Scroll
            </div>
        </section>
    );
}
