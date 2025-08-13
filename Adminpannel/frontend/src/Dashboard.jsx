// import React from 'react'
// import './dash.css'
// import Dashcard from './dashcard'

// function Dashboard() {
//   return (
//     <>
//      <div className='main'>
     

    
//       <Dashcard flag = {1}/>
//       <Dashcard flag = {2}/>
//       <Dashcard flag = {3}/>
//       <Dashcard flag = {4}/>
//       </div>
     
//     </>
   
//   )
// }

// export default Dashboard



import React from 'react';
import Dashcard from './dashcard';
import StatsChart from './StatsChart';

function Dashboard() {
  return (
    <>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4 py-8 max-w-7xl mx-auto ">
      <Dashcard flag={1} />
      <Dashcard flag={2} />
      <Dashcard flag={3} />
      <Dashcard flag={4} />
    </div>

    <div className="mt-8 px-4">
        <StatsChart /> 
      </div>

</>
  );
}

export default Dashboard;
