# 🔍 Lint Errors To Fix

**Status**: 138 errors, 4 warnings  
**Last Run**: October 11, 2025  
**Priority**: Medium (not blocking releases due to `continue-on-error: true`)

## Summary

The ESLint check is currently passing in CI but with errors. We should fix these to maintain code quality.

### Error Categories

1. **Unused Imports** (~60 errors)
   - Icons imported from `lucide-react` but never used
   - React components imported but not referenced

2. **Unused Variables** (~20 errors)
   - Variables declared but never used
   - Props destructured but not referenced

3. **TypeScript `any` Types** (~50 errors)
   - Need to replace `any` with proper types
   - Most common in component props and utility functions

4. **React Hooks Violations** (~5 warnings)
   - Missing dependencies in `useEffect`
   - Hook called in class component

5. **Other Issues** (~8 errors)
   - `@ts-ignore` instead of `@ts-expect-error`
   - Parsing errors
   - `var` instead of `let/const`

## Files with Most Errors

### High Priority (10+ errors)
- `src/components/ProjectPage/ProjectPage.tsx` - 15 errors
- `src/test/StyleTest.ts` - 14 errors  
- `src/test/BugTest.ts` - 9 errors
- `src/test/GoodCode.ts` - 5 errors

### Medium Priority (5-10 errors)
- `src/components/DeveloperFlow/DeveloperFlow.tsx` - 8 errors
- `src/components/ProjectPage/ProjectRequirements.tsx` - 8 errors
- `src/services/prReview/AIChatService.ts` - 7 errors
- `src/hooks/useAnalytics.ts` - 5 errors

### Low Priority (1-4 errors)
- Multiple component files with 1-4 errors each

## Action Plan

### Phase 1: Quick Wins (1-2 hours)
- [ ] Remove all unused imports (can be automated with ESLint --fix)
- [ ] Remove unused variables
- [ ] Fix `var` to `let/const`
- [ ] Change `@ts-ignore` to `@ts-expect-error`

### Phase 2: Type Safety (2-3 hours)
- [ ] Replace `any` types in test files
- [ ] Add proper types to component props
- [ ] Type utility function parameters

### Phase 3: React Best Practices (1 hour)
- [ ] Fix `useEffect` dependency arrays
- [ ] Move hook from class component to function

### Phase 4: Test Files Cleanup (1 hour)
- [ ] Fix parsing errors in test files
- [ ] Clean up intentional bad code examples
- [ ] Consider moving test files to proper test directory

## Commands to Fix

```bash
# Auto-fix what ESLint can fix automatically
pnpm run lint -- --fix

# Check remaining errors
pnpm run lint
```

## Notes

- The workflow continues even with lint errors (`continue-on-error: true`)
- This doesn't block releases but should be fixed for code quality
- Some errors in test files (`src/test/`) are intentional bad examples
- Consider setting up pre-commit hooks with Husky to prevent new lint errors

## Related Issues

- CI workflow allows lint failures: `.github/workflows/release.yml`
- ESLint config: `eslint.config.js`
- TypeScript config: `tsconfig.json`

---

**Next Steps**: Run `pnpm run lint -- --fix` locally to auto-fix ~50% of errors, then manually fix remaining type issues.
