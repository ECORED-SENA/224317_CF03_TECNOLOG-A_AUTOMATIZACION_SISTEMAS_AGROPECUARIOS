<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 3
        h1 Variables ambientales y recurso energético disponible
      .row.mb-5.justify-content-center.align-items-lg-stretch
        .col-12.col-sm-9.col-lg-4.d-flex.mb-4.mb-lg-0.order-1.order-lg-2(data-aos="fade-right")
          figure.mb-0.w-100.h-100
            img.w-100.h-100.rounded-3(
              src='@/assets/curso/temas/t3/img1.png',
              alt='',
              style="object-fit: cover;"
            )
        .col-12.col-lg-8.d-flex.order-2.order-lg-1(data-aos="fade-left")
          p.mb-0.bg-color-3.p-4.w-100.d-flex.align-items-center La energía que puede aprovechar un sistema renovable depende de las condiciones del sitio donde se instala. Las variables ambientales definen cuánto recurso existe, cuándo está disponible y cómo afectan el desempeño de los equipos, por lo que su análisis es indispensable antes de seleccionar una tecnología.
      Separador
      //- Inicio Tema3.1
      .row
        #t_3_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 3.1 Variables ambientales
      p(data-aos="fade-left") Las variables ambientales determinan la disponibilidad del recurso y afectan el desempeño de los equipos. Su importancia depende de la tecnología, como se detalla enseguida:
      .row.justify-content-center(data-aos="fade-left")
        .col-12
          //- Inicio Tarjetas
          .row(data-aos="fade-right").justify-content-center
            .col-sm-12.col-md-6.col-lg-3.mb-4.d-flex.flex-column
              .tarjeta.p-4.rounded-5.h-100.bg-color-8.text-center
                .row.justify-content-center.mb-3.align-items-center
                  .col-7
                    figure
                      img(src='@/assets/curso/temas/t3/tarjeta01_1.svg', alt='', style="width:100px").m-auto
                h4.card-title.mb-4 Sistemas solares
                p.mb-0 La radiación solar es la variable central.
            .col-sm-12.col-md-6.col-lg-3.mb-4.d-flex.flex-column
              .tarjeta.p-4.rounded-5.h-100.bg-color-8.text-center
                .row.justify-content-center.mb-3.align-items-center
                  .col-7
                    figure
                      img(src='@/assets/curso/temas/t3/tarjeta01_2.svg', alt='', style="width:100px").m-auto
                h4.card-title.mb-4 Sistemas eólicos
                p.mb-0 La velocidad y la dirección del viento son determinantes.
            .col-sm-12.col-md-6.col-lg-3.mb-4.d-flex.flex-column
              .tarjeta.p-4.rounded-5.h-100.bg-color-8.text-center
                .row.justify-content-center.mb-3.align-items-center
                  .col-7
                    figure
                      img(src='@/assets/curso/temas/t3/tarjeta01_3.svg', alt='', style="width:100px").m-auto
                h4.card-title.mb-4 Pequeños aprovechamientos hidráulicos
                p.mb-0 El caudal y la altura disponibles condicionan la generación.
            .col-sm-12.col-md-6.col-lg-3.mb-4.d-flex.flex-column
              .tarjeta.p-4.rounded-5.h-100.bg-color-8.text-center
                .row.justify-content-center.mb-3.align-items-center
                  .col-7
                    figure
                      img(src='@/assets/curso/temas/t3/tarjeta01_4.svg', alt='', style="width:100px").m-auto
                h4.card-title.mb-4 Bioenergía
                p.mb-0 La disponibilidad de materia orgánica condiciona el aprovechamiento.
          //- Fin Tarjetas
      Separador
      //- Inicio Tema3.2
      .row
        #t_3_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 3.2 Radiación solar
      .row.justify-content-center.align-items-stretch.mb-5.g-0(data-aos="fade-right")
        .col-lg-7.bg-color-2.d-flex.flex-column.justify-content-center.p-4.order-2.order-lg-2
          p.mb-3 La radiación solar varía con la ubicación, la hora, la época del año, la nubosidad, la orientación, la inclinación y el sombreado. En los sistemas fotovoltaicos, interesa determinar la energía solar disponible sobre el plano de captación y su variación temporal.
          p.mb-0 Para estimaciones preliminares, se utiliza el concepto de horas solares pico, que expresa la irradiación diaria como un número equivalente de horas a una irradiancia de referencia. El dimensionamiento final requiere datos climáticos y procedimientos específicos que incorporen las pérdidas y las condiciones reales de operación.
        .col-lg-5.d-flex.order-1.order-lg-1
          figure.mb-0.w-100.h-100
            img.h-100.w-100(src='@/assets/curso/temas/t3/img2.png', alt='', style="object-fit: cover;")
      .row.justify-content-center.align-items-lg-stretch.mb-5.g-4(data-aos="fade-right")
        .col-12.col-lg-4.d-flex
          .p-4.rounded-3.w-100.d-flex.flex-column.justify-content-between(style="background-color: #f0efe8;")
            .mb-4
              span.d-inline-block.px-3.py-1.fw-bold.rounded-2.bg-color-4 Fórmula
            .bg-white.rounded-3.py-3.px-4.text-center
              p.mb-0.fw-bold.fs-5 E PV ≈ P PV × HSP × PR
      .row.justify-content-center.mb-5.mt-5(data-aos="fade-right")
        .col-md-auto.col-lg-10
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Figura 4.
            span Ejemplo de variación diaria del recurso solar
          figure.mb-0.text-center
            img.mx-auto(src="@/assets/curso/temas/t3/img3.png", alt='Gráfica de líneas sobre la variación de la radiación solar relativa durante el día, con incremento en la mañana, valor máximo al mediodía, disminución en la tarde y ausencia de radiación durante la noche.', data-aos="zoom-in", style="width: 1000px;")
      .row.justify-content-center.align-items-lg-stretch.mb-5.g-4(data-aos="fade-right")
        .col-12.col-lg-12.d-flex
          .p-4.rounded-3.w-100.d-flex.flex-column.justify-content-center.overflow-hidden(style="background-color: #ecf0ee; border-left: 5px solid #b9c7c0;")
            .mb-3
              span.d-inline-block.px-3.py-1.fw-bold.rounded-2.bg-color-4 Error frecuente
            p.mb-3 Para una demanda de 18 kWh/día, 4,5 horas solares pico y un factor global de desempeño de 0,75, una estimación inicial de potencia fotovoltaica es P ≈ 18 / (4,5 × 0,75) = 5,33 kWp. 
      p(data-aos="fade-left") Es una aproximación de prefactibilidad; el diseño final debe considerar pérdidas, temperatura, orientación, inclinación, disponibilidad, almacenamiento y condiciones de operación.
      Separador
      //- Inicio Tema3.3
      .row
        #t_3_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 3.3 Viento
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="fade-left")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img4.png')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 La energía eólica depende fuertemente de la velocidad del viento. La potencia disponible en el flujo de aire aumenta aproximadamente con el cubo de la velocidad, por lo que pequeñas diferencias de velocidad pueden producir cambios importantes en la energía aprovechable. En un entorno agropecuario, obstáculos como árboles, edificaciones y accidentes topográficos pueden modificar el régimen del viento y generar turbulencia.
            br
            br
            | Por ello, la evaluación eólica debe considerar la distribución de velocidades, la altura de medición, los obstáculos, la rugosidad del terreno y el comportamiento estacional, además del valor promedio. La curva de potencia del aerogenerador relaciona la velocidad del viento con la potencia entregada e incluye las velocidades de arranque, régimen y corte por seguridad.
      Separador
      //- Inicio Tema3.4
      .row
        #t_3_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 3.4 Condiciones climáticas
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="fade-left")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img5.png')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 Las condiciones climáticas influyen tanto en la disponibilidad del recurso renovable como en el desempeño, la eficiencia y las condiciones de operación de los equipos que conforman el sistema energético. Variables como la temperatura, la humedad relativa, la precipitación, la nubosidad, la velocidad del viento y la presencia de polvo o material particulado deben considerarse durante el análisis de una alternativa renovable para aplicaciones agropecuarias. 
            br
            br
            | En los sistemas solares fotovoltaicos, la radiación solar constituye el recurso energético principal; sin embargo, una mayor radiación no implica necesariamente que todos los componentes operen en sus condiciones de máxima eficiencia. La temperatura de operación de los módulos también influye en la potencia eléctrica que pueden entregar.
      .row.justify-content-center.mb-5.mt-5(data-aos="fade-right")
        .col-md-auto.col-lg-10
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Figura 5.
            span Efecto conceptual de la temperatura sobre la potencia fotovoltaica
          figure.mb-0.text-center
            img.mx-auto(src="@/assets/curso/temas/t3/img6.png", alt='Gráfica de líneas que relaciona la temperatura de una celda fotovoltaica con su potencia relativa, destacando la disminución del rendimiento energético a medida que aumenta la temperatura, con referencia del 100 % a 25 °C.', data-aos="zoom-in", style="width: 1000px;")
      .row.bg-fondo-1(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            .row.justify-content-center.align-items-center.mb-3
              .col-12.col-sm-9.col-lg-6.mb-4.mb-lg-0(data-aos="fade-right")
                figure.mb-0.text-center
                  img.mx-auto(src="@/assets/curso/temas/t3/img7.png", data-aos="zoom-in", style="width: 900px;")
              .col-12.col-lg-6(data-aos="fade-left")
                .d-flex.align-items-start.mb-3
                  img.d-none.d-lg-block.me-3(src="@/assets/curso/temas/bg/lineas.svg", style="width: 100%; max-width: 90px;", alt="")
                  p.mb-0 Los módulos fotovoltaicos son caracterizados por los fabricantes bajo condiciones de referencia, generalmente considerando una temperatura de celda de 25 °C. Cuando la temperatura de las celdas aumenta por encima de este valor, la tensión eléctrica del módulo disminuye y, como consecuencia, también puede reducirse su potencia máxima disponible.
                p.mb-4 A medida que aumenta la temperatura de la celda, la potencia relativa del módulo disminuye progresivamente respecto a la condición de referencia.
            .row.mb-5.justify-content-center.align-items-lg-stretch
              .col-12.col-sm-9.col-lg-4.d-flex.mb-4.mb-lg-0.order-1.order-lg-2(data-aos="fade-right")
                figure.mb-0.w-100.h-100
                  img.w-100.h-100.rounded-3(
                    src='@/assets/curso/temas/t3/img8.png',
                    alt='',
                    style="object-fit: cover;"
                  )
              .col-12.col-lg-8.d-flex.order-2.order-lg-1(data-aos="fade-left")
                p.mb-0.bg-color-3.p-4.w-100.d-flex.align-items-center La magnitud de esta reducción depende de las características del módulo y se encuentra especificada por el fabricante mediante el coeficiente de temperatura de potencia máxima, normalmente expresado en porcentaje por grado Celsius (%/°C). Por esta razón, para realizar cálculos técnicos, debe utilizarse el coeficiente indicado en la ficha técnica del equipo y no asumir un valor único para todos los módulos.
            p(data-aos="fade-left") De manera simplificada, el efecto puede expresarse mediante:
            .row.justify-content-center.align-items-lg-stretch.mb-5.g-4(data-aos="fade-right")
              .col-12.col-lg-8.d-flex
                .p-4.rounded-3.w-100.d-flex.flex-column.justify-content-between(style="background-color: #f0efe8;")
                  div
                    .mb-3
                      span.d-inline-block.px-3.py-1.fw-bold.rounded-2.bg-color-4 Fórmula
                    .bg-white.rounded-3.py-3.px-4.text-center.d-inline-block.mb-4
                      p.mb-0.fw-bold.fs-5 P(T) = P(ref) × [1 + γ × (T(celda) − 25)]
                  div
                    p.mb-2 donde:
                    ul.lista-ul.mb-0
                      li.d-flex.mb-1
                        i.fas.fa-check-circle.me-2.mt-1(style="color: #a68942;")
                        span
                          strong P(T):
                          |  potencia estimada a la temperatura de operación.
                      li.d-flex.mb-1
                        i.fas.fa-check-circle.me-2.mt-1(style="color: #a68942;")
                        span
                          strong P(ref):
                          |  potencia en la condición de referencia.
                      li.d-flex.mb-1
                        i.fas.fa-check-circle.me-2.mt-1(style="color: #a68942;")
                        span
                          strong γ:
                          |  coeficiente de temperatura de potencia del módulo (°C⁻¹).
                      li.d-flex.mb-1
                        i.fas.fa-check-circle.me-2.mt-1(style="color: #a68942;")
                        span
                          strong T(celda):
                          |  temperatura de la celda (°C).
                      li.d-flex.mb-0
                        i.fas.fa-check-circle.me-2.mt-1(style="color: #a68942;")
                        span
                          strong 25 °C:
                          |  temperatura de referencia.  
            .row.justify-content-center.align-items-lg-stretch.g-4(data-aos="fade-right")
              .col-12.col-lg-12.d-flex
                .p-4.rounded-3.w-100.d-flex.flex-column.justify-content-center.overflow-hidden(style="background-color: #ecf0ee; border-left: 5px solid #b9c7c0;")
                  .mb-3
                    span.d-inline-block.px-3.py-1.fw-bold.rounded-2.bg-color-4 Ejemplo
                  p.mb-3 Si un módulo presenta una potencia nominal de <b>500 W</b> y un coeficiente de temperatura de potencia de <b>−0,40 %/°C</b>, para una temperatura de celda de 45 °C, la diferencia respecto a la condición de referencia es: <b>ΔT = 45 − 25 = 20 °C</b> La variación relativa de potencia sería: <b>20 × (−0,40 %) = −8 %</b> Por tanto, bajo este supuesto simplificado: <b>P(45 °C) = 500 × (1 − 0,08) = 460 W</b>
      p(data-aos="fade-left") Esto significa que, aun existiendo buena disponibilidad de radiación solar, una temperatura elevada de las celdas puede disminuir la potencia que el módulo entrega respecto a su condición nominal de referencia.
      p(data-aos="fade-left") Otras condiciones climáticas también afectan el sistema energético, según se explica a continuación:
      //- Slideshow
      .bg-full-width.bg-fondo-slider.mb-5
        .p-4.p-md-5
          SlyderA(tipo="b").bg-white.p-4.tarjeta(data-aos="fade-left")
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta02_1.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Humedad relativa
                p La humedad relativa elevada puede favorecer procesos de corrosión y deterioro de conexiones, estructuras y componentes cuando los equipos no cuentan con las condiciones de protección apropiadas. También deben considerarse las condiciones de aislamiento eléctrico y el grado de protección de gabinetes, sensores, controladores y demás equipos instalados en ambientes agropecuarios.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta02_2.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Precipitación
                p La precipitación puede disminuir temporalmente la radiación solar disponible debido a la presencia de nubes, aunque también puede contribuir a remover parte del polvo depositado sobre los módulos. Sin embargo, la exposición permanente al agua exige instalaciones adecuadamente protegidas, selladas y drenadas.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta02_3.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Nubosidad
                p La nubosidad modifica la cantidad y la distribución de la radiación que alcanza los módulos fotovoltaicos y puede provocar variaciones rápidas en la generación. En sistemas automatizados, estas fluctuaciones deben considerarse especialmente cuando las cargas requieren continuidad o presentan poca flexibilidad operativa.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta02_4.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Polvo y material particulado
                p El polvo, el suelo, los residuos vegetales y otras partículas pueden depositarse sobre los módulos y disminuir la radiación que llega a las celdas. Este aspecto adquiere especial importancia en instalaciones próximas a vías destapadas, zonas de preparación de suelo, galpones u otras actividades generadoras de material particulado. Por esta razón, las condiciones locales deben considerarse al establecer las rutinas de inspección y limpieza.
      //- Fin Slideshow
</template>

<script>
export default {
  name: 'Tema3',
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
