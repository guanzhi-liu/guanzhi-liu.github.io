import { Mail } from 'lucide-react';
import type { SiteConfig } from '@/lib/config';

export default function EmailLinks({ social }: { social: SiteConfig['social'] }) {
  const emails = [social.academic_email, social.email].filter(Boolean);
  if (!emails.length) return null;

  return (
    <div className="emails">
      {emails.map(address => (
        <a key={address} href={'mailto:' + address}>
          <Mail size={15} aria-hidden="true" /><span>{address}</span>
        </a>
      ))}
    </div>
  );
}
