// import React from "react";
// import "./card.css";

// const BasicExample = ({ title, description, onClick }) => {
//   return (
//     <div className="card" onClick={onClick}>
//         <img src="https://www.teachingpersonnel.com/img/P23xOMwovU0LOwjaBTTvuQ/art_teacher.jpg?v=ed1dc5eb42ddb115b15baf8cc272bdad" alt="" />
//       <h2 className="title">{title}</h2>
//       <p className="description">{description}</p>
//     </div>
//   );
// };

// export default BasicExample;


import React, { useState } from "react";
import "./card.css";

const BasicExample = ({ title, description, details }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleClick = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="card" onClick={handleClick}>
      <h2 className="title">{title}</h2>
      <img 
        src="https://www.teachingpersonnel.com/img/P23xOMwovU0LOwjaBTTvuQ/art_teacher.jpg?v=ed1dc5eb42ddb115b15baf8cc272bdad" 
        alt="Course Preview"
      />
      <p className="description">{description}</p>
      
      {isExpanded && (
        <div className="details">
          <h3>Course Details</h3>
  
          <p>{details}</p>
        </div>
      )}
    </div>
  );
};

export default BasicExample;



