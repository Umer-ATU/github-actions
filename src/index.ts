export const greet = (name: string): string => `Hello, ${name}!`;

const args = process.argv.slice(2);
const nameFromCli = args[0] ?? "GitHub Actions learner";

// Print a greeting when the script is executed directly.
if (require.main === module) {
  console.log(greet(nameFromCli));
}
