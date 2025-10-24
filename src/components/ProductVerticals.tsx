import { Flame, Lock, Shield, Droplet, Wrench, HardHat, AlertTriangle, Video } from "lucide-react";

const verticals = [
  { icon: Flame, name: "Fire Protection", vertical: "Anti-incendios" },
  { icon: Lock, name: "Security Locks", vertical: "Cerraduras" },
  { icon: Shield, name: "Personal Safety", vertical: "Seguridad Personal" },
  { icon: Droplet, name: "Sprinkler Systems", vertical: "Sistemas Rociadores" },
  { icon: Wrench, name: "Tools & Equipment", vertical: "Herramientas" },
  { icon: HardHat, name: "Industrial Safety", vertical: "Seguridad Industrial" },
  { icon: AlertTriangle, name: "Emergency Systems", vertical: "Sistemas de Emergencia" },
  { icon: Video, name: "Surveillance", vertical: "Videovigilancia" },
];

export function ProductVerticals() {
  return (
    <div className="bg-white py-16 relative overflow-hidden">
      {/* Diagonal accent */}
      <div className="absolute top-0 left-0 w-[500px] h-full bg-gradient-to-r from-gray-50 to-transparent transform skew-x-[-20deg] -translate-x-64"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-12 relative">
          <div className="flex items-center gap-4">
            <div className="w-2 h-16 bg-[#C81F26]"></div>
            <div>
              <h2 className="uppercase tracking-[0.15em] text-4xl">
                Verticales de Producto
              </h2>
              <p className="text-[#58595B] mt-2">Especialistas en múltiples sectores de seguridad</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8">
          {verticals.map((vertical, index) => {
            const Icon = vertical.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center group cursor-pointer"
              >
                <div className="relative mb-5">
                  {/* Icon circle */}
                  <div className="w-28 h-28 rounded-full bg-white border-2 border-[#58595B] flex items-center justify-center group-hover:border-[#C81F26] transition-all duration-300 shadow-md group-hover:shadow-xl">
                    <Icon className="w-14 h-14 text-[#58595B] group-hover:text-[#C81F26] transition-colors duration-300 stroke-[1.5]" />
                  </div>
                  
                  {/* Red circle background on hover */}
                  <div className="absolute inset-0 w-28 h-28 rounded-full bg-[#C81F26] opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                </div>
                
                <p className="text-center uppercase tracking-wider text-sm mb-1">
                  {vertical.name}
                </p>
                <p className="text-center text-gray-500 text-xs">
                  {vertical.vertical}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
