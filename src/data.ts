import { ChallengeQuestion, SDGTarget, CityMeasure, BenefitItem } from "./types";

export const CHALLENGE_QUESTIONS: ChallengeQuestion[] = [
  {
    id: 1,
    category: "transporte",
    title: "¿Cómo te trasladas principalmente en tu día a día?",
    iconName: "Car",
    options: [
      {
        text: "Auto de combustión particular (gasolina/diésel)",
        points: 10,
        tip: "El coche privado es una de las mayores fuentes de CO₂. Considera compartir viajes o usar transporte público 1 o 2 veces por semana."
      },
      {
        text: "Me muevo en transporte público masivo (metro, autobús) o auto compartido",
        points: 60,
        tip: "Compartir trayectos reduce significativamente tu huella. ¡Es un excelente paso para descongestionar el ambiente urbano!"
      },
      {
        text: "Auto híbrido o 100% eléctrico",
        points: 85,
        tip: "Excelente transición tecnológica. Recuerda intentar cargarlo con energías renovables cuando sea posible."
      },
      {
        text: "Caminata, bicicleta o vehículo de movilidad personal (monopatín eléctrico)",
        points: 100,
        tip: "¡Perfecto! Huella cero en tus traslados diarios. Además, mantienes un estilo de vida saludable."
      }
    ]
  },
  {
    id: 2,
    category: "reciclaje",
    title: "¿Con qué frecuencia clasificas tus residuos domésticos?",
    iconName: "Trash2",
    options: [
      {
        text: "No clasifico, tiro todo junto por comodidad",
        points: 10,
        tip: "Comienza con algo simple: separa botellas de plástico y latas. Reducirás el volumen de basura que va directo a vertederos."
      },
      {
        text: "A veces separo botellas plásticas o cartones cuando es fácil",
        points: 50,
        tip: "¡Buen inicio! Si instalas botes pequeños diferenciados en cocina, verás que reciclar se vuelve un hábito automático en pocos días."
      },
      {
        text: "Clasifico rigurosamente plástico, vidrio, papel, cartón y metal",
        points: 85,
        tip: "¡Fantástico! Evitas que toneladas de recursos valiosos terminen enterrados. El reciclaje circular disminuye el uso de materias vírgenes."
      },
      {
        text: "Clasifico todo, reciclo y composteo mis residuos orgánicos en casa",
        points: 100,
        tip: "¡Nivel Experto! El compostaje evita emisiones de metano en rellenos sanitarios y produce abono súper nutritivo para tu tierra."
      }
    ]
  },
  {
    id: 3,
    category: "iluminacion",
    title: "¿Qué tipo de iluminación predomina en tu hogar?",
    iconName: "Lightbulb",
    options: [
      {
        text: "Bombillas incandescentes clásicas o halógenas tradicionales",
        points: 15,
        tip: "Las luces antiguas transforman el 90% de la energía en calor, no en luz. Reemplázalas por LED ¡y verás caer tu factura eléctrica!"
      },
      {
        text: "Tengo lámparas fluorescentes compactas (de 'bajo consumo' en espiral)",
        points: 55,
        tip: "Aunque son mejores que las tradicionales, los LED modernos son todavía 50% más eficientes y no contienen mercurio."
      },
      {
        text: "En casi toda la casa utilizo bombillas LED de alta eficiencia",
        points: 90,
        tip: "¡Excelente! Has reducido tu demanda de iluminación al mínimo indispensable. Duran hasta 25 veces más que las comunes."
      },
      {
        text: "100% bombillas LED inteligentes con sensores y optimización de luz solar",
        points: 100,
        tip: "¡Tecnología del futuro! Dominas la automatización del hogar. Apagar las luces en habitaciones vacías de forma automática es la clave."
      }
    ]
  },
  {
    id: 4,
    category: "agua",
    title: "¿Cuánto tiempo pasas en la ducha aproximadamente?",
    iconName: "Droplet",
    options: [
      {
        text: "Más de 15 minutos (me gusta relajarme con el agua caliente)",
        points: 15,
        tip: "Una ducha de 15 minutos consume unos 300 litros de agua limpia. Pon una canción de 5 minutos y úsala como temporizador de salida."
      },
      {
        text: "Entre 10 y 15 minutos",
        points: 50,
        tip: "Puedes mejorar reduciendo el tiempo a la mitad. Cierra la llave al enjabonarte para ahorrar decenas de litros adicionales."
      },
      {
        text: "De 5 a 10 minutos (intento ser ágil)",
        points: 85,
        tip: "¡Muy bien de tiempo! Un ritmo balanceado. Si añades un aireador de boquilla en la regadera, reducirás a la mitad el volumen usado."
      },
      {
        text: "Menos de 5 minutos o utilizo un cabezal ecológico de flujo controlado",
        points: 100,
        tip: "¡Impresionante cuidado del recurso hídrico! Demuestras una conciencia excepcional sobre el valor del agua dulce."
      }
    ]
  },
  {
    id: 5,
    category: "energia",
    title: "¿De dónde procede principalmente la electricidad que consumes?",
    iconName: "Zap",
    options: [
      {
        text: "De la red local habitual (generación por carbón, gas o petróleo)",
        points: 15,
        tip: "La transición energética es colectiva, pero puedes exigir a tu proveedor planes de energía limpia o informarte sobre cooperativas verdes."
      },
      {
        text: "Uso la red normal pero procuro consumir en horarios valle de menor demanda",
        points: 45,
        tip: "La eficiencia horaria apoya a la red. Considera compensar tu huella mediante reforestaciones locales o sumarte a autogeneración."
      },
      {
        text: "Tengo contratada una distribuidora con tarifas de procedencia 100% renovable certificada",
        points: 85,
        tip: "¡Magnífico! Tu dinero financia de forma directa la construcción de parques eólicos y solares en el país."
      },
      {
        text: "Produzco mi propia energía con paneles solares instalados en mi techo",
        points: 100,
        tip: "¡Autosuficiencia ejemplar! Eres un prosumidor modelo. Reduces a cero las emisiones de gases efecto invernadero por consumo eléctrico."
      }
    ]
  }
];

export const CITY_MEASURES: CityMeasure[] = [
  {
    id: "paneles_solares",
    name: "Paneles Solares",
    description: "Instala placas fotovoltaicas en los tejados de los hogares para capturar energía limpia del sol de forma descentralizada.",
    co2Impact: 1250,
    unlockedLabel: "Techos de hogares equipados con energía solar limpia",
    iconName: "Sun"
  },
  {
    id: "parques_arboles",
    name: "Reforestación Urbana",
    description: "Planta árboles nativos en plazas, techos verdes y corredores biológicos para capturar CO2 y refrescar regulando la temperatura.",
    co2Impact: 840,
    unlockedLabel: "Áreas grises transformadas en pulmones verdes activos",
    iconName: "TreePine"
  },
  {
    id: "iluminacion_led",
    name: "Farolas LED Inteligentes",
    description: "Reemplaza el alumbrado público de gas de sodio por farolas LED inteligentes con sensor de presencia para ahorrar el 75% energético.",
    co2Impact: 450,
    unlockedLabel: "Alumbrado público eficiente de ultra bajo consumo urbano",
    iconName: "Lightbulb"
  },
  {
    id: "centro_reciclaje",
    name: "Estaciones de Compostaje",
    description: "Establece centros de acopio vecinales de orgánicos y clasificación para desviar el 60% de los residuos que van al basurero municipal.",
    co2Impact: 950,
    unlockedLabel: "Compostera pública instalada y residuos orgánicos reducidos",
    iconName: "Recycle"
  },
  {
    id: "eco_movilidad",
    name: "Ciclovías Integradas",
    description: "Construye carriles protegidos para bicicletas e introduce bicicletas eléctricas públicas para disminuir el uso diario del coche.",
    co2Impact: 1400,
    unlockedLabel: "Corredor peatonal y ciclovía activa libre de emisiones",
    iconName: "Bike"
  }
];

export const SDG_TARGETS: SDGTarget[] = [
  {
    number: 7,
    title: "Energía Asequible",
    color: "from-amber-500 to-yellow-600",
    description: "Garantizar el acceso a una energía asequible, segura, sostenible y moderna para todas las personas.",
    huellaImpact: "El simulador y el mapa promueven la autogeneración solar y la eficiencia en el consumo de electricidad reduciendo el derroche residencial de kilovatios."
  },
  {
    number: 11,
    title: "Ciudades Sostenibles",
    color: "from-orange-500 to-amber-600",
    description: "Lograr que las ciudades y los asentamientos humanos sean inclusivos, seguros, resilienses y sostenibles.",
    huellaImpact: "Nuestra simulación 'Modo Ciudad' enseña de forma lúdica cómo la distribución de microinfraestructuras urbanas mejora la habitabilidad comunitaria."
  },
  {
    number: 12,
    title: "Consumo Responsable",
    color: "from-emerald-600 to-teal-700",
    description: "Garantizar modalidades de consumo y producción sostenibles para no sobrepasar los límites de los ecosistemas.",
    huellaImpact: "La calculadora evalúa hábitos de reciclaje, uso del agua y fomenta la compra consciente, guiando la reducción del desecho en el origen."
  },
  {
    number: 13,
    title: "Acción por el Clima",
    color: "from-sky-700 to-indigo-800",
    description: "Adoptar medidas urgentes para combatir el cambio climático y revertir el devastador calentamiento global terrestre.",
    huellaImpact: "Ofrecemos métricas objetivas del carbono anual evitado para cada usuario, ayudando a materializar el impacto abstracto en compromisos de cambio reales."
  }
];

export const BENEFIT_ITEMS: BenefitItem[] = [
  {
    title: "Ahorro Económico Familiar",
    description: "Adoptar electrodomésticos eficientes y energías renovables reduce hasta un 80% las facturas recurrentes mensuales de luz, gas y agua limpia.",
    iconName: "TrendingDown"
  },
  {
    title: "Aire Más Limpio",
    description: "Al desplazar el consumo de combustibles con alternativas eléctricas y fomentar la vegetación local, limpiamos el aire de partículas dañinas.",
    iconName: "Wind"
  },
  {
    title: "Comunidad Activa y Resiliente",
    description: "La sustentabilidad colectiva genera redes de apoyo vecinales, huertos urbanos y espacios comunes que elevan el bienestar de todos los habitantes.",
    iconName: "Users"
  },
  {
    title: "Preservación de Recursos",
    description: "Cada litro de agua capturado y cada frasco reciclado disminuye la presión extractiva sobre ríos, lagos y minas terrestres en riesgo.",
    iconName: "Shield"
  }
];
