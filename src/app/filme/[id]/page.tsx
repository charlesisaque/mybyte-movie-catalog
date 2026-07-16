import movies from "../../../data/movies.json";
import Link from "next/link";

export default async function Filme({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const { id } = await params;

  const movie = movies.find(
    (item) => item.id === Number(id)
  );


  if (!movie) {
    return <h1>Filme não encontrado</h1>;
  }


  return (
    <main className="p-6">

      <img
        src={movie.imagem}
        alt={movie.titulo}
        className="w-64 rounded"
      />

      <h1 className="text-3xl font-bold mt-4">
        {movie.titulo}
      </h1>

      <p>{movie.ano}</p>
      <p>{movie.genero}</p>

      <p className="mt-4">
        {movie.sinopse}
      </p>

      <Link href="/">
  <button className="mt-6 bg-gray-700 text-white px-4 py-2 rounded">
    Voltar
  </button>
</Link>

    </main>
  );
}