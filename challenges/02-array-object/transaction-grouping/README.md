# Challenge: Transaction Grouping

## 📌 Description

You are given a flat list of transaction objects from an API response. Your task is to group these transactions by their `category` and calculate the **total amount** for each category.

This is a very common scenario when building dashboards or report summaries.

## 🟢 Difficulty

Easy / **Medium** / Hard

## 📥 Input

An array of objects representing transactions.

```json
[
	{ "id": 1, "category": "Food", "amount": 50 },
	{ "id": 2, "category": "Transport", "amount": 20 },
	{ "id": 3, "category": "Food", "amount": 30 },
	{ "id": 4, "category": "Entertainment", "amount": 100 },
	{ "id": 5, "category": "Transport", "amount": 10 }
]
```

## 📤 Output

An object (or associative array) where keys are categories and values are total amounts.

```json
{
	"Food": 80,
	"Transport": 30,
	"Entertainment": 100
}
```

## 🛠 Constraints

- `amount` will always be a positive integer.
- The input array can be empty.
- Categories are case-sensitive ("Food" != "food").

## 💡 Hints

- **JavaScript:** `Array.prototype.reduce()` is your friend here.
- **Python:** Consider using a Dictionary or `collections.defaultdict`.
- **PHP:** Use an associative array and check if the key exists before adding.

## 🧪 Example Test Case

See the solution files for executable code snippets.
