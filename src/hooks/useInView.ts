import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

/**
 * Calls `onEnter` every time the referenced element scrolls into view.
 * Replaces react-waypoint's `<Waypoint onEnter>`; react-waypoint doesn't support React 19.
 */
export default function useInView<T extends Element = HTMLElement>(
    onEnter: () => void,
    options: IntersectionObserverInit = {}
): RefObject<T | null> {
    const ref = useRef<T | null>(null);
    const onEnterRef = useRef(onEnter);
    const { root = null, rootMargin = '0px', threshold = 0 } = options;

    useEffect(() => {
        onEnterRef.current = onEnter;
    }, [onEnter]);

    useEffect(() => {
        const element = ref.current;
        if(element == null) return;

        if(typeof IntersectionObserver === 'undefined') {
            onEnterRef.current();
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            for(const entry of entries) {
                if(entry.isIntersecting) onEnterRef.current();
            }
        }, { root, rootMargin, threshold });

        observer.observe(element);

        return () => observer.disconnect();
    }, [root, rootMargin, threshold]);

    return ref;
}
