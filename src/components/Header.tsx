import { Search, ShoppingCart, User, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import logo from "figma:asset/1fc8039758787bf6b7783336be9e961d5c0b5799.png";

export function Header() {
  return (
    <header className="w-full bg-white shadow-sm relative z-50">
      {/* Top Bar */}
      <div className="bg-[#58595B] text-white relative overflow-hidden">
        {/* Diagonal accent */}
        <div className="absolute top-0 right-0 w-64 h-full bg-[#C81F26] transform skew-x-[-20deg] translate-x-32 opacity-10"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex items-center justify-between py-3">
            <nav className="flex items-center gap-8">
              <a href="#" className="text-sm bg-white text-[#C81F26] hover:bg-gray-100 px-5 py-2 rounded-full transition-colors uppercase tracking-wider">
                Become a Dealer
              </a>
              <a href="#" className="text-sm hover:text-white/80 transition-colors uppercase tracking-wider">
                Events
              </a>
              <a href="#" className="text-sm hover:text-white/80 transition-colors uppercase tracking-wider">
                News
              </a>
              <a href="#" className="text-sm hover:text-white/80 transition-colors uppercase tracking-wider">
                Our Company
              </a>
              <a href="#" className="text-sm hover:text-white/80 transition-colors uppercase tracking-wider">
                Contact Us
              </a>
            </nav>
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                className="bg-[#C81F26] text-white hover:bg-[#9F1E22] hover:text-white px-6 py-2 h-auto uppercase tracking-wider transition-all"
              >
                Subscribe to Newsletter
              </Button>
              <button className="flex items-center gap-2 hover:text-white/80 transition-colors">
                <img
                  src="https://flagcdn.com/w20/us.png"
                  alt="EN"
                  className="w-5 h-3"
                />
                <span className="text-sm uppercase tracking-wide">EN</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="border-b border-gray-100">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between gap-12">
            {/* Logo */}
            <div className="flex-shrink-0">
              <img src={logo} alt="Full Protection" className="h-20 w-auto" />
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="What can we help you find?"
                  className="w-full pl-6 pr-14 py-3 border-2 border-gray-200 rounded-md focus:border-[#C81F26] transition-colors text-base"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#C81F26] transition-colors">
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Sign In & Cart */}
            <div className="flex items-center gap-8">
              <button className="flex flex-col items-center gap-1 text-[#58595B] hover:text-[#C81F26] transition-colors group">
                <User className="w-7 h-7" />
                <span className="text-xs uppercase tracking-wider">Sign In</span>
              </button>
              <button className="flex flex-col items-center gap-1 text-[#58595B] hover:text-[#C81F26] transition-colors group">
                <ShoppingCart className="w-7 h-7" />
                <span className="text-xs uppercase tracking-wider">Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Menu */}
      <div className="bg-white border-b-4 border-[#C81F26]">
        <div className="container mx-auto px-6">
          <nav className="flex items-center justify-between">
            <a href="#" className="text-[#58595B] hover:text-white hover:bg-[#C81F26] px-6 py-4 transition-all uppercase tracking-widest text-sm relative group">
              <span className="relative z-10">Anti-incendios</span>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-[#C81F26] transform scale-x-0 group-hover:scale-x-100 transition-transform"></div>
            </a>
            <a href="#" className="text-[#58595B] hover:text-white hover:bg-[#C81F26] px-6 py-4 transition-all uppercase tracking-widest text-sm relative group">
              <span className="relative z-10">Cerraduras</span>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-[#C81F26] transform scale-x-0 group-hover:scale-x-100 transition-transform"></div>
            </a>
            <a href="#" className="text-[#58595B] hover:text-white hover:bg-[#C81F26] px-6 py-4 transition-all uppercase tracking-widest text-sm relative group">
              <span className="relative z-10">Sistemas Rociadores</span>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-[#C81F26] transform scale-x-0 group-hover:scale-x-100 transition-transform"></div>
            </a>
            <a href="#" className="text-[#58595B] hover:text-white hover:bg-[#C81F26] px-6 py-4 transition-all uppercase tracking-widest text-sm relative group">
              <span className="relative z-10">Emergencias</span>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-[#C81F26] transform scale-x-0 group-hover:scale-x-100 transition-transform"></div>
            </a>
            <a href="#" className="text-[#58595B] hover:text-white hover:bg-[#C81F26] px-6 py-4 transition-all uppercase tracking-widest text-sm relative group">
              <span className="relative z-10">Seguridad Industrial</span>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-[#C81F26] transform scale-x-0 group-hover:scale-x-100 transition-transform"></div>
            </a>
            <a href="#" className="text-[#58595B] hover:text-white hover:bg-[#C81F26] px-6 py-4 transition-all uppercase tracking-widest text-sm relative group">
              <span className="relative z-10">Videovigilancia</span>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-[#C81F26] transform scale-x-0 group-hover:scale-x-100 transition-transform"></div>
            </a>
            <a href="#" className="text-[#58595B] hover:text-white hover:bg-[#C81F26] px-6 py-4 transition-all uppercase tracking-widest text-sm relative group">
              <span className="relative z-10">Herramientas</span>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-[#C81F26] transform scale-x-0 group-hover:scale-x-100 transition-transform"></div>
            </a>
            <a href="#" className="text-[#58595B] hover:text-white hover:bg-[#FDB913] px-6 py-4 transition-all uppercase tracking-widest text-sm relative group">
              <span className="relative z-10">Marcas</span>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-[#FDB913] transform scale-x-0 group-hover:scale-x-100 transition-transform"></div>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
