<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 5
        h1 Normativa, seguridad y gestión de riesgos
      .row.mb-5.justify-content-center.align-items-lg-stretch
        .col-12.col-sm-9.col-lg-4.d-flex.mb-4.mb-lg-0.order-1.order-lg-2(data-aos="fade-right")
          figure.mb-0.w-100.h-100
            img.w-100.h-100.rounded-3(
              src='@/assets/curso/temas/t5/img1.png',
              alt='',
              style="object-fit: cover;"
            )
        .col-12.col-lg-8.d-flex.order-2.order-lg-1(data-aos="fade-left")
          p.mb-0.bg-color-3.p-4.w-100.d-flex.align-items-center La implementación de un sistema de energía renovable debe cumplir el marco normativo vigente y proteger a las personas, los animales, los equipos y el ambiente. Por ello, el análisis técnico se complementa con la identificación de requisitos legales, la gestión de riesgos y las medidas de bioseguridad propias del entorno agropecuario.
      Separador
      //- Inicio Tema5.1
      .row
        #t_5_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 5.1 Marco normativo colombiano	
      .row.bg-fondo-1(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            p(data-aos="fade-left") En Colombia, la integración de fuentes no convencionales de energía renovable está relacionada con la Ley 1715 de 2014 y sus modificaciones, entre ellas la Ley 2099 de 2021. Estas disposiciones establecen instrumentos para la transición energética y la integración de fuentes renovables. La aplicación concreta de incentivos, conexión y requisitos debe verificarse según el proyecto y la normativa vigente al momento de su ejecución.
            Separador
            //- Inicio Tema5.2
            .row
              #t_5_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
                h2 5.2 RETIE y condiciones técnicas
            p(data-aos="fade-left") El Reglamento Técnico de Instalaciones Eléctricas (RETIE) establece requisitos técnicos y de seguridad para instalaciones y productos dentro de su campo de aplicación. La versión vigente consultada del Ministerio de Minas y Energía fue modificada mediante la Resolución 40284 del 23 de junio de 2026. Por ello, una instalación nueva o intervenida debe revisarse contra la versión vigente y los requisitos que correspondan a su alcance. El componente no sustituye el diseño, la certificación o la inspección exigidos.
            .row.justify-content-center.align-items-lg-stretch.mb-5.g-4(data-aos="fade-right")
              .col-12.col-lg-10.d-flex
                .p-4.rounded-3.w-100.d-flex.flex-column.justify-content-center.overflow-hidden(style="background-color: #ecf0ee; border-left: 5px solid #b9c7c0;")
                  .mb-3
                    span.d-inline-block.px-3.py-1.fw-bold.rounded-2.bg-color-4 Precisión normativa
                  p.mb-3 Las normas técnicas y reglamentarias pueden cambiar. Antes de ejecutar un proyecto real, se debe consultar la versión vigente y los actos que la modifiquen o sustituyan.
            Separador
            //- Inicio Tema5.3
            .row
              #t_5_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
                h2 5.3 Identificación y control de riesgos
            p(data-aos="fade-left") La identificación de peligros debe acompañar las etapas de transporte, montaje, conexión, puesta en marcha, operación y mantenimiento. Debe considerar el contacto y el arco eléctricos, las partes móviles, las superficies calientes, el trabajo en alturas, los incendios, las baterías, las herramientas, la presión y la exposición a condiciones ambientales, productos o residuos.
            p(data-aos="fade-left") El control de los peligros debe seguir una jerarquía, que se detalla enseguida:
            .row.bg-fondo-1(data-aos="fade-right")
              .col-12
                .pt-3.pb-5.px-5
                  //- Linea de tiempo
                  .row.justify-content-center
                    .col-lg-8
                      PasosA.color-acento-contenido.mb-4(tipo="n")
                        .row.align-items-center
                          .col-12.col-lg
                            h4 Paso 1. Eliminar o sustituir el peligro
                            p Es la primera opción, cuando sea posible.
                          .col-12.col-lg-auto.mt-3.mt-lg-0
                            figure
                              img(src='@/assets/curso/temas/t5/tarjeta01_1.svg', alt='').img125
                        .row.align-items-center
                          .col-12.col-lg-auto.mb-3.mb-lg-0
                            figure
                              img(src='@/assets/curso/temas/t5/tarjeta01_2.svg', alt='').img125
                          .col-12.col-lg.text-start
                            h4 Paso 2. Aplicar controles de ingeniería
                            p Aislamientos, guardas, protecciones eléctricas y ventilación.
                        .row.align-items-center
                          .col-12.col-lg
                            h4 Paso 3. Aplicar controles administrativos
                            p Procedimientos, bloqueo, señalización y capacitación.
                          .col-12.col-lg-auto.mt-3.mt-lg-0
                            figure
                              img(src='@/assets/curso/temas/t5/tarjeta01_3.svg', alt='').img125
                        .row.align-items-center
                          .col-12.col-lg-auto.mb-3.mb-lg-0
                            figure
                              img(src='@/assets/curso/temas/t5/tarjeta01_4.svg', alt='').img125
                          .col-12.col-lg.text-start
                            h4 Paso 4. Usar elementos de protección personal
                            p Se utilizan como última barrera frente al peligro.
                  //- Linea de tiempo
                  p(data-aos="fade-left") Los peligros más comunes, sus consecuencias y los controles recomendados se explican enseguida:
                  //- Inicio Tabla
                  .row.justify-content-center(data-aos="fade-right")
                    .col-md-auto.col-lg-12
                      .titulo-sexto.color-acento-contenido.mb-3
                        h5 Tabla 11.
                        span  Peligros y controles en sistemas renovables
                      .tabla-a
                        table
                          thead
                            tr
                              th(style="width: 18%") Peligro
                              th(style="width: 22%") Consecuencia posible
                              th(style="width: 32%") Control técnico/administrativo
                              th(style="width: 28%") EPP según riesgo
                          tbody
                            tr
                              td Energía eléctrica
                              td Choque, quemadura.
                              td Aislamiento, protecciones, procedimientos.
                              td Guantes y protección aplicables.
                            tr
                              td Partes móviles
                              td Atrapamiento.
                              td Guardas, bloqueo y señalización.
                              td Protección requerida por tarea.
                            tr
                              td Baterías
                              td Quemaduras/incendio.
                              td Ventilación, protección, procedimiento.
                              td Protección ocular y de manos.
                            tr
                              td Altura
                              td Caída.
                              td Sistema de protección contra caídas.
                              td Equipo certificado según tarea.
                  //- FinTabla
      Separador
      //- Inicio Tema5.4
      .row
        #t_5_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 5.4 Bioseguridad y gestión ambiental
      p(data-aos="fade-left") La implementación de sistemas de energía renovable en instalaciones agropecuarias debe considerar las condiciones particulares del entorno productivo. Los aspectos de bioseguridad y gestión ambiental se resumen a continuación:
      //- Inicio Accordion 1
      .bg--img_03.mt-5
        .row.justify-content-center
          .col-lg-3.mb-5.mb-lg-0
            figure(data-aos="zoom-in")
              img(src="@/assets/curso/temas/t1/img6.png", alt="").img400.m-auto
          .col-lg-9
            AcordionA.mb-5(tipo="a" clase-tarjeta="tarjeta acordeonA")
              .row(titulo="Entorno agropecuario")
                p.mb-4 A diferencia de otros espacios, estas instalaciones pueden presentar polvo, humedad, residuos orgánicos, agentes biológicos, sustancias químicas, presencia de animales, tránsito de maquinaria y exposición permanente a condiciones ambientales variables. Estos factores pueden afectar tanto la seguridad de las personas como el funcionamiento y la vida útil de los equipos.
              .row(titulo="Bioseguridad")
                p.mb-4 Comprende las medidas destinadas a reducir la exposición a agentes biológicos y su propagación y a evitar que las actividades de instalación, operación o mantenimiento interfieran con las condiciones sanitarias del proceso. El ingreso de personal, herramientas y equipos a galpones, establos, áreas de ordeño u otras zonas de producción debe respetar los protocolos de cada unidad productiva. También debe evitarse que residuos, herramientas, lubricantes, sustancias de limpieza o componentes eléctricos entren en contacto con animales, alimentos, fuentes de agua, productos cosechados o áreas sensibles.
              .row(titulo="Condiciones del ambiente")
                p.mb-4 La humedad, el polvo, los gases, el material orgánico, las altas temperaturas o los agentes corrosivos pueden deteriorar conexiones, estructuras, gabinetes, sensores, baterías y dispositivos electrónicos. Por ello, durante la diseño y la instalación, se verifican la protección de los equipos, la ventilación, la ubicación, la facilidad de limpieza, el drenaje y el acceso seguro para inspección y mantenimiento. En instalaciones pecuarias, debe evitarse que los animales tengan acceso a conductores, tableros, baterías, inversores o estructuras.
              .row(titulo="Gestión de residuos")
                p.mb-4 Incluye los residuos generados durante la instalación, el mantenimiento, la reparación y el retiro de componentes. Cables, empaques, componentes electrónicos, baterías y equipos eléctricos fuera de uso no deben disponerse junto con los residuos ordinarios. Los que requieran manejo diferenciado se identifican, se almacenan temporalmente bajo condiciones apropiadas y se entregan mediante los mecanismos de gestión que correspondan, con especial atención a las baterías y a los residuos de aparatos eléctricos y electrónicos (RAEE).
              .row(titulo="Biomasa y biogás")
                p.mb-4 La gestión ambiental comprende el manejo adecuado de los sustratos, efluentes y subproductos del proceso para prevenir derrames, emisiones no controladas, generación de olores y contaminación del suelo o de las fuentes de agua.
              .row(titulo="Prevención de incidentes")
                p.mb-4 La operación debe incluir medidas para prevenir derrames, fugas, incendios, contaminación y disposición inadecuada de residuos, integradas con los procedimientos de mantenimiento y respuesta ante emergencias. Una batería que presente deformación, fuga, sobrecalentamiento u otra condición anormal debe retirarse de operación según el procedimiento técnico y gestionarse de forma segura, sin manipularla ni desecharla como un residuo convencional.
      //- Fin Accordion 1
      p.mb-5(data-aos="fade-left") Las condiciones del entorno, sus efectos y las medidas preventivas se resumen a continuación:
      //- Inicio Tabla
      .row.justify-content-center.mb-5(data-aos="fade-right")
        .col-md-auto.col-lg-12
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Tabla 12.
            span  Condiciones del entorno y medidas preventivas
          .tabla-a
            table
              thead
                tr
                  th(style="width: 24%") Condición del entorno
                  th(style="width: 38%") Riesgo o efecto posible
                  th(style="width: 38%") Medida preventiva
              tbody
                tr
                  td Humedad
                  td Corrosión, deterioro del aislamiento.
                  td Protección y ubicación adecuada de equipos.
                tr
                  td Polvo y material particulado
                  td Suciedad, obstrucción y reducción del desempeño.
                  td Inspección y limpieza periódica.
                tr
                  td Presencia de animales
                  td Daño de cables o contacto con equipos.
                  td Barreras y ubicación protegida.
                tr
                  td Residuos orgánicos
                  td Contaminación y deterioro de componentes.
                  td Orden, limpieza y separación de áreas.
                tr
                  td Baterías y RAEE
                  td Riesgo ambiental por disposición inadecuada.
                  td Almacenamiento y gestión diferenciada.
                tr
                  td Biomasa y biogás
                  td Fugas, derrames, olores o emisiones.
                  td Control del proceso e inspección de instalaciones.
      //- FinTabla
      Separador
      //- Inicio Tema5.5
      .row
        #t_5_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 5.5 Elementos de protección personal y emergencias
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="fade-left")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t5/img3.png')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 Los elementos de protección personal (EPP) se seleccionan según el peligro y la tarea. Deben comprobarse su estado, su talla, su compatibilidad y su forma de uso. Los equipos de emergencia deben estar disponibles, señalizados y en condiciones de utilización.
            br
            br
            | Antes de intervenir un sistema, deben identificarse las fuentes de energía, los medios de desconexión y las condiciones para actuar de forma segura. La planificación debe incluir procedimientos de bloqueo, señalización, comunicación y respuesta a emergencias. Los EPP complementan estas medidas; no compensan una instalación deficiente ni reemplazan las protecciones colectivas.





</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
