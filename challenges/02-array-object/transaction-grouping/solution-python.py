"""
Solution: Transaction Grouping in Python
Approach: Using standard Dictionary with .get() method
Time Complexity: O(N)
"""

transactions = [
    { "id": 1, "category": "Food", "amount": 50 },
    { "id": 2, "category": "Transport", "amount": 20 },
    { "id": 3, "category": "Food", "amount": 30 },
    { "id": 4, "category": "Entertainment", "amount": 100 },
    { "id": 5, "category": "Transport", "amount": 10 },
]

def group_and_sum(data):
    result = {}
    
    for item in data:
        category = item['category']
        amount = item['amount']
        
        # .get(key, 0) returns the value if key exists, else 0
        result[category] = result.get(category, 0) + amount
        
    return result

# --- Test Case ---
if __name__ == "__main__":
    print("Output:", group_and_sum(transactions))
    
# Expected Output: {'Food': 80, 'Transport': 30, 'Entertainment': 100}