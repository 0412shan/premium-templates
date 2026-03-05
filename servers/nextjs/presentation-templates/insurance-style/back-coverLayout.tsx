import React from 'react'
import * as z from 'zod'


export const layoutId = "back-cover"
export const layoutName = "Report Back Cover"
export const layoutDescription = "Soft ending page."

export const Schema = z.object({
  title: z.string().min(5).max(70).default("Thank You for Your Trust").meta({
    description: "Main heading text. Max 10 words",
  }),

  info: z.string().min(10).max(280).default("Mercuries Life Insurance | CSR Department | www.mli.com.tw").meta({
    description: "Descriptive text. Max 40 words",
  }),
})

type SlideData = z.infer<typeof Schema>

interface SlideLayoutProps {
  data?: Partial<SlideData>
}

const DynamicSlideLayout: React.FC<SlideLayoutProps> = ({ data }) => {
  const localStyles = {
    fontFamily: "var(--heading-font-family, Lato)",
    backgroundColor: '#FFEDCC',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#FFEDCC',
  } as React.CSSProperties;

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Lato:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <div
        className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
        style={localStyles}
      >
        <div className="relative w-full h-full">
          <div style={{ position: 'absolute', left: '10%', top: '40%', width: '80%', height: '15%' }}>
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'center' }}>
              {data?.title || "Thank You for Your Trust"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '20%', top: '60%', width: '60%', height: '30%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'center' }}>
              {data?.info || "Mercuries Life Insurance | CSR Department | www.mli.com.tw"}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
