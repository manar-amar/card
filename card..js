function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];      // Element to insert
        let j = i - 1;

        // Move elements of arr[0..i-1] that are greater than key
        // to one position ahead to make space for key
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }

        // Insert the key in its correct spot
        arr[j + 1] = key;
    }
    return arr;
}