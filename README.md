# WorkSphere — Role-Based Project Workspace

Responsive Next.js App Router demo for Platform Administrators, Organization Owners, Project Managers and Members.

## Setup
- Node.js 18.17+ (Node.js 20 LTS recommended) and npm required.
- Run `npm install`.
- Copy `.env.example` to `.env.local`; set `AUTH_SECRET` to a unique random value of 32+ characters.
- Run `npm run dev`; open `http://localhost:3000/login`.
- Run `npm test` and `npm run build` before submission.

## Demo accounts
| Role | Email | Password |
|---|---|---|
| Platform Administrator | admin@worksphere.test | Admin123! |
| Organization Owner | owner@worksphere.test | Owner123! |
| Project Manager | manager@worksphere.test | Manager123! |
| Member | member@worksphere.test | Member123! |

Demo credentials are for local assessment only.

## Features and design
- Role-specific App Router layouts and protected pages.
- Server Components render dashboards and read session cookies; Client Components handle interactive login/project forms.
- Accessible navigation labels, visible focus states and status/error announcements.
- Zod validates incoming login and project data.
- Signed JWT session in an HttpOnly, SameSite cookie; eight-hour expiry.
- Middleware protects pages; API handlers repeat authorization checks.
- Safe generic errors are returned without exposing stack traces or secrets.

## API
- `POST /api/auth/login`: validates credentials and issues session cookie.
- `GET /api/auth/logout`: clears session cookie.
- `GET /api/projects`: authenticated directory; member role is denied.
- `POST /api/projects`: admin, owner and project manager only; validates project payload.

Example JSON: `{"name":"Customer Portal","organization":"Acme Studio","description":"Phase one"}`

## Tests
`npm test` runs Jest tests for successful role policy, denied access, boundary access, valid project input, invalid project name and malformed email. These test files are included; run them locally and capture the actual terminal output for assessment evidence.

## Demonstration sequence
1. Sign in as Owner and create a project.
2. Sign in as Project Manager and verify project access.
3. Sign in as Member; verify create form is absent and direct project API requests are rejected with 403.
4. Attempt `/admin` as Member and verify Access Denied.
5. Run tests and production build.

## Important limitations
The demo uses in-memory users/projects and resets data when the server restarts. Credentials are fixed demo fixtures, not production authentication. A production release needs a database, password hashing, tenant-level data isolation, rate limiting, audit logs and managed secrets.

## GitHub submission
```bash
git init
git add .
git commit -m "chore: scaffold WorkSphere Next.js app"
git add src/lib src/app/api
git commit -m "feat: implement session auth and project API"
git add src/components src/app
git commit -m "feat: add role-specific dashboards"
git add README.md
git commit -m "test: add validation and authorization tests with docs"
git branch -M main
git remote add origin <your-github-repository-url>
git push -u origin main
```
