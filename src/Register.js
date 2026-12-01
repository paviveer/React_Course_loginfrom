import React, { useState } from 'react'

const Register=({handleCreate}) =>{
    const[name,setname]=useState("")
    const[password,setpassword]=useState("")

    const[message,setmessage]=useState("")
    const[error,seterror]=useState("")

    function handleRegister(e){
        e.preventDefault()

        if (!name || !password){
            seterror("please enter ur name and password")
            setmessage("")
            return
        }

        if (password.length>=8)
            {
            if(password.includes("#")||password.includes("!")||password.includes("@")||password.includes("$")||password.includes("*")||password.includes("_"))
                {
                if(password.includes("1")||password.includes("2")||password.includes("3")||password.includes("4")||password.includes("5")||password.includes("6")||password.includes("7")||password.includes("8")||password.includes("9"))
                    {
                    localStorage.setItem("username",name)
                    localStorage.setItem("userpassword",password)
                

                    setmessage("Register successfully")
                }
                    else{
                        seterror("password conatind number")
                    } 
            }
                else{
                    seterror("password must contains special character")
                }
            
        }
            else{
                seterror("password must contains 8 character")
            }
        

        

        // seterror("")

        // setname("")
        // setpassword("")

    }

    return(
        <div>
            <h2>Register form</h2>

            <form onSubmit={handleRegister}>
                <input
                type='text'
                placeholder='enter ur name'
                value={name}
                onChange={(j)=>setname(j.target.value)} />


                <input
                type='password'
                placeholder='enter ur password'
                value={password}
                onChange={(j)=>setpassword(j.target.value)} />

                <button type='submit'>save</button>
            </form>

            <h3 style={{color:'red'}}>{error}</h3>
            <h3 style={{color:'green'}}>{message}</h3>

            <button onClick={handleCreate}>Go to Login page</button>
</div>
        
    )

}

export default Register