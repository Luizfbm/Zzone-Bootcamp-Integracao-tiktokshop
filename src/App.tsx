import { useState } from 'react'
import DashboardCreators from './components/DashboardCreators'
import TikTokShopManager from './components/TikTokShopManager'
import MinhaComunidade from './components/MinhaComunidade'
import Campanhas from './components/Campanhas'
import SocialListening from './components/SocialListening'
import Trackings from './components/Trackings'
import Seeding from './components/Seeding'
import Financeiro from './components/Financeiro'
import Notificacoes from './components/Notificacoes'

type PageType = 'dashboard' | 'tiktok' | 'comunidade' | 'campanhas' | 'social' | 'trackings' | 'seeding' | 'financeiro' | 'notificacoes'

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard')

  const handleNavigate = (page: string) => {
    setCurrentPage(page as PageType)
  }

  return (
    <>
      {currentPage === 'dashboard' && <DashboardCreators onNavigate={handleNavigate} />}
      {currentPage === 'tiktok' && <TikTokShopManager onNavigate={handleNavigate} />}
      {currentPage === 'comunidade' && <MinhaComunidade onNavigate={handleNavigate} />}
      {currentPage === 'campanhas' && <Campanhas onNavigate={handleNavigate} />}
      {currentPage === 'social' && <SocialListening onNavigate={handleNavigate} />}
      {currentPage === 'trackings' && <Trackings onNavigate={handleNavigate} />}
      {currentPage === 'seeding' && <Seeding onNavigate={handleNavigate} />}
      {currentPage === 'financeiro' && <Financeiro onNavigate={handleNavigate} />}
      {currentPage === 'notificacoes' && <Notificacoes onNavigate={handleNavigate} />}
    </>
  )
}

export default App
