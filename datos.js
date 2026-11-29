/* =====================================================
   ADN MIDGISTA – DATOS DEL SITIO
   Editá solo este archivo para cambiar el contenido.
   Todos los nombres, fechas y resultados de abajo son
   DE EJEMPLO: reemplazalos por los reales.
   ===================================================== */

const DATOS = {

  /* ---------- Datos generales ---------- */
  sitio: {
    nombre: "ADN Midgista",
    logo: "ADN_Midgista.png",          // poné tu logo en esa carpeta
    campeonato: "Estival 2026-27",      // se muestra en los títulos
    redes: [
      { nombre: "Instagram", url: "http://instagram.com/adnmidgista" },
    ]
  },

  /* ---------- Puntaje ----------
     El primer número es el 1°, el segundo el 2°, y así.
     Del que quede afuera de la lista en adelante, suma 0. */
  puntaje: {
    serie:     [3, 2.75, 2.5, 2.25, 2, 1.5, 1, 0.5],
    repechaje: [],
    semifinal: [8, 7, 6, 5, 4, 3.5, 3, 2.5, 2, 1.5, 1, 0.5],
    prefinal:  [2, 1],
    final:     [15, 12, 10, 7, 6, 5.5, 5, 4.5, 4, 3.5, 3, 2.5]
  },

  /* ---------- Portada (la gran foto de arriba) ---------- */
  portada: {
    imagen: "foto_de_inicio.jpg",     // foto grande de fondo
    titulo: "VIDEO: Choque en la primera vuelta deja a dos pilotos fuera",
    boton: "Ver ahora",
    enlace: "#resultados"               // o la URL de un video
  },

  /* ---------- Zonas de la tabla de posiciones ----------
     oro:  puestos 1 hasta este número (Playoffs y Copa de Oro)
     rojo: puestos siguientes hasta este número (Copa de Oro)
     El resto queda en blanco (Copa de Plata). */
  zonas: {
    oro: 12,
    rojo: 38
  },

  /* ---------- Victorias ----------
     Tipos de carrera que cuentan como victoria (🏆) en la tabla de posiciones. */
  victoriasEn: ["final"],

  /* ---------- Calendario ----------
     fecha: formato AAAA-MM-DD
     El sitio marca solo la "Próxima" carrera según la fecha de hoy. */
  calendario: [
  { fecha: "2026-11-27", carrera: "Fecha 1" },
  { fecha: "2026-12-04", carrera: "Fecha 2" },
  { fecha: "2026-12-11", carrera: "Fecha 3" },
  { fecha: "2026-12-18", carrera: "Fecha 4" },
  { fecha: "2026-12-25", carrera: "Fecha 5" },
  { fecha: "2027-01-01", carrera: "Fecha 6" },
  { fecha: "2027-01-22", carrera: "Fecha 7" },
  { fecha: "2027-01-29", carrera: "Fecha 8 (Invitados)" },
  { fecha: "2027-02-05", carrera: "Fecha 9" },
  { fecha: "2027-02-12", carrera: "Fecha 10" },
  { fecha: "2027-02-19", carrera: "Fecha 11 - Ronda 1 Playoffs" },
  { fecha: "2027-02-26", carrera: "Fecha 12 - Ronda 1 Playoffs" },
  { fecha: "2027-03-05", carrera: "Fecha 13 - Ronda 2 Playoffs" },
  { fecha: "2027-03-12", carrera: "Fecha 14 - Ronda 2 Playoffs" },
  { fecha: "2027-03-19", carrera: "Fecha 15 - Ronda 3 Playoffs" },
  { fecha: "2027-03-26", carrera: "Fecha 16 - Ronda 3 Playoffs" }
],

  /* ---------- Campeones históricos ----------
     Para sumar uno nuevo, agregá una línea más con el mismo formato.
     No importa el orden: el sitio los ordena y cuenta los títulos solo. */
  campeones: [
    { temporada: "1954-55", piloto: "Eduardo Mendivil", club: "Liniers" },
    { temporada: "1955-56", piloto: "Manuel Benamo", club: "Liniers" },
    { temporada: "1956-57", piloto: "Manuel Benamo", club: "Liniers" },
    { temporada: "1957-58", piloto: "Manuel Benamo", club: "Liniers" },
    { temporada: "1958-59", piloto: "Héctor Plano", club: "Liniers" },
    { temporada: "1959-60", piloto: "Héctor Plano", club: "Liniers" },
    { temporada: "1960-61", piloto: "Héctor Plano", club: "Liniers" },
    { temporada: "1961-62", piloto: "Héctor Plano", club: "Liniers" },
    { temporada: "1962-63", piloto: "Héctor Plano", club: "Villa Mitre" },
    { temporada: "1963-64", piloto: "Vicente Nápoli", club: "Villa Mitre" },
    { temporada: "1964-65", piloto: "Héctor Plano", club: "Villa Mitre" },
    { temporada: "1965-66", piloto: "Vicente Nápoli", club: "Villa Mitre" },
    { temporada: "1966-67", piloto: "Vicente Nápoli", club: "Villa Mitre" },
    { temporada: "1967-68", piloto: "Alejandro Cirelli", club: "Villa Mitre" },
    { temporada: "1971-72", piloto: "Vicente Nápoli", club: "Villa Mitre" },
    { temporada: "1972-73", piloto: "Mario Artus", club: "Villa Mitre" },
    { temporada: "1973-74", piloto: "Vicente Nápoli", club: "Villa Mitre" },
    { temporada: "1975-76", piloto: "Juan José Estévez", club: "Villa Mitre" },
    { temporada: "1976-77", piloto: "Héctor Álvarez", club: "Villa Mitre" },
    { temporada: "1977-78", piloto: "Héctor Plano", club: "Villa Mitre" },
    { temporada: "1978-79", piloto: "Horacio Andría", club: "Villa Mitre" },
    { temporada: "1979-80", piloto: "Alberto Palma", club: "Villa Mitre" },
    { temporada: "1980-81", piloto: "Rubén Blanco", club: "Villa Mitre" },
    { temporada: "1981-82", piloto: "Alberto Palma", club: "Tiro Federal" },
    { temporada: "1982-83", piloto: "Alberto Palma", club: "Tiro Federal" },
    { temporada: "1983-84", piloto: "Alberto Palma", club: "Tiro Federal" },
    { temporada: "1984-85", piloto: "Hugo Salaberry", club: "Tiro Federal" },
    { temporada: "1985-86", piloto: "Hugo Salaberry", club: "Tiro Federal" },
    { temporada: "1986-87", piloto: "Juan Carlos Salaberry", club: "Tiro Federal" },
    { temporada: "1987-88", piloto: "Daniel Vicente", club: "Tiro Federal" },
    { temporada: "1988-89", piloto: "Francisco Palma", club: "Tiro Federal" },
    { temporada: "1989-90", piloto: "Francisco Palma", club: "Tiro Federal" },
    { temporada: "1990-91", piloto: "Néstor Rossini", club: "Tiro Federal" },
    { temporada: "1991-92", piloto: "Sergio Urretabizcaya", club: "Tiro Federal" },
    { temporada: "1992-93", piloto: "Sergio Urretabizcaya", club: "Tiro Federal" },
    { temporada: "1993-94", piloto: "Fabián Colturi", club: "Tiro Federal" },
    { temporada: "1994-95", piloto: "Néstor Mancini", club: "Tiro Federal" },
    { temporada: "1995-96", piloto: "Fabián Colturi", club: "Tiro Federal" },
    { temporada: "1996-97", piloto: "Fabián Colturi", club: "Dublin" },
    { temporada: "1997-98", piloto: "Néstor Mancini", club: "Dublin" },
    { temporada: "1998-99", piloto: "Daniel Altamirano", club: "Dublin" },
    { temporada: "1999-00", piloto: "Fernando Saldamando", club: "Aldea Romana" },
    { temporada: "2000-01", piloto: "Fabián Colturi", club: "Aldea Romana" },
    { temporada: "2001-02", piloto: "Daniel Altamirano", club: "Aldea Romana" },
    { temporada: "2002-03", piloto: "Fernando Saldamando", club: "Aldea Romana" },
    { temporada: "2003-04", piloto: "Fernando Saldamando", club: "Aldea Romana" },
    { temporada: "2004-05", piloto: "Diego Andrade", club: "Aldea Romana" },
    { temporada: "2005-06", piloto: "Claudio Roth", club: "Aldea Romana" },
    { temporada: "2006-07", piloto: "Mariano Pérez", club: "Aldea Romana" },
    { temporada: "2007-08", piloto: "Matías Salaberry", club: "Aldea Romana" },
    { temporada: "2008-09", piloto: "Mariano Pérez", club: "Aldea Romana" },
    { temporada: "2009-10", piloto: "Martín Saldamando", club: "Aldea Romana" },
    { temporada: "2010-11", piloto: "Martín Saldamando", club: "Aldea Romana" },
    { temporada: "2011-12", piloto: "Sebastián Burgos", club: "Aldea Romana" },
    { temporada: "2012-13", piloto: "Daniel Altamirano", club: "Aldea Romana" },
    { temporada: "2013-14", piloto: "Julio Monteros", club: "Aldea Romana" },
    { temporada: "2014-15", piloto: "Claudio Roth", club: "Aldea Romana" },
    { temporada: "2015-16", piloto: "Esteban Mancini", club: "Aldea Romana" },
    { temporada: "2016-17", piloto: "Esteban Mancini", club: "Aldea Romana" },
    { temporada: "2017-18", piloto: "Claudio Roth", club: "Aldea Romana" },
    { temporada: "2018-19", piloto: "Fernando Caputo", club: "Aldea Romana" },
    { temporada: "2019-20", piloto: "Luciano Franchi", club: "Aldea Romana" },
    { temporada: "2021-22", piloto: "Luciano Vallejos", club: "Aldea Romana" },
    { temporada: "2022-23", piloto: "Luciano Vallejos", club: "Aldea Romana" },
    { temporada: "2023-24", piloto: "Luciano Vallejos", club: "Aldea Romana" },
    { temporada: "2024-25", piloto: "Luciano Vallejos", club: "Aldea Romana" },
    { temporada: "2025-26", piloto: "Luciano Franchi", club: "Aldea Romana" }
  ],

  /* ---------- Resultados ----------
     Agregá una carrera nueva copiando un bloque completo.
     La más reciente va primero. */
  resultados: [
    {
      fecha: "2026-11-27",
      sesiones: [
        { tipo: "serie", nombre: "Serie 1", orden: [
          { piloto: "Braian Dupont", tiempo: "1:19.078" },
          { piloto: "Valentín Giordani", tiempo: "1:21.886" },
          { piloto: "Jonathan Resola", tiempo: "1:21.978" },
          { piloto: "Tobías Larregui", tiempo: "1:22.732" },
          { piloto: "Alan Renero", tiempo: "1:24.543" },
          { piloto: "Marcelo Ausili", tiempo: "1:24.911" },
          { piloto: "Juan Pablo Bray", tiempo: "1:25.630" },
          { piloto: "Iván Pallotti", tiempo: "NL" },
        ]},
        { tipo: "serie", nombre: "Serie 2", orden: [
          { piloto: "Agustín Colaneri", tiempo: "1:21.403" },
          { piloto: "Roberto Calahorra", tiempo: "1:22.852" },
          { piloto: "Luciano Torres", tiempo: "1:23.862" },
          { piloto: "Facundo Ovejero", tiempo: "1:23.897" },
          { piloto: "Ivano Bozetti", tiempo: "1:25.032" },
          { piloto: "Lucas Blanc", tiempo: "1:25.635" },
          { piloto: "Juan Pablo Schiel", tiempo: "1:26.443" },
          { piloto: "Nehuen Dailoff", tiempo: "NL" }
        ]},
{ tipo: "serie", nombre: "Serie 3", orden: [
  { piloto: "Ramiro Dailoff", tiempo: "1:21.130" },
  { piloto: "Fernando Bonivardo", tiempo: "1:21.964" },
  { piloto: "Cristian Nápoli", tiempo: "1:22.379" },
  { piloto: "Javier Rey", tiempo: "1:22.442" },
  { piloto: "Matías Lastra Meler", tiempo: "1:22.515" },
  { piloto: "Lautaro Ford", tiempo: "1:26.336" },
  { piloto: "Santiago Aman", tiempo: "NL" },
  { piloto: "Antonio Moyano", tiempo: "NL" }
]},
{ tipo: "serie", nombre: "Serie 4", orden: [
  { piloto: "Luciano Vallejos", tiempo: "1:19.447" },
  { piloto: "Matías Oyola", tiempo: "1:21.619" },
  { piloto: "Axel Garabán", tiempo: "1:23.506" },
  { piloto: "Gabriel Schiebelbein", tiempo: "1:24.353" },
  { piloto: "Nicolás Palma", tiempo: "1:25.036" },
  { piloto: "Braian Madril", tiempo: "1:25.428" },
  { piloto: "Flavio Perugini", tiempo: "1:25.782" },
  { piloto: "Albano Fabbi", tiempo: "1:31.121" }
]},
{ tipo: "serie", nombre: "Serie 5", orden: [
  { piloto: "Juan Cruz Rodríguez", tiempo: "1:20.418" },
  { piloto: "Eros Paglialunga", tiempo: "1:21.943" },
  { piloto: "Gustavo Cutini", tiempo: "1:23.651" },
  { piloto: "Martín Zabalegui", tiempo: "1:24.335" },
  { piloto: "Braian López", tiempo: "1:25.464" },
  { piloto: "Alihuen Marcos", tiempo: "1:26.309" },
  { piloto: "Juan Manuel Andrada", tiempo: "1:26.871" },
  { piloto: "Joaquín Toledo", tiempo: "1:27.272" }
]},
{ tipo: "serie", nombre: "Serie 6", orden: [
  { piloto: "Fernando Saldamando", tiempo: "1:20.140" },
  { piloto: "Ezequiel Roth", tiempo: "1:22.788" },
  { piloto: "Jorge Fritz", tiempo: "1:23.439" },
  { piloto: "Gonzalo Brezina", tiempo: "1:23.611" },
  { piloto: "Valentín Tantuferi", tiempo: "1:25.590" },
  { piloto: "Gastón Hock", tiempo: "1:25.870" },
  { piloto: "José María Calvo", tiempo: "1:26.162" },
  { piloto: "Gabriel Marco", tiempo: "NT" }
]},
{ tipo: "serie", nombre: "Serie 7", orden: [
  { piloto: "Nicolás Montanari", tiempo: "1:21.376" },
  { piloto: "Lucas Grill", tiempo: "1:22.558" },
  { piloto: "Joaquín García", tiempo: "1:23.697" },
  { piloto: "Emiliano Capdevilla", tiempo: "1:24.474" },
  { piloto: "Daniel Burdiles", tiempo: "1:27.337" },
  { piloto: "Kevin Jacob", tiempo: "1:36.609" },
  { piloto: "Agustín Ausili", tiempo: "NT" }
]},
{ tipo: "serie", nombre: "Serie 8", orden: [
  { piloto: "Roy Altamirano", tiempo: "1:20.936" },
  { piloto: "Esteban Mancini", tiempo: "1:21.661" },
  { piloto: "Carlos Puccinelli", tiempo: "1:22.876" },
  { piloto: "Rodrigo Zubeldía", tiempo: "1:24.415" },
  { piloto: "Nahuel Semeraro", tiempo: "1:25.315" },
  { piloto: "Manuel Donadio", tiempo: "1:25.910" },
  { piloto: "Numa Dailoff", tiempo: "1:28.166" }
]},
{ tipo: "serie", nombre: "Serie 9", orden: [
  { piloto: "Juan Todino", tiempo: "1:19.674" },
  { piloto: "Joaquín Andrade", tiempo: "1:21.157" },
  { piloto: "Luciano Franchi", tiempo: "1:21.706" },
  { piloto: "Aaron Jaca", tiempo: "1:23.551" },
  { piloto: "Sebastián Burgos", tiempo: "1:23.889" },
  { piloto: "Martín Becchio", tiempo: "1:25.954" },
  { piloto: "Leandro Baeza", tiempo: "1:27.955" }
]},
{ tipo: "serie", nombre: "Serie 10", orden: [
  { piloto: "Agustín Pérez Meler", tiempo: "1:21.408" },
  { piloto: "Gastón Petracci", tiempo: "1:21.616" },
  { piloto: "Kevin Altamirano", tiempo: "1:22.183" },
  { piloto: "Rodrigo Perugini", tiempo: "1:23.669" },
  { piloto: "Fernando Caputo", tiempo: "1:23.838" },
  { piloto: "Nicolás Macazaga", tiempo: "1:24.386" },
  { piloto: "Fabio Pérez", tiempo: "1:25.577" }
]},
        { tipo: "repechaje", nombre: "Repechaje 1", orden: [
          { piloto: "Nicolás Macazaga", tiempo: "1:22.018" },
          { piloto: "Alan Renero", tiempo: "1:23.473" },
          { piloto: "Juan Pablo Bray", tiempo: "1:23.928" },
          { piloto: "Gastón Hock", tiempo: "1:25.349" },
          { piloto: "Braian López", tiempo: "1:25.693" },
          { piloto: "Nicolás Palma", tiempo: "1:25.912" },
          { piloto: "Gabriel Marco", tiempo: "1:26.644" },
          { piloto: "José María Calvo", tiempo: "1:27.350" },
          { piloto: "Juan Pablo Schiel", tiempo: "1:28.142" },
          { piloto: "Daniel Burdiles", tiempo: "1:30.422" }
        ]},
        { tipo: "repechaje", nombre: "Repechaje 2", orden: [
          { piloto: "Rodrigo Zubeldía", tiempo: "1:22.368" },
          { piloto: "Martín Zabalegui", tiempo: "1:23.734" },
          { piloto: "Marcelo Ausili", tiempo: "1:24.152" },
          { piloto: "Fabio Pérez", tiempo: "1:26.257" },
          { piloto: "Alihuen Marcos", tiempo: "1:26.471" },
          { piloto: "Juan Manuel Andrada", tiempo: "1:26.719" },
          { piloto: "Antonio Moyano", tiempo: "1:27.846" },
          { piloto: "Manuel Donadio", tiempo: "1:28.258" },
          { piloto: "Kevin Jacob", tiempo: "1:29.471" },
          { piloto: "Nahuel Semeraro", tiempo: "1:32.101" },
          { piloto: "Lucas Blanc", tiempo: "1:17.430" }
        ]},
        { tipo: "repechaje", nombre: "Repechaje 3", orden: [
          { piloto: "Emiliano Capdevilla", tiempo: "1:22.617" },
          { piloto: "Braian Madril", tiempo: "1:23.957" },
          { piloto: "Flavio Perugini", tiempo: "1:24.355" },
          { piloto: "Martín Becchio", tiempo: "1:26.366" },
          { piloto: "Ivano Bozetti", tiempo: "1:26.521" },
          { piloto: "Agustín Ausili", tiempo: "1:26.702" },
          { piloto: "Joaquín Toledo", tiempo: "1:26.751" },
          { piloto: "Valentín Tantuferi", tiempo: "1:26.788" },
          { piloto: "Iván Pallotti", tiempo: "1:26.908" },
          { piloto: "Lautaro Ford", tiempo: "1:28.567" }
        ]},
        { tipo: "semifinal", nombre: "Semifinal 1", orden: [
          { piloto: "Juan Cruz Rodríguez", tiempo: "1:37.460" },
          { piloto: "Matías Oyola", tiempo: "1:38.077" },
          { piloto: "Braian Dupont", tiempo: "1:39.051" },
          { piloto: "Eros Paglialunga", tiempo: "1:39.523" },
          { piloto: "Cristian Nápoli", tiempo: "1:40.031" },
          { piloto: "Nicolás Montanari", tiempo: "1:40.366" },
          { piloto: "Martín Zabalegui", tiempo: "1:41.541" },
          { piloto: "Jorge Fritz", tiempo: "1:42.360" },
          { piloto: "Tobías Larregui", tiempo: "1:43.716" },
          { piloto: "Gustavo Cutini", tiempo: "1:44.001" },
          { piloto: "Luciano Torres", tiempo: "1:45.305" },
          { piloto: "Nicolás Macazaga", tiempo: "1:50.021" }
        ]},
        { tipo: "semifinal", nombre: "Semifinal 2", orden: [
          { piloto: "Luciano Vallejos", tiempo: "1:36.795" },
          { piloto: "Esteban Mancini", tiempo: "1:37.330" },
          { piloto: "Roy Altamirano", tiempo: "1:38.359" },
          { piloto: "Ezequiel Roth", tiempo: "1:39.555" },
          { piloto: "Sebastián Burgos", tiempo: "1:40.000" },
          { piloto: "Agustín Colaneri", tiempo: "1:40.250" },
          { piloto: "Axel Garabán", tiempo: "1:40.642" },
          { piloto: "Rodrigo Perugini", tiempo: "1:41.272" },
          { piloto: "Rodrigo Zubeldía", tiempo: "1:42.175" },
          { piloto: "Flavio Perugini", tiempo: "1:42.241" },
          { piloto: "Fernando Bonivardo", tiempo: "1:42.572" },
          { piloto: "Juan Pablo Bray", tiempo: "1:42.870" }
        ]},
        { tipo: "semifinal", nombre: "Semifinal 3", orden: [
          { piloto: "Juan Todino", tiempo: "1:36.749" },
          { piloto: "Luciano Franchi", tiempo: "1:37.613" },
          { piloto: "Agustín Pérez Meler", tiempo: "1:38.193" },
          { piloto: "Ramiro Dailoff", tiempo: "1:38.835" },
          { piloto: "Matías Lastra Meler", tiempo: "1:39.305" },
          { piloto: "Jonathan Resola", tiempo: "1:39.722" },
          { piloto: "Roberto Calahorra", tiempo: "1:40.666" },
          { piloto: "Aaron Jaca", tiempo: "1:41.493" },
          { piloto: "Joaquín García", tiempo: "1:42.262" },
          { piloto: "Emiliano Capdevilla", tiempo: "1:42.797" },
          { piloto: "Gastón Hock", tiempo: "1:43.802" }
        ]},
        { tipo: "semifinal", nombre: "Semifinal 4", orden: [
          { piloto: "Joaquín Andrade", tiempo: "1:37.478" },
          { piloto: "Gonzalo Brezina", tiempo: "1:39.578" },
          { piloto: "Carlos Pucinelli", tiempo: "1:40.323" },
          { piloto: "Kevin Altamirano", tiempo: "1:41.062" },
          { piloto: "Lucas Grill", tiempo: "1:41.286" },
          { piloto: "Fernando Caputo", tiempo: "1:41.650" },
          { piloto: "Fernando Saldamando", tiempo: "1:41.870" },
          { piloto: "Gastón Petracci", tiempo: "1:42.645" },
          { piloto: "Gabriel Schiebelbein", tiempo: "1:43.244" },
          { piloto: "Alan Renero", tiempo: "1:43.293" },
          { piloto: "Valentín Giordano", tiempo: "1:43.631" },
          { piloto: "Marcelo Ausili", tiempo: "1:43.731" }
        ]},
        { tipo: "prefinal", nombre: "Prefinal", orden: [
          { piloto: "Matías Lastra Meler", tiempo: "1:39.652" },
          { piloto: "Ramiro Dailoff", tiempo: "1:40.011" },
          { piloto: "Ezequiel Roth", tiempo: "1:40.160" },
          { piloto: "Sebastián Burgos", tiempo: "1:40.255" },
          { piloto: "Agustín Colaneri", tiempo: "1:41.503" },
          { piloto: "Kevin Altamirano", tiempo: "1:41.698" },
          { piloto: "Jonathan Resola", tiempo: "1:41.887" },
          { piloto: "Lucas Grill", tiempo: "1:42.447" },
          { piloto: "Axel Garabán", tiempo: "1:42.903" },
          { piloto: "Cristian Nápoli", tiempo: "1:43.237" },
          { piloto: "Eros Paglialunga", tiempo: "1:44.448" },
          { piloto: "Nicolás Montanari", tiempo: "1:44.490" }
        ]},
        { tipo: "final", nombre: "Final", orden: [
          { piloto: "Luciano Vallejos", tiempo: "2:07.926" },
          { piloto: "Joaquín Andrade", tiempo: "2:09.730" },
          { piloto: "Matías Oyola", tiempo: "2:10.674" },
          { piloto: "Roy Altamirano", tiempo: "2:11.462" },
          { piloto: "Agustín Pérez Meler", tiempo: "2:12.095" },
          { piloto: "Esteban Mancini", tiempo: "2:12.691" },
          { piloto: "Carlos Puccinelli", tiempo: "2:13.710" },
          { piloto: "Luciano Franchi", tiempo: "2:14.082" },
          { piloto: "Juan Cruz Rodríguez", tiempo: "2:14.218" },
          { piloto: "Braian Dupont", tiempo: "2:15.385" },
          { piloto: "Juan Todino", tiempo: "2:15.711" }
        ]}
      ]
    }
  ],
};