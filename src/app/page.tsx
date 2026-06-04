import { ThemeToggle } from '@/components/theme-toggle';

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto p-8 space-y-4">
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">ai-chat</h1>
        <ThemeToggle />
      </header>
      <p className="text-muted-foreground">
        Persistent multi-user AI chat. 🚧 Currently at S5 (DB setup).
      </p>
    </main>
  );
}