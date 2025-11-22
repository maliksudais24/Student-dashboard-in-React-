import React from 'react';
import FieldInterestPie from './components/filedinterset';
import Skillintrest from './components/skillintrest';
import Favouritesubject from './components/favouritesubject';
import TopFieldsSkills from './components/Skills_and_fileds';


const Dashboard = () => {
  return (
    <div className="">
      <h1 className="text-3xl font-bold mb-6 text-center text-white sm:text-2xl">Student Interest Dashboard</h1>
        <div className='space-y-6'>
        <FieldInterestPie />
        <Skillintrest/>
        <Favouritesubject/>
        <TopFieldsSkills/>
        </div>
   
    </div>
  );
};

export default Dashboard;
