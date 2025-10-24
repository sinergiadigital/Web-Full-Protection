const certifications = [
  { name: "Certificación Marca", brand: "ANSUL" },
  { name: "Certificación Marca", brand: "3M" },
  { name: "Certificación Marca", brand: "VIKING" },
  { name: "Certificación Marca", brand: "POTTER" },
  { name: "Certificación Marca", brand: "TYCO" },
  { name: "Certificación Marca", brand: "HONEYWELL" },
  { name: "Certificación Marca", brand: "SIMPLEX" },
  { name: "Certificación Marca", brand: "NOTIFIER" },
];

export function Academy() {
  return (
    <div className="bg-gray-50 py-16 relative overflow-hidden">
      {/* Diagonal accent */}
      <div className="absolute top-0 right-0 w-[500px] h-full bg-gradient-to-l from-[#FDB913]/5 to-transparent transform skew-x-[20deg] translate-x-64"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-12 relative">
          <div className="flex items-center gap-4">
            <div className="w-2 h-16 bg-[#FDB913]"></div>
            <div>
              <h2 className="uppercase tracking-[0.15em] text-4xl">
                Full-Protection Academy
              </h2>
              <p className="text-[#58595B] mt-2">Certificaciones profesionales de marcas líderes</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="relative mb-5">
                {/* Certification badge */}
                <div className="w-28 h-28 rounded-full bg-white border-2 border-[#58595B] flex items-center justify-center group-hover:border-[#FDB913] group-hover:bg-[#FDB913] transition-all duration-300 shadow-md group-hover:shadow-xl">
                  <span className="text-[#58595B] group-hover:text-white uppercase tracking-[0.1em] text-xs transition-colors duration-300">
                    {cert.brand}
                  </span>
                </div>
                
                {/* Yellow glow on hover */}
                <div className="absolute inset-0 w-28 h-28 rounded-full bg-[#FDB913] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300"></div>
              </div>
              
              <p className="text-center text-sm mb-1">{cert.name}</p>
              <p className="text-center text-gray-500 uppercase tracking-wider text-xs">{cert.brand}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
