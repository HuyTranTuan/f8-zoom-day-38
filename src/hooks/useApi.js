import { useEffect, useState } from "react";

function useApi(url){
    const [data, setData] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() =>{
        try {
            const fetchData = async () => {
                await setLoading(true)
                await fetch(url).then(result => result.json()).then(result => {
                        setData(result);
                        setLoading(false);
                    })
            }

            fetchData()
        } catch (error) {
            setError(error)
        }
    }, [url])

    async function refetch(){
        await setLoading(true)
        await fetch(url).then(result => result.json()).then(result => {
                setData(result);
                setLoading(false);
            })
    }
    return { data, loading, error, refetch }
}

export default useApi;