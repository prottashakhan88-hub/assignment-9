import React, { Suspense } from 'react';
import Hero from '../components/Hero';
import PlantsCard from '../components/PlantsCard';
import PlantCareTips from '../components/PlantCareTips';
import Categorys from '../components/Categorys';
import OurGreen from '../components/OurGreen';
import { useLoaderData } from 'react-router';


const Home = () => {
    const experts = useLoaderData()
    return (
        <div>
            <section className='w-11/12 mx-auto py-5'>
                <Hero/>
            </section>
            <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
               <section className='max-w-screen-2xl mx-auto w-full px-4 md:px-8 lg:px-12 flex-1 py-10'>
                    <PlantsCard/>
            </section>
            </Suspense>
               <section className='w-11/12 mx-auto py-5'>
                <Categorys/>
                <section className='w-11/12 mx-auto py-5'>
                   <OurGreen experts={experts} ></OurGreen>
                </section>
              </section>
           
           

        </div>
    );
};

export default Home;