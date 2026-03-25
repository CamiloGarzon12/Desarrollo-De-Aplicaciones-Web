import { ArrowDown } from 'lucide-react';

export function HeroSection() {
  const scrollToContent = () => {
    const element = document.getElementById('informacion-general');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-gradient-to-br from-green-50 via-white to-green-50 py-20 md:py-32 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-green-100 rounded-full filter blur-3xl opacity-30 -translate-x-32 -translate-y-32"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-100 rounded-full filter blur-3xl opacity-30 translate-x-32 translate-y-32"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6 text-center md:text-left">
            <div className="inline-block px-4 py-2 bg-green-100 rounded-full">
              <p className="text-green-800 text-sm font-medium">
                Educación Agrícola • Carmenta theobromae
              </p>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              El Gusano de la Guayaba: Plaga del Cultivo de Guayaba
            </h1>
            
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              Aprende todo sobre esta plaga agrícola: qué es, cómo afecta tus cultivos de guayaba 
              y las mejores estrategias para controlarla de manera efectiva y sostenible.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button 
                onClick={scrollToContent}
                className="inline-flex items-center justify-center px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                Aprender más
                <ArrowDown className="ml-2 h-5 w-5" />
              </button>
              
              <a 
                href="#contacto"
                className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-gray-50 text-green-600 border-2 border-green-600 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-300"
              >
                Hacer consulta
              </a>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-3xl transform rotate-3"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl transform -rotate-1 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1758614256686-2b2e907f5892?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxndWF2YSUyMGZydWl0JTIwdHJlZSUyMGFncmljdWx0dXJlfGVufDF8fHx8MTc3MzI1Mjk2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Cultivo de guayaba"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Info card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🐛</span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Plaga agrícola</p>
                  <p className="font-bold text-gray-900">Control efectivo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
