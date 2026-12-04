class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        //brute force: use nested foreach 3 loops to get triplet sum with 0 but it O(n3) time complexity
        //we can bring it down to O(n2) by using two pointers.
        //In order to use two pointers for this case we can first sort the array O(n)
        //Then use two pointers after sorting
        nums = nums.sort((a,b) => a-b);
        let res = [];

        for(let i=0; i < nums.length-2; i++){

            if(i > 0 && nums[i] === nums[i-1]){
                continue; //to skip current loop for duplicates
            }

            let left = i+1;
            let right = nums.length-1;

            while(left < right){
                let sum = nums[i] + nums[left] + nums[right];
                if(sum === 0){
                    res.push([nums[i], nums[left], nums[right]]);

                    //skip duplicates within while loop
                    while(left < right && nums[left] === nums[left+1]) left++;
                    while(left < right && nums[right] === nums[right-1]) right--;
                    left++;
                    right--;
                }
                else if(sum < 0){
                    left++;
                }
                else right--;
            }
        }
        return res;
    }
}
