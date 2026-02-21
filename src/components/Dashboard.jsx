import axios from "axios";
import Pokedex from "../pages/Pokedex";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
function Dashboard() {
    const url = "https://dummyjson.com/quotes";
    const trainer = localStorage.getItem('trainer_current');
    // HOOKS
    const [quotes, setQuotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const Navigate = useNavigate();
    // INVOCAR EL SERVICIO
    const getQuotes = async () => {
        try {
            const result = await axios.get(url);
            console.log(result.data.quotes);
            setQuotes(result.data.quotes);
            setLoading(false);
        } catch (error) {
            console.error("Error al solicitar los datos", error);
            setLoading(true);
        }
    };
    useEffect(() => {
        getQuotes();
    }, []);
    // Exit

    const handleLogout = (e) => {
        e.preventDefault();
        try {
            localStorage.removeItem("trainer_current");
            Navigate("/")
        } catch (error) {
            console.error();
        }
    };


    return (
        <>
            <div class="flex h-screen text-black font-bold border-2 border-white">
                <div class="hidden md:flex flex-col w-64">
                    <div class="flex items-center justify-center h-22 bg-[#207394]">
                        <span class="text-black font-bold uppercase">
                            <img src="src/assets/charmander.gif" alt="animated charmander" width={80} />
                        </span>
                    </div>
                    <div class="flex flex-col flex-1 overflow-y-auto text-white">
                        <nav class="flex-1 px-2 py-4 bg-[#207394]">
                            <a
                                href="#"
                                class="flex items-center px-4 py-2 hover:bg-[#084152]"
                            >
                                Dashboard
                            </a>
                            <a
                                href="#"
                                class="flex items-center px-4 py-2 mt-2 hover:bg-[#084152]"
                            >
                                Pokemones
                            </a>
                            <a
                                href="#"
                                class="flex items-center px-4 py-2 mt-2 hover:bg-[#084152]"
                            >
                                Mapa
                            </a>
                            <a
                                href="#"
                                class="flex items-center px-4 py-2 mt-2 hover:bg-[#084152]"
                            >
                                Configuracion
                            </a>
                            <a
                                href="#"
                                className="absolute bottom-0 left-15 text-2xl"
                                onClick={handleLogout}
                            >
                                Salir
                            </a>
                        </nav>
                    </div>
                </div>

                <div class="flex flex-col flex-1 overflow-y-auto bg-[#084152] ">
                    <div>
                        <div className="py-4 mt-3 mb-7 bg-[#084152]">
                            <p className="text-white text-3xl bg-black size-relative min-w-4/5 max-w-4/5 mx-auto p-2 rounded-2xl ">Bienvenido Entrenador {trainer}</p>
                        </div>

                        <div className="grid grid-cols-3 gap-20 mb-25 ml-4 mr-4 mt-4 rounded-md p-3 bg-[#cd5241]">
                            <div className="rounded-md bg-[#eede7b] drop-shadow-xl/50">
                                <h1 className="text-5xl">30</h1>
                                Capturados
                            </div>
                            <div className="rounded-md bg-[#eede7b] drop-shadow-xl/50">
                                <h1 className="text-5xl font-bold">10</h1>
                                Liberados
                            </div>
                            <div className="rounded-md bg-[#eede7b] drop-shadow-xl/50">
                                <h1 className="text-5xl font-bold">5</h1>
                                Categorias
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-10 rounded-md bg-[#ee8329] p-5 m-3 drop-shadow-xl/50">
                            <div className="rounded-md bg-[#dc0a2d] bg-cover drop-shadow-xl/50 p-5">
                                <Pokedex></Pokedex>
                            </div>
                            <div className="rounded-md bg-[#eede7b] drop-shadow-xl/50">
                                <h1>Mapa</h1>
                                <img src="src/assets/kanto.png"
                                    alt="mapa de kanto"
                                    className="p-5" />
                                <p>Mapa de Kanto</p>
                                <a href="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/i/71f5d2f6-e956-4945-863c-870ebd656778/d69q1vi-c8a14272-d105-40a7-b62f-5d8427495b51.png/v1/fill/w_1192,h_670,q_70,strp/kanto_map_hd_by_jaime07_d69q1vi-pre.jpg"
                                    target="_blank"
                                    className="bg-[#eeb45a] rounded-lg p-1 drop-shadow-lg/50 mb-2">Ver Mapa completo</a>
                            </div>
                        </div>
                        <h1 className="text-right pr-5 text-white" >Alexander Martinez</h1>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Dashboard;