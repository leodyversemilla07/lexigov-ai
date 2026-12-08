'use client';

import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ButtonLink';
import { useSession } from '@/lib/auth-client';

function AuthAwareActions({ signedOut, signedIn }: { signedOut: React.ReactNode; signedIn: React.ReactNode }) {
  const { data: session } = useSession();
  return <>{session ? signedIn : signedOut}</>;
}

export function HomeNavActions() {
  return (
    <AuthAwareActions
      signedOut={
        <>
          <ButtonLink variant='ghost' href='/sign-in'>
            Sign in
          </ButtonLink>
          <ButtonLink href='/sign-up' className='hidden sm:inline-flex'>
            Get started
          </ButtonLink>
        </>
      }
      signedIn={<ButtonLink href='/dashboard'>Dashboard</ButtonLink>}
    />
  );
}

export function HomeHeroActions() {
  return (
    <AuthAwareActions
      signedOut={
        <ButtonLink size='lg' href='/sign-up'>
          Start drafting
          <ArrowRight aria-hidden='true' data-icon='inline-end' />
        </ButtonLink>
      }
      signedIn={
        <ButtonLink size='lg' href='/dashboard'>
          Go to dashboard
          <ArrowRight aria-hidden='true' data-icon='inline-end' />
        </ButtonLink>
      }
    />
  );
}

export function HomeCtaActions() {
  return (
    <AuthAwareActions
      signedOut={
        <ButtonLink size='lg' variant='secondary' href='/sign-up'>
          Create an account
          <ArrowRight aria-hidden='true' data-icon='inline-end' />
        </ButtonLink>
      }
      signedIn={
        <ButtonLink size='lg' variant='secondary' href='/dashboard'>
          Go to dashboard
          <ArrowRight aria-hidden='true' data-icon='inline-end' />
        </ButtonLink>
      }
    />
  );
}
