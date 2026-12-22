export default function About() {
    return (
        <section
            id='about'
            className='space-y-4 text-sm leading-relaxed scroll-mt-20 motion-safe:animate-reveal [--reveal-delay:100ms]'>
            <p>
                Hi there! I&apos;m a{' '}
                <strong className='font-semibold text-foreground'>software engineer</strong> with{' '}
                <strong className='font-semibold text-foreground'>6+ years</strong> of experience
                building and running production web systems, from the database and API to the
                frontend, CI/CD, and the server it runs on. I started with{' '}
                <span className='font-medium text-foreground'>PHP/Laravel</span>, moved to{' '}
                <span className='font-medium text-foreground'>Go</span> in 2026, and have used{' '}
                <span className='font-medium text-foreground'>Java (Spring Boot)</span> and{' '}
                <span className='font-medium text-foreground'>React</span> on freelance projects.
            </p>
            <p>
                I&apos;m the sole engineer for a regional hospital&apos;s applications and servers:
                a <span className='font-medium text-foreground'>Go/React internal platform</span>{' '}
                integrated with BPJS APIs, running on a{' '}
                <span className='font-medium text-foreground'>Proxmox VE cluster</span> I
                consolidated from single-purpose servers.
            </p>
            <p>
                In the Go backend I use layered architecture, feature-based modules, interface-based
                dependency inversion, and the transactional outbox pattern.
            </p>
        </section>
    );
}
