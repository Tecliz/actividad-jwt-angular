# JwtAngular

Este proyecto fue generado con [Angular CLI](https://github.com/angular/angular-cli) versión 17.3.17.

## Actividad: Autenticación JWT

Se implementó un flujo de autenticación JWT completo, agregando lógica a los siguientes archivos base del proyecto:

### Archivos implementados

- **`src/app/auth/login/login.component.html`**: formulario reactivo con campos de usuario y contraseña, conectado mediante `formGroup` y `formControlName`. El botón de ingreso se deshabilita si el formulario es inválido.

- **`src/app/auth/login/login.component.ts`**: define el `FormGroup` (`formLogin`) usando `FormBuilder` con validadores `Validators.required`. El método `ingresar()` valida el formulario, llama a `AuthService.login()` y redirige a `/dashboard` si el login es exitoso.

- **`src/app/core/services/auth.service.ts`**: servicio de autenticación que realiza la petición `POST` a la API de [DummyJSON](https://dummyjson.com/docs/auth), guarda el `accessToken` recibido en `localStorage`, y expone los métodos `getToken()` y `logout()`.

- **`src/app/core/interceptors/auth.interceptor.ts`**: interceptor HTTP (`HttpInterceptor`) que agrega automáticamente el header `Authorization: Bearer <token>` a cada petición saliente cuando existe un token almacenado.

### API utilizada

Se utilizó la API pública [DummyJSON](https://dummyjson.com/docs/auth) para simular el backend de autenticación.

**Credenciales de prueba:**
- Usuario: `emilys`
- Contraseña: `emilyspass`

### Flujo de la aplicación

1. El usuario ingresa sus credenciales en `/login`.
2. `AuthService` envía la petición a `https://dummyjson.com/auth/login`.
3. Si es exitosa, el `accessToken` se guarda en `localStorage`.
4. El usuario es redirigido a `/dashboard`.
5. Cualquier petición HTTP posterior pasa por `AuthInterceptor`, que añade el token automáticamente en el header `Authorization`.
