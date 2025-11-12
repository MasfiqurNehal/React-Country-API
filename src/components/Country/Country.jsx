import { useState } from 'react';
import './Country.css'
const Country = ({ country, handleVisitedCountry }) => {

    const { name, flags, population, area, cca3 } = country;

    const [visited, setVisited] = useState(false);

    const handleVisited = () => {
        setVisited(!visited);
    }


    return (
        <div className={`country ${visited && 'visited'}`}>
            <h2 style={{ color: visited ? 'Purple' : 'white' }}>Name: {name?.common}</h2>
            <p>Official: {name?.nativeName?.ara?.official} </p>
            <img src={flags.png} alt="This is the flag of the country" />
            <p>Population: {population} </p>
            <p>Area: {area} </p>
            <p>Code: {cca3}</p>
            <button onClick={() => handleVisitedCountry(country)}>Mark Visited</button>
            <br />
            <button onClick={handleVisited}>{visited ? 'Visited' : 'going'}</button>
            {visited ? " I have visited this country." : 'I want to visite'}
        </div>
    );
};

export default Country;