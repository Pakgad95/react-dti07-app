import React from 'react'
import { BrowserRouter,Route,Routes, } from 'react-router-dom'
import Dti01 from './page/Dtipage01.jsx'
import Dti02 from './page/Dtipage02.jsx'
import Notfound from './page/Notfound.jsx'

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/dti-page-01' element={<Dti01/>} />
          <Route path='/dti-page-02' element={<Dti02/>} />
          <Route path='*' element={<Notfound/>} />
        </Routes>
      </BrowserRouter>
    
    </>
  )
}
