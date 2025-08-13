import React, { useState } from 'react';
import axios from 'axios';
import './Course.css'
import { BsFillFileEarmarkPdfFill, BsTrash } from 'react-icons/bs';
import { FaCloudUploadAlt } from "react-icons/fa";
import Swal from 'sweetalert2';

const Pdfupload = ({ topicId }) => {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setFileName(selectedFile.name);
    } else {
      Swal.fire('Error!', 'Only PDF files are allowed.', 'error');
    }
  };

  const handleUpload = async () => {
    if (!file) {
      Swal.fire('Warning!', 'No file selected!', 'warning');
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append('pdf', file);
    formData.append('topicId', topicId);

    try {
      await axios.post('http://localhost:4400/api/upload-pdf', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setFile(null);
      setFileName('');
      Swal.fire('Success!', 'PDF uploaded successfully!', 'success');
    } catch (err) {
      Swal.fire('Error!', 'Failed to upload PDF.', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="pdf-upload-container ">
      <input type="file" id={`pdf-upload-${topicId}`} accept=".pdf" onChange={handleFileChange} style={{ display: 'none' }} />
      <label htmlFor={`pdf-upload-${topicId}`} className="pdf-upload-label"> <div className="svgg">
        <BsFillFileEarmarkPdfFill /> </div>
      </label>

      {file && (
       <div className="flex items-center space-x-2 bg-gray-100 p-2 rounded-lg shadow-inner">
  <span className="text-sm text-gray-700 truncate max-w-xs">{fileName}</span>
  <button
    onClick={handleUpload}
    disabled={isUploading}
    className="p-2 rounded-full bg-green-500 text-white hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 transition-all duration-200"
  >
    {isUploading ? 'Uploading...' : <FaCloudUploadAlt className="text-xl" />}
  </button>
  <button
    onClick={() => setFile(null)}
    className="p-2 rounded-full bg-red-500 text-white hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition-all duration-200"
  >
    <BsTrash className="text-xl" />
  </button>
</div>
      )}
    </div>
  );
};

export default Pdfupload;
