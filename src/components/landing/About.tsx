'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutContent } from '@/lib/api';
import { BookOpenIcon, PaletteIcon, StarIcon, LightbulbIcon, TargetIcon } from '@/components/icons/Icons';
import styles from './About.module.css';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

interface AboutProps {
    content: AboutContent;
}

export default function About({ content }: AboutProps) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const featuresRef = useRef<HTMLDivElement>(null);
    const decorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Title animation
            gsap.fromTo(
                titleRef.current,
                { y: 60, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: titleRef.current,
                        start: 'top 85%',
                    },
                }
            );

            // Text animation with lines
            const textLines = textRef.current?.querySelectorAll(`.${styles.textLine}`);
            if (textLines) {
                gsap.fromTo(
                    textLines,
                    { y: 40, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        stagger: 0.2,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: textRef.current,
                            start: 'top 80%',
                        },
                    }
                );
            }

            // Features stagger
            const features = featuresRef.current?.querySelectorAll(`.${styles.feature}`);
            if (features) {
                gsap.fromTo(
                    features,
                    { y: 50, opacity: 0, scale: 0.9 },
                    {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: 0.8,
                        stagger: 0.15,
                        ease: 'back.out(1.5)',
                        scrollTrigger: {
                            trigger: featuresRef.current,
                            start: 'top 80%',
                        },
                    }
                );
            }

            // Decorative elements
            const circle1 = decorRef.current?.querySelector(`.${styles.decorCircle1}`);
            if (circle1) {
                gsap.to(circle1, {
                    y: -30,
                    x: 20,
                    duration: 6,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                });
            }

            const circle2 = decorRef.current?.querySelector(`.${styles.decorCircle2}`);
            if (circle2) {
                gsap.to(circle2, {
                    y: 25,
                    x: -15,
                    duration: 8,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                });
            }

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const features = [
        { icon: <BookOpenIcon size={28} />, title: 'تعليم متميز', desc: 'مناهج حديثة ومبتكرة' },
        { icon: <PaletteIcon size={28} />, title: 'إبداع لا حدود', desc: 'تنمية المواهب والقدرات' },
        { icon: <StarIcon size={28} />, title: 'تميز دائم', desc: 'نحو مستقبل أفضل' },
        { icon: <LightbulbIcon size={28} />, title: 'أفكار ملهمة', desc: 'بيئة محفزة للتعلم' },
    ];

    return (
        <section ref={sectionRef} className={styles.about} id="about">
            {/* Decorative Elements */}
            <div ref={decorRef} className={styles.decorations}>
                <div className={styles.decorCircle1}></div>
                <div className={styles.decorCircle2}></div>
                <div className={styles.decorLine1}></div>
                <div className={styles.decorLine2}></div>
                <div className={styles.decorDots}></div>
            </div>

            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.badge}>تعرف علينا</span>
                    <h2 ref={titleRef} className={styles.title}>
                        {content.title}
                    </h2>
                </div>

                <div className={styles.content}>
                    <div ref={textRef} className={styles.textContent}>
                        <div className={styles.textLine}>
                            <p className={styles.description}>{content.description}</p>
                        </div>
                        <div className={styles.textLine}>
                            <p className={styles.subdesc}>
                                نؤمن بأن كل طفل يمتلك إمكانيات فريدة تستحق الرعاية والتطوير. من خلال برامجنا المتنوعة،
                                نسعى لخلق بيئة تعليمية ممتعة تجمع بين المرح والفائدة.
                            </p>
                        </div>
                        <div className={styles.textLine}>
                            <a href="#programs" className={styles.learnMore}>
                                اكتشف برامجنا
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div ref={featuresRef} className={styles.features}>
                        {features.map((feature, index) => (
                            <div key={index} className={styles.feature}>
                                <div className={styles.featureIcon}>
                                    <span>{feature.icon}</span>
                                    <div className={styles.featureGlow}></div>
                                </div>
                                <div className={styles.featureText}>
                                    <h3>{feature.title}</h3>
                                    <p>{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Vision Card */}
                <div className={styles.visionCard}>
                    <div className={styles.visionIcon}><TargetIcon size={32} /></div>
                    <div className={styles.visionContent}>
                        <h3>رؤيتنا</h3>
                        <p>نسعى لأن نكون الوجهة الأولى لتعليم وترفيه الأطفال في المنطقة، ملتزمين بأعلى معايير الجودة والتميز.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
