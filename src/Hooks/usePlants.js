import { useEffect, useState } from "react"
import  axios from "axios"



const usePlants = () => {
    const [plants, setPlants] = useState ([])
    const [loading, setLoading] = useState (true)
    const [error, setError] = useState (null)

    useEffect(() => {
        setLoading(true)
        axios('./plantsData.json')
        .then(data => setPlants(data))
        .catch(error => setError(error))
        .finally(() => setLoading(false))
    }, [])

    return {plants, loading, error}
}



export default usePlants 