import type { ReactNode } from 'react';
import SiteRouting from '@/components/SiteRouting';
import WhatsAppButton from '@/components/WhatsAppButton';
import PrivacyConsent from '@/components/PrivacyConsent';

export default function AppShell({ children }: { children: ReactNode }) {
  return <>
    <SiteRouting />
    {children}
    <PrivacyConsent />
    <WhatsAppButton />
  </>;
}
