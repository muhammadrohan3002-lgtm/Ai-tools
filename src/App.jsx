
import './App.css'
import Banner from './Component/Navber/Banner/Banner'
import Footer from './Component/Navber/Footer/Footer'
import Model from './Component/Navber/model/Model'
import NavBar from './Component/Navber/Navber'

const getmodels= async ()=>{
  const res= await fetch("/Model.json")
  return res.json()
}
const modelpromise=getmodels()

function App() {


  return (
    <>
   <NavBar/>
   <Banner/>
   <Model modelpromise={modelpromise}/>
   <Footer/>
    </>
  )
}

export default App
