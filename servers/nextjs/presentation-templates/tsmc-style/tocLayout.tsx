import React from 'react'
import * as z from 'zod'


export const layoutId = "toc"
export const layoutName = "Table of Contents"
export const layoutDescription = "Clean list layout for report sections."

export const Schema = z.object({
  page_title: z.string().min(5).max(70).default("Table of Contents").meta({
    description: "Main heading text. Max 10 words",
  }),

  chapters: z.array(z.object({
    title: z.string().min(3).max(30).default("Point").meta({ description: "Bullet title" }),
    description: z.string().min(10).max(150).default("Description text").meta({ description: "Bullet description" }),
  })).min(1).max(5).default([{"title":"Point One","description":"Description for the first point"},{"title":"Point Two","description":"Description for the second point"},{"title":"Point Three","description":"Description for the third point"}]).meta({
    description: "List of bullet points",
  }),

  side_img: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("clean laboratory cleanroom technology").meta({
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
    backgroundColor: '#F8FAFC',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#F8FAFC',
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
              {data?.page_title || "Table of Contents"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '20%', width: '45%', height: '70%' }}>
            <div className="space-y-3">
              {(data?.chapters || []).map((item, idx) => (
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

          <div style={{ position: 'absolute', left: '55%', top: '20%', width: '40%', height: '70%' }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.side_img?.__image_url__ && (
                <img
                  src={data.side_img.__image_url__}
                  alt={data.side_img?.__image_prompt__ || "Image"}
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
