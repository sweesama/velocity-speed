<template>
  <div class="min-h-screen bg-[#000000] text-[#f5f5f7] font-sans antialiased selection:bg-white selection:text-black overflow-x-hidden relative">
    <!-- 极克制的徕卡铂金顶部柔光 -->
    <div
      class="fixed inset-0 pointer-events-none z-0"
      style="background: radial-gradient(ellipse 80% 45% at 50% 0%, rgba(255,255,255,0.065) 0%, transparent 70%);"
    ></div>

    <!-- 1. 顶部吸顶毛玻璃导航栏 -->
    <header class="sticky top-0 z-40 w-full bg-black/75 backdrop-blur-2xl border-b border-white/[0.08]">
      <div class="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <!-- 品牌识别 -->
        <a href="#top" class="flex items-center space-x-2.5 shrink-0 group">
          <span class="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)] group-hover:scale-110 transition"></span>
          <span class="font-mono text-xs font-semibold tracking-[0.26em] text-white uppercase">VELOCITY</span>
        </a>

        <!-- 桌面导航锚点 -->
        <nav class="hidden md:flex items-center space-x-7 text-[13px] text-zinc-400">
          <a href="#playground" class="hover:text-white transition whitespace-nowrap">{{ isEn ? 'Live Demo' : '场景体验' }}</a>
          <a href="#features" class="hover:text-white transition whitespace-nowrap">{{ isEn ? 'Features' : '核心特性' }}</a>
          <a href="#download" class="hover:text-white transition whitespace-nowrap">{{ isEn ? 'Download' : '下载与安装' }}</a>
          <a href="#pricing" class="hover:text-white transition whitespace-nowrap">{{ isEn ? 'Pro Pass' : '创始内测' }}</a>
          <a href="#faq" class="hover:text-white transition whitespace-nowrap">FAQ</a>
        </nav>

        <!-- 右侧切换语言与启动按钮 -->
        <div class="flex items-center space-x-2.5 shrink-0">
          <button
            type="button"
            @click="$emit('toggleLanguage')"
            class="px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-[11px] font-mono text-zinc-300 hover:text-white btn-spring cursor-pointer whitespace-nowrap"
          >
            {{ isEn ? '中文 / EN' : 'EN / 中文' }}
          </button>

          <button
            type="button"
            @click="$emit('launchApp')"
            class="px-4 py-1.5 rounded-full bg-white text-black text-[12px] font-semibold hover:bg-zinc-200 btn-spring cursor-pointer whitespace-nowrap shadow-[0_4px_20px_rgba(255,255,255,0.18)] inline-flex items-center space-x-1.5"
          >
            <span>{{ isEn ? 'Launch Web App' : '立即使用网页版' }}</span>
            <ArrowUpRight class="w-3.5 h-3.5 stroke-[2.2]" />
          </button>
        </div>
      </div>
    </header>

    <!-- 2. HERO 主舞台: 左侧杂志级排版宣言 + 右侧 19.5:9 钛金属交互真机 -->
    <section id="top" class="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-16 sm:pb-24">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <!-- 左侧宣言区 (7列) -->
        <div class="lg:col-span-7 flex flex-col items-start text-left">
          <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] mb-6">
            <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
            <span class="font-mono text-[10.5px] tracking-[0.2em] text-zinc-300 uppercase">
              OFFLINE GPS INSTRUMENT · 60FPS KALMAN ENGINE
            </span>
          </div>

          <h1 class="font-display text-[2.45rem] sm:text-[3.5rem] lg:text-[4rem] font-medium text-white leading-[1.12] tracking-[-0.03em] whitespace-pre-line">
            {{
              isEn
                ? 'Engineered for Altitude.\nBuilt for Motion.'
                : '测得见万米高空，\n也容得下生活慢放。'
            }}
          </h1>

          <p class="mt-5 text-[15px] sm:text-[17px] text-zinc-400 leading-[1.75] max-w-xl whitespace-pre-line">
            {{
              isEn
                ? 'A Leica-monochrome GPS speedometer, geometric altimeter, and windshield HUD.\nWorks 100% offline in Airplane Mode — zero ads, zero servers, zero tracking.'
                : '一枚没有广告的徕卡单色风 GPS 实时测速仪、几何海拔表与光学 HUD。\n飞机上开飞行模式贴近舷窗照样秒出读数，所有计算 100% 本地完成。'
            }}
          </p>

          <!-- 主行动按钮组 -->
          <div class="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
            <button
              type="button"
              @click="$emit('launchApp')"
              class="px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-200 btn-spring cursor-pointer shadow-[0_12px_36px_rgba(255,255,255,0.2)] inline-flex items-center justify-center space-x-2 whitespace-nowrap"
            >
              <Gauge class="w-4 h-4 stroke-[2]" />
              <span>{{ isEn ? 'Open Web Speedometer' : '立即使用网页版测速' }}</span>
              <ArrowRight class="w-4 h-4 stroke-[2.2]" />
            </button>

            <button
              type="button"
              @click="showDownloadModal = true"
              class="px-6 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.16] text-white font-medium text-sm btn-spring cursor-pointer inline-flex items-center justify-center space-x-2 whitespace-nowrap"
            >
              <Smartphone class="w-4 h-4 stroke-[1.8]" />
              <span>{{ isEn ? 'Download / Install App' : '下载 App / 添加到桌面' }}</span>
            </button>
          </div>

          <!-- 信任指标带 -->
          <div class="mt-8 pt-6 border-t border-white/[0.08] w-full max-w-lg grid grid-cols-2 sm:grid-cols-4 gap-4 text-[12px]">
            <div>
              <div class="font-mono text-white font-semibold">100%</div>
              <div class="text-zinc-500 mt-0.5">{{ isEn ? 'Offline Ready' : '飞行模式可用' }}</div>
            </div>
            <div>
              <div class="font-mono text-white font-semibold">60 FPS</div>
              <div class="text-zinc-500 mt-0.5">{{ isEn ? 'Kalman Filter' : '零静止漂移' }}</div>
            </div>
            <div>
              <div class="font-mono text-white font-semibold">0 Byte</div>
              <div class="text-zinc-500 mt-0.5">{{ isEn ? 'Server Uploads' : '零云端轨迹上传' }}</div>
            </div>
            <div>
              <div class="font-mono text-white font-semibold">73 KB</div>
              <div class="text-zinc-500 mt-0.5">{{ isEn ? 'Instant Load' : '轻量毫秒秒开' }}</div>
            </div>
          </div>
        </div>

        <!-- 右侧 19.5:9 钛金属交互真机展示窗 (5列) -->
        <div class="lg:col-span-5 flex flex-col items-center">
          <!-- 4 态真机画面切换控制器 -->
          <div class="inline-flex items-center p-1 rounded-full bg-white/[0.05] border border-white/[0.1] mb-4">
            <button
              v-for="(tab, idx) in heroDeviceTabs"
              :key="tab.id"
              type="button"
              @click="activeHeroScreen = idx"
              class="px-3 py-1 rounded-full text-[11px] font-medium transition cursor-pointer whitespace-nowrap"
              :class="activeHeroScreen === idx ? 'bg-white text-black shadow-sm' : 'text-zinc-400 hover:text-white'"
            >
              {{ tab.label }}
            </button>
          </div>

          <!-- 严格 19.5:9 修长 iPhone 16 Pro 钛金属框架 -->
          <div class="relative w-[296px] sm:w-[312px] h-[636px] sm:h-[672px] rounded-[46px] border-[8px] border-[#25252b] bg-black shadow-[0_32px_90px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.14)] flex flex-col justify-between overflow-hidden select-none">
            <!-- 灵动岛与 iOS 状态栏 -->
            <div class="w-full h-11 flex items-center justify-between px-6 pt-2 text-[11px] font-medium text-white shrink-0 relative z-20">
              <span class="font-mono">09:41</span>
              <div class="absolute left-1/2 -translate-x-1/2 top-2.5 w-20 h-5 rounded-full bg-black border border-white/10"></div>
              <div class="flex items-center space-x-1 text-white/80">
                <span class="font-mono text-[10px]">GPS</span>
              </div>
            </div>

            <!-- 屏幕内容动态切换 -->
            <div class="flex-1 min-h-0 flex flex-col justify-between px-4 pb-3 pt-1">
              <!-- 屏幕 A: 极简巨幕测速 (885.4 km/h) -->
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
                    <span class="text-[5.2rem] font-[200] text-white leading-none">885</span>
                    <span class="text-2xl font-[200] text-white/30 ml-1">.4</span>
                  </div>
                  <div class="mt-3 flex items-center gap-1.5">
                    <span class="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[9px] tracking-widest text-white/80">KM/H</span>
                    <span class="px-2.5 py-1 rounded-full bg-white/[0.08] border border-white/15 font-mono text-[9px] text-white">MACH 0.82</span>
                  </div>
                </div>

                <div class="space-y-2.5">
                  <div class="grid grid-cols-3 pt-2.5 border-t border-white/[0.08] text-[10px]">
                    <div class="text-left">
                      <div class="text-zinc-500 text-[9px]">{{ isEn ? 'Peak' : '最高速度' }}</div>
                      <div class="font-display text-lg text-white leading-tight mt-0.5">892</div>
                    </div>
                    <div class="text-center">
                      <div class="text-zinc-500 text-[9px]">{{ isEn ? 'Altitude' : '海拔高度' }}</div>
                      <div class="font-display text-lg text-white leading-tight mt-0.5">10600</div>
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

              <!-- 屏幕 B: 瑞士 60 刻度计时表盘 (348.4 km/h) -->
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
                    <circle cx="120" cy="120" r="82" fill="none" stroke="rgba(255,255,255,0.1)" stroke-dasharray="2 5" />
                  </svg>
                  <div class="relative z-10 text-center">
                    <div class="font-mono text-[8px] text-zinc-400 tracking-widest mb-1">285° NW</div>
                    <div class="inline-flex items-baseline hero-numeral">
                      <span class="text-5xl font-[200] text-white">348</span>
                      <span class="text-lg font-[200] text-white/30">.4</span>
                    </div>
                    <div class="mt-2 font-mono text-[8px] text-zinc-400 tracking-widest">KM/H · +0.18 G</div>
                  </div>
                </div>

                <div class="grid grid-cols-3 pt-2.5 border-t border-white/[0.08] text-[10px]">
                  <div class="text-left">
                    <div class="text-zinc-500 text-[9px]">{{ isEn ? 'Peak' : '最高速度' }}</div>
                    <div class="font-display text-lg text-white mt-0.5">351</div>
                  </div>
                  <div class="text-center">
                    <div class="text-zinc-500 text-[9px]">{{ isEn ? 'Altitude' : '海拔高度' }}</div>
                    <div class="font-display text-lg text-white mt-0.5">164</div>
                  </div>
                  <div class="text-right">
                    <div class="text-zinc-500 text-[9px]">{{ isEn ? 'Distance' : '累计里程' }}</div>
                    <div class="font-display text-lg text-white mt-0.5">528</div>
                  </div>
                </div>
              </template>

              <!-- 屏幕 C: 万米高空速度证书卡片 -->
              <template v-else-if="activeHeroScreen === 2">
                <div class="flex items-center justify-between text-[9px]">
                  <div class="flex p-0.5 rounded-full bg-white/[0.06] border border-white/10">
                    <span class="px-1.5 py-0.5 text-zinc-400">{{ isEn ? 'Dark' : '曜石' }}</span>
                    <span class="px-1.5 py-0.5 rounded-full bg-white text-black font-semibold">{{ isEn ? 'Photo' : '实景' }}</span>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full bg-white text-black font-semibold">{{ isEn ? 'Save' : '↓ 保存' }}</span>
                </div>

                <div
                  class="flex-1 my-2 rounded-2xl border border-white/15 p-4 flex flex-col justify-between text-center relative overflow-hidden"
                  style="background: linear-gradient(180deg, #101727 0%, #2b272c 48%, #0a0a0e 100%);"
                >
                  <div class="flex items-center justify-between border-b border-white/10 pb-2 text-left">
                    <div>
                      <div class="font-mono text-[8px] text-white/60 tracking-widest">● VELOCITY · FOUNDER</div>
                      <div class="text-[9.5px] text-white/85 mt-0.5">CA1501 · Stratosphere</div>
                    </div>
                    <span class="px-2 py-0.5 rounded-full bg-white/10 border border-white/20 text-[8.5px] text-white">
                      {{ isEn ? 'Mach 0.82 Club' : '万米高空VIP' }}
                    </span>
                  </div>

                  <div class="my-auto">
                    <div class="font-mono text-[8px] text-white/45 tracking-widest">{{ isEn ? 'PEAK SPEED' : '今日最高速度' }}</div>
                    <div class="inline-flex items-baseline hero-numeral mt-1">
                      <span class="text-6xl font-[200] text-white">885</span>
                      <span class="text-[10px] font-mono text-white/45 ml-1">KM/H</span>
                    </div>
                    <p class="text-[10.5px] text-white font-medium leading-relaxed mt-3 whitespace-pre-line">
                      {{
                        isEn
                          ? 'Faster than 99.94% of humanity,\nsipping ginger ale at 36,000 feet'
                          : '今日速度超越了全球 99.94% 的人类\n正在一万米高空优雅地喝加冰可乐'
                      }}
                    </p>
                  </div>

                  <div class="grid grid-cols-4 gap-1 py-2 border-y border-white/10 text-[8.5px] font-mono">
                    <div><div class="text-white/40">AVG</div><div class="text-white mt-0.5">812</div></div>
                    <div class="border-l border-white/10"><div class="text-white/40">ALT</div><div class="text-white mt-0.5">10600</div></div>
                    <div class="border-l border-white/10"><div class="text-white/40">DIST</div><div class="text-white mt-0.5">1240</div></div>
                    <div class="border-l border-white/10"><div class="text-white/40">TIME</div><div class="text-white mt-0.5">01:32</div></div>
                  </div>
                </div>
              </template>

              <!-- 屏幕 D: 夜间前挡光学白 HUD 镜像模式 -->
              <template v-else>
                <div class="flex items-center justify-between text-[9px]">
                  <div class="flex items-center space-x-1.5">
                    <span class="px-2.5 py-1 rounded-full bg-white/[0.08] border border-white/15 text-white inline-flex items-center space-x-1">
                      <span>{{ isEn ? 'Mirror On' : '镜像投影开启' }}</span>
                      <span class="w-1.5 h-1.5 rounded-full bg-white"></span>
                    </span>
                    <span class="px-2 py-1 rounded-full bg-white/[0.08] border border-white/15 font-mono text-[#e2c799]">
                      {{ isEn ? 'Champagne' : '香槟金' }}
                    </span>
                  </div>
                  <span class="w-6 h-6 rounded-full bg-white/[0.08] flex items-center justify-center text-zinc-400">✕</span>
                </div>

                <div class="my-auto text-center space-y-4">
                  <div class="text-[8.5px] font-mono text-zinc-500 tracking-widest uppercase">
                    {{ isEn ? 'GLASS REFLECTION · UPRIGHT VIEW' : '光学镜像投影 · 平放前挡玻璃反射成正像' }}
                  </div>
                  <div class="transform -scale-x-100 select-none">
                    <div class="inline-flex items-baseline hero-numeral text-white" style="text-shadow: 0 0 28px rgba(255,255,255,0.28);">
                      <span class="text-7xl font-[200]">118</span>
                      <span class="text-2xl font-[200] opacity-40">.5</span>
                    </div>
                    <div class="mt-2 font-mono text-[10px] tracking-[0.24em] text-white/55">KM/H · ALT 420 M</div>
                  </div>
                </div>

                <div class="text-center text-[9px] text-zinc-500 leading-relaxed pb-1">
                  {{ isEn ? 'White · Titanium · Champagne' : '纯黑光学防反光底色 · 光学白 / 钛金属 / 香槟金' }}
                </div>
              </template>
            </div>

            <!-- 真机底部固定 iOS TabBar -->
            <div class="w-full h-14 bg-[#0c0c0f]/95 border-t border-white/[0.08] px-6 flex items-center justify-around text-[9px] shrink-0">
              <button type="button" @click="activeHeroScreen = 0" class="flex flex-col items-center cursor-pointer" :class="activeHeroScreen <= 1 ? 'text-white font-semibold' : 'text-zinc-500'">
                <Gauge class="w-4 h-4 mb-0.5 stroke-[1.7]" />
                <span>{{ isEn ? 'Speed' : '测速' }}</span>
              </button>
              <button type="button" @click="activeHeroScreen = 2" class="flex flex-col items-center cursor-pointer" :class="activeHeroScreen === 2 ? 'text-white font-semibold' : 'text-zinc-500'">
                <Award class="w-4 h-4 mb-0.5 stroke-[1.7]" />
                <span>{{ isEn ? 'Card' : '证书' }}</span>
              </button>
              <button type="button" @click="activeHeroScreen = 3" class="flex flex-col items-center cursor-pointer" :class="activeHeroScreen === 3 ? 'text-white font-semibold' : 'text-zinc-500'">
                <SlidersHorizontal class="w-4 h-4 mb-0.5 stroke-[1.7]" />
                <span>{{ isEn ? 'HUD' : '投影' }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. 交互式体验沙盒: 亲手点选不同速度段位，实时试玩 48 句走心旁白与排位引擎 -->
    <section id="playground" class="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-white/[0.07]">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div class="font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase mb-2">
            INTERACTIVE SPEED TIER ENGINE
          </div>
          <h2 class="font-display text-2xl sm:text-3xl font-medium text-white tracking-tight">
            {{ isEn ? 'Try the 48-Quote Speed Card Engine' : '点击速度段位，试玩「速度证书」文案引擎' }}
          </h2>
        </div>

        <button
          type="button"
          @click="playgroundVariant = (playgroundVariant + 1) % 3"
          class="self-start md:self-auto px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs text-white inline-flex items-center space-x-1.5 btn-spring cursor-pointer"
        >
          <RefreshCw class="w-3.5 h-3.5" />
          <span>{{ isEn ? 'Shuffle Quote' : '换一句段子' }}</span>
        </button>
      </div>

      <!-- 4 个真实场景段位切换胶囊 -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <button
          v-for="(tier, idx) in playgroundTiers"
          :key="tier.kmh"
          type="button"
          @click="selectedTierIndex = idx; playgroundVariant = 0"
          class="p-4 rounded-2xl border text-left transition cursor-pointer btn-spring"
          :class="
            selectedTierIndex === idx
              ? 'bg-white text-black border-white shadow-xl'
              : 'bg-white/[0.03] hover:bg-white/[0.07] border-white/[0.09] text-white'
          "
        >
          <div class="flex items-center justify-between font-mono text-[11px] opacity-65">
            <span>{{ tier.tag }}</span>
            <span>{{ tier.kmh }} km/h</span>
          </div>
          <div class="text-sm font-semibold mt-1.5">{{ tier.title }}</div>
        </button>
      </div>

      <!-- 实时生成的认证证书预览卡片 -->
      <div class="rounded-[28px] p-6 sm:p-10 bg-gradient-to-b from-[#13141a] to-[#070709] border border-white/[0.12] shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div class="md:col-span-5 text-center md:text-left border-b md:border-b-0 md:border-r border-white/[0.08] pb-6 md:pb-0 md:pr-8">
          <div class="inline-flex items-center px-3 py-1 rounded-full bg-white/[0.07] border border-white/[0.14] text-[11px] text-white mb-4">
            {{ livePlaygroundInsight.badge }}
          </div>
          <div class="flex items-baseline justify-center md:justify-start hero-numeral">
            <span class="text-7xl sm:text-8xl font-[200] text-white">{{ playgroundTiers[selectedTierIndex].kmh }}</span>
            <span class="font-mono text-base text-zinc-400 ml-2">KM/H</span>
          </div>
          <div class="font-mono text-[11px] text-zinc-500 mt-3 tracking-wider">
            {{ livePlaygroundInsight.rankTag }}
          </div>
        </div>

        <div class="md:col-span-7 flex flex-col justify-between space-y-5">
          <div>
            <p class="text-lg sm:text-xl font-medium text-white leading-[1.6] whitespace-pre-line">
              {{ livePlaygroundInsight.headline }}
            </p>
            <p class="text-[13.5px] text-zinc-400 mt-3 leading-[1.7] whitespace-pre-line">
              {{ livePlaygroundInsight.subtext }}
            </p>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
            <span class="text-xs text-zinc-500">
              {{ isEn ? 'Upload your own cabin or road trip photo on the Card tab.' : '进入网页版「证书」页，可导入你自己的窗外实拍照片合成大片。' }}
            </span>
            <button
              type="button"
              @click="$emit('launchApp')"
              class="px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-zinc-200 btn-spring cursor-pointer whitespace-nowrap"
            >
              {{ isEn ? 'Open Speed Card →' : '亲自打开生成证书 →' }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. 核心特性 Bento Grid -->
    <section id="features" class="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-white/[0.07]">
      <div class="mb-10">
        <div class="font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase mb-2">
          PRECISION ARCHITECTURE
        </div>
        <h2 class="font-display text-2xl sm:text-3xl font-medium text-white tracking-tight">
          {{ isEn ? 'Everything You Need. Nothing You Don’t.' : '为真实硬件传感器而生，不掺杂任何冗余' }}
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <!-- Bento 1 (span 2) -->
        <article class="md:col-span-2 rounded-3xl p-7 apple-card flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-4">
              <span class="w-10 h-10 rounded-2xl bg-white/[0.07] border border-white/10 flex items-center justify-center">
                <Plane class="w-5 h-5 text-white stroke-[1.7]" />
              </span>
              <span class="font-mono text-[11px] text-zinc-500">01 · AVIATION MODE</span>
            </div>
            <h3 class="text-xl font-semibold text-white">
              {{ isEn ? 'Works in Airplane Mode at 36,000 ft' : '万米高空开飞行模式，照样直测 885 km/h' }}
            </h3>
            <p class="text-[13.5px] text-zinc-400 mt-2.5 leading-relaxed max-w-2xl">
              {{
                isEn
                  ? 'GPS chips receive satellite signals passively with zero cellular data. Place your phone against a cabin window glass to read true ground speed, Mach number, and WGS84 geometric altitude unaffected by cabin pressurization.'
                  : '手机内置卫星芯片采用纯被动接收原理，无需任何蜂窝流量或机上 Wi-Fi。靠窗贴近客舱舷窗玻璃，即可直接显示真实地速、实时马赫数以及不受机舱增压干扰的 WGS84 几何海拔。'
              }}
            </p>
          </div>
          <div class="mt-6 pt-4 border-t border-white/[0.07] flex flex-wrap gap-2 text-[11px] font-mono text-zinc-300">
            <span class="px-3 py-1 rounded-full bg-white/[0.05]">km/h · mph · kt · m/s</span>
            <span class="px-3 py-1 rounded-full bg-white/[0.05]">MACH 0.25+</span>
            <span class="px-3 py-1 rounded-full bg-white/[0.05]">WGS84 ALTITUDE (m / ft)</span>
          </div>
        </article>

        <!-- Bento 2 -->
        <article class="rounded-3xl p-7 apple-card flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-4">
              <span class="w-10 h-10 rounded-2xl bg-white/[0.07] border border-white/10 flex items-center justify-center">
                <Activity class="w-5 h-5 text-white stroke-[1.7]" />
              </span>
              <span class="font-mono text-[11px] text-zinc-500">02 · KALMAN</span>
            </div>
            <h3 class="text-lg font-semibold text-white">
              {{ isEn ? 'Zero Stationary Drift & Auto Timer' : '静止零漂移，移动自动开始计时' }}
            </h3>
            <p class="text-[13px] text-zinc-400 mt-2.5 leading-relaxed">
              {{
                isEn
                  ? 'Adaptive Kalman smoothing locks readings cleanly to 0.0 when standing still, and only counts active moving duration once real motion begins.'
                  : '静止等待红灯时自动死锁 0.0 读数不跳字；内置智能有效移动门槛，站立不动时不空转计时，开启移动瞬间自动记录。'
              }}
            </p>
          </div>
        </article>

        <!-- Bento 3 -->
        <article class="rounded-3xl p-7 apple-card flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-4">
              <span class="w-10 h-10 rounded-2xl bg-white/[0.07] border border-white/10 flex items-center justify-center">
                <Camera class="w-5 h-5 text-white stroke-[1.7]" />
              </span>
              <span class="font-mono text-[11px] text-zinc-500">03 · WATERMARK</span>
            </div>
            <h3 class="text-lg font-semibold text-white">
              {{ isEn ? 'Leica Photo Speed Cards' : '实景相机水印与 48 句走心旁白' }}
            </h3>
            <p class="text-[13px] text-zinc-400 mt-2.5 leading-relaxed">
              {{
                isEn
                  ? 'Import any photo from your camera roll locally to composite obsidian, brushed steel, or warm sand speed certificates in 1080×1350 resolution.'
                  : '在浏览器本地直接合成 1080×1350 超清海报，支持导入飞机舷窗与旅途实拍照片作为底图，微信与 iOS 均可一键长按存相册。'
              }}
            </p>
          </div>
        </article>

        <!-- Bento 4 -->
        <article class="rounded-3xl p-7 apple-card flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-4">
              <span class="w-10 h-10 rounded-2xl bg-white/[0.07] border border-white/10 flex items-center justify-center">
                <Maximize2 class="w-5 h-5 text-white stroke-[1.7]" />
              </span>
              <span class="font-mono text-[11px] text-zinc-500">04 · HUD</span>
            </div>
            <h3 class="text-lg font-semibold text-white">
              {{ isEn ? 'Windshield Optical HUD' : '前挡风玻璃光学镜像 HUD' }}
            </h3>
            <p class="text-[13px] text-zinc-400 mt-2.5 leading-relaxed">
              {{
                isEn
                  ? 'Mirrors giant high-contrast numerals onto your car windshield or plane window in Optical White, Titanium, or Champagne tones.'
                  : '纯黑底色防止夜间漏光，一键水平镜像翻转，提供光学白、钛金属、香槟金三档高定色温，告别刺眼廉价光。'
              }}
            </p>
          </div>
        </article>

        <!-- Bento 5 -->
        <article class="rounded-3xl p-7 apple-card flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-4">
              <span class="w-10 h-10 rounded-2xl bg-white/[0.07] border border-white/10 flex items-center justify-center">
                <ShieldCheck class="w-5 h-5 text-white stroke-[1.7]" />
              </span>
              <span class="font-mono text-[11px] text-zinc-500">05 · PRIVACY</span>
            </div>
            <h3 class="text-lg font-semibold text-white">
              {{ isEn ? '100% On-Device Privacy' : '零服务器轨迹 · 隐私绝对在手' }}
            </h3>
            <p class="text-[13px] text-zinc-400 mt-2.5 leading-relaxed">
              {{
                isEn
                  ? 'No phone number login, no route history uploaded to any cloud. Every sensor reading stays strictly inside your device memory.'
                  : '无需手机号注册登录，不收集任何经纬度行踪轨迹。所有速度解算、照片合成与设置偏好全部保留在您手机本地。'
              }}
            </p>
          </div>
        </article>
      </div>
    </section>

    <!-- 5. 多端使用与下载中心 (Web App + 手机扫码直达 + 离线桌面版 + 商店内测) -->
    <section id="download" class="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-white/[0.07]">
      <div class="rounded-[32px] p-7 sm:p-10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] border border-white/[0.14] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-8 space-y-5">
          <div class="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
            MULTI-PLATFORM ACCESS · WEB · IOS · ANDROID
          </div>
          <h2 class="font-display text-2xl sm:text-4xl font-medium text-white tracking-tight">
            {{ isEn ? 'Use Instantly on Web, or Install Offline to Home Screen' : '网页即开即测，亦可 3 秒安装成手机离线 App' }}
          </h2>
          <p class="text-sm text-zinc-400 leading-relaxed max-w-2xl">
            {{
              isEn
                ? 'Velocity runs as an ultra-light 73 KB Progressive Web App (PWA). Add it to your phone’s home screen once — it removes browser bars and stays ready offline at 36,000 feet. Native iOS & Android store betas are also open.'
                : 'Velocity 采用纯离线 PWA 引擎打包（仅 73 KB）。只需从手机浏览器「添加到桌面」一次，即可消除浏览器地址栏成为独立全屏 App，万米高空无网照样秒开。'
            }}
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <!-- Web App -->
            <button
              type="button"
              @click="$emit('launchApp')"
              class="p-4 rounded-2xl bg-white text-black text-left hover:bg-zinc-200 btn-spring cursor-pointer"
            >
              <div class="font-mono text-[10px] uppercase tracking-wider opacity-60">01 · INSTANT WEB</div>
              <div class="text-sm font-semibold mt-1 flex items-center justify-between">
                <span>{{ isEn ? 'Launch Web App' : '立即使用网页版' }}</span>
                <ArrowUpRight class="w-4 h-4" />
              </div>
              <div class="text-[11px] opacity-70 mt-1">{{ isEn ? 'No download needed' : '免下载直接进测速仪' }}</div>
            </button>

            <!-- PWA Install -->
            <button
              type="button"
              @click="handleInstallPwaClick"
              class="p-4 rounded-2xl bg-black/50 hover:bg-black/70 border border-white/15 text-white text-left btn-spring cursor-pointer"
            >
              <div class="font-mono text-[10px] uppercase tracking-wider text-zinc-400">02 · PWA OFFLINE APP</div>
              <div class="text-sm font-semibold mt-1 flex items-center justify-between">
                <span>{{ isEn ? 'Install to Phone' : '添加离线桌面版' }}</span>
                <Download class="w-4 h-4 text-zinc-300" />
              </div>
              <div class="text-[11px] text-zinc-400 mt-1">{{ isEn ? 'iOS Safari & Android Chrome' : '全屏无边框 · 断网可用' }}</div>
            </button>

            <!-- Store Beta -->
            <a
              href="/beta.html"
              class="p-4 rounded-2xl bg-black/50 hover:bg-black/70 border border-white/15 text-white text-left btn-spring block"
            >
              <div class="font-mono text-[10px] uppercase tracking-wider text-[#e2c799]">03 · STORE BETA</div>
              <div class="text-sm font-semibold mt-1 flex items-center justify-between">
                <span>{{ isEn ? 'App Store / Play Beta' : '商店内测版登记' }}</span>
                <ChevronRight class="w-4 h-4 text-zinc-300" />
              </div>
              <div class="text-[11px] text-zinc-400 mt-1">{{ isEn ? 'TestFlight & Google Play' : '14 天内测领终身会员' }}</div>
            </a>
          </div>
        </div>

        <!-- 右侧二维码扫码框 -->
        <div class="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-black/60 border border-white/10 text-center">
          <div class="w-36 h-36 rounded-2xl bg-white p-2 shadow-xl">
            <img src="/qr-app.svg" alt="QR Code for Velocity Web App" class="w-full h-full object-contain" />
          </div>
          <div class="text-xs font-medium text-white mt-3.5">
            {{ isEn ? 'Scan with Phone Camera' : '手机相机扫码，直接开始测速' }}
          </div>
          <div class="font-mono text-[10.5px] text-zinc-500 mt-1">https://velocitygps.dev/?app=1</div>
        </div>
      </div>
    </section>

    <!-- 6. 免费核心 vs 创始内测官终身版对比 -->
    <section id="pricing" class="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-white/[0.07]">
      <div class="text-center max-w-2xl mx-auto mb-10">
        <div class="font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase mb-2">
          ONE-TIME LIFETIME PASS · NO SUBSCRIPTION
        </div>
        <h2 class="font-display text-2xl sm:text-3xl font-medium text-white tracking-tight">
          {{ isEn ? 'Core Speedometer Free Forever. No Subscriptions.' : '核心测速永久免费，无任何月度订阅套路' }}
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
        <!-- Standard Free -->
        <div class="rounded-3xl p-7 apple-card flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between">
              <span class="font-mono text-xs text-zinc-400 uppercase tracking-widest">STANDARD</span>
              <span class="font-display text-2xl font-medium text-white">{{ isEn ? '$0' : '¥0' }}</span>
            </div>
            <h3 class="text-lg font-semibold text-white mt-2">{{ isEn ? 'Essential Instrument' : '标准测速版 · 永久免费' }}</h3>
            <ul class="mt-5 space-y-2.5 text-[13px] text-zinc-300">
              <li class="flex items-center space-x-2"><Check class="w-4 h-4 text-white shrink-0" /><span>{{ isEn ? 'Minimalist & 60-Tick Swiss Dial Views' : '极简巨幕数字与瑞士 60 刻度表盘双形态' }}</span></li>
              <li class="flex items-center space-x-2"><Check class="w-4 h-4 text-white shrink-0" /><span>{{ isEn ? 'WGS84 Altitude, G-Force & Offline Cache' : '飞行模式测速、几何海拔、推背感 G 值' }}</span></li>
              <li class="flex items-center space-x-2"><Check class="w-4 h-4 text-white shrink-0" /><span>{{ isEn ? 'Optical Windshield HUD & Obsidian Card' : '前挡玻璃 HUD 投影与曜石黑速度证书保存' }}</span></li>
            </ul>
          </div>
          <button
            type="button"
            @click="$emit('launchApp')"
            class="mt-7 w-full py-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white text-xs font-semibold btn-spring cursor-pointer"
          >
            {{ isEn ? 'Start Measuring Free →' : '立即免费使用网页版 →' }}
          </button>
        </div>

        <!-- Founder Edition -->
        <div class="rounded-3xl p-7 bg-gradient-to-b from-white/[0.1] to-white/[0.03] border border-white/25 shadow-2xl flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between">
              <span class="px-2.5 py-0.5 rounded-full bg-white text-black font-mono text-[10px] font-bold uppercase tracking-wider">FOUNDER EDITION</span>
              <div class="text-right">
                <span class="font-mono text-xs text-zinc-400 line-through mr-1.5">{{ isEn ? '$2.99' : '¥18' }}</span>
                <span class="font-display text-2xl font-semibold text-[#e2c799]">{{ isEn ? 'Beta Free' : '内测限免' }}</span>
              </div>
            </div>
            <h3 class="text-lg font-semibold text-white mt-2">{{ isEn ? 'Founding 100 Lifetime Pass' : '首批 100 位创始内测官礼遇' }}</h3>
            <ul class="mt-5 space-y-2.5 text-[13px] text-zinc-200">
              <li class="flex items-center space-x-2"><Check class="w-4 h-4 text-[#e2c799] shrink-0" /><span>{{ isEn ? 'Photo Watermark Studio (Overlay Live Speed)' : '实景相机水印：导入自己实拍图合成高定大片' }}</span></li>
              <li class="flex items-center space-x-2"><Check class="w-4 h-4 text-[#e2c799] shrink-0" /><span>{{ isEn ? 'Brushed Steel & Warm Sand Card Finishes' : '解锁「钛金属」与「暖砂金」高定证书材质' }}</span></li>
              <li class="flex items-center space-x-2"><Check class="w-4 h-4 text-[#e2c799] shrink-0" /><span>{{ isEn ? 'Exclusive FOUNDER EDITION Poster Engraving' : '海报左上角专属「FOUNDER」编号激光刻印与纯净底栏' }}</span></li>
            </ul>
          </div>
          <a
            href="/beta.html"
            class="mt-7 w-full py-3 rounded-xl bg-white text-black text-xs font-semibold hover:bg-zinc-200 btn-spring text-center block"
          >
            {{ isEn ? 'Apply for Founding Beta Key →' : '申请内测席位 · 领取终身激活码 →' }}
          </a>
        </div>
      </div>
    </section>

    <!-- 7. SEO 双语常见问题 FAQ -->
    <section id="faq" class="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-white/[0.07]">
      <div class="text-center mb-10">
        <div class="font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase mb-2">FAQ</div>
        <h2 class="font-display text-2xl sm:text-3xl font-medium text-white tracking-tight">
          {{ isEn ? 'Frequently Asked Questions' : '常见问题解答' }}
        </h2>
      </div>

      <div class="space-y-3">
        <details
          v-for="(item, idx) in faqList"
          :key="idx"
          :open="idx === 0"
          class="rounded-2xl apple-card overflow-hidden group"
        >
          <summary class="px-5 py-4 text-sm font-medium text-white cursor-pointer flex items-center justify-between list-none">
            <span>{{ item.q }}</span>
            <ChevronDown class="w-4 h-4 text-zinc-400 group-open:rotate-180 transition-transform shrink-0 ml-3" />
          </summary>
          <div class="px-5 pb-4 pt-2 border-t border-white/[0.06] text-[13px] text-zinc-400 leading-relaxed">
            {{ item.a }}
          </div>
        </details>
      </div>
    </section>

    <!-- 8. 官方页脚 -->
    <footer class="relative z-10 border-t border-white/[0.08] py-10 px-5 sm:px-8">
      <div class="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <div class="flex items-center space-x-2.5">
          <span class="w-1.5 h-1.5 rounded-full bg-white/70"></span>
          <span class="font-mono tracking-widest uppercase text-zinc-400">VELOCITY · HTTPS://VELOCITYGPS.DEV</span>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-5">
          <button type="button" @click="$emit('launchApp')" class="text-zinc-300 hover:text-white transition cursor-pointer">
            {{ isEn ? 'Web App' : '网页测速仪' }}
          </button>
          <a href="/privacy.html" class="hover:text-white transition">{{ isEn ? 'Privacy Policy' : '隐私政策' }}</a>
          <a href="/support.html" class="hover:text-white transition">{{ isEn ? 'Support' : '技术支持' }}</a>
          <a href="/beta.html" class="hover:text-white transition">{{ isEn ? 'Founding Beta' : '内测登记' }}</a>
          <a href="https://github.com/sweesama/velocity-speed" target="_blank" rel="noopener" class="hover:text-white transition">GitHub</a>
          <a href="mailto:sweeyeah@gmail.com" class="hover:text-white transition">sweeyeah@gmail.com</a>
        </div>
      </div>
    </footer>

    <!-- 下载与桌面安装引导弹窗 -->
    <Transition name="modal">
      <div
        v-if="showDownloadModal"
        class="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
        @click.self="showDownloadModal = false"
      >
        <div class="w-full max-w-md bg-[#121216] border border-white/15 rounded-t-[30px] sm:rounded-[30px] p-6 text-white shadow-2xl animate-fade-in">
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

          <!-- 扫码区 -->
          <div class="p-4 rounded-2xl bg-black/50 border border-white/[0.08] flex items-center space-x-4 mb-4">
            <div class="w-20 h-20 rounded-xl bg-white p-1.5 shrink-0">
              <img src="/qr-app.svg" alt="Velocity QR Code" class="w-full h-full object-contain" />
            </div>
            <div class="min-w-0">
              <div class="text-xs font-semibold text-white">
                {{ isEn ? 'Mobile Camera Scan' : '手机直接扫码打开测速仪' }}
              </div>
              <p class="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                {{ isEn ? 'Open velocitygps.dev/?app=1 on your phone, then add to Home Screen for offline Airplane Mode use.' : '用手机自带相机或微信扫一扫打开，再点「添加到主屏幕」即可永久断网离线使用。' }}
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

          <div class="space-y-2">
            <button
              v-if="hasNativeInstallPrompt"
              type="button"
              @click="triggerNativeInstall"
              class="w-full py-3 rounded-xl bg-white text-black font-semibold text-xs hover:bg-zinc-200 btn-spring cursor-pointer"
            >
              {{ isEn ? 'Install App Directly Now' : '立即安装到当前设备桌面' }}
            </button>

            <button
              type="button"
              @click="showDownloadModal = false; $emit('launchApp')"
              class="w-full py-3 rounded-xl font-semibold text-xs btn-spring cursor-pointer"
              :class="hasNativeInstallPrompt ? 'bg-white/10 text-white hover:bg-white/15' : 'bg-white text-black hover:bg-zinc-200'"
            >
              {{ isEn ? 'Open Live Web App Now →' : '直接进入网页版测速仪 →' }}
            </button>

            <a
              href="/beta.html"
              class="w-full py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-300 text-xs font-medium text-center block transition"
            >
              {{ isEn ? 'Join iOS TestFlight / Google Play Beta' : '预约 iOS TestFlight & Google Play 商店内测版' }}
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { AppSettings } from '../types'
import { getSpeedViralInsight } from '../services/i18n'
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
  Download,
  ChevronRight,
  ChevronDown,
  Check,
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
const selectedTierIndex = ref(3)
const playgroundVariant = ref(0)
const showDownloadModal = ref(false)
const hasNativeInstallPrompt = ref(false)
let deferredPrompt: any = null

function onBeforeInstallPrompt(e: Event) {
  e.preventDefault()
  deferredPrompt = e
  hasNativeInstallPrompt.value = true
}

onMounted(() => {
  window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt)
})

onUnmounted(() => {
  window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt)
})

function handleInstallPwaClick() {
  if (deferredPrompt) {
    triggerNativeInstall()
    return
  }
  showDownloadModal.value = true
}

async function triggerNativeInstall() {
  if (!deferredPrompt) return
  deferredPrompt.prompt()
  await deferredPrompt.userChoice
  deferredPrompt = null
  hasNativeInstallPrompt.value = false
  showDownloadModal.value = false
}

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
  for (let i = 0; i <= total; i++) {
    const major = i % 5 === 0
    const rad = ((135 + (i / total) * 270) * Math.PI) / 180
    const r2 = 104
    const r1 = major ? 92 : 97
    ticks.push({
      i,
      major,
      active: i <= 52,
      x1: 120 + r1 * Math.cos(rad),
      y1: 120 + r1 * Math.sin(rad),
      x2: 120 + r2 * Math.cos(rad),
      y2: 120 + r2 * Math.sin(rad)
    })
  }
  return ticks
})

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
          q: 'Can I install it as an offline phone app without waiting for App Store?',
          a: 'Yes! On iPhone Safari tap Share > Add to Home Screen, or on Android Chrome tap Install App. Velocity caches itself offline (73 KB) and opens straight into the speedometer full-screen even without internet.'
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
          q: '不下载原生 App，网页版直接能用吗？断网能打开吗？',
          a: '可以。点击页面上的「立即使用网页版」就能免下载直接调用 GPS 测速、开 HUD 和生成海报；如果您在手机浏览器点一次「添加到主屏幕」，还会缓存为纯离线应用，下次坐飞机没网也能秒开。'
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
