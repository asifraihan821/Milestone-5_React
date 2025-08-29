import './App.css'
import Button from './components/button';



function App() {
  const handleclick = () => console.log('button clicked');

  
  return (
    <>
     {/* <FirstComponent></FirstComponent>
     <List items={fruits} heading = 'Fruits'></List>
     <List items={city} heading = 'Cities'></List> */}
     <Button handleclick={handleclick} color='info' >My button</Button>
    </>
  )
}

export default App
