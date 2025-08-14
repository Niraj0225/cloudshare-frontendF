import React from "react";
import { X, Upload as UploadIcon } from "lucide-react";

const UploadBox = ({
  files,
  onFileChange,
  onUpload,
  uploading,
  onRemoveFile,
  remainingCredits,
  isUploadDisabled,
}) => {
  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col gap-6 bg-white shadow-sm">
      
      {/* File Input */}
      <div className="flex flex-col items-center gap-2">
        <label className="cursor-pointer flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-400 rounded-lg hover:bg-gray-50 transition">
          <input
            type="file"
            multiple
            className="hidden"
            onChange={onFileChange}
          />
          <UploadIcon size={32} className="text-gray-500" />
          <span className="text-gray-600 mt-2">Click or drag files to upload</span>
        </label>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Selected Files:</h3>
          <ul className="divide-y divide-gray-200">
            {files.map((file, index) => (
              <li
                key={index}
                className="flex items-center justify-between py-2"
              >
                <span className="text-gray-800 text-sm truncate w-3/4">
                  {file.name}
                </span>
                <button
                  type="button"
                  onClick={() => onRemoveFile(index)}
                  className="text-red-500 hover:text-red-700"
                  title="Remove file"
                >
                  <X size={18} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Credits Info */}
      <div className="text-sm text-gray-600">
        Remaining Credits:{" "}
        <span className="font-semibold text-gray-800">{remainingCredits}</span>
      </div>

      {/* Upload Button */}
      <div>
        <button
          onClick={onUpload}
          disabled={isUploadDisabled || uploading}
          className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-md text-white font-medium transition 
            ${isUploadDisabled || uploading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
            }`}
        >
          {uploading ? (
            <>
              <svg
                className="animate-spin h-5 w-5 text-white"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                ></path>
              </svg>
              Uploading...
            </>
          ) : (
            <>
              <UploadIcon size={18} />
              Upload Files
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default UploadBox;
