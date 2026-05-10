import { noticias } from "@/lib/blog";
import { notFound } from "next/navigation";
import { use } from "react";

export default function NoticiaPage({ params }) {
  const { slug } = use(params);
  const noticia = noticias.find((n) => n.slug === slug);

  if (!noticia) notFound();

  return (
    <div className="text-center my-15">
      <h1 className="mb-10 text-4xl">{noticia.titulo}</h1>
      <p className="px-[30%] text-2xl">{noticia.contenido}</p>
    </div>
  );
}
