import React from 'react'
import * as z from 'zod'


export const layoutId = "cover"
export const layoutName = "Insurance CSR Cover"
export const layoutDescription = "Warm and welcoming cover page."

export const Schema = z.object({
  hero: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("happy multigenerational asian family bright park sunlight natural authentic").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  title: z.string().min(5).max(70).default("Protecting What Matters").meta({
    description: "Main heading text. Max 10 words",
  }),

  subtitle: z.string().min(10).max(105).default("2024 Corporate Social Responsibility Report").meta({
    description: "Descriptive text. Max 15 words",
  }),
})

type SlideData = z.infer<typeof Schema>

interface SlideLayoutProps {
  data?: Partial<SlideData>
}

const DynamicSlideLayout: React.FC<SlideLayoutProps> = ({ data }) => {
  const localStyles = {
    fontFamily: "var(--heading-font-family, Lato, sans-serif)",
    backgroundColor: '#FFF8E1',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#FFF8E1',
  } as React.CSSProperties;

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Lato,+sans-serif:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <div
        className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
        style={localStyles}
      >
        <div className="relative w-full h-full">
          <div style={{ position: 'absolute', left: '0%', top: '0%', width: '100%', height: '70%' }}>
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

          <div style={{ position: 'absolute', left: '5%', top: '75%', width: '90%', height: '15%' }}>
            <h1 className="text-5xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'center' }}>
              {data?.title || "Protecting What Matters"}
            </h1>
          </div>

          <div style={{ position: 'absolute', left: '10%', top: '92%', width: '80%', height: '5%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'center' }}>
              {data?.subtitle || "2024 Corporate Social Responsibility Report"}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
