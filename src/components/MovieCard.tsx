"use client";

import Link from "next/link";
import { useState } from "react";

interface Movie {
  id: number;
  titulo: string;
  ano: number;
  genero: string;
  imagem: string;
}

export default function MovieCard({ movie }: { movie: Movie }) {

  const [favorite, setFavorite] = useState(false);


  function handleFavorite(){

    setFavorite(!favorite);

  }


  return (
    <div className="border rounded-lg p-4 shadow-md">

      <img 
        src={movie.imagem}
        alt={movie.titulo}
        className="w-full h-64 object-cover rounded"
      />

      <h2 className="text-xl font-bold mt-2">
        {movie.titulo}
      </h2>

      <p>{movie.ano}</p>

      <p>{movie.genero}</p>


      <button
  onClick={handleFavorite}
  className="mt-3 mr-2 text-3xl"
  aria-label="Favoritar filme"
>
  {favorite ? "❤️" : "🤍"}
</button>


      <Link href={`/filme/${movie.id}`}>
        <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded">
          Saiba Mais
        </button>
      </Link>


    </div>
  );
}