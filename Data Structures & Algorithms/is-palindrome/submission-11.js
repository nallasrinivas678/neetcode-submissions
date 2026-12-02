class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let left = 0;
        let right = s.length-1;

        while(left < right){
            if(!isAlphaNumeric(s[left])){
                left++;
                continue;
            }
            if(!isAlphaNumeric(s[right])){
                right--;
                continue;
            }
            if(s[left].toLowerCase() !== s[right].toLowerCase()) return false;
            left++;
            right--;
        }

        return true;

        function isAlphaNumeric(char){
            if(char === undefined || char === '') return false;
            let charCode = char.charCodeAt(0);
            if(
                (charCode >=65 && charCode <= 90)
                ||
                (charCode >= 97 && charCode <=122)
                ||
                (charCode >= 48 && charCode <= 57)
            ){
                return true;
            }

            return false;
        }
    }
}
