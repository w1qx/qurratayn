'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProgramsContent } from '@/lib/api';
import { Icon } from '@/components/icons/Icons';
import styles from './Programs.module.css';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

interface ProgramsProps {
    content: ProgramsContent;
}

export default function Programs({ content }: ProgramsProps) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Cards stagger animation with 3D effect
            const cards = cardsRef.current?.querySelectorAll(`.${styles.card}`);
            if (cards) {
                gsap.fromTo(
                    cards,
                    {
                        y: 100,
                        opacity: 0,
                        rotationX: 45,
                    },
                    {
                        y: 0,
                        opacity: 1,
                        rotationX: 0,
                        duration: 1,
                        stagger: 0.15,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: cardsRef.current,
                            start: 'top 80%',
                        },
                    }
                );

                // Hover animation setup
                cards.forEach((card) => {
                    const icon = card.querySelector(`.${styles.cardIcon}`);
                    const shine = card.querySelector(`.${styles.cardShine}`);

                    card.addEventListener('mouseenter', () => {
                        gsap.to(icon, { scale: 1.2, rotation: 10, duration: 0.4 });
                        gsap.to(shine, { x: '100%', opacity: 0.5, duration: 0.6 });
                    });

                    card.addEventListener('mouseleave', () => {
                        gsap.to(icon, { scale: 1, rotation: 0, duration: 0.4 });
                        gsap.to(shine, { x: '-100%', opacity: 0, duration: 0.3 });
                    });
                });
            }

        }, sectionRef);

        return () => ctx.revert();
    }, []);



    return (
        <section ref={sectionRef} className={styles.programs} id="programs">
            {/* Background Elements */}
            <div className={styles.bgPattern}></div>
            <div className={styles.bgGlow1}></div>
            <div className={styles.bgGlow2}></div>

            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.badge}>ماذا نقدم</span>
                    <h2 className={styles.title}>{content.title}</h2>
                    <p className={styles.subtitle}>برامج متنوعة مصممة خصيصاً لتنمية مهارات أطفالكم</p>
                </div>

                <div ref={cardsRef} className={styles.grid}>
                    {content.items.map((program, index) => (
                        <div
                            key={program.id}
                            className={styles.card}
                        >
                            <div className={styles.cardShine}></div>
                            <div className={styles.cardNumber}>{String(index + 1).padStart(2, '0')}</div>

                            <div className={styles.cardIcon}>
                                <Icon name={program.icon} size={28} />
                            </div>

                            <h3 className={styles.cardTitle}>{program.name}</h3>
                            <p className={styles.cardDescription}>{program.description}</p>

                            <div className={styles.cardFooter}>
                                <span className={styles.cardCta}>
                                    اعرف المزيد
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                                    </svg>
                                </span>
                            </div>

                            <div className={styles.cardDecor}></div>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className={styles.ctaSection}>
                    <div className={styles.ctaContent}>
                        <h3>هل ترغب في تسجيل طفلك؟</h3>
                        <p>انضم إلى مئات الأطفال المستفيدين من برامجنا</p>
                    </div>
                    <a href="#contact" className={styles.ctaButton}>
                        تواصل معنا الآن
                        <span className={styles.ctaArrow}>←</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
