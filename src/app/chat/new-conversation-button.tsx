'use client';

import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { createConversation } from './actions';

export function NewConversationButton() {
  const [creating, setCreating] = useState(false);
  const [result, setResult] = useState<{ id: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleClick = async () => {
    setCreating(true);
    setError(null);
    setResult(null);
    try {
      const conv = await createConversation();
      setResult(conv);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="space-y-3">
      <Button onClick={handleClick} disabled={creating}>
        {creating ? 'Creating...' : 'Create test conversation'}
      </Button>
      {result && (
        <p className="text-sm text-green-600">
          ✅ Created conversation <code>{result.id}</code>
        </p>
      )}
      {error && (
        <p className="text-sm text-red-600">Error: {error}</p>
      )}
    </div>
  );
}