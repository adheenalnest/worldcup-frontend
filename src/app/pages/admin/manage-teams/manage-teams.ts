import { Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TeamService } from '../../../services/team.service';
import { Team } from '../../../models/team.model';

@Component({
  selector: 'app-manage-teams',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './manage-teams.html',
  styleUrl: './manage-teams.css'
})
export class ManageTeamsComponent implements OnInit {
  private teamService = inject(TeamService);
  private fb = inject(FormBuilder);

  teams = signal<Team[]>([]);
  loading = signal(true);
  showForm = signal(false);
  editingId = signal<number | null>(null);
  formLoading = signal(false);
  deleteLoading = signal<number | null>(null);
  confirmDeleteId = signal<number | null>(null);
  toastMessage = signal('');
  toastType = signal<'success' | 'error'>('success');

  teamForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    flagImage: ['', [Validators.required]]
  });

  get name() { return this.teamForm.get('name')!; }
  get flagImage() { return this.teamForm.get('flagImage')!; }

  ngOnInit(): void {
    this.loadTeams();
  }

  loadTeams(): void {
    this.loading.set(true);
    this.teamService.getTeams().subscribe({
      next: (teams) => {
        this.teams.set(teams || []);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.showToast('Failed to load teams.', 'error');
      }
    });
  }

  openAddForm(): void {
    this.editingId.set(null);
    this.teamForm.reset();
    this.showForm.set(true);
  }

  openEditForm(team: Team): void {
    this.editingId.set(team.id);
    this.teamForm.patchValue({ name: team.name, flagImage: team.flagImage });
    this.showForm.set(true);
  }

  cancelForm(): void {
    this.showForm.set(false);
    this.editingId.set(null);
    this.teamForm.reset();
  }

  onSubmit(): void {
    if (this.teamForm.invalid) {
      this.teamForm.markAllAsTouched();
      return;
    }

    this.formLoading.set(true);
    const id = this.editingId();

    const action$ = id !== null
      ? this.teamService.updateTeam(id, this.teamForm.value)
      : this.teamService.createTeam(this.teamForm.value);

    action$.subscribe({
      next: (res) => {
        this.formLoading.set(false);
        this.cancelForm();
        this.loadTeams();
        this.showToast(res.message || (id ? 'Team updated!' : 'Team added!'), 'success');
      },
      error: (err) => {
        this.formLoading.set(false);
        const msg = err?.error?.message || (id ? 'Failed to update team.' : 'Failed to add team.');
        this.showToast(typeof msg === 'string' ? msg : 'Operation failed.', 'error');
      }
    });
  }

  confirmDelete(teamId: number): void {
    this.confirmDeleteId.set(teamId);
  }

  cancelDelete(): void {
    this.confirmDeleteId.set(null);
  }

  deleteTeam(teamId: number): void {
    this.deleteLoading.set(teamId);
    this.confirmDeleteId.set(null);
    this.teamService.deleteTeam(teamId).subscribe({
      next: (res) => {
        this.deleteLoading.set(null);
        this.loadTeams();
        this.showToast(res.message || 'Team deleted!', 'success');
      },
      error: (err) => {
        this.deleteLoading.set(null);
        const msg = err?.error?.message || 'Failed to delete team.';
        this.showToast(typeof msg === 'string' ? msg : 'Delete failed.', 'error');
      }
    });
  }

  showToast(message: string, type: 'success' | 'error'): void {
    this.toastMessage.set(message);
    this.toastType.set(type);
    setTimeout(() => this.toastMessage.set(''), 3500);
  }
}
