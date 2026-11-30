/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {

    let clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
    let n = clean.length;

    for (let i = 0; i < Math.floor(n / 2); i++) {
        if (clean[i] !== clean[n - 1 - i]) {
            return false; 
        }
    }

    return true;










    
};