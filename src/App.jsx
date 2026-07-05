import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {ThemeProvider} from'./context/Theme'
import ThemeBtn from './components/ThemeBtn'
import Card from './components/Card'

function App() {
  const [themeMode, setThemeMode] = useState("light")
  const lightTheme = () => {
    setThemeMode('light')
  }
  
  const darkTheme = () => {
    setThemeMode('dark')
  }

  useEffect(()=>{
    const ele = document.querySelector('html').classList
    ele.remove("light", "dark")
    ele.add(themeMode)
  },[themeMode])
  
  return (
    <>
      <ThemeProvider value={{themeMode, darkTheme, lightTheme}}>
        <div className="flex flex-wrap min-h-screen items-center">
          <div className="w-full">
            <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                     {/* Theme Button    */}
                     <ThemeBtn />
            </div>

            <div className="w-full max-w-sm mx-auto">
                       {/* Card */}
                      <Card />
            </div>
          </div>
        </div>
      </ThemeProvider>
    </>
  )
}

export default App
