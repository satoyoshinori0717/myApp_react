// proxy.ts
import { auth } from '@/auth'
import { NextResponse } from 'next/server'

export const proxy = async (request: any) => {
  const session = await auth()
  const isLoggedIn = !!session
  const isLoginPage = request.nextUrl.pathname === '/login'

  if (isLoggedIn && isLoginPage) {
    // ログイン済みなのにログイン画面に来たら → ダッシュボードへ
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  if (!isLoggedIn && !isLoginPage) {
    // 未ログインでログイン画面以外に来たら → ログインへ
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/dashboard/:path*', '/login'],
}