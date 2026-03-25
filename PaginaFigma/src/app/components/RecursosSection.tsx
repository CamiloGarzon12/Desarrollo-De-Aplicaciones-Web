import { BookOpen, FileText, Video, Download, ExternalLink } from 'lucide-react';

export function RecursosSection() {
  const resources = [
    {
      icon: FileText,
      title: 'Guía de Manejo Integrado de Plagas',
      description: 'Manual completo para el control sostenible del gusano de la guayaba y otras plagas frutales.',
      type: 'PDF',
      color: 'from-red-500 to-rose-600',
      link: '#'
    },
    {
      icon: BookOpen,
      title: 'Manual de Buenas Prácticas Agrícolas',
      description: 'Lineamientos para el cultivo de guayaba con enfoque en calidad y sanidad fitosanitaria.',
      type: 'PDF',
      color: 'from-blue-500 to-cyan-600',
      link: '#'
    },
    {
      icon: Video,
      title: 'Videos Educativos de Identificación',
      description: 'Serie de videos mostrando cómo identificar síntomas y etapas del ciclo de vida de la plaga.',
      type: 'Video',
      color: 'from-purple-500 to-pink-600',
      link: '#'
    },
    {
      icon: FileText,
      title: 'Fichas Técnicas de Productos Biológicos',
      description: 'Información detallada sobre biocontroladores recomendados para el manejo de la plaga.',
      type: 'PDF',
      color: 'from-green-500 to-emerald-600',
      link: '#'
    },
    {
      icon: Download,
      title: 'Calendario de Monitoreo y Control',
      description: 'Herramienta descargable para programar actividades de inspección y aplicaciones.',
      type: 'Excel',
      color: 'from-amber-500 to-orange-600',
      link: '#'
    },
    {
      icon: BookOpen,
      title: 'Guía de Nutrición del Cultivo de Guayaba',
      description: 'Recomendaciones para mantener plantas saludables y más resistentes a plagas.',
      type: 'PDF',
      color: 'from-teal-500 to-cyan-600',
      link: '#'
    }
  ];

  const tips = [
    {
      title: 'Sanitización del cultivo',
      description: 'Mantener el huerto limpio, eliminando restos vegetales y frutos caídos regularmente.'
    },
    {
      title: 'Nutrición balanceada',
      description: 'Árboles bien nutridos son más resistentes y se recuperan mejor del ataque de plagas.'
    },
    {
      title: 'Riego adecuado',
      description: 'Evitar exceso de humedad que favorece el desarrollo de la plaga y enfermedades secundarias.'
    },
    {
      title: 'Diversificación',
      description: 'Considerar barreras vegetales y plantas que atraigan enemigos naturales de la plaga.'
    },
    {
      title: 'Uso de coberturas',
      description: 'Aplicar mulch orgánico para dificultar la pupación en el suelo y favorecer benéficos.'
    },
    {
      title: 'Registro de actividades',
      description: 'Llevar bitácora de monitoreos, aplicaciones y resultados para mejorar el manejo.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full mb-4">
            <BookOpen className="w-4 h-4 text-green-600" />
            <span className="text-green-800 text-sm font-medium">Recursos Educativos</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Material de Apoyo y Aprendizaje
          </h2>
          <p className="text-lg text-gray-600">
            Descarga guías, manuales y herramientas para mejorar el manejo de tu cultivo de guayaba
          </p>
        </div>

        {/* Resources grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <a 
                key={index}
                href={resource.link}
                className="group bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl hover:border-green-300 transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${resource.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                    {resource.type}
                  </span>
                  <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                  {resource.title}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed">
                  {resource.description}
                </p>
              </a>
            );
          })}
        </div>

        {/* Agricultural tips */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 md:p-12 border border-green-200">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              🌱 Consejos para el Manejo del Cultivo
            </h3>
            <p className="text-gray-600 text-lg">
              Recomendaciones prácticas para agricultores y productores
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tips.map((tip, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 border border-green-100 hover:border-green-300 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">{index + 1}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">
                      {tip.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {tip.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Image section */}
        <div className="mt-16 grid md:grid-cols-2 gap-8 items-center">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1708794666324-85ad91989d20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBzY2llbnRpc3QlMjBmYXJtJTIwaW5zcGVjdGlvbnxlbnwxfHx8fDE3NzMyNTI5Njh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Inspección agrícola profesional"
              className="w-full h-80 object-cover"
            />
          </div>
          
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-gray-900">
              Asistencia Técnica Profesional
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Para problemas complejos o infestaciones severas, se recomienda consultar con ingenieros 
              agrónomos o técnicos especializados en protección vegetal. El diagnóstico preciso y las 
              recomendaciones personalizadas son fundamentales para el éxito del control.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Los servicios de extensión agrícola locales, universidades y centros de investigación 
              pueden ofrecer apoyo técnico, análisis de laboratorio y capacitaciones específicas 
              para productores de guayaba.
            </p>
            <div className="flex gap-4 pt-4">
              <div className="flex items-center gap-2 text-green-600">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-sm font-medium">Asesoría especializada</span>
              </div>
              <div className="flex items-center gap-2 text-green-600">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-sm font-medium">Capacitación continua</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
