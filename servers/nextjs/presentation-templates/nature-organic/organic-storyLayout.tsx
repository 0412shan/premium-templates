import React from 'react'
import * as z from 'zod'


export const layoutId = "organic-story"
export const layoutName = "2. Our Story"
export const layoutDescription = "Layout with circular image and storytelling space."

export const Schema = z.object({
  story_img: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("hands holding sapling soil nature").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  story_title: z.string().min(5).max(70).default("Rooted in Community").meta({
    description: "Main heading text. Max 10 words",
  }),

  story_body: z.string().min(10).max(1400).default("Just like a tree needs strong roots, our commitment to sustainability is grounded in local communities...").meta({
    description: "Descriptive text. Max 200 words",
  }),
})

type SlideData = z.infer<typeof Schema>

interface SlideLayoutProps {
  data?: Partial<SlideData>
}

const DynamicSlideLayout: React.FC<SlideLayoutProps> = ({ data }) => {
  const localStyles = {
    fontFamily: "var(--heading-font-family, Inter)",
    backgroundColor: '#F2F0E6',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#F2F0E6',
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
        <div className="grid h-full" style={{ gridTemplateColumns: '40% 60%', gap: '0px', backgroundColor: '#F2F0E6' }}>
          {/* Left Column */}
          <div className="flex flex-col p-8 justify-center" style={{ backgroundColor: 'transparent' }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '50%' }}>
              {data?.story_img?.__image_url__ && (
                <img
                  src={data.story_img.__image_url__}
                  alt={data.story_img?.__image_prompt__ || "Image"}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col p-8 justify-start" style={{ backgroundColor: 'transparent' }}>
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-heading-color, #111827)' }}>
              {data?.story_title || "Rooted in Community"}
            </h2>

            <p className="text-lg leading-relaxed mb-4" style={{ color: 'var(--text-body-color, #6B7280)' }}>
              {data?.story_body || "Just like a tree needs strong roots, our commitment to sustainability is grounded in local communities..."}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
