import Form from './components/Form'
import Home from './components/Home'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/form' element={<Form />} />
        <Route path='*' element={<h1>Not ! Found</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App