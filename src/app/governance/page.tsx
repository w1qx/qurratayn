'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/landing/Footer';
import { getGovernanceSections, GovernanceSection } from '@/lib/api';
import styles from './governance.module.css';

const sectionIcons: Record<string, React.ReactNode> = {
    'القوائم المالية والميزانيات': (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
        </svg>
    ),
    'اجتماعات الجمعية العمومية': (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
    ),
    'السياسات والانظمة': (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
    ),
    'الاجراءات و اللوائح': (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
            <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
            <path d="M9 14l2 2 4-4" />
        </svg>
    ),
    'التقارير السنوية': (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
    ),
    'اللجان المساندة': (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2" />
            <line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" />
        </svg>
    ),
};

export default function GovernancePage() {
    const [sections, setSections] = useState<GovernanceSection[]>([]);
    const [loading, setLoading] = useState(true);
    const heroRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getGovernanceSections();
                setSections(data);
            } catch {
                console.error('Failed to fetch governance sections');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        if (!loading && cardsRef.current) {
            const cards = cardsRef.current.querySelectorAll(`.${styles.card}`);
            gsap.fromTo(cards,
                { y: 60, opacity: 0, scale: 0.95 },
                { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.1, ease: 'back.out(1.2)', delay: 0.2 }
            );
        }
    }, [loading]);

    if (loading) {
        return (
            <div className={styles.loadingContainer}>
                <div className={styles.spinner}></div>
                <p>جاري التحميل...</p>
            </div>
        );
    }

    return (
        <>
            <Navbar />
            <div className={styles.page}>
                {/* Hero Banner */}
                <div ref={heroRef} className={styles.hero}>
                    <div className={styles.heroBg}></div>
                    <div className={styles.heroPattern}></div>
                    <div className={styles.heroGlow1}></div>
                    <div className={styles.heroGlow2}></div>

                    {/* Floating shapes */}
                    <div className={styles.heroShapes}>
                        <div className={styles.shape1}></div>
                        <div className={styles.shape2}></div>
                        <div className={styles.shape3}></div>
                        <div className={styles.hexagon}></div>
                    </div>

                    <div className={styles.heroContent}>
                        <span className={styles.heroBadge}>الشفافية والمساءلة</span>
                        <h1 className={styles.heroTitle}>مواد الحوكمة</h1>
                        <p className={styles.heroSubtitle}>
                            جميع الوثائق والسياسات والتقارير المتعلقة بحوكمة الجمعية
                        </p>
                        <div className={styles.breadcrumb}>
                            <Link href="/" className={styles.breadcrumbLink}>الرئيسية</Link>
                            <span className={styles.breadcrumbSep}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
                            </span>
                            <span className={styles.breadcrumbCurrent}>مواد الحوكمة</span>
                        </div>
                    </div>
                </div>

                {/* Sections Grid */}
                <div className={styles.container}>
                    <div ref={cardsRef} className={styles.grid}>
                        {sections.map((section, index) => (
                            <Link
                                key={section.id}
                                href={`/governance/${section.id}`}
                                className={styles.card}
                            >
                                <div className={styles.cardShine}></div>
                                <span className={styles.cardNumber}>{String(index + 1).padStart(2, '0')}</span>
                                <div className={styles.cardIcon}>
                                    {sectionIcons[section.title] || (
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
                                    )}
                                </div>
                                <h3 className={styles.cardTitle}>{section.title}</h3>
                                <p className={styles.cardCount}>
                                    {section.items.length > 0
                                        ? `${section.items.length} ${section.items.length === 1 ? 'ملف' : 'ملفات'}`
                                        : 'لا توجد ملفات بعد'
                                    }
                                </p>
                                <div className={styles.cardCta}>
                                    <span>عرض التفاصيل</span>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                                    </svg>
                                </div>
                                <div className={styles.cardDecor}></div>
                            </Link>
                        ))}
                    </div>

                    {sections.length === 0 && (
                        <div className={styles.empty}>
                            <p>لا توجد أقسام حالياً</p>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
}
