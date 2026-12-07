import { ArrowLeft, CheckCircle2, Database, Sparkles, Webhook, Send } from 'lucide-react';

export function ServiceVisual({ type }: { type: 'web' | 'solutions' | 'ai' }) {
  if (type === 'web') {
    return (
      <div className="relative rounded-3xl border border-[#A8CEE9]/50 bg-gradient-to-br from-[#EDF3F8] via-white to-[#A8CEE9]/25 p-5 sm:p-7 shadow-soft">
        <div className="overflow-hidden rounded-2xl border border-[#173B60]/10 bg-white shadow-elevated">
          <div className="flex items-center justify-between border-b border-[#EDF3F8] bg-[#F7F9FC] px-4 py-2.5">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#A8CEE9]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#75C8C0]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#397DB8]" />
            </div>
            <div className="rounded-md bg-white px-3 py-0.5 font-latin text-[10px] text-[#647487]">
              studio-brand.co.il
            </div>
          </div>
          <div className="grid grid-cols-12 gap-4 p-5">
            <div className="col-span-7 space-y-2.5">
              <div className="h-2 w-20 rounded-full bg-[#75C8C0]/70" />
              <div className="h-4 w-4/5 rounded-md bg-[#173B60]" />
              <div className="h-4 w-3/5 rounded-md bg-[#397DB8]/80" />
              <div className="h-2 w-full rounded-full bg-[#EDF3F8]" />
              <div className="h-2 w-5/6 rounded-full bg-[#EDF3F8]" />
              <div className="flex gap-2 pt-2">
                <div className="h-7 w-20 rounded-lg bg-[#173B60]" />
                <div className="h-7 w-16 rounded-lg border border-[#A8CEE9]" />
              </div>
            </div>
            <div className="col-span-5 rounded-xl bg-gradient-to-br from-[#173B60] to-[#397DB8] p-3 text-white">
              <div className="h-full rounded-lg border border-white/20 bg-white/10 p-2.5 flex flex-col justify-between">
                <div className="h-2 w-10 rounded-full bg-[#75C8C0]" />
                <div className="space-y-1.5">
                  <div className="h-2 w-full rounded bg-white/70" />
                  <div className="h-2 w-2/3 rounded bg-white/40" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 w-36 rounded-2xl border-2 border-[#173B60] bg-white p-2.5 shadow-elevated sm:absolute sm:bottom-4 sm:left-4 sm:mt-0">
          <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-[#EDF3F8]" />
          <div className="space-y-2">
            <div className="h-12 rounded-lg bg-gradient-to-br from-[#397DB8] to-[#75C8C0]" />
            <div className="h-2.5 w-4/5 rounded bg-[#173B60]" />
            <div className="h-2 w-full rounded bg-[#EDF3F8]" />
            <div className="h-6 w-full rounded-md bg-[#173B60]" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'solutions') {
    return (
      <div className="rounded-3xl border border-[#A8CEE9]/50 bg-white p-5 sm:p-6 shadow-soft">
        <div className="flex items-center justify-between border-b border-[#EDF3F8] pb-4">
          <div>
            <div className="font-latin text-[11px] font-bold tracking-wider text-[#397DB8]">
              CUSTOM OPERATIONS DASHBOARD
            </div>
            <div className="text-sm font-bold text-[#173B60]">מרכז ניהול מידע ותהליכים</div>
          </div>
          <span className="rounded-full bg-[#75C8C0]/20 px-3 py-1 font-latin text-xs font-semibold text-[#173B60]">
            LIVE UI
          </span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { label: 'תהליכים פעילים', val: '18', bar: 'w-4/5 bg-[#397DB8]' },
            { label: 'משימות לטיפול', val: '06', bar: 'w-2/5 bg-[#75C8C0]' },
            { label: 'סנכרון מערכות', val: 'API', bar: 'w-full bg-[#173B60]' },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-2xl bg-[#F7F9FC] p-3 border border-[#EDF3F8]">
              <div className="text-[11px] text-[#647487]">{kpi.label}</div>
              <div className="mt-1 font-latin text-lg font-extrabold text-[#173B60]">{kpi.val}</div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-[#EDF3F8]">
                <div className={`h-1.5 rounded-full ${kpi.bar}`} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-[#F7F9FC] p-4 border border-[#EDF3F8]">
          <div className="flex items-end justify-between gap-2 h-24">
            {[42, 68, 54, 86, 72, 94, 80].map((height, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <div
                  style={{ height: `${height}%` }}
                  className={`w-full rounded-t-lg transition-all ${
                    idx === 5 ? 'bg-[#173B60]' : idx % 2 === 0 ? 'bg-[#A8CEE9]' : 'bg-[#397DB8]'
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const nodes = [
    { icon: Webhook, label: 'קליטת קלט', sub: 'טופס / מייל / מערכת', tone: 'bg-[#EDF3F8] text-[#173B60]' },
    { icon: Sparkles, label: 'עיבוד וסיווג AI', sub: 'ניתוח צורך וחילוץ נתונים', tone: 'bg-[#9B8AFB]/15 text-[#5B46D9]' },
    { icon: Database, label: 'ארגון וחיבור', sub: 'CRM / מסד נתונים', tone: 'bg-[#75C8C0]/20 text-[#173B60]' },
    { icon: Send, label: 'פלט ופעולה', sub: 'מענה אוטומטי / דוח', tone: 'bg-[#173B60] text-white' },
  ];

  return (
    <div className="rounded-3xl border border-[#9B8AFB]/30 bg-gradient-to-br from-[#F7F9FC] via-white to-[#9B8AFB]/10 p-5 sm:p-6 shadow-soft">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-latin text-[11px] font-bold tracking-[0.14em] text-[#5B46D9]">
          AUTOMATED AI WORKFLOW
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#173B60]">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#75C8C0]" />
          זרימה מבוקרת
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          return (
            <div
              key={node.label}
              className="relative flex items-center gap-3 rounded-2xl border border-[#A8CEE9]/40 bg-white p-3.5 shadow-sm"
            >
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${node.tone}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-latin text-[10px] font-bold text-[#647487]">0{index + 1}</span>
                  <span className="text-sm font-bold text-[#173B60] truncate">{node.label}</span>
                </div>
                <div className="text-xs text-[#647487] truncate">{node.sub}</div>
              </div>
              {index < nodes.length - 1 && (
                <ArrowLeft className="hidden sm:block absolute -left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#397DB8] bg-white rounded-full" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
