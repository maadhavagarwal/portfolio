'use client';

import { useEffect, useMemo, useState } from 'react';
import { navLinks } from '@/lib/portfolioData';

export default function SiteChrome() {
    const [current, setCurrent] = useState('about');
    const [uptime, setUptime] = useState('00:00:00');
    const [ping, setPing] = useState('12ms');
    const [progress, setProgress] = useState(0);
    const [hexLeft, setHexLeft] = useState('');
    const [hexRight, setHexRight] = useState('');

    const sections = useMemo(() => navLinks.map((link) => link.href.slice(1)), []);

    useEffect(() => {
        const start = Date.now();
        const pad = (value) => String(value).padStart(2, '0');
        const refreshHex = () => {
            const chars = '0123456789ABCDEF';
            const makeLine = () => (Math.random() > 0.5
                ? `0x${Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * 16)]).join('')}`
                : Array.from({ length: 8 }, () => (Math.random() > 0.5 ? '1' : '0')).join(''));
            setHexLeft([makeLine(), makeLine(), makeLine(), makeLine()].join('\n'));
            setHexRight([makeLine(), makeLine(), makeLine(), makeLine()].join('\n'));
        };

        const tick = () => {
            const elapsed = Math.floor((Date.now() - start) / 1000);
            setUptime(`${pad(Math.floor(elapsed / 3600))}:${pad(Math.floor((elapsed % 3600) / 60))}:${pad(elapsed % 60)}`);
            setPing(`${10 + Math.round(Math.random() * 12)}ms`);
        };

        const onScroll = () => {
            const scrollTop = document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            setProgress(scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0);
            let active = 'about';
            sections.forEach((id) => {
                const el = document.getElementById(id);
                if (el && scrollTop >= el.offsetTop - 220) {
                    active = id;
                }
            });
            setCurrent(active);
        };

        refreshHex();
        tick();
        onScroll();

        const hexTimer = window.setInterval(refreshHex, 2600);
        const uptimeTimer = window.setInterval(tick, 1000);
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => {
            window.clearInterval(hexTimer);
            window.clearInterval(uptimeTimer);
            window.removeEventListener('scroll', onScroll);
        };
    }, [sections]);

    return (
        <>
            <div className="backdrop" />
            <div className="scanlines" />
            <div className="scan-sweep" />
            <div className="hex-deco hex-tl" id="hexTL" style={{ top: 100, left: 16, whiteSpace: 'pre' }}>
                {hexLeft}
            </div>
            <div className="hex-deco hex-br" id="hexBR" style={{ bottom: 100, right: 16, whiteSpace: 'pre', textAlign: 'right' }}>
                {hexRight}
            </div>
            <div className="hud" id="hud">
                <span className="hud-dot" />
                <span>
                    UPTIME <b>{uptime}</b>
                </span>
                <span className="sep" />
                <span>
                    PING <b>{ping}</b>
                </span>
                <span className="sep" />
                <span>
                    NODE <b>MUM-IN-01</b>
                </span>
            </div>
            <div className="progress" id="progress" style={{ width: `${progress}%` }} />
            <nav className="dotnav" id="dotnav" aria-label="Section navigation">
                {navLinks.map((link) => (
                    <a key={link.href} href={link.href} data-section={link.href.slice(1)} className={current === link.href.slice(1) ? 'active' : ''}>
                        <span className="dn-label">{link.label}</span>
                    </a>
                ))}
            </nav>
        </>
    );
}
