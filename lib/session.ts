import { cookies } from 'next/headers'

export async function createSession(adminId: string) {
  const cookieStore = await cookies()
  cookieStore.set('admin_session', adminId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 1 week
  })
}

export async function getSession() {
  const cookieStore = await cookies()
  return cookieStore.get('admin_session')?.value
}

export async function deleteSession() {
  const cookieStore = await cookies()
  cookieStore.delete('admin_session')
}
