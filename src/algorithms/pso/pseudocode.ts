export const psoPseudocode = `
Initialize swarm with random positions and velocities
Evaluate fitness of each particle

while (termination condition not met):
    for each particle:
        Update velocity:
            v = w*v + c1*r1*(pbest - x) + c2*r2*(gbest - x)
        Update position:
            x = x + v
        Evaluate fitness
        Update pbest and gbest

return gbest
`;