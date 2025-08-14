import { useRef } from "react";
import { X, Upload, File } from "lucide-react";

const DashboardUpload = ({
  files,
  onFileChange,
  onUpload,
  uploading,
  onRemoveFile,
  remainingUploads,
}) => {
  const fileInputRef = useRef(null);

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">Upload Files</h2>
      <p className="text-gray-500 mb-4">
        You can upload up to <span className="font-medium">{remainingUploads}</span> more files.
      </p>

      {/* File Input */}
      <div
        className="border-2 border-dashed border-pink-300 rounded-lg p-6 text-center cursor-pointer hover:border-pink-500 transition"
        onClick={() => fileInputRef.current.click()}
      >
        <Upload className="mx-auto mb-2 text-pink-500" size={32} />
        <p className="text-gray-600">
          Click or drag files here to upload
        </p>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="hidden"
          onChange={onFileChange}
        />
      </div>

      {/* Selected Files List */}
      {files.length > 0 && (
        <div className="mt-4">
          <h3 className="text-sm font-medium mb-2">Selected Files:</h3>
          <ul className="space-y-2">
            {files.map((file, index) => (
              <li
                key={index}
                className="flex items-center justify-between bg-gray-50 p-2 rounded-lg"
              >
                <div className="flex items-center gap-2">
                  <File size={18} className="text-gray-500" />
                  <span className="text-sm text-gray-700">{file.name}</span>
                </div>
                <button
                  onClick={() => onRemoveFile(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X size={16} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Upload Button */}
      <button
        onClick={onUpload}
        disabled={uploading || files.length === 0}
        className={`w-full mt-4 px-4 py-2 rounded-lg text-white font-medium ${
          uploading
            ? "bg-pink-300 cursor-not-allowed"
            : "bg-pink-500 hover:bg-pink-600"
        }`}
      >
        {uploading ? "Uploading..." : "Upload Files"}
      </button>
    </div>
  );
};

export default DashboardUpload;
