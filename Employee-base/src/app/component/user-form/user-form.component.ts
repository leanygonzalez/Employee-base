import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  Validators,
  ReactiveFormsModule,
  FormGroup,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css'],
})
export class UserFormComponent implements OnInit {
  userForm: FormGroup;
  userId: number | null = null;
  isEditMode = false;
  pageTitle = 'Crear Usuario';

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.userForm = this.fb.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      image: [''],
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.userId = idParam ? Number(idParam) : null;
    this.isEditMode = !!this.userId;

    if (this.isEditMode && this.userId) {
      this.pageTitle = 'Editar Usuario';
      this.loadUserData(this.userId);
    }
  }

  loadUserData(id: number): void {
    this.userService.getUser(id).subscribe({
      next: (user) => {
        this.userForm.patchValue(user);
      },
      error: (err) => {
        console.error('Error al cargar el usuario:', err);
        this.router.navigate(['/home']);
      },
    });
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const userData: User = this.userForm.value;
    const operation =
      this.isEditMode && this.userId
        ? this.userService.updateUser(this.userId, userData)
        : this.userService.createUser(userData);

    operation.subscribe({
      next: () => {
        console.log(
          `Usuario ${this.isEditMode ? 'actualizado' : 'creado'} con éxito`
        );
        this.router.navigate(['/home']);
      },
      error: (err) =>
        console.error(
          `Error al ${this.isEditMode ? 'actualizar' : 'crear'} el usuario:`,
          err
        ),
    });
  }

  cancel(): void {
    this.router.navigate(['/home']);
  }
}
