import { Play } from "lucide-react";

const heroItems = [
  {
    type: "banner",
    title: "BANNER\nPRODUCTO\n(9:16)",
    image: "https://images.unsplash.com/photo-1595306394931-b35768661692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlJTIwZXh0aW5ndWlzaGVyJTIwc2FmZXR5fGVufDF8fHx8MTc2MTIzNDczOXww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    type: "video",
    title: "VIDEO",
    image: "https://images.unsplash.com/photo-1561756719-55231c95c511?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMGxvY2slMjBkb29yfGVufDF8fHx8MTc2MTIzNDczOXww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    type: "banner",
    title: "BANNER\nPRODUCTO",
    image: "https://images.unsplash.com/photo-1727700418973-2186d85f8af6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBzZWN1cml0eSUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NjEyMzQ3NDB8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    type: "video",
    title: "VIDEO",
    image: "https://images.unsplash.com/photo-1759763823587-c8bd07fca246?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwc2FmZXR5JTIwZ2VhcnxlbnwxfHx8fDE3NjEyMzQ3NDN8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    type: "banner",
    title: "BANNER\nPRODUCTO",
    image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbmZlcmVuY2UlMjBldmVudHxlbnwxfHx8fDE3NjEyMTAwOTR8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    type: "newsletter",
    title: "SUSCRIBIRSE\nNEWSLETTER"
  }
];

export function HeroSection() {
  return (
    <div className="bg-gray-50 py-12 relative overflow-hidden">
      {/* Decorative diagonal element */}
      <div className="absolute top-0 left-0 w-96 h-full bg-gradient-to-r from-[#C81F26]/5 to-transparent transform skew-x-[-20deg] -translate-x-48"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {heroItems.map((item, index) => (
            <div
              key={index}
              className="relative aspect-[9/16] bg-gradient-to-br from-[#FDB913] to-[#F7931E] overflow-hidden group cursor-pointer transition-all hover:scale-[1.02] hover:shadow-2xl rounded-sm"
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              {/* Red accent bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-[#C81F26] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                {item.type === "video" && (
                  <div className="mb-3 w-14 h-14 rounded-full bg-[#C81F26] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#9F1E22] transition-all shadow-lg">
                    <Play className="w-7 h-7 fill-white" />
                  </div>
                )}
                <p className="text-center whitespace-pre-line uppercase tracking-[0.2em] drop-shadow-lg">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
