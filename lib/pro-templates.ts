export const proTemplates: Record<string, any> = {
  gym: {
    content: [
      {
        type: 'Hero',
        props: {
          id: 'hero-gym',
          title: 'Transform Your Body',
          subtitle: 'Join the best fitness center in town.',
          bgImage:
            'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=2000&q=80',
          fullHeight: true,
        },
      },
      {
        type: 'Heading',
        props: {
          id: 'h-gym',
          text: 'Our Training Programs',
          align: 'text-center',
        },
      },
      {
        type: 'ProductGrid',
        props: {
          id: 'grid-gym',
          numProducts: '3',
          p1_title: 'Personal Training',
          p1_price: 'Learn More',
          p1_image:
            'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
          p2_title: 'Strength Area',
          p2_price: 'Learn More',
          p2_image:
            'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80',
          p3_title: 'Cardio Zone',
          p3_price: 'Learn More',
          p3_image:
            'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&q=80',
        },
      },
    ],
  },
  hotel: {
    content: [
      {
        type: 'Hero',
        props: {
          id: 'hero-hotel',
          title: 'Welcome to Grand Palace',
          subtitle: 'Experience luxury like never before.',
          bgImage:
            'https://images.unsplash.com/photo-1542314831-c6a4d14b83b3?w=2000&q=80',
          fullHeight: true,
        },
      },
      {
        type: 'Heading',
        props: {
          id: 'h-hotel',
          text: 'Our Featured Rooms',
          align: 'text-center',
        },
      },
      {
        type: 'ProductGrid',
        props: {
          id: 'grid-hotel',
          numProducts: '3',
          p1_title: 'Deluxe Suite',
          p1_price: '$199/night',
          p1_image:
            'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80',
          p2_title: 'Executive Room',
          p2_price: '$299/night',
          p2_image:
            'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
          p3_title: 'Presidential Suite',
          p3_price: '$499/night',
          p3_image:
            'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
        },
      },
    ],
  },
  school: {
    content: [
      {
        type: 'Hero',
        props: {
          id: 'hero-edu',
          title: 'Welcome to Our School',
          subtitle: 'Empowering students for a bright future.',
          bgImage:
            'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=2000&q=80',
          fullHeight: true,
        },
      },
      {
        type: 'Heading',
        props: { id: 'h-edu', text: 'Our Top Programs', align: 'text-center' },
      },
      {
        type: 'ProductGrid',
        props: {
          id: 'grid-edu',
          numProducts: '3',
          p1_title: 'Science Lab',
          p1_price: 'Explore',
          p1_image:
            'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80',
          p2_title: 'Library',
          p2_price: 'Read',
          p2_image:
            'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=80',
          p3_title: 'Sports Arena',
          p3_price: 'Play',
          p3_image:
            'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80',
        },
      },
    ],
  },
  software: {
    content: [
      {
        type: 'Hero',
        props: {
          id: 'hero-soft',
          title: 'Building The Future of Tech',
          subtitle: 'We create software that scales with your business.',
          bgImage:
            'https://images.unsplash.com/photo-1518770660439-4636190af475?w=2000&q=80',
          fullHeight: false,
        },
      },
      {
        type: 'Heading',
        props: {
          id: 'h-soft',
          text: 'Our Products & Services',
          align: 'text-center',
        },
      },
      {
        type: 'ProductGrid',
        props: {
          id: 'grid-soft',
          numProducts: '3',
          p1_title: 'Cloud Analytics',
          p1_price: 'Starting at $99',
          p1_image:
            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
          p2_title: 'Workflow Automation',
          p2_price: 'Starting at $149',
          p2_image:
            'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800&q=80',
          p3_title: 'AI Integration',
          p3_price: 'Custom',
          p3_image:
            'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
        },
      },
    ],
  },
  ecommerce: {
    content: [
      {
        type: 'Hero',
        props: {
          id: 'hero-ecom',
          title: 'Summer Collection 2024',
          subtitle: 'Discover our latest trends.',
          bgImage:
            'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=2000&q=80',
          fullHeight: true,
        },
      },
      {
        type: 'Heading',
        props: { id: 'h-ecom', text: 'Trending Now', align: 'text-center' },
      },
      {
        type: 'ProductGrid',
        props: {
          id: 'grid-ecom',
          numProducts: '3',
          p1_title: 'Classic Shirt',
          p1_price: '$49.99',
          p1_image:
            'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
          p2_title: 'Leather Jacket',
          p2_price: '$199.99',
          p2_image:
            'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80',
          p3_title: 'Denim Jeans',
          p3_price: '$79.99',
          p3_image:
            'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80',
        },
      },
    ],
  },
};
