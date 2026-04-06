import { useEffect, useState } from 'react'
import DemoNav from './marketPulse/DemoNav.jsx'
import NewsDashboard from './marketPulse/NewsDashboard.jsx'
import StocksDashboard from './marketPulse/StocksDashboard.jsx'
import MyPage from './marketPulse/MyPage.jsx'
import LoginPage from './marketPulse/LoginPage.jsx'
import RegisterPage from './marketPulse/RegisterPage.jsx'
import './marketPulse/marketPulse.css'

export default function App() {
  const [activePage, setActivePage] = useState('news')

  useEffect(() => {
    document.body.classList.add('mp-dashboard-active')
    return () => document.body.classList.remove('mp-dashboard-active')
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [activePage])

  const go = (id) => setActivePage(id)

  return (
    <div className="market-pulse-root">
      <DemoNav activePage={activePage} onSelect={go} />

      <div id="page-news" className={`mp-page${activePage === 'news' ? ' active' : ''}`}>
        {activePage === 'news' && <NewsDashboard onNavigate={go} />}
      </div>

      <div id="page-stocks" className={`mp-page${activePage === 'stocks' ? ' active' : ''}`}>
        {activePage === 'stocks' && <StocksDashboard onNavigate={go} />}
      </div>

      <div id="page-me" className={`mp-page${activePage === 'me' ? ' active' : ''}`}>
        {activePage === 'me' && <MyPage onNavigate={go} />}
      </div>

      <div id="page-login" className={`mp-page${activePage === 'login' ? ' active' : ''}`}>
        {activePage === 'login' && <LoginPage onNavigate={go} />}
      </div>

      <div id="page-register" className={`mp-page${activePage === 'register' ? ' active' : ''}`}>
        {activePage === 'register' && <RegisterPage onNavigate={go} />}
      </div>
    </div>
  )
}
