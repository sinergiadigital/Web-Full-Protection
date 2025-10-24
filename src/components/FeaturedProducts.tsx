import { ShoppingCart } from "lucide-react";
import { Button } from "./ui/button";

const products = [
  {
    id: 1,
    name: "HJ GAN ARREST - 15KG",
    category: "CATEGORY",
    model: "MODEL ABC1234",
    price: "MSRP $xx.xxx",
    image: "https://images.unsplash.com/photo-1595306394931-b35768661692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlJTIwZXh0aW5ndWlzaGVyJTIwc2FmZXR5fGVufDF8fHx8MTc2MTIzNDczOXww&ixlib=rb-4.1.0&q=80&w=200",
  },
  {
    id: 2,
    name: "HJ GAN ARREST - 5KG",
    category: "CATEGORY",
    model: "MODEL ABC1234",
    price: "MSRP $xx.xxx",
    image: "https://images.unsplash.com/photo-1595306394931-b35768661692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlJTIwZXh0aW5ndWlzaGVyJTIwc2FmZXR5fGVufDF8fHx8MTc2MTIzNDczOXww&ixlib=rb-4.1.0&q=80&w=200",
  },
  {
    id: 3,
    name: "TL GAN ARREST - 5KG",
    category: "CATEGORY",
    model: "MODEL ABC1234",
    price: "MSRP $xx.xxx",
    image: "https://images.unsplash.com/photo-1595306394931-b35768661692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlJTIwZXh0aW5ndWlzaGVyJTIwc2FmZXR5fGVufDF8fHx8MTc2MTIzNDczOXww&ixlib=rb-4.1.0&q=80&w=200",
  },
  {
    id: 4,
    name: "HJ GAN ARREST - 5KG",
    category: "CATEGORY",
    model: "MODEL ABC1234",
    price: "MSRP $xx.xxx",
    image: "https://images.unsplash.com/photo-1595306394931-b35768661692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlJTIwZXh0aW5ndWlzaGVyJTIwc2FmZXR5fGVufDF8fHx8MTc2MTIzNDczOXww&ixlib=rb-4.1.0&q=80&w=200",
  },
  {
    id: 5,
    name: "HJ GAN ARREST - 5KG",
    category: "CATEGORY",
    model: "MODEL ABC1234",
    price: "MSRP $xx.xxx",
    image: "https://images.unsplash.com/photo-1595306394931-b35768661692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlJTIwZXh0aW5ndWlzaGVyJTIwc2FmZXR5fGVufDF8fHx8MTc2MTIzNDczOXww&ixlib=rb-4.1.0&q=80&w=200",
  },
  {
    id: 6,
    name: "TF GAN ARREST - 5KG",
    category: "CATEGORY",
    model: "MODEL ABC1234",
    price: "MSRP $xx.xxx",
    image: "https://images.unsplash.com/photo-1595306394931-b35768661692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlJTIwZXh0aW5ndWlzaGVyJTIwc2FmZXR5fGVufDF8fHx8MTc2MTIzNDczOXww&ixlib=rb-4.1.0&q=80&w=200",
  },
];

export function FeaturedProducts() {
  return (
    <div className="bg-white py-16 relative overflow-hidden">
      {/* Diagonal accent */}
      <div className="absolute top-0 right-0 w-[500px] h-full bg-gradient-to-l from-gray-50 to-transparent transform skew-x-[20deg] translate-x-64"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-12 relative">
          <div className="flex items-center gap-4">
            <div className="w-2 h-16 bg-[#C81F26]"></div>
            <div>
              <h2 className="uppercase tracking-[0.15em] text-4xl">
                Productos Destacados
              </h2>
              <p className="text-[#58595B] mt-2">Soluciones profesionales para su seguridad</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white border border-gray-200 overflow-hidden hover:shadow-xl hover:border-[#C81F26] transition-all duration-300 relative"
            >
              {/* Red accent line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-[#C81F26] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              
              <div className="aspect-square bg-gradient-to-br from-gray-50 to-white flex items-center justify-center p-6 border-b border-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <div className="p-5 space-y-3 text-center">
                <h3 className="uppercase tracking-wider text-sm">{product.name}</h3>
                <p className="text-xs text-gray-500 uppercase tracking-wide">{product.category}</p>
                <p className="text-xs text-gray-500">{product.model}</p>
                <p className="text-[#C81F26] uppercase tracking-wide">{product.price}</p>
                
                <Button
                  className="w-full bg-[#C81F26] hover:bg-[#9F1E22] text-white py-6 uppercase tracking-wider transition-all text-xs shadow-md hover:shadow-lg"
                >
                  Ver Producto
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
