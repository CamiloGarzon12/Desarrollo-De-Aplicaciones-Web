import { Bug, AlertTriangle, Leaf, BookOpen } from 'lucide-react';

export function InfoGeneralSection() {
  return (
    <section id="informacion-general" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full mb-4">
            <BookOpen className="w-4 h-4 text-green-600" />
            <span className="text-green-800 text-sm font-medium">Información General</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ¿Qué es el Gusano de la Guayaba?
          </h2>
          <p className="text-lg text-gray-600">
            Conoce las características principales de esta plaga y su impacto en los cultivos frutales
          </p>
        </div>

        {/* Main content grid */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Text content */}
          <div className="space-y-6">
            <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Nombre Científico
              </h3>
              <p className="text-gray-700 italic text-lg">
                Carmenta theobromae
              </p>
              <p className="text-gray-600 mt-2">
                (Orden: Lepidoptera, Familia: Sesiidae)
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Descripción General
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                El gusano de la guayaba es una plaga lepidóptera que afecta principalmente cultivos 
                de guayaba (Psidium guajava) en regiones tropicales y subtropicales. En su fase larvaria, 
                este insecto perfora y se alimenta del interior de los frutos, causando daños significativos 
                a la producción.
              </p>
              <p className="text-gray-700 leading-relaxed">
                El adulto es una polilla pequeña de alas transparentes con franjas oscuras. Las hembras 
                depositan sus huevos en la superficie de los frutos jóvenes, y las larvas al emerger 
                perforan la cáscara para alimentarse de la pulpa.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Desarrollo del Insecto
              </h3>
              <p className="text-gray-700 leading-relaxed">
                El ciclo de vida completo dura aproximadamente 30-45 días dependiendo de las condiciones 
                climáticas. Las temperaturas cálidas y la humedad favorecen su desarrollo, permitiendo 
                varias generaciones por año en zonas con clima favorable.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1759772515773-5748e3de1beb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxndWF2YSUyMGZydWl0JTIwdHJvcGljYWwlMjBmcmVzaHxlbnwxfHx8fDE3NzMyNTI5Njh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Frutos de guayaba"
                className="w-full h-80 object-cover"
              />
            </div>
            
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">
                    Importancia Económica
                  </h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Esta plaga puede causar pérdidas de hasta el 80% de la producción si no se 
                    controla adecuadamente. Los frutos afectados pierden valor comercial y pueden 
                    caer prematuramente del árbol.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature cards */}
        <div className="grid sm:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100">
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
              <Bug className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">
              Tipo de Insecto
            </h4>
            <p className="text-gray-700 text-sm">
              Lepidóptero de la familia Sesiidae, conocido como barrenador de frutos
            </p>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-100">
            <div className="w-12 h-12 bg-amber-600 rounded-lg flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">
              Hospederos
            </h4>
            <p className="text-gray-700 text-sm">
              Principalmente guayaba, pero también afecta otros frutos tropicales de la familia Myrtaceae
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-100">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">
              Distribución
            </h4>
            <p className="text-gray-700 text-sm">
              Presente en América tropical y subtropical, desde México hasta el norte de Sudamérica
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
