import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { Dashboard } from './pages/Dashboard'
import { Editor } from './pages/Editor'
import { Analytics } from './pages/Analytics'
import { Templates } from './pages/Templates'
import { Settings } from './pages/Settings'
import { Landing } from './pages/Landing'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={
          <AppShell>
            <Dashboard />
          </AppShell>
        } />
        <Route path="/editor/:projectId?" element={
          <AppShell>
            <Editor />
          </AppShell>
        } />
        <Route path="/analytics" element={
          <AppShell>
            <Analytics />
          </AppShell>
        } />
        <Route path="/templates" element={
          <AppShell>
            <Templates />
          </AppShell>
        } />
        <Route path="/settings" element={
          <AppShell>
            <Settings />
          </AppShell>
        } />
      </Routes>
    </Router>
  )
}

export default App