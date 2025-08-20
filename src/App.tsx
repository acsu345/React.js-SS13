
import './App.css'
import Exercise01 from './components/Exercise01'
import Exercise02 from './components/Exercise02'
import Exercise03 from './components/Exercise03'
import ParentComponent from './components/Exercise04/ParentComponent'
import Parent_Comp from './components/Exercise05/Parent_Comp'
import ListPost from './components/Exercise06/ListPost'
import Exercise07 from './components/Exercise07'

function App() {
  

  return (
    <>
    <div>
      <Exercise01/>
    </div>
    <div>
      <Exercise02/>
    </div>
    <div>
      <Exercise03/>
    </div>
    <div>
      <ParentComponent/>
    </div>
    <div>
      <Parent_Comp/>
    </div>
    <div>
      <ListPost/>
    </div>
    <div>
      <Exercise07/>
    </div>
    </>
    
  )
}

export default App
