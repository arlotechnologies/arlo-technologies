import AuthShell from '@/components/authentication/AuthShell';
import LoginForm from '@/components/authentication/LoginForm';
import AccountAccessUnavailable from '@/components/authentication/AccountAccessUnavailable';
import { isArloConfigured } from '@/lib/arlo';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';
import { Suspense } from 'react';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  ...defaultMetadata,
  robots: { index: false, follow: false },
  title: 'Sign in || Arlo Technologies',
};

const page = () => {
  return (
    <AuthShell mode="login">
      {isArloConfigured ? (
        <Suspense>
          <LoginForm />
        </Suspense>
      ) : <AccountAccessUnavailable />}
    </AuthShell>
  );
};
export default page;
