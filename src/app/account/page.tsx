import AccountPanel from '@/components/authentication/AccountPanel';
import { isArloConfigured } from '@/lib/arlo';
import { getServerArloUser } from '@/lib/arlo-server';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Your Account || Arlo Technologies',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

const AccountPage = async () => {
  if (!isArloConfigured) {
    redirect('/login');
  }

  const session = await getServerArloUser();
  if (!session) {
    redirect('/login?next=/account');
  }

  const { user } = session;
  const displayName = user.full_name || user.name || '';
  const role = user.role || 'user';

  return (
    <main className="bg-background-3 dark:bg-background-7">
      <section className="pt-[120px] pb-[100px] lg:pt-[180px]">
        <div className="main-container">
          <AccountPanel email={user.email ?? ''} name={displayName} role={role} />
        </div>
      </section>
    </main>
  );
};

export default AccountPage;
