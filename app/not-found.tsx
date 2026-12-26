import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
}

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <h1>Not Found</h1>
      <p>The page you are looking for does not exist.</p>
    </div>
  );
}