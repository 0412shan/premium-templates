import React from 'react'
import * as z from 'zod'


export const layoutId = "back-cover"
export const layoutName = "Back Cover"
export const layoutDescription = "Simple closing page with contact information."

export const Schema = z.object({
  bg: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("abstract digital network darker blue background").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  closing: z.string().min(5).max(70).default("Thank You").meta({
    description: "Main heading text. Max 10 words",
  }),

  contact: z.string().min(10).max(210).default("www.tsmc.com | esg@tsmc.com").meta({
    description: "Descriptive text. Max 30 words",
  }),
})

type SlideData = z.infer<typeof Schema>

interface SlideLayoutProps {
  data?: Partial<SlideData>
}

const DynamicSlideLayout: React.FC<SlideLayoutProps> = ({ data }) => {
  const localStyles = {
    fontFamily: "var(--heading-font-family, Inter)",
    backgroundColor: '#003366',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#003366',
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
          <div style={{ position: 'absolute', left: '0%', top: '0%', width: '100%', height: '100%', zIndex: -1 }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.bg?.__image_url__ && (
                <img
                  src={data.bg.__image_url__}
                  alt={data.bg?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '10%', top: '40%', width: '80%', height: '10%' }}>
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'center' }}>
              {data?.closing || "Thank You"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '20%', top: '55%', width: '60%', height: '20%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'center' }}>
              {data?.contact || "www.tsmc.com | esg@tsmc.com"}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
