import Link from 'next/link';
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground p-8 max-w-3xl mx-auto space-y-8">
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">ai-chat</h1>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Show when="signed-in">
            <UserButton />
          </Show>
          <Show when="signed-out">
            <SignInButton mode="modal">
              <Button variant="ghost">Sign in</Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button>Sign up</Button>
            </SignUpButton>
          </Show>
        </div>
      </header>

      <section className="space-y-4">
        <p className="text-muted-foreground">
          Persistent multi-user AI chat — built with Next.js, Drizzle, Neon, Clerk and the Vercel AI SDK.
        </p>

        <Show when="signed-in">
          <Button asChild>
            <Link href="/chat">Open chat</Link>
          </Button>
        </Show>
        <Show when="signed-out">
          <p className="text-sm text-muted-foreground">
            Sign in to access the chat.
          </p>
        </Show>
      </section>
    </main>
  );
}