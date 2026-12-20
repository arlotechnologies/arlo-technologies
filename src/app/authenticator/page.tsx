import { generateMetadata } from '@/utils/generateMetaData';
import Image from 'next/image';
import Link from 'next/link';
import shield from './shield.png';

export const metadata = generateMetadata(
  'Arlo Authenticator for Android | Arlo Technologies',
  'Generate two-factor authentication codes offline. Learn how optional encrypted backups and recovery work on Android.',
  '/authenticator',
);

export default function AuthenticatorPage() {
  return (
    <>
      <header className="mt-7 flex flex-col-reverse items-center justify-between gap-7 rounded-3xl bg-[#0a2041] p-7 sm:flex-row sm:p-12 lg:p-16">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-sky-200">Android 11 and later · By Arlo Technologies</p>
          <h1 className="mt-5 text-[clamp(2rem,11vw,3rem)] leading-none font-semibold tracking-tight text-white md:text-6xl lg:text-7xl">
            Arlo
            <br />
            Authenticator
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-200">
            Add a second step to sign-in. Generate time-based one-time passwords (TOTP) on your phone, even offline,
            without an Arlo account.
          </p>
          <Link
            prefetch={false}
            className="mt-7 inline-block rounded-full bg-white px-6 py-3 font-medium text-[#0a2041] hover:bg-sky-100"
            href="/authenticator/privacy">
            How your data is handled →
          </Link>
        </div>
        <Image src={shield} alt="" className="w-28 rounded-[22%] sm:w-1/4" sizes="(min-width: 640px) 230px, 112px" />
      </header>
      <div className="mt-12 grid gap-9 md:grid-cols-2">
        <section>
          <h2 className="text-2xl font-semibold">Set up your first code</h2>
          <p className="mt-3 leading-relaxed">
            Choose the authenticator option in your service’s security settings. Scan its setup QR code or enter the
            setup key manually. Enter the current code on the service to finish setup. Keep its recovery codes somewhere
            safe.
          </p>
          <p className="mt-3 leading-relaxed">
            Mark frequently used accounts as favorites. The app supports six or eight digits, 30 or 60 second intervals
            and SHA-1, SHA-256 or SHA-512.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">Why Google Drive access?</h2>
          <p className="mt-3 leading-relaxed">
            Optional Drive access lets the app find or create its backup folder, save an encrypted copy and retrieve a
            backup you select. You can also export to Downloads without connecting Google.
          </p>
          <p className="mt-3 leading-relaxed">
            In Settings, choose Export codes after changes. Backups are manual. Store each recovery key separately from
            its file. To restore, choose Import codes and use the matching key.
          </p>
          <Link
            prefetch={false}
            className="mt-4 inline-block underline underline-offset-4"
            href="/authenticator/privacy#deletion">
            Manage permissions and delete data →
          </Link>
        </section>
      </div>
    </>
  );
}
