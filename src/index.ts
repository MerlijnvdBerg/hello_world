// Hello World application in TypeScript

function greetUser(name: string): string {
    return `Hello, ${name}! Welcome to TypeScript!`;
}

function main(): void {
    const message: string = greetUser("World");
    console.log(message);
}

// Execute the main function
main();