import React, { use, useState } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Register = () => {
  const { createUser, setUser,  updateUser} = use(AuthContext);
    const [passwordError, setPasswordError] = useState("")
    const handleRegister = (e) =>{
        e.preventDefault();
        console.log(e.target);
        const form = e.target;
        const name = form.name.value;
        if(name.length < 5){
          setPasswordError("Password should be more then 5 character");
          return;
        }else{
          setPasswordError("")
        }
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;
        console.log({name, photo, email, password});
         createUser(email, password)
         .then((result) =>{
          const user = result.user;
          //  console.log(user);
           updateUser({ displayName: name, photoURL: photo })
           .then(() => {
            setUser({ ... user, displayName: name, photoURL: photo });
           })
           .catch((error) => {
            console.log(error);
            setUser(user);
           })
          
         })
         .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          alert( errorCode, errorMessage);
         })



    };
    return (
         <div className='flex justify-center min-h-screen items-center'>
             <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h1 className='font-semibold text-2xl text-center'>Register your account</h1>
              <form onSubmit={handleRegister}
               className="card-body">
               <fieldset className="fieldset">
                <label className="label">name</label>
                <input 
                name="name"
                type="text"
                 className="input"
                  placeholder="Name" 
                  required
                  />
                 
                <label className="label">Photo URL</label>
                <input 
                name="photo"
                type="text"
                 className="input"
                  placeholder="Photo URL"
                  required
                   />
                <label className="label">Email</label>
                <input
                 name="email"
                 type="email" 
                 className="input"
                  placeholder="Email" 
                  required
                  />
                 <label className="label">Password</label>
                <input 
                name="password"
                type="password" 
                className="input"
                 placeholder="Password" 
                 required
                 />

                 {passwordError && <p className='text-xs text-error'>{passwordError}</p>}
            
                 <button type='submit' className="btn btn-neutral mt-4">Register</button>
                 <p className='font-semibold text-center pt-5'>Allready Have An Account ?{""}
                    <Link className='text-secondary' to="/auth/Signup">Signup</Link>
                 </p>
                </fieldset>
              </form>
            </div>
        </div>
    );
};

export default Register;