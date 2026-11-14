# BloodLink

A NestJS REST API that connects blood donors, hospitals and patients.
Course project for CSC4161 (Advance Programming in Web Technology), built with NestJS, TypeORM and PostgreSQL.

## Team

| Member | Role | Tables owned | Name |
| ------ | ---- | ------------ | ---- |
| Member 1 | ADMIN | users, hospitals, hospital_staff, abuse_reports | (name) |
| Member 2 | HOSPITAL_STAFF | blood_inventory, inventory_thresholds, donation_camps, donations, inventory_transactions | (name) |
| Member 3 | DONOR | donor_profiles, donor_locations, request_responses, camp_registrations | (name) |
| Member 4 | REQUESTER | patients, blood_requests, request_notes, request_reviews | (name) |

## Requirements

- Node.js 24
- PostgreSQL 18 with an empty database named `bloodlink`

## Setup

1. Clone the repository and run `npm install`.
2. Copy `.env.example` to `.env` and fill in your own `DB_PASSWORD`. Never commit `.env`.
3. Start the API with `npm run start:dev`. It runs on `http://localhost:3000`.

## Scripts

- `npm run start:dev` starts the API with auto-reload.
- `npm run lint` runs the code checker.
- `npm run build` compiles the project.
- `npm run test` runs the tests.