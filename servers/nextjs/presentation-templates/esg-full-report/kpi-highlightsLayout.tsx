import React from 'react'
import * as z from 'zod'


export const layoutId = "kpi-highlights"
export const layoutName = "2. Key Highlights"
export const layoutDescription = "Showcase key achievements in numbers."

export const Schema = z.object({
  section_title: z.string().min(5).max(70).default("Key Achievements").meta({
    description: "Main heading text. Max 10 words",
  }),

  kpis: z.array(z.object({
    value: z.string().min(1).max(10).default("100").meta({ description: "Metric value" }),
    label: z.string().min(2).max(20).default("Label").meta({ description: "Metric label" }),
    description: z.string().max(100).default("").meta({ description: "Metric description" }),
  })).min(1).max(4).default([{"value":"30%","label":"Carbon Reduction","description":"Compared to 2023 baseline"},{"value":"$5M","label":"Community Investment","description":"Donated to local charities"},{"value":"45%","label":"Female Leadership","description":"Board of Directors diversity"}]).meta({
    description: "Key metrics to display",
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
              {data?.section_title || "Key Achievements"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '20%', width: '90%', height: '60%', zIndex: 10 }}>
            <div className="grid grid-cols-3 gap-6">
              {(data?.kpis || []).map((metric, idx) => (
                <div key={idx} className="text-center p-4 rounded-lg" style={{ backgroundColor: 'var(--secondary-accent-color, #F3F4F6)' }}>
                  <div className="text-4xl font-bold mb-2" style={{ color: 'var(--primary-accent-color, #9333ea)' }}>
                    {metric.value}
                  </div>
                  <div className="font-semibold mb-1" style={{ color: 'var(--text-heading-color, #111827)' }}>
                    {metric.label}
                  </div>
                  {metric.description && (
                    <div className="text-sm" style={{ color: 'var(--text-body-color, #6B7280)' }}>
                      {metric.description}
                    </div>
                  )}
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
