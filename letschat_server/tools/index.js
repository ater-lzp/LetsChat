const fs = require("fs");
const path = require("path");

exports.msg = {
  sucess: function (data, message = "") {
    return {
      code: 200,
      message,
      data,
    };
  },
  error: function (message = "") {
    return {
      code: 600,
      message,
    };
  },
};

// 生成token
exports.newGuid = () => {
  var guid = "";
  for (var i = 1; i <= 32; i++) {
    var n = Math.floor(Math.random() * 16.0).toString(16);
    guid += n;
    if (i == 8 || i == 12 || i == 16 || i == 20) guid += "-";
  }
  return guid;
};

// 随机生成验证码
exports.getCode = (n) => {
  let all = "azxcvbnmsdfghjklqwertyuiopZXCVBNMASDFGHJKLQWERTYUIOP0123456789";
  let result = "";
  for (let i = 0; i < n; i++) {
    let index = Math.floor(Math.random() * 62);
    result += all.charAt(index);
  }
  return result;
};

// 随机获取数组
exports.getRandArray = (arr) => {
  var result = {};
  arr.sort(function () {
    return 0.5 - Math.random();
  });
  result = arr[0];
  return result;
};

/**
 * 路径是否存在，不存在则创建
 * @param {string} dir 路径
 */
exports.dirExists = async (dir) => {
  let isExists = await getStat(dir);
  // 如果该路径存在且不是文件，返回 true
  if (isExists && isExists.isDirectory()) {
    return true;
  } else if (isExists) {
    // 这个路径对应一个文件夹，无法再创建文件了
    return false;
  }
  // 如果该路径不存在
  let tempDir = path.parse(dir).dir; //拿到上级路径
  // 递归判断，如果上级路径也不存在，则继续循环执行，直到存在
  let status = await dirExists(tempDir);
  let mkdirStatus;
  if (status) {
    mkdirStatus = await mkdir(dir);
  }
  return mkdirStatus;
};

/**
 * 读取路径信息
 * @param {string} filepath 路径
 */
const getStat = (filePath) => {
  return new Promise((resolve, reject) => {
    fs.stat(filePath, (err, stats) => {
      if (err) {
        resolve(false);
      } else {
        resolve(stats);
      }
    });
  });
};

/**
 * 创建路径
 * @param {string} dir 路径
 */
const mkdir = (dir) => {
  return new Promise((resolve, reject) => {
    try {
      fs.mkdir(dir, { recursive: true }, (err) => {
        if (err) {
          resolve(false);
        } else {
          resolve(true);
        }
      });
    } catch (error) {
      console.log("error", error);
    }
  });
};

// 查找
exports.findToken = (arr, id, token) => {
  return arr.find((item) => {
    if (item.id == id && item.token == token) {      
      return item;
    }
  });
};
