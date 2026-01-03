function findPrimes(max) {
  if (max < 2) return "invalid number";

  function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) {
      if (n % i === 0) return false;
    }
    return true;
  }

  const primes = [];
  for (let i = 2; i < max; i++) {
    if (isPrime(i)) primes.push(i);
  }
  return primes;
}

function mergeArrays(arr) {
  return Array.from(arguments).reduce((acc, item) => [...acc, ...item], []);
}

function isPalindrome(str) {
  if (str.length <= 1) return false;
  let arr = str.split("");

  while (arr.length >= 2) {
    let currentSymbol = arr[0];
    arr.splice(0, 1);
    let index = arr.findIndex((item) => item === currentSymbol);
    if (index === arr.length - 1) {
      arr.splice(arr.length - 1, 1);
      continue;
    }
    return false;
  }
  return true;
}

function encrypt(str, n) {
  if (n <= 0) {
    return str;
  }
  const arr = [];
  for (let i = 0; i < str.length; i++) {
    let symbolCode = str.charCodeAt(i);
    if (symbolCode - n < 65) {
      arr.push(String.fromCharCode(symbolCode + 26 - n));
    } else {
      arr.push(String.fromCharCode(symbolCode - n));
    }
  }
  return arr.join("");
}

function wordFrequency(text) {
  const freq = {};
  const words = text.toLowerCase().match(/\b\w+\b/g);

  for (const word of words) {
    freq[word] = (freq[word] || 0) + 1;
  }

  const result = [];
  for (let key of Object.keys(freq)) {
    result.push(`"${key}": ${freq[key]}; `);
  }

  return result;
}

module.exports = {
  findPrimes,
  mergeArrays,
  isPalindrome,
  encrypt,
  wordFrequency,
};
