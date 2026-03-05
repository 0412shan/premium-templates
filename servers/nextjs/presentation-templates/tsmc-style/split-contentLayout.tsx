import React from 'react'
import * as z from 'zod'


export const layoutId = "split-content"
export const layoutName = "Process Description"
export const layoutDescription = "Image and text side-by-side for technical details."

export const Schema = z.object({
  title: z.string().min(5).max(70).default("Advanced Manufacturing").meta({
    description: "Main heading text. Max 10 words",
  }),

  body: z.string().min(10).max(1050).default("TSMC leads the world in advanced process technology...").meta({
    description: "Descriptive text. Max 150 words",
  }),

  diagram: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("semiconductor fabrication process diagram schematic blue styling").meta({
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
    backgroundColor: '#F0F4F8',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#F0F4F8',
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
          <div style={{ position: 'absolute', left: '5%', top: '5%', width: '90%', height: '10%' }}>
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'left' }}>
              {data?.title || "Advanced Manufacturing"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '20%', width: '45%', height: '70%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'left' }}>
              {data?.body || "TSMC leads the world in advanced process technology..."}
            </p>
          </div>

          <div style={{ position: 'absolute', left: '55%', top: '20%', width: '40%', height: '70%' }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.diagram?.__image_url__ && (
                <img
                  src={data.diagram.__image_url__}
                  alt={data.diagram?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'contain' }}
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
