import React, { use } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { Link } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';


const Login = () => {
    const { signIn } = use(AuthContext);

    const handleLogin= (e) =>{
        e.preventDefault();
        console.log(e.target);
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        console.log({ email, password });
        signIn(email, password)
        .then((result) => {
            const user = result.user;
            console.log(user);
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
           alert(errorCode, errorMessage);

        })
    };
    return (
        <div className='flex justify-center min-h-screen items-center'>
             <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h1 className='font-semibold text-2xl text-center'>Login your account</h1>
              <div className="card-body">
               <form onSubmit={handleLogin}>
                   <fieldset className="fieldset">
                <label className="label">Email</label>
                <input 
                name='email'
                type="email"
                 className="input" 
                 placeholder="Email" />
                 <label className="label">Password</label>
                <input
                name='Password'
                 type="password"
                  className="input"
                   placeholder="Password" />
                <div><a className="link link-hover">Forgot password?</a></div>
                 <button type='submit' className="btn btn-neutral mt-4">Login</button>
                 <button className="btn btn-outline mt-4"><FcGoogle/>Login With Google</button>
                 <p className='font-semibold text-center pt-5'>Dont't Have An Account ?{""}
                    <Link className='text-secondary' to="/auth/signup">Signup</Link>
                 </p>
                </fieldset>
               </form>
              </div>
            </div>
        </div>
    );
};

export default Login;