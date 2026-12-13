# LetsChat · 即时通讯网站

> 前后端分离的网页版即时通讯系统，包含实时聊天、好友管理、社区动态、WebRTC 音视频通话与后台管理。

![Vue](https://img.shields.io/badge/Vue-3.5-42b883)

![TS](https://img.shields.io/badge/TypeScript-5.5-3178c6)

![Express](https://img.shields.io/badge/Express-4.x-000000)

![Socket.IO](https://img.shields.io/badge/Socket.IO-4.x-010101)

![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1)

---

## 目录

- [功能概览](#功能概览)
- [技术栈](#技术栈)
- [目录结构](#目录结构)
- [环境要求](#环境要求)
- [快速开始](#快速开始)
- [配置说明](#配置说明)
- [接口一览](#接口一览)
- [Socket.IO 事件](#socketio-事件)
- [音视频通话](#音视频通话)
- [构建](#构建)

---

## 功能概览

| 模块 | 功能点                                                    |
| -- | ------------------------------------------------------ |
| 账号 | 邮箱验证码注册、登录、Token 校验、修改个人信息、注销                          |
| 好友 | 搜索用户、发送好友申请、申请列表、通过申请、备注名、删除好友                         |
| 聊天 | 单聊消息收发、未读标记、历史会话列表、已读回执、多端登录挤下线                        |
| 社区 | 发布动态（富文本 + 多图）、点赞/取消点赞、评论增删、未读动态提醒、删除动态                |
| 通话 | 基于 WebRTC 的音视频通话，Socket.IO 承担信令（呼叫 / 接通 / 挂断 / ICE 交换） |
| 后台 | 独立 `/admin` 管理端：数据概览、用户管理（含封禁）、动态管理                    |
| 其他 | 头像上传、富文本编辑器、表情选择、地区选择、文件下载                             |

## 技术栈

**前端 `letschat/`**

- Vue 3（`<script setup>`）+ TypeScript + Vite 5
- Vue Router 4（Hash 模式）、Pinia（`pinia-plugin-persistedstate` 持久化）
- Element Plus + `@element-plus/icons-vue`
- Axios（统一封装于 `src/tools/request.ts`）
- Socket.IO Client 4（实时消息与通话信令）
- `@wangeditor/editor` 富文本、`vue3-emoji-picker` 表情、`echarts` 后台图表、`jparticles` 登录页粒子动画

**后端 `letschat_server/`**

- Express 4 + Node 原生 `http` Server
- Socket.IO 4（默认命名空间负责聊天，`/call` 命名空间负责通话信令）
- MySQL（`mysql` 驱动）+ 手写 SQL（`model/query/*`）
- Multer（文件上传）、Nodemailer（163 SMTP 发验证码）、CORS

## 目录结构

```
LetsChat/
├── letschat/                    # 前端（Vue3 + TS + Vite）
│   ├── public/                  # 静态资源：字体图标、图片、音频、favicon
│   ├── src/
│   │   ├── api/                 # 按模块封装接口调用（user/content/community/historySession）
│   │   ├── assets/config.json   # ★ 后端地址配置（host / port）
│   │   ├── components/          # Chat、Contact、Detail、Menu、Message、Call、Edit 等
│   │   │   ├── community/       # 社区动态、发布动态
│   │   │   ├── settingChild/    # 个人信息、通知、退出登录
│   │   │   └── back/            # 后台通用列表组件
│   │   ├── routes/index.ts      # 路由表（/login /signup /home /admin）
│   │   ├── stores/              # Pinia 状态
│   │   ├── tools/               # request 封装、时间、地区、base64→file、webRTC
│   │   ├── ts/                  # 类型定义与登录校验
│   │   ├── views/               # Home / Login / SignUp / back/Admin 及后台子页
│   │   ├── App.vue              # 根组件
│   │   └── main.ts              # 入口
│   ├── vite.config.ts           # /api 代理 → 后端
│   └── package.json
│
├── letschat_server/             # 后端（Express）
│   ├── bin/www                  # 启动入口 + Socket.IO 事件处理
│   ├── app.js                   # Express 应用与路由挂载
│   ├── config.js                # ★ 数据库连接、邮箱配置、统一返回体、时间格式
│   ├── routes/                  # 路由：user / content / community / historySession
│   ├── control/                 # 控制器（业务逻辑）
│   ├── model/query/             # 手写 SQL 数据访问层
│   ├── tools/                   # 工具函数 + webRTC 信令处理
│   ├── upload/                  # 上传文件落盘目录（已由 express.static 托管）
│   └── views/                   # EJS 错误页
│
└── letschat.sql                  # 数据库结构与初始数据（11 张表）
```

## 环境要求

| 项       | 版本                 |
| ------- | ------------------ |
| Node.js | ≥ 18（开发验证使用 22.x）  |
| npm     | ≥ 9                |
| MySQL   | 8.0（字符集 `utf8mb4`） |

## 快速开始

### 1. 导入数据库

```bash
# 连接信息见 letschat_server/config.js：localhost / root / root
mysql -uroot -proot -h127.0.0.1 --default-character-set=utf8mb4 \
  -e "CREATE DATABASE IF NOT EXISTS letschat DEFAULT CHARACTER SET utf8mb4;"

mysql -uroot -proot -h127.0.0.1 --default-character-set=utf8mb4 letschat < letschat.sql
```

导入后共 11 张表：`user`、`content`、`community`、`community_comment`、`community_like_record`、`friend_list`、`friend_request`、`group`、`group_user`、`group_request`、`history_session`。

### 2. 启动后端

```bash
cd letschat_server
npm install
npm start          # 等价于 node ./bin/www
```

服务监听 `0.0.0.0:3000`（可用环境变量 `PORT` 覆盖）。根路径返回 404 属正常，业务接口在 `/user`、`/content`、`/community`、`/history` 下。

### 3. 启动前端

```bash
cd letschat
npm install
npm run dev        # vite --open --host
```

默认打开 `http://localhost:5173`；也可显式指定端口：

```bash
npx vite --host --port 5174
```

前端请求统一走 `/api` 前缀，由 Vite 代理转发到 `config.json` 配置的后端地址并去掉前缀。

### 4. 登录

初始数据中可直接登录的账号：

| 账号      | 密码       |
| ------- | -------- |
| `admin` | `123456` |

其余账号见数据库 `user` 表。

> 页面路径：登录 `/login`、注册 `/signup`、主界面 `/home`（含登录校验）、后台 `/admin`。

## 配置说明

**后端 `letschat_server/config.js`**

| 配置项                    | 说明                                                                            |
| ---------------------- | ----------------------------------------------------------------------------- |
| `db`                   | MySQL 连接：host / user / password / database / `multipleStatements` / `utf8mb4` |
| `emailConfig`          | 163 SMTP，注册时发送邮箱验证码（465 端口 + SSL）                                             |
| `newUserConfig.Avatar` | 新用户默认头像地址                                                                     |
| `info`                 | 统一响应构造器（`sucess` / `error`）                                                   |
| `nowTime`              | 统一时间字符串格式化                                                                    |

**前端 `letschat/src/assets/config.json`**

```json
{ "host": "127.0.0.1", "port": 3000 }
```

该文件同时被 `vite.config.ts` 用于配置开发代理。

**接口响应格式**

```json
{ "code": 200, "message": "成功", "data": {} }
```

## 接口一览

接口均为 `POST` + JSON，文件相关为 `GET`。以下省略前缀。

**用户 `/user`**

| 接口                            | 作用                      |
| ----------------------------- | ----------------------- |
| `POST /login`                 | 登录，返回用户信息与 token        |
| `POST /register`              | 注册                      |
| `POST /sendVerificationCode`  | 发送邮箱验证码                 |
| `POST /checkVerificationCode` | 校验验证码                   |
| `POST /checkToken`            | 校验登录态                   |
| `POST /getUserById`           | 按 Id 查用户                |
| `POST /userList`              | 用户/好友分页列表               |
| `POST /getRandomUser`         | 随机取一个用户                 |
| `POST /searchUser`            | 搜索用户                    |
| `POST /requestUser`           | 发起好友申请                  |
| `POST /RequestUserList`       | 好友申请列表                  |
| `POST /add`                   | 通过好友申请                  |
| `POST /updateUser`            | 修改用户信息                  |
| `POST /deleteUser`            | 删除用户                    |
| `POST /forbidUser`            | 封禁/解封用户                 |
| `POST /uploadFile`            | 上传文件（字段名 `file`，最多 9 个） |
| `GET /getFile?url=文件名`        | 以下载方式获取上传文件             |

**消息 `/content`**

| 接口                         | 作用       |
| -------------------------- | -------- |
| `POST /getContentBySendId` | 查询会话消息记录 |

**会话 `/history`**

| 接口                            | 作用     |
| ----------------------------- | ------ |
| `POST /getHistorySessionById` | 历史会话列表 |
| `POST /insertHistorySession`  | 新增会话   |

**社区 `/community`**

| 接口                                                                                    | 作用                 |
| ------------------------------------------------------------------------------------- | ------------------ |
| `POST /publishComunity`                                                               | 发布动态               |
| `POST /getCommunityList`                                                              | 动态列表（分页，需带 userId） |
| `POST /getCommunityMessageList`                                                       | 我的动态               |
| `POST /getUnreadCommunityList`                                                        | 未读动态               |
| `POST /insertCommunityLikeRecord` / `deleteCommunityLikeRecord`                       | 点赞 / 取消点赞          |
| `POST /insertCommunityComment` / `getCommunityCommentList` / `deleteCommunityComment` | 评论增删查              |
| `POST /updateCommunityContentStateById`                                               | 更新动态状态             |
| `POST /deleteCommunity`                                                               | 删除动态               |

`upload/` 目录已由 `express.static` 托管，静态访问为根路径下的文件名；数据库只存文件名。

## Socket.IO 事件

**默认命名空间（聊天）**

客户端 → 服务端：

| 事件                              | 说明                                                                |
| ------------------------------- | ----------------------------------------------------------------- |
| `joinChat`                      | 上线注册，将 `socket.id` 写入 `OutTradeNo`；同账号已在线则向旧连接推 `squeezeOut` 强制下线 |
| `sendMsg`                       | 发送消息，落库后推送接收方                                                     |
| `changeMsgRead`                 | 标记会话消息已读                                                          |
| `addFriend`                     | 通过好友认证，向对方推送 `userInfo`                                           |
| `sendCommunity` / `sendComment` | 动态、评论实时提醒                                                         |
| `call` / `accept` / `reject`    | 呼叫、接通、挂断通知                                                        |

服务端 → 客户端：

| 事件              | 说明             |
| --------------- | -------------- |
| `joinSuccess`   | 上线成功           |
| `squeezeOut`    | 账号在其他设备登录      |
| `reviceMsg`     | 收到新消息        |
| `changMsgState` | 消息发送状态回执       |
| `insertSession` | 新增会话推送         |
| `userInfo`      | 好友信息           |

连接断开（`disconnect`）时按 `socket.id` 反查用户，并将 `OnlineState` 置 0。

## 音视频通话

- 信令命名空间：`/call`
- 统一报文 `{ cmd, ... }`，`cmd` 取值为 `join` / `leave` / `offer` / `answer` / `candidate`，连接成功后服务端先下发一次 `impart`
- 房间映射见 `letschat_server/tools/webRTC/js/webRTCMap.js`，信令处理见 `handle_function.js`
- 前端实现位于 `letschat/src/tools/webRTC/`，入口组件 `components/Call.vue`

> WebRTC 需要安全上下文，`localhost` 可直接使用；通过局域网 IP 访问时浏览器会拒绝 `getUserMedia`，需配置 HTTPS。

## 构建

```bash
# 前端生产构建，产物在 letschat/dist
cd letschat
npm run build      # vue-tsc 类型检查 + vite build
npm run preview    # 预览构建产物
```

