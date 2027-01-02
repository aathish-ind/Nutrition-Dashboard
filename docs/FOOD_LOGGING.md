# Food logging guide

## Record the portion you ate
A nutrition label may describe a serving, 100 g, or the whole package. Match the logged values to the amount consumed.

## Use consistent units
- Energy: kcal
- Protein: grams
- Carbohydrates: grams
- Fat: grams

## Scale a saved serving correctly
When using `food-database.json`, nutrition values describe the exact serving quantity and unit recorded for that food. Calculate a portion using:

`portion nutrition = saved serving nutrition × (amount eaten ÷ saved serving amount)`

Only scale compatible units. A gram quantity must not be compared with a millilitre serving unless the database explicitly provides a gram weight for that serving. Do not guess a missing portion or substitute raw-food values for cooked-food values.

## Practical workflow
1. Identify the food and portion.
2. Read the package label or use a reliable nutrition reference.
3. Calculate values for the portion consumed.
4. Add the entry to the correct day.
5. Review totals for obvious mistakes.

## Common errors
- Logging dry rice values for cooked rice portions, or vice versa.
- Forgetting cooking oil, sauces, drinks or snacks.
- Entering package calories while logging only part of the package.
- Confusing kilojoules (kJ) with kilocalories (kcal).
- Mixing serving units or assuming a cooked portion weighs the same as its dry ingredients.

When estimating a meal, mark it as an estimate in your own notes outside the tracker if useful.
