'use client';

import { ARLO_PASSWORD_RESET_URL, clearServerSession } from '@/lib/arlo';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface AccountPanelProps {
  email: string;
  name: string;
  role: string;
}

const AccountPanel = ({ email, name, role }: AccountPanelProps) => {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const signOut = async () => {
    setBusy(true);
    setError('');
    try {
      await clearServerSession();
      router.replace('/login');
      router.refresh();
    } catch {
      setError('Could not sign out. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bg-background-1 dark:bg-background-6 mx-auto max-w-[480px] space-y-8 rounded-[20px] px-8 py-12">
      <div className="space-y-1">
        <h1 className="text-heading-5 font-normal">{name || 'Your account'}</h1>
        <p className="text-tagline-2 text-secondary/70 dark:text-accent/70">{email}</p>
        <span className="badge badge-green !normal-case">{role}</span>
      </div>

      <div className="space-y-3">
        <a
          href={ARLO_PASSWORD_RESET_URL ?? '/contact-us#contact-form'}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-md btn-primary hover:btn-secondary dark:hover:btn-accent block w-full text-center">
          {ARLO_PASSWORD_RESET_URL ? 'Reset password' : 'Get account help'}
        </a>

        {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
        <button
          type="button"
          onClick={signOut}
          disabled={busy}
          className="btn btn-md w-full border-stroke-3 dark:border-stroke-7 border disabled:opacity-60">
          {busy ? 'Signing out…' : 'Sign out'}
        </button>
      </div>
    </div>
  );
};

export default AccountPanel;
