const messageType = require("./messages-type.js");
const Messages = require("./messages.js");
const Block = require("./Block.js");

console.log("************ 消息类型与消息工厂测试 ************");

try {
  console.log("\n1. 测试消息类型常量：");
  console.log("REQUEST_LATEST_BLOCK:", messageType.REQUEST_LATEST_BLOCK);
  console.log("RECEIVE_LATEST_BLOCK:", messageType.RECEIVE_LATEST_BLOCK);
  console.log(
    "REQUEST_LATEST_BLOCKCHAIN:",
    messageType.REQUEST_LATEST_BLOCKCHAIN
  );
  console.log("RECEIVE_LATEST_BLOCKCHAIN:", messageType.RECEIVE_LATEST_BLOCKCHAIN);
  console.log("HANDSHAKE:", messageType.HANDSHAKE);

  console.log("\n2. 测试消息工厂方法：");
  console.log("getLatestBlock():", Messages.getLatestBlock());
  console.log(
    "sendLatestBlock():",
    Messages.sendLatestBlock(Block.genesis())
  );
  console.log("getBlockchain():", Messages.getBlockchain());
  console.log(
    "sendBlockchain():",
    Messages.sendBlockchain([Block.genesis()])
  );
  console.log("sendHandshake(2727):", Messages.sendHandshake(2727));
  console.log("************ 所有测试通过 ************");
} catch (err) {
  console.error("消息类型测试失败:", err);
}
