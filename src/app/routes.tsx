import { useEffect } from "react";
import { createBrowserRouter, Link, Outlet, useLocation } from "react-router";

function Root() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView());
      return;
    }

    window.scrollTo({ top: 0, left: 0 });
  }, [pathname, hash]);

  return <Outlet />;
}

function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f3f2eb] px-5 text-center text-[#17221a]">
      <div>
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#52745b]">
          404 · Page not found
        </span>
        <h1 className="mt-5 text-5xl font-semibold tracking-[-0.05em]">This page has moved.</h1>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-[#17221a] px-6 py-3 text-sm font-semibold text-white"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}

export const router = createBrowserRouter([
  {
    Component: Root,
    children: [
      {
        index: true,
        lazy: async () => {
          const { default: Component } = await import("../App");
          return { Component };
        },
      },
      {
        path: "recommendations",
        lazy: async () => {
          const { default: Component } = await import("./pages/RecommendationsPage");
          return { Component };
        },
      },
      { path: "*", Component: NotFound },
    ],
  },
]);
