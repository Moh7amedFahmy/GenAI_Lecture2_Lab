# Sorting Algorithms Project Documentation

## Overview
This project implements and compares three sorting algorithms in JavaScript: Quick Sort (recursive and iterative) and Merge Sort. It includes unit tests, a web interface, and performance benchmarks.

## Development Process with GitHub Copilot Assistance

GitHub Copilot assisted throughout the development by:
- Generating initial Quick Sort code with explanations and comments.
- Adding iterative Quick Sort implementation to avoid recursion stack issues.
- Suggesting performance improvements like median-of-three pivot selection and hybrid insertion sort for small subarrays.
- Implementing Merge Sort with detailed comments.
- Providing comparisons between Quick Sort and Merge Sort, including time/space complexity analysis.
- Writing comprehensive unit tests covering edge cases (empty arrays, duplicates, all equal elements, etc.).
- Creating a simple web interface using HTML, CSS, and JS for user input and sorting display.
- Verifying edge case handling through additional tests.
- Setting up performance testing with Benchmark.js, including array generation and suite configuration.

Copilot's suggestions were refined iteratively, ensuring code correctness and efficiency.

## Performance Comparisons

Based on Benchmark.js results (run `node Index.js` for full output):

- **Small Arrays (100 elements)**: Quick Sort variants are fastest (~695,526 ops/sec for recursive), due to in-place operations and cache efficiency. Merge Sort is slightly slower but stable.
- **Medium Arrays (1000 elements)**: Quick Sort maintains lead, with iterative version avoiding potential recursion depth issues.
- **Large Arrays (10,000 elements)**: Merge Sort becomes more competitive due to consistent O(n log n) worst-case performance, while Quick Sort may degrade if pivots are poor (though median-of-three helps).

Overall:
- Quick Sort: Best for average cases, in-place, but O(n²) worst-case.
- Merge Sort: Stable, consistent O(n log n), but O(n) space.
- Iterative Quick Sort: Avoids stack overflow for large datasets.

## Key Learnings

1. **Algorithm Trade-offs**: Quick Sort's speed vs. Merge Sort's reliability highlights the importance of choosing algorithms based on data characteristics and constraints.
2. **Edge Case Handling**: Comprehensive testing revealed issues like empty arrays in iterative Quick Sort, emphasizing robust base case checks.
3. **Performance Optimization**: Techniques like median-of-three and hybrid sorting improve worst-case scenarios without complexity.
4. **Tool Integration**: Benchmark.js provides accurate, statistical performance measurement; unit tests ensure correctness.
5. **Web Development**: Simple interfaces can effectively demonstrate algorithms, bridging code and user interaction.
6. **AI Assistance**: Copilot accelerates coding by generating boilerplate, suggesting improvements, and explaining concepts, but requires human validation for accuracy and context.

## Usage

- **Run Tests**: `node Index.js` (includes unit tests and benchmarks).
- **Web Interface**: Open `index.html` in a browser to sort user-input arrays.
- **Algorithms**: Functions `quickSort`, `quickSortIterative`, `mergeSort` are available for reuse.

## Dependencies
- Node.js
- Benchmark.js (installed via npm)

For further enhancements, consider adding more algorithms or optimizing for specific data types.