import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { PiVideoCameraFill } from "react-icons/pi";
import { ImUpload3 } from "react-icons/im";
import { MdOutlineDeleteSweep } from "react-icons/md";
import { AiOutlineCodeSandbox } from "react-icons/ai";

const Videoupload = ({ topics }) => { // `topics` prop is still here but `selectedTopic` is not used for upload
  const [videoFile, setVideoFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);

  const triggerFileSelect = () => {
    document.getElementById('video-upload').click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'video/mp4') {
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
    } else {
      Swal.fire('Error!', 'Only MP4 videos are allowed.', 'error');
      setVideoFile(null); // Clear invalid file
      setVideoPreview(null); // Clear invalid preview
    }
  };

  const handleRemove = () => {
    setVideoFile(null);
    setVideoPreview(null);
  };
  const handleUpload = async () => {
  if (!videoFile) {
    Swal.fire('Warning!', 'Please select a video before uploading!', 'warning');
    return;
  }

  const topicIdToUpload = topics && topics.length > 0 ? topics[0].id : null;
  if (!topicIdToUpload) {
    Swal.fire('Error!', 'Could not determine topic for upload. Please ensure a topic is selected in the parent component.', 'error');
    return;
  }

  const formData = new FormData();
  formData.append('video', videoFile); // Only append the video file

  try {
    const response = await fetch(`http://localhost:4400/api/upload-video/${topicIdToUpload}`, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();

    if (response.ok) {
      handleRemove();
      Swal.fire('Success!', 'Video uploaded successfully!', 'success');
    } else {
      Swal.fire('Error!', data.error || 'Upload failed', 'error');
    }
  } catch (err) {
    console.error("Video upload error:", err);
    Swal.fire('Error!', 'Something went wrong with the upload. Please try again.', 'error');
  }
};
  return (
    <div className='flex items-center space-x-2'> {/* Using flexbox for better alignment */}
      {/* Hidden File Input */}
      <input
        type="file"
        id="video-upload"
        accept="video/mp4"
        onChange={handleFileChange}
        className="hidden" // Tailwind's equivalent of style={{ display: 'none' }}
      />

      {/* Select Video Button */}
      <button
        onClick={triggerFileSelect}
        className="p-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-all duration-200"
        title="Select Video"
      >
        <PiVideoCameraFill className="text-xl" /> {/* Adjust icon size */}
      </button>

      {/* Other Button (if needed) */}
      {/* This button seems to have no function defined, consider removing if not used */}
      <button
        className="  text-gray-700 hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-opacity-50 transition-all duration-200"
        title="Other Action"
      >
        <AiOutlineCodeSandbox className="  text-2xl" />
      </button>

      {/* Video Preview and Controls */}
      {videoFile && (
        <div className="flex items-center space-x-2.5 bg-gray-100 p-5 rounded-lg shadow-inner">
          {/* Using a smaller video player for the preview */}
          <video
            src={videoPreview}
            className="h-10 w-20 object-cover rounded" // Tailwind classes for small video preview
            controls
          />
          <button
            onClick={handleUpload}
            className="p-2 rounded-full bg-green-500 text-white hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 transition-all duration-200"
            title="Upload Video"
          >
            <ImUpload3 className="text-xl" />
          </button>
          <button
            onClick={handleRemove}
            className="p-2 rounded-full bg-red-500 text-white hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition-all duration-200"
            title="Remove Video"
          >
            <MdOutlineDeleteSweep className="text-xl" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Videoupload;