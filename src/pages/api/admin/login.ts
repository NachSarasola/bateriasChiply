import type { APIRoute } from 'astro';
import { generarSesion } from '../../../lib/auth';

export const POST: APIRoute = async (context) => {
  const form = await context.request.formData();
  const password = String(form.get('password') ?? '');
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? '';
  const ADMIN_SECRET = process.env.ADMIN_SECRET ?? '';

  // Sin las dos variables el panel queda cerrado: una clave vacia o una firma con
  // secreto vacio dejarian entrar a cualquiera.
  if (!ADMIN_PASSWORD || ADMIN_SECRET.length < 16 || password !== ADMIN_PASSWORD) {
    return context.redirect('/admin/login?error=1');
  }

  context.cookies.set('sesion', await generarSesion(ADMIN_SECRET), {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60,
  });

  return context.redirect('/admin/baterias');
};
