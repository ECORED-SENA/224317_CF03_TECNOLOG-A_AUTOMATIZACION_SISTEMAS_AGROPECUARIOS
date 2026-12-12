<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 8
        h1 Diagnóstico de sistemas energéticos renovables
      .row.mb-5.justify-content-center.align-items-lg-stretch
        .col-12.col-sm-9.col-lg-4.d-flex.mb-4.mb-lg-0.order-1.order-lg-2(data-aos="fade-right")
          figure.mb-0.w-100.h-100
            img.w-100.h-100.rounded-3(
              src='@/assets/curso/temas/t1/img1.png',
              alt='',
              style="object-fit: cover;"
            )
        .col-12.col-lg-8.d-flex.order-2.order-lg-1(data-aos="fade-left")
          p.mb-0.bg-color-2.p-4.w-100.d-flex.align-items-center Un
      Separador
      //- Inicio Tema8.1
      .row
        #t_8_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 8.1 Diagnóstico energético

      Separador
      //- Inicio Tema8.2
      .row
        #t_8_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 8.2 Identificación y clasificación de fallas

      Separador
      //- Inicio Tema8.3
      .row
        #t_8_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 8.3 Análisis de causas

      Separador
      //- Inicio Tema8.4
      .row
        #t_8_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 8.4 Impacto de las fallas

      Separador
      //- Inicio Tema8.5
      .row
        #t_8_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 8.5 Diagnóstico basado en parámetros

      Separador
      //- Inicio Tema8.6
      .row
        #t_8_6.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 8.6 Registro de información técnica




</template>

<script>
export default {
  name: 'Tema8',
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
