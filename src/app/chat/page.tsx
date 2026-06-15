import { auth, currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { UserButton } from '@clerk/nextjs';
import { ThemeToggle } from '@/components/theme-toggle';
import { NewConversationButton } from './new-conversation-button';

export default async function ChatPage() {
  const { userId } = await auth();

  // Belt and braces : le middleware devrait déjà avoir bloqué,
  // mais double-check côté serveur ne coûte rien
  if (!userId) {
    redirect('/sign-in');
  }

  const user = await currentUser();

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b">
        <div className="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="font-semibold">
            ai-chat
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <UserButton />
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold">
            Hello, {user?.firstName || user?.emailAddresses[0]?.emailAddress} 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Your Clerk userId: <code className="text-xs">{userId}</code>
          </p>
        </div>

        <div className="border-2 border-dashed rounded-lg p-8 text-center space-y-3">
          <p className="text-muted-foreground">
            🚧 The chat UI lands in S7. For now, here's a smoke test
            to verify Clerk ↔ DB integration.
          </p>
          <NewConversationButton />
        </div>
      </div>
    </main>
  );
}