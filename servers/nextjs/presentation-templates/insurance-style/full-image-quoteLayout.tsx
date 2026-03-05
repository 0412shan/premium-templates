import React from 'react'
import * as z from 'zod'


export const layoutId = "full-image-quote"
export const layoutName = "Inspirational Quote"
export const layoutDescription = "Full background image with overlay text."

export const Schema = z.object({
  bg: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("warm sunrise landscape peaceful view mountains").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  quote: z.string().min(5).max(70).default("'To give real service you must add something which cannot be bought or measured with money.'").meta({
    description: "Main heading text. Max 10 words",
  }),

  author: z.string().min(10).max(70).default("- Douglas Adams").meta({
    description: "Descriptive text. Max 10 words",
  }),
})

type SlideData = z.infer<typeof Schema>

interface SlideLayoutProps {
  data?: Partial<SlideData>
}

const DynamicSlideLayout: React.FC<SlideLayoutProps> = ({ data }) => {
  const localStyles = {
    fontFamily: "var(--heading-font-family, Lato)",
    backgroundColor: '#FFF8E1',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#FFF8E1',
  } as React.CSSProperties;

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Lato:wght@400;500;600;700&display=swap"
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

          <div style={{ position: 'absolute', left: '15%', top: '30%', width: '70%', height: '30%' }}>
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'center' }}>
              {data?.quote || "'To give real service you must add something which cannot be bought or measured with money.'"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '20%', top: '65%', width: '60%', height: '10%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'center' }}>
              {data?.author || "- Douglas Adams"}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
