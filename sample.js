const regex = /skillAcademy/gi;
console.log(regex.test("skillAcademy")); // true
console.log(regex.test("suhtyuhjyuy   skillAcademy is great")); // false


const regex = /\w/;
console.log("A".match(regex)); // ["A"]
console.log("7".match(regex)); // ["7"]
console.log("_".match(regex)); // ["_"]

const regex = /\s/;
console.log("Hello World".match(regex)); // [" "] (the space)
console.log("Line\nBreak".match(regex)); // ["\n"]

const regex = /\D/; // matches anything that is NOT a digit
console.log("abc".match(regex)); // ["a"]
console.log("123abc".match(regex)); // ["a"] (first non-digit)
console.log("9".match(regex)); // null (since it's only a digit)

const regex = /[abcdf]/;
console.log("apple".match(regex));   // ["a"] (matches the 'a')
console.log("cat".match(regex));     // ["c"]
console.log("dog".match(regex));     // ["d"]
console.log("fun".match(regex));     // ["f"]
console.log("egg".match(regex));     // null (no match, because 'e' is not in the set)

const regex = /[a-d]/;
console.log("A".match(regex)); // null (doesn’t match uppercase)

const regex = /[a-d]/i;   // "i" = ignore case
console.log("A".match(regex)); // ["A"]
console.log("c".match(regex)); // ["c"]

const regex = /[a-dA-D]/;
console.log("A".match(regex)); // ["A"]
console.log("c".match(regex)); // ["c"]

const regex = /[-a-zA-Z0-9]/;
console.log("-".match(regex));   // ["-"]
console.log("a".match(regex));   // ["a"]
console.log("Z".match(regex));   // ["Z"]
console.log("5".match(regex));   // ["5"]
console.log("$".match(regex));   // null (not in the set)

const regex = /[-\w]/;
console.log("-".match(regex));   // ["-"]
console.log("_".match(regex));   // ["_"]
console.log("A".match(regex));   // ["A"]
console.log("z".match(regex));   // ["z"]
console.log("9".match(regex));   // ["9"]
console.log("$".match(regex));   // null (not in the set)

const regex = /^[a-zA-Z]{0,1}\d{4,6}$/;
console.log(regex.test("1234"));     // true  (just 4 digits)
console.log(regex.test("123456"));   // true  (just 6 digits)
console.log(regex.test("A1234"));    // true  (letter + 4 digits)
console.log(regex.test("z123456"));  // true  (letter + 6 digits)
console.log(regex.test("ABC1234"));  // false (too many letters)
console.log(regex.test("123"));      // false (only 3 digits)
console.log(regex.test("1234567"));  // false (7 digits, too many)
console.log(regex.test("a12"));      // false (only 2 digits after letter)

const regex = /^[a-zA-Z]*\d{4,6}$/;
console.log(regex.test("1234"));       // true (no letters, 4 digits)
console.log(regex.test("Abc123456"));  // true (letters + 6 digits)
console.log(regex.test("XYZ12345"));   // true (letters + 5 digits)
console.log(regex.test("a1234"));      // true (1 letter + 4 digits)
console.log(regex.test("123"));        // false (only 3 digits)
console.log(regex.test("1234567"));    // false (7 digits, too many)
console.log(regex.test("A123"));       // false (only 3 digits after letter)
console.log(regex.test("Hello12"));    // false (only 2 digits)
console.log(regex.test("Hi_1234"));    // false (underscore not allowed)



const regex = /free(?<code>co+de)camp.*free\k<code>camp/i;
console.log(regex.test("freecooooodecamp is great i love freecooooodecamp")); 
// true 
console.log(regex.test("freecodecamp and freecoodecamp")); 
// false  (second has different number of "o"s)
console.log(regex.test("freecoodecamp blah blah freecoodecamp")); 
// true  (both have exactly 2 o’s)

