function calculate(operator, ...args) {
    
    let numbers = args.filter(arg => typeof arg === "number" && !isNaN(arg));

    
    if (numbers.length < 2) {
        return null;
    }

    
    let result = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        let current = numbers[i];

        switch (operator) {
            case "+":
                result += current;
                break;
            case "-":
                result -= current;
                break;
            case "*":
                result *= current;
                break;
            case "/":
                if (current == 0) {
                    return "Error: Division by zero";
                }
                result /= current;
                break;
            case "^":
                result **= current; 
                break;
            default:
                return "Invalid operator";
        }
    }

    return result;
}

console.log(calculate("+", 1, 2, 3, "a", 4)); 
console.log(calculate("*", 2, 3, 4));        
console.log(calculate("/", 10, 0));         
console.log(calculate("^", 2, 3));            
console.log(calculate("-", 100, "x", 50));    
console.log(calculate("+", 5));               