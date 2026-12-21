const messageType = require("./messages-type.js");
const {
  REQUEST_LATEST_BLOCK,
  RECEIVE_LATEST_BLOCK,
  REQUEST_LATEST_BLOCKCHAIN,
  RECEIVE_LATEST_BLOCKCHAIN,
  HANDSHAKE,
} = messageType;

class Messages {
  // 请求最新区块的消息
  static getLatestBlock() {
    return {
      type: REQUEST_LATEST_BLOCK,
    };
  }

  // 接收到最新区块后，发送给其他节点的消息
  static sendLatestBlock(block) {
    return {
      type: RECEIVE_LATEST_BLOCK,
      data: block,
    };
  }

  // 请求最新区块链的消息
  static getBlockchain() {
    return {
      type: REQUEST_LATEST_BLOCKCHAIN,
    };
  }

  // 向其他节点发送整个区块链的消息
  static sendBlockchain(blockchain) {
    return {
      type: RECEIVE_LATEST_BLOCKCHAIN,
      data: blockchain,
    };
  }

  // 握手消息：通知其他节点自己的监听端口
  static sendHandshake(port) {
    return {
      type: HANDSHAKE,
      data: { port },
    };
  }
}

module.exports = Messages;
