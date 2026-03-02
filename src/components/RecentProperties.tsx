import { MapPin, Bed, Bath, Maximize } from "lucide-react";

const properties = [
  {
    title: "فيلا فاخرة في حي النرجس",
    location: "الرياض، حي النرجس",
    price: "3,500,000",
    beds: 5,
    baths: 4,
    area: 450,
    type: "فيلا",
    status: "متاح",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=250&fit=crop",
  },
  {
    title: "شقة مودرن في حي الروضة",
    location: "جدة، حي الروضة",
    price: "850,000",
    beds: 3,
    baths: 2,
    area: 180,
    type: "شقة",
    status: "محجوز",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=250&fit=crop",
  },
  {
    title: "أرض تجارية على الشاطئ",
    location: "الدمام، حي الشاطئ",
    price: "5,200,000",
    beds: 0,
    baths: 0,
    area: 1200,
    type: "أرض",
    status: "متاح",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=250&fit=crop",
  },
];

const statusColor: Record<string, string> = {
  "متاح": "bg-success/10 text-success",
  "محجوز": "bg-warning/10 text-warning",
  "مباع": "bg-destructive/10 text-destructive",
};

const RecentProperties = () => {
  return (
    <div className="animate-fade-in" style={{ animationDelay: "700ms" }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-semibold text-lg text-foreground">أحدث العقارات</h3>
        <button className="text-sm text-primary font-medium hover:underline">عرض الكل</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {properties.map((prop) => (
          <div key={prop.title} className="glass-card rounded-xl overflow-hidden group cursor-pointer hover:shadow-md transition-shadow">
            <div className="relative h-48 overflow-hidden">
              <img
                src={prop.image}
                alt={prop.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute top-3 left-3 flex gap-2">
                <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${statusColor[prop.status]}`}>
                  {prop.status}
                </span>
                <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-card/80 backdrop-blur-sm text-foreground">
                  {prop.type}
                </span>
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-heading font-semibold text-foreground mb-1">{prop.title}</h4>
              <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
                <MapPin className="w-3.5 h-3.5" />
                <span>{prop.location}</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                {prop.beds > 0 && (
                  <div className="flex items-center gap-1">
                    <Bed className="w-3.5 h-3.5" />
                    <span>{prop.beds} غرف</span>
                  </div>
                )}
                {prop.baths > 0 && (
                  <div className="flex items-center gap-1">
                    <Bath className="w-3.5 h-3.5" />
                    <span>{prop.baths} حمام</span>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Maximize className="w-3.5 h-3.5" />
                  <span>{prop.area} م²</span>
                </div>
              </div>
              <p className="text-lg font-heading font-bold text-primary">
                {prop.price} <span className="text-sm font-normal text-muted-foreground">ر.س</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentProperties;
