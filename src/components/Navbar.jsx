'use client';

import { useEffect, useState } from 'react';
import { navLinks } from '@/lib/portfolioData';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('about');
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            const scrollTop = document.documentElement.scrollTop;
            setScrolled(scrollTop > 40);

            let current = 'about';
            navLinks.forEach((link) => {
                const id = link.href.slice(1);
                const el = document.getElementById(id);
                if (el && scrollTop >= el.offsetTop - 200) {
                    current = id;
                }
            });
            setActive(current);
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
            <div className="container nav-inner">
                <a href="#top" className="brand" onClick={() => setMenuOpen(false)}>
                    <span className="brand-mark">M</span>
                    <span className="brand-name">Maadhav<span>.agarwal</span></span>
                </a>

                <ul className="nav-links">
                    {navLinks.map(({ href, label, idx }) => (
                        <li key={href}>
                            <a href={href} data-idx={idx} className={active === href.slice(1) ? 'active' : ''} onClick={() => setMenuOpen(false)}>
                                {label}
                            </a>
                        </li>
                    ))}
                </ul>

                <a href="mailto:amaadhav938@gmail.com" className="nav-cta">
                    <span className="signal-bars"><span /><span /><span /><span /></span>
                    Available for hire
                </a>

                <button
                    className={`burger ${menuOpen ? 'open' : ''}`}
                    onClick={() => setMenuOpen((value) => !value)}
                    aria-label="Toggle menu"
                    aria-expanded={menuOpen}
                >
                    <span />
                    <span />
                    <span />
                </button>
            </div>

            <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
                {navLinks.map(({ href, label, idx }) => (
                    <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                        <span>{idx}</span>
                        {label}
                    </a>
                ))}
            </div>
        </nav>
    );
}
