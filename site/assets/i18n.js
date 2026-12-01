/* Bilingual dictionary — zh is default, en is the mirror.
   Add a key here, then reference it with data-i18n / data-i18n-html. */
const I18N = {
  zh: {
    /* nav */
    "nav.result": "实测",
    "nav.method": "方法",
    "nav.params": "参数",
    "nav.scripts": "脚本",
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
    "v.ok": "通过",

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
    "notes.eyebrow": "05 / 注意",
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
    "foot.right": "静态站点 · 无外部依赖 · 无追踪"
  },

  en: {
    "nav.result": "Results",
    "nav.method": "Method",
    "nav.params": "Registers",
    "nav.scripts": "Scripts",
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
    "v.ok": "Pass",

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

    "notes.eyebrow": "05 / CAVEATS",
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
    "foot.right": "Static site · no external deps · no tracking"
  }
};
