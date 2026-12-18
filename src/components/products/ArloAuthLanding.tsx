'use client';

import EditorialArtwork from '@/components/shared/EditorialArtwork';
import RevealAnimation from '@/components/animation/RevealAnimation';
import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { ArloAuthLogo } from './ProductLogos';
import { ProductLegalBar } from './ProductLegalBar';

const URLS = {
  home: 'https://auth.arlotechnologies.in/home',
  onboarding: 'https://auth.arlotechnologies.in/onboarding',
  signIn: 'https://auth.arlotechnologies.in/sign-in',
  dashboard: 'https://auth.arlotechnologies.in/dashboard',
  docs: 'https://auth.arlotechnologies.in/docs',
  security: 'https://auth.arlotechnologies.in/dashboard/security',
  connections: 'https://auth.arlotechnologies.in/dashboard/connections',
  emails: 'https://auth.arlotechnologies.in/dashboard/emails',
} as const;

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
    />
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="size-5 shrink-0" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
    />
  </svg>
);

const coreObjectives = [
  'Simplify authentication integration.',
  'Protect user identities and accounts.',
  'Reduce development time.',
  'Provide customizable authentication experiences.',
  'Centralize security and identity management.',
  'Support scalable applications.',
  'Make authentication accessible to independent developers and growing businesses.',
];

const bentoFeatures = [
  {
    span: 'lg:col-span-6',
    tag: 'Authentication',
    title: 'Email & Password + Email Verification',
    description:
      'Register users with password-policy enforcement, 6-digit email OTP verification, login flows, and password recovery.',
    accent: 'from-indigo-500/10 to-transparent',
    pills: ['Signup & Login', '6-Digit Email OTP', 'Password Recovery'],
  },
  {
    span: 'lg:col-span-6',
    tag: 'OAuth 2.0 + PKCE',
    title: 'Google & GitHub Social Authentication',
    description:
      'Live PKCE S256 OAuth runtimes for Google and GitHub with centralized credential storage and strict redirect allowlisting.',
    accent: 'from-emerald-500/10 to-transparent',
    pills: ['Google OAuth', 'GitHub OAuth', 'PKCE S256'],
  },
  {
    span: 'lg:col-span-4',
    tag: 'MFA & Sessions',
    title: 'TOTP Multi-Factor & Rotating Tokens',
    description:
      'Enforce optional or mandatory 6-digit TOTP MFA (AAL2) alongside single-use refresh token rotation.',
    accent: 'from-indigo-500/10 to-transparent',
    pills: ['TOTP 6-Digit', 'Refresh Rotation'],
  },
  {
    span: 'lg:col-span-4',
    tag: 'Governance',
    title: 'User Management & Security Policies',
    description:
      'Inspect users, configure rate limits, review authentication audit logs, and trigger emergency lockdown when needed.',
    accent: 'from-emerald-500/10 to-transparent',
    pills: ['Rate Limiting', 'Audit Logs', 'Emergency Lockdown'],
  },
  {
    span: 'lg:col-span-4',
    tag: 'Multi-Environment',
    title: 'Workspaces, Projects & Environments',
    description:
      'Isolate Development and Production environments with separate public client IDs, return URLs, and provider settings.',
    accent: 'from-indigo-500/10 to-transparent',
    pills: ['Workspaces', 'Dev & Prod', 'REST APIs'],
  },
];

const studioCapabilities = [
  {
    title: 'Visual Builder',
    description: 'Design authentication emails using a visual editing interface with quick edits and previews.',
  },
  {
    title: 'Template Library',
    description: 'Start from curated designs across SaaS, technology, healthcare, education, e-commerce, and startups.',
  },
  {
    title: 'Brand Customization',
    description: 'Customize colors, images, typography, and copy so every message matches your product.',
  },
  {
    title: 'Responsive Experiences',
    description: 'Preview and refine authentication emails for both desktop and mobile inboxes.',
  },
];

const studioEmailTypes = [
  'Email verification templates',
  'Password reset emails',
  'Sign-in verification emails',
  'Welcome emails',
  'Invitation emails',
  'Security notifications',
  'Draft and published designs',
];

const studioTemplates = [
  {
    id: 'verification',
    label: 'Email Verification',
    subject: 'Verify your email address',
    heading: 'Confirm your Arlo account',
    body: 'Use the 6-digit verification code below to activate your account and continue to your workspace.',
    code: '482 910',
    cta: 'Verify Email',
  },
  {
    id: 'reset',
    label: 'Password Reset',
    subject: 'Reset your password',
    heading: 'Password reset requested',
    body: 'We received a request to reset your password. Enter this verification code to choose a new password.',
    code: '739 204',
    cta: 'Reset Password',
  },
  {
    id: 'welcome',
    label: 'Welcome Email',
    subject: 'Welcome to your workspace',
    heading: 'You are all set to build',
    body: 'Your account is verified and ready. Connect your first application and test authentication in Development.',
    code: null,
    cta: 'Open Dashboard',
  },
];

const apiTabs = [
  {
    id: 'login',
    label: 'Email Login',
    endpoint: 'POST /api/v1/auth/login',
    code: `const ARLO_API = process.env.NEXT_PUBLIC_ARLO_API_URL || "https://auth.arlotechnologies.in";
const CLIENT_ID = process.env.NEXT_PUBLIC_ARLO_CLIENT_ID || "arlo_pub_YOUR_CLIENT_ID";

export async function signInWithEmail(email: string, password: string) {
  const res = await fetch(\`\${ARLO_API}/api/v1/auth/login\`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ client_id: CLIENT_ID, email, password }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json(); // { access_token, refresh_token, user } or MFA challenge
}`,
  },
  {
    id: 'signup',
    label: 'Signup & OTP',
    endpoint: 'POST /api/v1/auth/signup',
    code: `await fetch(\`\${ARLO_API}/api/v1/auth/signup\`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    client_id: CLIENT_ID,
    email: "user@company.com",
    password: "a-strong-unique-password",
  }),
});

const verifyRes = await fetch(\`\${ARLO_API}/api/v1/auth/verify-email\`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    client_id: CLIENT_ID,
    email: "user@company.com",
    code: verificationCode,
  }),
});`,
  },
  {
    id: 'oauth',
    label: 'Google PKCE',
    endpoint: 'GET /api/v1/auth/oauth/google/authorize',
    code: `// 1. Redirect user to Arlo's OAuth authorize endpoint with PKCE S256
const params = new URLSearchParams({
  client_id: CLIENT_ID,
  redirect_uri: "https://app.yourcompany.com/auth/callback",
  code_challenge: pkceChallenge,
  code_challenge_method: "S256",
  state: csrfState,
});
window.location.href = \`\${ARLO_API}/api/v1/auth/oauth/google/authorize?\${params}\`;

// 2. On /auth/callback, exchange the code for Arlo tokens
const tokenRes = await fetch(\`\${ARLO_API}/api/v1/auth/oauth/token\`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    client_id: CLIENT_ID,
    code,
    code_verifier: pkceVerifier,
    redirect_uri: "https://app.yourcompany.com/auth/callback",
  }),
});`,
  },
  {
    id: 'me',
    label: 'Current User',
    endpoint: 'GET /api/v1/auth/me',
    code: `export async function getCurrentUser(accessToken: string) {
  const res = await fetch(\`\${ARLO_API}/api/v1/auth/me\`, {
    headers: { Authorization: \`Bearer \${accessToken}\` },
  });
  if (!res.ok) return null;
  return res.json();
}`,
  },
];

const workflowSteps = [
  { num: '01', title: 'Create an Arlo Auth workspace', desc: 'Set up your organization workspace from the Arlo Auth dashboard.' },
  { num: '02', title: 'Register an application', desc: 'Create Development and Production projects with dedicated client IDs.' },
  { num: '03', title: 'Configure authentication methods', desc: 'Enable email/password, TOTP MFA, Google or GitHub OAuth, and return URLs.' },
  { num: '04', title: 'Integrate using developer APIs', desc: 'Connect your app via REST endpoints and PKCE S256 OAuth flows.' },
  { num: '05', title: 'Authenticate application users', desc: 'Deliver verified sign-up, sign-in, MFA challenges, and branded emails.' },
  { num: '06', title: 'Manage security, users and sessions', desc: 'Monitor activity, enforce policies, rotate refresh tokens, and review logs.' },
];

const useCases = [
  { title: 'Independent Developers', desc: 'Quick authentication integration without maintaining custom auth servers.' },
  { title: 'Startups', desc: 'Secure user onboarding with branded emails and social OAuth from day one.' },
  { title: 'SaaS Businesses', desc: 'Customer identity management across Development and Production environments.' },
  { title: 'E-commerce', desc: 'Customer accounts, email verification, and protected sign-in experiences.' },
  { title: 'Healthcare', desc: 'Protected account access and MFA policies for sensitive portals.' },
  { title: 'Education', desc: 'Student and faculty authentication across web portals and learning tools.' },
  { title: 'Mobile Applications', desc: 'User identity, PKCE OAuth, and rotating refresh token session management.' },
  { title: 'Enterprises', desc: 'Centralized identity infrastructure with audit logs and policy controls.' },
];

const plans = [
  {
    name: 'Starter',
    tier: 'Free',
    audience: 'Independent developers',
    watermark: 'Powered by Arlo watermark',
    features: [
      'Core customer authentication',
      'Email & password + verification',
      '3 starter email templates',
      'Development & Production setup',
    ],
    cta: 'Get Started Free',
    href: URLS.onboarding,
    highlighted: false,
  },
  {
    name: 'Pro',
    tier: 'Paid',
    audience: 'Growing businesses',
    watermark: 'Powered by Arlo watermark',
    features: [
      'Everything in Starter',
      'Advanced security & MFA features',
      'Expanded Auth Studio template library',
      'Enhanced monitoring & controls',
    ],
    cta: 'Explore Pro in Arlo Auth',
    href: URLS.home,
    highlighted: true,
  },
  {
    name: 'Premium',
    tier: 'Paid',
    audience: 'Advanced applications',
    watermark: 'No Arlo watermark',
    features: [
      'Everything in Pro',
      'Premium brand customization',
      'Full premium email template access',
      'White-label emails (no Arlo watermark)',
    ],
    cta: 'Explore Premium in Arlo Auth',
    href: URLS.home,
    highlighted: false,
  },
];

const roadmapItems = [
  { feature: 'Passkey authentication', status: 'Development / verification required' },
  { feature: 'Passwordless sign-in', status: 'Development / verification required' },
  { feature: 'SMS authentication', status: 'Planned' },
  { feature: 'WhatsApp authentication', status: 'Planned' },
  { feature: 'Enterprise SSO', status: 'Planned' },
  { feature: 'Additional OAuth providers', status: 'Rolling out' },
  { feature: 'Authentication webhooks', status: 'Planned / verification required' },
  { feature: 'Advanced MCP integrations', status: 'Development' },
];

const faqs = [
  {
    q: 'What is Arlo Auth?',
    a: 'Arlo Auth is a customer authentication and identity management SaaS platform developed by Arlo Technologies. It provides email/password authentication, email verification, Google and GitHub OAuth, TOTP MFA, session management, and customizable email templates through Auth Studio.',
  },
  {
    q: 'How do developers integrate Arlo Auth?',
    a: 'Developers create a project in the Arlo Auth dashboard, register their Allowed return URLs, and connect using the REST APIs (/api/v1/auth/signup, /login, /oauth/google/authorize, /oauth/token, /refresh, and /me) with their public client ID.',
  },
  {
    q: 'Which authentication methods are supported?',
    a: 'Arlo Auth supports email and password authentication with 6-digit email OTP verification, password recovery, TOTP multi-factor authentication, and PKCE S256 OAuth for Google and GitHub.',
  },
  {
    q: 'Does Arlo Auth support MFA?',
    a: 'Yes. Arlo Auth supports 6-digit TOTP multi-factor authentication (/api/v1/auth/mfa/verify) with optional or mandatory enforcement policies.',
  },
  {
    q: 'Can developers customize authentication emails?',
    a: 'Yes. Arlo Auth Studio provides customizable authentication email templates for verification, password resets, welcome messages, invitations, and security notifications.',
  },
  {
    q: 'Is there a free plan?',
    a: 'Yes. The Starter plan is free for independent developers and includes core authentication and 3 starter email templates with the Powered by Arlo watermark.',
  },
  {
    q: 'Can Arlo Auth support multiple applications?',
    a: 'Yes. The Unified Management Dashboard supports workspaces, multiple application projects, and isolated Development and Production environments.',
  },
  {
    q: 'Where can developers access documentation?',
    a: 'Full setup guides, framework examples, and API references are available at https://auth.arlotechnologies.in/docs.',
  },
];

const ArloAuthLanding = () => {
  const prefersReducedMotion = useReducedMotion();
  const [heroTab, setHeroTab] = useState<'login' | 'mfa' | 'session'>('login');
  const [studioTab, setStudioTab] = useState<'verification' | 'reset' | 'welcome'>('verification');
  const [apiTab, setApiTab] = useState<'login' | 'signup' | 'oauth' | 'me'>('login');
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeCode = apiTabs.find((t) => t.id === apiTab) ?? apiTabs[0];
  const activeTemplate = studioTemplates.find((t) => t.id === studioTab) ?? studioTemplates[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <div className="bg-[#F5F7FC] text-[#111827] dark:bg-background-7 dark:text-accent min-h-screen">
      {/* 01. Hero Section */}
      <section className="relative overflow-hidden pt-[130px] pb-16 lg:pt-[175px] lg:pb-24">
        <div className="main-container">
          <RevealAnimation delay={0.05}>
            <div className="mb-8">
              <Link
                href="/products"
                className="text-tagline-2 text-secondary/70 hover:text-[#4F46E5] dark:text-accent/70 inline-flex items-center gap-2 font-medium transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                </svg>
                Back to Products
              </Link>
            </div>
          </RevealAnimation>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left copy */}
            <div className="lg:col-span-6">
              <RevealAnimation delay={0.1}>
                <div className="flex flex-wrap items-center gap-3">
                  <ArloAuthLogo className="size-12 rounded-xl shadow-md" />
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#4F46E5] uppercase dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300">
                    Identity &amp; Authentication Infrastructure
                  </span>
                </div>
              </RevealAnimation>

              <RevealAnimation delay={0.15}>
                <h1 className="text-heading-2 lg:text-heading-1 mt-6 font-semibold tracking-tight text-[#111827] dark:text-white">
                  Authentication simplified.{' '}
                  <span className="text-[#4F46E5] dark:text-indigo-400">Security amplified.</span>
                </h1>
              </RevealAnimation>

              <RevealAnimation delay={0.2}>
                <p className="text-tagline-1 text-secondary/80 dark:text-accent/80 mt-5 max-w-[560px] leading-relaxed">
                  Build secure, seamless and customizable authentication experiences for your applications with{' '}
                  <strong>Arlo Auth</strong>. From your first user to your next million, simplify identity management,
                  protect user accounts and deliver frictionless authentication through a unified developer platform.
                </p>
              </RevealAnimation>

              <RevealAnimation delay={0.25}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={URLS.home}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-6 text-[15px] font-semibold text-white shadow-sm transition-all hover:bg-[#4338CA]">
                    Explore Arlo Auth
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>
                  </a>
                  <a
                    href={URLS.docs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-6 text-[15px] font-semibold text-[#111827] transition-all hover:border-[#4F46E5] dark:border-stroke-7 dark:bg-background-6 dark:text-white">
                    Documentation
                  </a>
                  <a
                    href={URLS.signIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#4F46E5] underline-offset-4 hover:underline dark:text-indigo-400">
                    Sign In →
                  </a>
                </div>
              </RevealAnimation>

              <RevealAnimation delay={0.3}>
                <div className="mt-8 flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600 dark:text-accent/70">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[#10B981]" />
                    Email OTP Verification
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[#10B981]" />
                    TOTP MFA (AAL2)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[#10B981]" />
                    Google &amp; GitHub PKCE OAuth
                  </span>
                </div>
              </RevealAnimation>
            </div>

            {/* Right interactive preview */}
            <div className="lg:col-span-6">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="rounded-[24px] border border-slate-200/90 bg-white p-6 shadow-xl dark:border-stroke-7 dark:bg-background-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-stroke-7">
                  <div className="flex items-center gap-2.5">
                    <ArloAuthLogo className="size-8 rounded-lg" />
                    <div>
                      <p className="text-xs font-semibold text-[#111827] dark:text-white">Arlo Auth Interactive Preview</p>
                      <p className="text-[11px] text-slate-500 dark:text-accent/60">Illustrative customer sign-in flow</p>
                    </div>
                  </div>
                  <div className="flex rounded-lg bg-[#F5F7FC] p-1 dark:bg-background-7">
                    {(
                      [
                        { id: 'login', label: 'Sign In' },
                        { id: 'mfa', label: 'TOTP MFA' },
                        { id: 'session', label: 'Session' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setHeroTab(tab.id)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                          heroTab === tab.id
                            ? 'bg-white text-[#4F46E5] shadow-xs dark:bg-background-6 dark:text-indigo-300'
                            : 'text-slate-600 hover:text-[#111827] dark:text-accent/70'
                        }`}>
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {heroTab === 'login' && (
                  <div className="mt-5 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-medium text-slate-700 dark:border-stroke-7 dark:bg-background-7 dark:text-accent">
                        <GoogleIcon />
                        <span>Google</span>
                      </div>
                      <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-medium text-slate-700 dark:border-stroke-7 dark:bg-background-7 dark:text-accent">
                        <GitHubIcon />
                        <span>GitHub</span>
                      </div>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-[#F5F7FC] px-3.5 py-2.5 text-xs text-slate-600 dark:border-stroke-7 dark:bg-background-7 dark:text-accent/80">
                      developer@company.com
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-[#F5F7FC] px-3.5 py-2.5 text-xs text-slate-500 dark:border-stroke-7 dark:bg-background-7">
                      ••••••••••••
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                      <span className="font-medium">Email Verified · PKCE S256 Ready</span>
                      <span className="rounded-full bg-[#10B981] px-2 py-0.5 text-[10px] font-semibold text-white">Active</span>
                    </div>
                  </div>
                )}

                {heroTab === 'mfa' && (
                  <div className="mt-5 space-y-4">
                    <p className="text-xs text-slate-600 dark:text-accent/75">
                      When MFA is enabled, <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] dark:bg-background-7">/api/v1/auth/login</code> returns{' '}
                      <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] dark:bg-background-7">mfa_required: true</code> and prompts for a 6-digit TOTP code.
                    </p>
                    <div className="grid grid-cols-6 gap-2">
                      {['4', '8', '2', '9', '1', '0'].map((digit, i) => (
                        <div
                          key={i}
                          className="flex h-11 items-center justify-center rounded-xl border border-indigo-200 bg-[#F5F7FC] text-base font-bold text-[#4F46E5] dark:border-indigo-500/30 dark:bg-background-7 dark:text-indigo-300">
                          {digit}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-indigo-50 px-3.5 py-2.5 text-xs text-indigo-900 dark:bg-indigo-500/15 dark:text-indigo-200">
                      <span>POST /api/v1/auth/mfa/verify</span>
                      <span className="font-semibold text-[#10B981]">AAL2 Verified</span>
                    </div>
                  </div>
                )}

                {heroTab === 'session' && (
                  <div className="mt-5 space-y-3">
                    <div className="rounded-xl border border-slate-200 bg-[#F5F7FC] p-3.5 text-xs dark:border-stroke-7 dark:bg-background-7">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[#111827] dark:text-white">Access Token (15m)</span>
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                          Bearer JWT
                        </span>
                      </div>
                      <p className="mt-1 text-slate-500 dark:text-accent/70">Validated via GET /api/v1/auth/me</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-[#F5F7FC] p-3.5 text-xs dark:border-stroke-7 dark:bg-background-7">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[#111827] dark:text-white">Single-Use Refresh Token</span>
                        <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold text-[#4F46E5] dark:bg-indigo-500/20 dark:text-indigo-300">
                          Rotating
                        </span>
                      </div>
                      <p className="mt-1 text-slate-500 dark:text-accent/70">Reuse revokes the entire token family via /api/v1/auth/refresh</p>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <EditorialArtwork kind="product" slug="arlo-auth" />

      {/* 02. Product Introduction */}
      <section className="py-14 lg:py-20">
        <div className="main-container grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <RevealAnimation delay={0.1}>
              <div className="h-full rounded-[24px] border border-slate-200 bg-white p-8 dark:border-stroke-7 dark:bg-background-6">
                <span className="text-xs font-semibold tracking-widest text-[#4F46E5] uppercase">
                  02. About Arlo Auth
                </span>
                <h2 className="text-heading-4 mt-2 font-semibold">
                  Simple, secure and seamless customer authentication.
                </h2>
                <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-4 leading-relaxed">
                  Arlo Auth eliminates the complexity of building and maintaining authentication systems. It brings
                  authentication, identity management, application security, customizable email experiences and
                  developer integrations into a single platform—so you can focus on building your product.
                </p>
              </div>
            </RevealAnimation>
          </div>
          <div className="lg:col-span-6">
            <RevealAnimation delay={0.2}>
              <div className="h-full rounded-[24px] border border-slate-200 bg-white p-8 dark:border-stroke-7 dark:bg-background-6">
                <span className="text-xs font-semibold tracking-widest text-[#10B981] uppercase">Core Objectives</span>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {coreObjectives.map((obj) => (
                    <li key={obj} className="text-tagline-2 flex items-start gap-2.5 text-slate-700 dark:text-accent/85">
                      <span className="mt-1.5 size-2 shrink-0 rounded-full bg-[#4F46E5]" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </section>

      {/* 03. Bento Grid of Core Features */}
      <section className="py-14 lg:py-20">
        <div className="main-container">
          <div className="mx-auto max-w-[700px] text-center">
            <RevealAnimation delay={0.1}>
              <div>
                <span className="text-xs font-semibold tracking-widest text-[#4F46E5] uppercase">
                  03. Core Capabilities
                </span>
                <h2 className="text-heading-3 mt-2 font-semibold">
                  Everything You Need for Customer Identity
                </h2>
              </div>
            </RevealAnimation>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {bentoFeatures.map((feat, idx) => (
              <RevealAnimation key={feat.title} delay={0.08 * idx} className={feat.span}>
                <div className="group relative h-full overflow-hidden rounded-[24px] border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4F46E5]/50 hover:shadow-lg dark:border-stroke-7 dark:bg-background-6">
                  <div className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b ${feat.accent}`} />
                  <div className="relative z-10">
                    <span className="text-xs font-semibold tracking-wider text-[#4F46E5] uppercase dark:text-indigo-400">
                      {feat.tag}
                    </span>
                    <h3 className="text-heading-5 mt-2 font-semibold">{feat.title}</h3>
                    <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-2.5 leading-relaxed">
                      {feat.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {feat.pills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-lg border border-slate-200 bg-[#F5F7FC] px-3 py-1 text-xs font-medium text-slate-700 dark:border-stroke-7 dark:bg-background-7 dark:text-accent/80">
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Arlo Shield & Security Score */}
      <section className="py-14 lg:py-20">
        <div className="main-container">
          <div className="rounded-[28px] border border-slate-200 bg-white p-8 dark:border-stroke-7 dark:bg-background-6 sm:p-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="text-xs font-semibold tracking-widest text-[#10B981] uppercase">
                  04. Arlo Shield &amp; Security Score
                </span>
                <h2 className="text-heading-3 mt-2 font-semibold">
                  Built-In Protection &amp; Policy Visibility
                </h2>
                <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                  Monitor authentication health, enforce MFA policies, protect against brute-force attempts with rate
                  limiting, and enforce strict redirect URL allowlisting across environments.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {[
                    'Secure password hashing',
                    'Email verification OTP',
                    'TOTP multi-factor auth',
                    'Refresh token rotation',
                    'Redirect URL allowlisting',
                    'Authentication rate limiting',
                    'Audit logs & activity monitoring',
                    'Emergency lockdown controls',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-slate-700 dark:text-accent/85">
                      <span className="size-2 shrink-0 rounded-full bg-[#10B981]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-7">
                  <a
                    href={URLS.security}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#4F46E5] underline-offset-4 hover:underline dark:text-indigo-400">
                    Open Security Dashboard →
                  </a>
                </div>
              </div>

              {/* Illustrative Security Dashboard Preview */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-slate-200 bg-[#F5F7FC] p-6 dark:border-stroke-7 dark:bg-background-7">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-stroke-7">
                    <span className="text-sm font-semibold">Arlo Shield Assessment</span>
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-medium text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                      Illustrative Preview (Demo Data)
                    </span>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-4">
                    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-stroke-7 dark:bg-background-6">
                      <p className="text-xs text-slate-500 dark:text-accent/60">Sample Security Score</p>
                      <p className="mt-1 text-2xl font-bold text-[#10B981]">92 / 100</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-stroke-7 dark:bg-background-6">
                      <p className="text-xs text-slate-500 dark:text-accent/60">Refresh Rotation</p>
                      <p className="mt-1 text-sm font-semibold text-[#4F46E5] dark:text-indigo-400">Single-Use Enabled</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2.5 text-xs">
                    {[
                      { label: 'Redirect URL Allowlist', status: 'Enforced' },
                      { label: 'Brute-Force Rate Limiting', status: 'Active' },
                      { label: 'TOTP MFA Policy', status: 'Configurable' },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-2.5 dark:border-stroke-7 dark:bg-background-6">
                        <span className="font-medium">{row.label}</span>
                        <span className="font-semibold text-[#10B981]">{row.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. Arlo Auth Studio */}
      <section className="py-14 lg:py-20">
        <div className="main-container">
          <div className="rounded-[28px] border border-slate-200 bg-white p-8 dark:border-stroke-7 dark:bg-background-6 sm:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="text-xs font-semibold tracking-widest text-[#4F46E5] uppercase">
                  05. Arlo Auth Studio
                </span>
                <h2 className="text-heading-3 mt-2 font-semibold">
                  Authentication emails that feel like your brand.
                </h2>
                <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-3 leading-relaxed">
                  Create personalized authentication experiences with customizable email templates, visual editing tools
                  and industry-specific designs. Give every verification email, password reset and welcome message a
                  consistent brand identity.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {studioCapabilities.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-slate-200 bg-[#F5F7FC] p-4 dark:border-stroke-7 dark:bg-background-7">
                      <h3 className="text-sm font-semibold">{item.title}</h3>
                      <p className="text-tagline-3 text-secondary/70 dark:text-accent/70 mt-1">{item.description}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {studioEmailTypes.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 dark:border-stroke-7 dark:text-accent/75">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <a
                    href={URLS.emails}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#4F46E5] underline-offset-4 hover:underline dark:text-indigo-400">
                    Open Email Studio →
                  </a>
                </div>
              </div>

              {/* Interactive Email Template Preview */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-slate-200 bg-[#F5F7FC] p-6 dark:border-stroke-7 dark:bg-background-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-stroke-7">
                    <span className="text-xs font-semibold text-slate-600 dark:text-accent/80">Template Preview</span>
                    <div className="flex flex-wrap gap-1.5">
                      {studioTemplates.map((tpl) => (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() => setStudioTab(tpl.id as 'verification' | 'reset' | 'welcome')}
                          className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                            studioTab === tpl.id
                              ? 'bg-[#4F46E5] text-white'
                              : 'bg-white text-slate-600 hover:text-[#111827] dark:bg-background-6 dark:text-accent/70'
                          }`}>
                          {tpl.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 shadow-xs dark:border-stroke-7 dark:bg-background-6">
                    <p className="text-[11px] font-medium text-slate-400">Subject: {activeTemplate.subject}</p>
                    <h3 className="mt-2 text-lg font-semibold">{activeTemplate.heading}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-accent/75">
                      {activeTemplate.body}
                    </p>
                    {activeTemplate.code && (
                      <div className="mt-4 rounded-xl bg-[#F5F7FC] py-3 text-center text-xl font-bold tracking-[0.25em] text-[#4F46E5] dark:bg-background-7 dark:text-indigo-300">
                        {activeTemplate.code}
                      </div>
                    )}
                    <div className="mt-5">
                      <span className="inline-block rounded-lg bg-[#4F46E5] px-4 py-2 text-xs font-semibold text-white">
                        {activeTemplate.cta}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06. OAuth Providers & Integrations */}
      <section className="py-14 lg:py-20">
        <div className="main-container">
          <div className="mx-auto max-w-[700px] text-center">
            <span className="text-xs font-semibold tracking-widest text-[#4F46E5] uppercase">
              06. OAuth Providers &amp; Connections
            </span>
            <h2 className="text-heading-3 mt-2 font-semibold">Live PKCE OAuth Runtimes</h2>
            <p className="text-tagline-1 text-secondary/75 dark:text-accent/75 mt-3">
              Connect live Google and GitHub OAuth runtimes today, with additional identity providers rolling out.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[22px] border border-emerald-200 bg-white p-6 dark:border-emerald-500/30 dark:bg-background-6">
              <div className="flex items-center justify-between">
                <GoogleIcon />
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                  Live Runtime
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold">Google OAuth</h3>
              <p className="text-tagline-2 text-secondary/70 dark:text-accent/70 mt-1">
                PKCE S256 authorization flow with verified callback allowlisting.
              </p>
            </div>

            <div className="rounded-[22px] border border-emerald-200 bg-white p-6 dark:border-emerald-500/30 dark:bg-background-6">
              <div className="flex items-center justify-between">
                <GitHubIcon />
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                  Live Runtime
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold">GitHub OAuth</h3>
              <p className="text-tagline-2 text-secondary/70 dark:text-accent/70 mt-1">
                Developer-friendly GitHub sign-in with PKCE token exchange.
              </p>
            </div>

            <div className="rounded-[22px] border border-slate-200 bg-white p-6 dark:border-stroke-7 dark:bg-background-6">
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-background-7 dark:text-accent/70">
                Planned
              </span>
              <h3 className="mt-4 text-base font-semibold">Apple &amp; Microsoft Entra ID</h3>
              <p className="text-tagline-2 text-secondary/70 dark:text-accent/70 mt-1">
                Runtime planned—credential drafts supported in Connections.
              </p>
            </div>

            <div className="rounded-[22px] border border-slate-200 bg-white p-6 dark:border-stroke-7 dark:bg-background-6">
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-background-7 dark:text-accent/70">
                Planned
              </span>
              <h3 className="mt-4 text-base font-semibold">Discord, GitLab &amp; More</h3>
              <p className="text-tagline-2 text-secondary/70 dark:text-accent/70 mt-1">
                Additional OAuth provider runtimes under development.
              </p>
            </div>
          </div>

          <div className="mt-6 text-center">
            <a
              href={URLS.connections}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[#4F46E5] underline-offset-4 hover:underline dark:text-indigo-400">
              Manage Connections in Dashboard →
            </a>
          </div>
        </div>
      </section>

      {/* 07. Developer Experience & API Preview */}
      <section className="py-14 lg:py-20">
        <div className="main-container">
          <div className="rounded-[28px] border border-slate-200 bg-white p-8 dark:border-stroke-7 dark:bg-background-6 sm:p-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-semibold tracking-widest text-[#4F46E5] uppercase">
                  07. Developer Experience
                </span>
                <h2 className="text-heading-3 mt-2 font-semibold">Clean REST APIs. Zero Guesswork.</h2>
              </div>
              <a
                href={URLS.docs}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#4F46E5] underline-offset-4 hover:underline dark:text-indigo-400">
                Read Full API Reference →
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {apiTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setApiTab(tab.id as 'login' | 'signup' | 'oauth' | 'me')}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                    apiTab === tab.id
                      ? 'bg-[#4F46E5] text-white'
                      : 'border border-slate-200 bg-[#F5F7FC] text-slate-700 hover:border-[#4F46E5] dark:border-stroke-7 dark:bg-background-7 dark:text-accent/80'
                  }`}>
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-slate-100">
              <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5 text-xs">
                <span className="font-mono text-emerald-400">{activeCode.endpoint}</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:bg-slate-800">
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <pre className="overflow-x-auto p-5 text-xs leading-relaxed">
                <code>{activeCode.code}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* 08. How Arlo Auth Works */}
      <section className="py-14 lg:py-20">
        <div className="main-container">
          <div className="mx-auto max-w-[700px] text-center">
            <span className="text-xs font-semibold tracking-widest text-[#4F46E5] uppercase">
              08. How It Works
            </span>
            <h2 className="text-heading-3 mt-2 font-semibold">From Setup to Production in Six Steps</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {workflowSteps.map((step) => (
              <div
                key={step.num}
                className="rounded-[22px] border border-slate-200 bg-white p-6 dark:border-stroke-7 dark:bg-background-6">
                <span className="text-xs font-bold tracking-widest text-[#4F46E5] dark:text-indigo-400">
                  STEP {step.num}
                </span>
                <h3 className="text-heading-6 mt-2 font-semibold">{step.title}</h3>
                <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-2">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 09. Industry-Specific Use Cases */}
      <section className="py-14 lg:py-20">
        <div className="main-container">
          <div className="mx-auto max-w-[700px] text-center">
            <span className="text-xs font-semibold tracking-widest text-[#4F46E5] uppercase">
              09. Who Is Arlo Auth Built For?
            </span>
            <h2 className="text-heading-3 mt-2 font-semibold">Built for Every Modern Application</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {useCases.map((uc) => (
              <div
                key={uc.title}
                className="rounded-[20px] border border-slate-200 bg-white p-6 dark:border-stroke-7 dark:bg-background-6">
                <h3 className="text-base font-semibold">{uc.title}</h3>
                <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-1.5">{uc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Subscription Plans */}
      <section className="py-14 lg:py-20">
        <div className="main-container">
          <div className="mx-auto max-w-[700px] text-center">
            <span className="text-xs font-semibold tracking-widest text-[#4F46E5] uppercase">
              10. Subscription Plans
            </span>
            <h2 className="text-heading-3 mt-2 font-semibold">Plans That Scale With Your Application</h2>
            <p className="text-tagline-1 text-secondary/75 dark:text-accent/75 mt-3">
              Start free with Starter, or upgrade to Pro and Premium inside Arlo Auth.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-[24px] border p-8 ${
                  plan.highlighted
                    ? 'border-[#4F46E5] bg-white shadow-lg dark:bg-background-6'
                    : 'border-slate-200 bg-white dark:border-stroke-7 dark:bg-background-6'
                }`}>
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-heading-5 font-semibold">{plan.name}</h3>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        plan.tier === 'Free'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                          : 'bg-indigo-100 text-[#4F46E5] dark:bg-indigo-500/20 dark:text-indigo-300'
                      }`}>
                      {plan.tier}
                    </span>
                  </div>
                  <p className="text-tagline-2 text-secondary/70 dark:text-accent/70 mt-1">{plan.audience}</p>
                  <p className="mt-3 text-xs font-medium text-slate-500 dark:text-accent/60">{plan.watermark}</p>
                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((f) => (
                      <li key={f} className="text-tagline-2 flex items-start gap-2.5 text-slate-700 dark:text-accent/85">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#10B981]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={plan.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 inline-flex h-11 items-center justify-center rounded-xl text-sm font-semibold transition-colors ${
                    plan.highlighted
                      ? 'bg-[#4F46E5] text-white hover:bg-[#4338CA]'
                      : 'border border-slate-300 bg-[#F5F7FC] text-[#111827] hover:border-[#4F46E5] dark:border-stroke-7 dark:bg-background-7 dark:text-white'
                  }`}>
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Product Roadmap */}
      <section className="py-14 lg:py-20">
        <div className="main-container">
          <div className="rounded-[24px] border border-slate-200 bg-white p-8 dark:border-stroke-7 dark:bg-background-6 sm:p-10">
            <span className="text-xs font-semibold tracking-widest text-[#4F46E5] uppercase">
              11. Upcoming Roadmap
            </span>
            <h2 className="text-heading-4 mt-2 font-semibold">Upcoming Capabilities</h2>
            <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-2">
              These features are currently in development or planned and are not yet active in general availability.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {roadmapItems.map((item) => (
                <div
                  key={item.feature}
                  className="rounded-xl border border-slate-200 bg-[#F5F7FC] p-4 dark:border-stroke-7 dark:bg-background-7">
                  <p className="text-sm font-semibold">{item.feature}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-accent/65">{item.status}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. Frequently Asked Questions */}
      <section className="py-14 lg:py-20">
        <div className="main-container mx-auto max-w-[860px]">
          <div className="text-center">
            <span className="text-xs font-semibold tracking-widest text-[#4F46E5] uppercase">12. FAQ</span>
            <h2 className="text-heading-3 mt-2 font-semibold">Frequently Asked Questions</h2>
          </div>

          <div className="mt-8 space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200 bg-white dark:border-stroke-7 dark:bg-background-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-base font-semibold">
                    <span>{faq.q}</span>
                    <span className="text-xl text-[#4F46E5]">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="text-tagline-2 text-secondary/75 dark:text-accent/75 border-t border-slate-100 px-6 py-4 leading-relaxed dark:border-stroke-7">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. Final CTA */}
      <section className="pt-8 pb-[100px] lg:pb-[140px]">
        <div className="main-container">
          <div className="rounded-[28px] bg-[#4F46E5] p-10 text-center text-white shadow-xl sm:p-14">
            <h2 className="text-heading-3 sm:text-heading-2 font-semibold text-white">
              Build your next application with authentication built in.
            </h2>
            <p className="mx-auto mt-3 max-w-[620px] text-base text-indigo-100">
              You build the application. We simplify authentication.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={URLS.home}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-md bg-white font-semibold text-[#111827] hover:bg-indigo-50">
                Explore Arlo Auth
              </a>
              <a
                href={URLS.onboarding}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-md border border-white/30 bg-white/10 text-white hover:bg-white/20">
                Get Started
              </a>
              <a
                href={URLS.docs}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-md border border-white/30 bg-transparent text-white hover:bg-white/10">
                Read Documentation
              </a>
            </div>
            <p className="mt-6 text-xs text-indigo-100/80">Designed and developed by Arlo Technologies.</p>
          </div>
        </div>
      </section>
      <ProductLegalBar slug="arlo-auth" name="Arlo Auth" />
    </div>
  );
};

export default ArloAuthLanding;
