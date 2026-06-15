'use server';

import { auth } from '@clerk/nextjs/server';
import { db } from '@/db';
import { conversations } from '@/db/schema';

export async function createConversation() {
  const { userId } = await auth();

  if (!userId) {
    throw new Error('Unauthorized');
  }

  const [conv] = await db
    .insert(conversations)
    .values({
      userId,
      title: 'Nouvelle conversation',
    })
    .returning();

  return { id: conv.id };
}