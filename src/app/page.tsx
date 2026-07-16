"use client";

import { useState } from "react";
import movies from "../data/movies.json";
import MovieCard from "../components/MovieCard";


export default function Home() {

  const [search, setSearch] = useState("");


  const filteredMovies = movies.filter((movie) =>
    movie.titulo
      .toLowerCase()
      .includes(search.toLowerCase())
  );


  return (
    <main className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">
        Catálogo de Filmes
      </h1>


      <input
        type="text"
        placeholder="Buscar filme..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        className="
          w-full
          p-3
          mb-6
          rounded-lg
          border
        "
      />


      <section
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          gap-6
        "
      >

        {filteredMovies.map((movie)=>(
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}

      </section>


    </main>
  );
}