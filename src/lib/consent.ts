import { useMemo, useSyncExternalStore } from 'react';

export type Consent = { version: 1; externalMedia: boolean; analytics: boolean; marketing: boolean; updatedAt: string };
export const CONSENT_KEY = 'proerudio-consent-v1';
const sessionKey = CONSENT_KEY + '-withdrawn';
const listeners = new Set<() => void>();
let memory = '';
let memoryOverride = false;
const denied: Consent = { version: 1, externalMedia: false, analytics: false, marketing: false, updatedAt: '' };
function sessionChoice() {
  try {
    const stored = window.sessionStorage.getItem(sessionKey);
    if (stored) return stored;
  } catch { /* History state is the fallback when session storage is disabled. */ }
  const choice = window.history.state?.[sessionKey];
  return typeof choice === 'string' ? choice : null;
}

function rememberWithdrawal(raw: string) {
  try {
    window.sessionStorage.setItem(sessionKey, raw);
    return true;
  } catch {
    try {
      window.history.replaceState({ ...window.history.state, [sessionKey]: raw }, '');
      return true;
    } catch { return false; }
  }
}

function clearWithdrawal() {
  try { window.sessionStorage.removeItem(sessionKey); } catch { /* An unavailable store already fails closed. */ }
  try {
    if (window.history.state?.[sessionKey]) {
      const state = { ...window.history.state };
      delete state[sessionKey];
      window.history.replaceState(state, '');
    }
  } catch { /* Keep the restrictive fallback if the browser blocks history writes. */ }
}

function snapshot() {
  if (typeof window === 'undefined') return '';
  if (memoryOverride) return memory;
  const withdrawn = sessionChoice();
  if (withdrawn) return withdrawn;
  try { return window.localStorage.getItem(CONSENT_KEY) || ''; } catch { return memory; }
}

function trackingWithdrawn(previous: Consent, next: Consent) {
  return (previous.analytics && !next.analytics) || (previous.marketing && !next.marketing);
}

let lastConsent = denied;

function notify(previous: Consent, next: Consent, canReload: boolean) {
  lastConsent = next;
  listeners.forEach(callback => callback());
  window.dispatchEvent(new CustomEvent('proerudio:consent-change', { detail: next }));
  // Reload tears down trackers already executing in this tab.
  if (canReload && trackingWithdrawn(previous, next)) window.location.reload();
}

function syncStorage(event: StorageEvent) {
  if (event.key !== null && event.key !== CONSENT_KEY) return;
  try {
    if (event.storageArea !== window.localStorage) return;
  } catch {
    return;
  }
  notify(lastConsent, parseConsent(snapshot()), !memoryOverride);
}
function subscribe(callback: () => void) {
  if (listeners.size === 0) {
    lastConsent = parseConsent(snapshot());
    window.addEventListener('storage', syncStorage);
  }
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
    if (listeners.size === 0) window.removeEventListener('storage', syncStorage);
  };
}
export function parseConsent(raw: string): Consent {
  try {
    const data = JSON.parse(raw) as Partial<Consent>;
    if (data.version !== 1 || typeof data.updatedAt !== 'string') return denied;
    const age = Date.now() - Date.parse(data.updatedAt);
    if (!Number.isFinite(age) || age < 0 || age > 180 * 86_400_000) return denied;
    return { version: 1, updatedAt: data.updatedAt, externalMedia: data.externalMedia === true, analytics: data.analytics === true, marketing: data.marketing === true };
  } catch { return denied; }
}
export function useConsent() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => '');
  return useMemo(() => parseConsent(raw), [raw]);
}
export function saveConsent(choices: Pick<Consent, 'externalMedia' | 'analytics' | 'marketing'>) {
  const previous = parseConsent(snapshot());
  const next: Consent = { version: 1, ...choices, updatedAt: new Date().toISOString() };
  memory = JSON.stringify(next);
  let canReload = false;
  memoryOverride = false;
  try {
    window.localStorage.setItem(CONSENT_KEY, memory);
    clearWithdrawal();
    canReload = true;
  } catch {
    const fallback = { ...next, analytics: false, marketing: false };
    memory = JSON.stringify(fallback);
    memoryOverride = true;
    const withdrawal = (previous.externalMedia && !fallback.externalMedia) || trackingWithdrawn(previous, fallback);
    if (withdrawal) {
      try {
        window.localStorage.removeItem(CONSENT_KEY);
        clearWithdrawal();
        canReload = true;
      } catch {
        // Guard the previous grant in this tab before reloading to unload trackers.
        canReload = rememberWithdrawal(memory);
      }
    }
  }
  notify(previous, parseConsent(snapshot()), canReload);
}
export function openPrivacySettings() { window.dispatchEvent(new Event('open-privacy-settings')); }
