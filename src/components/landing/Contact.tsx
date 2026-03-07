'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ContactContent } from '@/lib/api';
import { MapPinIcon, PhoneIcon, MailIcon, ClockIcon, UserIcon, SmartphoneIcon, ClipboardIcon } from '@/components/icons/Icons';
import styles from './Contact.module.css';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

interface ContactProps {
    content: ContactContent;
}

export default function Contact({ content }: ContactProps) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const infoRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Info card animation
            gsap.fromTo(
                infoRef.current,
                { x: 50, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 70%',
                    },
                }
            );

            // Form animation
            gsap.fromTo(
                formRef.current,
                { x: -50, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 1,
                    delay: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 70%',
                    },
                }
            );

            // Form fields stagger
            const fields = formRef.current?.querySelectorAll(`.${styles.formGroup}`);
            if (fields) {
                gsap.fromTo(
                    fields,
                    { y: 30, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.6,
                        stagger: 0.1,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: formRef.current,
                            start: 'top 75%',
                        },
                    }
                );
            }

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const contactInfo = [
        {
            icon: <MapPinIcon size={22} />,
            label: 'العنوان',
            value: content.address,
            color: '#FF6B6B'
        },
        {
            icon: <PhoneIcon size={22} />,
            label: 'الهاتف',
            value: content.phone,
            color: '#4ECDC4'
        },
        {
            icon: <MailIcon size={22} />,
            label: 'البريد الإلكتروني',
            value: content.email,
            color: '#45B7D1'
        },
        {
            icon: <ClockIcon size={22} />,
            label: 'ساعات العمل',
            value: '9 صباحاً - 5 مساءً',
            color: '#F7DC6F'
        },
    ];

    return (
        <section ref={sectionRef} className={styles.contact} id="contact">
            {/* Background */}
            <div className={styles.bgPattern}></div>
            <div className={styles.bgShape1}></div>
            <div className={styles.bgShape2}></div>

            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.badge}>نحن هنا لمساعدتك</span>
                    <h2 className={styles.title}>{content.title}</h2>
                    <p className={styles.subtitle}>تواصل معنا وسنكون سعداء بالرد على استفساراتك</p>
                </div>

                <div className={styles.content}>
                    {/* Form */}
                    <form ref={formRef} className={styles.form} onSubmit={(e) => e.preventDefault()}>
                        <div className={styles.formRow}>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>الاسم الكامل</label>
                                <div className={styles.inputWrapper}>
                                    <span className={styles.inputIcon}><UserIcon size={18} /></span>
                                    <input
                                        type="text"
                                        placeholder="أدخل اسمك الكامل"
                                        className={styles.input}
                                        required
                                    />
                                </div>
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>رقم الجوال</label>
                                <div className={styles.inputWrapper}>
                                    <span className={styles.inputIcon}><SmartphoneIcon size={18} /></span>
                                    <input
                                        type="tel"
                                        dir="ltr"
                                        placeholder="+966 xx xxx xxxx"
                                        className={styles.input}
                                        style={{ textAlign: 'left', direction: 'ltr' }}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>البريد الإلكتروني</label>
                            <div className={styles.inputWrapper}>
                                <span className={styles.inputIcon}><MailIcon size={18} /></span>
                                <input
                                    type="email"
                                    placeholder="example@email.com"
                                    className={styles.input}
                                    required
                                />
                            </div>
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>الموضوع</label>
                            <div className={styles.inputWrapper}>
                                <span className={styles.inputIcon}><ClipboardIcon size={18} /></span>
                                <select className={styles.selectInput}>
                                    <option value="">اختر الموضوع</option>
                                    <option value="registration">التسجيل في البرامج</option>
                                    <option value="inquiry">استفسار عام</option>
                                    <option value="partnership">شراكة</option>
                                    <option value="other">أخرى</option>
                                </select>
                            </div>
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>رسالتك</label>
                            <div className={styles.textareaWrapper}>
                                <textarea
                                    placeholder="اكتب رسالتك هنا..."
                                    className={styles.textarea}
                                    rows={5}
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className={styles.submitBtn}>
                            <span>إرسال الرسالة</span>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" />
                            </svg>
                        </button>
                    </form>

                    {/* Info Card */}
                    <div ref={infoRef} className={styles.infoCard}>
                        <div className={styles.infoHeader}>
                            <h3>معلومات التواصل</h3>
                            <p>يسعدنا تواصلكم معنا في أي وقت</p>
                        </div>

                        <div className={styles.infoList}>
                            {contactInfo.map((info, index) => (
                                <div key={index} className={styles.infoItem}>
                                    <div
                                        className={styles.infoIcon}
                                        style={{ background: `${info.color}20`, color: info.color }}
                                    >
                                        {info.icon}
                                    </div>
                                    <div className={styles.infoText}>
                                        <span className={styles.infoLabel}>{info.label}</span>
                                        <span className={styles.infoValue}>{info.value}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Social Links */}
                        <div className={styles.socialSection}>
                            <p className={styles.socialLabel}>تابعنا على</p>
                            <div className={styles.socialLinks}>
                                <a href="#" className={styles.socialLink}>
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                                    </svg>
                                </a>
                                <a href="#" className={styles.socialLink}>
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                    </svg>
                                </a>
                                <a href="#" className={styles.socialLink}>
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* Decorative */}
                        <div className={styles.infoDecor}></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
