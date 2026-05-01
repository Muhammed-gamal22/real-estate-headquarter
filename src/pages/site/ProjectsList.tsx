import { Link } from "react-router-dom";
import { MapPin, Building2, Calendar, ArrowLeft } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import { projects, formatPrice } from "@/data/siteData";

const statusColor: Record<string, string> = {
  "قيد الإنشاء": "bg-[hsl(38_92%_50%/0.15)] text-[hsl(38_92%_60%)] border-[hsl(38_92%_50%/0.3)]",
  "مكتمل": "bg-[hsl(152_60%_42%/0.15)] text-[hsl(152_60%_55%)] border-[hsl(152_60%_42%/0.3)]",
  "للبيع": "bg-[hsl(40_70%_55%/0.15)] text-[hsl(40_70%_60%)] border-[hsl(40_70%_55%/0.3)]",
};

const ProjectsList = () => {
  return (
    <SiteLayout>
      <section className="pt-32 pb-12 bg-[hsl(220_30%_5%)] border-b border-[hsl(40_30%_25%/0.2)]">
        <div className="container mx-auto">
          <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">المشاريع</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-3">مشاريعنا الرائدة</h1>
          <p className="text-[hsl(40_10%_65%)]">{projects.length} مشروع تطويري متميز</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto space-y-8">
          {projects.map((proj, idx) => (
            <Link
              key={proj.id}
              to={`/projects/${proj.id}`}
              className={`group lux-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-0 hover:luxury-shadow transition-all duration-500 ${
                idx % 2 === 1 ? "lg:[direction:ltr]" : ""
              }`}
            >
              <div className="relative h-80 lg:h-auto overflow-hidden">
                <img src={proj.image} alt={proj.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(220_30%_5%/0.6)] to-transparent" />
                <span className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-semibold border ${statusColor[proj.status]}`}>{proj.status}</span>
              </div>
              <div className="p-8 lg:p-12 [direction:rtl] flex flex-col justify-center">
                <p className="text-[10px] uppercase tracking-widest gold-text font-semibold mb-3">{proj.developer}</p>
                <h2 className="text-3xl font-heading font-bold text-white mb-3 group-hover:text-[hsl(40_70%_60%)] transition-colors">{proj.name}</h2>
                <p className="text-sm text-[hsl(40_15%_85%)] flex items-center gap-2 mb-5">
                  <MapPin className="w-4 h-4 text-[hsl(40_70%_60%)]" />{proj.location}
                </p>
                <p className="text-[hsl(40_10%_65%)] leading-relaxed mb-6">{proj.description}</p>

                <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-[hsl(40_30%_25%/0.2)]">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-[hsl(40_10%_55%)] mb-1">الوحدات</p>
                    <p className="text-lg font-heading font-bold text-white flex items-center gap-1.5"><Building2 className="w-4 h-4 text-[hsl(40_70%_60%)]" />{proj.units}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-[hsl(40_10%_55%)] mb-1">التسليم</p>
                    <p className="text-lg font-heading font-bold text-white flex items-center gap-1.5"><Calendar className="w-4 h-4 text-[hsl(40_70%_60%)]" />{proj.deliveryDate}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-[hsl(40_10%_55%)] mb-1">يبدأ من</p>
                    <p className="text-lg font-heading font-bold gold-text">{formatPrice(proj.startPrice)}</p>
                  </div>
                </div>

                {proj.status === "قيد الإنشاء" && (
                  <div className="mb-5">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="text-[hsl(40_10%_65%)]">نسبة الإنجاز</span>
                      <span className="text-[hsl(40_70%_60%)] font-semibold">{proj.progress}%</span>
                    </div>
                    <div className="h-1.5 bg-[hsl(220_30%_5%)] rounded-full overflow-hidden">
                      <div className="h-full gold-gradient" style={{ width: `${proj.progress}%` }} />
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2 text-[hsl(40_70%_60%)] text-sm font-medium">
                  استكشف المشروع
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-2 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
};

export default ProjectsList;
