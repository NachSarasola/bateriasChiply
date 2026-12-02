/** @type {import('tailwindcss').Config} */

// Réplica exacta del mockup real de Chiply (Adobe XD). Los valores de esta paleta
// NO son a ojo: salen de capturar el prototipo con Chrome headless a resolución
// nativa 2-3x y leer los píxeles con Python/PIL -- ver el detalle en el plan
// aprobado de esta sesión. Antes de esto el sitio usaba una paleta inspirada en
// supermaxx.com.ar (rojo, fondo casi negro); ahora es la marca real de Chiply
// (amarillo sobre negro, página gris), la misma que ya llevan impresas las
// baterías físicas.
//
//   fondo de catalogo    #E4E4E4     gris claro, no oscuro
//   fondo de "Donde"     #C9C9C9     el segundo tono: separa la seccion sin linea
//   banda negra          #030303     header y footer, ancho completo (con brillo diagonal)
//   tarjeta              #FFFFFF     radio 10px
//   fila de spec resaltada #BCBCBC   gris propio, fijo contra el blanco de la tarjeta
//   texto de specs        #000000    negro puro
//   badge de garantia      #444444   gris carbon, no negro puro
//   acento de marca        #FFF112   amarillo: SOLO sobre fondo oscuro (texto, iconos,
//                                    relleno de boton/pildora). Nunca directo sobre
//                                    blanco/gris claro -- ahi el acento se resuelve con
//                                    negro solido (boton, badge), nunca con texto amarillo.
//   titulos               Zalando Sans Expanded 700/800
//   texto                 Manrope 400/500/700, 16px con interlinea 24px
//   logotipo               imagen real (public/logo-chiply.png) -- es un logo custom
//                          con letras modificadas, no una fuente de sistema

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // El cuerpo de la pagina va en gris (header y footer siguen oscuros), pero en
        // DOS tonos y no en uno: el catalogo en el claro y "Donde encontrarnos" en el
        // mas oscuro. El salto de tono es lo que separa las secciones -- antes era una
        // linea de 1px sobre un gris continuo, que a 1920 no se leia como corte.
        //
        // El mockup traia un solo #BCBCBC para todo. Pedido del cliente: aclararlo. El
        // par se movio junto hacia claro manteniendo el salto, asi la tarjeta blanca
        // sigue siendo lo mas claro de la pantalla y el amarillo pega mas fuerte.
        pagina: '#E4E4E4',
        paginaAlt: '#C9C9C9',
        // El #BCBCBC del mockup sobrevive aca y SOLO aca: la cebra de las filas de
        // specs adentro de la tarjeta. Tiene que quedar fijo porque se mide contra el
        // blanco de la tarjeta, no contra el fondo de la pagina -- atarlo a `pagina`
        // era lo que hacia que aclarar el fondo borrara la tabla de specs.
        cebra: '#BCBCBC',
        // Banda negra de header/footer (valor medido, no #000 puro) y sus variantes.
        carbon: '#030303',
        pizarra: '#262626',
        // El circulo del badge de garantia usa este gris carbon especifico, distinto
        // del negro de las bandas.
        badge: '#444444',
        // Tarjeta blanca y sus grises internos.
        tarjeta: '#FFFFFF',
        fila: '#F0F0F0',
        // Fondo de las fotos de bateria (ficha y carrito) y de los campos de formulario.
        lienzo: '#F5F5F7',
        campo: '#FAFAFA',
        tinta: '#333333',
        tintaFuerte: '#262626',
        // Acento de marca real de Chiply: amarillo limon sobre negro. Es el color que
        // va en el sitio publico -- texto/iconos sobre fondo oscuro, o de fondo en
        // botones y pildoras. Nunca como texto directo sobre blanco (falla contraste).
        amarillo: '#FFF112',
        amarilloOscuro: '#D9CD00',
        // Rojo de "quitar"/error: el hover de Quitar en el carrito y el panel /admin.
        rojo: '#E23E41',
        // Verde de WhatsApp, solo en los botones que abren WhatsApp en "Dónde".
        wa: '#25D366',
        waOscuro: '#128C7E',
        // Grises sobre fondo oscuro.
        plata: '#D9D9D9',
        plomo: '#8A8A8A',
        // Paleta propia del panel /admin (oscuro, aparte del sitio publico).
        admin: {
          fondo: '#0d0d0d',
          panel: '#111111',
          campo: '#1a1a1a',
        },
      },
      fontFamily: {
        // Manrope para todo el texto corrido. Se sirve desde el propio sitio
        // (src/styles/fuentes.css): sin CDN de Google en la ruta critica.
        sans: ['Manrope', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        // La expandida para titulos de seccion (no para el logo, que ahora es imagen).
        display: ['Zalando Sans Expanded', 'Manrope', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
      },
      fontSize: {
        seccion: ['2rem', { lineHeight: '2.5rem', fontWeight: '700' }],
        ficha: ['1.25rem', { lineHeight: '1.45rem', fontWeight: '800' }],
      },
      borderRadius: {
        // 10px en tarjetas, 6px en las filas de specs. Botones y pildoras van aparte
        // con rounded-full (capsula completa, como el mockup).
        DEFAULT: '10px',
        card: '10px',
        fila: '6px',
      },
      borderWidth: {
        // Los botones outline de la referencia usan 1.6px, no 1 ni 2.
        boton: '1.6px',
      },
      maxWidth: {
        // 86rem = 1376px con el root en 16px. Antes era 72rem con el root en 15px:
        // 1080px reales, que a 1920 dejaban 420px de gris muerto por lado -- el 44%
        // de la pantalla vacia. El mockup era un diseno fijo a 1920 y por eso no
        // contestaba esta pregunta; la contesta el sitio.
        shell: '86rem',
      },
      gridTemplateColumns: {
        // La grilla del catalogo del mockup: 3 columnas desde lg. A partir de 2xl
        // (1536px) pasan a 4 -- ver `2xl:grid-cols-4` en Catalogo.astro: con el
        // shell ancho, 3 columnas a 1920 dejaban tarjetas de 460px y el catalogo
        // entraba de a 3 productos por fila en una pantalla que admite 4.
        catalogo: 'repeat(3, minmax(0, 1fr))',
      },
    },
  },
  plugins: [],
};
