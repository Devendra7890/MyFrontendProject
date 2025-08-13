import React, { useState, useEffect } from 'react';
import './Profile.css';

const Profile = () => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    biography: '',
    website: '',
    facebook: '',
    instagram: '',
    linkedin: ''
  });

  const [profilePicture, setProfilePicture] = useState(null);
  const [existingPicture, setExistingPicture] = useState(null);
  const [teacherId, setTeacherId] = useState();

  useEffect(() => {
    const teacherObj = JSON.parse(localStorage.getItem('teacher'));
    if (teacherObj?.teacherId) {
      setTeacherId(teacherObj.teacherId);
    } else {
      const fallbackId = localStorage.getItem('teacherId');
      if (fallbackId) setTeacherId(fallbackId);
    }
  }, []);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`http://localhost:4400/api/profile?teacherId=${teacherId}`);
        const data = await res.json();
        if (data) {
          setForm({
            firstName: data.first_name || '',
            lastName: data.last_name || '',
            biography: data.biography || '',
            website: data.website || '',
            facebook: data.facebook || '',
            instagram: data.instagram || '',
            linkedin: data.linkedin || ''
          });
          if (data.profile_picture) {
            setExistingPicture(`http://localhost:4400${data.profile_picture}`);
          }
        }
      } catch (err) {
        console.error('Failed to load profile:', err);
      }
    };

    if (teacherId) fetchProfile();
  }, [teacherId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('teacherId', teacherId);
    for (const key in form) {
      formData.append(key, form[key]);
    }
    if (profilePicture) {
      formData.append('profile_picture', profilePicture);
    }

    try {
      const res = await fetch('http://localhost:4400/api/profile', {
        method: 'POST',
        body: formData
      });
      const result = await res.json();
      alert(result.message);
    } catch (err) {
      console.error('Error saving profile:', err);
      alert('Profile save failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-10 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Picture Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col items-center text-center border border-gray-200 dark:border-gray-700 relative">
          <h2 className="text-xl font-semibold text-gray-700 dark:text-white mb-4">Profile Picture</h2>
          <div className="relative group">
            <img
              src={
                profilePicture
                  ? URL.createObjectURL(profilePicture)
                  : existingPicture || 'https://via.placeholder.com/150'
              }
              alt="Profile"
              className="w-36 h-36 rounded-full object-cover mb-4 shadow-md ring-2 ring-blue-500 group-hover:scale-105 group-hover:ring-4 transition-all duration-300"
            />
            {profilePicture && (
              <button
                onClick={() => setProfilePicture(null)}
                className="absolute top-1 right-1 bg-red-500 text-white text-xs px-2 py-1 rounded-full shadow hover:bg-red-600 transition"
                title="Remove"
              >
                ✕
              </button>
            )}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Max 5MB | JPG, PNG</p>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setProfilePicture(e.target.files[0])}
            className="block w-full text-sm text-gray-700 dark:text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 dark:file:bg-gray-700 file:text-blue-700 dark:file:text-white hover:file:bg-blue-100 dark:hover:file:bg-gray-600"
          />
        </div>

        {/* Form Section */}
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700"
        >
          <h2 className="text-xl font-semibold text-gray-700 dark:text-white mb-4">Account Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: 'firstName', placeholder: 'First Name', required: true },
              { name: 'lastName', placeholder: 'Last Name', required: true },
              { name: 'website', placeholder: 'Website' },
              { name: 'facebook', placeholder: 'Facebook' },
              { name: 'instagram', placeholder: 'Instagram' },
              { name: 'linkedin', placeholder: 'LinkedIn' }
            ].map((field) => (
              <input
                key={field.name}
                type="text"
                name={field.name}
                placeholder={field.placeholder}
                value={form[field.name]}
                onChange={handleChange}
                required={field.required}
                className="px-4 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ))}
          </div>

          <div className="mt-4">
            <textarea
              name="biography"
              placeholder="Biography"
              value={form.biography}
              onChange={handleChange}
              rows="4"
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          <div className="mt-6 text-right">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition shadow-md"
            >
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
