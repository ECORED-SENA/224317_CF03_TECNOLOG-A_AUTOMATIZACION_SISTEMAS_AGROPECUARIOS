<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 4
        h1 Factibilidad técnica y selección de alternativas
      .row.bg-fondo-1(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            .row.mb-5.justify-content-center.align-items-lg-stretch
              .col-12.col-sm-9.col-lg-4.d-flex.mb-4.mb-lg-0.order-1.order-lg-2(data-aos="fade-right")
                figure.mb-0.w-100.h-100
                  img.w-100.h-100.rounded-3(
                    src='@/assets/curso/temas/t4/img1.png',
                    alt='',
                    style="object-fit: cover;"
                  )
              .col-12.col-lg-8.d-flex.order-2.order-lg-1(data-aos="fade-left")
                p.mb-0.bg-color-3.p-4.w-100.d-flex.align-items-center Con la demanda caracterizada y el recurso evaluado, es posible determinar qué alternativas pueden implementarse en la unidad productiva. La factibilidad técnica y la selección de alternativas permiten comparar opciones con criterios comunes y documentar una decisión sustentada.
            Separador
            //- Inicio Tema4.1
            .row
              #t_4_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
                h2 4.1 Factibilidad técnica
            .row.align-items-start.mb-5(data-aos="fade-right")
              .col-lg-8.order-2.order-lg-1
                .row.align-items-stretch.mb-4
                  .col-12.col-md-5.px-0
                    img(src="@/assets/curso/temas/t4/img2.png", alt="", style="width:100%; height:100%; object-fit:cover;")
                  .col-12.col-md-7.p-4.d-flex.align-items-center.bg-color-3
                    p.mb-0 Una alternativa es técnicamente factible cuando puede atender la necesidad energética de manera segura y confiable en las condiciones reales del sitio, con la capacidad requerida y en compatibilidad con las cargas y los sistemas existentes. La factibilidad técnica no equivale a rentabilidad económica.
                p.mb-0 Su evaluación debe considerar la disponibilidad del recurso, la demanda, el espacio, la infraestructura existente, el acceso para la instalación y el mantenimiento, la compatibilidad eléctrica, las condiciones ambientales y la continuidad requerida. Una tecnología puede disponer de suficiente recurso energético y resultar inadecuada si no puede integrarse de forma segura y estable al proceso automatizado.
              .col-lg-4.order-1.order-lg-2.mb-4.mb-lg-0
                figure.mb-0
                  img(src="@/assets/curso/temas/t1/img10.png", alt="", data-aos="zoom-in", style="width: 250px;").mx-auto
            p.mb-5(data-aos="fade-left") Las dimensiones que se analizan al evaluar una alternativa, con la pregunta central de cada una, se resumen enseguida:
            //- Inicio Tabla
            .row.justify-content-center.mb-5(data-aos="fade-right")
              .col-md-auto.col-lg-10
                .titulo-sexto.color-acento-contenido.mb-3
                  h5 Tabla 7.
                  span  Dimensiones de la factibilidad
                .tabla-a
                  table
                    thead
                      tr
                        th(style="width: 35%") Dimensión
                        th(style="width: 65%") Pregunta central
                    tbody
                      tr
                        td Técnica
                        td ¿Puede la tecnología cubrir la demanda con las condiciones del recurso y del sitio?
                      tr
                        td Operativa
                        td ¿Puede mantenerse y operarse con los recursos disponibles?
                      tr
                        td Económica
                        td ¿Los costos son compatibles con los objetivos de la unidad productiva?
                      tr
                        td Legal y de seguridad
                        td ¿Cumple los requisitos técnicos, de seguridad y ambientales aplicables?
            //- FinTabla
      Separador
      //- Inicio Tema4.2
      .row
        #t_4_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.2 Criterios de selección tecnológica
      .row.justify-content-center.align-items-stretch.mb-5.g-0(data-aos="fade-right")
        .col-lg-7.bg-color-2.d-flex.flex-column.justify-content-center.p-4.order-2.order-lg-2
          p.mb-3 La selección de una tecnología de energía renovable debe realizarse a partir de criterios previamente definidos, relacionados con las necesidades del proceso agropecuario, las características del recurso disponible y las condiciones técnicas y operativas de la instalación. La alternativa con mayor capacidad de generación no necesariamente es la más adecuada si no responde al perfil de demanda o presenta dificultades para su integración, operación o mantenimiento.
          p.mb-0 Entre los principales criterios de selección se encuentran la disponibilidad del recurso energético, la cobertura de la demanda, la potencia requerida, la eficiencia, la confiabilidad, la compatibilidad tecnológica, la facilidad de mantenimiento, la disponibilidad de repuestos, la vida útil, la seguridad, el impacto ambiental, las condiciones de instalación y el costo.
        .col-lg-5.d-flex.order-1.order-lg-1
          figure.mb-0.w-100.h-100
            img.h-100.w-100(src='@/assets/curso/temas/t4/img4.png', alt='', style="object-fit: cover;")
      p(data-aos="fade-left") La importancia de cada criterio depende de las características del proceso productivo, como se detalla enseguida:
      //- Inicio Tarjetas
      .row.justify-content-center(data-aos="fade-right")
        .col-sm-12.col-lg-6.mb-4.d-flex.flex-column
          .tarjeta.p-0.rounded-4.h-100.overflow-hidden.border.shadow.bg-color-9
            figure.mb-0
              img(src='@/assets/curso/temas/t4/tarjeta01_1.png', alt='').w-100
            .p-4
              h4.card-title.mb-4.text-white Carga crítica
              p.mb-0.text-white Una cámara de refrigeración para conservación de productos agropecuarios requiere continuidad del suministro, porque una interrupción prolongada puede afectar la calidad del producto. En este caso, la confiabilidad y la disponibilidad de respaldo adquieren mayor importancia que otros criterios.
        .col-sm-12.col-lg-6.mb-4.d-flex.flex-column
          .tarjeta.p-0.rounded-4.h-100.overflow-hidden.border.shadow.bg-color-10
            figure.mb-0
              img(src='@/assets/curso/temas/t4/tarjeta01_2.png', alt='').w-100
            .p-4
              h4.card-title.mb-4 Carga flexible
              p.mb-0 El bombeo para almacenamiento de agua puede presentar mayor flexibilidad horaria cuando existe capacidad suficiente de almacenamiento. En estas condiciones, conviene programar la operación durante los periodos de mayor disponibilidad del recurso renovable y utilizar el agua almacenada posteriormente.
      //- Fin Tarjetas
      p(data-aos="fade-left") Los criterios pueden organizarse en diferentes grupos para facilitar el análisis, según se describe a continuación:
      //- Inicio Tabla
      .row.justify-content-center.mb-5(data-aos="fade-right")
        .col-md-auto.col-lg-12
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Tabla 8.
            span  Grupos de criterios de selección tecnológica
          .tabla-a
            table
              thead
                tr
                  th(style="width: 18%") Grupo
                  th(style="width: 42%") Criterios que pueden considerarse
                  th(style="width: 40%") Pregunta orientadora
              tbody
                tr
                  td Energético
                  td Recurso disponible, generación esperada, cobertura de demanda, eficiencia.
                  td ¿La alternativa puede suministrar la energía requerida?
                tr
                  td Técnico
                  td Potencia, compatibilidad, vida útil, condiciones de instalación.
                  td ¿Puede integrarse técnicamente al sistema existente?
                tr
                  td Operativo
                  td Confiabilidad, continuidad, flexibilidad, mantenimiento.
                  td ¿Puede operar de acuerdo con las necesidades del proceso?
                tr
                  td Ambiental
                  td Condiciones del entorno, impactos y aprovechamiento de recursos.
                  td ¿Es adecuada para las condiciones ambientales del sitio?
                tr
                  td Seguridad
                  td Riesgos eléctricos, mecánicos, térmicos y operacionales.
                  td ¿Puede implementarse y operarse bajo condiciones seguras?
                tr
                  td Económico
                  td Inversión, operación, mantenimiento y reposición.
                  td ¿Los costos son compatibles con la solución propuesta?
      //- FinTabla  
      Separador
      //- Inicio Tema4.3
      .row
        #t_4_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.3 Compatibilidad y restricciones
      p(data-aos="fade-left") A continuación, se presenta un pódcast que permite identificar los principales criterios de compatibilidad tecnológica y las restricciones técnicas que deben considerarse para integrar fuentes de energía renovable en sistemas agropecuarios automatizados, destacando su importancia para evaluar la viabilidad, la seguridad y la eficiencia de las soluciones energéticas.
      //- Inicio Podcast
      .container-fluid.tarjeta.tarjeta--blanca.px-0.mb-2(data-aos="fade-left")
        .row.g-0.align-items-stretch
          .col-12.col-lg-7.mb-3.mb-lg-0.d-flex
            .p-4.p-md-5.bg-custom-dark-teal.w-100.rounded-4.d-flex.align-items-center
              .row.g-3.align-items-center.w-100
                .col-md-5.text-center.mb-4.mb-md-0
                  img.img-fluid(src="@/assets/curso/temas/bg/podcast.svg" style="max-width: 200px;")
                .col-md-7.ps-md-4
                  h2.mb-3.fw-bold(style="color:#000") Pódcast
                  .tarjeta.bg-white.p-3.shadow-sm.border-lemon
                    h5.mb-3.fw-bold Compatibilidad tecnológica y restricciones técnicas para la integración de energías renovables
                    TarjetaAudio.color-primario(
                      texto="" 
                      :audio="podcast1"
                      @audio-hover="mostrarIndicadorTarjetaAudio = false"
                    )
                      .indicador--click(v-if="mostrarIndicadorTarjetaAudio")
          .col-12.col-lg-5.d-flex.ps-lg-4
            figure.mb-0.w-100
              img.h-100.w-100(src='@/assets/curso/temas/t4/img5.png' alt='' style="object-fit: cover;")
      //- Fin Podcast
      Separador
      //- Inicio Tema4.4
      .row
        #t_4_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.4 Comparación de alternativas
      p(data-aos="fade-left") La comparación de alternativas debe utilizar criterios comunes y condiciones de referencia equivalentes. Una tabla puede organizar el recurso, la energía útil estimada, la cobertura de demanda, la potencia disponible, la compatibilidad, el mantenimiento y las restricciones. Su finalidad es ordenar la información y hacer explícitos los supuestos que sustentan la decisión.
      p(data-aos="fade-left") No es adecuado comparar la potencia nominal de un conjunto de paneles con la energía diaria de otra tecnología. Todas las opciones deben expresarse mediante indicadores equivalentes, incluyendo, cuando corresponda, horas de autonomía y costos. De esta manera, la decisión se apoya en información comparable y trazable. Una comparación general de tres alternativas se sintetiza en la tabla que sigue:
      //- Inicio Tabla
      .row.justify-content-center.mb-5(data-aos="fade-right")
        .col-md-auto.col-lg-12
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Tabla 9.
            span  Comparación de alternativas renovables
          .tabla-a
            table
              thead
                tr
                  th(style="width: 22%") Criterio
                  th(style="width: 26%") Solar FV
                  th(style="width: 26%") Biogás
                  th(style="width: 26%") Eólica
              tbody
                tr
                  td Recurso principal
                  td Radiación
                  td Materia orgánica
                  td Viento
                tr
                  td Disponibilidad temporal
                  td Diurna/variable
                  td Según suministro y operación
                  td Variable
                tr
                  td Almacenamiento
                  td Frecuente si hay carga nocturna
                  td No necesariamente eléctrico
                  td Según configuración
                tr
                  td Mantenimiento
                  td Limpieza e inspección
                  td Proceso biológico y motor
                  td Mecánico y estructural
                tr
                  td Aplicación típica
                  td Electricidad distribuida
                  td Calor o generación
                  td Bombeo/generación
      //- FinTabla
      Separador
      //- Inicio Tema4.5
      .row
        #t_4_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.5 Matriz de decisión
      p(data-aos="fade-left") Una matriz ponderada permite documentar la comparación de alternativas. Se asigna un peso a cada criterio y se aplica una escala de calificación común. El puntaje de cada alternativa se obtiene multiplicando las calificaciones por los pesos expresados como decimales y sumando los resultados.
      p(data-aos="fade-left") La matriz apoya la decisión, pero no sustituye el juicio técnico, los cálculos ni las restricciones de cumplimiento obligatorio. Por ejemplo, si la continuidad, la compatibilidad y el mantenimiento tienen mayor importancia que el costo inicial, una alternativa con inversión superior puede obtener una mejor valoración global. Las ponderaciones y calificaciones deben justificarse con datos del sistema. Un ejemplo de matriz ponderada se expone en la tabla que sigue:
      //- Inicio Tabla
      .row.justify-content-center.mb-5(data-aos="fade-right")
        .col-md-auto.col-lg-10
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Tabla 10.
            span  Matriz de decisión ponderada
          .tabla-a
            table
              thead
                tr
                  th(style="width: 32%") Criterio
                  th(style="width: 17%") Peso
                  th(style="width: 17%") Solar
                  th(style="width: 17%") Biogás
                  th(style="width: 17%") Híbrido
              tbody
                tr
                  td Recurso disponible
                  td 0,20
                  td 4
                  td 4
                  td 5
                tr
                  td Cobertura de demanda
                  td 0,25
                  td 3
                  td 3
                  td 5
                tr
                  td Compatibilidad
                  td 0,15
                  td 4
                  td 3
                  td 4
                tr
                  td Confiabilidad
                  td 0,15
                  td 5
                  td 3
                  td 4
                tr
                  td Mantenimiento
                  td 0,15
                  td 5
                  td 2
                  td 3
                tr
                  td Ambiental
                  td 0,10
                  td 3
                  td 5
                  td 5
                tr
                  td
                    strong Puntaje
                  td
                    strong 1,00
                  td
                    strong 3,95
                  td
                    strong 3,25
                  td
                    strong 4,40
      //- FinTabla
      .row.justify-content-center.align-items-lg-stretch.mb-5.g-4(data-aos="fade-right")
        .col-12.col-lg-12.d-flex
          .p-4.rounded-3.w-100.d-flex.flex-column.justify-content-center.overflow-hidden(style="background-color: #fef6eb; border-left: 5px solid #fcad39;")
            .mb-3
              span.d-inline-block.px-3.py-1.fw-bold.rounded-2.bg-color-4 Error frecuente
            p.mb-3 Para la alternativa solar, el puntaje es 4 × 0,20 + 3 × 0,25 + 4 × 0,15 + 5 × 0,15 + 5 × 0,15 + 3 × 0,10 = 3,95. Si una alternativa presenta una restricción técnica que impide su instalación, el puntaje no elimina esa restricción, por lo que primero debe verificarse el cumplimiento de las condiciones obligatorias.
      Separador
      //- Inicio Tema4.6
      .row
        #t_4_6.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.6 Información técnica y fichas de equipos
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="fade-left")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t4/img6.png')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 Las fichas técnicas permiten comprobar la potencia nominal, la tensión, la corriente, la eficiencia, los rangos de operación, las protecciones, el grado de protección, las comunicaciones, la temperatura admisible y los requisitos de instalación. Su análisis debe centrarse en los parámetros que afectan la integración.
            br
            br
            | También debe comprobarse que los valores correspondan al mismo punto de operación y que las unidades sean consistentes. La selección de un equipo requiere analizar tanto sus especificaciones como el entorno y la forma de conexión. La ficha técnica sustenta la decisión, pero no sustituye el análisis del sistema completo.
      Separador
      //- Inicio Tema4.7
      .row
        #t_4_7.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.7 Selección y documentación de la alternativa
      p(data-aos="fade-left") La selección debe quedar respaldada por un registro que indique demanda, recurso, alternativas consideradas, criterios, restricciones, supuestos y conclusión técnica. Esta trazabilidad facilita la etapa de implementación y permite comparar posteriormente el desempeño esperado con el desempeño real.
      p(data-aos="fade-left") La ruta básica para seleccionar una alternativa energética se describe enseguida:
      .row.bg-fondo-1(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            //- Linea de tiempo
            .row.justify-content-center
              .col-lg-8
                PasosA.color-acento-contenido.mb-4(tipo="n")
                  .row.align-items-center
                    .col-12.col-lg
                      h4 Paso 1. Demanda
                      p Identificar y caracterizar las cargas y el perfil de consumo.
                    .col-12.col-lg-auto.mt-3.mt-lg-0
                      figure
                        img(src='@/assets/curso/temas/t4/tarjeta02_1.svg', alt='').img125
                  .row.align-items-center
                    .col-12.col-lg-auto.mb-3.mb-lg-0
                      figure
                        img(src='@/assets/curso/temas/t4/tarjeta02_2.svg', alt='').img125
                    .col-12.col-lg.text-start
                      h4 Paso 2. Recurso disponible
                      p Evaluar el recurso renovable en el sitio (solar, eólico, hídrico, biomasa, etc.).
                  .row.align-items-center
                    .col-12.col-lg
                      h4 Paso 3. Tecnología
                      p Analizar las tecnologías que pueden atender la demanda.
                    .col-12.col-lg-auto.mt-3.mt-lg-0
                      figure
                        img(src='@/assets/curso/temas/t4/tarjeta02_3.svg', alt='').img125
                  .row.align-items-center
                    .col-12.col-lg-auto.mb-3.mb-lg-0
                      figure
                        img(src='@/assets/curso/temas/t4/tarjeta02_4.svg', alt='').img125
                    .col-12.col-lg.text-start
                      h4 Paso 4. Compatibilidad
                      p Verificar la integración con la infraestructura, las cargas y los sistemas de control.
                  .row.align-items-center
                    .col-12.col-lg
                      h4 Paso 5. Restricciones
                      p Identificar las limitaciones técnicas, ambientales, operativas, logísticas y de seguridad.
                    .col-12.col-lg-auto.mt-3.mt-lg-0
                      figure
                        img(src='@/assets/curso/temas/t4/tarjeta02_5.svg', alt='').img125
                  .row.align-items-center
                    .col-12.col-lg-auto.mb-3.mb-lg-0
                      figure
                        img(src='@/assets/curso/temas/t4/tarjeta02_6.svg', alt='').img125
                    .col-12.col-lg.text-start
                      h4 Paso 6. Selección
                      p Comparar alternativas y elegir la opción más adecuada para el sistema productivo.
                  .row.align-items-center
                    .col-12.col-lg
                      h4 Resultado
                      p Decisión técnica, económica, ambiental y operativa.
                    .col-12.col-lg-auto.mt-3.mt-lg-0
                      figure
                        img(src='@/assets/curso/temas/t4/tarjeta02_7.svg', alt='').img125
            //- Linea de tiempo

</template>

<script>
import podcast1 from '@/assets/curso/temas/audio/podcast.mp3'
export default {
  name: 'Tema4',
  data: () => ({
    podcast1,
    mostrarIndicadorTarjetaAudio: true,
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