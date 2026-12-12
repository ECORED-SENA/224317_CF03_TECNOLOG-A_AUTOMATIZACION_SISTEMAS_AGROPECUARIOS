<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 4
        h1 Factibilidad técnica y selección de alternativas
      .row.mb-5.justify-content-center.align-items-lg-stretch
        .col-12.col-sm-9.col-lg-4.d-flex.mb-4.mb-lg-0.order-1.order-lg-2(data-aos="fade-right")
          figure.mb-0.w-100.h-100
            img.w-100.h-100.rounded-3(
              src='@/assets/curso/temas/t1/img1.png',
              alt='',
              style="object-fit: cover;"
            )
        .col-12.col-lg-8.d-flex.order-2.order-lg-1(data-aos="fade-left")
          p.mb-0.bg-color-3.p-4.w-100.d-flex.align-items-center Un
      Separador
      //- Inicio Tema4.1
      .row
        #t_4_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.1 Factibilidad técnica

      Separador
      //- Inicio Tema4.2
      .row
        #t_4_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.2 Criterios de selección tecnológica

      Separador
      //- Inicio Tema4.3
      .row
        #t_4_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.3 Compatibilidad y restricciones

      Separador
      //- Inicio Tema4.4
      .row
        #t_4_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.4 Comparación de alternativas

      Separador
      //- Inicio Tema4.5
      .row
        #t_4_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.5 Matriz de decisión

      Separador
      //- Inicio Tema4.6
      .row
        #t_4_6.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.6 Información técnica y fichas de equipos

      Separador
      //- Inicio Tema4.7
      .row
        #t_4_7.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 4.7 Selección y documentación de la alternativa


</template>

<script>
export default {
  name: 'Tema4',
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
