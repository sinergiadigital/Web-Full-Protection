const galleryImages = [
  "https://images.unsplash.com/photo-1595306394931-b35768661692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlJTIwZXh0aW5ndWlzaGVyJTIwc2FmZXR5fGVufDF8fHx8MTc2MTIzNDczOXww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1561756719-55231c95c511?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMGxvY2slMjBkb29yfGVufDF8fHx8MTc2MTIzNDczOXww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1727700418973-2186d85f8af6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBzZWN1cml0eSUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NjEyMzQ3NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1759763823587-c8bd07fca246?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwc2FmZXR5JTIwZ2VhcnxlbnwxfHx8fDE3NjEyMzQ3NDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1531058020387-3be344556be6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbmZlcmVuY2UlMjBldmVudHxlbnwxfHx8fDE3NjEyMTAwOTR8MA&ixlib=rb-4.1.0&q=80&w=1080"
];

export function ImageGallery() {
  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-3 gap-4">
          {/* Large image - spans 2 rows */}
          <div className="row-span-2 overflow-hidden relative group">
            <img
              src={galleryImages[0]}
              alt="Gallery image 1"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 cursor-pointer"
            />
            {/* Red overlay on hover */}
            <div className="absolute inset-0 bg-[#C81F26]/0 group-hover:bg-[#C81F26]/10 transition-all duration-300"></div>
            {/* Red accent line */}
            <div className="absolute top-0 left-0 w-full h-2 bg-[#C81F26] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
          </div>

          {/* Top right image */}
          <div className="col-span-2 overflow-hidden relative group">
            <img
              src={galleryImages[1]}
              alt="Gallery image 2"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 cursor-pointer"
            />
            <div className="absolute inset-0 bg-[#C81F26]/0 group-hover:bg-[#C81F26]/10 transition-all duration-300"></div>
            <div className="absolute top-0 left-0 w-full h-2 bg-[#C81F26] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
          </div>

          {/* Bottom right - 2 images */}
          <div className="overflow-hidden relative group">
            <img
              src={galleryImages[2]}
              alt="Gallery image 3"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 cursor-pointer"
            />
            <div className="absolute inset-0 bg-[#C81F26]/0 group-hover:bg-[#C81F26]/10 transition-all duration-300"></div>
            <div className="absolute top-0 left-0 w-full h-2 bg-[#C81F26] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
          </div>
          <div className="overflow-hidden relative group">
            <img
              src={galleryImages[3]}
              alt="Gallery image 4"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 cursor-pointer"
            />
            <div className="absolute inset-0 bg-[#C81F26]/0 group-hover:bg-[#C81F26]/10 transition-all duration-300"></div>
            <div className="absolute top-0 left-0 w-full h-2 bg-[#C81F26] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
