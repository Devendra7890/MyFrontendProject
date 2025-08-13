
// import React, { useState } from 'react';
// import './Navbar.css';
// import './ProfileModal.css';

// const Navbar = () => {
//   const [proOpen, setProOpen] = useState(false);

//   return (
//     <>
//       <nav className="navbar">
//         <div className="logo">ThinkLoop</div>

//         <div className="nav-right">
//           <ul className="nav-links">
//             <li><a href="#">Admin</a></li>
//             <li><button onClick={() => setProOpen(true)} className="profile-btn">Profile</button></li>
//             <li><div className="profile-circle">😎</div></li>
//           </ul>
//         </div>
//       </nav>

//       {proOpen && <ProfileModal onClose={() => setProOpen(false)} />}
//     </>
//   );
// };

// const ProfileModal = ({ onClose }) => {
  
//   const [formData, setFormData] = useState({
//     id: '',
//     user_id: '',
//     Qualification: '',
//     Expertise: '',
//     Age: ''
//   });

//   const handleChange = (e) => {
//     setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch('http://localhost:4400/adduser', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify(formData)
//       });

//       const result = await res.json();
//       console.log('User saved:', result);

//       alert("User added successfully!");
//       onClose(); // close modal
//     } catch (error) {
//       console.error("Error adding user:", error);
//       alert("Failed to add user.");
//     }
//   };

//   return (
//     <div className="modal-outers" onClick={onClose}>
//       <div className="modal-inners" onClick={e => e.stopPropagation()}>
//         <h2>Add Profile Details</h2>
//         <form onSubmit={handleSubmit}></form>
//         <form className="profile-form">
//           <label>ID:<input type="text" name="id" value={formData.id} onChange={handleChange} /></label>
//           <label>User_ID:<input type="text" name="user_id" value={formData.user_id} onChange={handleChange}  /></label>
//           <label>Qualification:<input type="text" name="qualification" value={formData.qualification} onChange={handleChange}  /></label>
//           <label>Expertise:<input type="text" name="expertise" value={formData.expertise} onChange={handleChange}   /></label>
//           <label>Age:<input type="number" name="age" value={formData.age} onChange={handleChange} /></label>
//           <div className="form-buttons">
//             <button type="submit">Submit</button>
//             <button type="button" onClick={onClose}>Close</button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Navbar;





// import React, { useState } from 'react';
// import './Navbar.css';
// import './ProfileModal.css';

// const Navbar = () => {
//   const [proOpen, setProOpen] = useState(false);

//   return (
//     <>
//       <nav className="bg-blue-50 py-3">
//         <div className="container mx-auto flex justify-between items-center">
//           <div className="text-black text-xl font-bold">ThinkLoop</div>

//           <div className="nav-right">
//             <ul className="flex items-center space-x-4 text-black">
//               <li><a href="#" className="hover:text-gray-300">Admin</a></li>
//               <li>
//                 <button onClick={() => setProOpen(true)} className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
//                   Profile
//                 </button>
//               </li>
//               <li>
//                 <div className="rounded-full bg-gray-700 w-8 h-8 flex items-center justify-center">
                  
//                 </div>
//               </li>
//             </ul>
//           </div>
//         </div>
        
//       </nav>

//       {proOpen && <ProfileModal onClose={() => setProOpen(false)} />}
//     </>
//   );
// };

// const ProfileModal = ({ onClose }) => {
//   const [formData, setFormData] = useState({
//     id: '',
//     user_id: '',
//     qualification: '',
//     expertise: '',
//     age: ''
//   });

//   const handleChange = (e) => {
//     setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch('http://localhost:4400/adduser', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify(formData)
//       });

//       const result = await res.json();
//       console.log('User saved:', result);

//       alert("User added successfully!");
//       onClose(); // close modal
//     } catch (error) {
//       console.error("Error adding user:", error);
//       alert("Failed to add user.");
//     }
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" onClick={onClose}>
//       <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
//         <h2 className="text-xl font-semibold text-gray-800 mb-4">Add Profile Details</h2>
//         <form onSubmit={handleSubmit} className="profile-form space-y-4">
//           <div>
//             <label htmlFor="id" className="block text-gray-700 text-sm font-bold mb-2">ID:</label>
//             <input type="text" id="id" name="id" value={formData.id} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
//           </div>
//           <div>
//             <label htmlFor="user_id" className="block text-gray-700 text-sm font-bold mb-2">User_ID:</label>
//             <input type="text" id="user_id" name="user_id" value={formData.user_id} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
//           </div>
//           <div>
//             <label htmlFor="qualification" className="block text-gray-700 text-sm font-bold mb-2">Qualification:</label>
//             <input type="text" id="qualification" name="qualification" value={formData.qualification} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
//           </div>
//           <div>
//             <label htmlFor="expertise" className="block text-gray-700 text-sm font-bold mb-2">Expertise:</label>
//             <input type="text" id="expertise" name="expertise" value={formData.expertise} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
//           </div>
//           <div>
//             <label htmlFor="age" className="block text-gray-700 text-sm font-bold mb-2">Age:</label>
//             <input type="number" id="age" name="age" value={formData.age} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
//           </div>
//           <div className="flex justify-end space-x-2">
//             <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded focus:outline-none focus:shadow-outline">Submit</button>
//             <button type="button" onClick={onClose} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded focus:outline-none focus:shadow-outline">Close</button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Navbar;


import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <>
      <nav className="bg-blue-50 py-3">
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-black text-xl font-bold">ThinkLoop</div>

          <div className="nav-right">
            <ul className="flex items-center space-x-4 text-black">
              <li><a href="#" className="hover:text-gray-300">Admin</a></li>
              <li>
                <div
                  onClick={() => (window.location.href = 'http://localhost:5173')}
                  className="cursor-pointer rounded-full bg-gray-700 w-8 h-8 flex items-center justify-center"
                  title="Go to main site"
                >
                  🏠
                </div>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
