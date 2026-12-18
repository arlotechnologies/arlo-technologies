import Link from 'next/link';

export default function AccountAccessUnavailable() {
  return (
    <div className="space-y-4">
      <h1 className="text-heading-5">Account access is currently unavailable</h1>
      <p className="text-tagline-2">You can still browse Arlo Technologies or contact us for account help.</p>
      <Link className="btn btn-md btn-primary" href="/contact-us#contact-form">Get account help</Link>
    </div>
  );
}
