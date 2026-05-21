import { AppRouter } from './router/AppRouter.jsx'
import OfflineNotice from './components/common/OfflineNotice.jsx'

export default function App() {
  return (
    <>
      <OfflineNotice />
      <AppRouter />
    </>
  )
}
