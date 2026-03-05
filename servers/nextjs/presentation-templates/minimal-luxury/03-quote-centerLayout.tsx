import React from 'react'
import * as z from 'zod'


export const layoutId = "03_quote_center"
export const layoutName = "Elegant Quote"
export const layoutDescription = "Centered serif quote with ample borders"

export const Schema = z.object({
  quote: z.string().min(5).max(70).default("\"Simplicity is the ultimate sophistication.\"").meta({
    description: "Main heading text. Max 10 words",
  }),

  author: z.string().min(10).max(350).default("— Leonardo da Vinci").meta({
    description: "Descriptive text. Max 50 words",
  }),

  bg: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("white marble texture subtle veins high resolution").meta({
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
    fontFamily: "var(--heading-font-family, Playfair Display)",
    backgroundColor: '#FFFFFF',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#FFFFFF',
  } as React.CSSProperties;

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <div
        className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
        style={localStyles}
      >
        <div className="relative w-full h-full">
          <div style={{ position: 'absolute', left: '20%', top: '35%', width: '60%', height: '30%' }}>
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'center' }}>
              {data?.quote || "\"Simplicity is the ultimate sophistication.\""}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '40%', top: '70%', width: '20%', height: '10%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'center' }}>
              {data?.author || "— Leonardo da Vinci"}
            </p>
          </div>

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
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
