// 1. Naye 24 Templates (Gallery ke liye)
export const templatesData: Record<
  string,
  { name: string; category: string; thumbnail: string }
> = {
  'ecom-modern': {
    name: 'Modern Store',
    category: 'Online Store',
    thumbnail: 'https://picsum.photos/seed/ecom-modern/400/300',
  },
  'ecom-minimal': {
    name: 'Minimal Shop',
    category: 'Online Store',
    thumbnail: 'https://picsum.photos/seed/ecom-minimal/400/300',
  },
  'ecom-fashion': {
    name: 'Fashion Boutique',
    category: 'Online Store',
    thumbnail: 'https://picsum.photos/seed/ecom-fashion/400/300',
  },
  'ecom-electronics': {
    name: 'Electronics Store',
    category: 'Online Store',
    thumbnail: 'https://picsum.photos/seed/ecom-electronics/400/300',
  },
  'ecom-jewelry': {
    name: 'Jewelry Shop',
    category: 'Online Store',
    thumbnail: 'https://picsum.photos/seed/ecom-jewelry/400/300',
  },

  'svc-consulting': {
    name: 'Consulting Agency',
    category: 'Services',
    thumbnail: 'https://picsum.photos/seed/svc-consulting/400/300',
  },
  'svc-cleaning': {
    name: 'Cleaning Service',
    category: 'Services',
    thumbnail: 'https://picsum.photos/seed/svc-cleaning/400/300',
  },
  'svc-plumbing': {
    name: 'Plumbing Service',
    category: 'Services',
    thumbnail: 'https://picsum.photos/seed/svc-plumbing/400/300',
  },
  'svc-marketing': {
    name: 'Marketing Agency',
    category: 'Services',
    thumbnail: 'https://picsum.photos/seed/svc-marketing/400/300',
  },

  'port-developer': {
    name: 'Developer Portfolio',
    category: 'Portfolio',
    thumbnail: 'https://picsum.photos/seed/port-developer/400/300',
  },
  'port-designer': {
    name: 'Designer Portfolio',
    category: 'Portfolio',
    thumbnail: 'https://picsum.photos/seed/port-designer/400/300',
  },
  'port-photographer': {
    name: 'Photographer Portfolio',
    category: 'Portfolio',
    thumbnail: 'https://picsum.photos/seed/port-photographer/400/300',
  },
  'port-artist': {
    name: 'Artist Portfolio',
    category: 'Portfolio',
    thumbnail: 'https://picsum.photos/seed/port-artist/400/300',
  },
  'port-freelancer': {
    name: 'Freelancer Portfolio',
    category: 'Portfolio',
    thumbnail: 'https://picsum.photos/seed/port-freelancer/400/300',
  },

  'blog-personal': {
    name: 'Personal Blog',
    category: 'Blog',
    thumbnail: 'https://picsum.photos/seed/blog-personal/400/300',
  },
  'blog-tech': {
    name: 'Tech Blog',
    category: 'Blog',
    thumbnail: 'https://picsum.photos/seed/blog-tech/400/300',
  },
  'blog-travel': {
    name: 'Travel Blog',
    category: 'Blog',
    thumbnail: 'https://picsum.photos/seed/blog-travel/400/300',
  },
  'blog-food': {
    name: 'Food Blog',
    category: 'Blog',
    thumbnail: 'https://picsum.photos/seed/blog-food/400/300',
  },
  'blog-news': {
    name: 'News Magazine',
    category: 'Blog',
    thumbnail: 'https://picsum.photos/seed/blog-news/400/300',
  },

  'sch-clinic': {
    name: 'Clinic Booking',
    category: 'Scheduling',
    thumbnail: 'https://picsum.photos/seed/sch-clinic/400/300',
  },
  'sch-salon': {
    name: 'Salon Booking',
    category: 'Scheduling',
    thumbnail: 'https://picsum.photos/seed/sch-salon/400/300',
  },
  'sch-fitness': {
    name: 'Fitness Classes',
    category: 'Scheduling',
    thumbnail: 'https://picsum.photos/seed/sch-fitness/400/300',
  },
  'sch-tutor': {
    name: 'Tutor Booking',
    category: 'Scheduling',
    thumbnail: 'https://picsum.photos/seed/sch-tutor/400/300',
  },
  'sch-restaurant': {
    name: 'Restaurant Reservation',
    category: 'Scheduling',
    thumbnail: 'https://picsum.photos/seed/sch-restaurant/400/300',
  },
};

// 2. Default Data (Editor ke liye)
export const defaultEmptyData = {
  content: [],
  root: {
    props: {
      title: 'My Site',
      description: '',
    },
  },
};

// 3. About Template (Pages/actions.ts ke liye)
export const aboutTemplate = {
  content: [
    {
      type: 'Hero',
      props: {
        title: 'About Us',
        description: 'We are a team of passionate creators.',
      },
    },
    {
      type: 'Text',
      props: {
        text: 'Our journey started in 2024 with a mission to build great websites.',
      },
    },
  ],
  root: {
    props: {
      title: 'About Us',
      description: 'Learn more about our company.',
    },
  },
};

// 4. Contact Template (Pages/actions.ts ke liye)
export const contactTemplate = {
  content: [
    {
      type: 'Hero',
      props: {
        title: 'Contact Us',
        description: 'Get in touch with our team.',
      },
    },
    {
      type: 'ContactForm',
      props: {
        email: 'hello@example.com',
        phone: '+1 234 567 890',
      },
    },
  ],
  root: {
    props: {
      title: 'Contact Us',
      description: 'Reach out to us for any inquiries.',
    },
  },
};
