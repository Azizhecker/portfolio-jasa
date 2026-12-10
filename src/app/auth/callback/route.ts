import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { customerDestination } from '@/lib/auth/customer-destination';

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code');
  const destination = customerDestination(request.nextUrl.searchParams.get('next') ?? '');
  const fail = new URL('/account', request.url);
  fail.searchParams.set('oauth_error', '1');
  fail.searchParams.set('next', destination);
  if (!code || request.nextUrl.searchParams.has('error')) return NextResponse.redirect(fail);
  try {
    const db = await createClient();
    const { data, error } = await db.auth.exchangeCodeForSession(code);
    if (!error && data.session) {
      return NextResponse.redirect(new URL(destination, request.url));
    }
  } catch {
    // Do not expose credentials or OAuth codes in error messages.
  }
  return NextResponse.redirect(fail);
}
