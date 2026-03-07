'use client';

import { useRef, useEffect, ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

interface AnimatedSectionProps {
    children: ReactNode;
    className?: string;
    animation?: 'fadeIn' | 'slideUp' | 'slideRight' | 'scale' | 'stagger';
    delay?: number;
    duration?: number;
}

export default function AnimatedSection({
    children,
    className = '',
    animation = 'fadeIn',
    delay = 0,
    duration = 1,
}: AnimatedSectionProps) {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        const element = sectionRef.current;

        // Initial state based on animation type
        const initialState: gsap.TweenVars = {
            opacity: 0,
        };

        const animateState: gsap.TweenVars = {
            opacity: 1,
            duration,
            delay,
            ease: 'power3.out',
        };

        switch (animation) {
            case 'slideUp':
                initialState.y = 60;
                animateState.y = 0;
                break;
            case 'slideRight':
                initialState.x = -60;
                animateState.x = 0;
                break;
            case 'scale':
                initialState.scale = 0.9;
                animateState.scale = 1;
                break;
            default:
                break;
        }

        gsap.set(element, initialState);

        gsap.to(element, {
            ...animateState,
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none none',
            },
        });

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, [animation, delay, duration]);

    return (
        <div ref={sectionRef} className={className}>
            {children}
        </div>
    );
}
