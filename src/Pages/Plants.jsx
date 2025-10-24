import React, { Suspense } from 'react';

import PlantsCard from '../components/PlantsCard';

const Plants = () => {
    return (
        <div>
            <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
               <section className='max-w-screen-2xl mx-auto w-full px-4 md:px-8 lg:px-12 flex-1 py-10'>
                    <PlantsCard/>
            </section>
            </Suspense>
        </div>
    );
};

export default Plants;