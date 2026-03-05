import React from 'react'
import * as z from 'zod'


export const layoutId = "insurance-care-layout"
export const layoutName = "Insurance CSR Report"
export const layoutDescription = "Warm and human-centric layout for corporate social responsibility reports."

export const Schema = z.object({
  main_title: z.string().min(5).max(70).default("Heading Text").meta({
    description: "Main heading text. Max 10 words",
  }),

  hero_image: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("happy family diverse community insurance care warm lighting").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  csr_highlights: z.array(z.object({
    title: z.string().min(3).max(30).default("Point").meta({ description: "Bullet title" }),
    description: z.string().min(10).max(150).default("Description text").meta({ description: "Bullet description" }),
    icon: z.object({
      __icon_url__: z.string().default("").meta({ description: "Icon URL" }),
      __icon_query__: z.string().min(2).max(20).default("star").meta({ description: "Icon search query" }),
    }).optional(),
  })).min(1).max(5).default([{"title":"Community Outreach","description":"Supported 50+ local charities through volunteer programs."},{"title":"Health Education","description":"Organized 200 free health seminars for the elderly."},{"title":"Disaster Relief","description":"Donated $1M to emergency relief funds."}]).meta({
    description: "List of bullet points with icons",
  }),

  bg_pattern: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("soft orange gradient wave abstract").meta({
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
    backgroundColor: '#FFFFFF',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#FFFFFF',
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
          <div style={{ position: 'absolute', left: '5%', top: '6%', width: '90%', height: '12%', zIndex: 10 }}>
            <h1 className="text-5xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'center' }}>
              {data?.main_title || "Heading"}
            </h1>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '22%', width: '40%', height: '70%', zIndex: 5, borderRadius: '8px' }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '8px' }}>
              {data?.hero_image?.__image_url__ && (
                <img
                  src={data.hero_image.__image_url__}
                  alt={data.hero_image?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '50%', top: '22%', width: '45%', height: '70%', zIndex: 10 }}>
            <div className="space-y-4">
              {(data?.csr_highlights || []).map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'var(--primary-accent-color, #9333ea)' }}>
                    <span className="text-white text-lg">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1" style={{ color: 'var(--text-heading-color, #111827)' }}>{item.title}</h4>
                    <p className="text-sm" style={{ color: 'var(--text-body-color, #6B7280)' }}>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '0%', top: '80%', width: '100%', height: '20%', zIndex: 0, opacity: 0.3 }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.bg_pattern?.__image_url__ && (
                <img
                  src={data.bg_pattern.__image_url__}
                  alt={data.bg_pattern?.__image_prompt__ || "Image"}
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
