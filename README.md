<div align="center">

<img src="./site/assets/img/hero.webp" width="880" alt="G15 5511 memory unlock" />

<h1 align="center">G15 5511 · 内存时序解锁记录</h1>

把 Dell G15 5511 里被藏起来的内存时序解出来：**Gear 1 + 18-19-19-38 / tRFC 460**。<br/>
偏移不是试出来的，是从本机 SPI 固件里解析 IFR 读出来的；整个过程可复现、可回退。

[![Site][site-image]][site-url]
[![Toolkit][toolkit-image]][toolkit-url]
[![BIOS][bios-image]][site-url]
[![Timings][timings-image]][site-url]
[![License][license-image]][license-url]

[在线站点][site-url] / [整包下载][toolkit-url] / [降压指南][uv-url] / [GitHub][repo-url]

</div>

---

## 这是什么

不是教程转载，也不是试错记录。

这是一台 Dell G15 5511（i7-11800H + RTX 3060，BIOS 1.45.0）把内存从默认 CL22 改到 Gear 1 + CL18-19-19-38 / tRFC 460 的完整过程记录，包含：

- 从本机 SPI 闪存读出完整固件的方法
- 用 UEFIExtract + IFRExtractor 定位 `SaSetup` 真实 `VarOffset` 的流程
- 写入用的 UEFI Shell 脚本，以及**不依赖这两个工具的整包下载**
- HWiNFO 实测数据与踩坑清单

核心结论：**1.29 与 1.45 的 SaSetup 时序偏移完全一致**。换 BIOS 后「写了没反应」的根因是 Memory profile 未处于 Custom 且没有冷启动重训，不是偏移搬家。

## 成果

| 项目 | 默认 | 现在 |
| :--- | :---: | :---: |
| Gear 模式 | Gear 2 | **Gear 1** |
| tCL / tRCD / tRP / tRAS | 22-22-22-52 | **18-19-19-38** |
| tRC | 74 | **57** |
| tRFC | 560 | **460** |
| Command Rate | 2T | **1T** |
| 内存频率 | DDR4-3200 | DDR4-3200（1596.1MHz） |

`tRC` 自动落到 57（= tRAS 38 + tRP 19），说明参数是被 MRC 真实训练出来的，不是残留缓存。

## 快速开始

只需要一个 U 盘，不需要装任何分析工具：

1. **下载整包** → [g15-toolkit.zip][toolkit-url]（532 KB）
2. **解压到 FAT32 U 盘根目录**，结构如下：

   ```
   U盘\
   ├── EFI\BOOT\BOOTX64.EFI     UEFI Shell 引导
   ├── setup_var.efi
   ├── RU.efi                   备选，图形化编辑
   ├── mem-set.nsh              内存设置
   ├── unlock-uv.nsh            解锁 CPU 降压
   ├── cpu-uv.nsh               硬写电压（兜底）
   └── README.txt               随包说明
   ```

3. **关机 → 插盘 → F12 选 U 盘**，进入 `Shell>`
4. **手动执行**（三个脚本都不会自动运行）：

   ```text
   fs0:
   mem-set.nsh
   ```

5. **冷启动两次**：`reset -s` 关机 → 开机 → 再关机 → 再开机
6. **HWiNFO 核对**：Gear 1 / tCL 18 / tRAS 38 / tRFC 460

> Secure Boot 需关闭，Shell 未签名。写入前建议先把 BIOS Recovery 盘（含 `BIOS_IMG.rcv`）准备好。

## 固件读取与分析

站点第 03、04 章是完整教程，也是整套方法的入口：

**读取**（[#spi](https://qiuyingmu.art/g15/#spi)）—— Rufus 做盘、Live 环境装 flashrom、认芯片、`--ifd` 与整片读取的差别、从 `0x1000000` 切出 16MB BIOS 区、用 NVRAM 卷 GUID 校验切片位置、导出与恢复兜底。

**分析**（[#ifr](https://qiuyingmu.art/g15/#ifr)）—— UEFIExtract 展开压缩节、按 `SaSetup` 的 GUID 定位模块、IFRExtractor 导出 IFR、读 `VarOffset / Size / Min-Max`，以及三个必踩的坑。

命令行版本封装在 `tools/build-ifr.sh`：

```bash
./tools/build-ifr.sh g15_full.rom out/
```

## 关键参数

SaSetup 变量 GUID `72C5E28C-7783-43A1-8767-FAD73FCCAFA4`，Size `0x44C`，VarStoreId `2`。

| 偏移 | 字段 | 字节 | 上限 | 目标 |
| :--- | :--- | :---: | :---: | :---: |
| `0x0E` | Memory Ratio | 1 | `0x54` | `0x18` |
| `0x10` | tCL | 1 | 40 | `0x12` |
| `0x11` | tCWL | 1 | 35 | `0x10` |
| `0x14` | tRAS | 2 | 100 | `0x26` |
| `0x16` | tRCD / tRP | 1 | 63 | `0x13` |
| `0x19` | tRFC | 2 | 1023 | `0x01CC` |

开关项：

| 变量 | 偏移 | 字段 | 值 |
| :--- | :--- | :--- | :--- |
| CpuSetup | `0x135` | OverClocking Feature | `0` → `1` |
| SaSetup | `0x13B` | Memory profile | `0` → `1`（Custom） |
| SaSetup | `0x17D` | SA GV | `0`（关闭） |
| SaSetup | `0x18A` | Gear ratio | `1`（Gear1） |

完整的 CPU / GPU 超频与降压参数见站点「参数」区与 [降压指南][uv-url]。

## 目录结构

```
site/                      静态站点（无构建、无外部依赖）
├── index.html             单页应用，顶栏切换 7 个分组（实测/方法/固件/参数/脚本/降压/注意）
├── cpu-uv.html            旧链接跳转页（内容已并入主页 #why）
├── assets/
│   ├── style.css          单一深色主题，顶部胶囊导航
│   ├── app.js             交互：语言 / 主题 / 滚动显现 / 进度条 / Tab / 复制 / 计算器
│   ├── i18n.js            中英文词典（184 条，两页共用）
│   ├── img/               ROG 风格配图（AI 生成，webp）
│   └── fonts/             自托管 Inter / Inter Tight / JetBrains Mono 子集
└── downloads/
    ├── g15-toolkit.zip    整包：Shell + setup_var + RU + 三个脚本 + README
    ├── mem-set.nsh
    ├── unlock-uv.nsh
    └── cpu-uv.nsh

tools/
├── deploy.sh              上传 site/ 到自建服务器
├── build-ifr.sh           从 SPI dump 一路走到 IFR 文本
└── publish.sh             一键建仓推送（需 GitHub CLI）
```

## 本地预览

```bash
python3 -m http.server 8791 -d site
# http://127.0.0.1:8791/
```

站点是纯静态文件，`site/` 整个目录丢到任意静态托管即可运行。字体已自托管，不依赖任何 CDN。

## 二次开发

| 想加什么 | 改哪里 |
| :--- | :--- |
| 新文案 / 翻译 | `site/assets/i18n.js` 加 key，HTML 用 `data-i18n="key"` |
| 新章节 | 在 `index.html` 加 `<section id="x">`，导航加 `data-nav="x"` |
| 新脚本下载 | 文件丢 `site/downloads/`，页面加一张 `.card.dl` |
| 新交互 | `site/assets/app.js` 末尾追加，用 `if (!el)` 保证只在对应页生效 |
| 换主题色 | `assets/style.css` 顶部 `:root` 的 `--accent` / `--grad` |
| 换机型 | 新建 `site/<model>/index.html`，复用同一套 assets |

设计令牌集中在 `:root`：`--radius`、`--shadow`、`--grad`、`--display`、`--mono`，改一处全站生效。暗色主题是 `html[data-theme="dark"]` 的变量覆盖，无需第二套样式表。

## 兼容性

| 项目 | 状态 |
| :--- | :--- |
| BIOS 1.45.0 | 已验证（偏移表来源） |
| BIOS 1.29 | 偏移一致，已验证 |
| 其他 BIOS 版本 | 未验证，需重新 dump 并解析 IFR |
| 浏览器 | 现代浏览器（Chrome / Edge / Firefox / Safari） |

BIOS 大版本升级后如果写入无效，不要盲试——按 `tools/build-ifr.sh` 重新做一遍 dump 与解析，偏移会重新算出来。

## 不包含的内容

以下内容**不在**本仓库，也不会公开：

- 本机 SPI 固件 dump（含 NVRAM 变量与设备指纹）
- Dell 官方 BIOS 更新包（版权物）
- 第三方撰写的教程原文

站内配图为 AI 生成，不含任何 ROG 官方素材。

## 免责声明

修改 NVRAM 里的隐藏变量存在风险。写错电压或时序可能导致无法开机，需要走 BIOS Recovery 恢复。

所有操作请自行评估，并提前准备 Recovery U 盘。作者不对任何硬件损坏负责。

## License

[MIT][license-url]

[site-url]: https://qiuyingmu.art/g15/
[uv-url]: https://qiuyingmu.art/g15/#why
[toolkit-url]: https://qiuyingmu.art/g15/downloads/g15-toolkit.zip
[repo-url]: https://github.com/qiuyingmu/g15-unlock-log
[license-url]: https://opensource.org/license/mit/

[site-image]: https://img.shields.io/badge/site-online-16a36a?style=flat-square
[toolkit-image]: https://img.shields.io/badge/toolkit-532%20KB-d81e46?style=flat-square
[bios-image]: https://img.shields.io/badge/BIOS-1.45.0-ff2e5b?style=flat-square
[timings-image]: https://img.shields.io/badge/DDR4--3200-CL18--19--19--38-ff8a3d?style=flat-square
[license-image]: https://img.shields.io/badge/license-MIT-0d0e14?style=flat-square
