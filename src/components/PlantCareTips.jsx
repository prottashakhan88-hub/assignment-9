import React from 'react';

const PlantCareTips = ({category, tips}) => {
  console.log(category)
    
  
    return (
         <div className="p-5 bg-white rounded-xl shadow-md border border-green-100 hover:shadow-lg transition-all duration-300">
      <h2 className="text-xl font-semibold text-green-700 mb-3">
        {category}
      </h2>
      <ul className="list-disc list-inside text-green-600 space-y-1">
        {tips && tips.length > 0 ? (
          tips.map((tip, index) => <li key={index}>{tip}</li>)
        ) : (
          <li>No tips available.</li>
        )}
      </ul>
    </div>
    );
};

export default PlantCareTips;