
import Footer from "./Components/Footer/Footer";
import Header from "./Components/Header/Header";
import Section from "./Components/Section/Section";

import { memo } from 'react'

const App = memo(() => {
  return (
    <>
      <Header />
      <Section />
      <Footer />
    </>
  )
})

export default App