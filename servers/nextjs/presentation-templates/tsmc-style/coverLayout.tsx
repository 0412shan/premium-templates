import React from 'react'
import * as z from 'zod'


export const layoutId = "cover"
export const layoutName = "TSMC Cover Page"
export const layoutDescription = "Professional cover with corporate branding."

export const Schema = z.object({
  logo: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("tsmc logo blue").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  title: z.string().min(5).max(70).default("2024 Sustainability Report").meta({
    description: "Main heading text. Max 10 words",
  }),

  subtitle: z.string().min(10).max(140).default("Driving Innovation for a Sustainable Future.").meta({
    description: "Descriptive text. Max 20 words",
  }),

  hero_bg: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("futuristic chip wafer macro photography blue technology").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  year: z.string().min(10).max(14).default("2024").meta({
    description: "Descriptive text. Max 2 words",
  }),
})

type SlideData = z.infer<typeof Schema>

interface SlideLayoutProps {
  data?: Partial<SlideData>
}

const DynamicSlideLayout: React.FC<SlideLayoutProps> = ({ data }) => {
  const localStyles = {
    fontFamily: "var(--heading-font-family, Inter, sans-serif)",
    backgroundColor: '#FFFFFF',
    '--primary-accent-color': '#003366',
    '--card-background-color': '#FFFFFF',
  } as React.CSSProperties;

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Inter,+sans-serif:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <div
        className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
        style={localStyles}
      >
        <div className="relative w-full h-full">
          <div style={{ position: 'absolute', left: '5%', top: '5%', width: '20%', height: '10%' }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.logo?.__image_url__ && (
                <img
                  src={data.logo.__image_url__}
                  alt={data.logo?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'contain' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '30%', width: '80%', height: '20%' }}>
            <h1 className="text-5xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'left' }}>
              {data?.title || "2024 Sustainability Report"}
            </h1>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '52%', width: '60%', height: '10%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'left' }}>
              {data?.subtitle || "Driving Innovation for a Sustainable Future."}
            </p>
          </div>

          <div style={{ position: 'absolute', left: '40%', top: '0%', width: '60%', height: '100%', zIndex: -1 }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.hero_bg?.__image_url__ && (
                <img
                  src={data.hero_bg.__image_url__}
                  alt={data.hero_bg?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '85%', width: '20%', height: '5%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'left' }}>
              {data?.year || "2024"}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
