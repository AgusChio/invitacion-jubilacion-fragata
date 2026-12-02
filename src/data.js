export const asset = (archivo) => `${import.meta.env.BASE_URL}${archivo}`

export const LOGO = asset('logofragata.jpeg')

export const EVENTO = {
  fecha: new Date('2026-12-11T00:00:00-03:00'),
  diaTexto: 'Viernes 11 de diciembre',
  escuela: 'Escuela de Comercio N° 5012',
  colegio: 'Fragata Libertad',
  direccion: 'Calle Conscripto Zabala S/N · Barrio 40 Viviendas',
  localidad: 'Hipólito Yrigoyen, Salta',
  lat: -23.238038,
  lng: -64.283179,
}

export const DOCENTES = [
  {
    nombre: 'Alejandro',
    apellido: 'García',
    foto: asset('AlejandroGarcia.jpeg'),
    clase: 'alejandro',
    anios: 19,
    trayectoria: 'en la Fragata Libertad',
    mensaje:
      'Gracias por cada clase, cada consejo y cada día de vocación. Tu huella queda para siempre en las aulas de la Fragata.',
  },
  {
    nombre: 'Juan',
    apellido: 'Villalba',
    foto: asset('JuanVillalba.jpeg'),
    clase: 'juan',
    anios: 35,
    trayectoria: 'desde junio de 1991',
    mensaje:
      'Gracias por tu compromiso, tu paciencia y tu cariño con generaciones de alumnos. ¡Te ganaste el mejor de los descansos!',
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
