// TeacherNotification.jsx
import React, { useEffect, useState, useRef } from 'react';
import { Bell } from 'lucide-react';
import notificationSound from '../../../src/assets/asset/notification.mp3'; // 🔔 Add a short beep sound to your project
// import './TeacherNotification.css'; // optional styles

const TeacherNotification = ({ teacherId }) => {
  const [count, setCount] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    fetchNotifications();

    const interval = setInterval(fetchNotifications, 10000); // every 10s
    return () => clearInterval(interval);
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await fetch(`http://localhost:4400/notifications/${teacherId}`);
      const data = await res.json();

      // Only beep on new notification
      if (data.count > count) {
        const beep = new Audio(notificationSound);
        beep.play();
      }

      setCount(data.count);
      setNotifications(data.notifications);
    } catch (err) {
      console.error('Error fetching notifications:', err);
    }
  };

  const markAsRead = async () => {
    try {
      await fetch(`http://localhost:4400/notifications/${teacherId}/read`, {
        method: 'PUT'
      });
      setCount(0); // Reset count
    } catch (err) {
      console.error('Error marking as read:', err);
    }
  };

  const toggleDropdown = () => {
    setOpen(!open);
    if (!open) markAsRead(); // only mark as read when opening
  };

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button onClick={toggleDropdown} className="relative">
        <Bell className="w-6 h-6 text-blue-600" />
        {count > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs px-1.5 rounded-full">
            {count}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white shadow-lg rounded-lg border z-50 max-h-96 overflow-auto">
          {notifications.length === 0 ? (
            <p className="p-4 text-gray-500 text-sm">No notifications</p>
          ) : (
            notifications.map((n) => (
              <div key={n.id} className="px-4 py-3 border-b text-sm">
                <p className="font-semibold">{n.student_name} enrolled</p>
                <p className="text-gray-500 text-xs">
                  Course: {n.course_title}
                  <br />
                  {new Date(n.created_at).toLocaleString()}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default TeacherNotification;
