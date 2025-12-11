import './App.css'
import './Mobile.css'
import './Tablet.css'
import './Desktop.css'
import Header from'./Header'
import Home from'./components/Home'
import {Routes,Route} from 'react-router-dom'
import Errorpage from './components/Errorpage'

function App() {

  return (
     <>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Home />
            </>
          }
        />
        <Route path="*" element={<Errorpage />} />
      </Routes>
    </>
  )
}

export default App
