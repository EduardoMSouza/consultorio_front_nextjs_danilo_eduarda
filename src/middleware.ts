// src/middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Rotas públicas que não requerem autenticação
 */
const PUBLIC_ROUTES = [
  '/',
  '/login',
  '/register',
  '/forgot-password',
];

/**
 * Rotas protegidas que requerem autenticação
 */
const PROTECTED_ROUTES = [
  '/Dashboard',
  '/dentistas',
  '/pacientes',
  '/agendamentos',
  '/consultas',
  '/prontuarios',
  '/financeiro',
  '/relatorios',
  '/configuracoes',
  '/perfil',
];

/**
 * Verifica se a rota é pública
 */
function isPublicRoute(pathname: string): boolean {
  return PUBLIC_ROUTES.some(route => {
    // Exact match
    if (route === pathname) return true;
    // Starts with match (for nested routes)
    if (pathname.startsWith(`${route}/`)) return true;
    return false;
  });
}

/**
 * Verifica se a rota é protegida
 */
function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_ROUTES.some(route => {
    // Exact match
    if (route === pathname) return true;
    // Starts with match (for nested routes)
    if (pathname.startsWith(`${route}/`)) return true;
    return false;
  });
}

/**
 * Valida se o token JWT tem o formato correto
 */
function isValidJWTFormat(token: string): boolean {
  if (!token) return false;
  const parts = token.split('.');
  return parts.length === 3;
}

/**
 * Verifica se o token JWT está expirado
 */
function isTokenExpired(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    if (!payload.exp) return true;

    // Verifica se o token expira nos próximos 5 minutos
    const expirationTime = payload.exp * 1000;
    const currentTime = Date.now();
    const fiveMinutes = 5 * 60 * 1000;

    return expirationTime - currentTime < fiveMinutes;
  } catch (error) {
    console.error('Erro ao verificar expiração do token:', error);
    return true;
  }
}

/**
 * Middleware principal
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Obter tokens do localStorage (via cookie ou header)
  const accessToken = request.cookies.get('accessToken')?.value ||
      request.headers.get('authorization')?.replace('Bearer ', '');

  // Log para debug (remover em produção)
  if (process.env.NODE_ENV === 'development') {
    console.log('[Middleware] Path:', pathname);
    console.log('[Middleware] Has Token:', !!accessToken);
  }

  // Se é rota raiz (/)
  if (pathname === '/') {
    if (accessToken && isValidJWTFormat(accessToken) && !isTokenExpired(accessToken)) {
      // Usuário autenticado, redireciona para Dashboard
      return NextResponse.redirect(new URL('/Dashboard', request.url));
    } else {
      // Usuário não autenticado, redireciona para login
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // Se é rota pública
  if (isPublicRoute(pathname)) {
    // Se está na página de login E tem token válido, redireciona para Dashboard
    if (pathname === '/login' && accessToken && isValidJWTFormat(accessToken) && !isTokenExpired(accessToken)) {
      const redirectParam = request.nextUrl.searchParams.get('redirect');

      // Se tem redirect parameter e é uma rota válida
      if (redirectParam && redirectParam.startsWith('/') && !redirectParam.startsWith('/login')) {
        return NextResponse.redirect(new URL(redirectParam, request.url));
      }

      return NextResponse.redirect(new URL('/Dashboard', request.url));
    }

    // Permitir acesso às rotas públicas
    return NextResponse.next();
  }

  // Se é rota protegida
  if (isProtectedRoute(pathname)) {
    // Verificar se tem token
    if (!accessToken) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Verificar formato do token
    if (!isValidJWTFormat(accessToken)) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      loginUrl.searchParams.set('error', 'invalid_token');

      // Limpar token inválido
      const response = NextResponse.redirect(loginUrl);
      response.cookies.delete('accessToken');
      response.cookies.delete('refreshToken');

      return response;
    }

    // Verificar se o token está expirado
    if (isTokenExpired(accessToken)) {
      // Token expirado, redirecionar para login
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      loginUrl.searchParams.set('error', 'token_expired');

      return NextResponse.redirect(loginUrl);
    }

    // Token válido, permitir acesso
    return NextResponse.next();
  }

  // Para rotas não definidas, permitir acesso (Next.js vai lidar com 404)
  return NextResponse.next();
}

/**
 * Configuração do matcher
 * Define quais rotas o middleware deve processar
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, etc)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};