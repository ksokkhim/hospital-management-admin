"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip
} from "recharts";

const data = [
  { day: "Mon", present: 220 },
  { day: "Tue", present: 225 },
  { day: "Wed", present: 230 },
  { day: "Thu", present: 240 },
  { day: "Fri", present: 248 },
  { day: "Sat", present: 210 },
  { day: "Sun", present: 180 },
];

export default function AttendanceChart() {
  return (
    <div style={{ width: "100%", height: 250 }}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="day" />
          <Tooltip />
          <Bar
            dataKey="present"
            fill="#2563eb"
            radius={[5, 5, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}