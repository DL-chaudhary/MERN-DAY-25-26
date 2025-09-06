
 import Navbar from './Navbar'
import Card from './Card'

function Home() {

  return (
    <>
       <Navbar/>   
    <div>it home page</div>
    <div className="flex flex-wrap gap-8">
    <Card text="haha"/>
     <Card text="hehe"/>
        <Card text="hihi"/>
           <Card text="huhu"/>
     </div>
    </>
    
  )
}

export default Home