export const navItems = [
  {
    label: 'Products',
    slug: 'products',
    megaMenu: {
      columns: [
        {
          title: 'Website',
          links: [
            { label: 'iManage', slug: 'products' },
            { label: 'BzCtrl', slug: 'bzctrl' },
            { label: 'ACEPnP', slug: 'acepnp' },
          ],
        },
        {
          title: 'Tools',
          links: [
            { label: 'iManage', slug: 'products' },
            { label: 'BzCtrl', slug: 'bzctrl' },
            { label: 'ACEPnP', slug: 'acepnp' },
          ],
        },
        {
          title: 'Marketing',
          links: [
            { label: 'iManage', slug: 'products' },
            { label: 'BzCtrl', slug: 'bzctrl' },
            { label: 'ACEPnP', slug: 'acepnp' },
          ],
        },
      ],
      promos: [
        {
          title: 'Build with AI',
          desc: 'Create a personalized website',
          img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
        },
        {
          title: 'Logicmines for Pros',
          desc: 'Powerful enough for agencies',
          img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop',
        },
      ],
    },
  },
  { label: 'Solutions', slug: 'solutions' },
  { label: 'Resources', slug: 'resources' },
];

export const footerCols = [
  {
    title: 'Product',
    links: [
      { label: 'Websites', slug: 'products' },
      { label: 'AI Builder', slug: 'products' },
      { label: 'Online Stores', slug: 'products' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', slug: 'about' },
      { label: 'Careers', slug: 'about' },
      { label: 'Contact', slug: 'contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', slug: 'resources' },
      { label: 'Help Center', slug: 'resources' },
      { label: 'Community', slug: 'resources' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', slug: 'privacy' },
      { label: 'Terms', slug: 'terms' },
      { label: 'Cookies', slug: 'cookies' },
    ],
  },
];

export const pagesData: Record<
  string,
  { title: string; subtitle: string; items: { title: string; desc: string }[] }
> = {
  products: {
    title: 'Products',
    subtitle: 'Everything you need to build, launch, and grow online.',
    items: [
      { title: 'Website Editing', desc: 'Drag-and-drop builder.' },
      { title: 'Design Intelligence', desc: 'AI-powered design.' },
      { title: 'Business Email', desc: 'Custom email address.' },
      { title: 'Domains', desc: 'Unique domain names.' },
    ],
  },
  solutions: {
    title: 'Solutions',
    subtitle: 'Built for every industry and business size.',
    items: [
      { title: 'Web Development', desc: 'Modern responsive websites.' },
      { title: 'Mobile Apps', desc: 'iOS and Android apps.' },
      { title: 'Custom Software', desc: 'CRM, inventory, dashboards.' },
      { title: 'AI & Automation', desc: 'Smart workflows.' },
    ],
  },
  resources: {
    title: 'Resources',
    subtitle: 'Guides, community, and tools to help you succeed.',
    items: [
      { title: 'Help Center', desc: 'FAQs and guides.' },
      { title: 'Blog', desc: 'Tips and updates.' },
      { title: 'Community', desc: 'Connect with creators.' },
    ],
  },
  bzctrl: {
    title: 'BzCtrl',
    subtitle: 'AI website builder for modern businesses.',
    items: [{ title: 'AI Builder', desc: 'Create sites with AI.' }],
  },
  acepnp: {
    title: 'ACEPnP',
    subtitle: 'Plug-and-play tools.',
    items: [{ title: 'ACEPnP', desc: 'Ready-to-use tools.' }],
  },
  about: {
    title: 'About Logic Mines',
    subtitle: '15+ years of IT expertise, serving clients worldwide.',
    items: [
      { title: 'Our Mission', desc: 'Connect clients with experts.' },
      { title: '15+ Years', desc: 'Proven experience.' },
      { title: '200+ Clients', desc: 'Global clients.' },
    ],
  },
  contact: {
    title: 'Contact Us',
    subtitle: 'Reach out to our team.',
    items: [
      { title: 'Support', desc: 'support@logicmines.com' },
      { title: 'Sales', desc: 'sales@logicmines.com' },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Your privacy matters.',
    items: [],
  },
  terms: {
    title: 'Terms of Service',
    subtitle: 'Terms and conditions.',
    items: [],
  },
  cookies: {
    title: 'Cookie Policy',
    subtitle: 'How we use cookies.',
    items: [],
  },
};
