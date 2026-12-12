<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 2
        h1 Demanda energética y comportamiento de los procesos automatizados
      .row.mb-5.justify-content-center.align-items-lg-stretch
        .col-12.col-sm-9.col-lg-4.d-flex.mb-4.mb-lg-0.order-1.order-lg-2(data-aos="fade-right")
          figure.mb-0.w-100.h-100
            img.w-100.h-100.rounded-3(
              src='@/assets/curso/temas/t2/img1.png',
              alt='',
              style="object-fit: cover;"
            )
        .col-12.col-lg-8.d-flex.order-2.order-lg-1(data-aos="fade-left")
          p.mb-0.bg-color-3.p-4.w-100.d-flex.align-items-center Antes de seleccionar una fuente renovable, es necesario conocer cuánta energía requiere el proceso, en qué momentos la requiere y cómo cambia esa necesidad con la operación. El análisis de la demanda permite dimensionar los equipos y establecer la relación entre el consumo de las cargas y la generación disponible.
      Separador
      //- Inicio Tema2.1
      .row
        #t_2_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 2.1 Demanda y consumo energético
      .row.justify-content-center.align-items-stretch.mb-5.g-0(data-aos="fade-right")
        .col-lg-7.bg-color-2.d-flex.flex-column.justify-content-center.p-4.order-2.order-lg-2
          p.mb-3 La demanda se refiere a la potencia requerida por el sistema en un instante o intervalo, mientras que el consumo corresponde a la energía utilizada durante un periodo. Esta diferencia es esencial, porque el dimensionamiento de equipos debe considerar la potencia máxima o simultánea, mientras que la estimación de energía requerida debe considerar el tiempo de funcionamiento.
          p.mb-0 Para una carga individual, la energía se estima mediante E = P × t, donde E se expresa en kWh, P, en kW y t, en horas. Cuando existen varias cargas, se utiliza Eₜ = Σ(Pᵢ × tᵢ). Sin embargo, el consumo diario no reemplaza el análisis de demanda simultánea, porque, si varios equipos funcionan al mismo tiempo, sus potencias deben sumarse para estimar la potencia instantánea que deberán atender los equipos de conversión, protección y suministro.
        .col-lg-5.d-flex.order-1.order-lg-1
          figure.mb-0.w-100.h-100
            img.h-100.w-100(src='@/assets/curso/temas/t2/img2.png', alt='', style="object-fit: cover;")
      .row.justify-content-center.align-items-lg-stretch.mb-5.g-4(data-aos="fade-right")
        .col-12.col-lg-4.d-flex
          .p-4.rounded-3.w-100.d-flex.flex-column.justify-content-between(style="background-color: #f0efe8;")
            div
              .mb-3
                span.d-inline-block.px-3.py-1.fw-bold.rounded-2.bg-color-4 Fórmula
              .bg-white.rounded-3.py-3.px-4.text-center.d-inline-block.mb-0
                p.mb-0.fw-bold.fs-5 E = Σ(Pᵢ × tᵢ)
        .col-12.col-lg-8.d-flex
          .p-4.rounded-3.w-100.d-flex.flex-column.justify-content-center.overflow-hidden(style="background-color: #ecf0ee; border-left: 5px solid #b9c7c0;")
            .mb-3
              span.d-inline-block.px-3.py-1.fw-bold.rounded-2.bg-color-4 Ejemplo
            p.mb-0 En una finca funcionan una bomba de 4 kW durante 3 h/día, un ventilador de 0,75 kW durante 8 h/día y un sistema de control de 0,15 kW durante 12 h/día. El consumo diario idealizado es 12 + 6 + 1,8 = 19,8 kWh/día.
      p(data-aos="fade-left") La unidad y el uso principal de cada concepto se resumen a continuación:
      //- Inicio Tabla
      .row.justify-content-center.mb-5(data-aos="fade-right")
        .col-md-auto.col-lg-10
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Tabla 3.
            span  Diferencia entre demanda y consumo
          .tabla-a
            table
              thead
                tr
                  th Concepto
                  th Unidad
                  th Uso principal
              tbody
                tr
                  td Demanda de potencia
                  td kW
                  td Dimensionar la capacidad instantánea y simultánea.
                tr
                  td Consumo de energía
                  td kWh
                  td Estimar la energía requerida durante un periodo.
      //- FinTabla  
      Separador
      //- Inicio Tema2.2
      .row
        #t_2_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 2.2 Tipos de cargas
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="fade-left")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img4.png')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 Las cargas pueden clasificarse según su potencia, su horario, su criticidad y su forma de operación. Las cargas críticas son aquellas cuya interrupción puede afectar la seguridad, el bienestar animal, la calidad del producto o la continuidad del proceso. Esta clasificación permite definir cuáles requieren respaldo prioritario.
            br
            br
            | Las cargas pueden clasificarse por su comportamiento eléctrico y por su función productiva. Motores de bombas, ventiladores y compresores presentan corrientes de arranque que pueden superar la corriente de régimen; sensores, PLC y equipos de comunicación suelen tener consumos menores, pero requieren alimentación estable. También existen cargas resistivas, electrónicas y variables. Esta clasificación ayuda a anticipar picos de potencia, necesidades de protección, calidad de energía y compatibilidad con inversores o sistemas de respaldo.
      p(data-aos="fade-left") Las características de cada tipo de carga y su implicación energética se presentan a continuación:
      //- Inicio Tabla
      .row.justify-content-center.mb-5(data-aos="fade-right")
        .col-md-auto.col-lg-12
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Tabla 4.
            span  Tipos de cargas y su implicación energética
          .tabla-a
            table
              thead
                tr
                  th Carga
                  th Característica
                  th Ejemplo
                  th Implicación energética
              tbody
                tr
                  td Motor
                  td Potencia y arranque relevantes.
                  td Bomba de riego.
                  td Verificar capacidad de arranque y variador.
                tr
                  td Resistiva
                  td Consumo relativamente estable.
                  td Resistencia de calentamiento.
                  td Demanda sostenida.
                tr
                  td Electrónica
                  td Potencia menor, sensibilidad alta.
                  td PLC, sensores.
                  td Requiere suministro compatible.
                tr
                  td Cíclica
                  td Opera por periodos.
                  td Compresor.
                  td El perfil depende del ciclo.
                tr
                  td Crítica
                  td La interrupción afecta el proceso.
                  td Control de temperatura.
                  td Requiere continuidad o respaldo.
        //- FinTabla

      Separador
      //- Inicio Tema2.3
      .row
        #t_2_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 2.3 Perfiles de carga
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="fade-left")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img5.png')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 La superposición de las diferentes cargas permite identificar los momentos de máxima demanda o picos de potencia. Estos valores son particularmente importantes para la selección de inversores, sistemas de protección y demás componentes que deben ser capaces de atender la operación simultánea de los equipos. De igual manera, los periodos de menor demanda permiten reconocer oportunidades para redistribuir determinadas cargas y mejorar la gestión energética.
            br
            br
            | El perfil de carga también permite analizar la coincidencia temporal entre la demanda y la disponibilidad del recurso renovable. Por ejemplo, en un sistema fotovoltaico resulta favorable que una parte importante del bombeo, la ventilación u otras cargas pueda operar durante las horas de mayor radiación solar. Cuando los periodos de mayor consumo no coinciden con los de generación, puede ser necesario incorporar almacenamiento, utilizar una fuente de respaldo o modificar los horarios de operación de aquellas cargas que puedan desplazarse sin afectar el proceso productivo.
      .row.justify-content-center.mb-5.mt-5(data-aos="fade-right")
        .col-md-auto.col-lg-10
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Figura 3.
            span Perfil diario ilustrativo de cargas en un sistema agropecuario automatizado
          figure.mb-0.text-center
            img.mx-auto(src="@/assets/curso/temas/t2/img6.png", alt='Gráfica de áreas apiladas que representa la variación diaria de la demanda eléctrica agropecuaria, diferenciando el consumo de bombeo de riego, ventilación y sistemas de control, con picos de demanda durante la mañana y la tarde. ', data-aos="zoom-in", style="width: 1000px;")
      p(data-aos="fade-left") Por esta razón, el perfil de carga constituye un insumo fundamental para el dimensionamiento de un sistema de energía renovable. No basta con conocer cuánta energía se consume durante el día; también es necesario establecer cuándo se consume y qué cargas funcionan simultáneamente. Dos unidades productivas con el mismo consumo diario pueden requerir configuraciones energéticas diferentes si sus perfiles de demanda son distintos.
      .row.justify-content-center.align-items-lg-stretch.mb-5.g-4(data-aos="fade-right")
        .col-12.col-lg-12.d-flex
          .p-4.rounded-3.w-100.d-flex.flex-column.justify-content-center.overflow-hidden(style="background-color: #ecf0ee; border-left: 5px solid #b9c7c0;")
            .mb-3
              span.d-inline-block.px-3.py-1.fw-bold.rounded-2.bg-color-4 Interpretación técnica
            p.mb-3 Los picos registrados en un perfil de carga no representan necesariamente un mayor consumo energético diario, sino periodos en los que varias cargas coinciden o una carga de alta potencia entra en funcionamiento. Por ello, el análisis debe considerar conjuntamente potencia, tiempo de operación y simultaneidad.
      Separador
      .row.bg-fondo-1(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            //- Inicio Tema2.4
            .row
              #t_2_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
                h2 2.4 Variabilidad operativa
            .row.justify-content-center.align-items-center.mb-3
              .col-12.col-sm-9.col-lg-6.mb-4.mb-lg-0(data-aos="fade-right")
                figure.mb-0.text-center
                  img.mx-auto(src="@/assets/curso/temas/t2/img7.png", data-aos="zoom-in", style="width: 900px;")
              .col-12.col-lg-6(data-aos="fade-left")
                .d-flex.align-items-start.mb-3
                  img.d-none.d-lg-block.me-3(src="@/assets/curso/temas/bg/lineas.svg", style="width: 100%; max-width: 90px;", alt="")
                  p.mb-0 La demanda puede variar por la temperatura, la humedad, la etapa del cultivo, el número de animales, la programación del riego, la producción diaria y las condiciones de operación. Un sistema automatizado modifica el funcionamiento de las cargas según las señales de sensores y controladores.
                p.mb-4 El análisis debe considerar escenarios representativos, ya que un único valor promedio puede excluir picos relevantes y conducir a una selección incorrecta. La automatización también permite desplazar cargas no críticas hacia periodos de mayor disponibilidad energética, siempre que las condiciones del proceso lo permitan.
            Separador
            //- Inicio Tema2.5
            .row
              #t_2_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
                h2 2.5 Recopilación e interpretación de datos
            .row.justify-content-center.align-items-stretch.mt-5.mb-5
              .col-12.col-md-6.col-lg-5.mb-4.mb-lg-0(data-aos="fade-right")
                .bg-color-3.p-4.rounded-4.h-100.d-flex.align-items-center
                  p.mb-0 La información puede provenir de facturas, placas de características, fichas técnicas, medidores, registradores, sistemas de supervisión o históricos de operación. También puede obtenerse mediante el registro de los horarios de funcionamiento de los equipos.
              .col-12.col-md-6.col-lg-3.mb-4.mb-lg-0(data-aos="zoom-in")
                .h-100.d-flex
                  img.rounded-3(src="@/assets/curso/temas/t2/img8.png", alt="", style="width: 100%; height: 100%; object-fit: cover;")
              .col-12.col-md-12.col-lg-4(data-aos="fade-left")
                .h-100.d-flex.flex-column.justify-content-end.ps-lg-4
                  .mb-3.d-flex.justify-content-start
                    img(src="@/assets/curso/temas/bg/icono.svg", alt="", style="width: 90px; height: 90px; object-fit: contain;")
                  p.mb-0 Antes de utilizar los datos, deben comprobarse las unidades, el periodo de registro, la resolución temporal y la coherencia de los datos, así como identificarse los periodos incompletos y los valores atípicos. Un dato aislado de potencia no describe el consumo, y un consumo mensual no permite identificar picos horarios. La interpretación exige relacionar los registros eléctricos con las condiciones reales del proceso y determinar qué decisiones sustentan.
            p(data-aos="fade-left") Un ejemplo de inventario de cargas y su consumo diario se sintetiza en la tabla que sigue:
            //- Inicio Tabla
            .row.justify-content-center.mb-5(data-aos="fade-right")
              .col-md-auto.col-lg-10
                .titulo-sexto.color-acento-contenido.mb-3
                  h5 Tabla 5.
                  span  Inventario de cargas y consumo diario
                .tabla-a
                  table
                    thead
                      tr
                        th Equipo
                        th Potencia (kW)
                        th Horas/día
                        th Energía (kWh/día)
                    tbody
                      tr
                        td Bomba
                        td 4,0
                        td 3
                        td 12,0
                      tr
                        td Ventilador
                        td 0,75
                        td 8
                        td 6,0
                      tr
                        td Control
                        td 0,15
                        td 12
                        td 1,8
                      tr
                        td
                          strong Total
                        td
                        td
                        td
                          strong 19,8
            //- FinTabla  
      Separador
      //- Inicio Tema2.6
      .row
        #t_2_6.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 2.6 Balance energético
      .row.align-items-start.mb-5(data-aos="fade-right")
        .col-lg-8.order-2.order-lg-1
          .row.g-0.align-items-stretch.bg-color-2.mb-4
            .col-12.col-md-5.px-0
              img(src="@/assets/curso/temas/t2/img9.png", alt="", style="width:100%; height:100%; object-fit:cover;")
            .col-12.col-md-7.p-4.d-flex.align-items-center
              p.mb-0 El balance energético compara la energía disponible con la energía demandada en un mismo periodo y bajo condiciones equivalentes. Un resultado positivo indica un excedente; uno negativo, un déficit.
          p.mb-0 El balance puede expresarse de forma simplificada como la diferencia entre la energía disponible y la demandada. Un resultado positivo no garantiza que el sistema pueda atender las cargas en todo momento, porque también deben analizarse la coincidencia horaria, las pérdidas y las restricciones de potencia. Dos sistemas con igual energía diaria pueden comportarse de manera distinta si la generación y la demanda ocurren en horarios diferentes.
        .col-lg-4.order-1.order-lg-2.mb-4.mb-lg-0
          figure.mb-0
            img(src="@/assets/curso/temas/t1/img10.png", alt="", data-aos="zoom-in", style="width: 250px;").mx-auto
      .row.justify-content-center.align-items-lg-stretch.mb-5.g-4(data-aos="fade-right")
        .col-12.col-lg-8.d-flex
          .p-4.rounded-3.w-100.d-flex.flex-column.justify-content-between(style="background-color: #f0efe8;")
            .mb-4
              span.d-inline-block.px-3.py-1.fw-bold.rounded-2.bg-color-4 Fórmula
            .bg-white.rounded-3.py-3.px-4.text-center
              p.mb-0.fw-bold.fs-5 Balance = Energía disponible − Energía demandada
      p(data-aos="fade-left") La interpretación de cada resultado del balance y la respuesta técnica posible se exponen en la tabla que sigue:
      //- Inicio Tabla
      .row.justify-content-center.mb-5(data-aos="fade-right")
        .col-md-auto.col-lg-12
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Tabla 6.
            span  Interpretación del balance energético
          .tabla-a
            table
              thead
                tr
                  th Situación
                  th Interpretación
                  th Respuesta técnica posible
              tbody
                tr
                  td Superávit
                  td Generación útil mayor que la demanda.
                  td Almacenamiento, cargas diferibles o exportación según corresponda.
                tr
                  td Equilibrio
                  td Generación y demanda similares.
                  td Revisar margen de seguridad.
                tr
                  td Déficit diurno
                  td Generación insuficiente durante el periodo de disponibilidad del recurso.
                  td Aumentar generación, reducir demanda o complementar.
                tr
                  td Déficit nocturno
                  td Demanda sin generación solar.
                  td Almacenamiento, red o respaldo.
      //- FinTabla
      Separador
      //- Inicio Tema2.7
      .row
        #t_2_7.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 2.7 Relación entre demanda y generación renovable
      p(data-aos="fade-left") La integración eficiente de una fuente renovable en un sistema agropecuario depende no solo de la cantidad total de energía que puede producir, sino también de la coincidencia temporal entre la generación disponible y la demanda de las cargas. Por esta razón, el perfil de generación debe analizarse conjuntamente con el perfil de carga del proceso productivo.
      p(data-aos="fade-left") La relación entre generación y demanda puede dar lugar a tres situaciones, que se describen enseguida:
      //- Slideshow
      .bg-full-width.bg-fondo-slider.mb-5
        .p-4.p-md-5
          SlyderA(tipo="b").bg-white.p-4.tarjeta(data-aos="fade-left")
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t2/tarjeta01_1.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Coincidencia
                p Cuando la generación renovable y la demanda ocurren simultáneamente, la energía producida puede ser utilizada directamente por las cargas. En un sistema fotovoltaico, equipos como bombas, ventiladores, sistemas de fertirriego o determinados procesos de poscosecha pueden programarse, cuando las condiciones productivas lo permitan, durante las horas de mayor radiación solar. Esta coincidencia favorece el aprovechamiento directo de la energía y puede disminuir la necesidad de almacenamiento o de fuentes complementarias.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t2/tarjeta01_2.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Excedente energético
                p Cuando la generación supera la demanda, se presenta un excedente. Dependiendo de la configuración del sistema, este excedente puede almacenarse para utilizarse posteriormente, gestionarse mediante otras cargas o, en sistemas conectados a red y bajo las condiciones técnicas y regulatorias aplicables, entregarse a la red eléctrica.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t2/tarjeta01_3.png', alt='')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Déficit energético
                p Cuando la demanda supera la generación disponible, se presenta un déficit. En estos periodos, las cargas deben ser atendidas mediante energía almacenada, una fuente complementaria o la red eléctrica. Esta situación puede presentarse durante la noche en sistemas fotovoltaicos, durante periodos de baja radiación o cuando varias cargas de alta potencia funcionan simultáneamente.
      //- Fin Slideshow


</template>

<script>
export default {
  name: 'Tema2',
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
