import React from 'react';

const PlantDetailsCard = ({plant}) => {
    const {plantName, image, price, rating, availableStock, description} = plant

    return (
            <div className="card bg-base-100  shadow-sm gap-8">
  <figure className='overflow-hidden'>
    <img
      className='w-full h-[450px] object-cover'
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body py-5 px-5">
    <h2 className="card-title font-bold text-2xl">{plantName}</h2>
     <h3 className='font-bold text-2xl'>{availableStock}</h3>
    <p className='font-bold'>${price}</p>
    <p className='font-bold'>{rating}</p>
    <p>{description}</p>
  </div>
</div>
    );
};

export default PlantDetailsCard;