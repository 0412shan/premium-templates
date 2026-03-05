import React from 'react'
import * as z from 'zod'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

export const layoutId = "tsmc-metrics-chart"
export const layoutName = "Tech Sustainability Report"
export const layoutDescription = "High-tech style layout focusing on key performance indicators and data visualization."

export const Schema = z.object({
  title: z.string().min(5).max(70).default("Heading Text").meta({
    description: "Main heading text. Max 10 words",
  }),

  subtitle: z.string().min(10).max(210).default("Lorem ipsum dolor sit amet, consectetur adipiscing elit.").meta({
    description: "Descriptive text. Max 30 words",
  }),

  kpi_metrics: z.array(z.object({
    value: z.string().min(1).max(10).default("100").meta({ description: "Metric value" }),
    label: z.string().min(2).max(20).default("Label").meta({ description: "Metric label" }),
    description: z.string().max(100).default("").meta({ description: "Metric description" }),
  })).min(1).max(3).default([{"value":"95%","label":"Water Recycling","description":"Process water recovery rate"},{"value":"12%","label":"Energy Saving","description":"Reduction in power consumption"},{"value":"0","label":"Accidents","description":"Major safety incidents"}]).meta({
    description: "Key metrics to display",
  }),

  performance_chart: z.object({
    title: z.string().optional().default("Chart Title"),
    type: z.enum(["bar","line"]).default("bar"),
    data: z.array(z.object({
      label: z.string().min(1).max(20).default("A").meta({ description: "Data label" }),
      value: z.number().min(0).max(10000).default(50).meta({ description: "Data value" }),
    })).min(2).max(10).default([{"label":"A","value":60},{"label":"B","value":45},{"label":"C","value":80},{"label":"D","value":35}]),
  }).default({}).meta({
    description: "Chart configuration",
  }),

  sidebar_bg: z.object({
    __image_url__: z.string().url().default("https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg").meta({
      description: "Image URL",
    }),
    __image_prompt__: z.string().min(10).max(100).default("abstract technology circuit board blue background").meta({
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
          <div style={{ position: 'absolute', left: '35%', top: '8%', width: '60%', height: '12%', zIndex: 10 }}>
            <h1 className="text-5xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'left' }}>
              {data?.title || "Heading"}
            </h1>
          </div>

          <div style={{ position: 'absolute', left: '35%', top: '22%', width: '60%', height: '10%', zIndex: 10 }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'left' }}>
              {data?.subtitle || "Description text goes here."}
            </p>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '8%', width: '25%', height: '84%', zIndex: 10 }}>
            <div className="grid grid-cols-3 gap-6">
              {(data?.kpi_metrics || []).map((metric, idx) => (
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

          <div style={{ position: 'absolute', left: '35%', top: '35%', width: '60%', height: '55%', zIndex: 10 }}>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                {data?.performance_chart?.type === 'pie' ? (
                  <PieChart>
                    <Pie data={data?.performance_chart?.data || []} dataKey="value" nameKey="label" cx="50%" cy="50%" outerRadius={80} label>
                      {(data?.performance_chart?.data || []).map((_, i) => (
                        <Cell key={i} fill={['#9333ea', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'][i % 5]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                ) : data?.performance_chart?.type === 'line' ? (
                  <LineChart data={data?.performance_chart?.data || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="label" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="var(--primary-accent-color, #9333ea)" strokeWidth={2} />
                  </LineChart>
                ) : (
                  <BarChart data={data?.performance_chart?.data || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="label" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="var(--primary-accent-color, #9333ea)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          <div style={{ position: 'absolute', left: '0%', top: '0%', width: '30%', height: '100%', zIndex: 0, opacity: 0.8 }}>
            <div className="w-full h-full overflow-hidden" style={{ backgroundColor: 'var(--tertiary-accent-color, #E5E7EB)', borderRadius: '0px' }}>
              {data?.sidebar_bg?.__image_url__ && (
                <img
                  src={data.sidebar_bg.__image_url__}
                  alt={data.sidebar_bg?.__image_prompt__ || "Image"}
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
