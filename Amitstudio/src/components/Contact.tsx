import { useEffect, useState, type FormEvent } from 'react';
import { Mail, MessageCircle, CheckCircle2, AlertCircle, Send, Compass } from 'lucide-react';
import {
  PROJECT_TYPE_OPTIONS,
  QUICK_SOLUTION_FINDER,
  SITE_CONFIG,
} from '../data/siteContent';

export function Contact({ preselectedType }: { preselectedType: string }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    projectType: preselectedType,
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  useEffect(() => {
    setForm((prev) => ({ ...prev, projectType: preselectedType }));
  }, [preselectedType]);

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.contact.whatsappDefaultText
  )}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      if (SITE_CONFIG.contact.web3formsAccessKey === 'REPLACE_WITH_YOUR_WEB3FORMS_KEY') {
        const subject = encodeURIComponent(`פנייה חדשה מהאתר — ${form.projectType}`);
        const body = encodeURIComponent(
          `שם מלא: ${form.fullName}
טלפון: ${form.phone}
אימייל: ${form.email}
סוג פרויקט: ${form.projectType}

תיאור:
${form.message}`
        );
        window.location.href = `mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${body}`;
        setStatus('success');
        return;
      }

      const res = await fetch(SITE_CONFIG.contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: SITE_CONFIG.contact.web3formsAccessKey,
          subject: `פנייה חדשה באתר — ${form.projectType}`,
          ...form,
        }),
      });

      if (!res.ok) throw new Error('Submission failed');
      setStatus('success');
      setForm({ fullName: '', phone: '', email: '', projectType: 'אתר תדמית', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[36px] border border-[#A8CEE9]/50 bg-gradient-to-br from-[#EDF3F8]/80 via-white to-[#A8CEE9]/20 p-6 sm:p-12 shadow-elevated">
          {/* Interactive Solution Finder */}
          <div className="mb-10 rounded-3xl border border-[#A8CEE9]/50 bg-white/85 p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs font-bold text-[#397DB8]">
              <Compass className="h-4 w-4" />
              <span>לא בטוחים מאיפה להתחיל? בחרו את הכיוון הקרוב ביותר לצורך שלכם:</span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {QUICK_SOLUTION_FINDER.map((item) => {
                const selected = form.projectType === item.mappedType;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, projectType: item.mappedType }))}
                    className={`rounded-2xl border p-4 text-right transition-all ${
                      selected
                        ? 'border-[#397DB8] bg-[#EDF3F8] shadow-sm'
                        : 'border-[#EDF3F8] bg-[#F7F9FC] hover:border-[#A8CEE9]'
                    }`}
                  >
                    <div className="text-sm font-bold text-[#173B60]">{item.title}</div>
                    <div className="mt-1 text-xs leading-relaxed text-[#647487]">{item.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="font-latin text-xs font-bold tracking-[0.18em] text-[#397DB8]">
                  GET IN TOUCH
                </span>
                <h2 className="mt-3 text-3xl font-black leading-tight text-[#173B60] sm:text-4xl">
                  יש לכם רעיון? בואו נהפוך אותו למשהו אמיתי.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#647487]">
                  בין אם אתם מתכננים אתר חדש, רוצים לשדרג את הנוכחות הדיגיטלית שלכם או מחפשים
                  פתרון טכנולוגי שיקל על העבודה שלכם – אשמח לשמוע. ספרו לי קצת על הרעיון ונבדוק
                  יחד מה הדרך הנכונה להתקדם.
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl bg-[#173B60] p-4 text-white transition-all hover:bg-[#397DB8]"
                >
                  <MessageCircle className="h-5 w-5 text-[#75C8C0]" />
                  <div>
                    <div className="text-sm font-bold">שיחה ישירה ב-WhatsApp</div>
                    <div className="text-xs text-white/75">מענה מהיר ואישי</div>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#A8CEE9]/60 bg-white p-4 text-[#173B60] transition-colors hover:border-[#397DB8]"
                >
                  <Mail className="h-5 w-5 text-[#397DB8]" />
                  <div>
                    <div className="text-sm font-bold">שליחת אימייל</div>
                    <div className="font-latin text-xs text-[#647487]">
                      {SITE_CONFIG.contact.email}
                    </div>
                  </div>
                </a>

                <div className="flex flex-wrap gap-2 pt-2">
                  {SITE_CONFIG.contact.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl border border-[#A8CEE9]/50 bg-white px-4 py-2 font-latin text-xs font-semibold text-[#173B60] hover:border-[#397DB8]"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 space-y-4 rounded-3xl bg-white p-6 sm:p-8 shadow-soft border border-[#EDF3F8]"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-semibold text-[#173B60]">
                    שם מלא *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#A8CEE9]/60 bg-[#F7F9FC] px-4 py-3 text-sm text-[#1C2B3A]"
                    placeholder="השם שלכם"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-[#173B60]">
                    טלפון *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#A8CEE9]/60 bg-[#F7F9FC] px-4 py-3 text-sm text-[#1C2B3A]"
                    placeholder="050-0000000"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[#173B60]">
                    כתובת אימייל *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#A8CEE9]/60 bg-[#F7F9FC] px-4 py-3 text-sm text-[#1C2B3A]"
                    placeholder="name@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-sm font-semibold text-[#173B60]"
                  >
                    סוג הפרויקט
                  </label>
                  <select
                    id="projectType"
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#A8CEE9]/60 bg-[#F7F9FC] px-4 py-3 text-sm text-[#1C2B3A]"
                  >
                    {PROJECT_TYPE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-[#173B60]">
                  תיאור קצר של הרעיון או הצורך *
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#A8CEE9]/60 bg-[#F7F9FC] px-4 py-3 text-sm text-[#1C2B3A]"
                  placeholder="ספרו בכמה מילים מה תרצו לבנות או לשפר..."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#173B60] px-8 py-4 font-latin text-sm font-bold tracking-[0.14em] text-white shadow-soft transition-all hover:bg-[#397DB8] disabled:opacity-60"
              >
                <span>{status === 'submitting' ? 'SENDING...' : "LET'S TALK"}</span>
                <Send className="h-4 w-4" />
              </button>

              {status === 'success' && (
                <div className="flex items-center gap-2 rounded-xl bg-[#75C8C0]/20 px-4 py-3 text-sm font-medium text-[#173B60]">
                  <CheckCircle2 className="h-5 w-5 text-[#397DB8]" />
                  <span>תודה רבה! הפנייה התקבלה ואחזור אליכם בהקדם.</span>
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  <AlertCircle className="h-5 w-5" />
                  <span>אירעה שגיאה בשליחה. ניתן לפנות ישירות דרך WhatsApp או האימייל.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
