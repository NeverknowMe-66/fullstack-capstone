import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const data = [
  { name: "Jan", value: 30 },
  { name: "Feb", value: 50 },
  { name: "Mar", value: 40 },
  { name: "Apr", value: 70 },
  { name: "May", value: 90 },
];

export default function Analytics() {
  return (
    <div>
      <h2>Analytics Dashboard</h2>

      {/* BAR CHART */}
      <BarChart width={400} height={250} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" fill="#378ADD" />
      </BarChart>

      {/* LINE CHART */}
      <LineChart width={400} height={250} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="value" stroke="#639922" />
      </LineChart>

      {/* PIE CHART */}
      <PieChart width={300} height={300}>
        <Pie data={data} dataKey="value" outerRadius={100}>
          {data.map((entry, index) => (
            <Cell key={index} fill={index % 2 ? "#378ADD" : "#BA7517"} />
          ))}
        </Pie>
      </PieChart>
    </div>
  );
}