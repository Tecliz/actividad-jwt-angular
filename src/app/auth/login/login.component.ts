import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})

export class LoginComponent {

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) { }

  formLogin = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  ingresar() {
    console.log('Formulario válido:', this.formLogin.valid);
    console.log('Valores:', this.formLogin.value);

    if (this.formLogin.invalid) {
      return;
    }

    this.authService.login(this.formLogin.value as any).subscribe({
      next: (res) => {
        console.log('Login exitoso:', res);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error('Error al iniciar sesión', err);
      }
    });
  }

}