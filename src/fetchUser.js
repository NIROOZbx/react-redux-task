import axios from 'axios'

export function fetchUserData() {

    
    return async function(dispatch,state){ 
        dispatch({type:"LOADING"})
        try { 

        let {data:res}=await axios.get('https://jsonplaceholder.typicode.com/users')
        
        
        
        dispatch({type:'USER_DATA',payload:res})
         }catch(e){
                dispatch({type:"ERROR",payload:"An error has occured"})
         }

    }
}