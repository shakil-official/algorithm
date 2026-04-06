

function bubbleSort(arr) {

    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) { // when i = 0, j = 0,1,2,3 and n - i - 1 = 4, when i = 1, j = 0,1,2 and n - i - 1 = 3

            if (arr[j] > arr[j + 1]) {  // when j = 0, arr[j] = 5 and arr[j + 1] = 1, when j = 1, arr[j] = 5 and arr[j + 1] = 4, when j = 2, arr[j] = 5 and arr[j + 1] = 2, when j = 3, arr[j] = 5 and arr[j + 1] = 8
                // Swap elements
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    console.log(arr);
}


bubbleSort([5, 1, 4, 2, 8]); // length = 5, n-1 = 4, i = 0,1,2,3

/**
 * https://staying.fun/en/features/algorithm-visualize
 * This is a good website to visualize the algorithm, you can see how the elements are being swapped and how the array is being sorted step by step.
 */


/**
 * Time complexity: O(n^2) because we have two nested loops, the outer loop runs n-1 times and the inner loop runs n-i-1 times, so the total number of comparisons is (n-1) + (n-2) + ... + 1 = n(n-1)/2 = O(n^2)
 * Space complexity: O(1) because we are not using any extra space, we are sorting the array in place.
 */
