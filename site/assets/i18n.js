/* Bilingual dictionary — zh is default, en is the mirror.
   Add a key here, then reference it with data-i18n / data-i18n-html. */
const I18N = {
  zh: {
    /* nav */
    "nav.result": "实测",
    "nav.method": "方法",
    "nav.params": "参数",
    "nav.scripts": "脚本",
    "nav.uv": "降压",
    "nav.notes": "注意",

    /* hero */
    "hero.eyebrow": "解锁记录 · DELL G15 5511",
    "hero.t1": "把藏在固件里的",
    "hero.t2": "内存时序",
    "hero.t3": "改回来",
    "hero.desc":
      "从本机 SPI 闪存读出完整固件，解析 SaSetup 的真实偏移，再用 setup_var 写入 Gear 1 与 18-19-19-38 / tRFC 460。全程只读优先、可回滚、可复现。",
    "hero.meta1": "i7-11800H + RTX 3060",
    "hero.meta2": "BIOS 1.45.0",
    "hero.meta3": "验证通过 · 2026-11-30",
    "hero.cta1": "查看实测结果",
    "hero.cta2": "下载脚本",

    "stat.1k": "SaSetup 变量长度",
    "stat.2k": "最终时序",
    "stat.3k": "tRFC（JEDEC 为 560）",
    "stat.4k": "冷启动次数",

    /* result */
    "result.eyebrow": "01 / 实测",
    "result.title": "HWiNFO 读数已对齐目标",
    "result.desc":
      "写入后连续两次冷启动，使 MRC 重新训练内存。以下为训练完成后的实际读数，而非写入值。",

    "th.item": "项目",
    "th.target": "目标",
    "th.actual": "实测",
    "th.state": "状态",

    "r.gear": "Gear 模式",
    "r.cl": "tCL · 首命令延迟",
    "r.rcd": "tRCD · 行地址到列地址",
    "r.rp": "tRP · 预充电",
    "r.ras": "tRAS · 行激活到预充电",
    "r.rc": "tRC · 行周期",
    "r.rfc": "tRFC · 刷新周期",
    "r.cr": "Command Rate",
    "r.freq": "内存频率",

    "v.1": "Gear 1",

    "result.note":
      "tRC 自动落到 57（= tRAS 38 + tRP 19），说明这组参数是被 MRC 真实训练出来的，而不是残留缓存。",

    /* method */
    "method.eyebrow": "02 / 方法",
    "method.title": "四步走完，不需要试错",
    "method.desc":
      "关键是「拿到本机固件」而不仅仅是更新包 —— Dell 的更新 exe 里不含 DXE 卷，Setup 只存在于机器的闪存上。",
    "s1.t": "读出固件",
    "s1.d":
      "Ubuntu Live 下用 flashrom 只读整个 SPI。命令里没有 -w，物理上不会写入任何东西。",
    "s2.t": "展开镜像",
    "s2.d":
      "UEFIExtract 完整展开 16MB BIOS 区，压缩节会被自动解压，这才是能搜到 Setup 的形态。",
    "s3.t": "导出 IFR",
    "s3.d":
      "从 Setup 模块的 PE32 节里用 IFRExtractor-RS 转成文本，每个选项的 VarOffset / Size / Min-Max 都在里面。",
    "s4.t": "写入并冷启动",
    "s4.d":
      "setup_var 按「变量名:偏移=值」写入，比盲改字节安全；写完全关机再开机两次，让 MRC 重训。",

    /* params */
    "params.eyebrow": "03 / 参数",
    "params.title": "偏移表与取值范围",
    "params.desc":
      "全部字段来自本机固件的 IFR 文本。SaSetup 的 GUID 为 72C5E28C-7783-43A1-8767-FAD73FCCAFA4，Size 0x44C。",
    "tab.mem": "内存时序 · SaSetup",
    "tab.cpu": "超频与降压 · CpuSetup",

    "p.offset": "偏移",
    "p.field": "字段",
    "p.size": "字节",
    "p.max": "上限",
    "p.value": "目标值",
    "p.note": "说明",

    "f.ratio": "内存倍频（× 133MHz ≈ 3200）",
    "f.cl": "首命令延迟 tCL",
    "f.cwl": "写延迟 tCWL",
    "f.faw": "四激活窗口 tFAW",
    "f.ras": "行激活时间 tRAS",
    "f.rcd": "行地址 / 预充电共用",
    "f.refi": "刷新间隔 tREFI",
    "f.rfc": "刷新周期 tRFC（16 位小端）",
    "f.rrd": "行到行延迟 tRRD",
    "f.rtp": "读到预充电 tRTP",
    "f.wr": "写恢复 tWR",
    "f.wtr": "写到读 tWTR",
    "f.nmode": "命令模式 NMode",

    "c.135": "性能菜单总开关",
    "c.43": "解锁 MSR 0xE2，软件调压前提",
    "c.df": "解锁 FLEX_RATIO，解除电压锁定",
    "c.137": "核心倍频上限（非 K 型号无效）",
    "c.13b": "核心电压偏移，单位 mV",
    "c.13d": "偏移方向：0 = 加，1 = 减",
    "c.1ec": "核显频率，步进 50MHz",
    "c.1e6": "非核心电压偏移",

    "params.note":
      "0x03–0x04 是 16 位的内存电压（单位 mV，0x04B0 = 1200mV）。单写 0x03 = 0xB0 会得到 176mV 这个非法值，所以固件直接拒绝 —— 这就是当年「只有它改不动」的原因。",

    /* scripts */
    "scripts.eyebrow": "04 / 脚本",
    "scripts.title": "三个脚本，各自独立",
    "scripts.desc":
      "全部为手动触发，插盘开机不会自动执行任何写入。放进工具盘根目录即可。",
    "dl.download": "下载",
    "sc.1.t": "内存设置",
    "sc.1.d": "Gear 1 与 18-19-19-38 / tRFC 460 的完整写入序列，含读回校验。",
    "sc.2.t": "解锁降压",
    "sc.2.d": "一次性打开 CFG Lock、Overclocking Lock 与性能菜单，供 ThrottleStop 调节。",
    "sc.3.t": "硬写电压",
    "sc.3.d": "微码 Undervolt Protection 拦路时的兜底方案，直接写电压偏移字段。",

    /* notes */
    "notes.eyebrow": "09 / 注意",
    "notes.title": "踩过的坑",
    "notes.desc": "这几条能省掉一整晚的无效尝试。",
    "n1.t": "更新包里没有 Setup",
    "n1.d": "从 Dell 更新 exe 解出的 17MB 镜像里，DXE driver 数量为 0 —— Setup 只在机器的闪存上。",
    "n2.t": "32MB 整片要切片",
    "n2.d": "flashrom 认不出 Dell 的描述符时会退化成整片读取，BIOS 区从 0x1000000 开始，共 16MB。",
    "n3.t": "明文搜不到任何字符串",
    "n3.d": "Setup 是压缩存放的，tCL / Gear 这类词在原始镜像里零命中，必须先解压再导 IFR。",
    "n4.t": "单字节写多字节字段",
    "n4.d": "0x03 属于 16 位电压字段，单独写低字节会得到非法值，被固件拒绝。",
    "n5.t": "Shell 脚本里的等号",
    "n5.d": "echo === 会被 UEFI Shell 当成参数解析并报错，分隔线改用 # 号。",
    "n6.t": "startup.nsh 只认根目录",
    "n6.d": "放在 EFI\\BOOT\\ 里不会自动执行，且脚本内的程序路径也会失效。",

    /* compliance */
    "cf.title": "关于发布范围",
    "cf.p1": "本站只发布方法、偏移表与自写脚本。以下内容不公开，也不会公开：",
    "cf.li1": "本机 SPI 固件 dump（含 NVRAM 变量与设备指纹）",
    "cf.li2": "Dell 官方 BIOS 更新包（版权物）",
    "cf.li3": "第三方撰写的教程原文",
    "cf.p2":
      "写错电压或时序可能导致无法开机。所有操作请自行评估风险，并准备 BIOS Recovery U 盘。",

    /* footer */
    "foot.left": "G15 5511 · 解锁记录",
    "foot.right": "静态站点 · 无外部依赖 · 无追踪",

    /* ---- cpu undervolt page ---- */
    "cu.more": "完整降压指南",
    "cu.nav1": "原理",
    "cu.nav2": "解锁",
    "cu.nav3": "调压",
    "cu.nav4": "判定",

    "cu.eyebrow": "降压指南 · i7-11800H",
    "cu.t1": "同样的频率，",
    "cu.t2": "更低的电压",
    "cu.desc":
      "BIOS 只负责解锁，真正的电压在 Windows 里用 ThrottleStop 调。改错了点一下 Apply 就能回退，不用再回 Shell 重来一遍。",
    "cu.meta1": "CpuSetup · VarStoreId 3",
    "cu.meta2": "有效范围 ±500 mV",
    "cu.meta3": "起始 −50 mV",
    "cu.cta1": "直接看调压",
    "cu.cta2": "下载工具包",

    "cu.why.eyebrow": "05 / 原理",
    "cu.why.title": "降压不等于降频",
    "cu.why.desc": "功耗大致按 P ≈ C × V² × f 变化。电压降 10%，动态功耗降约 19%；而频率没动，所以性能也没动。",
    "cu.c1.t": "温度",
    "cu.c1.d": "高负载下常见下降 8~12°C。11800H 在 G15 上满载很容易摸到 90°C，这一项最直观。",
    "cu.c2.t": "持续频率",
    "cu.c2.d": "同样的功耗墙里省出来的电，可以换 100~200MHz 的持续频率——这是降压唯一「提性能」的地方。",
    "cu.c3.t": "噪音与续航",
    "cu.c3.d": "发热少了风扇转速自然下来；轻载场景省 2~5W，实测续航能多 10~20%。",

    "cu.ul.eyebrow": "06 / 解锁",
    "cu.ul.title": "三个开关，一次性打开",
    "cu.ul.desc": "只解 CFG Lock 是不够的。11 代还有一道 Overclocking Lock，它挡着 FLEX_RATIO，电压 MSR 照样写不进去。",
    "cu.th.change": "默认 → 目标",
    "cu.back": "返回全部脚本",

    "cu.tn.eyebrow": "07 / 调压",
    "cu.tn.title": "ThrottleStop 四步",
    "cu.tn.desc": "软件调的好处是即时生效、即时回退。先在这里找到稳定点，再考虑要不要写进 BIOS 固化。",
    "cu.s1.t": "以管理员身份运行，打开 FIVR",
    "cu.s1.d": "解压到固定目录，不要放临时文件夹——它要在开机自启时被任务计划程序调用。",
    "cu.s2.t": "勾选 Unlock Adjustable Voltage",
    "cu.s2.d": "不勾这一项，下面的偏移滑块是灰的。这一步能点动，说明前面三个开关都解开了。",
    "cu.s3.t": "Core 与 Cache 同时设 −50 mV",
    "cu.s3.d": "两项必须相等，Cache 不能比 Core 更负。只改 Core 不改 Cache，多数时候不生效。",
    "cu.s4.t": "Apply，然后盯住 Offset 数值",
    "cu.s4.d": "显示 −50.0 且不反弹即为生效。跑一轮 Cinebench R23 十轮循环，稳就往下加一档。",

    "cu.calc.label": "换算 / 直接写寄存器时用",
    "cu.calc.hint": "0 表示关闭降压。硬写只在 ThrottleStop 被 Undervolt Protection 拦住时才用。",

    "cu.vf.eyebrow": "08 / 判定",
    "cu.vf.title": "三种现象，三种结论",
    "cu.vf.desc": "Apply 之后先别急着跑测试，看一眼数值就知道有没有真的吃进去。",
    "cu.vf.h1": "现象",
    "cu.vf.h2": "含义",
    "cu.vf.h3": "下一步",
    "cu.v1.a": "Offset 显示 −50 并保持",
    "cu.v1.b": "已生效",
    "cu.v1.c": "跑 R23 十轮，稳则加 20mV",
    "cu.v2.a": "Apply 后立刻回 0",
    "cu.v2.b": "被锁挡回",
    "cu.v2.c": "回 Shell 检查三个开关是否都为 0/0/1",
    "cu.v3.a": "数值保持但 VID 没变",
    "cu.v3.b": "微码 UVP 拦截",
    "cu.v3.c": "改用上方计算器硬写 0x13B",

    "cu.risk.title": "风险与回退",
    "cu.risk.1": "WHEA_UNCORRECTABLE_ERROR（0x124）或游戏闪退：电压过低，退回 10~20mV",
    "cu.risk.2": "开不了机：插带 BIOS_IMG.rcv 的 U 盘，关机状态按住 Ctrl+Esc 再插电源",
    "cu.risk.3": "回退：CpuSetup 0x13B 改成 0x0 即等效关闭",
    "cu.next.title": "下一步",
    "cu.next.1": "用任务计划程序让 ThrottleStop 以最高权限开机自启，否则重启即失效",
    "cu.next.2": "TPL 窗口能读到 Dell 实际给的 PL1 / PL2，可作为要不要抬功耗墙的依据",
    "cu.next.3": "11800H 个体差异大，多数落在 −80 ~ −120mV，没有通用最优值",
    "cu.foot": "← 返回内存时序",

    /* ---- toolkit / figures ---- */
    "fig.home": "视觉配图 · AI 生成",
    "fig.cpu": "视觉配图 · AI 生成",
    "pack.title": "完整工具盘，一次拿走",
    "pack.desc": "含 UEFI Shell 引导、setup_var、RU.efi 与三个脚本。解压到 FAT32 U 盘根目录即可用，不用再逐个下载。",
    "pack.btn": "下载打包文件",

    "hx.k": "实测时序",
    "hx.k2": "硬件",
    "hx.foot": "HWiNFO 读数 · 2026-11-30",
    "cx.foot": "三项全绿之后，FIVR 里的电压滑块才会解锁"
  },

  en: {
    "nav.result": "Results",
    "nav.method": "Method",
    "nav.params": "Registers",
    "nav.scripts": "Scripts",
    "nav.uv": "Undervolt",
    "nav.notes": "Caveats",

    "hero.eyebrow": "UNLOCK LOG · DELL G15 5511",
    "hero.t1": "Bring the hidden",
    "hero.t2": "memory timings",
    "hero.t3": "back",
    "hero.desc":
      "Dumped the full SPI flash, resolved the real SaSetup offsets from the firmware IFR, then wrote Gear 1 with 18-19-19-38 / tRFC 460. Read-only first, reversible, reproducible.",
    "hero.meta1": "i7-11800H + RTX 3060",
    "hero.meta2": "BIOS 1.45.0",
    "hero.meta3": "Verified · 2026-11-30",
    "hero.cta1": "See the results",
    "hero.cta2": "Download scripts",

    "stat.1k": "SaSetup var size",
    "stat.2k": "Final timings",
    "stat.3k": "tRFC (JEDEC is 560)",
    "stat.4k": "Cold boots",

    "result.eyebrow": "01 / RESULTS",
    "result.title": "HWiNFO matches the target",
    "result.desc":
      "Two cold boots after writing, so the MRC retrains memory. Everything below is measured after training, not the values we wrote.",

    "th.item": "Item",
    "th.target": "Target",
    "th.actual": "Measured",
    "th.state": "State",

    "r.gear": "Gear mode",
    "r.cl": "tCL · CAS latency",
    "r.rcd": "tRCD · RAS to CAS",
    "r.rp": "tRP · Row precharge",
    "r.ras": "tRAS · Active to precharge",
    "r.rc": "tRC · Row cycle",
    "r.rfc": "tRFC · Refresh cycle",
    "r.cr": "Command rate",
    "r.freq": "Memory clock",

    "v.1": "Gear 1",

    "result.note":
      "tRC settled at 57 (= tRAS 38 + tRP 19), which proves the timings were actually trained by the MRC rather than read from a stale cache.",

    "method.eyebrow": "02 / METHOD",
    "method.title": "Four steps, no guessing",
    "method.desc":
      "The key is getting the firmware from the machine itself — Dell's update exe does not contain the DXE volume, so Setup lives only on the flash chip.",
    "s1.t": "Read the flash",
    "s1.d":
      "flashrom on an Ubuntu live session, read-only. There is no -w in the command, so nothing can be written.",
    "s2.t": "Extract the image",
    "s2.d":
      "UEFIExtract unpacks the 16MB BIOS region, decompressing sections — that is the only form where Setup is searchable.",
    "s3.t": "Export the IFR",
    "s3.d":
      "IFRExtractor-RS turns the Setup module's PE32 section into text: every option's VarOffset, Size and Min-Max.",
    "s4.t": "Write and cold boot",
    "s4.d":
      "setup_var writes by name and offset, safer than poking bytes. Then power off and boot twice so the MRC retrains.",

    "params.eyebrow": "03 / REGISTERS",
    "params.title": "Offsets and ranges",
    "params.desc":
      "Every field comes from this machine's own IFR. SaSetup GUID is 72C5E28C-7783-43A1-8767-FAD73FCCAFA4, size 0x44C.",
    "tab.mem": "Memory timings · SaSetup",
    "tab.cpu": "OC & undervolt · CpuSetup",

    "p.offset": "Offset",
    "p.field": "Field",
    "p.size": "Bytes",
    "p.max": "Max",
    "p.value": "Target",
    "p.note": "Note",

    "f.ratio": "Memory ratio (× 133MHz ≈ 3200)",
    "f.cl": "CAS latency tCL",
    "f.cwl": "CAS write latency tCWL",
    "f.faw": "Four activate window tFAW",
    "f.ras": "Active to precharge tRAS",
    "f.rcd": "RAS to CAS / precharge, shared",
    "f.refi": "Refresh interval tREFI",
    "f.rfc": "Refresh cycle tRFC (16-bit LE)",
    "f.rrd": "Row to row tRRD",
    "f.rtp": "Read to precharge tRTP",
    "f.wr": "Write recovery tWR",
    "f.wtr": "Write to read tWTR",
    "f.nmode": "Command mode NMode",

    "c.135": "Master switch for the performance menu",
    "c.43": "Unlocks MSR 0xE2, required for software voltage control",
    "c.df": "Unlocks FLEX_RATIO, removes the voltage ratelock",
    "c.137": "Core ratio ceiling (no effect on non-K parts)",
    "c.13b": "Core voltage offset in mV",
    "c.13d": "Direction: 0 = add, 1 = subtract",
    "c.1ec": "iGPU frequency, 50MHz steps",
    "c.1e6": "Uncore voltage offset",

    "params.note":
      "0x03–0x04 is a 16-bit memory voltage in mV (0x04B0 = 1200mV). Writing only 0x03 = 0xB0 yields 176mV, an illegal value the firmware rejects — that is why this single byte seemed unchangeable.",

    "scripts.eyebrow": "04 / SCRIPTS",
    "scripts.title": "Three scripts, kept apart",
    "scripts.desc":
      "All manual. Booting from the USB will not write anything by itself. Drop them in the root of the tool drive.",
    "dl.download": "Download",
    "sc.1.t": "Memory profile",
    "sc.1.d": "Full write sequence for Gear 1 and 18-19-19-38 / tRFC 460, with read-back verification.",
    "sc.2.t": "Unlock undervolt",
    "sc.2.d": "One-shot open of CFG Lock, Overclocking Lock and the performance menu for ThrottleStop.",
    "sc.3.t": "Hard voltage write",
    "sc.3.d": "Fallback when the microcode's Undervolt Protection blocks the MSR path.",

    "notes.eyebrow": "09 / CAVEATS",
    "notes.title": "What actually bit us",
    "notes.desc": "These six save an entire evening of dead ends.",
    "n1.t": "The update package has no Setup",
    "n1.d": "The 17MB image inside Dell's exe contains zero DXE drivers — Setup exists only on the flash chip.",
    "n2.t": "Slice the 32MB dump",
    "n2.d": "flashrom falls back to a full-chip read when Dell's descriptor is unknown; the BIOS region starts at 0x1000000 and is 16MB.",
    "n3.t": "Plain-text search finds nothing",
    "n3.d": "Setup is stored compressed. tCL or Gear never appear in the raw image — decompress first, then export IFR.",
    "n4.t": "One byte into a multi-byte field",
    "n4.d": "0x03 belongs to a 16-bit voltage field; writing the low byte alone produces an illegal value.",
    "n5.t": "Equals signs in Shell scripts",
    "n5.d": "echo === is parsed as an argument and errors out. Use # for separator lines.",
    "n6.t": "startup.nsh lives in the root",
    "n6.d": "Place it under EFI\\BOOT\\ and it will never auto-run, and relative paths inside break.",

    "cf.title": "Publication scope",
    "cf.p1": "This site publishes the method, the offset table and our own scripts. The following are not published, and will not be:",
    "cf.li1": "The machine's SPI firmware dump (contains NVRAM variables and device fingerprints)",
    "cf.li2": "Dell's official BIOS packages (copyrighted)",
    "cf.li3": "Third-party tutorials reproduced in full",
    "cf.p2":
      "A wrong voltage or timing value can prevent the machine from booting. Evaluate the risk yourself and keep a BIOS Recovery USB at hand.",

    "foot.left": "G15 5511 · unlock log",
    "foot.right": "Static site · no external deps · no tracking",

    /* ---- cpu undervolt page ---- */
    "cu.more": "Full undervolt guide",
    "cu.nav1": "Theory",
    "cu.nav2": "Unlock",
    "cu.nav3": "Tune",
    "cu.nav4": "Verify",

    "cu.eyebrow": "UNDERVOLT GUIDE · i7-11800H",
    "cu.t1": "The same clocks,",
    "cu.t2": "less voltage",
    "cu.desc":
      "The BIOS only unlocks; the actual voltage is set from Windows with ThrottleStop. Wrong value? One Apply reverts it, no trip back to the Shell.",
    "cu.meta1": "CpuSetup · VarStoreId 3",
    "cu.meta2": "Valid range ±500 mV",
    "cu.meta3": "Start at −50 mV",
    "cu.cta1": "Jump to tuning",
    "cu.cta2": "Get the toolkit",

    "cu.why.eyebrow": "05 / THEORY",
    "cu.why.title": "Undervolting is not downclocking",
    "cu.why.desc": "Power scales roughly as P ≈ C × V² × f. Cutting voltage 10% removes about 19% of dynamic power — the clock is untouched, so performance is untouched.",
    "cu.c1.t": "Temperature",
    "cu.c1.d": "Typically 8~12°C lower under load. An 11800H in a G15 easily reaches 90°C, so this is the most visible effect.",
    "cu.c2.t": "Sustained clock",
    "cu.c2.d": "The power saved inside the same budget buys 100~200MHz of sustained frequency — the only place where this actually gains performance.",
    "cu.c3.t": "Noise and battery",
    "cu.c3.d": "Less heat means lower fan speed; 2~5W saved at idle, which measured out to 10~20% more runtime.",

    "cu.ul.eyebrow": "06 / UNLOCK",
    "cu.ul.title": "Three switches, one pass",
    "cu.ul.desc": "Clearing CFG Lock alone is not enough. Tiger Lake has a second Overclocking Lock guarding FLEX_RATIO — the voltage MSR stays unwritable.",
    "cu.th.change": "Default → Target",
    "cu.back": "All scripts",

    "cu.tn.eyebrow": "07 / TUNE",
    "cu.tn.title": "Four steps in ThrottleStop",
    "cu.tn.desc": "The point of doing it in software is instant apply and instant revert. Find the stable point here before committing anything to the BIOS.",
    "cu.s1.t": "Run as administrator, open FIVR",
    "cu.s1.d": "Unpack it somewhere permanent, not a temp folder — Task Scheduler needs to call it at logon.",
    "cu.s2.t": "Tick Unlock Adjustable Voltage",
    "cu.s2.d": "Without it the offset sliders stay grey. If this ticks, all three switches are open.",
    "cu.s3.t": "Set Core and Cache to −50 mV together",
    "cu.s3.d": "They must match, and Cache must never be more negative than Core. Changing only Core usually does nothing.",
    "cu.s4.t": "Apply, then watch the Offset value",
    "cu.s4.d": "It should read −50.0 and stay there. Run ten Cinebench R23 loops, and if it holds, go one step further.",

    "cu.calc.label": "Conversion / for writing the register directly",
    "cu.calc.hint": "0 disables the offset. Hard-writing is only for when Undervolt Protection blocks ThrottleStop.",

    "cu.vf.eyebrow": "08 / VERIFY",
    "cu.vf.title": "Three symptoms, three verdicts",
    "cu.vf.desc": "Do not start benchmarking yet — one look at the number tells you whether it actually took.",
    "cu.vf.h1": "Symptom",
    "cu.vf.h2": "Meaning",
    "cu.vf.h3": "Next",
    "cu.v1.a": "Offset reads −50 and holds",
    "cu.v1.b": "Applied",
    "cu.v1.c": "Run R23 ten loops, then add 20mV",
    "cu.v2.a": "Snaps back to 0 after Apply",
    "cu.v2.b": "Still locked",
    "cu.v2.c": "Back to the Shell, check the three switches read 0/0/1",
    "cu.v3.a": "Value holds but VID unchanged",
    "cu.v3.b": "Microcode UVP blocks it",
    "cu.v3.c": "Use the calculator above to hard-write 0x13B",

    "cu.risk.title": "Risk and revert",
    "cu.risk.1": "WHEA_UNCORRECTABLE_ERROR (0x124) or game crashes: too low, back off 10~20mV",
    "cu.risk.2": "No boot: plug in a USB with BIOS_IMG.rcv, hold Ctrl+Esc while connecting power",
    "cu.risk.3": "Revert: set CpuSetup 0x13B back to 0x0",
    "cu.next.title": "Next steps",
    "cu.next.1": "Add ThrottleStop to Task Scheduler with highest privileges, or the offset dies on reboot",
    "cu.next.2": "The TPL window reports the PL1 / PL2 Dell actually grants — use it to decide whether raising the wall is worth it",
    "cu.next.3": "Silicon varies; most 11800H land between −80 and −120mV, there is no universal best value",
    "cu.foot": "← Back to memory timings",

    "fig.home": "Illustrative visual · AI generated",
    "fig.cpu": "Illustrative visual · AI generated",
    "pack.title": "The whole toolkit, one file",
    "pack.desc": "Ships the UEFI Shell, setup_var, RU.efi and all three scripts. Unzip to the root of a FAT32 USB drive — no per-file downloads.",
    "pack.btn": "Download the zip",

    "hx.k": "verified timings",
    "hx.k2": "hardware",
    "hx.foot": "HWiNFO · measured 2026-11-30",
    "cx.foot": "Once all three read 0/0/1, the FIVR voltage sliders unlock"
  }
};
