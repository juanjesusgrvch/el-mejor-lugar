import { PlaceCard } from "@/components/PlaceCard";
import { getAllPosts } from "@/data/posts";

export default function Home() {
  const posts = getAllPosts();

  return (
    <main className="home-main">
      <section className="home-intro" aria-labelledby="home-title">
        <div>
          <span className="hero-kicker">GUÍA LOCAL · ARGENTINA</span>
          <h1 id="home-title">Guía local de lugares recomendados en Argentina</h1>
        </div>
        <p>Guías locales de comercios, sabores y experiencias, organizadas por localidad y hechas por quienes conocen cada lugar.</p>
      </section>

      <section id="lugares" aria-labelledby="places-title">
        <div className="section-heading">
          <h2 id="places-title">LUGARES RECOMENDADOS</h2>
          <span className="section-count">{String(posts.length).padStart(2, "0")} LUGARES</span>
        </div>
        <div className="place-grid">
          {posts.map((post, index) => <PlaceCard key={post.slug} post={post} index={index + 1} />)}
        </div>
      </section>
    </main>
  );
}
