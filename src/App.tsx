import './StylesGlobals/reset.css'
import './StylesGlobals/root.css'
import './StylesGlobals/assets.css'
import Register from './Pages/Register/Register'
import Alert from './components/Alert'
import checkUserRequisition from './Requisitions/checkUser'
import SearchProfile from './Pages/SearchProfile/SearchProfile'
import Chat from './Pages/Chat/Chat'
import { useState, useEffect } from 'react'
import getUserRequisition from './Requisitions/getUser'
import Navbar from './Pages/Navbar/Navbar'
import Home from './Pages/Home/Home'
interface User {
  id: string;
  name: string;
  image_url: string | null;
}
function App() {

  const [errorMessage, setErrorMessage] = useState('')
  const [checkUser, setCheckUser] = useState(false)
  const [section, setSection] = useState('home')

  const [userInfo, setUserInfo] = useState<User | null>(null);
  const [selectedUser, setSelectedUser] = useState<{
    id: string
    name: string
    image_url: string | null
  } | null>(null)
  useEffect(() => {
    checkUserRequisition({ setCheckUser, setErrorMessage })
  }, [])
  useEffect(() => {
    if (!checkUser) return
    getUserRequisition({ setUserInfo, setErrorMessage })
  }, [checkUser])
  return (
    <>
      <Alert message={errorMessage} setMessage={setErrorMessage} />
      <section className={`${checkUser ? 'hidden' : 'flex'}`}>
        <Register setCheckUser={setCheckUser} setErrorMessage={setErrorMessage} />
      </section>
      <main className={`${checkUser ? 'flex' : 'hidden'}`}>
        <SearchProfile setErrorMessage={setErrorMessage} setSelectedUser={setSelectedUser}
          section={section} setSection={setSection} />
        {userInfo?.id && selectedUser &&
          <Chat
            section={section}
            userInfo={userInfo}
            selectedUser={selectedUser}
            setErrorMessage={setErrorMessage}
          />
        }
        <Navbar setSection={setSection} />
        <Home section={section} userInfo={userInfo} setSection={setSection} setErrorMessage={setErrorMessage} />
      </main>
    </>
  )
}

export default App
