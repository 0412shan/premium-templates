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

export const layoutId = "03_data_stream"
export const layoutName = "Data Stream Analysis"
export const layoutDescription = "Complex chart layout with code aesthetic"

export const Schema = z.object({
  title: z.string().min(5).max(70).default("NETWORK TRAFFIC").meta({
    description: "Main heading text. Max 10 words",
  }),

  main_chart: z.object({
    title: z.string().optional().default("Chart Title"),
    type: z.enum(["area","line"]).default("area"),
    data: z.array(z.object({
      label: z.string().min(1).max(20).default("A").meta({ description: "Data label" }),
      value: z.number().min(0).max(10000).default(50).meta({ description: "Data value" }),
    })).min(2).max(10).default([{"label":"A","value":60},{"label":"B","value":45},{"label":"C","value":80},{"label":"D","value":35}]),
  }).default({}).meta({
    description: "Chart configuration",
  }),

  sub_chart: z.object({
    title: z.string().optional().default("Chart Title"),
    type: z.enum(["pie","radar"]).default("radar"),
    data: z.array(z.object({
      label: z.string().min(1).max(20).default("A").meta({ description: "Data label" }),
      value: z.number().min(0).max(10000).default(50).meta({ description: "Data value" }),
    })).min(2).max(10).default([{"label":"A","value":60},{"label":"B","value":45},{"label":"C","value":80},{"label":"D","value":35}]),
  }).default({}).meta({
    description: "Chart configuration",
  }),

  code_log: z.string().min(10).max(700).default("> INITIALIZING SEQUENCE...\n> DATA PACKET RECEIVED\n> OPTIMIZATION COMPLETE").meta({
    description: "Descriptive text. Max 100 words",
  }),
})

type SlideData = z.infer<typeof Schema>

interface SlideLayoutProps {
  data?: Partial<SlideData>
}

const DynamicSlideLayout: React.FC<SlideLayoutProps> = ({ data }) => {
  const localStyles = {
    fontFamily: "var(--heading-font-family, Rajdhani)",
    backgroundColor: '#000000',
    '--primary-accent-color': '#9333ea',
    '--card-background-color': '#000000',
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
          <div style={{ position: 'absolute', left: '5%', top: '5%', width: '60%', height: '10%' }}>
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'left' }}>
              {data?.title || "NETWORK TRAFFIC"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '20%', width: '60%', height: '50%' }}>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                {data?.main_chart?.type === 'pie' ? (
                  <PieChart>
                    <Pie data={data?.main_chart?.data || []} dataKey="value" nameKey="label" cx="50%" cy="50%" outerRadius={80} label>
                      {(data?.main_chart?.data || []).map((_, i) => (
                        <Cell key={i} fill={['#9333ea', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'][i % 5]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                ) : data?.main_chart?.type === 'line' ? (
                  <LineChart data={data?.main_chart?.data || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="label" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="var(--primary-accent-color, #9333ea)" strokeWidth={2} />
                  </LineChart>
                ) : (
                  <BarChart data={data?.main_chart?.data || []}>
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

          <div style={{ position: 'absolute', left: '70%', top: '20%', width: '25%', height: '25%' }}>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                {data?.sub_chart?.type === 'pie' ? (
                  <PieChart>
                    <Pie data={data?.sub_chart?.data || []} dataKey="value" nameKey="label" cx="50%" cy="50%" outerRadius={80} label>
                      {(data?.sub_chart?.data || []).map((_, i) => (
                        <Cell key={i} fill={['#9333ea', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'][i % 5]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                ) : data?.sub_chart?.type === 'line' ? (
                  <LineChart data={data?.sub_chart?.data || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="label" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="var(--primary-accent-color, #9333ea)" strokeWidth={2} />
                  </LineChart>
                ) : (
                  <BarChart data={data?.sub_chart?.data || []}>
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

          <div style={{ position: 'absolute', left: '5%', top: '75%', width: '90%', height: '20%' }}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-body-color, #6B7280)', textAlign: 'left' }}>
              {data?.code_log || "> INITIALIZING SEQUENCE...\n> DATA PACKET RECEIVED\n> OPTIMIZATION COMPLETE"}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default DynamicSlideLayout
