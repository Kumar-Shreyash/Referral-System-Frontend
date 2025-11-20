import './App.css'
import { Route, Routes } from 'react-router-dom'
import { LandingPage } from './components/LandingPage'
import { SignUp } from './components/Signup'
import 'react-toastify/dist/ReactToastify.css';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';


function App() {

  return (
    <>
     <Routes>
      <Route path='/' element={<LandingPage/>}/>
      <Route path='/signup' element={<SignUp/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
      </Routes>
    </>
  )
}

export default App
