export const asset = (archivo) => `${import.meta.env.BASE_URL}${archivo}`

export const LOGO = asset('logofragata.jpeg')

export const EVENTO = {
  fecha: new Date('2026-12-11T20:00:00-03:00'),
  diaTexto: 'Viernes 11 de diciembre',
  hora: '20:00',
  escuela: 'Escuela de Comercio N° 5012',
  colegio: 'Fragata Libertad',
  direccion: 'Calle Conscripto Zabala S/N · Barrio 40 Viviendas',
  localidad: 'Hipólito Yrigoyen, Salta',
  lat: -23.238038,
  lng: -64.283179,
}

export const DOCENTES = [
  {
    nombre: 'Juan',
    apellido: 'Villalba',
    foto: asset('JuanVillalba.jpeg'),
    clase: 'juan',
    materia: 'Educación Física',
    icono: 'educacionFisica',
    anios: 35,
    trayectoria: 'desde junio de 1991',
    mensaje:
      'Gracias por enseñarnos a trabajar en equipo, a no rendirnos nunca y a dejar todo en la cancha. ¡Te ganaste el mejor de los descansos!',
  },
  {
    nombre: 'Alejandro',
    apellido: 'García',
    foto: asset('AlejandroGarcia.jpeg'),
    clase: 'alejandro',
    materia: 'Matemática',
    icono: 'matematica',
    anios: 19,
    trayectoria: 'en la Fragata Libertad',
    mensaje:
      'Gracias por enseñarnos que todo problema tiene solución y por cada clase dada con paciencia y vocación. Tu huella queda para siempre en las aulas de la Fragata.',
  },
]

export const CANCION = {
  videoId: 'lDFuHhflHsw',
  titulo: 'Gracias a la vida',
  artista: 'Mercedes Sosa',
}

export const FRASES = [
  'Un buen maestro no se jubila, deja huellas para siempre.',
  'Se termina una etapa, pero su legado sigue navegando en cada alumno.',
  'Enseñar es dejar una marca en el alma de los demás.',
  'Tierra a la vista: llegó el momento de disfrutar el puerto merecido.',
]
