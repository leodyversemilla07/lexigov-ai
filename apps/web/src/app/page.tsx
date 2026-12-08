import { Badge } from '@lexigov/ui/components/badge';
import { ArrowDown, FileDown, FilePenLine, Landmark, ListChecks } from 'lucide-react';
import Link from 'next/link';
import { ButtonLink } from '@/components/ButtonLink';
import { HomeCtaActions, HomeHeroActions, HomeNavActions } from '@/components/home-auth-actions';
import { OrdinanceExample, OrdinancePreview } from './_components/OrdinanceSample';
import styles from './home.module.css';

const workflow = [
  {
    icon: FilePenLine,
    title: 'Draft',
    description: 'Choose a template or describe your proposal to create a structured, editable ordinance draft.',
  },
  {
    icon: ListChecks,
    title: 'Review',
    description:
      'Run advisory RA 7160 checks, compare draft versions, and resolve questions before forwarding the draft.',
  },
  {
    icon: FileDown,
    title: 'Export',
    description: 'Export your draft to Word, PDF, Markdown, or plain text for circulation and filing.',
  },
];

export default function Home() {
  return (
    <div className={styles.landing}>
      <a
        href='#main-content'
        className='sr-only rounded-md bg-background p-3 text-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3'
      >
        Skip to main content
      </a>
      <header className='border-b bg-background'>
        <nav
          aria-label='Main navigation'
          className='mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3 sm:px-8'
        >
          <HomeBrand />
          <div className='hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex'>
            <a href='#workflow' className='rounded-sm transition-colors hover:text-foreground'>
              How it works
            </a>
            <a href='#sample-ordinance' className='rounded-sm transition-colors hover:text-foreground'>
              Sample ordinance
            </a>
          </div>
          <div className='flex shrink-0 items-center gap-2'>
            <HomeNavActions />
          </div>
        </nav>
      </header>
      <main id='main-content' tabIndex={-1}>
        <section aria-labelledby='hero-heading' className={styles.hero}>
          <div className='mx-auto grid max-w-7xl items-center gap-10 px-5 pt-14 pb-12 sm:px-8 sm:pt-20 sm:pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12 lg:py-24'>
            <div className='flex min-w-0 flex-col items-start gap-5'>
              <Badge variant='outline'>For Philippine local governments</Badge>
              <h1
                id='hero-heading'
                className='max-w-xl text-[clamp(2.25rem,5.2vw,4.35rem)] leading-[1.05] font-semibold tracking-[-0.05em] text-balance'
              >
                Draft local ordinances with a <span className='text-(--landing-accent)'>clearer path to review.</span>
              </h1>
              <p className='max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg'>
                Start from a template or describe your proposal. LexiGov helps Philippine LGU teams draft, review, and
                export ordinances with advisory checks against RA 7160.
              </p>
              <div className='mt-1 flex w-full flex-col flex-wrap gap-3 sm:w-auto sm:flex-row sm:items-center'>
                <HomeHeroActions />
                <ButtonLink href='#sample-ordinance' size='lg' variant='outline'>
                  View sample ordinance
                  <ArrowDown aria-hidden='true' data-icon='inline-end' />
                </ButtonLink>
              </div>
            </div>
            <OrdinancePreview />
          </div>
        </section>
        <section
          id='workflow'
          aria-labelledby='workflow-heading'
          className='mx-auto flex max-w-7xl scroll-mt-8 flex-col gap-8 px-5 py-14 sm:px-8 sm:py-20'
        >
          <div className='flex max-w-2xl flex-col items-start gap-3'>
            <Badge variant='outline'>The drafting workflow</Badge>
            <h2 id='workflow-heading' className='text-3xl font-semibold tracking-tight sm:text-4xl'>
              From a proposal to a draft you can circulate
            </h2>
          </div>
          <ol className='grid divide-y border-y md:grid-cols-3 md:divide-x md:divide-y-0'>
            {workflow.map(({ icon: Icon, title, description }, index) => (
              <li key={title} className='flex flex-col gap-3 py-5 md:px-6 md:py-6 md:first:pl-0 md:last:pr-0'>
                <div className='flex items-center gap-3'>
                  <span className='grid size-10 shrink-0 place-items-center rounded-lg bg-(--landing-accent-soft) text-(--landing-accent)'>
                    <Icon aria-hidden='true' className='size-5' />
                  </span>
                  <p className='font-mono text-xs tracking-wider text-muted-foreground uppercase'>Step 0{index + 1}</p>
                </div>
                <h3 className='text-lg font-semibold'>{title}</h3>
                <p className='max-w-sm text-sm leading-relaxed text-muted-foreground'>{description}</p>
              </li>
            ))}
          </ol>
        </section>
        <OrdinanceExample />
        <section aria-labelledby='cta-heading' className='bg-(--landing-night) text-(--landing-on-night)'>
          <div className='mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-12 sm:px-8 sm:py-16 md:flex-row md:items-center'>
            <div className='flex max-w-xl flex-col gap-2'>
              <h2 id='cta-heading' className='text-2xl font-semibold tracking-tight sm:text-3xl'>
                Ready to start your first draft?
              </h2>
              <p className='text-sm leading-relaxed text-(--landing-on-night)/80'>
                Bring a proposal or pick a template. Your team stays in control of every edit and review decision.
              </p>
            </div>
            <HomeCtaActions />
          </div>
        </section>
      </main>
      <footer className='mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8'>
        <HomeBrand />
        <p className='text-sm text-muted-foreground'>Ordinance drafting for Philippine local governments</p>
      </footer>
    </div>
  );
}

function HomeBrand() {
  return (
    <Link
      href='/'
      className='inline-flex shrink-0 items-center gap-2.5 self-start rounded-lg font-semibold sm:self-center'
    >
      <span className='grid size-9 place-items-center rounded-lg bg-(--landing-night) text-(--landing-on-night)'>
        <Landmark aria-hidden='true' className='size-5' />
      </span>
      <span>LexiGov AI</span>
    </Link>
  );
}
