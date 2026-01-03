const {
  findPrimes,
  mergeArrays,
  isPalindrome,
  encrypt,
  wordFrequency,
} = require("./main.js");

describe("show prime numbers module", () => {
  test("primes smaller 100 to equal [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]", () => {
    expect(findPrimes(100)).toEqual([
      2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67,
      71, 73, 79, 83, 89, 97,
    ]);
  });

  test("primes smaller 50 to equal [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]", () => {
    expect(findPrimes(50)).toEqual([
      2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47,
    ]);
  });

  test("primes smaller 1 to equal 'invalid number'", () => {
    expect(findPrimes(1)).toEqual("invalid number");
  });
});

describe("mergeArrays module:", () => {
  test("merge [1, 2, 3] and [4, 5] to equal [1, 2, 3, 4, 5]", () => {
    expect(mergeArrays([1, 2, 3], [4, 5])).toEqual([1, 2, 3, 4, 5]);
  });

  test("merge ['e', 'r', 'j'] and ['a', 's'] to equal ['e', 'r', 'j', 'a', 's']", () => {
    expect(mergeArrays(["e", "r", "j"], ["a", "s"])).toEqual([
      "e",
      "r",
      "j",
      "a",
      "s",
    ]);
  });

  test("merge [] and [] to equal []", () => {
    expect(mergeArrays([], [])).toEqual([]);
  });
});

describe("isPalindrome module:", () => {
  test("is 'w' palindrome to equal 'false'", () => {
    expect(isPalindrome("w")).toEqual(false);
  });

  test("is 'madam' palindrome to equal 'true'", () => {
    expect(isPalindrome("madam")).toEqual(true);
  });

  test("is 'madsam' palindrome to equal 'false'", () => {
    expect(isPalindrome("madsam")).toEqual(false);
  });

  test("is 'adam' palindrome to equal 'false'", () => {
    expect(isPalindrome("adam")).toEqual(false);
  });

  test("is 'abcdecba' palindrome to equal 'false'", () => {
    expect(isPalindrome("abcdecba")).toEqual(false);
  });

  test("is 'abcabc' palindrome to equal 'false'", () => {
    expect(isPalindrome("abcabc")).toEqual(false);
  });
});

describe("encrypt module:", () => {
  test("is 'ASDFGHJRTYU' encrypt to equal 'VNYABCEMOTP'", () => {
    expect(encrypt("ASDFGHJRTYU", 5)).toEqual("VNYABCEMOTP");
  });

  test("is 'LOREMIPSUMDOLOR' encrypt to equal 'ILOBJFMPRJALILO'", () => {
    expect(encrypt("LOREMIPSUMDOLOR", 3)).toEqual("ILOBJFMPRJALILO");
  });
});

describe("wordFrequency module:", () => {
  test("word frequency in phrase 'Lorem ipsum lorem lorem ipsum ist lor ips' to equal control set ", () =>
    expect(wordFrequency("Lorem ipsum lorem lorem ipsum ist lor ips")).toEqual([
      '"lorem": 3; ',
      '"ipsum": 2; ',
      '"ist": 1; ',
      '"lor": 1; ',
      '"ips": 1; ',
    ]));

  test("word frequency in phrase 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum' to equal control set", () =>
    expect(
      wordFrequency(
        "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum"
      )
    ).toEqual([
      '"45": 1; ',
      '"2000": 1; ',
      '"contrary": 1; ',
      '"to": 1; ',
      '"popular": 1; ',
      '"belief": 1; ',
      '"lorem": 2; ',
      '"ipsum": 2; ',
      '"is": 1; ',
      '"not": 1; ',
      '"simply": 1; ',
      '"random": 1; ',
      '"text": 1; ',
      '"it": 2; ',
      '"has": 1; ',
      '"roots": 1; ',
      '"in": 2; ',
      '"a": 3; ',
      '"piece": 1; ',
      '"of": 2; ',
      '"classical": 1; ',
      '"latin": 3; ',
      '"literature": 1; ',
      '"from": 2; ',
      '"bc": 1; ',
      '"making": 1; ',
      '"over": 1; ',
      '"years": 1; ',
      '"old": 1; ',
      '"richard": 1; ',
      '"mcclintock": 1; ',
      '"professor": 1; ',
      '"at": 1; ',
      '"hampden": 1; ',
      '"sydney": 1; ',
      '"college": 1; ',
      '"virginia": 1; ',
      '"looked": 1; ',
      '"up": 1; ',
      '"one": 1; ',
      '"the": 1; ',
      '"more": 1; ',
      '"obscure": 1; ',
      '"words": 1; ',
      '"consectetur": 1; ',
    ]));
});
