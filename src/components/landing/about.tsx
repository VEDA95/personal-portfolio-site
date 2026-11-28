import { useEffect, useCallback, useRef } from 'react';
import { animated, useSpring } from '@react-spring/web';
import useInView from '../../hooks/useInView';
import type { ReactElement, FC, PropsWithChildren } from 'react';

export interface AboutSectionProps extends PropsWithChildren {
    /** First H1 of the landing page's `aboutSection` rich text. */
    heading: string | null;
}

/** Body content is rendered server-side (RichText) and passed in as children. */
export default function AboutSection({ heading, children }: AboutSectionProps): ReactElement<FC> {
    const headingTimeRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const contentTimeRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [headingSpringStyles, headingApi] = useSpring({
        translateX: '-2rem',
        opacity: 0,
        duration: 3000
    }, []);
    const [contentSpringStyles, contentApi] = useSpring({
        translateY: '2rem',
        opacity: 0,
        duration: 3000
    }, []);
    const handleEnter = useCallback(() => {
        headingTimeRef.current = setTimeout(() => {
            headingApi.start({translateX: '0', opacity: 100});
        }, 500);
        contentTimeRef.current = setTimeout(() => {
            contentApi.start({translateY: '0', opacity: 100});
        }, 500);
    }, []);
    const sectionRef = useInView<HTMLElement>(handleEnter);

    useEffect(() => {
        return () => {
            if(headingTimeRef.current != null) clearTimeout(headingTimeRef.current);
            if(contentTimeRef.current != null) clearTimeout(contentTimeRef.current);
        };
    }, []);

    return (
        <section ref={sectionRef} className="flex flex-col snap-end md:snap-center w-full min-h-landing-panel justify-center mt-32 px-6 md:px-8">
            <div className="flex flex-row w-full pt-36 md:pt-20 pl-0 md:pl-48 justify-center md:justify-start">
                <animated.h1
                    className="font-bold text-4xl md:text-6xl transform-gpu transition-opacity ease-in"
                    style={headingSpringStyles}>
                    {heading}
                </animated.h1>
            </div>
            <div className="flex flex-row w-full justify-center md:justify-end pt-16 pr-0 md:pr-16">
                <article className="flex flex-col w-full sm:w-3/4 md:w-1/2 min-h-full justify-end">
                    <animated.div
                        className="text-center transition-opacity transform-gpu ease-in"
                        style={contentSpringStyles}>
                        {children}
                    </animated.div>
                </article>
            </div>
        </section>
    );
}
