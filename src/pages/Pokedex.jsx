import { useEffect, useState } from "react"
import Dashboard from "../components/Dashboard";
import { useNavigate } from "react-router-dom";
import axios from 'axios'
function Pokedex() {
    const [search, setSearch] = useState(''); // Busqueda
    const [pokemonFound, setPokemonFound] = useState(null); // Lista de pokemones encontrados
    const [searchError, setSearchError] = useState(false); // Error de busqueda
    const [myPokemon, setMyPokemon] = useState([]); // Mis pokemones en supabase

    const navigate = useNavigate();
    const trainer = localStorage.getItem('trainer_current');

    useEffect(() => {
        if (!trainer) navigate('/');
        //loadMyPokemon();
        
    },[]);

    // PokeApi
    const searchPokemon = async (e) => {
        e.preventDefault();
        setSearchError(false);
        setPokemonFound(null);

        if (!search) return;

        try {
            const sanitizedName = search.trim();
            const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${sanitizedName}`);
            
            setPokemonFound({
                pokemon_name: response.data.name,
                pokemon_image: response.data.sprites.front_default,
                pokemon_type: response.data.types[0].type.name,
                pokemon_type2: response.data.types[1]?.type.name,
                pokemon_id: response.data.id
            });
        } catch (error) {
            console.error("Pokemon no encontrado:", error);
            setSearchError(true);
        }
    };


        return (
            <>
            <h1 className="text-black text-2xl font-bold pt-4 pb-4 border">Buscador</h1>
            <div className="text-black border">
            <form onSubmit={searchPokemon} className="border border-white">
                <input className="rounded-sm text-black bg-[#d6c572] p-1 border"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Blaziken"
                />
                <button type="submit" className="border">Buscar</button>
            </form>
            {/* Resultado de la consulta de la API */}
            {searchError && <p className="error-msg">Pokemon no encontrado </p>}

            {pokemonFound && (
                <div className="border border-white">
                    <img src={pokemonFound.pokemon_image} alt="sprite" className="mx-auto border"/>
                    <h3 className="border-white border">{pokemonFound.pokemon_name.toUpperCase()}</h3>
                    <p className="border border-green-500">Tipo: {pokemonFound.pokemon_type.toUpperCase()} {pokemonFound.pokemon_type2}</p>
                </div>
            )}
            </div>
            </>
        )

}

export default Pokedex