import './App.css'
import  { useContext } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Applications from './pages/Applications'
import ApplyJob from './pages/ApplyJob'
import RecruiterLogin from './components/RecruiterLogin'
import { AppContext } from './context/AppContext'
import Dashboard from './pages/Dashboard'
import AddJob from './pages/AddJob'
import ManageJobs from './pages/ManageJobs'
import ViewApplication from './pages/ViewApplication'
import 'quill/dist/quill.snow.css'
function App() {
  const {showRecruiterLogin} = useContext(AppContext)

  return (
    <div>
      {showRecruiterLogin && <RecruiterLogin/>}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/apply-job/:id" element={<ApplyJob />} />
        <Route path='/dashboard' element={<Dashboard/>}>
          <Route index element={<AddJob/>} />
          <Route path='add-job' element={<AddJob/>}></Route>
          <Route path='manage-job' element={<ManageJobs/>}></Route>
          <Route path='view-applications' element={<ViewApplication/>}></Route>
        </Route>
      </Routes>
    </div>
  )
}

export default App
