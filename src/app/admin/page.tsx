'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    getContent, updateSection as updateContentSection, verifyToken,
    LandingContent, ProgramItem,
    getGovernanceSections, createGovernanceSection, updateGovernanceSection,
    deleteGovernanceSection, createGovernanceItem, updateGovernanceItem,
    deleteGovernanceItem, uploadGovernancePdf,
    GovernanceSection, GovernanceItem,
} from '@/lib/api';
import styles from './admin.module.css';

const availableIcons = [
    { value: 'graduation-cap', label: 'قبعة التخرج' },
    { value: 'palette', label: 'لوح الألوان' },
    { value: 'tent', label: 'خيمة' },
    { value: 'trophy', label: 'كأس' },
    { value: 'book', label: 'كتاب' },
    { value: 'users', label: 'مستخدمون' },
    { value: 'heart', label: 'قلب' },
    { value: 'star', label: 'نجمة' },
    { value: 'target', label: 'هدف' },
    { value: 'lightbulb', label: 'مصباح' },
];

type DashboardSection = 'hero' | 'about' | 'programs' | 'contact' | 'governance';

export default function AdminDashboard() {
    const router = useRouter();
    const [content, setContent] = useState<LandingContent | null>(null);
    const [activeSection, setActiveSection] = useState<DashboardSection>('hero');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState<'success' | 'error'>('success');

    // Governance state
    const [govSections, setGovSections] = useState<GovernanceSection[]>([]);
    const [expandedGovSection, setExpandedGovSection] = useState<string | null>(null);
    const [uploadingPdf, setUploadingPdf] = useState<string | null>(null);

    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('admin_token');
            if (!token) {
                router.push('/admin/login');
                return;
            }

            const isValid = await verifyToken(token);
            if (!isValid) {
                localStorage.removeItem('admin_token');
                router.push('/admin/login');
                return;
            }

            try {
                const [data, govData] = await Promise.all([
                    getContent(),
                    getGovernanceSections(),
                ]);
                setContent(data);
                setGovSections(govData);
            } catch {
                setContent({
                    hero: { title: "جمعية قرة عين للناشئين", subtitle: "نرعى أطفالكم بالتعليم والترفيه الهادف", ctaText: "تعرف علينا" },
                    about: { title: "من نحن", description: "جمعية قرة عين للناشئين هي جمعية متخصصة في تعليم الأطفال وتوفير برامج ترفيهية وتعليمية هادفة." },
                    programs: {
                        title: "برامجنا", items: [
                            { id: "1", name: "البرنامج التعليمي", description: "برامج تعليمية متخصصة", icon: "graduation-cap" },
                            { id: "2", name: "الأنشطة الترفيهية", description: "أنشطة ترفيهية ممتعة", icon: "palette" },
                            { id: "3", name: "الرحلات والمخيمات", description: "رحلات تعليمية ومخيمات صيفية", icon: "tent" },
                            { id: "4", name: "المسابقات والجوائز", description: "مسابقات تحفيزية مع جوائز", icon: "trophy" }
                        ]
                    },
                    contact: { title: "تواصل معنا", address: "المملكة العربية السعودية", phone: "+966 xx xxx xxxx", email: "info@qurrat-ayn.org" }
                });
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, [router]);

    const showMessage = (text: string, type: 'success' | 'error') => {
        setMessage(text);
        setMessageType(type);
        setTimeout(() => setMessage(''), 3000);
    };

    const getToken = () => localStorage.getItem('admin_token') || '';

    // ============ Landing Content Handlers ============

    const handleSave = async () => {
        if (!content || activeSection === 'governance') return;
        const token = getToken();
        if (!token) return;

        setSaving(true);
        setMessage('');

        try {
            await updateContentSection(activeSection as keyof LandingContent, content[activeSection as keyof LandingContent], token);
            showMessage('✓ تم حفظ التغييرات بنجاح', 'success');
        } catch {
            showMessage('✕ حدث خطأ أثناء الحفظ', 'error');
        } finally {
            setSaving(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('admin_token');
        window.dispatchEvent(new Event('admin-auth-change'));
        router.push('/admin/login');
    };

    const updateField = (section: keyof LandingContent, field: string, value: string) => {
        if (!content) return;
        setContent({ ...content, [section]: { ...content[section], [field]: value } });
    };

    const updateProgramField = (index: number, field: keyof ProgramItem, value: string) => {
        if (!content) return;
        const newItems = [...content.programs.items];
        newItems[index] = { ...newItems[index], [field]: value };
        setContent({ ...content, programs: { ...content.programs, items: newItems } });
    };

    const addProgram = () => {
        if (!content) return;
        const newItem: ProgramItem = { id: String(Date.now()), name: 'برنامج جديد', description: 'وصف البرنامج', icon: 'star' };
        setContent({ ...content, programs: { ...content.programs, items: [...content.programs.items, newItem] } });
    };

    const removeProgram = (index: number) => {
        if (!content || content.programs.items.length <= 1) return;
        const newItems = content.programs.items.filter((_, i) => i !== index);
        setContent({ ...content, programs: { ...content.programs, items: newItems } });
    };

    // ============ Governance Handlers ============

    const handleAddGovSection = async () => {
        const token = getToken();
        try {
            const newSection = await createGovernanceSection({ title: 'قسم جديد', image: '' }, token);
            setGovSections([...govSections, newSection]);
            showMessage('✓ تم إضافة القسم بنجاح', 'success');
        } catch {
            showMessage('✕ حدث خطأ أثناء إضافة القسم', 'error');
        }
    };

    const handleUpdateGovSection = async (id: string, data: { title?: string; image?: string }) => {
        const token = getToken();
        try {
            const updated = await updateGovernanceSection(id, data, token);
            setGovSections(govSections.map(s => s.id === id ? { ...s, ...updated } : s));
            showMessage('✓ تم تحديث القسم', 'success');
        } catch {
            showMessage('✕ حدث خطأ أثناء تحديث القسم', 'error');
        }
    };

    const handleDeleteGovSection = async (id: string) => {
        if (!confirm('هل أنت متأكد من حذف هذا القسم وجميع ملفاته؟')) return;
        const token = getToken();
        try {
            await deleteGovernanceSection(id, token);
            setGovSections(govSections.filter(s => s.id !== id));
            showMessage('✓ تم حذف القسم', 'success');
        } catch {
            showMessage('✕ حدث خطأ أثناء حذف القسم', 'error');
        }
    };

    const handleAddGovItem = async (sectionId: string) => {
        const token = getToken();
        try {
            const newItem = await createGovernanceItem(sectionId, { title: 'عنصر جديد', pdfUrl: '' }, token);
            setGovSections(govSections.map(s =>
                s.id === sectionId ? { ...s, items: [...s.items, newItem] } : s
            ));
            showMessage('✓ تم إضافة العنصر', 'success');
        } catch {
            showMessage('✕ حدث خطأ أثناء إضافة العنصر', 'error');
        }
    };

    const handleUpdateGovItem = async (sectionId: string, itemId: string, data: { title?: string; pdfUrl?: string }) => {
        const token = getToken();
        try {
            const updated = await updateGovernanceItem(sectionId, itemId, data, token);
            setGovSections(govSections.map(s =>
                s.id === sectionId
                    ? { ...s, items: s.items.map(i => i.id === itemId ? { ...i, ...updated } : i) }
                    : s
            ));
        } catch {
            showMessage('✕ حدث خطأ أثناء تحديث العنصر', 'error');
        }
    };

    const handleDeleteGovItem = async (sectionId: string, itemId: string) => {
        if (!confirm('هل أنت متأكد من حذف هذا العنصر؟')) return;
        const token = getToken();
        try {
            await deleteGovernanceItem(sectionId, itemId, token);
            setGovSections(govSections.map(s =>
                s.id === sectionId ? { ...s, items: s.items.filter(i => i.id !== itemId) } : s
            ));
            showMessage('✓ تم حذف العنصر', 'success');
        } catch {
            showMessage('✕ حدث خطأ أثناء حذف العنصر', 'error');
        }
    };

    const handlePdfUpload = async (sectionId: string, itemId: string, file: File) => {
        const token = getToken();
        setUploadingPdf(itemId);
        try {
            const result = await uploadGovernancePdf(file, token);
            await handleUpdateGovItem(sectionId, itemId, { pdfUrl: result.url });
            showMessage('✓ تم رفع الملف بنجاح', 'success');
        } catch {
            showMessage('✕ حدث خطأ أثناء رفع الملف', 'error');
        } finally {
            setUploadingPdf(null);
        }
    };

    // ============ Render ============

    if (loading) {
        return (
            <div className={styles.loading}>
                <div className={styles.spinner}></div>
                <p>جاري التحميل...</p>
            </div>
        );
    }

    if (!content) {
        return <div className={styles.errorPage}>حدث خطأ في تحميل المحتوى</div>;
    }

    const sections = [
        {
            key: 'hero' as const, label: 'الترحيب', icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
                </svg>
            )
        },
        {
            key: 'about' as const, label: 'من نحن', icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
            )
        },
        {
            key: 'programs' as const, label: 'البرامج', icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
            )
        },
        {
            key: 'contact' as const, label: 'التواصل', icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.82a2 2 0 0 1 1.999-2.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
            )
        },
        {
            key: 'governance' as const, label: 'الحوكمة', icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="3" y1="22" x2="21" y2="22" /><line x1="6" y1="18" x2="6" y2="11" /><line x1="10" y1="18" x2="10" y2="11" /><line x1="14" y1="18" x2="14" y2="11" /><line x1="18" y1="18" x2="18" y2="11" /><polygon points="12 2 20 7 4 7" />
                </svg>
            )
        },
    ];

    return (
        <div className={styles.dashboard}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <div className={styles.headerRight}>
                        <div className={styles.headerIcon}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <rect width="18" height="18" x="3" y="3" rx="2" />
                                <path d="M9 3v18" />
                                <path d="m16 15-3-3 3-3" />
                            </svg>
                        </div>
                        <div>
                            <h1 className={styles.title}>لوحة التحكم</h1>
                            <p className={styles.headerSub}>جمعية قرة عين للناشئين</p>
                        </div>
                    </div>
                    <div className={styles.headerActions}>
                        <Link href="/" className={styles.backBtn}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                <polyline points="9 22 9 12 15 12 15 22" />
                            </svg>
                            الموقع
                        </Link>
                        <button onClick={handleLogout} className={styles.logoutBtn}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                <polyline points="16 17 21 12 16 7" />
                                <line x1="21" y1="12" x2="9" y2="12" />
                            </svg>
                            خروج
                        </button>
                    </div>
                </div>
            </header>

            <div className={styles.main}>
                <nav className={styles.sidebar}>
                    <div className={styles.sidebarTitle}>الأقسام</div>
                    {sections.map((section) => (
                        <button
                            key={section.key}
                            onClick={() => setActiveSection(section.key)}
                            className={`${styles.navBtn} ${activeSection === section.key ? styles.active : ''}`}
                        >
                            <span className={styles.navIcon}>{section.icon as React.ReactNode}</span>
                            {section.label}
                        </button>
                    ))}
                </nav>

                <div className={styles.content}>
                    {message && (
                        <div className={`${styles.message} ${messageType === 'error' ? styles.messageError : styles.messageSuccess}`}>
                            {message}
                        </div>
                    )}

                    {/* Hero Section */}
                    {activeSection === 'hero' && (
                        <div className={styles.form}>
                            <h2 className={styles.sectionTitle}>
                                <span className={styles.sectionIcon}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg></span>
                                قسم الترحيب
                            </h2>
                            <div className={styles.field}>
                                <label>العنوان الرئيسي</label>
                                <input type="text" value={content.hero.title} onChange={(e) => updateField('hero', 'title', e.target.value)} />
                            </div>
                            <div className={styles.field}>
                                <label>العنوان الفرعي</label>
                                <input type="text" value={content.hero.subtitle} onChange={(e) => updateField('hero', 'subtitle', e.target.value)} />
                            </div>
                            <div className={styles.field}>
                                <label>نص الزر</label>
                                <input type="text" value={content.hero.ctaText} onChange={(e) => updateField('hero', 'ctaText', e.target.value)} />
                            </div>
                        </div>
                    )}

                    {/* About Section */}
                    {activeSection === 'about' && (
                        <div className={styles.form}>
                            <h2 className={styles.sectionTitle}>
                                <span className={styles.sectionIcon}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg></span>
                                قسم من نحن
                            </h2>
                            <div className={styles.field}>
                                <label>العنوان</label>
                                <input type="text" value={content.about.title} onChange={(e) => updateField('about', 'title', e.target.value)} />
                            </div>
                            <div className={styles.field}>
                                <label>الوصف</label>
                                <textarea value={content.about.description} onChange={(e) => updateField('about', 'description', e.target.value)} rows={5} />
                            </div>
                        </div>
                    )}

                    {/* Programs Section */}
                    {activeSection === 'programs' && (
                        <div className={styles.form}>
                            <h2 className={styles.sectionTitle}>
                                <span className={styles.sectionIcon}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg></span>
                                قسم البرامج
                            </h2>
                            <div className={styles.field}>
                                <label>عنوان القسم</label>
                                <input type="text" value={content.programs.title} onChange={(e) => updateField('programs', 'title', e.target.value)} />
                            </div>
                            <div className={styles.programsList}>
                                {content.programs.items.map((program, index) => (
                                    <div key={program.id} className={styles.programCard}>
                                        <div className={styles.programHeader}>
                                            <span className={styles.programNumber}>{String(index + 1).padStart(2, '0')}</span>
                                            <button onClick={() => removeProgram(index)} className={styles.removeBtn} title="حذف البرنامج" disabled={content.programs.items.length <= 1}>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                                                </svg>
                                            </button>
                                        </div>
                                        <div className={styles.programFields}>
                                            <div className={styles.field}>
                                                <label>اسم البرنامج</label>
                                                <input type="text" value={program.name} onChange={(e) => updateProgramField(index, 'name', e.target.value)} />
                                            </div>
                                            <div className={styles.field}>
                                                <label>الوصف</label>
                                                <textarea value={program.description} onChange={(e) => updateProgramField(index, 'description', e.target.value)} rows={2} />
                                            </div>
                                            <div className={styles.field}>
                                                <label>الأيقونة</label>
                                                <select value={program.icon} onChange={(e) => updateProgramField(index, 'icon', e.target.value)} className={styles.select}>
                                                    {availableIcons.map(icon => (
                                                        <option key={icon.value} value={icon.value}>{icon.label}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button onClick={addProgram} className={styles.addBtn}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10" /><path d="M8 12h8" /><path d="M12 8v8" />
                                </svg>
                                إضافة برنامج جديد
                            </button>
                        </div>
                    )}

                    {/* Contact Section */}
                    {activeSection === 'contact' && (
                        <div className={styles.form}>
                            <h2 className={styles.sectionTitle}>
                                <span className={styles.sectionIcon}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.82a2 2 0 0 1 1.999-2.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg></span>
                                قسم التواصل
                            </h2>
                            <div className={styles.field}>
                                <label>العنوان</label>
                                <input type="text" value={content.contact.title} onChange={(e) => updateField('contact', 'title', e.target.value)} />
                            </div>
                            <div className={styles.field}>
                                <label>العنوان (الموقع)</label>
                                <input type="text" value={content.contact.address} onChange={(e) => updateField('contact', 'address', e.target.value)} />
                            </div>
                            <div className={styles.field}>
                                <label>رقم الهاتف</label>
                                <input type="text" value={content.contact.phone} onChange={(e) => updateField('contact', 'phone', e.target.value)} />
                            </div>
                            <div className={styles.field}>
                                <label>البريد الإلكتروني</label>
                                <input type="email" value={content.contact.email} onChange={(e) => updateField('contact', 'email', e.target.value)} />
                            </div>
                        </div>
                    )}

                    {/* Governance Section */}
                    {activeSection === 'governance' && (
                        <div className={styles.form}>
                            <h2 className={styles.sectionTitle}>
                                <span className={styles.sectionIcon}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="22" x2="21" y2="22" /><line x1="6" y1="18" x2="6" y2="11" /><line x1="10" y1="18" x2="10" y2="11" /><line x1="14" y1="18" x2="14" y2="11" /><line x1="18" y1="18" x2="18" y2="11" /><polygon points="12 2 20 7 4 7" /></svg></span>
                                إدارة الحوكمة
                            </h2>

                            <div className={styles.programsList}>
                                {govSections.map((section) => (
                                    <div key={section.id} className={styles.govSection}>
                                        <div className={styles.govSectionHeader}>
                                            <div className={styles.govSectionInfo}>
                                                <span className={styles.govSectionBadge}>{section.items.length} ملفات</span>
                                                <input
                                                    type="text"
                                                    className={styles.govSectionTitle}
                                                    value={section.title}
                                                    onChange={(e) => {
                                                        setGovSections(govSections.map(s =>
                                                            s.id === section.id ? { ...s, title: e.target.value } : s
                                                        ));
                                                    }}
                                                    onBlur={(e) => handleUpdateGovSection(section.id, { title: e.target.value })}
                                                />
                                            </div>
                                            <div className={styles.govSectionActions}>
                                                <button
                                                    onClick={() => setExpandedGovSection(expandedGovSection === section.id ? null : section.id)}
                                                    className={styles.govExpandBtn}
                                                    title={expandedGovSection === section.id ? 'إغلاق' : 'عرض الملفات'}
                                                >
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                                        style={{ transform: expandedGovSection === section.id ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
                                                    >
                                                        <polyline points="6 9 12 15 18 9" />
                                                    </svg>
                                                </button>
                                                <button onClick={() => handleDeleteGovSection(section.id)} className={styles.removeBtn} title="حذف القسم">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>

                                        {/* Expanded items */}
                                        {expandedGovSection === section.id && (
                                            <div className={styles.govItems}>
                                                {section.items.map((item) => (
                                                    <div key={item.id} className={styles.govItem}>
                                                        <div className={styles.govItemFields}>
                                                            <div className={styles.field}>
                                                                <label>عنوان الملف</label>
                                                                <input
                                                                    type="text"
                                                                    value={item.title}
                                                                    onChange={(e) => {
                                                                        setGovSections(govSections.map(s =>
                                                                            s.id === section.id
                                                                                ? { ...s, items: s.items.map(i => i.id === item.id ? { ...i, title: e.target.value } : i) }
                                                                                : s
                                                                        ));
                                                                    }}
                                                                    onBlur={(e) => handleUpdateGovItem(section.id, item.id, { title: e.target.value })}
                                                                />
                                                            </div>
                                                            <div className={styles.govItemPdf}>
                                                                <div className={styles.field}>
                                                                    <label>ملف PDF</label>
                                                                    <div className={styles.pdfUploadRow}>
                                                                        <input
                                                                            type="file"
                                                                            accept=".pdf"
                                                                            id={`pdf-${item.id}`}
                                                                            className={styles.pdfFileInput}
                                                                            onChange={(e) => {
                                                                                const file = e.target.files?.[0];
                                                                                if (file) handlePdfUpload(section.id, item.id, file);
                                                                            }}
                                                                        />
                                                                        <label htmlFor={`pdf-${item.id}`} className={styles.pdfUploadBtn}>
                                                                            {uploadingPdf === item.id ? (
                                                                                <span className={styles.savingSpinner}></span>
                                                                            ) : (
                                                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                                                                    <polyline points="17 8 12 3 7 8" />
                                                                                    <line x1="12" y1="3" x2="12" y2="15" />
                                                                                </svg>
                                                                            )}
                                                                            {uploadingPdf === item.id ? 'جاري الرفع...' : 'رفع ملف'}
                                                                        </label>
                                                                        {item.pdfUrl && (
                                                                            <a
                                                                                href={item.pdfUrl.startsWith('http') ? item.pdfUrl : `http://localhost:5001${item.pdfUrl}`}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                className={styles.pdfViewLink}
                                                                            >
                                                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '4px' }}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg> عرض
                                                                            </a>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <button onClick={() => handleDeleteGovItem(section.id, item.id)} className={styles.removeBtn} title="حذف العنصر">
                                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                ))}

                                                <button onClick={() => handleAddGovItem(section.id)} className={styles.addBtn}>
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <circle cx="12" cy="12" r="10" /><path d="M8 12h8" /><path d="M12 8v8" />
                                                    </svg>
                                                    إضافة ملف جديد
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <button onClick={handleAddGovSection} className={styles.addBtn}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10" /><path d="M8 12h8" /><path d="M12 8v8" />
                                </svg>
                                إضافة قسم جديد
                            </button>
                        </div>
                    )}

                    {/* Save button (only for landing content sections) */}
                    {activeSection !== 'governance' && (
                        <div className={styles.saveArea}>
                            <button onClick={handleSave} className={styles.saveBtn} disabled={saving}>
                                {saving ? (
                                    <>
                                        <span className={styles.savingSpinner}></span>
                                        جاري الحفظ...
                                    </>
                                ) : (
                                    <>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                                            <polyline points="17 21 17 13 7 13 7 21" />
                                            <polyline points="7 3 7 8 15 8" />
                                        </svg>
                                        حفظ التغييرات
                                    </>
                                )}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
