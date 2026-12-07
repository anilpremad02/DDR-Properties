



const up = (p) => (`properties/${p}`)

const HOMES =
  'Palm View Homes is a premium independent housing project that offers luxury, privacy, and contemporary design. Built with high-quality materials and modern architecture, these homes provide an elegant and comfortable living experience.'
const HOMES_PLAN =
  'Palm View Homes is a premium independent housing project that offers luxury, privacy, and contemporary design. Built with high-quality materials and modern architecture, these homes provide an elegant and comfortable living experience. Surrounded by greenery and located in a peaceful neighborhood, the project is ideal for homeowners seeking spacious living along with long-term investment value.'
const METRO =
  'Metro Business Park is a modern commercial development designed to meet the needs of offices, retail spaces, and corporate establishments. Its strategic location and excellent road connectivity make it a preferred choice for businesses.'

export const projects = {
  5: {
    id: 5,
    name: 'The Royal Palms',
    slug: 'the-royal-palms',
    category: 'Residential',
    short: 'Palm View Homes is a premium independent housing project that offers luxury, pri...',
    image: up('main/1769765922_main.webp'),
    imageFallback: '/projectgallary2.webp',
    description: HOMES,
    details: {
      'Project Name': 'The Royal Palms',
      'Property Type': 'Residential',
      'Total Area': '700sq.ft',
      'Project Status': 'Completed',
      Location: 'SFS MANSAROVER',
      'Property Status': 'RERA Approved',
      Legality: 'JDA',
    },
    planTitle: 'LAND PLAN',
    planText: HOMES_PLAN,
    plan: up('plan/1769765922_plan.webp'),
    planFallback: '/floor-plan.webp',
    pdf: up('plan/1769765923_plan.pdf'),
    pdfFallback: '/pdfplan.pdf',
    video: '/kkk.mp4',
    videoThumb: '/kkk.png',
    gallery: [up('gallery/1769765923_0.webp'), up('gallery/1769765924_1.webp'), up('gallery/1769765925_2.webp')],
  },
  4: {
    id: 4,
    name: 'Palm View Homes',
    slug: 'palm-view-homes',
    category: 'Villa',
    short: 'Metro Business Park is a modern commercial development designed to meet the need...',
    image: up('main/1769765533_main.webp'),
    imageFallback: '/projectgallary3.webp',
    description: `${METRO} The project features contemporary infrastructure, ample parking, and a professional environment, making it suitable for startups as well as established companies.`,
    details: {
      'Project Name': 'Palm View Homes',
      'Property Type': 'Villa',
      'Total Area': '5000sq.ft',
      'Project Status': 'Completed',
      Location: 'Vijay path , mansarover',
      'Property Status': 'JDA',
      Legality: 'RERA Approved',
    },
    planTitle: '4 BHK FLOOR',
    planText: METRO,
    plan: up('plan/1769765534_plan.webp'),
    planFallback: '/floor-plan.webp',
    pdf: up('plan/1769765534_plan.pdf'),
    pdfFallback: '/pdfplan.pdf',
    video: '/kkk.mp4',
    videoThumb: '/kkk.png',
    gallery: [
      up('gallery/1769765534_0.webp'),
      up('gallery/1769765535_1.webp'),
      up('gallery/1769765535_2.webp'),
      up('gallery/1769765535_3.webp'),
      up('gallery/1769765536_4.webp'),
    ],
  },
  3: {
    id: 3,
    name: 'Silver Heights Apartments',
    slug: 'silver-heights-apartments',
    category: 'Villa',
    short: 'Palm View Homes is a premium independent housing project that offers luxury, pri...',
    image: up('main/1769765155_main.webp'),
    imageFallback: '/projectgallary2.webp',
    description: `${HOMES} Surrounded by greenery and located in a peaceful neighborhood, the project is ideal for homeowners seeking spacious living along with long-term investment value.`,
    details: {
      'Project Name': 'Silver Heights Apartments',
      'Property Type': 'Villa',
      'Total Area': '2100 sq.ft',
      'Project Status': 'Completed',
      Location: 'agra',
      'Property Status': 'RERA Approved',
      Legality: 'JDA',
    },
    planTitle: 'Floor Plan',
    planText: HOMES_PLAN,
    plan: up('plan/1769765155_plan.webp'),
    planFallback: '/floor-plan.webp',
    pdf: up('plan/1769765155_plan.pdf'),
    pdfFallback: '/pdfplan.pdf',
    video: '/kkk.mp4',
    videoThumb: '/kkk.png',
    gallery: [
      up('gallery/1769765155_0.webp'),
      up('gallery/1769765157_1.webp'),
      up('gallery/1769765157_2.webp'),
      up('gallery/1769765157_3.webp'),
      up('gallery/1769765157_4.webp'),
      up('gallery/1769765158_5.webp'),
    ],
  },

  2: {
    id: 2,
    name: 'Green Valley Residency',
    slug: 'green-valley-residency',
    category: 'Residential',
    short: 'Green Valley Residency is a thoughtfully designed residential project located in...',
    image: up('main/1769758758_main.webp'),
    imageFallback: '/projectitem.webp',
    description:
      'Green Valley Residency is a thoughtfully designed residential project located in a calm, well-connected neighborhood. It offers spacious homes, landscaped surroundings and modern amenities.', // TODO: asli text
    details: {
      'Project Name': 'Green Valley Residency',
      'Property Type': 'Residential',
      'Total Area': '2400 sq.ft',        // TODO
      'Project Status': 'Ongoing',       // TODO
      Location: 'Jaipur',                // TODO
      'Property Status': 'RERA Approved',
      Legality: 'JDA',
    },
    planTitle: 'Floor Plan',
    planText:
      'Green Valley Residency is a thoughtfully designed residential project located in a calm, well-connected neighborhood.', // TODO
    plan: '/floor-plan.webp',
    planFallback: '/floor-plan.webp',
    pdf: '/pdfplan.pdf',
    pdfFallback: '/pdfplan.pdf',
    video: '/kkk.mp4',
    videoThumb: '/kkk.png',
    gallery: ['/projectitem.webp', '/project%20gallary4.png', '/projectgalary5.jpg'],
  },
}


export const projectList = [5, 4, 3, 2].map((id) => projects[id])

// ----- Lookup helpers -----
export const getProjectById = (id) => projects[Number(id)] || null
export const getProjectBySlug = (slug) =>
  Object.values(projects).find((p) => p.slug === String(slug).toLowerCase()) || null
export const getProjectByName = (name) =>
  Object.values(projects).find((p) => p.name.toLowerCase() === String(name).toLowerCase()) || null

// "5" ya "the-royal-palms" ya "The Royal Palms" - kuch bhi chale
export const findProject = (key) =>
  getProjectById(key) || getProjectBySlug(key) || getProjectByName(decodeURIComponent(String(key)))

export const projectUrl = (p) => `/project/${p.id}/${p.slug}`
