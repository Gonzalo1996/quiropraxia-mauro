
import PageHero from "@/components/sections/PageHero";
import Image from "next/image";
import Link from "next/link";
import { posts } from "@/data/blog/posts";

export const metadata = {
  title: "Blog | Quiropraxia Mauro",
  description:
    "Artículos, información y consejos sobre quiropraxia y bienestar.",
};

export default function BlogPage() {
  return (
    <main className="w-full bg-[#F8F9FB]">
      {/* Encabezado */}
      
        <PageHero
            image="/images/div.st-hero.png"
            imageAlt="Equipo de Quiropraxia Mauro"
            eyebrow="SOLUCIONES PARA TU BIENESTAR"
            title="Sobre mi"
            titleHighlight="historia"
            description="Ofrecemos una atención personalizada, adaptada a tus necesidades y objetivos. Cada tratamiento se ajusta a tu condición y a tu estilo de vida, para que recuperes el movimiento y te sientas mejor."
        />  
      {/*
      <section className="bg-[#003652] px-6 py-16 text-center md:py-20">
        <span className="text-sm font-bold uppercase tracking-wider text-[#A8D88F]">
          Información y bienestar
        </span>

        <h1 className="mt-3 text-3xl font-bold text-white md:text-5xl">
          Nuestro Blog
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/80 md:text-base">
          Encontrá información, artículos y contenidos relacionados
          con la quiropraxia y el cuidado de tu salud.
        </p>
      </section>
      */}
      {/* Publicaciones */}
      <section className="px-6 py-14 md:px-10 md:py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="overflow-hidden rounded-[10px] border border-[#EAEAEA] bg-white transition-shadow duration-300 hover:shadow-lg"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group block"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">

                  <h2 className="text-lg font-bold leading-snug text-[#003652] transition-colors group-hover:text-[#4F9F34]">
                    {post.title}
                  </h2>

                  <div className="mb-3 flex items-center justify-between gap-3">
                    {/* 
                    <span className="text-xs font-bold uppercase tracking-wide text-[#4F9F34]">
                      {post.category}
                    </span>
                    */}
                    <span className="text-xs text-[#888888]">
                      {post.date}
                    </span>
                  </div>

                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#5A5A5A]">
                    {post.excerpt}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#4F9F34]">
                    Leer artículo
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}