<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 6
        h1 Configuración e implementación de sistemas renovables

      Separador
      //- Inicio Tema6.1
      .row
        #t_6_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 6.1 Arquitectura del sistema

      Separador
      //- Inicio Tema6.2
      .row
        #t_6_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 6.2 Integración de componentes

      Separador
      //- Inicio Tema6.3
      .row
        #t_6_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 6.3 Compatibilidad tecnológica	

      Separador
      //- Inicio Tema5.4
      .row
        #t_6_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 6.4 Configuración de parámetros

      Separador
      //- Inicio Tema6.5
      .row
        #t_6_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 6.5 Integración con control y monitoreo

      Separador
      //- Inicio Tema6.6
      .row
        #t_6_6.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 6.6 Criterios técnicos de instalación


      Separador
      //- Inicio Tema6.7
      .row
        #t_6_7.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 6.7 Puesta en marcha y pruebas

</template>

<script>
export default {
  name: 'Tema6',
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
