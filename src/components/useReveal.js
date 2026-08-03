'use client';

import { useEffect, useRef } from 'react';

export default function useReveal() {
    const ref = useRef(null);

    useEffect(() => {
        const root = ref.current;
        if (!root) return undefined;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        root.querySelectorAll('.reveal, .reveal-l, .reveal-r').forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return ref;
}
