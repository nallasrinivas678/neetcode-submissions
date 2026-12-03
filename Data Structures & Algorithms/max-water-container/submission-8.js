class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {

        let left = 0
        let right = heights.length-1;
        let maxArea = 0;

        while(left < right){
            let area = calculateArea(left, right, heights);
            maxArea = Math.max(area, maxArea);
            if(heights[left] < heights[right]){
                left++;
            }
            else right--;
        }

        return maxArea;

        //lowest height * distance b/w the bars
        function calculateArea(left, right, arr){
           let lowestHeight = Math.min(arr[left], arr[right]);
           let distance = right - left;
           return lowestHeight * distance;
        }
    }
}
