import React from 'react'
import * as z from 'zod'


export const layoutId = "organic-grid"
export const layoutName = "3. Green Actions"
export const layoutDescription = "Grid of key environmental actions with icons."

export const Schema = z.object({
  grid_title: z.string().min(5).max(70).default("Key Actions Taken").meta({
    description: "Main heading text. Max 10 words",
  }),

  action_points: z.array(z.object({
    title: z.string().min(3).max(30).default("Point").meta({ description: "Bullet title" }),
    description: z.string().min(10).max(150).default("Description text").meta({ description: "Bullet description" }),
    icon: z.object({
      __icon_url__: z.string().default("").meta({ description: "Icon URL" }),
      __icon_query__: z.string().min(2).max(20).default("star").meta({ description: "Icon search query" }),
    }).optional(),
  })).min(1).max(5).default([{"title":"Less Plastic","description":"Removed single-use plastics from cafeteria","icon":{"__icon_query__":"coffee"}},{"title":"Solar Roof","description":"Installed 200 panels","icon":{"__icon_query__":"sun"}},{"title":"Paperless","description":"Digtal-first policy saved 500 reams","icon":{"__icon_query__":"file"}},{"title":"Bike to Work","description":"Incentivized cycling","icon":{"__icon_query__":"bike"}},{"title":"Water Saving","description":"Smart taps installed","icon":{"__icon_query__":"droplet"}},{"title":"Local Food","description":"Canteens use local produce","icon":{"__icon_query__":"apple"}}]).meta({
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
    backgroundColor: '#E8F5E9',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#E8F5E9',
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
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'center' }}>
              {data?.grid_title || "Key Actions Taken"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '10%', top: '25%', width: '80%', height: '70%', zIndex: 10 }}>
            <div className="space-y-4">
              {(data?.action_points || []).map((item, idx) => (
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
