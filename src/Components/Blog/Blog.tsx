import { useRef, useState } from 'react';
import './Blog.css';
import FeedbackForm from '../Main_page/FeedBackForm';
import { BLOG_DESCRIPTION, BLOG_TITLE, blogPosts, getBlogPost } from '../../blog/posts';
import type { BlogPost } from '../../blog/posts';
import Menu from '../Main_page/Menu';

function BlogList() {
  return (
    <main id="main-content" className="blog">
      <div className="blog__inner">
        <p className="blog__eyebrow">Legal Line · Гданьск</p>
        <h1 className="blog__title">{BLOG_TITLE}</h1>
        <p className="blog__lead">{BLOG_DESCRIPTION}</p>
        <div className="blog__grid">
          {blogPosts.map((post) => (
            <article key={post.slug} className="blog-card">
              <p className="blog-card__meta">
                <time dateTime={post.date}>{post.dateLabel}</time>
                <span aria-hidden="true"> · </span>
                {post.author}
              </p>
              <h2 className="blog-card__title">
                <a href={`/blog/${post.slug}/`}>{post.title}</a>
              </h2>
              <p className="blog-card__subtitle">{post.subtitle}</p>
              <p className="blog-card__text">{post.description}</p>
              <a className="blog-card__link" href={`/blog/${post.slug}/`}>
                Читать статью
              </a>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

function BlogArticle({ post }: { post: BlogPost }) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  return (
    <main id="main-content" className="blog">
      <article className="blog__inner blog__inner--article">
        <a className="blog__back" href="/blog/">
          ← {BLOG_TITLE}
        </a>
        <p className="blog__eyebrow">{post.subtitle}</p>
        <h1 className="blog__title blog__title--article">{post.title}</h1>
        <p className="blog__meta">
          <time dateTime={post.date}>{post.dateLabel}</time>
          <span aria-hidden="true"> · </span>
          {post.author}
        </p>
        <div className="blog__body">
          {post.blocks.map((block, index) => {
            if (block.type === 'heading') {
              return <h2 key={index}>{block.text}</h2>;
            }
            if (block.type === 'list') {
              return (
                <ul key={index}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            if (block.type === 'links') {
              return (
                <ul key={index}>
                  {block.items.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} target="_blank" rel="noreferrer">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              );
            }
            return <p key={index}>{block.text}</p>;
          })}
        </div>
        <p className="blog__cta">
          <button type="button" onClick={() => setIsFormOpen(true)}>
            Оставить заявку
          </button>
        </p>
        {isFormOpen && <FeedbackForm onClose={() => setIsFormOpen(false)} />}
      </article>
    </main>
  );
}

export default function Blog({ pathname }: { pathname: string }) {
  const slug = pathname.replace(/^\/blog\/?/, '').replace(/\/$/, '');
  const post = slug ? getBlogPost(slug) : undefined;
  return (
    <>
      <Menu />
      {post ? <BlogArticle post={post} /> : <BlogList />}
    </>
  );
}


export function BlogHomeSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByCard = (direction: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * Math.min(track.clientWidth, 420), behavior: 'smooth' });
  };
  return (
    <section className="blog-home" id="blog" aria-label={BLOG_TITLE}>
      <div className="blog-home__inner">
        <p className="blog__eyebrow">Legal Line · Гданьск</p>
        <div className="blog-home__head">
          <h2 className="blog-home__title">{BLOG_TITLE}</h2>
          <div className="blog-home__nav">
            <button type="button" aria-label="Предыдущая статья" onClick={() => scrollByCard(-1)}>
              ←
            </button>
            <button type="button" aria-label="Следующая статья" onClick={() => scrollByCard(1)}>
              →
            </button>
          </div>
        </div>
        <p className="blog__lead">{BLOG_DESCRIPTION}</p>
        <div className="blog-home__track" ref={trackRef}>
          {blogPosts.map((post) => (
            <article key={post.slug} className="blog-card blog-home__card">
              <p className="blog-card__meta">
                <time dateTime={post.date}>{post.dateLabel}</time>
                <span aria-hidden="true"> · </span>
                {post.author}
              </p>
              <h3 className="blog-card__title">
                <a href={`/blog/${post.slug}/`}>{post.title}</a>
              </h3>
              <p className="blog-card__subtitle">{post.subtitle}</p>
              <p className="blog-card__text">{post.description}</p>
              <a className="blog-card__link" href={`/blog/${post.slug}/`}>
                Читать статью
              </a>
            </article>
          ))}
        </div>
        <p className="blog-home__all">
          <a href="/blog/">Все статьи блога</a>
        </p>
      </div>
    </section>
  );
}
