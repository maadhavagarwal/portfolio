'use client';

import { useEffect, useRef } from 'react';
import styles from './ThreeCanvas.module.css';

export default function ThreeCanvas() {
    const canvasRef = useRef(null);

    useEffect(() => {
        let animId;

        (async () => {
            const THREE = await import('three');
            const canvas = canvasRef.current;
            if (!canvas) return;

            const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.setSize(window.innerWidth, window.innerHeight);

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);
            camera.position.set(0, 0, 30);

            const COUNT = 4000;
            const positions = new Float32Array(COUNT * 3);
            const colors = new Float32Array(COUNT * 3);
            const palette = [
                new THREE.Color('#7c3aed'),
                new THREE.Color('#3b82f6'),
                new THREE.Color('#06b6d4'),
                new THREE.Color('#a78bfa'),
            ];

            for (let i = 0; i < COUNT; i++) {
                const r = Math.random() * 40 + 5;
                const theta = Math.random() * Math.PI * 2;
                const phi = Math.acos(2 * Math.random() - 1);
                positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
                positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
                positions[i * 3 + 2] = r * Math.cos(phi);
                const c = palette[Math.floor(Math.random() * palette.length)];
                colors[i * 3] = c.r;
                colors[i * 3 + 1] = c.g;
                colors[i * 3 + 2] = c.b;
            }

            const geo = new THREE.BufferGeometry();
            geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

            const mat = new THREE.PointsMaterial({
                size: 0.18,
                vertexColors: true,
                transparent: true,
                opacity: 0.9,
                sizeAttenuation: true,
            });

            const particles = new THREE.Points(geo, mat);
            scene.add(particles);

            const sphereGeo = new THREE.IcosahedronGeometry(8, 2);
            const sphereMat = new THREE.MeshBasicMaterial({ color: 0x7c3aed, wireframe: true, opacity: 0.08, transparent: true });
            const sphere = new THREE.Mesh(sphereGeo, sphereMat);
            scene.add(sphere);

            const torusGeo = new THREE.TorusGeometry(5, 0.05, 16, 120);
            const torusMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6, opacity: 0.3, transparent: true });
            const torus = new THREE.Mesh(torusGeo, torusMat);
            torus.rotation.x = Math.PI / 3;
            scene.add(torus);

            const torus2Geo = new THREE.TorusGeometry(6.5, 0.04, 16, 120);
            const torus2Mat = new THREE.MeshBasicMaterial({ color: 0xa78bfa, opacity: 0.2, transparent: true });
            const torus2 = new THREE.Mesh(torus2Geo, torus2Mat);
            torus2.rotation.x = -Math.PI / 4;
            torus2.rotation.z = Math.PI / 6;
            scene.add(torus2);

            const mouse = { x: 0, y: 0 };
            const handleMouseMove = (e) => {
                mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
                mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
            };
            window.addEventListener('mousemove', handleMouseMove);

            const handleResize = () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            };
            window.addEventListener('resize', handleResize);

            let t = 0;
            const animate = () => {
                animId = requestAnimationFrame(animate);
                t += 0.004;

                particles.rotation.y = t * 0.1;
                particles.rotation.x = t * 0.05;
                sphere.rotation.y = t * 0.15;
                sphere.rotation.x = t * 0.08;
                torus.rotation.z = t * 0.2;
                torus2.rotation.y = t * 0.15;

                camera.position.x += (mouse.x * 4 - camera.position.x) * 0.03;
                camera.position.y += (mouse.y * 2 - camera.position.y) * 0.03;
                camera.lookAt(scene.position);

                renderer.render(scene, camera);
            };
            animate();

            return () => {
                window.removeEventListener('mousemove', handleMouseMove);
                window.removeEventListener('resize', handleResize);
                cancelAnimationFrame(animId);
                renderer.dispose();
            };
        })();

        return () => cancelAnimationFrame(animId);
    }, []);

    return <canvas ref={canvasRef} className={styles.canvas} />;
}
