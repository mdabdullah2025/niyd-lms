// src/lib/utils.js
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function formatDate(date) {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

export function calculateFine(dueDate, ratePerDay = 1) {
  const today = new Date();
  const due = new Date(dueDate);
  if (today <= due) return { days: 0, amount: 0 };
  const diffDays = Math.floor((today - due) / (1000 * 60 * 60 * 24));
  return { days: diffDays, amount: diffDays * ratePerDay };
}

export function truncateText(text, maxLength = 50) {
  if (!text || text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
}