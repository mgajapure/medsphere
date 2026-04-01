# 🏥 MEDSPHERE —  Project Context File

-----

## 📌 Project Overview

**MedSphere** is an enterprise-grade Healthcare and Hospital Business Management System.
It covers 18 functional modules spanning clinical, administrative, financial, and operational domains.
All modules are interconnected through a unified REST API layer with JWT-based Role-Based Access Control (RBAC).

-----

## 🛠️ Tech Stack

|Layer             |Technology                              |Version          |
|------------------|----------------------------------------|-----------------|
|Backend Framework |Spring Boot                             |4.0.5            |
|Backend Language  |Java                                    |21               |
|Spring Core       |Spring Framework                        |7.x              |
|Build Tool        |Gradle                                  |8.x (Kotlin DSL) |
|ORM               |Spring Data JPA + Hibernate             |Latest compatible|
|Database          |MySQL                                   |8.x              |
|Security          |Spring Security                         |7.x + JWT        |
|Validation        |Jakarta Validation + Hibernate Validator|Latest           |
|API Docs          |SpringDoc OpenAPI                       |3.x              |
|Frontend Framework|Angular                                 |21.2.x           |
|Frontend Language |TypeScript                              |5.x              |
|CSS Framework     |Tailwind CSS                            |4.2.2            |
|HTTP Client       |Angular HttpClient (built-in)           |—                |
|State Management  |Angular Signals (built-in)              |—                |
|Forms             |Signal Forms (Angular 21)               |—                |
|Testing (BE)      |JUnit 5 + Mockito                       |—                |
|Testing (FE)      |Vitest (Angular 21 default)             |—                |

-----

## ⚠️ Critical Coding Rules for Claude

### Spring Boot 4 / Java 21 Rules

- Always use `jakarta.*` — NEVER `javax.*`
- Use **Java records** for all DTOs (request/response objects)
- Use **`@ConfigurationProperties` with records** for config classes
- Use **`@HttpExchange`** for any external HTTP API calls (NOT Feign or RestTemplate)
- Enable **virtual threads** (Project Loom) in application config
- Use **Spring Security 7** patterns — no deprecated WebSecurityConfigurerAdapter
- Use **constructor injection** only — never `@Autowired` on fields
- Every controller method must return `ResponseEntity<T>`
- All API endpoints are prefixed `/api/v1/`
- Use **Spring Boot 4 native API versioning** — not URL path hacks

### Angular 21 Rules

- Use **Signals** for ALL state management — NO RxJS BehaviorSubjects or Subjects for state
- Use **Signal Forms** — NOT ReactiveFormsModule or FormsModule
- Use **standalone components** throughout — NO NgModules anywhere
- Use **new control flow syntax** in templates: `@if`, `@for`, `@switch` — NEVER `*ngIf`, `*ngFor`, `*ngSwitch`
- App is **fully zoneless** — no Zone.js dependency
- Use **Angular 21 `inject()` function** instead of constructor injection in components
- Use `HttpClient` directly in services — it is provided by default in Angular 21
- Every component must have `changeDetection: ChangeDetectionStrategy.OnPush`
- **No NgModules** — every component, pipe, and directive is standalone

### Tailwind CSS v4 Rules

- Configure theme using **`@theme` directive in CSS** — NO `tailwind.config.js`
- Import with `@import "tailwindcss"` — NOT `@tailwind base/components/utilities`
- Use **CSS variables** for all custom design tokens (`--color-*`, `--spacing-*`)
- Container queries use `@container` + `@sm:`, `@md:` variants
- Dark mode via `data-theme` attribute on `<html>` element

### MySQL 8 Rules

- All tables use `BIGINT UNSIGNED AUTO_INCREMENT` primary keys
- All tables include audit columns: `created_at`, `updated_at`, `created_by`, `updated_by`
- Use `DATETIME(6)` for timestamps (microsecond precision)
- All foreign keys are explicitly named: `fk_table_referencedtable`
- Always include indexes on columns used in WHERE, JOIN, and search queries
- Use `VARCHAR(255)` for names, `TEXT` for long content, `DECIMAL(15,2)` for money

-----

## 📁 Project Structure

```
medsphere/
│
├── backend/                                  ← Spring Boot 4 Gradle project
│   ├── build.gradle.kts                      ← Kotlin DSL Gradle build file
│   ├── settings.gradle.kts
│   ├── gradle/wrapper/
│   └── src/
│       ├── main/
│       │   ├── java/com/medsphere/
│       │   │   ├── MedSphereApplication.java ← Main class, enable virtual threads
│       │   │   │
│       │   │   ├── config/                   ← Global configuration
│       │   │   │   ├── SecurityConfig.java   ← Spring Security 7 + JWT config
│       │   │   │   ├── CorsConfig.java
│       │   │   │   ├── JpaConfig.java
│       │   │   │   └── OpenApiConfig.java
│       │   │   │
│       │   │   ├── security/                 ← Auth & RBAC
│       │   │   │   ├── JwtTokenProvider.java
│       │   │   │   ├── JwtAuthFilter.java
│       │   │   │   ├── UserDetailsServiceImpl.java
│       │   │   │   └── RolePermissionMatrix.java
│       │   │   │
│       │   │   ├── common/                   ← Shared across all modules
│       │   │   │   ├── exception/
│       │   │   │   │   ├── GlobalExceptionHandler.java
│       │   │   │   │   ├── ResourceNotFoundException.java
│       │   │   │   │   └── ValidationException.java
│       │   │   │   ├── dto/
│       │   │   │   │   ├── ApiResponse.java  ← Standard API response wrapper (record)
│       │   │   │   │   ├── PageResponse.java ← Paginated response wrapper (record)
│       │   │   │   │   └── ErrorResponse.java
│       │   │   │   ├── audit/
│       │   │   │   │   └── AuditableEntity.java ← Base entity with audit fields
│       │   │   │   └── utils/
│       │   │   │       └── MrnGenerator.java
│       │   │   │
│       │   │   └── modules/                  ← One package per module
│       │   │       ├── patient/              ← Module 01
│       │   │       │   ├── entity/
│       │   │       │   │   └── Patient.java
│       │   │       │   ├── repository/
│       │   │       │   │   └── PatientRepository.java
│       │   │       │   ├── service/
│       │   │       │   │   └── PatientService.java
│       │   │       │   ├── controller/
│       │   │       │   │   └── PatientController.java
│       │   │       │   └── dto/
│       │   │       │       ├── CreatePatientRequest.java   ← record
│       │   │       │       └── PatientResponse.java        ← record
│       │   │       │
│       │   │       ├── appointment/          ← Module 02
│       │   │       ├── opd/                  ← Module 03
│       │   │       ├── ipd/                  ← Module 04
│       │   │       ├── emergency/            ← Module 05
│       │   │       ├── emr/                  ← Module 06
│       │   │       ├── ot/                   ← Module 07
│       │   │       ├── lab/                  ← Module 08
│       │   │       ├── radiology/            ← Module 09
│       │   │       ├── pharmacy/             ← Module 10
│       │   │       ├── billing/              ← Module 11
│       │   │       ├── insurance/            ← Module 12
│       │   │       ├── inventory/            ← Module 13
│       │   │       ├── hr/                   ← Module 14
│       │   │       ├── finance/              ← Module 15
│       │   │       ├── facility/             ← Module 16
│       │   │       ├── analytics/            ← Module 17
│       │   │       └── admin/                ← Module 18
│       │   │
│       │   └── resources/
│       │       ├── application.yml           ← Main config
│       │       ├── application-dev.yml
│       │       └── application-prod.yml
│       │
│       └── test/
│           └── java/com/medsphere/
│               └── modules/                  ← Mirror of main modules for tests
│
└── frontend/                                 ← Angular 21 project
    ├── package.json
    ├── angular.json
    ├── tsconfig.json
    └── src/
        ├── styles.css                        ← @import "tailwindcss" + @theme tokens
        ├── main.ts                           ← bootstrapApplication (standalone)
        ├── app/
        │   ├── app.component.ts              ← Root standalone component
        │   ├── app.routes.ts                 ← Main router config (lazy loaded)
        │   │
        │   ├── core/                         ← App-wide singleton services
        │   │   ├── auth/
        │   │   │   ├── auth.service.ts       ← Login, logout, token management
        │   │   │   ├── auth.guard.ts         ← Route guard using Signals
        │   │   │   └── role.guard.ts         ← RBAC route guard
        │   │   ├── interceptors/
        │   │   │   ├── jwt.interceptor.ts    ← Attach Bearer token
        │   │   │   └── error.interceptor.ts  ← Global HTTP error handling
        │   │   └── layout/
        │   │       ├── shell.component.ts    ← Main app shell (sidebar + topbar)
        │   │       ├── sidebar.component.ts
        │   │       └── topbar.component.ts
        │   │
        │   ├── shared/                       ← Reusable standalone components
        │   │   ├── components/
        │   │   │   ├── data-table/           ← Generic paginated table component
        │   │   │   ├── form-field/           ← Styled input wrapper
        │   │   │   ├── modal/                ← Reusable modal dialog
        │   │   │   ├── badge/                ← Status badge (color-coded)
        │   │   │   ├── breadcrumb/
        │   │   │   ├── page-header/
        │   │   │   └── loading-spinner/
        │   │   ├── pipes/
        │   │   │   ├── date-format.pipe.ts
        │   │   │   └── currency-inr.pipe.ts
        │   │   └── models/
        │   │       ├── api-response.model.ts ← Mirror of backend ApiResponse record
        │   │       └── page-response.model.ts
        │   │
        │   └── modules/                      ← One folder per backend module
        │       ├── patient/                  ← Module 01
        │       │   ├── patient.routes.ts     ← Lazy-loaded child routes
        │       │   ├── services/
        │       │   │   └── patient.service.ts
        │       │   ├── models/
        │       │   │   └── patient.model.ts
        │       │   └── components/
        │       │       ├── patient-list/
        │       │       │   └── patient-list.component.ts
        │       │       ├── patient-form/
        │       │       │   └── patient-form.component.ts
        │       │       └── patient-detail/
        │       │           └── patient-detail.component.ts
        │       │
        │       ├── appointment/              ← Module 02
        │       ├── opd/                      ← Module 03
        │       ├── ipd/                      ← Module 04
        │       ├── emergency/                ← Module 05
        │       ├── emr/                      ← Module 06
        │       ├── ot/                       ← Module 07
        │       ├── lab/                      ← Module 08
        │       ├── radiology/                ← Module 09
        │       ├── pharmacy/                 ← Module 10
        │       ├── billing/                  ← Module 11
        │       ├── insurance/                ← Module 12
        │       ├── inventory/                ← Module 13
        │       ├── hr/                       ← Module 14
        │       ├── finance/                  ← Module 15
        │       ├── facility/                 ← Module 16
        │       ├── analytics/                ← Module 17
        │       └── admin/                    ← Module 18
```

-----

## 🔐 RBAC Roles

These are the exact role names used in Spring Security and Angular route guards:

|Role Constant               |Display Name          |Key Access                     |
|----------------------------|----------------------|-------------------------------|
|`ROLE_SUPER_ADMIN`          |Super Administrator   |Full system access             |
|`ROLE_HOSPITAL_ADMIN`       |Hospital Administrator|All modules, no system config  |
|`ROLE_DOCTOR`               |Doctor / Consultant   |Clinical modules, own patients |
|`ROLE_NURSE`                |Registered Nurse      |Nursing tasks, vitals, MAR     |
|`ROLE_RECEPTIONIST`         |Receptionist          |Registration, appointments     |
|`ROLE_PHARMACIST`           |Pharmacist            |Pharmacy module                |
|`ROLE_LAB_TECHNICIAN`       |Lab Technician        |LIS module                     |
|`ROLE_RADIOLOGIST`          |Radiologist           |RIS/PACS module                |
|`ROLE_BILLING_OFFICER`      |Billing Officer       |Billing, payments              |
|`ROLE_INSURANCE_COORDINATOR`|Insurance Coordinator |Claims module                  |
|`ROLE_INVENTORY_MANAGER`    |Inventory Manager     |Inventory, procurement         |
|`ROLE_HR_OFFICER`           |HR Officer            |HR module                      |
|`ROLE_ACCOUNTANT`           |Accountant            |Finance module                 |
|`ROLE_DEPARTMENT_HEAD`      |Department Head       |Own dept reports + scheduling  |
|`ROLE_CFO`                  |CFO                   |Finance, billing, approvals    |
|`ROLE_CMO`                  |CMO                   |Clinical quality, credentialing|
|`ROLE_CEO`                  |CEO                   |Executive dashboards           |
|`ROLE_IT_ADMIN`             |IT Administrator      |Module 18 only                 |

-----

## 🌐 API Conventions

### Standard Response Wrapper

Every API response uses this structure (Java record):

```java
public record ApiResponse<T>(
    boolean success,
    String message,
    T data,
    LocalDateTime timestamp
) {}
```

### Pagination

```
GET /api/v1/patients?page=0&size=20&sort=createdAt,desc&search=john
```

Returns `PageResponse<T>` with: `content`, `totalElements`, `totalPages`, `currentPage`, `pageSize`

### HTTP Status Codes Used

|Situation               |Status                   |
|------------------------|-------------------------|
|Successful GET / fetch  |200 OK                   |
|Successful POST / create|201 Created              |
|Successful PUT / update |200 OK                   |
|Successful DELETE       |204 No Content           |
|Validation error        |400 Bad Request          |
|Unauthorized (no token) |401 Unauthorized         |
|Forbidden (wrong role)  |403 Forbidden            |
|Resource not found      |404 Not Found            |
|Server error            |500 Internal Server Error|

### Endpoint Naming Pattern

```
GET    /api/v1/{module}           → list (paginated)
POST   /api/v1/{module}           → create
GET    /api/v1/{module}/{id}      → get by id
PUT    /api/v1/{module}/{id}      → update
DELETE /api/v1/{module}/{id}      → delete
GET    /api/v1/{module}/search    → search with filters
POST   /api/v1/{module}/{id}/actions/{action}  → specific actions
```

-----

## 💾 Database Conventions

### Base Entity Pattern (all tables extend this)

```java
@MappedSuperclass
public abstract class AuditableEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @CreatedDate private LocalDateTime createdAt;
    @LastModifiedDate private LocalDateTime updatedAt;
    @CreatedBy private String createdBy;
    @LastModifiedBy private String updatedBy;
    private boolean deleted = false;  // soft delete flag
}
```

### Naming Conventions

- Tables: `snake_case` plural (e.g. `patient_registrations`, `lab_orders`)
- Columns: `snake_case` (e.g. `first_name`, `date_of_birth`)
- Foreign keys: `fk_{table}_{referenced_table}` (e.g. `fk_appointments_patients`)
- Indexes: `idx_{table}_{column}` (e.g. `idx_patients_mrn`)

-----

## 🔑 Authentication Flow

1. `POST /api/v1/auth/login` → returns `{ accessToken, refreshToken, expiresIn, user }`
1. Frontend stores tokens in memory (access) and localStorage (refresh)
1. JWT interceptor attaches `Authorization: Bearer <token>` to every request
1. `POST /api/v1/auth/refresh` → returns new access token using refresh token
1. On 401 response → interceptor auto-refreshes and retries the request
1. JWT payload contains: `userId`, `username`, `roles[]`, `facilityId`

-----

## 🎨 Design System (Tailwind v4)

### Theme Tokens (defined in styles.css)

```css
@import "tailwindcss";

@theme {
  /* Brand Colors */
  --color-primary-50: #eff6ff;
  --color-primary-100: #dbeafe;
  --color-primary-500: #3b82f6;
  --color-primary-600: #2563eb;
  --color-primary-700: #1d4ed8;
  --color-primary-900: #1e3a5f;

  /* Clinical Status Colors */
  --color-critical: #dc2626;
  --color-urgent: #ea580c;
  --color-stable: #16a34a;
  --color-pending: #ca8a04;
  --color-discharged: #6b7280;

  /* Sidebar */
  --color-sidebar-bg: #0f172a;
  --color-sidebar-text: #94a3b8;
  --color-sidebar-active: #3b82f6;

  /* Typography */
  --font-sans: 'Inter', system-ui, sans-serif;
}
```

### Component Class Patterns

```
Buttons:    btn-primary | btn-secondary | btn-danger | btn-ghost
Badges:     badge-critical | badge-stable | badge-pending | badge-urgent
Cards:      card (base) | card-header | card-body | card-footer
Tables:     data-table | table-header | table-row | table-cell
Forms:      form-field | form-label | form-input | form-error
```

-----

## 📦 Gradle build.gradle.kts Template

```kotlin
plugins {
    java
    id("org.springframework.boot") version "4.0.5"
    id("io.spring.dependency-management") version "1.1.7"
}

group = "com.medsphere"
version = "1.0.0"

java {
    toolchain { languageVersion = JavaLanguageVersion.of(21) }
}

repositories { mavenCentral() }

dependencies {
    // Core
    implementation("org.springframework.boot:spring-boot-starter-web")
    implementation("org.springframework.boot:spring-boot-starter-data-jpa")
    implementation("org.springframework.boot:spring-boot-starter-security")
    implementation("org.springframework.boot:spring-boot-starter-validation")
    implementation("org.springframework.boot:spring-boot-starter-actuator")

    // Database
    runtimeOnly("com.mysql:mysql-connector-j")

    // JWT
    implementation("io.jsonwebtoken:jjwt-api:0.12.6")
    runtimeOnly("io.jsonwebtoken:jjwt-impl:0.12.6")
    runtimeOnly("io.jsonwebtoken:jjwt-jackson:0.12.6")

    // API Docs
    implementation("org.springdoc:springdoc-openapi-starter-webmvc-ui:3.0.0")

    // Utilities
    implementation("org.mapstruct:mapstruct:1.6.3")
    annotationProcessor("org.mapstruct:mapstruct-processor:1.6.3")

    // Test
    testImplementation("org.springframework.boot:spring-boot-starter-test")
    testImplementation("org.springframework.security:spring-security-test")
}

// Enable virtual threads
tasks.withType<org.springframework.boot.gradle.tasks.run.BootRun> {
    jvmArgs("-Dspring.threads.virtual.enabled=true")
}
```

-----

## 🅰️ Angular 21 Component Template

```typescript
// Standard pattern for all MedSphere components
import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ms-example',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (loading()) {
      <ms-loading-spinner />
    } @else {
      @for (item of items(); track item.id) {
        <div>{{ item.name }}</div>
      }
    }
  `
})
export class ExampleComponent {
  private readonly service = inject(ExampleService);

  items = signal<Item[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);
}
```

-----

## 📋 18 Modules Quick Reference

|# |Module                  |Package              |Route          |
|--|------------------------|---------------------|---------------|
|01|Patient Registration    |`modules/patient`    |`/patients`    |
|02|Appointment & Scheduling|`modules/appointment`|`/appointments`|
|03|OPD Management          |`modules/opd`        |`/opd`         |
|04|IPD Management          |`modules/ipd`        |`/ipd`         |
|05|Emergency Department    |`modules/emergency`  |`/emergency`   |
|06|EMR                     |`modules/emr`        |`/emr`         |
|07|Operation Theater       |`modules/ot`         |`/ot`          |
|08|Laboratory (LIS)        |`modules/lab`        |`/lab`         |
|09|Radiology (RIS/PACS)    |`modules/radiology`  |`/radiology`   |
|10|Pharmacy                |`modules/pharmacy`   |`/pharmacy`    |
|11|Billing & RCM           |`modules/billing`    |`/billing`     |
|12|Insurance & Claims      |`modules/insurance`  |`/insurance`   |
|13|Inventory & Supply Chain|`modules/inventory`  |`/inventory`   |
|14|HR & Staff              |`modules/hr`         |`/hr`          |
|15|Finance & Accounting    |`modules/finance`    |`/finance`     |
|16|Facility & Assets       |`modules/facility`   |`/facility`    |
|17|Analytics & BI          |`modules/analytics`  |`/analytics`   |
|18|Admin & System Config   |`modules/admin`      |`/admin`       |

-----

## 🚀 Current Development Status

> **Update this section as you complete work.**

### Completed

- [ ] Backend project scaffold
- [ ] Frontend project scaffold
- [ ] JWT auth system (backend)
- [ ] Auth guard + JWT interceptor (frontend)
- [ ] App shell layout (sidebar + topbar)
- [ ] Module 01 — Patient Registration

### In Progress

- [ ] *(update this)*

### Next Up

- [ ] *(update this)*

-----

## 💬 How to Use This File With Claude

1. **Always paste this entire file** at the start of a new Claude conversation
1. **Then state your task**, e.g.:

> “Using the conventions in my context file, build the Patient Registration Form component — Angular 21, Signal Forms, Tailwind v4. It submits to POST /api/v1/patients.”
1. **Update the ‘Development Status’ section** as you complete modules so Claude knows what’s done
1. **Reference existing code** — paste relevant files so Claude stays consistent with what’s already built

-----

*MedSphere Context File v1.0 — Spring Boot 4.0.5 | Angular 21 | MySQL 8 | Tailwind CSS 4.2.2 | Gradle*
