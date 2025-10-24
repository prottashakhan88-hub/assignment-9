
 import { use } from 'react';
// import usePlants from '../Hooks/usePlants';
import Card from './Card';
// import { NavLink, } from 'react-router';
 const plantPromise = fetch("../plantsData.json")
 .then((res) => res.json());
 console.log(plantPromise);


const PlantsCard = () => {
    // const {Plants} = usePlants()
    // console.log(plants)

     const plant = use(plantPromise)
     console.log(plant)
    return (
        <div className='w-11/12 mx-auto py-5'>
            <h1 className='font-bold text-2xl'>Plants ({plant.length}) </h1>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {
                    plant.map((plant) =>(
                        // <NavLink key={plants.id}>{plants.plantName}</NavLink>
                        <Card key={plant.id} plant={plant}/>
                    )) }
            </div>
        </div>
    );
};

export default PlantsCard;