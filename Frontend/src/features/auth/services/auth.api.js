import axios from "axios";

const api=axios.create({
    baseURL:"http://localhost:8000",
    withCredentials:true
})


export async function register({username,email,password}){

    try{
       const response=await  api.post('/api/auth/register',{
        username,email,password})

    return response.data
    }catch(err){
        console.log(err);
    }
}

export async function login({email,password}){
    try{
        const response= await api.post('/api/auth/login',{email,password})

        return response.data
    }catch(err){
        console.log(err.response?.data || err.message);
        return null; // ✅ VERY IMPORTANT
    }
}

export async function logout(){
    try{
     const response=await api.post('/api/auth/logout')
    return response.text
    }catch(err){
        console.log(err)
    }
}

export async function getme(){
    try{
        const response=await api.get('http://localhost:8000/api/auth/get-me')

        return response.text
    }catch(err){
        console.log(err)
    }
}

