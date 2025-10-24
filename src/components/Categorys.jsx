import React, { use } from 'react';
import PlantCareTips from './PlantCareTips';


 const CategoryPromise = fetch("../plantCareTipsData.json")
 .then((res) => res.json());
 console.log(CategoryPromise);

const Categorys = () => {
      const Category = use(CategoryPromise)
         console.log(Category)
    return (
        <div className='w-11/12 mx-auto py-5'>
            <h1 className='font-bold text-2xl'>Plants ({Category .length}) </h1>
            <div  className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {
                     Category.map(() => (

                        <PlantCareTips key={Category.id} Category = {Category}/>

                     )) }
            </div>
        </div>
    );
};

export default Categorys;