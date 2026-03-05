import React from 'react'
import * as z from 'zod'


export const layoutId = "02_team_bubbles"
export const layoutName = "Our Team"
export const layoutDescription = "Circular team member photos"

export const Schema = z.object({
  title: z.string().min(5).max(70).default("MEET THE CREATORS").meta({
    description: "Main heading text. Max 10 words",
  }),

  p1: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("portrait creative designer glasses colorful background studio").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  n1: z.string().min(10).max(350).default("Alex - Art Director").meta({
    description: "Descriptive text. Max 50 words",
  }),

  p2: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("portrait young developer smiling diverse").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  n2: z.string().min(10).max(350).default("Sam - Lead Dev").meta({
    description: "Descriptive text. Max 50 words",
  }),

  p3: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("portrait marketing manager professional casual").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  n3: z.string().min(10).max(350).default("Jordan - Strategy").meta({
    description: "Descriptive text. Max 50 words",
  }),
})

type SlideData = z.infer<typeof Schema>

interface SlideLayoutProps {
  data?: Partial<SlideData>
}

const DynamicSlideLayout: React.FC<SlideLayoutProps> = ({ data }) => {
  const localStyles = {
    fontFamily: "var(--heading-font-family, Open Sans)",
    backgroundColor: '#FFFFFF',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#FFFFFF',
  } as React.CSSProperties;

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <div
        className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
        style={localStyles}
      >
        <div className="relative w-full h-full">
          <div style={{ position: 'absolute', left: '5%', top: '5%', width: '90%', height: '10%' }}>
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'center' }}>
              {data?.title || "MEET THE CREATORS"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '10%', top: '25%', width: '20%', height: '35%' }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.p1?.__image_url__ && (
                <img
                  src={data.p1.__image_url__}
                  alt={data.p1?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '10%', top: '62%', width: '20%', height: '5%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'center' }}>
              {data?.n1 || "Alex - Art Director"}
            </p>
          </div>

          <div style={{ position: 'absolute', left: '40%', top: '25%', width: '20%', height: '35%' }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.p2?.__image_url__ && (
                <img
                  src={data.p2.__image_url__}
                  alt={data.p2?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '40%', top: '62%', width: '20%', height: '5%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'center' }}>
              {data?.n2 || "Sam - Lead Dev"}
            </p>
          </div>

          <div style={{ position: 'absolute', left: '70%', top: '25%', width: '20%', height: '35%' }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.p3?.__image_url__ && (
                <img
                  src={data.p3.__image_url__}
                  alt={data.p3?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '70%', top: '62%', width: '20%', height: '5%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'center' }}>
              {data?.n3 || "Jordan - Strategy"}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
