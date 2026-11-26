import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './AuthContext'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import HomePage from './pages/HomePage'
import ItemsPage from './pages/ItemsPage'
import ItemDetailsPage from './pages/ItemDetailsPage'
import AboutPage from './pages/AboutPage'
import ContactsPage from './pages/ContactsPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import NotFound from './pages/NotFound'
import CabinetLayout from './pages/cabinet/CabinetLayout'
import CabinetHome from './pages/cabinet/CabinetHome'
import MyItems from './pages/cabinet/MyItems'
import CreateItem from './pages/cabinet/CreateItem'
import EditItem from './pages/cabinet/EditItem'
import Profile from './pages/cabinet/Profile'
import ChangePassword from './pages/cabinet/ChangePassword'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="items" element={<ItemsPage />} />
            <Route path="items/:id" element={<ItemDetailsPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contacts" element={<ContactsPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            
            <Route path="cabinet" element={<ProtectedRoute />}>
              <Route element={<CabinetLayout />}>
                <Route index element={<CabinetHome />} />
                <Route path="items" element={<MyItems />} />
                <Route path="items/create" element={<CreateItem />} />
                <Route path="items/edit/:id" element={<EditItem />} />
                <Route path="profile" element={<Profile />} />
                <Route path="change-password" element={<ChangePassword />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}