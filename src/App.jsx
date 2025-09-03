import { Route, Routes } from 'react-router-dom';
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './component/Home';
import Login from './component/Login';
import TodoPage from './component/TodoPage';
function App() {

  return (
    <>
      <div>
      <Routes>
        <Route path='/' element={<Home/>}>
        <Route index element={<TodoPage/>} /> 
        <Route path='/login' element={<Login/>}/>
        </Route>
      </Routes>
    </div>
    </>
  )
}

export default App
