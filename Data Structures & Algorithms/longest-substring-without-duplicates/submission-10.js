class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let seen = new Set();
        let left = 0;
        let right = 0;
        let longestLen = 0;

        while(right < s.length){
            if(!seen.has(s[right])){
                seen.add(s[right]);
                longestLen = Math.max(seen.size,longestLen);
                right++;
            }
            else{
                while(seen.has(s[right])){
                    seen.delete(s[left]);
                    left++;
                }
            }
        }

        return longestLen;
    }
}
