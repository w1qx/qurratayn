'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { verifyToken } from '@/lib/api';
import styles from './Navbar.module.css';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const navRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);

        // Initial animation
        if (navRef.current) {
            gsap.fromTo(
                navRef.current,
                { y: -100, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 }
            );
        }

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Check admin auth status
    useEffect(() => {
        const checkAdmin = async () => {
            const token = localStorage.getItem('admin_token');
            if (!token) {
                setIsAdmin(false);
                return;
            }
            try {
                const isValid = await verifyToken(token);
                setIsAdmin(isValid);
            } catch {
                setIsAdmin(false);
            }
        };

        checkAdmin();

        // Listen for storage changes (login/logout in other tabs or same tab)
        const handleStorage = () => checkAdmin();
        window.addEventListener('storage', handleStorage);

        // Custom event for same-tab login/logout
        window.addEventListener('admin-auth-change', handleStorage);

        return () => {
            window.removeEventListener('storage', handleStorage);
            window.removeEventListener('admin-auth-change', handleStorage);
        };
    }, []);

    const navLinks = [
        { href: '#hero', label: 'الرئيسية' },
        { href: '#about', label: 'من نحن' },
        { href: '#programs', label: 'برامجنا' },
        { href: '/governance', label: 'الحوكمة' },
        { href: '#contact', label: 'تواصل معنا' },
    ];

    return (
        <nav ref={navRef} className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                <Link href="/" className={styles.brand}>
                    <div className={styles.logoWrapper}>
                        <Image
                            src="/images/logo.png"
                            alt="جمعية قرة عين"
                            width={50}
                            height={50}
                            className={styles.logo}
                        />
                        <div className={styles.logoGlow}></div>
                    </div>
                    <span className={styles.brandName}>قرة عين</span>
                </Link>

                <div className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
                    {navLinks.map((link, index) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={styles.link}
                            onClick={() => setMenuOpen(false)}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <span className={styles.linkText}>{link.label}</span>
                            <span className={styles.linkUnderline}></span>
                        </Link>
                    ))}

                    {isAdmin && (
                        <Link href="/admin" className={styles.adminLink} onClick={() => setMenuOpen(false)}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect width="18" height="18" x="3" y="3" rx="2" />
                                <path d="M9 3v18" />
                                <path d="m16 15-3-3 3-3" />
                            </svg>
                            لوحة التحكم
                        </Link>
                    )}

                    <Link href="#contact" className={styles.ctaBtn} onClick={() => setMenuOpen(false)}>
                        انضم إلينا
                        <span className={styles.ctaShine}></span>
                    </Link>
                </div>

                <button
                    className={`${styles.menuBtn} ${menuOpen ? styles.open : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
}
