export interface Project {
  title: string;
  shortDesc: string;
  fullDesc: string;
  /** Ruta en /public. Si se omite, la card muestra un placeholder. */
  image?: string;
  tags: string[];
  filterTags: string[];
  status: 'Completado' | 'En desarrollo' | 'Propuesta';
  /** Premio o reconocimiento destacado (se muestra como badge). */
  award?: string;
  github?: string;
  githubFE?: string;
  githubBE?: string;
  demo?: string;
}

const GH = 'https://github.com/gonza-rom';

export const projects: Project[] = [
  // ─── Productos SaaS / sistemas destacados ────────────────────
  {
    title: 'DevHub POS',
    shortDesc: 'Punto de venta SaaS multi-tenant: ventas, stock, caja y reportes en la nube.',
    fullDesc:
      'Sistema de gestión y punto de venta SaaS multi-tenant para comercios. Cada comercio es un tenant aislado (middleware con JWT + filtrado por tenant en todas las queries). Gestión de productos, inventario, ventas, caja, reportes y facturación AFIP. Suscripciones recurrentes con MercadoPago, imágenes en Cloudinary y emails con Resend. Landing separada hecha en Astro.',
    image: '/img/proyectos/devhub-pos.webp',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Supabase', 'MercadoPago'],
    filterTags: ['next', 'react', 'typescript', 'tailwind', 'supabase', 'prisma'],
    status: 'Completado',
    github: `${GH}/devhub-pos-app`,
    demo: 'https://pos.devhub.com.ar/',
  },
  {
    title: 'DevHub Turnos',
    shortDesc: 'Sistema de turnos online SaaS: reservas 24/7 y panel de gestión.',
    fullDesc:
      'Sistema de turnos SaaS multi-negocio. Página pública de reservas personalizable (rubro, colores y tema), calendario 24/7, onboarding de negocios y panel de administración. Integrado en sitios de clientes como JLM Detailing. Landing en Astro.',
    image: '/img/proyectos/devhub-turnos.webp',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Supabase'],
    filterTags: ['next', 'react', 'typescript', 'tailwind', 'supabase', 'prisma'],
    status: 'Completado',
    github: `${GH}/devhub-turnos`,
    demo: 'https://turnos.devhub.com.ar/',
  },
  {
    title: 'Pulso',
    shortDesc: 'Ecosistema SportsTech ganador del Hackatón Provincial.',
    fullDesc:
      'Ecosistema digital SportsTech desarrollado para el Hackatón Provincial en el Estadio Bicentenario. Plataforma pensada para conectar y potenciar la experiencia de deportistas y usuarios dentro del ámbito deportivo. Diseño mobile-first.',
    image: '/img/proyectos/pulso.webp',
    tags: ['Astro', 'Tailwind', 'JavaScript'],
    filterTags: ['astro', 'tailwind', 'js'],
    status: 'Completado',
    award: '1er puesto · Hackatón SportsTech 2026',
    github: `${GH}/Pulso`,
    demo: 'https://pulso-amber.vercel.app/',
  },
  {
    title: 'NexoEDU',
    shortDesc: 'Plataforma EdTech ganadora en el Nodo Tecnológico Provincial.',
    fullDesc:
      'Plataforma EdTech desarrollada en el Nodo Tecnológico Provincial. Solución digital enfocada en potenciar la educación a través de la tecnología, con dashboard para el seguimiento de los estudiantes.',
    image: '/img/proyectos/nexoedu.webp',
    tags: ['Astro', 'Tailwind', 'JavaScript'],
    filterTags: ['astro', 'tailwind', 'js'],
    status: 'Completado',
    award: '1er puesto · EdTech Provincial 2026',
    demo: 'https://nexo-edu.netlify.app/',
  },
  {
    title: 'Sistema de Actas Viales',
    shortDesc: 'Digitaliza las actas de tránsito de Policía Vial con firma digital y modo offline.',
    fullDesc:
      'Aplicación para la Dirección de Seguridad Vial (Policía de Catamarca, convenio con la Municipalidad de Huillapima). Digitaliza el acta de infracción: carga en guardia, firma digital del infractor y del actuante, fotos del vehículo, cierre de guardia, procedimientos, relevamientos y un dashboard mensual de estadísticas y recaudación. Mapa geolocalizado de los puestos y modo offline con Service Worker + IndexedDB.',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Supabase', 'Leaflet'],
    filterTags: ['next', 'react', 'typescript', 'tailwind', 'supabase', 'prisma'],
    status: 'Completado',
    github: `${GH}/Policia-vial`,
  },
  {
    title: 'Nahitan POS',
    shortDesc: 'Pedidos por mesa en tiempo real: mozo, caja, comandas e impresión.',
    fullDesc:
      'Sistema de pedidos para la hamburguesería Nahitan Burger\'s. El mozo elige la mesa y carga productos desde el celular; los pedidos llegan a caja en tiempo real con aviso sonoro, se imprime la comanda (manual o automática), se cobra la mesa y se imprime el recibo. Incluye panel de administración y reporte de ventas. PWA instalable.',
    image: '/img/proyectos/nahitan-pos.webp',
    tags: ['Next.js', 'Supabase Realtime', 'PostgreSQL', 'Tailwind'],
    filterTags: ['next', 'react', 'js', 'tailwind', 'supabase'],
    status: 'Completado',
    github: `${GH}/Nahitan-POS`,
    demo: 'https://nahitan-pos.vercel.app/',
  },
  {
    title: "Nahitan Burger's",
    shortDesc: 'Menú online con carrito y pedidos coordinados por WhatsApp.',
    fullDesc:
      "Sitio de pedidos para Nahitan Burger's: menú administrable, carrito y envío del pedido por WhatsApp. Productos gestionados desde un panel con Prisma + Supabase y caché de la home para que cargue rápido sin consultar la base en cada visita.",
    image: '/img/proyectos/nahitan-burgers.webp',
    tags: ['Next.js', 'Prisma', 'Supabase', 'Framer Motion'],
    filterTags: ['next', 'react', 'js', 'tailwind', 'supabase', 'prisma'],
    status: 'Completado',
    github: `${GH}/Nahitan-Burguers`,
    demo: 'https://nahitan-burguers.vercel.app/',
  },
  // ─── E-commerce ───────────────────────────────────────────────
  {
    title: 'Chloe Showroom',
    shortDesc: 'E-commerce de moda femenina con checkout y pagos seguros.',
    fullDesc:
      'E-commerce de moda femenina en Catamarca con catálogo, carrito, cuentas de cliente, checkout con precios calculados en el servidor y panel de administración. SEO con sitemap y robots dinámicos.',
    image: '/img/proyectos/chloe.webp',
    tags: ['Next.js', 'Prisma', 'Supabase', 'Tailwind'],
    filterTags: ['next', 'react', 'js', 'tailwind', 'supabase', 'prisma'],
    status: 'Completado',
    github: `${GH}/chloe-ecommerce`,
    demo: 'https://www.chloeshowroom.com.ar/',
  },
  {
    title: 'JMR E-commerce',
    shortDesc: 'Tienda online completa con carrito, checkout y panel de admin.',
    fullDesc:
      'Tienda online completa para JMR Marroquinería con catálogo de +100 productos, carrito de compras, checkout con pasarela de pagos y panel de administración. Integrada con DevHub POS e imágenes optimizadas con Cloudinary.',
    image: '/img/proyectos/jmr-ecommerce.webp',
    tags: ['Next.js', 'Prisma', 'Supabase', 'Tailwind'],
    filterTags: ['next', 'react', 'js', 'tailwind', 'supabase', 'prisma'],
    status: 'Completado',
    github: `${GH}/jmr-ecommerce`,
    demo: 'https://www.jmrmarroquineria.com.ar/',
  },
  {
    title: 'Hoky Indumentaria',
    shortDesc: 'E-commerce de ropa urbana y streetwear, mobile-first.',
    fullDesc:
      'E-commerce completo para marca de indumentaria urbana: catálogo profesional, carrito, checkout, cuentas de cliente y panel de administración. Experiencia mobile-first pensada para convertir visitas en ventas.',
    image: '/img/proyectos/hoky.webp',
    tags: ['Next.js', 'Prisma', 'Supabase', 'Tailwind'],
    filterTags: ['next', 'react', 'js', 'tailwind', 'supabase', 'prisma'],
    status: 'Completado',
    github: `${GH}/Hoky-ecommerce`,
    demo: 'https://www.hoky.com.ar/',
  },
  {
    title: 'Santi Beni · Motoviajero',
    shortDesc: 'Sitio del viaje de Ushuaia a Alaska en moto, con recorrido en mapa y videos.',
    fullDesc:
      'Sitio para Santi Beni, motoviajero que une Ushuaia con Alaska en una Honda Wave 110cc. Historia, recorrido en mapa interactivo, diario de viaje, galería, sección de aportes y contacto. Los videos se toman del canal de YouTube y el estado "Ahora mismo" de una planilla, y se actualizan solos con ISR de Next.js. Si YouTube o la planilla fallan, el sitio muestra los datos fijos. SEO con sitemap y robots.',
    image: '/img/proyectos/santi-beni.webp',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Leaflet'],
    filterTags: ['next', 'react', 'typescript', 'tailwind'],
    status: 'Completado',
    github: `${GH}/Santi-Beni`,
    demo: 'https://www.santibeni.com.ar/',
  },
  {
    title: 'ARD Suplementos',
    shortDesc: 'Landing + catálogo en vivo y panel de administración de productos.',
    fullDesc:
      'Landing de ARD Suplementos con sección de productos que carga en vivo desde la API, filtros por categoría y consulta por WhatsApp. Panel de administración con login (sesión httpOnly + bcrypt) para cargar, editar y eliminar productos. Backend Node.js + Express con Supabase (Postgres + Storage y políticas RLS).',
    image: '/img/proyectos/ard.webp',
    tags: ['Node', 'Express', 'Supabase', 'JavaScript'],
    filterTags: ['node', 'js', 'supabase'],
    status: 'Completado',
    github: 'https://github.com/Gcatisoft/ard-suplementos',
    demo: 'https://ard-suplementos.vercel.app/',
  },
  {
    title: 'Infinity Brunello',
    shortDesc: 'Tienda online de tecnología y accesorios para celulares.',
    fullDesc:
      'Demo funcional de tienda online de accesorios para celulares (auriculares, cargadores, fundas, vidrios templados). Catálogo, carrito, checkout, cuentas de cliente y panel de administración, con imágenes en Cloudinary y Supabase Auth.',
    tags: ['Next.js', 'Prisma', 'Supabase', 'Cloudinary'],
    filterTags: ['next', 'react', 'js', 'tailwind', 'supabase', 'prisma'],
    status: 'Completado',
    github: `${GH}/infinity-demo`,
  },
  // ─── Sistemas de gestión ──────────────────────────────────────
  {
    title: 'Catamap',
    shortDesc: 'Mapa colaborativo de turismo en Catamarca con +1.400 lugares.',
    fullDesc:
      'Plataforma de turismo sostenible y colaborativo para Catamarca, migrada desde PHP/MySQL a Next.js. Mapa interactivo con más de 1.400 lugares, favoritos, aportes de la comunidad y panel de administración. Imágenes con Cloudinary, mapa con Leaflet y tema claro/oscuro.',
    image: '/img/proyectos/catamap-next.webp',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Supabase', 'Leaflet'],
    filterTags: ['next', 'react', 'typescript', 'tailwind', 'supabase', 'prisma'],
    status: 'Completado',
    github: `${GH}/Catamap-Next`,
    demo: 'https://catamap.vercel.app/',
  },
  {
    title: 'Fintrack',
    shortDesc: 'Finanzas personales: cuentas, deudas, vehículos y estadísticas.',
    fullDesc:
      'Sistema a medida para el control de finanzas personales. Dashboard con estadísticas, ingresos y gastos por categoría, múltiples cuentas, empresas, vehículos y control de deudas. Tests con Vitest.',
    image: '/img/proyectos/fintrack.webp',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Supabase'],
    filterTags: ['next', 'react', 'typescript', 'tailwind', 'supabase', 'prisma'],
    status: 'Completado',
    github: `${GH}/financia-app`,
    demo: 'https://financia-app-phi.vercel.app/',
  },
  {
    title: 'LeoCash',
    shortDesc: 'Gestión de préstamos y cobros con sistema de puntos para clientes.',
    fullDesc:
      'Sistema a medida para prestamista: control de préstamos y cobros (diarios, semanales o mensuales), sistema de puntos para clientes y acceso privado de clientes mediante DNI o correo.',
    image: '/img/proyectos/leocash.webp',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Supabase'],
    filterTags: ['next', 'react', 'typescript', 'tailwind', 'supabase', 'prisma'],
    status: 'Completado',
    github: `${GH}/leocash-cobrosapp`,
  },
  {
    title: 'Black Hub · Kuntur Benefits',
    shortDesc: 'Membresías y beneficios para socios de gimnasio y comercios adheridos.',
    fullDesc:
      'Plataforma de membresías para el box Blackfit Kuntur: socios, coaches, comercios adheridos y beneficiarios, control de membresías vencidas y sincronización de socios con NOA Virtual. La demo muestra el ecosistema de beneficios para socios.',
    image: '/img/proyectos/kuntur-benefits.webp',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Supabase'],
    filterTags: ['next', 'react', 'typescript', 'tailwind', 'supabase', 'prisma'],
    status: 'Completado',
    github: `${GH}/Blackfit-Kuntur`,
    demo: 'https://demo-crossfit-benefits.netlify.app/',
  },
  {
    title: 'Librerías Escuela',
    shortDesc: 'Pedidos de útiles escolares en .NET + AWS, sincronizado con Tango.',
    fullDesc:
      'Sistema web para gestionar pedidos de útiles y libros escolares: listas por alumno, artículos con precios e imágenes, usuarios y reportes en PDF. ASP.NET Core con Razor Pages y Web API sobre AWS Lambda + API Gateway, imágenes en S3 y Entity Framework con MySQL. Incluye un servicio de Windows que sincroniza los artículos desde Tango Gestión.',
    tags: ['ASP.NET Core', 'C#', 'MySQL', 'AWS'],
    filterTags: ['dotnet', 'mysql'],
    status: 'Completado',
    github: 'https://github.com/Gcatisoft/Libreria',
  },
  {
    title: 'JMR POS',
    shortDesc: 'Punto de venta e inventario en tiempo real con reportes.',
    fullDesc:
      'Sistema integral de gestión comercial para JMR Marroquinería: punto de venta, inventario, movimientos de stock, usuarios y roles, alertas de bajo stock y dashboard con métricas.',
    image: '/img/proyectos/jmr-pos.webp',
    tags: ['Next.js', 'Prisma', 'React', 'Tailwind'],
    filterTags: ['next', 'react', 'js', 'tailwind', 'prisma'],
    status: 'Completado',
    github: `${GH}/jmr-stock`,
    demo: 'https://jmr-stock.vercel.app/',
  },
  {
    title: 'Mis Viajes en Moto',
    shortDesc: 'Bitácora privada de viajes: fotos, rutas GPX en mapa y estadísticas.',
    fullDesc:
      'Bitácora personal de viajes en moto: álbumes de fotos y videos, kilómetros, odómetro, rutas GPX sobre el mapa y estadísticas. Optimiza automáticamente las fotos al subirlas a Cloudinary. App instalable (PWA) con acceso privado.',
    image: '/img/proyectos/moto-viajes.webp',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Leaflet'],
    filterTags: ['next', 'react', 'typescript', 'tailwind', 'supabase'],
    status: 'Completado',
    github: `${GH}/moto-viaje`,
  },
  // ─── Webs institucionales y landings ──────────────────────────
  {
    title: 'Tokyo Deco',
    shortDesc: 'E-commerce de artesanías y textiles con estética japonesa.',
    fullDesc:
      'E-commerce de decoración, artesanías y textiles en Catamarca. Catálogo de productos, carrito, checkout y pedidos por WhatsApp, conectado a su sistema de punto de venta.',
    image: '/img/proyectos/tokyo-deco.webp',
    tags: ['Next.js', 'React', 'Supabase', 'Tailwind'],
    filterTags: ['next', 'react', 'tailwind', 'supabase'],
    status: 'Completado',
    demo: 'https://tokyo-deco.devhub.com.ar/',
  },
  {
    title: 'Vista Montaña Hospedaje',
    shortDesc: 'Sitio de alquileres vacacionales con galería y reservas por WhatsApp.',
    fullDesc:
      'Sitio de alquileres vacacionales con galería de imágenes, información detallada de cabañas, precios por temporada y consultas vía WhatsApp para facilitar reservas. SEO turístico optimizado y responsive.',
    image: '/img/proyectos/vista-montana.webp',
    tags: ['Next.js', 'React', 'Supabase', 'Tailwind'],
    filterTags: ['next', 'react', 'js', 'tailwind', 'supabase'],
    status: 'Completado',
    github: `${GH}/VistaMontana`,
    demo: 'https://vista-montana.devhub.com.ar/',
  },
  {
    title: 'DevHub Institucional',
    shortDesc: 'Web de mi agencia DevHub. 100/100 PageSpeed.',
    fullDesc:
      'Web corporativa de DevHub con portfolio de proyectos, servicios y formulario de contacto. Optimizada para conversión y velocidad máxima: 100/100 PageSpeed, SEO completo, Schema.org y Open Graph.',
    image: '/img/proyectos/devhub.webp',
    tags: ['Astro', 'Tailwind', 'Three.js', 'SEO'],
    filterTags: ['astro', 'tailwind', 'js'],
    status: 'Completado',
    github: `${GH}/devhub`,
    demo: 'https://www.devhub.com.ar/',
  },
  {
    title: 'JLM Detailing',
    shortDesc: 'Landing de detailing automotriz con reserva de turnos integrada.',
    fullDesc:
      'Landing page para servicio de detailing automotriz con reserva de turnos integrada mediante DevHub Turnos. Servicios, galería de trabajos y botón directo de reserva.',
    image: '/img/proyectos/jlm-detailing.webp',
    tags: ['Astro', 'Tailwind', 'DevHub Turnos'],
    filterTags: ['astro', 'tailwind', 'js'],
    status: 'Completado',
    github: `${GH}/demo-detailing`,
    demo: 'https://demo-detailing-cta.vercel.app/',
  },
  {
    title: 'ADV SRL',
    shortDesc: 'Sitio institucional para empresa de hormigón elaborado.',
    fullDesc:
      'Sitio institucional de ADV SRL (hormigón elaborado, bombeo y laboratorio) en Catamarca. Sitio estático sin dependencias, con animaciones, galería de obras y formulario de presupuesto que se envía por WhatsApp.',
    image: '/img/proyectos/adv-srl.webp',
    tags: ['HTML', 'CSS', 'JavaScript'],
    filterTags: ['js'],
    status: 'Completado',
    github: `${GH}/adv-srl`,
  },
  {
    title: 'Good Flight',
    shortDesc: 'Landing para curso de Tripulante de Cabina de Pasajeros.',
    fullDesc:
      'Landing institucional para academia de formación aeronáutica en Mendoza. Presenta el curso de Tripulante de Cabina de Pasajeros con título oficial ANAC, cronograma de materias, galería de prácticas e inscripción vía WhatsApp.',
    image: '/img/proyectos/good-flight.webp',
    tags: ['Astro', 'Tailwind', 'SEO'],
    filterTags: ['astro', 'tailwind'],
    status: 'Completado',
    github: `${GH}/good-flight`,
  },
  {
    title: 'Black Burger Catálogo',
    shortDesc: 'Menú digital para hamburguesería, liviano y fácil de actualizar.',
    fullDesc:
      'Landing de menú digital para hamburguesería artesanal. Catálogo con imágenes, descripciones y precios fáciles de actualizar, diseño oscuro y carga ultra rápida.',
    image: '/img/proyectos/black-burger.webp',
    tags: ['HTML', 'CSS', 'JavaScript'],
    filterTags: ['js'],
    status: 'Completado',
    demo: 'https://blackburger-catalogo.netlify.app/',
  },
  {
    title: 'Unión Catamarqueña de Karate-Do',
    shortDesc: 'Propuesta de sitio para la federación: torneos, ranking y dojos.',
    fullDesc:
      'Propuesta de sitio oficial para la federación de Karate-Do de Catamarca: calendario de torneos, ranking provincial, directorio de dojos, registro de competidores y panel de inicio de sesión. Demo presentada al cliente.',
    image: '/img/proyectos/uck.webp',
    tags: ['HTML', 'CSS', 'JavaScript'],
    filterTags: ['js'],
    status: 'Propuesta',
    github: `${GH}/Demo-UCK`,
    demo: 'https://demo-uck-do.netlify.app/',
  },
  {
    title: 'Bonitta Studio',
    shortDesc: 'Propuesta de sitio para centro de depilación láser.',
    fullDesc:
      'Propuesta de sitio institucional para especialista en depilación láser y cera: servicios, resultados, nosotros y contacto para reservar turnos. Demo presentada al cliente.',
    image: '/img/proyectos/bonitta-studio.webp',
    tags: ['HTML', 'CSS', 'JavaScript'],
    filterTags: ['js'],
    status: 'Propuesta',
    github: `${GH}/bonitta-studio`,
    demo: 'https://demo-bonittastudio.netlify.app/',
  },
  {
    title: 'Portfolio Personal',
    shortDesc: 'Este portfolio, hecho con Astro y Tailwind CSS.',
    fullDesc:
      'Portfolio personal desarrollado con Astro para máxima performance: zero JS por defecto, SVGs inline e imágenes optimizadas en build. Dark/light mode, filtrado de proyectos, modales y animaciones con Vanilla JS. TypeScript + Tailwind CSS.',
    image: '/img/proyectos/portfolio.webp',
    tags: ['Astro', 'Tailwind', 'TypeScript', 'SEO'],
    filterTags: ['astro', 'tailwind', 'typescript', 'js'],
    status: 'Completado',
    github: `${GH}/PortfolioMe`,
    demo: '/',
  },
  // ─── Proyectos de formación ───────────────────────────────────
  {
    title: 'Gonflix',
    shortDesc: 'Plataforma de streaming completa (Full Stack).',
    fullDesc:
      'Plataforma de streaming desarrollada con el ecosistema JavaScript. Registro seguro (verificación por email con Nodemailer y JWT), perfiles personalizados, lista de favoritos y catálogo de películas.',
    image: '/img/proyectos/gonflix.webp',
    tags: ['React', 'Node', 'MongoDB', 'Tailwind'],
    filterTags: ['react', 'node', 'mongodb', 'tailwind', 'js'],
    status: 'Completado',
    githubFE: `${GH}/Gonflix-Front`,
    githubBE: `${GH}/Gonflix-Backend`,
    demo: 'https://gonflix.netlify.app/',
  },
  {
    title: 'Catamap (v1 PHP)',
    shortDesc: 'Primera versión de Catamap en PHP y MySQL.',
    fullDesc:
      'Primera versión de la plataforma de turismo colaborativo para Catamarca, desarrollada con PHP, MySQL y Bootstrap. Mapa interactivo para visibilizar atractivos turísticos poco convencionales. Luego migrada a Next.js.',
    image: '/img/proyectos/catamap.webp',
    tags: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    filterTags: ['js', 'php', 'mysql'],
    status: 'Completado',
    github: `${GH}/Catamap`,
  },
  {
    title: 'Rick and Morty Page',
    shortDesc: 'Buscador de personajes utilizando la API de Rick & Morty.',
    fullDesc:
      'Aplicación que consume la API pública de Rick and Morty. Permite buscar personajes con filtros avanzados y paginación.',
    image: '/img/proyectos/rick-and-morty.webp',
    tags: ['React', 'Tailwind', 'JavaScript'],
    filterTags: ['react', 'tailwind', 'js'],
    status: 'Completado',
    github: `${GH}/Modulo-4-React-Sprint-4`,
    demo: 'https://rickandmortygon.netlify.app',
  },
  {
    title: 'CTA GAMING React',
    shortDesc: 'E-commerce de productos gaming desarrollado en React.',
    fullDesc:
      'Proyecto final de React para Coderhouse. E-commerce con carrito de compras y catálogo de productos gaming, integrado con Firebase.',
    image: '/img/proyectos/cta-gaming-react.webp',
    tags: ['React', 'Firebase', 'Bootstrap', 'JavaScript'],
    filterTags: ['react', 'firebase', 'js', 'sass'],
    status: 'Completado',
    github: `${GH}/ReactEcommerceProyectoFinal`,
  },
  {
    title: 'CTA GAMING JS',
    shortDesc: 'E-commerce en JavaScript Vanilla con carrito de compras.',
    fullDesc:
      'Proyecto final del curso de JavaScript de Coderhouse. E-commerce con lógica de carrito y stock hecha en Vanilla JS.',
    image: '/img/proyectos/cta-gaming-js.webp',
    tags: ['JavaScript', 'Bootstrap'],
    filterTags: ['js'],
    status: 'Completado',
    github: `${GH}/ProyectoCoderJavascript`,
    demo: 'https://ctagaming.netlify.app',
  },
  {
    title: 'JMR Marroquinería (v1)',
    shortDesc: 'Primera web para JMR Marroquinería, con Bootstrap y SASS.',
    fullDesc:
      'Mi primer proyecto web, creado para JMR Marroquinería. Maquetado responsive con HTML, CSS, SASS y Bootstrap.',
    image: '/img/proyectos/jmr-v1.webp',
    tags: ['Bootstrap', 'SASS'],
    filterTags: ['sass'],
    status: 'Completado',
    github: `${GH}/Proyecto-Final-Desarrolo-Web-Coder`,
    demo: 'https://jmrmarroquineria.netlify.app',
  },
];
