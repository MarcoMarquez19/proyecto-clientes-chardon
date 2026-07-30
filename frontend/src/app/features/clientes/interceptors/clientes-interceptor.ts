import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core'; // <-- 1. Añadir PLATFORM_ID
import { isPlatformBrowser } from '@angular/common'; // <-- 2. Añadir isPlatformBrowser
import { TokenService } from '../../auth/token.service';

export const clientesInterceptor: HttpInterceptorFn = (req, next) => {
  const platformId = inject(PLATFORM_ID); // <-- 3. Identificar el entorno
  
  // 4. Si estamos en el navegador, aplicamos la lógica del token
  if (isPlatformBrowser(platformId)) {
    const tokenService = inject(TokenService);
    const token = tokenService.getToken();

    console.log('[Interceptor] URL:', req.url);
    console.log('[Interceptor] Token presente:', !!token);

    if (token) {
      const clonedReq = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log('[Interceptor] Header Authorization añadido');
      return next(clonedReq);
    }
  }

  // Si estamos en el servidor o no hay token, pasa directo
  console.log('[Interceptor] Sin token o ejecutando en el servidor');
  return next(req);
};