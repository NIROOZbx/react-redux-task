
import { useEffect } from 'react';
import {useSelector,useDispatch} from 'react-redux'
import { fetchUserData } from './fetchUser';

function App() {
  
  const {status,success,error}=useSelector((state)=>state)
  const dispatch=useDispatch()
  


  useEffect(()=>{
    dispatch(fetchUserData())
  },[])

  return (
    <>
    
    {/* <div style={{display:"flex",gap:"10px",alignItems:"center"}}> 
      <button onClick={()=>dispatch({type:'INCREASE'})}>+</button>
      <p>{selector}</p>
      <button onClick={()=>dispatch({type:'DECREASE'})}>-</button>
      </div> */}

     <div>
      {status==='loading'&&<p>Loading....</p>}
      {status==='success'&&<ul>{success.map(user=><li key={user.name}>{user.name}</li>)}</ul>}
      {status==='error'&&<p>{error}</p>}

     </div>
      
    </>
  )
}

export default App
