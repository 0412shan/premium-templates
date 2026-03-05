import React from 'react'
import * as z from 'zod'


export const layoutId = "01_cover"
export const layoutName = "Pop Art Cover"
export const layoutDescription = "Bold colorful shapes with big text"

export const Schema = z.object({
  blob1: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("abstract organic blob shape yellow vector style flat").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  blob2: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("abstract organic blob shape teal vector style flat").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  title: z.string().min(5).max(70).default("WE CREATE MAGIC").meta({
    description: "Main heading text. Max 10 words",
  }),

  sub: z.string().min(10).max(350).default("Digital Marketing • Branding • Design").meta({
    description: "Descriptive text. Max 50 words",
  }),
})

type SlideData = z.infer<typeof Schema>

interface SlideLayoutProps {
  data?: Partial<SlideData>
}

const DynamicSlideLayout: React.FC<SlideLayoutProps> = ({ data }) => {
  const localStyles = {
    fontFamily: "var(--heading-font-family, Poppins)",
    backgroundColor: '#F7F9FC',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#F7F9FC',
  } as React.CSSProperties;

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <div
        className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
        style={localStyles}
      >
        <div className="relative w-full h-full">
          <div style={{ position: 'absolute', left: '-10%', top: '-10%', width: '50%', height: '50%', zIndex: 0 }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.blob1?.__image_url__ && (
                <img
                  src={data.blob1.__image_url__}
                  alt={data.blob1?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'contain' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '60%', top: '50%', width: '50%', height: '60%', zIndex: 0 }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.blob2?.__image_url__ && (
                <img
                  src={data.blob2.__image_url__}
                  alt={data.blob2?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'contain' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '15%', top: '30%', width: '70%', height: '25%' }}>
            <h1 className="text-5xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'center' }}>
              {data?.title || "WE CREATE MAGIC"}
            </h1>
          </div>

          <div style={{ position: 'absolute', left: '25%', top: '55%', width: '50%', height: '10%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'center' }}>
              {data?.sub || "Digital Marketing • Branding • Design"}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
