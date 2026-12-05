import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AdminLayout } from '@/layouts/AdminLayout'
import { Dashboard, Orders, Services, Fleet, Customers, Gallery, Settings } from '@/pages'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/pesanan" element={<Orders />} />
          <Route path="/layanan" element={<Services />} />
          <Route path="/armada" element={<Fleet />} />
          <Route path="/pelanggan" element={<Customers />} />
          <Route path="/galeri" element={<Gallery />} />
          <Route path="/pengaturan" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
