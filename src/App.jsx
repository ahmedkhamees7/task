import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Submission from './pages/Submission'
import Dashboard from './pages/Dashboard'
import Approval from './pages/Approval'

export default function App(){
  return (
    <div className="app">
      <nav className="nav">
        <Link to="/">Submission</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/approval">Approval</Link>
      </nav>
      <main className="main">
        <Routes>
          <Route path="/" element={<Submission />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/approval" element={<Approval />} />
        </Routes>
      </main>
    </div>
  )
}
