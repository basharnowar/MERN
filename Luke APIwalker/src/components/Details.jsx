import { useState, useEffect } from 'react';
import { useParams } from 'react-router';
import axios from 'axios';

const Details = () => {
    const { details, id } = useParams();
    const [data, setData] = useState(null);
    const [error, setError] = useState(false);

    useEffect(() => {
    setError(false);
    axios.get(`https://swapi.dev/api/${details}/${id}`)
    .then((response) => setData(response.data))
    .catch(() => setError(true));
    }, [details, id]);

    if(error) {
        return (
            
            <>
            <p>These aren't the droids you're looking for</p>
            <img src="/obi.jpg" alt="Obi-wan Kenobi" with="300"/>
            </>
        );
    }

    if (!data) return <p>loading</p>;

    return (
    <>
        <h1>{data.name}</h1>
        {details === "people" ? (
        <>
            <p>Height: {data.height}</p>
            <p>Mass: {data.mass}</p>
            <p>Hair color: {data.hair_color}</p>
        </>
        ) : (
        <>
            <p>Climate: {data.climate}</p>
            <p>Terrain: {data.terrain}</p>
            <p>Population: {data.population}</p>
        </>
        )}
    </>
    );
};

export default Details;