import './StylesGlobals/reset.css'
import './StylesGlobals/root.css'
import './StylesGlobals/assets.css'
import Register from './Pages/Register/Register'
import Alert from './components/Alert'
import checkUserRequisition from './Requisitions/checkUser'
import { useState, useEffect } from 'react'
function App() {
  const [errorMessage, setErrorMessage] = useState('')
  const [checkUser, setCheckUser] = useState(false)


  useEffect(() => {
    checkUserRequisition({ setCheckUser, setErrorMessage })

  }, [])
  return (
    <>
      <Alert message={errorMessage} setMessage={setErrorMessage} />
      <section className={`${checkUser ? 'hidden' : 'flex'}`}>
        <Register setCheckUser={setCheckUser} setErrorMessage={setErrorMessage} />
      </section>
      <main className={`${checkUser ? 'flex' : 'hidden'}`}></main>
    </>
  )
}

export default App
