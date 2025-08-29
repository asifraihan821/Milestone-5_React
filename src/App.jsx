import './App.css'
import FirstComponent from './components/FirstComponent';
import List from './components/List';

function App() {
  const fruits = ['apple', 'Banana', 'Orange', 'grapes', 'Mango','PineApple'];
  const city = ['india','bangladesh','srilanka','newZealand']
  return (
    <>
     <FirstComponent></FirstComponent>
     <List items={fruits} heading = 'Fruits'></List>
     <List items={city} heading = 'Cities'></List>
    </>
  )
}

export default App
