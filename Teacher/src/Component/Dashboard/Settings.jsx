import React, { useState, useEffect } from 'react';
import './Settings.css';

const Settings = () => {
  const storedId = localStorage.getItem("teacher_id");

  const [form, setForm] = useState({
    teacher_id: storedId ? parseInt(storedId) : 4,
    language: 'English',
    theme: 'Light',
    font_Size: 'Medium',
    learning_Mode: 'Self-Paced',
    email_Notifications: true,
    push_Notifications: false,
    study_Reminders: 'Daily',
    progress_Tracking: true,
    quiz_Difficulty: 'Medium',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:4400/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

      if (res.ok) {
        alert('Settings saved successfully!');
      } else {
        alert('Error saving settings.');
      }
    } catch (error) {
      alert('Fetch error: ' + error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto bg-white p-6 mt-10 shadow-md rounded-xl border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-700 mb-6">ThinkLoop Settings</h2>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-medium mb-2">Learning Preferences</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col text-sm font-medium text-gray-700">
              Language
              <select
                name="language"
                value={form.language}
                onChange={handleChange}
                className="mt-1 p-2 border rounded-md"
              >
                <option>English</option>
                <option>Hindi</option>
              </select>
            </label>

            <label className="flex flex-col text-sm font-medium text-gray-700">
              Theme
              <select
                name="theme"
                value={form.theme}
                onChange={handleChange}
                className="mt-1 p-2 border rounded-md"
              >
                <option>Light</option>
                <option>Dark</option>
              </select>
            </label>

            <label className="flex flex-col text-sm font-medium text-gray-700">
              Font Size
              <select
                name="fontSize"
                value={form.font_Size}
                onChange={handleChange}
                className="mt-1 p-2 border rounded-md"
              >
                <option>Small</option>
                <option>Medium</option>
                <option>Large</option>
              </select>
            </label>

            <label className="flex flex-col text-sm font-medium text-gray-700">
              Learning Mode
              <select
                name="learningMode"
                value={form.learning_Mode}
                onChange={handleChange}
                className="mt-1 p-2 border rounded-md"
              >
                <option>Self-Paced</option>
                <option>Live</option>
              </select>
            </label>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium mb-2">Notifications</h3>
          <div className="space-y-2">
            <label className="flex items-center space-x-3 text-sm text-gray-700">
              <input
                type="checkbox"
                name="emailNotifications"
                checked={form.email_Notifications}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <span>Email Notifications</span>
            </label>

            <label className="flex items-center space-x-3 text-sm text-gray-700">
              <input
                type="checkbox"
                name="pushNotifications"
                checked={form.push_Notifications}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <span>Push Notifications</span>
            </label>

            <label className="flex flex-col text-sm font-medium text-gray-700">
              Study Reminders
              <select
                name="studyReminders"
                value={form.study_Reminders}
                onChange={handleChange}
                className="mt-1 p-2 border rounded-md"
              >
                <option>Daily</option>
                <option>Weekly</option>
              </select>
            </label>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium mb-2">Course Settings</h3>
          <div className="space-y-3">
            <label className="flex items-center space-x-3 text-sm text-gray-700">
              <input
                type="checkbox"
                name="progressTracking"
                checked={form.progress_Tracking}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <span>Enable Progress Tracking</span>
            </label>

            <label className="flex flex-col text-sm font-medium text-gray-700">
              Quiz Difficulty
              <select
                name="quizDifficulty"
                value={form.quiz_Difficulty}
                onChange={handleChange}
                className="mt-1 p-2 border rounded-md"
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </label>
          </div>
        </div>

        <div className="text-right">
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition"
          >
            Save Settings
          </button>
        </div>
      </div>
    </form>
  );
};

export default Settings;
