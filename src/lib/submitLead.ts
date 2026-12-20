export type LeadPayload = {
  name: string;
  company: string;
  contact: string;
  phone?: string;
  service: string;
  message: string;
  nda: boolean;
  consent: boolean;
  source: string;
  submittedAt: string;
};

export type SubmitResult =
  | { ok: true; mode: 'sent' | 'demo' }
  | { ok: false; mode: 'error' | 'demo'; message: string };

export async function submitLead(payload: LeadPayload, endpoint: string): Promise<SubmitResult> {
  if (!endpoint) {
    // Honest demo mode: do not pretend the request was delivered.
    return {
      ok: false,
      mode: 'demo',
      message:
        'Форма работает в демо-режиме: backend не подключён. Сообщение не было отправлено. Укажите VITE_LEAD_ENDPOINT или свяжитесь по email/Telegram.',
    };
  }

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      return { ok: false, mode: 'error', message: 'Не удалось отправить заявку. Попробуйте ещё раз или напишите на email.' };
    }
    return { ok: true, mode: 'sent' };
  } catch {
    return { ok: false, mode: 'error', message: 'Ошибка сети. Проверьте соединение и попробуйте ещё раз.' };
  }
}
