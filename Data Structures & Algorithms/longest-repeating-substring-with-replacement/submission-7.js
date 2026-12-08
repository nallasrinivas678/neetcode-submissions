class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let state = new Map();
        let left = 0;
        let maxFreq = 0;
        let best = 0;

        for(let right=0; right < s.length; right++){
            //add to state
            state.set(s[right], (state.get(s[right]) || 0) + 1);

            maxFreq = Math.max(state.get(s[right]) , maxFreq)

            //while invalid window shrink
            while((right-left+1) - maxFreq > k){
                state.set(s[left], state.get(s[left]) - 1);
                left++;
            }

            best = Math.max((right-left+1), best);
        }

        return best;

    }
}
