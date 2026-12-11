<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>

</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Cuestionario sobre sistemas energéticos renovables agropecuarios',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> verificar la apropiación de fundamentos, demanda, recursos, selección, seguridad, implementación, interconexión y diagnóstico de sistemas energéticos renovables.',
      barajarPreguntas: false,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto: '¿Qué caracteriza a una fuente de energía renovable?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Su recurso se repone naturalmente.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Depende siempre de combustibles fósiles.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'No requiere equipos de conversión.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Produce electricidad continuamente.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 2,
          texto:
            '¿Qué tecnología convierte directamente la radiación solar en electricidad?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solar térmica.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Solar fotovoltaica.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Biomasa.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Hidráulica.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto: '¿Cuál es la función del acondicionamiento energético?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Eliminar toda pérdida.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Sustituir la captación.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Adaptar la energía a las cargas.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Medir únicamente el viento.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto: '¿Qué caracteriza a un sistema energético aislado?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Opera siempre conectado a la red.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'No requiere analizar la demanda.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Exporta toda su generación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Abastece cargas sin apoyo de la red.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto:
            '¿Cuánta energía consume idealmente una bomba de 3,7 kW durante cuatro horas?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '14,8 kWh.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: '7,4 kWh.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '3,7 kWh.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '0,925 kWh.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto:
            '¿Qué indica un déficit en la comparación horaria de generación y demanda?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La generación supera la demanda.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La demanda supera la generación.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'No existen pérdidas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La potencia permanece constante.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto: '¿Qué representa un perfil de carga?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La ubicación de los paneles.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La composición del suelo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La variación temporal de la demanda.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'La velocidad máxima del viento.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto: '¿Qué indica un balance energético negativo?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Excedente de energía.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Ausencia de cargas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Eficiencia perfecta.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Déficit de energía.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto:
            '¿Qué factor modifica la radiación solar captada por los módulos?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El sombreado.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El nombre del fabricante.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La cantidad de tableros.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El color de las tuberías.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto:
            '¿Qué variables son críticas para evaluar un aprovechamiento hidráulico?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Nubosidad y sombreado.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Caudal y altura disponible.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Temperatura y sustrato.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Horario y color del equipo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto:
            '¿Qué evalúa la factibilidad técnica de una alternativa renovable?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solo su apariencia.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Únicamente su publicidad.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Su viabilidad bajo condiciones y restricciones.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Solo su fecha de compra.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto: '¿Para qué se utiliza una matriz de decisión ponderada?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Omitir requisitos normativos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Evitar mediciones.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Reemplazar los cálculos de diseño.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Comparar alternativas mediante criterios ponderados.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto:
            '¿Qué reglamento colombiano establece requisitos de seguridad para instalaciones eléctricas?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'RETIE.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Código de tránsito.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Reglamento de etiquetado alimentario.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Manual de riego.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto:
            '¿Qué debe hacerse antes de intervenir una instalación eléctrica?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Desactivar todas las alarmas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Identificar riesgos y aplicar controles.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Ignorar los procedimientos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Modificar equipos sin verificar.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto:
            '¿Qué debe verificarse al integrar componentes de un sistema renovable?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solo el tamaño exterior.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Solo la marca.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La compatibilidad de sus características técnicas.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Solo el costo de transporte.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto: '¿Cuál es el propósito de las pruebas de puesta en marcha?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Eliminar los registros.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Cambiar el recurso natural.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Omitir protecciones.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Verificar el funcionamiento y las condiciones operativas.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto: '¿Qué permite el monitoreo integrado al sistema de control?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Registrar variables y apoyar decisiones operativas.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Garantizar generación solar nocturna.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Eliminar toda perturbación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Prescindir de sensores.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto: '¿Qué puede provocar una variación brusca de carga?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Un recurso solar constante.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Cambios en las condiciones de operación.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'La desaparición de pérdidas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Una eficiencia siempre máxima.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto:
            'Si disminuye la potencia fotovoltaica con radiación normal, ¿qué corresponde revisar?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Únicamente la nubosidad.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Solo la demanda mensual.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Módulos, conexiones, inversor y temperatura.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Solo el caudal del río.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto:
            '¿Con qué referencias deben compararse los parámetros de diagnóstico?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Opiniones sin mediciones.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Valores elegidos al azar.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Datos de equipos no relacionados.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Especificaciones, puesta en marcha y tendencias históricas.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
