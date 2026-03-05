import React from 'react'
import * as z from 'zod'


export const layoutId = "gri-appendix"
export const layoutName = "5. GRI Appendix"
export const layoutDescription = "Standard table for GRI content index."

export const Schema = z.object({
  appendix_title: z.string().min(5).max(70).default("GRI Content Index").meta({
    description: "Main heading text. Max 10 words",
  }),

  gri_table: z.object({
    headers: z.array(z.string()).min(2).max(3).default(["Column 1", "Column 2", "Column 3"]),
    rows: z.array(z.array(z.string())).min(1).max(10).default([
      ["Row 1 Col 1", "Row 1 Col 2", "Row 1 Col 3"],
      ["Row 2 Col 1", "Row 2 Col 2", "Row 2 Col 3"],
    ]),
  }).default({}).meta({
    description: "Table data with headers and rows",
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
              {data?.appendix_title || "GRI Content Index"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '20%', width: '90%', height: '70%', zIndex: 10 }}>
            <div className="overflow-hidden rounded-lg border" style={{ borderColor: 'var(--tertiary-accent-color, #E5E7EB)' }}>
              <table className="w-full">
                <thead>
                  <tr style={{ backgroundColor: 'var(--secondary-accent-color, #F3F4F6)' }}>
                    {(data?.gri_table?.headers || []).map((h, i) => (
                      <th key={i} className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-heading-color, #111827)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(data?.gri_table?.rows || []).map((row, i) => (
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
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
