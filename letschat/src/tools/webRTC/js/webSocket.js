//---websocket---
export class Connection {
  #socket;
  constructor(url) {
    this.#socket = new WebSocket(url);
    this.#on_open();
    this.#on_error();
    this.#on_close();
  }
  #on_open() {
    this.#socket.onopen = () => {
      console.log("client:连接成功");
    };
  }
  #on_error() {
    this.#socket.onerror = (err) => {
      console.log("连接失败:\n" + err);
    };
  }
  #on_close() {
    this.#socket.onclose = (code, reason) => {
      console.log("连接关闭:\n" + code);
    };
  }
  close() {
    this.#socket.close();
  }
  send(data) {
    this.#socket.send(data);
  }
  message(callback) {
    this.#socket.addEventListener("message", (data) => {
      callback(data);
    });
  }
}
