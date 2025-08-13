// import React, { useEffect, useState } from 'react';
// import { Card } from 'antd';
// const { Meta } = Card;

// const Dashcard = ({ flag }) => {
//   const [countCourse, setCountCourse] = useState(0);
//   const [countUser, setCountUser] = useState(0);
//   const [countAllUser, setCountAllUser] = useState(0);
//   const [countAllCourse, setCountAllCourse] = useState(0);
//   const [countAllEnrollments, setCountAllEnrollments] = useState(0);
//   const [countAllRevenue, setCountAllRevenue] = useState(0); // ✅ Revenue

//   useEffect(() => {
//     const fetchCounts = async () => {
//       try {
//         const response1 = await fetch('http://localhost:4400/count/course');
//         const result1 = await response1.json();
//         setCountCourse(result1[0]["count(*)"]);

//         const response2 = await fetch('http://localhost:4400/count/user');
//         const result2 = await response2.json();
//         setCountUser(result2[0]["count(*)"]);

//         const response3 = await fetch('http://localhost:4400/count/all-course');
//         const result3 = await response3.json();
//         setCountAllCourse(result3[0]["count(*)"]);

//         const response4 = await fetch('http://localhost:4400/count/all-user');
//         const result4 = await response4.json();
//         setCountAllUser(result4[0]["count(*)"]);

//         const response5 = await fetch('http://localhost:4400/count/all-enrollments');
//         const result5 = await response5.json();
//         setCountAllEnrollments(result5[0]["count(*)"]);

//         const response6 = await fetch('http://localhost:4400/count/all-earnings'); // ✅ Revenue API
//         const result6 = await response6.json();
//         setCountAllRevenue(result6[0]["total_earnings"]); // Assuming alias used in SQL is total_earnings

//       } catch (error) {
//         console.error("Error fetching counts:", error);
//       }
//     };

//     fetchCounts();
//   }, []);

//   return (
//     <div className="cdiv">
//       <Card
//         hoverable
//         style={{
//           width: 293,
//           height: 150,
//           borderRadius: '8px',
//           padding: '10px',
//           boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
//         }}
//       >
//         {
//           flag === 1 ? (
//             <Meta title="Total Courses" description={`Count: ${countAllCourse}`} />
//           ) : flag === 2 ? (
//             <Meta title="Total Users" description={`Users: ${countAllUser}`} />
//           ) : flag === 3 ? (
//             <Meta title="Enrollments" description={`Total Enrollments: ${countAllEnrollments}`} />
//           ) : flag === 4 ? (
//             <Meta title="Revenue (Month)" description={`Revenue: ₹${countAllRevenue}`} />
//           ) : null
//         }
//       </Card>
//     </div>
//   );
// };

// export default Dashcard;


import React, { useEffect, useState } from 'react';

const Dashcard = ({ flag }) => {
  const [countCourse, setCountCourse] = useState(0);
  const [countUser, setCountUser] = useState(0);
  const [countAllUser, setCountAllUser] = useState(0);
  const [countAllCourse, setCountAllCourse] = useState(0);
  const [countAllEnrollments, setCountAllEnrollments] = useState(0);
  const [countAllRevenue, setCountAllRevenue] = useState(0);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const response1 = await fetch('http://localhost:4400/count/course');
        const result1 = await response1.json();
        setCountCourse(result1[0]["count(*)"]);

        const response2 = await fetch('http://localhost:4400/count/user');
        const result2 = await response2.json();
        setCountUser(result2[0]["count(*)"]);

        const response3 = await fetch('http://localhost:4400/count/all-course');
        const result3 = await response3.json();
        setCountAllCourse(result3[0]["count(*)"]);

        const response4 = await fetch('http://localhost:4400/count/all-user');
        const result4 = await response4.json();
        setCountAllUser(result4[0]["count(*)"]);

        const response5 = await fetch('http://localhost:4400/count/all-enrollments');
        const result5 = await response5.json();
        setCountAllEnrollments(result5[0]["count(*)"]);

        const response6 = await fetch('http://localhost:4400/count/all-earnings');
        const result6 = await response6.json();
        setCountAllRevenue(result6[0]["total_earnings"]);
      } catch (error) {
        console.error("Error fetching counts:", error);
      }
    };

    fetchCounts();
  }, []);

  const getTitle = () => {
    switch (flag) {
      case 1: return "Total Courses";
      case 2: return "Total Users";
      case 3: return "Total Enrollments";
      case 4: return "Revenue (Month)";
      default: return "";
    }
  };

  const getValue = () => {
    switch (flag) {
      case 1: return countAllCourse;
      case 2: return countAllUser;
      case 3: return countAllEnrollments;
      case 4: return `₹${countAllRevenue}`;
      default: return "";
    }
  };

  return (
    <div className="w-full sm:w-72 bg-white shadow-xl rounded-2xl p-6 hover:scale-105 transition-transform duration-300 cursor-pointer border border-gray-100">
      <h2 className="text-gray-500 text-sm font-medium mb-2">{getTitle()}</h2>
      <p className="text-3xl font-bold text-blue-600">{getValue()}</p>
    </div>
  );
};

export default Dashcard;
