// Wov3 — path-based routing for Netlify SPA deploy
const ROUTE_PATHS = {
  home: "/",
  collection: "/shop",
  technology: "/technology",
  "fit-scanning": "/fit-scanning",
  faq: "/faq",
  wholesale: "/wholesale",
  press: "/press",
  conditions: "/conditions",
  blog: "/blog",
  about: "/about",
  contact: "/contact",
  guides: "/guides",
  feedback: "/feedback",
  "team-barry": "/team/barry",
  "team-bruce": "/team/bruce",
  "team-philip": "/team/philip",
  "team-lucy": "/team/lucy",
};

const PATH_TO_ROUTE = Object.fromEntries(
  Object.entries(ROUTE_PATHS).map(([id, path]) => [path, id])
);

function parsePath(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path.startsWith("/guides/")) {
    const slug = path.slice("/guides/".length);
    if (slug && slug !== "") return { route: "guide", slug };
  }
  if (path.startsWith("/team/")) {
    const member = path.slice("/team/".length);
    const id = "team-" + member;
    if (ROUTE_PATHS[id]) return { route: id };
  }
  return { route: PATH_TO_ROUTE[path] || "home" };
}

function routeToPath(route, slug) {
  if (route === "guide" && slug) return "/guides/" + slug;
  return ROUTE_PATHS[route] || "/";
}

function getAllRouteIds() {
  return Object.keys(ROUTE_PATHS);
}

Object.assign(window, { ROUTE_PATHS, parsePath, routeToPath, getAllRouteIds });
