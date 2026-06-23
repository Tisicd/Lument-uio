  import { Link } from "react-router-dom";
  import { newsItems } from "../data/news";

  export const NewsBoard = () => {
    const previewItems = newsItems.slice(0, 5);

    return (
      
      <section className="relative bg-black py-20">
        
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
            <p className="text-xs uppercase tracking-[0.22em] text-white/60">
              Creative highlights
            </p>
            <h2 className="mt-3 font-serif text-3xl text-white md:text-4xl">
              NewsBoard
            </h2>
            </div>
            <Link
              to="/news"
              className="text-sm font-medium text-white/70 underline-offset-4 transition hover:text-white hover:underline"
            >
              Ver todas
            </Link>
          </div>

          <div className="no-scrollbar -mx-2 flex justify-center gap-6 overflow-x-auto px-2 pb-4">
            {previewItems.map((item) => (
              <article
                key={item.id}
                className="group min-w-[260px] max-w-[260px] overflow-hidden rounded-2xl border border-black/10 bg-white transition duration-300 hover:scale-[1.02] hover:shadow-[0_14px_40px_rgba(0,0,0,0.14)] hover:ring-1 hover:ring-cyan-400/40"
              >
                <div className="relative aspect-[4/5] bg-black/5">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm leading-relaxed text-black/80">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-black/60">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  };
