
// import React, { useEffect, useState } from 'react'

// import './rolemodal.css'
// function Role() {

    

//     let [data, setData] = useState([]);

//     let [role_id, setId] = useState();
//     let [role_name, setName] = useState("");

//     let apiURL = "http://localhost:4400/viewrole";
//     let [isModal, setIsModal] = useState(false);
//     ///////////////  Get Method  /////////////////////////////
//     async function getData() {
//         let response = await fetch(apiURL);
//         let finalresult = await response.json();
//         console.log(finalresult);
//         setData(finalresult)
//     }

//     useEffect(function () {
//         getData()
//     }, [])
//     ///////////////////////////////////////////////////
//     async function removeRole(id) {
//         let response = await fetch(`${apiURL}?role_id=${id}`, {
//             method: 'DELETE'
//         });
//         let finalresult = await response.json();
//         getData();

//     }
//     ////////////////////////////////////////////////
//     async function addRole() {
//         let response = await fetch(apiURL, {
//             method: "POST",
//             headers: {
//                 "content-Type": "application/json"
//             },
//             body: JSON.stringify({ role_id: role_id, role_name: role_name })
//         })
//         let res = await response.json();
//         // console.log(res)
       
//             getData();
//             setIsModal(false)
      
//     }
//     //////////////////


//   return (
//     <>

    
//     <button className='b3' onClick={() => setIsModal(true)}>Add Role</button>
//             <div className='Tbl'>

//                 <h1>Assign new Role</h1>

//                 <table border={2}>
//                     <thead>
//                         <tr>
//                             <td>Role Id</td>
//                             <td>Role Name</td>
//                             <td>Action</td>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {
//                             data.map((item) => {
//                                 return (
//                                     <>
//                                         <tr>
//                                             <td>{item.role_id}</td>
//                                             <td>{item.role_name}</td>
//                                             <td>
//                                                 <button onClick={() => removeRole(item.role_id)}>Delete</button>
//                                                 <button className='u' onClick={() => removeRole(item.role_id)}>Update</button>
//                                             </td>

//                                         </tr>
//                                     </>
//                                 )

//                             })
//                         }
//                     </tbody>
//                 </table>
//             </div>
//             {
//                 isModal === true && (
//                     <div className="modal-outer">
//                         <div className="modal-inner">

//                             <div className="add-table">
//                                 <h1>Add Role</h1>
//                                 <table>
//                                     <tr>
//                                         <td><label htmlFor="">Role ID</label></td>
//                                         <td><input value={role_id} onChange={(e)=>setId(e.target.value)}/></td>
//                                     </tr>
//                                     <tr>
//                                         <td><label htmlFor="">Role Name</label></td>
//                                         <td><input value={role_name} onChange={(e)=>setName(e.target.value)}/></td>
//                                     </tr>
//                                     <tr>
//                                         <td><button className='b1' onClick={() => addRole()}>Add</button></td>
//                                         <td><button className='b2' onClick={() => setIsModal(false)}>Cancel</button></td>
//                                     </tr>
//                                 </table>
//                             </div>

//                         </div>

//                     </div>
//                 )
//             }


//     </>
    
//   )
// }

// export default Role







import React, { useEffect, useState } from 'react';
import { MdDelete } from "react-icons/md";
import { RiEdit2Fill } from "react-icons/ri";
import swal from 'sweetalert'; 
import { ImUserPlus } from "react-icons/im";

import './rolemodal.css';

function Role() {
    let [data, setData] = useState([]);
    let [isEdit, setIsEdit] = useState(false);
    let [role_id, setId] = useState('');
    let [role_name, setName] = useState('');
    let apiURL = "http://localhost:4400/viewrole";
    let [isModal, setIsModal] = useState(false);

    async function getData() {
        let response = await fetch(apiURL);
        let finalresult = await response.json();
        console.log(finalresult);
        setData(finalresult);
    }

    useEffect(() => {
        getData();
    }, []);

    function startEdit(item) {
        setId(item.role_id);
        setName(item.role_name);
        setIsEdit(true);
        setIsModal(true);
    }

    async function removeRole(id) {
        const confirmDelete = window.confirm("⚠️ Are you sure you want to delete this role?");
        if (!confirmDelete) return;
        await fetch(`${apiURL}?role_id=${id}`, { method: 'DELETE' });
        getData();
    }

    async function addRole() {
        let response = await fetch(apiURL, {
            method: "POST",
            headers: {
                "content-Type": "application/json"
            },
            body: JSON.stringify({ role_id: role_id, role_name: role_name })
        });
        await response.json();
        getData();
        setIsModal(false);
        setId('');
        setName('');
    }

    async function removeRole(id) {
        swal({
            title: "Are you sure?",
            text: "You will not be able to recover this role!",
            icon: "warning",
            buttons: {
                cancel: {
                    text: "Cancel",
                    visible: true,
                    closeModal: true
                },
                confirm: {
                    text: "Yes, delete it!",
                    value: true,
                    closeModal: false
                }
            },
            dangerMode: true,
        }).then(async (willDelete) => {
            if (willDelete) {
                await fetch(`${apiURL}?role_id=${id}`, { method: 'DELETE' });
                swal("Deleted!", "The role has been successfully removed.", "success");
                getData();
            }
        });
    }

    async function updateRole() {
        let response = await fetch(`http://localhost:4400/viewrole/${role_id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ role_name: role_name })
        });
        await response.json();
        getData();
        setIsModal(false);
        setIsEdit(false);
        setId('');
        setName('');
    }

    function handleSubmit() {
        if (isEdit) {
            updateRole();
        } else {
            addRole();
        }
    }

    return (
        <>
            <button style={{fontSize:"30px", backgroundColor:"Black", width:"45px", padding:"5px"}}onClick={() => { setIsModal(true); setIsEdit(false); setId(''); setName(''); }}> <ImUserPlus /></button>
            <div className='Tbl mt-4'>
                <h1 style={{textAlign:"center", fontSize: "30px"}}>Manage Roles</h1>
                <table className="min-w-full leading-normal shadow-md rounded-lg overflow-hidden">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-5 py-3 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                Role Id
                            </th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                Role Name
                            </th>
                          
                            <th className="px-5 py-3 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                Action
                            </th>

                           
                        </tr>
                    </thead>
                    <tbody className="bg-white">
                        {data.map((item) => (
                            <tr key={item.role_id}>
                                <td className="px-5 py-5 border-b border-gray-200 text-sm">{item.role_id}</td>
                                <td className="px-5 py-5 border-b border-gray-200 text-sm">{item.role_name}</td>
                                <td className="px-5 py-5 border-b border-gray-200 text-sm">
                                    <button 
                                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded text-xs focus:outline-none focus:shadow-outline mr-2"
                                        onClick={() => removeRole(item.role_id)}
                                    >
                                       <MdDelete className='icons'/> 
                                    </button>
                                    <button
                                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded text-xs focus:outline-none focus:shadow-outline"
                                        onClick={() => startEdit(item)}
                                    >
                                        <RiEdit2Fill className='icons'/>
                                                                            </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModal === true && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
                        <h1 className="text-xl font-semibold text-gray-800 mb-4">{isEdit ? 'Edit Role' : 'Add Role'}</h1>
                        <div className="add-table">
                            <div className="mb-4">
                                <label htmlFor="role_id" className="block text-gray-700 text-sm font-bold mb-2">Role ID</label>
                                <input
                                    type="text"
                                    id="role_id"
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    value={role_id}
                                    onChange={(e) => setId(e.target.value)}
                                    disabled={isEdit}
                                />
                            </div>
                            <div className="mb-4">
                                <label htmlFor="role_name" className="block text-gray-700 text-sm font-bold mb-2">Role Name</label>
                                <input
                                    type="text"
                                    id="role_name"
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    value={role_name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                            <div className="flex justify-end gap-2">
                                <button
                                    className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                                    onClick={handleSubmit}
                                >
                                    {isEdit ? 'Update' : 'Add'}
                                </button>
                                <button
                                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                                    onClick={() => setIsModal(false)}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default Role;


//////////
///////////////
///////////////
//////////////////

