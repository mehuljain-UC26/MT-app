import { redirect } from 'next/navigation';
import { getMe } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const me = await getMe();
  if (me?.role === 'promoter') redirect('/p');
  redirect('/login');
}
