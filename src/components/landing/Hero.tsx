'use client';

import { useRef, useEffect, useMemo } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { HeroContent } from '@/lib/api';
import styles from './Hero.module.css';

interface HeroProps {
    content: HeroContent;
}

export default function Hero({ content }: HeroProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);
    const particlesRef = useRef<HTMLDivElement>(null);

    // Pre-compute stable particle positions to avoid SSR/client hydration mismatch
    const particlePositions = useMemo(() =>
        [...Array(20)].map((_, i) => ({
            left: `${((i * 47 + 13) % 97).toFixed(2)}%`,
            top: `${((i * 31 + 7) % 93).toFixed(2)}%`,
        })),
        []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Create floating particles
            if (particlesRef.current) {
                const particles = particlesRef.current.querySelectorAll(`.${styles.particle}`);
                particles.forEach((particle, i) => {
                    gsap.to(particle, {
                        y: 'random(-100, 100)',
                        x: 'random(-50, 50)',
                        rotation: 'random(-180, 180)',
                        duration: 'random(8, 15)',
                        repeat: -1,
                        yoyo: true,
                        ease: 'sine.inOut',
                        delay: i * 0.2,
                    });
                });
            }

            // Main timeline
            const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

            // Logo entrance with bounce
            tl.fromTo(
                logoRef.current,
                { scale: 0, opacity: 0, rotation: -180 },
                { scale: 1, opacity: 1, rotation: 0, duration: 1.5, ease: 'elastic.out(1, 0.5)' }
            );

            // Title with split text effect
            tl.fromTo(
                titleRef.current,
                { y: 80, opacity: 0, clipPath: 'inset(100% 0 0 0)' },
                { y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)', duration: 1 },
                '-=0.8'
            );

            // Subtitle slide in
            tl.fromTo(
                subtitleRef.current,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8 },
                '-=0.5'
            );

            // CTA buttons stagger
            tl.fromTo(
                ctaRef.current?.children || [],
                { y: 30, opacity: 0, scale: 0.9 },
                { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.15 },
                '-=0.4'
            );

            // Continuous logo float
            gsap.to(logoRef.current, {
                y: -15,
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className={styles.hero} id="hero">
            {/* Animated Background */}
            <div className={styles.bgGradient}></div>
            <div className={styles.bgPattern}></div>

            {/* Floating Geometric Shapes */}
            <div className={styles.shapes}>
                <div className={styles.shape1}></div>
                <div className={styles.shape2}></div>
                <div className={styles.shape3}></div>
                <div className={styles.shape4}></div>
                <div className={styles.hexagon}></div>
            </div>

            {/* Particles */}
            <div ref={particlesRef} className={styles.particles}>
                {particlePositions.map((pos, i) => (
                    <div key={i} className={styles.particle} style={{
                        left: pos.left,
                        top: pos.top,
                        animationDelay: `${i * 0.5}s`,
                    }} />
                ))}
            </div>

            {/* Glowing Orbs */}
            <div className={styles.orbs}>
                <div className={styles.orb1}></div>
                <div className={styles.orb2}></div>
                <div className={styles.orb3}></div>
            </div>

            <div className={styles.content}>
                <div ref={logoRef} className={styles.logoContainer}>
                    <div className={styles.logoRing}></div>
                    <div className={styles.logoRing2}></div>
                    <Image
                        src="/images/logo.png"
                        alt="جمعية قرة عين للناشئين"
                        width={220}
                        height={220}
                        priority
                        className={styles.logo}
                    />
                    <div className={styles.logoGlow}></div>
                </div>

                <h1 ref={titleRef} className={styles.title}>
                    <span className={styles.titleLine1}>جمعية</span>
                    <span className={styles.titleLine2}>قرة عين للناشئين</span>
                </h1>

                <p ref={subtitleRef} className={styles.subtitle}>
                    {content.subtitle}
                </p>

                <div ref={ctaRef} className={styles.ctaContainer}>
                    <a href="#about" className={styles.ctaPrimary}>
                        <span>{content.ctaText}</span>
                        <svg className={styles.ctaArrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                    </a>
                    <a href="#programs" className={styles.ctaSecondary}>
                        برامجنا
                    </a>
                </div>

                {/* Stats */}
                <div className={styles.stats}>
                    <div className={styles.stat}>
                        <span className={styles.statNumber}>+500</span>
                        <span className={styles.statLabel}>طفل مستفيد</span>
                    </div>
                    <div className={styles.statDivider}></div>
                    <div className={styles.stat}>
                        <span className={styles.statNumber}>+20</span>
                        <span className={styles.statLabel}>برنامج تعليمي</span>
                    </div>
                    <div className={styles.statDivider}></div>
                    <div className={styles.stat}>
                        <span className={styles.statNumber}>+10</span>
                        <span className={styles.statLabel}>سنوات خبرة</span>
                    </div>
                </div>
            </div>

            <a href="#about" className={styles.scrollIndicator}>
                <span className={styles.scrollText}>اكتشف المزيد</span>
                <div className={styles.scrollMouse}>
                    <div className={styles.scrollWheel}></div>
                </div>
            </a>
        </section>
    );
}
