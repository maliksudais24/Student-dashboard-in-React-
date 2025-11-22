import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

const COLORS = ['#9b5de5', '#f15bb5', '#fee440', '#00bbf9', '#00f5d4'];

const TopFieldsSkills = () => {
  const [fieldsData, setFieldsData] = useState([]);
  const [skillsData, setSkillsData] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/top-fields-skills')
      .then((res) => {
        const topFields = Object.entries(res.data.top_fields).map(([name, value]) => ({ name, value }));
        const topSkills = Object.entries(res.data.top_skills).map(([name, value]) => ({ name, value }));
        setFieldsData(topFields);
        setSkillsData(topSkills);
      });
  }, []);

  const renderBarChart = (data, title) => (
    <div className="bg-black/30 backdrop-blur-md text-white p-4 rounded-xl shadow-md w-full">
      <h2 className="text-lg font-semibold mb-4">{title}</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 0, bottom: 60 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="name"
            tick={{ fill: 'white', fontSize: 12 }}
            angle={-30}
            textAnchor="end"
          />
          <YAxis tick={{ fill: 'white' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f1f1f',
              borderColor: '#888',
              borderRadius: '8px',
              color: 'white',
            }}
            labelStyle={{ color: '#fff' }}
          />
          <Bar dataKey="value" fill="#00bbf9" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row gap-6 w-full max-w-6xl mx-auto">
      {renderBarChart(fieldsData, "Top 5 Student Fields")}
      {renderBarChart(skillsData, "Top 5 Student Skills")}
    </div>
  );
};

export default TopFieldsSkills;
