'use client';

import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
    { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('');
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 40);
            const sections = navLinks.map(l => l.href.slice(1));
            for (const id of [...sections].reverse()) {
                const el = document.getElementById(id);
                if (el && window.scrollY >= el.offsetTop - 160) {
                    setActive(id);
                    break;
                }
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.inner}>
                <a href="#" className={styles.logo}>
                    <span className={styles.logoIcon}>M</span>
                    <span className={styles.logoText}>Maadhav<span className={styles.logoDot}>.</span></span>
                </a>

                <ul className={styles.links}>
                    {navLinks.map(({ href, label }) => (
                        <li key={href}>
                            <a
                                href={href}
                                className={`${styles.link} ${active === href.slice(1) ? styles.linkActive : ''}`}
                                onClick={() => setMenuOpen(false)}
                            >
                                {label}
                                <span className={styles.linkUnderline} />
                            </a>
                        </li>
                    ))}
                </ul>

                <a href="mailto:amaadhav938@gmail.com" className={styles.cta}>Hire Me</a>

                <button
                    className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span /><span /><span />
                </button>
            </div>

            <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
                {navLinks.map(({ href, label }) => (
                    <a key={href} href={href} className={styles.mobileLink} onClick={() => setMenuOpen(false)}>{label}</a>
                ))}
            </div>
        </nav>
    );
}
