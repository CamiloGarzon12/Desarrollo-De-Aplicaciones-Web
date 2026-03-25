import { AlertCircle, Eye, TrendingDown, Apple } from 'lucide-react';

export function DanosSection() {
  const symptoms = [
    {
      title: 'Perforaciones en la cáscara',
      description: 'Pequeños orificios circulares en la superficie del fruto, punto de entrada de la larva',
      severity: 'Alto'
    },
    {
      title: 'Excremento visible',
      description: 'Presencia de aserrín o excremento de color café oscuro en los orificios o superficie',
      severity: 'Alto'
    },
    {
      title: 'Galerías internas',
      description: 'Túneles dentro de la pulpa llenos de excremento, visibles al partir el fruto',
      severity: 'Crítico'
    },
    {
      title: 'Maduración prematura',
      description: 'Los frutos afectados maduran antes de tiempo y pueden caer del árbol',
      severity: 'Medio'
    },
    {
      title: 'Deformación del fruto',
      description: 'Frutos deformados o con desarrollo irregular debido al daño interno',
      severity: 'Medio'
    },
    {
      title: 'Pudrición secundaria',
      description: 'Ingreso de hongos y bacterias a través de las perforaciones, causando pudrición',
      severity: 'Alto'
    }
  ];

  const impacts = [
    {
      icon: TrendingDown,
      title: 'Pérdida de producción',
      value: 'Hasta 80%',
      description: 'En cultivos sin manejo adecuado'
    },
    {
      icon: Apple,
      title: 'Frutos no comerciales',
      value: '60-90%',
      description: 'Rechazo en mercado de fruta fresca'
    },
    {
      icon: AlertCircle,
      title: 'Infestación',
      value: '30-70%',
      description: 'Porcentaje de frutos afectados sin control'
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Crítico':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'Alto':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'Medio':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full mb-4">
            <AlertCircle className="w-4 h-4 text-red-600" />
            <span className="text-red-800 text-sm font-medium">Daños al Cultivo</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ¿Cómo Afecta Esta Plaga a la Guayaba?
          </h2>
          <p className="text-lg text-gray-600">
            Identifica los síntomas y aprende a detectar la presencia del gusano en tu cultivo
          </p>
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image and description */}
          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1720680053963-679249da02d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXN0JTIwaW5zZWN0JTIwbGFydmFlJTIwZGFtYWdlfGVufDF8fHx8MTc3MzI1Mjk2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Daño por plaga en cultivo"
                className="w-full h-80 object-cover"
              />
            </div>

            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 border border-red-200">
              <div className="flex items-start gap-3">
                <Eye className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-3">
                    Cómo Identificar un Cultivo Afectado
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span>Revisar frutos en desarrollo buscando orificios pequeños</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span>Observar presencia de aserrín o excremento en superficie</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span>Monitorear caída prematura de frutos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span>Partir frutos sospechosos para verificar galerías internas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span>Usar trampas con feromonas para detectar adultos</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Symptoms list */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Síntomas en los Frutos
            </h3>
            <div className="space-y-4">
              {symptoms.map((symptom, index) => (
                <div 
                  key={index}
                  className="bg-gray-50 rounded-lg p-5 border border-gray-200 hover:border-green-300 transition-colors duration-200"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h4 className="font-bold text-gray-900">
                      {symptom.title}
                    </h4>
                    <span className={`text-xs px-3 py-1 rounded-full border ${getSeverityColor(symptom.severity)} font-medium whitespace-nowrap`}>
                      {symptom.severity}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">
                    {symptom.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Impact statistics */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
            Impacto Económico de la Plaga
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {impacts.map((impact, index) => {
              const Icon = impact.icon;
              return (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <Icon className="w-8 h-8 text-green-400 mb-4" />
                  <div className="text-4xl font-bold text-white mb-2">
                    {impact.value}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">
                    {impact.title}
                  </h4>
                  <p className="text-gray-300 text-sm">
                    {impact.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="bg-red-500/20 border border-red-400/30 rounded-xl p-6 text-center">
            <p className="text-white text-lg">
              ⚠️ <strong>Importante:</strong> La detección temprana y el manejo integrado son fundamentales 
              para minimizar pérdidas económicas y mantener la calidad de la producción.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
