import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Wishlist from './pages/Wishlist.jsx'
import About from './pages/About.jsx'
import Beliefs from './pages/Beliefs.jsx'
import Guidelines from './pages/Guidelines.jsx'
import SensorStatus from './pages/SensorStatus.jsx'
import AiUkraine from './pages/AiUkraine.jsx'
import App6Proposals from './pages/App6Proposals.jsx'
import ThankYou from './pages/ThankYou.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/about" element={<About />} />
        <Route path="/beliefs" element={<Beliefs />} />
        <Route path="/guidelines" element={<Guidelines />} />
        <Route path="/sensor-online-status" element={<SensorStatus />} />
        <Route path="/ai-ukraine" element={<AiUkraine />} />
        <Route path="/app6-proposals" element={<App6Proposals />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
