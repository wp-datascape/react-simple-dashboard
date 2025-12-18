import { Legend, Line, LineChart, Tooltip, XAxis, YAxis } from "recharts";
import "./single.scss";

type Props = {
  id: number;
  img?: string;
  title: string;
  info: object;
  chart?: {
    dataKeys: { name: string; color: string }[];
    data: object[];
  };
  activities?: { id: number; time: string; text: string }[];
};

const Single = (props: Props) => {
  return (
    <div className="single">
      <div className="view">
        <div className="info">
          <div className="topInfo">
            {props.img && <img src={props.img} alt="" />}
            <h1>{props.title}</h1>
            <button>Update</button>
          </div>
          <div className="details">
            {Object.entries(props.info).map((item) => (
              <div className="item" key={item[0]}>
                <div className="itemTitle">{item[0]}</div>
                <div className="itemValue">{item[1]}</div>
              </div>
            ))}
          </div>
        </div>
        <hr />
        {props.chart && (
          <div className="chart">
            <LineChart
              style={{
                width: "100%",
                maxWidth: "700px",
                height: "100%",
                maxHeight: "70vh",
                aspectRatio: 1.618,
              }}
              responsive
              data={props.chart.data}
              margin={{
                top: 5,
                right: 0,
                left: 0,
                bottom: 5,
              }}
            >
              <XAxis dataKey="name" />
              <YAxis width="auto" />
              <Tooltip />
              <Legend />
              {props.chart.dataKeys.map((dataKeys) => (
                <Line
                  key={dataKeys.name}
                  type="monotone"
                  dataKey={dataKeys.name}
                  stroke={dataKeys.color}
                />
              ))}
            </LineChart>
          </div>
        )}
      </div>

      <div className="activities">
        <h2>Lastest Activities</h2>
        {props.activities && (
          <ul>
            {props.activities.map((activity) => (
              <li key={activity.id}>
                <div>
                  <p>{activity.text}</p>
                  <time>{activity.time}</time>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Single;
