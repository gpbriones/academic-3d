export const geneticPseudocode = `
Initialize population P with random individuals
Evaluate fitness of each individual

while (termination condition not met):
    Select parents from P
    Apply crossover to generate offspring
    Apply mutation to offspring
    Evaluate fitness of offspring
    Replace worst individuals in P

return best individual
`;