/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var spiralOrder = function(matrix) {
    let m = matrix.length - 1;
    let n = matrix[0].length -1;
     let res = [];
    l= 0;
    r= n;
    t= 0;
    b= m;
    
    while(l<=r || t<=b){
        //  left -right
        for(let i=l; i<=r; i++){
             res.push(matrix[t][i]);
        };
        t++;
        
         console.log('right',res)
        
        //  top - botttom
        for(let i=t; i<=b; i++){
             res.push(matrix[i][r]);
        };
        r--;
         
         console.log('bottom',res)
        //  rihgt - left
        for(let i=r; i>=l; i--){
             res.push(matrix[b][i]);
        };
        b--;
       
        console.log('left',res)
        //  bot -->  top 
        for(let i=b; i>=t; i--){
             res.push(matrix[b][l]);
        };
        l++;



    }


 
   return res

};

console.log(spiralOrder([[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]]))