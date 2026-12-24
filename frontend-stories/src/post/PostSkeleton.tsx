function Bone({ className }: { className: string }) {
  return <div className={`rounded-lg bg-lilac/25 ${className}`} />;
}

function PostSkeleton() {
  return (
    <div role="status" className="pt-12 pb-16 sm:pt-16 sm:pb-24">
      <span className="sr-only">Loading story...</span>
      <div className="container-page" aria-hidden={true}>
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
            <Bone className="h-4 w-full bg-border" />
            <Bone className="h-4 w-full bg-border" />
            <Bone className="h-4 w-5/6 bg-border" />
            <Bone className="h-4 w-3/4 bg-border" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostSkeleton;
