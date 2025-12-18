import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import "./pie.ChartBox.scss";

const data = [
  { name: "Page A", value: 400, color: "#8884d8" },
  { name: "Page B", value: 300, color: "#83a6ed" },
  { name: "Page C", value: 300, color: "#8dd1e1" },
  { name: "Page D", value: 200, color: "#82ca9d" },
];
const PieChartBox = () => {
  return (
    <div className="pieChartBox">
      <h1>Leads By Source</h1>
      <div className="chart">
        <ResponsiveContainer width="99%" height={300}>
          {/* PieChart component goes here */}
          <PieChart>
            {/* Define Pie, Tooltip, etc. here */}
            <Tooltip
              contentStyle={{ background: "white", border: "5px" }}
              labelStyle={{ display: "none" }}
            />
            <Pie
              data={data}
              innerRadius={"70%"}
              outerRadius={"90%"}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((item) => (
                <Cell key={item.name} fill={item.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="options">
        {data.map((item) => (
          <div className="option" key={item.name}>
            <div className="title">
              <div className="dot" style={{ backgroundColor: item.color }} />
              <span>{item.name}</span>
            </div>
            <span>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PieChartBox;
