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

export const layoutId = "environment-chart"
export const layoutName = "3. Environmental Data"
export const layoutDescription = "Chart layout for environmental metrics."

export const Schema = z.object({
  chart_title: z.string().min(5).max(70).default("Greenhouse Gas Emissions").meta({
    description: "Main heading text. Max 10 words",
  }),

  chart_desc: z.string().min(10).max(350).default("Our Scope 1 and Scope 2 emissions have decreased significantly due to renewable energy adoption.").meta({
    description: "Descriptive text. Max 50 words",
  }),

  ghg_chart: z.object({
    title: z.string().optional().default("Emissions (tCO2e)"),
    type: z.enum(["line","bar"]).default("line"),
    data: z.array(z.object({
      label: z.string().min(1).max(20).default("A").meta({ description: "Data label" }),
      value: z.number().min(0).max(10000).default(50).meta({ description: "Data value" }),
    })).min(2).max(10).default([{"label":"2020","value":1200},{"label":"2021","value":1100},{"label":"2022","value":950},{"label":"2023","value":800}]),
  }).default({}).meta({
    description: "Chart configuration",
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
              {data?.chart_title || "Greenhouse Gas Emissions"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '18%', width: '35%', height: '70%', zIndex: 10 }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'left' }}>
              {data?.chart_desc || "Our Scope 1 and Scope 2 emissions have decreased significantly due to renewable energy adoption."}
            </p>
          </div>

          <div style={{ position: 'absolute', left: '45%', top: '20%', width: '50%', height: '70%', zIndex: 10 }}>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                {data?.ghg_chart?.type === 'pie' ? (
                  <PieChart>
                    <Pie data={data?.ghg_chart?.data || []} dataKey="value" nameKey="label" cx="50%" cy="50%" outerRadius={80} label>
                      {(data?.ghg_chart?.data || []).map((_, i) => (
                        <Cell key={i} fill={['#9333ea', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'][i % 5]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                ) : data?.ghg_chart?.type === 'line' ? (
                  <LineChart data={data?.ghg_chart?.data || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="label" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="var(--primary-accent-color, #9333ea)" strokeWidth={2} />
                  </LineChart>
                ) : (
                  <BarChart data={data?.ghg_chart?.data || []}>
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
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
