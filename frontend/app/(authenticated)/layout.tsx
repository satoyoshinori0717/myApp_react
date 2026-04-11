import { auth, signOut } from '@/auth'
import { redirect } from 'next/navigation'

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()
  if (!session) {
    // 未ログインの場合はログイン画面へ
    redirect('/login')
  }

  return (
    <div>
      <header>
        <span>MyApp</span>
        <span>{session?.user?.name}</span>
        <form action={async () => {
          'use server'
          await signOut({ redirectTo: '/login' })
        }}>
          <button type="submit">ログアウト</button>
        </form>
      </header>

      <main>
        {children}
      </main>
    </div>
  )
}