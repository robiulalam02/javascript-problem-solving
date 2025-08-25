/**
 * Problem 1
 * Reverse a String
 * */

function reverseString (str) {
    return str.split('').reverse().join('')
}


/**
 * Problem 2
 * Count Vowels in a String
 * */

function countVowels (str) {
    const count = str.match(/[aeiouAEIOU]/g)
    return count ? count.length : 0
}


/**
 * Problem 3
 * Check for Palindrome
 * */

function checkPelindrome(str){
    return str === str.split('').reverse().join('')
}


/**
 * Problem 4
 * Find the Maximum Number
 * */

function findMax(arr){
    let max = arr[0];
    for (const num of arr) {
        if (num>max) {
            max=num
        }
    }
    return max
}


/**
 * Problem 5
 * Remove Duplicates from an Array
 * */

function removeDup(arr) {
    const result = [];
    for (let num of arr) {
        if (!result.includes(num)) result.push(num);
    }
    return result;
}


/**
 * Problem 6
 * Sum of All Numbers in an Array
 * */

function countSum(arr) {
    let sum = 0;
    for (const num of arr) {
        sum += num
    }
    return sum
}

const num = [1, 2, 3, 4, 5, 6, 7];


/**
 * Problem 7
 * Find Even Numbers in an Array
 * */

function findEven(arr) {
    return arr.filter(num => num % 2 === 0);
}


/**
 * Problem 8
 * Capitalize First Letter of Each Word
 * */

function capitalizeWords(str) {
    return str.split(' ').map(word => word[0].toUpperCase() + word.slice(1)).join(' ');
}


/**
 * Problem 9
 * Find the Factorial of a Number
 * */

function factorial(n) {
    let result = 1;
    for(let i = 1; i <= n; i++) result *= i;
    return result;
}


/**
 * Problem 10
 * Find the Factorial of a Number
 * */

function pingPong1() {
    for(let i = 1; i <= 20; i++) {
        if(i % 3 === 0 && i % 5 === 0) console.log("PingPong");
        else if(i % 3 === 0) console.log("Ping");
        else if(i % 5 === 0) console.log("Pong");
        else console.log(i);
    }
}
