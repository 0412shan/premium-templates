import React from 'react'
import * as z from 'zod'


export const layoutId = "social-impact"
export const layoutName = "4. Social Impact"
export const layoutDescription = "Layout for showcasing social initiatives with imagery."

export const Schema = z.object({
  social_title: z.string().min(5).max(70).default("Community Engagement").meta({
    description: "Main heading text. Max 10 words",
  }),

  event_photo: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("volunteers planting trees community service happy diverse group").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  initiatives: z.array(z.object({
    title: z.string().min(3).max(30).default("Point").meta({ description: "Bullet title" }),
    description: z.string().min(10).max(150).default("Description text").meta({ description: "Bullet description" }),
  })).min(1).max(5).default([{"title":"Volunteer Day","description":"500 employee hours contributed."},{"title":"Education Fund","description":"Scholarships for 50 students."},{"title":"Local Sourcing","description":"Partnered with 20 local farms."}]).meta({
    description: "List of bullet points",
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
          <div style={{ position: 'absolute', left: '5%', top: '5%', width: '90%', height: '10%', zIndex: 10 }}>
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'left' }}>
              {data?.social_title || "Community Engagement"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '20%', width: '55%', height: '70%', zIndex: 5, borderRadius: '8px' }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '8px' }}>
              {data?.event_photo?.__image_url__ && (
                <img
                  src={data.event_photo.__image_url__}
                  alt={data.event_photo?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '65%', top: '20%', width: '30%', height: '70%', zIndex: 10 }}>
            <div className="space-y-3">
              {(data?.initiatives || []).map((item, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <span className="text-lg" style={{ color: 'var(--primary-accent-color, #9333ea)' }}>•</span>
                  <div>
                    <h4 className="font-semibold" style={{ color: 'var(--text-heading-color, #111827)' }}>{item.title}</h4>
                    <p className="text-sm" style={{ color: 'var(--text-body-color, #6B7280)' }}>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
