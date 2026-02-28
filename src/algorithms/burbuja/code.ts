// src/algorithms/bubble/code.ts
export const bubblePythonCode = `
arr = [5, 3, 8, 4, 2]
steps = []

print("Arreglo inicial:", arr)

for i in range(len(arr)):
    for j in range(len(arr)-i-1):
        if arr[j] > arr[j+1]:
            arr[j], arr[j+1] = arr[j+1], arr[j]
            print(f"Paso {len(steps)+1}: {arr}")
            steps.append(arr.copy())
`;