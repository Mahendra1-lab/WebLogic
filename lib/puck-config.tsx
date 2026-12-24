// puck-config.tsx
'use client';

import { Config, DropZone } from '@measured/puck';
import ImageUploadField from './ImageUploadField';
import ColorPickerField from './ColorPickerField';
import { useCart } from '@/app/[tenantSlug]/context/CartContext';
import FormRenderer from './FormRenderer';
import FormBuilderUI from './FormBuilderUI';
import SolarCalculatorUI from './SolarCalculatorUI';
import BusinessHoursUI from './BusinessHoursUI';
import RichTextField from './RichTextField'; // 👈 YE LINE ADD KAREIN
import FormFlowEmbed from './FormFlowEmbed';

// 👇 1. Animation Options
const animationOptions = [
  { label: 'None', value: 'none' },
  { label: 'Fade In', value: 'fade-in' },
  { label: 'Slide Up', value: 'slide-up' },
  { label: 'Slide Down', value: 'slide-down' },
  { label: 'Slide Left', value: 'slide-left' },
  { label: 'Slide Right', value: 'slide-right' },
  { label: 'Zoom In', value: 'zoom-in' },
  { label: 'Bounce', value: 'bounce' },
];

// 👇 2. Font Options
const fontOptions = [
  { label: 'Default', value: 'inherit' },
  { label: 'Inter', value: 'Inter, sans-serif' },
  { label: 'Roboto', value: 'Roboto, sans-serif' },
  { label: 'Poppins', value: 'Poppins, sans-serif' },
  { label: 'Montserrat', value: 'Montserrat, sans-serif' },
  { label: 'Open Sans', value: 'Open Sans, sans-serif' },
  { label: 'Lato', value: 'Lato, sans-serif' },
  { label: 'Oswald', value: 'Oswald, sans-serif' },
  { label: 'Raleway', value: 'Raleway, sans-serif' },
  { label: 'Nunito', value: 'Nunito, sans-serif' },
  { label: 'Work Sans', value: 'Work Sans, sans-serif' },
  { label: 'DM Sans', value: 'DM Sans, sans-serif' },
  { label: 'Plus Jakarta Sans', value: 'Plus Jakarta Sans, sans-serif' },
  { label: 'Manrope', value: 'Manrope, sans-serif' },
  { label: 'Poppins', value: 'Poppins, sans-serif' },
  { label: 'Playfair Display', value: 'Playfair Display, serif' },
  { label: 'Lora', value: 'Lora, serif' },
  { label: 'Merriweather', value: 'Merriweather, serif' },
  { label: 'Crimson Text', value: 'Crimson Text, serif' },
  { label: 'Libre Baskerville', value: 'Libre Baskerville, serif' },
  { label: 'Bebas Neue', value: 'Bebas Neue, sans-serif' },
  { label: 'Anton', value: 'Anton, sans-serif' },
  { label: 'Archivo', value: 'Archivo, sans-serif' },
  { label: 'Space Grotesk', value: 'Space Grotesk, sans-serif' },
  { label: 'Outfit', value: 'Outfit, sans-serif' },
  { label: 'Sora', value: 'Sora, sans-serif' },
  { label: 'Lexend', value: 'Lexend, sans-serif' },
  { label: 'Bricolage Grotesque', value: 'Bricolage Grotesque, sans-serif' },
  { label: 'Instrument Serif', value: 'Instrument Serif, serif' },
  { label: 'Fira Code', value: 'Fira Code, monospace' },
  { label: 'JetBrains Mono', value: 'JetBrains Mono, monospace' },
];

// 👇 3. Size / Weight / Align / LineHeight Options
const sizeOptions = [
  { label: 'XS (12px)', value: 'text-xs' },
  { label: 'SM (14px)', value: 'text-sm' },
  { label: 'Base (16px)', value: 'text-base' },
  { label: 'LG (18px)', value: 'text-lg' },
  { label: 'XL (20px)', value: 'text-xl' },
  { label: '2XL (24px)', value: 'text-2xl' },
  { label: '3XL (30px)', value: 'text-3xl' },
  { label: '4XL (36px)', value: 'text-4xl' },
  { label: '5XL (48px)', value: 'text-5xl' },
  { label: '6XL (60px)', value: 'text-6xl' },
];

const weightOptions = [
  { label: 'Light (300)', value: 'font-light' },
  { label: 'Normal (400)', value: 'font-normal' },
  { label: 'Medium (500)', value: 'font-medium' },
  { label: 'SemiBold (600)', value: 'font-semibold' },
  { label: 'Bold (700)', value: 'font-bold' },
  { label: 'Extra Bold (800)', value: 'font-extrabold' },
];

const alignOptions = [
  { label: 'Left', value: 'text-left' },
  { label: 'Center', value: 'text-center' },
  { label: 'Right', value: 'text-right' },
];

const lineHeightOptions = [
  { label: 'Tight', value: 'leading-tight' },
  { label: 'Normal', value: 'leading-normal' },
  { label: 'Relaxed', value: 'leading-relaxed' },
  { label: 'Loose', value: 'leading-loose' },
];

// 👇 4. Reusable Typography Field Generator (prefix = e.g. title, desc, sub, q1, a1...)
const makeTypoFields = (prefix: string, labelPrefix: string) => ({
  [`${prefix}FontFamily`]: {
    type: 'select',
    label: `${labelPrefix} Font Family`,
    options: fontOptions,
  },
  [`${prefix}FontSize`]: {
    type: 'select',
    label: `${labelPrefix} Font Size`,
    options: sizeOptions,
  },
  [`${prefix}FontWeight`]: {
    type: 'select',
    label: `${labelPrefix} Font Weight`,
    options: weightOptions,
  },
  [`${prefix}Color`]: {
    type: 'custom',
    label: `${labelPrefix} Color`,
    render: ({ value, onChange }: any) => (
      <ColorPickerField value={value} onChange={onChange} />
    ),
  },
  [`${prefix}Align`]: {
    type: 'select',
    label: `${labelPrefix} Align`,
    options: alignOptions,
  },
  [`${prefix}LineHeight`]: {
    type: 'select',
    label: `${labelPrefix} Line Height`,
    options: lineHeightOptions,
  },
});

// Defaults generator
const makeTypoDefaults = (
  prefix: string,
  defaults: {
    family?: string;
    size?: string;
    weight?: string;
    color?: string;
    align?: string;
    lineHeight?: string;
  } = {},
) => ({
  [`${prefix}FontFamily`]: defaults.family ?? 'inherit',
  [`${prefix}FontSize`]: defaults.size ?? 'text-base',
  [`${prefix}FontWeight`]: defaults.weight ?? 'font-normal',
  [`${prefix}Color`]: defaults.color ?? '#111827',
  [`${prefix}Align`]: defaults.align ?? 'text-left',
  [`${prefix}LineHeight`]: defaults.lineHeight ?? 'leading-normal',
});

// Helper to extract style+className from prefixed props
const getTypoFor = (props: any, prefix: string) => {
  const size = props[`${prefix}FontSize`] || 'text-base';
  const weight = props[`${prefix}FontWeight`] || 'font-normal';
  const align = props[`${prefix}Align`] || 'text-left';
  const lh = props[`${prefix}LineHeight`] || 'leading-normal';
  const family = props[`${prefix}FontFamily`] || 'inherit';
  const color = props[`${prefix}Color`] || '#111827';
  return {
    className: `${size} ${weight} ${align} ${lh}`,
    style: { fontFamily: family, color },
  };
};

// 👇 5. Spacing Helper
const spacingFields = {
  paddingTop: {
    type: 'select',
    label: 'Padding Top',
    options: [
      { label: 'None', value: 'pt-0' },
      { label: 'Small', value: 'pt-4' },
      { label: 'Medium', value: 'pt-8' },
      { label: 'Large', value: 'pt-16' },
    ],
  },
  paddingBottom: {
    type: 'select',
    label: 'Padding Bottom',
    options: [
      { label: 'None', value: 'pb-0' },
      { label: 'Small', value: 'pb-4' },
      { label: 'Medium', value: 'pb-8' },
      { label: 'Large', value: 'pb-16' },
    ],
  },
  marginTop: {
    type: 'select',
    label: 'Margin Top',
    options: [
      { label: 'None', value: 'mt-0' },
      { label: 'Small', value: 'mt-4' },
      { label: 'Medium', value: 'mt-8' },
      { label: 'Large', value: 'mt-16' },
    ],
  },
  marginBottom: {
    type: 'select',
    label: 'Margin Bottom',
    options: [
      { label: 'None', value: 'mb-0' },
      { label: 'Small', value: 'mb-4' },
      { label: 'Medium', value: 'mb-8' },
      { label: 'Large', value: 'mb-16' },
    ],
  },
};

const spacingDefaults = {
  paddingTop: 'pt-0',
  paddingBottom: 'pb-0',
  marginTop: 'mt-0',
  marginBottom: 'mb-0',
};

// 👇 6. Spacing Wrapper
const SpacingWrapper = ({
  children,
  paddingTop = 'pt-0',
  paddingBottom = 'pb-0',
  marginTop = 'mt-0',
  marginBottom = 'mb-0',
}: any) => (
  <div
    className={`w-full ${paddingTop} ${paddingBottom} ${marginTop} ${marginBottom}`}
  >
    {children}
  </div>
);

// ================= PRODUCT SUB-COMPONENTS =================
type ProductCardProps = {
  image?: string;
  title?: string;
  price?: string;
  buttonText?: string;
  labelTitle?: string;
  fontFamily?: string;
  enableCart?: boolean;
  desc?: string;
  tagline?: string;
  features?: string;
};

const ProductCardUI = ({
  image,
  title,
  price,
  buttonText,
  labelTitle = 'Product Name',
  fontFamily = 'inherit',
  enableCart = false,
}: ProductCardProps) => {
  const { addToCart, removeFromCart, cart } = useCart();

  const cartItem = cart.find(
    (item: any) => item.name === (title || labelTitle),
  );
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleAdd = () => {
    addToCart({
      id: cartItem?.id || Math.random().toString(36).substr(2, 9),
      name: title || labelTitle,
      price: parseFloat(price?.replace(/[^0-9.]/g, '')) || 0,
      imageUrl: image || '',
      quantity: 1,
    });
  };

  const handleLearnMore = () => {
    const slug = (title || labelTitle || 'item')
      .toLowerCase()
      .replace(/&/g, 'and')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    window.location.href = `/item/${slug}`;
  };

  return (
    <div className='flex flex-col bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow'>
      {/* Image */}
      <div className='relative aspect-[4/5] overflow-hidden bg-gray-100'>
        <img
          src={
            image && typeof image === 'string' && image.startsWith('http')
              ? image
              : 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop'
          }
          alt={title || 'Image'}
          className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
        />
      </div>

      {/* Title + Price + Button only — no description */}
      <div
        className='p-4 flex items-center justify-between gap-4'
        style={{ fontFamily }}
      >
        <div className='flex-1'>
          <h3 className='text-lg font-semibold text-gray-900 line-clamp-1'>
            {title || labelTitle}
          </h3>
          {price ? <p className='text-md text-gray-600 mt-1'>{price}</p> : null}
        </div>

        {enableCart ? (
          <div className='flex flex-col items-end'>
            {quantity > 0 ? (
              <div className='flex items-center gap-3 bg-gray-100 rounded-lg px-2 py-1'>
                <button
                  onClick={() => removeFromCart(cartItem?.id || '')}
                  className='text-black font-bold text-lg px-1 hover:text-red-500'
                >
                  -
                </button>
                <span className='font-semibold text-sm w-4 text-center'>
                  {quantity}
                </span>
                <button
                  onClick={handleAdd}
                  className='text-black font-bold text-lg px-1 hover:text-green-500'
                >
                  +
                </button>
              </div>
            ) : (
              <button
                onClick={handleAdd}
                className='bg-black text-white text-sm font-medium py-2 px-4 rounded hover:bg-gray-800 transition-colors'
              >
                Add to Cart
              </button>
            )}
          </div>
        ) : (
          <button
            onClick={handleLearnMore}
            className='bg-black text-white text-sm font-medium py-2 px-4 rounded hover:bg-gray-800 transition-colors'
          >
            {buttonText || 'Learn More'}
          </button>
        )}
      </div>
    </div>
  );
};

const HorizontalProductCard = ({ product, enableCart, fontFamily }: any) => {
  const { addToCart } = useCart();
  const handleAdd = () => {
    addToCart({
      id: Math.random().toString(36).substr(2, 9),
      name: product.name,
      price: parseFloat(product.price?.replace(/[^0-9.]/g, '')) || 0,
      imageUrl: product.image,
      quantity: 1,
    });
    alert(`${product.name || 'Product'} added to cart!`);
  };

  return (
    <div className='min-w-[240px] md:min-w-[280px] snap-start bg-white p-4 rounded-xl shadow-sm border border-gray-100'>
      <div className='h-48 bg-gray-100 rounded-lg mb-4 overflow-hidden'>
        <img
          src={
            product.image && product.image.startsWith('http')
              ? product.image
              : 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop'
          }
          alt={product.name}
          className='w-full h-full object-cover hover:scale-105 transition'
        />
      </div>
      <h3 className='font-bold text-lg text-gray-900' style={{ fontFamily }}>
        {product.name || 'Product'}
      </h3>
      <p className='text-gray-500' style={{ fontFamily }}>
        {product.price || '$0.00'}
      </p>
      <button
        onClick={() => {
          if (enableCart) {
            handleAdd();
          } else {
            const slug = (product.name || 'item')
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/^-|-$/g, '');
            window.location.href = `/item/${slug}`;
          }
        }}
        className='mt-4 w-full bg-black text-white text-sm font-medium py-2 rounded-lg hover:bg-gray-800 transition'
      >
        {enableCart ? 'Add to Cart' : 'Learn More'}
      </button>
    </div>
  );
};

const ProductListItem = ({ item, enableCart }: any) => {
  const { addToCart } = useCart();
  const handleAdd = () => {
    addToCart({
      id: Math.random().toString(36).substr(2, 9),
      name: item.name,
      price: parseFloat(item.price?.replace(/[^0-9.]/g, '')) || 0,
      imageUrl: item.image,
      quantity: 1,
    });
    alert(`${item.name || 'Product'} added to cart!`);
  };

  return (
    <div className='flex items-center gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm'>
      <div className='w-24 h-24 bg-gray-100 rounded-lg overflow-hidden shrink-0'>
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className='w-full h-full object-cover'
          />
        ) : (
          <div className='flex items-center justify-center h-full text-gray-400 text-xs'>
            Img
          </div>
        )}
      </div>
      <div className='flex-1'>
        <h3 className='font-bold text-lg'>{item.name}</h3>
        <p className='text-gray-500'>{item.price}</p>
      </div>
      <button
        onClick={() => {
          if (enableCart) {
            handleAdd();
          } else {
            const slug = (item.name || 'item')
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/^-|-$/g, '');
            window.location.href = `/item/${slug}`;
          }
        }}
        className='bg-black text-white px-4 py-2 rounded-lg text-sm'
      >
        {enableCart ? 'Add to Cart' : 'Learn More'}
      </button>
    </div>
  );
};

// ================= MAIN CONFIG =================
export const puckConfig: Config = {
  components: {
    // ✅ NAVBAR — Always at Top

    Navbar: {
      fields: {
        logoText: { type: 'text', label: 'Logo Text' },
        link1: { type: 'text', label: 'Link 1 Text' },
        link1Url: { type: 'text', label: 'Link 1 URL' },
        link2: { type: 'text', label: 'Link 2 Text' },
        link2Url: { type: 'text', label: 'Link 2 URL' },
        link3: { type: 'text', label: 'Link 3 Text' },
        link3Url: { type: 'text', label: 'Link 3 URL' },
        link4: { type: 'text', label: 'Link 4 Text' },
        link4Url: { type: 'text', label: 'Link 4 URL' },
        ...makeTypoFields('logo', 'Logo'),
        ...makeTypoFields('link', 'Links'),
      },
      defaultProps: {
        logoText: 'Brand',
        link1: 'Home',
        link1Url: '/',
        link2: 'About us',
        link2Url: '/about',
        link3: 'Services',
        link3Url: '/services',
        link4: 'Contact us',
        link4Url: '/contact',
        ...makeTypoDefaults('logo', {
          size: 'text-xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('link', {
          size: 'text-sm',
          weight: 'font-medium',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-normal',
        }),
      },
      render: (props) => {
        const logo = getTypoFor(props, 'logo');
        const link = getTypoFor(props, 'link');
        const links = [
          { text: props.link1, url: props.link1Url },
          { text: props.link2, url: props.link2Url },
          { text: props.link3, url: props.link3Url },
          { text: props.link4, url: props.link4Url },
        ].filter((l) => l.text);

        return (
          <header className='w-full bg-white border-b border-gray-200 sticky top-0 z-50'>
            <div className='max-w-7xl mx-auto px-6 h-20 flex items-center justify-between'>
              <a href='/' className={`${logo.className}`} style={logo.style}>
                {props.logoText}
              </a>
              <nav className='flex items-center gap-8'>
                {links.map((l, i) => (
                  <a
                    key={i}
                    href={l.url || '#'}
                    className={`${link.className} hover:opacity-70 transition`}
                    style={link.style}
                  >
                    {l.text}
                  </a>
                ))}
              </nav>
            </div>
          </header>
        );
      },
    },

    Container: {
      fields: {
        width: {
          type: 'select',
          options: [
            { label: '100% (Full Width)', value: 'w-full' },
            { label: '75% (3/4th)', value: 'w-full md:w-3/4' },
            { label: '50% (Half)', value: 'w-full md:w-1/2' },
          ],
        },
        animation: {
          type: 'select',
          label: 'Animation',
          options: animationOptions,
        },
        ...spacingFields,
      },
      defaultProps: {
        width: 'w-full',
        animation: 'none',
        ...spacingDefaults,
      },
      render: (props) => (
        <SpacingWrapper {...props}>
          <div
            className={`mx-auto ${props.width} ${props.animation !== 'none' ? `animate-${props.animation}` : ''}`}
          >
            <DropZone zone='container-content' />
          </div>
        </SpacingWrapper>
      ),
    },

    Section: {
      fields: {
        ...spacingFields,
        bgColor: {
          type: 'custom',
          label: 'Background Color',
          render: ({ value, onChange }) => (
            <ColorPickerField value={value} onChange={onChange} />
          ),
        },
        animation: {
          type: 'select',
          label: 'Animation',
          options: animationOptions,
        },
      },
      defaultProps: {
        paddingTop: 'pt-16',
        paddingBottom: 'pb-16',
        marginTop: 'mt-0',
        marginBottom: 'mb-0',
        bgColor: 'transparent',
        animation: 'none',
      },
      render: (props) => (
        <SpacingWrapper {...props}>
          <section
            className={`w-full relative group border-t border-b border-transparent hover:border-blue-400 transition-colors ${props.animation !== 'none' ? `animate-${props.animation}` : ''}`}
            style={{ backgroundColor: props.bgColor }}
          >
            <div className='px-4 min-h-[50px]'>
              <DropZone zone='section-content' />
            </div>
          </section>
        </SpacingWrapper>
      ),
    },

    // ✅ HERO — Separate Title & Subtitle
    Hero: {
      fields: {
        title: { type: 'text' },
        subtitle: { type: 'text' },
        height: {
          type: 'select',
          label: 'Section Height',
          options: [
            { label: 'Small (400px)', value: 'h-[400px]' },
            { label: 'Medium (600px)', value: 'h-[600px]' },
            { label: 'Large (800px)', value: 'h-[800px]' },
            { label: 'Full Screen', value: 'h-screen' },
          ],
        },
        bgImage: {
          type: 'custom',
          render: ({ value, onChange }: any) => (
            <ImageUploadField
              key={value}
              name='bgImage'
              value={value}
              onChange={onChange}
            />
          ),
        },
        align: {
          type: 'select',
          options: [
            { label: 'Center', value: 'center' },
            { label: 'Left', value: 'left' },
          ],
        },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('sub', 'Subtitle'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Hero Title',
        subtitle: 'Hero Subtitle',
        height: 'h-[600px]',
        bgImage:
          'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2000&auto=format&fit=crop', // ✅ School image
        align: 'center',
        ...makeTypoDefaults('title', {
          family: 'inherit',
          size: 'text-6xl',
          weight: 'font-extrabold',
          color: '#ffffff',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('sub', {
          family: 'inherit',
          size: 'text-xl',
          weight: 'font-normal',
          color: '#e5e7eb',
          align: 'text-center',
          lineHeight: 'leading-relaxed',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        const s = getTypoFor(props, 'sub');

        // ✅ Valid image URL check + school fallback
        const bgUrl =
          props.bgImage &&
          typeof props.bgImage === 'string' &&
          props.bgImage.startsWith('http')
            ? props.bgImage
            : 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2000&auto=format&fit=crop';

        return (
          <SpacingWrapper {...props}>
            <div
              className={`relative w-full ${props.height} flex items-center ${
                props.align === 'left'
                  ? 'justify-start text-left px-12'
                  : 'justify-center text-center'
              } bg-gray-900`}
              style={{
                backgroundImage: `url(${bgUrl})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className='absolute inset-0 bg-black/40'></div>
              <div className='relative z-10 max-w-4xl px-4'>
                <h1 className={`${t.className} mb-4`} style={t.style}>
                  {props.title}
                </h1>
                <p className={s.className} style={s.style}>
                  {props.subtitle}
                </p>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ LOGO MARQUEE — Separate Title & Logo Text
    LogoMarquee: {
      fields: {
        title: { type: 'text', label: 'Section Title' },
        logo1: {
          type: 'custom',
          label: 'Logo 1',
          render: ({ value, onChange }) => (
            <ImageUploadField name='logo1' value={value} onChange={onChange} />
          ),
        },
        logo2: {
          type: 'custom',
          label: 'Logo 2',
          render: ({ value, onChange }) => (
            <ImageUploadField name='logo2' value={value} onChange={onChange} />
          ),
        },
        logo3: {
          type: 'custom',
          label: 'Logo 3',
          render: ({ value, onChange }) => (
            <ImageUploadField name='logo3' value={value} onChange={onChange} />
          ),
        },
        logo4: {
          type: 'custom',
          label: 'Logo 4',
          render: ({ value, onChange }) => (
            <ImageUploadField name='logo4' value={value} onChange={onChange} />
          ),
        },
        logo5: {
          type: 'custom',
          label: 'Logo 5',
          render: ({ value, onChange }) => (
            <ImageUploadField name='logo5' value={value} onChange={onChange} />
          ),
        },
        ...makeTypoFields('title', 'Title'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Trusted by Industry Leaders',
        ...makeTypoDefaults('title', {
          size: 'text-xs',
          weight: 'font-bold',
          color: '#9ca3af',
          align: 'text-center',
          lineHeight: 'leading-normal',
        }),
        paddingTop: 'pt-8',
        paddingBottom: 'pb-8',
        marginTop: 'mt-0',
        marginBottom: 'mb-0',
      },
      render: (props) => {
        const logos = [
          props.logo1,
          props.logo2,
          props.logo3,
          props.logo4,
          props.logo5,
        ].filter(Boolean);
        const t = getTypoFor(props, 'title');
        return (
          <SpacingWrapper {...props}>
            <div className='max-w-7xl mx-auto px-4'>
              <div className='bg-white overflow-hidden py-10 border border-gray-200 rounded-2xl'>
                {props.title && (
                  <h3 className={`${t.className} mb-8`} style={t.style}>
                    {props.title}
                  </h3>
                )}
                <div className='relative flex overflow-x-hidden'>
                  <div className='animate-marquee whitespace-nowrap flex items-center gap-16 px-8'>
                    {logos.length > 0
                      ? logos.map((logo, i) => (
                          <img
                            key={i}
                            src={logo}
                            alt={`Logo ${i + 1}`}
                            className='h-12 md:h-16 w-auto object-contain opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition'
                          />
                        ))
                      : Array.from({ length: 5 }).map((_, i) => (
                          <div
                            key={i}
                            className='h-12 w-32 bg-gray-100 rounded flex items-center justify-center text-gray-400 text-xs'
                          >
                            Logo {i + 1}
                          </div>
                        ))}
                  </div>
                </div>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ HEADING — Single text typography
    Heading: {
      fields: {
        text: { type: 'text' },
        ...makeTypoFields('text', 'Text'),
        ...spacingFields,
      },
      defaultProps: {
        text: 'Heading',
        ...makeTypoDefaults('text', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-tight',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'text');
        return (
          <SpacingWrapper {...props}>
            <h2 className={`max-w-7xl mx-auto ${t.className}`} style={t.style}>
              {props.text}
            </h2>
          </SpacingWrapper>
        );
      },
    },

    // ✅ TEXT — Single text typography
    Text: {
      fields: {
        text: { type: 'textarea' },
        ...makeTypoFields('text', 'Text'),
        ...spacingFields,
      },
      defaultProps: {
        text: 'Write something here...',
        ...makeTypoDefaults('text', {
          size: 'text-base',
          weight: 'font-normal',
          color: '#374151',
          align: 'text-left',
          lineHeight: 'leading-normal',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'text');
        return (
          <SpacingWrapper {...props}>
            <p className={`max-w-7xl mx-auto ${t.className}`} style={t.style}>
              {props.text}
            </p>
          </SpacingWrapper>
        );
      },
    },

    // ✅ PRODUCT GRID — Separate Section Title & Product Card text
    ProductGrid: {
      fields: {
        title: { type: 'text', label: 'Section Title' },
        ...makeTypoFields('title', 'Section Title'),
        columns: {
          type: 'select',
          label: 'Columns',
          options: [
            { label: '2', value: 'md:grid-cols-2' },
            { label: '3', value: 'md:grid-cols-3' },
            { label: '4', value: 'md:grid-cols-4' },
          ],
        },
        numProducts: {
          type: 'select',
          label: 'How many?',
          options: [
            { label: '1', value: '1' },
            { label: '2', value: '2' },
            { label: '3', value: '3' },
            { label: '4', value: '4' },
          ],
        },
        enableCart: {
          type: 'radio',
          label: 'Enable Cart?',
          options: [
            { label: 'Yes', value: true },
            { label: 'No', value: false },
          ],
        },

        // -------- ITEM 1 --------
        p1_name: { type: 'text', label: 'Item 1 Name' },
        p1_price: { type: 'text', label: 'Item 1 Price' },
        p1_imageUrl: {
          type: 'custom',
          label: 'Item 1 Img',
          render: ({ value, onChange }) => (
            <ImageUploadField
              name='p1_imageUrl'
              value={value}
              onChange={onChange}
            />
          ),
        },
        p1_desc: {
          type: 'custom',
          label: 'Item 1 Description',
          render: ({ value, onChange }) => (
            <RichTextField value={value} onChange={onChange} />
          ),
        },
        p1_tagline: { type: 'text', label: 'Item 1 Tagline' },
        p1_features: {
          type: 'textarea',
          label: 'Item 1 Features (comma separated)',
        },

        // -------- ITEM 2 --------
        p2_name: { type: 'text', label: 'Item 2 Name' },
        p2_price: { type: 'text', label: 'Item 2 Price' },
        p2_imageUrl: {
          type: 'custom',
          label: 'Item 2 Img',
          render: ({ value, onChange }) => (
            <ImageUploadField
              name='p2_imageUrl'
              value={value}
              onChange={onChange}
            />
          ),
        },
        p2_desc: {
          type: 'custom',
          label: 'Item 2 Description',
          render: ({ value, onChange }) => (
            <RichTextField value={value} onChange={onChange} />
          ),
        },
        p2_tagline: { type: 'text', label: 'Item 2 Tagline' },
        p2_features: {
          type: 'textarea',
          label: 'Item 2 Features (comma separated)',
        },

        // -------- ITEM 3 --------
        p3_name: { type: 'text', label: 'Item 3 Name' },
        p3_price: { type: 'text', label: 'Item 3 Price' },
        p3_imageUrl: {
          type: 'custom',
          label: 'Item 3 Img',
          render: ({ value, onChange }) => (
            <ImageUploadField
              name='p3_imageUrl'
              value={value}
              onChange={onChange}
            />
          ),
        },
        p3_desc: {
          type: 'custom',
          label: 'Item 3 Description',
          render: ({ value, onChange }) => (
            <RichTextField value={value} onChange={onChange} />
          ),
        },
        p3_tagline: { type: 'text', label: 'Item 3 Tagline' },
        p3_features: {
          type: 'textarea',
          label: 'Item 3 Features (comma separated)',
        },

        // -------- ITEM 4 --------
        p4_name: { type: 'text', label: 'Item 4 Name' },
        p4_price: { type: 'text', label: 'Item 4 Price' },
        p4_imageUrl: {
          type: 'custom',
          label: 'Item 4 Img',
          render: ({ value, onChange }) => (
            <ImageUploadField
              name='p4_imageUrl'
              value={value}
              onChange={onChange}
            />
          ),
        },
        p4_desc: {
          type: 'custom',
          label: 'Item 4 Description',
          render: ({ value, onChange }) => (
            <RichTextField value={value} onChange={onChange} />
          ),
        },
        p4_tagline: { type: 'text', label: 'Item 4 Tagline' },
        p4_features: {
          type: 'textarea',
          label: 'Item 4 Features (comma separated)',
        },

        fontFamily: {
          type: 'select',
          label: 'Card Font Family',
          options: fontOptions,
        },
        ...spacingFields,
      },
      defaultProps: {
        title: 'Our Products',
        columns: 'md:grid-cols-3',
        numProducts: '3',
        enableCart: true,
        p1_name: 'Product 1',
        p1_price: '$99',
        p1_imageUrl:
          'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
        fontFamily: 'inherit',
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const num = parseInt(props.numProducts || '3');
        const products = [];
        for (let i = 1; i <= num; i++) {
          products.push({
            title: props[`p${i}_name`] || `Item ${i}`,
            price: props[`p${i}_price`] || '',
            image: props[`p${i}_imageUrl`] || '',
            desc: props[`p${i}_desc`] || '',
            tagline: props[`p${i}_tagline`] || '',
            features: props[`p${i}_features`] || '',
          });
        }
        const t = getTypoFor(props, 'title');
        return (
          <SpacingWrapper {...props}>
            <div className='px-4 max-w-7xl mx-auto'>
              {props.title && (
                <h2 className={`${t.className} mb-10`} style={t.style}>
                  {props.title}
                </h2>
              )}
              <div className={`grid grid-cols-1 ${props.columns} gap-8`}>
                {products.map((product, i) => (
                  <ProductCardUI
                    key={i}
                    {...product}
                    enableCart={props.enableCart}
                    fontFamily={props.fontFamily}
                  />
                ))}
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ HORIZONTAL SCROLL — Separate Section Title
    HorizontalScroll: {
      fields: {
        title: { type: 'text', label: 'Section Title' },
        ...makeTypoFields('title', 'Section Title'),
        enableCart: {
          type: 'radio',
          label: 'Enable Cart?',
          options: [
            { label: 'Yes', value: true },
            { label: 'No', value: false },
          ],
        },

        p1_name: { type: 'text', label: 'Item 1 Name' },
        p1_price: { type: 'text', label: 'Item 1 Price' },
        p1_imageUrl: {
          type: 'custom',
          label: 'Item 1 Img',
          render: ({ value, onChange }) => (
            <ImageUploadField
              name='p1_imageUrl'
              value={value}
              onChange={onChange}
            />
          ),
        },
        p1_desc: { type: 'textarea', label: 'Item 1 Description' },
        p1_tagline: { type: 'text', label: 'Item 1 Tagline' },
        p1_features: {
          type: 'textarea',
          label: 'Item 1 Features (comma separated)',
        },

        p2_name: { type: 'text', label: 'Item 2 Name' },
        p2_price: { type: 'text', label: 'Item 2 Price' },
        p2_imageUrl: {
          type: 'custom',
          label: 'Item 2 Img',
          render: ({ value, onChange }) => (
            <ImageUploadField
              name='p2_imageUrl'
              value={value}
              onChange={onChange}
            />
          ),
        },
        p2_desc: { type: 'textarea', label: 'Item 2 Description' },
        p2_tagline: { type: 'text', label: 'Item 2 Tagline' },
        p2_features: {
          type: 'textarea',
          label: 'Item 2 Features (comma separated)',
        },

        p3_name: { type: 'text', label: 'Item 3 Name' },
        p3_price: { type: 'text', label: 'Item 3 Price' },
        p3_imageUrl: {
          type: 'custom',
          label: 'Item 3 Img',
          render: ({ value, onChange }) => (
            <ImageUploadField
              name='p3_imageUrl'
              value={value}
              onChange={onChange}
            />
          ),
        },
        p3_desc: { type: 'textarea', label: 'Item 3 Description' },
        p3_tagline: { type: 'text', label: 'Item 3 Tagline' },
        p3_features: {
          type: 'textarea',
          label: 'Item 3 Features (comma separated)',
        },

        p4_name: { type: 'text', label: 'Item 4 Name' },
        p4_price: { type: 'text', label: 'Item 4 Price' },
        p4_imageUrl: {
          type: 'custom',
          label: 'Item 4 Img',
          render: ({ value, onChange }) => (
            <ImageUploadField
              name='p4_imageUrl'
              value={value}
              onChange={onChange}
            />
          ),
        },
        p4_desc: { type: 'textarea', label: 'Item 4 Description' },
        p4_tagline: { type: 'text', label: 'Item 4 Tagline' },
        p4_features: {
          type: 'textarea',
          label: 'Item 4 Features (comma separated)',
        },

        fontFamily: {
          type: 'select',
          label: 'Card Font Family',
          options: fontOptions,
        },
        ...spacingFields,
      },
      defaultProps: {
        title: 'Trending Products',
        enableCart: true,
        fontFamily: 'inherit',
        p1_name: 'Product 1',
        p1_price: '$99',
        p1_imageUrl:
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
        p2_name: 'Product 2',
        p2_price: '$199',
        p2_imageUrl:
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
        ...makeTypoDefaults('title', {
          size: 'text-2xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-tight',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const products = [
          {
            name: props.p1_name,
            price: props.p1_price,
            image: props.p1_imageUrl,
            desc: props.p1_desc,
            tagline: props.p1_tagline,
            features: props.p1_features,
          },
          {
            name: props.p2_name,
            price: props.p2_price,
            image: props.p2_imageUrl,
            desc: props.p2_desc,
            tagline: props.p2_tagline,
            features: props.p2_features,
          },
          {
            name: props.p3_name,
            price: props.p3_price,
            image: props.p3_imageUrl,
            desc: props.p3_desc,
            tagline: props.p3_tagline,
            features: props.p3_features,
          },
          {
            name: props.p4_name,
            price: props.p4_price,
            image: props.p4_imageUrl,
            desc: props.p4_desc,
            tagline: props.p4_tagline,
            features: props.p4_features,
          },
        ].filter((p) => p.name || p.image);
        const t = getTypoFor(props, 'title');
        return (
          <SpacingWrapper {...props}>
            <div className='py-12 px-4 max-w-7xl mx-auto'>
              {props.title && (
                <h2 className={`${t.className} mb-6`} style={t.style}>
                  {props.title}
                </h2>
              )}
              <div
                className='flex gap-6 overflow-x-auto pb-6 snap-x scrollbar-hide'
                style={{ scrollbarWidth: 'none' }}
              >
                {products.map((product, i) => (
                  <HorizontalProductCard
                    key={i}
                    product={product}
                    enableCart={props.enableCart}
                    fontFamily={props.fontFamily}
                  />
                ))}
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ PRODUCT LIST — Separate Title
    ProductList: {
      fields: {
        title: { type: 'text', label: 'Section Title' },
        ...makeTypoFields('title', 'Section Title'),
        enableCart: {
          type: 'radio',
          label: 'Enable Cart?',
          options: [
            { label: 'Yes', value: true },
            { label: 'No', value: false },
          ],
        },

        p1_name: { type: 'text', label: 'Product 1 Name' },
        p1_price: { type: 'text', label: 'Price 1' },
        p1_imageUrl: {
          type: 'custom',
          label: 'Image 1',
          render: ({ value, onChange }) => (
            <ImageUploadField
              name='p1_imageUrl'
              value={value}
              onChange={onChange}
            />
          ),
        },
        p1_desc: { type: 'textarea', label: 'Product 1 Description' },
        p1_tagline: { type: 'text', label: 'Product 1 Tagline' },
        p1_features: {
          type: 'textarea',
          label: 'Product 1 Features (comma separated)',
        },

        p2_name: { type: 'text', label: 'Product 2 Name' },
        p2_price: { type: 'text', label: 'Price 2' },
        p2_imageUrl: {
          type: 'custom',
          label: 'Image 2',
          render: ({ value, onChange }) => (
            <ImageUploadField
              name='p2_imageUrl'
              value={value}
              onChange={onChange}
            />
          ),
        },
        p2_desc: { type: 'textarea', label: 'Product 2 Description' },
        p2_tagline: { type: 'text', label: 'Product 2 Tagline' },
        p2_features: {
          type: 'textarea',
          label: 'Product 2 Features (comma separated)',
        },

        ...spacingFields,
      },
      defaultProps: {
        title: 'Trending Products',
        enableCart: true,
        p1_name: 'Wireless Headphones',
        p1_price: '$99',
        p2_name: 'Smart Watch',
        p2_price: '$199',
        ...makeTypoDefaults('title', {
          size: 'text-2xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const products = [
          {
            name: props.p1_name,
            price: props.p1_price,
            image: props.p1_imageUrl,
            desc: props.p1_desc,
            tagline: props.p1_tagline,
            features: props.p1_features,
          },
          {
            name: props.p2_name,
            price: props.p2_price,
            image: props.p2_imageUrl,
            desc: props.p2_desc,
            tagline: props.p2_tagline,
            features: props.p2_features,
          },
        ].filter((p) => p.name);
        const t = getTypoFor(props, 'title');
        return (
          <SpacingWrapper {...props}>
            <div className='px-4 max-w-5xl mx-auto'>
              <h2 className={`${t.className} mb-8`} style={t.style}>
                {props.title}
              </h2>
              <div className='flex flex-col gap-4'>
                {products.map((item, idx) => (
                  <ProductListItem
                    key={idx}
                    item={item}
                    enableCart={props.enableCart}
                  />
                ))}
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    SolarCalculator: {
      fields: {
        title: { type: 'text', label: 'Section Title' },
        description: { type: 'textarea', label: 'Description' },
        ...makeTypoFields('title', 'Title'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Solar Savings Calculator',
        description:
          'Enter your electricity bill and rooftop area to estimate your savings.',
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        return (
          <SpacingWrapper {...props}>
            <div className='w-full px-4 py-16'>
              <div className='max-w-4xl mx-auto'>
                <h2 className={`${t.className} mb-2`} style={t.style}>
                  {props.title}
                </h2>
                <p className='text-center text-gray-600 mb-10'>
                  {props.description}
                </p>
                <SolarCalculatorUI />
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ SPLIT SECTION — Separate Title & Description
    SplitSection: {
      fields: {
        title: { type: 'text' },
        description: { type: 'textarea' },
        image: {
          type: 'custom',
          render: ({ value, onChange }) => (
            <ImageUploadField name='image' value={value} onChange={onChange} />
          ),
        },
        layout: {
          type: 'select',
          options: [
            { label: 'Image Right', value: 'right' },
            { label: 'Image Left', value: 'left' },
          ],
        },
        bgColor: {
          type: 'custom',
          label: 'Section Background',
          render: ({ value, onChange }) => (
            <ColorPickerField value={value} onChange={onChange} />
          ),
        },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('desc', 'Description'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Section Title',
        description: 'Description here...',
        layout: 'left',
        bgColor: '#ffffff',
        ...makeTypoDefaults('title', {
          size: 'text-4xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('desc', {
          size: 'text-lg',
          weight: 'font-normal',
          color: '#4b5563',
          align: 'text-left',
          lineHeight: 'leading-relaxed',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        const d = getTypoFor(props, 'desc');
        return (
          <SpacingWrapper {...props}>
            <div
              className='max-w-7xl mx-auto px-4 rounded-xl'
              style={{ backgroundColor: props.bgColor }}
            >
              <div
                className={`flex flex-col md:flex-row ${props.layout === 'left' ? 'md:flex-row-reverse' : ''}`}
              >
                <div className='flex-1 p-12'>
                  <h2 className={`${t.className} mb-6`} style={t.style}>
                    {props.title}
                  </h2>
                  <p className={d.className} style={d.style}>
                    {props.description}
                  </p>
                </div>
                <div className='flex-1 min-h-[400px]'>
                  <img
                    src={
                      props.image ||
                      'https://images.unsplash.com/photo-1497215728101-856f4ea42174'
                    }
                    alt={props.title}
                    className='w-full h-full object-cover rounded-xl'
                  />
                </div>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ IMAGE TEXT — Separate Title & Text
    ImageText: {
      fields: {
        title: { type: 'text' },
        text: { type: 'textarea' },
        image: {
          type: 'custom',
          render: ({ value, onChange }) => (
            <ImageUploadField name='image' value={value} onChange={onChange} />
          ),
        },
        imagePosition: {
          type: 'select',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Right', value: 'right' },
          ],
        },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('desc', 'Text'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Section Title',
        text: 'Add text here.',
        imagePosition: 'left',
        ...makeTypoDefaults('title', {
          size: 'text-4xl',
          weight: 'font-normal',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('desc', {
          size: 'text-lg',
          weight: 'font-normal',
          color: '#4b5563',
          align: 'text-left',
          lineHeight: 'leading-relaxed',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        const d = getTypoFor(props, 'desc');
        return (
          <SpacingWrapper {...props}>
            <div className='max-w-7xl mx-auto px-6'>
              <div
                className={`flex flex-col md:flex-row items-center gap-12 ${props.imagePosition === 'right' ? 'md:flex-row-reverse' : ''}`}
              >
                <div className='w-full md:w-1/2'>
                  <img
                    src={
                      props.image ||
                      'https://images.unsplash.com/photo-1518780664697-55e3ad937233'
                    }
                    alt={props.title}
                    className='w-full h-auto object-cover'
                  />
                </div>
                <div className='w-full md:w-1/2 space-y-6'>
                  <h2 className={t.className} style={t.style}>
                    {props.title}
                  </h2>
                  <p className={d.className} style={d.style}>
                    {props.text}
                  </p>
                </div>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    Spacer: {
      fields: {
        size: {
          type: 'select',
          options: [
            { label: 'Small', value: 'h-8' },
            { label: 'Medium', value: 'h-16' },
            { label: 'Large', value: 'h-24' },
          ],
        },
        ...spacingFields,
      },
      defaultProps: { size: 'h-16', ...spacingDefaults },
      render: (props) => (
        <SpacingWrapper {...props}>
          <div className={`w-full ${props.size}`}></div>
        </SpacingWrapper>
      ),
    },

    // ✅ TESTIMONIALS — Separate Title, Client Name, Feedback
    Testimonials: {
      fields: {
        title: { type: 'text' },
        client1_name: { type: 'text' },
        client1_feedback: { type: 'textarea' },
        client2_name: { type: 'text' },
        client2_feedback: { type: 'textarea' },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('name', 'Client Name'),
        ...makeTypoFields('feedback', 'Feedback'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'What Clients Say',
        client1_name: 'John',
        client1_feedback: 'Great service!',
        client2_name: 'Sarah',
        client2_feedback: 'Loved it!',
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('name', {
          size: 'text-base',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-normal',
        }),
        ...makeTypoDefaults('feedback', {
          size: 'text-base',
          weight: 'font-normal',
          color: '#4b5563',
          align: 'text-left',
          lineHeight: 'leading-relaxed',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        const n = getTypoFor(props, 'name');
        const f = getTypoFor(props, 'feedback');
        return (
          <SpacingWrapper {...props}>
            <div className='max-w-5xl mx-auto px-4'>
              <h2 className={`${t.className} mb-12`} style={t.style}>
                {props.title}
              </h2>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                <div className='bg-white p-6 rounded-xl shadow-md border border-gray-100'>
                  <p className={`italic ${f.className}`} style={f.style}>
                    "{props.client1_feedback}"
                  </p>
                  <h3 className={`mt-4 ${n.className}`} style={n.style}>
                    {props.client1_name}
                  </h3>
                </div>
                <div className='bg-white p-6 rounded-xl shadow-md border border-gray-100'>
                  <p className={`italic ${f.className}`} style={f.style}>
                    "{props.client2_feedback}"
                  </p>
                  <h3 className={`mt-4 ${n.className}`} style={n.style}>
                    {props.client2_name}
                  </h3>
                </div>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ FEATURE BOX — Separate Title, Feature Title, Feature Description
    FeatureBox: {
      fields: {
        title: { type: 'text' },
        f1_title: { type: 'text' },
        f1_desc: { type: 'text' },
        f2_title: { type: 'text' },
        f2_desc: { type: 'text' },
        f3_title: { type: 'text' },
        f3_desc: { type: 'text' },
        ...makeTypoFields('title', 'Main Title'),
        ...makeTypoFields('ftitle', 'Feature Title'),
        ...makeTypoFields('fdesc', 'Feature Description'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Why Choose Us',
        f1_title: 'Fast',
        f1_desc: 'Quick delivery',
        f2_title: 'Secure',
        f2_desc: 'Safe payment',
        f3_title: 'Support',
        f3_desc: '24/7 help',
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('ftitle', {
          size: 'text-xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('fdesc', {
          size: 'text-base',
          weight: 'font-normal',
          color: '#4b5563',
          align: 'text-left',
          lineHeight: 'leading-normal',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        const ft = getTypoFor(props, 'ftitle');
        const fd = getTypoFor(props, 'fdesc');
        return (
          <SpacingWrapper {...props}>
            <div className='py-16 px-4 max-w-6xl mx-auto text-center'>
              <h2 className={`${t.className} mb-12`} style={t.style}>
                {props.title}
              </h2>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                <div className='bg-white p-8 rounded-2xl shadow-sm border'>
                  <h3 className={`${ft.className} mb-2`} style={ft.style}>
                    {props.f1_title}
                  </h3>
                  <p className={fd.className} style={fd.style}>
                    {props.f1_desc}
                  </p>
                </div>
                <div className='bg-white p-8 rounded-2xl shadow-sm border'>
                  <h3 className={`${ft.className} mb-2`} style={ft.style}>
                    {props.f2_title}
                  </h3>
                  <p className={fd.className} style={fd.style}>
                    {props.f2_desc}
                  </p>
                </div>
                <div className='bg-white p-8 rounded-2xl shadow-sm border'>
                  <h3 className={`${ft.className} mb-2`} style={ft.style}>
                    {props.f3_title}
                  </h3>
                  <p className={fd.className} style={fd.style}>
                    {props.f3_desc}
                  </p>
                </div>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ BANNER WITH TEXT — Separate Title & Subtitle
    BannerWithText: {
      fields: {
        title: { type: 'text' },
        subtitle: { type: 'text' },
        buttonText: { type: 'text' },
        bgImage: {
          type: 'custom',
          render: ({ value, onChange }) => (
            <ImageUploadField
              name='bgImage'
              value={value}
              onChange={onChange}
            />
          ),
        },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('sub', 'Subtitle'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Premium Quality',
        subtitle: 'New collection',
        buttonText: 'Shop Now',
        ...makeTypoDefaults('title', {
          size: 'text-5xl',
          weight: 'font-bold',
          color: '#ffffff',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('sub', {
          size: 'text-lg',
          weight: 'font-normal',
          color: '#f3f4f6',
          align: 'text-center',
          lineHeight: 'leading-relaxed',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        const s = getTypoFor(props, 'sub');
        return (
          <SpacingWrapper {...props}>
            <div
              className='w-full relative py-32 flex flex-col items-center justify-center text-center'
              style={{
                backgroundImage: `url(${props.bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className='absolute inset-0 bg-black/50'></div>
              <div className='relative z-10'>
                <h2 className={`${t.className} mb-4`} style={t.style}>
                  {props.title}
                </h2>
                <p className={`${s.className} mb-8`} style={s.style}>
                  {props.subtitle}
                </p>
                <button
                  onClick={() => {
                    window.location.href = '/products';
                  }}
                  className='bg-white text-black font-bold py-3 px-8 rounded-full'
                >
                  {props.buttonText}
                </button>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ SPLIT CTA — Separate Title & Description (exact pattern requested)
    SplitCTA: {
      fields: {
        title: { type: 'text' },
        description: { type: 'textarea' },
        buttonText: { type: 'text' },
        image: {
          type: 'custom',
          render: ({ value, onChange }) => (
            <ImageUploadField name='image' value={value} onChange={onChange} />
          ),
        },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('desc', 'Description'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Join Newsletter',
        description: 'Get updates',
        buttonText: 'Subscribe',
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('desc', {
          size: 'text-base',
          weight: 'font-normal',
          color: '#4b5563',
          align: 'text-left',
          lineHeight: 'leading-relaxed',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        const d = getTypoFor(props, 'desc');
        return (
          <SpacingWrapper {...props}>
            <div className='w-full py-16 px-4 bg-gray-50'>
              <div className='max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8 bg-white rounded-2xl overflow-hidden shadow-xl'>
                <div className='w-full md:w-1/2 h-64 md:h-96'>
                  <img
                    src={
                      props.image ||
                      'https://images.unsplash.com/photo-1557200134-90327ee9fafa'
                    }
                    className='w-full h-full object-cover'
                  />
                </div>
                <div className='w-full md:w-1/2 p-8'>
                  <h2 className={`${t.className} mb-4`} style={t.style}>
                    {props.title}
                  </h2>
                  <p className={`${d.className} mb-8`} style={d.style}>
                    {props.description}
                  </p>
                  <button
                    onClick={() => {
                      window.location.href = '/contact';
                    }}
                    className='bg-black text-white font-bold py-3 px-8 rounded-lg'
                  >
                    {props.buttonText}
                  </button>
                </div>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ FEATURE WITH IMAGE — Separate Title & Text
    FeatureWithImage: {
      fields: {
        title: { type: 'text' },
        text: { type: 'textarea' },
        image: {
          type: 'custom',
          render: ({ value, onChange }) => (
            <ImageUploadField name='image' value={value} onChange={onChange} />
          ),
        },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('desc', 'Text'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Smart Design',
        text: 'User friendly interfaces.',
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('desc', {
          size: 'text-base',
          weight: 'font-normal',
          color: '#4b5563',
          align: 'text-left',
          lineHeight: 'leading-relaxed',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        const d = getTypoFor(props, 'desc');
        return (
          <SpacingWrapper {...props}>
            <div className='py-12 px-4 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8'>
              <div className='w-full md:w-1/2'>
                <img
                  src={
                    props.image ||
                    'https://images.unsplash.com/photo-1498050108023-c5249f4df085'
                  }
                  className='w-full rounded-xl shadow-lg'
                />
              </div>
              <div className='w-full md:w-1/2'>
                <h2 className={`${t.className} mb-4`} style={t.style}>
                  {props.title}
                </h2>
                <p className={d.className} style={d.style}>
                  {props.text}
                </p>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ CONTACT INFO — Separate Title, Address/Phone/Email labels & values
    // ✅ CONTACT INFO — With Clean SVG Icons
    ContactInfo: {
      fields: {
        title: { type: 'text' },
        address: { type: 'text' },
        phone: { type: 'text' },
        email: { type: 'text' },
        addressIcon: {
          type: 'select',
          label: 'Address Icon',
          options: [
            { label: 'Map Pin', value: 'map-pin' },
            { label: 'Building', value: 'building' },
            { label: 'Compass', value: 'compass' },
          ],
        },
        phoneIcon: {
          type: 'select',
          label: 'Phone Icon',
          options: [
            { label: 'Phone', value: 'phone' },
            { label: 'Headset / Support', value: 'headset' },
            { label: 'Mobile', value: 'smartphone' },
          ],
        },
        emailIcon: {
          type: 'select',
          label: 'Email Icon',
          options: [
            { label: 'Mail', value: 'mail' },
            { label: 'Send / Paper Plane', value: 'send' },
            { label: 'Message', value: 'message' },
          ],
        },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('label', 'Label'),
        ...makeTypoFields('value', 'Value'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Contact Info',
        address: '123 Main St, San Francisco, CA',
        phone: '+1 (555) 123-4567',
        email: 'hello@logicmines.com',
        addressIcon: 'map-pin',
        phoneIcon: 'phone',
        emailIcon: 'mail',
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('label', {
          size: 'text-base',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-normal',
        }),
        ...makeTypoDefaults('value', {
          size: 'text-sm',
          weight: 'font-normal',
          color: '#6b7280',
          align: 'text-left',
          lineHeight: 'leading-relaxed',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        const l = getTypoFor(props, 'label');
        const v = getTypoFor(props, 'value');

        // ✅ Clean SVG Icon Renderer
        const renderSvgIcon = (iconName: string) => {
          const common = 'w-6 h-6 text-orange-500';
          switch (iconName) {
            case 'map-pin':
              return (
                <svg
                  className={common}
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z'
                  />
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M15 11a3 3 0 11-6 0 3 3 0 016 0z'
                  />
                </svg>
              );
            case 'building':
              return (
                <svg
                  className={common}
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'
                  />
                </svg>
              );
            case 'compass':
              return (
                <svg
                  className={common}
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  viewBox='0 0 24 24'
                >
                  <circle cx='12' cy='12' r='10' />
                  <polygon points='16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76' />
                </svg>
              );
            case 'phone':
              return (
                <svg
                  className={common}
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z'
                  />
                </svg>
              );
            case 'headset':
              return (
                <svg
                  className={common}
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M3 18v-6a9 9 0 0118 0v6M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z'
                  />
                </svg>
              );
            case 'smartphone':
              return (
                <svg
                  className={common}
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  viewBox='0 0 24 24'
                >
                  <rect x='5' y='2' width='14' height='20' rx='2' ry='2' />
                  <line x1='12' y1='18' x2='12.01' y2='18' />
                </svg>
              );
            case 'mail':
              return (
                <svg
                  className={common}
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
                  />
                </svg>
              );
            case 'send':
              return (
                <svg
                  className={common}
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  viewBox='0 0 24 24'
                >
                  <line x1='22' y1='2' x2='11' y2='13' />
                  <polygon points='22 2 15 22 11 13 2 9 22 2' />
                </svg>
              );
            case 'message':
              return (
                <svg
                  className={common}
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M8 10h.01M12 10h.01M16 10h.01M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z'
                  />
                </svg>
              );
            default:
              return (
                <svg
                  className={common}
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  viewBox='0 0 24 24'
                >
                  <circle cx='12' cy='12' r='10' />
                </svg>
              );
          }
        };

        return (
          <SpacingWrapper {...props}>
            <div className='py-16 px-4 max-w-6xl mx-auto'>
              {props.title && (
                <h2 className={`${t.className} mb-12`} style={t.style}>
                  {props.title}
                </h2>
              )}

              <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                {/* Address Card */}
                <div className='bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex items-center gap-4 hover:shadow-md transition-shadow'>
                  <div className='w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center shrink-0'>
                    {renderSvgIcon(props.addressIcon)}
                  </div>
                  <div className='flex-1'>
                    <h3 className={l.className} style={l.style}>
                      Address
                    </h3>
                    <p className={`${v.className} mt-1`} style={v.style}>
                      {props.address}
                    </p>
                  </div>
                </div>

                {/* Phone Card */}
                <div className='bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex items-center gap-4 hover:shadow-md transition-shadow'>
                  <div className='w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center shrink-0'>
                    {renderSvgIcon(props.phoneIcon)}
                  </div>
                  <div className='flex-1'>
                    <h3 className={l.className} style={l.style}>
                      Phone
                    </h3>
                    <p className={`${v.className} mt-1`} style={v.style}>
                      {props.phone}
                    </p>
                  </div>
                </div>

                {/* Email Card */}
                <div className='bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex items-center gap-4 hover:shadow-md transition-shadow'>
                  <div className='w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0'>
                    {renderSvgIcon(props.emailIcon)}
                  </div>
                  <div className='flex-1'>
                    <h3 className={l.className} style={l.style}>
                      Email
                    </h3>
                    <p className={`${v.className} mt-1`} style={v.style}>
                      {props.email}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ CONTACT FORM — Separate Title
    ContactForm: {
      fields: {
        title: { type: 'text' },
        ...makeTypoFields('title', 'Title'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Get in Touch',
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        return (
          <SpacingWrapper {...props}>
            <div className='w-full px-4 bg-gray-50'>
              <div className='max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg'>
                <h2 className={`${t.className} mb-8`} style={t.style}>
                  {props.title}
                </h2>
                <div className='space-y-4'>
                  <input
                    type='text'
                    placeholder='Name'
                    className='w-full border p-3 rounded-lg'
                  />
                  <input
                    type='email'
                    placeholder='Email'
                    className='w-full border p-3 rounded-lg'
                  />
                  <textarea
                    placeholder='Message'
                    rows={4}
                    className='w-full border p-3 rounded-lg'
                  />
                  <button
                    type='submit'
                    className='w-full bg-black text-white font-bold py-3 rounded-lg'
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ FAQ — Separate Title, Question & Answer
    FAQ: {
      fields: {
        title: { type: 'text' },
        q1: { type: 'text' },
        a1: { type: 'textarea' },
        q2: { type: 'text' },
        a2: { type: 'textarea' },
        q3: { type: 'text' },
        a3: { type: 'textarea' },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('q', 'Question'),
        ...makeTypoFields('a', 'Answer'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'FAQ',
        q1: 'Return policy?',
        a1: '30 days.',
        q2: 'International shipping?',
        a2: 'Yes.',
        q3: 'Support?',
        a3: 'Email us.',
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('q', {
          size: 'text-base',
          weight: 'font-semibold',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-normal',
        }),
        ...makeTypoDefaults('a', {
          size: 'text-base',
          weight: 'font-normal',
          color: '#4b5563',
          align: 'text-left',
          lineHeight: 'leading-relaxed',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        const q = getTypoFor(props, 'q');
        const a = getTypoFor(props, 'a');
        return (
          <SpacingWrapper {...props}>
            <div className='px-4 max-w-3xl mx-auto'>
              <h2 className={`${t.className} mb-8`} style={t.style}>
                {props.title}
              </h2>
              <div className='space-y-4'>
                <details className='bg-gray-50 p-4 rounded-lg border'>
                  <summary
                    className={`cursor-pointer ${q.className}`}
                    style={q.style}
                  >
                    {props.q1}
                  </summary>
                  <p className={`mt-2 ${a.className}`} style={a.style}>
                    {props.a1}
                  </p>
                </details>
                <details className='bg-gray-50 p-4 rounded-lg border'>
                  <summary
                    className={`cursor-pointer ${q.className}`}
                    style={q.style}
                  >
                    {props.q2}
                  </summary>
                  <p className={`mt-2 ${a.className}`} style={a.style}>
                    {props.a2}
                  </p>
                </details>
                <details className='bg-gray-50 p-4 rounded-lg border'>
                  <summary
                    className={`cursor-pointer ${q.className}`}
                    style={q.style}
                  >
                    {props.q3}
                  </summary>
                  <p className={`mt-2 ${a.className}`} style={a.style}>
                    {props.a3}
                  </p>
                </details>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ TEAM — Separate Title, Member Name & Role
    Team: {
      fields: {
        title: { type: 'text' },
        m1_name: { type: 'text' },
        m1_role: { type: 'text' },
        m2_name: { type: 'text' },
        m2_role: { type: 'text' },
        m3_name: { type: 'text' },
        m3_role: { type: 'text' },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('name', 'Member Name'),
        ...makeTypoFields('role', 'Member Role'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Our Team',
        m1_name: 'John',
        m1_role: 'CEO',
        m2_name: 'Jane',
        m2_role: 'Designer',
        m3_name: 'Mike',
        m3_role: 'Dev',
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('name', {
          size: 'text-lg',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-normal',
        }),
        ...makeTypoDefaults('role', {
          size: 'text-base',
          weight: 'font-normal',
          color: '#6b7280',
          align: 'text-center',
          lineHeight: 'leading-normal',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        const n = getTypoFor(props, 'name');
        const r = getTypoFor(props, 'role');
        return (
          <SpacingWrapper {...props}>
            <div className='px-4 max-w-6xl mx-auto text-center'>
              <h2 className={`${t.className} mb-10`} style={t.style}>
                {props.title}
              </h2>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                <div className='bg-white p-6 rounded-xl border'>
                  <h3 className={n.className} style={n.style}>
                    {props.m1_name}
                  </h3>
                  <p className={r.className} style={r.style}>
                    {props.m1_role}
                  </p>
                </div>
                <div className='bg-white p-6 rounded-xl border'>
                  <h3 className={n.className} style={n.style}>
                    {props.m2_name}
                  </h3>
                  <p className={r.className} style={r.style}>
                    {props.m2_role}
                  </p>
                </div>
                <div className='bg-white p-6 rounded-xl border'>
                  <h3 className={n.className} style={n.style}>
                    {props.m3_name}
                  </h3>
                  <p className={r.className} style={r.style}>
                    {props.m3_role}
                  </p>
                </div>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ PRICING TABLE — Separate Title, Plan Name, Price
    // ✅ PRICING TABLE — Separate Title, Plan Name, Price
    PricingTable: {
      fields: {
        title: { type: 'text', label: 'Section Title' },
        subtitle: { type: 'text', label: 'Subtitle' },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('plan', 'Plan Name'),
        ...makeTypoFields('price', 'Price'),
        ...makeTypoFields('desc', 'Description'),
        plansJson: {
          type: 'textarea',
          label: 'Plans Data (JSON)',
        },
        ...spacingFields,
      },
      defaultProps: {
        title: 'Choose Your Plan',
        subtitle: 'Flexible plans for every need',
        plansJson: JSON.stringify([
          {
            name: 'Basic',
            price: 1,
            duration: '1 Month',
            durationMonths: 1,
            features: ['Basic support', 'Weekly checkups', 'Email support'],
            popular: false,
          },
          {
            name: 'Standard',
            price: 2499,
            duration: '3 Months',
            durationMonths: 3,
            features: [
              'Priority support',
              'Bi-weekly checkups',
              'Phone + email',
            ],
            popular: true,
          },
          {
            name: 'Semi-Annual',
            price: 4999,
            duration: '6 Months',
            durationMonths: 6,
            features: ['Priority support', 'Monthly checkups'],
            popular: false,
          },
          // {
          //   name: 'Premium',
          //   price: 8999,
          //   duration: '1 Year',
          //   durationMonths: 12,
          //   features: [
          //     'VIP support',
          //     'Daily monitoring',
          //     '24/7 hotline',
          //     'Free upgrades',
          //   ],
          //   popular: false,
          // },
        ]),
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('plan', {
          size: 'text-xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-normal',
        }),
        ...makeTypoDefaults('price', {
          size: 'text-4xl',
          weight: 'font-extrabold',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-normal',
        }),
        ...makeTypoDefaults('desc', {
          size: 'text-base',
          weight: 'font-normal',
          color: '#4b5563',
          align: 'text-left',
          lineHeight: 'leading-relaxed',
        }),
        ...spacingDefaults,
      },
      render: (props: any) => {
        const t = getTypoFor(props, 'title');
        const pl = getTypoFor(props, 'plan');
        const pr = getTypoFor(props, 'price');
        const d = getTypoFor(props, 'desc');

        let plans: any[] = [];
        try {
          plans = JSON.parse(props.plansJson || '[]');
        } catch (e) {
          plans = [];
        }

        return (
          <SpacingWrapper {...props}>
            <div className='px-4 max-w-7xl mx-auto py-12'>
              {props.title && (
                <h2 className={`${t.className} mb-4`} style={t.style}>
                  {props.title}
                </h2>
              )}
              {props.subtitle && (
                <p
                  className={`${d.className} mb-10 max-w-2xl mx-auto`}
                  style={d.style}
                >
                  {props.subtitle}
                </p>
              )}
              <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                {plans.map((plan: any, i: number) => (
                  <div
                    key={i}
                    className={`relative bg-white rounded-2xl p-8 border shadow-sm flex flex-col ${
                      plan.popular
                        ? 'border-indigo-500 ring-2 ring-indigo-500/20 shadow-xl'
                        : 'border-gray-200'
                    }`}
                  >
                    {plan.popular && (
                      <div className='absolute -top-3 left-1/2 -translate-x-1/2'>
                        <span className='bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg'>
                          Most Popular
                        </span>
                      </div>
                    )}
                    <div className='mb-4'>
                      <h3 className={`${pl.className}`} style={pl.style}>
                        {plan.name}
                      </h3>
                      {plan.duration && (
                        <p className='text-sm text-gray-500 mt-1'>
                          {plan.duration}
                        </p>
                      )}
                    </div>
                    <div className='mb-6'>
                      <span className={`${pr.className}`} style={pr.style}>
                        ₹
                        {typeof plan.price === 'number'
                          ? plan.price.toLocaleString('en-IN')
                          : plan.price}
                      </span>
                    </div>
                    <ul className='space-y-2 mb-8 flex-1'>
                      {(plan.features || []).map((f: string, j: number) => (
                        <li key={j} className='flex items-start gap-2 text-sm'>
                          <svg
                            className='w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5'
                            fill='none'
                            stroke='currentColor'
                            viewBox='0 0 24 24'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth={2.5}
                              d='M5 13l4 4L19 7'
                            />
                          </svg>
                          <span className='text-gray-700'>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => {
                        const params = new URLSearchParams({
                          plan: plan.name,
                          months: String(plan.durationMonths || 1),
                          price: String(plan.price || 0),
                        });
                        // Subdomain routing: slug path me nahi, hostname me hai
                        window.location.href = `/amc-book?${params.toString()}`;
                      }}
                      className={`w-full py-3 rounded-xl font-bold text-sm transition ${
                        plan.popular
                          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700'
                          : 'bg-black text-white hover:bg-gray-800'
                      }`}
                    >
                      Book Now →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },
    // ✅ VIDEO EMBED — Separate Title
    VideoEmbed: {
      fields: {
        url: { type: 'text' },
        title: { type: 'text' },
        ...makeTypoFields('title', 'Title'),
        ...spacingFields,
      },
      defaultProps: {
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        title: 'Watch Video',
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        return (
          <SpacingWrapper {...props}>
            <div className='px-4 max-w-4xl mx-auto text-center'>
              <h2 className={`${t.className} mb-6`} style={t.style}>
                {props.title}
              </h2>
              <div className='aspect-video'>
                <iframe
                  className='w-full h-full'
                  src={props.url}
                  allowFullScreen
                />
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ GALLERY — Separate Title
    Gallery: {
      fields: {
        title: { type: 'text' },
        img1: {
          type: 'custom',
          render: ({ value, onChange }) => (
            <ImageUploadField name='img1' value={value} onChange={onChange} />
          ),
        },
        img2: {
          type: 'custom',
          render: ({ value, onChange }) => (
            <ImageUploadField name='img2' value={value} onChange={onChange} />
          ),
        },
        ...makeTypoFields('title', 'Title'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Gallery',
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        return (
          <SpacingWrapper {...props}>
            <div className='px-4 max-w-7xl mx-auto'>
              <h2 className={`${t.className} mb-10`} style={t.style}>
                {props.title}
              </h2>
              <div className='grid grid-cols-2 gap-4'>
                <img src={props.img1} className='w-full' />
                <img src={props.img2} className='w-full' />
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ STATS — Separate Number & Label
    Stats: {
      fields: {
        s1_num: { type: 'text' },
        s1_text: { type: 'text' },
        s2_num: { type: 'text' },
        s2_text: { type: 'text' },
        s3_num: { type: 'text' },
        s3_text: { type: 'text' },
        ...makeTypoFields('num', 'Number'),
        ...makeTypoFields('label', 'Label'),
        ...spacingFields,
      },
      defaultProps: {
        s1_num: '10+',
        s1_text: 'Years',
        s2_num: '500+',
        s2_text: 'Clients',
        s3_num: '50+',
        s3_text: 'Projects',
        ...makeTypoDefaults('num', {
          size: 'text-5xl',
          weight: 'font-extrabold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-none',
        }),
        ...makeTypoDefaults('label', {
          size: 'text-base',
          weight: 'font-normal',
          color: '#4b5563',
          align: 'text-center',
          lineHeight: 'leading-normal',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const n = getTypoFor(props, 'num');
        const l = getTypoFor(props, 'label');
        return (
          <SpacingWrapper {...props}>
            <div className='bg-gray-50'>
              <div className='max-w-5xl mx-auto grid grid-cols-3 gap-8 text-center py-10'>
                <div>
                  <div className={n.className} style={n.style}>
                    {props.s1_num}
                  </div>
                  <div className={l.className} style={l.style}>
                    {props.s1_text}
                  </div>
                </div>
                <div>
                  <div className={n.className} style={n.style}>
                    {props.s2_num}
                  </div>
                  <div className={l.className} style={l.style}>
                    {props.s2_text}
                  </div>
                </div>
                <div>
                  <div className={n.className} style={n.style}>
                    {props.s3_num}
                  </div>
                  <div className={l.className} style={l.style}>
                    {props.s3_text}
                  </div>
                </div>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ CTA — Separate Title & Description
    CTA: {
      fields: {
        title: { type: 'text' },
        description: { type: 'textarea' },
        buttonText: { type: 'text' },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('desc', 'Description'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Ready?',
        description: 'Contact us today.',
        buttonText: 'Contact Us',
        ...makeTypoDefaults('title', {
          size: 'text-4xl',
          weight: 'font-bold',
          color: '#ffffff',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('desc', {
          size: 'text-lg',
          weight: 'font-normal',
          color: '#e5e7eb',
          align: 'text-center',
          lineHeight: 'leading-relaxed',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        const d = getTypoFor(props, 'desc');
        return (
          <SpacingWrapper {...props}>
            <div className='bg-gray-900 text-center py-16 px-6'>
              <h2 className={`${t.className} mb-4`} style={t.style}>
                {props.title}
              </h2>
              <p className={`${d.className} mb-8`} style={d.style}>
                {props.description}
              </p>
              <button
                onClick={() => {
                  window.location.href = '/contact';
                }}
                className='bg-white text-black font-bold py-3 px-8 rounded-full'
              >
                {props.buttonText}
              </button>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ MAP EMBED — Separate Title
    MapEmbed: {
      fields: {
        title: { type: 'text' },
        mapUrl: { type: 'text' },
        ...makeTypoFields('title', 'Title'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Visit Us',
        mapUrl:
          'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019485504242!2d-122.4194154846815!3d37.77492977975009!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sTwitter%20HQ!5e0!3m2!1sen!2sus!4v1610000000000!5m2!1sen!2sus',
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        return (
          <SpacingWrapper {...props}>
            <div className='w-full'>
              <h2 className={`${t.className} mb-8`} style={t.style}>
                {props.title}
              </h2>
              <iframe src={props.mapUrl} className='w-full h-[400px]' />
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ STEPS — Separate Title, Step Title & Step Description
    Steps: {
      fields: {
        title: { type: 'text' },
        step1_title: { type: 'text' },
        step1_desc: { type: 'text' },
        step2_title: { type: 'text' },
        step2_desc: { type: 'text' },
        step3_title: { type: 'text' },
        step3_desc: { type: 'text' },
        ...makeTypoFields('title', 'Main Title'),
        ...makeTypoFields('stitle', 'Step Title'),
        ...makeTypoFields('sdesc', 'Step Description'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'How It Works',
        step1_title: '1. Choose',
        step1_desc: 'Pick a plan.',
        step2_title: '2. Pay',
        step2_desc: 'Secure.',
        step3_title: '3. Start',
        step3_desc: 'Go live.',
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('stitle', {
          size: 'text-lg',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-normal',
        }),
        ...makeTypoDefaults('sdesc', {
          size: 'text-base',
          weight: 'font-normal',
          color: '#4b5563',
          align: 'text-center',
          lineHeight: 'leading-normal',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        const st = getTypoFor(props, 'stitle');
        const sd = getTypoFor(props, 'sdesc');
        return (
          <SpacingWrapper {...props}>
            <div className='px-4 max-w-5xl mx-auto text-center'>
              <h2 className={`${t.className} mb-12`} style={t.style}>
                {props.title}
              </h2>
              <div className='grid grid-cols-3 gap-8'>
                <div>
                  <div className='w-16 h-16 rounded-full bg-black text-white text-2xl font-bold mx-auto mb-4 flex items-center justify-center'>
                    1
                  </div>
                  <h3 className={st.className} style={st.style}>
                    {props.step1_title}
                  </h3>
                  <p className={sd.className} style={sd.style}>
                    {props.step1_desc}
                  </p>
                </div>
                <div>
                  <div className='w-16 h-16 rounded-full bg-black text-white text-2xl font-bold mx-auto mb-4 flex items-center justify-center'>
                    2
                  </div>
                  <h3 className={st.className} style={st.style}>
                    {props.step2_title}
                  </h3>
                  <p className={sd.className} style={sd.style}>
                    {props.step2_desc}
                  </p>
                </div>
                <div>
                  <div className='w-16 h-16 rounded-full bg-black text-white text-2xl font-bold mx-auto mb-4 flex items-center justify-center'>
                    3
                  </div>
                  <h3 className={st.className} style={st.style}>
                    {props.step3_title}
                  </h3>
                  <p className={sd.className} style={sd.style}>
                    {props.step3_desc}
                  </p>
                </div>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ ANNOUNCEMENT BAR — Single Text
    AnnouncementBar: {
      fields: {
        text: { type: 'text' },
        ...makeTypoFields('text', 'Text'),
        ...spacingFields,
      },
      defaultProps: {
        text: '🎉 Free shipping on all orders over $50!',
        ...makeTypoDefaults('text', {
          size: 'text-sm',
          weight: 'font-semibold',
          color: '#ffffff',
          align: 'text-center',
          lineHeight: 'leading-normal',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'text');
        return (
          <SpacingWrapper {...props}>
            <div
              className={`w-full text-center py-2 bg-black ${t.className}`}
              style={t.style}
            >
              {props.text}
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ FEATURES — Separate Title & Feature items
    Features: {
      fields: {
        title: { type: 'text' },
        f1: { type: 'text' },
        f2: { type: 'text' },
        f3: { type: 'text' },
        f4: { type: 'text' },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('item', 'Feature Item'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Why Choose Us',
        f1: '24/7 Support',
        f2: 'Secure Payment',
        f3: 'Free Returns',
        f4: 'Fast Delivery',
        ...makeTypoDefaults('title', {
          size: 'text-2xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('item', {
          size: 'text-base',
          weight: 'font-normal',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-normal',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        const it = getTypoFor(props, 'item');
        return (
          <SpacingWrapper {...props}>
            <div className='px-4 max-w-4xl mx-auto'>
              <h2 className={`${t.className} mb-8`} style={t.style}>
                {props.title}
              </h2>
              <div className='grid grid-cols-2 gap-4'>
                <div
                  className={`bg-gray-50 p-4 rounded flex items-center gap-3 ${it.className}`}
                  style={it.style}
                >
                  <span className='text-green-500 font-bold'>✓</span> {props.f1}
                </div>
                <div
                  className={`bg-gray-50 p-4 rounded flex items-center gap-3 ${it.className}`}
                  style={it.style}
                >
                  <span className='text-green-500 font-bold'>✓</span> {props.f2}
                </div>
                <div
                  className={`bg-gray-50 p-4 rounded flex items-center gap-3 ${it.className}`}
                  style={it.style}
                >
                  <span className='text-green-500 font-bold'>✓</span> {props.f3}
                </div>
                <div
                  className={`bg-gray-50 p-4 rounded flex items-center gap-3 ${it.className}`}
                  style={it.style}
                >
                  <span className='text-green-500 font-bold'>✓</span> {props.f4}
                </div>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ BANNER — Separate Title & Subtitle
    Banner: {
      fields: {
        title: { type: 'text' },
        subtitle: { type: 'text' },
        buttonText: { type: 'text' },
        bgImage: {
          type: 'custom',
          render: ({ value, onChange }) => (
            <ImageUploadField
              name='bgImage'
              value={value}
              onChange={onChange}
            />
          ),
        },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('sub', 'Subtitle'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Sale 50% OFF',
        subtitle: 'Limited time',
        buttonText: 'Shop Now',
        ...makeTypoDefaults('title', {
          size: 'text-4xl',
          weight: 'font-bold',
          color: '#ffffff',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('sub', {
          size: 'text-lg',
          weight: 'font-normal',
          color: '#f3f4f6',
          align: 'text-center',
          lineHeight: 'leading-normal',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        const s = getTypoFor(props, 'sub');
        return (
          <SpacingWrapper {...props}>
            <div
              className='w-full py-20 text-center'
              style={{
                backgroundImage: `url(${props.bgImage})`,
                backgroundSize: 'cover',
              }}
            >
              <div className='bg-black/50 p-8 rounded-2xl inline-block'>
                <h2 className={`${t.className} mb-2`} style={t.style}>
                  {props.title}
                </h2>
                <p className={`${s.className} mb-6`} style={s.style}>
                  {props.subtitle}
                </p>
                <button
                  onClick={() => {
                    window.location.href = '/products';
                  }}
                  className='bg-white text-black py-2 px-6 rounded-full'
                >
                  {props.buttonText}
                </button>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ SOCIAL LINKS — Separate Title
    SocialLinks: {
      fields: {
        title: { type: 'text' },
        facebook: { type: 'text' },
        instagram: { type: 'text' },
        twitter: { type: 'text' },
        linkedin: { type: 'text' },
        ...makeTypoFields('title', 'Title'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Follow Us',
        facebook: '#',
        instagram: '#',
        twitter: '#',
        linkedin: '#',
        ...makeTypoDefaults('title', {
          size: 'text-lg',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-normal',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        return (
          <SpacingWrapper {...props}>
            <div className='text-center border-t border-gray-200 py-8'>
              {props.title && (
                <h3 className={`${t.className} mb-4`} style={t.style}>
                  {props.title}
                </h3>
              )}
              <div className='flex justify-center gap-4'>
                {props.facebook && (
                  <a
                    href={props.facebook}
                    className='bg-blue-600 text-white px-4 py-2 rounded-lg text-sm'
                  >
                    Facebook
                  </a>
                )}
                {props.instagram && (
                  <a
                    href={props.instagram}
                    className='bg-pink-600 text-white px-4 py-2 rounded-lg text-sm'
                  >
                    Instagram
                  </a>
                )}
                {props.twitter && (
                  <a
                    href={props.twitter}
                    className='bg-sky-500 text-white px-4 py-2 rounded-lg text-sm'
                  >
                    Twitter
                  </a>
                )}
                {props.linkedin && (
                  <a
                    href={props.linkedin}
                    className='bg-blue-800 text-white px-4 py-2 rounded-lg text-sm'
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ ACCORDION — Separate Title, Question & Answer
    Accordion: {
      fields: {
        title: { type: 'text' },
        q1: { type: 'text' },
        a1: { type: 'textarea' },
        q2: { type: 'text' },
        a2: { type: 'textarea' },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('q', 'Question'),
        ...makeTypoFields('a', 'Answer'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Common Questions',
        q1: 'How to track?',
        a1: 'Via email.',
        q2: 'Return item?',
        a2: 'Within 30 days.',
        ...makeTypoDefaults('title', {
          size: 'text-2xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('q', {
          size: 'text-base',
          weight: 'font-semibold',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-normal',
        }),
        ...makeTypoDefaults('a', {
          size: 'text-base',
          weight: 'font-normal',
          color: '#4b5563',
          align: 'text-left',
          lineHeight: 'leading-relaxed',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        const q = getTypoFor(props, 'q');
        const a = getTypoFor(props, 'a');
        return (
          <SpacingWrapper {...props}>
            <div className='px-4 max-w-3xl mx-auto'>
              <h2 className={`${t.className} mb-8`} style={t.style}>
                {props.title}
              </h2>
              <div className='space-y-4'>
                <details className='bg-gray-50 p-4 rounded-lg'>
                  <summary
                    className={`cursor-pointer ${q.className}`}
                    style={q.style}
                  >
                    {props.q1}
                  </summary>
                  <p className={`mt-2 ${a.className}`} style={a.style}>
                    {props.a1}
                  </p>
                </details>
                <details className='bg-gray-50 p-4 rounded-lg'>
                  <summary
                    className={`cursor-pointer ${q.className}`}
                    style={q.style}
                  >
                    {props.q2}
                  </summary>
                  <p className={`mt-2 ${a.className}`} style={a.style}>
                    {props.a2}
                  </p>
                </details>
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ FOOTER — Separate Logo/Desc, Column Titles, Links, Copyright
    Footer: {
      fields: {
        logoText: { type: 'text', label: 'Logo Text' },
        description: { type: 'textarea', label: 'Short Description' },
        col1_title: { type: 'text', label: 'Column 1 Title' },
        col1_link1_name: { type: 'text', label: 'Link 1 Name' },
        col1_link1_url: { type: 'text', label: 'Link 1 URL' },
        col1_link2_name: { type: 'text', label: 'Link 2 Name' },
        col1_link2_url: { type: 'text', label: 'Link 2 URL' },
        col2_title: { type: 'text', label: 'Column 2 Title' },
        col2_link1_name: { type: 'text', label: 'Link 1 Name' },
        col2_link1_url: { type: 'text', label: 'Link 1 URL' },
        col2_link2_name: { type: 'text', label: 'Link 2 Name' },
        col2_link2_url: { type: 'text', label: 'Link 2 URL' },
        col3_title: { type: 'text', label: 'Column 3 Title' },
        col3_link1_name: { type: 'text', label: 'Link 1 Name' },
        col3_link1_url: { type: 'text', label: 'Link 1 URL' },
        col3_link2_name: { type: 'text', label: 'Link 2 Name' },
        col3_link2_url: { type: 'text', label: 'Link 2 URL' },
        copyright: { type: 'text', label: 'Copyright Text' },
        bgColor: { type: 'text', label: 'Background Color' },
        ...makeTypoFields('logo', 'Logo'),
        ...makeTypoFields('desc', 'Description'),
        ...makeTypoFields('col', 'Column Title'),
        ...makeTypoFields('link', 'Links'),
        ...makeTypoFields('copy', 'Copyright'),
      },
      defaultProps: {
        logoText: 'ATELIER & CO.',
        description:
          'Curating timeless home essentials and lifestyle artifacts built to endure.',
        col1_title: 'Shop',
        col1_link1_name: 'New Arrivals',
        col1_link1_url: '/new',
        col1_link2_name: 'Best Sellers',
        col1_link2_url: '/best',
        col2_title: 'Support',
        col2_link1_name: 'Contact Us',
        col2_link1_url: '/contact',
        col2_link2_name: 'Shipping & Returns',
        col2_link2_url: '/shipping',
        col3_title: 'Follow Us',
        col3_link1_name: 'Instagram',
        col3_link1_url: 'https://instagram.com',
        col3_link2_name: 'Facebook',
        col3_link2_url: 'https://facebook.com',
        copyright: '© 2024 Atelier & Co. All rights reserved.',
        bgColor: '#0F172A',
        ...makeTypoDefaults('logo', {
          size: 'text-2xl',
          weight: 'font-extrabold',
          color: '#ffffff',
          align: 'text-left',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('desc', {
          size: 'text-sm',
          weight: 'font-normal',
          color: '#9ca3af',
          align: 'text-left',
          lineHeight: 'leading-relaxed',
        }),
        ...makeTypoDefaults('col', {
          size: 'text-lg',
          weight: 'font-bold',
          color: '#ffffff',
          align: 'text-left',
          lineHeight: 'leading-normal',
        }),
        ...makeTypoDefaults('link', {
          size: 'text-sm',
          weight: 'font-normal',
          color: '#9ca3af',
          align: 'text-left',
          lineHeight: 'leading-normal',
        }),
        ...makeTypoDefaults('copy', {
          size: 'text-sm',
          weight: 'font-normal',
          color: '#6b7280',
          align: 'text-left',
          lineHeight: 'leading-normal',
        }),
      },
      render: (props) => {
        const col1Links = [
          { name: props.col1_link1_name, url: props.col1_link1_url },
          { name: props.col1_link2_name, url: props.col1_link2_url },
        ].filter((l) => l.name);
        const col2Links = [
          { name: props.col2_link1_name, url: props.col2_link1_url },
          { name: props.col2_link2_name, url: props.col2_link2_url },
        ].filter((l) => l.name);
        const col3Links = [
          { name: props.col3_link1_name, url: props.col3_link1_url },
          { name: props.col3_link2_name, url: props.col3_link2_url },
        ].filter((l) => l.name);

        const lg = getTypoFor(props, 'logo');
        const ds = getTypoFor(props, 'desc');
        const cl = getTypoFor(props, 'col');
        const lk = getTypoFor(props, 'link');
        const cp = getTypoFor(props, 'copy');

        return (
          <footer
            className='pt-16 pb-8 px-6'
            style={{ backgroundColor: props.bgColor || '#0F172A' }}
          >
            <div className='max-w-7xl mx-auto'>
              <div className='grid grid-cols-1 md:grid-cols-4 gap-10 mb-12'>
                <div>
                  <h2 className={`${lg.className} mb-4`} style={lg.style}>
                    {props.logoText}
                  </h2>
                  <p className={`${ds.className} mb-6`} style={ds.style}>
                    {props.description}
                  </p>
                </div>
                <div>
                  <h3 className={`${cl.className} mb-4`} style={cl.style}>
                    {props.col1_title}
                  </h3>
                  <ul className='space-y-3'>
                    {col1Links.map((link, i) => (
                      <li key={i}>
                        <a
                          href={link.url}
                          className={lk.className}
                          style={lk.style}
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className={`${cl.className} mb-4`} style={cl.style}>
                    {props.col2_title}
                  </h3>
                  <ul className='space-y-3'>
                    {col2Links.map((link, i) => (
                      <li key={i}>
                        <a
                          href={link.url}
                          className={lk.className}
                          style={lk.style}
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className={`${cl.className} mb-4`} style={cl.style}>
                    {props.col3_title}
                  </h3>
                  <ul className='space-y-3'>
                    {col3Links.map((link, i) => (
                      <li key={i}>
                        <a
                          href={link.url}
                          className={lk.className}
                          style={lk.style}
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className='pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4'>
                <p className={cp.className} style={cp.style}>
                  {props.copyright}
                </p>
                <div className='flex gap-6'>
                  <a href='#' className={lk.className} style={lk.style}>
                    Privacy Policy
                  </a>
                  <a href='#' className={lk.className} style={lk.style}>
                    Terms of Service
                  </a>
                </div>
              </div>
            </div>
          </footer>
        );
      },
    },

    FormBuilder: {
      fields: {
        title: { type: 'text', label: 'Form Title' },
        description: { type: 'textarea', label: 'Form Description' },

        columns: {
          type: 'select',
          label: 'Form Layout Columns',
          options: [
            { label: '1 Column (Stack)', value: '1' },
            { label: '2 Columns (Grid)', value: '2' },
            { label: '3 Columns (Wide)', value: '3' },
          ],
        },

        buttonText: { type: 'text', label: 'Submit Button Text' },
        successMessage: { type: 'text', label: 'Success Message' },

        submitBgColor: {
          type: 'custom',
          label: 'Button Background Color',
          render: ({ value, onChange }: any) => (
            <ColorPickerField value={value} onChange={onChange} />
          ),
        },
        submitTextColor: {
          type: 'custom',
          label: 'Button Text Color',
          render: ({ value, onChange }: any) => (
            <ColorPickerField value={value} onChange={onChange} />
          ),
        },

        // 👇 Visual Drag & Drop Form Builder
        fieldsJson: {
          type: 'custom',
          label: 'Form Fields Builder',
          render: ({ value, onChange }: any) => {
            let fields = [];
            try {
              fields = JSON.parse(value || '[]');
            } catch (e) {
              fields = [];
            }
            return (
              <FormBuilderUI
                fields={fields}
                onChange={(newFields) => onChange(JSON.stringify(newFields))}
              />
            );
          },
        },

        ...makeTypoFields('title', 'Form Title'),
        ...makeTypoFields('desc', 'Form Description'),
        ...makeTypoFields('label', 'Field Label'),
        ...makeTypoFields('input', 'Input Text'),
        ...makeTypoFields('button', 'Submit Button'),
        ...spacingFields,
      },

      defaultProps: {
        title: 'Contact Us',
        description: 'Fill out the form below and we will get back to you.',
        columns: '2',
        buttonText: 'Submit',
        successMessage: 'Thank you! Your message has been sent.',
        submitBgColor: '#000000',
        submitTextColor: '#ffffff',
        fieldsJson: JSON.stringify([
          {
            id: 'field-1',
            type: 'text',
            label: 'Full Name',
            required: true,
            placeholder: 'John Doe',
            colSpan: 1,
          },
          {
            id: 'field-2',
            type: 'email',
            label: 'Email',
            required: true,
            placeholder: 'john@example.com',
            colSpan: 1,
          },
          {
            id: 'field-3',
            type: 'tel',
            label: 'Phone Number',
            required: false,
            placeholder: '+1 555 123 4567',
            colSpan: 1,
          },
          {
            id: 'field-4',
            type: 'select',
            label: 'Service Interested In',
            required: true,
            options: ['Web Design', 'SEO', 'Marketing'],
            colSpan: 1,
          },
          {
            id: 'field-5',
            type: 'textarea',
            label: 'Message',
            required: false,
            rows: 4,
            placeholder: 'Your message...',
            colSpan: 2,
          },
          {
            id: 'field-6',
            type: 'checkbox',
            label: 'I agree to terms',
            required: true,
            colSpan: 2,
          },
        ]),
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('desc', {
          size: 'text-base',
          weight: 'font-normal',
          color: '#4b5563',
          align: 'text-center',
          lineHeight: 'leading-relaxed',
        }),
        ...makeTypoDefaults('label', {
          size: 'text-sm',
          weight: 'font-medium',
          color: '#374151',
          align: 'text-left',
          lineHeight: 'leading-normal',
        }),
        ...makeTypoDefaults('input', {
          size: 'text-base',
          weight: 'font-normal',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-normal',
        }),
        ...makeTypoDefaults('button', {
          size: 'text-base',
          weight: 'font-bold',
          color: '#ffffff',
          align: 'text-center',
          lineHeight: 'leading-normal',
        }),
        ...spacingDefaults,
      },

      render: (props) => {
        let fields = [];
        try {
          fields = JSON.parse(props.fieldsJson || '[]');
        } catch (e) {
          fields = [];
        }
        const t = getTypoFor(props, 'title');
        const d = getTypoFor(props, 'desc');
        const l = getTypoFor(props, 'label');
        const inp = getTypoFor(props, 'input');
        const btn = getTypoFor(props, 'button');

        return (
          <SpacingWrapper {...props}>
            <div className='w-full px-4 py-8'>
              <div className='max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100'>
                {props.title && (
                  <h2 className={`${t.className} mb-2`} style={t.style}>
                    {props.title}
                  </h2>
                )}
                {props.description && (
                  <p className={`${d.className} mb-8`} style={d.style}>
                    {props.description}
                  </p>
                )}
                <FormRenderer
                  fields={fields}
                  buttonText={props.buttonText}
                  successMessage={props.successMessage}
                  formTitle={props.title}
                  labelTypo={l}
                  inputTypo={inp}
                  buttonTypo={btn}
                  submitBgColor={props.submitBgColor}
                  submitTextColor={props.submitTextColor}
                  columns={parseInt(props.columns || '2')}
                />
              </div>
            </div>
          </SpacingWrapper>
        );
      },
    },

    // ✅ BUSINESS HOURS — Working Days & Time Slots
    BusinessHours: {
      fields: {
        title: { type: 'text', label: 'Section Title' },
        subtitle: { type: 'text', label: 'Subtitle' },
        monday: {
          type: 'radio',
          label: 'Monday',
          options: [
            { label: 'Open', value: true },
            { label: 'Closed', value: false },
          ],
        },
        tuesday: {
          type: 'radio',
          label: 'Tuesday',
          options: [
            { label: 'Open', value: true },
            { label: 'Closed', value: false },
          ],
        },
        wednesday: {
          type: 'radio',
          label: 'Wednesday',
          options: [
            { label: 'Open', value: true },
            { label: 'Closed', value: false },
          ],
        },
        thursday: {
          type: 'radio',
          label: 'Thursday',
          options: [
            { label: 'Open', value: true },
            { label: 'Closed', value: false },
          ],
        },
        friday: {
          type: 'radio',
          label: 'Friday',
          options: [
            { label: 'Open', value: true },
            { label: 'Closed', value: false },
          ],
        },
        saturday: {
          type: 'radio',
          label: 'Saturday',
          options: [
            { label: 'Open', value: true },
            { label: 'Closed', value: false },
          ],
        },
        sunday: {
          type: 'radio',
          label: 'Sunday',
          options: [
            { label: 'Open', value: true },
            { label: 'Closed', value: false },
          ],
        },
        openTime: { type: 'text', label: 'Opening Time' },
        closeTime: { type: 'text', label: 'Closing Time' },
        slotDuration: {
          type: 'select',
          label: 'Slot Duration',
          options: [
            { label: '30 min', value: '30' },
            { label: '1 hour', value: '60' },
            { label: '2 hours', value: '120' },
          ],
        },
        lunchBreak: { type: 'text', label: 'Lunch Break' },
        emergencyNote: { type: 'text', label: 'Emergency Note' },
        timezone: { type: 'text', label: 'Timezone' },
        enableBooking: {
          type: 'radio',
          label: 'Enable Booking?',
          options: [
            { label: 'Yes', value: true },
            { label: 'No', value: false },
          ],
        },
        bookingTitle: { type: 'text', label: 'Booking Form Title' },
        bookingSubtitle: { type: 'text', label: 'Booking Form Subtitle' },
        bookingButtonText: { type: 'text', label: 'Book Button Text' },
        bgColor: {
          type: 'custom',
          label: 'Background Color',
          render: ({ value, onChange }: any) => (
            <ColorPickerField value={value} onChange={onChange} />
          ),
        },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('sub', 'Subtitle'),
        ...makeTypoFields('day', 'Day'),
        ...makeTypoFields('time', 'Time'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Working Hours & Book a Slot',
        subtitle: 'Check availability and book your time slot.',
        monday: true,
        tuesday: true,
        wednesday: true,
        thursday: true,
        friday: true,
        saturday: true,
        sunday: false,
        openTime: '9:00 AM',
        closeTime: '7:00 PM',
        slotDuration: '60',
        lunchBreak: '1:00 PM - 2:00 PM',
        emergencyNote: '24/7 Emergency Support',
        timezone: 'IST',
        enableBooking: true,
        bookingTitle: 'Book Your Slot',
        bookingSubtitle: 'Fill form to confirm your booking',
        bookingButtonText: 'Book Slot',
        bgColor: '#ffffff',
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('sub', {
          size: 'text-base',
          weight: 'font-normal',
          color: '#6b7280',
          align: 'text-center',
          lineHeight: 'leading-relaxed',
        }),
        ...makeTypoDefaults('day', {
          size: 'text-base',
          weight: 'font-semibold',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-normal',
        }),
        ...makeTypoDefaults('time', {
          size: 'text-base',
          weight: 'font-normal',
          color: '#4b5563',
          align: 'text-right',
          lineHeight: 'leading-normal',
        }),
        ...spacingDefaults,
      },
      render: (props: any) => {
        const t = getTypoFor(props, 'title');
        const s = getTypoFor(props, 'sub');
        const d = getTypoFor(props, 'day');
        const tm = getTypoFor(props, 'time');
        const days = [
          { name: 'Monday', open: props.monday },
          { name: 'Tuesday', open: props.tuesday },
          { name: 'Wednesday', open: props.wednesday },
          { name: 'Thursday', open: props.thursday },
          { name: 'Friday', open: props.friday },
          { name: 'Saturday', open: props.saturday },
          { name: 'Sunday', open: props.sunday },
        ];
        return (
          <SpacingWrapper {...props}>
            <BusinessHoursUI
              days={days}
              openTime={props.openTime}
              closeTime={props.closeTime}
              slotDuration={props.slotDuration}
              lunchBreak={props.lunchBreak}
              emergencyNote={props.emergencyNote}
              timezone={props.timezone}
              enableBooking={props.enableBooking}
              bookingTitle={props.bookingTitle}
              bookingSubtitle={props.bookingSubtitle}
              bookingButtonText={props.bookingButtonText}
              title={props.title}
              subtitle={props.subtitle}
              bgColor={props.bgColor}
              titleStyle={t}
              subtitleStyle={s}
              dayStyle={d.style}
              timeStyle={tm.style}
              dayClassName={d.className}
              timeClassName={tm.className}
            />
          </SpacingWrapper>
        );
      },
    },

    // ✅ FORMFLOW — 3rd party form embed (Yahan se)

    // ✅ FORMFLOW — 3rd party form embed with container width
    FormFlow: {
      fields: {
        formId: {
          type: 'text',
          label: 'FormFlow Form ID',
        },
        containerWidth: {
          type: 'select',
          label: 'Container Width',
          options: [
            { label: 'Full Width (100%)', value: 'w-full' },
            { label: 'Large (max-w-5xl)', value: 'max-w-5xl' },
            { label: 'Medium (max-w-3xl)', value: 'max-w-3xl' },
            { label: 'Small (max-w-xl)', value: 'max-w-xl' },
          ],
        },
        paddingTop: {
          type: 'select',
          label: 'Padding Top',
          options: [
            { label: 'Small (pt-4)', value: 'pt-4' },
            { label: 'Medium (pt-8)', value: 'pt-8' },
            { label: 'Large (pt-16)', value: 'pt-16' },
          ],
        },
        paddingBottom: {
          type: 'select',
          label: 'Padding Bottom',
          options: [
            { label: 'Small (pb-4)', value: 'pb-4' },
            { label: 'Medium (pb-8)', value: 'pb-8' },
            { label: 'Large (pb-16)', value: 'pb-16' },
          ],
        },
      },
      defaultProps: {
        formId: 'managerFinalApproval',
        containerWidth: 'max-w-3xl',
        paddingTop: 'pt-8',
        paddingBottom: 'pb-16',
      },
      render: (props) => {
        return (
          <div
            className={`w-full mx-auto px-4 ${props.paddingTop} ${props.paddingBottom}`}
          >
            <div className={`mx-auto w-full ${props.containerWidth}`}>
              <FormFlowEmbed formId={props.formId} />
            </div>
          </div>
        );
      },
    },
    // ✅ FORMFLOW — Yahan tak

    // ✅ COLUMNS — Auto 1/2/3/4 Columns
    Columns: {
      fields: {
        columns: {
          type: 'select',
          label: 'Number of Columns',
          options: [
            { label: '1 Column', value: '1' },
            { label: '2 Columns', value: '2' },
            { label: '3 Columns', value: '3' },
            { label: '4 Columns', value: '4' },
          ],
        },
        gap: {
          type: 'select',
          label: 'Column Gap',
          options: [
            { label: 'Small (gap-4)', value: 'gap-4' },
            { label: 'Medium (gap-8)', value: 'gap-8' },
            { label: 'Large (gap-12)', value: 'gap-12' },
          ],
        },
        paddingTop: {
          type: 'select',
          label: 'Padding Top',
          options: [
            { label: 'None', value: 'pt-0' },
            { label: 'Small', value: 'pt-4' },
            { label: 'Medium', value: 'pt-8' },
            { label: 'Large', value: 'pt-16' },
          ],
        },
        paddingBottom: {
          type: 'select',
          label: 'Padding Bottom',
          options: [
            { label: 'None', value: 'pb-0' },
            { label: 'Small', value: 'pb-4' },
            { label: 'Medium', value: 'pb-8' },
            { label: 'Large', value: 'pb-16' },
          ],
        },
        bgColor: {
          type: 'custom',
          label: 'Background Color',
          render: ({ value, onChange }: any) => (
            <ColorPickerField value={value} onChange={onChange} />
          ),
        },
      },
      defaultProps: {
        columns: '3',
        gap: 'gap-8',
        paddingTop: 'pt-8',
        paddingBottom: 'pb-8',
        bgColor: 'transparent',
      },
      render: (props) => {
        const count = Math.min(Math.max(parseInt(props.columns || '3'), 1), 4);
        const gridCols =
          count === 1
            ? 'grid-cols-1'
            : count === 2
              ? 'grid-cols-1 md:grid-cols-2'
              : count === 3
                ? 'grid-cols-1 md:grid-cols-3'
                : 'grid-cols-1 md:grid-cols-4';

        const zones = Array.from({ length: count }, (_, i) => i + 1);

        return (
          <div
            className={`w-full ${props.paddingTop} ${props.paddingBottom}`}
            style={{ backgroundColor: props.bgColor }}
          >
            <div className='max-w-7xl mx-auto px-4'>
              <div className={`grid ${gridCols} ${props.gap}`}>
                {zones.map((num) => (
                  <div
                    key={num}
                    className='min-h-[100px] border border-dashed border-gray-400 rounded-lg p-2'
                  >
                    <DropZone zone={`column-${num}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      },
    },
    // ✅ COLUMN — Single Column Item (jo Columns ke andar drop hoga)
    ColumnItem: {
      fields: {
        verticalAlign: {
          type: 'select',
          label: 'Vertical Alignment',
          options: [
            { label: 'Top', value: 'items-start' },
            { label: 'Center', value: 'items-center' },
            { label: 'Bottom', value: 'items-end' },
          ],
        },
      },
      defaultProps: {
        verticalAlign: 'items-start',
      },
      render: (props) => {
        return (
          <div className={`flex flex-col ${props.verticalAlign} w-full`}>
            <DropZone zone='column-content' />
          </div>
        );
      },
    },
  },

  // ✅ BUSINESS HOURS + TIME SLOT BOOKING

  root: {
    fields: {
      title: { type: 'text', label: 'Page Title (SEO)' },
      logoText: { type: 'text', label: 'Logo Text (Brand Name)' },
      logoImage: {
        type: 'custom',
        label: 'Logo Image (Upload)',
        render: ({ value, onChange }) => (
          <ImageUploadField
            name='logoImage'
            value={value}
            onChange={onChange}
          />
        ),
      },
      navLinks: { type: 'textarea', label: 'Navigation Links (JSON format)' },
      navBgColor: { type: 'text', label: 'Navbar Background Color' },
      navTextColor: { type: 'text', label: 'Navbar Text Color' },
    },
    defaultProps: {
      title: 'My Website',
      logoText: '',
      navLinks: '[{"label": "Home", "url": "/"}]',
      navBgColor: '#111827',
      navTextColor: '#ffffff',
    },
    render: ({ children }: any) => (
      <div className='min-h-screen flex flex-col'>
        <main className='flex-grow'>{children}</main>
      </div>
    ),
  },
};
