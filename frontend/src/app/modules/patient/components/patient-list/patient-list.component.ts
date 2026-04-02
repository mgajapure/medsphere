import { Component, inject, signal, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { Patient } from '../../models/patient.model';
import { PageResponse } from '../../../../shared/models/page-response.model';

@Component({
  selector: 'ms-patient-list',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6">
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold text-gray-900">Patients</h1>
        <a routerLink="new" class="btn-primary">Add Patient</a>
      </div>
      @if (loading()) {
        <div class="text-center py-8">Loading...</div>
      } @else {
        <div class="data-table">
          @for (patient of patients(); track patient.id) {
            <div class="table-row">
              <span>{{ patient.mrn }}</span>
              <span>{{ patient.firstName }} {{ patient.lastName }}</span>
              <span>{{ patient.contactNumber }}</span>
              <a [routerLink]="[patient.id]">View</a>
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class PatientListComponent implements OnInit {
  private readonly patientService = inject(PatientService);

  patients = signal<Patient[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  ngOnInit() {
    this.loading.set(true);
    this.patientService.getAll().subscribe({
      next: (res) => {
        this.patients.set(res.data.content);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.message);
        this.loading.set(false);
      },
    });
  }
}
