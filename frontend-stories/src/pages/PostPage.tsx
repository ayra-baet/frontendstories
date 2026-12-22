import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Link, useParams } from "react-router-dom";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";

import errorImage from "../assets/error.webp";
import postNotFound from "../assets/post-not-found.webp";
import type { Post } from "../models/post";
import postsService from "../services/posts.service";
import getErrorMessage from "../utils/getErrorMessage";
import NotFoundPage from "./NotFoundPage";

function Bone({ className = "" }: { className?: string }) {
  return <div className={`rounded-lg bg-lilac/25 ${className}`} />;
}

function PostPage() {
  const { slug } = useParams();

  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    let ignore = false;

    async function fetchPost(currentSlug: string) {
      setIsLoading(true);
      setError(null);

      try {
        const result = await postsService.getPostBySlug(currentSlug);

        if (!ignore) {
          setPost(result);
        }
      } catch (err) {
        if (!ignore) {
          setError(getErrorMessage(err));
          setPost(null);
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    fetchPost(slug);

    return () => {
      ignore = true;
    };
  }, [slug]);

  if (!slug) {
    return <NotFoundPage />;
  }

  if (isLoading) {
    return (
      <div role="status" className="pt-12 pb-16 sm:pt-16 sm:pb-24">
        <span className="sr-only">Loading story...</span>
        <div className="container-page" aria-hidden="true">
          <div className="mx-auto max-w-3xl motion-safe:animate-pulse">
            <div className="flex gap-2">
              <Bone className="h-7 w-20 rounded-full" />
              <Bone className="h-7 w-24 rounded-full" />
            </div>

            <Bone className="mt-5 h-10 w-11/12 sm:h-14" />
            <Bone className="mt-3 h-10 w-2/3 sm:h-14" />
            <Bone className="mt-6 h-5 w-full bg-border" />
            <Bone className="mt-3 h-5 w-4/5 bg-border" />
            <div className="mt-14 space-y-4 border-t border-border pt-14">
              <Bone className="border-bg h-4 w-full" />
              <Bone className="border-bg h-4 w-full" />
              <Bone className="border-bg h-4 w-5/6" />
              <Bone className="border-bg h-4 w-3/4" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
        <img
          src={errorImage}
          alt=""
          width={384}
          height={384}
          className="w-full max-w-xs sm:max-w-sm"
          aria-hidden={true}
        />
        <h1 className="mt-6 text-3xl font-semibold sm:text-4xl">Oops!</h1>
        <p
          role="alert"
          className="mt-3 max-w-md font-serif text-lg text-pretty text-muted-foreground"
        >
          {error}
        </p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
        <img
          src={postNotFound}
          alt=""
          width={384}
          height={384}
          className="w-full max-w-xs sm:max-w-sm"
          aria-hidden={true}
        />
        <h1 className="mt-6 text-3xl font-semibold sm:text-4xl">
          Story not found
        </h1>
        <p className="mt-3 max-w-md font-serif text-lg text-pretty text-muted-foreground">
          The story you're looking for may have been moved or unpublished.
        </p>
        <Link
          to="/"
          className="mt-8 rounded-full bg-primary px-6 py-3 text-sm font-medium text-foreground transition-colors duration-150 ease-out hover:bg-primary-hover"
        >
          Browse all stories
        </Link>
      </div>
    );
  }

  return (
    <article className="pt-12 pb-16 wrap-break-word sm:pt-16 sm:pb-24">
      <div className="container-page">
        <div className="mx-auto max-w-3xl">
          <header>
            {post.tags.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <li
                    className="rounded-full bg-lilac/40 px-3 py-1 text-sm font-medium text-deepplum"
                    key={tag}
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}

            <h1 className="mt-5 text-4xl leading-[1.1] font-semibold text-balance sm:text-5xl lg:text-6xl">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="mt-5 max-w-2xl font-serif text-xl leading-8 text-pretty text-muted-foreground sm:text-2xl sm:leading-9">
                {post.excerpt}
              </p>
            )}

            {post.publishedAt && (
              <time
                dateTime={post.publishedAt}
                className="mt-6 block text-sm text-muted-foreground"
              >
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            )}
          </header>

          <div className="mt-10 border-t border-border pt-10 sm:mt-14 sm:pt-14">
            <div className="prose prose-lg font-serif text-foreground sm:prose-xl prose-headings:font-semibold prose-a:text-deepplum prose-a:decoration-mauve/60 prose-a:decoration-1 prose-a:underline-offset-4 hover:prose-a:text-mauve hover:prose-a:decoration-mauve prose-code:before:content-none prose-code:after:content-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
              >
                {post.content}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default PostPage;
