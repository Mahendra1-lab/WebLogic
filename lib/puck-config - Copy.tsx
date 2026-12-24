// puck-config.tsx
'use client';

import { Config, DropZone } from '@measured/puck';
import ImageUploadField from './ImageUploadField';
import ColorPickerField from './ColorPickerField';
import { useCart } from '@/app/[tenantSlug]/context/CartContext';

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
  { label: 'Playfair Display', value: 'Playfair Display, serif' },
  { label: 'Oswald', value: 'Oswald, sans-serif' },
  { label: 'Lora', value: 'Lora, serif' },
  { label: 'Bebas Neue', value: 'Bebas Neue, sans-serif' },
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
  labelPrice?: string;
  fontFamily?: string;
  enableCart?: boolean;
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
  const cartItem = cart.find((item) => item.name === (title || labelTitle));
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

  return (
    <div className='flex flex-col bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow'>
      <div className='relative aspect-[4/5] overflow-hidden bg-gray-100'>
        {image && typeof image === 'string' ? (
          <img
            src={image}
            alt={title || 'Image'}
            className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
          />
        ) : (
          <div className='flex items-center justify-center h-full text-gray-400'>
            Image
          </div>
        )}
      </div>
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
          <button className='bg-black text-white text-sm font-medium py-2 px-4 rounded hover:bg-gray-800 transition-colors'>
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
    const cleanName = product.name || 'product';
    const stableId = cleanName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    addToCart({
      id: stableId,
      name: cleanName,
      price: parseFloat(product.price?.replace(/[^0-9.]/g, '')) || 0,
      imageUrl: product.image || '',
      quantity: 1,
    });
  };
  return (
    <div className='min-w-[240px] md:min-w-[280px] snap-start bg-white p-4 rounded-xl shadow-sm border border-gray-100'>
      <div className='h-48 bg-gray-100 rounded-lg mb-4 overflow-hidden'>
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className='w-full h-full object-cover hover:scale-105 transition'
          />
        ) : (
          <div className='flex items-center justify-center h-full text-gray-400 text-sm'>
            Image
          </div>
        )}
      </div>
      <h3 className='font-bold text-lg text-gray-900' style={{ fontFamily }}>
        {product.name || 'Product'}
      </h3>
      <p className='text-gray-500' style={{ fontFamily }}>
        {product.price || '$0.00'}
      </p>
      <button
        onClick={enableCart ? handleAdd : undefined}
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
    const cleanName = item.name || 'product';
    const stableId = cleanName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    addToCart({
      id: stableId,
      name: cleanName,
      price: parseFloat(item.price?.replace(/[^0-9.]/g, '')) || 0,
      imageUrl: item.image || '',
      quantity: 1,
    });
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
        onClick={enableCart ? handleAdd : undefined}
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
        bgImage: '',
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
        return (
          <SpacingWrapper {...props}>
            <div
              className={`relative w-full ${props.height} flex items-center ${props.align === 'left' ? 'justify-start text-left px-12' : 'justify-center text-center'} bg-gray-900`}
              style={{
                ...(props.bgImage
                  ? {
                      backgroundImage: `url(${props.bgImage})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }
                  : {}),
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
          },
          {
            name: props.p2_name,
            price: props.p2_price,
            image: props.p2_imageUrl,
          },
          {
            name: props.p3_name,
            price: props.p3_price,
            image: props.p3_imageUrl,
          },
          {
            name: props.p4_name,
            price: props.p4_price,
            image: props.p4_imageUrl,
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
          },
          {
            name: props.p2_name,
            price: props.p2_price,
            image: props.p2_imageUrl,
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
                <button className='bg-white text-black font-bold py-3 px-8 rounded-full'>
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
                  <button className='bg-black text-white font-bold py-3 px-8 rounded-lg'>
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
    ContactInfo: {
      fields: {
        title: { type: 'text' },
        address: { type: 'text' },
        phone: { type: 'text' },
        email: { type: 'text' },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('label', 'Label'),
        ...makeTypoFields('value', 'Value'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Contact Info',
        address: '123 Main St',
        phone: '+1 555 1234',
        email: 'hello@example.com',
        ...makeTypoDefaults('title', {
          size: 'text-3xl',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-tight',
        }),
        ...makeTypoDefaults('label', {
          size: 'text-lg',
          weight: 'font-bold',
          color: '#111827',
          align: 'text-left',
          lineHeight: 'leading-normal',
        }),
        ...makeTypoDefaults('value', {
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
        const l = getTypoFor(props, 'label');
        const v = getTypoFor(props, 'value');
        return (
          <SpacingWrapper {...props}>
            <div className='py-16 px-4 max-w-4xl mx-auto text-center'>
              <h2 className={`${t.className} mb-10`} style={t.style}>
                {props.title}
              </h2>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                <div className='bg-white p-6 rounded-xl shadow-sm border'>
                  📍{' '}
                  <h3 className={l.className} style={l.style}>
                    Address
                  </h3>
                  <p className={v.className} style={v.style}>
                    {props.address}
                  </p>
                </div>
                <div className='bg-white p-6 rounded-xl shadow-sm border'>
                  📞{' '}
                  <h3 className={l.className} style={l.style}>
                    Phone
                  </h3>
                  <p className={v.className} style={v.style}>
                    {props.phone}
                  </p>
                </div>
                <div className='bg-white p-6 rounded-xl shadow-sm border'>
                  ✉️{' '}
                  <h3 className={l.className} style={l.style}>
                    Email
                  </h3>
                  <p className={v.className} style={v.style}>
                    {props.email}
                  </p>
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
                  <button className='w-full bg-black text-white font-bold py-3 rounded-lg'>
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
    PricingTable: {
      fields: {
        title: { type: 'text' },
        ...makeTypoFields('title', 'Title'),
        ...makeTypoFields('plan', 'Plan Name'),
        ...makeTypoFields('price', 'Price'),
        ...spacingFields,
      },
      defaultProps: {
        title: 'Pricing',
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
          align: 'text-center',
          lineHeight: 'leading-normal',
        }),
        ...makeTypoDefaults('price', {
          size: 'text-4xl',
          weight: 'font-extrabold',
          color: '#111827',
          align: 'text-center',
          lineHeight: 'leading-normal',
        }),
        ...spacingDefaults,
      },
      render: (props) => {
        const t = getTypoFor(props, 'title');
        const pl = getTypoFor(props, 'plan');
        const pr = getTypoFor(props, 'price');
        return (
          <SpacingWrapper {...props}>
            <div className='px-4 max-w-5xl mx-auto text-center'>
              <h2 className={`${t.className} mb-10`} style={t.style}>
                {props.title}
              </h2>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                {['Basic', 'Pro', 'Enterprise'].map((plan, i) => (
                  <div
                    key={i}
                    className={`p-8 rounded-2xl border ${i === 1 ? 'border-black shadow-xl' : 'border-gray-200'}`}
                  >
                    <h3 className={`${pl.className} mb-2`} style={pl.style}>
                      {plan}
                    </h3>
                    <div className={`${pr.className} mb-6`} style={pr.style}>
                      ${(i + 1) * 49}
                    </div>
                    <button className='w-full bg-black text-white py-2 rounded-lg'>
                      Choose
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
              <button className='bg-white text-black font-bold py-3 px-8 rounded-full'>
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
                <button className='bg-white text-black py-2 px-6 rounded-full'>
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
  },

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
