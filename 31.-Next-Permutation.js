/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var nextPermutation = function(nums) {
    let ind=-1
    for (let i=nums.length-2;i>=0;i--){
        if (nums[i]<nums[i+1]){
            ind=i
            break;
        }
    }  
    if (ind===-1) {
        nums.reverse()
        return nums
    }  
    for (let i=nums.length-1 ; i>ind;i--){
        if (nums[i]>nums[ind]){
            [nums[i],nums[ind]]=[nums[ind],nums[i]]
            break
        }
    }
    let L=ind+1
    let R=nums.length-1
    while(L<R){
        [nums[L],nums[R]]=[nums[R],nums[L]]
        L++
        R--
    }
    return nums
};
