/**
 * @param {number[]} days
 * @param {number[]} costs
 * @return {number}
 */
var mincostTickets = function(days, costs) {
    let dp = new Array(366).fill(0);
    let traveldays = new Set(days)
    for(let i=1; i<=365; i++){
     if(!traveldays.has(i)){
         dp[i] =dp[i-1]
     }else{
      first_day = costs[0] + dp[i-1]
      seven_day = costs[1] + dp[Math.max(0,i-7)]
      thirty_day = costs[2] + dp[Math.max(0,i-30)]

      dp[i]  = Math.min(first_day,seven_day,thirty_day)
     }
   }
   return dp[365]
};