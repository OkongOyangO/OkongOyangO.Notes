---
title: "😪“实验凝聚态选讲”课程笔记"
date: 2021-12-11T17:02:14+08:00
draft: false
math: true
tags: ["Experimental Condensed Matter", "Transport", "Solid State Physics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

放一个THU物理系知名课程，亚愚老师开的“实验凝聚态选讲”的笔记，本次笔记主要包括该课程上半学期的内容（因为其被扣了6分总评所以退课跑路了，大概也没有下半学期的整理了～可能明年二战再传？）
“实验凝聚态选讲”这门课是亚愚老师开给学过固体物理、并有志于从事凝聚态方向同学们的一门优质课程！上半学期的内容主要包括：

<!--more-->

+ 固体材料的基本性质：电阻率、磁化率、比热，以及他们的实验测量方法

+ 固体材料内的输运现象：热导、电导、热电效应，及其实验测量

+ 能带论和非能带论框架下的金属-绝缘体转变（MIT，即Metal-Insulator Tranzition），后者包括Mott机制（电子间相互作用）、Anderson机制（无序）、Pierls & Jahn-Teller instability（电声耦合），以及丰富的实验数据分析

+ 低维系统：截止期中前，包括表面重构、MBE、STM。其中之后包括整数/分数量子霍尔效应等一系列量子霍尔效应，Luttinger Liquid、Quantum dot等更低维的量子系统。

总而言之，亚愚老师的课程内容十分丰富，基本包括实验凝聚态的大部分内容，且从事理论工作的同学老师也能从中获取很多有用的凝聚态方面的知识，我直接吹爆！

当然以下为本人期中之前临时抱佛脚的速成笔记，不可能cover老师上课的各方面细节，也不敢称抓住了其中的essence，只能称是我对自己在这门课上学到知识的主观总结，请不要把笔记内容和亚愚老师的真实教学质量相关联（

大家姑且看个乐吧～

**手写原稿 PDF：**[expcm_course_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/expcm_course/expcm_course_handwritten.pdf)

**LaTeX 排版 PDF：**[expcm_course_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/expcm_course/expcm_course_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/444076517>

---

## 1　Normal metal at low $T$

![图 1](/posts/experimental-cmp-course-notes/fig_1.png)

- $\rho_{\text{剩余}}$：杂质散射 etc. **（Kondo Effect）** （Superconductivity）；  
  $\rho_{\text{el-ph}}$：Bloch $T^5$ 律（低温），$\propto T$（高温）；  
  $\rho_{\text{el-el}}$：$T^2$ 律。

- **泡利顺磁**（Pauli Paramagnetism）：$M\sim\mu_B B\,\mathrm{DOS}(\varepsilon_{\mathrm F})$。

- 电子比热 $+$ 声子比热：$c_v\sim\gamma T+\beta T^3$。仅有 $\sim k_{\mathrm B}T/E_F$ 有贡献；有贡献部分一个电子 $+\tfrac32 k$。

![图 2](/posts/experimental-cmp-course-notes/fig_2.png)

------------------------------------------------------------------------

## Drude Model

正确；$\sigma=\dfrac{ne^2\tau}{m}$，$R_H=\dfrac{1}{ne}$，Wiedemann–Franz Law。

\[8pt\] 错误；$\chi$，$c_v=\text{Const}$。

## Sommerfeld Model（$+$QM，Fermi Statistics）

$$
c_v=\frac{\pi^2k_{\mathrm B}}{3}(k_{\mathrm B}T)\,D(\varepsilon_{\mathrm F})=\gamma T
$$

## 朗道费米液体理论（Landau’s FL Theory）

charge / spin / $k$ 不变。加入 interaction：

$$
\left\{\begin{array}{l} \text{有效质量 } m^* \text{ 变化，qp：dressed } e^-\\ \text{effective } f \text{ function} \end{array}\right.
$$

质量非定性变化：

$$
\begin{aligned} c_v&=\frac13\frac{mk_F}{\hbar^2}k_{\mathrm B}^2T &&\longrightarrow & c_v&=\frac13\frac{m^*k_F}{\hbar^2}k_{\mathrm B}^2T,\\ \chi&=\frac{mk_F}{\hbar^2\pi^2}\mu_B^2 &&\longrightarrow & \chi&=\frac{m^*k_F}{\hbar^2\pi^2}\frac{1}{1+F_0^a}\mu_B^2 . \end{aligned}
$$

> **【Wilson Ratio】**
> 
> $$R_W=\frac{\pi^2k_{\mathrm B}^2}{3\mu_B^2}\frac{\chi}{\gamma}=\frac{1}{1+F_0^a}$$
>
> 消去 $m^*$，证明 interaction 存在。
>

## Bloch’s Band Theory

**Nearly Free Electron**；**Tight Binding**。

e.g. good metal；e.g. bad metal。

Al，Cu；partially filled $d,f$ band。

## Lattice Vibration – Phonon

光学声子：变化 dipole，与光相互作用。

$$
U_{\rm ph}=\sum_{q,n}\Big(\frac12+\frac{1}{e^{\hbar\omega_n(q)/kT}-1}\Big)\hbar\omega_n(q), \qquad \text{Debye：}T\to0,\ c_v\propto T^3 .
$$

## $c_v$ 实验测量（Calorimeter）

$$
\left\{\begin{array}{l} \text{Adiabatic}\\ \text{Relaxation time}\quad \Delta T=\Delta T_0\,e^{-t/\tau},\quad \tau=C_v/K\ \ \text{需已知 } K\\ \text{Membrane} \end{array}\right.
$$

## 非谐项

1⃝ phonon–phonon interaction：声子热导 $\kappa\sim c_v\cdot\bar\lambda\cdot v$，无相互作用时 $\bar\lambda\to\infty$。

2⃝ Thermal expansion：$\alpha\sim c_v$。测量：dilatometry。  
$\alpha=0$ material：ZrW$_2$O$_8$。

## 2　输运性质

$$
\vec J=\mathbb L\cdot\vec F
$$

## 电输运

4 端 / 6 端测量；ac lock-in method。$\sigma=ne^2\tau/m=ne\mu$。

#### Semiclassical EOM + Relaxation time Approx.

$$
\left.\begin{aligned} &\vec v=\frac1\hbar\nabla_k\varepsilon(\vec k),\qquad \vec F=\hbar\frac{\mathrm d\vec k}{\mathrm dt}\\ &\Big(\frac{\mathrm d\,\delta\vec k}{\mathrm dt}\Big)_{\rm Relax}=-\frac{\delta\vec k}{\tau} \end{aligned}\right\} \ \Longrightarrow\ \text{Displacement of Fermi Sea}
$$

Displacement of Fermi Sea：$\delta\vec k=e\vec E\tau/\hbar$。

#### Boltzmann transport eqn.

$$
\frac{\partial f}{\partial t}=-\vec v_k\cdot\nabla f-\dot{\vec k}\cdot\nabla_k f-\frac{f_k-f_k^0}{\tau}, \qquad \text{稳态：}\ \frac{\partial f}{\partial t}=0 .
$$

$$
\vec J=\overleftrightarrow{\sigma}\cdot\vec E,\qquad \overleftrightarrow{\sigma}=\frac{1}{4\pi^3}\frac{e^2\tau}{\hbar}\int\frac{\vec v_k\vec v_k\,\mathrm dS_F}{v_k} \ \longrightarrow\ \frac{ne^2\tau}{m}\quad(\text{isotropic FS}).
$$

$$
\frac1\tau=\frac1{\tau_1}+\cdots\ \Rightarrow\ \rho=\rho_1+\cdots
$$

#### $e^-$–impurity

0 K 出现，与掺杂浓度正相关。

#### $e^-$–phonon

高温 $\rho\propto T$，低温 $\rho\propto T^5$（Bloch $T^5$ 律）。

$$
\frac{1}{\tau(\vec k)}=\frac{3}{(2\pi)^4}\frac{\pi}{Nmc^2}k_F^2\Big(\frac{\mathrm dE}{\mathrm dk}\Big)^{-1} \int\Big|\hat e\cdot\frac{\vec I_{kk'}}{|k_F'-k_F|}\Big|^2 n(k_F'-k_F)\,\omega(k_F'-k_F)\,(1-\cos\eta)\sin\eta\,\mathrm d\eta
$$

$$
\frac1\tau\propto\int n(\vec q)\,\omega(\vec q)\,(1-\cos\eta)\sin\eta\,\mathrm d\eta,\qquad \eta\text{：散射角}
$$

高温：$n(k_F'-k_F)=\dfrac{k_{\mathrm B}T}{\hbar\omega}$，从而 $1/\tau\propto T$。

低温：仅有小角度，$1-\cos\eta\approx\dfrac{\eta^2}{2}$，$\sin\eta\approx\eta$，$\omega\approx ck_F\eta$，$\bar n\approx e^{-\hbar\omega/kT}$；积分换元 $\Rightarrow\ 1/\tau\propto T^5$。

#### $e^-$–$e^-$

$\dfrac1\tau\sim\Big(\dfrac{k_{\mathrm B}T}{E_F}\Big)^2\propto T^2$。transport signature of Landau FL.

------------------------------------------------------------------------

## 热输运

$$
J_Q=\kappa(-\nabla T)
$$

可来自 $e^-$、phonon 以及任何可以携带热的激发，比电导更复杂。

#### 电子热导（Drude）

![图 3](/posts/experimental-cmp-course-notes/fig_3.png)

$$
\begin{aligned} J_Q&=\tfrac12 nv_x\big[\varepsilon(T_{x-v\tau})-\varepsilon(T_{x+v\tau})\big]\\ &=\tfrac12 nv_x\,\frac{\mathrm d\varepsilon}{\mathrm dT}\,\frac{\mathrm dT}{\mathrm dx}\,(-2v_x\tau)\\ &=v_x^2\tau c_v\,(-\nabla T_x)\\ &=\tfrac13 v^2\tau c_v\,(-\nabla T_x),\qquad \kappa=\tfrac13 v^2\tau c_v=\tfrac13 c_v\cdot v\cdot l . \end{aligned}
$$

其中 $c_v=n\,\mathrm d\varepsilon/\mathrm dT$ 为单位体积比热。

推导问题：认为 $v_x$ 处处相同，事实上 $v_x$ 有分布 $\to$ 电场 / 温差平衡。

$$
\begin{aligned} \text{电导：}\ \overleftrightarrow{\sigma}&=\frac{1}{4\pi^3}\frac{e^2\tau}{\hbar}\int\frac{\vec v_k\vec v_k\,\mathrm dS_F}{v_k},\\ \text{热导：}\ \overleftrightarrow{\kappa}&=\frac{\pi^2k_{\mathrm B}}{3}k_{\mathrm B}T\,\frac{1}{4\pi^3}\frac{\tau}{\hbar}\int\frac{\vec v_k\vec v_k\,\mathrm dS_F}{v_k} \ \Rightarrow\ \kappa=\frac{\pi^2k_{\mathrm B}^2}{3e^2}T\sigma . \end{aligned}
$$

> **【Wiedemann–Franz Law】**
> 
> $$\frac{\kappa}{\sigma T}=\frac{\pi^2}{3}\frac{k_{\mathrm B}^2}{e^2}=L_0\quad(\text{Lorentz number})$$
>

WF Law（均为电子输运）：$\tau$ 用于反映与其他因素作用导致的弛豫时间，影响有效动量交换范围。

Good Metal：符合好，说明 $\kappa_{e^-}\gg\kappa_{\rm phonon}$，因为 $v_{e^-}\gg v_{\rm phonon}$。

## Thermoelectrical Transport

$\kappa_e$ argument 修正：开始 $T$ 较大处 $v_x$ 大 $\Rightarrow$ net $e^-$ current $\Rightarrow$ 电荷积累使 $\mu_{\text{电化学势}}=\mu-eEx$ 平衡。

#### 温差电动势（Thermopower）（Seebeck coeff.）

$S=E/\nabla T$。

$$
\begin{aligned} \text{Drude Model：}\quad v_T&=\tfrac12\big(v_x(x-v\tau)-v_x(x+v\tau)\big)\\ &=\tfrac{1}{3m}\tau(-\nabla T)\,c_v/n,\\ v_x&=\vec E e\tau/m . \end{aligned}
$$

平衡时 $J_e=0$：

$$
S=E/\nabla T=c_v/3ne .
$$

自由电子气：

$$
c_v=\frac{\pi^2}{2}n\Big(\frac{k_{\mathrm B}T}{\varepsilon_{\mathrm F}}\Big)k_{\mathrm B},\qquad S=\frac{\pi^2}{6}\Big(\frac{k_{\mathrm B}T}{\varepsilon_{\mathrm F}}\Big)\frac{k_{\mathrm B}}{e}.
$$

**电子携带的平均热容（费米面附近 / total）。**

#### Peltier effect

（电流带来的热流，$\nabla T=0$）：$J_Q=\Pi J_e$。

#### Kelvin relation

$\Pi=TS$。

#### 应用

1⃝ 废热发电（$\nabla T\to J_e$），效率低。

$$
\text{Figure of Merit}\quad ZT=\frac{\sigma S^2T}{\kappa}\quad\text{与效率正相关。}
$$

(a) insulator：$\sigma\to0$；(b) Good Metal：$ZT=S^2/L_0$。

$$
\left\{\begin{array}{l} \text{maximize } \sigma S^2\ \to\ \text{heavily doped narrow bandgap semiconductor with } n\sim10^{19}\text{--}10^{20}/\text{cm}^3\\ \text{minimize } \kappa \end{array}\right.
$$

2⃝ 制冷（$J_e\to J_Q$）。

------------------------------------------------------------------------

#### Formal Thermo-electric transport equation

$$
\begin{pmatrix}J_e\\ J_Q\end{pmatrix}= \begin{pmatrix}T_{11}&T_{12}\\ T_{21}&T_{22}\end{pmatrix} \begin{pmatrix}E\\ -\nabla T\end{pmatrix}
$$

$$
\left\{\begin{array}{lll} \text{\textcircled{\scriptsize 1} 有 } E \text{ 无 } \nabla T, & J_e=\sigma E & \Rightarrow\ T_{11}=\sigma\\ \text{\textcircled{\scriptsize 2} 无 } J_e,\ \text{Seebeck coeff} & S=E/\nabla T & \Rightarrow\ T_{12}=\sigma S\\ \text{\textcircled{\scriptsize 3} 无 } \nabla T,\ \text{Peltier eff} & \Pi=J_Q/J_e & \Rightarrow\ T_{21}=\sigma\Pi\\ \text{\textcircled{\scriptsize 4} 有 } \nabla T \text{ 无 } J_e, & J_Q=\kappa(-\nabla T) & \Rightarrow\ T_{22}=\kappa+\sigma S\Pi\approx\kappa \end{array}\right.
$$

------------------------------------------------------------------------

## 3　MIT（Metal Insulator Transition）

#### MIT within Band Theory

1⃝ Doping；2⃝ Pressure（Wilson Transition）。  
TB Model：Band Width $W\sim2zt$。  
目标：Metallic Hydrogen（or 氢化物）。

#### MIT beyond Band theory

- Mott insulator （Strong $e^-$–$e^-$ repulsion）

- Anderson Localization （Disorder）

- Peierls and Jahn–Teller instability （Strong el-ph coupling）

## 3.1　莫特绝缘体（Mott Insulator）

Intuition：**NiO Puzzle**

![图 4](/posts/experimental-cmp-course-notes/fig_4.png)

------------------------------------------------------------------------

#### Mott’s gedanken expr.

lattice const $a\to\infty$，NiO $\to$ Insulator？

$$
\begin{array}{ccl} a\nearrow\quad \text{hopping integral } t\searrow & W\searrow & \Rightarrow\ \text{但 hopping 仍可有 K-gain}\\ \Updownarrow & & \quad\text{（}\boxed{\text{无对抗因素}}\text{，仅是变窄的 half-filled band）}\\ \text{Kinetic Energy Gain}\searrow & & \end{array}
$$

#### 对抗因素：$e^-$–$e^-$ Coulomb Repulsion

good metal $\to$ **Screening** $\to$ weak $e^-$–$e^-$ repulsion；  
$\searrow$ Yukawa（short-range）Potential。

#### Thomas–Fermi’s theory of screening

![图 5](/posts/experimental-cmp-course-notes/fig_5.png)

$$
\begin{gathered} \nabla^2(\delta\Phi)=-4\pi e\,\delta n=4\pi e^2D(\varepsilon_{\mathrm F})\,\delta\Phi\\ \Rightarrow\ \nabla^2\delta\Phi=k^2\delta\Phi\ \Rightarrow\ \delta\Phi=\frac{e^2}{r}e^{-kr} \end{gathered}
$$

方程（**托马斯–费米屏蔽长度**（Thomas–Fermi Screening Length））：

$$
\lambda\sim1/k\sim n^{-1/6}\sim d^{1/2}\ \ll a .
$$

Good Metal.

------------------------------------------------------------------------

#### $e^-$–$e^-$ Coulomb Interaction

![图 6](/posts/experimental-cmp-course-notes/fig_6.png)

$d>d_c$：Metal $\to$ Insulator。

------------------------------------------------------------------------

## 3.2　Hubbard Model

$$
H=-t\sum_{\langle i,j\rangle,\sigma}c_{i\sigma}^\dagger c_{j\sigma}+U\sum_i n_{i\uparrow}n_{i\downarrow}
$$

$W\sim2zt$.

![图 7](/posts/experimental-cmp-course-notes/fig_7.png)

![图 8](/posts/experimental-cmp-course-notes/fig_8.png)

$$
E_g\sim U-W\sim U-2zt .
$$

e.g. 过渡金属氧化物，ABO$_3$ 结构。

ABO$_3$：A 顶点，B 体心，O 面心。

------------------------------------------------------------------------

## 3.3　Mott Insulator vs Charge-transfer Insulator

$E_g$ 取决于 O 原子 $p$-orbit 的能带。  
Charge-transfer： $\boxed{d\text{-}p\ \text{close}\to\text{hybridized}}$weak onsite Coulomb repulsion $\ \Downarrow\Downarrow\;$ small gap。

![图 9](/posts/experimental-cmp-course-notes/fig_9.png)

原子序数 $\searrow$，离子半径 $\nearrow$，接近立方体；  
O–Ni–O 键角趋近 $\pi$，overlap $\nearrow$，$W\nearrow$；  
$E_g\searrow$，$T_c\searrow$。

<strong>Sharp transition：</strong>不是由于 $E_g$ 变小（$E_g>0$）使热激发变强导致的，而是 $T$ 变大使 O–Ni–O 更直，overlap 更大，$E_g<0$ 导致进入金属态。

## 3.4　Filling controlled Mott MIT

向 YTiO$_3$ 中掺 Ca，Y$^{3+}$，Ca$^{2+}$，引入空穴，减小 $U$，Gap $\sim U-2zt\searrow$，从而发生 I $\to$ M。 **（没必要掺一块（？））**

- LaTiO$_3$ onsite repulsion $U< U(\text{YTiO}_3)$。

- Sr$^{2+}$ 掺入 LaTiO$_3$：Sr$^{2+}$ 引入 1 hole，类似上述；O$^{2-}$ 引入 2 hole。

Doped MIT $\to$ 显示 $\rho\sim\rho_0+AT^2$。

------------------------------------------------------------------------

## 3.5　Long range AF order

$\to$ virtual hopping $\to$ 2nd Perturbation。  
铁磁序 NN Spin 同向，无法形成 virtual hopping。

$$
\Delta E\sim-\frac{t^2}{U}=\frac{|\langle\varphi_1|V|\varphi_2\rangle|^2}{\varepsilon_1-\varepsilon_2}
$$

#### Slater Insulator

![图 10](/posts/experimental-cmp-course-notes/fig_10.png)

#### Wigner Crystal

$$
\text{Coulomb energy}\sim\frac{e^2}{r_0}\qquad\longleftrightarrow\qquad \text{Kinetic energy}\sim\frac{\hbar^2}{mr_0^2}
$$

**与 Mott 类似，均为 $E_p$、$E_k$ 之争：$\Delta E_p$ 更大 $\to$ Insulator；$\Delta E_k$ 更大 $\to$ Metal。**

但 Wigner Crystal 难 realize；$e^-$ 放在液 He-superfluid 易实现，**因为 Clean**

------------------------------------------------------------------------

## 3.6　Anderson Localization induced MIT

Intuition：**Spin Diffusion Problem**

ESR（Electron Spin Resonance，与核磁共振类似）：Zeeman Splitting $\to\Delta E=g_s\mu_B B\to$ 吸收谱。  
需要 unpaired $e^-$，核中本身 unpaired $\to$ NMR 应用更广。

relaxation time of spin donor：实验 $\gg$ 理论。

$$
\begin{array}{ccc} \text{spin site energy } \varepsilon_j\to\text{randomness} & & \text{NN spin interaction}\\ \uparrow & & \downarrow\\ \text{来自 NN Spin 的随机分布} & & \text{spin diffusion} \end{array}
$$

------------------------------------------------------------------------

#### Anderson model $=$ random Hubbard Model

$$
\text{Parameter}\quad \delta=V/W\qquad \begin{array}{ll} \delta\ll1 & \text{delocalized}\\ \delta>1 & \text{Strong Localization, Strong Randomness} \end{array}
$$

$V$：能级方差；$W$：带宽。

#### 具体解释：Thouless’s Perturbative Argument

一阶微扰：

$$
{}|n\rangle=|n^0\rangle+\boxed{\sum|k^0\rangle\frac{\langle k^0|T|n^0\rangle}{E_n^0-E_k^0}} \sim\frac tV\sim\frac WV\sim\frac1\delta .
$$

越大越 delocalize。

![图 11](/posts/experimental-cmp-course-notes/fig_11.png)

$\delta\nearrow$，Random $\nearrow$，Localize $\nearrow$。  
$|\psi|^2$ 形成 path，显示 $\varepsilon_j$ 相近的 site。

$\varepsilon_F$ 在 extended 态内 $\to$ **Metal** / localized 态内 $\to$ Insulator。**localized 不导电。**

- $\alpha$ 粒子轰击 LuRh$_4$B$_4$ $\to$ 强度 $\nearrow$ $\to$ Random $\nearrow$ $\to$ 改变 Mobility Edge。

- Au Doping Ge$_{1-x}$Au$_x$ $\to$ Doping $\nearrow$ $\to$ $\varepsilon_F\nearrow$ $\to$ I $\to$ M。

仍有 2 个问题：1⃝ minimum conductivity（Mott）**Discontinuous**；2⃝ dimensionality。

------------------------------------------------------------------------

1⃝ 平均自由程 $l>a$，从而有 $\sigma_{\min}$ $\Rightarrow$ Abrupt transition，与实验相悖。

2⃝ **Scaling Theory**。前提：$B=0$，no SOC。

$$
\begin{gathered} \text{dimensionless}\quad g(L)=G(L)/G_0,\\ \text{scaling function}\quad \beta(g)=\frac{\mathrm d(\ln g)}{\mathrm d(\ln L)} . \end{gathered}
$$

![图 12](/posts/experimental-cmp-course-notes/fig_12.png)

Strong Localized Regime：$G(L)=G'e^{-L/\xi}$。

“$d\le2$ 无金属态，只要有 disorder，即为 Insulator，no MIT”；  
“$d=3$ 转变连续”，与 Mott’s minimum conductivity 相悖。

$L$ 与波函数延展性 $\to$ 电导：

![图 13](/posts/experimental-cmp-course-notes/fig_13.png)

------------------------------------------------------------------------

## 3.7　弱局域化（Weak Localization）

自由程 $l\gg$ lattice constant $a\sim1/k_F$；$l$ 与 disorder 相关。

$$
\text{Perturbative Parameter}\quad \gamma=\frac{1}{k_Fl}\ll1,\qquad \sigma=\sigma_0+\underline{\underline{\delta\sigma}}\quad{\text{disorder induced}}
$$

$$
\frac{\delta\sigma}{\sigma}=-\gamma_d \begin{cases} (\tau_\phi/\tau)^{1/2} & d=1\\ \gamma\ln(\tau_\phi/\tau) & d=2\\ \gamma^2(\tau_\phi/\tau)^{-1/2} & d=3 \end{cases} \qquad \begin{array}{l} \text{inelastic}\to\tau_\phi\\ \text{elastic}\to\tau \end{array} \ \Rightarrow\ \tau_\phi/\tau>1
$$

$$
\tau_\phi/\tau\sim\Big(\frac1T\Big)^\eta,\qquad T\searrow\ \tau_\phi\nearrow,\qquad \eta\ \text{与 decoherence mechanism 相关}.
$$

$d\nearrow$，**self crossing loop** $\searrow$；self crossing loop $\to$ localized state more favorable。

$d=1$；$T\to0$；strongly insulating tendency。

$d=2$；$T\to0$；weakly insulating tendency。

$d=3$；$T\to0$；vanishes（因为 self crossing loop 更少）。

Anderson Localization 对一般的 wave 也存在。

------------------------------------------------------------------------

## 3.8　Lattice Distortion

#### Peierls Effect

$a\to2a$ <u>更稳定</u>：半满处形成能隙 $\to$ 形成 Insulator。  
Kinetic Gain $\sim u^2\ln u$ / elastic $u^2$（small $u\sim\delta a/a$ 更稳定）。

**Charge Density Wave**（$|\psi|^2$ 呈现周期性）  
$\downarrow$ 出现 $2a$ 这样的新周期。  
任意 $k_F$ 处的 distortion $\to$ 可形成任意周期的 lattice distortion。

#### Mechanism for lattice distortion

Driving Force of Peierls transition $\to$ el-ph coupling。  
1D “Fermi Sea” $\to$ “Fermi String”：Only $k_{\rm ph}\sim2k_F$ 与电子强烈耦合。

#### Kohn Anomaly & phonon Softening

![图 14](/posts/experimental-cmp-course-notes/fig_14.png)

$$
\text{el-ph}\to\text{CDW gap at }\pm k_F,\qquad T_p=\frac{\Delta(0)}{1.76\,k_{\mathrm B}},\quad \Delta(0)\ \text{gap}.
$$

**电-声耦合的新准粒子的色散关系。**

<strong>CDW：</strong>1⃝ 1D；2⃝ metal before transition；3⃝ strong el-ph coupling，soft lattice。

------------------------------------------------------------------------

TTF-TCNQ：有机导体。

$$
\text{neutron}\ \left\{\begin{array}{l} \text{elastic}\to\text{lattice structure}\\ \text{inelastic}\to\text{Dispersion Relation of phonon} \end{array}\right.
$$

------------------------------------------------------------------------

## 3.9　Quasi 1D Material & Nesting

Nesting $\leftarrow$ **Parallel Fermi Surface**：  
$\vec k_0$ 可激发一整个面上的电子至另一个 FS  
$\downarrow$  
Strong el-ph coupling $\to$ CDW。

![图 15](/posts/experimental-cmp-course-notes/fig_15.png)

NbSe$_3$ 有 3 种 CDW，$T$ 变化一一破坏。

![图 16](/posts/experimental-cmp-course-notes/fig_16.png)

------------------------------------------------------------------------

## 3.10　The Jahn–Teller Thm

非线型 degenerate molecule 不稳定。

![图 17](/posts/experimental-cmp-course-notes/fig_17.png)

![图 18](/posts/experimental-cmp-course-notes/fig_18.png)

------------------------------------------------------------------------

#### Lattice MIT

$\left\{\begin{array}{l}\text{CDW}\\ \text{JT}\end{array}\right.$lattice distortion

## 4　低维体系

quasi-2D， 2D， quasi-1D， 1D， 0D。

$$
\text{dimensionality}\ \left\{\begin{array}{l} \to\text{DOS}\\ \to\text{el-el correlation}\\ \to\text{配位数 } z \end{array}\right.
$$

## 5　表面重构

- insulator（Si）：形成超晶格；

- metal（Au）：金属键无方向性 $\to$ 趋于密堆积。

Si(100)；形成 dimer。

Si(111)；形成 5 layer $7\times7$ superstructure，STM 可观测。

Au(111)；fcc / hcp 交错堆积且有褶皱（ABC / ABA）。

Cu(111)；无费米面，有能隙 $\to$ step edge / impurity 反射形成波纹（驻波）。

------------------------------------------------------------------------

## 6　表面的制备

$$
\text{Cleaning}\ \left\{\begin{array}{l} \text{bulk material in UHV (Ultrahigh Vacuum)}\\ \quad\hookrightarrow\ \text{van der Waals 层间作用}\\ \text{ion sputtering}\\ \text{high temperature annealing}\to\text{Metal} \end{array}\right.
$$

Growing：MBE（Molecular Beam Epitaxy）。

## 6.1　MBE

$$
\text{表面温度的精细控制}\ \left\{\begin{array}{ll} \text{过高} & \text{desorption 发生}\\ \text{过低} & \text{migration 不充分，成岛} \end{array}\right.
$$

source temperature $\to$ evaporation rate。

UHV（好的真空度）$\to$ deposition 充分，浓度均匀。

质谱仪；Effusion cell；substrate；RHEED。

分析气体成分；温控，fast shutter；温控；分析表面状况。

#### in-situ observation：RHEED oscillation

freq. $\Rightarrow$ 生长速率；Intensity $\Rightarrow$ 生长情况：

$$
\begin{array}{ccc} 0 & \to & \text{强}\\ \tfrac12 & \to & \text{弱}\\ 1 & \to & \text{强} \end{array}
$$

------------------------------------------------------------------------

## 7　扫描隧道显微镜（STM, Scanning Tunneling Microscopy）

正偏压 $\to$ 测样品空态；  
负偏压 $\to$ 测占据态。

![图 19](/posts/experimental-cmp-course-notes/fig_19.png)

Tip 对与样品的<u>距离敏感</u> $\to$ 可精确测量。

Sample，Tip，Coarse Approach System，piezo，Spring：

$$
\text{Spring}\ \left\{\begin{array}{l} \text{低频弹簧}\to\text{滤高频}\\ \text{Rigid STM}\to\text{滤低频} \end{array}\right.
$$

Tip 制备 $\to$ 自选择效应。

$$
\text{Piezoelectric Scanner}\ \left\{\begin{array}{lll} \text{Tipped} & \text{3D 调节} & \text{不够 Rigid}\\ \text{Tube} & \text{Compact} & \end{array}\right.
$$

Coarse Approach System $\to$ 行进方式决定 STM Type。测电容，压电陶瓷。

------------------------------------------------------------------------

## 7.1　Operation mode

1⃝ **Topography**

$$
\left\{\begin{array}{l}
\text{distance constant}\to\text{会撞到 Sample}\\
\text{current constant}
\end{array}\right.
$$

测量 DOS，并非晶格结构。

2⃝ **Spectroscopy**

$$
I=\frac{2\pi e}{\hbar}\rho_{\rm tip}(0)\underbrace{\int_0^{eV}\mathrm dE\,|T|^2\rho_{\rm sample}(E)}_{\text{integrated LDOS}}
$$

$$
\frac{\mathrm dI}{\mathrm dV}\propto\rho_{\rm sample}(r_0,eV)\qquad\text{AC Lock-in amplifier}
$$

用于测量表面能带。Step 出现 $\to$ 2D 电子气。

Standing Wave Pattern 可用于测 Dispersion Relation。

3⃝ **Manipulation**：用 Tip 吸引原子，从而在 Sample 表面移动。  
e.g. Quantum Corral，Quantum Mirage。

------------------------------------------------------------------------

## STM

$$
\text{Advantage}\ \left\{\begin{array}{l} \text{原子级别的实空间分辨率}\\ \text{单原子 / 分子操纵}\\ \text{高精度光谱（占据态 \& 空态）}\\ \text{可在极端环境操作} \end{array}\right.
$$

$$
\text{Limit}\ \left\{\begin{array}{l} \text{surface sensitive}\\ \text{无法测 bulk property}\\ \text{难以用于测量 insulator（涉及 } e^- \text{ tunneling）}\\ \text{无 } k\text{-space 直接信息} \end{array}\right.
$$

---

![图 20](/posts/experimental-cmp-course-notes/fig_20.jpg)

期末，学不动了～

## 参考文献

1. 王亚愚. 实验凝聚态选讲（课程）. 清华大学物理系.
