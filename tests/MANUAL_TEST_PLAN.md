# Manual end-to-end test plan

## Food logging
1. Open the tracker with an empty or test browser profile.
2. Add a meal with known calories and macros.
3. Confirm the food appears in the table.
4. Confirm daily totals and progress indicators update.
5. Remove the meal and confirm totals return to their prior values.

## Weight logging
1. Enter a valid weight.
2. Save it.
3. Confirm the latest weight and remaining-to-goal values update.
4. Confirm a point appears on the weight chart.

## History and export
1. Log food on more than one date (using a test profile or controlled system date).
2. Confirm calorie history shows only logged dates.
3. Export JSON.
4. Parse the file as JSON and confirm it includes profile, targets and days.

## Responsive and accessibility checks
1. Test at desktop and mobile widths.
2. Navigate forms with the keyboard.
3. Confirm focus indicators are visible.
4. Enable reduced motion and confirm animations are reduced.
