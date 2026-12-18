import AuthShell from '@/components/authentication/AuthShell';
import SignupForm from '@/components/authentication/SignupForm';
import AccountAccessUnavailable from '@/components/authentication/AccountAccessUnavailable';
import { isArloConfigured } from '@/lib/arlo';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';
import { Suspense } from 'react';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  ...defaultMetadata,
  robots: { index: false, follow: false },
  title: 'Create your account || Arlo Technologies',
};

const page = () => {
  return (
    <AuthShell mode="signup">
      {isArloConfigured ? (
        <Suspense>
          <SignupForm />
        </Suspense>
      ) : <AccountAccessUnavailable />}
    </AuthShell>
  );
};
export default page;
