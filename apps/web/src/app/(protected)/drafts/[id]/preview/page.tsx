'use client';

import { cn, extractDraftBody, extractDraftSections, normalizeDraftContent } from '@lexigov/shared';
import { Badge } from '@lexigov/ui/components/badge';
import { Button } from '@lexigov/ui/components/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@lexigov/ui/components/card';
import { Skeleton } from '@lexigov/ui/components/skeleton';
import { ArrowLeft, Download, FileText } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useApiQuery } from '@/lib/api-hooks';

const statusClasses: Record<string, string> = {
  DRAFT: 'border-amber-200 bg-amber-50 text-amber-800',
  DRAFTING: 'border-amber-200 bg-amber-50 text-amber-800',
  FIRST_READING: 'border-blue-200 bg-blue-50 text-blue-800',
  COMMITTEE_REVIEW: 'border-indigo-200 bg-indigo-50 text-indigo-800',
  SECOND_READING: 'border-violet-200 bg-violet-50 text-violet-800',
  THIRD_READING: 'border-purple-200 bg-purple-50 text-purple-800',
  TRANSMITTED_TO_LCE: 'border-orange-200 bg-orange-50 text-orange-800',
  ENACTED: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  VETOED: 'border-rose-200 bg-rose-50 text-rose-800',
  LAPSED_INTO_LAW: 'border-slate-200 bg-slate-100 text-slate-700',
  REVIEW: 'border-sky-200 bg-sky-50 text-sky-800',
  FINAL: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  ARCHIVED: 'border-slate-200 bg-slate-100 text-slate-700',
};

type ContentBlock =
  | {
      type: 'paragraph';
      text: string;
    }
  | {
      type: 'clauses';
      items: Array<{
        marker: string;
        text: string;
      }>;
    };

interface DraftResponse {
  id: string;
  title: string;
  documentType: string;
  jurisdiction: string;
  jurisdictionName: string;
  content: unknown;
  status: string;
  version: number;
  updatedAt: string;
}

function normalizeWhitespace(text: string) {
  return text.replace(/\s+/g, ' ').trim();
}

function extractClauseItems(text: string) {
  const normalized = normalizeWhitespace(text);
  const clauseRegex =
    /(?:^|[.;:])\s*(\(?[a-z]\)|[a-z]\)|\(?\d+\)|\d+\.)\s+([\s\S]*?)(?=(?:[.;:]\s+(?:\(?[a-z]\)|[a-z]\)|\(?\d+\)|\d+\.)\s+)|$)/gi;
  const matches = Array.from(normalized.matchAll(clauseRegex));

  if (matches.length < 2) {
    return [];
  }

  return matches.map((match) => ({
    marker: match[1].replace(/[()]/g, '').replace(/\.$/, '').toLowerCase(),
    text: match[2].trim(),
  }));
}

function renderParagraphs(text: string) {
  return text
    .split(/\n{2,}/)
    .map((paragraph) => normalizeWhitespace(paragraph))
    .filter(Boolean);
}

function getContentBlocks(text: string): ContentBlock[] {
  return text
    .split(/\n{2,}/)
    .map((paragraph) => normalizeWhitespace(paragraph))
    .filter(Boolean)
    .map((paragraph) => {
      const items = extractClauseItems(paragraph);
      if (items.length > 0) {
        return {
          type: 'clauses' as const,
          items,
        };
      }

      return {
        type: 'paragraph' as const,
        text: paragraph,
      };
    });
}

function isLetterMarker(marker: string) {
  return /^[a-z]+$/i.test(marker);
}

function SectionBody({ text }: { text: string }) {
  const blocks = getContentBlocks(text);

  return (
    <div className='space-y-4'>
      {blocks.map((block) => {
        if (block.type === 'clauses') {
          return (
            <div
              key={`clauses-${block.items.map((item) => `${item.marker}:${item.text}`).join('|')}`}
              className='space-y-3'
            >
              {block.items.map((item) => (
                <div
                  key={`${item.marker}-${item.text}`}
                  className={cn(
                    'grid gap-3 text-base leading-8 text-foreground/90',
                    isLetterMarker(item.marker)
                      ? 'ml-6 grid-cols-[2rem_minmax(0,1fr)]'
                      : 'grid-cols-[2.5rem_minmax(0,1fr)]',
                  )}
                >
                  <div className='font-medium text-muted-foreground'>{item.marker})</div>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          );
        }

        return (
          <p key={`paragraph-${block.text}`} className='text-base leading-8 text-foreground/90'>
            {block.text}
          </p>
        );
      })}
    </div>
  );
}

export default function DraftPreviewPage() {
  const params = useParams();
  const draftId = params.id as string;
  const { data: draft, isLoading } = useApiQuery<DraftResponse>(`/drafts/${draftId}`);

  if (isLoading) {
    return (
      <div className='space-y-6'>
        <Skeleton className='h-12 w-64' />
        <Skeleton className='h-32' />
        <Skeleton className='h-[720px]' />
      </div>
    );
  }

  if (!draft) {
    return (
      <div className='space-y-6'>
        <div className='flex items-center gap-4'>
          <Button
            variant='ghost'
            size='icon'
            nativeButton={false}
            render={<Link href='/drafts' />}
            aria-label='Back to drafts'
          >
            <ArrowLeft className='h-4 w-4' />
          </Button>
          <h1 className='text-3xl font-bold tracking-tight'>Draft Not Found</h1>
        </div>
        <Card>
          <CardContent className='py-12 text-center'>
            <p className='text-muted-foreground'>This draft does not exist or you do not have access.</p>
            <Button className='mt-4' nativeButton={false} render={<Link href='/drafts' />}>
              Back to Drafts
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const normalizedContent = normalizeDraftContent(draft.content);
  const sections =
    normalizedContent.sections.length > 0 ? normalizedContent.sections : extractDraftSections(draft.content);
  const body = extractDraftBody(draft.content);
  const introParagraphs = sections.length > 0 ? [] : renderParagraphs(body);

  return (
    <div className='mx-auto max-w-5xl space-y-6'>
      <div className='flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between'>
        <div className='space-y-3'>
          <div className='flex flex-wrap items-center gap-2'>
            <Button
              variant='ghost'
              size='sm'
              className='-ml-3'
              nativeButton={false}
              render={<Link href={`/drafts/${draftId}`} />}
            >
              <ArrowLeft className='mr-2 h-4 w-4' />
              Back to editor
            </Button>
            <Badge className={cn('border px-3 py-1', statusClasses[draft.status] ?? statusClasses.DRAFT)}>
              {draft.status}
            </Badge>
            <Badge variant='outline'>v{draft.version}</Badge>
            <Badge variant='outline'>{draft.documentType}</Badge>
          </div>
          <div>
            <h1 className='text-3xl font-bold tracking-tight'>{draft.title}</h1>
            <p className='mt-2 text-muted-foreground'>Clean reading view for {draft.jurisdictionName}.</p>
          </div>
        </div>

        <div className='flex flex-wrap items-center gap-2'>
          <Button variant='outline' nativeButton={false} render={<Link href={`/export?draft=${draftId}`} />}>
            <Download className='mr-2 h-4 w-4' />
            Export
          </Button>
          <Button variant='outline' nativeButton={false} render={<Link href={`/drafts/${draftId}`} />}>
            <FileText className='mr-2 h-4 w-4' />
            Edit Draft
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Draft Summary</CardTitle>
          <CardDescription>Reference details for review and circulation.</CardDescription>
        </CardHeader>
        <CardContent className='grid gap-4 md:grid-cols-4'>
          <div>
            <div className='text-sm text-muted-foreground'>Jurisdiction</div>
            <div className='mt-1 font-medium'>{draft.jurisdictionName}</div>
          </div>
          <div>
            <div className='text-sm text-muted-foreground'>Level</div>
            <div className='mt-1 font-medium capitalize'>{draft.jurisdiction}</div>
          </div>
          <div>
            <div className='text-sm text-muted-foreground'>Updated</div>
            <div className='mt-1 font-medium'>{new Date(draft.updatedAt).toLocaleString()}</div>
          </div>
          <div>
            <div className='text-sm text-muted-foreground'>Sections</div>
            <div className='mt-1 font-medium'>{sections.length || renderParagraphs(body).length}</div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className='px-6 py-10 sm:px-10 lg:px-14'>
          <article className='space-y-10'>
            <header className='space-y-4 border-b pb-8 text-center'>
              <div className='text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground'>
                {draft.documentType}
              </div>
              <h2 className='text-3xl font-bold leading-tight'>{draft.title}</h2>
              <div className='space-y-1 text-sm text-muted-foreground'>
                <div>{draft.jurisdictionName}</div>
                <div>Last updated {new Date(draft.updatedAt).toLocaleDateString()}</div>
              </div>
              {normalizedContent.summary ? (
                <p className='mx-auto max-w-3xl text-base leading-7 text-foreground/80'>{normalizedContent.summary}</p>
              ) : null}
            </header>

            {sections.length > 0 ? (
              <div className='space-y-10'>
                {sections.map((section, index) => (
                  <section key={section.id} className='space-y-4'>
                    <div className='space-y-2'>
                      <div className='text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground'>
                        Section {index + 1}
                      </div>
                      <h3 className='text-xl font-semibold leading-tight'>{section.heading}</h3>
                    </div>
                    <SectionBody text={section.body} />
                  </section>
                ))}
              </div>
            ) : introParagraphs.length > 0 ? (
              <div className='space-y-5'>
                {introParagraphs.map((paragraph) => (
                  <p key={paragraph} className='text-base leading-8 text-foreground/90'>
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : (
              <div className='rounded-lg border border-dashed p-8 text-center text-muted-foreground'>
                This draft does not have content yet.
              </div>
            )}
          </article>
        </CardContent>
      </Card>
    </div>
  );
}
