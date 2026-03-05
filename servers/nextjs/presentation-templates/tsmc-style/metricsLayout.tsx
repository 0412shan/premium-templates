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

export const layoutId = "metrics"
export const layoutName = "Key Performance Indicators"
export const layoutDescription = "Data-heavy layout for showing ESG metrics."

export const Schema = z.object({
  title: z.string().min(5).max(70).default("Environmental Performance").meta({
    description: "Main heading text. Max 10 words",
  }),

  chart_1: z.object({
    title: z.string().optional().default("Chart Title"),
    type: z.enum(["bar","line"]).default("bar"),
    data: z.array(z.object({
      label: z.string().min(1).max(20).default("A").meta({ description: "Data label" }),
      value: z.number().min(0).max(10000).default(50).meta({ description: "Data value" }),
    })).min(2).max(10).default([{"label":"A","value":60},{"label":"B","value":45},{"label":"C","value":80},{"label":"D","value":35}]),
  }).default({}).meta({
    description: "Chart configuration",
  }),

  chart_2: z.object({
    title: z.string().optional().default("Chart Title"),
    type: z.enum(["pie","bar"]).default("pie"),
    data: z.array(z.object({
      label: z.string().min(1).max(20).default("A").meta({ description: "Data label" }),
      value: z.number().min(0).max(10000).default(50).meta({ description: "Data value" }),
    })).min(2).max(10).default([{"label":"A","value":60},{"label":"B","value":45},{"label":"C","value":80},{"label":"D","value":35}]),
  }).default({}).meta({
    description: "Chart configuration",
  }),

  data_table: z.object({
    headers: z.array(z.string()).min(2).max(5).default(["Column 1", "Column 2", "Column 3"]),
    rows: z.array(z.array(z.string())).min(1).max(4).default([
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
          <div style={{ position: 'absolute', left: '5%', top: '5%', width: '90%', height: '10%' }}>
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-heading-color, #111827)', textAlign: 'center' }}>
              {data?.title || "Environmental Performance"}
            </h2>
          </div>

          <div style={{ position: 'absolute', left: '5%', top: '20%', width: '44%', height: '35%' }}>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                {data?.chart_1?.type === 'pie' ? (
                  <PieChart>
                    <Pie data={data?.chart_1?.data || []} dataKey="value" nameKey="label" cx="50%" cy="50%" outerRadius={80} label>
                      {(data?.chart_1?.data || []).map((_, i) => (
                        <Cell key={i} fill={['#9333ea', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'][i % 5]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                ) : data?.chart_1?.type === 'line' ? (
                  <LineChart data={data?.chart_1?.data || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="label" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="var(--primary-accent-color, #9333ea)" strokeWidth={2} />
                  </LineChart>
                ) : (
                  <BarChart data={data?.chart_1?.data || []}>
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

          <div style={{ position: 'absolute', left: '51%', top: '20%', width: '44%', height: '35%' }}>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                {data?.chart_2?.type === 'pie' ? (
                  <PieChart>
                    <Pie data={data?.chart_2?.data || []} dataKey="value" nameKey="label" cx="50%" cy="50%" outerRadius={80} label>
                      {(data?.chart_2?.data || []).map((_, i) => (
                        <Cell key={i} fill={['#9333ea', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'][i % 5]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                ) : data?.chart_2?.type === 'line' ? (
                  <LineChart data={data?.chart_2?.data || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="label" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="var(--primary-accent-color, #9333ea)" strokeWidth={2} />
                  </LineChart>
                ) : (
                  <BarChart data={data?.chart_2?.data || []}>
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

          <div style={{ position: 'absolute', left: '5%', top: '60%', width: '90%', height: '35%' }}>
            <div className="overflow-hidden rounded-lg border" style={{ borderColor: 'var(--tertiary-accent-color, #E5E7EB)' }}>
              <table className="w-full">
                <thead>
                  <tr style={{ backgroundColor: 'var(--secondary-accent-color, #F3F4F6)' }}>
                    {(data?.data_table?.headers || []).map((h, i) => (
                      <th key={i} className="px-4 py-3 text-left font-semibold" style={{ color: 'var(--text-heading-color, #111827)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(data?.data_table?.rows || []).map((row, i) => (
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
