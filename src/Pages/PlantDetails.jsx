import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const PlantDetails = () => {
    const { id } = useParams();
    const data = useLoaderData()
    console.log(id, data)
    return (
        <div>
             <div className='flex justify-center min-h-screen items-center'>
             <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h1 className='font-semibold text-2xl text-center'>Book Consultation</h1>
              <form onSubmi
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
                <label className="label">Email</label>
                <input
                 name="email"
                 type="email" 
                 className="input"
                  placeholder="Email" 
                  required
                  />
                 <button type='submit' className="btn btn-neutral mt-4">Book Now</button>
                 
                </fieldset>
              </form>
            </div>
        </div>
    
        </div>
    );
};

export default PlantDetails;