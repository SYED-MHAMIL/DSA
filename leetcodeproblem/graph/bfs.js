/**
 * BFS PROBLEM: Level-Order Traversal in Graph
 * 
 * PROBLEM STATEMENT:
 * Given an undirected graph represented as an adjacency list and a starting node,
 * perform BFS traversal and return the nodes in the order they are visited.
 * 
 * INPUT:
 * - adjacencyList: Object representing the graph where key is node and value is array of neighbors
 * - startingNode: The node to start BFS from
 * 
 * OUTPUT:
 * - Array of nodes visited in BFS order
 * 
 * EXAMPLE 1:
 * const graph = {
 *   0: [1, 2],
 *   1: [0, 3],
 *   2: [0, 3],
 *   3: [1, 2, 4],
 *   4: [3]
 * };
 * startingNode = 0
 * Expected Output: [0, 1, 2, 3, 4]
 * 
 * EXAMPLE 2:
 * const graph = {
 *   'A': ['B', 'C'],
 *   'B': ['A', 'D'],
 *   'C': ['A', 'E'],
 *   'D': ['B', 'F'],
 *   'E': ['C'],
 *   'F': ['D']
 * };
 * startingNode = 'A'
 * Expected Output: ['A', 'B', 'C', 'D', 'E', 'F']
 */

// function bfs(adjacencyList, startingNode) {
//     let  visited = new Array(Object.keys(adjacencyList).length).fill(false);
//     let  queue = [startingNode];
//     let res = [ ]
//     visited[startingNode] = true 

//     while(queue.length){
//         let node = queue.shift();
//         res.push(node)
        
//         visited[node] = true
//         let neighbours = adjacencyList[node]
//         for (let i = 0; i < neighbours.length; i++) {
//             const neighbour = neighbours[i];
//             if (visited[neighbour]) {
//                 continue
//             }
//             visited[neighbour]  = true
//             queue.push(neighbour)
//         }
        
//     }
    
// return res
// }



function dfs(adjacencyList, startingNode) {
    let  visited = new Array(Object.keys(adjacencyList).length).fill(false);
    let res = [ ];

     
    function solve(adjacencyList,startingNode){
        res.push(startingNode)
        visited[startingNode] = true
         
          let neighbors = adjacencyList[startingNode];
          for (let i = 0; i < neighbors.length; i++) {
            const neighbour = neighbors[i];
            // visited[neighbour] = true
            if (!visited[neighbour]) {
                solve(adjacencyList,neighbour);
            }

          }
    }
    solve(adjacencyList,startingNode)
    
    
    
return res
}




// Test Case 1
const graph1 = {
  0: [1, 2],
  1: [0, 3],
  2: [0, 3],
  3: [1, 2, 4],
  4: [3]
};

console.log("Test 1:", dfs(graph1, 0));
// Expected: [0, 1, 2, 3, 4]

// Test Case 2
const graph2 = {
  'A': ['B', 'C'],
  'B': ['A', 'D'],
  'C': ['A', 'E'],
  'D': ['B', 'F'],
  'E': ['C'],
  'F': ['D']
};

console.log("Test 2:", dfs(graph2, 'A'));
// Expected: ['A', 'B', 'C', 'D', 'E', 'F']

// Test Case 3: Single node
const graph3 = {
  1: [2, 3],
  2: [1],
  3: [1]
};

console.log("Test 3:", dfs(graph3, 1));
// Expected: [1, 2, 3]
