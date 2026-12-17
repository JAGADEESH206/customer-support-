import { LineChart, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

interface AnalyticsChartProps {
  data: {
    name: string;
    uv: number;
    pv: number;
    amt: number;
  }[];
}

export const AnalyticsChart = ({ data }: AnalyticsChartProps) => {
  return (
    <div className="bg-card p-6 rounded-lg border-border h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 0 }}>
          <XAxis dataKey="name" stroke="#8884d8" />
          <YAxis stroke="#8884d8" />
          <Tooltip />
          <Legend verticalAlign="bottom" height={36} horizontalAlign="left" />
          <horizontalLine data={data.map((d) => d.uv)} stroke="#a3a3c9" />
          <line type="monotone" dataKey="pv" stroke="#8884d8" />
          <area type="monotone" dataKey="pv" fill="#8884d8" fillOpacity={0.4} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};