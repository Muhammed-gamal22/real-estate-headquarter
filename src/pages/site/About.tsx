import { Award, Users, Building2, Target, Eye, Heart } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";

const About = () => {
  return (
    <SiteLayout>
      <section className="pt-32 pb-16 bg-[hsl(220_30%_5%)] border-b border-[hsl(40_30%_25%/0.2)]">
        <div className="container mx-auto text-center max-w-3xl">
          <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-4">من نحن</p>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">قصة <span className="gold-text">عقاري</span></h1>
          <p className="text-lg text-[hsl(40_15%_85%)] leading-loose">
            منذ تأسيسنا قبل أكثر من 12 عاماً، نقود قطاع العقارات الفاخرة في المملكة العربية السعودية، ونلتزم بتقديم تجربة استثنائية لكل عميل.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Target, title: "رسالتنا", desc: "تمكين عملائنا من اتخاذ قرارات عقارية ذكية عبر تقديم خدمات متميزة وعقارات منتقاة بعناية." },
            { icon: Eye, title: "رؤيتنا", desc: "أن نكون الوجهة العقارية الأولى في المملكة، ومرجعاً موثوقاً للعقارات الفاخرة." },
            { icon: Heart, title: "قيمنا", desc: "الشفافية، الاحترافية، الجودة، والابتكار في كل ما نقدمه من خدمات وحلول عقارية." },
          ].map((it, i) => (
            <div key={i} className="lux-card rounded-2xl p-8 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl gold-gradient flex items-center justify-center mb-5">
                <it.icon className="w-7 h-7 text-[hsl(220_30%_10%)]" />
              </div>
              <h3 className="text-xl font-heading font-bold text-white mb-3">{it.title}</h3>
              <p className="text-sm text-[hsl(40_10%_65%)] leading-relaxed">{it.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-[hsl(220_30%_5%)]">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Building2, value: "+1,200", label: "عقار في محفظتنا" },
              { icon: Users, value: "+5,400", label: "عميل سعيد" },
              { icon: Award, value: "+45", label: "مشروع منجز" },
              { icon: Target, value: "12", label: "سنة من التميز" },
            ].map((s, i) => (
              <div key={i}>
                <s.icon className="w-8 h-8 text-[hsl(40_70%_60%)] mx-auto mb-3" />
                <p className="text-4xl font-heading font-bold gold-text mb-2">{s.value}</p>
                <p className="text-sm text-[hsl(40_10%_65%)]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">فريق العمل</p>
            <h2 className="text-4xl font-heading font-bold text-white">قيادة من الخبراء</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "خالد العتيبي", role: "الرئيس التنفيذي", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop" },
              { name: "سارة الشهري", role: "مديرة التطوير", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop" },
              { name: "محمد القحطاني", role: "مدير المبيعات", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop" },
            ].map((m, i) => (
              <div key={i} className="lux-card rounded-2xl overflow-hidden group">
                <div className="aspect-square overflow-hidden">
                  <img src={m.img} alt={m.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-heading font-bold text-white mb-1">{m.name}</h3>
                  <p className="text-sm gold-text font-medium">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default About;
