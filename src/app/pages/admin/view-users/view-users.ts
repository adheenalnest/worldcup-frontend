import { Component, inject, signal, OnInit } from '@angular/core';
import { AdminService } from '../../../services/admin.service';
import { AdminUser } from '../../../models/vote.model';

@Component({
  selector: 'app-view-users',
  standalone: true,
  imports: [],
  templateUrl: './view-users.html',
  styleUrl: './view-users.css'
})
export class ViewUsersComponent implements OnInit {
  private adminService = inject(AdminService);

  users = signal<AdminUser[]>([]);
  loading = signal(true);
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading.set(true);
    this.adminService.getUsers().subscribe({
      next: (users) => {
        this.users.set(users || []);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('Failed to load users.');
      }
    });
  }
}
