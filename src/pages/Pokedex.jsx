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

    }, []);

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
            <div className="text-black bg-[#c70424] rounded-sm p-1">

                {/* Resultado de la consulta de la API */}
                {searchError && <p className="error-msg">Pokemon no encontrado </p>}

                {pokemonFound && (
                    <div className="border-b pb-5">
                        <div className="bg-white py-2 px-5 rounded-md size-relative">
                            <img src={pokemonFound.pokemon_image} alt="sprite" className="mx-auto bg-[#8db9dc] py-1 px-10 mb-1 rounded-md" />
                            <p className="">Tipo: {pokemonFound.pokemon_type.toUpperCase()} {pokemonFound.pokemon_type2}</p>
                            <div className="grid grid-cols-4 gap-0 py-1 my-1 p-1">
                                <div></div>
                                <div className="w-2/3 h-1/4 m-1 bg-yellow-500 rounded-full size-absolute"></div>
                                <div className="w-2/3 h-1/4 m-1 bg-black rounded-full size-absolute"></div>
                                <div></div>
                            </div>
                        </div>
                    </div>
                )}
                <form onSubmit={searchPokemon} className="">
                    <input className="rounded-sm text-black bg-white px-1 w-1/1 mt-5"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Blaziken"
                    />
                    <button type="submit" className="size-fit">Buscar</button>
                </form>
            </div>
        </>
    )

}

export default Pokedex