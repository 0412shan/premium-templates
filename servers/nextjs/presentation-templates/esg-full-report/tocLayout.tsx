import React from 'react'
import * as z from 'zod'


export const layoutId = "toc"
export const layoutName = "0. Table of Contents"
export const layoutDescription = "Agenda slide listing report sections."

export const Schema = z.object({
  toc_title: z.string().min(5).max(70).default("AGENDA").meta({
    description: "Main heading text. Max 10 words",
  }),

  toc_subtitle: z.string().min(10).max(210).default("Overview of our 2024 sustainability journey.").meta({
    description: "Descriptive text. Max 30 words",
  }),

  chapters: z.array(z.object({
    title: z.string().min(3).max(30).default("Point").meta({ description: "Bullet title" }),
    description: z.string().min(10).max(150).default("Description text").meta({ description: "Bullet description" }),
    icon: z.object({
      __icon_url__: z.string().default("").meta({ description: "Icon URL" }),
      __icon_query__: z.string().min(2).max(20).default("star").meta({ description: "Icon search query" }),
    }).optional(),
  })).min(1).max(5).default([{"title":"01. Introduction","description":"Message from CEO & About Us","icon":{"__icon_query__":"info"}},{"title":"02. Environmental","description":"Climate Action & Resource Management","icon":{"__icon_query__":"leaf"}},{"title":"03. Social","description":"Human Capital & Community Engagement","icon":{"__icon_query__":"users"}},{"title":"04. Governance","description":"Ethics, Compliance & Risk Management","icon":{"__icon_query__":"shield"}},{"title":"05. Appendix","description":"GRI Content Index & SASB Tables","icon":{"__icon_query__":"list"}}]).meta({
    description: "List of bullet points with icons",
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
        <div className="grid h-full" style={{ gridTemplateColumns: '35% 65%', gap: '0px', backgroundColor: 'transparent' }}>
          {/* Left Column */}
          <div className="flex flex-col p-8 justify-center" style={{ backgroundColor: '#F3F4F6' }}>
            <h1 className="text-5xl font-bold mb-4" style={{ color: 'var(--text-heading-color, #111827)' }}>
              {data?.toc_title || "AGENDA"}
            </h1>

            <p className="text-lg leading-relaxed mb-4" style={{ color: 'var(--text-body-color, #6B7280)' }}>
              {data?.toc_subtitle || "Overview of our 2024 sustainability journey."}
            </p>
          </div>

          {/* Right Column */}
          <div className="flex flex-col p-8 justify-center" style={{ backgroundColor: 'transparent' }}>
            <div className="space-y-4">
              {(data?.chapters || []).map((item, idx) => (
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
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
