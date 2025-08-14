import React, { useEffect, useState } from "react";
import DashboardLayout from "../layout/DashboardLayout";
import { Grid, List,File, Globe, Lock, Copy, Download, Trash2, Eye, Image, Video, Music, FileText, FileIcon } from "lucide-react";
import { useAuth } from "@clerk/clerk-react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import FileCard from "../components/FileCard";
import { apiEndpoints } from "../util/apiEndPoint";
import ConfirmationDialog from "../components/ConfirmationDialog";
import LinkShareModal from "../components/LinkShareModal";


//fetching  the files for login users
const MyFiles = () => {
  const [files, setFiles] = useState([]);
  const [viewNode, setViewNode] = useState("list");
  const { getToken } = useAuth();
  const navigate=useNavigate();
  const [deleteConfirmation, setDeleteConfirmation] = useState({
    isOpen:false,
    filedId:null
  })

  const [shareModal, setShareModal] = useState({
    isOpen:false,
    fileId:null,
    link:""
  })

  const fetchFiles = async () => {
    try {
      const token = await getToken();
      console.log("jwt token", token);
      const response = await axios.get(
        apiEndpoints.FETCH_FILES,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.status === 200) {
         console.log(response.data)
        setFiles(response.data);
      }
    } catch (error) {
      console.error("Error fetching the files from server: ", error);
      toast.error("Error fetching the files from server: ", error.message);
    }
  };

  //toggles the public/private status of a file
  const toggletoPublic=async(fileToUpdated)=>{
    try {
     const token=await getToken();
      await axios.patch(apiEndpoints.TOGGLE_FILE(fileToUpdated.id), {},  
        { headers: { Authorization: `Bearer ${token}` } });

        setFiles(files.map((file)=> file.id ===fileToUpdated.id ? {...file, isPublic: !file.isPublic}:file))
    } catch (error) {
       console.error("Error toggling file status:", error);
       toast.error("Error toggling file status: ", error.message);
    }
  }

  //handle file download
  const handleDownload=async(file)=>{
    try {
       const token=await getToken();
      const response= await axios.get(apiEndpoints.DOWNLOAD_FILE(file.id),{ headers: { Authorization: `Bearer ${token}`}, responseType:'blob'} )
      
      //create blob url and trigger download
      const url=window.URL.createObjectURL(new Blob([response.data]))
      const link=document.createElement("a");
      link.href=url;
      link.setAttribute("download", file.name);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    }
     catch (error) {
      console.error("Download failed:", error);
      toast.error("Error Downloading file: ", error.message);
    }
  }

  // confirm delete file function 
  const closeDeleteConfirmation=()=>{
    setDeleteConfirmation({
      isOpen:false,
      filedId:null
    })
  }

  //opens to delete confiramtion model
 const openDeleteConfirmation=(filedId)=>{
  setDeleteConfirmation({
    isOpen:true,
    filedId
  })
 }

 //opens the share link model
 const openShareModal=(fileId)=>{
  const link=`${window.location.origin}/file/${fileId}`;
  setShareModal({
   isOpen:true,
    fileId,
    link,
  })
 }

 //close the share model
 const closeShareModel=()=>{
 setShareModal({
  isOpen:false,
    fileId:null,
    link:""
  })
 }

  //handling delete file 
  const handleDelete=async()=>{
   const fileId= deleteConfirmation.filedId;
   if(!fileId) return;
         
   try {
    const token=await getToken();
   const response= await axios.delete(apiEndpoints.DELETE_FILE(fileId), { headers: { Authorization: `Bearer ${token}` }});
    if(response.status=== 204){
      setFiles(files.filter((file)=> file.id !== fileId));
      closeDeleteConfirmation();
    }else{
      toast.error("Error deleting file: ");
    }

   } catch (error) {
     console.error("Error deleting file:", error);
     toast.error("Error deleting file: ", error.message);
   }
  }



  useEffect(() => {
    fetchFiles();
  }, [getToken]);

     const getFileIcon=(file)=>{
        const extension=file.name.split().pop().toLowerCase(); 
        console.log(extension);
        if(['jpg','jpeg', 'png','gif','svg','webp'].includes(extension)){
            return <Image size={24} className='text-pink-500'/>
        }
        if(['mp4','webm', 'mov','avi','mkv'].includes(extension)){
            return <Video size={24} className='text-blue-500'/>
        }
        if(['mp3','wav', 'ogg','flac','m4a'].includes(extension)){
            return <Music size={24} className='text-green-500'/>
        }
        if(['pdf','doc', 'docx','txt','rtf'].includes(extension)){
            return <FileText size={24} className='text-amber-500'/>
        }
        return <FileIcon size={24} className='text-pink-500'/>
    }
    
  return (
    <DashboardLayout activeMenu="My Files">
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">My Files {files.length}</h2>
          <div className="flex items-center gap-3">
            <List
              onClick={() => setViewNode("list")}
              size={24}
              className={`cursor-pointer transition-colors ${
                viewNode === "list"
                  ? "text-blue-600"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            />
            <Grid
              onClick={() => setViewNode("grid")}
              size={24}
              className={`cursor-pointer transition-colors ${
                viewNode === "grid"
                  ? "text-blue-600"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            />
          </div>
        </div>
        {files.length === 0 ? (
          <div className="bg-gray-100 rounded-lg shadow p-12 flex flex-col items-center justify-center">
            <File
            size={16}
            className="text-pink-300 mb-4"
            />
            <h3 className="text-xl font-medium text-gray-700 mb-2">
              No files uploaded yet
            </h3>
            <p className="text-gray-500 text-center max-w-md mb-6">
              Start uploading files to see them listed here. you can upload 
              document, images, and other files to share and manage them securely.
            </p>
            <button onClick={()=>navigate("/upload")} className="px-4 py-2 cursor-pointer bg-pink-500 text-white rounded-md hover:bg-pink-600 transition-colors">
              Go to uplaod
            </button>
          </div>
        ): viewNode=== "grid" ? (
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {
              files.map((file)=>(
                <FileCard key={file.id} file={file}
                onDelete={openDeleteConfirmation}
                onTogglePublic={toggletoPublic}
                onDownload={handleDownload}
                openShareLink={openShareModal}
                />
              ))
            }
          </div>


        ): (
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="min-w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sx font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-sx font-medium text-gray-500 uppercase tracking-wider">Size</th>
                  <th className="px-6 py-3 text-left text-sx font-medium text-gray-500 uppercase tracking-wider">Uploaded</th>
                  <th className="px-6 py-3 text-left text-sx font-medium text-gray-500 uppercase tracking-wider">Sharing</th>
                  <th className="px-6 py-3 text-left text-sx font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {files.map((file)=>(
                  <tr key={file.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">
                        <div className="flex items-center gap-2">
                           {getFileIcon(file)}
                        
                          {file.name}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {(file.size/1024).toFixed(1)} KB
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {new Date(file.uploadedAt).toLocaleDateString()} 
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        <div className="flex items-center gap-4">
                          <button onClick={()=>toggletoPublic(file)}
                          className="flex items-center gap-2 cursor-pointer hover:underline group">
                            {file.isPublic ? (
                              <>
                              <Globe size={16} className="text-green-500"/>
                              <span className="group-hover:underline">
                                  Public
                              </span>
                              </>
                            ):(
                              <>
                               <Lock size={16} className="text-gray-500"/>
                               <span className="group-hover:underlines">
                                  Private
                              </span>
                              </>
                            )}
                          </button>
                          {
                            file.isPublic && (
                              <button 
                              onClick={()=> openShareModal(file.id)}
                              className="flex items-center gap-2 cursor-pointer text-blue-600">
                                <Copy size={16} />
                                <span className="group-hover:underlines">
                                  Share Link
                              </span>
                              </button>
                            )
                          }
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="grid grid-cols-3 gap-4">
                          <div className="flex justify-center">
                            <button onClick={()=>handleDownload(file)}
                            title="download" 
                             className="text-gray-500 cursor-pointer hover:text-blue-600">
                              <Download size={18}/>
                            </button>
                          </div>
                          <div className="flex justify-center">
                            <button onClick={()=>openDeleteConfirmation(file.id)}
                             title="Delete" className="text-gray-500 cursor-pointer hover:text-red-500">
                              <Trash2 size={18}/>
                            </button>
                          </div>
                          <div className="flex justify-center">
                            {file.isPublic ? (
                              <a href={`/file/${file.id}`} title="View File" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-blue-600"> 
                                <Eye size={18}/>
                              </a>
                            ):(
                              <span className="w-[18px]">

                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {/* deleting file confirmation  */}
        <ConfirmationDialog
        isOpen={deleteConfirmation.isOpen}
        onClose={closeDeleteConfirmation}
        title="Delete File"
        message="Are you sure want to delete this file? This action cannot be revoke."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDelete}
        confirmationOnButtonClass="bg-red-600 hover:bg-red-700"
        />
        <LinkShareModal
        isOpen={shareModal.isOpen}
        onClose={closeShareModel}
        link={shareModal.link}
        title="Share File"
        />
      </div>
    </DashboardLayout>
  );
};

export default MyFiles;
