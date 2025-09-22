import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';
import { Observable, EMPTY } from 'rxjs';
import Swal, { SweetAlertResult } from 'sweetalert2';
import { catchError } from 'rxjs/operators';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.css'],
})
export class UserDetailComponent implements OnInit {
  user$: Observable<User> | undefined;
  userId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.userId = +idParam;
      this.user$ = this.userService.getUser(this.userId).pipe(
        catchError((err) => {
          console.error('Error al cargar el detalle del usuario:', err);
          Swal.fire(
            'Error',
            'No se pudo cargar la información del usuario.',
            'error'
          );
          this.router.navigate(['/home']);
          return EMPTY;
        })
      );
    }
  }

  goToEdit(): void {
    if (this.userId) {
      this.router.navigate(['/user-form', this.userId]);
    }
  }

  deleteUser(): void {
    if (!this.userId) {
      return;
    }

    Swal.fire({
      title: '¿Estás seguro?',
      text: 'No podrás revertir esta acción.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, ¡eliminar!',
      cancelButtonText: 'Cancelar',
    }).then((result: SweetAlertResult) => {
      if (result.isConfirmed && this.userId) {
        this.userService.deleteUser(this.userId).subscribe({
          next: () => {
            Swal.fire(
              '¡Eliminado!',
              'El usuario ha sido eliminado.',
              'success'
            );
            this.router.navigate(['/home']);
          },
          error: (err) => {
            console.error('Error al eliminar usuario:', err);
            Swal.fire(
              'Error',
              'Hubo un problema al eliminar el usuario.',
              'error'
            );
          },
        });
      }
    });
  }
}
