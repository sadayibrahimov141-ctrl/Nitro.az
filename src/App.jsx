import { useState } from 'react'
import './App.css'
import PageContainer from './container/PageContainer'
import Header from './components/Header'
import CarsList from './components/CarsList'
import RouterConfing from './confing/RouterConfing'
import Loading from './components/loading'

function App() {


  return (
    <div>
      <Header />
      <PageContainer>
        <Loading />
        <RouterConfing />
      </PageContainer>
      
    </div>
  )
}

export default App
