'use client';

import { useState, useEffect, useRef, use } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/landing/Footer';
import { getGovernanceSection, GovernanceSection } from '@/lib/api';
import styles from './section.module.css';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

export default function SectionDetailPage({ params }: { params: Promise<{ sectionId: string }> }) {
    const resolvedParams = use(params);
    const [section, setSection] = useState<GovernanceSection | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const itemsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getGovernanceSection(resolvedParams.sectionId);
                setSection(data);
            } catch {
                setError(true);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [resolvedParams.sectionId]);

    useEffect(() => {
        if (!loading && !error && itemsRef.current) {
            const items = itemsRef.current.querySelectorAll(`.${styles.item}`);
            gsap.fromTo(items,
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out', delay: 0.2 }
            );
        }
    }, [loading, error]);

    if (loading) {
        return (
            <div className={styles.loadingContainer}>
                <div className={styles.spinner}></div>
                <p>جاري التحميل...</p>
            </div>
        );
    }

    if (error || !section) {
        return (
            <div className={styles.errorContainer}>
                <h2>لم يتم العثور على القسم</h2>
                <Link href="/governance" className={styles.backBtn}>العودة إلى الحوكمة</Link>
            </div>
        );
    }

    return (
        <>
            <Navbar />
            <div className={styles.page}>
                {/* Hero */}
                <div className={styles.hero}>
                    <div className={styles.heroBg}></div>
                    <div className={styles.heroPattern}></div>
                    <div className={styles.heroGlow1}></div>
                    <div className={styles.heroGlow2}></div>

                    <div className={styles.heroShapes}>
                        <div className={styles.shape1}></div>
                        <div className={styles.shape2}></div>
                    </div>

                    <div className={styles.heroContent}>
                        <span className={styles.heroBadge}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
                            {section.items.length} {section.items.length === 1 ? 'ملف' : 'ملفات'}
                        </span>
                        <h1 className={styles.heroTitle}>{section.title}</h1>
                        <div className={styles.breadcrumb}>
                            <Link href="/" className={styles.breadcrumbLink}>الرئيسية</Link>
                            <span className={styles.breadcrumbSep}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
                            </span>
                            <Link href="/governance" className={styles.breadcrumbLink}>مواد الحوكمة</Link>
                            <span className={styles.breadcrumbSep}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
                            </span>
                            <span className={styles.breadcrumbCurrent}>{section.title}</span>
                        </div>
                    </div>
                </div>

                {/* Items List */}
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <Link href="/governance" className={styles.backLink}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
                            العودة لجميع الأقسام
                        </Link>
                    </div>

                    {section.items.length > 0 ? (
                        <div ref={itemsRef} className={styles.itemsGrid}>
                            {section.items.map((item, index) => (
                                <div key={item.id} className={styles.item}>
                                    <div className={styles.itemIcon}>
                                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                            <polyline points="14 2 14 8 20 8" />
                                        </svg>
                                    </div>
                                    <div className={styles.itemContent}>
                                        <span className={styles.itemNumber}>#{index + 1}</span>
                                        <h3 className={styles.itemTitle}>{item.title}</h3>
                                    </div>
                                    <div className={styles.itemActions}>
                                        {item.pdfUrl ? (
                                            <>
                                                <a
                                                    href={`${API_URL}${item.pdfUrl}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={styles.viewBtn}
                                                >
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                                                    عرض
                                                </a>
                                                <a
                                                    href={`${API_URL}${item.pdfUrl}`}
                                                    download
                                                    className={styles.downloadBtn}
                                                >
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                                                    تحميل
                                                </a>
                                            </>
                                        ) : (
                                            <span className={styles.noFile}>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>
                                                لا يوجد ملف
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className={styles.emptyState}>
                            <div className={styles.emptyIcon}>
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><polyline points="13 2 13 9 20 9" /></svg>
                            </div>
                            <h3>لا توجد ملفات حالياً</h3>
                            <p>لم يتم إضافة ملفات لهذا القسم بعد</p>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
}
