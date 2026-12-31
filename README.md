<p align="center"><img src="assets/heybox-helper-mascot.svg" alt="黑盒助手" width="96"></p>

<h1 align="center">黑盒助手 0.14.0</h1>

<p align="center">用瀑布流逛小黑盒，用双栏读帖子和评论。</p>
<p align="center">Chrome · Edge · Manifest V3 · MIT</p>
<p align="center">
  <a href="https://github.com/zianyx6/heybox-helper/releases/download/v0.14.0/heybox-helper-0.14.0.zip"><strong>下载 0.14.0 安装包</strong></a> ·
  <a href="https://github.com/zianyx6/heybox-helper/releases/tag/v0.14.0">本次更新</a> ·
  <a href="CHANGELOG.md">版本记录</a> ·
  <a href="PRIVACY.md">隐私说明</a> ·
  <a href="https://github.com/zianyx6/heybox-helper/issues">反馈问题</a>
</p>

[![小红书风格的社区首页，宽屏显示五列卡片，左侧可切换社区、关注与消息](docs/screenshots/home.jpg)](docs/screenshots/home.jpg)

**想用上图的布局？** 安装后打开[小黑盒社区](https://www.xiaoheihe.cn/app/bbs/home)，点顶栏齿轮，选择「小红书风格」。首次安装默认显示「经典列表」。随时可以切回，刷新后保留选择。

## 安装与更新

1. [下载 heybox-helper-0.14.0.zip](https://github.com/zianyx6/heybox-helper/releases/download/v0.14.0/heybox-helper-0.14.0.zip)，解压到准备长期保留的位置。也可以从[仓库下载同一份安装包](https://github.com/zianyx6/heybox-helper/raw/refs/heads/main/downloads/heybox-helper-0.14.0.zip)。
2. 在地址栏打开 `chrome://extensions` 或 `edge://extensions`，开启开发者模式，选择「加载已解压的扩展程序」。
3. 选中解压后包含 `manifest.json` 的 `heybox-helper` 文件夹。打开或刷新小黑盒网页即可使用。

**从旧版升级**　将解压后的文件覆盖到原扩展目录，在扩展管理页点「重新加载」，再刷新小黑盒标签页。保留原目录和已安装的扩展。手动安装的版本需要手动更新。

**换设备前**　在新版中可从齿轮面板底部进入「备份与诊断」，导出外观、阅读、社区设置、本地背景和隐藏列表。导入前请核对预览，恢复会替换当前设置。备份含图片和隐藏的帖子编号，请妥善保管。

## 这一版有什么变化

- **从首页逛到具体社区**　首页、关注动态、具体社区和个人主页的帖子列表共用布局选择。卡片随窗口宽度自动分列，纯文字帖也有标题卡。进入社区后仍能返回、切换分类和调整排序。
- **读完回到原处**　开启社区工作区后，点帖子可以在当前页并排看正文和评论，两栏独立滚动。消息中心也可以用小卡打开。点右上角关闭或按 Esc 返回原位置。
- **把空间留给内容**　消息入口随窗口宽度在侧栏和顶栏间移动。浅色发布键和回顶按钮留在顶栏，打开弹窗或编辑时回顶按钮会隐藏。
- **一个面板管外观**　网页齿轮和浏览器工具栏图标打开同一个设置面板。五套预设配色、自定义颜色、圆角、间距、字号和行距都可以在这里调整。备份页跟随当前主题。

## 界面预览

点击图片可查看原图。截图来自未登录的公开页面，帖子、评分和价格仅用于展示截图时的界面。

| 经典列表 | 游戏社区 |
| --- | --- |
| [![经典列表中显示帖子摘要、多张配图和左侧快捷社区](docs/screenshots/classic.jpg)](docs/screenshots/classic.jpg) | [![千恋万花社区中的三列瀑布流、分类与智能排序](docs/screenshots/community.jpg)](docs/screenshots/community.jpg) |
| 和上方首页是同一组帖子，适合先看摘要和多张配图。 | 三列展示封面，返回、分类和排序集中在上方。 |

### 游戏详情

<p align="center">
  <a href="docs/screenshots/game.jpg"><img src="docs/screenshots/game.jpg" alt="千恋万花游戏详情，宽屏并排显示视频、价格和游戏数据" width="71%"></a>
  <a href="docs/screenshots/game-compact.jpg"><img src="docs/screenshots/game-compact.jpg" alt="窄屏游戏详情，视频、价格和游戏数据上下排列" width="26%"></a>
</p>

宽屏并排看视频和游戏数据，缩窄窗口后自动改为上下排列。价格与操作区随内容滚动，阅读简介时不会挡住文字。

### 外观与阅读设置

[![切换到樱花粉主题后的统一设置面板，包含两种布局、阅读优化和社区工作区](docs/screenshots/settings.jpg)](docs/screenshots/settings.jpg)

## 常用操作

| 想做什么 | 怎么操作 |
| --- | --- |
| 查找社区 | 在「搜索社区」中输入名字，按回车搜索站点目录。 |
| 查看关注动态 | 登录后点「关注」。按批次加载关注用户的近期内容，可能与官方时间线不同。 |
| 单独打开帖子或消息 | 在小卡右上角点新标签页图标，或按住 Ctrl 点击消息入口。 |
| 隐藏帖子 | 在支持的帖子上点三点菜单，选择「不感兴趣」。仅在本机隐藏，可立即撤销或在设置里恢复。 |
| 设置本地背景 | 选择「经典列表」，从设置导入 JPG、PNG 或 WebP 图片。图片保存在当前浏览器中。 |

## 权限与隐私

黑盒助手是社区维护的非官方扩展，与小黑盒及其运营方没有隶属或授权关系。登录、验证、付费和消息状态由原站处理。

- 常规功能使用扩展本地存储，仅在 `https://www.xiaoheihe.cn` 和 `https://xiaoheihe.cn` 运行。
- 登录诊断默认关闭。只有主动开启并单独授权后才会记录登录标记的属性变化。诊断报告不含 Cookie 值。详情见[隐私说明](PRIVACY.md)。
- 本项目以开发者模式安装。页面依赖小黑盒现有组件和数据接口，站点改版后可能需要适配。遇到异常时可以先停用扩展并刷新页面。

## 反馈与许可

遇到问题可[提交 Issue](https://github.com/zianyx6/heybox-helper/issues) 或发邮件到 [3483911866@qq.com](mailto:3483911866@qq.com)。请注明浏览器版本、页面、布局和复现步骤，遮挡个人信息，切勿附上密码、Cookie 或备份文件。

[使用与检查](测试说明.txt) · [历史更新与验证范围](CHANGELOG.md) · [MIT 许可](LICENSE)

本扩展独立编写。开发中参考过 [Sakura520222/xhh-workshop](https://github.com/Sakura520222/xhh-workshop) 的项目资料，但没有复制或打包其源码和资源。该仓库的 GPL-3.0 许可证不适用于本项目。本仓库原创代码与文档按根目录 LICENSE 中的 MIT 许可证发布。小黑盒的名称、标识、网站内容和第三方素材不在此许可证授权范围内。截图中的帖子、游戏素材与商标归各自权利人所有。
