import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ApiResponse } from '../../../shared/models/api-response.model';
import { PageResponse } from '../../../shared/models/page-response.model';
import { Patient, CreatePatientRequest } from '../models/patient.model';

@Injectable({ providedIn: 'root' })
export class PatientService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/v1/patients';

  getAll(page = 0, size = 20, search = '') {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('search', search);
    return this.http.get<ApiResponse<PageResponse<Patient>>>(this.apiUrl, { params });
  }

  getById(id: number) {
    return this.http.get<ApiResponse<Patient>>(`${this.apiUrl}/${id}`);
  }

  create(request: CreatePatientRequest) {
    return this.http.post<ApiResponse<Patient>>(this.apiUrl, request);
  }

  update(id: number, request: Partial<CreatePatientRequest>) {
    return this.http.put<ApiResponse<Patient>>(`${this.apiUrl}/${id}`, request);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
