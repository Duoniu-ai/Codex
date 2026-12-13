# WBS-PG-029 Font Size Evidence Analysis

## Observation

The archived `MATRIX.json` has:

```json
"inputFontSizes": []
```

for all 12 locale/viewport rows in both the development-run evidence and the
built-artifact evidence.

## Mechanism

`scripts/ui/verify-wbs-pg-029-card.mjs` computes the field as:

```js
const inputs = [...document.querySelectorAll(
  'input:not([type="hidden"]),select,textarea',
)].filter(visible)

inputFontSizes: width <= 640
  ? inputs.map((node) => Number.parseFloat(getComputedStyle(node).fontSize))
  : []
```

Consequences:

- Four desktop/tablet widths intentionally produce an empty array:
  `1440`, `1280`, `1024`, `768`.
- At `390` and `320`, the page defaults to the visitor-IP mode.
- The fixed-IP form is conditional:

  ```vue
  <form v-if="source === 'fixed'" class="fixed-ip">
    <input class="fixed-ip__input" ...>
  </form>
  ```

- The default matrix run does not click `指定 IP`, so no fixed-IP input exists.
- The page had no other visible `input`, `select` or `textarea` controls.
- Therefore the mobile arrays are also empty.

The failure check is:

```js
if (metrics.inputFontSizes.some((size) => size < 16)) {
  failures.push('input font below 16px')
}
```

For an empty array, `.some(...)` returns `false`. This is a vacuous pass, not a
measurement of a 16px font.

## Source of the 16px Claim

The functional runner changes modes before measuring:

```js
await controls.getByRole('button', { name: '指定 IP', exact: true }).click()
const fixedInput = page.locator('input.fixed-ip__input')
await fixedInput.fill('10.0.0.1')
await controls.getByRole('button', { name: '检测并生成', exact: true }).click()
const fixedInputFont = await fixedInput.evaluate(
  (node) => Number.parseFloat(getComputedStyle(node).fontSize),
)
```

It then records:

```js
fixedInputTouchFont: fixedInputFont >= 16
```

`FUNCTIONAL.json` reports `"fixedInputTouchFont": true` for both the development
run and the built-artifact run.

The mobile CSS explicitly sets the fixed input to 16px:

```css
@media (max-width: 640px) {
  .section-tools .fixed-ip__input {
    width: 100%;
    font-size: 16px;
  }
}
```

## Review Conclusion

- `MATRIX.json` empty arrays are expected because of conditional rendering and
  the desktop collection guard.
- `MATRIX.json` cannot independently prove the 16px statement.
- `FUNCTIONAL.json` plus the CSS rule support the original report claim.
- For stronger future evidence, `FUNCTIONAL.json` should retain the numeric
  computed value (for example `"fixedInputFontPx": 16`) in addition to the
  boolean.
