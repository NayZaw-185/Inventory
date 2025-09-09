import React, {useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import {useAuth}   from '../context/AuthContext.jsx'

const Login = () => {
 
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const navigate=useNavigate()
  const {login}=useAuth();
  const [error,setError]=useState(null)
  const [loading,setLoading]=useState(false)

  const handleSubmit = async (e)=>{
      e.preventDefault()
      setLoading(true)
      setError(null)
      console.log(email,password);
      try{
       
       const response= await axios.post('http://localhost:3000/api/auth/login',{
        email,password});
        console.log("jjjjjjjjj",response.data);
        if(response.data.success){
          // navigate('/admin/dashboard');
          await login(response.data.user, response.data.token);
          if(response.data.user.role ==='admin'){
            navigate('/admin-dashboard');
          }else{
            navigate('/customer-dashboard');
          }
        } else {
           alert(response.data.error);
        }
      }
      catch(err){

        if(err.response)
        {
          setError(err.response.data.message)
        }
      }
      finally{
        setLoading(false);
      }

    }

  return (
    <div className='flex justify-center items-center min-h-screen bg-[#161A2C]'>
        <div className='border shadow p-6 w-80bg-gradient-to-br backdrop:backdrop-blur-xl  transition-all duration-300  px-4 py-2 rounded hover:shadow-2xl from-blue-500/20 to-blue-500/20 border-blue-400/30 hover:shadow-indigo-200'>
            <h2 className='text-2xl font-bold mb-4 text-white text-center'>Login</h2>
            {error && (
              <div className='bg-red-500 text-white p-2 rounded mb-4'>{error}</div>
            )}
            <form onSubmit={handleSubmit}>
                  <div className='mb-4'>
                    <label className='block text-white mb-2'>Email</label>
                    <input 
                    type="text"
                    onChange={(e)=>setEmail(e.target.value)}
                    required
                    className='w-full px-3 py-2 border text-white rounded'
                    placeholder='Enter Email' 
                    
                    /> 
                </div>
                  <div className='mb-4'>
                    <label className='block text-white mb-2'>Password</label>
                    <input 
                    type="password"
                    required
                    onChange={(e)=>setPassword(e.target.value)}
                    className='w-full px-3 py-2 border text-white'
                    placeholder='Enter Password' 
                    />
                </div>
                <div className='mb-4'>
                    <button 
                    type="submit"
                    className='w-full bg-gradient-to-br backdrop:backdrop-blur-xl border transition-all duration-300  px-4  rounded hover:shadow-2xl hover:shadow-black/20 from-green-500/20 to-green-500/20 border-green-400/30 text-white py-2 mb-2'
                    >
                        {loading?"loading...":"Log In"}
                    </button>
                    <p className='text-center text-white'>
                        Don't Have An Account? <span to='/register' className='text-green-600'>Register</span>
                    </p>
                     
                </div>
            </form>

        </div>

    </div>
  )
}



export default Login