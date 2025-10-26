
import './App.css'
import themecontext from './compnents/context'
import Navbar from './compnents/Navbar'
import Box from './compnents/Box'

function App() {
  return (
    <>
      <themecontext.Provider value="green">
        <Navbar />
        <themecontext.Provider value="yellow">
          <Box />
        </themecontext.Provider>
      </themecontext.Provider>
    </>
  )
}

export default App
