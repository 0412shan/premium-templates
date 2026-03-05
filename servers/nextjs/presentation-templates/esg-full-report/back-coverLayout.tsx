import React from 'react'
import * as z from 'zod'


export const layoutId = "back-cover"
export const layoutName = "6. Contact / Back Cover"
export const layoutDescription = "Simple back cover with contact info."

export const Schema = z.object({
  logo_white: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("white simple company logo icon vector").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  thank_you: z.string().min(5).max(70).default("Thank You").meta({
    description: "Main heading text. Max 10 words",
  }),

  contact_info: z.string().min(10).max(350).default("Headquarters: 123 Sustainability Ave | Email: contact@example.com | Website: example-corp.com").meta({
    description: "Descriptive text. Max 50 words",
  }),

  disclaimer: z.string().min(10).max(350).default("© 2024 Example Corp. All rights reserved.").meta({
    description: "Descriptive text. Max 50 words",
  }),
})

type SlideData = z.infer<typeof Schema>

interface SlideLayoutProps {
  data?: Partial<SlideData>
}

const DynamicSlideLayout: React.FC<SlideLayoutProps> = ({ data }) => {
  const localStyles = {
    fontFamily: "var(--heading-font-family, Inter)",
    backgroundColor: '#111827',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#111827',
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
          <div style={{ position: 'absolute', left: '40%', top: '30%', width: '20%', height: '20%', zIndex: 10, opacity: 1 }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.logo_white?.__image_url__ && (
                <img
                  src={data.logo_white.__image_url__}
                  alt={data.logo_white?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'contain' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '10%', top: '55%', width: '80%', height: '10%', zIndex: 10 }}>
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'center' }}>
              {data?.thank_you || "Thank You"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '20%', top: '70%', width: '60%', height: '20%', zIndex: 10 }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'center' }}>
              {data?.contact_info || "Headquarters: 123 Sustainability Ave | Email: contact@example.com | Website: example-corp.com"}
            </p>
          </div>

          <div style={{ position: 'absolute', left: '10%', top: '92%', width: '80%', height: '5%', zIndex: 10 }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'center' }}>
              {data?.disclaimer || "© 2024 Example Corp. All rights reserved."}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
