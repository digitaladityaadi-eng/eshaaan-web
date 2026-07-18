# CONTRIBUTING.md

## Branching Strategy
- `main` -> production (auto-deploys via Vercel)
- `dev` -> staging/preview
- Feature branches: `feature/<short-description>`

## Commit Convention
Use Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `test:`

## Pull Request Checklist
- [ ] TypeScript compiles with no errors
- [ ] Vitest tests pass
- [ ] Playwright e2e passes for affected flows
- [ ] No hardcoded secrets or API keys
- [ ] Updated relevant docs (DESIGN.md/API_SPEC.md) if schema or endpoints changed

## Code Review Rules
- All PRs require at least one review before merge to dev
- Any change to Supabase schema requires a corresponding migration file
- Any new WhatsApp template requires client approval before use in production
