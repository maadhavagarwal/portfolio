'use client';

import { useEffect, useState } from 'react';
import { projects } from '@/lib/portfolioData';
import useReveal from './useReveal';

export default function Projects() {
    const ref = useReveal();
    const [filter, setFilter] = useState('all');
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        const onKeyDown = (event) => {
            if (event.key === 'Escape') setSelected(null);
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, []);

    const displayed = filter === 'featured' ? projects.filter((project) => project.featured) : projects;

    return (
        <section id="projects" className="section" ref={ref}>
            <div className="container">
                <div className="section-head">
                    <div className="reveal">
                        <div className="eyebrow">
                            <span className="num">04</span> Portfolio
                        </div>
                        <h2 className="h2">
                            Projects &amp; <em>builds</em>
                        </h2>
                        <p className="lede">19+ projects spanning IoT, AI, full-stack web apps, and browser games.</p>
                        <div className="filters">
                            <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
                                All Projects ({projects.length})
                            </button>
                            <button className={`filter-btn ${filter === 'featured' ? 'active' : ''}`} onClick={() => setFilter('featured')}>
                                ★ Featured
                            </button>
                        </div>
                    </div>
                    <div className="section-head-meta reveal">DOC_REF: PRJ-04<br />REV: 2026.07</div>
                </div>

                <div className="proj-grid">
                    {displayed.map((project, index) => (
                        <button key={project.title} type="button" className="p-card bracket scan-hover reveal" data-featured={project.featured} style={{ '--d': `${(index % 6) * 0.05}s` }} onClick={() => setSelected(project)}>
                            <div className="p-top">
                                <span>PN-0{projects.indexOf(project) + 1}</span>
                                {project.featured && <span className="p-featured">★ Featured</span>}
                            </div>
                            <div className="p-title">{project.title}</div>
                            <div className="p-desc">{project.desc}</div>
                            <div className="p-tags">
                                {project.tags.map((tag) => (
                                    <span key={tag}>{tag}</span>
                                ))}
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            <div className={`modal-overlay ${selected ? 'open' : ''}`} onClick={(event) => event.target === event.currentTarget && setSelected(null)}>
                {selected && (
                    <div className="modal-box">
                        <button className="modal-close" type="button" onClick={() => setSelected(null)} aria-label="Close">
                            ✕
                        </button>
                        <div className="modal-tag">{selected.featured ? '★ Featured' : 'Project Detail'}</div>
                        <div className="modal-title">{selected.title}</div>
                        <p className="modal-desc">{selected.desc}</p>
                        <div className="modal-tags">
                            {selected.tags.map((tag) => (
                                <span key={tag} className="tag">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
