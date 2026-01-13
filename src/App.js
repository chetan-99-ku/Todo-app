
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import StudentTabel from './StudentTable';
import CreateStudent from './CreateStudent';
import ViewStudent from './ViewStudent';
import EditStudent from './EditStudent';

function App() {
  return (
  <BrowserRouter>
  <Routes>
    <Route path='/' element ={<StudentTabel/>}> </Route>
    <Route path='/student/create' element ={<CreateStudent/>}> </Route>
    <Route path='/student/view' element ={<ViewStudent/>}> </Route>
    <Route path='/student/edit' element ={<EditStudent/>}> </Route>
  </Routes>
  </BrowserRouter>
  );
}

export default App;
