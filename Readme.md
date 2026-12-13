# 📘 Meri JavaScript Practice Notes

## 🖥️ Basic Setup
- **File (upar)** = code likhne ki jagah
- **Terminal (neeche)** = file chalane ki jagah
- File chalane ki command: `node day1.js`
- Save karna mat bhoolna: `Ctrl + S` (tab pe ⚪ dot = save nahi hua)
- Pichhli command wapas laane ke liye: `↑` (Up arrow)

---

## ✅ Q1: Variables + Text jodna

### Variable kya hai?
Ek dabba jisme value rakhte hain.
```js
let name = "Siddique";   // string (text) → quotes mein
let age = 24;            // number → bina quotes ke
```
- `let` = value baad mein badal sakti hai
- `const` = value fix rahegi, badal nahi sakte
- Naam hamesha **lowercase** se shuru karo (`age` ✅, `Age` ❌)

### Text + Variable jodne ke 3 tareeke
```js
// 1. Plus (+) se — spaces khud lagane padte hain
console.log("My Name is " + name + " I am " + age);

// 2. Backtick (`) se — sabse zyada use hota hai ⭐
console.log(`My Name is ${name} I am ${age}`);

// 3. Comma (,) se — Node khud space lagata hai
console.log("My Name is", name, "I am", age);
```
- Backtick key = **Esc ke neeche**, 1 ke left mein
- `${ }` ke andar **variable ka naam** likhte hain, value nahi

### Data Types
- `"Siddique"` → **string** (text)
- `24` → **number** (terminal mein peela dikhta hai)

---

## ✅ Q2: Function

### Function kya hai?
Ek machine — input do, kaam karke result wapas deti hai.
Ek baar likho, baar-baar use karo.
```js
function add(a, b) {
  return a + b;
}

console.log(add(5, 10));     // 15
console.log(add(100, 250));  // 350
```
- `function` = function banane ka keyword
- `return` = result wapas bhejta hai
- **Parameters** = function banate waqt jo naam likhe `(a, b)`
- **Arguments** = call karte waqt jo values di `(5, 10)`
- ⭐ Interview mein poochha jaata hai: parameter vs argument ka farak

---

## ❌ Meri Galtiyan (aur unka fix)

| Galti | Kya hua | Fix |
|---|---|---|
| Terminal mein `console.log(...)` likha | Error: not recognized | Code **file** mein likho, terminal mein sirf `node file.js` |
| Terminal mein sirf `day1.js` likha | Error: command not found | Aage `node` lagao |
| `Age = 24` (bina `let`) | Galat aadat, bugs aate hain | `let age = 24;` |
| `${siddique}` likha | `ReferenceError: siddique is not defined` | `${ }` mein variable ka naam: `${name}` |
| Strings ke beech space nahi diya | `SiddiqueI am` chipak gaya | Quotes ke andar space chhodo |

### Error kaise padhein
```
ReferenceError: siddique is not defined
    at ... day1.js:9:31
```
- Sirf **pehli 2 lines** padho
- `day1.js:9:31` = file ka naam : **line number** : character
- Neeche ki `at Module...` wali lines ignore karo

---

## ✅ Q3: Array + Loop

### Array kya hai?
Ek list — bahut saari values ek saath.
```js
let numbers = [10, 20, 30, 40, 50];
```
- Counting **0 se** shuru hoti hai → `numbers[0]` = `10`
- `numbers.length` = kitni cheezein hain → `5`
- Array ka naam **plural** rakho (`numbers`, `fruits`)

### For loop
```js
let total = 0;
for (let i = 0; i < numbers.length; i++) {
    total = total + numbers[i];
}
console.log(total);   // 150
```
- `let i = 0` → yahan se shuru
- `i < numbers.length` → jab tak ye sach hai, loop chalega
- `i++` → har round mein `i` ek badhao
- `console.log` loop ke **bahar** → sirf final answer
- `i < 5` mat likho (hardcoding ❌) — `numbers.length` likho, array badle toh bhi code sahi chalega ✅

---

## ✅ Q4: Object

### Object kya hai?
Ek cheez ki saari jaankari — **naam: value** ke jode mein.
```js
let student = {
    name: "Sid",
    course: "AWS DevOps",
    skills: ["JavaScript", "React", "Linux", "Kubernetes"]
};

console.log(student.name);        // Sid
console.log(student.skills[0]);   // JavaScript
console.log(`${student.name} is learning ${student.course}`);
```
- `name`, `course` = **keys** | `"Sid"`, `"AWS DevOps"` = **values**
- Dot `.` ka matlab "ka" → `student.name` = student **ka** name
- `student.skills[0]` → pehle object se array nikalo, phir array se pehli cheez
- ⭐ Project mein har user, question, submission ek object hoga (MongoDB bhi aise hi data rakhta hai)

---

## ✅ Q5: Even ya Odd (if/else + %)

### `%` (modulus) = bhaag dene pe kitna bacha
```js
10 % 2   // 0 → even
7 % 2    // 1 → odd
```

### if / else = faisla lena
```js
function isEvenOrOdd(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}
```

### Ternary `? :` = if/else ka chhota roop
```js
return num % 2 === 0 ? "Even" : "Odd";
//      shart        ? sach toh : jhooth toh
```

### Loop 1 se 10 tak
```js
for (let i = 1; i <= 10; i++) {
    console.log(i, isEvenOrOdd(i));
}
```
- `=` → value **rakhta** hai | `===` → **check** karta hai (compare)

---

## ❌ Aur Galtiyan (Q3–Q5)

| Galti | Kya hua | Fix |
|---|---|---|
| `number + length` | `ReferenceError: length is not defined` | Dot lagao: `numbers.length` |
| Loop ke andar sirf `console.log` | Total nahi bana | `total = total + numbers[i];` |
| Key `Course` (capital) | `student.course` → `undefined` | JS **case-sensitive** hai — keys lowercase rakho |
| `Javasript`, `Kubernates` | Spelling galat | `JavaScript`, `Kubernetes` — resume pe dhyan! |
| `isEvenorOdd` | Naam padhne mein mushkil | **camelCase**: `isEvenOrOdd` |

### ⌨️ VS Code Shortcuts
- `F2` → variable/key ka naam har jagah ek saath badlo
- `Ctrl + Shift + V` → README ka preview
- `↑` (terminal mein) → pichhli command wapas

---



# 🎤 Interview Definitions (Day 1)

---

### 1. JavaScript
🎤 **Interview:** JavaScript is a programming language used to make websites interactive. With Node.js, it can also run on the server (backend).
💡 **Simple:** Pehle sirf browser mein chalti thi, ab Node ki wajah se backend mein bhi.

### 2. Node.js
🎤 **Interview:** Node.js is a runtime environment that lets us run JavaScript outside the browser, like on our computer or a server.
💡 **Simple:** Node ke bina JS sirf browser mein chalti. `node day1.js` = Node se file chalana.

### 3. Variable
🎤 **Interview:** A variable is a named container used to store data in memory so we can use it later in the program.
💡 **Simple:** Ek dabba jiske upar naam likha hai, andar value rakhi hai.
```js
let name = "Sid";
```

### 4. let vs const vs var ⭐ (bahut poochha jaata hai)
🎤 **Interview:**
- `let` — value can be changed later, block scoped.
- `const` — value cannot be reassigned, block scoped.
- `var` — old way, function scoped, avoid using it in modern JS.

💡 **Simple:** Value badlegi → `let`. Fix rahegi → `const`. `var` purana hai, mat use karo.
```js
let age = 24;   age = 25;      // ✅ chalega
const pi = 3.14; pi = 3;       // ❌ error
```

### 5. Data Types
🎤 **Interview:** Data type tells what kind of value a variable holds. Main types in JavaScript are String, Number, Boolean, Undefined, Null, Object and Array.
💡 **Simple:** Value kis type ki hai — text, number, true/false, list ya object.
```js
"Sid"     // String  (text, quotes mein)
24        // Number  (bina quotes)
true      // Boolean (sach/jhooth)
undefined // value di hi nahi gayi
```

### 6. String
🎤 **Interview:** A string is a sequence of characters (text) written inside quotes — single, double or backticks.
```js
"Hello"   'Hello'   `Hello`
```

### 7. Template Literal
🎤 **Interview:** Template literals use backticks and allow us to insert variables directly inside a string using `${}`.
💡 **Simple:** Backtick wala tareeka — `+` lagane ki zaroorat nahi.
```js
`My name is ${name}`
```

### 8. Function
🎤 **Interview:** A function is a reusable block of code that performs a specific task. We define it once and can call it many times with different inputs.
💡 **Simple:** Ek machine — input do, kaam karke output wapas deti hai.
```js
function add(a, b) {
    return a + b;
}
add(5, 10);   // 15
```

### 9. Parameter vs Argument ⭐
🎤 **Interview:** Parameters are the variable names written in the function definition. Arguments are the actual values passed when the function is called.
💡 **Simple:** Banate waqt = parameter `(a, b)`. Call karte waqt = argument `(5, 10)`.

### 10. return
🎤 **Interview:** The return statement sends a value back from a function to where it was called, and stops the function there.
💡 **Simple:** `return` ke baad wali lines nahi chalti.

### 11. Array
🎤 **Interview:** An array is an ordered collection of values stored in a single variable. Each value has an index, starting from 0.
💡 **Simple:** Ek list. Cheezein number (index) se milti hain.
```js
let fruits = ["Mango", "Apple"];
fruits[0];        // "Mango"
fruits.length;    // 2
```

### 12. Index
🎤 **Interview:** Index is the position of an element in an array. In JavaScript, indexing starts from 0.
💡 **Simple:** Pehli cheez `[0]` pe, doosri `[1]` pe.

### 13. Loop
🎤 **Interview:** A loop is used to repeat a block of code multiple times until a condition becomes false.
💡 **Simple:** Ek kaam baar-baar karna, bina baar-baar likhe.
```js
for (let i = 0; i < 5; i++) {
    console.log(i);
}
```
🎤 **for loop ke 3 parts:** initialization (`let i = 0`), condition (`i < 5`), increment (`i++`).

### 14. Object
🎤 **Interview:** An object is a collection of key-value pairs used to store related data about one entity.
💡 **Simple:** Ek cheez ki saari jaankari ek jagah — naam se milti hai, number se nahi.
```js
let student = { name: "Sid", course: "DevOps" };
student.name;   // "Sid"
```

### 15. Array vs Object ⭐
🎤 **Interview:** An array stores an ordered list of values accessed by index. An object stores data as key-value pairs accessed by key name.
| Array | Object |
|---|---|
| `[ ]` | `{ }` |
| Index se → `arr[0]` | Key se → `obj.name` |
| List ke liye (sab students) | Ek cheez ki details (ek student) |

### 16. if / else
🎤 **Interview:** if-else is a conditional statement. It runs one block of code if the condition is true, and another block if it is false.
💡 **Simple:** Faisla lena — shart sahi toh ye, warna wo.
```js
if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}
```

### 17. Ternary Operator
🎤 **Interview:** The ternary operator is a short form of if-else, written as `condition ? valueIfTrue : valueIfFalse`.
```js
let result = age >= 18 ? "Adult" : "Minor";
```
return num % 2 === 0 ? "Even" : "Odd";

"The condition num % 2 === 0 returns true or false. If it's true, the ternary returns the value after ?, which is 'Even'. If it's false, it returns the value after :, which is 'Odd'."

### 18. Modulus `%`
🎤 **Interview:** The modulus operator returns the remainder after division.
```js
10 % 3   // 1
10 % 2   // 0 → even number
```

### 19. `=` vs `==` vs `===` ⭐⭐ (sabse zyada poochha jaata hai)
🎤 **Interview:**
- `=` is the assignment operator — it stores a value.
- `==` compares only values and converts types if needed (loose equality).
- `===` compares both value and type (strict equality). We should always use `===`.

```js
5 == "5"    // true  (type ignore kiya)
5 === "5"   // false (number ≠ string)
```

### 20. console.log()
🎤 **Interview:** console.log() is used to print output to the console. It is mainly used for debugging.

### 21. Case Sensitive
🎤 **Interview:** JavaScript is case-sensitive, which means `course` and `Course` are treated as two different names.

### 22. camelCase
🎤 **Interview:** camelCase is a naming convention where the first word is lowercase and every next word starts with a capital letter, like `isEvenOrOdd` or `totalMarks`.

### 23. Hardcoding
🎤 **Interview:** Hardcoding means writing fixed values directly in code instead of using variables or dynamic values. It makes code less flexible.
💡 **Simple:** `i < 5` ❌ hardcoding — `i < numbers.length` ✅ dynamic.

### 24. ReferenceError
🎤 **Interview:** A ReferenceError occurs when we try to use a variable that has not been declared.
💡 **Simple:** Jo variable bana hi nahi, use use kiya → `x is not defined`.

---

## ⭐ Top 5 — Interview se pehle zaroor revise karo
1. `let` vs `const` vs `var`
2. `==` vs `===`
3. Array vs Object
4. Parameter vs Argument
5. Function kya hai + example

## 🏆 Day 1 Complete — 13 Dec 2026

## 📌 Next: Day 2 — Git + GitHub

## ✅ Day 2: Git + GitHub

### 🎤 Interview Definitions
- **Git:** A version control system that tracks changes in code and keeps history.
- **GitHub:** A cloud platform to store Git repositories online and collaborate.
- **Repository (repo):** A project folder that Git tracks.
- **Commit:** A saved snapshot (checkpoint) of code with a message.
- **Push:** Sending local commits to GitHub (remote).
- **Remote / origin:** The online copy of the repo. `origin` is its default name.
- **Branch:** A separate line of work. `main` is the default branch.

### Roz ka flow
```
git status                      # kya badla?
git add .                       # sab files pack karo
git commit -m "message"         # save point banao
git push                        # GitHub pe bhejo
```

### ❌ Meri Galti
| Galti | Fix |
|---|---|
| `git init` galat folder (`C:\Users\ASUS`) mein chala diya | Hamesha pehle terminal ka path dekho — `js-project>` hona chahiye |
| `nothing to commit` dekh ke ghabra gaya | Matlab sab pehle se commit hai — error nahi |

## 📌 Next: Day 3