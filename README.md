# 个人作品集

基于 PRD 与技术文档，使用 **React + TypeScript + Tailwind CSS** 开发的个人作品集网站。

## 功能

- **首页**：大标题、简介、头像
- **关于我**：详细介绍、技能列表
- **项目展示**：项目卡片（名称、截图、描述、技术栈、链接），图片懒加载
- **联系方式**：邮箱、GitHub、社交媒体链接

## 设计

- 深色主题（背景 `#0a0a0a`，文字 `#ffffff`）
- 渐变色强调（如 cyan → violet）
- 滚动进入视口时的淡入动画
- 移动端适配（响应式布局 + 导航折叠）

## 开发

```bash
# 安装依赖
npm install

# 本地开发
npm run dev

# 构建
npm run build
```

## 自定义

- 修改 `src/data/projects.ts` 编辑项目列表
- 修改 `src/data/skills.ts` 编辑技能列表
- 在 `Hero`、`About`、`Contact` 中替换为你的头像、简介与链接
