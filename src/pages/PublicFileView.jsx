import { useAuth } from "@clerk/clerk-react";
import axios from "axios";
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { apiEndpoints } from "../util/apiEndPoint";
import { Copy, Share2, Download, File as FileIcon, Calendar } from "lucide-react";
import LinkShareModal from "../components/LinkShareModal";

const PublicFileView = () => {
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [shareModal, setShareModal] = useState({ isOpen: false, link: "" });
  const { getToken } = useAuth();
  const { fileId } = useParams();

  useEffect(() => {
    const getFile = async () => {
      setIsLoading(true);
      try {
        const res = await axios.get(apiEndpoints.PUBLIC_FILE_VIEW(fileId));
        setFile(res.data);
        setError(null);
      } catch (err) {
        console.log("Error fetching file: ", err);
        setError(
          "Could not retrieve file. The link may be invalid or the file may have been removed."
        );
      } finally {
        setIsLoading(false);
      }
    };
    getFile();
  }, [fileId, getToken]);

  const handleDownload = async () => {
    try {
      const response = await axios.get(apiEndpoints.DOWNLOAD_FILE(fileId), {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", file.fileName || "download");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      alert("Sorry, the file could not be downloaded.");
    }
  };

  const openShareModal = () => {
    setShareModal({ isOpen: true, link: window.location.href });
  };

  const closeShareModal = () => {
    setShareModal({ isOpen: false, link: "" });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <p className="text-gray-600">Loading file...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="text-center p-8 bg-white rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-red-600">Error</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  if (!file) return null;

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="p-4 border-b bg-white shadow-sm">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Share2 className="text-blue-600" />
            <span className="font-bold text-xl text-gray-800">CloudShare</span>
          </div>
          <button
            onClick={openShareModal}
            className="flex items-center cursor-pointer gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition"
          >
            <Copy size={18} />
            Share Link
          </button>
        </div>
      </header>

      {/* File Preview Section */}
      <main className="container mx-auto px-4 py-12 flex justify-center">
        <div className="bg-white shadow-lg rounded-xl p-6 max-w-lg w-full text-center">
          {/* File icon */}
          <FileIcon className="w-12 h-12 text-pink-500 mx-auto mb-4" />

          {/* File name */}
          <h1 className="text-xl font-semibold text-gray-800 mb-2">
            {file.name}
          </h1>

          {/* File details */}
          <div className="text-sm text-gray-500 flex flex-col gap-1 mb-4">
            <span>Size: {(file.size / 1024).toFixed(2)} KB</span>
            <span className="flex items-center justify-center gap-1">
              <Calendar size={14} /> Uploaded:{" "}
              {new Date(file.uploadedAt).toLocaleString()}
            </span>
          </div>

          {/* Preview (if image) */}
          {file.mimeType?.startsWith("image/") && (
            <img
              src={file.fileUrl}
              alt="Preview"
              className="w-full h-auto rounded-lg shadow mb-4"
            />
          )}

          {/* Actions */}
          <div className="flex justify-center">
            <button
              onClick={handleDownload}
              className="flex items-center cursor-pointer gap-2 px-6 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition"
            >
              <Download size={18} /> Download
            </button>
          </div>
        </div>
      </main>

      {/* Share modal */}
      <LinkShareModal
        isOpen={shareModal.isOpen}
        onClose={closeShareModal}
        link={shareModal.link}
        title="Share File"
      />
    </div>
  );
};

export default PublicFileView;
