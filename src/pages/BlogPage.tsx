import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_POSTS, type BlogCategory } from '../data/circleData';
import { EditorialPlate } from '../components/EditorialPlate';

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<'Todas' | BlogCategory>('Todas');

  const filtered =
    selectedCategory === 'Todas'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  return (
    <main>
      <section className="page-hero is-dark">
        <div className="container">
          <span className="label-micro section-kicker on-dark">Blog editorial · THE CIRCLE</span>
          <h1 className="page-hero-title">
            Conocimiento, deseo
            <span className="serif-italic" style={{ display: 'block', color: 'var(--coral-soft)' }}>
              y cultura adulta.
            </span>
          </h1>
          <p className="page-hero-lead">
            Artículos de referencia sobre consentimiento, diversidad sexual, BDSM, fetichismos, naturalismo y construcción de comunidad sin prejuicios.
          </p>
        </div>
      </section>

      <section className="culture" style={{ paddingTop: 'clamp(2.5rem, 5vw, 4rem)' }}>
        <div className="container">
          <div className="blog-filter-bar" role="tablist" aria-label="Categorías del blog">
            {(['Todas', ...BLOG_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`blog-filter-btn ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="essays-grid">
            {filtered.map((post, idx) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
              >
                <Link to={`/blog/${post.slug}`} className="essay-card" id={`blog-list-${post.slug}`}>
                  <div className="essay-media">
                    <EditorialPlate
                      index={post.index}
                      label={post.category}
                      bg={post.coverBg}
                      ink={post.coverInk}
                      accent={post.coverAccent}
                      motif={post.coverMotif}
                    />
                  </div>

                  <div className="essay-meta label-micro">
                    <span style={{ color: 'var(--coral-soft)' }}>
                      {post.index} · {post.category}
                    </span>
                    <span>{post.readingTime}</span>
                  </div>

                  <h2 className="essay-title">{post.title}</h2>
                  <p className="essay-excerpt">{post.excerpt}</p>
                  <span className="ed-link" style={{ marginTop: '0.8rem', color: 'var(--ivory)' }}>
                    Leer artículo <ArrowUpRight size={13} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
