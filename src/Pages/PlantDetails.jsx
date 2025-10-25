import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';

import PlantDetailsCard from '../components/PlantDetailsCard';
import { toast } from 'react-toastify';

const PlantDetails = () => {
    const data = useLoaderData()
    const { id } = useParams();
    const [plant, setPlant] = useState({});
      // const [form, setForm] = useState({ name: "", email: "" });
    console.log(id, data, plant);

    useEffect(() => {
      const PlantDetails = data.find(singlePlant => singlePlant.plantId == 
        id);
        setPlant(PlantDetails);
    }, [data, id]);

  //    const handleChange = (e) => {
  //   setForm({ ...form, [e.target.name]: e.target.value });
  // };



      const handleSubmit = (e) => {
         e.preventDefault();
         toast.success("Consultation booked successfully!");
        //  setForm({ name: "", email: "" });
          };

  if (!plant) return <p className="text-center mt-10">Loading...</p>;




    return (
        <div>
        
            <section className='w-11/12 mx-auto my-3'>
              <PlantDetailsCard plant = {plant}></PlantDetailsCard>
            </section>
             <div className='flex justify-center min-h-screen items-center'>
             <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h1 className='font-semibold text-2xl text-center'>Book Consultation</h1>
              <form onSubmit={handleSubmit}
               className="card-body">
               <fieldset className="fieldset">
                <label className="label">name</label>
                <input 
                name="name"
                type="text"
                 className="input"
                //  value={form.name}
                //  onChange={handleChange}
                  placeholder="Name" 
                  required
                  />
                <label className="label">Email</label>
                <input
                 name="email"
                 type="email" 
                 className="input"
                //   value={form.name}
                //  onChange={handleChange}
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