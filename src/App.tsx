
import './StylesGlobals/reset.css'
import './StylesGlobals/root.css'
import './StylesGlobals/assets.css'

import Register from './Pages/Register/Register'
import Alert from './components/Alert'
import checkUserRequisition from './Requisitions/checkUser'
import SearchProfile from './Pages/SearchProfile/SearchProfile'
import Chat from './Pages/Chat/Chat'

import OneSignal from 'react-onesignal';
import { useState, useEffect, useRef } from 'react'
import getUserRequisition from './Requisitions/getUser'
import Navbar from './Pages/Navbar/Navbar'
import Home from './Pages/Home/Home'

interface User {
  id: string
  name: string
  image_url: string | null
}

function App() {
  const [errorMessage, setErrorMessage] = useState('')
  const [checkUser, setCheckUser] = useState(false)
  const [section, setSection] = useState('app')
  const oneSignalInitialized = useRef(false);

  useEffect(() => {
    if (oneSignalInitialized.current) return;
    oneSignalInitialized.current = true;

    OneSignal.init({
      appId: import.meta.env.VITE_ID_ONESIGNAL,
      safari_web_id: import.meta.env.VITE_SAFARI_WEB_ID_ONESIGNAL,
      allowLocalhostAsSecureOrigin: true,
    });
  }, []);
  const [userInfo, setUserInfo] = useState<User | null>(null)

  const [selectedUser, setSelectedUser] = useState<{
    id: string
    name: string
    image_url: string | null
  } | null>(null)

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    checkUserRequisition({ setCheckUser, setErrorMessage })
  }, [])

  useEffect(() => {
    if (!checkUser) return

    setSection('home')
    getUserRequisition({ setUserInfo, setErrorMessage })
  }, [checkUser])
  useEffect(() => {
    if (!userInfo?.id) return

    OneSignal.login(`safeping_user_${userInfo.id}`)
  }, [userInfo?.id])
  
  return (
    <>

      <Alert message={errorMessage} setMessage={setErrorMessage} />

      <section className={`${checkUser ? 'hidden' : 'flex'} pt-0!`}>
        <Register
          setCheckUser={setCheckUser}
          setErrorMessage={setErrorMessage}
        />
      </section>

      <main className={`${checkUser ? 'flex' : 'hidden'}`}>
        {section !== 'none' && (
          <button
            type="button"
            onClick={() => setTheme(current => current === 'dark' ? 'light' : 'dark')}
            className="fixed bottom-5 right-5 z-[999] flex size-12 items-center justify-center rounded-full border border-border bg-background text-xl text-foreground shadow-lg transition hover:scale-110"
            aria-label="Alternar tema"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        )}
        <SearchProfile
          setErrorMessage={setErrorMessage}
          setSelectedUser={setSelectedUser}
          section={section}
          setSection={setSection}
        />

        {userInfo?.id && selectedUser && (
          <Chat
            section={section}
            userInfo={userInfo}
            selectedUser={selectedUser}
            setSection={setSection}
            setErrorMessage={setErrorMessage}
          />
        )}

        <Navbar section={section} setSection={setSection} userInfo={userInfo} />

        <Home
          section={section}
          userInfo={userInfo}
          setSection={setSection}
          setErrorMessage={setErrorMessage}
        />
      </main>
    </>
  )
}

export default App