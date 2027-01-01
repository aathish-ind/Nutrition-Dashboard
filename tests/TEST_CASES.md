# Calculation test cases

| Case | Input | Expected result |
|---|---|---|
| Empty day | No food entries | All daily totals are zero |
| One food | 300 kcal, 20 g protein, 30 g carbs, 10 g fat | Totals match the entry |
| Two foods | 300 + 200 kcal | Daily calories total 500 kcal |
| Remove entry | Remove the 200 kcal food | Daily calories return to 300 kcal |
| Protein split | 25 g protein | 100 kcal from protein |
| Carb split | 30 g carbs | 120 kcal from carbs |
| Fat split | 10 g fat | 90 kcal from fat |
| No weigh-ins | No saved weights | Empty-state chart message appears |
| One weigh-in | One valid saved weight | One point appears |
| No food history | No food entries | Calorie history empty state appears |

These cases are intended for manual verification of the current browser app.
