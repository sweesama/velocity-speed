<template>
  <div class="min-h-screen bg-[#000000] text-[#f5f5f7] font-sans antialiased selection:bg-white selection:text-black overflow-x-hidden relative">
    <!-- 暗房精密光学背景层次: 坐标系发丝网格 + 胶片微粒 + 顶部铂金柔光束 -->
    <div class="fixed inset-0 pointer-events-none z-0">
      <div class="absolute inset-0 optical-grid opacity-80"></div>
      <div class="absolute inset-0 film-grain"></div>
      <div
        class="absolute inset-0"
        style="background: radial-gradient(ellipse 78% 44% at 50% -4%, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.025) 40%, transparent 72%);"
      ></div>
    </div>

    <!-- 1. 悬浮式精密磨砂玻璃导航坞 (Desktop Floating Pill / Mobile Edge Glass) -->
    <header class="sticky top-0 sm:top-3.5 z-40 px-0 sm:px-6 transition-all">
      <div
        class="max-w-5xl mx-auto h-14 sm:h-[58px] px-4 sm:px-6 bg-[#0a0a0d]/80 backdrop-blur-2xl border-b sm:border border-white/[0.11] sm:rounded-full flex items-center justify-between gap-4 shadow-[0_16px_42px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.14)]"
      >
        <!-- 品牌识别 -->
        <a href="#top" class="flex items-center space-x-2.5 shrink-0 group">
          <span class="relative flex h-2.5 w-2.5 items-center justify-center">
            <span class="absolute inline-flex h-full w-full rounded-full bg-white/40 opacity-75 group-hover:scale-150 transition"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-white shadow-[0_0_10px_rgba(255,255,255,0.95)]"></span>
          </span>
          <span class="font-mono text-[11px] font-semibold tracking-[0.28em] text-white uppercase">VELOCITY</span>
        </a>

        <!-- 桌面导航锚点 -->
        <nav class="hidden md:flex items-center space-x-6 text-[12.5px] text-zinc-400 font-medium">
          <a href="#playground" class="hover:text-white transition whitespace-nowrap">{{ isEn ? 'Card Studio' : '材质工坊' }}</a>
          <a href="#features" class="hover:text-white transition whitespace-nowrap">{{ isEn ? 'Engineering' : '核心架构' }}</a>
          <a href="#download" class="hover:text-white transition whitespace-nowrap">{{ isEn ? 'Download' : '下载与安装' }}</a>
          <a href="#pricing" class="hover:text-white transition whitespace-nowrap">{{ isEn ? 'Founder Pass' : '创始内测' }}</a>
          <a href="#faq" class="hover:text-white transition whitespace-nowrap">FAQ</a>
        </nav>

        <!-- 右侧语言切换与启动按钮 -->
        <div class="flex items-center space-x-2 shrink-0">
          <button
            type="button"
            @click="$emit('toggleLanguage')"
            class="px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-[11px] font-mono text-zinc-300 hover:text-white btn-spring cursor-pointer whitespace-nowrap"
          >
            {{ isEn ? '中文 / EN' : 'EN / 中文' }}
          </button>

          <button
            type="button"
            @click="$emit('launchApp')"
            class="cta-shimmer px-4 py-1.5 rounded-full bg-white text-black text-[12px] font-semibold hover:bg-zinc-100 btn-spring cursor-pointer whitespace-nowrap shadow-[0_6px_22px_rgba(255,255,255,0.22)] inline-flex items-center space-x-1.5"
          >
            <span>{{ isEn ? 'Launch Web App' : '立即使用网页版' }}</span>
            <ArrowUpRight class="w-3.5 h-3.5 stroke-[2.2]" />
          </button>
        </div>
      </div>
    </header>

    <!-- 2. HERO 主舞台: 左侧精雕排版宣言 + 右侧 3D 立体拉丝钛金属真机舞台 -->
    <section id="top" class="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-16 sm:pb-24">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <!-- 左侧宣言区 (6列) -->
        <div class="lg:col-span-6 flex flex-col items-start text-left">
          <div class="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] mb-6">
            <span class="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_#fff] animate-pulse"></span>
            <span class="font-mono text-[10.5px] tracking-[0.2em] text-zinc-300 uppercase">
              OFFLINE GPS INSTRUMENT · 60FPS KALMAN
            </span>
          </div>

          <h1 class="font-display text-[2.25rem] sm:text-[3.05rem] lg:text-[3.2rem] font-medium metallic-text leading-[1.15] tracking-[-0.03em] whitespace-pre-line">
            {{
              isEn
                ? 'Engineered for Altitude.\nBuilt for Motion.'
                : '测得见万米高空，\n也容得下生活慢放。'
            }}
          </h1>

          <p class="mt-5 text-[15px] sm:text-[16.5px] text-zinc-400 leading-[1.78] max-w-xl whitespace-pre-line">
            {{
              isEn
                ? 'A Leica-monochrome GPS speedometer, geometric altimeter, and optical windshield HUD.\nWorks 100% offline in Airplane Mode — zero ads, zero servers, zero tracking.'
                : '一枚没有广告的徕卡单色风 GPS 实时测速仪、几何海拔表与光学 HUD。\n飞机上开飞行模式贴近舷窗照样秒出读数，所有计算 100% 本地完成。'
            }}
          </p>

          <!-- 主行动按钮组 (按访问设备自动优先展示对应平台主入口，始终保留一键直下 APK 按钮) -->
          <div class="mt-8 flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <!-- Android / HarmonyOS 手机: 首推官方签名 APK 安装包 -->
            <template v-if="devicePlatform === 'android'">
              <a
                :href="apkHref"
                :download="apkDownloadAttr"
                :target="apkTargetAttr"
                :rel="apkRelAttr"
                @click="handleApkDownloadClick"
                class="cta-shimmer px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-100 btn-spring cursor-pointer shadow-[0_14px_40px_rgba(255,255,255,0.22),inset_0_-2px_0_rgba(0,0,0,0.08)] inline-flex items-center justify-center space-x-2 whitespace-nowrap"
              >
                <Download class="w-4 h-4 stroke-[2.1]" />
                <span>{{ isEn ? 'Download Android APK · 7.5 MB' : '下载 Android 安装包 · 7.5 MB' }}</span>
              </a>
              <button
                type="button"
                @click="$emit('launchApp')"
                class="px-6 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.11] border border-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] text-white font-medium text-sm btn-spring cursor-pointer inline-flex items-center justify-center space-x-2 whitespace-nowrap"
              >
                <Gauge class="w-4 h-4 stroke-[1.8]" />
                <span>{{ isEn ? 'Try Web App' : '立即网页版试用' }}</span>
              </button>
            </template>

            <!-- iPhone / iOS: 主推网页直达 + 3 秒添加到主屏幕 + 一键 APK 直链 -->
            <template v-else-if="devicePlatform === 'ios'">
              <button
                type="button"
                @click="$emit('launchApp')"
                class="cta-shimmer px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-100 btn-spring cursor-pointer shadow-[0_14px_40px_rgba(255,255,255,0.22),inset_0_-2px_0_rgba(0,0,0,0.08)] inline-flex items-center justify-center space-x-2 whitespace-nowrap"
              >
                <Gauge class="w-4 h-4 stroke-[2]" />
                <span>{{ isEn ? 'Open Web Speedometer' : '立即使用网页版测速' }}</span>
                <ArrowRight class="w-4 h-4 stroke-[2.2]" />
              </button>
              <button
                type="button"
                @click="showDownloadModal = true"
                class="px-5 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.11] border border-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] text-white font-medium text-sm btn-spring cursor-pointer inline-flex items-center justify-center space-x-2 whitespace-nowrap"
              >
                <Smartphone class="w-4 h-4 stroke-[1.8]" />
                <span>{{ isEn ? 'Add to iPhone Home' : '3 秒装进 iPhone 桌面' }}</span>
              </button>
              <a
                :href="apkHref"
                :download="apkDownloadAttr"
                :target="apkTargetAttr"
                :rel="apkRelAttr"
                @click="handleApkDownloadClick"
                class="px-4 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.12] text-zinc-300 hover:text-white font-medium text-xs btn-spring inline-flex items-center justify-center space-x-1.5 whitespace-nowrap"
              >
                <Download class="w-3.5 h-3.5 stroke-[1.9]" />
                <span>{{ isEn ? 'Download Android APK · 7.5 MB' : '下载 Android APK · 7.5 MB' }}</span>
              </a>
            </template>

            <!-- 桌面端: 网页直达 + 一键下载 APK + 扫码弹窗 -->
            <template v-else>
              <button
                type="button"
                @click="$emit('launchApp')"
                class="cta-shimmer px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-100 btn-spring cursor-pointer shadow-[0_14px_40px_rgba(255,255,255,0.22),inset_0_-2px_0_rgba(0,0,0,0.08)] inline-flex items-center justify-center space-x-2 whitespace-nowrap"
              >
                <Gauge class="w-4 h-4 stroke-[2]" />
                <span>{{ isEn ? 'Open Web Speedometer' : '立即使用网页版测速' }}</span>
                <ArrowRight class="w-4 h-4 stroke-[2.2]" />
              </button>
              <a
                :href="apkHref"
                :download="apkDownloadAttr"
                :target="apkTargetAttr"
                :rel="apkRelAttr"
                @click="handleApkDownloadClick"
                class="px-6 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.11] border border-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] text-white font-medium text-sm btn-spring cursor-pointer inline-flex items-center justify-center space-x-2 whitespace-nowrap"
              >
                <Download class="w-4 h-4 stroke-[1.8]" />
                <span>{{ isEn ? 'Download Android APK · 7.5 MB' : '下载 Android APK · 7.5 MB' }}</span>
              </a>
              <button
                type="button"
                @click="showDownloadModal = true"
                class="px-4 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.12] text-zinc-300 hover:text-white font-medium text-xs btn-spring cursor-pointer inline-flex items-center justify-center space-x-1.5 whitespace-nowrap"
              >
                <Smartphone class="w-3.5 h-3.5 stroke-[1.8]" />
                <span>{{ isEn ? 'Scan QR / iPhone' : '扫码 / iPhone 安装' }}</span>
              </button>
            </template>
          </div>

          <div
            v-if="!isEn && devicePlatform === 'android'"
            class="mt-2.5 text-[11px] text-[#e2c799]/90 font-mono tracking-tight"
          >
            国内高速通道 · 提取码 {{ APK_LANZOU_PWD }}，点击自动复制
          </div>

          <!-- 精密雕刻规格参数带 -->
          <div class="mt-9 pt-6 border-t border-white/[0.1] w-full max-w-lg grid grid-cols-2 sm:grid-cols-4 gap-y-4 text-[12px]">
            <div class="sm:pr-3 sm:border-r sm:border-white/[0.08]">
              <div class="font-mono text-white text-sm font-semibold tracking-tight">100%</div>
              <div class="text-zinc-500 mt-0.5">{{ isEn ? 'Offline Ready' : '飞行模式可用' }}</div>
            </div>
            <div class="sm:px-3 sm:border-r sm:border-white/[0.08]">
              <div class="font-mono text-white text-sm font-semibold tracking-tight">60 FPS</div>
              <div class="text-zinc-500 mt-0.5">{{ isEn ? 'Kalman Lock' : '零静止漂移' }}</div>
            </div>
            <div class="sm:px-3 sm:border-r sm:border-white/[0.08]">
              <div class="font-mono text-white text-sm font-semibold tracking-tight">0 Byte</div>
              <div class="text-zinc-500 mt-0.5">{{ isEn ? 'Cloud Upload' : '零云端轨迹' }}</div>
            </div>
            <div class="sm:pl-3">
              <div class="font-mono text-white text-sm font-semibold tracking-tight">73 KB</div>
              <div class="text-zinc-500 mt-0.5">{{ isEn ? 'Instant Boot' : '轻量毫秒开' }}</div>
            </div>
          </div>
        </div>

        <!-- 右侧 3D 钛金属立体硬件展示台 (6列) -->
        <div
          class="lg:col-span-6 flex flex-col items-center relative"
          @mousemove="onHeroStageMove"
          @mouseleave="onHeroStageLeave"
        >
          <!-- 舞台底部聚光体积氛围 -->
          <div
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[460px] h-[520px] rounded-full pointer-events-none blur-[90px] opacity-80"
            style="background: radial-gradient(circle at 50% 42%, rgba(255,255,255,0.14) 0%, rgba(161,161,170,0.05) 45%, transparent 72%);"
          ></div>

          <!-- 4 态真机画面切换控制器 -->
          <div class="relative z-20 inline-flex items-center p-1 rounded-full bg-[#111115]/90 backdrop-blur-xl border border-white/[0.12] shadow-[0_12px_30px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.1)] mb-6">
            <button
              v-for="(tab, idx) in heroDeviceTabs"
              :key="tab.id"
              type="button"
              @click="activeHeroScreen = idx; playTactileTick(soundEnabled)"
              class="px-3.5 py-1.5 rounded-full text-[11px] font-medium transition cursor-pointer whitespace-nowrap"
              :class="activeHeroScreen === idx ? 'bg-white text-black shadow-sm font-semibold' : 'text-zinc-400 hover:text-white'"
            >
              {{ tab.label }}
            </button>
          </div>

          <!-- 3D 透视旋转容器 -->
          <div class="relative z-10 flex items-center justify-center w-full" style="perspective: 1400px;">
            <div
              class="relative transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              :style="[heroStageStyle, { transformStyle: 'preserve-3d' }]"
            >
              <!-- 悬浮空间遥测徽章 1 (左上立体层: 置于屏幕空旷暗区外侧，绝不遮挡数字) -->
              <div
                class="hidden sm:flex items-center space-x-2.5 px-3.5 py-2.5 rounded-2xl bg-[#121217]/90 backdrop-blur-xl border border-white/[0.16] shadow-[0_22px_50px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.18)] absolute -left-16 top-20 z-30 pointer-events-none animate-float-gentle"
                style="--badge-z: 48px;"
              >
                <span class="w-2 h-2 rounded-full bg-white shadow-[0_0_8px_#fff]"></span>
                <div class="leading-tight">
                  <div class="font-mono text-[9px] text-zinc-400 tracking-[0.18em] uppercase">{{ heroBadgeTop.kicker }}</div>
                  <div class="font-mono text-[11.5px] font-semibold text-white mt-0.5">{{ heroBadgeTop.value }}</div>
                </div>
              </div>

              <!-- 悬浮空间遥测徽章 2 (右中立体层: 悬停于主数字外侧空旷留白处，绝不遮挡底部三项遥测) -->
              <div
                class="hidden sm:flex items-center space-x-2.5 px-3.5 py-2.5 rounded-2xl bg-[#121217]/90 backdrop-blur-xl border border-white/[0.16] shadow-[0_22px_50px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.18)] absolute -right-14 bottom-40 z-30 pointer-events-none animate-float-gentle"
                style="--badge-z: 64px; animation-delay: 1.4s;"
              >
                <div class="leading-tight text-right">
                  <div class="font-mono text-[9px] text-zinc-400 tracking-[0.18em] uppercase">{{ heroBadgeBottom.kicker }}</div>
                  <div class="font-mono text-[11.5px] font-semibold text-[#e2c799] mt-0.5">{{ heroBadgeBottom.value }}</div>
                </div>
                <span class="w-7 h-7 rounded-xl bg-white/[0.07] border border-white/[0.14] flex items-center justify-center">
                  <Plane v-if="activeHeroScreen === 0 || activeHeroScreen === 2" class="w-3.5 h-3.5 text-white" />
                  <Activity v-else-if="activeHeroScreen === 1" class="w-3.5 h-3.5 text-white" />
                  <Maximize2 v-else class="w-3.5 h-3.5 text-[#e2c799]" />
                </span>
              </div>

              <!-- 左侧实体钛金属按键组 (静音/音量+-) -->
              <div class="hidden sm:block absolute -left-[3px] top-28 w-[3px] h-7 rounded-l-sm bg-gradient-to-b from-zinc-300 via-zinc-500 to-zinc-700 shadow-sm"></div>
              <div class="hidden sm:block absolute -left-[3px] top-40 w-[3px] h-11 rounded-l-sm bg-gradient-to-b from-zinc-300 via-zinc-500 to-zinc-700 shadow-sm"></div>
              <div class="hidden sm:block absolute -left-[3px] top-[216px] w-[3px] h-11 rounded-l-sm bg-gradient-to-b from-zinc-300 via-zinc-500 to-zinc-700 shadow-sm"></div>
              <!-- 右侧电源按键 -->
              <div class="hidden sm:block absolute -right-[3px] top-44 w-[3px] h-14 rounded-r-sm bg-gradient-to-b from-zinc-300 via-zinc-500 to-zinc-700 shadow-sm"></div>

              <!-- 外层 3D 拉丝钛金属中框 -->
              <div class="titanium-chassis p-[3.5px] rounded-[50px]">
                <!-- 内层黑色光学边框与 OLED 屏幕 -->
                <div class="relative w-[294px] sm:w-[314px] h-[630px] sm:h-[672px] rounded-[46.5px] border-[7px] border-[#0e0e11] bg-black flex flex-col justify-between overflow-hidden select-none">
                  <!-- 蓝宝石曲面玻璃微光反射 -->
                  <div class="absolute inset-0 screen-glare z-30"></div>

                  <!-- 灵动岛与 iOS 状态栏 -->
                  <div class="w-full h-11 flex items-center justify-between px-6 pt-2 text-[11px] font-medium text-white shrink-0 relative z-20">
                    <span class="font-mono">09:41</span>
                    <div class="absolute left-1/2 -translate-x-1/2 top-2.5 w-20 h-5 rounded-full bg-black border border-white/[0.12] shadow-inner"></div>
                    <div class="flex items-center space-x-1 text-white/80">
                      <span class="w-1.5 h-1.5 rounded-full bg-white"></span>
                      <span class="font-mono text-[10px]">GPS</span>
                    </div>
                  </div>

                  <!-- 屏幕内容动态切换 -->
                  <div class="flex-1 min-h-0 flex flex-col justify-between px-4 pb-3 pt-1 relative z-10">
                    <!-- 屏幕 A: 极简巨幕测速 (实时呼吸跳动) -->
                    <template v-if="activeHeroScreen === 0">
                      <div class="flex items-center justify-between">
                        <span class="w-6 h-6 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center">
                          <span class="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#fff]"></span>
                        </span>
                        <div class="flex items-center space-x-1.5">
                          <div class="p-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[9px] flex">
                            <span class="px-2 py-0.5 rounded-full bg-white text-black font-semibold">{{ isEn ? 'Minimal' : '极简' }}</span>
                            <span class="px-2 py-0.5 text-zinc-400">{{ isEn ? 'Dial' : '表盘' }}</span>
                          </div>
                          <span class="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[9px] text-zinc-200">HUD</span>
                        </div>
                      </div>

                      <div class="my-auto flex flex-col items-center text-center">
                        <div class="relative inline-flex items-baseline hero-numeral">
                          <span class="text-[5.25rem] font-[200] text-white leading-none tabular-nums">{{ simInt }}</span>
                          <span class="text-2xl font-[200] text-white/35 ml-1 tabular-nums">.{{ simDec }}</span>
                        </div>
                        <div class="mt-3 flex items-center gap-1.5">
                          <span class="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[9px] tracking-widest text-white/85">KM/H</span>
                          <span
                            v-if="simSpeedKmh >= 270"
                            class="px-2.5 py-1 rounded-full bg-white/[0.09] border border-white/15 font-mono text-[9px] text-white"
                          >
                            MACH {{ simMach }}
                          </span>
                        </div>
                      </div>

                      <div class="space-y-2.5">
                        <div class="grid grid-cols-3 pt-2.5 border-t border-white/[0.08] text-[10px]">
                          <div class="text-left">
                            <div class="text-zinc-500 text-[9px]">{{ isEn ? 'Peak' : '最高速度' }}</div>
                            <div class="font-display text-lg text-white leading-tight mt-0.5 tabular-nums">{{ simPeak }}</div>
                          </div>
                          <div class="text-center">
                            <div class="text-zinc-500 text-[9px]">{{ isEn ? 'Altitude' : '海拔高度' }}</div>
                            <div class="font-display text-lg text-white leading-tight mt-0.5 tabular-nums">{{ simAltM }}</div>
                          </div>
                          <div class="text-right">
                            <div class="text-zinc-500 text-[9px]">{{ isEn ? 'Distance' : '累计里程' }}</div>
                            <div class="font-display text-lg text-white leading-tight mt-0.5">1240</div>
                          </div>
                        </div>
                        <div class="px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-between text-[9px] font-mono text-zinc-400">
                          <span>{{ isEn ? 'Avg 812 · Time 01:32' : '均速 812 · 用时 01:32' }}</span>
                          <span class="text-white">❚❚</span>
                        </div>
                      </div>
                    </template>

                    <!-- 屏幕 B: 瑞士 60 刻度计时表盘 -->
                    <template v-else-if="activeHeroScreen === 1">
                      <div class="flex items-center justify-between">
                        <span class="w-6 h-6 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center">
                          <span class="w-1.5 h-1.5 rounded-full bg-white"></span>
                        </span>
                        <div class="flex items-center space-x-1.5">
                          <div class="p-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[9px] flex">
                            <span class="px-2 py-0.5 text-zinc-400">{{ isEn ? 'Minimal' : '极简' }}</span>
                            <span class="px-2 py-0.5 rounded-full bg-white text-black font-semibold">{{ isEn ? 'Dial' : '表盘' }}</span>
                          </div>
                          <span class="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[9px] text-zinc-200">HUD</span>
                        </div>
                      </div>

                      <div class="my-auto relative flex items-center justify-center w-56 h-56 mx-auto">
                        <svg class="absolute inset-0 w-full h-full" viewBox="0 0 240 240">
                          <circle cx="120" cy="120" r="112" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
                          <line
                            v-for="tick in previewDialTicks"
                            :key="tick.i"
                            :x1="tick.x1"
                            :y1="tick.y1"
                            :x2="tick.x2"
                            :y2="tick.y2"
                            :stroke="tick.active ? '#ffffff' : tick.major ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.1)'"
                            :stroke-width="tick.major ? 2.2 : 1.2"
                            stroke-linecap="round"
                          />
                          <circle cx="120" cy="120" r="82" fill="none" stroke="rgba(255,255,255,0.12)" stroke-dasharray="2 5" />
                        </svg>
                        <div class="relative z-10 text-center">
                          <div class="font-mono text-[8px] text-zinc-400 tracking-widest mb-1">285° NW</div>
                          <div class="inline-flex items-baseline hero-numeral">
                            <span class="text-5xl font-[200] text-white tabular-nums">{{ simInt }}</span>
                            <span class="text-lg font-[200] text-white/35 tabular-nums">.{{ simDec }}</span>
                          </div>
                          <div class="mt-2 font-mono text-[8px] text-zinc-400 tracking-widest tabular-nums">KM/H · +{{ simGForce.toFixed(2) }} G</div>
                        </div>
                      </div>

                      <div class="grid grid-cols-3 pt-2.5 border-t border-white/[0.08] text-[10px]">
                        <div class="text-left">
                          <div class="text-zinc-500 text-[9px]">{{ isEn ? 'Peak' : '最高速度' }}</div>
                          <div class="font-display text-lg text-white mt-0.5 tabular-nums">{{ simPeak }}</div>
                        </div>
                        <div class="text-center">
                          <div class="text-zinc-500 text-[9px]">{{ isEn ? 'Altitude' : '海拔高度' }}</div>
                          <div class="font-display text-lg text-white mt-0.5 tabular-nums">{{ simAltM }}</div>
                        </div>
                        <div class="text-right">
                          <div class="text-zinc-500 text-[9px]">{{ isEn ? 'Distance' : '累计里程' }}</div>
                          <div class="font-display text-lg text-white mt-0.5">528</div>
                        </div>
                      </div>
                    </template>

                    <!-- 屏幕 C: 万米高空舷窗实景速度证书卡片 -->
                    <template v-else-if="activeHeroScreen === 2">
                      <div class="flex items-center justify-between text-[9px]">
                        <div class="flex p-0.5 rounded-full bg-white/[0.06] border border-white/10">
                          <span class="px-1.5 py-0.5 text-zinc-400">{{ isEn ? 'Dark' : '曜石' }}</span>
                          <span class="px-1.5 py-0.5 rounded-full bg-white text-black font-semibold">{{ isEn ? 'Photo' : '实景' }}</span>
                        </div>
                        <span class="px-2.5 py-0.5 rounded-full bg-white text-black font-semibold">{{ isEn ? 'Save' : '↓ 保存' }}</span>
                      </div>

                      <div class="flex-1 my-2 rounded-2xl border border-white/20 p-4 flex flex-col justify-between text-center relative overflow-hidden">
                        <img
                          src="/images/stratosphere-window.jpg"
                          alt="Stratosphere airplane window"
                          class="absolute inset-0 w-full h-full object-cover opacity-55"
                        />
                        <div
                          class="absolute inset-0"
                          style="background: linear-gradient(180deg, rgba(6,8,12,0.8) 0%, rgba(10,12,16,0.45) 45%, rgba(5,5,8,0.92) 100%);"
                        ></div>

                        <div class="relative z-10 flex items-center justify-between border-b border-white/15 pb-2 text-left">
                          <div>
                            <div class="font-mono text-[8px] text-white/75 tracking-widest">● VELOCITY · FOUNDER</div>
                            <div class="text-[9.5px] text-white/90 mt-0.5">CA1501 · Stratosphere</div>
                          </div>
                          <span class="px-2 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[8.5px] text-white">
                            {{ isEn ? 'Mach 0.82 Club' : '万米高空VIP' }}
                          </span>
                        </div>

                        <div class="relative z-10 my-auto">
                          <div class="font-mono text-[8px] text-white/60 tracking-widest">{{ isEn ? 'PEAK SPEED' : '今日最高速度' }}</div>
                          <div class="inline-flex items-baseline hero-numeral mt-1">
                            <span class="text-6xl font-[200] text-white drop-shadow-lg tabular-nums">{{ simInt }}</span>
                            <span class="text-[10px] font-mono text-white/60 ml-1">KM/H</span>
                          </div>
                          <p class="text-[10.5px] text-white font-medium leading-relaxed mt-3 whitespace-pre-line drop-shadow">
                            {{
                              isEn
                                ? 'Faster than 99.94% of humanity,\nsipping ginger ale at 36,000 feet'
                                : '今日速度超越了全球 99.94% 的人类\n正在一万米高空优雅地喝加冰可乐'
                            }}
                          </p>
                        </div>

                        <div class="relative z-10 grid grid-cols-4 gap-1 py-2 border-y border-white/15 text-[8.5px] font-mono">
                          <div><div class="text-white/50">AVG</div><div class="text-white mt-0.5">812</div></div>
                          <div class="border-l border-white/15"><div class="text-white/50">ALT</div><div class="text-white mt-0.5 tabular-nums">{{ simAltM }}</div></div>
                          <div class="border-l border-white/15"><div class="text-white/50">DIST</div><div class="text-white mt-0.5">1240</div></div>
                          <div class="border-l border-white/15"><div class="text-white/50">TIME</div><div class="text-white mt-0.5">01:32</div></div>
                        </div>
                      </div>
                    </template>

                    <!-- 屏幕 D: 夜间前挡光学白 HUD 镜像模式 (支持真机内点选三档色温) -->
                    <template v-else>
                      <div class="flex items-center justify-between text-[9px]">
                        <div class="flex items-center space-x-1">
                          <button
                            v-for="opt in hudTintOptions"
                            :key="opt.id"
                            type="button"
                            @click="activeHudTint = opt.id"
                            class="px-2 py-0.5 rounded-full border transition cursor-pointer font-mono"
                            :class="activeHudTint === opt.id ? 'bg-white/15 border-white/40 text-white' : 'bg-white/[0.04] border-white/10 text-zinc-500'"
                          >
                            {{ isEn ? opt.enLabel : opt.zhLabel }}
                          </button>
                        </div>
                        <span class="w-6 h-6 rounded-full bg-white/[0.08] flex items-center justify-center text-zinc-400">✕</span>
                      </div>

                      <div class="my-auto text-center space-y-4">
                        <div class="text-[8.5px] font-mono text-zinc-500 tracking-widest uppercase">
                          {{ isEn ? 'GLASS REFLECTION · UPRIGHT VIEW' : '光学镜像投影 · 平放前挡玻璃反射成正像' }}
                        </div>
                        <div class="transform -scale-x-100 select-none">
                          <div
                            class="inline-flex items-baseline hero-numeral transition-colors duration-300"
                            :style="{ color: activeHudColor.hex, textShadow: `0 0 32px ${activeHudColor.glow}` }"
                          >
                            <span class="text-7xl font-[200] tabular-nums">{{ simInt }}</span>
                            <span class="text-2xl font-[200] opacity-45 tabular-nums">.{{ simDec }}</span>
                          </div>
                          <div class="mt-2 font-mono text-[10px] tracking-[0.24em] text-white/55 tabular-nums">KM/H · ALT {{ simAltM }} M</div>
                        </div>
                      </div>

                      <div class="text-center text-[9px] text-zinc-500 leading-relaxed pb-1">
                        {{ isEn ? 'Tap tint pills above · Pure OLED Black' : '点击上方切换色温 · 纯黑防漏光光学底色' }}
                      </div>
                    </template>
                  </div>

                  <!-- 真机底部固定 iOS TabBar -->
                  <div class="w-full h-14 bg-[#0b0b0e]/95 border-t border-white/[0.08] px-6 flex items-center justify-around text-[9px] shrink-0 relative z-20">
                    <button type="button" @click="activeHeroScreen = 0; playTactileTick(soundEnabled)" class="flex flex-col items-center cursor-pointer" :class="activeHeroScreen <= 1 ? 'text-white font-semibold' : 'text-zinc-500'">
                      <Gauge class="w-4 h-4 mb-0.5 stroke-[1.7]" />
                      <span>{{ isEn ? 'Speed' : '测速' }}</span>
                    </button>
                    <button type="button" @click="activeHeroScreen = 2; playTactileTick(soundEnabled)" class="flex flex-col items-center cursor-pointer" :class="activeHeroScreen === 2 ? 'text-white font-semibold' : 'text-zinc-500'">
                      <Award class="w-4 h-4 mb-0.5 stroke-[1.7]" />
                      <span>{{ isEn ? 'Card' : '证书' }}</span>
                    </button>
                    <button type="button" @click="activeHeroScreen = 3; playTactileTick(soundEnabled)" class="flex flex-col items-center cursor-pointer" :class="activeHeroScreen === 3 ? 'text-white font-semibold' : 'text-zinc-500'">
                      <SlidersHorizontal class="w-4 h-4 mb-0.5 stroke-[1.7]" />
                      <span>{{ isEn ? 'HUD' : '投影' }}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 交互式飞行推杆与起飞模拟控制器 -->
          <div class="relative z-20 mt-5 w-full max-w-[320px] px-3.5 py-2.5 rounded-2xl bg-[#101014]/92 backdrop-blur-xl border border-white/[0.12] shadow-[0_14px_34px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.09)]">
            <div class="flex items-center justify-between gap-2 mb-2">
              <button
                type="button"
                @click="triggerTakeoffSim"
                class="px-2.5 py-1 rounded-full bg-white text-black text-[10.5px] font-semibold hover:bg-zinc-100 btn-spring cursor-pointer inline-flex items-center space-x-1 whitespace-nowrap"
              >
                <RotateCcw v-if="!isSimulating && simSpeedKmh >= 880" class="w-3 h-3 stroke-[2.2]" />
                <Play v-else class="w-3 h-3 fill-current" />
                <span>
                  {{
                    isSimulating
                      ? (isEn ? 'Climbing...' : '加速攀升中')
                      : simSpeedKmh >= 880
                        ? (isEn ? 'Simulate Takeoff' : '模拟起飞')
                        : (isEn ? 'Takeoff 0→885' : '起飞演练')
                  }}
                </span>
              </button>

              <div class="flex items-center space-x-2">
                <span class="font-mono text-[10.5px] text-white/90 tabular-nums">{{ simInt }} km/h</span>
                <button
                  type="button"
                  @click="soundEnabled = !soundEnabled; playTactileTick(soundEnabled)"
                  class="p-1 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-zinc-400 hover:text-white transition cursor-pointer"
                  :title="isEn ? 'Toggle mechanical sound' : '开关机械阻尼音效'"
                >
                  <Volume2 v-if="soundEnabled" class="w-3 h-3" />
                  <VolumeX v-else class="w-3 h-3" />
                </button>
              </div>
            </div>

            <input
              type="range"
              min="0"
              max="900"
              step="1"
              :value="Math.round(simSpeedKmh)"
              @input="onSliderInput"
              class="velocity-slider w-full cursor-pointer"
              :aria-label="isEn ? 'Simulate speed throttle' : '滑动模拟速度推杆'"
            />
            <div class="mt-1 flex items-center justify-between font-mono text-[9px] text-zinc-500">
              <span>0</span>
              <span>120</span>
              <span>348</span>
              <span>885</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="max-w-6xl mx-auto px-5 sm:px-8"><div class="hairline-divider"></div></div>

    <!-- 3. 交互式证书与高定材质工作台 -->
    <section id="playground" class="reveal-up relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <div class="font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase mb-2">
            CARD STUDIO & MATERIAL WORKBENCH
          </div>
          <h2 class="font-display text-2xl sm:text-4xl font-medium metallic-text tracking-tight">
            {{ isEn ? 'Select a Motion Tier & Card Finish' : '点选速度段位与材质，试玩高定速度证书' }}
          </h2>
        </div>

        <button
          type="button"
          @click="playgroundVariant = (playgroundVariant + 1) % 3"
          class="self-start md:self-auto px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] text-xs text-white inline-flex items-center space-x-1.5 btn-spring cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
        >
          <RefreshCw class="w-3.5 h-3.5" />
          <span>{{ isEn ? 'Shuffle Quote' : '换一句走心旁白' }}</span>
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        <!-- 左侧控制台: 段位选择 + 4 种材质切换 -->
        <div class="lg:col-span-5 flex flex-col justify-between space-y-5">
          <!-- 4 个实体开关档位 -->
          <div class="grid grid-cols-2 gap-3">
            <button
              v-for="(tier, idx) in playgroundTiers"
              :key="tier.kmh"
              type="button"
              @click="selectedTierIndex = idx; playgroundVariant = 0; playTactileTick(soundEnabled)"
              class="p-4 rounded-2xl border text-left transition-all cursor-pointer btn-spring relative overflow-hidden"
              :class="
                selectedTierIndex === idx
                  ? 'bg-white text-black border-white shadow-[0_14px_34px_rgba(255,255,255,0.18)]'
                  : 'bg-[#121216]/90 hover:bg-[#18181d] border-white/[0.1] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
              "
            >
              <div class="flex items-center justify-between font-mono text-[10px]">
                <span :class="selectedTierIndex === idx ? 'opacity-65' : 'text-zinc-500'">{{ tier.tag }}</span>
                <span
                  class="w-1.5 h-1.5 rounded-full"
                  :class="selectedTierIndex === idx ? 'bg-black' : 'bg-white/25'"
                ></span>
              </div>
              <div class="font-display text-2xl font-normal mt-2 tabular-nums">
                {{ tier.kmh }} <span class="text-xs font-mono opacity-60">km/h</span>
              </div>
              <div class="text-xs font-medium mt-0.5 opacity-85">{{ tier.title }}</div>
            </button>
          </div>

          <!-- 4 种证书实物材质样本 -->
          <div class="p-4 rounded-2xl bg-[#101014]/90 border border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <div class="flex items-center justify-between mb-3">
              <span class="font-mono text-[10px] tracking-[0.18em] text-zinc-400 uppercase">
                {{ isEn ? 'CERTIFICATE FINISH' : '实体证书材质样本' }}
              </span>
              <span class="font-mono text-[10px] text-zinc-500">1080 × 1350 PX</span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
              <button
                v-for="mat in cardMaterials"
                :key="mat.id"
                type="button"
                @click="activeCardMaterial = mat.id; playTactileTick(soundEnabled)"
                class="px-3 py-2.5 rounded-xl border text-left flex items-center space-x-2.5 transition cursor-pointer btn-spring"
                :class="
                  activeCardMaterial === mat.id
                    ? 'bg-white/[0.12] border-white/40 text-white shadow-inner'
                    : 'bg-black/40 border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/20'
                "
              >
                <span class="w-4 h-4 rounded-full border border-white/30 shrink-0" :style="{ background: mat.swatch }"></span>
                <span class="text-xs font-medium truncate">{{ isEn ? mat.enName : mat.zhName }}</span>
              </button>
            </div>
          </div>

          <!-- 说明与直达按钮 -->
          <div class="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between gap-3">
            <span class="text-xs text-zinc-400 leading-relaxed">
              {{ isEn ? 'Composite locally with your own camera roll photos.' : '打开测速仪「证书」页，可导入你的实拍底图一键合成超清大片。' }}
            </span>
            <button
              type="button"
              @click="$emit('launchApp')"
              class="cta-shimmer px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-zinc-100 btn-spring cursor-pointer whitespace-nowrap shrink-0"
            >
              {{ isEn ? 'Open Studio →' : '打开制作 →' }}
            </button>
          </div>
        </div>

        <!-- 右侧 3D 立体实景/金属质感认证证书预览台 -->
        <div
          class="lg:col-span-7 flex items-center justify-center"
          style="perspective: 1200px;"
          @mousemove="onCardStageMove"
          @mouseleave="onCardStageLeave"
        >
          <div
            class="w-full rounded-[30px] p-7 sm:p-10 border relative overflow-hidden shadow-[0_35px_90px_rgba(0,0,0,0.85)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between min-h-[360px]"
            :style="[cardSurfaceStyle, cardStageStyle]"
          >
            <!-- 摄影底图 (当选中实景舷窗材质时叠加) -->
            <img
              v-if="activeCardMaterial === 'photo'"
              src="/images/stratosphere-window.jpg"
              alt="Stratosphere Cabin Window Backdrop"
              class="absolute inset-0 w-full h-full object-cover opacity-65 transition-opacity duration-500"
            />
            <div
              v-if="activeCardMaterial === 'photo'"
              class="absolute inset-0"
              style="background: linear-gradient(135deg, rgba(6,8,12,0.86) 0%, rgba(12,14,18,0.48) 55%, rgba(5,5,8,0.92) 100%);"
            ></div>

            <!-- 徕卡取景框四角机械准星 -->
            <span class="absolute top-4 left-4 w-3 h-3 border-t border-l border-white/35 pointer-events-none"></span>
            <span class="absolute top-4 right-4 w-3 h-3 border-t border-r border-white/35 pointer-events-none"></span>
            <span class="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-white/35 pointer-events-none"></span>
            <span class="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-white/35 pointer-events-none"></span>

            <!-- 顶部徽标栏 -->
            <div class="relative z-10 flex items-center justify-between border-b border-white/[0.14] pb-4">
              <div class="flex items-center space-x-2">
                <span class="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#fff]"></span>
                <span class="font-mono text-[10.5px] tracking-[0.22em] text-white/80 uppercase">VELOCITY · CERTIFICATE</span>
              </div>
              <span
                class="px-3 py-1 rounded-full text-[11px] font-medium border backdrop-blur-md"
                :class="activeCardMaterial === 'sand' ? 'bg-[#e2c799]/15 border-[#e2c799]/40 text-[#f3dfb9]' : 'bg-white/[0.08] border-white/[0.16] text-white'"
              >
                {{ livePlaygroundInsight.badge }}
              </span>
            </div>

            <!-- 中央大字号 + 动效走心旁白 -->
            <div class="relative z-10 my-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div class="sm:col-span-4">
                <div class="flex items-baseline hero-numeral">
                  <span
                    class="text-6xl sm:text-[4.6rem] font-[200]"
                    :class="activeCardMaterial === 'sand' ? 'text-[#f3dfb9]' : 'text-white'"
                  >
                    {{ playgroundTiers[selectedTierIndex].kmh }}
                  </span>
                  <span class="font-mono text-xs text-zinc-400 ml-1.5">KM/H</span>
                </div>
                <div class="font-mono text-[10px] text-zinc-400 mt-3 tracking-widest uppercase">
                  {{ livePlaygroundInsight.rankTag }}
                </div>
              </div>

              <div class="sm:col-span-8 sm:border-l sm:border-white/[0.12] sm:pl-6">
                <Transition name="quote" mode="out-in">
                  <div :key="`${selectedTierIndex}-${playgroundVariant}`">
                    <p class="text-[16px] sm:text-[17.5px] font-medium text-white leading-[1.62] whitespace-pre-line">
                      {{ livePlaygroundInsight.headline }}
                    </p>
                    <p class="text-[13px] text-zinc-300/85 mt-3 leading-[1.68] whitespace-pre-line">
                      {{ livePlaygroundInsight.subtext }}
                    </p>
                  </div>
                </Transition>
              </div>
            </div>

            <!-- 底部校准条 -->
            <div class="relative z-10 pt-4 border-t border-white/[0.12] flex items-center justify-between text-[10px] font-mono text-zinc-400">
              <span>{{ isEn ? `SURPASSED ${livePlaygroundInsight.percentile} OF WORLD` : `超越全球 ${livePlaygroundInsight.percentile} 人类实时速率` }}</span>
              <span class="uppercase tracking-widest">{{ activeCardMaterial.toUpperCase() }} EDITION</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="max-w-6xl mx-auto px-5 sm:px-8"><div class="hairline-divider"></div></div>

    <!-- 4. 核心特性 3D 聚光灯 Bento 架构矩阵 (每张卡皆配有定制物理可视化模块) -->
    <section id="features" class="reveal-up relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <div class="mb-10">
        <div class="font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase mb-2">
          PRECISION ARCHITECTURE
        </div>
        <h2 class="font-display text-2xl sm:text-4xl font-medium metallic-text tracking-tight">
          {{ isEn ? 'Crafted Around Real Hardware Sensors' : '每一块传感器读数，都有独立的光学工程视觉' }}
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-[18px]">
        <!-- Bento 1 (span 2): 航空高空舷窗实景 + 气压计 vs WGS84 海拔对比仪器 -->
        <article
          class="md:col-span-2 rounded-3xl p-6 sm:p-7 spotlight-card grid grid-cols-1 lg:grid-cols-12 gap-6 items-center overflow-hidden"
          @mousemove="onSpotlightMove"
        >
          <div class="lg:col-span-7 flex flex-col justify-between h-full">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="w-10 h-10 rounded-2xl bg-white/[0.07] border border-white/[0.14] flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                  <Plane class="w-5 h-5 text-white stroke-[1.7]" />
                </span>
                <span class="font-mono text-[11px] text-zinc-500">01 · AVIATION MODE</span>
              </div>
              <h3 class="text-xl font-semibold text-white">
                {{ isEn ? 'Works in Airplane Mode at 36,000 ft' : '万米高空开飞行模式，照样直测 885 km/h' }}
              </h3>
              <p class="text-[13.5px] text-zinc-400 mt-2.5 leading-relaxed">
                {{
                  isEn
                    ? 'GPS chips listen passively to satellite signals with zero cellular data. Place your phone near the cabin window to read true ground speed, Mach number, and WGS84 geometric altitude unaffected by cabin pressure.'
                    : '手机卫星芯片采用纯被动接收，无需蜂窝流量或机上 Wi-Fi。贴近舷窗即可直读真实地速、马赫数及不受机舱增压干扰的 WGS84 几何海拔。'
                }}
              </p>
            </div>
            <div class="mt-6 pt-4 border-t border-white/[0.08] flex flex-wrap gap-2 text-[10.5px] font-mono text-zinc-300">
              <span class="px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.08]">km/h · mph · kt · m/s</span>
              <span class="px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.08]">MACH 0.25+</span>
              <span class="px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.08]">WGS84 GEOMETRIC</span>
            </div>
          </div>

          <!-- 右侧舷窗视觉仪表盘 -->
          <div class="lg:col-span-5 relative h-56 sm:h-64 rounded-2xl overflow-hidden border border-white/[0.14] bg-black shadow-2xl">
            <img
              src="/images/stratosphere-window.jpg"
              alt="Stratosphere Cabin Window View"
              class="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div
              class="absolute inset-0"
              style="background: linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.88) 100%);"
            ></div>
            <div class="relative z-10 h-full p-4 flex flex-col justify-between">
              <div class="flex items-center justify-between font-mono text-[9.5px] text-white/80">
                <span class="px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15">AIRPLANE MODE · ON</span>
                <span>36,000 FT</span>
              </div>

              <div class="space-y-2">
                <!-- 手机自带气压计 (假海拔) -->
                <div class="p-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/[0.08]">
                  <div class="flex items-center justify-between text-[9.5px] font-mono text-zinc-500">
                    <span>{{ isEn ? 'PHONE BAROMETER' : '普通气压计读数' }}</span>
                    <span class="line-through">2,100 m</span>
                  </div>
                  <div class="mt-1.5 h-1 rounded-full bg-white/[0.08] overflow-hidden">
                    <div class="h-full w-[22%] bg-zinc-600 rounded-full"></div>
                  </div>
                </div>
                <!-- Velocity WGS84 几何海拔 (真海拔) -->
                <div class="p-2.5 rounded-xl bg-white/[0.12] backdrop-blur-md border border-white/25 shadow-lg">
                  <div class="flex items-center justify-between text-[9.5px] font-mono text-white">
                    <span>VELOCITY WGS84</span>
                    <span class="font-semibold">10,600 m</span>
                  </div>
                  <div class="mt-1.5 h-1 rounded-full bg-black/40 overflow-hidden">
                    <div class="h-full w-[88%] bg-white rounded-full shadow-[0_0_8px_#fff]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        <!-- Bento 2: 卡尔曼滤波动画波形卡 -->
        <article class="rounded-3xl p-6 sm:p-7 spotlight-card flex flex-col justify-between overflow-hidden" @mousemove="onSpotlightMove">
          <div>
            <div class="flex items-center justify-between mb-4">
              <span class="font-mono text-[11px] text-zinc-500">02 · KALMAN ENGINE</span>
              <span class="px-2 py-0.5 rounded-full bg-white/[0.08] border border-white/15 font-mono text-[9.5px] text-white">0.0 LOCKED</span>
            </div>

            <!-- 动画信号对照示波器 -->
            <div class="relative h-32 rounded-2xl bg-black/65 border border-white/[0.09] p-3 overflow-hidden mb-5">
              <div class="flex items-center justify-between font-mono text-[8.5px] text-zinc-500 mb-1">
                <span>RAW DRIFT: 0.4–2.4 km/h</span>
                <span class="text-white">KALMAN: 0.0</span>
              </div>
              <svg class="w-full h-20" viewBox="0 0 240 72" preserveAspectRatio="none">
                <line x1="0" y1="54" x2="240" y2="54" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3 3" />
                <!-- 原始毛刺噪点折线 -->
                <polyline
                  fill="none"
                  stroke="rgba(161,161,170,0.42)"
                  stroke-width="1.3"
                  points="0,42 18,22 34,48 52,18 68,44 86,28 104,50 122,20 140,46 158,26 176,49 194,16 212,42 230,30 240,38"
                />
                <!-- 卡尔曼死锁平滑激光白线 -->
                <path
                  d="M 0,54 L 240,54"
                  fill="none"
                  stroke="#ffffff"
                  stroke-width="2"
                  style="filter: drop-shadow(0 0 6px rgba(255,255,255,0.85));"
                />
              </svg>
              <!-- 流动扫描光束 -->
              <div class="absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none animate-kalman-scan"></div>
            </div>

            <h3 class="text-lg font-semibold text-white">
              {{ isEn ? 'Zero Stationary Drift & Auto Timer' : '静止零漂移，移动自动开始计时' }}
            </h3>
            <p class="text-[13px] text-zinc-400 mt-2 leading-relaxed">
              {{
                isEn
                  ? 'Adaptive Kalman smoothing locks readings to 0.0 at red lights and only counts duration during actual motion.'
                  : '等红灯或静止时自动死锁 0.0 读数不跳字；智能识别真实位移门槛，静止时不空转计时。'
              }}
            </p>
          </div>
        </article>

        <!-- Bento 3: 3D 扇形展开实体海报堆栈 -->
        <article class="rounded-3xl p-6 sm:p-7 spotlight-card flex flex-col justify-between group overflow-hidden" @mousemove="onSpotlightMove">
          <div>
            <div class="flex items-center justify-between mb-4">
              <span class="font-mono text-[11px] text-zinc-500">03 · WATERMARK STUDIO</span>
              <Camera class="w-4 h-4 text-zinc-400" />
            </div>

            <!-- 3D 扇形叠加迷你卡片堆 (hover 优雅散开) -->
            <div class="relative h-36 flex items-center justify-center mb-5 select-none">
              <!-- 左倾卡片: 钛金属 -->
              <div class="w-24 h-28 rounded-xl bg-gradient-to-b from-zinc-700/90 to-zinc-900 border border-white/20 shadow-xl p-2 flex flex-col justify-between absolute transition-transform duration-500 -rotate-12 -translate-x-10 group-hover:-rotate-[18deg] group-hover:-translate-x-14">
                <div class="font-mono text-[7px] text-zinc-300">TITANIUM</div>
                <div class="font-display text-lg text-white">348</div>
              </div>
              <!-- 右倾卡片: 暖砂金 -->
              <div class="w-24 h-28 rounded-xl bg-gradient-to-b from-[#332c22] to-[#13110e] border border-[#e2c799]/35 shadow-xl p-2 flex flex-col justify-between absolute transition-transform duration-500 rotate-12 translate-x-10 group-hover:rotate-[18deg] group-hover:translate-x-14">
                <div class="font-mono text-[7px] text-[#e2c799]">SAND</div>
                <div class="font-display text-lg text-[#f3dfb9]">118</div>
              </div>
              <!-- 中央主卡: 实景舷窗写真 -->
              <div class="w-28 h-32 rounded-xl overflow-hidden border border-white/35 shadow-[0_20px_40px_rgba(0,0,0,0.9)] p-2.5 flex flex-col justify-between relative z-10 transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-105 bg-black">
                <img src="/images/stratosphere-window.jpg" alt="Photo watermark" class="absolute inset-0 w-full h-full object-cover opacity-75" />
                <div class="relative z-10 font-mono text-[7px] text-white/80">● 1080×1350</div>
                <div class="relative z-10">
                  <div class="font-display text-2xl font-light text-white leading-none">885</div>
                  <div class="font-mono text-[6.5px] text-white/65 mt-0.5">MACH 0.82</div>
                </div>
              </div>
            </div>

            <h3 class="text-lg font-semibold text-white">
              {{ isEn ? 'Leica Photo Speed Cards' : '实景相机水印与 48 句走心旁白' }}
            </h3>
            <p class="text-[13px] text-zinc-400 mt-2 leading-relaxed">
              {{
                isEn
                  ? 'Import camera roll shots locally to render 1080×1350 obsidian, titanium, or sand certificates.'
                  : '浏览器本地直接合成 1080×1350 超清海报，支持导入舷窗与旅途实拍作为底图一键保存。'
              }}
            </p>
          </div>
        </article>

        <!-- Bento 4: 夜间前挡风玻璃透视摄影 + HUD 实时调色开关 -->
        <article class="rounded-3xl p-6 sm:p-7 spotlight-card flex flex-col justify-between overflow-hidden" @mousemove="onSpotlightMove">
          <div>
            <div class="flex items-center justify-between mb-3">
              <span class="font-mono text-[11px] text-zinc-500">04 · OPTICAL HUD</span>
              <div class="flex items-center space-x-1">
                <button
                  v-for="opt in hudTintOptions"
                  :key="opt.id"
                  type="button"
                  @click="activeHudTint = opt.id"
                  class="w-3.5 h-3.5 rounded-full border transition cursor-pointer"
                  :class="activeHudTint === opt.id ? 'scale-125 border-white' : 'border-white/30 opacity-60'"
                  :style="{ backgroundColor: opt.hex }"
                  :title="isEn ? opt.enLabel : opt.zhLabel"
                ></button>
              </div>
            </div>

            <!-- 夜间前挡实景缩略视窗 -->
            <div class="relative h-36 rounded-2xl overflow-hidden border border-white/[0.12] bg-black mb-5 flex items-center justify-center">
              <img
                src="/images/night-windshield.jpg"
                alt="Night Highway Windshield HUD"
                class="absolute inset-0 w-full h-full object-cover opacity-85"
              />
              <div class="relative z-10 text-center -mt-3">
                <div
                  class="font-display text-4xl font-[200] tracking-tight transition-all duration-300"
                  :style="{ color: activeHudColor.hex, textShadow: `0 0 22px ${activeHudColor.glow}` }"
                >
                  118
                </div>
                <div class="font-mono text-[8px] tracking-[0.26em] text-white/70">KM/H · HUD</div>
              </div>
            </div>

            <h3 class="text-lg font-semibold text-white">
              {{ isEn ? 'Windshield Optical HUD' : '前挡风玻璃光学镜像 HUD' }}
            </h3>
            <p class="text-[13px] text-zinc-400 mt-2 leading-relaxed">
              {{
                isEn
                  ? 'Pure black OLED background prevents nighttime glare; mirror horizontally for crisp glass projection.'
                  : '纯黑 OLED 底色杜绝夜间眩光，一键水平镜像翻转，点击上方圆点可预览三档光学高定色温。'
              }}
            </p>
          </div>
        </article>

        <!-- Bento 5: 纯本地硬件隔离数据舱工程图 -->
        <article class="rounded-3xl p-6 sm:p-7 spotlight-card flex flex-col justify-between overflow-hidden" @mousemove="onSpotlightMove">
          <div>
            <div class="flex items-center justify-between mb-4">
              <span class="font-mono text-[11px] text-zinc-500">05 · LOCAL ENCLAVE</span>
              <ShieldCheck class="w-4 h-4 text-zinc-400" />
            </div>

            <!-- 硬件本地封闭舱架构图 -->
            <div class="h-36 rounded-2xl bg-black/65 border border-white/[0.09] p-3.5 flex flex-col justify-between mb-5">
              <div class="p-2.5 rounded-xl bg-white/[0.06] border border-white/[0.16] flex items-center justify-between text-[9px] font-mono text-white">
                <span>GPS</span>
                <span class="text-zinc-500">→</span>
                <span>RAM</span>
                <span class="text-zinc-500">→</span>
                <span>CANVAS</span>
              </div>
              <div class="flex items-center space-x-2 my-1">
                <div class="flex-1 border-t border-dashed border-white/15"></div>
                <span class="font-mono text-[8px] px-2 py-0.5 rounded-full bg-white/[0.06] text-zinc-400 border border-white/10">ISOLATED · NO DB</span>
                <div class="flex-1 border-t border-dashed border-white/15"></div>
              </div>
              <div class="p-2 rounded-xl bg-black/50 border border-white/[0.06] flex items-center justify-between text-[9px] font-mono text-zinc-600">
                <span>CLOUD ROUTE UPLOAD</span>
                <span>0 BYTES</span>
              </div>
            </div>

            <h3 class="text-lg font-semibold text-white">
              {{ isEn ? '100% On-Device Privacy' : '零服务器轨迹 · 隐私绝对在手' }}
            </h3>
            <p class="text-[13px] text-zinc-400 mt-2 leading-relaxed">
              {{
                isEn
                  ? 'No phone number login, no route uploads. Every coordinate and photo stays strictly inside your device.'
                  : '无需注册登录，不收集任何经纬度轨迹，所有速度解算与照片合成全部停留在你手心的设备内。'
              }}
            </p>
          </div>
        </article>
      </div>
    </section>

    <div class="max-w-6xl mx-auto px-5 sm:px-8"><div class="hairline-divider"></div></div>

    <!-- 4.5 极简三列硬核参数对比表 -->
    <section id="compare" class="reveal-up relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <div class="mb-10">
        <div class="font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase mb-2">
          SPECIFICATION COMPARISON
        </div>
        <h2 class="font-display text-2xl sm:text-4xl font-medium metallic-text tracking-tight">
          {{ isEn ? 'Why Precision Travelers Switch to Velocity' : '为什么挑剔的出行者会换掉传统测速 App' }}
        </h2>
      </div>

      <div class="rounded-3xl overflow-hidden border border-white/[0.12] bg-[#0c0c10]/90 shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
        <div class="overflow-x-auto">
          <table class="w-full min-w-[600px] text-left border-collapse text-[13px]">
            <thead>
              <tr class="border-b border-white/[0.1] bg-white/[0.03]">
                <th class="py-4 px-5 font-mono text-[10.5px] tracking-[0.18em] text-zinc-500 uppercase w-[34%]">
                  {{ isEn ? 'CAPABILITY' : '核心维度' }}
                </th>
                <th class="py-4 px-5 bg-white/[0.06] border-x border-white/[0.1] w-[24%]">
                  <div class="flex items-center space-x-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_#fff]"></span>
                    <span class="font-mono text-xs font-semibold tracking-[0.18em] text-white">VELOCITY</span>
                  </div>
                </th>
                <th class="py-4 px-5 font-medium text-zinc-400 w-[21%]">
                  {{ isEn ? 'Typical Free Apps' : '常规免费测速 App' }}
                </th>
                <th class="py-4 px-5 font-medium text-zinc-400 w-[21%]">
                  {{ isEn ? 'Built-in Compass' : '系统自带指南针/海拔' }}
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/[0.06]">
              <tr v-for="row in comparisonRows" :key="row.label" class="hover:bg-white/[0.02] transition">
                <td class="py-3.5 px-5 text-zinc-300 font-medium">{{ row.label }}</td>
                <td class="py-3.5 px-5 bg-white/[0.045] border-x border-white/[0.08] text-white font-semibold">
                  <div class="inline-flex items-center space-x-1.5">
                    <Check class="w-3.5 h-3.5 text-[#e2c799] shrink-0" />
                    <span>{{ row.velocity }}</span>
                  </div>
                </td>
                <td class="py-3.5 px-5 text-zinc-500">{{ row.others }}</td>
                <td class="py-3.5 px-5 text-zinc-500">{{ row.builtin }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <div class="max-w-6xl mx-auto px-5 sm:px-8"><div class="hairline-divider"></div></div>

    <!-- 5. 硬件级多端拓展坞与徕卡取景框扫码台 -->
    <section id="download" class="reveal-up relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <div
        class="rounded-[34px] p-7 sm:p-11 bg-gradient-to-b from-[#17171c] to-[#0a0a0d] border border-white/[0.14] shadow-[0_32px_90px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.14)] grid grid-cols-1 lg:grid-cols-12 gap-9 items-center relative overflow-hidden"
      >
        <div class="lg:col-span-8 space-y-5 relative z-10">
          <div class="font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
            MULTI-PLATFORM HARDWARE DOCK · WEB · IOS · ANDROID
          </div>
          <h2 class="font-display text-2xl sm:text-4xl font-medium metallic-text tracking-tight whitespace-pre-line">
            {{ isEn ? 'Download Official Android APK,\nor Launch Instantly on Web' : 'Android 官方安装包直下，\n也支持网页即开即测' }}
          </h2>
          <p class="text-sm text-zinc-400 leading-relaxed max-w-2xl">
            {{
              isEn
                ? 'Android users can directly download and install the official signed APK package (v1.0.1) without any app store. iPhone users can add Velocity to Home Screen in 3 seconds or open the Web version anytime — all 100% offline-ready in Airplane Mode.'
                : '安卓手机可直接下载安装官方签名 APK 安装包（v1.0.1，内置原生卫星定位），装好即是独立原生软件；苹果 iPhone 用户可 3 秒添加到主屏幕或直接点开网页版，均可在万米高空飞行模式断网秒开。'
            }}
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
            <!-- Android APK Official Download -->
            <a
              :href="apkHref"
              :download="apkDownloadAttr"
              :target="apkTargetAttr"
              :rel="apkRelAttr"
              @click="handleApkDownloadClick"
              class="cta-shimmer p-[18px] rounded-2xl bg-white text-black text-left hover:bg-zinc-100 btn-spring block shadow-[0_14px_34px_rgba(255,255,255,0.15)]"
            >
              <div class="font-mono text-[10px] uppercase tracking-wider opacity-60">01 · ANDROID APP</div>
              <div class="text-sm font-semibold mt-1.5 flex items-center justify-between">
                <span>{{ isEn ? 'Download Android APK' : '下载 Android 安装包' }}</span>
                <Download class="w-4 h-4" />
              </div>
              <div class="text-[11px] opacity-70 mt-1">{{ isEn ? 'v1.0.1 Native GNSS · Direct Install' : `v1.0.1 国内高速通道 · 提取码 ${APK_LANZOU_PWD}` }}</div>
            </a>

            <!-- Instant Web App -->
            <button
              type="button"
              @click="$emit('launchApp')"
              class="p-[18px] rounded-2xl bg-[#101014] hover:bg-[#191920] border border-white/[0.15] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] text-white text-left btn-spring cursor-pointer"
            >
              <div class="font-mono text-[10px] uppercase tracking-wider text-zinc-400">02 · INSTANT WEB</div>
              <div class="text-sm font-semibold mt-1.5 flex items-center justify-between">
                <span>{{ isEn ? 'Launch Web App' : '立即使用网页版' }}</span>
                <ArrowUpRight class="w-4 h-4 text-zinc-300" />
              </div>
              <div class="text-[11px] text-zinc-400 mt-1">{{ isEn ? 'Open speedometer immediately' : '免安装直接进测速仪' }}</div>
            </button>

            <!-- iPhone / iOS & Beta -->
            <button
              type="button"
              @click="showDownloadModal = true"
              class="p-[18px] rounded-2xl bg-[#101014] hover:bg-[#191920] border border-white/[0.15] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] text-white text-left btn-spring cursor-pointer"
            >
              <div class="font-mono text-[10px] uppercase tracking-wider text-[#e2c799]">03 · IPHONE / IOS</div>
              <div class="text-sm font-semibold mt-1.5 flex items-center justify-between">
                <span>{{ isEn ? 'iPhone & TestFlight' : 'iPhone 安装与内测' }}</span>
                <ChevronRight class="w-4 h-4 text-zinc-300" />
              </div>
              <div class="text-[11px] text-zinc-400 mt-1">{{ isEn ? 'Home Screen App & Store Beta' : '3 秒装进桌面 / 商店内测' }}</div>
            </button>
          </div>

          <!-- Android 安全签名与权限透明铭牌 -->
          <details class="rounded-2xl bg-black/50 border border-white/[0.1] overflow-hidden group">
            <summary class="px-4 py-3 flex flex-wrap items-center justify-between gap-2 cursor-pointer list-none">
              <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono text-zinc-300">
                <Shield class="w-3.5 h-3.5 text-[#e2c799] shrink-0" />
                <span>v1.0.1 · 7.5 MB · Android 8.0+ · {{ isEn ? 'Zero Ads · Official Release Signature' : '零广告零后台 · 官方正式签名' }}</span>
              </div>
              <span class="text-[11px] text-zinc-400 group-hover:text-white inline-flex items-center space-x-1 whitespace-nowrap">
                <span>{{ isEn ? 'Permissions & SHA-256' : '查看权限清单与 SHA-256 校验' }}</span>
                <ChevronDown class="w-3.5 h-3.5 group-open:rotate-180 transition-transform" />
              </span>
            </summary>
            <div class="px-4 pb-4 pt-3 border-t border-white/[0.08] space-y-2.5 text-[11.5px] text-zinc-400">
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[10.5px]">
                <div class="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                  <div class="text-white">ACCESS_FINE_LOCATION</div>
                  <div class="text-zinc-500 mt-0.5 font-sans">{{ isEn ? 'Precision GPS speed & altitude' : '高精 GPS 测速与海拔' }}</div>
                </div>
                <div class="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                  <div class="text-white">ACCESS_COARSE_LOCATION</div>
                  <div class="text-zinc-500 mt-0.5 font-sans">{{ isEn ? 'Assisted location lock' : '辅助卫星定位' }}</div>
                </div>
                <div class="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                  <div class="text-white">INTERNET</div>
                  <div class="text-zinc-500 mt-0.5 font-sans">{{ isEn ? 'Optional font & update check' : '可选字体 / 版本更新' }}</div>
                </div>
              </div>
              <div class="text-[11px] text-zinc-300">
                {{ isEn ? 'Never accesses: Contacts · Photo storage · Call logs · Background tracking' : '绝不申请：不读取通讯录 · 不读取相册存储 · 不读取通话记录 · 不后台驻留' }}
              </div>
              <div class="p-2.5 rounded-xl bg-black/60 border border-white/[0.06] font-mono text-[10px] text-zinc-400 break-all">
                <span class="text-zinc-500 mr-1.5">SHA-256:</span>1bdb1fb6ea07356fd54493d9335f9d88a4ddd9a8cf711a340706141b42e5e8fd
              </div>
            </div>
          </details>
        </div>

        <!-- 右侧徕卡旁轴取景框双码切换底座 -->
        <div class="lg:col-span-4 flex flex-col items-center justify-center p-7 rounded-3xl bg-black/75 border border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_20px_50px_rgba(0,0,0,0.85)] text-center relative">
          <div class="inline-flex items-center p-1 rounded-full bg-white/[0.06] border border-white/[0.12] mb-4">
            <button
              type="button"
              @click="activeQrMode = 'apk'; playTactileTick(soundEnabled)"
              class="px-3 py-1 rounded-full text-[10.5px] font-medium transition cursor-pointer whitespace-nowrap"
              :class="activeQrMode === 'apk' ? 'bg-white text-black font-semibold' : 'text-zinc-400 hover:text-white'"
            >
              {{ isEn ? 'APK QR' : '安卓 APK 码' }}
            </button>
            <button
              type="button"
              @click="activeQrMode = 'web'; playTactileTick(soundEnabled)"
              class="px-3 py-1 rounded-full text-[10.5px] font-medium transition cursor-pointer whitespace-nowrap"
              :class="activeQrMode === 'web' ? 'bg-white text-black font-semibold' : 'text-zinc-400 hover:text-white'"
            >
              {{ isEn ? 'Web QR' : '网页测速码' }}
            </button>
          </div>

          <div class="relative p-3">
            <!-- 取景框四角准星 -->
            <span class="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-white/55"></span>
            <span class="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-white/55"></span>
            <span class="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-white/55"></span>
            <span class="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-white/55"></span>

            <div class="w-36 h-36 rounded-2xl bg-white p-2.5 shadow-[0_14px_40px_rgba(255,255,255,0.16)]">
              <img
                :src="activeQrMode === 'apk' ? apkQrSrc : '/qr-app.png'"
                :alt="activeQrMode === 'apk' ? 'QR Code for Android APK' : 'QR Code for Velocity Web App'"
                class="w-full h-full object-contain select-auto"
                style="-webkit-touch-callout: default;"
              />
            </div>
          </div>
          <div class="text-xs font-medium text-white mt-3.5 leading-relaxed">
            {{
              activeQrMode === 'apk'
                ? (isEn ? 'Long-press QR or scan with camera to get APK' : '长按二维码识别 / 手机相机扫码，直接下载安卓安装包')
                : (isEn ? 'Long-press QR or scan with camera to open app' : '长按二维码识别 / 相机扫码打开测速仪')
            }}
          </div>
          <div class="font-mono text-[10px] text-zinc-500 mt-1 whitespace-nowrap">
            {{
              activeQrMode === 'apk'
                ? (isEn ? 'Velocity-Android.apk · v1.0.1' : `Velocity-Android.apk · 提取码 ${APK_LANZOU_PWD}`)
                : 'velocitygps.dev/?app=1'
            }}
          </div>
          <button
            type="button"
            @click="copyApkLink"
            class="mt-3 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-[10.5px] font-medium text-zinc-300 hover:text-white btn-spring cursor-pointer inline-flex items-center space-x-1.5 whitespace-nowrap"
          >
            <Check v-if="copiedApkUrl" class="w-3 h-3 text-[#e2c799]" />
            <Copy v-else class="w-3 h-3" />
            <span>
              {{
                copiedApkUrl
                  ? (isEn ? 'APK Link Copied' : '已复制直链')
                  : (isEn ? 'Copy APK Link' : '复制 APK 下载直链')
              }}
            </span>
          </button>
        </div>
      </div>
    </section>

    <div class="max-w-6xl mx-auto px-5 sm:px-8"><div class="hairline-divider"></div></div>

    <!-- 6. 免费核心 vs 创始内测官金属铭牌对比 -->
    <section id="pricing" class="reveal-up relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <div class="font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase mb-2">
          ONE-TIME LIFETIME PASS · NO SUBSCRIPTION
        </div>
        <h2 class="font-display text-2xl sm:text-4xl font-medium metallic-text tracking-tight">
          {{ isEn ? 'Core Speedometer Free Forever. No Subscriptions.' : '核心测速永久免费，无任何月度订阅套路' }}
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto items-stretch">
        <!-- Standard Free -->
        <div class="rounded-3xl p-7 spotlight-card flex flex-col justify-between" @mousemove="onSpotlightMove">
          <div>
            <div class="flex items-center justify-between">
              <span class="font-mono text-xs text-zinc-400 uppercase tracking-widest">STANDARD</span>
              <span class="font-display text-2xl font-medium text-white">{{ isEn ? '$0' : '¥0' }}</span>
            </div>
            <h3 class="text-lg font-semibold text-white mt-2">{{ isEn ? 'Essential Instrument' : '标准测速版 · 永久免费' }}</h3>
            <ul class="mt-5 space-y-3 text-[13px] text-zinc-300">
              <li class="flex items-center space-x-2.5"><Check class="w-4 h-4 text-white shrink-0" /><span>{{ isEn ? 'Minimalist & 60-Tick Swiss Dial Views' : '极简巨幕数字与瑞士 60 刻度表盘双形态' }}</span></li>
              <li class="flex items-center space-x-2.5"><Check class="w-4 h-4 text-white shrink-0" /><span>{{ isEn ? 'WGS84 Altitude, G-Force & Offline Cache' : '飞行模式测速、几何海拔、推背感 G 值' }}</span></li>
              <li class="flex items-center space-x-2.5"><Check class="w-4 h-4 text-white shrink-0" /><span>{{ isEn ? 'Optical Windshield HUD & Obsidian Card' : '前挡玻璃 HUD 投影与曜石黑速度证书保存' }}</span></li>
            </ul>
          </div>
          <button
            type="button"
            @click="$emit('launchApp')"
            class="mt-8 w-full py-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 text-white text-xs font-semibold btn-spring cursor-pointer"
          >
            {{ isEn ? 'Start Measuring Free →' : '立即免费使用网页版 →' }}
          </button>
        </div>

        <!-- Founder Edition 倒角金属外框 -->
        <div
          class="p-[1.5px] rounded-[25.5px] shadow-[0_30px_80px_rgba(0,0,0,0.85)]"
          style="background: linear-gradient(140deg, rgba(226,199,153,0.48) 0%, rgba(255,255,255,0.14) 48%, rgba(226,199,153,0.22) 100%);"
        >
          <div class="h-full rounded-[24px] p-7 bg-gradient-to-b from-[#1a1918] via-[#101013] to-[#0b0b0e] flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center space-x-2">
                  <span class="px-2.5 py-0.5 rounded-full bg-white text-black font-mono text-[10px] font-bold uppercase tracking-wider">FOUNDER EDITION</span>
                  <span class="font-mono text-[10px] text-zinc-400">NO. 001 / 100</span>
                </div>
                <div class="text-right shrink-0">
                  <span class="font-mono text-xs text-zinc-500 line-through mr-1.5">{{ isEn ? '$2.99' : '¥18' }}</span>
                  <span class="font-display text-2xl font-semibold text-[#e2c799]">{{ isEn ? 'Beta Free' : '内测限免' }}</span>
                </div>
              </div>
              <h3 class="text-lg font-semibold text-white mt-2">{{ isEn ? 'Founding 100 Lifetime Pass' : '首批 100 位创始内测官礼遇' }}</h3>
              <ul class="mt-5 space-y-3 text-[13px] text-zinc-200">
                <li class="flex items-center space-x-2.5"><Check class="w-4 h-4 text-[#e2c799] shrink-0" /><span>{{ isEn ? 'Photo Watermark Studio (Overlay Live Speed)' : '实景相机水印：导入自己实拍图合成高定大片' }}</span></li>
                <li class="flex items-center space-x-2.5"><Check class="w-4 h-4 text-[#e2c799] shrink-0" /><span>{{ isEn ? 'Brushed Steel & Warm Sand Card Finishes' : '解锁「钛金属」与「暖砂金」高定证书材质' }}</span></li>
                <li class="flex items-center space-x-2.5"><Check class="w-4 h-4 text-[#e2c799] shrink-0" /><span>{{ isEn ? 'Exclusive FOUNDER EDITION Poster Engraving' : '海报左上角专属「FOUNDER」编号激光刻印与纯净底栏' }}</span></li>
              </ul>
            </div>
            <a
              href="/beta"
              class="cta-shimmer mt-8 w-full py-3 rounded-xl bg-white text-black text-xs font-semibold hover:bg-zinc-100 btn-spring text-center block shadow-[0_10px_28px_rgba(255,255,255,0.16)]"
            >
              {{ isEn ? 'Apply for Founding Beta Key →' : '申请内测席位 · 领取终身激活码 →' }}
            </a>
          </div>
        </div>
      </div>
    </section>

    <div class="max-w-4xl mx-auto px-5 sm:px-8"><div class="hairline-divider"></div></div>

    <!-- 7. SEO 双语常见问题 FAQ -->
    <section id="faq" class="reveal-up relative z-10 max-w-4xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
      <div class="text-center mb-10">
        <div class="font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase mb-2">FAQ</div>
        <h2 class="font-display text-2xl sm:text-3xl font-medium metallic-text tracking-tight">
          {{ isEn ? 'Frequently Asked Questions' : '常见问题解答' }}
        </h2>
      </div>

      <div class="space-y-3">
        <details
          v-for="(item, idx) in faqList"
          :key="idx"
          :open="idx === 0"
          class="rounded-2xl spotlight-card overflow-hidden group"
          @mousemove="onSpotlightMove"
        >
          <summary class="px-5 py-4 text-sm font-medium text-white cursor-pointer flex items-center justify-between list-none relative z-10">
            <span>{{ item.q }}</span>
            <ChevronDown class="w-4 h-4 text-zinc-400 group-open:rotate-180 transition-transform shrink-0 ml-3" />
          </summary>
          <div class="px-5 pb-4 pt-2 border-t border-white/[0.06] text-[13px] text-zinc-400 leading-relaxed relative z-10">
            {{ item.a }}
          </div>
        </details>
      </div>
    </section>

    <!-- 8. 官方页脚 (含场景指南与 SEO 内链) -->
    <footer class="relative z-10 border-t border-white/[0.08] pt-10 pb-28 md:pb-12 px-5 sm:px-8 bg-[#050507]/70">
      <div class="max-w-6xl mx-auto space-y-6">
        <!-- 场景指南内链行 (不干扰首页主体视觉，供访客与搜索引擎直达高意图静态专题页) -->
        <div class="pb-6 border-b border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <span class="font-mono text-[10.5px] tracking-[0.2em] uppercase text-zinc-500 shrink-0">
            {{ isEn ? 'GUIDES & DOWNLOADS' : '场景指南与下载' }}
          </span>
          <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-zinc-400">
            <a href="/airplane-speedometer" class="hover:text-white transition">{{ isEn ? 'Airplane Speedometer' : '飞机飞行模式测速' }}</a>
            <a href="/train-speed-test" class="hover:text-white transition">{{ isEn ? 'Bullet Train Speed' : '高铁实时测速' }}</a>
            <a href="/windshield-hud" class="hover:text-white transition">{{ isEn ? 'Windshield HUD' : '夜间前挡 HUD' }}</a>
            <a href="/download" class="hover:text-white transition text-zinc-200">{{ isEn ? 'Download Center (APK)' : '官方下载中心 (APK)' }}</a>
            <a href="/llms.txt" class="font-mono text-[11px] hover:text-white transition text-zinc-500">llms.txt</a>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div class="flex items-center space-x-2.5">
            <span class="w-1.5 h-1.5 rounded-full bg-white/80"></span>
            <span class="font-mono tracking-widest uppercase text-zinc-400">VELOCITY · HTTPS://VELOCITYGPS.DEV</span>
          </div>

          <div class="flex flex-wrap items-center justify-center gap-5">
            <button type="button" @click="$emit('launchApp')" class="text-zinc-300 hover:text-white transition cursor-pointer">
              {{ isEn ? 'Web App' : '网页测速仪' }}
            </button>
            <a href="/privacy" class="hover:text-white transition">{{ isEn ? 'Privacy Policy' : '隐私政策' }}</a>
            <a href="/support" class="hover:text-white transition">{{ isEn ? 'Support' : '技术支持' }}</a>
            <a href="/beta" class="hover:text-white transition">{{ isEn ? 'Founding Beta' : '内测登记' }}</a>
            <a href="https://github.com/sweesama/velocity-speed" target="_blank" rel="noopener" class="hover:text-white transition">GitHub</a>
            <a href="mailto:sweeyeah@gmail.com" class="hover:text-white transition">sweeyeah@gmail.com</a>
          </div>
        </div>
      </div>
    </footer>

    <!-- 下载与桌面安装引导弹窗 -->
    <Transition name="modal">
      <div
        v-if="showDownloadModal"
        class="fixed inset-0 z-50 bg-black/80 backdrop-blur-lg flex items-end sm:items-center justify-center p-0 sm:p-4"
        @click.self="showDownloadModal = false"
      >
        <div class="w-full max-w-md bg-[#121216] border border-white/[0.16] shadow-[0_30px_90px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.14)] rounded-t-[30px] sm:rounded-[30px] p-6 text-white animate-fade-in">
          <div class="flex items-center justify-between mb-4">
            <div>
              <div class="font-mono text-[10px] tracking-widest text-zinc-400 uppercase">INSTALL VELOCITY</div>
              <h3 class="text-lg font-semibold mt-0.5">
                {{ isEn ? 'Get Velocity on Your Phone' : '将 Velocity 装进手机' }}
              </h3>
            </div>
            <button
              type="button"
              @click="showDownloadModal = false"
              class="p-2 rounded-full bg-white/[0.07] text-zinc-400 hover:text-white btn-spring cursor-pointer"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <!-- 扫码区 (PNG 高清码，支持手机长按识别与切换 APK/网页码) -->
          <div class="p-4 rounded-2xl bg-black/60 border border-white/[0.1] flex items-center space-x-4 mb-4">
            <div class="w-24 h-24 rounded-xl bg-white p-1.5 shrink-0 shadow-lg">
              <img
                :src="modalQrMode === 'apk' ? apkQrSrc : '/qr-app.png'"
                :alt="modalQrMode === 'apk' ? 'Velocity Android APK QR Code' : 'Velocity Web App QR Code'"
                class="w-full h-full object-contain select-auto"
                style="-webkit-touch-callout: default;"
              />
            </div>
            <div class="min-w-0 flex-1">
              <div class="inline-flex items-center p-0.5 rounded-full bg-white/[0.06] border border-white/[0.1] mb-2">
                <button
                  type="button"
                  @click="modalQrMode = 'apk'"
                  class="px-2.5 py-0.5 rounded-full text-[10px] font-medium transition cursor-pointer whitespace-nowrap"
                  :class="modalQrMode === 'apk' ? 'bg-white text-black font-semibold' : 'text-zinc-400 hover:text-white'"
                >
                  {{ isEn ? 'APK QR' : 'APK 码' }}
                </button>
                <button
                  type="button"
                  @click="modalQrMode = 'web'"
                  class="px-2.5 py-0.5 rounded-full text-[10px] font-medium transition cursor-pointer whitespace-nowrap"
                  :class="modalQrMode === 'web' ? 'bg-white text-black font-semibold' : 'text-zinc-400 hover:text-white'"
                >
                  {{ isEn ? 'Web QR' : '网页码' }}
                </button>
              </div>
              <div class="text-xs font-semibold text-white">
                {{
                  modalQrMode === 'apk'
                    ? (isEn ? 'Long-press or Scan for APK' : '长按识别二维码 / 相机扫码')
                    : (isEn ? 'Long-press or Scan for Web App' : '长按识别二维码 / 打开测速仪')
                }}
              </div>
              <p class="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">
                {{
                  modalQrMode === 'apk'
                    ? (isEn ? 'Direct official signed Android APK download.' : '扫码或长按即可直接下载安卓正式安装包。')
                    : (isEn ? 'Open velocitygps.dev/?app=1 and add to Home Screen.' : '扫码打开网页版，添加到主屏幕即可离线使用。')
                }}
              </p>
            </div>
          </div>

          <!-- 双端安装步骤 -->
          <div class="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] space-y-2 text-[11.5px] text-zinc-300 mb-4">
            <div class="flex items-center justify-between gap-2">
              <span class="font-semibold text-white">iPhone (Safari)</span>
              <span class="text-zinc-400">{{ isEn ? 'Share › Add to Home Screen' : '底部「分享」›「添加到主屏幕」' }}</span>
            </div>
            <div class="h-px bg-white/[0.06]"></div>
            <div class="flex items-center justify-between gap-2">
              <span class="font-semibold text-white">Android (Chrome)</span>
              <span class="text-zinc-400">{{ isEn ? 'Menu › Install App' : '右上角菜单 ›「安装应用」' }}</span>
            </div>
          </div>

          <div class="space-y-2.5">
            <a
              :href="apkHref"
              :download="apkDownloadAttr"
              :target="apkTargetAttr"
              :rel="apkRelAttr"
              @click="handleApkDownloadClick"
              class="cta-shimmer w-full py-3.5 px-4 rounded-xl bg-white text-black font-semibold text-xs hover:bg-zinc-100 btn-spring flex items-center justify-center space-x-2 shadow-[0_10px_28px_rgba(255,255,255,0.16)]"
            >
              <Download class="w-4 h-4 stroke-[2.1]" />
              <span>{{ isEn ? 'Download Android APK (v1.0.1 · 7.5 MB)' : '下载 Android 正式安装包 (.apk · 7.5 MB)' }}</span>
            </a>

            <button
              type="button"
              @click="copyApkLink"
              class="w-full py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-zinc-300 hover:text-white text-[11px] font-medium btn-spring cursor-pointer flex items-center justify-center space-x-1.5"
            >
              <Check v-if="copiedApkUrl" class="w-3.5 h-3.5 text-[#e2c799]" />
              <Copy v-else class="w-3.5 h-3.5" />
              <span>
                {{
                  copiedApkUrl
                    ? (isEn ? 'Direct APK Link Copied' : '已复制 APK 下载直链')
                    : (isEn ? 'Copy Direct APK Download Link' : '复制 APK 下载直链')
                }}
              </span>
            </button>

            <div class="text-center text-[10.5px] text-zinc-400">
              {{
                isEn
                  ? 'v1.0.1 · 7.5 MB · Zero Ads · Location Permission Only'
                  : `v1.0.1 · 7.5 MB · 国内蓝奏高速通道 · 提取码 ${APK_LANZOU_PWD}（点击已自动复制）`
              }}
            </div>
            <div class="text-center text-[10.5px] text-zinc-500">
              {{ isEn ? 'Android 8.0+ · Signed official release package' : '微信内如无法下载，请点右上角「在浏览器中打开」即可直装' }}
            </div>

            <button
              v-if="hasNativeInstallPrompt"
              type="button"
              @click="triggerNativeInstall"
              class="w-full py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white font-medium text-xs btn-spring cursor-pointer"
            >
              {{ isEn ? 'Install Web Shortcut Directly' : '添加轻量桌面快捷 App' }}
            </button>

            <button
              type="button"
              @click="showDownloadModal = false; $emit('launchApp')"
              class="w-full py-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white font-semibold text-xs btn-spring cursor-pointer"
            >
              {{ isEn ? 'Open Live Web App Now →' : '直接进入网页版测速仪 →' }}
            </button>

            <a
              href="/beta"
              class="w-full py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-zinc-300 text-xs font-medium text-center block transition"
            >
              {{ isEn ? 'Join iOS TestFlight / Google Play Beta' : '预约 iOS TestFlight & Google Play 商店内测版' }}
            </a>
          </div>
        </div>
      </div>
    </Transition>

    <!-- 微信 / App 内置浏览器下载拦截引导浮层 -->
    <Transition name="modal">
      <div
        v-if="showInAppBrowserTip"
        class="fixed inset-0 z-[60] bg-black/88 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-white"
        @click.self="showInAppBrowserTip = false"
      >
        <!-- 右上角箭头指示 -->
        <div class="fixed top-4 right-5 flex flex-col items-end pointer-events-none">
          <div class="flex items-center space-x-1.5 text-[#e2c799] font-mono text-xs mb-1">
            <span>{{ isEn ? 'Tap "···" here' : '点右上角「···」' }}</span>
            <ArrowUpRight class="w-5 h-5 stroke-[2.2]" />
          </div>
          <div class="text-[11px] text-zinc-300 bg-[#15151a] border border-white/[0.16] rounded-full px-3 py-1">
            {{ isEn ? 'Choose "Open in Browser"' : '选择「在浏览器中打开」' }}
          </div>
        </div>

        <div class="w-full max-w-sm rounded-[28px] bg-[#121216] border border-[#e2c799]/35 shadow-[0_30px_90px_rgba(0,0,0,0.95)] p-6 text-center space-y-4">
          <div class="w-11 h-11 rounded-2xl bg-[#e2c799]/15 border border-[#e2c799]/30 mx-auto flex items-center justify-center">
            <Download class="w-5 h-5 text-[#e2c799]" />
          </div>
          <div>
            <h3 class="text-base font-semibold text-white">
              {{ isEn ? 'Open in System Browser to Download' : '请在系统浏览器中下载安装包' }}
            </h3>
            <p class="text-[12.5px] text-zinc-400 mt-2 leading-relaxed">
              {{
                isEn
                  ? 'In-app browsers (WeChat, QQ, Douyin, Xiaohongshu) block direct .apk downloads. Tap "···" in the top right and select "Open in Browser", or copy the link below.'
                  : '微信 / QQ / 抖音 / 小红书内置浏览器会拦截 .apk 安装包下载。请点击右上角「···」→「在浏览器中打开」，或一键复制直链到浏览器下载。'
              }}
            </p>
          </div>
          <div class="space-y-2.5 pt-1">
            <button
              type="button"
              @click="copyApkLink"
              class="w-full py-3 rounded-xl bg-white text-black text-xs font-semibold hover:bg-zinc-100 btn-spring cursor-pointer flex items-center justify-center space-x-2"
            >
              <Check v-if="copiedApkUrl" class="w-4 h-4" />
              <Copy v-else class="w-4 h-4" />
              <span>
                {{
                  copiedApkUrl
                    ? (isEn ? 'Copied! Paste in Browser' : '已复制，去系统浏览器粘贴下载')
                    : (isEn ? 'Copy APK Download Link' : '复制 APK 下载链接')
                }}
              </span>
            </button>
            <a
              :href="apkHref"
              :download="apkDownloadAttr"
              :target="apkTargetAttr"
              :rel="apkRelAttr"
              class="w-full py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-zinc-300 text-xs font-medium text-center block transition"
            >
              {{ isEn ? 'Try direct download anyway' : '仍要尝试直接下载' }}
            </a>
            <button
              type="button"
              @click="showInAppBrowserTip = false"
              class="w-full py-2 text-[11.5px] text-zinc-500 hover:text-zinc-300 cursor-pointer"
            >
              {{ isEn ? 'Close' : '关闭' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- 移动端底部悬浮轻转化栏 (下滑后显示，打开弹窗时自动隐藏，始终保留一键下载 APK 入口) -->
    <Transition name="modal">
      <div
        v-if="showStickyMobileBar && !showDownloadModal && !showInAppBrowserTip"
        class="fixed bottom-4 inset-x-4 z-30 md:hidden px-3.5 py-2.5 rounded-full bg-[#0f0f14]/90 backdrop-blur-2xl border border-white/[0.16] shadow-[0_18px_46px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.14)] flex items-center justify-between gap-2.5"
      >
        <div class="flex items-center space-x-2 min-w-0">
          <span class="w-2 h-2 rounded-full bg-white shadow-[0_0_8px_#fff] shrink-0"></span>
          <div class="min-w-0 leading-tight">
            <div class="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-white">VELOCITY</div>
            <div class="text-[10px] text-zinc-400 truncate">
              {{
                devicePlatform === 'android'
                  ? (isEn ? 'v1.0.1 · 7.5 MB · Zero Ads' : 'v1.0.1 · 7.5 MB · 零广告')
                  : (isEn ? 'Offline Airplane Mode' : '离线飞行模式可用')
              }}
            </div>
          </div>
        </div>

        <div class="flex items-center space-x-1.5 shrink-0">
          <template v-if="devicePlatform === 'android'">
            <button
              type="button"
              @click="$emit('launchApp')"
              class="px-3 py-1.5 rounded-full bg-white/[0.08] border border-white/[0.14] text-zinc-200 text-[11px] font-medium whitespace-nowrap btn-spring cursor-pointer"
            >
              {{ isEn ? 'Web' : '网页版' }}
            </button>
            <a
              :href="apkHref"
              :download="apkDownloadAttr"
              :target="apkTargetAttr"
              :rel="apkRelAttr"
              @click="handleApkDownloadClick"
              class="px-3.5 py-1.5 rounded-full bg-white text-black text-[11.5px] font-semibold whitespace-nowrap btn-spring"
            >
              {{ isEn ? 'Get APK' : '下载 APK' }}
            </a>
          </template>
          <template v-else>
            <a
              :href="apkHref"
              :download="apkDownloadAttr"
              :target="apkTargetAttr"
              :rel="apkRelAttr"
              @click="handleApkDownloadClick"
              class="px-3 py-1.5 rounded-full bg-white/[0.08] border border-white/[0.14] text-zinc-200 text-[11px] font-medium whitespace-nowrap btn-spring"
            >
              {{ isEn ? 'Get APK' : '下载 APK' }}
            </a>
            <button
              type="button"
              @click="$emit('launchApp')"
              class="px-3.5 py-1.5 rounded-full bg-white text-black text-[11.5px] font-semibold whitespace-nowrap btn-spring cursor-pointer"
            >
              {{ isEn ? 'Open App' : '立即测速' }}
            </button>
          </template>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { AppSettings } from '../types'
import { getSpeedViralInsight } from '../services/i18n'
import { playTactileTick } from '../services/audioCallouts'
import { APK_LANZOU_PWD, getApkDownloadUrl, getApkCopyText } from '../config/downloads'
import {
  ArrowRight,
  ArrowUpRight,
  Gauge,
  Smartphone,
  Award,
  SlidersHorizontal,
  RefreshCw,
  Plane,
  Activity,
  Camera,
  Maximize2,
  ShieldCheck,
  Shield,
  Download,
  Copy,
  ChevronRight,
  ChevronDown,
  Check,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X
} from 'lucide-vue-next'

const props = defineProps<{
  settings: AppSettings
}>()

const emit = defineEmits<{
  (e: 'launchApp'): void
  (e: 'toggleLanguage'): void
}>()

const isEn = computed(() => props.settings.language === 'en')

const activeHeroScreen = ref(0)
const simSpeedKmh = ref(885.4)
const isSimulating = ref(false)
const soundEnabled = ref(true)
const simGForce = ref(0.04)
const activeHudTint = ref<'white' | 'titanium' | 'champagne'>('white')
const activeQrMode = ref<'apk' | 'web'>('apk')
const devicePlatform = ref<'android' | 'ios' | 'desktop'>('desktop')
const showStickyMobileBar = ref(false)

const selectedTierIndex = ref(3)
const playgroundVariant = ref(0)
const activeCardMaterial = ref<'obsidian' | 'titanium' | 'sand' | 'photo'>('photo')

const apkHref = computed(() => getApkDownloadUrl(props.settings.language))
const apkCopyText = computed(() => getApkCopyText(props.settings.language))
const apkDownloadAttr = computed(() => (isEn.value ? 'Velocity-Android.apk' : undefined))
const apkTargetAttr = computed(() => (isEn.value ? undefined : '_blank'))
const apkRelAttr = computed(() => (isEn.value ? undefined : 'noopener noreferrer'))
const apkQrSrc = computed(() => (isEn.value ? '/qr-apk.png' : '/qr-apk-zh.png'))
const isInAppBrowser = ref(false)
const showInAppBrowserTip = ref(false)
const copiedApkUrl = ref(false)
const modalQrMode = ref<'apk' | 'web'>('apk')
const showDownloadModal = ref(false)
const hasNativeInstallPrompt = ref(false)
let deferredPrompt: any = null
let simRafId: number | null = null
let lastSliderTickBucket = -1
let copyResetTimer: number | null = null

function handleApkDownloadClick(e: Event) {
  if (!isEn.value) {
    try {
      navigator.clipboard?.writeText(APK_LANZOU_PWD).catch(() => {})
    } catch {
      // ignore
    }
  }
  if (isInAppBrowser.value) {
    e.preventDefault()
    showInAppBrowserTip.value = true
  }
}

async function copyApkLink() {
  const targetText = apkCopyText.value
  let ok = false
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(targetText)
      ok = true
    }
  } catch {
    ok = false
  }
  if (!ok) {
    try {
      const ta = document.createElement('textarea')
      ta.value = targetText
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.focus()
      ta.select()
      ok = document.execCommand('copy')
      document.body.removeChild(ta)
    } catch {
      ok = false
    }
  }
  if (ok) {
    copiedApkUrl.value = true
    if (copyResetTimer) window.clearTimeout(copyResetTimer)
    copyResetTimer = window.setTimeout(() => {
      copiedApkUrl.value = false
    }, 2500)
  }
}

const simInt = computed(() => Math.floor(simSpeedKmh.value))
const simDec = computed(() => Math.floor((simSpeedKmh.value % 1) * 10))
const simMach = computed(() => (simSpeedKmh.value / 1080).toFixed(2))
const simPeak = computed(() => Math.max(892, Math.round(simSpeedKmh.value)))
const simAltM = computed(() => {
  const s = simSpeedKmh.value
  if (s < 5) return 12
  if (s < 220) return Math.round(12 + (s / 220) * 150)
  return Math.round(162 + ((s - 220) / 665.4) * 10438)
})

function cancelSim() {
  if (simRafId !== null) {
    window.cancelAnimationFrame(simRafId)
    simRafId = null
  }
  isSimulating.value = false
}

function triggerTakeoffSim() {
  playTactileTick(soundEnabled.value)
  cancelSim()
  isSimulating.value = true
  const start = performance.now()
  const durationMs = 4200
  const targetKmh = 885.4
  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

  const step = (now: number) => {
    const progress = Math.min(1, (now - start) / durationMs)
    const speed = targetKmh * easeInOutCubic(progress)
    simSpeedKmh.value = speed
    simGForce.value =
      speed >= 50 && speed <= 320
        ? 0.38
        : speed > 320 && speed < 820
          ? 0.16
          : 0.04
    if (progress < 1) {
      simRafId = window.requestAnimationFrame(step)
    } else {
      simSpeedKmh.value = targetKmh
      simGForce.value = 0.04
      isSimulating.value = false
      simRafId = null
    }
  }
  simRafId = window.requestAnimationFrame(step)
}

function onSliderInput(e: Event) {
  cancelSim()
  const val = Number((e.target as HTMLInputElement).value)
  const clamped = Math.max(0, Math.min(900, Number.isFinite(val) ? val : 0))
  simSpeedKmh.value = clamped
  simGForce.value =
    clamped >= 50 && clamped <= 320 ? 0.32 : clamped > 320 && clamped < 820 ? 0.14 : 0.04
  const bucket = Math.floor(clamped / 25)
  if (bucket !== lastSliderTickBucket) {
    lastSliderTickBucket = bucket
    playTactileTick(soundEnabled.value)
  }
}

function onScroll() {
  showStickyMobileBar.value = window.scrollY > 460
}

// 3D 视差控制状态 (移动端保持平面 0° 零偏移，桌面端呈现精巧工程斜角并随指针呼吸)
const isCoarsePointer = ref(false)
const heroTilt = ref({ rx: 3.5, ry: -9 })
const cardTilt = ref({ rx: 0, ry: 0 })

let revealObserver: IntersectionObserver | null = null

function updatePointerCapable() {
  if (typeof window === 'undefined') return
  isCoarsePointer.value =
    window.matchMedia?.('(pointer: coarse)').matches || window.innerWidth < 1024
  if (isCoarsePointer.value) {
    heroTilt.value = { rx: 0, ry: 0 }
    cardTilt.value = { rx: 0, ry: 0 }
  } else {
    heroTilt.value = { rx: 3.5, ry: -9 }
  }
}

function onHeroStageMove(e: MouseEvent) {
  if (isCoarsePointer.value) return
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const nx = (e.clientX - rect.left) / rect.width - 0.5
  const ny = (e.clientY - rect.top) / rect.height - 0.5
  heroTilt.value = {
    rx: Number((3.5 - ny * 10).toFixed(2)),
    ry: Number((-9 + nx * 13).toFixed(2))
  }
}

function onHeroStageLeave() {
  heroTilt.value = isCoarsePointer.value ? { rx: 0, ry: 0 } : { rx: 3.5, ry: -9 }
}

const heroStageStyle = computed(() => {
  if (isCoarsePointer.value) return {}
  return {
    transform: `rotateX(${heroTilt.value.rx}deg) rotateY(${heroTilt.value.ry}deg)`
  }
})

function onCardStageMove(e: MouseEvent) {
  if (isCoarsePointer.value) return
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const nx = (e.clientX - rect.left) / rect.width - 0.5
  const ny = (e.clientY - rect.top) / rect.height - 0.5
  cardTilt.value = {
    rx: Number((-ny * 7).toFixed(2)),
    ry: Number((nx * 8).toFixed(2))
  }
}

function onCardStageLeave() {
  cardTilt.value = { rx: 0, ry: 0 }
}

const cardStageStyle = computed(() => {
  if (isCoarsePointer.value) return {}
  return {
    transform: `rotateX(${cardTilt.value.rx}deg) rotateY(${cardTilt.value.ry}deg)`
  }
})

function onSpotlightMove(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement | null
  if (!el) return
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${Math.round(e.clientX - rect.left)}px`)
  el.style.setProperty('--my', `${Math.round(e.clientY - rect.top)}px`)
}

function onBeforeInstallPrompt(e: Event) {
  e.preventDefault()
  deferredPrompt = e
  hasNativeInstallPrompt.value = true
}

onMounted(() => {
  if (typeof navigator !== 'undefined') {
    const ua = navigator.userAgent || ''
    isInAppBrowser.value = /MicroMessenger|QQ\/|Weibo|aweme|BytedanceWebview|xhs|DingTalk/i.test(ua)
    if (/Android|HarmonyOS|OpenHarmony|HMSCore/i.test(ua)) {
      devicePlatform.value = 'android'
    } else if (/iPhone|iPad|iPod/i.test(ua)) {
      devicePlatform.value = 'ios'
    } else {
      devicePlatform.value = 'desktop'
    }
  }
  updatePointerCapable()
  window.addEventListener('resize', updatePointerCapable)
  window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  const sections = document.querySelectorAll('.reveal-up')
  if (typeof IntersectionObserver !== 'undefined') {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible')
            revealObserver?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
    sections.forEach((sec) => revealObserver?.observe(sec))
  } else {
    sections.forEach((sec) => sec.classList.add('reveal-visible'))
  }
})

onUnmounted(() => {
  window.removeEventListener('resize', updatePointerCapable)
  window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt)
  window.removeEventListener('scroll', onScroll)
  if (copyResetTimer) window.clearTimeout(copyResetTimer)
  cancelSim()
  revealObserver?.disconnect()
})

async function triggerNativeInstall() {
  if (!deferredPrompt) return
  deferredPrompt.prompt()
  await deferredPrompt.userChoice
  deferredPrompt = null
  hasNativeInstallPrompt.value = false
  showDownloadModal.value = false
}

const heroBadgeTop = computed(() => {
  switch (activeHeroScreen.value) {
    case 1:
      return { kicker: 'CHRONOGRAPH', value: '60 TICKS · 60 FPS' }
    case 2:
      return { kicker: 'EXPORT STUDIO', value: '1080 × 1350 HD' }
    case 3:
      return { kicker: 'OLED OPTICS', value: '0% NIGHT GLARE' }
    default:
      return { kicker: 'WGS84 ALTITUDE', value: `${simAltM.value.toLocaleString()} m · REAL` }
  }
})

const heroBadgeBottom = computed(() => {
  switch (activeHeroScreen.value) {
    case 1:
      return { kicker: 'KALMAN FILTER', value: `+${simGForce.value.toFixed(2)} G · LOCK` }
    case 2:
      return { kicker: 'SERIAL STAMP', value: 'FOUNDER EDITION' }
    case 3:
      return { kicker: 'REFLECTION', value: 'MIRROR OPTICS' }
    default:
      return simSpeedKmh.value >= 270
        ? { kicker: 'CRUISE VELOCITY', value: `MACH ${simMach.value} · LOCK` }
        : simSpeedKmh.value >= 5
          ? { kicker: 'FLIGHT PHASE', value: 'TAKEOFF RAMP' }
          : { kicker: 'STATUS', value: 'STATIONARY · 0.0' }
  }
})

const hudTintOptions: Array<{
  id: 'white' | 'titanium' | 'champagne'
  zhLabel: string
  enLabel: string
  hex: string
  glow: string
}> = [
  { id: 'white', zhLabel: '光学白', enLabel: 'White', hex: '#ffffff', glow: 'rgba(255,255,255,0.45)' },
  { id: 'titanium', zhLabel: '钛金属', enLabel: 'Titanium', hex: '#cbd5e1', glow: 'rgba(203,213,225,0.4)' },
  { id: 'champagne', zhLabel: '香槟金', enLabel: 'Gold', hex: '#e2c799', glow: 'rgba(226,199,153,0.5)' }
]

const activeHudColor = computed(
  () => hudTintOptions.find((o) => o.id === activeHudTint.value) || hudTintOptions[0]
)

const cardMaterials: Array<{
  id: 'obsidian' | 'titanium' | 'sand' | 'photo'
  zhName: string
  enName: string
  swatch: string
}> = [
  { id: 'photo', zhName: '实景舷窗', enName: 'Cabin Photo', swatch: 'linear-gradient(135deg,#2a3a52,#0c0f16)' },
  { id: 'obsidian', zhName: '曜石黑', enName: 'Obsidian', swatch: 'linear-gradient(135deg,#232329,#08080a)' },
  { id: 'titanium', zhName: '拉丝钛', enName: 'Titanium', swatch: 'linear-gradient(135deg,#73737e,#25252b)' },
  { id: 'sand', zhName: '暖砂金', enName: 'Warm Sand', swatch: 'linear-gradient(135deg,#c9ab78,#2c251c)' }
]

const cardSurfaceStyle = computed(() => {
  switch (activeCardMaterial.value) {
    case 'titanium':
      return {
        background: 'linear-gradient(145deg, #2b2c34 0%, #16171c 48%, #0e0e12 100%)',
        borderColor: 'rgba(255,255,255,0.28)'
      }
    case 'sand':
      return {
        background: 'linear-gradient(145deg, #27211a 0%, #171411 52%, #0e0c0a 100%)',
        borderColor: 'rgba(226,199,153,0.36)'
      }
    case 'obsidian':
      return {
        background: 'linear-gradient(160deg, #16171d 0%, #09090c 60%, #050507 100%)',
        borderColor: 'rgba(255,255,255,0.16)'
      }
    case 'photo':
    default:
      return {
        background: '#08090c',
        borderColor: 'rgba(255,255,255,0.24)'
      }
  }
})

const heroDeviceTabs = computed(() =>
  isEn.value
    ? [
        { id: 'minimal', label: 'Speed' },
        { id: 'dial', label: 'Dial' },
        { id: 'card', label: 'Card' },
        { id: 'hud', label: 'HUD' }
      ]
    : [
        { id: 'minimal', label: '极简测速' },
        { id: 'dial', label: '瑞士表盘' },
        { id: 'card', label: '高空证书' },
        { id: 'hud', label: '光学 HUD' }
      ]
)

const previewDialTicks = computed(() => {
  const ticks = []
  const total = 60
  const activeCount = Math.round((simSpeedKmh.value / 900) * total)
  for (let i = 0; i <= total; i++) {
    const major = i % 5 === 0
    const rad = ((135 + (i / total) * 270) * Math.PI) / 180
    const r2 = 104
    const r1 = major ? 92 : 97
    ticks.push({
      i,
      major,
      active: i <= activeCount,
      x1: 120 + r1 * Math.cos(rad),
      y1: 120 + r1 * Math.sin(rad),
      x2: 120 + r2 * Math.cos(rad),
      y2: 120 + r2 * Math.sin(rad)
    })
  }
  return ticks
})

const comparisonRows = computed(() =>
  isEn.value
    ? [
        { label: 'Airplane Mode Speed & Altitude', velocity: 'WGS84 Real (10,600 m)', others: 'Often blank or fake', builtin: 'Cabin pressure (~2,100 m)' },
        { label: 'Ads & Interstitial Popups', velocity: 'Zero Ads Forever', others: 'Frequent full-screen ads', builtin: 'None' },
        { label: 'Location & Photo Privacy', velocity: '100% On-Device', others: 'Account & cloud sync', builtin: 'On-Device' },
        { label: 'Installer Package Size', velocity: '7.5 MB APK', others: '80–160 MB', builtin: 'System built-in' },
        { label: 'Stationary Drift Lock', velocity: 'Kalman 0.0 Lock', others: 'Jumps 2–5 km/h', builtin: 'No speedometer' },
        { label: 'Pricing Model', velocity: 'Core Free · No Sub', others: '$4.99/mo subscription', builtin: 'Free' }
      ]
    : [
        { label: '飞行模式测速与真实海拔', velocity: 'WGS84 真海拔 (10,600 m)', others: '常无数据或偏移', builtin: '仅读机舱气压 (~2,100 m)' },
        { label: '广告与开屏弹窗', velocity: '永久零广告', others: '频繁开屏 / 插屏广告', builtin: '无广告' },
        { label: '轨迹与实景照片隐私', velocity: '100% 留存本地', others: '需登录 / 云端上传', builtin: '本地处理' },
        { label: '安装包体积', velocity: '7.5 MB 极简直装', others: '80–160 MB', builtin: '系统预置' },
        { label: '静止防漂移锁死', velocity: '卡尔曼 0.0 死锁', others: '原地跳字 2–5 km/h', builtin: '无测速功能' },
        { label: '收费方式', velocity: '核心永久免费 · 无订阅', others: '常见包月订阅', builtin: '免费' }
      ]
)

const playgroundTiers = computed(() =>
  isEn.value
    ? [
        { kmh: 0, tag: 'STATIONARY', title: 'Mentally on PTO' },
        { kmh: 35, tag: 'CITY RIDE', title: 'Beat Traffic' },
        { kmh: 348, tag: 'BULLET TRAIN', title: 'Glide on Rails' },
        { kmh: 885, tag: 'STRATOSPHERE', title: '36,000 ft Cruise' }
      ]
    : [
        { kmh: 0, tag: '带薪静止', title: '工位灵魂度假' },
        { kmh: 35, tag: '城市骑行', title: '晚高峰破风' },
        { kmh: 348, tag: '复兴号高铁', title: '贴地飞行体验' },
        { kmh: 885, tag: '万米客机', title: '平流层巡航' }
      ]
)

const livePlaygroundInsight = computed(() => {
  const kmh = playgroundTiers.value[selectedTierIndex.value].kmh
  return getSpeedViralInsight(kmh, props.settings.language, playgroundVariant.value)
})

const faqList = computed(() =>
  isEn.value
    ? [
        {
          q: 'Does Velocity really work on airplanes in Airplane Mode?',
          a: 'Yes. Phone GPS receivers listen passively to satellite signals without needing cellular data or Wi-Fi. Because aircraft fuselages are aluminum/carbon-fiber, hold your phone right against the cabin window glass for 10–30 seconds to lock ground speed and true geometric altitude.'
        },
        {
          q: 'Does it upload my location or route history anywhere?',
          a: 'Never. Velocity has no user accounts and no backend database. All Doppler speed smoothing, altitude readouts, and photo watermark compositions run 100% locally inside your browser or device memory.'
        },
        {
          q: 'How is this different from phone barometers in pressurized cabins?',
          a: 'Standard barometer altimeters read fake cabin pressure (usually stuck around 2,000 meters even at 10,600 meters). Velocity reads direct WGS84 geometric satellite elevation.'
        },
        {
          q: 'Can I download and install a real phone app?',
          a: 'Yes! Android users can click "Download Android APK" directly on the homepage to install the official signed Velocity-Android.apk (no Google Play required). On iPhone, Safari Share > Add to Home Screen installs an offline full-screen app immediately, or you can join iOS TestFlight via /beta.html.'
        },
        {
          q: 'What does the Founding Beta Pass include?',
          a: 'Our core speedometer, dial, HUD, and obsidian speed card are free forever. Founding Beta testers who join via /beta.html receive a lifetime key ($2.99 value) unlocking Photo Watermark Studio, Titanium & Sand finishes, and the FOUNDER EDITION poster badge.'
        },
        {
          q: 'How do I use Windshield HUD mode safely?',
          a: 'Tap HUD in the top-right corner of the speedometer, toggle Mirror On, and place your phone flat on the dashboard beneath your windshield at night so the glass reflects crisp upright numerals.'
        }
      ]
    : [
        {
          q: '在飞机上开了飞行模式、完全没有网络，真的能测出速度和海拔吗？',
          a: '完全可以。手机卫星定位芯片属于纯被动接收信号，不需要任何蜂窝流量或机上 Wi-Fi。因为客机金属外壳会屏蔽信号，测速时只需将手机贴近客舱舷窗玻璃 10–30 秒，即可稳定锁定巡航地速（如 885 km/h）与真实空间海拔。'
        },
        {
          q: '为什么飞到一万米高空，自带指南针海拔显示只有两千多米，而 Velocity 能显示一万米？',
          a: '手机自带传感器默认依赖气压计，而客舱内有增压系统，气压等效约 2,000 米。Velocity 直接读取卫星几何高度（WGS84），能测出真实的万米巡航高度。'
        },
        {
          q: '有安卓安装包可以下载吗？苹果手机怎么当成 App 来用？',
          a: '有的！安卓用户直接在官网点击「下载 Android 安装包」，即可获取官方签名的 Velocity-Android.apk 直接安装（无需谷歌商店）。苹果 iPhone 因系统限制暂不支持网页直装，可通过 Safari 底部「分享 → 添加到主屏幕」3 秒装成独立离线桌面 App，或在 /beta.html 预约 iOS TestFlight 测试。'
        },
        {
          q: '我的实时位置、照片和移动轨迹会上传到你们服务器吗？',
          a: '绝对不会。Velocity 没有任何后端账户与轨迹存储库，GPS 计算、推背感 G 值以及实景相册水印合成全部在您手机本地内存完成。'
        },
        {
          q: '「创始内测官」免费码有什么特权？以后会强制变月度订阅吗？',
          a: '核心测速、表盘、HUD 与曜石黑证书永久免费，永不做订阅制。现在登记参与首批 100 名内测或商店封闭测试，即可获赠终身一客一码，永久解锁实景相机水印、钛金/暖砂材质及海报 FOUNDER EDITION 刻印。'
        },
        {
          q: '在哪里可以参加 Google Play 14 天内测或 iOS TestFlight？',
          a: '点击网页中的「商店内测版登记」或访问 velocitygps.dev/beta.html 留下您的 Gmail 或 Apple ID 邮箱，内测车次发车后将第一时间向您发放体验邀请与终身码。'
        }
      ]
)
</script>
