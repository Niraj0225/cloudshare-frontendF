// src/components/RecentFiles.jsx
import { File, Calendar } from "lucide-react";

const RecentFiles = ({ files }) => {
  if (!files || files.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center text-gray-500">
        No recent files found.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold mb-4">Recent Files</h2>
      <ul className="divide-y divide-gray-200">
        {files.map((file, index) => (
          <li
            key={file._id || index}
            className="py-3 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <File className="text-pink-500 w-5 h-5" />
              <div>
                <p className="text-gray-800 font-medium">{file.name}</p>
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  {new Date(file.uploadedAt).toLocaleString()}
                </div>
              </div>
            </div>

        
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentFiles;
