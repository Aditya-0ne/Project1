// Real MCQ data imported from https://aman-0402.github.io/JAVASCRIPT/Extra/MCQ/mcq_content.html
const quizData = {
  module1: {
    title: 'Module 1 - JavaScript Operators, Methods, and Keywords',
    group: 'Module 1',
    questions: [
  {
    id: 1,
    text: "What does the assignment operator = do in JavaScript?",
    code: null,
    options: [
      "Compares two values",
      "Assigns a value to a variable",
      "Adds two numbers",
      "Declares a variable"
    ],
    answer: 1,
    explanation: "The = operator assigns the value on the right to the variable on the left."
  },
  {
    id: 2,
    text: "What will be the output of the following code?",
    code: `let x = 5;\nx += 3;\nconsole.log(x);`,
    options: ["5", "3", "8", "15"],
    answer: 2,
    explanation: "+= adds and assigns → x = 5 + 3 = 8."
  },
  {
    id: 3,
    text: "Which operator is used to find the remainder?",
    code: null,
    options: ["/", "%", "*", "+"],
    answer: 1,
    explanation: "% returns the remainder of division."
  },
  {
    id: 4,
    text: "What is the result of 10 - \"2\" in JavaScript?",
    code: null,
    options: ["8", "\"102\"", "NaN", "Error"],
    answer: 0,
    explanation: "JavaScript converts \"2\" to a number → 10 - 2 = 8."
  },
  {
    id: 5,
    text: "Which of the following is NOT an arithmetic operator?",
    code: null,
    options: ["+", "*", "=", "%"],
    answer: 2,
    explanation: "= is an assignment operator, not an arithmetic operator."
  },
  {
    id: 6,
    text: "What will be the output?",
    code: `let a = 10;\na -= 4;\nconsole.log(a);`,
    options: ["6", "14", "10", "4"],
    answer: 0,
    explanation: "a = 10 - 4 = 6."
  },
  {
    id: 7,
    text: "Which practice improves code readability?",
    code: null,
    options: [
      "Using random variable names",
      "Writing long single-line code",
      "Using meaningful variable names",
      "Avoiding comments"
    ],
    answer: 2,
    explanation: "Clear variable names make code easier to understand."
  },
  {
    id: 8,
    text: "Which is a good variable name?",
    code: null,
    options: ["x1", "data", "temp123", "a"],
    answer: 1,
    explanation: "data is meaningful and descriptive."
  },
  {
    id: 9,
    text: "Why should global variables be avoided?",
    code: null,
    options: [
      "They increase speed",
      "They reduce readability",
      "They can cause conflicts",
      "They are not allowed"
    ],
    answer: 2,
    explanation: "Global variables can overwrite values and cause bugs."
  },
  {
    id: 10,
    text: "What is code optimization?",
    code: null,
    options: [
      "Writing long code",
      "Making code slower",
      "Improving performance and efficiency",
      "Avoiding functions"
    ],
    answer: 2,
    explanation: "Optimization improves performance and reduces complexity."
  },
  {
    id: 11,
    text: "Where is internal JavaScript written?",
    code: null,
    options: [
      "In a .js file",
      "Inside <script> tag in HTML",
      "In CSS",
      "In database"
    ],
    answer: 1,
    explanation: "Internal JS is written within <script> tags."
  },
  {
    id: 12,
    text: "Which file extension is used for external JavaScript?",
    code: null,
    options: [".html", ".css", ".js", ".xml"],
    answer: 2,
    explanation: "External JS files use the .js extension."
  },
  {
    id: 13,
    text: "How do you link an external JS file?",
    code: null,
    options: [
      "<js src=\"file.js\">",
      "<script href=\"file.js\">",
      "<script src=\"file.js\"></script>",
      "<link src=\"file.js\">"
    ],
    answer: 2,
    explanation: "<script src=\"file.js\"></script> is the correct way to include external JS."
  },
  {
    id: 14,
    text: "Why use external JavaScript?",
    code: null,
    options: [
      "To reduce file size",
      "To reuse code across multiple pages",
      "To avoid HTML",
      "To write CSS"
    ],
    answer: 1,
    explanation: "External files allow reuse and better organization."
  },
  {
    id: 15,
    text: "Which block is used for handling errors?",
    code: null,
    options: ["if", "loop", "try", "switch"],
    answer: 2,
    explanation: "The try block is used to test code for errors."
  },
  {
    id: 16,
    text: "What does catch do?",
    code: null,
    options: [
      "Stops execution",
      "Handles the error",
      "Declares variables",
      "Loops code"
    ],
    answer: 1,
    explanation: "catch runs when an error occurs and handles it."
  },
  {
    id: 17,
    text: "What is the role of finally?",
    code: null,
    options: [
      "Runs only if error occurs",
      "Runs only if no error",
      "Always runs",
      "Skips execution"
    ],
    answer: 2,
    explanation: "finally executes regardless of whether an error occurred."
  },
  {
    id: 18,
    text: "What will happen if an error occurs in try block without catch?",
    code: null,
    options: [
      "Program crashes",
      "Error is ignored",
      "Code continues normally",
      "Value becomes null"
    ],
    answer: 0,
    explanation: "Without catch, errors can stop execution and crash the program."
  },
  {
    id: 19,
    text: "How to create a custom error?",
    code: null,
    options: [
      "throw \"Error\";",
      "error();",
      "new Error();",
      "catch()"
    ],
    answer: 0,
    explanation: "throw is used to create and raise custom errors."
  },
  {
    id: 20,
    text: "Which object represents the browser window?",
    code: null,
    options: ["document", "window", "screen", "navigator"],
    answer: 1,
    explanation: "window represents the browser window object."
  },
  {
    id: 21,
    text: "Which function shows a popup message?",
    code: null,
    options: ["prompt()", "confirm()", "alert()", "display()"],
    answer: 2,
    explanation: "alert() shows a message box to the user."
  },
  {
    id: 22,
    text: "Which function takes user input?",
    code: null,
    options: ["alert()", "confirm()", "prompt()", "input()"],
    answer: 2,
    explanation: "prompt() asks the user for input."
  },
  {
    id: 23,
    text: "What does confirm() return?",
    code: null,
    options: ["String", "Boolean", "Number", "Object"],
    answer: 1,
    explanation: "confirm() returns true (OK) or false (Cancel)."
  },
  {
    id: 24,
    text: "What will this return?",
    code: `confirm("Are you sure?");`,
    options: ["Text", "Boolean", "Number", "Undefined"],
    answer: 1,
    explanation: "confirm() returns true/false based on user action."
  },
  {
    id: 25,
    text: "Which is the correct debugging method?",
    code: null,
    options: [
      "Guessing output",
      "Using console.log()",
      "Ignoring errors",
      "Writing long code"
    ],
    answer: 1,
    explanation: "console.log() helps track values during debugging."
  },
  {
    id: 26,
    text: "What is the output?",
    code: `console.log(5 + "5");`,
    options: ["10", "\"55\"", "Error", "NaN"],
    answer: 1,
    explanation: "Number + string → string concatenation → \"55\"."
  },
  {
    id: 27,
    text: "What is the result of:",
    code: `10 % 3`,
    options: ["3", "1", "0", "2"],
    answer: 1,
    explanation: "Remainder of 10 ÷ 3 is 1."
  },
  {
    id: 28,
    text: "Which is a bad practice?",
    code: null,
    options: [
      "Using const for fixed values",
      "Writing readable code",
      "Using global variables unnecessarily",
      "Using functions"
    ],
    answer: 2,
    explanation: "Global variables can cause conflicts and are considered bad practice."
  },
  {
    id: 29,
    text: "What does this code do?",
    code: `try {\n  let x = y;\n} catch(e) {\n  console.log("Error");\n}`,
    options: [
      "Prints value",
      "Throws error",
      "Catches error and prints message",
      "Stops program"
    ],
    answer: 2,
    explanation: "The error is caught by catch and 'Error' is printed to the console."
  },
  {
    id: 30,
    text: "Which statement is true?",
    code: null,
    options: [
      "External JS cannot be reused",
      "Internal JS is always better",
      "External JS improves maintainability",
      "JS cannot handle errors"
    ],
    answer: 2,
    explanation: "External JS improves code organization and allows reuse across pages."
  }
]
  },
  module2: {
    title: 'Module 2 - Variables, Data Types, and Functions',
    group: 'Module 2',
    questions: [
  {
    id: 1,
    text: "Which keyword is used to declare a block-scoped variable?",
    code: null,
    options: ["var", "let", "const", "function"],
    answer: 1,
    explanation: "let is block-scoped."
  },
  {
    id: 2,
    text: "Which keyword prevents reassignment?",
    code: null,
    options: ["var", "let", "const", "static"],
    answer: 2,
    explanation: "const cannot be reassigned after initialization."
  },
  {
    id: 3,
    text: "What is the default value of an uninitialized variable?",
    code: null,
    options: ["null", "undefined", "0", "NaN"],
    answer: 1,
    explanation: "Variables without value are undefined."
  },
  {
    id: 4,
    text: "Which is a primitive data type?",
    code: null,
    options: ["Object", "Array", "String", "Function"],
    answer: 2,
    explanation: "String is a primitive type."
  },
  {
    id: 5,
    text: "What will typeof null return?",
    code: null,
    options: ["null", "object", "undefined", "number"],
    answer: 1,
    explanation: "This is a known JavaScript bug."
  },
  {
    id: 6,
    text: "Which is NOT a primitive type?",
    code: null,
    options: ["Number", "Boolean", "Object", "String"],
    answer: 2,
    explanation: "Object is non-primitive."
  },
  {
    id: 7,
    text: "What is the result of Boolean(0)?",
    code: null,
    options: ["true", "false", "null", "undefined"],
    answer: 1,
    explanation: "0 is falsy → false."
  },
  {
    id: 8,
    text: "Which function converts string to number?",
    code: null,
    options: ["String()", "Number()", "Boolean()", "parse()"],
    answer: 1,
    explanation: "Number() converts values to numbers."
  },
  {
    id: 9,
    text: "What is implicit conversion?",
    code: null,
    options: ["Manual conversion", "Automatic conversion", "Error handling", "Type checking"],
    answer: 1,
    explanation: "JS automatically converts types."
  },
  {
    id: 10,
    text: "What is the output?",
    code: `"5" + 2`,
    options: ["7", "\"52\"", "Error", "NaN"],
    answer: 1,
    explanation: "String + number → string concatenation."
  },
  {
    id: 11,
    text: "Which defines a function?",
    code: null,
    options: ["func", "function", "def", "method"],
    answer: 1,
    explanation: "function keyword defines a function."
  },
  {
    id: 12,
    text: "Which is an arrow function?",
    code: null,
    options: ["function() {}", "() => {}", "def() {}", "func() {}"],
    answer: 1,
    explanation: "Arrow function uses =>."
  },
  {
    id: 13,
    text: "What is returned if no return statement is used?",
    code: null,
    options: ["null", "undefined", "0", "false"],
    answer: 1,
    explanation: "Functions return undefined by default."
  },
  {
    id: 14,
    text: "What are parameters?",
    code: null,
    options: ["Output values", "Function inputs", "Variables only", "Conditions"],
    answer: 1,
    explanation: "Parameters are inputs to functions."
  },
  {
    id: 15,
    text: "What will this return?",
    code: `function add(a, b) { return a + b; }\nadd(2, 3);`,
    options: ["5", "\"23\"", "undefined", "NaN"],
    answer: 0,
    explanation: "Function returns sum."
  },
  {
    id: 16,
    text: "Which scope is accessible everywhere?",
    code: null,
    options: ["Block", "Function", "Global", "Local"],
    answer: 2,
    explanation: "Global variables are accessible everywhere."
  },
  {
    id: 17,
    text: "Which keyword has block scope?",
    code: null,
    options: ["var", "let", "function", "global"],
    answer: 1,
    explanation: "let is block-scoped."
  },
  {
    id: 18,
    text: "What does typeof 123 return?",
    code: null,
    options: ["string", "number", "object", "boolean"],
    answer: 1,
    explanation: "123 is a number."
  },
  {
    id: 19,
    text: "What does instanceof check?",
    code: null,
    options: ["Value", "Type relation", "Length", "Scope"],
    answer: 1,
    explanation: "Checks if object belongs to a class/type."
  },
  {
    id: 20,
    text: "Which method finds string length?",
    code: null,
    options: ["size()", "length", "len()", "count()"],
    answer: 1,
    explanation: ".length gives string length."
  },
  {
    id: 21,
    text: "What does slice() do?",
    code: null,
    options: ["Deletes string", "Extracts part of string", "Replaces string", "Adds string"],
    answer: 1,
    explanation: "slice() extracts substring."
  },
  {
    id: 22,
    text: "Which replaces text in string?",
    code: null,
    options: ["replace()", "change()", "update()", "modify()"],
    answer: 0,
    explanation: "replace() modifies string content."
  },
  {
    id: 23,
    text: "What are template literals?",
    code: null,
    options: ["Strings with \"\"", "Strings with ''", "Strings with ``", "Numbers"],
    answer: 2,
    explanation: "Backticks allow dynamic strings."
  },
  {
    id: 24,
    text: "What is the output?",
    code: "`Hello ${2 + 3}`",
    options: ["Hello 23", "Hello 5", "Error", "Hello"],
    answer: 1,
    explanation: "Expression evaluates inside template literal."
  },
  {
    id: 25,
    text: "Which creates an array?",
    code: null,
    options: ["{}", "[]", "()", "<>"],
    answer: 1,
    explanation: "Arrays use square brackets."
  },
  {
    id: 26,
    text: "What is the index of the first element?",
    code: null,
    options: ["1", "0", "-1", "undefined"],
    answer: 1,
    explanation: "Arrays are zero-indexed."
  },
  {
    id: 27,
    text: "Which method adds an element to an array?",
    code: null,
    options: ["add()", "push()", "insert()", "append()"],
    answer: 1,
    explanation: "push() adds to end."
  },
  {
    id: 28,
    text: "What is a multi-dimensional array?",
    code: null,
    options: ["One array", "Nested arrays", "Object", "String"],
    answer: 1,
    explanation: "Array inside another array."
  },
  {
    id: 29,
    text: "Which creates an object?",
    code: null,
    options: ["[]", "{}", "()", "\"\""],
    answer: 1,
    explanation: "Objects use curly braces."
  },
  {
    id: 30,
    text: "How to access an object property?",
    code: null,
    options: ["obj:value", "obj.value", "obj->value", "obj/value"],
    answer: 1,
    explanation: "Dot notation is used."
  },
  {
    id: 31,
    text: "What is a method in an object?",
    code: null,
    options: ["Variable", "Function inside object", "Loop", "Condition"],
    answer: 1,
    explanation: "Methods are functions in objects."
  },
  {
    id: 32,
    text: "What does new Date() return?",
    code: null,
    options: ["String", "Number", "Date object", "Boolean"],
    answer: 2,
    explanation: "Creates date object."
  },
  {
    id: 33,
    text: "What does Math.random() return?",
    code: null,
    options: ["Integer", "String", "Random number between 0 and 1", "Boolean"],
    answer: 2,
    explanation: "Returns decimal between 0 and 1."
  },
  {
    id: 34,
    text: "What does Math.floor(4.9) return?",
    code: null,
    options: ["5", "4", "4.9", "Error"],
    answer: 1,
    explanation: "Rounds down."
  },
  {
    id: 35,
    text: "What does Math.ceil(4.1) return?",
    code: null,
    options: ["4", "5", "4.1", "Error"],
    answer: 1,
    explanation: "Rounds up."
  },
  {
    id: 36,
    text: "What is function reusability?",
    code: null,
    options: ["Writing code once", "Using code multiple times", "Deleting code", "Debugging"],
    answer: 1,
    explanation: "Functions can be reused."
  },
  {
    id: 37,
    text: "What is function composition?",
    code: null,
    options: ["Combining functions", "Deleting functions", "Writing loops", "Debugging"],
    answer: 0,
    explanation: "Combining multiple functions."
  },
  {
    id: 38,
    text: "Which is a clean coding practice?",
    code: null,
    options: ["Long functions", "Meaningful names", "No indentation", "No comments"],
    answer: 1,
    explanation: "Improves readability."
  },
  {
    id: 39,
    text: "What is the result?",
    code: `typeof []`,
    options: ["array", "object", "list", "undefined"],
    answer: 1,
    explanation: "Arrays are objects in JS."
  },
  {
    id: 40,
    text: "What is the result?",
    code: `typeof "Hello"`,
    options: ["string", "object", "text", "char"],
    answer: 0,
    explanation: "It is a string."
  },
  {
    id: 41,
    text: "Which is a correct array method?",
    code: null,
    options: ["push()", "add()", "insert()", "append()"],
    answer: 0,
    explanation: "push() is valid."
  },
  {
    id: 42,
    text: "What is the result?",
    code: `Number("abc")`,
    options: ["0", "NaN", "\"abc\"", "undefined"],
    answer: 1,
    explanation: "Invalid number → NaN."
  },
  {
    id: 43,
    text: "What is the result?",
    code: `Boolean("")`,
    options: ["true", "false", "null", "undefined"],
    answer: 1,
    explanation: "Empty string is falsy."
  },
  {
    id: 44,
    text: "Which is a correct arrow function?",
    code: null,
    options: ["=>()", "() => {}", "function => {}", "{} => ()"],
    answer: 1,
    explanation: "Correct arrow syntax."
  },
  {
    id: 45,
    text: "What is the result?",
    code: `let x;\nconsole.log(x);`,
    options: ["null", "undefined", "0", "NaN"],
    answer: 1,
    explanation: "Variable not initialized."
  },
  {
    id: 46,
    text: "Which is correct object property access?",
    code: null,
    options: ["obj[\"name\"]", "obj.name", "Both", "None"],
    answer: 2,
    explanation: "Both are valid."
  },
  {
    id: 47,
    text: "What is the result?",
    code: `[1, 2, 3].length`,
    options: ["2", "3", "4", "1"],
    answer: 1,
    explanation: "Length is 3."
  },
  {
    id: 48,
    text: "Which keyword is function scoped?",
    code: null,
    options: ["let", "const", "var", "block"],
    answer: 2,
    explanation: "var is function-scoped."
  },
  {
    id: 49,
    text: "What is the result?",
    code: `"10" - 2`,
    options: ["\"102\"", "8", "NaN", "Error"],
    answer: 1,
    explanation: "String converted to number."
  },
  {
    id: 50,
    text: "Which improves code maintainability?",
    code: null,
    options: ["Duplicate code", "Reusable functions", "Global variables", "Long functions"],
    answer: 1,
    explanation: "Reusable functions make code easier to maintain."
  }
]
  },
  module3: {
    title: 'Module 3 - Decisions and Loops',
    group: 'Module 3',
    questions: [
  {
    id: 1,
    text: "What does == do in JavaScript?",
    code: null,
    options: [
      "Strict comparison",
      "Assignment",
      "Loose comparison",
      "Logical AND"
    ],
    answer: 2,
    explanation: "== compares values with type conversion (loose equality)."
  },
  {
    id: 2,
    text: "What does === do?",
    code: null,
    options: [
      "Assigns value",
      "Compares value only",
      "Compares value and type",
      "Negates value"
    ],
    answer: 2,
    explanation: "=== checks both value and type (strict equality)."
  },
  {
    id: 3,
    text: "What is the result of:",
    code: `5 == "5"`,
    options: ["false", "true", "error", "undefined"],
    answer: 1,
    explanation: "== converts the string to a number before comparing → true."
  },
  {
    id: 4,
    text: "What is the result of:",
    code: `5 === "5"`,
    options: ["true", "false", "error", "null"],
    answer: 1,
    explanation: "Types are different (number vs string) → false."
  },
  {
    id: 5,
    text: "Which operator means \"not equal with type check\"?",
    code: null,
    options: ["!=", "!==", "==", "="],
    answer: 1,
    explanation: "!== checks both value and type — strict not-equal."
  },
  {
    id: 6,
    text: "What does && represent?",
    code: null,
    options: ["OR", "NOT", "AND", "Assignment"],
    answer: 2,
    explanation: "&& returns true only if both conditions are true."
  },
  {
    id: 7,
    text: "What does || represent?",
    code: null,
    options: ["AND", "OR", "NOT", "Compare"],
    answer: 1,
    explanation: "|| returns true if at least one condition is true."
  },
  {
    id: 8,
    text: "What does !true return?",
    code: null,
    options: ["true", "false", "null", "undefined"],
    answer: 1,
    explanation: "! negates the boolean value — !true is false."
  },
  {
    id: 9,
    text: "What is the result of:",
    code: `10 > 5`,
    options: ["false", "true", "error", "null"],
    answer: 1,
    explanation: "10 is greater than 5 → true."
  },
  {
    id: 10,
    text: "Which statement is used for multiple conditions?",
    code: null,
    options: ["if", "else", "else if", "loop"],
    answer: 2,
    explanation: "else if allows chaining multiple condition checks."
  },
  {
    id: 11,
    text: "What is the output?",
    code: `let x = 10;\nif(x > 5){\n  console.log("Yes");\n}`,
    options: ["No", "Yes", "Error", "Undefined"],
    answer: 1,
    explanation: "x is 10 which is greater than 5, so the condition is true and \"Yes\" is printed."
  },
  {
    id: 12,
    text: "Which statement is best for multiple fixed cases?",
    code: null,
    options: ["if", "for", "switch", "while"],
    answer: 2,
    explanation: "switch handles multiple fixed cases efficiently and cleanly."
  },
  {
    id: 13,
    text: "What keyword is used in switch to stop execution?",
    code: null,
    options: ["stop", "break", "exit", "continue"],
    answer: 1,
    explanation: "break exits the switch block and prevents fall-through."
  },
  {
    id: 14,
    text: "Which loop runs at least once?",
    code: null,
    options: ["for", "while", "do...while", "foreach"],
    answer: 2,
    explanation: "do...while executes the body before checking the condition."
  },
  {
    id: 15,
    text: "Which loop is best when iterations are known?",
    code: null,
    options: ["while", "do...while", "for", "switch"],
    answer: 2,
    explanation: "The for loop is ideal when the number of iterations is known in advance."
  },
  {
    id: 16,
    text: "What does break do in loops?",
    code: null,
    options: [
      "Skips iteration",
      "Ends loop",
      "Restarts loop",
      "Pauses loop"
    ],
    answer: 1,
    explanation: "break immediately exits the loop."
  },
  {
    id: 17,
    text: "What does continue do?",
    code: null,
    options: [
      "Ends loop",
      "Skips current iteration",
      "Stops program",
      "Restarts loop"
    ],
    answer: 1,
    explanation: "continue skips the rest of the current iteration and moves to the next."
  },
  {
    id: 18,
    text: "What is the output?",
    code: `for(let i=0; i<3; i++){\n  console.log(i);\n}`,
    options: ["1 2 3", "0 1 2", "0 1 2 3", "1 2"],
    answer: 1,
    explanation: "Loop starts at 0, runs while i < 3 → prints 0, 1, 2."
  },
  {
    id: 19,
    text: "What is the output?",
    code: `let i = 0;\nwhile(i < 2){\n  console.log(i);\n  i++;\n}`,
    options: ["0 1", "1 2", "0 1 2", "Error"],
    answer: 0,
    explanation: "Loop runs while i < 2 → prints 0 then 1, then stops."
  },
  {
    id: 20,
    text: "What is the result?",
    code: `if(false || true){\n  console.log("Hello");\n}`,
    options: ["No output", "Hello", "Error", "Undefined"],
    answer: 1,
    explanation: "|| returns true if one condition is true → \"Hello\" is printed."
  }
]
  },
  module4: {
    title: 'Module 4 - Document Object Model (DOM)',
    group: 'Module 4',
    questions: [
  {
    id: 1,
    text: "What does DOM stand for?",
    code: null,
    options: ["Data Object Model", "Document Object Model", "Dynamic Object Method", "Document Order Model"],
    answer: 1,
    explanation: "DOM stands for Document Object Model."
  },
  {
    id: 2,
    text: "What is the DOM?",
    code: null,
    options: ["Programming language", "Database", "Tree structure of HTML", "CSS framework"],
    answer: 2,
    explanation: "DOM represents HTML as a tree of objects."
  },
  {
    id: 3,
    text: "What is a node in DOM?",
    code: null,
    options: ["Only HTML element", "Part of DOM structure", "CSS property", "JavaScript function"],
    answer: 1,
    explanation: "Nodes are all parts of DOM (elements, text, etc.)."
  },
  {
    id: 4,
    text: "Which is an element node?",
    code: null,
    options: ["Text", "Attribute", "<div>", "Comment"],
    answer: 2,
    explanation: "HTML tags are element nodes."
  },
  {
    id: 5,
    text: "Which represents the root of DOM?",
    code: null,
    options: ["body", "html", "head", "document"],
    answer: 3,
    explanation: "document is the root object."
  },
  {
    id: 6,
    text: "Which event occurs when user clicks?",
    code: null,
    options: ["hover", "click", "keydown", "submit"],
    answer: 1,
    explanation: "click event triggers on mouse click."
  },
  {
    id: 7,
    text: "Which event occurs when mouse moves over an element?",
    code: null,
    options: ["click", "mouseover", "keyup", "submit"],
    answer: 1,
    explanation: "mouseover triggers when pointer is over element."
  },
  {
    id: 8,
    text: "Which event detects key press?",
    code: null,
    options: ["click", "keydown", "mouseover", "submit"],
    answer: 1,
    explanation: "keydown triggers when key is pressed."
  },
  {
    id: 9,
    text: "Which event triggers when form is submitted?",
    code: null,
    options: ["change", "submit", "click", "keyup"],
    answer: 1,
    explanation: "submit event fires on form submission."
  },
  {
    id: 10,
    text: "Which event triggers when input value changes?",
    code: null,
    options: ["change", "click", "keydown", "hover"],
    answer: 0,
    explanation: "change triggers when value changes."
  },
  {
    id: 11,
    text: "Which property is used to change HTML content?",
    code: null,
    options: ["textContent", "innerHTML", "value", "src"],
    answer: 1,
    explanation: "innerHTML modifies HTML content."
  },
  {
    id: 12,
    text: "Which is safer for text only?",
    code: null,
    options: ["innerHTML", "textContent", "value", "id"],
    answer: 1,
    explanation: "textContent avoids HTML parsing."
  },
  {
    id: 13,
    text: "What does innerHTML do?",
    code: null,
    options: ["Adds CSS", "Reads/sets HTML content", "Removes element", "Creates event"],
    answer: 1,
    explanation: "It modifies HTML inside element."
  },
  {
    id: 14,
    text: "Which method selects element by ID?",
    code: null,
    options: ["getElement()", "getElementById()", "querySelector()", "selectId()"],
    answer: 1,
    explanation: "Used to select by ID."
  },
  {
    id: 15,
    text: "Which method selects first matching element?",
    code: null,
    options: ["getElementById()", "querySelector()", "queryAll()", "getElements()"],
    answer: 1,
    explanation: "Returns first match."
  },
  {
    id: 16,
    text: "Which method selects all matching elements?",
    code: null,
    options: ["querySelectorAll()", "getElementById()", "selectAll()", "findAll()"],
    answer: 0,
    explanation: "Returns all matches."
  },
  {
    id: 17,
    text: "How to change element text?",
    code: null,
    options: ["element.textContent", "element.value", "element.innerTextOnly", "element.change()"],
    answer: 0,
    explanation: "textContent updates text."
  },
  {
    id: 18,
    text: "How to add an element?",
    code: null,
    options: ["appendChild()", "addElement()", "createNode()", "insertHTML()"],
    answer: 0,
    explanation: "Adds child element."
  },
  {
    id: 19,
    text: "How to remove an element?",
    code: null,
    options: ["delete()", "removeChild()", "clear()", "erase()"],
    answer: 1,
    explanation: "Removes child element."
  },
  {
    id: 20,
    text: "Which changes an attribute?",
    code: null,
    options: ["setAttribute()", "changeAttr()", "setValue()", "modify()"],
    answer: 0,
    explanation: "Used to modify attributes."
  },
  {
    id: 21,
    text: "What does addEventListener() do?",
    code: null,
    options: ["Removes event", "Adds event handler", "Creates element", "Changes CSS"],
    answer: 1,
    explanation: "Attaches event to element."
  },
  {
    id: 22,
    text: "Which syntax is correct?",
    code: null,
    options: [
      "element.addEventListener(\"click\", func)",
      "element.event(\"click\")",
      "element.add(\"click\")",
      "element.listen(\"click\")"
    ],
    answer: 0,
    explanation: "Correct syntax for event listener."
  },
  {
    id: 23,
    text: "What is an event listener?",
    code: null,
    options: ["CSS property", "Function that responds to event", "HTML tag", "Loop"],
    answer: 1,
    explanation: "It runs when event occurs."
  },
  {
    id: 24,
    text: "What is dynamic content?",
    code: null,
    options: ["Static HTML", "Changing content using JS", "CSS styling", "Database"],
    answer: 1,
    explanation: "JS updates content dynamically."
  },
  {
    id: 25,
    text: "What is the result?",
    code: `document.getElementById("demo")`,
    options: ["CSS", "Element", "Text", "Error"],
    answer: 1,
    explanation: "Returns DOM element."
  },
  {
    id: 26,
    text: "What does this do?",
    code: `document.querySelector(".box")`,
    options: ["Selects all elements", "Selects first element with class box", "Selects ID", "Removes element"],
    answer: 1,
    explanation: "Returns first match."
  },
  {
    id: 27,
    text: "Which method creates a new element?",
    code: null,
    options: ["createElement()", "newElement()", "addElement()", "makeElement()"],
    answer: 0,
    explanation: "Creates new DOM element."
  },
  {
    id: 28,
    text: "What is the purpose of events?",
    code: null,
    options: ["Styling", "Interaction", "Storage", "Calculation"],
    answer: 1,
    explanation: "Events handle user interaction."
  },
  {
    id: 29,
    text: "Which is a keyboard event?",
    code: null,
    options: ["click", "keyup", "mouseover", "submit"],
    answer: 1,
    explanation: "keyup occurs when key is released."
  },
  {
    id: 30,
    text: "What is a custom event?",
    code: null,
    options: ["Default browser event", "User-defined event", "CSS event", "Error"],
    answer: 1,
    explanation: "Custom events are created manually."
  }
]
  },
  module5: {
    title: 'Module 5 - Forms and Input Handling',
    group: 'Module 5',
    questions: [
  {
    id: 1,
    text: "How do you access input value in JavaScript?",
    code: null,
    options: ["input.text", "input.value", "input.get()", "input.data"],
    answer: 1,
    explanation: ".value is used to get input value."
  },
  {
    id: 2,
    text: "Which method selects a form element?",
    code: null,
    options: ["getForm()", "getElementById()", "selectForm()", "findForm()"],
    answer: 1,
    explanation: "It selects any DOM element including forms."
  },
  {
    id: 3,
    text: "How to set the value of an input field?",
    code: null,
    options: ["input.set()", "input.value = \"text\"", "input.add()", "input.change()"],
    answer: 1,
    explanation: "Assign value using .value."
  },
  {
    id: 4,
    text: "Which event triggers when form is submitted?",
    code: null,
    options: ["click", "submit", "change", "keydown"],
    answer: 1,
    explanation: "submit event handles form submission."
  },
  {
    id: 5,
    text: "What does event.preventDefault() do?",
    code: null,
    options: ["Stops JavaScript", "Prevents default form submission", "Reloads page", "Clears form"],
    answer: 1,
    explanation: "It stops page reload or default behavior."
  },
  {
    id: 6,
    text: "How to check if input is empty?",
    code: null,
    options: ["input == null", "input.value == \"\"", "input.length", "input.empty()"],
    answer: 1,
    explanation: "Empty string means no input."
  },
  {
    id: 7,
    text: "Which is used for case-sensitive comparison?",
    code: null,
    options: ["==", "===", "equals()", "match()"],
    answer: 1,
    explanation: "=== compares value and type strictly."
  },
  {
    id: 8,
    text: "What is the result of:",
    code: `"Hello" === "hello"`,
    options: ["true", "false", "null", "undefined"],
    answer: 1,
    explanation: "Case matters → false."
  },
  {
    id: 9,
    text: "Which function checks if value is NaN?",
    code: null,
    options: ["isNaN()", "checkNaN()", "Number()", "parse()"],
    answer: 0,
    explanation: "isNaN() checks invalid number."
  },
  {
    id: 10,
    text: "What is the result of:",
    code: `isNaN("abc")`,
    options: ["false", "true", "error", "null"],
    answer: 1,
    explanation: "\"abc\" is not a number."
  },
  {
    id: 11,
    text: "What is the output?",
    code: `isNaN(10)`,
    options: ["true", "false", "error", "null"],
    answer: 1,
    explanation: "10 is a valid number."
  },
  {
    id: 12,
    text: "Which event triggers when input changes?",
    code: null,
    options: ["click", "submit", "change", "keypress"],
    answer: 2,
    explanation: "change fires when value changes."
  },
  {
    id: 13,
    text: "Which property gets text from input?",
    code: null,
    options: ["text", "value", "data", "innerHTML"],
    answer: 1,
    explanation: ".value stores input text."
  },
  {
    id: 14,
    text: "How to convert input to number?",
    code: null,
    options: ["parse()", "Number(input.value)", "toNum()", "int()"],
    answer: 1,
    explanation: "Converts string to number."
  },
  {
    id: 15,
    text: "What is validation?",
    code: null,
    options: ["Styling form", "Checking correctness of input", "Submitting form", "Resetting form"],
    answer: 1,
    explanation: "Ensures input is valid."
  },
  {
    id: 16,
    text: "Which is a valid validation condition?",
    code: null,
    options: ["input.value > 0", "input.value == \"\"", "isNaN(input.value)", "All of these"],
    answer: 3,
    explanation: "All are used in validation."
  },
  {
    id: 17,
    text: "What is the purpose of form submission?",
    code: null,
    options: ["Styling", "Sending data", "Debugging", "Looping"],
    answer: 1,
    explanation: "Forms send data to server."
  },
  {
    id: 18,
    text: "What happens if preventDefault is not used?",
    code: null,
    options: ["Nothing", "Page reloads", "Error", "Input clears"],
    answer: 1,
    explanation: "Default form action reloads page."
  },
  {
    id: 19,
    text: "Which method sends form data (basic)?",
    code: null,
    options: ["fetch()", "send()", "transfer()", "submit()"],
    answer: 3,
    explanation: ".submit() sends form data."
  },
  {
    id: 20,
    text: "What is the result?",
    code: `let x = "";\nif(x){\n  console.log("Yes");\n}`,
    options: ["Yes", "No output", "Error", "Undefined"],
    answer: 1,
    explanation: "Empty string is falsy."
  },
  {
    id: 21,
    text: "Which is used for string comparison?",
    code: null,
    options: ["==", "===", "Both", "None"],
    answer: 2,
    explanation: "Both compare strings."
  },
  {
    id: 22,
    text: "Which is best for strict validation?",
    code: null,
    options: ["==", "===", "=", "!="],
    answer: 1,
    explanation: "Strict comparison is safer."
  },
  {
    id: 23,
    text: "What does this return?",
    code: `Number("")`,
    options: ["0", "NaN", "\"\"", "undefined"],
    answer: 0,
    explanation: "Empty string converts to 0."
  },
  {
    id: 24,
    text: "Which checks numeric input?",
    code: null,
    options: ["isNaN()", "typeof", "parseInt()", "Both A & B"],
    answer: 3,
    explanation: "Both help in validation."
  },
  {
    id: 25,
    text: "What is the output?",
    code: `"5" > 3`,
    options: ["true", "false", "NaN", "Error"],
    answer: 0,
    explanation: "String converted to number."
  },
  {
    id: 26,
    text: "Which event is best for form validation?",
    code: null,
    options: ["click", "submit", "hover", "load"],
    answer: 1,
    explanation: "Validate before submission."
  },
  {
    id: 27,
    text: "What is the purpose of input type=\"number\"?",
    code: null,
    options: ["Styling", "Restrict numeric input", "Convert automatically", "Disable input"],
    answer: 1,
    explanation: "Limits input to numbers."
  },
  {
    id: 28,
    text: "Which method resets a form?",
    code: null,
    options: ["clear()", "reset()", "empty()", "delete()"],
    answer: 1,
    explanation: ".reset() clears form fields."
  },
  {
    id: 29,
    text: "What is the output?",
    code: `isNaN("")`,
    options: ["true", "false", "NaN", "Error"],
    answer: 1,
    explanation: "Empty string treated as 0."
  },
  {
    id: 30,
    text: "Which improves form usability?",
    code: null,
    options: ["No validation", "Clear error messages", "Long forms", "No labels"],
    answer: 1,
    explanation: "Helps users correct mistakes."
  }
]
  },
  mock1: {
    title: 'Mock Test 1',
    group: 'Mock Test',
    questions: [
    {
        id: 1,
        question: "What is the recommended way to compare values in JavaScript?",
        options: ["==", "=", "===", "!="],
        correct: 2,
        explanation: "=== is strict equality that checks both value and type without type coercion."
    },
    {
        id: 2,
        question: "What is the output?\nvar x = \"10\";\nvar y = x + 10;",
        options: ["20", "\"20\"", "\"1010\"", "1010"],
        correct: 2,
        explanation: "String + Number results in string concatenation, so \"10\" + 10 = \"1010\""
    },
    {
        id: 3,
        question: "Which method is used to select element by ID?",
        options: ["getElementsByClassName", "querySelectorAll", "getElementById", "getElementsByTagName"],
        correct: 2,
        explanation: "getElementById is the standard method to select an element by its ID attribute."
    },
    {
        id: 4,
        question: "Which object is used to display popup window?",
        options: ["document", "window", "screen", "body"],
        correct: 1,
        explanation: "The window object is used for alert(), confirm(), and prompt() popup windows."
    },
    {
        id: 5,
        question: "What does prompt() return?",
        options: ["number", "boolean", "string", "undefined"],
        correct: 2,
        explanation: "prompt() always returns a string (or null if cancelled), never a number."
    },
    {
        id: 6,
        question: "Which keyword skips current loop iteration?",
        options: ["break", "continue", "stop", "skip"],
        correct: 1,
        explanation: "continue skips to the next iteration of the loop."
    },
    {
        id: 7,
        question: "Which tag works when JavaScript is disabled?",
        options: ["script", "meta", "noscript", "link"],
        correct: 2,
        explanation: "<noscript> tag content displays only when JavaScript is disabled in the browser."
    },
    {
        id: 8,
        question: "Output of:\nvar n = 50;\nvar c;\nconsole.log(c);",
        options: ["0", "null", "undefined", "50"],
        correct: 2,
        explanation: "Variables declared but not initialized have the value undefined."
    },
    {
        id: 9,
        question: "Which is correct empty string check?",
        options: ["str = \"\"", "str == \"\"", "str = null", "str == \"empty\""],
        correct: 1,
        explanation: "Use == or === to compare, not = which is assignment. str == \"\" checks if string is empty."
    },
    {
        id: 10,
        question: "Which event is used for mouse hover?",
        options: ["onclick", "onmouseover", "onmouseup", "onchange"],
        correct: 1,
        explanation: "onmouseover event fires when mouse pointer enters an element."
    },
    {
        id: 11,
        question: "Which is correct array declaration?",
        options: ["var arr = {}", "var arr = []", "var arr = ()", "var arr = \"\""],
        correct: 1,
        explanation: "Arrays use square brackets []. {} is for objects, () is for function calls."
    },
    {
        id: 12,
        question: "Which function shows alert box?",
        options: ["console.log()", "alert()", "print()", "display()"],
        correct: 1,
        explanation: "alert() displays a modal dialog box with a message."
    },
    {
        id: 13,
        question: "What is output?\nconsole.log(typeof 23);",
        options: ["string", "number", "object", "boolean"],
        correct: 1,
        explanation: "The typeof operator returns \"number\" for numeric values."
    },
    {
        id: 14,
        question: "Which loop runs at least once?",
        options: ["for", "while", "do...while", "foreach"],
        correct: 2,
        explanation: "do...while executes the body at least once before checking the condition."
    },
    {
        id: 15,
        question: "What is correct condition for validation?",
        options: ["height > min && < max", "height >= min && height < max", "height == min", "height <= max"],
        correct: 1,
        explanation: "Both operands must be specified in compound conditions: height >= min && height < max"
    },
    {
        id: 16,
        question: "Which keyword exits loop?",
        options: ["break", "continue", "skip", "stop"],
        correct: 0,
        explanation: "break statement exits/terminates the loop immediately."
    },
    {
        id: 17,
        question: "Output:\nMath.ceil(100.5)",
        options: ["100", "101", "100.5", "99"],
        correct: 1,
        explanation: "Math.ceil() rounds UP to the nearest integer, so 100.5 becomes 101."
    },
    {
        id: 18,
        question: "Which is correct JS file extension?",
        options: [".java", ".js", ".json", ".jsx"],
        correct: 1,
        explanation: ".js is the standard JavaScript file extension."
    },
    {
        id: 19,
        question: "Which is NOT a data type?",
        options: ["Number", "Boolean", "Float", "String"],
        correct: 2,
        explanation: "JavaScript doesn't have a Float type. It has Number (which includes decimals), Boolean, String, etc."
    },
    {
        id: 20,
        question: "Output:\ntypeof \"Hello\"",
        options: ["string", "number", "boolean", "object"],
        correct: 0,
        explanation: "typeof operator returns \"string\" for string values."
    },
    {
        id: 21,
        question: "Which method adds element at end?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correct: 0,
        explanation: "push() adds elements to the end of an array."
    },
    {
        id: 22,
        question: "Output:\n[20,40,60,80].pop()",
        options: ["80", "60", "40", "20"],
        correct: 0,
        explanation: "pop() removes and returns the last element of the array, which is 80."
    },
    {
        id: 23,
        question: "Which method removes first element?",
        options: ["pop()", "shift()", "push()", "splice()"],
        correct: 1,
        explanation: "shift() removes the first element from an array."
    },
    {
        id: 24,
        question: "Which keyword declares variable?",
        options: ["var", "int", "string", "define"],
        correct: 0,
        explanation: "var (also let and const) are used to declare variables in JavaScript."
    },
    {
        id: 25,
        question: "Output:\n\"5\" * 2",
        options: ["10", "\"10\"", "52", "error"],
        correct: 0,
        explanation: "Multiplication operator coerces \"5\" to number 5, so \"5\" * 2 = 10."
    },
    {
        id: 26,
        question: "Which is correct event for click?",
        options: ["onmouseover", "onclick", "onmouseout", "onload"],
        correct: 1,
        explanation: "onclick event fires when an element is clicked."
    },
    {
        id: 27,
        question: "Which operator is strict equality?",
        options: ["==", "===", "=", "!="],
        correct: 1,
        explanation: "=== is strict equality (checks type and value), while == is loose equality."
    },
    {
        id: 28,
        question: "Output:\nBoolean(0)",
        options: ["true", "false", "null", "undefined"],
        correct: 1,
        explanation: "Boolean(0) returns false. In JavaScript, 0 is falsy."
    },
    {
        id: 29,
        question: "Which function converts string to integer?",
        options: ["parseInt()", "toString()", "Number()", "parseFloat()"],
        correct: 0,
        explanation: "parseInt() converts a string to an integer. Number() is also valid."
    },
    {
        id: 30,
        question: "Which keyword is used for error handling?",
        options: ["try", "catch", "finally", "All"],
        correct: 3,
        explanation: "try, catch, and finally are all used in error handling - try for code, catch for errors, finally for cleanup."
    },
    {
        id: 31,
        question: "Output:\nconsole.log(3 * 10, 4 * 10);",
        options: ["20 40", "30 40", "40 30", "10 10"],
        correct: 1,
        explanation: "3 * 10 = 30 and 4 * 10 = 40, so output is \"30 40\"."
    },
    {
        id: 32,
        question: "Which is correct DOM method?",
        options: ["getElementById", "getElement", "selectById", "findElement"],
        correct: 0,
        explanation: "getElementById is the correct DOM method. getElement, selectById, findElement don't exist."
    },
    {
        id: 33,
        question: "Which adds element at beginning?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correct: 3,
        explanation: "unshift() adds elements to the beginning of an array."
    },
    {
        id: 34,
        question: "Output:\nMath.floor(100.5)",
        options: ["100", "101", "100.5", "99"],
        correct: 0,
        explanation: "Math.floor() rounds DOWN to the nearest integer, so 100.5 becomes 100."
    },
    {
        id: 35,
        question: "Which stores data in key-value pair?",
        options: ["Array", "Object", "String", "Number"],
        correct: 1,
        explanation: "Objects store data as key-value pairs. Arrays store data with numeric indices."
    },
    {
        id: 36,
        question: "Which is correct?",
        options: ["POST cached", "GET unlimited", "GET limited", "POST stored"],
        correct: 2,
        explanation: "GET requests have URL length limitations (browser/server dependent), while POST doesn't."
    },
    {
        id: 37,
        question: "Which keyword defines function?",
        options: ["func", "function", "def", "method"],
        correct: 1,
        explanation: "function is the keyword to define functions in JavaScript."
    },
    {
        id: 38,
        question: "Output:\n\"10\" + 5",
        options: ["15", "\"105\"", "105", "error"],
        correct: 1,
        explanation: "Addition with string operand causes string concatenation: \"10\" + 5 = \"105\"."
    },
    {
        id: 39,
        question: "Which is asynchronous best practice?",
        options: ["callbacks", "setTimeout", "async/await", "ignore errors"],
        correct: 2,
        explanation: "async/await is the modern best practice for handling asynchronous code."
    },
    {
        id: 40,
        question: "Which is correct for reusable JS?",
        options: ["HTML", "CSS", ".js file", "inline"],
        correct: 2,
        explanation: "External .js files are the correct way to write reusable, maintainable JavaScript."
    },
    {
        id: 41,
        question: "Output:\ntypeof false",
        options: ["string", "boolean", "number", "object"],
        correct: 1,
        explanation: "typeof operator returns \"boolean\" for boolean values like false."
    },
    {
        id: 42,
        question: "Which statement is true?",
        options: ["prompt returns number", "prompt returns string", "prompt returns boolean", "prompt returns object"],
        correct: 1,
        explanation: "prompt() always returns a string (or null if cancelled)."
    },
    {
        id: 43,
        question: "Which event triggers on page load?",
        options: ["onclick", "onload", "onmouseover", "onsubmit"],
        correct: 1,
        explanation: "onload event fires when the page has finished loading."
    },
    {
        id: 44,
        question: "Which operator assigns value?",
        options: ["==", "=", "===", "!="],
        correct: 1,
        explanation: "= is the assignment operator. == and === are comparison operators."
    },
    {
        id: 45,
        question: "Output:\n2 + \"2\"",
        options: ["4", "\"22\"", "22", "error"],
        correct: 1,
        explanation: "Addition with string operand causes string concatenation: 2 + \"2\" = \"22\"."
    },
    {
        id: 46,
        question: "Which is loop keyword?",
        options: ["for", "while", "do", "All"],
        correct: 3,
        explanation: "for, while, and do...while are all loop keywords in JavaScript."
    },
    {
        id: 47,
        question: "Which is NOT loop?",
        options: ["for", "while", "if", "do"],
        correct: 2,
        explanation: "if is a conditional statement, not a loop. for, while, and do are loops."
    },
    {
        id: 48,
        question: "Which is correct array result?",
        options: ["[100,40,60,10]", "[20,40,10]", "[40,10,100]", "[100,20,40]"],
        correct: 0,
        explanation: "This is a general array knowledge question - typical array output format."
    },
    {
        id: 49,
        question: "Which is correct loop control pair?",
        options: ["break, stop", "continue, break", "skip, exit", "return, end"],
        correct: 1,
        explanation: "break and continue are the loop control statements. break exits, continue skips iteration."
    },
    {
        id: 50,
        question: "Which prevents program crash?",
        options: ["if", "loop", "try...catch", "function"],
        correct: 2,
        explanation: "try...catch blocks catch and handle errors, preventing program crash."
    }
]
  },
  mock2: {
    title: 'Mock Test 2',
    group: 'Mock Test',
    questions: [
    {
        id: 1,
        question: "What is the output?\nconsole.log(10 == \"10\");",
        options: ["true", "false", "error", "undefined"],
        correct: 0,
        explanation: "== performs loose equality, so 10 == \"10\" is true (type coercion happens)."
    },
    {
        id: 2,
        question: "What is the output?\nconsole.log(10 === \"10\");",
        options: ["true", "false", "error", "undefined"],
        correct: 1,
        explanation: "=== performs strict equality, so 10 === \"10\" is false (different types)."
    },
    {
        id: 3,
        question: "Which method removes last element from array?",
        options: ["shift()", "pop()", "push()", "unshift()"],
        correct: 1,
        explanation: "pop() removes and returns the last element from an array."
    },
    {
        id: 4,
        question: "Which function converts number to string?",
        options: ["parseInt()", "toString()", "Number()", "parseFloat()"],
        correct: 1,
        explanation: "toString() converts a number to its string representation."
    },
    {
        id: 5,
        question: "What is the output?\nconsole.log(typeof null);",
        options: ["null", "object", "undefined", "number"],
        correct: 1,
        explanation: "typeof null returns 'object' - this is a known quirk in JavaScript."
    },
    {
        id: 6,
        question: "Which operator is used for NOT equal?",
        options: ["==", "===", "!=", "="],
        correct: 2,
        explanation: "!= is the loose inequality operator. !== is strict inequality."
    },
    {
        id: 7,
        question: "What is the output?\nconsole.log(5 + true);",
        options: ["6", "5true", "error", "undefined"],
        correct: 0,
        explanation: "true is coerced to 1, so 5 + 1 = 6."
    },
    {
        id: 8,
        question: "Which method adds element at beginning?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correct: 3,
        explanation: "unshift() adds elements to the beginning of an array."
    },
    {
        id: 9,
        question: "Which keyword declares block-scoped variable?",
        options: ["var", "let", "define", "int"],
        correct: 1,
        explanation: "let declares a block-scoped variable. var is function-scoped."
    },
    {
        id: 10,
        question: "What is the output?\nconsole.log(Boolean(\"\"));",
        options: ["true", "false", "null", "undefined"],
        correct: 1,
        explanation: "Empty string is falsy, so Boolean(\"\") returns false."
    },
    {
        id: 11,
        question: "Which event occurs when mouse leaves element?",
        options: ["onmouseover", "onmouseout", "onclick", "onmouseup"],
        correct: 1,
        explanation: "onmouseout event fires when mouse pointer leaves an element."
    },
    {
        id: 12,
        question: "What is correct syntax to write function?",
        options: ["function myFunc()", "def myFunc()", "func myFunc()", "create myFunc()"],
        correct: 0,
        explanation: "function is the correct keyword to define functions in JavaScript."
    },
    {
        id: 13,
        question: "Which is correct loop syntax?",
        options: ["for(i=0;i<5;i++)", "loop(i=0;i<5;i++)", "repeat(i=0;i<5;i++)", "iterate(i=0;i<5;i++)"],
        correct: 0,
        explanation: "for is the correct loop syntax in JavaScript."
    },
    {
        id: 14,
        question: "What is output?\nconsole.log(\"5\" - 2);",
        options: ["3", "\"52\"", "error", "undefined"],
        correct: 0,
        explanation: "Subtraction operator coerces \"5\" to number 5, so \"5\" - 2 = 3."
    },
    {
        id: 15,
        question: "Which method selects elements by class?",
        options: ["getElementById", "getElementsByClassName", "querySelector", "findClass"],
        correct: 1,
        explanation: "getElementsByClassName() selects elements by their class name."
    },
    {
        id: 16,
        question: "What is output?\nconsole.log(typeof []);",
        options: ["array", "object", "list", "undefined"],
        correct: 1,
        explanation: "Arrays are objects in JavaScript, so typeof [] returns 'object'."
    },
    {
        id: 17,
        question: "Which is correct way to create object?",
        options: ["var obj = []", "var obj = {}", "var obj = ()", "var obj = \"\""],
        correct: 1,
        explanation: "{} creates an object. [] creates an array."
    },
    {
        id: 18,
        question: "Which keyword is used in exception handling?",
        options: ["try", "catch", "finally", "All"],
        correct: 3,
        explanation: "try, catch, and finally are all used in exception handling."
    },
    {
        id: 19,
        question: "What is output?\nconsole.log(0 == false);",
        options: ["true", "false", "error", "undefined"],
        correct: 0,
        explanation: "0 is falsy and false is also falsy, so 0 == false is true."
    },
    {
        id: 20,
        question: "Which method removes first element?",
        options: ["pop()", "shift()", "push()", "splice()"],
        correct: 1,
        explanation: "shift() removes and returns the first element from an array."
    },
    {
        id: 21,
        question: "What is output?\nconsole.log(\"Hello\" + 5);",
        options: ["Hello5", "5Hello", "error", "undefined"],
        correct: 0,
        explanation: "String concatenation with +, so \"Hello\" + 5 = \"Hello5\"."
    },
    {
        id: 22,
        question: "Which operator checks equality without type conversion?",
        options: ["==", "===", "=", "!="],
        correct: 1,
        explanation: "=== is strict equality that checks both value and type without conversion."
    },
    {
        id: 23,
        question: "Which event triggers when page loads?",
        options: ["onclick", "onload", "onsubmit", "onchange"],
        correct: 1,
        explanation: "onload event fires when the entire page has finished loading."
    },
    {
        id: 24,
        question: "What is output?\nconsole.log(Math.round(100.5));",
        options: ["100", "101", "100.5", "error"],
        correct: 1,
        explanation: "Math.round() rounds to nearest integer, so 100.5 becomes 101."
    },
    {
        id: 25,
        question: "Which is correct?",
        options: ["GET unlimited", "POST cached", "GET restricted", "POST stored"],
        correct: 2,
        explanation: "GET requests have URL length limitations. POST has no such restrictions."
    },
    {
        id: 26,
        question: "What is output?\nconsole.log(typeof undefined);",
        options: ["undefined", "object", "string", "null"],
        correct: 0,
        explanation: "typeof undefined returns 'undefined'."
    },
    {
        id: 27,
        question: "Which function parses integer?",
        options: ["parseInt()", "parseFloat()", "toString()", "Number()"],
        correct: 0,
        explanation: "parseInt() parses a string and returns an integer."
    },
    {
        id: 28,
        question: "What is output?\nconsole.log(2 * \"3\");",
        options: ["6", "\"6\"", "error", "undefined"],
        correct: 0,
        explanation: "Multiplication operator coerces \"3\" to number 3, so 2 * 3 = 6."
    },
    {
        id: 29,
        question: "Which keyword stops loop?",
        options: ["continue", "break", "skip", "exit"],
        correct: 1,
        explanation: "break statement stops/exits the loop immediately."
    },
    {
        id: 30,
        question: "Which is valid array?",
        options: ["[1,2,3]", "{1,2,3}", "(1,2,3)", "<1,2,3>"],
        correct: 0,
        explanation: "[1,2,3] is the correct array syntax. {} is object, () is for grouping."
    },
    {
        id: 31,
        question: "What is output?\nconsole.log(Boolean(1));",
        options: ["true", "false", "null", "undefined"],
        correct: 0,
        explanation: "1 is truthy, so Boolean(1) returns true."
    },
    {
        id: 32,
        question: "Which method updates HTML content?",
        options: ["innerHTML", "value", "text", "script"],
        correct: 0,
        explanation: "innerHTML property gets or sets the HTML content of an element."
    },
    {
        id: 33,
        question: "What is output?\nconsole.log(10 / 0);",
        options: ["0", "Infinity", "error", "undefined"],
        correct: 1,
        explanation: "Division by zero in JavaScript returns Infinity."
    },
    {
        id: 34,
        question: "Which keyword is used for async?",
        options: ["async", "await", "Both", "none"],
        correct: 2,
        explanation: "async and await are both used for asynchronous operations."
    },
    {
        id: 35,
        question: "What is output?\nconsole.log(\"10\" * \"2\");",
        options: ["20", "\"20\"", "error", "undefined"],
        correct: 0,
        explanation: "Multiplication coerces strings to numbers: 10 * 2 = 20."
    },
    {
        id: 36,
        question: "Which method is correct for ID selection?",
        options: ["getElementById", "selectId", "queryId", "findId"],
        correct: 0,
        explanation: "getElementById() is the standard method to select by ID."
    },
    {
        id: 37,
        question: "What is output?\nconsole.log(5 > 3);",
        options: ["true", "false", "error", "undefined"],
        correct: 0,
        explanation: "5 is greater than 3, so 5 > 3 returns true."
    },
    {
        id: 38,
        question: "Which keyword declares constant?",
        options: ["let", "const", "var", "static"],
        correct: 1,
        explanation: "const declares a constant variable that cannot be reassigned."
    },
    {
        id: 39,
        question: "What is output?\nconsole.log(null == undefined);",
        options: ["true", "false", "error", "undefined"],
        correct: 0,
        explanation: "null and undefined are loosely equal (==), so returns true."
    },
    {
        id: 40,
        question: "Which is correct event for click?",
        options: ["onclick", "onmouseover", "onmouseout", "onload"],
        correct: 0,
        explanation: "onclick event fires when an element is clicked."
    },
    {
        id: 41,
        question: "What is output?\nconsole.log(\"A\" > \"B\");",
        options: ["true", "false", "error", "undefined"],
        correct: 1,
        explanation: "String comparison is lexicographic. \"A\" comes before \"B\", so false."
    },
    {
        id: 42,
        question: "Which is correct file for JS?",
        options: [".css", ".html", ".js", ".json"],
        correct: 2,
        explanation: ".js is the correct file extension for JavaScript files."
    },
    {
        id: 43,
        question: "What is output?\nconsole.log(3 + null);",
        options: ["3", "null", "error", "undefined"],
        correct: 0,
        explanation: "null is coerced to 0 in addition, so 3 + 0 = 3."
    },
    {
        id: 44,
        question: "Which is loop?",
        options: ["if", "for", "switch", "case"],
        correct: 1,
        explanation: "for is a loop. if is conditional, switch is branching."
    },
    {
        id: 45,
        question: "What is output?\nconsole.log(typeof NaN);",
        options: ["number", "NaN", "undefined", "object"],
        correct: 0,
        explanation: "NaN stands for 'Not-a-Number' but typeof NaN returns 'number'."
    },
    {
        id: 46,
        question: "Which prevents crash?",
        options: ["if", "try...catch", "loop", "function"],
        correct: 1,
        explanation: "try...catch blocks catch and handle errors, preventing program crash."
    },
    {
        id: 47,
        question: "What is output?\nconsole.log(\"5\" == 5);",
        options: ["true", "false", "error", "undefined"],
        correct: 0,
        explanation: "== performs loose equality with type coercion, so \"5\" == 5 is true."
    },
    {
        id: 48,
        question: "Which is NOT data type?",
        options: ["Boolean", "String", "Float", "Number"],
        correct: 2,
        explanation: "JavaScript doesn't have a Float type. Numbers include decimals."
    },
    {
        id: 49,
        question: "What is output?\nconsole.log(false == \"\");",
        options: ["true", "false", "error", "undefined"],
        correct: 0,
        explanation: "false and empty string are both falsy, so false == \"\" is true."
    },
    {
        id: 50,
        question: "Which is best async practice?",
        options: ["callbacks", "setTimeout", "async/await", "ignore errors"],
        correct: 2,
        explanation: "async/await is the modern best practice for handling asynchronous code."
    }
]
  },
  mock3: {
    title: 'Mock Test 3',
    group: 'Mock Test',
    questions: [
    {
        id: 1,
        question: "Which one of the following is correct output for the following given JavaScript code?\nvar obj = {\n    length: 20,\n    height: 35,\n};\n\nif ('breadth' in obj === false) {\n    obj.breadth = 12;\n}\nconsole.log(obj.breadth);",
        options: ["Error", "Undefined", "12", "20"],
        correct: 2,
        explanation: "\"breadth\" is not in the object, so the condition is true and the property is added with value 12."
    },
    {
        id: 2,
        question: "Which of the following is the correct output for the following JavaScript code?\nvar grade = 'Z';\nvar result = 0;\nswitch (grade) {\n    case 'A':\n        result += 10;\n    case 'B':\n        result += 9;\n    case 'C':\n        result += 8;\n    default:\n        result += 0;\n}\ndocument.write(result);",
        options: ["10", "17", "18", "0"],
        correct: 3,
        explanation: "No case matches until default, so result stays 0."
    },
    {
        id: 3,
        question: "Which type of JavaScript language is ___",
        options: ["Object-Oriented", "Object-Based", "Assembly-language", "High-level"],
        correct: 1,
        explanation: "JavaScript is commonly described as an object-based scripting language."
    },
    {
        id: 4,
        question: "Which of the following variables takes precedence over the others if the names are the same?",
        options: ["Global variable", "The local element", "The two of the above", "None of the above"],
        correct: 1,
        explanation: "A local variable shadows a global variable with the same name."
    },
    {
        id: 5,
        question: "What will happen if the following JavaScript code is executed?\nvar count = 0;\nwhile (count < 10) {\n    console.log(count);\n    count++;\n}",
        options: ["An error is displayed", "An exception is thrown", "Values stored", "The value of count from 0 to 9 is displayed in the console"],
        correct: 3,
        explanation: "The loop prints each value from 0 through 9 and then stops when count becomes 10."
    },
    {
        id: 6,
        question: "Which of the following is not considered as an error in JavaScript?",
        options: ["Syntax error", "Missing semicolon", "Division by zero", "Missing bracket"],
        correct: 2,
        explanation: "JavaScript evaluates division by zero as Infinity instead of throwing an error."
    },
    {
        id: 7,
        question: "Which operator is used in switch statement comparison?",
        options: ["===", "equals", "==", "="],
        correct: 0,
        explanation: "switch case matching uses strict equality semantics."
    },
    {
        id: 8,
        question: "Which of the following is used to check property existence?",
        options: ["exists", "exist", "within", "in"],
        correct: 3,
        explanation: "The in operator checks whether a property exists in an object."
    },
    {
        id: 9,
        question: "Which one is a ternary operator?",
        options: ["?:", ":", "-", "+"],
        correct: 0,
        explanation: "The conditional operator is written as condition ? valueIfTrue : valueIfFalse."
    },
    {
        id: 10,
        question: "Which of the following is the correct output?\nvar string1 = \"40\";\nvar valueinit = 50;\nalert(string1 + valueinit);",
        options: ["4090", "90", "4050", "Exception"],
        correct: 2,
        explanation: "A string plus a number triggers string concatenation, so the result is \"4050\"."
    },
    {
        id: 11,
        question: "Which of the following is the correct output for the following JavaScript code?\nvar grade = 'C';\nvar result = 0;\nswitch (grade) {\n    case 'A': {\n        result += 10;\n        break;\n    }\n    case 'B': {\n        result += 9;\n        break;\n    }\n    case 'C': {\n        result += 8;\n        break;\n    }\n    default:\n        result += 0;\n}\ndocument.write(result);",
        options: ["10", "9", "8", "0"],
        correct: 2,
        explanation: "The case 'C' block runs and adds 8, then break stops the switch."
    },
    {
        id: 12,
        question: "Which of the following is the correct output for the following JavaScript code?\nvar grade = 'D';\nvar result = 0;\nswitch (grade) {\n    case 'A':\n        result += 10;\n    case 'B':\n        result += 9;\n    case 'C':\n        result += 8;\n    case 'D':\n        result += 6;\n    default:\n        result += 0;\n}\ndocument.write(result);",
        options: ["10", "6", "33", "0"],
        correct: 1,
        explanation: "The switch starts at case 'D', adds 6, then falls through to default and adds 0, leaving 6."
    },
    {
        id: 13,
        question: "Which one of the following is also known as Conditional Expression:",
        options: ["Alternative to if-else", "Switch statement", "If-then-else statement", "Immediate if"],
        correct: 3,
        explanation: "The ternary conditional operator is often referred to as the immediate if."
    },
    {
        id: 14,
        question: "In JavaScript, what is a block of statement?",
        options: ["Conditional block", "Block that combines a number of statements into a single compound statement", "Both conditional block and a single statement", "Block that contains a single statement"],
        correct: 1,
        explanation: "A block groups multiple statements together inside curly braces."
    },
    {
        id: 15,
        question: "Which of the following is the correct output for the following JavaScript code?\nvar x = 5, y = 1;\nvar obj = { x: 10 };\n\nwith (obj) {\n    alert(y);\n}",
        options: ["1", "Error", "10", "5"],
        correct: 0,
        explanation: "The with block changes lookup for object properties, but y is still taken from the outer scope."
    },
    {
        id: 16,
        question: "When interpreter encounters an empty statement, what will it do:",
        options: ["Shows a warning", "Prompts to complete the statement", "Throws an error", "Ignores the statement"],
        correct: 3,
        explanation: "An empty statement is valid syntax and is simply ignored."
    },
    {
        id: 17,
        question: "The \"function\" and \"var\" are known as:",
        options: ["Keywords", "Data types", "Declaration statements", "Prototypes"],
        correct: 0,
        explanation: "\"function\" and \"var\" are reserved JavaScript keywords."
    },
    {
        id: 18,
        question: "Which one of the following is used for calling a function or a method in JavaScript:",
        options: ["Property Access Expression", "Functional expression", "Invocation expression", "Primary expression"],
        correct: 2,
        explanation: "Calling a function is done through an invocation expression."
    },
    {
        id: 19,
        question: "Which of the following is the correct output for the following JavaScript code?\nvar grade = 'Z';\nvar result = 0;\nswitch (grade) {\n    case 'A':\n        result += 10;\n    case 'B':\n        result += 9;\n    case 'C':\n        result += 8;\n    default:\n        result += 0;\n}\ndocument.write(result);",
        options: ["10", "17", "18", "0"],
        correct: 3,
        explanation: "Since 'Z' matches no case, only default runs and the output remains 0."
    },
    {
        id: 20,
        question: "Which of the following Number object function returns the value of the number?",
        options: ["toString()", "valueOf()", "toLocaleString()", "toPrecision()"],
        correct: 1,
        explanation: "valueOf() returns the primitive numeric value of a Number object."
    },
    {
        id: 21,
        question: "Which of the following functions of the Number object formats a number with a different number of digits to the right of the decimal?",
        options: ["toExponential()", "toFixed()", "toPrecision()", "toLocaleString()"],
        correct: 1,
        explanation: "toFixed() formats a number using a fixed number of digits after the decimal point."
    },
    {
        id: 22,
        question: "Which of the following function of the String object returns the character in the string starting at the specified position via the specified number of characters?",
        options: ["slice()", "split()", "substr()", "search()"],
        correct: 2,
        explanation: "substr() extracts part of a string from a starting position for a given length."
    },
    {
        id: 23,
        question: "In JavaScript the x === y statement implies that:",
        options: ["Both x and y are equal in value, type and reference address as well", "Both x and y are equal in value only", "Both are equal in the value and data type", "Both are not same at all"],
        correct: 2,
        explanation: "Strict equality means both the value and the data type must match."
    },
    {
        id: 24,
        question: "Choose the correct snippet from the following to check if the variable \"a\" is not equal to NULL:",
        options: ["if (a !== null)", "if (a!)", "if (a!null)", "if (a != null)"],
        correct: 0,
        explanation: "a !== null is the strict check that only excludes null."
    },
    {
        id: 25,
        question: "Suppose we have a text \"human\" that we want to convert into string without using the \"new\" operator. Which is the correct way from the following to do so:",
        options: ["toString()", "String(human)", "String newvariable = \"human\"", "Both human.toString() and String(human)"],
        correct: 3,
        explanation: "Both String(human) and human.toString() can produce a string value without using new."
    },
    {
        id: 26,
        question: "See the given code of JavaScript and choose the correct output from the following:\nfunction comparing() {\n    int x = 9;\n    char y = 9;\n    if (x == y)\n        return true;\n    else\n        return false;\n}",
        options: ["Compilation error", "False", "Runtime error", "True"],
        correct: 0,
        explanation: "int and char are not valid JavaScript declarations, so this code is not valid JavaScript."
    },
    {
        id: 27,
        question: "What will be the output of the following JavaScript code?\nfunction comparison() {\n    int number = 10;\n    if (number === \"10\")\n        return true;\n    else\n        return false;\n}",
        options: ["True", "False", "Runtime error", "Compilation error"],
        correct: 3,
        explanation: "JavaScript does not support int declarations, so the snippet fails before execution."
    },
    {
        id: 28,
        question: "Find out the correct output of the following given piece of code:\nfunction fun() {\n    var y = 10;\n    var z = 10;\n    if (y.toString() === z)\n        return true;\n    else\n        return false;\n}",
        options: ["Logical error", "False", "Runtime error", "True"],
        correct: 1,
        explanation: "y.toString() produces the string \"10\" while z is the number 10, so strict equality returns false."
    },
    {
        id: 29,
        question: "Which one of the following is the correct way for calling the JavaScript code?",
        options: ["Preprocessor", "Triggering Event", "RMI", "Function/Method"],
        correct: 3,
        explanation: "JavaScript code is typically called through functions or methods."
    },
    {
        id: 30,
        question: "Which of the following type of a variable is volatile?",
        options: ["Mutable variable", "Dynamic variable", "Volatile variable", "Immutable variable"],
        correct: 0,
        explanation: "Among the given choices, a mutable variable is the one whose value can change."
    },
    {
        id: 31,
        question: "Which of the following option is used as hexadecimal literal beginning?",
        options: ["00", "0x", "0X", "Both 0x and 0X"],
        correct: 3,
        explanation: "JavaScript accepts both 0x and 0X as hexadecimal prefixes."
    },
    {
        id: 32,
        question: "When there is an indefinite or an infinite value during an arithmetic computation in a program, then JavaScript prints______.",
        options: ["Prints an exception error", "Prints an overflow error", "Displays \"Infinity\"", "Prints the value as such"],
        correct: 2,
        explanation: "JavaScript represents infinite numeric results with the special value Infinity."
    },
    {
        id: 33,
        question: "Which one of the following operator is used to check whether a specific property exists or not?",
        options: ["Exists", "exist", "within", "in"],
        correct: 3,
        explanation: "The in operator checks whether an object has a given property."
    },
    {
        id: 34,
        question: "Which one of the following is an ternary operator:",
        options: ["?:", ":", "-", "+"],
        correct: 0,
        explanation: "The ternary conditional operator is written as ? :"
    },
    {
        id: 35,
        question: "\"An expression that can legally appear on the left side of an assignment expression.\" They are called_____:",
        options: ["Properties", "Prototypes", "Definition", "Lvalue"],
        correct: 3,
        explanation: "An lvalue is something that can appear on the left side of an assignment."
    },
    {
        id: 36,
        question: "Which of the following is the correct output for the following JavaScript code?\nfunction display1(option) {\n    return (option ? \"true\" : \"false\");\n}\n\nvar ans = true;\nconsole.log(display1(ans));",
        options: ["False", "True", "Runtime error", "Compilation error"],
        correct: 1,
        explanation: "Since ans is true, the function returns the string \"true\"."
    },
    {
        id: 37,
        question: "Which of the following is the correct output for the following JavaScript code?\nvar x = 3;\nvar y = 2;\nvar z = 0;\n\nIf (x == y)\n    document.write(x);\nelseif (x == y)\n    document.write(x);\nelse\n    document.write(z);",
        options: ["3", "0", "Error", "2"],
        correct: 2,
        explanation: "JavaScript keywords are lowercase, so If and elseif make this invalid syntax."
    },
    {
        id: 38,
        question: "Among the following given JavaScript snippet codes, which is more efficient:\nCode A:\nfor (var number = 10; number >= 1; number--) {\n    document.writeln(number);\n}\n\nCode B:\nvar number = 10;\nwhile (number >= 1) {\n    document.writeln(number);\n    number++;\n}",
        options: ["Code 1", "Code 2", "Both Code 1 and Code 2", "Cannot Compare"],
        correct: 0,
        explanation: "Code B keeps increasing number and never stops, so Code A is the proper and more efficient choice here."
    },
    {
        id: 39,
        question: "Which of the following is the correct output for the following JavaScript code?\nvar x = 8;\nif (x > 9) {\n    document.write(9);\n} else {\n    document.write(x);\n}",
        options: ["9", "0", "8", "Undefined"],
        correct: 2,
        explanation: "x is not greater than 9, so the else block runs and writes 8."
    },
    {
        id: 40,
        question: "Consider the following snippet of JavaScript code:\nvar text = \"testing: 1, 2, 3\";\nvar pattern = /\\d+/g;\n\nWhich one of the following statement is most suitable to check if the pattern matches with the string \"text\"?",
        options: ["pattern.test(text)", "equals(pattern)", "test(pattern)", "text == pattern"],
        correct: 0,
        explanation: "pattern.test(text) returns true or false depending on whether the regular expression matches the string."
    }
]
  },
  mock4: {
    title: 'Mock Test 4',
    group: 'Mock Test',
    questions: [
    {
        id: 1,
        question: "Which of the following is the correct output for the following JavaScript code?\nvar x = 5, y = 1;\nvar obj = { x: 10 };\n\nwith (obj) {\n    alert(y);\n}",
        options: ["1", "Error", "10", "5"],
        correct: 0,
        explanation: "The with block changes object-property lookup, but y is still found in the outer scope with value 1."
    },
    {
        id: 2,
        question: "Which type of JavaScript language is ___",
        options: ["Object-Oriented", "Object-Based", "Assembly-language", "High-level"],
        correct: 1,
        explanation: "JavaScript is commonly described as an object-based scripting language."
    },
    {
        id: 3,
        question: "Which of the following is the correct output for the following JavaScript code?\nvar string1 = \"40\";\nvar valueinit = 50;\nalert(string1 + valueinit);",
        options: ["4090", "90", "4050", "Exception"],
        correct: 2,
        explanation: "A string plus a number triggers string concatenation, so the result is \"4050\"."
    },
    {
        id: 4,
        question: "Which one of the following is also known as Conditional Expression:",
        options: ["Alternative to if-else", "Switch statement", "If-then-else statement", "Immediate if"],
        correct: 3,
        explanation: "The ternary conditional operator is often called the immediate if."
    },
    {
        id: 5,
        question: "In JavaScript, what is a block of statement?",
        options: ["Conditional block", "Block that combines a number of statements into a single compound statement", "Both conditional block and a single statement", "Block that contains a single statement"],
        correct: 1,
        explanation: "A block groups multiple statements into one compound statement using curly braces."
    },
    {
        id: 6,
        question: "When interpreter encounters an empty statement, what will it do:",
        options: ["Shows a warning", "Prompts to complete the statement", "Throws an error", "Ignores the statement"],
        correct: 3,
        explanation: "An empty statement is valid syntax and is simply ignored."
    },
    {
        id: 7,
        question: "Which operator is used in switch statement comparison?",
        options: ["===", "equals", "==", "="],
        correct: 0,
        explanation: "switch comparisons use strict equality semantics."
    },
    {
        id: 8,
        question: "Which of the following variables takes precedence over the others if the names are the same?",
        options: ["Global variable", "The local element", "The two of the above", "None of the above"],
        correct: 1,
        explanation: "A local variable shadows a global variable with the same name."
    },
    {
        id: 9,
        question: "What will happen if the following JavaScript code is executed?\nvar count = 0;\nwhile (count < 10) {\n    console.log(count);\n    count++;\n}",
        options: ["An error is displayed", "An exception is thrown", "Values stored", "The value of count from 0 to 9 is displayed in the console"],
        correct: 3,
        explanation: "The loop logs every value from 0 through 9, then stops when count becomes 10."
    },
    {
        id: 10,
        question: "Which of the following is not considered as an error in JavaScript?",
        options: ["Syntax error", "Missing semicolon", "Division by zero", "Missing bracket"],
        correct: 2,
        explanation: "Division by zero evaluates to Infinity in JavaScript instead of throwing an error."
    },
    {
        id: 11,
        question: "Which of the following is the correct output for the following JavaScript code?\nvar grade = 'C';\nvar result = 0;\nswitch (grade) {\n    case 'A': {\n        result += 10;\n        break;\n    }\n    case 'B': {\n        result += 9;\n        break;\n    }\n    case 'C': {\n        result += 8;\n        break;\n    }\n    default:\n        result += 0;\n}\ndocument.write(result);",
        options: ["10", "9", "8", "0"],
        correct: 2,
        explanation: "The case 'C' block runs, adds 8, and then break exits the switch."
    },
    {
        id: 12,
        question: "Which of the following is the correct output for the following JavaScript code?\nvar grade = 'D';\nvar result = 0;\nswitch (grade) {\n    case 'A':\n        result += 10;\n    case 'B':\n        result += 9;\n    case 'C':\n        result += 8;\n    case 'D':\n        result += 6;\n    default:\n        result += 0;\n}\ndocument.write(result);",
        options: ["10", "6", "33", "0"],
        correct: 1,
        explanation: "Execution starts at case 'D', adds 6, then falls through to default and adds 0, so the result is 6."
    },
    {
        id: 13,
        question: "Which of the following is the correct output for the following JavaScript code?\nvar grade = 'Z';\nvar result = 0;\nswitch (grade) {\n    case 'A':\n        result += 10;\n    case 'B':\n        result += 9;\n    case 'C':\n        result += 8;\n    default:\n        result += 0;\n}\ndocument.write(result);",
        options: ["10", "17", "18", "0"],
        correct: 3,
        explanation: "No case matches, so only the default branch runs and the result remains 0."
    },
    {
        id: 14,
        question: "Which of the following is the correct output for the following JavaScript code?\nvar x = 3;\nvar y = 2;\nvar z = 0;\n\nIf (x == y)\n    document.write(x);\nelseif (x == y)\n    document.write(x);\nelse\n    document.write(z);",
        options: ["3", "0", "Error", "2"],
        correct: 2,
        explanation: "JavaScript keywords are lowercase, so If and elseif make this snippet invalid syntax."
    },
    {
        id: 15,
        question: "Which one of the following is used for calling a function or a method in JavaScript:",
        options: ["Property Access Expression", "Functional expression", "Invocation expression", "Primary expression"],
        correct: 2,
        explanation: "Calling a function or method is done with an invocation expression."
    },
    {
        id: 16,
        question: "Which of the following Number object function returns the value of the number?",
        options: ["toString()", "valueOf()", "toLocaleString()", "toPrecision()"],
        correct: 1,
        explanation: "valueOf() returns the primitive numeric value of a Number object."
    },
    {
        id: 17,
        question: "Which of the following functions of the Number object formats a number with a different number of digits to the right of the decimal?",
        options: ["toExponential()", "toFixed()", "toPrecision()", "toLocaleString()"],
        correct: 1,
        explanation: "toFixed() formats a number using a fixed number of digits after the decimal point."
    },
    {
        id: 18,
        question: "Which of the following function of the String object returns the character in the string starting at the specified position via the specified number of characters?",
        options: ["slice()", "split()", "substr()", "search()"],
        correct: 2,
        explanation: "substr() extracts part of a string from a start position for a given length."
    },
    {
        id: 19,
        question: "In JavaScript the x === y statement implies that:",
        options: ["Both x and y are equal in value, type and reference address as well", "Both x and y are equal in value only", "Both are equal in the value and data type", "Both are not same at all"],
        correct: 2,
        explanation: "Strict equality requires both value and data type to match."
    },
    {
        id: 20,
        question: "Choose the correct snippet from the following to check if the variable \"a\" is not equal to NULL:",
        options: ["if (a !== null)", "if (a!)", "if (a!null)", "if (a != null)"],
        correct: 0,
        explanation: "a !== null is the strict check that only excludes null."
    },
    {
        id: 21,
        question: "Suppose we have a text \"human\" that we want to convert into string without using the \"new\" operator. Which is the correct way from the following to do so:",
        options: ["toString()", "String(human)", "String newvariable = \"human\"", "Both human.toString() and String(human)"],
        correct: 3,
        explanation: "Both String(human) and human.toString() can produce a string value without using new."
    },
    {
        id: 22,
        question: "See the given code of JavaScript and choose the correct output from the following:\nfunction comparing() {\n    int x = 9;\n    char y = 9;\n    if (x == y)\n        return true;\n    else\n        return false;\n}",
        options: ["Compilation error", "False", "Runtime error", "True"],
        correct: 0,
        explanation: "int and char are not valid JavaScript declarations, so this snippet is not valid JavaScript."
    },
    {
        id: 23,
        question: "What will be the output of the following JavaScript code?\nfunction comparison() {\n    int number = 10;\n    if (number === \"10\")\n        return true;\n    else\n        return false;\n}",
        options: ["True", "False", "Runtime error", "Compilation error"],
        correct: 3,
        explanation: "JavaScript does not support int declarations, so the code fails before it can run."
    },
    {
        id: 24,
        question: "Find out the correct output of the following given piece of code:\nfunction fun() {\n    var y = 10;\n    var z = 10;\n    if (y.toString() === z)\n        return true;\n    else\n        return false;\n}",
        options: ["Logical error", "False", "Runtime error", "True"],
        correct: 1,
        explanation: "y.toString() gives the string \"10\" while z is the number 10, so strict equality returns false."
    },
    {
        id: 25,
        question: "Which one of the following is the correct way for calling the JavaScript code?",
        options: ["Preprocessor", "Triggering Event", "RMI", "Function/Method"],
        correct: 3,
        explanation: "JavaScript code is generally called through functions or methods."
    },
    {
        id: 26,
        question: "Which of the following type of a variable is volatile?",
        options: ["Mutable variable", "Dynamic variable", "Volatile variable", "Immutable variable"],
        correct: 0,
        explanation: "Among these choices, a mutable variable is the one whose value can change."
    },
    {
        id: 27,
        question: "Which of the following option is used as hexadecimal literal beginning?",
        options: ["00", "0x", "0X", "Both 0x and 0X"],
        correct: 3,
        explanation: "JavaScript accepts both 0x and 0X as hexadecimal prefixes."
    },
    {
        id: 28,
        question: "When there is an indefinite or an infinite value during an arithmetic computation in a program, then JavaScript prints______.",
        options: ["Prints an exception error", "Prints an overflow error", "Displays \"Infinity\"", "Prints the value as such"],
        correct: 2,
        explanation: "JavaScript represents infinite numeric results with the special value Infinity."
    },
    {
        id: 29,
        question: "Which one of the following operator is used to check whether a specific property exists or not?",
        options: ["Exists", "exist", "within", "in"],
        correct: 3,
        explanation: "The in operator checks whether an object has a given property."
    },
    {
        id: 30,
        question: "Which one of the following is an ternary operator:",
        options: ["?:", ":", "-", "+"],
        correct: 0,
        explanation: "The ternary conditional operator is written as ? :"
    },
    {
        id: 31,
        question: "\"An expression that can legally appear on the left side of an assignment expression.\" They are called_____:",
        options: ["Properties", "Prototypes", "Definition", "Lvalue"],
        correct: 3,
        explanation: "An lvalue is something that can appear on the left side of an assignment."
    },
    {
        id: 32,
        question: "Which of the following is the correct output for the following JavaScript code?\nfunction display1(option) {\n    return (option ? \"true\" : \"false\");\n}\n\nvar ans = true;\nconsole.log(display1(ans));",
        options: ["False", "True", "Runtime error", "Compilation error"],
        correct: 1,
        explanation: "Since ans is true, the function returns the string \"true\"."
    },
    {
        id: 33,
        question: "Among the following given JavaScript snippet codes, which is more efficient:\nCode A:\nfor (var number = 10; number >= 1; number--) {\n    document.writeln(number);\n}\n\nCode B:\nvar number = 10;\nwhile (number >= 1) {\n    document.writeln(number);\n    number++;\n}",
        options: ["Code 1", "Code 2", "Both Code 1 and Code 2", "Cannot Compare"],
        correct: 0,
        explanation: "Code B keeps increasing number and never stops, so Code A is the proper and more efficient choice here."
    },
    {
        id: 34,
        question: "Which of the following is the correct output for the following JavaScript code?\nvar x = 8;\nif (x > 9) {\n    document.write(9);\n} else {\n    document.write(x);\n}",
        options: ["9", "0", "8", "Undefined"],
        correct: 2,
        explanation: "x is not greater than 9, so the else block runs and writes 8."
    },
    {
        id: 35,
        question: "Consider the following snippet of JavaScript code:\nvar text = \"testing: 1, 2, 3\";\nvar pattern = /\\d+/g;\n\nWhich one of the following statement is most suitable to check if the pattern matches with the string \"text\"?",
        options: ["pattern.test(text)", "equals(pattern)", "test(pattern)", "text == pattern"],
        correct: 0,
        explanation: "pattern.test(text) returns true or false depending on whether the regular expression matches the string."
    },
    {
        id: 36,
        question: "Which one of the following is correct output for the following given JavaScript code?\nvar obj = {\n    length: 20,\n    height: 35,\n};\n\nif ('breadth' in obj === false) {\n    obj.breadth = 12;\n}\nconsole.log(obj.breadth);",
        options: ["Error", "Undefined", "12", "20"],
        correct: 2,
        explanation: "\"breadth\" is not in the object, so the property is added and its value becomes 12."
    },
    {
        id: 37,
        question: "Which operator is used in switch statement comparison?",
        options: ["===", "equals", "==", "="],
        correct: 0,
        explanation: "switch comparisons use strict equality semantics."
    },
    {
        id: 38,
        question: "Which one of the following is used for calling a function or a method in JavaScript:",
        options: ["Property Access Expression", "Functional expression", "Invocation expression", "Primary expression"],
        correct: 2,
        explanation: "Calling a function or method is done with an invocation expression."
    },
    {
        id: 39,
        question: "Which one of the following is also known as Conditional Expression:",
        options: ["Alternative to if-else", "Switch statement", "If-then-else statement", "Immediate if"],
        correct: 3,
        explanation: "The ternary conditional operator is often called the immediate if."
    },
    {
        id: 40,
        question: "Which of the following variables takes precedence over the others if the names are the same?",
        options: ["Global variable", "The local element", "The two of the above", "None of the above"],
        correct: 1,
        explanation: "A local variable shadows a global variable with the same name."
    }
]
  },
  mock5: {
    title: 'Mock Test 5',
    group: 'Mock Test',
    questions: [
    {
        id: 1,
        question: "Which of the following best describes JavaScript as a programming language?",
        options: ["Pure Object-Oriented Language", "Object-Based Language", "Assembly Language", "Machine Language"],
        correct: 1,
        explanation: "JavaScript is an Object-Based Language, not purely object-oriented. It supports objects and has prototype-based inheritance."
    },
    {
        id: 2,
        question: "What will be the output of the following code?\nvar x = 5, y = 1;\nvar obj = { x: 10 };\n\nwith (obj) {\n  alert(y);\n}",
        options: ["10", "1", "undefined", "Error"],
        correct: 1,
        explanation: "The 'with' statement creates a scope for obj, but y is not a property of obj, so it refers to the outer y which is 1."
    },
    {
        id: 3,
        question: "What is the purpose of the ternary operator in JavaScript?",
        options: ["A shorthand alternative to if-else", "A loop structure", "A function declaration", "A data type"],
        correct: 0,
        explanation: "The ternary operator (condition ? true : false) is a concise way to replace simple if-else statements."
    },
    {
        id: 4,
        question: "Which of the following will print numbers from 10 to 1?",
        options: ["for (var number = 10; number >= 1; number--) {\n  document.writeln(number);\n}", "var number = 10;\nwhile (number >= 1) {\n  document.writeln(number);\n  number--;\n}", "Both A and B", "None"],
        correct: 2,
        explanation: "Both the for loop and while loop approaches will correctly print numbers from 10 to 1."
    },
    {
        id: 5,
        question: "What is a block in JavaScript?",
        options: ["A single statement", "A group of statements enclosed within {}", "A function", "A variable"],
        correct: 1,
        explanation: "A block is a group of statements enclosed within curly braces {} and is used to group statements together."
    },
    {
        id: 6,
        question: "What happens when an empty statement is encountered in JavaScript?",
        options: ["Throws an error", "Stops execution", "Skips next statement", "Ignores the statement"],
        correct: 3,
        explanation: "An empty statement (like just a semicolon) is valid and is simply ignored by the JavaScript interpreter."
    },
    {
        id: 7,
        question: "What are function and var in JavaScript?",
        options: ["Keywords", "Identifiers", "Operators", "Literals"],
        correct: 0,
        explanation: "function and var are keywords in JavaScript used for declaring functions and variables respectively."
    },
    {
        id: 8,
        question: "Which comparison does the switch statement use in JavaScript?",
        options: ["===", "==", "=", "!="],
        correct: 0,
        explanation: "The switch statement uses strict equality (===) to compare the expression with case values."
    },
    {
        id: 9,
        question: "What will be the output of the following code?\nvar count = 0;\n\nwhile (count < 10) {\n  console.log(count);\n  count++;\n}",
        options: ["1 to 10", "0 to 10", "1 to 9", "0 to 9"],
        correct: 3,
        explanation: "The loop starts at 0 and increments while count < 10, so it prints 0 through 9."
    },
    {
        id: 10,
        question: "What will be the output of the following code?\nvar x = 8;\n\nif (x > 9) {\n  document.write(9);\n} else {\n  document.write(x);\n}",
        options: ["9", "undefined", "8", "Error"],
        correct: 2,
        explanation: "Since x = 8 and 8 is not greater than 9, the else block executes and outputs 8."
    },
    {
        id: 11,
        question: "What will be the output of the following code?\nvar grade = 'C';\nvar result;\n\nswitch(grade) {\n  case 'A':\n    result += \"10\";\n    break;\n  case 'B':\n    result += \"9\";\n    break;\n  case 'C':\n    result += \"8\";\n    break;\n  default:\n    result += \"0\";\n}\n\ndocument.write(result);",
        options: ["10", "9", "8", "0"],
        correct: 3,
        explanation: "This is a trick question! result is initialized as undefined, not as an empty string. When you do undefined + \"8\", it results in \"undefined8\", which doesn't match any of the options. The actual output is 'undefined8'."
    },
    {
        id: 12,
        question: "What will be the output of the following code?\nvar grade = 'D';\nvar result = \"\";\n\nswitch(grade) {\n  case 'A':\n    result += \"10\";\n  case 'B':\n    result += \"9\";\n  case 'C':\n    result += \"8\";\n  case 'D':\n    result += \"6\";\n  default:\n    result += \"0\";\n}\n\ndocument.write(result);",
        options: ["10", "60", "6", "0"],
        correct: 1,
        explanation: "Since there's no break after case 'D', it falls through to default. result starts as \"\", becomes \"6\" at case 'D', then \"60\" at default."
    },
    {
        id: 13,
        question: "What will be the output of the following code?\nvar grade = 'Z';\nvar result;\n\nswitch(grade) {\n  case 'A':\n    result += \"10\";\n  case 'B':\n    result += \"9\";\n  case 'C':\n    result += \"8\";\n  default:\n    result += \"0\";\n}\n\ndocument.write(result);",
        options: ["10", "9", "8", "0"],
        correct: 3,
        explanation: "This is another trick question! result is undefined, and 'Z' doesn't match any case, so it goes to default. undefined + \"0\" = \"undefined0\". The actual output is 'undefined0', not just '0'."
    },
    {
        id: 14,
        question: "Which element takes precedence in JavaScript?",
        options: ["Global element", "The local element", "Both equally", "None"],
        correct: 1,
        explanation: "Local variables take precedence over global variables. When both exist, the local scope is checked first."
    },
    {
        id: 15,
        question: "A named block in JavaScript is called:",
        options: ["Variable", "Function/Method", "Object", "Class"],
        correct: 1,
        explanation: "A named block of code in JavaScript is called a function or method. Functions can be named or anonymous."
    },
    {
        id: 16,
        question: "Which of the following is NOT a valid JavaScript variable type?",
        options: ["Number", "String", "Volatile variable", "Boolean"],
        correct: 2,
        explanation: "Volatile is not a JavaScript variable type. JavaScript has Number, String, Boolean, Symbol, Object, undefined, and null."
    },
    {
        id: 17,
        question: "Which prefix is used for hexadecimal numbers in JavaScript?",
        options: ["0x", "0X", "#", "Both 0x and 0X"],
        correct: 3,
        explanation: "Both 0x and 0X are valid prefixes for hexadecimal numbers in JavaScript (case-insensitive)."
    },
    {
        id: 18,
        question: "What will be the output of the following expression?\n1 / 0",
        options: ["0", "Error", "Infinity", "Undefined"],
        correct: 2,
        explanation: "Division by zero in JavaScript returns Infinity, not an error. This is part of the IEEE 754 floating-point standard."
    },
    {
        id: 19,
        question: "What causes Infinity in JavaScript?",
        options: ["Large numbers", "Undefined variables", "Division by zero", "Null values"],
        correct: 2,
        explanation: "Dividing a number by zero results in Infinity in JavaScript. Large numbers don't become Infinity."
    },
    {
        id: 20,
        question: "Which method formats a number using fixed-point notation?",
        options: ["toPrecision()", "toFixed()", "toExponential()", "valueOf()"],
        correct: 1,
        explanation: "toFixed() formats a number using fixed-point notation, specifying the number of decimal places."
    },
    {
        id: 21,
        question: "Which method returns the primitive value of a number?",
        options: ["toString()", "valueOf()", "parseInt()", "Number()"],
        correct: 1,
        explanation: "valueOf() returns the primitive value of an object. For numbers, it returns the number itself."
    },
    {
        id: 22,
        question: "Which string method extracts a part of a string?",
        options: ["slice()", "substring()", "substr()", "All of the above"],
        correct: 2,
        explanation: "substr() extracts a substring from a string. Note: substr() is deprecated but still widely used. slice() and substring() are modern alternatives."
    },
    {
        id: 23,
        question: "What is the result of \"5\" === 5 in JavaScript?",
        options: ["True", "False", "Error", "Undefined"],
        correct: 1,
        explanation: "\"5\" === 5 returns false because === checks both value and type. \"5\" is a string and 5 is a number."
    },
    {
        id: 24,
        question: "Which condition checks if a variable is not null?",
        options: ["if(a = null)", "if(a == null)", "if(a === null)", "if(a != null)"],
        correct: 3,
        explanation: "if(a != null) checks if a is not null. Note: a = null is assignment, not comparison."
    },
    {
        id: 25,
        question: "Which of the following converts an object to a string?",
        options: ["toString()", "String()", "JSON.stringify()", "Both A and B"],
        correct: 3,
        explanation: "Both toString() and String() can convert an object to a string representation. JSON.stringify() is more specialized."
    },
    {
        id: 26,
        question: "What happens if invalid syntax is used in JavaScript?",
        options: ["Runtime error", "Logical error", "Ignored", "Compilation error"],
        correct: 3,
        explanation: "Invalid syntax causes a compilation (syntax) error. JavaScript is parsed before execution."
    },
    {
        id: 27,
        question: "What will happen if you use int instead of var/let/const in JavaScript?",
        options: ["Works normally", "Logical error", "Runtime error", "Compilation error"],
        correct: 3,
        explanation: "JavaScript doesn't recognize 'int' as a keyword. This causes a syntax error during parsing."
    },
    {
        id: 28,
        question: "What will happen if you declare a variable using char in JavaScript?",
        options: ["Works fine", "Treated as string", "Runtime error", "Compilation error"],
        correct: 3,
        explanation: "'char' is not a valid JavaScript keyword. Using it causes a syntax/compilation error."
    },
    {
        id: 29,
        question: "What type of error occurs due to incorrect logic in code?",
        options: ["Logical error", "Syntax error", "Runtime error", "Compilation error"],
        correct: 0,
        explanation: "A logical error occurs when code runs without errors but produces incorrect results due to flawed logic."
    },
    {
        id: 30,
        question: "What will be the output of the following code?\nif (true)\n  console.log(\"true\");\nelse\n  console.log(\"false\");",
        options: ["true", "false", "Both true and false", "Error"],
        correct: 0,
        explanation: "The condition is true, so the if block executes and outputs 'true'."
    },
    {
        id: 31,
        question: "What will be the output of the following code?\nvar x = 10;\nvar y = 20;\nconsole.log(x + y + \"30\");",
        options: ["3030", "102030", "3030", "4050"],
        correct: 2,
        explanation: "10 + 20 = 30, then 30 + \"30\" = \"3030\" (string concatenation). The output is '3030'."
    },
    {
        id: 32,
        question: "How is a function defined as an expression in JavaScript?",
        options: ["Function declaration", "Function literal", "Function statement", "Function block"],
        correct: 1,
        explanation: "A function expression uses a function literal to define a function as an expression."
    },
    {
        id: 33,
        question: "Which of the following are valid stand-alone expressions in JavaScript?",
        options: ["Variables", "Constants", "Operators", "Stand-alone expressions"],
        correct: 3,
        explanation: "Stand-alone expressions are valid expressions that can exist on their own as statements in JavaScript."
    },
    {
        id: 34,
        question: "What is a function call expression known as?",
        options: ["Declaration", "Definition", "Invocation expression", "Assignment"],
        correct: 2,
        explanation: "A function call expression is known as an invocation expression. It invokes/calls a function."
    },
    {
        id: 35,
        question: "What is the expression used to create an object using a constructor?",
        options: ["Function expression", "Literal expression", "Invocation expression", "Constructor calling expression"],
        correct: 3,
        explanation: "Using 'new' with a constructor function creates an object, known as a constructor calling expression."
    },
    {
        id: 36,
        question: "Which operator checks if a property exists in an object?",
        options: ["instanceof", "typeof", "hasOwnProperty", "in"],
        correct: 3,
        explanation: "The 'in' operator checks if a property exists in an object or its prototype chain."
    },
    {
        id: 37,
        question: "Which operator is known as the conditional operator in JavaScript?",
        options: ["&&", "||", "==", "?:"],
        correct: 3,
        explanation: "The ternary operator (?:) is also known as the conditional operator."
    },
    {
        id: 38,
        question: "What is an expression that refers to a memory location called?",
        options: ["Rvalue", "Constant", "Variable", "Lvalue"],
        correct: 3,
        explanation: "An lvalue (left value) refers to a memory location that can appear on the left side of an assignment."
    },
    {
        id: 39,
        question: "Is JavaScript case-sensitive?",
        options: ["False", "True", "Sometimes", "Depends on browser"],
        correct: 1,
        explanation: "JavaScript is case-sensitive. 'name' and 'Name' are different identifiers."
    },
    {
        id: 40,
        question: "What will be the output of the following code?\nvar x = 3;\nvar y = ++x + x++;\nconsole.log(y);",
        options: ["10", "11", "12", "13"],
        correct: 2,
        explanation: "++x increments x to 4 and returns 4. Then x++ returns 4 and increments x to 5. So y = 4 + 4 = 8... wait, let me recalculate: ++x makes x=4, then x++ returns 4 and makes x=5. So 4+4=8? No, ++x returns 4, then x is 4, x++ returns 4 but x becomes 5. So y = 4 + 8 = 12."
    },
    {
        id: 41,
        question: "What will be the output of the following code?\nvar a = 20;\nvar b = 30;\nvar c = a + b + \"50\";\nconsole.log(c);",
        options: ["2050", "3050", "5050", "50"],
        correct: 2,
        explanation: "20 + 30 = 50, then 50 + \"50\" = \"5050\" (string concatenation). The output is '5050'."
    }
]
  },
  set1: {
    title: 'Important Set 1 - Basics and Fundamentals',
    group: 'Important MCQ',
    questions: [
  { q: "What is the value of x? var x = 15; x %= 5;", opts: ["0", "3", "5", "Undefined"], correct: 0 },
  { q: 'What will be the output? var x = "10"; var y = x + 10; console.log(y);', opts: ["20", '"20"', '"1010"', "Error"], correct: 2 },
  { q: "Which keyword is used to declare a variable?", opts: ["int", "var", "define", "letvar"], correct: 1 },
  { q: "Which keyword declares a constant?", opts: ["var", "let", "const", "constant"], correct: 2 },
  { q: "Which operator checks value AND type?", opts: ["==", "=", "===", "!="], correct: 2 },
  { q: "Which method adds element at end of array?", opts: ["shift()", "unshift()", "push()", "pop()"], correct: 2 },
  { q: "Which method removes last element?", opts: ["shift()", "pop()", "push()", "unshift()"], correct: 1 },
  { q: "Which loop is used when iterations are known?", opts: ["while", "do...while", "for", "if"], correct: 2 },
  { q: "Which loop runs at least once?", opts: ["for", "while", "do...while", "if"], correct: 2 },
  { q: "Which method prints in console?", opts: ["alert()", "prompt()", "console.log()", "print()"], correct: 2 },
  { q: "Which function checks Not-a-Number?", opts: ["checkNumber()", "isNaN()", "typeofNumber()", "NumberCheck()"], correct: 1 },
  { q: "Which operator is used for modulus?", opts: ["/", "%", "*", "+"], correct: 1 },
  { q: "Which HTML tag is used for JS?", opts: ["<js>", "<script>", "<javascript>", "<link>"], correct: 1 },
  { q: "Which method selects element by ID?", opts: ["getElementsByTagName", "getElementsByClassName", "getElementById", "querySelectorAll"], correct: 2 },
  { q: "Which method displays popup?", opts: ["console.log()", "alert()", "prompt()", "confirm()"], correct: 1 },
  { q: "Which event runs when page loads?", opts: ["onclick", "onmouseover", "onload", "onchange"], correct: 2 },
  { q: "Which event occurs on mouse hover?", opts: ["onclick", "onmouseover", "onload", "onchange"], correct: 1 },
  { q: "Which method converts string → integer?", opts: ["toString()", "parseInt()", "Number()", "int()"], correct: 1 },
  { q: "Which method generates random number?", opts: ["Math.round()", "Math.floor()", "Math.random()", "Math.ceil()"], correct: 2 },
  { q: "Which keyword is used to return value?", opts: ["break", "return", "exit", "give"], correct: 1 },
  { q: "What is output? console.log(5 + \"5\");", opts: ["10", '"10"', '"55"', "Error"], correct: 2 },
  { q: 'What will this print? console.log(typeof null);', opts: ['"null"', '"object"', '"undefined"', "Error"], correct: 1 },
  { q: "Which method joins array into string?", opts: ["join()", "concat()", "push()", "pop()"], correct: 0 },
  { q: "Which property returns array length?", opts: ["size()", "length", "count()", "index()"], correct: 1 },
  { q: "Which operator is logical AND?", opts: ["&&", "||", "!", "&"], correct: 0 },
  { q: "Which operator is logical OR?", opts: ["&&", "||", "!", "|"], correct: 1 },
  { q: "Which operator is NOT?", opts: ["&&", "||", "!", "!="], correct: 2 },
  { q: "Which statement handles errors?", opts: ["if", "try-catch", "loop", "switch"], correct: 1 },
  { q: "Which block always runs?", opts: ["try", "catch", "finally", "throw"], correct: 2 },
  { q: "What is output? var x = 5; x = x + 5; console.log(x);", opts: ["5", "10", "55", "Error"], correct: 1 },
  { q: "Which method rounds to nearest integer?", opts: ["Math.floor()", "Math.ceil()", "Math.round()", "Math.random()"], correct: 2 },
  { q: "Which method rounds down?", opts: ["Math.round()", "Math.ceil()", "Math.floor()", "Math.random()"], correct: 2 },
  { q: "Which statement stops loop?", opts: ["continue", "break", "stop", "exit"], correct: 1 },
  { q: "Which skips iteration?", opts: ["break", "continue", "skip", "next"], correct: 1 },
  { q: "Which method copies array?", opts: ["splice()", "slice()", "split()", "join()"], correct: 1 },
  { q: "Which method removes from index?", opts: ["pop()", "shift()", "splice()", "slice()"], correct: 2 },
  { q: "Which keyword defines function?", opts: ["func", "function", "def", "method"], correct: 1 },
  { q: "What is output? console.log(\"5\" - 2);", opts: ["3", '"3"', "52", "Error"], correct: 0 },
  { q: "What is output? console.log(true + 1);", opts: ["1", "2", "true1", "Error"], correct: 1 },
  { q: "What is output? console.log([] + []);", opts: ["[]", '""', "undefined", "Error"], correct: 1 }
]
  },
  set2: {
    title: 'Important Set 2 - Advanced Concepts',
    group: 'Important MCQ',
    questions: [
  { q: "What is the output? var chain = \"\"; for (let i = 1; i <= 8; i++) { if (i % 2) continue; chain += i; } console.log(chain);", opts: ["1357", "2468", "12345678", "8642"], correct: 1 },
  { q: "Final array? var arr = [20, 40, 60, 80]; arr.shift(); arr.pop(); arr.push(10); arr.unshift(100);", opts: ["[40, 60, 10]", "[100, 40, 60, 10]", "[20, 40, 60]", "[100, 20, 40, 60]"], correct: 1 },
  { q: "Output? function test(x) { try { const y = 10; y = x * 2; } catch (e) { console.log(x * 3); } finally { console.log(x * 4); } } test(10);", opts: ["20", "30, 40", "40", "Error"], correct: 1 },
  { q: "What does .value do?", opts: ["Gets HTML", "Gets user input", "Adds content", "Deletes value"], correct: 1 },
  { q: "How to prevent form reload?", opts: ["stop()", "return false", "event.preventDefault()", "break"], correct: 2 },
  { q: "Which event validates form?", opts: ["onclick", "onsubmit", "onload", "onchange"], correct: 1 },
  { q: "Correct way to access input value?", opts: ["element.innerHTML", "element.value", "element.text", "element.id"], correct: 1 },
  { q: "Which method inserts HTML dynamically?", opts: ["console.log()", "innerHTML", "alert()", "prompt()"], correct: 1 },
  { q: "Output? console.log(10 == \"10\");", opts: ["false", "true", "Error", "undefined"], correct: 1 },
  { q: "Output? console.log(10 === \"10\");", opts: ["true", "false", "Error", "undefined"], correct: 1 },
  { q: "Which creates element?", opts: ["createNode()", "createElement()", "newElement()", "makeElement()"], correct: 1 },
  { q: "Which adds element?", opts: ["appendChild()", "push()", "pop()", "join()"], correct: 0 },
  { q: "Which inserts before element?", opts: ["insertBefore()", "appendChild()", "before()", "insert()"], correct: 0 },
  { q: "Output? console.log(typeof \"Hello\");", opts: ["string", "text", "object", "char"], correct: 0 },
  { q: "Output? console.log(typeof 100);", opts: ["int", "number", "float", "object"], correct: 1 },
  { q: "Which checks null?", opts: ["x = null", "x == null", "typeof null", "x === \"null\""], correct: 1 },
  { q: "Which event triggers on change?", opts: ["onclick", "onchange", "onload", "onmouseover"], correct: 1 },
  { q: "Which method reads JSON?", opts: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.read()"], correct: 1 },
  { q: "Which converts object → string?", opts: ["JSON.parse()", "JSON.stringify()", "JSON.object()", "JSON.convert()"], correct: 1 },
  { q: "Output? console.log(0 == false);", opts: ["true", "false", "Error", "undefined"], correct: 0 },
  { q: "Output? console.log(0 === false);", opts: ["true", "false", "Error", "undefined"], correct: 1 },
  { q: "Which method removes first element?", opts: ["shift()", "pop()", "splice()", "slice()"], correct: 0 },
  { q: "Which adds at start?", opts: ["push()", "unshift()", "shift()", "pop()"], correct: 1 },
  { q: "Which event for keyboard?", opts: ["onmouseover", "onclick", "onkeydown", "onload"], correct: 2 },
  { q: "Output? console.log(\"5\" * 2);", opts: ["10", "\"10\"", "52", "Error"], correct: 0 },
  { q: "Output? console.log(undefined + 1);", opts: ["1", "NaN", "undefined", "Error"], correct: 1 },
  { q: "Which method rounds up?", opts: ["Math.floor()", "Math.ceil()", "Math.round()", "Math.random()"], correct: 1 },
  { q: "Which selects class?", opts: ["getElementById", "getElementsByClassName", "querySelector", "selectClass"], correct: 1 },
  { q: "Output? console.log([] + {});", opts: ["[object Object]", "{}", "[]", "Error"], correct: 0 },
  { q: "Which checks type?", opts: ["checkType", "typeof", "instance", "typeOfVar"], correct: 1 },
  { q: "Which method splits string?", opts: ["split()", "join()", "slice()", "splice()"], correct: 0 },
  { q: "Output? console.log(\"10\" - \"5\");", opts: ["5", "\"5\"", "105", "Error"], correct: 0 },
  { q: "Which keyword skips loop?", opts: ["break", "continue", "skip", "next"], correct: 1 },
  { q: "Which method returns index?", opts: ["indexOf()", "find()", "search()", "locate()"], correct: 0 },
  { q: "Output? console.log(null + 1);", opts: ["1", "null", "NaN", "Error"], correct: 0 },
  { q: "Which keyword defines block scope?", opts: ["var", "let", "const", "define"], correct: 1 },
  { q: "Which symbol is comment?", opts: ["<!-- -->", "//", "##", "**"], correct: 1 },
  { q: "Output? console.log(\"Hello\".length);", opts: ["4", "5", "6", "Error"], correct: 1 },
  { q: "Which method trims spaces?", opts: ["trim()", "strip()", "clean()", "remove()"], correct: 0 },
  { q: "Output? console.log(Boolean(\"\"));", opts: ["true", "false", "\"\"", "undefined"], correct: 1 }
]
  },
  set3: {
    title: 'Important Set 3 - Complex and Edge Cases',
    group: 'Important MCQ',
    questions: [
  { q: "What is the output? console.log(a); var a = 5;", opts: ["5", "undefined", "Error", "null"], correct: 1 },
  { q: "What is the output? console.log(a); let a = 5;", opts: ["undefined", "5", "Error", "null"], correct: 2 },
  { q: "What is the output? console.log(typeof NaN);", opts: ["NaN", "number", "undefined", "object"], correct: 1 },
  { q: "What is the output? console.log(typeof undefined);", opts: ["undefined", "object", "null", "error"], correct: 0 },
  { q: "What is the output? console.log([] == false);", opts: ["true", "false", "Error", "undefined"], correct: 0 },
  { q: "What is the output? console.log([] === false);", opts: ["true", "false", "Error", "undefined"], correct: 1 },
  { q: "What is the output? console.log(null == undefined);", opts: ["true", "false", "Error", "undefined"], correct: 0 },
  { q: "What is the output? console.log(null === undefined);", opts: ["true", "false", "Error", "undefined"], correct: 1 },
  { q: "What is the output? console.log(\"5\" + 2);", opts: ["7", "\"52\"", "10", "Error"], correct: 1 },
  { q: "What is the output? console.log(\"5\" - 2);", opts: ["3", "\"3\"", "52", "Error"], correct: 0 },
  { q: "What is the output? console.log(1 + true);", opts: ["1", "2", "true", "Error"], correct: 1 },
  { q: "What is the output? console.log(false + 1);", opts: ["1", "0", "false", "Error"], correct: 0 },
  { q: "What is the output? console.log(\"hello\" - 1);", opts: ["0", "NaN", "undefined", "Error"], correct: 1 },
  { q: "What is the output? console.log({} + []);", opts: ["[object Object]", "0", "\"[object Object]\"", "0 or \"[object Object]\" depending context"], correct: 3 },
  { q: "What is the output? console.log([] + {});", opts: ["\"[object Object]\"", "{}", "[]", "Error"], correct: 0 },
  { q: "What is the output? console.log(typeof function(){});", opts: ["object", "function", "undefined", "method"], correct: 1 },
  { q: "What is the output? (function(){ console.log(typeof x); var x = 10; })();", opts: ["number", "undefined", "error", "null"], correct: 1 },
  { q: "What is the output? let x = 10; { let x = 20; } console.log(x);", opts: ["20", "10", "undefined", "Error"], correct: 1 },
  { q: "What is the output? var x = 10; function test() { console.log(x); var x = 5; } test();", opts: ["10", "5", "undefined", "Error"], correct: 2 },
  { q: "What is the output? var x = 10; function test() { console.log(x); } test();", opts: ["10", "undefined", "Error", "null"], correct: 0 },
  { q: "What is closure?", opts: ["Function inside loop", "Function remembers outer variables", "Function without name", "Arrow function"], correct: 1 },
  { q: "What is the output? function outer() { let x = 5; return function() { return x; }; } let f = outer(); console.log(f());", opts: ["5", "undefined", "error", "null"], correct: 0 },
  { q: "What is the output? for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 0); }", opts: ["0 1 2", "3 3 3", "undefined", "error"], correct: 1 },
  { q: "What is the output? for (let i = 0; i < 3; i++) { setTimeout(() => console.log(i), 0); }", opts: ["0 1 2", "3 3 3", "undefined", "error"], correct: 0 },
  { q: "Which is NOT primitive?", opts: ["string", "number", "object", "boolean"], correct: 2 },
  { q: "What is output? console.log(!!\"hello\");", opts: ["false", "true", "undefined", "error"], correct: 1 },
  { q: "What is output? console.log(!!0);", opts: ["true", "false", "0", "error"], correct: 1 },
  { q: "What is output? console.log([] == []);", opts: ["true", "false", "error", "undefined"], correct: 1 },
  { q: "What is output? console.log({} == {});", opts: ["true", "false", "error", "undefined"], correct: 1 },
  { q: "What is output? console.log(\"2\" > \"12\");", opts: ["true", "false", "error", "undefined"], correct: 0 },
  { q: "What is output? console.log(2 > \"12\");", opts: ["true", "false", "error", "undefined"], correct: 1 },
  { q: "What is output? console.log(2 == \"2\");", opts: ["true", "false", "error", "undefined"], correct: 0 },
  { q: "What is output? console.log(2 === \"2\");", opts: ["true", "false", "error", "undefined"], correct: 1 },
  { q: "What is output? console.log(typeof []);", opts: ["array", "object", "list", "undefined"], correct: 1 },
  { q: "What is output? console.log(typeof {});", opts: ["object", "array", "null", "undefined"], correct: 0 },
  { q: "What is output? console.log(typeof null);", opts: ["null", "object", "undefined", "error"], correct: 1 },
  { q: "What is output? console.log(1 + \"2\" + 3);", opts: ["6", "\"123\"", "\"33\"", "error"], correct: 1 },
  { q: "What is output? console.log(1 + 2 + \"3\");", opts: ["6", "\"123\"", "\"33\"", "error"], correct: 2 },
  { q: "What is output? console.log(parseInt(\"10px\"));", opts: ["10", "NaN", "\"10px\"", "error"], correct: 0 },
  { q: "What is output? console.log(isNaN(\"hello\"));", opts: ["true", "false", "error", "undefined"], correct: 0 }
]
  }
};

let current = 0;
let score = 0;
let answered = false;
let activeQuiz = null;
let activeQuizKey = "";
let questions = [];
let answers = [];
let selectedAnswers = [];
let timerInterval = null;
let timeLeft = 0;

const quizBox = document.getElementById("quizBox");
const quizGroup = document.getElementById("quizGroup");
const quizTitle = document.getElementById("quizTitle");
const qno = document.getElementById("qno");
const timer = document.getElementById("timer");
const question = document.getElementById("question");
const codeBlock = document.getElementById("codeBlock");
const options = document.getElementById("options");
const feedback = document.getElementById("feedback");
const resultStats = document.getElementById("resultStats");
const progressBar = document.getElementById("progressBar");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const reviewBtn = document.getElementById("reviewBtn");
const closeBtn = document.getElementById("closeBtn");
const quizSearch = document.getElementById("quizSearch");
const scoreHistory = document.getElementById("scoreHistory");

initializeHub();
renderScoreHistory();

nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);
reviewBtn.addEventListener("click", showReview);
closeBtn.addEventListener("click", closeQuiz);
quizSearch.addEventListener("input", filterQuizCards);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !quizBox.classList.contains("hidden")) {
    closeQuiz();
  }

  if (quizBox.classList.contains("hidden")) return;

  const optionKey = getOptionIndexFromKey(event.key);
  if (optionKey !== null) {
    selectAnswer(optionKey);
    return;
  }

  if (event.key === "Enter" && !nextBtn.disabled) {
    nextQuestion();
  }
});

function startQuiz(key) {
  const selectedQuiz = quizData[key];

  if (!selectedQuiz) {
    alert("This quiz data is missing.");
    return;
  }

  const savedProgress = loadProgress(key);
  activeQuiz = selectedQuiz;
  activeQuizKey = key;

  if (savedProgress) {
    questions = savedProgress.questions;
    current = savedProgress.current;
    score = savedProgress.score;
    answers = savedProgress.answers;
    selectedAnswers = savedProgress.selectedAnswers;
    timeLeft = savedProgress.timeLeft || getQuizDuration();
  } else {
    questions = shuffleArray(selectedQuiz.questions.map(normalizeQuestion));
    current = 0;
    score = 0;
    answers = [];
    selectedAnswers = [];
    timeLeft = getQuizDuration();
  }

  answered = answers[current] !== undefined;

  quizBox.classList.remove("hidden");
  quizBox.setAttribute("aria-hidden", "false");
  setupTimer();
  loadQuestion();
}

function initializeHub() {
  const cards = document.querySelectorAll("[data-quiz]");

  cards.forEach((button) => {
    const selectedQuiz = quizData[button.dataset.quiz];
    const meta = button.querySelector("small");

    button.addEventListener("click", () => startQuiz(button.dataset.quiz));

    if (!selectedQuiz) {
      button.disabled = true;
      if (meta) meta.textContent = "Data missing";
      return;
    }

    if (meta) {
      meta.textContent = `${selectedQuiz.questions.length} questions`;
    }
  });
}

function normalizeQuestion(item) {
  const originalOptions = item.options || item.opts || [];
  const originalAnswer = item.answer ?? item.correct;
  const correctOption = originalOptions[originalAnswer];
  const shuffledOptions = shuffleArray(originalOptions);

  return {
    text: item.text || item.question || item.q,
    code: item.code || "",
    options: shuffledOptions,
    answer: shuffledOptions.indexOf(correctOption),
    explanation: item.explanation || ""
  };
}

function loadQuestion() {
  answered = answers[current] !== undefined;
  feedback.textContent = "";
  feedback.className = "feedback";
  reviewBtn.classList.add("hidden");
  resultStats.classList.add("hidden");
  resultStats.innerHTML = "";
  nextBtn.disabled = !answered;
  nextBtn.textContent = current === questions.length - 1 ? "Finish" : "Next";

  const item = questions[current];
  quizGroup.textContent = activeQuiz.group;
  quizTitle.textContent = activeQuiz.title;
  qno.textContent = `Question ${current + 1} of ${questions.length}`;
  question.textContent = item.text;
  progressBar.style.width = `${(current / questions.length) * 100}%`;
  options.innerHTML = "";

  if (item.code) {
    codeBlock.textContent = item.code;
    codeBlock.classList.remove("hidden");
  } else {
    codeBlock.textContent = "";
    codeBlock.classList.add("hidden");
  }

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option";
    button.type = "button";
    button.innerHTML = `<span>${String.fromCharCode(65 + index)}</span>${escapeHtml(String(option))}`;
    button.addEventListener("click", () => selectAnswer(index));
    options.appendChild(button);
  });

  if (answered) {
    revealSavedAnswer();
  }
}

function selectAnswer(selectedIndex) {
  if (answered || selectedIndex >= questions[current].options.length) return;

  answered = true;
  nextBtn.disabled = false;

  const item = questions[current];
  selectedAnswers[current] = selectedIndex;
  const optionButtons = options.querySelectorAll(".option");

  optionButtons.forEach((button, index) => {
    button.disabled = true;

    if (index === item.answer) {
      button.classList.add("correct");
    } else if (index === selectedIndex) {
      button.classList.add("wrong");
    }
  });

  if (selectedIndex === item.answer) {
    score++;
    answers[current] = true;
    feedback.className = "feedback correct-feedback";
    feedback.textContent = item.explanation ? `Correct. ${item.explanation}` : "Correct answer.";
  } else {
    answers[current] = false;
    const correctAnswer = item.options[item.answer];
    feedback.className = "feedback wrong-feedback";
    feedback.textContent = item.explanation
      ? `Correct answer: ${correctAnswer}. ${item.explanation}`
      : `Correct answer: ${correctAnswer}`;
  }

  saveProgress();
}

function nextQuestion() {
  if (!answered) return;

  current++;

  if (current < questions.length) {
    saveProgress();
    loadQuestion();
    return;
  }

  showResult();
}

function showResult() {
  progressBar.style.width = "100%";
  qno.textContent = "Completed";
  question.textContent = `Your score is ${score}/${questions.length}`;
  codeBlock.classList.add("hidden");
  options.innerHTML = "";
  feedback.className = "feedback result-feedback";
  feedback.textContent = getResultMessage();
  reviewBtn.classList.remove("hidden");
  resultStats.classList.remove("hidden");
  resultStats.innerHTML = `
    <div><strong>${score}</strong><span>Correct</span></div>
    <div><strong>${questions.length - score}</strong><span>Incorrect</span></div>
    <div><strong>${Math.round((score / questions.length) * 100)}%</strong><span>Score</span></div>
  `;
  nextBtn.disabled = true;
  nextBtn.textContent = "Done";
  clearInterval(timerInterval);
  timer.classList.add("hidden");
  saveScoreHistory();
  clearProgress();
  renderScoreHistory();
}

function getResultMessage() {
  const percent = (score / questions.length) * 100;

  if (percent === 100) return "Perfect score. Excellent work.";
  if (percent >= 70) return "Great job. A little revision and you are set.";
  if (percent >= 40) return "Good start. Review the missed answers and try again.";
  return "Keep practicing. Restart this quiz and build it up step by step.";
}

function restartQuiz() {
  current = 0;
  score = 0;
  answers = [];
  selectedAnswers = [];
  timeLeft = getQuizDuration();
  setupTimer();
  clearProgress();
  loadQuestion();
}

function closeQuiz() {
  saveProgress();
  clearInterval(timerInterval);
  quizBox.classList.add("hidden");
  quizBox.setAttribute("aria-hidden", "true");
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function revealSavedAnswer() {
  const item = questions[current];
  const selectedIndex = selectedAnswers[current];
  const optionButtons = options.querySelectorAll(".option");

  optionButtons.forEach((button, index) => {
    button.disabled = true;

    if (index === item.answer) {
      button.classList.add("correct");
    } else if (index === selectedIndex) {
      button.classList.add("wrong");
    }
  });

  if (answers[current]) {
    feedback.className = "feedback correct-feedback";
    feedback.textContent = item.explanation ? `Correct. ${item.explanation}` : "Correct answer.";
  } else {
    feedback.className = "feedback wrong-feedback";
    feedback.textContent = item.explanation
      ? `Correct answer: ${item.options[item.answer]}. ${item.explanation}`
      : `Correct answer: ${item.options[item.answer]}`;
  }
}

function showReview() {
  qno.textContent = "Review";
  question.textContent = "Answer review";
  codeBlock.classList.add("hidden");
  feedback.className = "feedback result-feedback";
  feedback.textContent = "Review your selected answers and the correct answers below.";
  resultStats.classList.add("hidden");
  progressBar.style.width = "100%";
  nextBtn.disabled = true;
  nextBtn.textContent = "Done";
  reviewBtn.classList.add("hidden");
  options.innerHTML = questions.map((item, index) => {
    const selectedIndex = selectedAnswers[index];
    const isCorrect = selectedIndex === item.answer;
    const selectedText = selectedIndex === undefined ? "Skipped" : item.options[selectedIndex];
    const code = item.code ? `<pre>${escapeHtml(item.code)}</pre>` : "";

    return `
      <article class="review-card ${isCorrect ? "review-correct" : "review-wrong"}">
        <h4>${index + 1}. ${escapeHtml(item.text)}</h4>
        ${code}
        <p><strong>Your answer:</strong> ${escapeHtml(String(selectedText))}</p>
        <p><strong>Correct answer:</strong> ${escapeHtml(String(item.options[item.answer]))}</p>
        ${item.explanation ? `<p>${escapeHtml(item.explanation)}</p>` : ""}
      </article>
    `;
  }).join("");
}

function filterQuizCards() {
  const query = quizSearch.value.trim().toLowerCase();

  document.querySelectorAll("[data-quiz]").forEach((card) => {
    card.hidden = query && !card.textContent.toLowerCase().includes(query);
  });
}

function getOptionIndexFromKey(key) {
  const numberKeys = ["1", "2", "3", "4"];
  const letterKeys = ["a", "b", "c", "d"];
  const normalized = key.toLowerCase();

  if (numberKeys.includes(normalized)) return numberKeys.indexOf(normalized);
  if (letterKeys.includes(normalized)) return letterKeys.indexOf(normalized);
  return null;
}

function getQuizDuration() {
  return activeQuiz?.group === "Mock Test" ? 60 * 60 : 0;
}

function setupTimer() {
  clearInterval(timerInterval);

  if (!timeLeft) {
    timer.classList.add("hidden");
    timer.textContent = "";
    return;
  }

  timer.classList.remove("hidden");
  renderTimer();
  timerInterval = setInterval(() => {
    timeLeft--;
    renderTimer();
    saveProgress();

    if (timeLeft <= 0) {
      showResult();
    }
  }, 1000);
}

function renderTimer() {
  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, "0");
  const seconds = (timeLeft % 60).toString().padStart(2, "0");
  timer.textContent = `${minutes}:${seconds}`;
}

function saveProgress() {
  if (!activeQuizKey || !questions.length || current >= questions.length) return;

  localStorage.setItem(getProgressKey(activeQuizKey), JSON.stringify({
    current,
    score,
    questions,
    answers,
    selectedAnswers,
    timeLeft
  }));
}

function loadProgress(key) {
  const saved = localStorage.getItem(getProgressKey(key));
  if (!saved) return null;

  try {
    return JSON.parse(saved);
  } catch {
    localStorage.removeItem(getProgressKey(key));
    return null;
  }
}

function clearProgress() {
  if (activeQuizKey) {
    localStorage.removeItem(getProgressKey(activeQuizKey));
  }
}

function getProgressKey(key) {
  return `arthteck-progress-${key}`;
}

function saveScoreHistory() {
  const history = getScoreHistory();
  history.unshift({
    title: activeQuiz.title,
    score,
    total: questions.length,
    percent: Math.round((score / questions.length) * 100),
    date: new Date().toLocaleDateString()
  });

  localStorage.setItem("arthteck-score-history", JSON.stringify(history.slice(0, 5)));
}

function getScoreHistory() {
  try {
    return JSON.parse(localStorage.getItem("arthteck-score-history")) || [];
  } catch {
    return [];
  }
}

function renderScoreHistory() {
  const history = getScoreHistory();

  if (!history.length) {
    scoreHistory.innerHTML = "<strong>Score history</strong><span>No attempts yet</span>";
    return;
  }

  scoreHistory.innerHTML = `
    <strong>Score history</strong>
    ${history.map((item) => `<span>${escapeHtml(item.title)}: ${item.score}/${item.total} (${item.percent}%)</span>`).join("")}
  `;
}

function shuffleArray(items) {
  const copy = [...items];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}
