import { Leaf, Droplet, Bug, Shield } from 'lucide-react';

export function ControlSection() {
  const methods = [
    {
      category: 'Control Cultural',
      icon: Leaf,
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      practices: [
        {
          title: 'Recolección y destrucción de frutos caídos',
          description: 'Recoger diariamente frutos caídos o dañados y enterrarlos o quemarlos para eliminar larvas y pupas.'
        },
        {
          title: 'Poda sanitaria',
          description: 'Eliminar ramas secas, enfermas o muy densas para mejorar ventilación y facilitar monitoreo.'
        },
        {
          title: 'Embolsado de frutos',
          description: 'Proteger frutos jóvenes con bolsas de papel o tela para evitar la oviposición de las hembras.'
        },
        {
          title: 'Raleo de frutos',
          description: 'Eliminar frutos en exceso para concentrar la energía del árbol y facilitar el monitoreo.'
        },
        {
          title: 'Manejo de malezas',
          description: 'Mantener el área limpia para reducir humedad y facilitar la exposición de pupas a depredadores.'
        }
      ]
    },
    {
      category: 'Control Biológico',
      icon: Bug,
      color: 'from-blue-500 to-cyan-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      practices: [
        {
          title: 'Avispas parasitoides',
          description: 'Liberar Trichogramma spp. que parasitan huevos, reduciendo la población de larvas.'
        },
        {
          title: 'Hongos entomopatógenos',
          description: 'Aplicar Beauveria bassiana o Metarhizium anisopliae que infectan y controlan larvas y pupas.'
        },
        {
          title: 'Nematodos entomopatógenos',
          description: 'Aplicar al suelo Steinernema spp. o Heterorhabditis spp. que atacan pupas en el suelo.'
        },
        {
          title: 'Bacterias entomopatógenas',
          description: 'Uso de Bacillus thuringiensis (Bt) en aplicaciones foliares para controlar larvas jóvenes.'
        },
        {
          title: 'Depredadores naturales',
          description: 'Fomentar presencia de aves, hormigas y otros insectos benéficos que se alimentan de larvas.'
        }
      ]
    },
    {
      category: 'Control Químico',
      icon: Droplet,
      color: 'from-purple-500 to-pink-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      practices: [
        {
          title: 'Insecticidas organofosforados',
          description: 'Aplicar productos registrados dirigidos a adultos y larvas jóvenes. Respetar períodos de carencia.'
        },
        {
          title: 'Piretroides',
          description: 'Usar insecticidas piretroides sintéticos con precaución para evitar resistencia y daño a benéficos.'
        },
        {
          title: 'Reguladores de crecimiento',
          description: 'Aplicar IGRs (Reguladores de Crecimiento de Insectos) que interrumpen el desarrollo larvario.'
        },
        {
          title: 'Insecticidas botánicos',
          description: 'Extractos de neem, rotenona u otros productos naturales con menor impacto ambiental.'
        },
        {
          title: 'Trampas con atrayentes',
          description: 'Usar trampas con feromonas o atrayentes alimenticios para captura masiva de adultos.'
        }
      ]
    },
    {
      category: 'Manejo Integrado',
      icon: Shield,
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      practices: [
        {
          title: 'Monitoreo constante',
          description: 'Inspeccionar semanalmente frutos y usar trampas para detectar tempranamente la plaga.'
        },
        {
          title: 'Umbrales de acción',
          description: 'Establecer niveles de infestación que justifiquen intervenciones (ej: 5-10% de frutos dañados).'
        },
        {
          title: 'Rotación de métodos',
          description: 'Combinar prácticas culturales, biológicas y químicas para evitar resistencia y maximizar efectividad.'
        },
        {
          title: 'Registro de aplicaciones',
          description: 'Documentar todas las prácticas de control para evaluar efectividad y ajustar estrategias.'
        },
        {
          title: 'Capacitación continua',
          description: 'Mantener al personal actualizado en técnicas de identificación, monitoreo y control de plagas.'
        }
      ]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-4 shadow-sm">
            <Shield className="w-4 h-4 text-green-600" />
            <span className="text-green-800 text-sm font-medium">Estrategias de Control</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Métodos de Prevención y Control
          </h2>
          <p className="text-lg text-gray-600">
            Estrategias efectivas y sostenibles para proteger tu cultivo de guayaba
          </p>
        </div>

        {/* Methods grid */}
        <div className="space-y-12">
          {methods.map((method, index) => {
            const Icon = method.icon;
            return (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300"
              >
                {/* Header */}
                <div className={`bg-gradient-to-r ${method.color} p-6 md:p-8`}>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white">
                        {method.category}
                      </h3>
                      <p className="text-white/90 text-sm mt-1">
                        {method.practices.length} prácticas recomendadas
                      </p>
                    </div>
                  </div>
                </div>

                {/* Practices */}
                <div className="p-6 md:p-8">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {method.practices.map((practice, practiceIndex) => (
                      <div 
                        key={practiceIndex}
                        className={`${method.bgColor} border ${method.borderColor} rounded-xl p-5 hover:shadow-md transition-shadow duration-200`}
                      >
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-white to-gray-50 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                            <span className="text-sm font-bold text-gray-700">
                              {practiceIndex + 1}
                            </span>
                          </div>
                          <h4 className="font-bold text-gray-900 leading-tight">
                            {practice.title}
                          </h4>
                        </div>
                        <p className="text-gray-700 text-sm leading-relaxed">
                          {practice.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Best practices callout */}
        <div className="mt-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 md:p-12 text-white shadow-2xl">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              💡 Recomendaciones Clave para el Éxito
            </h3>
            <p className="text-green-100 text-lg max-w-3xl mx-auto">
              El manejo efectivo de la plaga requiere un enfoque integrado y preventivo
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h4 className="font-bold text-xl mb-3">✓ Prevención es clave</h4>
              <p className="text-green-50 text-sm">
                Implementar prácticas culturales desde el inicio del cultivo reduce significativamente 
                la necesidad de controles químicos costosos.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h4 className="font-bold text-xl mb-3">✓ Monitoreo regular</h4>
              <p className="text-green-50 text-sm">
                La detección temprana permite intervenir cuando las poblaciones son bajas, 
                facilitando el control y reduciendo costos.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h4 className="font-bold text-xl mb-3">✓ Combinar estrategias</h4>
              <p className="text-green-50 text-sm">
                El uso integrado de métodos culturales, biológicos y químicos es más efectivo 
                que depender de una sola estrategia.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h4 className="font-bold text-xl mb-3">✓ Uso responsable</h4>
              <p className="text-green-50 text-sm">
                Los productos químicos deben ser la última opción, aplicados según recomendaciones 
                técnicas y respetando períodos de carencia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
