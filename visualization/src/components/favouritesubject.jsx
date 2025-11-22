import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Main subjects to show in the chart
const mainSubjects = [
  "AI",
  "DATA SCIENCE",
  "OOP",
  "PF",
  "PROGRAMMING",
  "WEB DEVELOPMENT",
  "DATA STRUCTURE",
  "DBMS",
  "UI/UX DESIGN",
  "CYBERSECURITY",
  "NETWORKING"
];

const COLORS = "#00bbf9";

const Favouritesubject = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/subjects")
      .then((res) => {
        const raw = res.data;

        // Filter and format data: only show main subjects
        const filteredData = Object.entries(raw)
          .filter(([subject]) => mainSubjects.includes(subject.toUpperCase()))
          .map(([subject, value]) => ({
            name: subject,
            value
          }));

        setData(filteredData);
      });
  }, []);

  return (
    <div className="p-6 rounded-xl bg-black/30 backdrop-blur-md text-white shadow-lg w-full max-w-6xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Most Liked Subjects</h2>

      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 0, bottom: 80 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="name"
            tick={{ fill: "white", fontSize: 12 }}
            interval={0}
            angle={-45}
            textAnchor="end"
          />
          <YAxis tick={{ fill: "white" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1f1f1f",
              borderColor: "#888",
              borderRadius: "8px",
              color: "white",
            }}
            labelStyle={{ color: "#fff" }}
          />
          <Bar dataKey="value" fill={COLORS} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Favouritesubject;
