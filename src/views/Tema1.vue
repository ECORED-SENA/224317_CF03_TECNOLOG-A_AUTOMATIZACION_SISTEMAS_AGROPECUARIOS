<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 1
        h1 Sistemas de energía renovable y fundamentos energéticos
      .row.mb-5.justify-content-center.align-items-lg-stretch
        .col-12.col-sm-9.col-lg-4.d-flex.mb-4.mb-lg-0.order-1.order-lg-2(data-aos="fade-right")
          figure.mb-0.w-100.h-100
            img.w-100.h-100.rounded-3(
              src='@/assets/curso/temas/t1/img1.png',
              alt='',
              style="object-fit: cover;"
            )
        .col-12.col-lg-8.d-flex.order-2.order-lg-1(data-aos="fade-left")
          p.mb-0.bg-color-2.p-4.w-100.d-flex.align-items-center Un sistema de energía renovable transforma un recurso natural disponible en una forma de energía útil para una aplicación determinada. En el contexto agropecuario, esa aplicación puede ser eléctrica, térmica o mecánica. El análisis debe considerar no solo la fuente, sino también la carga que se pretende atender, el horario de operación, las condiciones ambientales, la necesidad de almacenamiento y la compatibilidad con los sistemas de control.
      Separador
      //- Inicio Tema1.1
      .row
        #t_1_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 1.1 Energía renovable y fuentes no convencionales
      .row.justify-content-center.align-items-center.mb-3
        .col-12.col-sm-9.col-lg-6.mb-4.mb-lg-0(data-aos="fade-right")
          figure.mb-0.text-center
            img.mx-auto(src="@/assets/curso/temas/t1/img2.png", data-aos="zoom-in", style="width: 900px;")
        .col-12.col-lg-6(data-aos="fade-left")
          .d-flex.align-items-start.mb-3
            img.d-none.d-lg-block.me-3(src="@/assets/curso/temas/bg/lineas.svg", style="width: 100%; max-width: 90px;", alt="")
            p.mb-0 Una fuente renovable es aquella cuyo recurso se repone de manera natural a una escala temporal compatible con su aprovechamiento. La radiación solar, el viento, el agua en movimiento y la biomasa son ejemplos relevantes. En Colombia, el marco de las fuentes no convencionales de energía renovable (FNCER) se relaciona con la integración de recursos renovables, el uso eficiente de la energía y los sistemas de almacenamiento. La Ley 1715 de 2014, modificada posteriormente, constituye una referencia normativa para esta integración.
          p.mb-4 Desde una perspectiva técnica, conviene diferenciar recurso, fuente, sistema y servicio energético. El recurso es la disponibilidad natural; la fuente es el medio aprovechable; el sistema reúne equipos y controles para transformar la energía; el servicio es la función que finalmente se obtiene, como bombear agua o mantener una temperatura. Esta distinción evita seleccionar una tecnología sin haber definido primero la necesidad que debe satisfacer.
      p(data-aos="fade-left") La relación entre estos conceptos, con un ejemplo agropecuario y la pregunta técnica que orienta su análisis, se describe en la siguiente tabla:
      //- Inicio Tabla
      .row.justify-content-center.mb-5(data-aos="fade-right")
        .col-md-auto.col-lg-12
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Tabla 1.
            span  Recurso, fuente, sistema y servicio energético
          .tabla-a
            table
              thead
                tr
                  th Concepto
                  th Ejemplo agropecuario
                  th Pregunta técnica
              tbody
                tr
                  td Recurso
                  td Radiación solar disponible
                  td ¿Cuánto recurso existe y cómo varía?
                tr
                  td Fuente
                  td Solar fotovoltaica
                  td ¿Cómo se convierte en electricidad?
                tr
                  td Sistema
                  td Paneles, inversor, protecciones y control
                  td ¿Cómo se integra y protege?
                tr
                  td Servicio energético
                  td Bombeo de riego
                  td ¿Qué demanda debe atenderse?
      //- FinTabla
      Separador
      //- Inicio Tema1.2
      .row
        #t_1_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 1.2 Tipologías de sistemas renovables
      p(data-aos="fade-left") Las principales alternativas de interés para sistemas agropecuarios son la solar fotovoltaica, la solar térmica, la eólica, los pequeños aprovechamientos hidráulicos y la bioenergía. Cada tecnología responde a un recurso y a una forma de uso diferentes. La solar fotovoltaica produce electricidad; la solar térmica entrega calor; la eólica puede producir electricidad o trabajo mecánico; la hidráulica aprovecha energía del agua; la biomasa o el biogás pueden entregar calor, combustible o electricidad.
      p(data-aos="fade-left") La forma de conversión, las aplicaciones y la condición crítica de cada tecnología se detallan en la siguiente tabla:
      //- Inicio Tabla
      .row.justify-content-center.mb-5.mt-5(data-aos="fade-right")
        .col-md-auto.col-lg-12
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Tabla 2.
            span  Tipologías de sistemas renovables
          .tabla-a
            table
              thead
                tr
                  th Tecnología
                  th Conversión principal
                  th Aplicaciones
                  th Condición crítica
              tbody
                tr
                  td Solar fotovoltaica
                  td Radiación a electricidad
                  td Bombeo, sensores, PLC, iluminación
                  td Recurso solar y coincidencia horaria
                tr
                  td Solar térmica
                  td Radiación a calor
                  td Agua caliente, secado
                  td Temperatura y radiación
                tr
                  td Eólica
                  td Viento a electricidad/trabajo
                  td Bombeo, generación
                  td Velocidad y régimen del viento
                tr
                  td Hidráulica
                  td Agua a energía mecánica/eléctrica
                  td Microgeneración
                  td Caudal y altura disponibles
                tr
                  td Biomasa/biogás
                  td Materia orgánica a calor/gas/electricidad
                  td Calor, generación, manejo de residuos
                  td Disponibilidad y continuidad del sustrato
      //- FinTabla
      Separador
      //- Inicio Tema1.3
      .row
        #t_1_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 1.3 Principios de conversión y funcionamiento
      p(data-aos="fade-left") Todo sistema renovable puede analizarse como una cadena de conversión, cuyas etapas se explican a continuación:
      .row.bg-fondo-1(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            //- Linea de tiempo
            .row.justify-content-center
              .col-lg-8
                PasosA.color-acento-contenido.mb-4(tipo="n")
                  .row.align-items-center
                    .col-12.col-lg
                      h4 Paso 1. Recurso disponible
                      p Radiación solar, viento, agua en movimiento o biomasa presentes en el sitio.
                    .col-12.col-lg-auto.mt-3.mt-lg-0
                      figure
                        img(src='@/assets/curso/temas/t1/tarjeta01_1.svg').img125
                  .row.align-items-center
                    .col-12.col-lg-auto.mb-3.mb-lg-0
                      figure
                        img(src='@/assets/curso/temas/t1/tarjeta01_2.svg').img125
                    .col-12.col-lg.text-start
                      h4 Paso 2. Captación
                      p Los equipos, como los módulos fotovoltaicos, el rotor de un aerogenerador o el biodigestor, reciben el recurso.
                  .row.align-items-center
                    .col-12.col-lg
                      h4 Paso 3. Conversión
                      p El recurso se transforma en electricidad, calor, gas o trabajo mecánico.
                    .col-12.col-lg-auto.mt-3.mt-lg-0
                      figure
                        img(src='@/assets/curso/temas/t1/tarjeta01_3.svg').img125
                  .row.align-items-center
                    .col-12.col-lg-auto.mb-3.mb-lg-0
                      figure
                        img(src='@/assets/curso/temas/t1/tarjeta01_4.svg').img125
                    .col-12.col-lg.text-start
                      h4 Paso 4. Acondicionamiento
                      p La energía se ajusta a las características que requieren las cargas, por ejemplo, mediante un inversor.
                  .row.align-items-center
                    .col-12.col-lg
                      h4 Paso 5. Distribución
                      p La energía llega a los circuitos y tableros de la instalación.
                    .col-12.col-lg-auto.mt-3.mt-lg-0
                      figure
                        img(src='@/assets/curso/temas/t1/tarjeta01_5.svg').img125
                  .row.align-items-center
                    .col-12.col-lg-auto.mb-3.mb-lg-0
                      figure
                        img(src='@/assets/curso/temas/t1/tarjeta01_6.svg').img125
                    .col-12.col-lg.text-start
                      h4 Paso 6. Uso
                      p Las cargas transforman la energía en el servicio esperado, como bombear agua o ventilar un galpón.
            //- Linea de tiempo 
      p(data-aos="fade-left") En cada etapa, existen pérdidas. Por ejemplo, en un sistema fotovoltaico, la radiación se convierte en corriente continua; posteriormente, puede pasar por un inversor para obtener corriente alterna y, finalmente, alimentar una carga. En un sistema con biogás, la materia orgánica se transforma mediante digestión anaerobia y el gas obtenido puede alimentar un equipo térmico o un generador.
      .row.justify-content-center.align-items-center.mb-5.g-4(data-aos="fade-right")
        .col-12.col-md-5.col-lg-4
          .p-4.rounded-3.bg-color-5
            .mb-3
              span.d-inline-block.px-3.py-1.fw-bold.rounded-2.bg-color-4 Fórmula
            .bg-white.rounded-3.py-3.px-4.text-center
              p.mb-0.fw-bold.fs-5 E = P × t
        .col-12.col-md-7.col-lg-8
          p.mb-0 En esta relación, E es la energía, P es la potencia y t es el tiempo. Si una bomba tiene una potencia eléctrica de 3,7 kW y funciona durante 4 horas, su consumo idealizado es: E = 3,7 × 4 = 14,8 kWh. El valor real puede ser diferente cuando existen ciclos de operación, variaciones de potencia o pérdidas adicionales.
      Separador
      //- Inicio Tema1.4
      .row
        #t_1_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 1.4 Componentes y configuraciones
      p(data-aos="fade-left") Los sistemas de energía renovable están conformados por componentes de generación, acondicionamiento, protección, almacenamiento (cuando se requiere), distribución, consumo, monitoreo y control. La forma en que estos elementos se conectan determina la configuración del sistema y la manera en que circula la energía hacia los procesos agropecuarios automatizados.
      .row.justify-content-center.mb-5.mt-5(data-aos="fade-right")
        .col-md-auto.col-lg-10
          .titulo-sexto.color-acento-contenido.mb-3
            h5  Figura 1.
            span Arquitectura funcional de un sistema energético renovable
          figure.mb-0.text-center
            img.mx-auto(src="@/assets/curso/temas/t1/img4.png", alt='Diagrama de un sistema de energía renovable aplicado al sector agropecuario, que integra recursos solares, eólicos, hidráulicos y de biomasa, conversión energética, acondicionamiento y protección, almacenamiento, monitoreo y control, y cargas productivas como bombeo, riego, refrigeración y automatización.', data-aos="zoom-in", style="width: 900px;")
      p(data-aos="fade-left") De acuerdo con su relación con la red eléctrica y las fuentes disponibles, un sistema puede configurarse de tres maneras, que se resumen a continuación:
      //- Inicio Tarjetas
      .row.justify-content-center(data-aos="fade-right")
        .col-sm-12.col-md-6.col-lg-4.mb-4.d-flex.flex-column
          .tarjeta.p-0.rounded-4.h-100.overflow-hidden.border.shadow.bg-color-6
            figure.mb-0
              img(src='@/assets/curso/temas/t1/tarjeta02_1.png', alt='').w-100
            .p-4
              h4.card-title.text-center.mb-4 Sistema aislado
              p.mb-0 La fuente renovable abastece las cargas sin apoyo de la red eléctrica, por lo que la generación debe coordinarse con sistemas de almacenamiento o con una fuente de respaldo para garantizar la continuidad del suministro.
        .col-sm-12.col-md-6.col-lg-4.mb-4.d-flex.flex-column
          .tarjeta.p-0.rounded-4.h-100.overflow-hidden.border.shadow.bg-color-6
            figure.mb-0
              img(src='@/assets/curso/temas/t1/tarjeta02_2.png', alt='').w-100
            .p-4
              h4.card-title.text-center.mb-4 Sistema conectado a red
              p.mb-0 La generación renovable se integra con la instalación eléctrica y la red puede complementar el suministro cuando la producción renovable es insuficiente. Según las condiciones técnicas y regulatorias aplicables, los excedentes pueden gestionarse mediante la interacción con la red.
        .col-sm-12.col-md-6.col-lg-4.mb-4.d-flex.flex-column
          .tarjeta.p-0.rounded-4.h-100.overflow-hidden.border.shadow.bg-color-6
            figure.mb-0
              img(src='@/assets/curso/temas/t1/tarjeta02_3.png', alt='').w-100
            .p-4
              h4.card-title.text-center.mb-4 Sistema híbrido
              p.mb-0 Integra dos o más fuentes de energía o combina generación renovable con almacenamiento, red eléctrica u otra fuente de respaldo. Permite gestionar diferentes recursos y mejorar la continuidad y la flexibilidad de operación.
      //- Fin Tarjetas
      Separador
      //- Inicio Tema1.5
      .row
        #t_1_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 1.5 Comportamiento energético y curvas de generación
      p(data-aos="fade-left") A continuación, se presenta un video que permite comprender el comportamiento de las curvas de generación de energía renovable y su relación con la demanda energética en los sistemas agropecuarios automatizados, destacando la identificación de excedentes y déficits energéticos y su importancia para la planificación, el almacenamiento y la gestión eficiente de la energía.
      .row.justify-content-center.align-items-center.mb-5
        .col-lg-12
          figure
            .video
              iframe(width="560" height="315" src="https://www.youtube.com/embed/vdPrCjWJSHo?si=X4NxENRo3LLXAua_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
      p(data-aos="fade-left") El siguiente ejemplo permite identificar los períodos de excedente y déficit de energía, así como la importancia de contar con sistemas de almacenamiento que garanticen el funcionamiento continuo de los equipos.
      .row.justify-content-center.mb-5.mt-5(data-aos="fade-right")
        .col-md-auto.col-lg-10
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Figura 2.
            span Ejemplo de coincidencia entre demanda y generación solar
          figure.mb-0.text-center
            img.mx-auto(src="@/assets/curso/temas/t1/img5.png", alt='Gráfica de líneas que compara la demanda eléctrica y la generación solar estimada durante 24 horas, identificando periodos de excedente energético al mediodía y déficit de energía durante la mañana, la tarde y la noche.', data-aos="zoom-in", style="width: 900px;")
      //- Inicio Accordion 1
      .bg--img_03.mt-5
        .row.justify-content-center
          .col-lg-3.mb-5.mb-lg-0
            figure(data-aos="zoom-in")
              img(src="@/assets/curso/temas/t1/img6.png", alt="").img400.m-auto
          .col-lg-9
            AcordionA.mb-5(tipo="a" clase-tarjeta="tarjeta acordeonA")
              .row(titulo="Hallazgo 1")
                p.mb-4 Entre las 10:00 y las 15:00 h, la generación solar supera la demanda.
              .row(titulo="Hallazgo 2")
                p.mb-4 Durante la madrugada y al final de la tarde, se presenta un déficit de energía.
              .row(titulo="Hallazgo 3")
                p.mb-4 Se requiere almacenamiento mediante baterías o una fuente adicional para atender la demanda fuera del período de generación.
              .row(titulo="Conclusión")
                p.mb-4 Existe una buena coincidencia entre generación y demanda durante el período diurno. Sin embargo, es necesario considerar un sistema de almacenamiento para garantizar el suministro en las horas sin generación.
      //- Fin Accordion 1
      Separador
      //- Inicio Tema1.6
      .row
        #t_1_6.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 1.6 Eficiencia, rendimiento y limitaciones
      .row.bg-fondo-1(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            .row.justify-content-center.align-items-stretch.mt-5.mb-5
              .col-12.col-md-6.col-lg-5.mb-4.mb-lg-0(data-aos="fade-right")
                .bg-color-3.p-4.rounded-4.h-100.d-flex.align-items-center
                  p.mb-0 La eficiencia expresa la proporción de energía de entrada que se transforma en energía útil. El rendimiento describe el comportamiento de un equipo o sistema respecto de una condición de referencia y bajo determinadas condiciones de operación.
              .col-12.col-md-6.col-lg-3.mb-4.mb-lg-0(data-aos="zoom-in")
                .h-100.d-flex
                  img.rounded-3(src="@/assets/curso/temas/t1/img7.png", alt="", style="width: 100%; height: 100%; object-fit: cover;")
              .col-12.col-md-12.col-lg-4(data-aos="fade-left")
                .h-100.d-flex.flex-column.justify-content-end.ps-lg-4
                  .mb-3.d-flex.justify-content-start
                    img(src="@/assets/curso/temas/bg/icono.svg", alt="", style="width: 90px; height: 90px; object-fit: contain;")
                  p.mb-0 Las pérdidas pueden originarse en la conversión, el cableado, la temperatura, la suciedad, el sombreado, la fricción, el control o el almacenamiento. Por ello, la selección tecnológica debe considerar, además de la potencia nominal, las condiciones ambientales, el mantenimiento, la disponibilidad del recurso y la compatibilidad con las cargas agropecuarias.
            .row.justify-content-center.align-items-lg-stretch.mb-5.g-4(data-aos="fade-right")
              .col-12.col-lg-5.d-flex
                .p-4.rounded-3.w-100.d-flex.flex-column.justify-content-between(style="background-color: #e2e7e5;")
                  .mb-4
                    span.d-inline-block.px-3.py-1.fw-bold.rounded-2.bg-color-4 Fórmula
                  .bg-white.rounded-3.py-3.px-4.text-center
                    p.mb-0.fw-bold.fs-5 η = (E útil / E entrada) × 100
              .col-12.col-lg-7.d-flex
                .p-4.rounded-3.w-100.d-flex.flex-column.justify-content-center.overflow-hidden(style="background-color: #ecf0ee; border-left: 5px solid #b9c7c0;")
                  .mb-3
                    span.d-inline-block.px-3.py-1.fw-bold.rounded-2.bg-color-4 Ejemplo
                  p.mb-0 Si un sistema recibe 24 kWh y entrega 19,2 kWh útiles, su eficiencia global es η = (19,2 / 24) × 100 = 80 %. Esto no significa que cada componente tenga una eficiencia del 80 %; es un resultado agregado de la cadena analizada.
            Separador
            //- Inicio Tema1.7
            .row
              #t_1_7.titulo-segundo.color-acento-contenido(data-aos="fade-right")
                h2 1.7 Aplicaciones en procesos agropecuarios automatizados
            .row.align-items-start.mb-5(data-aos="fade-right")
              .col-lg-8.order-2.order-lg-1
                .row.g-0.align-items-stretch.bg-color-7.mb-4
                  .col-12.col-md-5.px-0
                    img(src="@/assets/curso/temas/t1/img9.png", alt="", style="width:100%; height:100%; object-fit:cover;")
                  .col-12.col-md-7.p-4.d-flex.align-items-start
                    p.mb-0 Las energías renovables pueden suministrar total o parcialmente la energía requerida por diferentes procesos agropecuarios, como sistemas de riego, invernaderos, galpones, establos, sistemas de ordeño, plantas de poscosecha, refrigeración y redes de sensores y monitoreo. Su integración con sistemas automatizados permite coordinar la disponibilidad de energía con las necesidades operativas del proceso productivo.
                p.mb-0 La selección de una alternativa energética debe comenzar con la caracterización del proceso agropecuario y no únicamente con la elección de una tecnología de generación. Para ello, es necesario identificar las cargas eléctricas involucradas, su potencia, su tiempo y horario de funcionamiento, sus condiciones de arranque, su simultaneidad de operación y sus requerimientos de continuidad del servicio.
              .col-lg-4.order-1.order-lg-2.mb-4.mb-lg-0
                figure.mb-0
                  img(src="@/assets/curso/temas/t1/img10.png", alt="", data-aos="zoom-in", style="width: 100%; max-width: 380px;").mx-auto
      p(data-aos="fade-left") La caracterización energética cambia según el tipo de proceso, como se detalla enseguida:
      //- Inicio Accordion 1
      .bg--img_03.mt-5
        .row.justify-content-center
          .col-lg-3.mb-5.mb-lg-0
            figure(data-aos="zoom-in")
              img(src="@/assets/curso/temas/t1/img11.png", alt="").img400.m-auto
          .col-lg-9
            AcordionA.mb-5(tipo="a" clase-tarjeta="tarjeta acordeonA")
              .row(titulo="Riego automatizado")
                p.mb-4 Antes de seleccionar un sistema fotovoltaico, se deben determinar el caudal y la presión requeridos, las horas de funcionamiento, la potencia de bombeo y el periodo del día en que se realizará el riego. Posteriormente, esta información puede compararse con la disponibilidad del recurso solar para establecer la capacidad de generación requerida y determinar si es necesario incorporar almacenamiento o una fuente de respaldo.
              .row(titulo="Invernadero automatizado")
                p.mb-4 Las necesidades energéticas pueden estar asociadas con ventiladores, sistemas de apertura, bombas, iluminación, sensores y controladores. Algunas de estas cargas funcionan de manera intermitente y responden a variables como la temperatura, la humedad o la radiación solar, por que el perfil de consumo puede variar durante el día.
              .row(titulo="Instalaciones pecuarias")
                p.mb-4 Pueden encontrarse cargas relacionadas con ventilación, bombeo, alimentación automatizada, ordeño y refrigeración. Además del consumo energético, debe considerarse la criticidad de la carga. Un sistema de refrigeración que conserva productos agropecuarios, por ejemplo, puede requerir continuidad energética incluso durante periodos en que no existe generación renovable suficiente.
      //- Fin Accordion 1
      .row.justify-content-center.align-items-lg-stretch.mb-5.g-4(data-aos="fade-right")
        .col-12.col-lg-4.d-flex
          .p-4.rounded-3.w-100.d-flex.flex-column.justify-content-between(style="background-color: #f0efe8;")
            div
              .mb-3
                span.d-inline-block.px-3.py-1.fw-bold.rounded-2.bg-color-4 Fórmula
              .bg-white.rounded-3.py-3.px-4.text-center.d-inline-block.mb-4
                p.mb-0.fw-bold.fs-5 E = P × t
            div
              p.mb-2 donde:
              ul.lista-ul.mb-0
                li.d-flex.mb-1
                  i.fas.fa-check-circle.me-2.mt-1(style="color: #a68942;")
                  span E:
                    |  energía consumida (kWh).
                li.d-flex.mb-1
                  i.fas.fa-check-circle.me-2.mt-1(style="color: #a68942;")
                  span P:
                    |  potencia de la carga (kW).
                li.d-flex.mb-0
                  i.fas.fa-check-circle.me-2.mt-1(style="color: #a68942;")
                  span t:
                    |  tiempo de funcionamiento (h).
        .col-12.col-lg-6.d-flex
          .p-4.rounded-3.w-100.d-flex.flex-column.justify-content-center.overflow-hidden(style="background-color: #ecf0ee; border-left: 5px solid #b9c7c0;")
            .mb-3
              span.d-inline-block.px-3.py-1.fw-bold.rounded-2.bg-color-4 Ejemplo
            p.mb-3 Una bomba de 5 kW que funciona durante 2 horas consume:
            ul.lista-ul.mb-0
              li.d-flex.mb-2
                i.fas.fa-check-circle.me-2.mt-1(style="color: #a68942;")
                span E = 5 kW × 2 h = 10 kWh
              li.d-flex.mb-2
                i.fas.fa-check-circle.me-2.mt-1(style="color: #a68942;")
                span Mientras que un equipo de 2 kW que opera durante 8 horas consume:
              li.d-flex.mb-0
                i.fas.fa-check-circle.me-2.mt-1(style="color: #a68942;")
                span E = 2 kW × 8 h = 16 kWh
      p(data-aos="fade-left") Aunque la bomba presenta una potencia mayor, su consumo diario es menor debido a su menor tiempo de funcionamiento.
      .row.justify-content-center.align-items-lg-stretch.mb-5.g-4(data-aos="fade-right")
        .col-12.col-lg-12.d-flex
          .p-4.rounded-3.w-100.d-flex.flex-column.justify-content-center.overflow-hidden(style="background-color: #ecf0ee; border-left: 5px solid #b9c7c0;")
            .mb-3
              span.d-inline-block.px-3.py-1.fw-bold.rounded-2.bg-color-4 Error frecuente
            p.mb-3 Asociar directamente una potencia elevada con un mayor consumo de energía. La potencia indica la rapidez con la que un equipo demanda energía, mientras que el consumo energético depende tanto de la potencia como del tiempo de funcionamiento.
</template>

<script>
export default {
  name: 'Tema1',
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
