import { useState } from 'react'
import './App.css'
import Button from './component/Button'
import SignupPage from './pages/SignupPage'
import SearchPage from './pages/findProduct'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
     {/* <Button name="sign in"/>
     <SignupPage /> */}
     <SearchPage />
    </>
  )
}

export default App
