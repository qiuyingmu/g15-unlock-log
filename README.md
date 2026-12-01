# G15 5511 · 内存时序解锁记录

> 在线：**https://qiuyingmu.art/g15/**
> 机型：DELL G15 5511 · i7-11800H + RTX 3060 · BIOS 1.45.0
> 结果：Gear 1 + `18-19-19-38` / tRFC 460，HWiNFO 实测通过（2026-11-30）

---

## 这是什么

不是教程转载，也不是试错记录。这份仓库记录的是**从本机 SPI 固件里解析出真实 VarOffset** 的完整过程：

1. `flashrom` 只读整片 SPI（32MB）
2. 切出 16MB BIOS 区，`UEFIExtract` 完整展开（含压缩节）
3. 从 Setup 模块的 PE32 节导出 IFR，读出每个选项的 `VarOffset / Size / Min-Max`
4. `setup_var.efi` 按偏移写入，两次冷启动让 MRC 重训

关键结论：**1.29 与 1.45 的 SaSetup 时序偏移完全一致**，换 BIOS 后"写了没反应"的根因是 Memory profile 未处于 Custom，且没有冷启动重训 —— 不是偏移搬家。

## 目录

```
site/                      静态站点（无构建、无外部依赖）
├── index.html             主页：实测 / 方法 / 参数 / 脚本 / 注意
├── cpu-uv.html            CPU 降压专题：解锁、ThrottleStop、mV 换算器
├── assets/
│   ├── style.css          浅色优先主题（可切暗色），克制配色
│   ├── app.js             交互：语言 / 主题 / 滚动显现 / 进度条 / Tab / 复制 / 计算器
│   ├── i18n.js            中英文词典（184 条，两页共用）
│   └── img/               ROG 风格配图（AI 生成，webp）
└── downloads/
    ├── g15-toolkit.zip    整包：Shell 引导 + setup_var + RU.efi + 三个脚本 + README
    ├── mem-set.nsh        内存设置（Gear 1 + CL18-19-19-38 + tRFC460）
    ├── unlock-uv.nsh      解锁降压（CFG Lock / OC Lock / 性能菜单）
    └── cpu-uv.nsh         硬写电压（UVP 拦路时的兜底）

tools/
├── deploy.sh              上传 site/ 到自建服务器
├── build-ifr.sh           从 SPI dump 一路走到 IFR 文本
└── publish.sh             一键建仓推送（需 GitHub CLI）
```

配图为 AI 生成，不含任何 ROG 官方素材，仅作视觉装饰。

## 本地预览

```bash
python3 -m http.server 8791 -d site
# 打开 http://127.0.0.1:8791/
```

## 怎么扩展

| 想加什么 | 改哪里 |
|---|---|
| 新文案 / 翻译 | `site/assets/i18n.js` 加 key，HTML 用 `data-i18n="key"` |
| 新页面 | 复制 `site/cpu-uv.html` 作模板，复用 `assets/style.css` 与同一套 i18n |
| 新脚本下载 | 文件丢 `site/downloads/`，`index.html` 里加一张 `.card.dl` |
| 新交互 | `site/assets/app.js` 末尾追加，用 `if (!el) return` 保证只在对应页生效 |
| 新配色 | `site/assets/style.css` 顶部 `:root` 变量 |
| 新机型 | 新建 `site/<model>/index.html`，复用同一套 assets |

语言切换用 `localStorage` 记住选择；`data-lang` 挂在 `<html>` 上，可用于语言相关的样式微调。

## 部署

```bash
KEY=~/.ssh/your_key.pem ./tools/deploy.sh
# 或
HOST=root@1.2.3.4 DEST=/var/www/site/g15 KEY=~/.ssh/id_ed25519 ./tools/deploy.sh
```

目标目录会被整体替换，站点是纯静态、无状态，可以随时回滚到上一个 commit 重新部署。

## 不包含的内容

以下内容**不在**本仓库，也不会公开：

- 本机 SPI 固件 dump（含 NVRAM 变量与设备指纹）
- Dell 官方 BIOS 更新包（版权物）
- 第三方撰写的教程原文

## 免责

修改 NVRAM 里的隐藏变量存在风险。写错电压或时序可能导致无法开机，需要走 BIOS Recovery 恢复。所有操作请自行评估，并提前准备 Recovery U 盘。

## License

代码与文档：MIT。文中涉及的固件参数来自设备所有者自己的硬件，仅供参考。
