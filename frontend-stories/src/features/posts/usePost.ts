import { useEffect, useState } from "react";

import type { Post } from "../../models/post";
import postsService from "../../services/posts.service";
import getErrorMessage from "../../utils/getErrorMessage";

export function usePost(slug: string | undefined) {
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    let ignore = false;

    const fetchPost = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await postsService.getPostBySlug(slug);

        if (!ignore) setPost(result);
      } catch (err) {
        if (!ignore) {
          setError(getErrorMessage(err));
          setPost(null);
        }
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };

    fetchPost();

    return () => {
      ignore = true;
    };
  }, [slug]);

  return { post, isLoading, error };
}
