import React from 'react'
import * as z from 'zod'


export const layoutId = "02_grid_features"
export const layoutName = "Holographic Features"
export const layoutDescription = "4-grid feature list with icons"

export const Schema = z.object({
  title: z.string().min(5).max(70).default("CORE MODULES").meta({
    description: "Main heading text. Max 10 words",
  }),

  specs: z.object({
    headers: z.array(z.string()).min(2).max(2).default(["Column 1", "Column 2", "Column 3"]),
    rows: z.array(z.array(z.string())).min(1).max(5).default([
      ["Row 1 Col 1", "Row 1 Col 2", "Row 1 Col 3"],
      ["Row 2 Col 1", "Row 2 Col 2", "Row 2 Col 3"],
    ]),
  }).default({}).meta({
    description: "Table data with headers and rows",
  }),

  hero: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("holographic user interface 3d visualization blue wireframe").meta({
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
    fontFamily: "var(--heading-font-family, Rajdhani)",
    backgroundColor: '#0A0A0A',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#0A0A0A',
  } as React.CSSProperties;

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <div
        className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
        style={localStyles}
      >
        <div className="relative w-full h-full">
          <div style={{ position: 'absolute', left: '5%', top: '5%', width: '90%', height: '10%' }}>
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'left' }}>
              {data?.title || "CORE MODULES"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '50%', top: '20%', width: '45%', height: '70%' }}>
            <div className="overflow-hidden rounded-lg border" style={{ borderColor: 'var(--tertiary-accent-color, #E5E7EB)' }}>
              <table className="w-full">
                <thead>
                  <tr style={{ backgroundColor: 'var(--secondary-accent-color, #F3F4F6)' }}>
                    {(data?.specs?.headers || []).map((h, i) => (
                      <th key={i} className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-heading-color, #111827)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(data?.specs?.rows || []).map((row, i) => (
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

          <div style={{ position: 'absolute', left: '5%', top: '20%', width: '40%', height: '70%' }}>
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
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
