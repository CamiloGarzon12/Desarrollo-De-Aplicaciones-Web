import { Circle } from 'lucide-react';

export function CicloVidaSection() {
  const stages = [
    {
      number: 1,
      title: 'Huevo',
      duration: '3-5 días',
      description: 'Las hembras adultas depositan huevos pequeños (0.5-0.8 mm) de color blanco cremoso sobre la superficie de frutos jóvenes. Una hembra puede poner entre 200-400 huevos durante su vida.',
      icon: '🥚',
      color: 'from-yellow-400 to-amber-400'
    },
    {
      number: 2,
      title: 'Larva (Gusano)',
      duration: '15-20 días',
      description: 'Al eclosionar, la larva perfora la cáscara y penetra el fruto. Es de color blanco cremoso a rosado, con cabeza café oscura. Se alimenta de la pulpa, creando galerías y expulsando excremento.',
      icon: '🐛',
      color: 'from-green-400 to-emerald-400'
    },
    {
      number: 3,
      title: 'Pupa',
      duration: '8-12 días',
      description: 'La larva madura abandona el fruto y se deja caer al suelo, donde se entierra a poca profundidad para pupar. La pupa es de color café rojizo y mide aproximadamente 10-12 mm.',
      icon: '🟤',
      color: 'from-orange-400 to-red-400'
    },
    {
      number: 4,
      title: 'Adulto (Polilla)',
      duration: '7-10 días',
      description: 'Emerge una polilla de 15-20 mm de envergadura, con alas transparentes y franjas oscuras. Los adultos son activos durante el día y se aparean poco después de emerger.',
      icon: '🦋',
      color: 'from-purple-400 to-pink-400'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-4 shadow-sm">
            <Circle className="w-4 h-4 text-green-600" />
            <span className="text-green-800 text-sm font-medium">Ciclo Biológico</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ciclo de Vida del Insecto
          </h2>
          <p className="text-lg text-gray-600">
            Comprende las etapas de desarrollo de Carmenta theobromae para un mejor manejo integrado
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Central line - hidden on mobile */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-green-300 via-emerald-400 to-green-300"></div>

          {/* Stages */}
          <div className="space-y-12 md:space-y-24">
            {stages.map((stage, index) => (
              <div 
                key={stage.number}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content card */}
                <div className="w-full md:w-5/12">
                  <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${stage.color} flex items-center justify-center text-3xl shadow-md flex-shrink-0`}>
                        {stage.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-bold text-green-600">
                            ETAPA {stage.number}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-1">
                          {stage.title}
                        </h3>
                        <p className="text-sm text-gray-600 font-medium">
                          Duración: {stage.duration}
                        </p>
                      </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </div>

                {/* Central circle indicator */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-white border-4 border-green-500 rounded-full items-center justify-center shadow-lg z-10">
                  <span className="font-bold text-green-600">{stage.number}</span>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block w-5/12"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary card */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 md:p-12 text-white shadow-2xl">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">30-45</div>
              <p className="text-green-100">Días totales del ciclo</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">6-8</div>
              <p className="text-green-100">Generaciones por año</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">200-400</div>
              <p className="text-green-100">Huevos por hembra</p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-green-400 text-center">
            <p className="text-lg text-green-50">
              💡 <strong>Dato importante:</strong> Las condiciones cálidas (25-30°C) y húmedas aceleran 
              el desarrollo del insecto, permitiendo mayor número de generaciones anuales.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
