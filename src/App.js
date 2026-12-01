import logo from './logo.svg';
import './App.css';
import Register from './Register';
import Login from './Login';
import { useState } from 'react';

const App=() => {
  const[fi,sec]= useState(true)

  function  handleCreate(){
    sec(!fi)
  }

  return(
    <div>
      {fi ? <Register  handleCreate={handleCreate} /> : <Login handleCreate={handleCreate} />}
    </div>
  )
}


export default App;
