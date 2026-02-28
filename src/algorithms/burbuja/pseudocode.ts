export const bubblePseudocode = `
BUBBLE-SORT(A)
    n ← longitud(A)
    para i ← 0 hasta n - 1
        para j ← 0 hasta n - i - 2
            si A[j] > A[j + 1]
                intercambiar A[j] con A[j + 1]
            fin si
        fin para
    fin para
    retornar A
`;