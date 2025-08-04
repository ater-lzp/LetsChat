/*
 Navicat Premium Data Transfer

 Source Server         : ater
 Source Server Type    : MySQL
 Source Server Version : 80036
 Source Host           : localhost:3306
 Source Schema         : letschat

 Target Server Type    : MySQL
 Target Server Version : 80036
 File Encoding         : 65001

 Date: 31/12/2024 17:43:19
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for community
-- ----------------------------
DROP TABLE IF EXISTS `community`;
CREATE TABLE `community`  (
  `Id` int NOT NULL AUTO_INCREMENT COMMENT 'Id',
  `PublishId` int NOT NULL COMMENT '发布者Id',
  `Content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '内容',
  `CreateDateUtc` date NOT NULL COMMENT '创建时间',
  `WatchCount` int NOT NULL DEFAULT 0 COMMENT '关注数量',
  `IsLike` varchar(2) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL DEFAULT '0' COMMENT '是否喜爱',
  `LikeNum` int NOT NULL DEFAULT 0 COMMENT '喜爱数量',
  `CommentNum` int NOT NULL DEFAULT 0 COMMENT '评论数量',
  `TransmitCount` int NOT NULL DEFAULT 0 COMMENT '转发数量',
  `ShareCount` int NOT NULL DEFAULT 0 COMMENT '分享数量',
  `IsFollow` varchar(2) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL DEFAULT '0' COMMENT '是否关注',
  PRIMARY KEY (`Id`) USING BTREE,
  UNIQUE INDEX `Id`(`Id` ASC) USING BTREE,
  INDEX `PublishId`(`PublishId` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 139 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of community
-- ----------------------------
INSERT INTO `community` VALUES (102, 51, '<p>视频</p><div data-w-e-type=\"video\" data-w-e-is-void>\n<video poster=\"\" controls=\"true\" width=\"600\" height=\"600\"><source src=\"api/user/getFile?url=121dd9475367e4b2556df86bc747f2892024-12-19 21-33-09.mp4\" type=\"video/mp4\"/></video>\n</div><p>图片<img src=\"api/user/getFile?url=690a9c8a9e156cd19304877f1ea24568Snipaste_2024-12-19_21-14-01.png\" alt=\"Snipaste_2024-12-19_21-14-01.png\" data-href=\"\" style=\"\"/></p>', '2024-12-25', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (103, 52, '<p>你好</p>', '2024-12-25', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (104, 50, '<p>nihao</p>', '2024-12-25', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (105, 50, '<p>nihao</p>', '2024-12-25', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (106, 50, '<p>a</p>', '2024-12-25', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (107, 50, '<p>a</p>', '2024-12-25', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (108, 50, '<p>a</p>', '2024-12-25', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (109, 52, '<p>啊</p>', '2024-12-25', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (110, 50, '<p>😇</p>', '2024-12-25', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (111, 50, '<p>a</p>', '2024-12-25', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (112, 50, '<p>a</p>', '2024-12-25', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (113, 52, '<p>啊</p>', '2024-12-25', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (114, 52, '<p>啊</p>', '2024-12-25', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (115, 52, '<p>啊</p>', '2024-12-25', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (116, 50, '<p>😀</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (117, 52, '<p>nihao </p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (118, 50, '<p>你好</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (119, 50, '<p>你好</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (120, 52, '<p>😀</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (121, 50, '<p>a</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (122, 50, '<p>a</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (123, 50, '<p>😃</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (124, 50, '<p>😇</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (125, 52, '<p>😠</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (126, 50, '<p>😁</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (127, 50, '<p>😀</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (128, 50, '<p>😇</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (129, 50, '<p>😀</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (130, 50, '<p>😒</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (131, 50, '<p>😀</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (132, 50, '<p>😙</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (133, 50, '<p>a</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (134, 50, '<p><img src=\"api/user/getFile?url=3f14ea5079a8f6e8bcbeceeed7a843c9Snipaste_2024-12-10_23-10-38.png\" alt=\"Snipaste_2024-12-10_23-10-38.png\" data-href=\"\" style=\"width: 50%;\"/></p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (135, 50, '<p>😀</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (136, 52, '<p>😊</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (137, 50, '<p>😅</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (138, 51, '<p>😙</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');
INSERT INTO `community` VALUES (139, 51, '<p>😀</p>', '2024-12-28', 0, '0', 0, 0, 0, 0, '0');

-- ----------------------------
-- Table structure for community_comment
-- ----------------------------
DROP TABLE IF EXISTS `community_comment`;
CREATE TABLE `community_comment`  (
  `Id` int NOT NULL AUTO_INCREMENT COMMENT 'id',
  `CommunityId` int NOT NULL COMMENT '动态id',
  `SendId` int NOT NULL COMMENT '发送者id',
  `Type` varchar(2) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT '0' COMMENT '类型：0留言，1回复',
  `ReceiverId` int NOT NULL COMMENT '接收者id',
  `Content` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '内容',
  `CreateDateUtc` date NOT NULL COMMENT '创建时间',
  `Status` varchar(2) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL DEFAULT '0' COMMENT '阅读状态：0否，1是',
  `CommunityImg` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '社区图片',
  `CommunityContent` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '社区评论',
  PRIMARY KEY (`Id`) USING BTREE,
  UNIQUE INDEX `Id`(`Id` ASC) USING BTREE,
  INDEX `CommunityId`(`CommunityId` ASC) USING BTREE,
  INDEX `Status`(`Status` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 155 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of community_comment
-- ----------------------------
INSERT INTO `community_comment` VALUES (138, 100, 51, '0', 51, '你好', '2024-12-19', '0', NULL, NULL);
INSERT INTO `community_comment` VALUES (140, 100, 52, '0', 51, '泥嚎\n', '2024-12-25', '0', NULL, NULL);
INSERT INTO `community_comment` VALUES (141, 102, 51, '0', 51, '你好', '2024-12-25', '0', NULL, NULL);
INSERT INTO `community_comment` VALUES (142, 102, 51, '0', 51, '🤣', '2024-12-25', '0', NULL, NULL);
INSERT INTO `community_comment` VALUES (143, 116, 50, '0', 50, '你好', '2024-12-28', '0', NULL, NULL);
INSERT INTO `community_comment` VALUES (144, 120, 50, '0', 52, '🤣', '2024-12-28', '0', NULL, NULL);
INSERT INTO `community_comment` VALUES (145, 120, 52, '0', 52, '😅', '2024-12-28', '0', NULL, NULL);
INSERT INTO `community_comment` VALUES (146, 120, 50, '0', 52, '😁', '2024-12-28', '0', NULL, NULL);
INSERT INTO `community_comment` VALUES (147, 120, 52, '0', 52, '😄', '2024-12-28', '0', NULL, NULL);
INSERT INTO `community_comment` VALUES (148, 119, 52, '0', 50, '😁', '2024-12-28', '0', NULL, NULL);
INSERT INTO `community_comment` VALUES (149, 119, 52, '0', 50, '😂', '2024-12-28', '0', NULL, NULL);
INSERT INTO `community_comment` VALUES (150, 125, 50, '0', 52, '😃', '2024-12-28', '0', NULL, NULL);
INSERT INTO `community_comment` VALUES (151, 135, 52, '0', 50, '😁', '2024-12-28', '0', NULL, NULL);
INSERT INTO `community_comment` VALUES (152, 135, 50, '0', 50, '😁', '2024-12-28', '0', NULL, NULL);
INSERT INTO `community_comment` VALUES (153, 139, 50, '0', 51, '你哈', '2024-12-28', '0', NULL, NULL);
INSERT INTO `community_comment` VALUES (154, 139, 51, '0', 51, '😀', '2024-12-28', '0', NULL, NULL);
INSERT INTO `community_comment` VALUES (155, 137, 51, '0', 50, '😊', '2024-12-28', '0', NULL, NULL);

-- ----------------------------
-- Table structure for community_like_record
-- ----------------------------
DROP TABLE IF EXISTS `community_like_record`;
CREATE TABLE `community_like_record`  (
  `Id` int NOT NULL AUTO_INCREMENT,
  `UserId` int NOT NULL COMMENT '用户id',
  `CommunityId` int NOT NULL COMMENT '动态id',
  PRIMARY KEY (`Id`) USING BTREE,
  UNIQUE INDEX `Id`(`Id` ASC) USING BTREE,
  INDEX `CommunityId`(`CommunityId` ASC) USING BTREE,
  INDEX `UserId`(`UserId` ASC) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of community_like_record
-- ----------------------------

-- ----------------------------
-- Table structure for content
-- ----------------------------
DROP TABLE IF EXISTS `content`;
CREATE TABLE `content`  (
  `Id` int NOT NULL AUTO_INCREMENT COMMENT '自增Id',
  `SendId` int NOT NULL COMMENT '发送人Id',
  `ReciverId` int NOT NULL COMMENT '接收人Id',
  `Content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '聊天内容',
  `Type` varchar(2) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '内容类型：0html文本，1图片，2视频，3其他',
  `State` varchar(2) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '是否发送成功：0否，1是',
  `NoCode` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '时间戳',
  `CreateDateUtc` datetime NOT NULL COMMENT '创建时间',
  `Title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '拓展功能字段',
  `Description` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '拓展功能字段',
  `Label` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '拓展功能字段',
  `Thumbnail` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '拓展功能字段',
  `ReadFlag` varchar(2) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '是否阅读：0否，1是',
  `SoundStatus` varchar(2) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT '0' COMMENT '音频播放状态：0未播放，1播放中，2已播放',
  `byType` varchar(2) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '消息类型：0个人消息，1群消息',
  PRIMARY KEY (`Id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1260 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of content
-- ----------------------------
INSERT INTO `content` VALUES (1232, 52, 51, '{\"data\":\"<p>oi,我已经同意你的好友申请。</p>\"}', '0', '1', '1735091919810', '2024-12-25 09:58:42', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1233, 52, 51, '{\"data\":\"<p>a</p>\"}', '0', '1', '1735093179199', '2024-12-25 10:19:39', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1234, 50, 52, '{\"data\":\"<p>oi,我已经同意你的好友申请。</p>\"}', '0', '1', '1735093265860', '2024-12-25 10:21:05', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1235, 50, 52, '{\"data\":\"<p>a</p>\"}', '0', '1', '1735093281232', '2024-12-25 10:21:21', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1236, 52, 51, '{\"data\":\"<p>啊</p>\"}', '0', '1', '1735093351681', '2024-12-25 10:22:31', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1237, 50, 52, '{\"data\":\"<p>aa</p>\"}', '0', '1', '1735093358761', '2024-12-25 10:22:38', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1238, 50, 52, '{\"data\":\"<p>aa</p>\"}', '0', '1', '1735093363891', '2024-12-25 10:22:43', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1239, 50, 52, '{\"data\":\"<p>aa</p>\"}', '0', '1', '1735093366741', '2024-12-25 10:22:46', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1240, 52, 50, '{\"data\":\"<p>啊啊</p>\"}', '0', '1', '1735093376472', '2024-12-25 10:22:56', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1241, 52, 50, '{\"data\":\"<p>啊</p>\"}', '0', '1', '1735093388373', '2024-12-25 10:23:08', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1242, 52, 50, '{\"data\":\"<p>啊</p>\"}', '0', '1', '1735093400542', '2024-12-25 10:23:20', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1243, 52, 50, '{\"data\":\"<p>啊</p>\"}', '0', '1', '1735093404692', '2024-12-25 10:23:24', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1244, 52, 50, '{\"data\":\"<p>啊</p>\"}', '0', '1', '1735093409113', '2024-12-25 10:23:29', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1245, 52, 50, '{\"data\":\"<p>啊</p>\"}', '0', '1', '1735093413202', '2024-12-25 10:23:33', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1246, 52, 50, '{\"data\":\"<p>啊</p>\"}', '0', '1', '1735093418961', '2024-12-25 10:23:38', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1247, 50, 52, '{\"data\":\"<p>😪</p>\"}', '0', '1', '1735093870402', '2024-12-25 10:31:10', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1248, 52, 50, '{\"data\":\"<p>😪</p>\"}', '0', '1', '1735093879061', '2024-12-25 10:31:19', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1249, 50, 52, '{\"data\":\"<p>☺️</p>\"}', '0', '1', '1735316241820', '2024-12-28 00:17:21', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1250, 52, 50, '{\"data\":\"<p>😣</p>\"}', '0', '1', '1735346597891', '2024-12-28 08:43:17', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1251, 52, 50, '{\"data\":\"<p>🤣你好</p>\"}', '0', '1', '1735348857915', '2024-12-28 09:20:57', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1252, 50, 52, '{\"data\":\"<p>你好</p>\"}', '0', '1', '1735348884387', '2024-12-28 09:21:24', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1253, 50, 52, '{\"data\":\"<p>你好</p>\"}', '0', '1', '1735348912609', '2024-12-28 09:21:52', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1254, 52, 50, '{\"data\":\"<p>啊</p>\"}', '0', '1', '1735348919119', '2024-12-28 09:21:59', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1255, 50, 52, '{\"cover\":\"d7b478a0159fbbedca78866f43613b17cover_WeChatSetup.exe.svg\",\"data\":\"e0056e04d131fb1cfb5a762846d9754bWeChatSetup.exe\"}', '3', '1', '1735348931985', '2024-12-28 09:22:14', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1256, 50, 52, '{\"data\":\"6f94a9f4db4e022d1f28c8bcc4b3622dSnipaste_2024-12-10_23-10-38.png\"}', '1', '1', '1735348955807', '2024-12-28 09:22:35', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1257, 50, 52, '{\"cover\":\"f1105c0c2505cf970c8beb465f97ff58cover_2-2024届学生毕业设计成果（学号姓名）-web前端方向模板.doc.svg\",\"data\":\"7ef003a767813bc83f686cd852bb35f22-2024届学生毕业设计成果（学号姓名）-web前端方向模板.doc\"}', '3', '1', '1735348990507', '2024-12-28 09:23:11', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1258, 51, 50, '{\"data\":\"<p>oi,我已经同意你的好友申请。</p>\"}', '0', '1', '1735349201013', '2024-12-28 09:26:40', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1259, 51, 50, '{\"data\":\"<p>oi,我已经同意你的好友申请。</p>\"}', '0', '1', '1735349203911', '2024-12-28 09:26:42', NULL, '', NULL, NULL, '1', '0', NULL);
INSERT INTO `content` VALUES (1260, 51, 50, '{\"data\":\"<p>oi,我已经同意你的好友申请。</p>\"}', '0', '1', '1735349204927', '2024-12-28 09:26:43', NULL, '', NULL, NULL, '1', '0', NULL);

-- ----------------------------
-- Table structure for friend_list
-- ----------------------------
DROP TABLE IF EXISTS `friend_list`;
CREATE TABLE `friend_list`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT '自增id',
  `ById` int NULL DEFAULT NULL COMMENT '所属用户Id',
  `friendId` int NULL DEFAULT NULL COMMENT '好友id',
  `NoCode` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '时间戳',
  `mark` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 104 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of friend_list
-- ----------------------------
INSERT INTO `friend_list` VALUES (95, 52, 51, '2024-12-25- 09:58:42', '');
INSERT INTO `friend_list` VALUES (96, 51, 52, '2024-12-25- 09:58:42', '李文杰');
INSERT INTO `friend_list` VALUES (97, 50, 52, '2024-12-25- 10:21:05', '李文杰');
INSERT INTO `friend_list` VALUES (98, 52, 50, '2024-12-25- 10:21:05', '刘志鹏');
INSERT INTO `friend_list` VALUES (99, 51, 50, '2024-12-28- 09:26:37', '刘志鹏');
INSERT INTO `friend_list` VALUES (100, 50, 51, '2024-12-28- 09:26:37', '吕成');
INSERT INTO `friend_list` VALUES (101, 51, 50, '2024-12-28- 09:26:37', '刘志鹏');
INSERT INTO `friend_list` VALUES (102, 50, 51, '2024-12-28- 09:26:37', '吕成');
INSERT INTO `friend_list` VALUES (103, 51, 50, '2024-12-28- 09:26:42', '刘志鹏');
INSERT INTO `friend_list` VALUES (104, 50, 51, '2024-12-28- 09:26:42', '吕成');

-- ----------------------------
-- Table structure for friend_request
-- ----------------------------
DROP TABLE IF EXISTS `friend_request`;
CREATE TABLE `friend_request`  (
  `Id` int NOT NULL AUTO_INCREMENT COMMENT '自增id',
  `senderId` int NOT NULL COMMENT '发起者id',
  `recipientid` int NOT NULL COMMENT '接收者id',
  `CreateDateUtc` datetime NOT NULL COMMENT '创建时间',
  `content` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '申请内容',
  `mark` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
  `state` varchar(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '0未同意，1同意',
  PRIMARY KEY (`Id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 51 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of friend_request
-- ----------------------------
INSERT INTO `friend_request` VALUES (48, 51, 50, '2024-12-19 21:34:03', '我是吕成', '刘志鹏', '1');
INSERT INTO `friend_request` VALUES (49, 51, 52, '2024-12-25 09:58:33', '我是lc', '李文杰', '1');
INSERT INTO `friend_request` VALUES (50, 52, 50, '2024-12-25 10:20:20', '我是小李', '刘志鹏', '1');
INSERT INTO `friend_request` VALUES (51, 50, 51, '2024-12-28 09:26:21', '我是ater', '吕成', '1');

-- ----------------------------
-- Table structure for group
-- ----------------------------
DROP TABLE IF EXISTS `group`;
CREATE TABLE `group`  (
  `Id` int NOT NULL AUTO_INCREMENT COMMENT '自增id',
  `NickName` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '群名',
  `ById` int NULL DEFAULT NULL COMMENT '创建者id',
  `Avatar` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '群头像',
  `NoCode` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '时间戳',
  PRIMARY KEY (`Id`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of group
-- ----------------------------

-- ----------------------------
-- Table structure for group_request
-- ----------------------------
DROP TABLE IF EXISTS `group_request`;
CREATE TABLE `group_request`  (
  `Id` int NOT NULL AUTO_INCREMENT COMMENT '自增id',
  `requestId` int NOT NULL COMMENT '发起者id',
  `senderId` int NOT NULL COMMENT '群主id',
  `CreateDateUtc` date NOT NULL COMMENT '创建时间',
  PRIMARY KEY (`Id`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of group_request
-- ----------------------------

-- ----------------------------
-- Table structure for group_user
-- ----------------------------
DROP TABLE IF EXISTS `group_user`;
CREATE TABLE `group_user`  (
  `Id` int NOT NULL AUTO_INCREMENT COMMENT '自增id',
  `GroupId` int NULL DEFAULT NULL COMMENT '群id',
  `UserId` int NULL DEFAULT NULL COMMENT '用户id',
  `CreateDateUtc` date NULL DEFAULT NULL COMMENT '创建时间',
  PRIMARY KEY (`Id`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of group_user
-- ----------------------------

-- ----------------------------
-- Table structure for history_session
-- ----------------------------
DROP TABLE IF EXISTS `history_session`;
CREATE TABLE `history_session`  (
  `Id` bigint NOT NULL AUTO_INCREMENT COMMENT 'Id，自增',
  `FormId` bigint NOT NULL COMMENT '来自用户Id',
  `ById` bigint NOT NULL COMMENT '归属用户Id',
  PRIMARY KEY (`Id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 246 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of history_session
-- ----------------------------
INSERT INTO `history_session` VALUES (241, 51, 52);
INSERT INTO `history_session` VALUES (242, 52, 51);
INSERT INTO `history_session` VALUES (243, 52, 50);
INSERT INTO `history_session` VALUES (244, 50, 52);
INSERT INTO `history_session` VALUES (245, 50, 51);
INSERT INTO `history_session` VALUES (246, 51, 50);

-- ----------------------------
-- Table structure for user
-- ----------------------------
DROP TABLE IF EXISTS `user`;
CREATE TABLE `user`  (
  `Id` int NOT NULL AUTO_INCREMENT COMMENT 'Id，自增',
  `Name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '用户名',
  `NickName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '昵称',
  `Password` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '密码',
  `PersonalitySign` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '个性签名',
  `Mobile` varchar(11) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '手机号',
  `OnlineState` varchar(2) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '在线状态',
  `Region` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '地区',
  `Avatar` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '头像',
  `Email` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '邮箱',
  `HistorySessionList` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '历史会话列表',
  `OutTradeNo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'socket.id',
  `NoCode` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '时间戳',
  `forbid` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL DEFAULT '0' COMMENT '是否禁用0不禁用，1禁用',
  PRIMARY KEY (`Id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 53 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of user
-- ----------------------------
INSERT INTO `user` VALUES (50, '刘志鹏', 'ater', '123456', NULL, NULL, '0', '', '83d11108c548252feefeff5056b169aaSnipaste_2024-12-10_23-10-38.png', '2083642787@qq.com', NULL, 'DxXFysP26x2dQndBAABD', '1735349217244', '0');
INSERT INTO `user` VALUES (51, '吕成', 'lc', '123456', '你好啊', NULL, '0', '山西省 阳泉市', 'a38565ea590e0759adcce66f68171f54Snipaste_2024-12-19_21-14-01.png', '1723870397@qq.com', NULL, 'NKW4nXDfy_oEKuTPAABR', '1735349569990', '0');
INSERT INTO `user` VALUES (52, '李文杰', '小李', '123456789', NULL, NULL, '0', '', '8a3ea3a92a39ce0cd1c9812ae8c0af3812ea2e9ade6db04bf4305071ae640b14.jpg', '1810103937@qq.com', NULL, 'Z0r_HgQ_kxJ93kxuAAA9', '1735348798194', '0');
INSERT INTO `user` VALUES (53, 'admin', 'admin', '123456', NULL, NULL, '0', NULL, NULL, 'admin', NULL, NULL, NULL, '0');

-- ----------------------------
-- Procedure structure for deleteFriend
-- ----------------------------
DROP PROCEDURE IF EXISTS `deleteFriend`;
delimiter ;;
CREATE PROCEDURE `deleteFriend`(IN id INT,IN remote_id INT)
BEGIN
#删除聊天记录
DELETE FROM content WHERE (SendId = id AND ReciverId = remote_id) OR (SendId = remote_id AND ReciverId = id);
#删除历史会话记录
DELETE FROM history_session WHERE (FormId=id AND ById=remote_id) OR (FormId=remote_id AND ById=id);
#删除社区中的好友评论
DELETE FROM community_comment WHERE (SendId=id AND ReceiverId=remote_id) OR (SendId=remote_id AND ReceiverId=id);
#删除好友列表
DELETE FROM friend_list WHERE (ById=id AND friendId=remote_id) OR (ById=remote_id AND friendId=id);
END
;;
delimiter ;

SET FOREIGN_KEY_CHECKS = 1;
