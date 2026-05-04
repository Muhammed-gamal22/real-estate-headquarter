import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Plan = {
  id: string;
  name: string;
  priceMonthly: number;
  maxProperties: number;
  maxUsers: number;
  features: string[];
  popular?: boolean;
};

export type Invoice = {
  id: string;
  companyId: string;
  amount: number;
  plan: string;
  status: "مدفوعة" | "معلقة" | "متأخرة" | "ملغاة";
  issueDate: string;
  dueDate: string;
  paidDate?: string;
};

export type Ticket = {
  id: string;
  companyId: string;
  subject: string;
  message: string;
  priority: "منخفض" | "متوسط" | "عالى" | "حرج";
  status: "مفتوحة" | "قيد المعالجة" | "تم الحل" | "مغلقة";
  category: "فنى" | "فوترة" | "حساب" | "اقتراح";
  createdAt: string;
  updatedAt: string;
  assignee?: string;
};

export type Announcement = {
  id: string;
  title: string;
  body: string;
  audience: "الكل" | "أساسى" | "احترافى" | "مؤسسى";
  level: "info" | "success" | "warning" | "critical";
  createdAt: string;
  active: boolean;
};

export type ActivityEntry = {
  id: string;
  companyId?: string;
  actor: string;
  action: string;
  target: string;
  at: string;
};

export type PlatformSettings = {
  platformName: string;
  supportEmail: string;
  supportPhone: string;
  trialDays: number;
  currency: string;
  taxRate: number;
  maintenanceMode: boolean;
  allowSignups: boolean;
};

type State = {
  plans: Plan[];
  invoices: Invoice[];
  tickets: Ticket[];
  announcements: Announcement[];
  activity: ActivityEntry[];
  settings: PlatformSettings;
};

type Ctx = State & {
  // plans
  upsertPlan: (p: Plan) => void;
  deletePlan: (id: string) => void;
  // invoices
  addInvoice: (i: Omit<Invoice, "id">) => void;
  updateInvoice: (id: string, p: Partial<Invoice>) => void;
  deleteInvoice: (id: string) => void;
  // tickets
  updateTicket: (id: string, p: Partial<Ticket>) => void;
  addTicket: (t: Omit<Ticket, "id" | "createdAt" | "updatedAt">) => void;
  // announcements
  upsertAnnouncement: (a: Announcement) => void;
  deleteAnnouncement: (id: string) => void;
  // activity
  logActivity: (e: Omit<ActivityEntry, "id" | "at">) => void;
  // settings
  updateSettings: (p: Partial<PlatformSettings>) => void;
};

const KEY = "hq_state_v1";
const uid = () => Math.random().toString(36).slice(2, 10);
const now = () => new Date().toISOString();
const today = () => new Date().toISOString().slice(0, 10);

const seed = (): State => ({
  plans: [
    { id: "p_basic", name: "أساسى", priceMonthly: 299, maxProperties: 50, maxUsers: 5, features: ["إدارة عقارات", "CRM أساسى", "دعم بالبريد"] },
    { id: "p_pro", name: "احترافى", priceMonthly: 799, maxProperties: 250, maxUsers: 20, features: ["كل مزايا الأساسى", "تقارير متقدمة", "API", "دعم أولوية"], popular: true },
    { id: "p_ent", name: "مؤسسى", priceMonthly: 1999, maxProperties: 9999, maxUsers: 100, features: ["كل المزايا", "تخصيص كامل", "مدير حساب مخصص", "SLA"] },
  ],
  invoices: [
    { id: "inv_001", companyId: "co_aqari", amount: 1999, plan: "مؤسسى", status: "مدفوعة", issueDate: "2026-04-01", dueDate: "2026-04-15", paidDate: "2026-04-08" },
    { id: "inv_002", companyId: "co_almasa", amount: 799, plan: "احترافى", status: "مدفوعة", issueDate: "2026-04-01", dueDate: "2026-04-15", paidDate: "2026-04-12" },
    { id: "inv_003", companyId: "co_khaleej", amount: 299, plan: "أساسى", status: "معلقة", issueDate: "2026-04-20", dueDate: "2026-05-05" },
    { id: "inv_004", companyId: "co_aqari", amount: 1999, plan: "مؤسسى", status: "مدفوعة", issueDate: "2026-03-01", dueDate: "2026-03-15", paidDate: "2026-03-10" },
    { id: "inv_005", companyId: "co_almasa", amount: 799, plan: "احترافى", status: "متأخرة", issueDate: "2026-02-01", dueDate: "2026-02-15" },
  ],
  tickets: [
    { id: "tk_001", companyId: "co_aqari", subject: "تعطل تصدير التقارير PDF", message: "لما بنحاول نصدر تقرير المبيعات بصيغة PDF بيظهر خطأ.", priority: "عالى", status: "قيد المعالجة", category: "فنى", createdAt: "2026-04-22T09:00:00Z", updatedAt: "2026-04-23T10:00:00Z", assignee: "م. أحمد" },
    { id: "tk_002", companyId: "co_almasa", subject: "استفسار عن الفاتورة الأخيرة", message: "ممكن تفاصيل الضريبة فى فاتورة شهر مارس؟", priority: "متوسط", status: "مفتوحة", category: "فوترة", createdAt: "2026-04-25T12:00:00Z", updatedAt: "2026-04-25T12:00:00Z" },
    { id: "tk_003", companyId: "co_khaleej", subject: "ترقية الباقة", message: "نريد ترقية الباقة للاحترافى.", priority: "منخفض", status: "تم الحل", category: "حساب", createdAt: "2026-04-18T08:00:00Z", updatedAt: "2026-04-20T15:00:00Z", assignee: "أ. سارة" },
  ],
  announcements: [
    { id: "an_001", title: "تحديث جديد للمنصة v2.4", body: "أضفنا تقارير أداء فرق المبيعات وتحسينات للأداء.", audience: "الكل", level: "info", createdAt: "2026-04-15", active: true },
    { id: "an_002", title: "صيانة مجدولة الجمعة", body: "صيانة 30 دقيقة الجمعة 2 صباحًا بتوقيت الرياض.", audience: "الكل", level: "warning", createdAt: "2026-04-25", active: true },
  ],
  activity: [
    { id: "ac_001", actor: "Super Admin", action: "أضاف شركة", target: "مجموعة الخليج العقارية", at: "2026-04-25T10:00:00Z", companyId: "co_khaleej" },
    { id: "ac_002", actor: "Super Admin", action: "أصدر فاتورة", target: "INV-003", at: "2026-04-20T09:00:00Z", companyId: "co_khaleej" },
    { id: "ac_003", actor: "م. أحمد", action: "حدّث تذكرة", target: "TK-001", at: "2026-04-23T10:00:00Z", companyId: "co_aqari" },
    { id: "ac_004", actor: "Super Admin", action: "نشر إعلان", target: "تحديث جديد للمنصة v2.4", at: "2026-04-15T08:00:00Z" },
  ],
  settings: {
    platformName: "عقارى SaaS",
    supportEmail: "support@aqari-saas.com",
    supportPhone: "+966 11 000 0000",
    trialDays: 14,
    currency: "ر.س",
    taxRate: 15,
    maintenanceMode: false,
    allowSignups: true,
  },
});

const load = (): State => {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...seed(), ...JSON.parse(raw) };
  } catch {}
  return seed();
};

const HqContext = createContext<Ctx | null>(null);

export const HqProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<State>(() => load());
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(state)); }, [state]);

  const value: Ctx = {
    ...state,
    upsertPlan: (p) => setState((s) => ({ ...s, plans: s.plans.find(x => x.id === p.id) ? s.plans.map(x => x.id === p.id ? p : x) : [...s.plans, p] })),
    deletePlan: (id) => setState((s) => ({ ...s, plans: s.plans.filter(p => p.id !== id) })),
    addInvoice: (i) => setState((s) => ({ ...s, invoices: [{ ...i, id: "inv_" + uid() }, ...s.invoices] })),
    updateInvoice: (id, p) => setState((s) => ({ ...s, invoices: s.invoices.map(x => x.id === id ? { ...x, ...p } : x) })),
    deleteInvoice: (id) => setState((s) => ({ ...s, invoices: s.invoices.filter(x => x.id !== id) })),
    updateTicket: (id, p) => setState((s) => ({ ...s, tickets: s.tickets.map(x => x.id === id ? { ...x, ...p, updatedAt: now() } : x) })),
    addTicket: (t) => setState((s) => ({ ...s, tickets: [{ ...t, id: "tk_" + uid(), createdAt: now(), updatedAt: now() }, ...s.tickets] })),
    upsertAnnouncement: (a) => setState((s) => ({ ...s, announcements: s.announcements.find(x => x.id === a.id) ? s.announcements.map(x => x.id === a.id ? a : x) : [a, ...s.announcements] })),
    deleteAnnouncement: (id) => setState((s) => ({ ...s, announcements: s.announcements.filter(a => a.id !== id) })),
    logActivity: (e) => setState((s) => ({ ...s, activity: [{ ...e, id: "ac_" + uid(), at: now() }, ...s.activity].slice(0, 200) })),
    updateSettings: (p) => setState((s) => ({ ...s, settings: { ...s.settings, ...p } })),
  };

  return <HqContext.Provider value={value}>{children}</HqContext.Provider>;
};

export const useHq = () => {
  const ctx = useContext(HqContext);
  if (!ctx) throw new Error("useHq must be used within HqProvider");
  return ctx;
};

export { uid as hqUid, today as hqToday };
