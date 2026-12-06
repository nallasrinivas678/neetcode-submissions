class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let groups = new Map();

        for(let word of strs){
            let counts = new Array(26).fill(0);
            for(let ch of word){
               counts[ch.charCodeAt(0) - 97]++;
            }
            let key = counts.join("#");

            if(!groups.has(key)){
                groups.set(key, []);
            }
            groups.get(key).push(word);
        }
        return [...groups.values()];
    }
}
