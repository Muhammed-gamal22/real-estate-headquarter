import { Link } from "react-router-dom";
import { Building2, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

const SiteFooter = () => {
  return (
    <footer className="bg-[hsl(220_30%_5%)] text-[hsl(40_15%_85%)] border-t border-[hsl(40_30%_25%/0.2)]">
      <div className="container mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center">
                <Building2 className="w-5 h-5 text-[hsl(220_30%_10%)]" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl text-white">عقاري</h3>
                <p className="text-[10px] tracking-[0.2em] uppercase gold-text font-semibold">LUXURY ESTATES</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[hsl(40_10%_65%)]">
              منصة عقارية رائدة متخصصة في العقارات الفاخرة والمشاريع المميزة في أرقى المواقع.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg border gold-border flex items-center justify-center text-[hsl(40_55%_70%)] hover:gold-gradient hover:text-[hsl(220_30%_10%)] hover:border-transparent transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-5">روابط سريعة</h4>
            <ul className="space-y-3 text-sm">
              {[
                { to: "/", l: "الرئيسية" },
                { to: "/properties", l: "العقارات" },
                { to: "/projects", l: "المشاريع" },
                { to: "/about", l: "من نحن" },
                { to: "/contact", l: "تواصل معنا" },
              ].map((it) => (
                <li key={it.to}>
                  <Link to={it.to} className="hover:text-[hsl(40_70%_60%)] transition-colors">
                    {it.l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-5">خدماتنا</h4>
            <ul className="space-y-3 text-sm text-[hsl(40_10%_65%)]">
              <li>بيع العقارات الفاخرة</li>
              <li>تأجير الفلل والشقق</li>
              <li>الاستشارات العقارية</li>
              <li>إدارة الأملاك</li>
              <li>تطوير المشاريع</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-5">تواصل معنا</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[hsl(40_70%_60%)] mt-1 shrink-0" />
                <span>الرياض، طريق الملك فهد، برج المملكة</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[hsl(40_70%_60%)]" />
                <span dir="ltr">+966 50 000 0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[hsl(40_70%_60%)]" />
                <span>info@aqari.sa</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[hsl(40_30%_25%/0.2)] mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[hsl(40_10%_55%)]">
          <p>© {new Date().getFullYear()} عقاري. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[hsl(40_70%_60%)]">سياسة الخصوصية</a>
            <a href="#" className="hover:text-[hsl(40_70%_60%)]">الشروط والأحكام</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
