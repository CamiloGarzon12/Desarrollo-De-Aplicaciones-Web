import { Leaf, BookOpen, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const educationalLinks = [
    { name: 'Información General', href: '#informacion-general' },
    { name: 'Ciclo de Vida', href: '#ciclo-vida' },
    { name: 'Daños al Cultivo', href: '#danos' },
    { name: 'Métodos de Control', href: '#control' },
    { name: 'Recursos Educativos', href: '#recursos' }
  ];

  const agricultureLinks = [
    { name: 'Manejo Integrado de Plagas', href: '#' },
    { name: 'Cultivo de Guayaba', href: '#' },
    { name: 'Agricultura Sostenible', href: '#' },
    { name: 'Control Biológico', href: '#' },
    { name: 'Certificaciones Agrícolas', href: '#' }
  ];

  const supportLinks = [
    { name: 'Contacto', href: '#contacto' },
    { name: 'Preguntas Frecuentes', href: '#' },
    { name: 'Asesoría Técnica', href: '#' },
    { name: 'Centro de Ayuda', href: '#' },
    { name: 'Reportar Problema', href: '#' }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">Guayaba Educación</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Plataforma educativa dedicada a la enseñanza sobre el manejo de plagas agrícolas 
              en cultivos de guayaba y otros frutales tropicales.
            </p>
            
            {/* Social media */}
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-10 h-10 bg-gray-700 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-gray-700 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-gray-700 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-gray-700 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors duration-300"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Educational links */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-green-400" />
              Contenido Educativo
            </h3>
            <ul className="space-y-3">
              {educationalLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-green-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Agriculture resources */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Leaf className="w-5 h-5 text-green-400" />
              Recursos Agrícolas
            </h3>
            <ul className="space-y-3">
              {agricultureLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-green-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support and contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5 text-green-400" />
              Ayuda y Soporte
            </h3>
            <ul className="space-y-3 mb-6">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-green-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* Contact info */}
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-sm">
                <Mail className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400">consultas@guayabainfo.com</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <Phone className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400">América Latina</span>
              </div>
            </div>
          </div>
        </div>

        {/* Educational disclaimer */}
        <div className="bg-gray-800/50 rounded-xl p-6 mb-8 border border-gray-700">
          <h4 className="font-bold text-green-400 mb-2">📚 Propósito Educativo</h4>
          <p className="text-gray-400 text-sm leading-relaxed">
            Esta plataforma tiene fines estrictamente educativos e informativos. La información 
            presentada sobre el gusano de la guayaba (Carmenta theobromae) y su manejo está basada 
            en conocimiento científico y técnico. Para diagnósticos específicos y recomendaciones 
            adaptadas a su situación particular, consulte con profesionales agronómicos certificados 
            en su región. El uso de productos químicos debe realizarse siguiendo las regulaciones 
            locales y bajo supervisión técnica apropiada.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} Guayaba Educación. Todos los derechos reservados. Plataforma educativa 
              sobre manejo integrado de plagas agrícolas.
            </p>
            
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                Términos de Uso
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                Privacidad
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                Créditos
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Back to top button */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-white hover:text-green-100 font-medium text-sm transition-colors inline-flex items-center gap-2"
          >
            ↑ Volver arriba
          </button>
        </div>
      </div>
    </footer>
  );
}
