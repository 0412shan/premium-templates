import React from 'react'
import * as z from 'zod'


export const layoutId = "organic-cover"
export const layoutName = "1. Nature Cover"
export const layoutDescription = "Soft, rounded, nature-inspired cover layout."

export const Schema = z.object({
  bg_hero: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("lush forest peaceful morning sun").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  report_title: z.string().min(5).max(70).default("Harmony with Nature").meta({
    description: "Main heading text. Max 10 words",
  }),

  report_subtitle: z.string().min(10).max(105).default("2024 CSR Report").meta({
    description: "Descriptive text. Max 15 words",
  }),
})

type SlideData = z.infer<typeof Schema>

interface SlideLayoutProps {
  data?: Partial<SlideData>
}

const DynamicSlideLayout: React.FC<SlideLayoutProps> = ({ data }) => {
  const localStyles = {
    fontFamily: "var(--heading-font-family, Inter)",
    backgroundColor: '#F2F0E6',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#F2F0E6',
  } as React.CSSProperties;

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <div
        className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
        style={localStyles}
      >
        <div className="relative w-full h-full">
          <div style={{ position: 'absolute', left: '10%', top: '10%', width: '80%', height: '50%', zIndex: 5, borderRadius: '24px' }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '24px' }}>
              {data?.bg_hero?.__image_url__ && (
                <img
                  src={data.bg_hero.__image_url__}
                  alt={data.bg_hero?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '20%', top: '70%', width: '60%', height: '10%', zIndex: 10 }}>
            <h1 className="text-5xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'center' }}>
              {data?.report_title || "Harmony with Nature"}
            </h1>
          </div>

          <div style={{ position: 'absolute', left: '20%', top: '85%', width: '60%', height: '5%', zIndex: 10 }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'center', fontSize: 'clamp(12px, 2vw, 18px)' }}>
              {data?.report_subtitle || "2024 CSR Report"}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
