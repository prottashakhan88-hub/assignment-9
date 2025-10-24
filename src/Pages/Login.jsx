import React from 'react';
import { Link } from 'react-router';

const Login = () => {
    const handleLogin= (e) =>{
        e.preventDefault();
        console.log(e.target);
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        console.log({ email, password });

    };
    return (
        <div className='flex justify-center min-h-screen items-center'>
             <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h1 className='font-semibold text-2xl text-center'>Login your account</h1>
              <div className="card-body">
               <form onSubmit={handleLogin}>
                   <fieldset className="fieldset">
                <label className="label">Email</label>
                <input type="email" className="input" placeholder="Email" />
                 <label className="label">Password</label>
                <input type="password" className="input" placeholder="Password" />
                <div><a className="link link-hover">Forgot password?</a></div>
                 <button className="btn btn-neutral mt-4">Login</button>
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