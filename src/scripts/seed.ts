import './_load-env';   

import { db } from '../db';
import { conversations, messages } from '../db/schema';
import { eq } from 'drizzle-orm';

async function main() {
  const FAKE_USER_ID = 'user_test_seed_001';

  console.log('🌱 Seeding...');

  // 1. Insert une conversation
  const [conv] = await db
    .insert(conversations)
    .values({
      userId: FAKE_USER_ID,
      title: 'Conversation de test',
    })
    .returning();

  console.log(`✓ Created conversation ${conv.id}`);

  // 2. Insert quelques messages
  await db.insert(messages).values([
    { conversationId: conv.id, role: 'user',      content: 'Bonjour' },
    { conversationId: conv.id, role: 'assistant', content: 'Salut, comment puis-je aider ?' },
    { conversationId: conv.id, role: 'user',      content: 'Explique-moi Drizzle ORM' },
  ]);

  console.log('✓ Inserted 3 messages');

  // 3. Re-lire avec relation
  const fullConv = await db.query.conversations.findFirst({
    where: eq(conversations.id, conv.id),
    with: {
      messages: {
        orderBy: (m, { asc }) => asc(m.createdAt),
      },
    },
  });

  console.log('\n📖 Read back:');
  console.log(JSON.stringify(fullConv, null, 2));

  // 4. Cleanup (optionnel : décommente si tu veux nettoyer après test)
  // await db.delete(conversations).where(eq(conversations.id, conv.id));
  // console.log('🧹 Cleaned up');

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});