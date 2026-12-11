export default {
  global: {
    Name: 'Fundamentos, implementación y evaluación de sistemas energéticos renovables',
    Description:
      'El componente desarrolla los fundamentos, el análisis, la configuración, la integración, el diagnóstico, la evaluación y la mejora de sistemas de energía renovable aplicados a procesos agropecuarios automatizados, incorporando la demanda energética, las variables ambientales, la información técnica, la seguridad, la calidad de la energía y los criterios de decisión.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.svg',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.svg',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Sistemas de energía renovable y fundamentos energéticos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Energía renovable y fuentes no convencionales',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Tipologías de sistemas renovables',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Principios de conversión y funcionamiento',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Componentes y configuraciones',
            hash: 't_1_4',
          },
          {
            numero: '1.5',
            titulo: 'Comportamiento energético y curvas de generación',
            hash: 't_1_5',
          },
          {
            numero: '1.6',
            titulo: 'Eficiencia, rendimiento y limitaciones',
            hash: 't_1_6',
          },
          {
            numero: '1.7',
            titulo: 'Aplicaciones en procesos agropecuarios automatizados',
            hash: 't_1_7',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo:
          'Demanda energética y comportamiento de los procesos automatizados',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Demanda y consumo energético',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Tipos de cargas',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Perfiles de carga',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Variabilidad operativa',
            hash: 't_2_4',
          },
          {
            numero: '2.5',
            titulo: 'Recopilación e interpretación de datos',
            hash: 't_2_5',
          },
          {
            numero: '2.6',
            titulo: 'Balance energético',
            hash: 't_2_6',
          },
          {
            numero: '2.7',
            titulo: 'Relación entre demanda y generación renovable',
            hash: 't_2_7',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Variables ambientales y recurso energético disponible',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Variables ambientales',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Radiación solar',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Viento',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Condiciones climáticas',
            hash: 't_3_4',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Factibilidad técnica y selección de alternativas',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Factibilidad técnica',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Criterios de selección tecnológica',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Compatibilidad y restricciones',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Comparación de alternativas',
            hash: 't_4_4',
          },
          {
            numero: '4.5',
            titulo: 'Matriz de decisión',
            hash: 't_4_5',
          },
          {
            numero: '4.6',
            titulo: 'Información técnica y fichas de equipos',
            hash: 't_4_6',
          },
          {
            numero: '4.7',
            titulo: 'Selección y documentación de la alternativa',
            hash: 't_4_7',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Normativa, seguridad y gestión de riesgos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Marco normativo colombiano',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'RETIE y condiciones técnicas',
            hash: 't_5_2',
          },
          {
            numero: '5.3',
            titulo: 'Identificación y control de riesgos',
            hash: 't_5_3',
          },
          {
            numero: '5.4',
            titulo: 'Bioseguridad y gestión ambiental',
            hash: 't_5_4',
          },
          {
            numero: '5.5',
            titulo: 'Elementos de protección personal y emergencias',
            hash: 't_5_5',
          },
        ],
      },
      {
        nombreRuta: 'tema6',
        numero: '6',
        titulo: 'Configuración e implementación de sistemas renovables',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '6.1',
            titulo: 'Arquitectura del sistema',
            hash: 't_6_1',
          },
          {
            numero: '6.2',
            titulo: 'Integración de componentes',
            hash: 't_6_2',
          },
          {
            numero: '6.3',
            titulo: 'Compatibilidad tecnológica',
            hash: 't_6_3',
          },
          {
            numero: '6.4',
            titulo: 'Configuración de parámetros',
            hash: 't_6_4',
          },
          {
            numero: '6.5',
            titulo: 'Integración con control y monitoreo',
            hash: 't_6_5',
          },
          {
            numero: '6.6',
            titulo: 'Criterios técnicos de instalación',
            hash: 't_6_6',
          },
          {
            numero: '6.7',
            titulo: 'Puesta en marcha y pruebas',
            hash: 't_6_7',
          },
        ],
      },
      {
        nombreRuta: 'tema7',
        numero: '7',
        titulo: 'Interconexión energética y respuesta operativa',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '7.1',
            titulo: 'Flujo de energía',
            hash: 't_7_1',
          },
          {
            numero: '7.2',
            titulo: 'Estabilidad y continuidad',
            hash: 't_7_2',
          },
          {
            numero: '7.3',
            titulo: 'Variaciones de carga',
            hash: 't_7_3',
          },
          {
            numero: '7.4',
            titulo: 'Respuesta ante perturbaciones',
            hash: 't_7_4',
          },
          {
            numero: '7.5',
            titulo: 'Interconexión con sistemas automatizados',
            hash: 't_7_5',
          },
          {
            numero: '7.6',
            titulo: 'Condiciones de funcionamiento',
            hash: 't_7_6',
          },
        ],
      },
      {
        nombreRuta: 'tema8',
        numero: '8',
        titulo: 'Diagnóstico de sistemas energéticos renovables',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '8.1',
            titulo: 'Diagnóstico energético',
            hash: 't_8_1',
          },
          {
            numero: '8.2',
            titulo: 'Identificación y clasificación de fallas',
            hash: 't_8_2',
          },
          {
            numero: '8.3',
            titulo: 'Análisis de causas',
            hash: 't_8_3',
          },
          {
            numero: '8.4',
            titulo: 'Impacto de las fallas',
            hash: 't_8_4',
          },
          {
            numero: '8.5',
            titulo: 'Diagnóstico basado en parámetros',
            hash: 't_8_5',
          },
          {
            numero: '8.6',
            titulo: 'Registro de información técnica',
            hash: 't_8_6',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Balance energético',
      significado:
        'Comparación entre la energía disponible y la energía demandada durante un periodo definido.',
    },
    {
      termino: 'Biomasa',
      significado: 'Materia orgánica aprovechable como fuente energética.',
    },
    {
      termino: 'Demanda energética',
      significado:
        'Potencia requerida por un sistema en un instante o intervalo de tiempo.',
    },
    {
      termino: 'Desempeño energético',
      significado:
        'Resultado medible relacionado con el uso, el consumo, la eficiencia o la producción de energía.',
    },
    {
      termino: 'Eficiencia',
      significado:
        'Relación entre la energía útil obtenida y la energía suministrada al sistema.',
    },
    {
      termino: 'Energía',
      significado:
        'Capacidad de realizar trabajo o producir un cambio; se expresa, entre otras unidades, en kilovatios-hora (kWh).',
    },
    {
      termino: 'Energía renovable',
      significado:
        'Energía obtenida de recursos que se regeneran naturalmente a una escala compatible con su aprovechamiento.',
    },
    {
      termino: 'FNCER',
      significado:
        'Fuentes no convencionales de energía renovable reconocidas en el marco normativo colombiano.',
    },
    {
      termino: 'Horas solares pico',
      significado:
        'Medida equivalente de irradiación diaria expresada como horas a una irradiancia de referencia.',
    },
    {
      termino: 'Interconexión',
      significado:
        'Conexión funcional entre sistemas energéticos, redes, equipos o cargas.',
    },
    {
      termino: 'Perfil de carga',
      significado:
        'Representación de la demanda de potencia a lo largo del tiempo.',
    },
    {
      termino: 'Potencia',
      significado:
        'Tasa a la que se produce o consume energía; comúnmente se expresa en vatios (W) o kilovatios (kW).',
    },
    {
      termino: 'Recurso energético',
      significado:
        'Disponibilidad natural de una fuente que puede transformarse en energía útil.',
    },
    {
      termino: 'Sistema híbrido',
      significado:
        'Sistema que combina dos o más fuentes energéticas o tecnologías de suministro.',
    },
  ],
  referencias: [
    {
      referencia:
        'Congreso de la República de Colombia. (2014). Ley 1715 de 2014, por medio de la cual se regula la integración de las energías renovables no convencionales al Sistema Energético Nacional.',
      link: '',
    },
    {
      referencia:
        'Congreso de la República de Colombia. (2021). Ley 2099 de 2021, por medio de la cual se dictan disposiciones para la transición energética, la dinamización del mercado energético, la reactivación económica del país y se dictan otras disposiciones.',
      link: '',
    },
    {
      referencia:
        'Duffie, J. A., & Beckman, W. A. (2013). Solar engineering of thermal processes (4th ed.). Wiley.',
      link: '',
    },
    {
      referencia:
        'Food and Agriculture Organization of the United Nations. (2012). Energy-smart food for people and climate: An overview.',
      link: '',
    },
    {
      referencia:
        'IEEE Standards Association. (2018). IEEE standard for interconnection and interoperability of distributed energy resources with associated electric power systems interfaces (IEEE Std 1547-2018). IEEE.',
      link: '',
    },
    {
      referencia:
        'International Energy Agency. (2025). Renewables 2025: Analysis and forecasts to 2030.',
      link: '',
    },
    {
      referencia:
        'International Renewable Energy Agency. (2025). Renewable power generation costs in 2024.',
      link: '',
    },
    {
      referencia:
        'Masters, G. M. (2013). Renewable and efficient electric power systems (2nd ed.). Wiley.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Minas y Energía. (2026). Resolución 40284 del 23 de junio de 2026, por la cual se modifica el Reglamento Técnico de Instalaciones Eléctricas (RETIE).',
      link: '',
    },
    {
      referencia:
        'Unidad de Planeación Minero Energética. (2026). Información y recursos sobre energías renovables y generación distribuida.',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional 06  <br> Responsable Ecosistema Virtual de Recursos Educativos Digitales  ',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Eliana Audrey Manchola Pérez ',
          cargo: 'Experto temático ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila ',
        },
        {
          nombre: 'Paola Alexandra Moya ',
          cargo: 'Evaluadora instruccional ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila ',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Carlos Julian Ramirez Benitez',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Henry Alvarez Astudillo',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Alejandro Delgado Acosta ',
          cargo: 'Intérprete lenguaje de señas  ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cristhian Giovanni Gordillo Segura ',
          cargo: 'Intérprete lenguaje de señas ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Juan Pablo Rojas Polania ',
          cargo: 'Animador y productor audiovisual ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Carlos Eduardo Garavito Parada ',
          cargo: 'Animador y productor audiovisual ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Maria Carolina Tamayo Lopez ',
          cargo: 'Locución ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramos ',
          cargo: 'Locución ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Ricardo Oliveros Zambrano ',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Aixa Natalia Sendoya Fernández ',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Daniel Ricardo Mutis Gómez ',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Anyerson Wilfredo Pizo Ossa ',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
