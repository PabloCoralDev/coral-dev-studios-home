import { Navigate, Route, Routes } from 'react-router-dom'
import Altus from './pages/Altus'
import AltusPrivacy from './pages/AltusPrivacy'
import AltusSupport from './pages/AltusSupport'
import AltusTerms from './pages/AltusTerms'
import Landing from './pages/Landing'
import Level from './pages/Level'
import Privacy from './pages/Privacy'
import Support from './pages/Support'
import Terms from './pages/Terms'
import TestBoard from './pages/TestBoard'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/level" element={<Level />} />
      <Route path="/level/privacy" element={<Privacy />} />
      <Route path="/level/terms" element={<Terms />} />
      <Route path="/level/support" element={<Support />} />
      <Route path="/altus" element={<Altus />} />
      <Route path="/altus/privacy" element={<AltusPrivacy />} />
      <Route path="/altus/terms" element={<AltusTerms />} />
      <Route path="/altus/support" element={<AltusSupport />} />
      <Route path="/testboard" element={<TestBoard />} />
      {/* Level's paywall currently links to these top-level paths directly -
          redirect so those links keep working without needing an app rebuild */}
      <Route path="/privacy" element={<Navigate to="/level/privacy" replace />} />
      <Route path="/terms" element={<Navigate to="/level/terms" replace />} />
    </Routes>
  )
}

export default App
