import { signIn } from '@/auth'

export default function LoginPage() {
  return (
    <div>
      <h1>ログイン</h1>
      <form action={async () => {
        'use server'
        await signIn('google', { redirectTo: '/dashboard' })
      }}>
        <button type="submit">Googleでログイン</button>
      </form>
    </div>
  )
}