import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/circleData';
import { EditorialPlate } from './EditorialPlate';

export function BlogPreviewSection() {
  return (
    <section id="blog" className="culture" aria-labelledby="blog-heading">
      <div className="container">
        <div className="culture-head">
          <div>
            <span className="label-micro section-kicker on-dark">Blog · Cultura y educación</span>
            <h2 id="blog-heading" className="culture-title">
              Leer el deseo.
              <span className="serif-italic" style={{ display: 'block', color: 'var(--cream)' }}>
                Pensar la convivencia.
              </span>
            </h2>
          </div>

          <Link to="/blog" className="ed-link" id="blog-index-link" style={{ color: 'var(--ivory)' }}>
            Ver los 6 artículos <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="essays-grid">
          {BLOG_POSTS.slice(0, 3).map((post, idx) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link to={`/blog/${post.slug}`} className="essay-card" id={`blog-card-${post.slug}`}>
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

                <h3 className="essay-title">{post.title}</h3>
                <p className="essay-excerpt">{post.excerpt}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
