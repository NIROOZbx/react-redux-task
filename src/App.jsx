
import {useSelector,useDispatch} from 'react-redux'

function App() {
  
  const selector=useSelector((state)  =>state)
  const dispatch=useDispatch()
  console.log(selector);

  

  return (
    <>
    
    <div style={{display:"flex",gap:"10px",alignItems:"center"}}> 
      <button onClick={()=>dispatch({type:'INCREASE'})}>+</button>
      <p>{selector}</p>
      <button onClick={()=>dispatch({type:'DECREASE'})}>-</button>
      </div>
      
    </>
  )
}

export default App
