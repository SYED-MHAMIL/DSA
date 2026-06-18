var minSubArrayLen = function(target, nums) {
    let low =0;
    let high=0;
    let n= nums.length
    let sum = 0;
    let min = Infinity;
    while(high < n){
          sum+=nums[high];
          while(sum >= target){
              min = Math.min(min,high - low + 1);
              sum-=nums[low]
              low++
          }
          high++
    }
    return min
};

console.log(minSubArrayLen( target = 7, nums = [2,3,1,2,4,3]));
