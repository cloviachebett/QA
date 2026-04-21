//1.Greeting feedback
function greet(name) {
return name || "Guest";
}
test('returns Guest when name is empty', () => {
// Arrange
const name = "";
// Act
const result = greet(name);
// Assert
expect(result).toBe("Guest");
});

//2. Boolean toggle

function toggle(value) {
return !value;
}

test('toggles boolean value', () => {
// Arrange
const input = true;
// Act
const result = toggle(value);
// Assert
expect(result).toBe(false);
});

//3. Add item to array

function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds item to array', () => {
// Arrange
const arr = [1,2,3,4];
// Act
const result = addItem(arr,6);
// Assert
expect(result).toEqual([1,2,3,4,6]);
});

//4. Remove item from array

function removeItem(arr, item) {
return arr.filter(i => i !== item);
}
test('removes item from array', () => {
// Arrange
const arr = [5,6,7,8,9];

// Act
const result = removeItem(arr,9);
// Assert
expect(result).toEqual([5,6,7,8]);
});

//5. Check password length

function isValidPassword(password) {
return password.length >= 6;
}
test('returns true for valid password length', () => {
// Arrange
const password = 123-456;
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(true);
});


//Write at least 5 test cases for each function using the AAA pattern.
//Include: Positive, Negative, Boundary, and Edge cases.

function isValidPassword(password) {
return password.length >= 6;
}


test('returns true for valid password length', () => {
// Arrange
const password = 123-45678;
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(true);
});


test('returns true for valid password length', () => {
// Arrange
const password = 12;
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(false);
});


test('returns true for valid password length', () => {
// Arrange
const password = "";
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(false);
});


test('returns true for valid password length', () => {
// Arrange
const password = 123456;
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(true);
});


test('returns true for valid password length', () => {
// Arrange
const password = 12345;
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(false);
});




function containsWord(sentence, word) {
return sentence.includes(word);
}

test('returns true if sentence contains the word' ,()=>{
// Arrange
const sentence = "She is going home with her sister";
// Act
const result = containsWord(sentence,"home");
// Assert
expect(result).toBe(true);
});


test('returns true if sentence contains the word' ,()=>{
// Arrange
const sentence = "She is going home with her sister";
// Act
const result = containsWord(sentence,"welcome");
// Assert
expect(result).toBe(false);
});


test('returns true if sentence contains the word' ,()=>{
// Arrange
const sentence = "She is going home with her sister";
// Act
const result = containsWord(sentence,"HOME");
// Assert
expect(result).toBe(false);
});


test('returns true if sentence contains the word' ,()=>{
// Arrange
const sentence = "She is going home with her sister";
// Act
const result = containsWord(sentence,"");
// Assert
expect(result).toBe(true);
});


test('returns true if sentence contains the word' ,()=>{
// Arrange
const sentence = " ";
// Act
const result = containsWord(sentence,"hello");
// Assert
expect(result).toBe(false);
});


function addItem(arr, item) {
arr.push(item);
return arr;
}

test('adds item to array', () => {
// Arrange
const arr = [1,2,3,4];
// Act
const result = addItem(arr,6);
// Assert
expect(result).toEqual([1,2,3,4,6]);
});


test('adds item to array', () => {
// Arrange
const arr = [ ];
// Act
const result = addItem(arr,6);
// Assert
expect(result).toEqual([6]);
});


test('adds item to array', () => {
// Arrange
const arr = [1,2,3,4];
// Act
const result = addItem(arr,4);
// Assert
expect(result).toEqual([1,2,3,4,4]);
});


test('adds item to array', () => {
// Arrange
const arr = [1,2,3,4];
// Act
const result = addItem(arr,"true");
// Assert
expect(result).toEqual([1,2,3,4,"true"]);
});


test('adds item to array', () => {
// Arrange
const arr = [1,2,3,4];
// Act
const result = addItem(arr,null);
// Assert0
expect(result).toEqual([1,2,3,4,null]);
});





