import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Bed, Bath, Maximize, SlidersHorizontal } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { properties, formatPrice } from "@/data/siteData";

const cities = ["جميع المدن", "الرياض", "جدة", "الدمام"];
const types = ["جميع الأنواع", "فيلا", "شقة", "بنتهاوس", "مكتب"];
const purposes = ["الكل", "للبيع", "للإيجار"];

const PropertiesList = () => {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("جميع المدن");
  const [type, setType] = useState("جميع الأنواع");
  const [purpose, setPurpose] = useState("الكل");
  const [sort, setSort] = useState("newest");

  const filtered = useMemo(() => {
    let res = properties.filter((p) => {
      if (search && !p.title.includes(search) && !p.location.includes(search)) return false;
      if (city !== "جميع المدن" && p.city !== city) return false;
      if (type !== "جميع الأنواع" && p.type !== type) return false;
      if (purpose !== "الكل" && p.purpose !== purpose) return false;
      return true;
    });
    if (sort === "price-asc") res = [...res].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") res = [...res].sort((a, b) => b.price - a.price);
    if (sort === "area-desc") res = [...res].sort((a, b) => b.area - a.area);
    return res;
  }, [search, city, type, purpose, sort]);

  return (
    <SiteLayout>
      {/* Page Header */}
      <section className="pt-32 pb-12 bg-[hsl(220_30%_5%)] border-b border-[hsl(40_30%_25%/0.2)]">
        <div className="container mx-auto">
          <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">العقارات</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-3">استعرض جميع العقارات</h1>
          <p className="text-[hsl(40_10%_65%)]">{filtered.length} عقار متاح حالياً</p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 sticky top-20 bg-[hsl(220_30%_7%/0.95)] backdrop-blur-xl z-30 border-b border-[hsl(40_30%_25%/0.2)]">
        <div className="container mx-auto">
          <div className="lux-card rounded-2xl p-4 grid grid-cols-1 md:grid-cols-6 gap-3 items-center">
            <div className="md:col-span-2 flex items-center gap-2 bg-[hsl(220_30%_5%)] border border-[hsl(40_30%_25%/0.3)] rounded-lg px-4 py-3">
              <Search className="w-4 h-4 text-[hsl(40_70%_60%)]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ابحث عن عقار..."
                className="bg-transparent text-sm text-white outline-none w-full placeholder:text-[hsl(40_10%_55%)]"
              />
            </div>
            <select value={city} onChange={(e) => setCity(e.target.value)} className="bg-[hsl(220_30%_5%)] border border-[hsl(40_30%_25%/0.3)] rounded-lg px-3 py-3 text-sm text-white outline-none">
              {cities.map((c) => <option key={c} className="bg-[hsl(220_30%_10%)]">{c}</option>)}
            </select>
            <select value={type} onChange={(e) => setType(e.target.value)} className="bg-[hsl(220_30%_5%)] border border-[hsl(40_30%_25%/0.3)] rounded-lg px-3 py-3 text-sm text-white outline-none">
              {types.map((t) => <option key={t} className="bg-[hsl(220_30%_10%)]">{t}</option>)}
            </select>
            <select value={purpose} onChange={(e) => setPurpose(e.target.value)} className="bg-[hsl(220_30%_5%)] border border-[hsl(40_30%_25%/0.3)] rounded-lg px-3 py-3 text-sm text-white outline-none">
              {purposes.map((p) => <option key={p} className="bg-[hsl(220_30%_10%)]">{p}</option>)}
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-[hsl(220_30%_5%)] border border-[hsl(40_30%_25%/0.3)] rounded-lg px-3 py-3 text-sm text-white outline-none">
              <option value="newest" className="bg-[hsl(220_30%_10%)]">الأحدث</option>
              <option value="price-asc" className="bg-[hsl(220_30%_10%)]">السعر: الأقل</option>
              <option value="price-desc" className="bg-[hsl(220_30%_10%)]">السعر: الأعلى</option>
              <option value="area-desc" className="bg-[hsl(220_30%_10%)]">المساحة: الأكبر</option>
            </select>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-12">
        <div className="container mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <SlidersHorizontal className="w-12 h-12 mx-auto text-[hsl(40_30%_30%)] mb-4" />
              <p className="text-[hsl(40_10%_65%)]">لا توجد نتائج مطابقة لبحثك</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p) => (
                <Link key={p.id} to={`/properties/${p.id}`} className="group lux-card rounded-2xl overflow-hidden hover:luxury-shadow transition-all duration-500">
                  <div className="relative h-64 overflow-hidden">
                    <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[hsl(220_30%_5%)] to-transparent" />
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full gold-gradient text-xs font-semibold text-[hsl(220_30%_10%)]">{p.purpose}</div>
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[hsl(220_30%_5%/0.6)] backdrop-blur-sm border gold-border text-xs font-medium text-[hsl(40_70%_60%)]">{p.type}</div>
                  </div>
                  <div className="p-6 space-y-4">
                    <h3 className="font-heading font-bold text-xl text-white group-hover:text-[hsl(40_70%_60%)] transition-colors">{p.title}</h3>
                    <p className="text-sm text-[hsl(40_10%_65%)] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />{p.location}
                    </p>
                    <div className="flex items-center justify-between text-xs text-[hsl(40_10%_65%)] pb-4 border-b border-[hsl(40_30%_25%/0.2)]">
                      {p.beds > 0 && <span className="flex items-center gap-1.5"><Bed className="w-4 h-4 text-[hsl(40_70%_60%)]" />{p.beds}</span>}
                      {p.baths > 0 && <span className="flex items-center gap-1.5"><Bath className="w-4 h-4 text-[hsl(40_70%_60%)]" />{p.baths}</span>}
                      <span className="flex items-center gap-1.5"><Maximize className="w-4 h-4 text-[hsl(40_70%_60%)]" />{p.area} م²</span>
                    </div>
                    <p className="text-2xl font-heading font-bold gold-text">{formatPrice(p.price)} <span className="text-xs text-[hsl(40_10%_65%)] font-normal">ر.س</span></p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
};

export default PropertiesList;
