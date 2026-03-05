import React from 'react'
import * as z from 'zod'


export const layoutId = "01_cover"
export const layoutName = "Editorial Cover"
export const layoutDescription = "Magazine style cover with large serif typography"

export const Schema = z.object({
  hero: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("high fashion model minimal background beige aesthetic studio lighting").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  brand: z.string().min(5).max(70).default("VOGUE").meta({
    description: "Main heading text. Max 10 words",
  }),

  title: z.string().min(5).max(70).default("The Art of\nMinimalism").meta({
    description: "Main heading text. Max 10 words",
  }),

  issue: z.string().min(10).max(350).default("ISSUE 24 • SPRING 2024").meta({
    description: "Descriptive text. Max 50 words",
  }),
})

type SlideData = z.infer<typeof Schema>

interface SlideLayoutProps {
  data?: Partial<SlideData>
}

const DynamicSlideLayout: React.FC<SlideLayoutProps> = ({ data }) => {
  const localStyles = {
    fontFamily: "var(--heading-font-family, Playfair Display)",
    backgroundColor: '#FAFAFA',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#FAFAFA',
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
          <div style={{ position: 'absolute', left: '50%', top: '0%', width: '50%', height: '100%' }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.hero?.__image_url__ && (
                <img
                  src={data.hero.__image_url__}
                  alt={data.hero?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '10%', width: '40%', height: '10%' }}>
            <h1 className="text-5xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'left' }}>
              {data?.brand || "VOGUE"}
            </h1>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '35%', width: '40%', height: '30%' }}>
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'left' }}>
              {data?.title || "The Art of\nMinimalism"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '90%', width: '20%', height: '5%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'left' }}>
              {data?.issue || "ISSUE 24 • SPRING 2024"}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
