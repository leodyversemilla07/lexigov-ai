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
            Sign In
          </ButtonLink>
          <ButtonLink href='/sign-up'>Get Started</ButtonLink>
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
        <>
          <ButtonLink size='lg' href='/sign-up'>
            Start Drafting
            <ArrowRight className='w-5 h-5 ml-2' />
          </ButtonLink>
          <ButtonLink size='lg' variant='outline' href='/sign-in'>
            Sign In
          </ButtonLink>
        </>
      }
      signedIn={
        <ButtonLink size='lg' href='/dashboard'>
          Go to Dashboard
          <ArrowRight className='w-5 h-5 ml-2' />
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
          Get Started Free
          <ArrowRight className='w-5 h-5 ml-2' />
        </ButtonLink>
      }
      signedIn={
        <ButtonLink size='lg' variant='secondary' href='/dashboard'>
          Go to Dashboard
          <ArrowRight className='w-5 h-5 ml-2' />
        </ButtonLink>
      }
    />
  );
}
