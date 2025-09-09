
const initialState={
    status:"idle",
    success:[],
    error:false,
    
}

export function userReducer(state=initialState,action) {
    
    
    switch(action.type) {
        case 'LOADING':
            return {...state,status:"loading"}
        case 'USER_DATA':
            return {...state,success:action.payload,status:"success"}
        case 'ERROR':
            return {...state,error:action.payload,status:"error"}
        default:
            return state
    }
}