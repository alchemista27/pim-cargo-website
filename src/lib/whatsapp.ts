export const WHATSAPP_NUMBER = '6281111927989';

export function waSend(lines: string[]): void {
  if (typeof window === 'undefined') return;
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`,
    '_blank',
    'noopener'
  );
}
