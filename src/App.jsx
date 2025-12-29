import React from 'react'
import Page from './component/section/page'
import Header from './component/section/Header'
import Nav from './component/section/Nav'
import Hero from './component/section/Hero'
import Review from './component/section/Review'
import Main from './component/section/Main'
import Logos from './component/section/Logos'
import Features from './component/section/Features'

const App = () => {
  return (
    <div>
      <Page>
        <Header>
          <Nav/>
          <Hero/>
          <Review/>
        </Header>
        <Main>
          <Logos/>
          <Features/>
        </Main>
      </Page>
    </div>
  )
}

export default App