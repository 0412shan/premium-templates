import React from 'react'
import * as z from 'zod'


export const layoutId = "cover"
export const layoutName = "1. Report Cover"
export const layoutDescription = "Professional cover page for ESG report."

export const Schema = z.object({
  bg_image: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("sustainable city green technology sunlight eco-friendly architecture").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  report_title: z.string().min(5).max(105).default("2024 Sustainability Report").meta({
    description: "Main heading text. Max 15 words",
  }),

  subtitle: z.string().min(10).max(175).default("Creating a Sustainable Future Together").meta({
    description: "Descriptive text. Max 25 words",
  }),

  company_name: z.string().min(10).max(70).default("Example Corp Ltd.").meta({
    description: "Descriptive text. Max 10 words",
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
          <div style={{ position: 'absolute', left: '0%', top: '0%', width: '100%', height: '100%', zIndex: 0, opacity: 0.3 }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.bg_image?.__image_url__ && (
                <img
                  src={data.bg_image.__image_url__}
                  alt={data.bg_image?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '10%', top: '30%', width: '80%', height: '20%', zIndex: 10 }}>
            <h1 className="text-5xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'center' }}>
              {data?.report_title || "2024 Sustainability Report"}
            </h1>
          </div>

          <div style={{ position: 'absolute', left: '20%', top: '50%', width: '60%', height: '10%', zIndex: 10 }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'center', fontSize: 'clamp(12px, 2vw, 18px)' }}>
              {data?.subtitle || "Creating a Sustainable Future Together"}
            </p>
          </div>

          <div style={{ position: 'absolute', left: '10%', top: '80%', width: '80%', height: '5%', zIndex: 10 }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'center' }}>
              {data?.company_name || "Example Corp Ltd."}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
