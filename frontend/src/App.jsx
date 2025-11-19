import React from "react";
import { useState } from 'react'

import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SessionPage from "./pages/SessionPage";
import ReportPage from "./pages/ReportPage";
function App() {
  const [count, setCount] = useState(0)

  return (
   <>
     <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/session" element={<SessionPage />} />
      <Route path="/report/:id" element={<ReportPage />} />
    </Routes>
   </>
  )
}

export default App
