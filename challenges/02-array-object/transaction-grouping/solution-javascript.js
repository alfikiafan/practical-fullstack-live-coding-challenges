/**
 * Solution: Transaction Grouping in JavaScript
 * Approach: Using Array.reduce() for cleaner syntax
 * Time Complexity: O(N) - Single pass
 */

const transactions = [
    { id: 1, category: 'Food', amount: 50 },
    { id: 2, category: 'Transport', amount: 20 },
    { id: 3, category: 'Food', amount: 30 },
    { id: 4, category: 'Entertainment', amount: 100 },
    { id: 5, category: 'Transport', amount: 10 },
];

function groupAndSum(arr) {
    // Use reduce to transform array into a single object
    return arr.reduce((acc, curr) => {
        const { category, amount } = curr;

        // If category doesn't exist in accumulator, initialize it
        if (!acc[category]) {
            acc[category] = 0;
        }

        // Add amount to the category
        acc[category] += amount;

        return acc;
    }, {}); // Initial value is an empty object
}

// --- Test Case ---
console.log("Input:", JSON.stringify(transactions, null, 2));
console.log("Output:", groupAndSum(transactions));

/*
Expected Output:
{
  Food: 80,
  Transport: 30,
  Entertainment: 100
}
*/