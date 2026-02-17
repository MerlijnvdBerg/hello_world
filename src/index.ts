// Hello World application in TypeScript

function greetUser(name: string): string {
    return `Hello, ${name}! Welcome to TypeScript!`;
}

function main(): void {
    const message: string = greetUser("World");
    console.log(message);

    // Additional example with current date
    const currentDate: Date = new Date();
    console.log(`Current date and time: ${currentDate.toLocaleString()}`);
}

// Execute the main function
main();