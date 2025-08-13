import React, { useEffect, useState } from 'react';
import './rolemodal1.css';
import './usermodal.css';
import { MdDelete } from "react-icons/md";
import { RiEdit2Fill } from "react-icons/ri";
import { FaUserCheck } from "react-icons/fa";
import { LuUserPlus } from "react-icons/lu";
import moment from 'moment';

function User() {
    let [data, setData] = useState([]);
    let [userRoleData, setuserRoleData] = useState([]);
    let [id, setId] = useState("");
    let [isEdit, setIsEdit] = useState(false);
    let [name, setName] = useState("");
    let [password, setPassword] = useState("");
    let [email, setEmail] = useState("");
    let [phone_no, setPhone_no] = useState("");
    let apiURL = "http://localhost:4400/viewuser";
    let [isModal, setIsModal] = useState(false);
    const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [availableRoles, setAvailableRoles] = useState([]);
    const [assignedRoles, setAssignedRoles] = useState([]);
    const [newRoleToAssign, setNewRoleToAssign] = useState('');
    const [selectedUserName, setSelectedUserName] = useState('');
    const userRolesAPIURL = "http://localhost:4400/userroles/";
    const assignUserRoleAPIURL = "http://localhost:4400/assignuserrole";
    const unassignUserRoleAPIURL = "http://localhost:4400/unassignuserrole";
    const rolesAPIURL = "http://localhost:4400/viewrole";

    async function getData() {
        let response = await fetch(apiURL);
        let finalresult = await response.json();
        setData(finalresult);
    }

    useEffect(() => {
        getData();
    }, []);

    async function roleData() {
        let response = await fetch('http://localhost:4400/viewuserrole');
        let finalresult = await response.json();
        setuserRoleData(finalresult);
    }

    useEffect(() => {
        roleData();
    }, []);

    function startEdit(item) {
        setId(item.id);
        setName(item.name);
        setPassword(item.password);
        setEmail(item.email);
        setPhone_no(item.phone_no);
        setIsEdit(true);
        setIsModal(true);
    }

    

    async function removeUser(id) {
        const confirmDelete = window.confirm("⚠️ Are you sure you want to delete this user?");
        if (!confirmDelete) return;
        await fetch(`${apiURL}?id=${id}`, { method: 'DELETE' });
        getData();
    }

    async function addUser() {
        const response = await fetch(apiURL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, name, password, email, phone_no })
        });
        const res = await response.json();
        console.log(res);
        getData();
        setIsModal(false);
    }

    const openAssignModal = (userId) => {
        const user = data.find(item => item.id === userId);
        setSelectedUserId(userId);
        setSelectedUserName(user ? user.name : '');
        setIsAssignModalOpen(true);
        fetchAvailableRoles();
        fetchAssignedRolesForUser(userId);
    };

    const closeAssignModal = () => {
        setIsAssignModalOpen(false);
        setSelectedUserId(null);
        setSelectedUserName('');
        setAssignedRoles([]);
        setNewRoleToAssign('');
    };

    async function fetchAvailableRoles() {
        try {
            const response = await fetch(rolesAPIURL);
            const rolesData = await response.json();
            setAvailableRoles(rolesData);
        } catch (error) {
            console.error("Error fetching available roles:", error);
        }
    }

    async function fetchAssignedRolesForUser(userId) {
        if (userId) {
            try {
                const response = await fetch(`${userRolesAPIURL}${userId}`);
                const assignedRolesData = await response.json();
                setAssignedRoles(assignedRolesData || []); 
            } catch (error) {
                console.error(`Error fetching assigned roles for user ${userId}:`, error);
                setAssignedRoles([]);
            }
        } else {
            setAssignedRoles([]);
        }
    }

   const handleAssignRole = async () => {
  try {
    const response = await fetch('http://localhost:4400/assignuserrole', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        user_id: selectedUserId,
        role_ids: [parseInt(newRoleToAssign)] // wrap single value into array and ensure it's a number
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      console.error("Failed to assign roles:", result.error);
      return;
    }

    alert("Roles assigned successfully!");
    fetchAssignedRolesForUser(selectedUserId); // Refresh assigned roles
  } catch (error) {
    console.error("Error assigning roles:", error);
  }

  console.log("Assigning roles:", {
    user_id: selectedUserId,
    role_ids: [parseInt(newRoleToAssign)],
  });
};


    const handleUnassignRole = async (roleId) => {
        if (selectedUserId && roleId) {
            try {
                const response = await fetch(unassignUserRoleAPIURL, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ userId: selectedUserId, roleId: roleId }),
                });
                const result = await response.json();
                console.log("Role unassigned:", result);
                await fetchAssignedRolesForUser(selectedUserId); // Refresh the assigned roles
            } catch (error) {
                console.error("Error unassigning role:", error);
            }
        }
    };

    const handleSaveRoles = () => {
        alert(`Roles saved for ${selectedUserName} (ID: ${selectedUserId})!`);
        closeAssignModal();
    };

    async function updateUser() {
        let response = await fetch(`${apiURL}/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, password, email, phone_no })
        });
        await response.json();
        getData();
        setIsModal(false);
        setIsEdit(false);
        setId('');
        setName('');
        setPassword('');
        setEmail('');
        setPhone_no('');
    }

    function handleSubmit() {
        if (isEdit) {
            updateUser();
        } else {
            addUser();
        }
    }

    return (
        <>
            <button style={{fontSize:"30px", backgroundColor:"Black", width:"45px", padding:"5px"}} onClick={() => setIsModal(true)}><LuUserPlus /></button>
            <div className='Tbl'>
                <h1 style={{fontSize: "30px", textAlign: "center",color: "black"}}>Assign new user</h1>
                <table className="min-w-full leading-normal shadow-md rounded-lg overflow-hidden">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-5 py-3 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Id</th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Name</th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Email</th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Phone No</th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Created on</th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Action</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white">
                        {data.map((item) => (
                            <tr key={item.id}>
                                <td className="px-5 py-5 border-b border-gray-200 text-sm">{item.id}</td>
                                <td className="px-5 py-5 border-b border-gray-200 text-sm">{item.name}</td>
                                <td className="px-5 py-5 border-b border-gray-200 text-sm">{item.email}</td>
                                <td className="px-5 py-5 border-b border-gray-200 text-sm">{item.phone_no}</td>
                                <td className="px-5 py-5 border-b border-gray-200 text-sm">{moment(item.created_at).format('MMMM Do, YYYY h:mm:ss a')}</td>
                                <td className="px-5 py-5 border-b border-gray-200 text-sm">
                                    <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded text-xs focus:outline-none focus:shadow-outline mr-2 sty" style={{fontSize:"18px"}} onClick={() => removeUser(item.id)}>< MdDelete/></button>
                                    <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded text-xs focus:outline-none focus:shadow-outline mr-2" style={{fontSize:"18px"}} onClick={() => startEdit(item)}><RiEdit2Fill/></button>
                                    <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded text-xs focus:outline-none focus:shadow-outline" style={{fontSize:"18px"}} onClick={() => openAssignModal(item.id)}><FaUserCheck/></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModal === true && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">Add new user</h2>
                        <div className="add-table">
                            <table>
                                <tbody>
                                    <tr className="mb-2"><td className="py-2"><label className="block text-gray-700 text-sm font-bold mb-2">User ID</label></td><td className="py-2"><input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" value={id} onChange={(e) => setId(e.target.value)} /></td></tr>
                                    <tr className="mb-2"><td className="py-2"><label className="block text-gray-700 text-sm font-bold mb-2">User Name</label></td><td className="py-2"><input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" value={name} onChange={(e) => setName(e.target.value)} /></td></tr>
                                    <tr className="mb-2"><td className="py-2"><label className="block text-gray-700 text-sm font-bold mb-2">Password</label></td><td className="py-2"><input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" value={password} onChange={(e) => setPassword(e.target.value)} /></td></tr>
                                    <tr className="mb-2"><td className="py-2"><label className="block text-gray-700 text-sm font-bold mb-2">Email</label></td><td className="py-2"><input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" value={email} onChange={(e) => setEmail(e.target.value)} /></td></tr>
                                    <tr className="mb-2"><td className="py-2"><label className="block text-gray-700 text-sm font-bold mb-2">Phone No</label></td><td className="py-2"><input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" value={phone_no} onChange={(e) => setPhone_no(e.target.value)} /></td></tr>
                                    <tr><td className="py-2"><button className='bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline' onClick={addUser}>Add</button></td><td className="py-2"><button className='bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline' onClick={() => setIsModal(false)}>Cancel</button></td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {isAssignModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">
                            Manage Roles for User ID: {selectedUserId} ({selectedUserName})
                        </h2>

                        <div className="mb-4">
                            <h3 className="text-lg font-medium text-gray-700 mb-2">Assigned Roles</h3>
                            <ul className="list-none p-0 mb-2">
                                {assignedRoles.length === 0 ? (
                                    <span className="text-gray-500">No roles assigned to this user.</span>
                                ) : (
                                    assignedRoles.map(role => (
                                        <li key={role.role_id} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-b-0">
                                            <span className="text-gray-600">{role.role_name} (ID: {role.role_id})</span>
                                            <button
                                                className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded-full text-xs focus:outline-none focus:shadow-outline"
                                                onClick={() => handleUnassignRole(role.role_id)}
                                            >
                                                ❌ Revoke
                                            </button>
                                        </li>
                                    ))
                                )}
                            </ul>
                        </div>

                        <div className="mb-4">
                            <h3 className="text-lg font-medium text-gray-800 mb-2">Assign New Role</h3>
                            <select
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                value={newRoleToAssign}
                                onChange={(e) => setNewRoleToAssign(e.target.value)}
                            >
                                <option value="#">Select a Role</option>
                                {availableRoles.map(role => (
                                    <option key={role.role_id} value={role.role_id}>
                                        {role.role_name} (ID: {role.role_id})
                                    </option>
                                ))}
                            </select>
                            <button
                                className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mt-2 disabled:opacity-50"
                                onClick={handleAssignRole}
                                disabled={newRoleToAssign === '#' || !newRoleToAssign}
                            >
                                Assign Role
                            </button>
                        </div>

                        <div className="flex justify-end gap-2">
                            <button
                                className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                                onClick={handleSaveRoles}
                            >
                                Save
                            </button>
                            <button
                                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                                onClick={closeAssignModal}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default User;

