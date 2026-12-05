export default function About() {
    return (
        <section
            id='about'
            className='space-y-4 text-sm leading-relaxed scroll-mt-20 motion-safe:animate-reveal [--reveal-delay:100ms]'>
            <p>
                Hi there! I&apos;m a{' '}
                <strong className='font-semibold text-foreground'>Fullstack Engineer</strong> with a
                backend focus and <strong className='font-semibold text-foreground'>6+ years</strong>{' '}
                of experience building and running production web systems. My core stack is{' '}
                <span className='font-medium text-foreground'>Go</span> and{' '}
                <span className='font-medium text-foreground'>Java (Spring Boot)</span> on the backend,
                with <span className='font-medium text-foreground'>React</span> and{' '}
                <span className='font-medium text-foreground'>TypeScript</span> on the frontend.
            </p>
            <p>
                I&apos;m currently the sole engineer for a regional hospital&apos;s applications and
                servers: a{' '}
                <span className='font-medium text-foreground'>Go/React internal platform</span>{' '}
                integrated with BPJS APIs, running on a{' '}
                <span className='font-medium text-foreground'>Proxmox VE cluster</span> I consolidated
                from single-purpose servers. My recent freelance work has been in{' '}
                <span className='font-medium text-foreground'>Java (Spring Boot 3)</span> and{' '}
                <span className='font-medium text-foreground'>React</span>.
            </p>
            <p>
                I&apos;m used to owning a system{' '}
                <span className='font-medium text-foreground'>
                    end to end — database schema, API, frontend, CI/CD, and the server it runs on
                </span>
                . On the backend I lean on layered architecture, feature-based modules,
                interface-based dependency inversion, and the transactional outbox pattern.
            </p>
        </section>
    );
}
