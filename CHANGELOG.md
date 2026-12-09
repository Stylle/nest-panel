# Changelog

## 0.3.0

- 推送 `v*` 标签后由 GitHub Actions 自动构建 amd64/arm64 镜像发布到 GHCR，可选同步 Docker Hub。
- 内置默认壁纸，未上传背景时也呈现完整的玻璃效果；上传或通过 API 设置背景后自动替换。
- 站点卡片支持右键菜单：打开、编辑、整理、复制链接与移除；触摸设备长按打开同一菜单。
- 每个网站可添加最多 8 个备用链接，从卡片角落按钮或右键菜单直接打开，主地址不变。
- 玻璃卡片、搜索框和浮层启用背景模糊，卡片悬停轻微上浮；保留玻璃卡片、悬浮图标和横向卡片三种显示形式。
- 根据壁纸亮度、遮罩底色与透明度自动选择浅色或深色文字，浅色主题配深色壁纸或深色主题配浅色壁纸时仍保持可读。

## 0.2.4

- 右上角增加浅色、深色、跟随系统切换，浅色和深色的遮罩强度分别保存。
- 站点样式选项展示真实卡片结构和选中标记。

## 0.2.3

- Docker 发现合并同一容器的重复访问地址，保留不同映射端口。

## 0.2.2

- 修复普通局域网 HTTP 下无法添加网站、新建分组和批量添加容器的问题。

## 0.2.1

- 登录表单新增圆角背景，宽屏主题设置并排展示外观与壁纸。
- 未自定义时，遮罩底色强度默认 30%；保留已保存的强度。

## 0.2.0

- 顶部和左侧分类可搭配玻璃卡片、悬浮图标或横向卡片。新增站点标签大小、行列间距、黑白底色强度与日期时间选项。
- 更新手机分组选择器和后台菜单。添加网址与整理操作放到分组标题旁。
- 支持公开访问时隐藏分组。访客无法读取隐藏分组的专属图标；导入与备份保留隐藏标记。
- 移除 API 背景时同时清除当前壁纸。页脚显示运行版本。

## 0.1.0

- Single-user navigation with optional public read-only access, seven-day persistent sessions, password change and session revocation.
- Independent graphite/ivory/ocean/system palettes, card/grid layouts, original/tiled icons and three density levels.
- Local or API background images, opacity and blur controls; cached API backgrounds keep source URLs out of public responses and ordinary exports.
- Website metadata/icon fetching, editable titles, bundled fallback icons, local per-site image upload, search and drag sorting.
- Sun-Panel v1 JSON preview, ordered groups, one-address migration, merge deduplication and replace confirmation.
- Self-contained Base64 configuration export and encrypted complete backup with atomic cross-instance restoration.
- Optional local Docker discovery with candidate review, editable addresses, group selection and label hints.
- One container, SQLite, non-root application process, bounded image processing, lazy icons and precompressed static assets.
