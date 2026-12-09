---
title: "😪「実験物性物理選講」講義ノート"
date: 2021-12-11T17:02:14+08:00
draft: false
math: true
tags: ["Experimental Condensed Matter", "Transport", "Solid State Physics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

THU 物理学科の有名講義、亚愚先生の「実験物性物理選講」のノートを載せておく。今回のノートは主にこの講義の前半の内容である（総合評価で 6 点引かれたので、履修を取り消して逃げてしまった。たぶん後半の整理もないだろう～来年リベンジしたらまた上げるかも？）
「実験物性物理選講」は、亚愚先生が固体物理を学び終え、凝縮系の分野に進むことを志す学生向けに開いている良質な講義である！前半の内容は主に次のとおり：

<!--more-->

+ 固体材料の基本的性質：電気抵抗率、磁化率、比熱、およびそれらの実験的測定法

+ 固体材料内の輸送現象：熱伝導、電気伝導、熱電効果、およびそれらの実験的測定

+ バンド理論の枠内と枠外での金属–絶縁体転移（MIT、すなわち Metal-Insulator Tranzition）。後者には Mott 機構（電子間相互作用）、Anderson 機構（無秩序）、Pierls & Jahn-Teller instability（電子–フォノン結合）が含まれ、豊富な実験データの分析もある

+ 低次元系：中間試験の前までに、表面再構成、MBE、STM を扱った。その後は整数 / 分数量子ホール効果などの一連の量子ホール効果や、Luttinger Liquid、Quantum dot などのさらに低次元の量子系を扱う。

要するに、亚愚先生の講義は内容がとても豊富で、実験凝縮系物理の大部分をほぼカバーしており、理論をやっている学生や先生でも凝縮系に関する有用な知識をたくさん得られる。もう激推しである！

もちろん、以下は私が中間試験の前に一夜漬けで作った速成ノートであり、先生の授業の細部をすべて cover できるはずもなく、その essence をつかんだとも言えない。この講義で学んだことについての私の主観的なまとめにすぎないので、ノートの内容を亚愚先生の実際の授業の質と結びつけないでほしい（

まあ、気楽に眺めて楽しんでくれ～

**手書き原稿（PDF）：**[expcm_course_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/expcm_course/expcm_course_handwritten.pdf)

**LaTeX 組版版（PDF）：**[expcm_course_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/expcm_course/expcm_course_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/444076517>

---

## 1　低温 $T$ における通常金属

![図 1](/posts/experimental-cmp-course-notes/fig_1.png)

- $\rho_{\text{残留}}$：不純物散乱など **（Kondo 効果）** （超伝導）；  
  $\rho_{\text{el-ph}}$：Bloch $T^5$ 則（低温）、$\propto T$（高温）；  
  $\rho_{\text{el-el}}$：$T^2$ 則。

- **パウリ常磁性**（Pauli Paramagnetism）：$M\sim\mu_B B\,\mathrm{DOS}(\varepsilon_{\mathrm F})$。

- 電子比熱 $+$ フォノン比熱：$c_v\sim\gamma T+\beta T^3$。$\sim k_{\mathrm B}T/E_F$ の部分だけが寄与し、寄与する部分では電子 1 個あたり $+\tfrac32 k$。

![図 2](/posts/experimental-cmp-course-notes/fig_2.png)

------------------------------------------------------------------------

## Drude モデル

正しい点；$\sigma=\dfrac{ne^2\tau}{m}$、$R_H=\dfrac{1}{ne}$、Wiedemann–Franz 則。

\[8pt\] 誤り；$\chi$、$c_v=\text{Const}$。

## Sommerfeld モデル（$+$QM、Fermi 統計）

$$
c_v=\frac{\pi^2k_{\mathrm B}}{3}(k_{\mathrm B}T)\,D(\varepsilon_{\mathrm F})=\gamma T
$$

## ランダウのフェルミ液体理論（Landau’s FL Theory）

charge / spin / $k$ は不変。interaction を加えると：

$$
\left\{\begin{array}{l} \text{有効質量 } m^* \text{ が変化、qp：dressed } e^-\\ \text{effective } f \text{ function} \end{array}\right.
$$

質量は定性的には変わらない（量的に変化するだけ）：

$$
\begin{aligned} c_v&=\frac13\frac{mk_F}{\hbar^2}k_{\mathrm B}^2T &&\longrightarrow & c_v&=\frac13\frac{m^*k_F}{\hbar^2}k_{\mathrm B}^2T,\\ \chi&=\frac{mk_F}{\hbar^2\pi^2}\mu_B^2 &&\longrightarrow & \chi&=\frac{m^*k_F}{\hbar^2\pi^2}\frac{1}{1+F_0^a}\mu_B^2 . \end{aligned}
$$

> **【Wilson 比】**
> 
> $$R_W=\frac{\pi^2k_{\mathrm B}^2}{3\mu_B^2}\frac{\chi}{\gamma}=\frac{1}{1+F_0^a}$$
>
> $m^*$ が消去され、interaction の存在が示される。
>

## Bloch のバンド理論

**Nearly Free Electron（ほぼ自由な電子）**；**Tight Binding（強束縛）**。

例：良い金属；例：悪い金属。

Al、Cu；部分的に占有された $d,f$ バンド。

## 格子振動 – フォノン

光学フォノン：dipole を変化させ、光と相互作用する。

$$
U_{\rm ph}=\sum_{q,n}\Big(\frac12+\frac{1}{e^{\hbar\omega_n(q)/kT}-1}\Big)\hbar\omega_n(q), \qquad \text{Debye：}T\to0,\ c_v\propto T^3 .
$$

## $c_v$ の実験測定（Calorimeter）

$$
\left\{\begin{array}{l} \text{Adiabatic}\\ \text{Relaxation time}\quad \Delta T=\Delta T_0\,e^{-t/\tau},\quad \tau=C_v/K\ \ \text{既知である必要：} K\\ \text{Membrane} \end{array}\right.
$$

## 非調和項

1⃝ phonon–phonon interaction：フォノン熱伝導 $\kappa\sim c_v\cdot\bar\lambda\cdot v$、相互作用がなければ $\bar\lambda\to\infty$。

2⃝ 熱膨張（Thermal expansion）：$\alpha\sim c_v$。測定：dilatometry。  
$\alpha=0$ の物質：ZrW$_2$O$_8$。

## 2　輸送特性

$$
\vec J=\mathbb L\cdot\vec F
$$

## 電気伝導

4 端子 / 6 端子測定；ac lock-in 法。$\sigma=ne^2\tau/m=ne\mu$。

#### 半古典的運動方程式 + 緩和時間近似（Semiclassical EOM + Relaxation time Approx.）

$$
\left.\begin{aligned} &\vec v=\frac1\hbar\nabla_k\varepsilon(\vec k),\qquad \vec F=\hbar\frac{\mathrm d\vec k}{\mathrm dt}\\ &\Big(\frac{\mathrm d\,\delta\vec k}{\mathrm dt}\Big)_{\rm Relax}=-\frac{\delta\vec k}{\tau} \end{aligned}\right\} \ \Longrightarrow\ \text{Displacement of Fermi Sea}
$$

Fermi 球の変位（Displacement of Fermi Sea）：$\delta\vec k=e\vec E\tau/\hbar$。

#### Boltzmann 輸送方程式

$$
\frac{\partial f}{\partial t}=-\vec v_k\cdot\nabla f-\dot{\vec k}\cdot\nabla_k f-\frac{f_k-f_k^0}{\tau}, \qquad \text{定常状態：}\ \frac{\partial f}{\partial t}=0 .
$$

$$
\vec J=\overleftrightarrow{\sigma}\cdot\vec E,\qquad \overleftrightarrow{\sigma}=\frac{1}{4\pi^3}\frac{e^2\tau}{\hbar}\int\frac{\vec v_k\vec v_k\,\mathrm dS_F}{v_k} \ \longrightarrow\ \frac{ne^2\tau}{m}\quad(\text{isotropic FS}).
$$

$$
\frac1\tau=\frac1{\tau_1}+\cdots\ \Rightarrow\ \rho=\rho_1+\cdots
$$

#### $e^-$–不純物

0 K でも現れ、ドープ濃度と正の相関をもつ。

#### $e^-$–フォノン

高温では $\rho\propto T$、低温では $\rho\propto T^5$（Bloch $T^5$ 則）。

$$
\frac{1}{\tau(\vec k)}=\frac{3}{(2\pi)^4}\frac{\pi}{Nmc^2}k_F^2\Big(\frac{\mathrm dE}{\mathrm dk}\Big)^{-1} \int\Big|\hat e\cdot\frac{\vec I_{kk'}}{|k_F'-k_F|}\Big|^2 n(k_F'-k_F)\,\omega(k_F'-k_F)\,(1-\cos\eta)\sin\eta\,\mathrm d\eta
$$

$$
\frac1\tau\propto\int n(\vec q)\,\omega(\vec q)\,(1-\cos\eta)\sin\eta\,\mathrm d\eta,\qquad \eta\text{：散乱角}
$$

高温：$n(k_F'-k_F)=\dfrac{k_{\mathrm B}T}{\hbar\omega}$ であり、したがって $1/\tau\propto T$。

低温：小角散乱のみで、$1-\cos\eta\approx\dfrac{\eta^2}{2}$、$\sin\eta\approx\eta$、$\omega\approx ck_F\eta$、$\bar n\approx e^{-\hbar\omega/kT}$；積分変数を変換すると $\Rightarrow\ 1/\tau\propto T^5$。

#### $e^-$–$e^-$

$\dfrac1\tau\sim\Big(\dfrac{k_{\mathrm B}T}{E_F}\Big)^2\propto T^2$。Landau FL の輸送上の特徴（transport signature）である。

------------------------------------------------------------------------

## 熱輸送

$$
J_Q=\kappa(-\nabla T)
$$

$e^-$、phonon、さらには熱を運べるあらゆる励起から寄与があり、電気伝導より複雑である。

#### 電子の熱伝導（Drude）

![図 3](/posts/experimental-cmp-course-notes/fig_3.png)

$$
\begin{aligned} J_Q&=\tfrac12 nv_x\big[\varepsilon(T_{x-v\tau})-\varepsilon(T_{x+v\tau})\big]\\ &=\tfrac12 nv_x\,\frac{\mathrm d\varepsilon}{\mathrm dT}\,\frac{\mathrm dT}{\mathrm dx}\,(-2v_x\tau)\\ &=v_x^2\tau c_v\,(-\nabla T_x)\\ &=\tfrac13 v^2\tau c_v\,(-\nabla T_x),\qquad \kappa=\tfrac13 v^2\tau c_v=\tfrac13 c_v\cdot v\cdot l . \end{aligned}
$$

ここで $c_v=n\,\mathrm d\varepsilon/\mathrm dT$ は単位体積あたりの比熱である。

導出の問題点：$v_x$ がどこでも同じとみなしているが、実際には $v_x$ は分布をもつ $\to$ 電場 / 温度差の釣り合い。

$$
\begin{aligned} \text{電気伝導：}\ \overleftrightarrow{\sigma}&=\frac{1}{4\pi^3}\frac{e^2\tau}{\hbar}\int\frac{\vec v_k\vec v_k\,\mathrm dS_F}{v_k},\\ \text{熱伝導：}\ \overleftrightarrow{\kappa}&=\frac{\pi^2k_{\mathrm B}}{3}k_{\mathrm B}T\,\frac{1}{4\pi^3}\frac{\tau}{\hbar}\int\frac{\vec v_k\vec v_k\,\mathrm dS_F}{v_k} \ \Rightarrow\ \kappa=\frac{\pi^2k_{\mathrm B}^2}{3e^2}T\sigma . \end{aligned}
$$

> **【Wiedemann–Franz 則】**
> 
> $$\frac{\kappa}{\sigma T}=\frac{\pi^2}{3}\frac{k_{\mathrm B}^2}{e^2}=L_0\quad(\text{Lorentz number})$$
>

WF 則（いずれも電子による輸送）：$\tau$ は他の要因との相互作用による緩和時間を表し、有効な運動量交換の範囲に影響する。

Good Metal：よく成り立つ。これは $\kappa_{e^-}\gg\kappa_{\rm phonon}$ であることを意味し、その理由は $v_{e^-}\gg v_{\rm phonon}$ だからである。

## 熱電輸送（Thermoelectrical Transport）

$\kappa_e$ の argument の修正：はじめは $T$ が大きいところで $v_x$ が大きい $\Rightarrow$ 正味の $e^-$ current $\Rightarrow$ 電荷が蓄積して $\mu_{\text{電気化学ポテンシャル}}=\mu-eEx$ が釣り合う。

#### 熱起電力（Thermopower）（Seebeck 係数）

$S=E/\nabla T$。

$$
\begin{aligned} \text{Drude Model：}\quad v_T&=\tfrac12\big(v_x(x-v\tau)-v_x(x+v\tau)\big)\\ &=\tfrac{1}{3m}\tau(-\nabla T)\,c_v/n,\\ v_x&=\vec E e\tau/m . \end{aligned}
$$

釣り合いでは $J_e=0$：

$$
S=E/\nabla T=c_v/3ne .
$$

自由電子気体：

$$
c_v=\frac{\pi^2}{2}n\Big(\frac{k_{\mathrm B}T}{\varepsilon_{\mathrm F}}\Big)k_{\mathrm B},\qquad S=\frac{\pi^2}{6}\Big(\frac{k_{\mathrm B}T}{\varepsilon_{\mathrm F}}\Big)\frac{k_{\mathrm B}}{e}.
$$

**電子が運ぶ平均熱容量（フェルミ面近傍 / total）。**

#### Peltier 効果

（電流がもたらす熱流、$\nabla T=0$）：$J_Q=\Pi J_e$。

#### Kelvin の関係式

$\Pi=TS$。

#### 応用

1⃝ 廃熱発電（$\nabla T\to J_e$）、効率は低い。

$$
\text{Figure of Merit}\quad ZT=\frac{\sigma S^2T}{\kappa}\quad\text{効率と正の相関をもつ。}
$$

(a) 絶縁体：$\sigma\to0$；(b) Good Metal：$ZT=S^2/L_0$。

$$
\left\{\begin{array}{l} \text{maximize } \sigma S^2\ \to\ \text{heavily doped narrow bandgap semiconductor with } n\sim10^{19}\text{--}10^{20}/\text{cm}^3\\ \text{minimize } \kappa \end{array}\right.
$$

2⃝ 冷却（$J_e\to J_Q$）。

------------------------------------------------------------------------

#### 熱電輸送の形式的な方程式（Formal Thermo-electric transport equation）

$$
\begin{pmatrix}J_e\\ J_Q\end{pmatrix}= \begin{pmatrix}T_{11}&T_{12}\\ T_{21}&T_{22}\end{pmatrix} \begin{pmatrix}E\\ -\nabla T\end{pmatrix}
$$

$$
\left\{\begin{array}{lll} \text{\textcircled{\scriptsize 1} 有り：} E \text{、無し：} \nabla T, & J_e=\sigma E & \Rightarrow\ T_{11}=\sigma\\ \text{\textcircled{\scriptsize 2} 無し：} J_e,\ \text{Seebeck coeff} & S=E/\nabla T & \Rightarrow\ T_{12}=\sigma S\\ \text{\textcircled{\scriptsize 3} 無し：} \nabla T,\ \text{Peltier eff} & \Pi=J_Q/J_e & \Rightarrow\ T_{21}=\sigma\Pi\\ \text{\textcircled{\scriptsize 4} 有り：} \nabla T \text{、無し：} J_e, & J_Q=\kappa(-\nabla T) & \Rightarrow\ T_{22}=\kappa+\sigma S\Pi\approx\kappa \end{array}\right.
$$

------------------------------------------------------------------------

## 3　MIT（金属絶縁体転移、Metal Insulator Transition）

#### バンド理論の枠内での MIT

1⃝ ドーピング；2⃝ 圧力（Wilson 転移）。  
TB モデル：バンド幅 $W\sim2zt$。  
目標：金属水素（あるいは水素化物）。

#### バンド理論を超えた MIT

- Mott 絶縁体（強い $e^-$–$e^-$ 斥力）

- Anderson 局在（無秩序）

- Peierls および Jahn–Teller 不安定性（強い el-ph 結合）

## 3.1　モット絶縁体（Mott Insulator）

直観：**NiO の謎**（NiO Puzzle）

![図 4](/posts/experimental-cmp-course-notes/fig_4.png)

------------------------------------------------------------------------

#### Mott の思考実験（gedanken expr.）

格子定数 $a\to\infty$ のとき、NiO $\to$ 絶縁体？

$$
\begin{array}{ccl} a\nearrow\quad \text{hopping integral } t\searrow & W\searrow & \Rightarrow\ \text{しかし hopping による K-gain はなお得られる}\\ \Updownarrow & & \quad\text{（}\boxed{\text{対抗する要因がない}}\text{、幅が狭くなった half-filled band にすぎない）}\\ \text{Kinetic Energy Gain}\searrow & & \end{array}
$$

#### 対抗する要因：$e^-$–$e^-$ Coulomb 斥力

good metal $\to$ **遮蔽**（Screening）$\to$ 弱い $e^-$–$e^-$ 斥力；  
$\searrow$ Yukawa（短距離）ポテンシャル。

#### Thomas–Fermi の遮蔽理論

![図 5](/posts/experimental-cmp-course-notes/fig_5.png)

$$
\begin{gathered} \nabla^2(\delta\Phi)=-4\pi e\,\delta n=4\pi e^2D(\varepsilon_{\mathrm F})\,\delta\Phi\\ \Rightarrow\ \nabla^2\delta\Phi=k^2\delta\Phi\ \Rightarrow\ \delta\Phi=\frac{e^2}{r}e^{-kr} \end{gathered}
$$

方程式（**トーマス–フェルミ遮蔽長**（Thomas–Fermi Screening Length））：

$$
\lambda\sim1/k\sim n^{-1/6}\sim d^{1/2}\ \ll a .
$$

Good Metal である。

------------------------------------------------------------------------

#### $e^-$–$e^-$ Coulomb 相互作用

![図 6](/posts/experimental-cmp-course-notes/fig_6.png)

$d>d_c$：金属 $\to$ 絶縁体。

------------------------------------------------------------------------

## 3.2　Hubbard モデル

$$
H=-t\sum_{\langle i,j\rangle,\sigma}c_{i\sigma}^\dagger c_{j\sigma}+U\sum_i n_{i\uparrow}n_{i\downarrow}
$$

$W\sim2zt$.

![図 7](/posts/experimental-cmp-course-notes/fig_7.png)

*図中の表記：半满 = 半充填*

![図 8](/posts/experimental-cmp-course-notes/fig_8.png)

$$
E_g\sim U-W\sim U-2zt .
$$

例：遷移金属酸化物、ABO$_3$ 構造。

ABO$_3$：A は頂点、B は体心、O は面心。

------------------------------------------------------------------------

## 3.3　Mott 絶縁体 vs 電荷移動型絶縁体（Charge-transfer Insulator）

$E_g$ は O 原子の $p$ 軌道のバンドで決まる。  
電荷移動型：$\boxed{d\text{-}p\ \text{close}\to\text{hybridized}}$オンサイト Coulomb 斥力が弱い $\ \Downarrow\Downarrow\;$ ギャップが小さい。

![図 9](/posts/experimental-cmp-course-notes/fig_9.png)

原子番号 $\searrow$、イオン半径 $\nearrow$、立方体に近づく；  
O–Ni–O の結合角が $\pi$ に近づき、overlap $\nearrow$、$W\nearrow$；  
$E_g\searrow$、$T_c\searrow$。

**鋭い転移（Sharp transition）：**$E_g$ が小さくなって（$E_g>0$）熱励起が強まるためではなく、$T$ が大きくなって O–Ni–O がよりまっすぐになり、overlap が大きくなって $E_g<0$ となり、金属状態に入るためである。

## 3.4　フィリング制御 Mott MIT（Filling controlled Mott MIT）

YTiO$_3$ に Ca をドープする。Y$^{3+}$、Ca$^{2+}$ なのでホールが導入されて $U$ が減少し、Gap $\sim U-2zt\searrow$ となって I $\to$ M が起こる。**（丸ごとドープする必要はない（？））**

- LaTiO$_3$ のオンサイト斥力 $U< U(\text{YTiO}_3)$。

- Sr$^{2+}$ を LaTiO$_3$ にドープ：Sr$^{2+}$ は 1 hole を導入し、上と同様；O$^{2-}$ は 2 hole を導入する。

ドープによる MIT $\to$ $\rho\sim\rho_0+AT^2$ を示す。

------------------------------------------------------------------------

## 3.5　長距離反強磁性秩序（Long range AF order）

$\to$ 仮想ホッピング（virtual hopping）$\to$ 2 次摂動。  
強磁性秩序では NN Spin が同じ向きなので、virtual hopping が起こらない。

$$
\Delta E\sim-\frac{t^2}{U}=\frac{|\langle\varphi_1|V|\varphi_2\rangle|^2}{\varepsilon_1-\varepsilon_2}
$$

#### Slater 絶縁体

![図 10](/posts/experimental-cmp-course-notes/fig_10.png)

*図中の表記：势能周期也变为 = ポテンシャルの周期も次のようになる、打开 = 開く、不一定要较大 = 必ずしも大きくなくてよい*

#### Wigner 結晶

$$
\text{Coulomb energy}\sim\frac{e^2}{r_0}\qquad\longleftrightarrow\qquad \text{Kinetic energy}\sim\frac{\hbar^2}{mr_0^2}
$$

**Mott と同様、いずれも $E_p$ と $E_k$ の争いである：$\Delta E_p$ が大きい $\to$ 絶縁体；$\Delta E_k$ が大きい $\to$ 金属。**

ただし Wigner 結晶は実現が難しい；$e^-$ を液体 He の超流動体の上に置けば実現しやすい。**クリーンだからである**

------------------------------------------------------------------------

## 3.6　Anderson 局在による MIT

直観：**スピン拡散問題**（Spin Diffusion Problem）

ESR（Electron Spin Resonance、核磁気共鳴と類似）：Zeeman 分裂 $\to\Delta E=g_s\mu_B B\to$ 吸収スペクトル。  
unpaired $e^-$ が必要；原子核はもともと unpaired $\to$ NMR のほうが応用範囲が広い。

スピンドナーの緩和時間：実験 $\gg$ 理論。

$$
\begin{array}{ccc} \text{spin site energy } \varepsilon_j\to\text{randomness} & & \text{NN spin interaction}\\ \uparrow & & \downarrow\\ \text{NN Spin のランダムな分布に由来} & & \text{spin diffusion} \end{array}
$$

------------------------------------------------------------------------

#### Anderson モデル $=$ ランダム Hubbard モデル

$$
\text{Parameter}\quad \delta=V/W\qquad \begin{array}{ll} \delta\ll1 & \text{delocalized}\\ \delta>1 & \text{Strong Localization, Strong Randomness} \end{array}
$$

$V$：準位の分散；$W$：バンド幅。

#### 具体的な説明：Thouless の摂動論的議論

1 次摂動：

$$
{}|n\rangle=|n^0\rangle+\boxed{\sum|k^0\rangle\frac{\langle k^0|T|n^0\rangle}{E_n^0-E_k^0}} \sim\frac tV\sim\frac WV\sim\frac1\delta .
$$

大きいほど delocalize する。

![図 11](/posts/experimental-cmp-course-notes/fig_11.png)

*図中の表記：大， = 大きい、小， = 小さい*

$\delta\nearrow$、ランダムさ $\nearrow$、局在 $\nearrow$。  
$|\psi|^2$ が path を形成し、$\varepsilon_j$ の近いサイトを示す。

$\varepsilon_F$ が extended 状態内にある $\to$ **金属** / localized 状態内にある $\to$ 絶縁体。**localized な状態は伝導しない。**

- $\alpha$ 粒子を LuRh$_4$B$_4$ に照射 $\to$ 強度 $\nearrow$ $\to$ ランダムさ $\nearrow$ $\to$ Mobility Edge が変わる。

- Au ドープ Ge$_{1-x}$Au$_x$ $\to$ ドープ量 $\nearrow$ $\to$ $\varepsilon_F\nearrow$ $\to$ I $\to$ M。

まだ 2 つの問題が残る：1⃝ 最小伝導度（minimum conductivity）（Mott）は**不連続**；2⃝ 次元性。

------------------------------------------------------------------------

1⃝ 平均自由行程 $l>a$ なので $\sigma_{\min}$ が存在する $\Rightarrow$ 急激な転移となり、実験と矛盾する。

2⃝ **スケーリング理論**（Scaling Theory）。前提：$B=0$、SOC なし。

$$
\begin{gathered} \text{dimensionless}\quad g(L)=G(L)/G_0,\\ \text{scaling function}\quad \beta(g)=\frac{\mathrm d(\ln g)}{\mathrm d(\ln L)} . \end{gathered}
$$

![図 12](/posts/experimental-cmp-course-notes/fig_12.png)

強局在領域（Strong Localized Regime）：$G(L)=G'e^{-L/\xi}$。

「$d\le2$ では金属状態はなく、disorder があれば必ず絶縁体であり、MIT はない」；  
「$d=3$ では転移は連続」であり、Mott の最小伝導度と矛盾する。

$L$ と波動関数の広がり $\to$ 伝導度：

![図 13](/posts/experimental-cmp-course-notes/fig_13.png)

------------------------------------------------------------------------

## 3.7　弱局在（Weak Localization）

自由行程 $l\gg$ 格子定数 $a\sim1/k_F$；$l$ は disorder に関係する。

$$
\text{Perturbative Parameter}\quad \gamma=\frac{1}{k_Fl}\ll1,\qquad \sigma=\sigma_0+\underline{\underline{\delta\sigma}}\quad{\text{disorder induced}}
$$

$$
\frac{\delta\sigma}{\sigma}=-\gamma_d \begin{cases} (\tau_\phi/\tau)^{1/2} & d=1\\ \gamma\ln(\tau_\phi/\tau) & d=2\\ \gamma^2(\tau_\phi/\tau)^{-1/2} & d=3 \end{cases} \qquad \begin{array}{l} \text{inelastic}\to\tau_\phi\\ \text{elastic}\to\tau \end{array} \ \Rightarrow\ \tau_\phi/\tau>1
$$

$$
\tau_\phi/\tau\sim\Big(\frac1T\Big)^\eta,\qquad T\searrow\ \tau_\phi\nearrow,\qquad \eta\ \text{は decoherence mechanism に依存}.
$$

$d\nearrow$、**自己交差ループ**（self crossing loop）$\searrow$；self crossing loop $\to$ 局在状態がより有利。

$d=1$；$T\to0$；強い絶縁化傾向。

$d=2$；$T\to0$；弱い絶縁化傾向。

$d=3$；$T\to0$；消失する（self crossing loop がより少ないため）。

Anderson 局在は一般の wave にも存在する。

------------------------------------------------------------------------

## 3.8　格子歪み（Lattice Distortion）

#### Peierls 効果

$a\to2a$ が<u>より安定</u>：半充填のところでギャップが開く $\to$ 絶縁体になる。  
運動エネルギーの利得 $\sim u^2\ln u$ / 弾性エネルギー $u^2$（小さい $u\sim\delta a/a$ でより安定）。

**電荷密度波**（Charge Density Wave）（$|\psi|^2$ が周期性を示す）  
$\downarrow$ $2a$ という新しい周期が現れる。  
任意の $k_F$ での distortion $\to$ 任意の周期の格子歪みを形成しうる。

#### 格子歪みのメカニズム

Peierls 転移の駆動力 $\to$ el-ph 結合。  
1D では「Fermi Sea」$\to$「Fermi String」：$k_{\rm ph}\sim2k_F$ のものだけが電子と強く結合する。

#### Kohn 異常とフォノンのソフト化

![図 14](/posts/experimental-cmp-course-notes/fig_14.png)

$$
\text{el-ph}\to\text{CDW gap at }\pm k_F,\qquad T_p=\frac{\Delta(0)}{1.76\,k_{\mathrm B}},\quad \Delta(0)\ \text{gap}.
$$

**電子–フォノン結合による新しい準粒子の分散関係。**

<strong>CDW：</strong>1⃝ 1D；2⃝ 転移前は金属；3⃝ 強い el-ph 結合、柔らかい格子。

------------------------------------------------------------------------

TTF-TCNQ：有機導体。

$$
\text{neutron}\ \left\{\begin{array}{l} \text{elastic}\to\text{lattice structure}\\ \text{inelastic}\to\text{Dispersion Relation of phonon} \end{array}\right.
$$

------------------------------------------------------------------------

## 3.9　擬 1 次元物質とネスティング（Quasi 1D Material & Nesting）

ネスティング $\leftarrow$ **平行なフェルミ面**（Parallel Fermi Surface）：  
$\vec k_0$ で一つの面全体の電子を別の FS へ励起できる  
$\downarrow$  
強い el-ph 結合 $\to$ CDW。

![図 15](/posts/experimental-cmp-course-notes/fig_15.png)

NbSe$_3$ には 3 種類の CDW があり、$T$ の変化とともに一つずつ壊れていく。

![図 16](/posts/experimental-cmp-course-notes/fig_16.png)

*図中の表記：不太明显的 = あまり明瞭でない*

------------------------------------------------------------------------

## 3.10　Jahn–Teller 定理

非直線型の degenerate molecule は不安定である。

![図 17](/posts/experimental-cmp-course-notes/fig_17.png)

*図中の表記：排斥大 = 斥力が大きい、排斥小 = 斥力が小さい*

![図 18](/posts/experimental-cmp-course-notes/fig_18.png)

*図中の表記：引入电子，改变 = 電子を導入して変える、有 = ある*

------------------------------------------------------------------------

#### 格子による MIT（Lattice MIT）

$\left\{\begin{array}{l}\text{CDW}\\ \text{JT}\end{array}\right.$格子歪み

## 4　低次元系

擬 2 次元、2 次元、擬 1 次元、1 次元、0 次元。

$$
\text{dimensionality}\ \left\{\begin{array}{l} \to\text{DOS}\\ \to\text{el-el correlation}\\ \to\text{配位数 } z \end{array}\right.
$$

## 5　表面再構成

- 絶縁体（Si）：超格子を形成；

- 金属（Au）：金属結合に方向性がない $\to$ 最密充填になりやすい。

Si(100)；dimer を形成する。

Si(111)；5 層の $7\times7$ 超構造（superstructure）を形成し、STM で観測できる。

Au(111)；fcc / hcp が交互に積層し、しわをもつ（ABC / ABA）。

Cu(111)；フェルミ面がなく、ギャップがある $\to$ step edge / 不純物での反射により波紋（定在波）が生じる。

------------------------------------------------------------------------

## 6　表面の作製

$$
\text{Cleaning}\ \left\{\begin{array}{l} \text{bulk material in UHV (Ultrahigh Vacuum)}\\ \quad\hookrightarrow\ \text{van der Waals 層間相互作用}\\ \text{ion sputtering}\\ \text{high temperature annealing}\to\text{Metal} \end{array}\right.
$$

成長：MBE（Molecular Beam Epitaxy、分子線エピタキシー）。

## 6.1　MBE

$$
\text{表面温度の精密制御}\ \left\{\begin{array}{ll} \text{高すぎる} & \text{desorption が起こる}\\ \text{低すぎる} & \text{migration が不十分、島状成長} \end{array}\right.
$$

ソース温度 $\to$ 蒸発レート。

UHV（良好な真空度）$\to$ deposition が十分に起こり、濃度が均一。

質量分析計；Effusion cell；基板（substrate）；RHEED。

ガス成分の分析；温度制御、fast shutter；温度制御；表面状態の分析。

#### その場（in-situ）観測：RHEED 振動

周波数 $\Rightarrow$ 成長速度；強度 $\Rightarrow$ 成長の様子：

$$
\begin{array}{ccc} 0 & \to & \text{強}\\ \tfrac12 & \to & \text{弱}\\ 1 & \to & \text{強} \end{array}
$$

------------------------------------------------------------------------

## 7　走査型トンネル顕微鏡（STM, Scanning Tunneling Microscopy）

正バイアス $\to$ 試料の空状態を測る；  
負バイアス $\to$ 占有状態を測る。

![図 19](/posts/experimental-cmp-course-notes/fig_19.png)

Tip は試料との<u>距離に敏感</u> $\to$ 精密な測定が可能。

試料（Sample）、探針（Tip）、粗動接近機構（Coarse Approach System）、piezo、ばね（Spring）：

$$
\text{Spring}\ \left\{\begin{array}{l} \text{低周波ばね}\to\text{高周波を除去}\\ \text{Rigid STM}\to\text{低周波を除去} \end{array}\right.
$$

Tip の作製 $\to$ 自己選択効果。

$$
\text{Piezoelectric Scanner}\ \left\{\begin{array}{lll} \text{Tipped} & \text{3D 調整} & \text{Rigid さが不足}\\ \text{Tube} & \text{Compact} & \end{array}\right.
$$

Coarse Approach System $\to$ 進み方で STM の Type が決まる。容量測定、圧電セラミックス。

------------------------------------------------------------------------

## 7.1　動作モード（Operation mode）

1⃝ **トポグラフィー**（Topography）

$$
\left\{\begin{array}{l}
\text{distance constant}\to\text{Sample に衝突しうる}\\
\text{current constant}
\end{array}\right.
$$

測っているのは DOS であり、格子構造ではない。

2⃝ **分光**（Spectroscopy）

$$
I=\frac{2\pi e}{\hbar}\rho_{\rm tip}(0)\underbrace{\int_0^{eV}\mathrm dE\,|T|^2\rho_{\rm sample}(E)}_{\text{integrated LDOS}}
$$

$$
\frac{\mathrm dI}{\mathrm dV}\propto\rho_{\rm sample}(r_0,eV)\qquad\text{AC Lock-in amplifier}
$$

表面のバンドの測定に用いる。Step が現れる $\to$ 2D 電子ガス。

定在波パターン（Standing Wave Pattern）は分散関係の測定に使える。

3⃝ **操作**（Manipulation）：Tip で原子を引きつけ、Sample 表面上で動かす。  
例：Quantum Corral、Quantum Mirage。

------------------------------------------------------------------------

## STM

$$
\text{Advantage}\ \left\{\begin{array}{l} \text{原子レベルの実空間分解能}\\ \text{単原子 / 分子の操作}\\ \text{高精度分光（占有状態 \& 空状態）}\\ \text{極限環境で動作可能} \end{array}\right.
$$

$$
\text{Limit}\ \left\{\begin{array}{l} \text{surface sensitive}\\ \text{bulk property は測れない}\\ \text{insulator の測定は困難（} e^- \text{ tunneling が関わるため）}\\ \text{直接の } k\text{-space 情報はない} \end{array}\right.
$$

---

![図 20](/posts/experimental-cmp-course-notes/fig_20.jpg)

*図中の表記：实验凝聚态选讲 = 実験物性物理選講、课程笔记 = 講義ノート*

期末、もう勉強する気力がない～

## 参考文献

1. 王亚愚. 实验凝聚态选讲（课程）. 清华大学物理系.
