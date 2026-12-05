import { Badge } from '@/components/ui/badge';
import { experiences } from '@/data/experience';

export default function Experience() {
    return (
        <section
            id='experience'
            className='scroll-mt-20 motion-safe:animate-reveal [--reveal-delay:200ms]'>
            <h2 className='scroll-m-20 border-b pb-2 text-2xl font-semibold tracking-tight text-foreground first:mt-0'>
                Experience
            </h2>

            <div className='space-y-6'>
                {experiences.map((exp, index) => (
                    <div key={index} className='py-4 space-y-2'>
                        <div className='text-xs font-mono font-medium uppercase text-muted-foreground'>
                            {exp.year}
                        </div>

                        <h3 className='font-semibold text-foreground'>
                            {exp.role} · {exp.company}{' '}
                            <Badge variant='outline' className='ml-1 align-middle'>
                                {exp.status}
                            </Badge>
                        </h3>

                        <ul className='list-disc text-sm ml-4 space-y-1'>
                            {exp.tasks.map((task) => (
                                <li key={task}>{task}</li>
                            ))}
                        </ul>

                        <div className='flex flex-wrap gap-1.5 pt-2'>
                            {exp.technologies.map((tech) => (
                                <Badge variant='tech' key={tech}>
                                    {tech}
                                </Badge>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
