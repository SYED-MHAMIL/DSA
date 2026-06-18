// /**
//  * Definition for a binary tree node.
//  * function TreeNode(val, left, right) {
//  *     this.val = (val===undefined ? 0 : val)
//  *     this.left = (left===undefined ? null : left)
//  *     this.right = (right===undefined ? null : right)
//  * }
//  */
// /**
//  * @param {TreeNode} root
//  * @return {TreeNode}
//  */
// var invertTree = function(root) {
//     let node = root;
//     if(!node)  return null;
    
//     let res= [];
//     let stack = [node];
    
//     while(stack.length){
//         let sizes = stack.length;
//         for(let i=0; i<sizes; i++){
//             let node = stack.pop();
//             let tep = node.left;
//             node.left = node.right
//             node.right = tep
//             if(node.left) stack.push(node.left)
//             if(node.right) stack.push(node.right)
//             res.push(node.val)
//         }
//     }
//     // console.log(res);
    
//     return  res
// };

// console.log();
