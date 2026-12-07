class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let maxProfit = 0;

        let left = 0;
        let right = 1;

        while(right < prices.length){
            let profit = prices[right] - prices[left];

            //reset window for negative profit
            if(profit < 0){
                left = right;
                right++;
            }
            else{
                maxProfit = Math.max(profit, maxProfit);
                right++;
            }
        }

        return maxProfit;
    }
}
