import React from 'react'
import {BrowserRouter, Route, Routes} from "react-router-dom"
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Upload from './pages/Upload'
import MyFiles from './pages/MyFiles'
import Subscription from './pages/Subscription'
import Transcation from './pages/Transcation'
import {SignedIn, SignedOut, RedirectToSignIn} from "@clerk/clerk-react";
import { Toaster } from 'react-hot-toast';  
import { UserCreditsProvider } from './context/UserCreditsContext'
import PublicFileView from './pages/PublicFileView'


const App = () => {
  return (
    <UserCreditsProvider>
    <BrowserRouter>
    <Toaster position="top-center" />
      <Routes>
        <Route path="/" element={<Landing/>}/>
        <Route path="/dashboard" element={
          <>
          <SignedIn><Dashboard/></SignedIn>
          <SignedOut><RedirectToSignIn/></SignedOut>
          </>
        }/>
        <Route path="/upload" element={ <>
          <SignedIn><Upload/></SignedIn>
          <SignedOut><RedirectToSignIn/></SignedOut>
          </>}/>
        <Route path="/my-files" element={ <>
          <SignedIn><MyFiles/></SignedIn>
          <SignedOut><RedirectToSignIn/></SignedOut>
          </>}/>
        <Route path="/subscription" element={ <>
          <SignedIn><Subscription/></SignedIn>
          <SignedOut><RedirectToSignIn/></SignedOut>
          </>}/>
        <Route path="/transcation" element={ <>
          <SignedIn><Transcation/></SignedIn>
          <SignedOut><RedirectToSignIn/></SignedOut>
          </>}/>
          <Route path="file/:fileId" element={
            <>
             <PublicFileView/>
            </>
          }/>
          <Route path="/*" element={<RedirectToSignIn/>}/>
      </Routes>
    </BrowserRouter>

    </UserCreditsProvider>
  )
}

export default App
