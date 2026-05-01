import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MapPin, Bed, Bath, Maximize, Calendar, Car, Check, Phone, MessageCircle, ArrowRight, Share2, Heart } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { properties, projects, formatPrice } from "@/data/siteData";
import LeadForm from "@/components/site/LeadForm";

const PropertyDetail = () => {
  const { id } = useParams();
  const property = properties.find((p) => p.id === Number(id));
  const [activeImg, setActiveImg] = useState(0);

  if (!property) {
    return (
      <SiteLayout>
        <div className="container mx-auto py-40 text-center">
          <h1 className="text-3xl font-heading font-bold text-white mb-4">العقار غير موجود</h1>
          <Button asChild className="gold-gradient text-[hsl(220_30%_10%)]">
            <Link to="/properties">العودة للعقارات</Link>
          </Button>
        </div>
      </SiteLayout>
    );
  }

  const project = property.projectId ? projects.find((p) => p.id === property.projectId) : null;
  const waMsg = `مرحباً، أرغب بالاستفسار عن: ${property.title}`;
  const waUrl = `https://wa.me/966500000000?text=${encodeURIComponent(waMsg)}`;

  return (
    <SiteLayout>
      {/* Breadcrumb */}
      <div className="pt-28 pb-4 bg-[hsl(220_30%_5%)]">
        <div className="container mx-auto flex items-center gap-2 text-xs text-[hsl(40_10%_65%)]">
          <Link to="/" className="hover:text-[hsl(40_70%_60%)]">الرئيسية</Link>
          <ArrowRight className="w-3 h-3 rotate-180" />
          <Link to="/properties" className="hover:text-[hsl(40_70%_60%)]">العقارات</Link>
          <ArrowRight className="w-3 h-3 rotate-180" />
          <span className="text-[hsl(40_15%_85%)]">{property.title}</span>
        </div>
      </div>

      {/* Gallery */}
      <section className="pb-12 bg-[hsl(220_30%_5%)]">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
            <div className="lg:col-span-3 relative rounded-2xl overflow-hidden h-[500px]">
              <img src={property.gallery[activeImg]} alt={property.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 flex gap-2">
                <button className="w-10 h-10 rounded-full bg-[hsl(220_30%_5%/0.6)] backdrop-blur-sm border gold-border flex items-center justify-center text-white hover:gold-gradient hover:text-[hsl(220_30%_10%)] transition">
                  <Heart className="w-4 h-4" />
                </button>
                <button className="w-10 h-10 rounded-full bg-[hsl(220_30%_5%/0.6)] backdrop-blur-sm border gold-border flex items-center justify-center text-white hover:gold-gradient hover:text-[hsl(220_30%_10%)] transition">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-4 lg:grid-cols-1 gap-3">
              {property.gallery.map((g, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`relative h-24 lg:h-[120px] rounded-xl overflow-hidden border-2 transition ${
                    activeImg === i ? "border-[hsl(40_70%_60%)]" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={g} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left */}
          <div className="lg:col-span-2 space-y-8">
            <div className="lux-card rounded-2xl p-8">
              <div className="flex items-start justify-between gap-4 flex-wrap mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full gold-gradient text-xs font-semibold text-[hsl(220_30%_10%)]">{property.purpose}</span>
                    <span className="px-3 py-1 rounded-full border gold-border text-xs text-[hsl(40_70%_60%)]">{property.type}</span>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-heading font-bold text-white mb-3">{property.title}</h1>
                  <p className="text-[hsl(40_15%_85%)] flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[hsl(40_70%_60%)]" />{property.location}
                  </p>
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-widest text-[hsl(40_10%_55%)]">السعر</p>
                  <p className="text-3xl font-heading font-bold gold-text">{formatPrice(property.price)} <span className="text-sm text-[hsl(40_10%_65%)] font-normal">ر.س</span></p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 pt-6 border-t border-[hsl(40_30%_25%/0.2)]">
                {property.beds > 0 && (
                  <div className="text-center">
                    <Bed className="w-6 h-6 text-[hsl(40_70%_60%)] mx-auto mb-2" />
                    <p className="text-xs text-[hsl(40_10%_55%)]">غرف نوم</p>
                    <p className="font-heading font-bold text-white">{property.beds}</p>
                  </div>
                )}
                {property.baths > 0 && (
                  <div className="text-center">
                    <Bath className="w-6 h-6 text-[hsl(40_70%_60%)] mx-auto mb-2" />
                    <p className="text-xs text-[hsl(40_10%_55%)]">حمامات</p>
                    <p className="font-heading font-bold text-white">{property.baths}</p>
                  </div>
                )}
                <div className="text-center">
                  <Maximize className="w-6 h-6 text-[hsl(40_70%_60%)] mx-auto mb-2" />
                  <p className="text-xs text-[hsl(40_10%_55%)]">المساحة</p>
                  <p className="font-heading font-bold text-white">{property.area} م²</p>
                </div>
                <div className="text-center">
                  <Calendar className="w-6 h-6 text-[hsl(40_70%_60%)] mx-auto mb-2" />
                  <p className="text-xs text-[hsl(40_10%_55%)]">سنة البناء</p>
                  <p className="font-heading font-bold text-white">{property.yearBuilt}</p>
                </div>
                <div className="text-center">
                  <Car className="w-6 h-6 text-[hsl(40_70%_60%)] mx-auto mb-2" />
                  <p className="text-xs text-[hsl(40_10%_55%)]">مواقف</p>
                  <p className="font-heading font-bold text-white">{property.parking}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="lux-card rounded-2xl p-8">
              <h2 className="text-xl font-heading font-bold text-white mb-4">الوصف</h2>
              <p className="text-[hsl(40_15%_85%)] leading-loose">{property.description}</p>
            </div>

            {/* Features */}
            <div className="lux-card rounded-2xl p-8">
              <h2 className="text-xl font-heading font-bold text-white mb-6">المميزات والخدمات</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.features.map((f) => (
                  <div key={f} className="flex items-center gap-3 p-3 rounded-lg bg-[hsl(220_30%_5%)]">
                    <div className="w-7 h-7 rounded-full gold-gradient flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-[hsl(220_30%_10%)]" />
                    </div>
                    <span className="text-sm text-[hsl(40_15%_85%)]">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Link */}
            {project && (
              <Link to={`/projects/${project.id}`} className="block lux-card rounded-2xl p-6 hover:luxury-shadow transition-all">
                <p className="text-[10px] uppercase tracking-widest gold-text font-semibold mb-2">جزء من مشروع</p>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-heading font-bold text-white">{project.name}</h3>
                    <p className="text-sm text-[hsl(40_10%_65%)]">{project.developer}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[hsl(40_70%_60%)] rotate-180" />
                </div>
              </Link>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="lux-card rounded-2xl p-6 sticky top-28">
              <h3 className="text-lg font-heading font-bold text-white mb-1">تواصل مع المستشار</h3>
              <p className="text-xs text-[hsl(40_10%_65%)] mb-5">سيتواصل معك أحد مستشارينا خلال ساعات</p>

              <div className="flex items-center gap-3 p-3 rounded-lg bg-[hsl(220_30%_5%)] mb-5">
                <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center text-[hsl(220_30%_10%)] font-heading font-bold">م</div>
                <div>
                  <p className="text-sm font-semibold text-white">محمد العتيبي</p>
                  <p className="text-xs text-[hsl(40_10%_65%)]">مستشار عقاري</p>
                </div>
              </div>

              <div className="space-y-2 mb-5">
                <Button asChild className="w-full gold-gradient text-[hsl(220_30%_10%)] font-semibold h-12">
                  <a href="tel:+966500000000"><Phone className="w-4 h-4 ml-2" />اتصل الآن</a>
                </Button>
                <Button asChild variant="outline" className="w-full h-12 bg-transparent border-[hsl(40_50%_50%/0.4)] text-[hsl(40_70%_60%)] hover:bg-[hsl(40_70%_55%/0.1)]">
                  <a href={waUrl} target="_blank" rel="noopener noreferrer"><MessageCircle className="w-4 h-4 ml-2" />واتساب</a>
                </Button>
              </div>

              <div className="border-t border-[hsl(40_30%_25%/0.2)] pt-5">
                <LeadForm propertyTitle={property.title} compact />
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default PropertyDetail;
