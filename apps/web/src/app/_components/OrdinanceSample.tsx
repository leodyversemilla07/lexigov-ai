import { Badge } from '@lexigov/ui/components/badge';
import { Card, CardContent, CardDescription, CardHeader } from '@lexigov/ui/components/card';
import { FileText, ListChecks } from 'lucide-react';

const sampleTitle = 'Solid Waste Segregation Ordinance';
const scopeTitle = 'Purpose and scope';
const scopeExcerpt =
  'The municipality shall promote waste segregation at source in households, businesses, and public facilities.';

const sampleSections = [
  {
    title: 'Short title',
    text: 'This measure shall be known as the Solid Waste Segregation Ordinance.',
  },
  {
    title: scopeTitle,
    text: `${scopeExcerpt} Waste shall be sorted into biodegradable, recyclable, residual, and special waste categories.`,
  },
  {
    title: 'Implementation',
    text: 'The designated municipal office shall publish collection schedules and sorting guidance. Barangays shall help notify residents and direct questions to the designated office.',
  },
  {
    title: 'Monitoring',
    text: 'The designated office shall prepare a periodic implementation report for the sanggunian, identifying service gaps and recommending improvements.',
  },
];

const reviewNotes = [
  {
    title: 'Confirm the scope',
    text: 'Check which establishments, facilities, and waste streams are covered. Compare the draft with existing local rules and applicable national law.',
  },
  {
    title: 'Name the implementing office',
    text: 'Replace “designated municipal office” with the office responsible for collection guidance and reporting. Confirm the responsibilities with the LGU.',
  },
];

export function OrdinancePreview() {
  return (
    <figure className='min-w-0 overflow-hidden rounded-2xl border bg-card shadow-xl'>
      <figcaption className='flex flex-wrap items-center justify-between gap-2 border-b bg-muted/45 px-4 py-3 sm:px-5'>
        <span className='flex items-center gap-2 text-sm font-semibold'>
          <FileText aria-hidden='true' className='size-4 text-(--landing-accent)' />
          Draft studio preview
        </span>
        <Badge variant='outline'>Illustrative sample</Badge>
      </figcaption>
      <div className='grid gap-3 bg-muted/30 p-3 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] sm:p-4'>
        <div className='flex flex-col gap-3 rounded-xl border bg-card px-4 py-5'>
          <p className='font-mono text-[0.6875rem] font-medium tracking-widest text-muted-foreground uppercase'>
            Working draft · 01
          </p>
          <p className='font-serif text-2xl leading-tight font-semibold'>{sampleTitle}</p>
          <div className='flex flex-col gap-1.5 border-t pt-3'>
            <p className='text-sm font-semibold'>Section 2. {scopeTitle}</p>
            <p className='text-sm leading-relaxed text-muted-foreground'>{scopeExcerpt}</p>
          </div>
        </div>
        <div className='flex flex-col gap-3 rounded-xl border bg-card px-4 py-5'>
          <p className='flex items-center gap-2 text-sm font-semibold'>
            <ListChecks aria-hidden='true' className='size-4 shrink-0 text-(--landing-accent)' />
            Advisory review
          </p>
          <div className='flex flex-col gap-2'>
            {reviewNotes.map(({ title }, index) => (
              <div key={title} className='rounded-lg bg-(--landing-accent-soft) p-2.5 text-(--landing-accent)'>
                <p className='font-mono text-xs'>0{index + 1} / To verify</p>
                <p className='mt-1 text-sm leading-snug font-semibold'>{title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}

export function OrdinanceExample() {
  return (
    <section id='sample-ordinance' aria-labelledby='sample-heading' className='scroll-mt-8 bg-(--landing-surface)'>
      <div className='mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 sm:py-24'>
        <div className='flex max-w-2xl flex-col items-start gap-3'>
          <Badge variant='outline'>Public sample · No account needed</Badge>
          <h2 id='sample-heading' className='text-3xl font-semibold tracking-tight sm:text-4xl'>
            See a draft before you write yours
          </h2>
          <p className='leading-relaxed text-muted-foreground'>
            Read an illustrative ordinance excerpt and see the questions a drafting team might review before advancing
            it.
          </p>
        </div>
        <div className='grid items-start gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]'>
          <article aria-labelledby='sample-document-title' className='rounded-xl border bg-card p-5 shadow-sm sm:p-8'>
            <p className='font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase'>
              Sample ordinance · Excerpt
            </p>
            <h3 id='sample-document-title' className='mt-3 font-serif text-2xl leading-tight font-semibold sm:text-3xl'>
              {sampleTitle}
            </h3>
            <ol className='mt-6 flex flex-col gap-5 border-t pt-5 sm:mt-8 sm:pt-6'>
              {sampleSections.map(({ title, text }, index) => (
                <li key={title}>
                  <h4 className='text-sm font-semibold'>
                    Section {index + 1}. {title}
                  </h4>
                  <p className='mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base'>{text}</p>
                </li>
              ))}
            </ol>
          </article>
          <aside aria-labelledby='sample-review-heading'>
            <Card>
              <CardHeader>
                <h3 id='sample-review-heading' className='flex items-center gap-2'>
                  <ListChecks aria-hidden='true' className='size-5 text-(--landing-accent)' />
                  <span className='text-lg font-semibold'>Example review notes</span>
                </h3>
                <CardDescription>Questions for the drafting team, not a compliance score.</CardDescription>
              </CardHeader>
              <CardContent className='flex flex-col gap-4'>
                <ol className='flex flex-col gap-4'>
                  {reviewNotes.map(({ title, text }) => (
                    <li key={title} className='flex flex-col gap-1.5 border-t pt-4'>
                      <h4 className='text-sm font-semibold'>{title}</h4>
                      <p className='text-sm leading-relaxed text-muted-foreground'>{text}</p>
                    </li>
                  ))}
                </ol>
                <p className='rounded-lg bg-(--landing-accent-soft) p-3 text-sm leading-relaxed text-(--landing-accent)'>
                  This sample is for illustration only. Advisory checks do not certify compliance or replace legal
                  review.
                </p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </section>
  );
}
