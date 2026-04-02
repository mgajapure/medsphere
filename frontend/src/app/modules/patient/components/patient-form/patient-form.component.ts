import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'ms-patient-form',
  standalone: true,
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="p-6"><h1 class="text-2xl font-bold">Patient Form</h1></div>`,
})
export class PatientFormComponent {}
