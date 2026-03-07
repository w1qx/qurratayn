import Image from 'next/image';
import Link from 'next/link';
import { MapPinIcon, PhoneIcon, MailIcon } from '@/components/icons/Icons';
import styles from './Footer.module.css';

export default function Footer() {
    const quickLinks = [
        { href: '#hero', label: 'الرئيسية' },
        { href: '#about', label: 'من نحن' },
        { href: '#programs', label: 'برامجنا' },
        { href: '#contact', label: 'تواصل معنا' },
    ];

    const programs = [
        { href: '#', label: 'البرنامج التعليمي' },
        { href: '#', label: 'الأنشطة الترفيهية' },
        { href: '#', label: 'الرحلات والمخيمات' },
        { href: '#', label: 'المسابقات والجوائز' },
    ];

    return (
        <footer className={styles.footer}>
            <div className={styles.footerTop}>
                <div className={styles.container}>
                    <div className={styles.grid}>
                        {/* Brand */}
                        <div className={styles.brand}>
                            <Link href="/" className={styles.logoLink}>
                                <Image
                                    src="/images/logo.png"
                                    alt="جمعية قرة عين للناشئين"
                                    width={80}
                                    height={80}
                                    className={styles.logo}
                                />
                            </Link>
                            <h3 className={styles.brandName}>جمعية قرة عين للناشئين</h3>
                            <p className={styles.brandDesc}>
                                نرعى أطفالكم بالتعليم والترفيه الهادف، ونسعى لبناء جيل واعٍ ومبدع.
                            </p>
                            <div className={styles.socialLinks}>
                                <a href="#" className={styles.socialLink} aria-label="Twitter">
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                                    </svg>
                                </a>
                                <a href="#" className={styles.socialLink} aria-label="Instagram">
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                    </svg>
                                </a>
                                <a href="#" className={styles.socialLink} aria-label="WhatsApp">
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className={styles.linksSection}>
                            <h4 className={styles.linksTitle}>روابط سريعة</h4>
                            <ul className={styles.linksList}>
                                {quickLinks.map((link) => (
                                    <li key={link.href}>
                                        <a href={link.href} className={styles.link}>
                                            <span className={styles.linkArrow}>←</span>
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Programs */}
                        <div className={styles.linksSection}>
                            <h4 className={styles.linksTitle}>برامجنا</h4>
                            <ul className={styles.linksList}>
                                {programs.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.href} className={styles.link}>
                                            <span className={styles.linkArrow}>←</span>
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className={styles.linksSection}>
                            <h4 className={styles.linksTitle}>تواصل معنا</h4>
                            <div className={styles.contactInfo}>
                                <div className={styles.contactItem}>
                                    <span className={styles.contactIcon}><MapPinIcon size={16} /></span>
                                    <span>المملكة العربية السعودية</span>
                                </div>
                                <div className={styles.contactItem}>
                                    <span className={styles.contactIcon}><PhoneIcon size={16} /></span>
                                    <span dir="ltr">+966 xx xxx xxxx</span>
                                </div>
                                <div className={styles.contactItem}>
                                    <span className={styles.contactIcon}><MailIcon size={16} /></span>
                                    <span>info@qurrat-ayn.org</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom */}
            <div className={styles.footerBottom}>
                <div className={styles.container}>
                    <p className={styles.copyright}>
                        © {new Date().getFullYear()} جمعية قرة عين للناشئين. جميع الحقوق محفوظة.
                    </p>
                    <div className={styles.legalLinks}>
                        <a href="#">سياسة الخصوصية</a>
                        <span>|</span>
                        <a href="#">الشروط والأحكام</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
