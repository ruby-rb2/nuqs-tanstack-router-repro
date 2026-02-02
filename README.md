# nuqs + TanStack Router - Search Params Bug Reproduction

This sandbox demonstrates the bug where search params from a pending navigation (next URL) cause re-renders of the current page during browser back navigation.

## The Bug

When using `shallow: true` with nuqs in TanStack Router:
1. Navigate to Filter Page with filters (e.g., `?color=red,blue&size=M`)
2. Navigate to Product Page (e.g., `?id=123`)
3. Click browser BACK button
4. **BUG**: The Filter Page briefly sees Product Page's params (`id=123`) before unmounting
5. This triggers unwanted API calls and re-renders

## The Fix

Remove `shallow: true` from nuqs options:

```tsx
// ❌ WITH BUG
useQueryState('color', parseAsArrayOf(parseAsString)
  .withOptions({ history: 'push', shallow: true })
)

// ✅ FIXED
useQueryState('color', parseAsArrayOf(parseAsString)
  .withOptions({ history: 'push' })
)
```

## Testing the Fix

In `src/routes/filters.tsx`, line 19:
- Set `const useShallow = true` to see the bug
- Set `const useShallow = false` to see the fix

## How to Run

```bash
npm install
npm run dev
```

Then:
1. Click "Filter Page" link
2. Click "Product Page" link
3. Click browser BACK button
4. Watch the Console Logs section

### Expected Behavior (Bug - with shallow: true)
- You'll see Filter Page unmount with empty filters or Product Page params
- Unwanted API calls are triggered

### Expected Behavior (Fixed - without shallow)
- Filter Page unmounts with its original filters intact
- No unwanted API calls

## Technical Details

- **React**: 19.0.0
- **TanStack Router**: 1.141.6
- **nuqs**: PR #1316 (with startTransition fix)
- **React Query**: 5.x

The issue occurs because `shallow: true` forces synchronous URL updates that bypass React's transition system, making the `startTransition` fix in nuqs PR #1316 ineffective.
