import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import LeadForm from "@/components/site/LeadForm";

const Contact = () => {
  return (
    <SiteLayout>
      <section className="pt-32 pb-12 bg-[hsl(220_30%_5%)] border-b border-[hsl(40_30%_25%/0.2)]">
        <div className="container mx-auto text-center max-w-3xl">
          <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-4">تواصل معنا</p>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">دعنا نبدأ <span className="gold-text">رحلتك</span></h1>
          <p className="text-lg text-[hsl(40_15%_85%)] leading-relaxed">
            فريقنا جاهز للإجابة على استفساراتك ومساعدتك في إيجاد العقار المثالي.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Form */}
          <div className="lux-card rounded-2xl p-8 md:p-10">
            <h2 className="text-2xl font-heading font-bold text-white mb-2">أرسل لنا رسالة</h2>
            <p className="text-sm text-[hsl(40_10%_65%)] mb-6">سنرد عليك خلال 24 ساعة</p>
            <LeadForm />
          </div>

          {/* Info */}
          <div className="space-y-4">
            {[
              { icon: MapPin, title: "العنوان", desc: "الرياض، طريق الملك فهد، برج المملكة، الطابق 32", action: null },
              { icon: Phone, title: "الهاتف", desc: "+966 50 000 0000", action: "tel:+966500000000" },
              { icon: MessageCircle, title: "واتساب", desc: "+966 50 000 0000", action: "https://wa.me/966500000000" },
              { icon: Mail, title: "البريد الإلكتروني", desc: "info@aqari.sa", action: "mailto:info@aqari.sa" },
              { icon: Clock, title: "ساعات العمل", desc: "السبت - الخميس: 9 صباحاً - 9 مساءً", action: null },
            ].map((it, i) => {
              const Wrapper: any = it.action ? "a" : "div";
              return (
                <Wrapper
                  key={i}
                  href={it.action || undefined}
                  target={it.action?.startsWith("http") ? "_blank" : undefined}
                  rel={it.action?.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={`block lux-card rounded-2xl p-6 flex items-start gap-4 ${it.action ? "hover:luxury-shadow transition-all cursor-pointer" : ""}`}
                >
                  <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center shrink-0">
                    <it.icon className="w-5 h-5 text-[hsl(220_30%_10%)]" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-white mb-1">{it.title}</h3>
                    <p className="text-sm text-[hsl(40_10%_65%)]">{it.desc}</p>
                  </div>
                </Wrapper>
              );
            })}

            {/* Map */}
            <div className="lux-card rounded-2xl overflow-hidden h-64">
              <iframe
                title="موقعنا"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3625.4!2d46.6753!3d24.7136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQyJzQ5LjAiTiA0NsKwNDAnMzEuMSJF!5e0!3m2!1sen!2ssa!4v1700000000000"
                className="w-full h-full grayscale-[30%] opacity-90"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Contact;
