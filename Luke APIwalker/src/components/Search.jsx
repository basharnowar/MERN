import { useState } from 'react';
import { useNavigate } from 'react-router';

const Search = () => {
    const [stars, setStars] = useState("stars");
    const [id, setId] = useState("");
    const navigate = useNavigate();


    const handleSubmit = (e) => {
        e.preventDefault();
        navigate(`/${category}/${id}`);
    };

    return (
        <form onSubmit={handleSubmit}>
            <select value={stars} onChange={(e) => setStars(e.target.value)}>
            <option value="stars">Stars</option>
            <option value="worlds">Worlds</option>
            </select>
            <input type="number" value={id} onChange={(e) => setId(e.target.value)} />
            <button>Search</button>

        </form>
    );
}

export default Search;