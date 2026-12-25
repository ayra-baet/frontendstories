import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import errorImage from "../assets/error.webp";
import postNotFound from "../assets/post-not-found.webp";
import StatusMessage from "../components/StatusMessage";
import type { Post } from "../models/post";
import PostArticle from "../post/PostArticle";
import PostSkeleton from "../post/PostSkeleton";
import postsService from "../services/posts.service";
import getErrorMessage from "../utils/getErrorMessage";
import NotFoundPage from "./NotFoundPage";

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
    return <PostSkeleton />;
  }

  if (error) {
    return (
      <StatusMessage image={errorImage} title="Oops!" role="alert">
        {error}
      </StatusMessage>
    );
  }

  if (!post) {
    return (
      <StatusMessage
        image={postNotFound}
        title="Story not found"
        action={
          <Link
            to="/"
            className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-foreground transition-colors duration-150 ease-out hover:bg-primary-hover"
          >
            Browse all stories
          </Link>
        }
      >
        The story you're looking for may have been moved or unpublished.
      </StatusMessage>
    );
  }

  return <PostArticle post={post} />;
}

export default PostPage;
