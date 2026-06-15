import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

// Routes qui exigent un user connecté
const isProtectedRoute = createRouteMatcher([
  '/chat(.*)',
  // Ajoute ici les futures routes protégées : '/dashboard(.*)', '/settings(.*)'...
]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    await auth.protect();   // redirect vers /sign-in si pas connecté
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals, static files, et autres assets
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Toujours run pour les API routes
    '/(api|trpc)(.*)',
  ],
};