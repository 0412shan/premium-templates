import React from 'react'
import * as z from 'zod'


export const layoutId = "01_cover"
export const layoutName = "Neon Cover"
export const layoutDescription = "High impact neon title with dark digital background"

export const Schema = z.object({
  bg: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("cyberpunk city street rain neon lights pink blue dark futuristic").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  title: z.string().min(5).max(70).default("FUTURE TECH 2077").meta({
    description: "Main heading text. Max 10 words",
  }),

  subtitle: z.string().min(10).max(105).default("The next generation of digital evolution").meta({
    description: "Descriptive text. Max 15 words",
  }),

  tag: z.string().min(10).max(350).default("SYSTEM_READY").meta({
    description: "Descriptive text. Max 50 words",
  }),
})

type SlideData = z.infer<typeof Schema>

interface SlideLayoutProps {
  data?: Partial<SlideData>
}

const DynamicSlideLayout: React.FC<SlideLayoutProps> = ({ data }) => {
  const localStyles = {
    fontFamily: "var(--heading-font-family, Orbitron)",
    backgroundColor: '#050505',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#050505',
  } as React.CSSProperties;

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700&display=swap"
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

          <div style={{ position: 'absolute', left: '5%', top: '40%', width: '90%', height: '20%' }}>
            <h1 className="text-5xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'center' }}>
              {data?.title || "FUTURE TECH 2077"}
            </h1>
          </div>

          <div style={{ position: 'absolute', left: '20%', top: '65%', width: '60%', height: '10%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'center' }}>
              {data?.subtitle || "The next generation of digital evolution"}
            </p>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '5%', width: '20%', height: '5%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'left' }}>
              {data?.tag || "SYSTEM_READY"}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
