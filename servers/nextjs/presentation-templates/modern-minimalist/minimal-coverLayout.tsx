import React from 'react'
import * as z from 'zod'


export const layoutId = "minimal-cover"
export const layoutName = "1. Minimalist Cover"
export const layoutDescription = "Clean, bold typography cover for modern reports."

export const Schema = z.object({
  year: z.string().min(5).max(70).default("2024").meta({
    description: "Main heading text. Max 10 words",
  }),

  title: z.string().min(5).max(84).default("ANNUAL ENVIRONMENTAL IMPACT").meta({
    description: "Main heading text. Max 12 words",
  }),

  subtitle: z.string().min(10).max(140).default("Transparency & Action - Sustainable Development").meta({
    description: "Descriptive text. Max 20 words",
  }),

  accent_image: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("minimalist abstract white architecture blue sky").meta({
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
    fontFamily: "var(--heading-font-family, Inter)",
    backgroundColor: '#FFFFFF',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#FFFFFF',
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
          <div style={{ position: 'absolute', left: '10%', top: '10%', width: '20%', height: '10%', zIndex: 10 }}>
            <h1 className="text-5xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'left' }}>
              {data?.year || "2024"}
            </h1>
          </div>

          <div style={{ position: 'absolute', left: '10%', top: '25%', width: '60%', height: '40%', zIndex: 10 }}>
            <h1 className="text-5xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'left' }}>
              {data?.title || "ANNUAL ENVIRONMENTAL IMPACT"}
            </h1>
          </div>

          <div style={{ position: 'absolute', left: '10%', top: '70%', width: '40%', height: '15%', zIndex: 10 }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'left', fontSize: 'clamp(12px, 2vw, 18px)' }}>
              {data?.subtitle || "Transparency & Action - Sustainable Development"}
            </p>
          </div>

          <div style={{ position: 'absolute', left: '60%', top: '10%', width: '30%', height: '80%', zIndex: 5, opacity: 1 }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.accent_image?.__image_url__ && (
                <img
                  src={data.accent_image.__image_url__}
                  alt={data.accent_image?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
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
