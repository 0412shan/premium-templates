import React from 'react'
import * as z from 'zod'


export const layoutId = "cover"
export const layoutName = "Tech Cover Page"
export const layoutDescription = "Bold cover page with logo and large title."

export const Schema = z.object({
  bg_tech: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("abstract technology circuit lines blue dark background").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  report_title: z.string().min(5).max(70).default("Annual Sustainability Report 2025").meta({
    description: "Main heading text. Max 10 words",
  }),

  company_logo: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("Professional business image").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  subtitle_tech: z.string().min(10).max(350).default("Innovation for a Green Future").meta({
    description: "Descriptive text. Max 50 words",
  }),
})

type SlideData = z.infer<typeof Schema>

interface SlideLayoutProps {
  data?: Partial<SlideData>
}

const DynamicSlideLayout: React.FC<SlideLayoutProps> = ({ data }) => {
  const localStyles = {
    fontFamily: "var(--heading-font-family, Inter)",
    backgroundColor: '#0F172A',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#0F172A',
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
          <div style={{ position: 'absolute', left: '0%', top: '0%', width: '100%', height: '100%', zIndex: 0, opacity: 0.95 }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.bg_tech?.__image_url__ && (
                <img
                  src={data.bg_tech.__image_url__}
                  alt={data.bg_tech?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '10%', top: '35%', width: '80%', height: '20%', zIndex: 10, color: '#FFFFFF' }}>
            <h1 className="text-5xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'left' }}>
              {data?.report_title || "Annual Sustainability Report 2025"}
            </h1>
          </div>

          <div style={{ position: 'absolute', left: '10%', top: '10%', width: '15%', height: '10%', zIndex: 10 }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.company_logo?.__image_url__ && (
                <img
                  src={data.company_logo.__image_url__}
                  alt={data.company_logo?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'contain' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '10%', top: '55%', width: '60%', height: '10%', zIndex: 10 }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'left' }}>
              {data?.subtitle_tech || "Innovation for a Green Future"}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
