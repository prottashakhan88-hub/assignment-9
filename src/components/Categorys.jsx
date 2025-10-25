import React, {  useEffect, useState } from 'react';
import PlantCareTips from './PlantCareTips';


//  const categoryPromise = fetch("../plantCareTipsData.json")
//  .then((res) => res.json());
//  console.log(categoryPromise);

const Categorys = () => {
      const [ categorys, setCategorys ] = useState([]);

        useEffect(() => {
    fetch('/plantCareTipsData.json')
      .then(res => res.json())
      .then(data => {
        console.log(data)
        setCategorys(data || []);
      })
      .catch(err => console.error('Error loading data:', err));
  }, []);
      
    return (
        <div className='w-11/12 mx-auto py-5'>
      <h1 className='font-bold text-2xl mb-4'>
        🌿 Plant Categories ({categorys.length})
      </h1>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
        {categorys.map((c, index) => (
          <PlantCareTips
            key={index}
            category={c.category}
            tips={c.tips}
          />
        ))}
      </div>
    </div>
    );
};

export default Categorys;