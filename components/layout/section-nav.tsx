'use client';

import { IconArrowUpRight } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

const sections = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'project', label: 'Projects' },
];

const itemClass =
    'group flex items-center gap-3 w-fit hover:text-foreground transition-colors aria-[current=true]:text-foreground';

const lineClass =
    'h-px w-6 bg-muted-foreground/40 transition-all duration-300 motion-reduce:transition-none group-hover:w-12 group-hover:bg-foreground group-aria-[current=true]:w-12 group-aria-[current=true]:bg-primary';

export default function SectionNav() {
    const [active, setActive] = useState(sections[0].id);

    useEffect(() => {
        let frame = 0;

        const update = () => {
            frame = 0;
            const threshold = window.innerHeight * 0.3;
            const atBottom =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 2;

            let current = sections[0].id;
            for (const { id } of sections) {
                const top = document.getElementById(id)?.getBoundingClientRect().top;
                if (top !== undefined && top <= threshold) current = id;
            }

            setActive(atBottom ? sections[sections.length - 1].id : current);
        };

        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        schedule();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };
    }, []);

    return (
        <nav className='hidden md:flex flex-col gap-3 font-mono text-xs text-muted-foreground pt-2'>
            {sections.map(({ id, label }, index) => (
                <a
                    key={id}
                    href={`#${id}`}
                    aria-current={active === id ? 'true' : undefined}
                    className={itemClass}>
                    <span className='text-primary font-semibold'>
                        {String(index + 1).padStart(2, '0')}.
                    </span>
                    <span className={lineClass} />
                    <span className='tracking-wider uppercase'>{label}</span>
                </a>
            ))}
            <a
                href='https://www.scopus.com/authid/detail.uri?authorId=57223429913'
                target='_blank'
                rel='noopener noreferrer'
                className={itemClass}>
                <span className='text-primary font-semibold'>04.</span>
                <span className={lineClass} />
                <span className='tracking-wider uppercase'>Journal</span>
                <IconArrowUpRight size={14} aria-hidden className='-ml-1' />
            </a>
        </nav>
    );
}
