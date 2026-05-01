import { Link } from "react-router-dom";
import { ArrowLeft, MapPin, Bed, Bath, Maximize, Award, Users, Home as HomeIcon, TrendingUp, Search, Building2, Shield, Sparkles, Star } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { properties, projects, formatPrice } from "@/data/siteData";
import heroImg from "@/assets/hero-villa.jpg";

const Home = () => {
  const featured = properties.slice(0, 3);
  const featuredProjects = projects.slice(0, 3);

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <img
          src={heroImg}
          alt="فيلا فاخرة"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient-overlay" />

        <div className="container mx-auto relative z-10 pt-24 pb-16">
          <div className="max-w-3xl space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border gold-border bg-[hsl(220_30%_5%/0.4)] backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-[hsl(40_70%_60%)]" />
              <span className="text-xs tracking-widest gold-text font-semibold">منصة العقارات الأولى في المملكة</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-bold leading-tight text-balance">
              اكتشف <span className="gold-text">فخامة</span><br />
              السكن العصري
            </h1>
            <p className="text-lg md:text-xl text-[hsl(40_15%_85%)] max-w-2xl leading-relaxed">
              نوفر لك أرقى العقارات والمشاريع السكنية في أفضل المواقع، مع تجربة شراء استثنائية وخدمة متميزة من بداية البحث حتى التسليم.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild size="lg" className="gold-gradient text-[hsl(220_30%_10%)] hover:opacity-90 font-semibold h-14 px-8 text-base">
                <Link to="/properties">
                  استعرض العقارات
                  <ArrowLeft className="w-4 h-4 mr-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 px-8 text-base bg-transparent border-[hsl(40_50%_50%/0.4)] text-white hover:bg-[hsl(40_70%_55%/0.1)] hover:text-[hsl(40_70%_60%)]">
                <Link to="/projects">المشاريع المميزة</Link>
              </Button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-16 lux-card rounded-2xl p-2 max-w-4xl luxury-shadow">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
              <div className="md:col-span-1 px-4 py-3">
                <label className="block text-[10px] tracking-widest uppercase gold-text font-semibold mb-1">المدينة</label>
                <select className="w-full bg-transparent text-white text-sm outline-none">
                  <option className="bg-[hsl(220_30%_10%)]">جميع المدن</option>
                  <option className="bg-[hsl(220_30%_10%)]">الرياض</option>
                  <option className="bg-[hsl(220_30%_10%)]">جدة</option>
                  <option className="bg-[hsl(220_30%_10%)]">الدمام</option>
                </select>
              </div>
              <div className="md:col-span-1 px-4 py-3 md:border-r md:border-l border-[hsl(40_30%_25%/0.3)]">
                <label className="block text-[10px] tracking-widest uppercase gold-text font-semibold mb-1">النوع</label>
                <select className="w-full bg-transparent text-white text-sm outline-none">
                  <option className="bg-[hsl(220_30%_10%)]">جميع الأنواع</option>
                  <option className="bg-[hsl(220_30%_10%)]">فيلا</option>
                  <option className="bg-[hsl(220_30%_10%)]">شقة</option>
                  <option className="bg-[hsl(220_30%_10%)]">بنتهاوس</option>
                </select>
              </div>
              <div className="md:col-span-1 px-4 py-3">
                <label className="block text-[10px] tracking-widest uppercase gold-text font-semibold mb-1">الميزانية</label>
                <select className="w-full bg-transparent text-white text-sm outline-none">
                  <option className="bg-[hsl(220_30%_10%)]">أي ميزانية</option>
                  <option className="bg-[hsl(220_30%_10%)]">حتى مليون</option>
                  <option className="bg-[hsl(220_30%_10%)]">1-3 مليون</option>
                  <option className="bg-[hsl(220_30%_10%)]">3+ مليون</option>
                </select>
              </div>
              <Button asChild className="gold-gradient text-[hsl(220_30%_10%)] h-auto font-semibold m-1">
                <Link to="/properties">
                  <Search className="w-4 h-4 ml-2" />
                  بحث
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 bg-[hsl(220_30%_5%)] border-y border-[hsl(40_30%_25%/0.2)]">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: HomeIcon, value: "+1,200", label: "عقار متاح" },
              { icon: Users, value: "+5,400", label: "عميل سعيد" },
              { icon: Building2, value: "+45", label: "مشروع ناجح" },
              { icon: Award, value: "12", label: "سنة خبرة" },
            ].map((s, i) => (
              <div key={i} className="text-center space-y-3">
                <div className="w-14 h-14 mx-auto rounded-xl border gold-border flex items-center justify-center">
                  <s.icon className="w-6 h-6 text-[hsl(40_70%_60%)]" />
                </div>
                <p className="text-4xl font-heading font-bold gold-text">{s.value}</p>
                <p className="text-sm text-[hsl(40_10%_65%)]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="py-24">
        <div className="container mx-auto">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">عقارات مميزة</p>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white">عقارات مختارة بعناية</h2>
            </div>
            <Link to="/properties" className="text-sm text-[hsl(40_70%_60%)] hover:text-[hsl(40_55%_70%)] flex items-center gap-2">
              عرض الكل <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p) => (
              <Link key={p.id} to={`/properties/${p.id}`} className="group lux-card rounded-2xl overflow-hidden hover:luxury-shadow transition-all duration-500">
                <div className="relative h-64 overflow-hidden">
                  <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[hsl(220_30%_5%)] to-transparent" />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full gold-gradient text-xs font-semibold text-[hsl(220_30%_10%)]">
                    {p.purpose}
                  </div>
                  <div className="absolute bottom-4 right-4 left-4 flex items-end justify-between">
                    <div className="flex items-center gap-1 text-xs text-[hsl(40_15%_85%)]">
                      <MapPin className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />
                      {p.location}
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="font-heading font-bold text-xl text-white group-hover:text-[hsl(40_70%_60%)] transition-colors">
                    {p.title}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-[hsl(40_10%_65%)] pb-4 border-b border-[hsl(40_30%_25%/0.2)]">
                    {p.beds > 0 && <span className="flex items-center gap-1.5"><Bed className="w-4 h-4 text-[hsl(40_70%_60%)]" />{p.beds} غرف</span>}
                    {p.baths > 0 && <span className="flex items-center gap-1.5"><Bath className="w-4 h-4 text-[hsl(40_70%_60%)]" />{p.baths} حمام</span>}
                    <span className="flex items-center gap-1.5"><Maximize className="w-4 h-4 text-[hsl(40_70%_60%)]" />{p.area} م²</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-[hsl(40_10%_55%)]">السعر</p>
                      <p className="text-2xl font-heading font-bold gold-text">{formatPrice(p.price)} <span className="text-xs text-[hsl(40_10%_65%)]">ر.س</span></p>
                    </div>
                    <ArrowLeft className="w-5 h-5 text-[hsl(40_70%_60%)] group-hover:-translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-24 bg-[hsl(220_30%_5%)]">
        <div className="container mx-auto">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">لماذا نحن</p>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">تميز يستحق الثقة</h2>
            <p className="text-[hsl(40_10%_65%)]">نلتزم بتقديم تجربة عقارية استثنائية تجمع بين الجودة والشفافية والاحترافية.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: "موثوقية مطلقة", desc: "جميع العقارات موثقة ومرخصة، نضمن لك صفقة آمنة وشفافة 100%." },
              { icon: Star, title: "خدمة متميزة", desc: "فريق من المستشارين العقاريين الخبراء يرافقك في كل خطوة." },
              { icon: TrendingUp, title: "استثمار مربح", desc: "عقارات مختارة بعناية في أفضل المواقع لضمان أعلى عائد استثماري." },
            ].map((f, i) => (
              <div key={i} className="lux-card rounded-2xl p-8 hover:luxury-shadow transition-all group">
                <div className="w-14 h-14 rounded-xl gold-gradient flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <f.icon className="w-6 h-6 text-[hsl(220_30%_10%)]" />
                </div>
                <h3 className="text-xl font-heading font-bold text-white mb-3">{f.title}</h3>
                <p className="text-sm text-[hsl(40_10%_65%)] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-24">
        <div className="container mx-auto">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">المشاريع</p>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white">مشاريعنا الرائدة</h2>
            </div>
            <Link to="/projects" className="text-sm text-[hsl(40_70%_60%)] hover:text-[hsl(40_55%_70%)] flex items-center gap-2">
              عرض الكل <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((proj) => (
              <Link key={proj.id} to={`/projects/${proj.id}`} className="group relative h-96 rounded-2xl overflow-hidden">
                <img src={proj.image} alt={proj.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(220_30%_5%)] via-[hsl(220_30%_5%/0.4)] to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6 space-y-2">
                  <span className="inline-block text-[10px] tracking-widest uppercase gold-text font-semibold">{proj.status}</span>
                  <h3 className="text-2xl font-heading font-bold text-white">{proj.name}</h3>
                  <p className="text-sm text-[hsl(40_15%_85%)] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />{proj.location}
                  </p>
                  <p className="text-sm text-[hsl(40_70%_60%)]">يبدأ من {formatPrice(proj.startPrice)} ر.س</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[hsl(220_30%_5%)] border-t border-[hsl(40_30%_25%/0.2)]">
        <div className="container mx-auto">
          <div className="lux-card rounded-3xl p-12 md:p-16 text-center luxury-shadow relative overflow-hidden">
            <div className="absolute top-0 right-0 w-72 h-72 gold-gradient opacity-10 blur-3xl rounded-full" />
            <div className="absolute bottom-0 left-0 w-72 h-72 gold-gradient opacity-10 blur-3xl rounded-full" />
            <div className="relative space-y-6 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white">جاهز لتحقيق حلمك العقاري؟</h2>
              <p className="text-[hsl(40_15%_85%)] text-lg">سجل اهتمامك وسيتواصل معك أحد مستشارينا خلال 24 ساعة لتقديم أفضل العروض المخصصة لك.</p>
              <Button asChild size="lg" className="gold-gradient text-[hsl(220_30%_10%)] hover:opacity-90 font-semibold h-14 px-10 text-base">
                <Link to="/contact">سجل اهتمامك الآن</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Home;
