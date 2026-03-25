export interface ProjectMeta {
  name?: string
  category?: string
  description?: string
  tags?: string[]
  status?: string
  color?: string
  url?: string
  image?: string
}

/**
 * Keyed by the exact GitHub repository name (repo.name from the API).
 * Any field left undefined falls back to GitHub data at build time.
 *
 * To add a new project: push the repo to GitHub and add an entry here.
 * The key must match repo.name exactly (case-sensitive).
 */
export const projectsMeta: Record<string, ProjectMeta> = {
  'dona-any-pos': {
    name: 'Doña Any',
    category: 'Sistema POS · Distribución B2B',
    description:
      'Portal de pedidos mayoristas con gestión de mesas, menú digital, órdenes en tiempo real y panel administrativo. Reemplazó 100% el proceso manual de toma de pedidos.',
    tags: ['Next.js', 'Prisma', 'SQLite', 'Tailwind'],
    status: 'En producción',
    color: '#C9A84C',
    url: 'https://donnaany.com',
    image: '/mockups/dona-any-1.png',
  },
  'Agenda-Allamey': {
    name: 'Agenda Allamey',
    category: 'Portal Clínico · Psicología',
    description:
      'Plataforma para consultorio psicológico: agendamiento de citas, fichas de pacientes, consentimientos digitales y acceso diferenciado por roles (psicóloga / paciente).',
    tags: ['Next.js', 'NextAuth', 'Prisma', 'Nodemailer'],
    status: 'Deploy',
    color: '#0AABB4',
    url: 'https://psicoallameysanz.com',
    image: '/mockups/allamey-1.png',
  },
  'ContaEmprendedor': {
    name: 'ContaEmprendedor',
    category: 'Portal Contable · Gestión Documental',
    description:
      'Plataforma contable para Carias Galindo & Asociados: portal de clientes con roles diferenciados, gestión documental con IA, módulo de remuneraciones y generación de archivos Previred.',
    tags: ['Next.js', 'Supabase', 'TypeScript', 'PostgreSQL'],
    status: 'Deploy',
    color: '#D4AF37',
    url: 'https://srv1485601.hstgr.cloud/',
    image: '/mockups/conta-1.jpg',
  },
  'fabrica-lasanas': {
    name: 'Fábrica de Lasañas',
    category: 'Sistema de pedidos · Producción artesanal',
    description:
      'Plataforma B2B para gestión de pedidos artesanales con cálculo de precios por volumen, seguimiento de estado y administración de clientes mayoristas.',
    tags: ['Next.js', 'Prisma', 'SQLite'],
    status: 'En producción',
    color: '#C9A84C',
    url: 'https://donnaany.com',
    image: '/mockups/lasanas-1.png',
  },
  'bambu': {
    name: 'Bambu',
    category: 'E-commerce · Decoración',
    status: 'En construcción',
    color: '#4CAF50',
  },
}
