import type { ReactNode } from "react";

type StatusMessageProps = {
  image: string;
  title: string;
  role?: "alert" | "status";
  children: ReactNode;
  action?: ReactNode;
};

function StatusMessage({
  image,
  title,
  role,
  children,
  action,
}: StatusMessageProps) {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <img
        src={image}
        alt=""
        width={384}
        height={384}
        className="w-full max-w-xs sm:max-w-sm"
      />
      <h1 className="mt-6 text-3xl font-semibold sm:text-4xl">{title}</h1>
      <p
        role={role}
        className="mt-3 max-w-md font-serif text-lg text-pretty text-muted-foreground"
      >
        {children}
      </p>
      {action && <div className="mt-8">{action}</div>}
    </div>
  );
}

export default StatusMessage;
