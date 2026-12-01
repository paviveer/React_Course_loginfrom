import React from 'react'
import { useState } from 'react'

const Login=({handleCreate})=>{

        const[name2,setname2]=useState("")
        const[password2,setpassword2]=useState("")
    
        const[message2,setmessage2]=useState("")
        const[error2,seterror2]=useState("")

        function handleLogin(e){
            e.preventDefault()
            if (!name2 || !password2){
            seterror2("please enter ur name and password")
            setmessage2("")
            return
        }

        const name3=localStorage.getItem("username")
        const password3=localStorage.getItem("userpassword")


        if (name2==name3 && password2==password3){
            setmessage2("login successfully")
            seterror2("")
            setname2("")
            setpassword2("")

        }
        else{
            seterror2("invalid username & password")
            setmessage2("")
        }



        }

        return(
            <div>
                <h2>Login form</h2>
                <form onSubmit={handleLogin}>
                    <input 
                    type='text'
                    placeholder='enter ur name'
                    value={name2}
                    onChange={(j) => setname2(j.target.value)} />

                     <input 
                    type='password'
                    placeholder='enter ur password'
                    value={password2}
                    onChange={(j) => setpassword2(j.target.value)} />

                    <button type='submit'> login</button>
                </form>


                <h3 style={{color:'red'}}>{error2}</h3>
                <h3 style ={{color:'green'}}>{message2}</h3>

                <button onClick={handleCreate}>go to register page</button>
            </div>
        )



}

export default Login