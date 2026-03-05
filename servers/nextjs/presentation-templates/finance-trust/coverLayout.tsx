import React from 'react'
import * as z from 'zod'


export const layoutId = "cover"
export const layoutName = "Finance Cover Page"
export const layoutDescription = "Professional and warm cover page for financial reports."

export const Schema = z.object({
  hero_cover: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("warm sunlight office cityscape").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  brand_band: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("soft beige texture paper").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  cover_title: z.string().min(5).max(70).default("2025 Annual Financial Report").meta({
    description: "Main heading text. Max 10 words",
  }),

  cover_subtitle: z.string().min(10).max(350).default("Building Trust, Delivering Value").meta({
    description: "Descriptive text. Max 50 words",
  }),

  company_logo_cover: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("Professional business image").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),
})

type SlideData = z.infer<typeof Schema>

interface SlideLayoutProps {
  data?: Partial<SlideData>
}

const DynamicSlideLayout: React.FC<SlideLayoutProps> = ({ data }) => {
  const localStyles = {
    fontFamily: "var(--heading-font-family, Merriweather)",
    backgroundColor: '#FAFAF9',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#FAFAF9',
  } as React.CSSProperties;

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <div
        className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
        style={localStyles}
      >
        <div className="relative w-full h-full">
          <div style={{ position: 'absolute', left: '0%', top: '0%', width: '100%', height: '60%', zIndex: 0, opacity: 0.9 }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.hero_cover?.__image_url__ && (
                <img
                  src={data.hero_cover.__image_url__}
                  alt={data.hero_cover?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '0%', top: '58%', width: '100%', height: '42%', zIndex: 1, opacity: 1 }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.brand_band?.__image_url__ && (
                <img
                  src={data.brand_band.__image_url__}
                  alt={data.brand_band?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '10%', top: '65%', width: '80%', height: '15%', zIndex: 10, color: '#2C3E50' }}>
            <h1 className="text-5xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'center' }}>
              {data?.cover_title || "2025 Annual Financial Report"}
            </h1>
          </div>

          <div style={{ position: 'absolute', left: '20%', top: '82%', width: '60%', height: '10%', zIndex: 10 }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'center' }}>
              {data?.cover_subtitle || "Building Trust, Delivering Value"}
            </p>
          </div>

          <div style={{ position: 'absolute', left: '45%', top: '52%', width: '10%', height: '12%', zIndex: 20 }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.company_logo_cover?.__image_url__ && (
                <img
                  src={data.company_logo_cover.__image_url__}
                  alt={data.company_logo_cover?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'contain' }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
