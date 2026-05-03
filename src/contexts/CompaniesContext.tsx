import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type SubscriptionPlan = "أساسى" | "احترافى" | "مؤسسى";
export type SubscriptionStatus = "نشط" | "منتهى" | "تجريبى";

export type Company = {
  id: string;
  name: string;
  logo?: string;
  email: string;
  phone: string;
  address: string;
  commercialRegister: string;
  plan: SubscriptionPlan;
  subscriptionStatus: SubscriptionStatus;
  renewalDate: string;
  createdAt: string;
};

export type CompanyProperty = {
  id: string;
  title: string;
  location: string;
  price: number;
  beds: number;
  baths: number;
  area: number;
  type: string;
  status: "متاح" | "محجوز" | "مباع";
  image: string;
};

export type CompanyProject = {
  id: string;
  name: string;
  location: string;
  units: number;
  sold: number;
  progress: number;
  status: "قيد التنفيذ" | "مكتمل" | "تخطيط";
  endDate: string;
  manager: string;
  budget: number;
};

export type CompanyUnit = {
  id: string;
  name: string;
  project: string;
  type: string;
  beds: number;
  baths: number;
  area: number;
  price: number;
  status: "متاح" | "محجوز" | "مباع";
};

export type CompanyLead = {
  id: string;
  name: string;
  phone: string;
  email: string;
  property: string;
  source: string;
  stage: "جديد" | "متابعة" | "تفاوض" | "مغلق" | "ملغي";
  date: string;
  notes: string;
};

export type CompanyUser = {
  id: string;
  name: string;
  email: string;
  role: "مدير النظام" | "مدير مبيعات" | "وكيل مبيعات" | "محاسب";
  status: "نشط" | "غير نشط";
  lastLogin: string;
};

export type CompanyData = {
  properties: CompanyProperty[];
  projects: CompanyProject[];
  units: CompanyUnit[];
  leads: CompanyLead[];
  users: CompanyUser[];
};

type State = {
  companies: Company[];
  data: Record<string, CompanyData>;
};

type Ctx = State & {
  // companies
  addCompany: (c: Omit<Company, "id" | "createdAt">) => string;
  updateCompany: (id: string, c: Partial<Company>) => void;
  deleteCompany: (id: string) => void;
  getCompany: (id: string) => Company | undefined;
  getData: (id: string) => CompanyData;
  // generic CRUD per resource
  addItem: <K extends keyof CompanyData>(companyId: string, key: K, item: CompanyData[K][number]) => void;
  updateItem: <K extends keyof CompanyData>(companyId: string, key: K, id: string, item: Partial<CompanyData[K][number]>) => void;
  deleteItem: <K extends keyof CompanyData>(companyId: string, key: K, id: string) => void;
};

const STORAGE_KEY = "saas_companies_v1";

const uid = () => Math.random().toString(36).slice(2, 10);

const emptyData = (): CompanyData => ({
  properties: [],
  projects: [],
  units: [],
  leads: [],
  users: [],
});

const seed = (): State => {
  const c1: Company = {
    id: "co_aqari",
    name: "شركة عقارى للتطوير",
    email: "info@aqari.sa",
    phone: "+966 11 234 5678",
    address: "الرياض، حى العليا، طريق الملك فهد",
    commercialRegister: "1010123456",
    plan: "مؤسسى",
    subscriptionStatus: "نشط",
    renewalDate: "2026-12-31",
    createdAt: "2024-01-15",
  };
  const c2: Company = {
    id: "co_almasa",
    name: "مؤسسة الماسة العقارية",
    email: "contact@almasa.sa",
    phone: "+966 12 345 6789",
    address: "جدة، حى الروضة",
    commercialRegister: "4030567890",
    plan: "احترافى",
    subscriptionStatus: "نشط",
    renewalDate: "2026-08-20",
    createdAt: "2024-05-10",
  };
  const c3: Company = {
    id: "co_khaleej",
    name: "مجموعة الخليج العقارية",
    email: "info@khaleej.sa",
    phone: "+966 13 456 7890",
    address: "الدمام، حى الشاطئ",
    commercialRegister: "2050123456",
    plan: "أساسى",
    subscriptionStatus: "تجريبى",
    renewalDate: "2026-06-01",
    createdAt: "2025-04-25",
  };

  const data: Record<string, CompanyData> = {
    [c1.id]: {
      properties: [
        { id: uid(), title: "فيلا فاخرة فى حى النرجس", location: "الرياض، حى النرجس", price: 3500000, beds: 5, baths: 4, area: 450, type: "فيلا", status: "متاح", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=250&fit=crop" },
        { id: uid(), title: "شقة استوديو فى العليا", location: "الرياض، حى العليا", price: 420000, beds: 1, baths: 1, area: 65, type: "شقة", status: "مباع", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=250&fit=crop" },
        { id: uid(), title: "فيلا دوبلكس فى الشفا", location: "الرياض، حى الشفا", price: 2800000, beds: 6, baths: 5, area: 520, type: "فيلا", status: "متاح", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=250&fit=crop" },
      ],
      projects: [
        { id: uid(), name: "كمبوند النرجس الذهبى", location: "الرياض، حى النرجس", units: 120, sold: 78, progress: 65, status: "قيد التنفيذ", endDate: "2026-12", manager: "م. خالد العمرى", budget: 45000000 },
        { id: uid(), name: "فلل حى الياسمين", location: "الرياض، حى الياسمين", units: 30, sold: 30, progress: 100, status: "مكتمل", endDate: "2024-06", manager: "م. عبدالله السلمان", budget: 25000000 },
      ],
      units: [
        { id: uid(), name: "وحدة A-101", project: "كمبوند النرجس الذهبى", type: "شقة", beds: 3, baths: 2, area: 165, price: 750000, status: "متاح" },
        { id: uid(), name: "وحدة A-102", project: "كمبوند النرجس الذهبى", type: "شقة", beds: 2, baths: 1, area: 120, price: 520000, status: "محجوز" },
        { id: uid(), name: "فيلا V-01", project: "فلل حى الياسمين", type: "فيلا", beds: 5, baths: 4, area: 400, price: 2500000, status: "مباع" },
      ],
      leads: [
        { id: uid(), name: "أحمد محمد", phone: "0501234567", email: "ahmed@email.com", property: "فيلا حى النرجس", source: "موقع إلكترونى", stage: "جديد", date: "2026-04-20", notes: "مهتم بالفلل الفاخرة" },
        { id: uid(), name: "نورة السلمان", phone: "0567778899", email: "noura@email.com", property: "شقة العليا", source: "موقع إلكترونى", stage: "مغلق", date: "2026-03-12", notes: "تم البيع" },
      ],
      users: [
        { id: uid(), name: "أحمد محمد", email: "ahmed@aqari.sa", role: "مدير النظام", status: "نشط", lastLogin: "منذ ساعة" },
        { id: uid(), name: "سارة العتيبى", email: "sara@aqari.sa", role: "مدير مبيعات", status: "نشط", lastLogin: "منذ 3 ساعات" },
      ],
    },
    [c2.id]: {
      properties: [
        { id: uid(), name: "شقة مودرن فى الروضة", location: "جدة، حى الروضة", price: 850000, beds: 3, baths: 2, area: 180, type: "شقة", status: "متاح", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=250&fit=crop" } as any,
        { id: uid(), title: "بنتهاوس الواجهة البحرية", location: "جدة، الكورنيش", price: 5200000, beds: 4, baths: 5, area: 380, type: "بنتهاوس", status: "متاح", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=250&fit=crop" } as any,
      ].map((p: any) => ({ ...p, title: p.title || p.name })) as CompanyProperty[],
      projects: [
        { id: uid(), name: "أبراج الواجهة البحرية", location: "كورنيش جدة", units: 280, sold: 200, progress: 92, status: "قيد التنفيذ", endDate: "2025-03", manager: "م. سعد الحربى", budget: 120000000 },
      ],
      units: [
        { id: uid(), name: "وحدة B-201", project: "أبراج الواجهة البحرية", type: "شقة", beds: 4, baths: 3, area: 220, price: 980000, status: "مباع" },
      ],
      leads: [
        { id: uid(), name: "سارة العتيبى", phone: "0559876543", email: "sara@email.com", property: "شقة الروضة", source: "إعلان", stage: "متابعة", date: "2026-04-15", notes: "تحتاج تمويل عقارى" },
      ],
      users: [
        { id: uid(), name: "خالد الغامدى", email: "khaled@almasa.sa", role: "مدير النظام", status: "نشط", lastLogin: "اليوم" },
      ],
    },
    [c3.id]: {
      properties: [],
      projects: [
        { id: uid(), name: "ريف الشرقية", location: "الدمام، حى الشاطئ", units: 85, sold: 12, progress: 35, status: "قيد التنفيذ", endDate: "2026-09", manager: "م. فيصل الغامدى", budget: 80000000 },
      ],
      units: [],
      leads: [],
      users: [
        { id: uid(), name: "فهد الحربى", email: "fahad@khaleej.sa", role: "مدير النظام", status: "نشط", lastLogin: "منذ يوم" },
      ],
    },
  };

  return { companies: [c1, c2, c3], data };
};

const load = (): State => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return seed();
};

const CompaniesContext = createContext<Ctx | null>(null);

export const CompaniesProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<State>(() => load());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value: Ctx = {
    ...state,
    addCompany: (c) => {
      const id = "co_" + uid();
      const company: Company = { ...c, id, createdAt: new Date().toISOString().slice(0, 10) };
      setState((s) => ({
        companies: [...s.companies, company],
        data: { ...s.data, [id]: emptyData() },
      }));
      return id;
    },
    updateCompany: (id, patch) =>
      setState((s) => ({
        ...s,
        companies: s.companies.map((c) => (c.id === id ? { ...c, ...patch } : c)),
      })),
    deleteCompany: (id) =>
      setState((s) => {
        const { [id]: _, ...rest } = s.data;
        return { companies: s.companies.filter((c) => c.id !== id), data: rest };
      }),
    getCompany: (id) => state.companies.find((c) => c.id === id),
    getData: (id) => state.data[id] ?? emptyData(),
    addItem: (companyId, key, item) =>
      setState((s) => {
        const cur = s.data[companyId] ?? emptyData();
        return {
          ...s,
          data: { ...s.data, [companyId]: { ...cur, [key]: [...(cur[key] as any[]), item] as any } },
        };
      }),
    updateItem: (companyId, key, id, patch) =>
      setState((s) => {
        const cur = s.data[companyId] ?? emptyData();
        return {
          ...s,
          data: {
            ...s.data,
            [companyId]: {
              ...cur,
              [key]: (cur[key] as any[]).map((i: any) => (i.id === id ? { ...i, ...patch } : i)) as any,
            },
          },
        };
      }),
    deleteItem: (companyId, key, id) =>
      setState((s) => {
        const cur = s.data[companyId] ?? emptyData();
        return {
          ...s,
          data: {
            ...s.data,
            [companyId]: { ...cur, [key]: (cur[key] as any[]).filter((i: any) => i.id !== id) as any },
          },
        };
      }),
  };

  return <CompaniesContext.Provider value={value}>{children}</CompaniesContext.Provider>;
};

export const useCompanies = () => {
  const ctx = useContext(CompaniesContext);
  if (!ctx) throw new Error("useCompanies must be used within CompaniesProvider");
  return ctx;
};

export const newId = uid;
