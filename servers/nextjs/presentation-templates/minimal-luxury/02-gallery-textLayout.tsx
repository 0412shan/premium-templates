import React from 'react'
import * as z from 'zod'


export const layoutId = "02_gallery_text"
export const layoutName = "Gallery Showcase"
export const layoutDescription = "Vertical image strip with descriptive text"

export const Schema = z.object({
  img1: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("minimalist interior design white room plant").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  img2: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("abstract beige sculpture art detail").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  head: z.string().min(5).max(70).default("Curated Spaces").meta({
    description: "Main heading text. Max 10 words",
  }),

  desc: z.string().min(10).max(420).default("We believe in the power of negative space. Less clutter means more clarity.").meta({
    description: "Descriptive text. Max 60 words",
  }),
})

type SlideData = z.infer<typeof Schema>

interface SlideLayoutProps {
  data?: Partial<SlideData>
}

const DynamicSlideLayout: React.FC<SlideLayoutProps> = ({ data }) => {
  const localStyles = {
    fontFamily: "var(--heading-font-family, Lato)",
    backgroundColor: '#FFFFFF',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#FFFFFF',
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
          <div style={{ position: 'absolute', left: '5%', top: '10%', width: '28%', height: '60%' }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.img1?.__image_url__ && (
                <img
                  src={data.img1.__image_url__}
                  alt={data.img1?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '36%', top: '30%', width: '28%', height: '60%' }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.img2?.__image_url__ && (
                <img
                  src={data.img2.__image_url__}
                  alt={data.img2?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '70%', top: '20%', width: '25%', height: '20%' }}>
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'left' }}>
              {data?.head || "Curated Spaces"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '70%', top: '45%', width: '25%', height: '40%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'left' }}>
              {data?.desc || "We believe in the power of negative space. Less clutter means more clarity."}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
