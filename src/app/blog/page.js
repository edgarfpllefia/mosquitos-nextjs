import Link from "next/link";
import { noticias } from "@/lib/blog";

export default function BlogPage() {
  return (
    <div className="my-10">
      <h1 className="text-center text-5xl mb-10">Blog</h1>
      {noticias.map((noticia) => (
        <div key={noticia.slug} className="flex justify-center mt-5">
          <Link href={`/blog/${noticia.slug}`}>
            <h2 className="text-2xl hover:text-green-700">{noticia.titulo}</h2>
          </Link>
        </div>
      ))}
    </div>
  );
}
