// Args
// process.argv 會是一個陣列：
// [0] = Node 執行路徑
// [1] = 目前檔案路徑
// [2...] = 使用者輸入的參數
const args = process.argv.slice(2);

console.log("收到的參數：", args);