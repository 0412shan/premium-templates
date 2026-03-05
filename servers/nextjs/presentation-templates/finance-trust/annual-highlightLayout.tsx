import React from 'react'
import * as z from 'zod'


export const layoutId = "annual-highlight"
export const layoutName = "Financial Trust Highlight"
export const layoutDescription = "A warm, trustworthy layout for financial and insurance reports."

export const Schema = z.object({
  header_image: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("happy family sunny park insurance warm lighting").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  white_overlay: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("white gradient fade up").meta({
      description: "Image generation prompt",
    }),
  }).default({}).meta({
    description: "Image with URL and prompt",
  }),

  page_title: z.string().min(5).max(70).default("Commitment to Care").meta({
    description: "Main heading text. Max 10 words",
  }),

  intro_text: z.string().min(10).max(350).default("We provide comprehensive protection for what matters most to you.").meta({
    description: "Descriptive text. Max 50 words",
  }),

  highlights: z.array(z.object({
    title: z.string().min(3).max(30).default("Point").meta({ description: "Bullet title" }),
    description: z.string().min(10).max(150).default("Description text").meta({ description: "Bullet description" }),
    icon: z.object({
      __icon_url__: z.string().default("").meta({ description: "Icon URL" }),
      __icon_query__: z.string().min(2).max(20).default("star").meta({ description: "Icon search query" }),
    }).optional(),
  })).min(1).max(5).default([{"title":"Customer First","description":"24/7 support line for all policy holders."},{"title":"Rapid Claims","description":"Average claim processing time under 48 hours."},{"title":"Community Support","description":"Investing 5% of profits into local development."}]).meta({
    description: "List of bullet points with icons",
  }),

  financial_data: z.object({
    headers: z.array(z.string()).min(2).max(2).default(["Column 1", "Column 2", "Column 3"]),
    rows: z.array(z.array(z.string())).min(1).max(4).default([
      ["Row 1 Col 1", "Row 1 Col 2", "Row 1 Col 3"],
      ["Row 2 Col 1", "Row 2 Col 2", "Row 2 Col 3"],
    ]),
  }).default({}).meta({
    description: "Table data with headers and rows",
  }),

  orange_stripe: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("orange solid color").meta({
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
    fontFamily: "var(--heading-font-family, Merriweather)",
    backgroundColor: '#FAFAF9',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#FAFAF9',
  } as React.CSSProperties;

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <div
        className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
        style={localStyles}
      >
        <div className="relative w-full h-full">
          <div style={{ position: 'absolute', left: '0%', top: '0%', width: '100%', height: '35%', zIndex: 0, opacity: 1 }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.header_image?.__image_url__ && (
                <img
                  src={data.header_image.__image_url__}
                  alt={data.header_image?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '0%', top: '25%', width: '100%', height: '15%', zIndex: 1, opacity: 0.8 }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.white_overlay?.__image_url__ && (
                <img
                  src={data.white_overlay.__image_url__}
                  alt={data.white_overlay?.__image_prompt__ || "Image"}
                  className="w-full h-full"
                  style={{ objectFit: 'fill' }}
                />
              )}
            </div>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '28%', width: '90%', height: '10%', zIndex: 10 }}>
            <h1 className="text-5xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'left' }}>
              {data?.page_title || "Commitment to Care"}
            </h1>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '40%', width: '55%', height: '15%', zIndex: 10 }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'left' }}>
              {data?.intro_text || "We provide comprehensive protection for what matters most to you."}
            </p>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '60%', width: '50%', height: '35%', zIndex: 10 }}>
            <div className="space-y-4">
              {(data?.highlights || []).map((item, idx) => (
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

          <div style={{ position: 'absolute', left: '60%', top: '50%', width: '35%', height: '45%', zIndex: 10 }}>
            <div className="overflow-hidden rounded-lg border" style={{ borderColor: 'var(--tertiary-accent-color, #E5E7EB)' }}>
              <table className="w-full">
                <thead>
                  <tr style={{ backgroundColor: 'var(--secondary-accent-color, #F3F4F6)' }}>
                    {(data?.financial_data?.headers || []).map((h, i) => (
                      <th key={i} className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-heading-color, #111827)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(data?.financial_data?.rows || []).map((row, i) => (
                    <tr key={i} className="border-t" style={{ borderColor: 'var(--tertiary-accent-color, #E5E7EB)' }}>
                      {row.map((cell, j) => (
                        <td key={j} className="px-4 py-3" style={{ color: 'var(--text-body-color, #6B7280)' }}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ position: 'absolute', left: '0%', top: '98%', width: '100%', height: '2%', zIndex: 20 }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.orange_stripe?.__image_url__ && (
                <img
                  src={data.orange_stripe.__image_url__}
                  alt={data.orange_stripe?.__image_prompt__ || "Image"}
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
