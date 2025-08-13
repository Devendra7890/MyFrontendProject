import React, { useEffect, useState } from 'react';
import axios from 'axios';

const UploadResources = ({ topicId }) => {
  const [pdf, setPdf] = useState(null);
  const [video, setVideo] = useState(null);

  const handlePdfUpload = async () => {
    if (!pdf) return alert("Select PDF first");
    const formData = new FormData();
    formData.append('pdf', pdf);
    formData.append('topicId', topicId);

    await axios.post('http://localhost:4400/api/upload-pdf', formData);
    alert("PDF uploaded");
  };

  const handleVideoUpload = async () => {
    if (!video) return alert("Select Video first");
    const formData = new FormData();
    formData.append('video', video);
    formData.append('topicId', topicId);

    await axios.post('http://localhost:4400/api/upload-video', formData);
    alert("Video uploaded");
  };

  return (
    <div className="border p-4 rounded mb-4">
      <h4 className="font-semibold mb-2">Upload for Topic ID: {topicId}</h4>

      <div className="space-y-3">
        <input type="file" accept="application/pdf" onChange={e => setPdf(e.target.files[0])} />
        <button onClick={handlePdfUpload} className="bg-blue-500 text-white px-3 py-1 rounded">Upload PDF</button>

        <input type="file" accept="video/*" onChange={e => setVideo(e.target.files[0])} />
        <button onClick={handleVideoUpload} className="bg-green-500 text-white px-3 py-1 rounded">Upload Video</button>
      </div>
    </div>
  );
};

export default UploadResources;
