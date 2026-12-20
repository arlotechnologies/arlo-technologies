import { generateMetadata } from '@/utils/generateMetaData';
import Link from 'next/link';
import Document from '../Document';

export const metadata = generateMetadata(
  'Privacy Policy | Arlo Authenticator',
  'How Arlo Authenticator handles account secrets, Google Drive permissions, encrypted backups, support and deletion.',
  '/authenticator/privacy',
);

export default function PrivacyPage() {
  return (
    <Document title="Privacy Policy">
      <p>Last updated 20 December 2026</p>
      <p>
        Arlo Technologies publishes the standalone Arlo Authenticator Android app. This policy covers the app and
        related support. The{' '}
        <Link prefetch={false} href="/privacy-policy">
          website privacy policy
        </Link>{' '}
        covers visits to this site. Arlo Auth is a separate developer platform.
      </p>

      <h2>What stays on your device</h2>
      <p>
        To generate codes, the app uses your device clock and the issuer, account label, secret setup key, algorithm,
        number of digits and time interval for each account. It also saves your favorites. The app encrypts vault
        records with AES-256-GCM. An authentication-bound Android Keystore key protects the vault key. Android device
        backup is disabled for this app.
      </p>
      <p>
        Camera access is optional. The scanner reads setup QR codes locally without saving photos or video. You can type
        the key instead. Android checks your biometric or device credential and returns the result to the app. If you
        copy a code, it goes to the Android clipboard. A service receives a code when you give it one.
      </p>

      <h2>What Google Drive access allows</h2>
      <p>
        Google handles account selection and authorization for optional Drive transfers. The app requests one OAuth
        scope, <code>https://www.googleapis.com/auth/drive.file</code>. This permits access to individual files the app
        creates or that you open or share with it. The app uses the access token for Drive requests. It does not request
        separate permissions for email or profile information.
      </p>
      <p>
        Setup finds or creates the <strong>Arlo Authenticator Backups</strong> folder in My Drive. On request, the app
        uploads a new backup, checks for an existing copy, lists recent backups or downloads the one you choose. It uses
        file and folder IDs, names, sizes, app-specific identifiers and checksums to locate and verify copies. The app
        does not automatically sync, overwrite or delete Drive backups.
      </p>

      <h2>What a backup contains</h2>
      <p>
        Each export includes all vault entries, including their secret keys, settings and favorite status. The app
        encrypts them on the phone with AES-256-GCM before transfer. Google receives the encrypted file over HTTPS and
        metadata including the filename, date and backup identifier. The app does not upload the separately generated
        recovery key to Drive.
      </p>
      <p>
        You can save a .arlo file to Downloads or use the Android file picker. A chosen storage provider handles the
        file under its own terms. To restore, select the file and enter its matching recovery key. The app checks and
        decrypts the backup locally and lets you review entries before merging. Existing entries are preserved.
      </p>

      <h2>Sharing and support</h2>
      <p>
        The app does not send vault contents, codes or Drive data to Arlo servers, advertisers or analytics providers.
        It uses Google data for backup and restore. Google processes authorization and Drive requests under its{' '}
        <a href="https://policies.google.com/privacy">privacy policy</a>.
      </p>
      <p>
        If you request help, Arlo may receive your name, contact details, message and any attachments or device
        information you supply. Support staff and communications providers may process these details to resolve the
        issue, prevent abuse and meet legal obligations, including in other countries. Support records are kept for as
        long as needed for those purposes.
      </p>

      <h2 id="deletion">Delete data or disconnect Google</h2>
      <p>
        First make sure you can still sign in to each service. Choose Delete account in the app to remove an entry.
        Clear app storage or uninstall to remove the local vault. This does not turn off two-factor authentication at
        the original service.
      </p>
      <p>
        Delete exported files separately from Downloads, the Arlo Authenticator Backups folder in Drive and any other
        locations you chose. Check each provider’s trash and retention settings. Removing an entry does not change older
        backups.
      </p>
      <p>
        Remove Arlo Authenticator from <a href="https://myaccount.google.com/connections">Google Account connections</a>{' '}
        to revoke access. Revocation leaves saved files in place. Arlo cannot remotely erase your vault, delete your
        Drive files or replace a lost recovery key.
      </p>

      <h2>Privacy requests and changes</h2>
      <p>
        Contact <a href="mailto:contact@arlotechnologies.in">contact@arlotechnologies.in</a> to request access,
        correction or deletion of support records, subject to verification and legal retention requirements. You may
        also contact your local data protection authority where applicable.
      </p>
      <p>
        The app is a general-purpose security tool and is not directed at children. Changes to this policy will appear
        here with a revised date.
      </p>
    </Document>
  );
}
