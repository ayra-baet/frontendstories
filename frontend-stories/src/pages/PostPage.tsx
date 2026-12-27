import { Link, useParams } from "react-router-dom";

import errorImage from "../assets/error.webp";
import postNotFound from "../assets/post-not-found.webp";
import StatusMessage from "../components/StatusMessage";
import PostArticle from "../features/posts/PostArticle";
import PostSkeleton from "../features/posts/PostSkeleton";
import { usePost } from "../features/posts/usePost";
import NotFoundPage from "./NotFoundPage";

function PostPage() {
  const { slug } = useParams();
  const { post, isLoading, error } = usePost(slug);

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
