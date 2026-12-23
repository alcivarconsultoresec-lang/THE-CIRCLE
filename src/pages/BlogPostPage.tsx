import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/circleData';
import { EditorialPlate } from '../components/EditorialPlate';

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === slug);
  const post = currentIndex >= 0 ? BLOG_POSTS[currentIndex] : undefined;

  if (!post) {
    return (
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="label-micro section-kicker">Blog · THE CIRCLE</span>
            <h1 className="page-hero-title">Artículo no encontrado</h1>
            <p className="page-hero-lead">
              El artículo solicitado no existe o fue movido. Puedes volver al índice editorial para leer las publicaciones disponibles.
            </p>
            <div style={{ marginTop: '2rem' }}>
              <Link to="/blog" className="btn-solid btn-dark">
                <ArrowLeft size={14} /> Volver al blog
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const prevPost = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null;
  const nextPost = currentIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[currentIndex + 1] : null;

  return (
    <main>
      <article className="article-shell">
        <div className="article-hero-band" style={{ backgroundColor: post.coverBg, color: post.coverInk }}>
          <div className="container">
            <Link to="/blog" className="article-back-link label-micro" id="article-back-to-blog">
              <ArrowLeft size={14} /> Volver al índice del blog
            </Link>

            <div className="article-hero-grid">
              <div>
                <div className="article-kicker label-micro">
                  <span>{post.index}</span>
                  <span>·</span>
                  <span>{post.category}</span>
                  <span>·</span>
                  <span>{post.readingTime}</span>
                </div>
                <h1 className="article-title">{post.title}</h1>
                <p className="article-excerpt">{post.excerpt}</p>
              </div>

              <div className="article-cover-wrap">
                <EditorialPlate
                  index={post.index}
                  label={post.category}
                  bg={post.coverBg}
                  ink={post.coverInk}
                  accent={post.coverAccent}
                  motif={post.coverMotif}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="article-body-band">
          <div className="container article-container">
            <p className="article-intro">{post.intro}</p>

            {post.sections.map((sec) => (
              <section key={sec.heading} className="article-section">
                <h2>{sec.heading}</h2>
                {sec.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </section>
            ))}

            <aside className="article-closing-note">
              <p>{post.closingNote}</p>
            </aside>

            <nav className="article-nav" aria-label="Navegación entre artículos">
              {prevPost ? (
                <Link to={`/blog/${prevPost.slug}`} className="article-nav-card" id="article-prev-link">
                  <span className="label-micro">
                    <ArrowLeft size={12} /> Artículo anterior
                  </span>
                  <strong>{prevPost.title}</strong>
                </Link>
              ) : (
                <div />
              )}

              {nextPost ? (
                <Link
                  to={`/blog/${nextPost.slug}`}
                  className="article-nav-card is-next"
                  id="article-next-link"
                >
                  <span className="label-micro">
                    Siguiente artículo <ArrowRight size={12} />
                  </span>
                  <strong>{nextPost.title}</strong>
                </Link>
              ) : (
                <div />
              )}
            </nav>
          </div>
        </div>
      </article>
    </main>
  );
}
