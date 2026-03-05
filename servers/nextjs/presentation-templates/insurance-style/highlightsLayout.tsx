import React from 'react'
import * as z from 'zod'


export const layoutId = "highlights"
export const layoutName = "Community Highlights"
export const layoutDescription = "3-column layout for key achievements."

export const Schema = z.object({
  heading: z.string().min(5).max(70).default("Our Commitment").meta({
    description: "Main heading text. Max 10 words",
  }),

  img_1: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("community volunteers working together").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  desc_1: z.string().min(10).max(350).default("Community Support Programs").meta({
    description: "Descriptive text. Max 50 words",
  }),

  img_2: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("doctor consultation senior citizen care").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  desc_2: z.string().min(10).max(350).default("Elderly Care Initiatives").meta({
    description: "Descriptive text. Max 50 words",
  }),

  img_3: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("planting trees green environmental park").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  desc_3: z.string().min(10).max(350).default("Environmental Stewardship").meta({
    description: "Descriptive text. Max 50 words",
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
          <div style={{ position: 'absolute', left: '5%', top: '5%', width: '90%', height: '10%' }}>
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'center' }}>
              {data?.heading || "Our Commitment"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '20%', width: '28%', height: '30%' }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.img_1?.__image_url__ && (
                <img
                  src={data.img_1.__image_url__}
                  alt={data.img_1?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '52%', width: '28%', height: '40%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'left' }}>
              {data?.desc_1 || "Community Support Programs"}
            </p>
          </div>

          <div style={{ position: 'absolute', left: '36%', top: '20%', width: '28%', height: '30%' }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.img_2?.__image_url__ && (
                <img
                  src={data.img_2.__image_url__}
                  alt={data.img_2?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '36%', top: '52%', width: '28%', height: '40%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'left' }}>
              {data?.desc_2 || "Elderly Care Initiatives"}
            </p>
          </div>

          <div style={{ position: 'absolute', left: '67%', top: '20%', width: '28%', height: '30%' }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.img_3?.__image_url__ && (
                <img
                  src={data.img_3.__image_url__}
                  alt={data.img_3?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '67%', top: '52%', width: '28%', height: '40%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'left' }}>
              {data?.desc_3 || "Environmental Stewardship"}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
