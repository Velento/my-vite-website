import './Blog.css';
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
          <a href="/#leedform">Оставить заявку</a>
        </p>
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
