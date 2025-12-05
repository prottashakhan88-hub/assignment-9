import React from "react";
import { Link } from "react-router";

const Card = ({ plant }) => {
  const { plantName, image, price, rating, providerName, plantId } = plant;
  return (
    <div className="card bg-base-100  shadow-sm gap-8">
      <figure className="h-50 overflow-hidden">
        <img className="w-full object-cover" src={image} alt="Shoes" />
      </figure>
      <div className="card-body py-5 px-5">
        <h2 className="card-title font-bold text-2xl">{plantName}</h2>
        <h3 className="font-bold text-2xl">{providerName}</h3>
        <p className="font-bold">${price}</p>
        <p className="font-bold">{rating}</p>
        <div className="card-actions justify-end">
          <Link to={`/Plants-Details/${plantId}`} className="btn btn-outline">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Card;
