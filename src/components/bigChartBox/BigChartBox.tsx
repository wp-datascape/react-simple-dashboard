import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import "./bisChartBox.scss";

// #region Sample data
const data = [
  {
    name: "Mon",
    books: 4000,
    clothes: 2400,
    electronic: 2400,
  },
  {
    name: "Tue",
    books: 3000,
    clothes: 1398,
    electronic: 2210,
  },
  {
    name: "Wed",
    books: 2000,
    clothes: 9000,
    electronic: 2290,
  },
  {
    name: "Thu",
    books: 2780,
    clothes: 3980,
    electronic: 2000,
  },
];

// #endregion

const BigChartBox = () => {
  return (
    <div className="bigChartBox">
      <h1>Revenue Analytics</h1>
      <div className="chart">
        <ResponsiveContainer width="99%" height="100%">
          {/* Big chart component goes here */}
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0,
            }}
          >
            <XAxis dataKey="name" />
            <YAxis width="auto" />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="electronic"
              stackId="1"
              stroke="#8884d8"
              fill="#8884d8"
            />
            <Area
              type="monotone"
              dataKey="clothes"
              stackId="1"
              stroke="#82ca9d"
              fill="#82ca9d"
            />
            <Area
              type="monotone"
              dataKey="books"
              stackId="1"
              stroke="#ffc658"
              fill="#ffc658"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BigChartBox;
