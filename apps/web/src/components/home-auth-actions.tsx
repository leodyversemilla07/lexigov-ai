'use client';

import { Button } from '@lexigov/ui/components/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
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
          <Button variant='ghost' nativeButton={false} render={<Link href='/sign-in' />}>
            Sign In
          </Button>
          <Button nativeButton={false} render={<Link href='/sign-up' />}>
            Get Started
          </Button>
        </>
      }
      signedIn={
        <Button nativeButton={false} render={<Link href='/dashboard' />}>
          Dashboard
        </Button>
      }
    />
  );
}

export function HomeHeroActions() {
  return (
    <AuthAwareActions
      signedOut={
        <>
          <Button size='lg' nativeButton={false} render={<Link href='/sign-up' />}>
            Start Drafting
            <ArrowRight className='w-5 h-5 ml-2' />
          </Button>
          <Button size='lg' variant='outline' nativeButton={false} render={<Link href='/sign-in' />}>
            Sign In
          </Button>
        </>
      }
      signedIn={
        <Button size='lg' nativeButton={false} render={<Link href='/dashboard' />}>
          Go to Dashboard
          <ArrowRight className='w-5 h-5 ml-2' />
        </Button>
      }
    />
  );
}

export function HomeCtaActions() {
  return (
    <AuthAwareActions
      signedOut={
        <Button size='lg' variant='secondary' nativeButton={false} render={<Link href='/sign-up' />}>
          Get Started Free
          <ArrowRight className='w-5 h-5 ml-2' />
        </Button>
      }
      signedIn={
        <Button size='lg' variant='secondary' nativeButton={false} render={<Link href='/dashboard' />}>
          Go to Dashboard
          <ArrowRight className='w-5 h-5 ml-2' />
        </Button>
      }
    />
  );
}
