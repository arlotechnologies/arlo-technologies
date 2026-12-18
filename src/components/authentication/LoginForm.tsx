'use client';

import {
  ARLO_PASSWORD_RESET_URL,
  isArloConfigured,
  persistSessionOnServer,
  signInWithEmail,
  startOAuthFlow,
  verifyMfaTotp,
} from '@/lib/arlo';
import googleImage from '@public/images/icons/google.svg';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { safeAuthNext } from '@/lib/auth-local-path';
import { EMAIL_RE, EyeIcon, Field, LockIcon, MailIcon, inputClass } from './SignupForm';

const LoginForm = () => {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeAuthNext(params.get('next'));

  const [values, setValues] = useState({ email: '', password: '' });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [mfaChallengeToken, setMfaChallengeToken] = useState<string | null>(null);
  const [mfaCode, setMfaCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [error, setError] = useState(params.get('error') ? 'Sign-in failed. Please try again.' : '');

  const errors = {
    email: EMAIL_RE.test(values.email.trim()) ? '' : 'Enter a valid email address.',
    password: values.password ? '' : 'Enter your password.',
  };
  const shown = (key: keyof typeof errors) => (touched[key] ? errors[key] : '');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) {
      return;
    }
    setError('');
    setTouched({ email: true, password: true });
    if (Object.values(errors).some(Boolean)) {
      return;
    }
    if (!isArloConfigured) {
      setError('Sign-in is not configured yet.');
      return;
    }

    setBusy(true);
    try {
      const session = await signInWithEmail(values.email.trim(), values.password);
      if (session.mfa_required && session.challenge_token) {
        setMfaChallengeToken(session.challenge_token);
        setBusy(false);
        return;
      }
      await persistSessionOnServer(session);
      router.replace(next);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed. Please try again.');
      setBusy(false);
    }
  };

  const onMfaSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy || !mfaChallengeToken) {
      return;
    }
    const trimmed = mfaCode.trim();
    if (trimmed.length !== 6) {
      setError('Enter the 6-digit authentication code.');
      return;
    }
    setError('');
    setBusy(true);
    try {
      const session = await verifyMfaTotp(mfaChallengeToken, trimmed);
      await persistSessionOnServer(session);
      router.replace(next);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid authentication code.');
      setBusy(false);
    }
  };

  const signInWithGoogle = async () => {
    if (!isArloConfigured) {
      setError('Sign-in is not configured yet.');
      return;
    }
    setGoogleBusy(true);
    setError('');
    try {
      await startOAuthFlow('google', next);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not start Google sign-in.');
      setGoogleBusy(false);
    }
  };

  if (mfaChallengeToken) {
    return (
      <div className="w-full max-w-[440px]">
        <h1 className="text-[32px] leading-tight font-semibold tracking-tight text-slate-900 sm:text-4xl">Two-factor verification</h1>
        <p className="mt-2 text-[15px] text-slate-500">Enter the 6-digit code from your authenticator app to finish signing in.</p>

        <form onSubmit={onMfaSubmit} noValidate aria-busy={busy} className="mt-8 space-y-4">
          <Field id="mfa-code" label="Authentication code" icon={<LockIcon />}>
            <input
              id="mfa-code"
              name="code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="123456"
              value={mfaCode}
              onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              className={inputClass}
            />
          </Field>

          {error && (
            <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="from-primary-600 to-primary-800 hover:from-primary-500 hover:to-primary-700 focus-visible:ring-primary-500/30 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-b text-[15px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(8,79,194,0.7)] transition-all duration-200 hover:-translate-y-px focus-visible:ring-4 focus-visible:outline-none active:translate-y-0 disabled:translate-y-0 disabled:opacity-70">
            {busy && <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />}
            {busy ? 'Verifying…' : 'Verify code'}
          </button>

          <button
            type="button"
            onClick={() => {
              setMfaChallengeToken(null);
              setMfaCode('');
              setError('');
            }}
            className="w-full text-center text-sm font-medium text-slate-500 hover:text-slate-800">
            Back to sign in
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[440px]">
      <h1 className="text-[32px] leading-tight font-semibold tracking-tight text-slate-900 sm:text-4xl">Welcome back</h1>
      <p className="mt-2 text-[15px] text-slate-500">Sign in to your Arlo Technologies account to continue.</p>

      <button
        type="button"
        onClick={signInWithGoogle}
        disabled={googleBusy}
        className="focus-visible:ring-primary-500/20 mt-8 flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white text-[15px] font-medium text-slate-800 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md focus-visible:ring-4 focus-visible:outline-none disabled:opacity-60">
        <Image src={googleImage} alt="" className="size-5" />
        {googleBusy ? 'Redirecting…' : 'Continue with Google'}
      </button>

      <div className="my-6 flex items-center gap-4" role="separator">
        <span className="h-px flex-1 bg-slate-200" />
        <span className="text-[11px] font-medium tracking-[0.14em] text-slate-400">OR CONTINUE WITH EMAIL</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <form onSubmit={onSubmit} noValidate aria-busy={busy} className="space-y-4">
        <Field id="email" label="Email address" icon={<MailIcon />} error={shown('email')}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            aria-invalid={!!shown('email')}
            aria-describedby={shown('email') ? 'email-error' : undefined}
            className={inputClass}
          />
        </Field>

        <Field
          id="password"
          label="Password"
          icon={<LockIcon />}
          error={shown('password')}
          trailing={
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              className="hover:text-primary-600 focus-visible:ring-primary-500/40 absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1.5 text-slate-400 transition-colors focus-visible:ring-2 focus-visible:outline-none">
              <EyeIcon off={showPassword} />
            </button>
          }>
          <input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="Your password"
            value={values.password}
            onChange={(e) => setValues((v) => ({ ...v, password: e.target.value }))}
            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
            aria-invalid={!!shown('password')}
            aria-describedby={shown('password') ? 'password-error' : undefined}
            className={`${inputClass} pr-12`}
          />
        </Field>

        <div className="flex justify-end">
          <a
            href={ARLO_PASSWORD_RESET_URL ?? '/contact-us#contact-form'}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:text-primary-700 text-sm font-medium underline-offset-2 hover:underline">
            {ARLO_PASSWORD_RESET_URL ? 'Forgot password?' : 'Get account help'}
          </a>
        </div>

        {error && (
          <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="from-primary-600 to-primary-800 hover:from-primary-500 hover:to-primary-700 focus-visible:ring-primary-500/30 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-b text-[15px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(8,79,194,0.7)] transition-all duration-200 hover:-translate-y-px focus-visible:ring-4 focus-visible:outline-none active:translate-y-0 disabled:translate-y-0 disabled:opacity-70">
          {busy && <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />}
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        New to Arlo Technologies?{' '}
        <Link href="/signup" className="text-primary-600 hover:text-primary-700 font-semibold underline-offset-2 hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
};

export default LoginForm;
