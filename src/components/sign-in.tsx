'use client';

import { useAuth } from './auth-provider';
import { Button } from './ui/button';
import { Chrome } from 'lucide-react';

export function SignIn() {
  const { signIn } = useAuth();

  return (
    <Button onClick={signIn} className="w-full">
      <Chrome className="mr-2 h-4 w-4" />
      Sign in with Google
    </Button>
  );
}
