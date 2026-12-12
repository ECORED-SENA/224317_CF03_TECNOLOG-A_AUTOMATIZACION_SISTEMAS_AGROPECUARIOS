<template lang="pug">
  .curso-main-container.introduccion
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span
            i.fas.fa-info
        h1 Introducción
      .row.mb-5.justify-content-center.align-items-lg-stretch
        .col-12.col-sm-9.col-lg-4.d-flex.mb-4.mb-lg-0.order-1.order-lg-2(data-aos="fade-right")
          figure.mb-0.w-100.h-100
            img.w-100.h-100.rounded-3(
              src='@/assets/curso/temas/intro/img1.png',
              alt='',
              style="object-fit: cover;"
            )
        .col-12.col-lg-8.d-flex.order-2.order-lg-1(data-aos="fade-left")
          p.mb-0.bg-color-2.p-4.w-100.d-flex.align-items-center La energía es una condición de funcionamiento de numerosos procesos agropecuarios automatizados. El bombeo de agua, la ventilación de un invernadero, la refrigeración de leche, la iluminación, los sensores, los controladores y los sistemas de comunicación requieren un suministro con características compatibles con sus necesidades. Cuando se incorpora una fuente renovable, la decisión técnica no consiste únicamente en instalar un equipo. Primero, se debe comprender la demanda, conocer el recurso disponible y establecer cómo se integrará la generación con el proceso productivo.
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="fade-left")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/intro/img2.png')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 Este componente desarrolla los conocimientos necesarios para analizar, implementar y diagnosticar sistemas de energía renovable en contextos agropecuarios automatizados. Se estudian las principales tecnologías y su comportamiento energético; posteriormente, se caracteriza la demanda y su relación con las variables ambientales; después, se abordan la factibilidad, la selección, la normativa, la configuración y la interconexión; finalmente, se desarrolla el diagnóstico de los sistemas energéticos.
            br
            br
            | El tratamiento es conceptual y aplicado. Los conceptos se acompañan de tablas, esquemas y ejemplos numéricos sencillos para relacionar magnitudes como potencia, energía, eficiencia, demanda y generación. Los ejemplos tienen finalidad didáctica y no sustituyen los cálculos de diseño, las memorias técnicas ni las verificaciones exigidas para una instalación real. En particular, cualquier intervención sobre instalaciones eléctricas debe realizarse dentro de las competencias profesionales y de los requisitos técnicos aplicables.
      p(data-aos="fade-left") La secuencia del componente sigue una lógica de gestión técnica, que consiste en analizar antes de implementar e implementar antes de diagnosticar. De esta manera, la información técnica y los datos de operación sustentan las decisiones sobre el sistema energético.



</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
