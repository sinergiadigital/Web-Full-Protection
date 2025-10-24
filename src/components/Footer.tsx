import { Facebook, Twitter, Linkedin, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import logo from "figma:asset/1fc8039758787bf6b7783336be9e961d5c0b5799.png";

export function Footer() {
  return (
    <footer className="bg-[#2B2B2B] text-white relative overflow-hidden">
      {/* Diagonal accent */}
      <div className="absolute top-0 left-0 w-[600px] h-full bg-gradient-to-r from-[#C81F26]/10 to-transparent transform skew-x-[-20deg] -translate-x-96"></div>
      
      <div className="container mx-auto px-6 py-16 relative z-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <img src={logo} alt="Full Protection" className="h-20 w-auto mb-6" />
            <p className="text-gray-400 mb-6 leading-relaxed">
              Distribuidores líderes en productos para la seguridad corporativa. 
              Protegiendo empresas con las mejores soluciones del mercado.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-[#C81F26]" />
                <span className="text-sm">123 Security Blvd, Suite 100</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-[#C81F26]" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-[#C81F26]" />
                <span className="text-sm">info@full-protection.com</span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="uppercase mb-6 tracking-[0.15em] border-l-4 border-[#C81F26] pl-4">
              Productos
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all">
                  Anti-incendios
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all">
                  Cerraduras
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all">
                  Seguridad Industrial
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all">
                  Sistemas de Emergencia
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all">
                  Videovigilancia
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="uppercase mb-6 tracking-[0.15em] border-l-4 border-[#C81F26] pl-4">
              Compañía
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all">
                  Acerca de Nosotros
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all">
                  Eventos
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all">
                  Noticias
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all">
                  Contacto
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all">
                  Carreras
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="uppercase mb-6 tracking-[0.15em] border-l-4 border-[#FDB913] pl-4">
              Soporte
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all">
                  Become a Dealer
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all">
                  Academy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all">
                  Certificaciones
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all">
                  Documentación
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <p>© 2025 Full Protection. All rights reserved.</p>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
            
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#58595B] flex items-center justify-center text-white hover:bg-[#C81F26] transition-all hover:scale-110"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#58595B] flex items-center justify-center text-white hover:bg-[#C81F26] transition-all hover:scale-110"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#58595B] flex items-center justify-center text-white hover:bg-[#C81F26] transition-all hover:scale-110"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#58595B] flex items-center justify-center text-white hover:bg-[#C81F26] transition-all hover:scale-110"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#58595B] flex items-center justify-center text-white hover:bg-[#C81F26] transition-all hover:scale-110"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Red Accent */}
      <div className="h-1 bg-gradient-to-r from-[#C81F26] via-[#9F1E22] to-[#C81F26]"></div>
    </footer>
  );
}
