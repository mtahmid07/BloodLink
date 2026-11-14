## What this PR does


## How to test (endpoints and test accounts)


## Checklist
- [ ] Create and Update DTOs with class-validator rules
- [ ] Errors return the shared shape (404, 409, 403) and never a stack trace
- [ ] Every route has @Roles (or is deliberately public)
- [ ] No .env, secrets or console.log committed
- [ ] npm run lint and npm run build pass locally

Closes #