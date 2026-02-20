// Quick Sort is a divide-and-conquer sorting algorithm that works by selecting a 'pivot' element from the array
// and partitioning the other elements into two subarrays, according to whether they are less than or greater than the pivot.
// The subarrays are then sorted recursively. This can be done in-place, requiring small additional amounts of memory to perform the sorting.
// Time complexity: O(n log n) on average, O(n^2) in worst case.

// Recursive implementation of Quick Sort
function quickSort(arr, low = 0, high = arr.length - 1) {
    // Base case: if the subarray has 0 or 1 elements, it's already sorted
    if (low < high) {
        // Partition the array and get the pivot index
        const pi = partition(arr, low, high);
        // Recursively sort the left subarray (elements less than pivot)
        quickSort(arr, low, pi - 1);
        // Recursively sort the right subarray (elements greater than pivot)
        quickSort(arr, pi + 1, high);
    }
    return arr;
}

// Iterative implementation of Quick Sort using a stack
function quickSortIterative(arr) {
    // Handle base cases
    if (arr.length <= 1) {
        return arr;
    }
    // Create a stack to store the subarray indices
    const stack = [];
    // Push the initial low and high indices
    stack.push(0);
    stack.push(arr.length - 1);
    
    // Continue until the stack is empty
    while (stack.length > 0) {
        // Pop high and low
        const high = stack.pop();
        const low = stack.pop();
        
        // Partition the array and get the pivot index
        const pi = partition(arr, low, high);
        
        // If there are elements on the left of pivot, push them to stack
        if (pi - 1 > low) {
            stack.push(low);
            stack.push(pi - 1);
        }
        
        // If there are elements on the right of pivot, push them to stack
        if (pi + 1 < high) {
            stack.push(pi + 1);
            stack.push(high);
        }
    }
    return arr;
}

function partition(arr, low, high) {
    // Choose the last element as the pivot
    const pivot = arr[high];
    // Index of the smaller element
    let i = low - 1;
    
    // Traverse through all elements, compare each with pivot
    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            // Swap arr[i] and arr[j]
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }
    // Swap the pivot element with the element at i+1
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    // Return the partitioning index
    return i + 1;
}

// Example usage
const numbers1 = [64, 34, 25, 12, 22, 11, 90];
console.log("Recursive Quick Sort:", quickSort([...numbers1]));

const numbers2 = [64, 34, 25, 12, 22, 11, 90];
console.log("Iterative Quick Sort:", quickSortIterative([...numbers2]));

// Merge Sort is a divide-and-conquer sorting algorithm that divides the array into two halves, sorts them recursively, and then merges the sorted halves.
// It is stable and has a consistent time complexity of O(n log n), but requires O(n) extra space for merging.
// Space complexity: O(n) due to the temporary array used in merging.

// Recursive implementation of Merge Sort
function mergeSort(arr) {
    // Base case: if the array has 1 or 0 elements, it's already sorted
    if (arr.length <= 1) {
        return arr;
    }
    
    // Find the middle point
    const mid = Math.floor(arr.length / 2);
    // Divide the array into two halves
    const left = arr.slice(0, mid);
    const right = arr.slice(mid);
    
    // Recursively sort both halves
    const sortedLeft = mergeSort(left);
    const sortedRight = mergeSort(right);
    
    // Merge the sorted halves
    return merge(sortedLeft, sortedRight);
}

// Helper function to merge two sorted arrays
function merge(left, right) {
    const result = [];
    let i = 0, j = 0;
    
    // Compare elements from both arrays and add the smaller one to result
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }
    
    // Add remaining elements from left array
    while (i < left.length) {
        result.push(left[i]);
        i++;
    }
    
    // Add remaining elements from right array
    while (j < right.length) {
        result.push(right[j]);
        j++;
    }
    
    return result;
}

// Example usage for Merge Sort
const numbers3 = [64, 34, 25, 12, 22, 11, 90];
console.log("Merge Sort:", mergeSort([...numbers3]));

// Unit tests for sorting algorithms
function runTests(sortFunction, algorithmName) {
    console.log(`\nTesting ${algorithmName}:`);
    
    // Test cases: [input, expected output]
    const testCases = [
        [[], []],  // Empty array
        [[5], [5]],  // Single element
        [[1, 2, 3], [1, 2, 3]],  // Already sorted
        [[3, 2, 1], [1, 2, 3]],  // Reverse sorted
        [[4, 2, 4, 1, 3], [1, 2, 3, 4, 4]],  // With duplicates
        [[3, 3, 3, 3], [3, 3, 3, 3]],  // All equal elements
        [[64, 34, 25, 12, 22, 11, 90], [11, 12, 22, 25, 34, 64, 90]],  // Original example
        [[1], [1]],  // Another single
        [[2, 1], [1, 2]],  // Two elements
    ];
    
    testCases.forEach(([input, expected], index) => {
        const result = sortFunction([...input]);  // Copy to avoid modifying original
        const passed = JSON.stringify(result) === JSON.stringify(expected);
        console.assert(passed, `Test ${index + 1} failed: Expected ${expected}, got ${result}`);
        if (passed) {
            console.log(`✓ Test ${index + 1} passed`);
        }
    });
}

// Run tests for each algorithm
runTests(quickSort, "Quick Sort (Recursive)");
runTests(quickSortIterative, "Quick Sort (Iterative)");
runTests(mergeSort, "Merge Sort");

// Performance Benchmarking using Benchmark.js
const Benchmark = require('benchmark');

// Function to generate a random array of given size
function generateRandomArray(size) {
    const arr = [];
    for (let i = 0; i < size; i++) {
        arr.push(Math.floor(Math.random() * 10000));
    }
    return arr;
}

// Test arrays of different sizes
const smallArray = generateRandomArray(100);
const mediumArray = generateRandomArray(1000);
const largeArray = generateRandomArray(10000);

console.log('\nStarting Performance Benchmarks...\n');

// Benchmark for small array
const suiteSmall = new Benchmark.Suite('Small Array (100 elements)');
suiteSmall
    .add('Quick Sort Recursive', function() {
        quickSort([...smallArray]);
    })
    .add('Quick Sort Iterative', function() {
        quickSortIterative([...smallArray]);
    })
    .add('Merge Sort', function() {
        mergeSort([...smallArray]);
    })
    .on('cycle', function(event) {
        console.log(String(event.target));
    })
    .on('complete', function() {
        console.log('Fastest for small array: ' + this.filter('fastest').map('name'));
    })
    .run({ 'async': false });

// Benchmark for medium array
const suiteMedium = new Benchmark.Suite('Medium Array (1000 elements)');
suiteMedium
    .add('Quick Sort Recursive', function() {
        quickSort([...mediumArray]);
    })
    .add('Quick Sort Iterative', function() {
        quickSortIterative([...mediumArray]);
    })
    .add('Merge Sort', function() {
        mergeSort([...mediumArray]);
    })
    .on('cycle', function(event) {
        console.log(String(event.target));
    })
    .on('complete', function() {
        console.log('Fastest for medium array: ' + this.filter('fastest').map('name'));
    })
    .run({ 'async': false });

// Benchmark for large array
const suiteLarge = new Benchmark.Suite('Large Array (10000 elements)');
suiteLarge
    .add('Quick Sort Recursive', function() {
        quickSort([...largeArray]);
    })
    .add('Quick Sort Iterative', function() {
        quickSortIterative([...largeArray]);
    })
    .add('Merge Sort', function() {
        mergeSort([...largeArray]);
    })
    .on('cycle', function(event) {
        console.log(String(event.target));
    })
    .on('complete', function() {
        console.log('Fastest for large array: ' + this.filter('fastest').map('name'));
    })
    .run({ 'async': false });