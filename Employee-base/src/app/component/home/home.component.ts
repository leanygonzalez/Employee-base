import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';
import Swal, { SweetAlertResult } from 'sweetalert2';

type UserViewModel = User & { fullName: string };

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  users: UserViewModel[] = [];

  constructor(private userService: UserService, private router: Router) {}

 ngOnInit(): void {
  this.userService.getUsers().subscribe({
    next: (users: User[]) => {
      this.users = users.map(u => ({
        ...u,
        fullName: `${u.first_name} ${u.last_name}`
      }));
      console.log('👤 Usuarios cargados:', this.users);
    },
    error: (err) => {
      console.error('❌ Error al cargar usuarios:', err);
    }
  });
}

  viewUser(id: number) {
    this.router.navigate(['/user', id]);
  }

  updateUser(id: number) {
    this.router.navigate(['/user-form', id]);
  }

  deleteUser(id: number) {
    Swal.fire({
      title: '¿Estás seguro?',
      text: "No podrás revertir esta acción.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, ¡eliminar!',
      cancelButtonText: 'Cancelar'
    }).then((result: SweetAlertResult) => {
      if (result.isConfirmed) {
        this.userService.deleteUser(id).subscribe({
          next: () => {
            this.users = this.users.filter(u => u.id !== id);
            Swal.fire(
              '¡Eliminado!',
              'El usuario ha sido eliminado.',
              'success'
            );
          },
          error: (err) => {
            console.error('Error al eliminar usuario:', err);
            Swal.fire(
              'Error',
              'Hubo un problema al eliminar el usuario.',
              'error'
            );
          }
        });
      }
    });
  }
}
