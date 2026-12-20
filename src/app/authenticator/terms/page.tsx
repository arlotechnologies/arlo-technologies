import { generateMetadata } from '@/utils/generateMetaData';
import Link from 'next/link';
import Document from '../Document';

export const metadata = generateMetadata(
  'Terms and Conditions | Arlo Authenticator',
  'Terms for using Arlo Authenticator on Android, including account security, backup responsibilities and recovery limits.',
  '/authenticator/terms',
);

export default function TermsPage() {
  return (
    <Document title="Terms and Conditions">
      <p>Last updated 20 December 2026</p>
      <p>
        These terms apply to the standalone Arlo Authenticator Android app from Arlo Technologies. By installing or
        using the app you agree to these terms. If you disagree, do not use it. The separate Arlo Auth developer
        platform and the services you sign in to have their own terms.
      </p>

      <h2>License and acceptable use</h2>
      <p>
        Arlo Technologies grants you a personal, non-exclusive, non-transferable license to use the app under these
        terms and applicable store rules. Arlo Technologies and its licensors retain rights in the app, design and
        marks. Open-source components retain their own licenses. You retain rights to your account information.
      </p>
      <p>
        Only add accounts you are authorized to use. Do not use the app to intercept credentials, bypass another
        person’s security or gain unauthorized access.
      </p>

      <h2>Signing in safely</h2>
      <p>
        The app generates time-based codes offline for compatible services. Keep your device locked and its clock
        accurate. Check where you enter a code. A compromised device or phishing site can expose credentials. Keep
        independent recovery methods for each service before changing phones or removing an account.
      </p>

      <h2>Optional backups and recovery</h2>
      <p>
        You can manually export an encrypted backup to Downloads, Google Drive or a storage provider you choose. Drive
        requires a Google account, authorization and connectivity. Provider terms, storage limits and availability
        apply. There is no automatic synchronization.
      </p>
      <p>
        Export again after changes. Verify that the file is available and store its matching recovery key separately.
        Anyone with both may recover your account secrets. Arlo cannot replace a lost key or restore access to
        third-party accounts. See the{' '}
        <Link prefetch={false} href="/authenticator/privacy">
          Privacy Policy
        </Link>{' '}
        for data handling and deletion instructions.
      </p>

      <h2>Availability and changes</h2>
      <p>
        Third-party services decide whether to accept codes. Applicable store terms also apply to downloads. Arlo may
        update the app or stop supporting a version subject to applicable law and store rules. Material changes to these
        terms will be communicated through the website, app listing or another reasonable channel.
      </p>
      <p>
        You may stop using the app at any time. Before uninstalling, move your accounts or change two-factor settings
        with each service. Uninstalling removes the local vault and leaves exported backups in place.
      </p>

      <h2>Warranty and liability</h2>
      <p>
        To the extent permitted by law, Arlo does not guarantee uninterrupted, error-free operation or compatibility
        with every service. Subject to those limits, Arlo is not responsible for losses caused by lost devices or
        recovery methods, disclosure of codes or independent acts of third-party services. Nothing excludes liability
        for fraud, intentional misconduct or liability that cannot legally be excluded. Mandatory consumer rights remain
        intact.
      </p>

      <h2>Governing law and disputes</h2>
      <p>
        Indian law governs these terms subject to mandatory protections where you live. Courts in Hyderabad, Telangana,
        India may hear disputes unless applicable law requires a different forum. Contact Arlo Technologies at{' '}
        <a href="mailto:contact@arlotechnologies.in">contact@arlotechnologies.in</a> to raise a concern.
      </p>
    </Document>
  );
}
