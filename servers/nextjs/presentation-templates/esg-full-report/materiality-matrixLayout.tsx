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

export const layoutId = "materiality-matrix"
export const layoutName = "1.5 Materiality Matrix"
export const layoutDescription = "Scatter plot for materiality assessment."

export const Schema = z.object({
  matrix_title: z.string().min(5).max(70).default("Materiality Matrix").meta({
    description: "Main heading text. Max 10 words",
  }),

  materiality_chart: z.object({
    title: z.string().optional().default("Stakeholder Importance vs Business Impact"),
    type: z.enum(["scatter"]).default("scatter"),
    data: z.array(z.object({
      label: z.string().min(1).max(20).default("A").meta({ description: "Data label" }),
      value: z.number().min(0).max(10000).default(50).meta({ description: "Data value" }),
    })).min(2).max(10).default([{"label":"Climate Change","x":90,"y":95,"z":10},{"label":"Data Privacy","x":85,"y":80,"z":8},{"label":"Ethics","x":80,"y":90,"z":9},{"label":"Diversity","x":70,"y":75,"z":7},{"label":"Water Mgmt","x":60,"y":85,"z":8},{"label":"Supply Chain","x":75,"y":70,"z":6}]),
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
          <div style={{ position: 'absolute', left: '5%', top: '5%', width: '90%', height: '8%', zIndex: 10 }}>
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'center' }}>
              {data?.matrix_title || "Materiality Matrix"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '15%', top: '15%', width: '70%', height: '75%', zIndex: 10 }}>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                {data?.materiality_chart?.type === 'pie' ? (
                  <PieChart>
                    <Pie data={data?.materiality_chart?.data || []} dataKey="value" nameKey="label" cx="50%" cy="50%" outerRadius={80} label>
                      {(data?.materiality_chart?.data || []).map((_, i) => (
                        <Cell key={i} fill={['#9333ea', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'][i % 5]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                ) : data?.materiality_chart?.type === 'line' ? (
                  <LineChart data={data?.materiality_chart?.data || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="label" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="var(--primary-accent-color, #9333ea)" strokeWidth={2} />
                  </LineChart>
                ) : (
                  <BarChart data={data?.materiality_chart?.data || []}>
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
