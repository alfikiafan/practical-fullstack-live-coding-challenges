<?php
/**
 * Solution: Transaction Grouping in PHP
 * Approach: Associative Array
 * Time Complexity: O(N)
 */

$transactions = [
    ["id" => 1, "category" => "Food", "amount" => 50],
    ["id" => 2, "category" => "Transport", "amount" => 20],
    ["id" => 3, "category" => "Food", "amount" => 30],
    ["id" => 4, "category" => "Entertainment", "amount" => 100],
    ["id" => 5, "category" => "Transport", "amount" => 10],
];

function groupAndSum($arr) {
    $result = [];

    foreach ($arr as $item) {
        $category = $item['category'];
        $amount = $item['amount'];

        // Check if key exists using array_key_exists or isset
        if (!isset($result[$category])) {
            $result[$category] = 0;
        }

        $result[$category] += $amount;
    }

    return $result;
}

// --- Test Case ---
// header('Content-Type: application/json'); // Uncomment if running in browser
echo "Output:\n";
print_r(groupAndSum($transactions));

/*
Expected Output:
Array
(
    [Food] => 80
    [Transport] => 30
    [Entertainment] => 100
)
*/
?>