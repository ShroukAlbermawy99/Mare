export type MailOptions = {
  email: string;
  subject?: string;
  body?: string;
};

function encode(value: string): string {
  return encodeURIComponent(value).replace(/%20/g, '+');
}

/** Build Gmail compose URL (works in browser without a desktop mail client). */
export function gmailComposeUrl(options: MailOptions): string {
  const params = new URLSearchParams();
  params.set('view', 'cm');
  params.set('fs', '1');
  params.set('to', options.email);
  if (options.subject) params.set('su', options.subject);
  if (options.body) params.set('body', options.body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function outlookComposeUrl(options: MailOptions): string {
  const params = new URLSearchParams();
  params.set('to', options.email);
  if (options.subject) params.set('subject', options.subject);
  if (options.body) params.set('body', options.body);
  return `https://outlook.live.com/mail/0/deeplink/compose?${params.toString()}`;
}

export function mailtoHref(options: MailOptions): string {
  const parts: string[] = [];
  if (options.subject) parts.push(`subject=${encode(options.subject)}`);
  if (options.body) parts.push(`body=${encode(options.body)}`);
  return parts.length ? `mailto:${options.email}?${parts.join('&')}` : `mailto:${options.email}`;
}

/** Prefer webmail so the link works even without a default mail app. */
export function openMail(options: MailOptions): void {
  const url = gmailComposeUrl(options);
  // Same-tab navigation avoids popup blockers (common reason mailto/open fails).
  window.location.assign(url);
}

export async function copyEmail(email: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(email);
    return true;
  } catch {
    try {
      const input = document.createElement('input');
      input.value = email;
      document.body.appendChild(input);
      input.select();
      const ok = document.execCommand('copy');
      input.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
