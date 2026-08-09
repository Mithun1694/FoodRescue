import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { DonationProvider } from './context/DonationContext'
import { AuthProvider } from './context/AuthContext'
import Landing from './pages/Landing'
import ChooseRole from './pages/ChooseRole'
import DonorDashboard from './pages/donor/Dashboard'
import CreateDonation from './pages/donor/CreateDonation'
import AIAnalysis from './pages/donor/AIAnalysis'
import DonationsList from './pages/donor/DonationsList'
import PickupRequests from './pages/donor/PickupRequests'
import Profile from './pages/donor/Profile'
import NearbyDonations from './pages/receiver/NearbyDonations'
import PickupDetail from './pages/receiver/PickupDetail'
import Impact from './pages/Impact'
import Login from './pages/Auth/Login'
import Signup from './pages/Auth/Signup'
import PrivateRoute from './components/PrivateRoute'

export default function App() {
  return (
    <AuthProvider>
      <DonationProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/role" element={<ChooseRole />} />

            <Route path="/donor" element={<PrivateRoute><DonorDashboard /></PrivateRoute>} />
            <Route path="/donor/create" element={<PrivateRoute><CreateDonation /></PrivateRoute>} />
            <Route path="/donor/analyze" element={<PrivateRoute><AIAnalysis /></PrivateRoute>} />
            <Route path="/donor/donations" element={<PrivateRoute><DonationsList /></PrivateRoute>} />
            <Route path="/donor/pickups" element={<PrivateRoute><PickupRequests /></PrivateRoute>} />
            <Route path="/donor/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />

            <Route path="/receiver" element={<PrivateRoute><NearbyDonations /></PrivateRoute>} />
            <Route path="/receiver/:id" element={<PrivateRoute><PickupDetail /></PrivateRoute>} />

            <Route path="/impact" element={<Impact />} />
          </Routes>
        </BrowserRouter>
      </DonationProvider>
    </AuthProvider>
  )
}
