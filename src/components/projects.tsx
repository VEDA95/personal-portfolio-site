import { useRef, useCallback, useEffect } from 'react';
import { animated, useSpring } from '@react-spring/web';
import { ProjectItem } from './landing/projects';
import type { ReactElement, FC, RefObject } from 'react';
import type { ProjectCard } from '../data/cards';
import useInView from '../hooks/useInView';

export interface ProjectsListProps {
    data: Array<ProjectCard>;
}

export default function ProjectsList({ data }: ProjectsListProps): ReactElement<any> {
    const springTimerRef: RefObject<any> = useRef(null);
    const [springStyles, springApi] = useSpring({
        opacity: 0,
        translateY: '2.5rem',
        duration: 3000
    }, []);
    const handleEnter = useCallback(() => {
        springTimerRef.current = setTimeout(() => {
            springApi.start({
                opacity: 100,
                translateY: '0'
            });
        }, 500);
    }, []);
    const inViewRef = useInView<HTMLDivElement>(handleEnter);

    useEffect(() => {
        return () => {
            if(springTimerRef.current != null) clearTimeout(springTimerRef.current);
        };
    }, []);

    return (
        <div ref={inViewRef} className="flex flex-col w-full py-20 items-center">
            <animated.ul
                className="grid gap-4 w-3/4 transition-opacity transform-gpu auto-rows-[25rem] grid-cols-[repeat(1,_17.5rem)] sm:grid-cols-[repeat(2,_50%)] md:grid-cols-[repeat(auto-fill,_18.75rem)] justify-center"
                style={springStyles}>
                {data.map((item: ProjectCard, index: number): ReactElement<FC> => {
                    return (
                        <ProjectItem key={`project-panel-${index + 1}`} heading={item.name} slug={item.slug} imageUrl={item.imageUrl}>
                            <p className="line-clamp-3 text-center">{item.shortDescription}</p>
                        </ProjectItem>
                    );
                })}
            </animated.ul>
        </div>
    );
}