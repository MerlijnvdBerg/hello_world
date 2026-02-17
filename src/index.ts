// Hello World application in TypeScript

function greetUser(name: string): string {
    return `Hello, ${name}! Welcome to TypeScript!`;
}

function main(): void {
    const message: string = greetUser("World");
    console.log(message);

    // Display current day and time
    const now: Date = new Date();
    const dayOfWeek: string = now.toLocaleDateString('en-US', { weekday: 'long' });
    const date: string = now.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    const time: string = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    });

    console.log(`Today is ${dayOfWeek}, ${date}`);
    console.log(`Current time: ${time}`);
}

// Execute the main function
main();