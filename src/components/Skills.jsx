'use client';

import { proficiencies, skillGroups } from '@/lib/portfolioData';
import useReveal from './useReveal';

export default function Skills() {
    const ref = useReveal();

    return (
        <section id="skills" className="section" ref={ref}>
            <div className="container">
                <div className="section-head">
                    <div className="reveal">
                        <div className="eyebrow">
                            <span className="num">02</span> Stack
                        </div>
                        <h2 className="h2">
                            Skills &amp; <em>technologies</em>
                        </h2>
                        <p className="lede">From full-stack web development to machine learning - a versatile toolkit shaped by 19+ shipped projects.</p>
                    </div>
                    <div className="section-head-meta reveal">DOC_REF: STK-02<br />REV: 2026.07</div>
                </div>

                <div className="skills-layout">
                    <div className="skill-groups reveal-l">
                        {skillGroups.map((group, index) => (
                            <div key={group.category} className="skill-group">
                                <div className="skill-group-head">
                                    <div className="skill-group-head-l">
                                        <span className="skill-group-idx">0{index + 1}</span>
                                        <span className="skill-group-name">{group.category}</span>
                                    </div>
                                    <span className="skill-group-count">{group.skills.length} skills</span>
                                </div>
                                <div className="skill-chips">
                                    {group.skills.map((skill) => (
                                        <span key={skill} className="tag" style={{ borderColor: `${group.color}44`, color: 'var(--ink-dim)' }}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div>
                        <div className="col-title">Proficiency // by depth of use</div>
                        <div className="meter-block">
                            {proficiencies.map((item) => (
                                <div key={item.label} className="meter reveal">
                                    <div className="meter-top">
                                        <span className="lbl">{item.label}</span>
                                        <span className="pct">{item.pct}%</span>
                                    </div>
                                    <div className="meter-track">
                                        <div className="meter-fill" style={{ width: `${item.pct}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
