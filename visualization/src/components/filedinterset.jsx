import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import axios from "axios";

const COLORS = [
  "#9b5de5", "#f15bb5", "#fee440", "#00bbf9", "#00f5d4",
  "#c77dff", "#fb5607", "#3a0ca3", "#4cc9f0", "#ff006e",
  "#ffc6ff", "#ffbe0b", "#5f0f40"
];

const FieldInterestPie = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/fields")
      .then((res) => {
        const formatted = Object.entries(res.data).map(([name, value]) => ({
          name,
          value,
        }));
        setData(formatted);
      });
  }, []);

  return (
    <div className="flex flex-col md:flex-row gap-6 p-6 rounded-xl bg-black/30 backdrop-blur-md text-white shadow-lg w-full max-w-6xl mx-auto">
      {/* Left: Chart */}
      <div className="w-full md:w-[320px]">
        <h2 className="text-xl font-semibold mb-4 text-left">Student Field Interest</h2>
        <PieChart width={300} height={250}>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
            labelLine={false}
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              borderColor: "#888",
              borderRadius: "8px",
              color: "white",
            }}
            labelStyle={{ color: "#fff" }}
          />
        </PieChart>
      </div>

      {/* Right: Legend */}
      <div className="w-full md:flex-1">
        <h3 className="text-lg font-medium mb-2">Subjects</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
          {data.map((entry, index) => (
            <li key={index} className="flex items-center space-x-2">
              <span
                className="inline-block w-3 h-3 rounded-full"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              <span>{entry.name} ({entry.value})</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FieldInterestPie;
