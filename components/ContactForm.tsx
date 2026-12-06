'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';

export function ContactForm({ locale }: { locale: Locale }) {
  const [sent, setSent] = useState(false);
  const ar = locale === 'ar';

  return (
    <form
      className="stack"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div className="field">
        <label htmlFor="name">{ar ? 'الاسم' : 'Name'}</label>
        <input id="name" name="name" required placeholder={ar ? 'الاسم الكامل' : 'Full name'} />
      </div>
      <div className="field">
        <label htmlFor="email">{ar ? 'الإيميل' : 'Email'}</label>
        <input id="email" name="email" type="email" required placeholder="you@example.com" dir="ltr" />
      </div>
      <div className="field">
        <label htmlFor="order">{ar ? 'رقم الطلب (لو موجود)' : 'Order number (if any)'}</label>
        <input id="order" name="order" placeholder={ar ? 'DK-1042' : 'DK-1042'} dir="ltr" />
      </div>
      <div className="field">
        <label htmlFor="message">{ar ? 'الرسالة' : 'Message'}</label>
        <textarea id="message" name="message" rows={5} required placeholder={ar ? 'اكتب سؤالك هنا' : 'Tell us what you need'} />
      </div>
      <button className="btn" type="submit">
        {ar ? 'ابعت الرسالة' : 'Send message'}
      </button>
      {sent ? (
        <p className="form-ok show" role="status">
          {ar
            ? 'وصلت رسالتك. (نموذج تجريبي، مفيش بيانات اتبعتت لأي مكان.)'
            : 'Message received. (Sample form: nothing was sent anywhere.)'}
        </p>
      ) : null}
    </form>
  );
}
