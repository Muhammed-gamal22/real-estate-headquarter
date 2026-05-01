import { Link, useParams } from "react-router-dom";
import { MapPin, Building2, Calendar, Check, ArrowRight, Bed, Bath, Maximize } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { projects, properties, formatPrice } from "@/data/siteData";
import LeadForm from "@/components/site/LeadForm";

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    return (
      <SiteLayout>
        <div className="container mx-auto py-40 text-center">
          <h1 className="text-3xl font-heading font-bold text-white mb-4">المشروع غير موجود</h1>
          <Button asChild className="gold-gradient text-[hsl(220_30%_10%)]">
            <Link to="/projects">العودة للمشاريع</Link>
          </Button>
        </div>
      </SiteLayout>
    );
  }

  const projectUnits = properties.filter((p) => p.projectId === project.id);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
        <img src={project.image} alt={project.name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-gradient-overlay" />
        <div className="container mx-auto relative z-10 pb-16">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 text-xs text-[hsl(40_10%_75%)] mb-2">
              <Link to="/" className="hover:text-[hsl(40_70%_60%)]">الرئيسية</Link>
              <ArrowRight className="w-3 h-3 rotate-180" />
              <Link to="/projects" className="hover:text-[hsl(40_70%_60%)]">المشاريع</Link>
            </div>
            <p className="text-xs tracking-widest uppercase gold-text font-semibold">{project.developer}</p>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white">{project.name}</h1>
            <p className="text-lg text-[hsl(40_15%_85%)] flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[hsl(40_70%_60%)]" />{project.location}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Building2, label: "عدد الوحدات", value: project.units },
                { icon: Calendar, label: "تاريخ التسليم", value: project.deliveryDate },
                { icon: MapPin, label: "الحالة", value: project.status },
                { icon: Maximize, label: "يبدأ من", value: `${formatPrice(project.startPrice)} ر.س` },
              ].map((s, i) => (
                <div key={i} className="lux-card rounded-2xl p-5 text-center">
                  <s.icon className="w-6 h-6 text-[hsl(40_70%_60%)] mx-auto mb-3" />
                  <p className="text-[10px] uppercase tracking-widest text-[hsl(40_10%_55%)] mb-1">{s.label}</p>
                  <p className="font-heading font-bold text-white text-sm">{s.value}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="lux-card rounded-2xl p-8">
              <h2 className="text-2xl font-heading font-bold text-white mb-4">عن المشروع</h2>
              <p className="text-[hsl(40_15%_85%)] leading-loose">{project.description}</p>
              {project.status === "قيد الإنشاء" && (
                <div className="mt-6 pt-6 border-t border-[hsl(40_30%_25%/0.2)]">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-[hsl(40_15%_85%)] font-medium">نسبة الإنجاز</span>
                    <span className="gold-text font-bold">{project.progress}%</span>
                  </div>
                  <div className="h-2 bg-[hsl(220_30%_5%)] rounded-full overflow-hidden">
                    <div className="h-full gold-gradient" style={{ width: `${project.progress}%` }} />
                  </div>
                </div>
              )}
            </div>

            {/* Amenities */}
            <div className="lux-card rounded-2xl p-8">
              <h2 className="text-2xl font-heading font-bold text-white mb-6">المرافق والخدمات</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {project.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-3 p-3 rounded-lg bg-[hsl(220_30%_5%)]">
                    <div className="w-7 h-7 rounded-full gold-gradient flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-[hsl(220_30%_10%)]" />
                    </div>
                    <span className="text-sm text-[hsl(40_15%_85%)]">{a}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery */}
            {project.gallery.length > 1 && (
              <div className="lux-card rounded-2xl p-8">
                <h2 className="text-2xl font-heading font-bold text-white mb-6">معرض الصور</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {project.gallery.map((g, i) => (
                    <div key={i} className="aspect-square rounded-xl overflow-hidden">
                      <img src={g} alt="" loading="lazy" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Units */}
            {projectUnits.length > 0 && (
              <div>
                <h2 className="text-2xl font-heading font-bold text-white mb-6">الوحدات المتاحة</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projectUnits.map((u) => (
                    <Link key={u.id} to={`/properties/${u.id}`} className="lux-card rounded-xl overflow-hidden flex group">
                      <img src={u.image} alt={u.title} loading="lazy" className="w-32 h-32 object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="flex-1 p-4">
                        <h4 className="font-heading font-bold text-white mb-1 group-hover:text-[hsl(40_70%_60%)] transition-colors">{u.title}</h4>
                        <div className="flex items-center gap-3 text-xs text-[hsl(40_10%_65%)] mb-2">
                          {u.beds > 0 && <span className="flex items-center gap-1"><Bed className="w-3 h-3" />{u.beds}</span>}
                          {u.baths > 0 && <span className="flex items-center gap-1"><Bath className="w-3 h-3" />{u.baths}</span>}
                          <span className="flex items-center gap-1"><Maximize className="w-3 h-3" />{u.area}م²</span>
                        </div>
                        <p className="text-sm font-heading font-bold gold-text">{formatPrice(u.price)} ر.س</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            <div className="lux-card rounded-2xl p-6 sticky top-28">
              <h3 className="text-lg font-heading font-bold text-white mb-1">سجل اهتمامك</h3>
              <p className="text-xs text-[hsl(40_10%_65%)] mb-5">احصل على كتيب المشروع الكامل وأفضل الأسعار</p>
              <LeadForm propertyTitle={project.name} />
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default ProjectDetail;
