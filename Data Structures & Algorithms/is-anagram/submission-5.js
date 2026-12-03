class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let freq1 = new Map();
        let freq2 = new Map();

        if(s.length !== t.length) return false;

        //if char doesn't exists first time use 0 as count else use get count and add 1
        for(let char of s){
            freq1.set(char, (freq1.get(char) || 0) + 1);
        }

        for(let char of t){
            freq2.set(char, (freq2.get(char) || 0) + 1);
        }

        //map for of loop iterate over objects with key value pairs
        for(let [sKey, val] of freq1){
            if(!freq2.has(sKey)) return false;
            if(val !== freq2.get(sKey)) return false;
        }

        return true;
    }
}
