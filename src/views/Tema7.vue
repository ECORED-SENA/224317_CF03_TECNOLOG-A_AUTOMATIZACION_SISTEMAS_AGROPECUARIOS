<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 7
        h1 Interconexión energética y respuesta operativa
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
      //- Inicio Tema7.1
      .row
        #t_7_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 7.1 Flujo de energía

      Separador
      //- Inicio Tema7.2
      .row
        #t_7_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 7.2 Estabilidad y continuidad

      Separador
      //- Inicio Tema7.3
      .row
        #t_7_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 7.3 Variaciones de carga

      Separador
      //- Inicio Tema7.4
      .row
        #t_7_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 7.4 Respuesta ante perturbaciones

      Separador
      //- Inicio Tema7.5
      .row
        #t_7_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 7.5 Interconexión con sistemas automatizados

      Separador
      //- Inicio Tema7.6
      .row
        #t_7_6.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 7.6 Condiciones de funcionamiento




</template>

<script>
export default {
  name: 'Tema7',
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
