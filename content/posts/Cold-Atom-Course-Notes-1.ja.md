---
title: "😇「冷却原子物理」講義ノート（前編）"
date: 2021-12-20T20:02:04+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## はじめに

もうすぐ期末試験（という名の終焉）がやってくるので、光の速さで復習ノートを整理することにした。授業中のノートがあまりに断片的だったので、少しは well-arranged にまとめようと決めた～（亚愚先生の「実験物性物理選講」とは違って、もう履修取り消しで逃げることはできない QAQ）

<!--more-->

[「実験物性物理選講」講義ノート]({{< relref "/posts/Experimental-CMP-Course-Notes.md" >}})

というわけで、**二匹目のドジョウ**である。今回も THU 物理学科の有名講義、翟荟先生による「冷却原子物理」のノートを載せる。今回のノートは主にこの講義の前半の内容をカバーしている。
「冷却原子物理」は、清華大学高等研究院の翟荟先生が、冷却原子物理（あるいは物性物理）の道に進もうと志す学生のために開講している質の高い講義である！前半の内容は主に以下の通り：

+ 単一原子のスペクトル：微細構造と超微細構造、一定の電磁場および電磁波に対する原子の応答。

+ 二体問題：短距離相互作用ポテンシャル、散乱長と Universality of Low-Energy Physics、Zero-Range Potential の扱い方——Fermi Pseudo-Potential & Renormalization。

+ 相互作用するボソン系：近独立／相互作用するボソン系のボース・アインシュタイン凝縮、BEC における多体密度行列と波動関数による記述、低エネルギー励起の Hydrodynamic Theory、弱相互作用下での Bogoliubov-de Gennes Hamiltonian の Perturbative Approach（Bogoliubov Theory）、そして Phase Coherence。

+ Bose-condensate におけるトポロジカルな効果：Homotopy Group の基礎知識、Vortex 励起、KT 転移、Topological Phase Transition & Topological Defect-Driven Phase Transition。

以前の授業ノートへのリンクもいくつか貼っておく：

[冷却原子物理ノート(1)｜単一原子のスペクトル & 二体問題]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

[冷却原子物理ノート(2)｜相互作用するボース粒子系]({{< relref "/posts/Cold-Atom-Note-2.md" >}})

**おことわり：以下は私が cramming で仕上げた速成ノートであり、先生の授業の細部をすべて cover することは不可能だし、その essence をつかんだとも言えない。この講義で学んだ知識についての私の主観的なまとめにすぎないので、ノートの内容を翟荟先生の実際の授業の質と結びつけないでほしい（**

皆さん、楽しい期末を（違う）& メリークリスマス～

**手書き原稿（PDF）：**[coldatom_course_1_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_course_1/coldatom_course_1_handwritten.pdf)

**LaTeX 組版版（PDF）：**[coldatom_course_1_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_course_1/coldatom_course_1_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/447752679>

---

## Chap. 1　Single Atom

## 1.1　原子のエネルギー準位の階層

$$
\begin{array}{lll}
\begin{array}{l}{Coulomb}\\ (\sim\mathrm{eV},\ \sim10^{14}\,\mathrm{Hz})\end{array} &
\begin{cases}
\text{nuclei--}e^-: & E=E(n,l)=E(n)\quad(\sim\mathrm{eV})\\[2pt]
e^-\text{--}e^-: & \begin{cases}\text{Screening}: & E_d>E_p>E_s\\
\text{Hund's rule}: & \begin{cases}\text{二電子}: & E_{\text{singlet}}>E_{\text{triplet}}\\
\text{多電子}: & \text{(1) } S_{\text{tot}}\ \text{maximized}\ (\sim\mathrm{eV});\\
 & \text{(2) } L_{\text{tot}}\ \text{maximized};\\
 & \text{(3) } \le\text{half}: J=L+S,\\ & \phantom{\text{(3) }}>\text{half}: J=|L-S|\end{cases}\end{cases}
\end{cases}
\end{array}
$$

1/r ポテンシャルは $SO(4)$ 対称性（symmetry of $1/r$）をもつので、$E(n,l)=E(n)$ となる。

**SOC**（$\sim10^{-3}\,\mathrm{eV}$，$\sim10^{11}\,\mathrm{Hz}$）：

$$
H_{so}=\sum_i\alpha_f^i\,\vec S_i\cdot\vec L_i=\underbrace{\alpha_f\,\vec S_{\text{tot}}\cdot\vec L_{\text{tot}}}_{LS\ \text{coupling}}+(\cdots)
$$

$LS$ coupling では $S$、$L$ は good quantum number である。後ろの $(\cdots)$ は Hund の規則と競合し、$L$、$S$ は良い量子数ではなくなる。

**HF**（$\sim10^{-6}\,\mathrm{eV}$，$\sim10^{6}$–$10^{9}\,\mathrm{Hz}$）：

$$
H_{hf}=\alpha_{hf}\,\vec J\cdot\vec I+\cdots
$$

$J$、$I$ は依然として良い量子数である。

準位の表記 ${}^{2S+1}L_J$：$2S+1$ は Hund の規則で、$J$ は SOC で決まる； $\vec L\cdot\vec S=\tfrac12\big[J(J+1)-L(L+1)-S(S+1)\big]$。

## 1.2　アルカリ金属

![図 1](/posts/cold-atom-course-notes-1/fig_1.png)

## 1.3　アルカリ土類金属

![図 2](/posts/cold-atom-course-notes-1/fig_2.png)

- ${}^1S_0$：2 個の電子が $s$ 軌道を占有し、$S=0$，$L=0$。

- HF transition には fermionic な同位体が必要である。bosonic な場合は $\tau\sim\mathrm{yr}$ で、事実上崩壊しない。

## 1.4　Magnetic Atom

- $J$ が非常に大きい（不対の $d/f$ $e^-$ が多数あるため）。

- 分極（polarize）しやすく、磁気双極子相互作用が強い。

- $L\neq0$：磁場中で電子雲が異方的（anisotropic）$\Rightarrow$ 異方的な Van der Waals 力。

## 1.5　Magnetic Structure

$$
\hat H_s=B\,(\mu_Bg_sS_z+\mu_Ng_II_z)+\alpha_{hf}\,\vec J\cdot\vec I,\qquad F_z\ \text{は良い量子数}.
$$

1.  弱磁場 $B\mu_Bg_s\ll\alpha_{hf}$：$F$ が良い量子数であり、$B\mu_Bg_FF_z$ を摂動とみなす；

2.  強磁場 $B\mu_Bg_s\gg\alpha_{hf}$：$S_z$（$I_z$）が良い量子数であり、$\alpha_{hf}$ および $J_z$ を摂動とみなす。

## 1.6　Magnetic Trap

## 1.7　Emergent Synthetic Gauge Field

磁場の空間分布を考える：

$$
i\hbar\frac{\partial\psi}{\partial t}=\Big(-\frac{\hbar^2}{2m}\nabla^2+\hat H_s(\vec r)\Big)\psi,\qquad
\hat H_s(\vec r)=\mu_Bg_s\vec B(\vec r)\cdot\vec S+\mu_Ng_I\vec B(\vec r)\cdot\vec I+\alpha_{hf}\vec J\cdot\vec I .
$$

$\vec B(\vec r)$ が空間依存性をもたらす。 ユニタリー $\mathcal U(\vec r)$ をとって $H_s(\vec r)$ を対角化する：$\Lambda(\vec r)=\mathcal U^\dagger(\vec r)\hat H_s(\vec r)\mathcal U(\vec r)$ （局所ゲージ変換）。すると $\Lambda(\vec r)$ は $|\vec B(\vec r)|$ のみに依存する。

$\tilde\psi=\mathcal U^\dagger(\vec r)\psi$ とおくと、

$$
i\hbar\frac{\partial}{\partial t}(\mathcal U^\dagger\psi)
= i\hbar\frac{\partial\mathcal U^\dagger}{\partial t}\,\mathcal U(\mathcal U^\dagger\psi)
+\mathcal U^\dagger\Big(-\frac{\hbar^2}{2m}\nabla^2+\hat H_s(\vec r)\Big)\mathcal U(\mathcal U^\dagger\psi),
$$

$\vec B(\vec r)$ は $t$ に依存しないので、$\mathcal U$ も $t$ に依存しないとみなせ、第 1 項はゼロになる。そこで次のように定義する：

$$
\vec A(\vec r)=i\hbar\,\mathcal U^\dagger(\vec r)\nabla\mathcal U(\vec r)
\quad\Longleftarrow\quad \mathcal U(\vec r)=e^{-\frac{i}{\hbar}\vec A\cdot\vec r}\ \ \text{（Vector Potential の類似物）},
$$

> **【合成ゲージポテンシャル】**
> 
> $$\mathcal U^\dagger(-i\hbar\nabla)\mathcal U=-i\hbar\nabla-i\hbar\,\mathcal U^\dagger(\nabla\mathcal U)=\vec p-\vec A,$$
> 
> $$\Longrightarrow\quad i\hbar\frac{\partial}{\partial t}\tilde\psi=\Big[\frac{1}{2m}(-i\hbar\nabla-\vec A)^2+\Lambda(\vec r)\Big]\tilde\psi .$$
>

$\vec A(\vec r)$ は実である。$\mathcal U^\dagger\mathcal U=\mathbb 1\Rightarrow\mathcal U^\dagger\nabla\mathcal U+(\nabla\mathcal U^\dagger)\mathcal U=0$ だからである。 $\vec A(\vec r)$ $\to$ **合成ゲージ場**（synthetic gauge field）。

$\vec A(\vec r)$ の各成分 $A_x,A_y,A_z$ はいずれも行列（スピン基底）である：

$$
\vec A(\vec r)\ \begin{cases}\text{Abelian}: & \text{異なる成分どうしが可換}\\ \text{non-Abelian}: & \text{異なる成分どうしが非可換}\end{cases}
$$

非対角項 $\Rightarrow$ スピン間の遷移。$A$ が行列で、非対角項が $\ll\Delta E$（$\Lambda(\vec r)$ における準位差）ならば、 そのような遷移は無視でき $\Rightarrow$ 断熱的な変化過程となり、特定のスピン固有状態にとどまる（量子数は不変）。 これは $|\vec B(\vec r)|$ が十分大きく、かつ空間変化が十分小さいことと等価である。さらに非対角項を無視すると $\Rightarrow$ Abelian：

$$
\vec B_{\text{syn}}=\nabla\times A_{ii}(\vec r),\qquad A_{ii}(\vec r):\ \text{diagonal term},
$$

スピン基底／添字 $i$（$A_x,A_y,A_z$ の）だけをとれば、$A_{ii}(\vec r)$ は確かにベクトル場である；$\vec B_{\text{syn}}$ はまさに Berry 曲率である。

> **【等価性】**
>
> 空間的に変化する磁場 $\vec B(\vec r)$ 中のスピンをもつ中性原子 $\quad\Longleftrightarrow\quad$ 合成磁場 $\vec B_{\text{syn}}$（Berry 曲率）中のスピンをもたない荷電粒子。なお $\vec B(\vec r)\neq\vec B_{\text{syn}}$。

$\vec B(\vec r)$ の空間依存性 $\to$ ユニタリー変換。この等価性は Berry 位相のレベルで現れる： スピンが空間中を断熱的に運動するときの Berry 位相 $\Longleftrightarrow$ 電荷が $\vec B_{\text{syn}}$ 中で得る AB 位相。

![図 3](/posts/cold-atom-course-notes-1/fig_3.png)

この後には light induced magnetic field（Zeeman field）も登場する。

## 1.8　Light Shift

価電子 1 個のアルカリ金属：

$$
\hat H=\hat H_{at}+\hat H_d,\qquad \hat H_{at}=E_{ex}P_e+\alpha_f\,\vec S\cdot\vec L .
$$

射影演算子：$P_g=|g\rangle\langle g|$，$P_e=1-P_g$。

時間依存する電磁場 $\vec A(\vec r)$：

$$
\hat H=\sum_{i=1}^{Z}\frac{1}{2m^*}\big(\hat p_i+e\vec A(\vec r_i)\big)^2+\cdots
$$

波長 $\lambda\gg a_0$ なので、時間依存性だけを考えればよい。

**ゲージ変換**

$$
\mathcal U^\dagger H\mathcal U\to H,\qquad \mathcal U^\dagger\psi\to\psi,\qquad \mathcal U^\dagger=e^{\sum_i ie\vec A\cdot\vec r_i/\hbar},
$$

したがって $\vec p_i+e\vec A(\vec r)\longrightarrow\vec p_i$。ただしこれにより $i\hbar(\partial_t\mathcal U^\dagger)\mathcal U$ という項が加わる（以前は時間依存性がなかったので存在しなかった）：

$$
i\hbar(\partial_t\mathcal U^\dagger)\mathcal U=-e\vec r_i\cdot\frac{\partial\vec A}{\partial t}=e\vec r_i\cdot\vec E,\qquad \vec E=-\frac{\partial\vec A}{\partial t}.
$$

$\vec A(\vec r)$ 中の $\vec E$ と直接の電気ポテンシャルエネルギーは、ゲージ変換のもとで等価である。 こうして $\hat H$ から $\hat H_{at}+\hat H_d$ を分離する：

$$
H_d=\vec E\cdot\vec d=\sum_{j=x,y,z}d_jE_j^0\cos(\phi_j-\omega t).
$$

## 1.9　RWA

もう一度ユニタリー変換を行う（空間依存性なし）：

$$
\hat{\mathcal U}(t)=e^{-i\omega tP_e}=(1-P_e)+P_ee^{-i\omega t}=P_g+P_ee^{-i\omega t}\qquad\text{（}P\text{ の射影性を利用）}.
$$

これにより（もう一つの項 $i\hbar(\partial_t\mathcal U^\dagger)\mathcal U$ は $H_{at}$ に繰り込む）

$$
\begin{aligned}
\hat H_d&=\mathcal U^\dagger(t)\hat H_d\,\mathcal U(t)
=(P_g+P_ee^{i\omega t})\Big(\sum_{j=x,y,z}d_jE_j^0\,\frac{e^{i(\phi_j-\omega t)}+e^{-i(\phi_j-\omega t)}}{2}\Big)(P_g+P_ee^{-i\omega t})\\
&=P_g\Big(\sum_jd_jE_j^0\,\frac{e^{i(\phi_j-2\omega t)}+e^{-i\phi_j}}{2}\Big)P_e
 +P_e\Big(\sum_jd_jE_j^0\,\frac{e^{i\phi_j}+e^{-i(\phi_j-2\omega t)}}{2}\Big)P_g\\
&=\frac12\sum_j\big(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g\big),\qquad \mathcal E_j=E_j^0e^{i\phi_j}.
\end{aligned}
$$

RWA：$2\omega$ の周波数をもつ項を落とす。また $\langle g| d|g\rangle=0$，$\langle e| d|e\rangle=0$（波動関数の対称性）を用いる。$\mathcal E_j$ は偏光（Polarization）を反映している。

RWA は、二次摂動 $\dfrac{\langle 0|\hat V|n\rangle\langle n|\hat V|0\rangle}{E_n-E_0}$ においてエネルギー保存（Energy Conserving）項だけを残すことと等価である。

$$
\hat H_{at}=\Delta_eP_e+\alpha_f\,\vec S\cdot\vec L,\qquad \Delta_e=E_{ex}-\hbar\omega .
$$

![図 4](/posts/cold-atom-course-notes-1/fig_4.png)

## 1.10　二次摂動による有効 Hamiltonian

$$
H=H_{at}+H_d\ (\text{after }\mathcal U(t))
=\underbrace{\Delta_eP_e}_{\text{回転系での準位差}}+\underbrace{\alpha_f\,\vec S\cdot\vec L}_{\text{SOC fine structure}}
+\frac12\sum_j\big(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g\big).
$$

回転系での準位差：主量子数の差のみを考える。 $H_d$ を摂動とみなした有効 Hamiltonian：

$$
\Delta E=\sum_e\frac{\langle g|H_d|e\rangle\langle e|H_d|g\rangle}{E_g^{at}-E_e^{at}}
\quad\Longrightarrow\quad
\hat H_{\rm eff}=-P_g\hat H_dP_e\,H_{at}^{-1}P_e\hat H_dP_g ,
$$

回転座標系（Rotating Frame）に移った後の準位差は $\Delta_e+(\text{SOC})$。

$$
\begin{aligned}
\hat H_{\rm eff}&=-P_g\Big(\tfrac12\sum_j(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g)\Big)P_eH_{at}^{-1}P_e\,\tfrac12\sum_j\big(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g\big)P_g\\
&=-\frac14\sum_{i,j}\mathcal E_i^*\hat D_{ij}\mathcal E_j,\qquad
\hat D_{ij}=P_gd_iP_eH_{at}^{-1}P_ed_jP_g .
\end{aligned}
$$

## 1.11　Scalar Light Shift

$\alpha_f=0$：$\hat H_{at}=\Delta_eP_e$，$H_{at}^{-1}=\Delta_e^{-1}P_e$ $\Rightarrow D_{ij}=\Delta_e^{-1}P_gd_id_jP_g$。$|g\rangle$ は $L=0$ $\Rightarrow$ 対角項のみ：

$$
\hat D_{ij}=-4u_s\delta_{ij},\qquad u_s=-\frac{e^2}{12\Delta_e}\langle g| r^2|g\rangle,\qquad \hat H_{\rm eff}=u_s|\mathcal E|^2 .
$$

$|E_0|^2$ のみに依存する：Scalar light shift。

## 1.12　Vector Light Shift

$\alpha_f\neq0$ で、$\alpha_f\ll\Delta_e$、すなわち $\vec S\cdot\vec L$ を摂動とみなせる場合を考える：

$$
\hat H_{at}=\Delta_eP_e+\alpha_f\,\vec S\cdot\vec L=\Delta_e\Big(P_e+\frac{\alpha_f}{\Delta_e}\vec S\cdot\vec L\Big),\qquad
\hat H_{at}^{-1}\approx\Big(\frac{1}{\Delta_e}-\frac{\alpha_f}{\Delta_e^2}\hat S\cdot\hat L\Big)P_e .
$$

$$
\begin{aligned}
D_{ij}&=P_gd_i\frac{1}{\Delta_e}d_jP_g-\frac{\alpha_f}{\Delta_e^2}P_gd_i(\hat S\cdot\hat L)d_jP_g\\
&\quad\text{ここで}\ P_gd_i(\hat S\cdot\hat L)d_jP_g=\underbrace{P_g(\hat S\cdot\hat L)}_{=0\ (|g\rangle:\,L=0)}d_id_jP_g-P_g\big[(\hat S\cdot\hat L),d_i\big]d_jP_g
=-i\hbar\,\varepsilon_{lim}S_lP_gd_md_jP_g ,
\end{aligned}
$$

$[\hat L_l,\hat d_i]=i\hbar\,\varepsilon_{lim}\hat d_m$ を用いた。したがって

$$
D_{ij}=-4u_s\delta_{ij}+i\frac{\hbar\alpha_f}{\Delta_e}\varepsilon_{ijl}S_l(-4u_s)
\simeq-4u_s\Big(\delta_{ij}+i\frac{\hbar\alpha_f}{\Delta_e}\varepsilon_{ijl}S_l\Big),
$$

> **【Light shift】**
> 
> $$\hat H_{\rm eff}=\underbrace{u_s|\mathcal E|^2}_{\text{Scalar Potential}}+\underbrace{iu_v(\vec{\mathcal E}^*\times\vec{\mathcal E})\cdot\vec S}_{\text{Vector Potential}}, \qquad \vec B_{\rm eff}=iu_v(\vec{\mathcal E}^*\times\vec{\mathcal E}):\ \text{Light-induced Zeeman field}.$$
>

直線偏光には vector 項がない。例えば円偏光 $\vec{\mathcal E}=\frac{E_0}{\sqrt2}(\vec e_x+i\vec e_y)$ では $\vec{\mathcal E}^*\times\vec{\mathcal E}=iE_0^2\vec e_z$：円偏光は TRS を破る。

$$
\begin{array}{ccc}
\text{real }\vec B\text{ field} & \text{Light-induced Zeeman Field} & \text{synthetic gauge field } \vec B_{\rm syn}=\nabla\times\vec A_{ii}\\[2pt]
\text{原子のスピン自由度に作用} & & \text{原子の空間運動に作用}
\end{array}
$$

Light-induced Zeeman field は real $\vec B$ field よりはるかに強い磁場を模擬できる。前の二者（real $\vec B$ / Light-induced Zeeman）はいずれも、空間依存性によってゲージ場（「Synthetic $B$ field」）を生成できる。

## Chap. 2　Two Body Interaction

$$
\begin{array}{ll}
\text{原子の内部構造} & \text{原子間相互作用}\\
\text{Coulomb（長距離）} & \text{Van der Waals}
\end{array}
$$

近似（Approximations）：

1.  Short ranged：有限の力の到達距離 $r_0$；

2.  Dilute：平均間隔 $d\gg r_0$ で、ほとんどの時間は自由に運動している；

3.  Low Energy：Ultra cold。運動エネルギー $\frac{\hbar^2k^2}{2m}\ll$ 力の到達距離に対応するエネルギースケール $\frac{\hbar^2}{mr_0^2}$ $\Longleftrightarrow$ $kr_0\ll1$。

## 2.1　Phase Shift：散乱理論の復習

$$
\Big[-\frac{\hbar^2}{2\bar m}\nabla^2+V(r)\Big]\Psi=E\Psi,\qquad E=\frac{\hbar^2k^2}{2\bar m},\qquad V(r)=0\ \ \text{if } r>r_0 ,
$$

$\bar m$：重心系に移る（換算質量）。 球対称ポテンシャル：$\Psi(\vec r)=\sum_{l=0}^{+\infty}\frac{\chi_{kl}(r)}{kr}P_l(\cos\theta)$。動径方向の Schrödinger 方程式：

$$
\frac{\mathrm d^2}{\mathrm dr^2}\chi_{kl}-\underbrace{\frac{l(l+1)}{r^2}}_{\text{角度方向の遠心ポテンシャル}}\chi_{kl}+\frac{2\bar m}{\hbar^2}\big(E-V(r)\big)\chi_{kl}=0 .
$$

通常は $s$ 波が支配的（dominate）で、$l=0$。方程式 $\to$ 調和振動 $\to$

$$
\chi_{kl}=A\sin(kr+\delta_k),\quad r>r_0,\qquad \delta_k:\ \text{{位相シフト}（Phase Shift）、相互作用の効果の情報をすべて含む}.
$$

境界条件：

$$
\frac{\chi'(r>r_0)}{\chi(r>r_0)}\Big|_{r=r_0}=\frac{k\cos(kr_0+\delta_k)}{\sin(kr_0+\delta_k)}\simeq\frac{k}{\tan\delta_k}=\frac{\chi'(r< r_0)}{\chi(r< r_0)}\Big|_{r=r_0}\equiv-\frac{1}{a_s},
$$

「$\simeq$」：低エネルギー $kr_0\ll1$ でありながら $\delta_k$ は有限である。$1/a_s$ は $L^{-1}$ の次元をもつことがわかる。

> **【$s$-wave scattering length】**
>
> $a_s$：**$s$ 波散乱長**（$s$-wave scattering length），$\dfrac{k}{\tan\delta_k}\simeq-\dfrac{1}{a_s}$。

## 2.2　Scattering Length

$V(r< r_0)$ は複雑なので、$|V(r< r_0)|\gg\big|\frac{\hbar^2k^2}{2m}\big|$ と近似する（これも Low-Energy Approx. に由来する）。すると

$$
\frac{\mathrm d^2}{\mathrm dr^2}\chi_{k0}+\frac{2\bar m}{\hbar^2}\big(E-\underbrace{V(r)}_{\text{dominate}}\big)\chi_{k0}=0 \qquad\text{（}E(k)\text{ に依存しない）}.
$$

> **【低エネルギーでは $a_s$ は $k$ に依存しない】**
>
> したがって $\chi(r< r_0)$ は $E$ にほとんど依存しない $\longrightarrow$ $\chi_{k0}(r< r_0)=\chi(r< r_0)$ が一つ解ける $\longrightarrow$ $\dfrac{\chi'(r< r_0)}{\chi(r< r_0)}\Big|_{r=r_0}=-\dfrac{1}{a_s}$ が $E$ にも $k$ にも依存しない定数として決まる（低エネルギー条件下では $k$ に依存しない！！）。

あるいは $\frac{k}{\tan\delta_k}$ を $E$ または $k^2$ で展開する：

$$
\frac{k}{\tan\delta_k}\simeq-\frac{1}{a_s}+\frac12r_{\rm eff}k^2\qquad\text{（通常 $r_{\rm eff}$ は無視できる $\to\tan\delta_k\propto k$）}.
$$

$a_s\to0$ のときは

$$
\frac{\tan\delta_k}{k}\simeq-a_s-\frac12r_{\rm eff}a_s^2k^2 \qquad\text{（$r_{\rm eff}a_s^2$ が有限なら $\tan\delta_k\propto k^3$）}.
$$

## 2.3　Low-energy の Universality

$a_s$ が同じなら $\delta_k(k)$ の関係も同じで、Low-energy Physics も同じである。しかも Short-Range interaction は $E$ に依存しない（？）。

- 少数のパラメータ（$a_s$，$\delta_k$，etc.）$\Rightarrow$ 広いクラスの現象；

- $V(r< r_0)$ という短距離ポテンシャルの詳細を気にする必要はない。たとえ $V_1$、$V_2$ の詳細が大きく異なっていても。

## 2.4　$\delta_k\sim k$ Relation

（$a_s$ が既知と仮定する。e.g. ある toy model に対して）

$$
\tan\delta_k=-ka_s\ \begin{cases}
k\ll\frac{1}{a_s}: & \delta_k=-ka_s\\[2pt]
k\gg\frac{1}{a_s}: & \tan\delta_k=\pm\infty,\quad \delta_k=\pm\frac{\pi}{2}
\end{cases}
$$

![図 5](/posts/cold-atom-course-notes-1/fig_5.png)

## 2.5　Geometric Memory of $a_s$

$$
\chi(r>r_0)=\sin(kr+\delta_k)\ \xrightarrow{\ kr\ll1\ }\ \sin\delta_k+(\cos\delta_k)\,kr+\cdots
\ \propto\ 1+\frac{k}{\tan\delta_k}r=1-\frac{r}{a_s}.
$$

$a_s$ は $r\gtrsim r_0$ における（$kr\ll1$）動径波動関数の傾きの逆数を表す。あるいは、$a_s$ の位置に節（node）があり、$\chi(r>r_0)=0$ となることがわかる。 **$a_s$ の「幾何学的意味」$\sim$ 最初の（擬）節点。**

## 2.6　Toy model — finite range attractive square well

**1⃝ 散乱状態.** 具体的な model $\to$ $V(r< r_0)$ の具体形 $\to$ $a_s$ が決まる。

![図 6](/posts/cold-atom-course-notes-1/fig_6.png)

$$
\chi(r< r_0)=\sin\Big(\sqrt{\frac{2V_0\bar m}{\hbar^2}}\,r\Big)
$$

ここで Low-Energy 条件 $V_0\gg|E|$ と、$\chi(r=0)=0$ という境界条件を用いた。したがって

$$
-\frac{1}{a_s}=\frac{k}{\tan\delta_k}=\frac{\chi'(r< r_0)}{\chi(r< r_0)}\Big|_{r\to r_0^-}
=\frac{\sqrt{2V_0\bar m/\hbar^2}}{\tan\big(\sqrt{2V_0\bar m/\hbar^2}\,r_0\big)} ,
$$

$V_0$ はこの model のパラメータである。

![図 7](/posts/cold-atom-course-notes-1/fig_7.png)

**toy model における Universality of Low-Energy Phys：**$a_s$ が既知であれば、Low-Energy Phys における $\delta_k\sim k$ の関係が決まる。一方、一つの $a_s$ には、toy model を大きく異ならせる複数の $V_0$ パラメータが対応しうる（上図の水平な破線と各分枝の交点）。これらの $V_0$ をとれば $a_s$ は同じであり、したがって Low-Energy Phys も同じである。

最初の node を使って $a_s\sim V_0$ の変化を理解しよう：$r_0$ を固定して $V_0$ を大きくすると、$\chi(r< r_0)$ において $\sin\big(\sqrt{2\bar mV_0/\hbar^2}\,r_0\big)$ の位相が大きくなり、$\chi'(r< r_0)$ では $\sqrt{\frac{2\bar mV_0}{\hbar^2}}\cos\big(\sqrt{\frac{2\bar mV_0}{\hbar^2}}\,r_0\big)$。 したがって、$a_s$ が「$r_0$ における接線の延長と $r$ 軸との交点までの有向距離」であるという意味が明白になり、$a_s\sim V_0$ が周期的に変化することがわかる。

**2⃝ Low-Energy Bound State**（$E<0$，$k\to$ 虚数）. このとき $r>r_0$ では指数関数的に減衰する：

$$
\chi(r>r_0)=Ae^{-\kappa r},\qquad \kappa=\big(2\bar m|E|/\hbar^2\big)^{1/2}.
$$

$r>r_0$ から出発すれば、$r< r_0$ の解を求めなくても、$a_s$ だけで Low-Energy Bound State を判定できる：

$$
\frac{\chi'(r>r_0)}{\chi(r>r_0)}\Big|_{r\to r_0^+}=-\kappa=-\sqrt{\frac{2\bar m|E|}{\hbar^2}}=-\frac{1}{a_s},\qquad \bar m=\frac m2\ \ \text{(reduced mass)},
$$

> **【Low-energy bound state】**
> 
> $$E=-\frac{\hbar^2}{2\bar ma_s^2}=-\frac{\hbar^2}{ma_s^2},$$
>
> $a_s>0$ のときのみ解がある（厳密には Low-Energy Bound State の解がある）。
>

なお、上の議論は Low-Energy Range でのものなので、$E_b\to-\infty$ では低エネルギーの範囲を外れることに注意すべきである。 Bound State は $\sqrt{\frac{2\bar mV_0}{\hbar^2}}\,r_0=\frac{\pi}{2}$ で現れ（emerge）、かつ $a_s\gg r_0$ を要する （$a_s\gg r_0$ のとき Low-energy の $E_b$ が成り立つ）。 $a_s\to\infty$ では Scattering Resonance が現れる。

## 2.7　Scattering Resonance

> **【Scattering Resonance】**
>
> 三つのことが同時に起こる：
>
> 1.  $a_s=-\infty\to a_s=+\infty$；
>
> 2.  $\delta_k$ が $\pi$ だけ跳ぶ（$a_s\to\pm\infty$ で $\delta_k$ が $k$ にほぼ依存しないとみなせば、$\delta_k\to\pm\frac{\pi}{2}$）；
>
> 3.  $E_b=0$ の束縛状態が現れる。

![図 8](/posts/cold-atom-course-notes-1/fig_8.png)

## 2.8　Physical Meaning of $a_s$

**1⃝ $|a_s|\sim$ 散乱強度.**

散乱理論の復習（ここでは $r>r_0$、すなわち $r\to\infty$ での漸近解を議論する）：

$$
\Psi=e^{ikz}+f(\theta)\frac{e^{ikr}}{r},\qquad f(\theta):\ \text{scattering amplitude}.
$$

展開すると：

$$
\Psi=\frac{1}{2ikr}\sum_{l=0}^{+\infty}(2l+1)P_l(\cos\theta)\Big(e^{i(kr-\frac{l\pi}{2})}-e^{-i(kr-\frac{l\pi}{2})}\Big)+f(\theta)\frac{e^{ikr}}{r}
$$

（部分波 $f_s,f_p,\dots$ に展開することもでき）、これは以前の $l$ による展開と等価である：$\Psi=\sum_{l=0}^{+\infty}\frac{\chi_{kl}(r)}{kr}P_l(\cos\theta)$。

$s$-wave に注目すると：

- 部分波法：$\Psi_s=\dfrac{1}{2ikr}\big(e^{ikr}-e^{-ikr}\big)+f_s(\theta)\dfrac{e^{ikr}}{r}=\dfrac{1}{2ikr}\Big[(1+2ikf_s)e^{ikr}-e^{-ikr}\Big]$；

- $l$ 展開の解：$\chi_k^{(s)}=A\sin(kr+\delta_k)$（$\delta_k$：Short-Range の情報）$\Rightarrow$ $\Psi=\dfrac{A}{2ikr}\big(e^{i(kr+2\delta_k)}-e^{-ikr}\big)$。位相因子の差はあってよい。

両者を比べると

> **【$s$ 波散乱振幅】**
> 
> $$f_s(\theta)=\frac{e^{2i\delta_k}-1}{2ik}=-\frac{1}{ik-k/\tan\delta_k}=-\frac{1}{ik+1/a_s}\qquad\text{（}\theta\text{ に依存しない）},$$
> 
> $$\sigma_{\rm tot}=8\pi|f_s|^2\quad\text{identical boson}\qquad(4\pi\ \text{for 区別可能な粒子}).$$
>

1.  $|ka_s|\ll1$（または $|a_s|\ll\frac1k$、非常に小さな $a_s$）：$f_s(\theta)\simeq-a_s$，$\sigma=8\pi a_s^2$。このとき $\sigma_{\rm tot}$ は $a_s$ と正の相関をもつ。 これは $\sqrt{\frac{2\bar mV_0}{\hbar^2}}\,r_0$ が $\pm\frac{\pi}{2}+n\pi$ 付近から離れた領域に対応する。

![図 9](/posts/cold-atom-course-notes-1/fig_9.png)

2.  $|ka_s|\gg1$：$f_s(\theta)\simeq-\frac{1}{ik}$，$\sigma=\frac{8\pi}{k^2}$。このとき $a_s\to\infty$ で、Resonance 領域にある。

![図 10](/posts/cold-atom-course-notes-1/fig_10.png)

結論：$a_s$ が散乱強度を表すのは、Resonance region から離れているときだけである。

**3⃝ $a_s\sim$ 引力 & 斥力.** $a_s>0\Longleftrightarrow$ 斥力？

剛体球ポテンシャルを考えると、境界条件 $\chi_k(r=r_0)=0$ から $\delta_k=-kr_0$ でなければならない。

![図 11](/posts/cold-atom-course-notes-1/fig_11.png)

Low-Energy Approx. より $kr_0\ll1$ なので $\frac{\tan\delta_k}{k}\approx\frac{\delta_k}{k}=-r_0=-a_s$。 このとき $a_s=r_0>0$ であり、確かに斥力に対応する $\Rightarrow$ toy model に対応させることができ、Universality of Low-E Phys を反映している。

では、斥力 & $a_s>0$ なのに束縛状態があるのは矛盾ではないか？ Low-E の束縛状態が生じるのは Scattering Resonance の近傍であり、そこでは $a_s\to\infty$ で、$E_b=-\frac{\hbar^2}{2\bar ma_s^2}\to0$ はゼロエネルギーとなる。 しかしここでは $kr_0=ka_s\ll1$ なので $a_s$ は非常に小さく、$|E_b|$ は低エネルギー近似を破るほど深い。 **言い換えれば、Low-E の考察範囲外ではあるが、やはり $\exists$ 深い $E_b$（深い束縛状態は存在する）。**

$$
a_s>0\Longleftrightarrow\text{Repulsive}\quad\begin{cases}\text{(1) } ka_s\ll1\ +\ \text{Low-E scattering state}\\ \text{(2) } E_b\ \text{deep enough}\end{cases}
\qquad\text{（Resonance から離れた領域）}
$$

> **【まとめ：$a_s$ の物理的意味】**
> 
> $$\begin{gathered} \text{Resonance から離れた領域（Linear Region）}\begin{cases}\text{(1) } \sigma\propto|a_s|^2\\ \text{(2) } a_s>0\ \text{Repulsive}\end{cases}\\[4pt] \text{Resonance Region}\begin{cases}\text{(1) } \sigma\propto1/k^2\\ \text{(2) } a_s\to\infty\end{cases} \end{gathered}$$
>
> 前者は BEC & Lattice Model（weak interaction？）に、後者は BCS–BEC Crossover に対応する。
>

Resonance Region から離れた領域、すなわち linear region では、$a_s\to0$ のとき $ka_s\ll1$ となる区間が広く、したがって $\delta_k=-r_0k=-ka_s\approx\tan\delta_k$（剛体球）。

![図 12](/posts/cold-atom-course-notes-1/fig_12.png)

*図中の表記：灰带： = 灰色の帯：*

## 2.9　$1/r^\alpha$ potential と有限の力の到達距離との両立性

$1/r^\alpha$ の $r\to\infty$ での解も $\frac{\sin kr}{kr}$、$\frac{\cos kr}{kr}$ の形をもち、$\tan\delta_k\propto k^{\min\{2l+1,\ \alpha-2\}}$ となる。 一方、finite range potential では $\tan\delta_k\propto k^{2l+1}$ である。leading order の項を等価にするには $2l_{\rm leading}+1\le\alpha-2$。 e.g. $s$-wave では $l_{\rm leading}=0\Rightarrow\alpha\ge3$（Van der Waals は $\alpha=6$ なので妥当）。

## 2.10　Zero-Range Model

動機：

- 2-body $\Rightarrow$ Many body。$s$-wave scattering length $a_s$ だけで Model のすべての情報を記述したい（Universality among Low-E Phys）；

- $\vec r$ が同じときにのみ相互作用がある $\Rightarrow r_0\to0$；

- 「Effective」であるためには 1⃝ Phase shift $\delta_k$、2⃝ Bound state $E_b$ を再現し（reproduce）、$a_s$ と矛盾しないことが要求される。

## 2.11　Pseudopotential

**delta ポテンシャル $V(\vec r)\propto\delta(\vec r)$ の欠点：** $r\to0$ での Schrödinger 方程式。$r>0$ では通常どおり $\chi(r)=\sin(kr+\delta_k)$ であり、

$$
\begin{aligned}
\psi(r)=\frac{\chi(r)}{r}=\frac{\sin(kr+\delta_k)}{r}\ &\xrightarrow{\ r\to0\ }\ \frac{\sin\delta_k}{r}+\frac{\cos\delta_k\cdot kr}{r}
=k\cos\delta_k\Big(\frac{\tan\delta_k}{kr}+1\Big)\\
&=k\cos\delta_k\Big(1-\frac{a_s}{r}\Big)=-k\cos\delta_k\,a_s\Big(\frac1r-\frac1{a_s}\Big),
\end{aligned}
$$

$$
\chi(r)\xrightarrow{\ r\to0\ }-ka_s\cos\delta_k\Big(1-\frac{r}{a_s}\Big).
$$

Schrödinger 方程式：

$$
\Big[-\frac{\hbar^2}{2m}\nabla^2+\Big(V(r)-\frac{\hbar^2k^2}{2m}\Big)\Big]\psi(r)=0 ,
$$

$r\to0$ のとき $V(r)\psi(r)$ は $\infty\times\infty$ となる。

$V(r)\propto\delta(r)\hat O$ と書き、$\hat O$ で $1/r$ を取り除くことにする：$\hat O=\partial_rr$。すると $\hat O\big(\frac1r-\frac1{a_s}\big)=-\frac{1}{a_s}$。

## 2.12　Fermi Pseudo Potential

> **【Fermi Pseudo Potential】**
> 
> $$\hat O(r)=\frac{2\pi\hbar^2a_s}{\bar m}\,\partial_r\cdot r,\qquad V(r)=\delta(r)\,\hat O(r).$$
>

Schrödinger 方程式：$\big[-\frac{\hbar^2}{2\bar m}\nabla^2+V(r)\big]\psi=E\psi$。$\psi(r)=\frac1r-\frac1{a_s}+o(kr)$ より $V(r)\psi(r)=-\frac{2\pi\hbar^2}{\bar m}\delta(r)$ となり、したがって

$$
\Rightarrow\quad -\frac{\hbar^2}{2\bar m}\nabla^2\psi=\frac{2\pi\hbar^2}{\bar m}\delta(r).
$$

欠点：複雑！非エルミート！第二量子化できない。

## 2.13　Renormalizable Contact Potential

くりこみの方法で $\delta(r)$ ポテンシャルの short-range divergence を修復する。

e.g. spin-$\frac12$ fermions：

$$
\hat{\mathcal H}=\underbrace{\int\mathrm d^3r\sum_\sigma\Psi_\sigma^\dagger(\vec r)\Big(-\frac{\hbar^2}{2m}\nabla^2\Big)\Psi_\sigma(\vec r)}_{\text{一体項}}
+\underbrace{\int\mathrm d^3r_1\int\mathrm d^3r_2\sum_{\sigma,\sigma'}\Psi_\sigma^\dagger(\vec r_1)\Psi_{\sigma'}^\dagger(\vec r_2)V_{\sigma\sigma'}(\vec r_1,\vec r_2)\Psi_{\sigma'}(\vec r_2)\Psi_\sigma(\vec r_1)}_{\text{二体相互作用}} .
$$

ここで $V(\vec r)=g\delta(\vec r)$ とすると、$\uparrow\downarrow$ の間にのみ相互作用がはたらく：

$$
\mathcal H=\int\mathrm d^3r\sum_\sigma\Psi_\sigma^\dagger(\vec r)\Big(-\frac{\hbar^2}{2m}\nabla^2\Big)\Psi_\sigma(\vec r)
+g\int\mathrm d^3r\,\Psi_\uparrow^\dagger(\vec r)\Psi_\downarrow^\dagger(\vec r)\Psi_\downarrow(\vec r)\Psi_\uparrow(\vec r),
$$

実空間表示（spatial form）は $\delta(\vec r)$ ポテンシャルの空間依存性を表せる。 運動量空間に移る（系の並進対称性を要求し、それにより運動量保存が成り立つ）：

$$
\psi_\sigma(\vec r)=\frac{1}{\sqrt V}\int\mathrm d^3k\,e^{i\vec k\cdot\vec r}\psi_\sigma(\vec k)=\frac{1}{\sqrt V}\sum_{\vec k}e^{i\vec k\cdot\vec r}\psi_\sigma(\vec k),
$$

したがって

$$
\hat{\mathcal H}=\sum_\sigma\sum_{\vec k}\frac{\hbar^2k^2}{2m}\psi_\sigma^\dagger(\vec k)\psi_\sigma(\vec k)
+\underbrace{\frac{g}{V}\sum_{\vec k}\sum_{\vec k_1,\vec k_2}\Psi^\dagger_{\frac{\vec k}{2}+\vec k_1,\uparrow}\Psi^\dagger_{\frac{\vec k}{2}-\vec k_1,\downarrow}\Psi_{\frac{\vec k}{2}-\vec k_2,\downarrow}\Psi_{\frac{\vec k}{2}+\vec k_2,\uparrow}}_{\text{scattering process}},
\qquad \vec k:\ \text{c.o.m.\ momentum}.
$$

$\int\mathrm d^3r\to\delta(\vec k_1-\vec k_2)$ を一つ積分して $\int\mathrm d^3k$ を一つ消す。$\psi$ が 4 個あるので $1/\sqrt V$ が 4 個出て、$\int\mathrm d^3r$ が $V$ を一つ打ち消し、運動量保存が一つ出る。

## 2.14　2-body scattering T-matrix

なぜ T-matrix か：$f=\dfrac{m}{4\pi\hbar^2}T_2$ が成り立つからである（**散乱振幅を check**）。$k_1=k_2$（エネルギー保存）で、on-shell scattering。

![図 13](/posts/cold-atom-course-notes-1/fig_13.png)

*図中の表記：一阶过程： = 一次過程：、二阶过程： = 二次過程：*

$\vdots$等比級数のようなもの $\Rightarrow$

$$
T_2=g+\frac1V\sum_pg\,\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}\,g+\cdots
$$

Schwinger–Dyson equation $\Rightarrow$

$$
T_2=g+\frac1V\sum_pg\,\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}\,T_2,\qquad
\text{したがって}\quad T_2(E)=\frac{g}{1-\frac gV\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}+i0^+}} .
$$

## 2.15　ultraviolet divergence

$$
\frac1V\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}\ \propto\ \int_0^{+\infty}p^2\mathrm dp\,\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}
$$

$p\to\infty$ で積分が発散する。高エネルギーでの発散であり、(zero) short-range / high-E に問題があるためである：ultraviolet Divergence。 **Infrared Divergence も存在し、これは low-energy / large-scale Phys の問題に対応する（BEC で出会う）。**

$\delta(r)$ は $k$ 空間で一様に分布しているため、$k$ が非常に大きくても等しい重みの相互作用をもつ。 実際には、$V(k)$ は高エネルギーで 0 に向かうべきである。

![図 14](/posts/cold-atom-course-notes-1/fig_14.png)

Dilemma：1⃝ $r< r_0$ の詳細は無視（neglect）したい；2⃝ しかし $V(r< r_0)$ という短距離ポテンシャルの $k$ 空間での **cut off** の詳細が必要になる。

## 2.16　Renormalization

$$
\begin{aligned}
T_2(E)&=\frac{1}{\frac1g-\frac1V\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}}
=\frac{1}{\Big(\frac1g+\frac1V\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)-\frac1V\Big(\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}+\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)} ,
\end{aligned}
$$

二つ目の括弧は高エネルギーで打ち消し合う。具体的には

$$
\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}+\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}=-\frac{ikm}{4\pi\hbar^2}V,\qquad m=2\bar m,
$$

したがって

$$
T_2(E)=\frac{1}{\frac1g+\frac1V\sum_p\frac{1}{\hbar^2p^2/m}+\frac{ikm}{4\pi\hbar^2}} .
$$

一方で、$f=\dfrac{1}{\frac{1}{a_s}+ik}$ を再現する必要がある。$f=\dfrac{m}{4\pi\hbar^2}T_2$ なので、すなわち $T_2=\dfrac{1}{\frac{m}{4\pi\hbar^2}\big(\frac1{a_s}+ik\big)}$。

こうして renormalization identity が得られる（$g$ を Model の唯一の有効パラメータである scattering length $a_s$ と結びつける）：

> **【Renormalization identity】**
> 
> $$\frac{m}{4\pi\hbar^2a_s}=\frac1g+\frac1V\sum_p\frac{1}{\hbar^2p^2/m} .$$
>

したがって、まず $V=g\delta(r)$ を有効な zero-range potential としておき、後で $\sum_p\frac{1}{p^2}$ のような発散（Ultraviolet divergence）に出会ったとき、 あるいは $a_s$ による記述に切り替えたいときに、上の Renormalization Relation を使えばよい。

$$
\left.\begin{array}{c}
\text{Localize some theory}\\ \downarrow\\ \text{ultraviolet divergence}\\ \downarrow\\ \text{Using Renormalization Relation between $g$ \& parameter $a_s$}\\ \downarrow\\ \text{absorb the divergence into } g
\end{array}\right\}\ \text{Renormalization Theory}
$$

many-body で上の方法が使えるなら $\to$ renormalizable である。e.g. spin-$\frac12$ fermions； 使えなければ、few/many-body 系に極めて高いエネルギースケールが現れる（extra-high energy scale emerged）。e.g. 3-body boson problem。

## 3　Interacting Bosons & BEC

## 3.1　Definition of interacting BEC

一体密度行列（one-body density matrix）：

$$
\rho(\vec r,\vec r')=N\int\mathrm d^3r_2\cdots\mathrm d^3r_N\sum_sp_s\,\Psi_s^*(\vec r,\vec r_2,\dots,\vec r_N)\Psi_s(\vec r',\vec r_2,\dots,\vec r_N)
=\langle \hat\Psi^\dagger(\vec r)\hat\Psi(\vec r')\rangle ,
$$

前者は多体波動関数による表示、後者は 2nd quantized form である。対角化すると：

$$
\rho(\vec r,\vec r')=\sum_iN_i\,\psi_i^*(\vec r)\psi_i(\vec r') ,
$$

$\{\psi_i\}$ 基底のもとでは $\rho$ は対角項のみをもち、各モード間に相関（correlation）はない。$N_i$ は $\psi_i$ モードの占有数である。

> **【BEC の定義】**
> 
> $$\lim_{N\to\infty}\frac{N_i}{N}\ \longrightarrow\ \begin{cases} \text{すべて }0: & \text{normal}\\ \text{1 個だけ非零}: & \text{simple BEC}\\ \text{}>1\text{ 個が非零}: & \text{fragmented BEC} \end{cases}$$
>

BEC は Off-Diagonal Long Range Order に対応し、相関から読み取れる。さらに多体の $\hat\rho$ を用いて、異なる order の simple BEC を定義することもできる。

## 3.2　Simple BEC wavefunction reconstruction

$$
\rho(\vec r,\vec r')\simeq N_0\,\psi^*(\vec r)\psi(\vec r')\simeq N\psi^*(\vec r)\psi(\vec r')
$$

低エネルギー・長波長の励起だけを調べるので、この近似は妥当である。

1.  pure product state：$\Psi(\vec r_1,\dots,\vec r_N)=\prod_{i=1}^N\psi(\vec r_i)$ $\Rightarrow$ Hydrodynamics Method；

2.  coherent state：$|\Psi\rangle=e^{\int\mathrm d^3r\sqrt{N_0}\,\psi(\vec r)\hat\Psi^\dagger(\vec r)}|0\rangle$ $\Rightarrow$ Bogoliubov Method。

**$\Rightarrow$ 最終的には同じ低エネルギー励起が得られる。**

## 3.3　Hydrodynamic Theory

pure product state $\Psi(\vec r_1,\dots,\vec r_N)=\prod_{i=1}^N\psi(\vec r_i)$ を用いる（すべて同じモード $\psi$ にある）。Pseudo-potential を用いると：

$$
\hat{\mathcal H}=\sum_{i=1}^N\Big(\frac{\hat p_i^2}{2m}+V(\vec r_i)\Big)+\sum_{i< j}\frac{4\pi\hbar^2a_s}{m}\delta(\vec r_{ij})\frac{\partial}{\partial r_{ij}}r_{ij}
$$

長波長のみを考えるので、$\frac{\partial}{\partial r_{ij}}r_{ij}$ は消える（vanish）（つまり $\Psi$ の空間変化は $r_{ij}$ ほど速くなく、作用させてもほとんど変わらない）。

$$
\begin{aligned}
\mathcal E&=\frac{\langle \Psi|\hat{\mathcal H}|\Psi\rangle}{\langle \Psi|\Psi\rangle}=N\int\mathrm d^3r\,\psi^*(\vec r)\Big(-\frac{\hbar^2\nabla^2}{2m}+V(\vec r)\Big)\psi(\vec r)\\
&\quad+\frac{N(N-1)}{2}\,\frac{4\pi\hbar^2a_s}{m}\int\mathrm d^3r_1\mathrm d^3r_2\,\psi^*(\vec r_1)\psi^*(\vec r_2)\delta(\vec r_{12})\psi(\vec r_2)\psi(\vec r_1),
\end{aligned}
$$

すると

$$
\frac{\mathcal E}{N}=\int\mathrm d^3r\Big[\psi^*(\vec r)\Big(-\frac{\hbar^2\nabla^2}{2m}+V(\vec r)\Big)\psi(\vec r)+\frac{N-1}{2}\frac{4\pi\hbar^2a_s}{m}|\psi(\vec r)|^4\Big].
$$

**$\psi^*(\vec r)$ について変分して極値をとる：**

$$
\frac{\delta}{\delta\psi^*(\vec r)}\Big(\frac{\mathcal E}{N}\Big)=\Big(-\frac{\hbar^2\nabla^2}{2m}+V(\vec r)\Big)\psi(\vec r)+NU|\psi|^2\psi .
$$

さらに全粒子数が一定という条件 $\delta\mathcal E-\mu\delta N=0$ を加え、$\sqrt N\psi$ をあらためて $\psi$ と定義し直すと、

> **【Time-Independent GP Equation（$\mu$ を含む）】**
> 
> $$\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big]\psi+U|\psi|^2\psi=\mu\psi$$
>

$U|\psi|^2\psi$：巨視的占有（macro-occupation）を記述する相互作用の項が加わる。 **$\mu$ は粒子数保存から来る。$n=n_0$、$V_s=0$ の Ground state では $Un_0\psi=\mu\psi$ なので、$\mu=Un_0$。**

対応する Time-dependent GP 方程式：

$$
\Big(-\frac{\hbar^2\nabla^2}{2m}+V(\vec r)\Big)\psi+U|\psi|^2\psi=i\hbar\frac{\partial\psi}{\partial t} .
$$

TIGPE $\Rightarrow$ 基底状態の分布を決める；TDGPE $\Rightarrow$ 低エネルギー励起を計算する。

## 3.4　Time-dependent GP Eqn $\to$ Hydrodynamic Eqn

$\psi=\sqrt n\,e^{i\theta}$ を方程式に代入する。**平面波 $e^{i\vec k\cdot\vec r}$ では $\theta=\vec k\cdot\vec r$ なので、類推から $\nabla\theta=\vec k\Rightarrow$ $\vec v_s\equiv\frac{\hbar\nabla\theta}{m}$ と定義する。**

実部：

$$
\hbar\frac{\partial\theta}{\partial t}=-\Big[-\frac{\hbar^2}{2m}\frac{1}{\sqrt n}\nabla^2\sqrt n+\frac12mv_s^2+V(\vec r)+Un\Big]
$$

> **【Hydrodynamic equations】**
> 
> $$m\frac{\partial\vec v_s}{\partial t}=-\nabla\Big(\underbrace{-\frac{\hbar^2}{2m}\frac{1}{\sqrt n}\nabla^2\sqrt n}_{\text{Quantum Pressure}}+\underbrace{\tfrac12mv_s^2}_{\text{Kinetic}}+\underbrace{V(\vec r)}_{\text{Trap}}+\underbrace{Un}_{\text{Interacting}}\Big)\quad\text{（ニュートン方程式）},$$
> 
> $$\frac{\partial n}{\partial t}+\nabla\cdot(n\vec v_s)=0\quad\text{（虚部、連続の式）}.$$
>

まとめ：BEC はもともと「流体」としての性質を備えている。（Strong interaction でも同様の hydrodynamical behavior がありうる。）

## 3.5　$V(\vec r)=0$

$V(\vec r)=0$ では $\mu=Un_0$，$n_0=|\psi|^2$。 基底状態 $\Rightarrow$ 一様な $n=n_0$，$\vec v_s=0$；低エネルギー励起 $\Rightarrow$ $n=n_0+\delta n$。このときの Hydrodynamical 方程式：

$$
\begin{cases}
m\dfrac{\partial\vec v_s}{\partial t}=-\nabla\Big(-\dfrac{\hbar^2}{2m}\dfrac{1}{\sqrt n}\nabla^2\sqrt n+\dfrac12mv_s^2+V(\vec r)+Un\Big)\\[8pt]
\dfrac{\partial n}{\partial t}+\nabla\cdot(n\vec v_s)=0
\end{cases}
$$

$\nabla^2\sqrt n$ と $v_s^2$ は二次の微小量であり、$V(\vec r)=0$。

$$
\Rightarrow\ \begin{cases} m\dfrac{\partial\vec v_s}{\partial t}=-U\nabla\delta n\\[6pt] \dfrac{\partial\delta n}{\partial t}=-\nabla\cdot(n_0\vec v_s)\end{cases}
\ \overset{\text{連立}}{\Longrightarrow}\ \frac{\partial^2\delta n}{\partial t^2}-\frac{Un_0}{m}\nabla^2\delta n=0\quad\text{（波動方程式）}.
$$

したがって $V(\vec r)=0$ のとき、Interacting BEC の低エネルギー励起は波動の形をとる（$U$ があることが必要だから）。 一方、通常の normal phase（e.g. 気体）における熱やブラウン運動は拡散方程式に従って伝わる：

$$
\frac{\partial W}{\partial t}-D\nabla^2W=0 .
$$

2-fluid model では、熱の伝わり方が diffusive transfer $\to$ wave-like transfer へと移り変わる様子が見られる（superfluid transition）。 **ここではまだ normal–BEC transition は考えておらず、BEC だけを議論していることに注意。**

## 3.6　phonon mode

> **【phonon mode】**
> 
> $$\frac{\partial^2\delta n}{\partial t^2}-\frac{Un_0}{m}\nabla^2\delta n=0\ \Rightarrow\ \text{phonon mode、線形分散：}\quad \omega(\vec k)=\sqrt{Un_0/m}\,|\vec k|$$
>
> （Goldstone mode）。
>

## 3.7　Superfluidity & Critical Velocity

BEC 中を動く不純物（moving impurity in BEC）：

$$
\begin{cases} m_0\vec v_i=m_0\vec v_f+\vec q & \text{（運動量保存）}\\[2pt] \dfrac{m_0v_i^2}{2}=\dfrac{m_0v_f^2}{2}+c|\vec q| & \text{（エネルギー保存）}\end{cases}
$$

$\vec v_f=\vec v_i-\vec q/m_0\Rightarrow\vec v_i\cdot\vec q-c|\vec q|=\frac{q^2}{2m_0}$ なので、$|\vec v_i|< c$ のとき解はない。 したがって不純物の運動は BEC を励起せず、摩擦（friction）を受けない。 $c=\sqrt{Un_0/m}$ は同時に超流動の臨界速度（superfluid critical velocity）でもある。

> **【Landau criterion for SF critical velocity】**
>
> より一般の分散関係（Dispersion）に対しては $\longrightarrow$ 臨界速度 $v_c=\min\Big(\dfrac{\varepsilon(\vec q)}{|\vec q|}\Big)$。

## 3.8　Thomas–Fermi Distribution

$$
\begin{cases}
m\dfrac{\partial\vec v_s}{\partial t}=-\nabla\Big(-\dfrac{\hbar^2}{2m}\dfrac{1}{\sqrt n}\nabla^2\sqrt n+\dfrac12mv_s^2+V(\vec r)+Un\Big)\\[8pt]
\dfrac{\partial n}{\partial t}+\nabla\cdot(n\vec v_s)=0
\end{cases}
$$

Quantum pressure の項を無視する。このとき基底状態では $\vec v_s=0$ のはずなので、

$$
n_0(\vec r)=\frac{\mu-V(\vec r)}{U}\qquad\text{（}\mu\text{ は全粒子数の保存から決まる）}.
$$

$\mu< V(\vec r)$：$n_0(\vec r)=0$；$\mu=V(R)$ が BEC の境界を与える。 harmonic trap では $n_0(\vec r)$ は逆さまの放物線（parabola）の形になる $\to$ **Thomas–Fermi 分布**（Thomas–Fermi Distribution）。 $V(\vec r)=\frac12m\omega^2r^2$ ならば $\mu=\frac12m\omega^2R^2$。

## 3.9　Quantum Pressure & Kinetic term は無視できるか？

全粒子数 $N=\int\mathrm d^3r\,n_0(\vec r)=\int4\pi r^2\mathrm dr\,\frac{\frac12m\omega^2(R^2-r^2)}{U}\propto R^5\ \Rightarrow\ R\propto N^{1/5}$。

$$
m\frac{\partial\vec v_s}{\partial t}=-\nabla\Big(\underbrace{-\frac{\hbar^2}{2m}\frac{1}{\sqrt n}\nabla^2\sqrt n}_{\text{Quantum Pressure}}+\underbrace{\tfrac12mv_s^2}_{\text{Kinetic}}+\underbrace{V(\vec r)}_{\text{Trap}}+\underbrace{Un}_{\text{Interacting}}\Big)
$$

$$
\begin{array}{lll}
\text{Interaction}: & UnN\sim U\dfrac{N}{R^3}N\sim N^{7/5} & \\[4pt]
\text{Potential}: & V_{\rm tot}\sim\frac12m\omega^2R^2\cdot N\sim N^{7/5} & \Big\}\ \text{支配的で compete する}\\[4pt]
\text{Kinetic}: & K\sim\dfrac{\hbar^2}{m}(\nabla\theta)^2N\sim\dfrac{1}{R^2}N\sim N^{3/5} & \\[4pt]
\text{Quantum Pressure}: & \Big(\dfrac{1}{\sqrt n}\nabla^2\sqrt n\Big)N\sim\dfrac{1}{R^2}N\sim N^{3/5} &
\end{array}
$$

熱力学極限 $N\to\infty$ では、Kinetic Energy & Quantum Pressure は無視できる。

non-interacting BEC（$U=0$、上の議論は fail する）では：運動エネルギー v.s. harmonic trap $\Rightarrow$ ガウス型の密度分布。

一方 interacting BEC では、GS の運動エネルギーは無視でき、相互作用 v.s. trap となって $\Rightarrow$ 逆さまの放物線（inverted parabola）。

![図 15](/posts/cold-atom-course-notes-1/fig_15.png)

## 3.10　Harmonic Trap での低エネルギー励起

同様に密度ゆらぎを少し加える：

$$
n(\vec r,t)=n_0(\vec r)+\delta n=\frac{\mu-V(\vec r)}{U}+\delta n(\vec r,t).
$$

このとき流体方程式は次を与える：

$$
\frac{\partial^2\delta n}{\partial t^2}=\nabla\Big[\Big(\frac{\mu-V(\vec r)}{m}\Big)\nabla\delta n\Big]
=\nabla\Big(\frac{\mu-V(\vec r)}{m}\Big)\cdot\nabla\delta n+\frac{Un_0(\vec r)}{m}\nabla^2\delta n .
$$

$n_0(\vec r)$ の空間変化率は $\sim1/R$；$\nabla\delta n\sim k\delta n$ で、波動が伝播する。

1.  $k\gg1/R$：$\frac{\partial^2}{\partial t^2}\delta n-c^2(\vec r)\nabla^2\delta n=0$ となり、$c(\vec r)=\sqrt{Un_0(\vec r)/m}$ という局所的な音速（local sound velocity）をもつ。

2.  $k\sim1/R$ のとき第 1 項が重要になり、集団モード（collective mode）が現れる。 e.g. $V(\vec r)=\frac12m\omega_0^2r^2$，$\delta n=P_l^{2n_r}(r/R)\,r^lY_{lm}(\theta,\phi)$。

$$
\omega(n_r,l)=\omega_0\sqrt{2n_r^2+2n_rl+3n_r+l}\qquad\text{vs.}\qquad \omega(n_r,l)=\omega_0(2n_r+l)\ \ \text{（non-interacting）},
$$

$$
\begin{cases} n_r=0: & \text{surface mode：dipole, quadrupole, breathing}\\ n_r\neq0: & \text{compressional mode}\end{cases}
$$

## 3.11　Anisotropic Expansion & inverted aspect ratio after TOF

trap potential をオフにする $\Rightarrow$ 加速度 $\propto\nabla(Un_0)$。異方的な trap potential に対しては

$$
V(\vec r)=\frac12m\omega_z^2z^2+\frac12m\omega_\perp^2(x^2+y^2),\qquad \omega_z\ll\omega_\perp,
$$

したがって $R_z=\sqrt{\frac{2\mu}{m\omega_z^2}}\gg R_\perp=\sqrt{\frac{2\mu}{m\omega_\perp^2}}$ となり、TOF 後には $\partial_zn_0\ll\partial_{x,y}n_0\Rightarrow$，$v_z\ll v_{x,y}$。

![図 16](/posts/cold-atom-course-notes-1/fig_16.png)

## 3.12　2-fluid hydrodynamics

（室温でも音速はある。$T< T_c$ のときの一つのモードを無視したからである。）

$$
\text{2-fluid}\ \to\ \text{SF component}\ \&\ \text{normal component};
$$

$$
\text{SF}:\ \begin{cases}\text{1st}\\ \text{2nd}\end{cases}\text{sound wave}\ \longleftarrow\ \text{hybridized heat \& density}.
$$

$\downarrow$ 昇温して Normal phase へ：一方は純粋な density wave（音波）になり、もう一方は heat wave になる（wave $\to$ diffusive transition）。 （室温では熱は diffusive に伝わる。）

## 3.13　Bogoliubov Theory

（Spinless boson，uniform system）

$$
\hat H=\sum_k(\epsilon_k-\mu)\hat a_k^\dagger\hat a_k+\underbrace{\frac{g}{2V}\sum_{\substack{k_1k_2k_3k_4\\k_1+k_2=k_3+k_4}}\hat a_{k_1}^\dagger\hat a_{k_2}^\dagger\hat a_{k_3}\hat a_{k_4}}_{\text{（摂動）}},\qquad \epsilon_k=\frac{\hbar^2k^2}{2m}.
$$

non-interacting limit の GS $\to$ すべてゼロ運動量状態にある。coherent state を $|G_0\rangle\propto e^{\sqrt{N_0}\,a_{k=0}^\dagger}|0\rangle$ として用い、$N_0\simeq N$：

$$
\langle G_0|\hat a_{k=0}|G_0\rangle=\langle G_0|\hat a^\dagger_{k=0}|G_0\rangle=\sqrt{N_0},\qquad \langle G_0|\hat a_{k=0}^\dagger\hat a_{k=0}|G_0\rangle=N .
$$

0 次（0-th order）：

$$
\frac{\mathcal E}{V}=\underbrace{-\mu n_0+\frac U2n_0^2}_{\text{mean field energy density}}\qquad\text{（すべての $\hat a_k^\dagger$、$\hat a_k$ を $\sqrt{N_0}$ に置き換えればよい）}.
$$

基底状態では $\frac{\mathcal E}{V}$ を最小にとって $\Rightarrow\mu=Un_0$。

次の次数では、非零運動量を考える：

$$
\hat H=\sum_k(\epsilon_k-\mu)a_k^\dagger a_k+\frac{U}{2V}\sum_{k_1+k_2=k_3+k_4}a_{k_1}^\dagger a_{k_2}^\dagger a_{k_3}a_{k_4}
$$

4 つの演算子のうち一組を $k$、もう一組を $0$ とする（二組の運動量はそれぞれ $\pm k$）。したがって

$$
\hat H_{\rm Bog}=\sum_{k\neq0}(\epsilon_k-\mu+2Un)a_k^\dagger a_k+\underbrace{\frac{Un}{2}\sum_{k\neq0}\big(a_k^\dagger a_{-k}^\dagger+a_{-k}a_k\big)}_{\text{粒子数を保存しない過程}}
$$

ここでは $k=0$ の部分を除いてある。対角化できて $\Rightarrow$

$$
\begin{aligned}
\hat H_{\rm Bog}&=\sum_{k\neq0}(\epsilon_k+Un)a_k^\dagger a_k+\frac{Un}{2}\sum_{k\neq0}\big(a_k^\dagger a_{-k}^\dagger+a_{-k}a_k\big)\\
&=\frac12\sum_{k\neq0}\begin{pmatrix}a_k^\dagger & a_{-k}\end{pmatrix}\begin{pmatrix}\epsilon_k+Un & Un\\ Un & \epsilon_{-k}+Un\end{pmatrix}\begin{pmatrix}a_k\\ a_{-k}^\dagger\end{pmatrix}.
\end{aligned}
$$

（Proof）

$$
\begin{aligned}
&\frac12\sum_{k\neq0}\begin{pmatrix}a_k^\dagger & a_{-k}\end{pmatrix}\begin{pmatrix}(\epsilon_k+Un)a_k+Un\,a_{-k}^\dagger\\ Un\,a_k+(\epsilon_k+Un)a_{-k}^\dagger\end{pmatrix}\\
&=\frac12\Big[\sum_{k\neq0}(\epsilon_k+Un)\big(a_k^\dagger a_k+a_{-k}a_{-k}^\dagger\big)+\sum_{k\neq0}Un\big(a_k^\dagger a_{-k}^\dagger+a_{-k}a_k\big)\Big]\\
&\xrightarrow{\ \text{定数項を除去：}\sum_{k\neq0}(\epsilon_k+Un)\ }\ \sum_{k\neq0}(\epsilon_k+Un)a_k^\dagger a_k+\frac{Un}{2}\sum_{k\neq0}\big(a_k^\dagger a_{-k}^\dagger+a_{-k}a_k\big).
\end{aligned}
$$

次のようにおく：

$$
\begin{cases} a_k=u_k\alpha_k-v_k\alpha_{-k}^\dagger\\ a_{-k}^\dagger=-v_k\alpha_k+u_k\alpha_{-k}^\dagger\end{cases}\qquad
u_k^2=\frac12\Big(\frac{\epsilon_k+Un}{\mathcal E_k}+1\Big),\quad v_k^2=\frac12\Big(\frac{\epsilon_k+Un}{\mathcal E_k}-1\Big),
$$

> **【Bogoliubov 変換】**
> 
> $$\begin{pmatrix}a_k\\ a_{-k}^\dagger\end{pmatrix}=\begin{pmatrix}u_k & -v_k\\ -v_k & u_k\end{pmatrix}\begin{pmatrix}\alpha_k\\ \alpha_{-k}^\dagger\end{pmatrix}$$
>

すると

$$
\begin{aligned}
H&=\frac12\sum_{k\neq0}\begin{pmatrix}\alpha_k^\dagger & \alpha_{-k}\end{pmatrix}\begin{pmatrix}u_k & -v_k\\ -v_k & u_k\end{pmatrix}^{\!\dagger}
\begin{pmatrix}\epsilon_k+Un & Un\\ Un & \epsilon_k+Un\end{pmatrix}\begin{pmatrix}u_k & -v_k\\ -v_k & u_k\end{pmatrix}\begin{pmatrix}\alpha_k\\ \alpha_{-k}^\dagger\end{pmatrix}\\
&=\frac12\sum_{k\neq0}\begin{pmatrix}\alpha_k^\dagger & \alpha_{-k}\end{pmatrix}\begin{pmatrix}u_k & -v_k\\ -v_k & u_k\end{pmatrix}
\begin{pmatrix}(\epsilon_k+Un)u_k-Unv_k & -(\epsilon_k+Un)v_k+Unu_k\\ -(\epsilon_k+Un)v_k+Unu_k & (\epsilon_k+Un)u_k-Unv_k\end{pmatrix}\begin{pmatrix}\alpha_k\\ \alpha_{-k}^\dagger\end{pmatrix}\\
&=\frac12\sum_{k\neq0}\begin{pmatrix}\alpha_k^\dagger & \alpha_{-k}\end{pmatrix}
\begin{pmatrix}\cdots & Un(u_k^2+v_k^2)-2(\epsilon_k+Un)u_kv_k\\ \cdots & (\epsilon_k+Un)(u_k^2+v_k^2)-2Unu_kv_k\end{pmatrix}\begin{pmatrix}\alpha_k\\ \alpha_{-k}^\dagger\end{pmatrix}.
\end{aligned}
$$

対角化：$Un(u_k^2+v_k^2)-2(\epsilon_k+Un)u_kv_k=0$，$u_k^2-v_k^2=1$，

> **【Bogoliubov 分散】**
> 
> $$u_k^2=\frac12\Big(\frac{\epsilon_k+Un}{\mathcal E_k}+1\Big),\quad v_k^2=\frac12\Big(\frac{\epsilon_k+Un}{\mathcal E_k}-1\Big),\quad \mathcal E_k=\sqrt{\epsilon_k(\epsilon_k+2Un)},$$
> 
> $$H=\sum_{k\neq0}\mathcal E_k\alpha_k^\dagger\alpha_k+\underbrace{\frac12\sum_{k\neq0}\big(\mathcal E_k-(\epsilon_k+Un)\big)}_{\text{零点エネルギー}} .$$
>

このとき初めて $\alpha_k$ がきちんと定義された分散関係 $\mathcal E_k=\sqrt{\epsilon_k(\epsilon_k+2Un)}$ をもつ（Quasi-Particle）。 **準粒子の基底状態** $\alpha_k|G\rangle=0$ より

$$
{}|G\rangle=e^{\sqrt{N_0}\,a_{k=0}^\dagger}\,e^{-\sum_{k\neq0}\frac{v_k}{u_k}a_k^\dagger a_{-k}^\dagger}|0\rangle .
$$

### The Healing Length

$$
\text{Dispersion}:\ \mathcal E_k=\sqrt{\epsilon_k(\epsilon_k+2Un)}\ \sim\ \begin{cases}\sqrt{2Un\epsilon_k}=\hbar\sqrt{\frac{Un}{m}}\,|k|, & \epsilon_k\ll Un\\[4pt] \epsilon_k\propto|k|^2, & \epsilon_k\gg Un\end{cases}
$$

> **【Healing length と音速】**
>
> 中間的な遷移領域が存在する：$\dfrac{\hbar^2}{2m\xi^2}=Un_0\ \Rightarrow\ \xi$：**回復長**（healing length）。 線形分散の音速 $c=\sqrt{Un/m}$ は Hydrodynamics の結果と一致する。

$$
\begin{array}{c|cc}
 & u_k^2=\frac12\big(\frac{\epsilon_k+Un}{\mathcal E_k}+1\big) & v_k^2=\frac12\big(\frac{\epsilon_k+Un}{\mathcal E_k}-1\big)\\\hline
k\to0 & \sim c/|k| & \sim c/|k|\ \ (\Rightarrow\text{両者の差は 1})\\
k\to\infty & 1 & 0
\end{array}
$$

### 零点エネルギーの補正 — Lee–Huang–Yang correction

$$
E_0=\frac12\sum_{k\neq0}(\mathcal E_k-\epsilon_k-gn_0)=\frac12\sum_k\frac{-(gn_0)^2}{\mathcal E_k+\epsilon_k+gn_0}
$$

$\big(\mathcal E_k-(\epsilon_k+gn_0)\big)\big(\mathcal E_k+(\epsilon_k+gn_0)\big)=\mathcal E_k^2-(\epsilon_k+gn_0)^2=-(gn_0)^2$ を用いた。 0 運動量のエネルギーを加えると：

$$
\frac{\mathcal E}{V}=\frac{gn^2}{2}+\frac{1}{2V}\sum_{k\neq0}\frac{-(gn)^2}{\mathcal E_k+\epsilon_k+gn}
\ \xrightarrow{\ k\to\infty\ }\ \propto\sum_{k\neq0}\frac{m}{\hbar^2k^2}\quad\text{（}k\to\infty\text{ で発散）}.
$$

くりこみ（renormalization）$\Rightarrow g=U+\frac{U^2}{V}\sum_k\frac{1}{2\epsilon_k}$ により、

> **【Lee–Huang–Yang】**
> 
> $$\frac{\mathcal E_{\rm LHY}}{V}=\frac{Un^2}{2}+\frac{(Un)^2}{2V}\sum_k\Big(\frac{1}{2\epsilon_k}-\frac{1}{\mathcal E_k+\epsilon_k+Un}\Big)=\frac{Un^2}{2}\Big(1+\frac{128}{15\sqrt\pi}\sqrt{na_s^3}\Big).$$
>

**Summary：Renormalization によって発散した真空エネルギー（diverged vacuum energy）を補正し、$g$ を $U$ & $a_s$ に置き換える。** GS が非縮退のときは補正は定量的なものにとどまり、縮退しているときは定性的な変化をもたらす。

### Quantum Depletion

Quantum Depletion：有限運動量の状態を占有している粒子数。 Bogoliubov 理論は摂動論（Perturbative theory）なので、$N_{dp}\ll N$ でなければならない。$|G\rangle$ はボソンの真空状態ではなく、QP の真空状態である。

$$
N_{dp}=\langle G|\sum_{k\neq0}a_k^\dagger a_k|G\rangle=\sum_kv_k^2,\qquad
{}|G\rangle=e^{\sqrt{N_0}\,a_{k=0}^\dagger}e^{-\sum_{k\neq0}\frac{v_k}{u_k}a_k^\dagger a_{-k}^\dagger}|0\rangle .
$$

したがって

$$
n_{dp}=\frac1V\sum_{k\neq0}v_k^2=\frac{1}{3\pi^2}\Big(\frac{mc}{\hbar}\Big)^3\propto\frac{1}{\xi^3}.
$$

> **【Bogoliubov 理論が自己無撞着であるための前提の一つ】**
>
> 摂動が成り立つ条件の一つ：$\dfrac{n_{dp}}{n}\propto\dfrac{d^3}{\xi^3}\ll1$、すなわち $d\ll\xi$（$d$ は平均間隔）。これは $na_s^3\ll1$ のとき成り立つ。

さらに $\sum_{k\neq0}v_k^2$ の発散の問題を考える。すでに議論したように：

$$
\begin{cases}
k\to0: & v_k^2\to1/k,\quad \begin{cases}\text{3D}: & \int_0\frac1k\,\mathrm d^3k\ \text{Converge}\\ \text{1D}: & \int_0\frac1k\,\mathrm dk\ \text{Diverge}\ \ \text{（infrared divergence、1D では BEC は存在しない）}\end{cases}\\[10pt]
k\to\infty: & v_k^2\to1/k^4,\quad \text{よって }\le\text{3D ではいずれも Converge}
\end{cases}
$$

3D では赤外発散も紫外発散もない $\Rightarrow$ self-consistent な Quantum depletion。

### The Beliaev–Landau Damping

高次の摂動を考える。ここでは非零運動量 3 個を考える：

$$
V_{\rm int}=\frac{g\sqrt{N_0}}{V}\sum_{k_1k_2k_3}\big(a_{k_1}^\dagger a_{k_2}^\dagger a_{k_3}+a_{k_1}^\dagger a_{k_2}a_{k_3}\big)
$$

$\downarrow$ Bogoliubov 変換：

$$
\text{(i) }\alpha_{k_1}^\dagger\alpha_{k_2}^\dagger\alpha_{k_3}\quad
\text{(ii) }\alpha_{k_1}^\dagger\alpha_{k_2}\alpha_{k_3}\quad
\text{(iii) }\alpha_{k_1}^\dagger\alpha_{k_2}^\dagger\alpha_{k_3}^\dagger\quad
\text{(iv) }\alpha_{k_1}\alpha_{k_2}\alpha_{k_3}
$$

- \(i\) **Beliaev damping**、(ii) **Landau damping**：QP の減衰率 & 寿命。$\sim$ 自然放出（H 原子）；

- (iii)(iv)：エネルギーは保存しない。off-shell の 2 次摂動、**vacuum polarization**。$\sim$ Lamb shift（H 原子）であり、真空状態への補正である。

QP $\sim$ エネルギー準位（H 原子）。

**1⃝ $\alpha_{k_1}^\dagger\alpha_{k_2}^\dagger\alpha_{k_3}$：$T=0$ では Beliaev Damping が支配的.** QP が同時に 2 個存在する確率は小さいので、$T=0$ では Landau Damping は無視できる（negligible）。 行列要素：$M_{q,k-q,k}\,\alpha_{k-q}^\dagger\alpha_q^\dagger\alpha_k$。Fermi の黄金律：

$$
\frac1\tau=\frac{2\pi}{\hbar}\sum_q|M_{kq}|^2\delta(\mathcal E_k-\mathcal E_q-\mathcal E_{k-q})\propto k^5 .
$$

$k$ が小さいとき $\frac\hbar\tau\ll\mathcal E_k$ なので、QP は well-defined である。

**2⃝ $\alpha_{k_1}^\dagger\alpha_{k_2}\alpha_{k_3}$：Landau Damping（+h.c.）.** $K_{k+q,q,k}\,\alpha_{k+q}^\dagger\alpha_k\alpha_q$ を考えると、

$$
\frac{\mathrm df_k}{\mathrm dt}=-\frac{2\pi}{\hbar}\sum_q|K_{k+q,q,k}|^2f_kf_q(1+f_{k+q})\,\delta(\mathcal E_{k+q}-\mathcal E_k-\mathcal E_q)
$$

$(1+f_{k+q})$ はボソンの増強因子（Boson enhancement factor）によるもので、$a^\dagger|N\rangle=\sqrt{N+1}|N+1\rangle$，$a|N\rangle=\sqrt N|N-1\rangle$ から来る。その h.c. を考えると：

$$
\frac{\mathrm df_k}{\mathrm dt}=\frac{2\pi}{\hbar}\sum_q|K_{k+q,q,k}|^2(1+f_k)(1+f_q)f_{k+q}\,\delta(\mathcal E_{k+q}-\mathcal E_k-\mathcal E_q),
$$

したがって

$$
\Big(\frac{\mathrm df_k}{\mathrm dt}\Big)_{\rm tot}=\frac{2\pi}{\hbar}\sum_q|K_q|^2\delta(\mathcal E_{k+q}-\mathcal E_k-\mathcal E_q)\times\underbrace{\big[(1+f_k)(1+f_q)f_{k+q}-f_kf_q(1+f_{k+q})\big]}_{=0\ \text{：Detailed Balance Condition}} .
$$

平衡からわずかにずれた分布を考えてみよう：

$$
\frac{\mathrm d\,\delta f_k}{\mathrm dt}=\frac{2\pi\,\delta f_k}{\hbar}\sum_q|K_q|^2(f^0_{k+q}-f^0_q)\,\delta(\mathcal E_{k+q}-\mathcal E_k-\mathcal E_q),
$$

したがって

$$
\frac{1}{\tau_k}=-\frac{2\pi}{\hbar}\sum_q|K_q|^2(f^0_{k+q}-f^0_q)\,\delta(\mathcal E_{k+q}-\mathcal E_k-\mathcal E_q)\ \propto\ \Big(\frac{T}{T^*}\Big)^4ck,\qquad k_BT^*=Un_0 .
$$

$T\to0$ のときは別に考える必要がある。低温条件では、減衰は依然として $(T/T^*)^4$ で抑制される。

> **【Summary：QP damping】**
>
> $T$ が有限：$\dfrac{1}{\tau_k}\propto\Big(\dfrac{T}{T^*}\Big)^4ck$；$T=0$：$\dfrac{1}{\tau_k}\propto k^5$。

；non-interacting BEC；Weakly Interacting BEC。

$\mu$；$\mu=0$；$\mu=Un_0$（同時に MF level でもある）。

Low-E Dispersion；$\propto|k|^2$；$\propto|k|$。

SF；$\times$；$\checkmark$。

harmonic trap 中の $n_0(\vec r)$；Gaussian；Inverted Parabola。

Expansion dynamics；Ballistic；Hydrodynamics。

Low-E mode in trap；Equal Spacing；Unequal Spacing。

QP；original boson；Bogoliubov QP。

$T=0$ での Quantum Depletion（基底状態）；0；$\sim1/\xi^3$（3D）。

QP Lifetime；無限大（相互作用なし）；有限。

。

### 相互作用 $U$ を大きくしていくと

$$
\begin{array}{lll}
\mu=Un_0\ \nearrow & c=v_c=\sqrt{\frac{Un_0}{m}}\ \nearrow & \mathcal E_{\rm LHY}/V\propto\frac{Un^2}{2}\sqrt{na_s^3}\ \nearrow\\[6pt]
Un_0=\frac{\hbar^2}{2m\xi^2}:\ \xi\ \searrow & 1/\xi\ \nearrow\ \Rightarrow\ k\text{-space collective excitation regime}\ \nearrow & \\[6pt]
\frac{n_{dp}}{n}\propto\frac{d^3}{\xi^3}\ \nearrow & \tau_{QP}\ \searrow &
\end{array}
$$

（摂動は不安定？） そのうち healing length の行。

## 3.14　Phase Coherence & Fragmentation

位相コヒーレンスに対する相互作用の効果（interaction effect on phase coherence）

### Double-well Model

![図 17](/posts/cold-atom-course-notes-1/fig_17.png)

二つの井戸それぞれに単一粒子の局在状態が 1 個だけある場合のみを考える。

### Single-body Ground State

$$
\text{二つの井戸は同等}\ \begin{cases}\psi_g(\vec r)=\frac{1}{\sqrt2}\big(\psi_1(\vec r)+\psi_2(\vec r)\big)\\[2pt] \psi_e(\vec r)=\frac{1}{\sqrt2}\big(\psi_1(\vec r)-\psi_2(\vec r)\big)\end{cases}
$$

Feynman Statement：GS は節をもたない（nodeless）$\Rightarrow$ 空間的に対称なもの。

### Many-body Ground State

$$
\hat\Psi(\vec r)=\psi_1(\vec r)\hat a_1+\psi_2(\vec r)\hat a_2\qquad\text{（field operator）},
$$

$$
H=-J\big(a_1^\dagger a_2+a_2^\dagger a_1\big)+\frac U2\big(n_1(n_1-1)+n_2(n_2-1)\big)\qquad(J>0).
$$

#### 1⃝ MF Approx

すべてが一つの状態に凝縮していると仮定する：

$$
{}|\Psi_{\rm MF}\rangle=\frac{1}{\sqrt{N!}}\Big(\cos\frac\alpha2e^{-i\theta/2}a_1^\dagger+\sin\frac\alpha2e^{i\theta/2}a_2^\dagger\Big)^N|0\rangle .
$$

エネルギーを求める。このとき

$$
\langle a_1^\dagger a_1\rangle=N\cos^2\frac\alpha2,\qquad \langle a_2^\dagger a_2\rangle=N\sin^2\frac\alpha2,\qquad \langle a_1^\dagger a_2\rangle=N\sin\frac\alpha2\cos\frac\alpha2e^{i\theta},
$$

$$
\mathcal E_{\rm MF}=\langle \Psi_{\rm MF}|H|\Psi_{\rm MF}\rangle=-JN\sin\alpha\cos\theta+\frac{UN^2}{4}\cos^2\alpha .
$$

$(\alpha,\theta)$ がパラメータであり、$J>0\Rightarrow\cos\theta$ は 1 が有利（favors 1）：

> **【MF energy】**
> 
> $$\mathcal E_{\rm MF}=-JN\sin\alpha+\frac{UN^2}{4}\cos^2\alpha$$
>

1.  $U>0$：$\alpha=\pi/2$ が有利で、このとき $|\Psi_{\rm MF}\rangle=\frac{1}{\sqrt{N!}}\Big(\frac{a_1^\dagger+a_2^\dagger}{\sqrt2}\Big)^N|0\rangle$。 一粒子の GS と比べると、このときすべてが**一体の基底状態**に凝縮している。

2.  $U<0$：引力相互作用（attractive interaction），

$$
\begin{aligned}
      \mathcal E_{\rm MF}&=-JN\sin\alpha+\frac{UN^2}{4}(1-\sin^2\alpha)\\
      &=-\frac{UN^2}{4}\Big[\sin^2\alpha+\frac{4J}{UN}\sin\alpha+\Big(\frac{2J}{UN}\Big)^2\Big]+\frac{UN^2}{4}\Big(1+\Big(\frac{2J}{UN}\Big)^2\Big)\\
      &=\frac{|U|N^2}{4}\Big(\sin\alpha-\frac{2J}{|U|N}\Big)^2+\frac{UN^2}{4}\Big(1+\Big(\frac{2J}{UN}\Big)^2\Big).
      \end{aligned}
$$

1.  $2J>|U|N$：$U$ が十分小さく、依然として $\alpha=\pi/2$ が有利；

    2.  $2J<|U|N$：$\exists\,\alpha_0\ \&\ \pi-\alpha_0$，MF 基底状態が 2 つ現れる。

    $U\to-\infty$ のとき $a_1^{\dagger N}|0\rangle\ \&\ a_2^{\dagger N}|0\rangle$ となる：parity 対称性を破る。

#### 2⃝ General Solution in Fock base

$$
{}|\Psi\rangle=\sum_l\Psi_l\Big|\frac N2+l,\frac N2-l\Big\rangle=\sum_l\Psi_l\frac{a_1^{\dagger N_1}a_2^{\dagger N_2}}{\sqrt{N_1!}\sqrt{N_2!}}|0\rangle,\qquad N_1=\frac N2+l,\quad N_2=\frac N2-l .
$$

このときパラメータ数は $N\Rightarrow$ 線形に増えるだけなので、数値的（numerical）に計算できる。MF ではパラメータは 2 個だけである。

### Josephson Effects

> **【基底状態：$U>0$ repulsive MF solution】**
> 
> $$\alpha=\frac\pi2,\qquad \theta=0,\qquad \langle \Delta\hat N\rangle=\langle \hat N_1-\hat N_2\rangle=0$$
>

次に、釣り合った（balanced）Ground state からずれたときのダイナミクスを考える。

#### 1⃝ $\langle \Delta\hat N\rangle$

$$
\frac{\mathrm d\langle \Delta\hat N\rangle}{\mathrm dt}=-\frac{2J}{\hbar}\langle \hat I\rangle\qquad\text{（Schrödinger Eqn）},\qquad \hat I=-i\big(a_1^\dagger a_2-a_2^\dagger a_1\big)\ \ \text{“Current”}.
$$

![図 18](/posts/cold-atom-course-notes-1/fig_18.png)

$$
\begin{aligned}
\langle \hat I\rangle&=-i\big(\langle a_1^\dagger a_2\rangle-\langle a_2^\dagger a_1\rangle\big)
=-i\Big(N\sin\frac\alpha2\cos\frac\alpha2e^{i\theta}-N\sin\frac\alpha2\cos\frac\alpha2e^{-i\theta}\Big)
=N\sin\alpha\sin\theta,\\
\frac{\mathrm d\langle \Delta\hat N\rangle}{\mathrm dt}&=-\frac{2J}{\hbar}N\sin\alpha\sin\theta\equiv-\frac{E_J}{\hbar}\sin\theta .
\end{aligned}
$$

#### 2⃝ $\theta$

Weak tunneling regime、ほぼ孤立している：

$$
\text{Well 1}:\ e^{i\theta_1(t)}=e^{-i\frac{N_1(N_1-1)}{2\hbar}Ut},\qquad \text{Well 2}:\ e^{i\theta_2(t)}=e^{-i\frac{N_2(N_2-1)}{2\hbar}Ut},
$$

すると

$$
\theta=\Big(\frac{N_1(N_1-1)}{2}-\frac{N_2(N_2-1)}{2}\Big)Ut/\hbar\approx\frac U2t(N_1+N_2)(N_1-N_2)=\frac U2N\Delta N\,t/\hbar,
$$

$$
\frac{\mathrm d\theta}{\mathrm dt}=\frac{UN}{2\hbar}\Delta N\equiv\frac{E_c}{\hbar}\langle \Delta\hat N\rangle.
$$

> **【1⃝+2⃝】**
> 
> $$\frac{\mathrm d^2\theta}{\mathrm dt^2}=-\frac{E_cE_J}{\hbar^2}\sin\theta\qquad\leftarrow\ \text{単振り子と同じ形}$$
>

こうして $\theta$ & $\Delta N$ が結合（coupling）する。

### Coupling between $\theta$ & $\Delta N$，two modes

1.  $\Delta N$、$\theta$ が小さいとき $\frac{\mathrm d^2\theta}{\mathrm dt^2}\simeq-\frac{E_cE_J}{\hbar^2}\theta$：Josephson oscillation。 $\Delta N$ & $\theta$ は 0 のまわりで振動する。たとえ $\langle \Delta N\rangle_{t=0}=0$ でも、$\theta\neq0$ でありさえすれば振動が起こる $\Rightarrow$ 有限の電流（finite current）。

2.  $\langle \Delta N\rangle_{t=0}\gg E_J/E_c$：したがって $\theta\sim t\,\frac{E_c\langle \Delta N\rangle_0}{\hbar}$（Self trapping）となり、$\langle \Delta N\rangle$ は $\langle \Delta N\rangle_{t=0}$ の近くで振動する。

### General Form & Exact Solution for $U=0$

Fock state での General Form を用いる。$U=0$ のとき、模型は厳密に解ける（non-interacting な QP に帰着できる）：

$$
\begin{aligned}
H&=-J\big(a_1^\dagger a_2+a_2^\dagger a_1\big)=-\begin{pmatrix}a_1^\dagger & a_2^\dagger\end{pmatrix}\begin{pmatrix}0&J\\J&0\end{pmatrix}\begin{pmatrix}a_1\\a_2\end{pmatrix}\\
&=-\begin{pmatrix}a_1^\dagger & a_2^\dagger\end{pmatrix}\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}0&J\\J&0\end{pmatrix}\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}a_1\\a_2\end{pmatrix}\\
&=-\begin{pmatrix}\frac{a_1^\dagger+a_2^\dagger}{\sqrt2} & \frac{a_1^\dagger-a_2^\dagger}{\sqrt2}\end{pmatrix}\begin{pmatrix}J&0\\0&-J\end{pmatrix}\begin{pmatrix}\frac{a_1+a_2}{\sqrt2}\\ \frac{a_1-a_2}{\sqrt2}\end{pmatrix}
=\begin{pmatrix}\frac{a_1^\dagger+a_2^\dagger}{\sqrt2} & \frac{a_1^\dagger-a_2^\dagger}{\sqrt2}\end{pmatrix}\begin{pmatrix}-J&0\\0&J\end{pmatrix}\begin{pmatrix}\frac{a_1+a_2}{\sqrt2}\\ \frac{a_1-a_2}{\sqrt2}\end{pmatrix}.
\end{aligned}
$$

このとき基底状態は、すべてが $E_{\rm sing}=-J$ の状態に凝縮したものである。すなわち

$$
{}|\Psi\rangle=\frac{1}{\sqrt{N!}}\Big(\frac{a_1^\dagger+a_2^\dagger}{\sqrt2}\Big)^N|0\rangle .
$$

$U$ を加えると厳密には対角化できないが、$U/J>0$ のとき上の状態は Mean Field State である（ゆらぎを無視）。

$|\Psi\rangle=\frac{1}{\sqrt{N!}}\Big(\frac{a_1^\dagger+a_2^\dagger}{\sqrt2}\Big)^N|0\rangle$ と General Form $|\Psi\rangle=\sum_l\Psi_l\frac{a_1^{\dagger N_1}a_2^{\dagger N_2}}{\sqrt{N_1!}\sqrt{N_2!}}|0\rangle$ を比べるには、$U=0$ の厳密解を展開すればよい。

二項定理より

$$
\Psi_l=\sqrt{\frac{N!}{2^N\big(\frac N2+l\big)!\big(\frac N2-l\big)!}}\ \underset{\text{Stirling の公式}}{\simeq}\ \frac{e^{-l^2/N}}{(\pi N/2)^{1/4}}\qquad \sigma_{\Delta N}^2\propto N\ \ \text{（Gaussian Distribution）}.
$$

中心極限定理（central limit theorem）：$\langle (\Delta\hat N)^2\rangle\sim N$。

### $U\to+\infty$

Schrödinger 方程式：

$$
E\Psi_l=-J_{l+1}\Psi_{l+1}-J_l\Psi_{l-1}+Ul^2\Psi_l,\qquad J_l=J\sqrt{(N/2+l)(N/2-l+1)} .
$$

$U>0$ & $U\to+\infty$ の極限を考えると、このとき $l=0$ に局在する。$l\ll N$ のとき $J_l\approx\frac{JN}{2}$：

$$
E\Psi_l=-\frac{JN}{2}\Psi_{l+1}-\frac{JN}{2}\Psi_{l-1}+Ul^2\Psi_l
=-\frac{JN}{2}\Big[\underbrace{(\Psi_{l+1}-\Psi_l)-(\Psi_l-\Psi_{l-1})}_{\partial^2/\partial l^2}\Big]+\underbrace{(Ul^2-JN)}_{\propto l^2}\Psi_l
$$

harmonic trap の離散版である。したがって基底状態の $\Psi_l\sim l$ 分布はガウス型になる：

$$
\Psi_l=\frac{1}{(\pi\sigma_{\Delta N}^2/2)^{1/4}}e^{-l^2/\sigma_{\Delta N}^2},\qquad \sigma_{\Delta N}^2\propto\sqrt{\frac{JN}{U}} .
$$

これは $\sigma_{\Delta N}^2\propto N$（$U=0$）と対照的である。 $U\to+\infty$ のとき $\Psi_l$ は $\Psi_0$ に集中し、Fock state になる：**これは相互作用によるものであり、$U\to+\infty$ では粒子数ゆらぎ（particle \# fluctuation）が強く抑制される。**

$$
{}|\Psi\rangle_{U\to+\infty}=\frac{(a_1^\dagger)^{N/2}(a_2^\dagger)^{N/2}}{(N/2)!}|0\rangle\qquad\text{eigenstate of }\Delta\hat N .
$$

### Fragmentation

Interacting BEC の定義（Definition）から出発し、一粒子密度行列（single particle density matrix）を用いる：

#### 1⃝ $U=0$

$$
\rho=\big(\langle a_i^\dagger a_j\rangle\big)=\frac N2\begin{pmatrix}1&1\\1&1\end{pmatrix}\ \xrightarrow[\text{single particle mode へ}]{\text{Diagonalization}}\ N\begin{pmatrix}1&0\\0&0\end{pmatrix},
$$

MF の結論を用いる（$U>0$ のとき $|\Psi_{\rm MF}\rangle$ はすなわち $|\Psi\rangle_{U=0}$ だから）：

$$
\langle a_1^\dagger a_1\rangle=N\cos^2\frac\alpha2=\frac N2,\qquad \langle a_2^\dagger a_2\rangle=N\sin^2\frac\alpha2=\frac N2,\qquad \langle a_1^\dagger a_2\rangle=N\sin\frac\alpha2\cos\frac\alpha2e^{i\theta}=\frac N2 .
$$

#### 2⃝ $U>0$ General Solution

$$
{}|\Psi\rangle=\sum_l\Psi_l\frac{(a_1^\dagger)^{\frac N2+l}(a_2^\dagger)^{\frac N2-l}}{\sqrt{(\frac N2+l)!(\frac N2-l)!}}|0\rangle,\qquad \Psi_l\approx\frac{1}{(\pi\sigma_{\Delta N}^2/2)^{1/4}}e^{-l^2/\sigma_{\Delta N}^2},\quad \sigma_{\Delta N}^2\propto\sqrt{\frac{JN}{U}} .
$$

このとき $\langle a_1^\dagger a_1\rangle=\langle N_1\rangle=\frac N2=\langle N_2\rangle$，

$$
\langle a_1^\dagger a_2\rangle=\sum_l\sqrt{\underbrace{\Big(\frac N2-l\Big)}_{\text{由来：}a_2}\underbrace{\Big(\frac N2+l+1\Big)}_{\text{由来：}a_1^\dagger}}\,\Psi_{l+1}\Psi_l\approx\Big(\frac N2\Big)e^{-\frac{1}{2\sigma_{\Delta N}^2}} .
$$

したがって一粒子密度行列は

$$
\rho=\frac N2\begin{pmatrix}1 & e^{-\frac{1}{2\sigma_{\Delta N}^2}}\\ e^{-\frac{1}{2\sigma_{\Delta N}^2}} & 1\end{pmatrix},\qquad
\rho_{\rm diag}=\frac N2\begin{pmatrix}1+e^{-1/2\sigma_{\Delta N}^2} & 0\\ 0 & 1-e^{-1/2\sigma_{\Delta N}^2}\end{pmatrix}\quad\text{fragmentation が現れる}.
$$

$U\to+\infty$ のとき、equally fragmented となる（これには $U$ が十分大きいことが必要）。

さらに 2 粒子密度行列（2-particle density matrix）で BEC を定義する：

$$
{}|\Psi\rangle_{U\to+\infty}=\frac{1}{(N/2)!}\big(\underbrace{\hat a_1^\dagger\hat a_2^\dagger}_{\text{boson pair operator}}\big)^{N/2}|0\rangle
$$

**こうして、より高次の密度行列で定義された simple BEC となる。**

### Relation between phase & particle number

QFT では $\hat\theta$ と $\hat N$ は共役な演算子である。ここでは MF Method を用い（$U>0$ の場合を調べる）、基底状態 $\alpha=\frac\pi2$、$\theta=0$ のまわりで展開する：

$$
\mathcal E=\frac{JN}{2}\underbrace{\theta^2}_{\Delta\theta}+\frac{UN}{4}\underbrace{(\Delta\alpha)^2}_{\sim\Delta N/N}
$$

**harmonic trap 中の $\hat x$、$\hat p$ と同じ形であり、不確定性関係がある。**

$$
\sigma_\theta^2\propto\sqrt{UN/J}\qquad\text{とくに }\sqrt{UN/J}\gg2\pi\text{ のとき phase fluctuation は大きく、$\theta$ は $[0,2\pi]$ に一様分布するとみなせる}.
$$

このとき $U$ は比較的大きく、$\sigma_{\Delta N}^2\propto\sqrt{\frac{JN}{U}}$ で、粒子数ゆらぎ（particle num fluctuation）は抑制される。

$$
\int_{-\pi}^{\pi}\mathrm d\theta\,\frac{1}{\sqrt{2^NN!}}\big(a_1^\dagger e^{i\theta/2}+a_2^\dagger e^{-i\theta/2}\big)^N|0\rangle\ \propto\ \frac{a_1^{\dagger N/2}a_2^{\dagger N/2}}{(N/2)!}|0\rangle
$$

ある種の Uncertainty Relation が見てとれる：phase fluctuation によって Fock state へと移行する。

$$
\text{Uncertainty}:\quad \sigma_{\Delta\theta}^2\sigma_{\Delta N}^2\sim N .
$$

### Anderson：二つの BEC 系が同等であることから、コヒーレンスは生じるか？

Ans：アンサンブル平均（ensemble average）のもとでは生じない。初期状態は孤立（isolated）しており、$\sigma_{\Delta N}$ が小さいので $\sigma_{\Delta\theta}$ が大きく、位相コヒーレンスは抑制される（or well defined な位相をもたない）。

### Ensemble Average

孤立した（$U\to+\infty$，$J\to0$）二つの BEC を干渉させる。 $\Psi_1(\vec r)$、$\Psi_2(\vec r)$：Left & Right から時間発展してきた波動関数，

$$
\hat\Psi(\vec r)=\Psi_1(\vec r)a_1+\Psi_2(\vec r)a_2\qquad\text{（field operator）}.
$$

密度（Ensemble Average）：

$$
n(\vec r)=\langle \hat\Psi^\dagger(\vec r)\hat\Psi(\vec r)\rangle=\Big\langle\big(\Psi_1^*(\vec r)a_1^\dagger+\Psi_2^*(\vec r)a_2^\dagger\big)\big(\Psi_1(\vec r)a_1+\Psi_2(\vec r)a_2\big)\Big\rangle
$$

<strong>Fock state なので $\langle a_1^\dagger a_2\rangle=\langle a_2^\dagger a_1\rangle=0$，</strong>したがって

$$
n(\vec r)=\langle a_1^\dagger a_1\rangle|\Psi_1(\vec r)|^2+\langle a_2^\dagger a_2\rangle|\Psi_2(\vec r)|^2:\qquad\text{no interference!}
$$

### Quantum Measurement

しかし 1 回ごとの測定（Measurement）には干渉（interference）がある（多数回測定して平均する必要がある）。

1.  同種粒子 $\Rightarrow$ 原子が 1 個検出されたとき、それがどこから来たかは区別できない。測定後の状態（ランダムな相対位相 $\phi_1$ をもちうる）：

$$
{}|\Phi_1\rangle=\frac{\hat a_1e^{-i\phi_1/2}+\hat a_2e^{i\phi_1/2}}{\sqrt2}\Big|\frac N2,\frac N2\Big\rangle
$$

$$
=\frac{\sqrt N}{2}\Big(e^{-i\phi_1/2}\Big|\frac N2-1,\frac N2\Big\rangle+e^{i\phi_1/2}\Big|\frac N2,\frac N2-1\Big\rangle\Big).
$$

**最初は Fock state なので $\sigma_\phi$ が大きく、$\phi_1$ は $[0,2\pi]$ にランダムに分布しているとみなせるが、測定後に $\phi$ が確定する。**

2.  2 個目の粒子を検出（detect 2nd particle）：

$$
\begin{aligned}
{}      |\Phi_2\rangle&=\frac{a_1e^{-i\phi_2/2}+a_2e^{i\phi_2/2}}{\sqrt2}|\Phi_1\rangle\\
      &\propto\sqrt{\frac N2-1}\Big(e^{-i(\phi_1+\phi_2)/2}\Big|\frac N2-2,\frac N2\Big\rangle+e^{i(\phi_1+\phi_2)/2}\Big|\frac N2,\frac N2-2\Big\rangle\Big)\\
      &\quad+2\cos\frac{\phi_1-\phi_2}{2}\sqrt{\frac N2}\Big|\frac N2-1,\frac N2-1\Big\rangle,
      \end{aligned}
$$

$$
\langle \Phi_2|\Phi_2\rangle=N-2+2N\cos^2\frac{\phi_1-\phi_2}{2}:\qquad \phi_1=\phi_2\text{ 付近の確率が最大}.
$$

3.  さらに検出を重ねると $\cdots$ $\phi_1,\phi_2,\dots,\phi_N\to$ 同じ値に近づく。

したがって $N\to\infty$ のとき

$$
\Big|\frac N2,\frac N2\Big\rangle\ \to\ \Big(\frac{a_1^\dagger e^{i\phi/2}+a_2^\dagger e^{-i\phi/2}}{\sqrt2}\Big)^N|0\rangle
$$

任意の $\phi$ をもつ simple BEC に近づき、良好な位相コヒーレンスをもつ。 ただし $\phi$ はランダムに選ばれる（randomly picked）ので、多数回の測定では平均されて消える（average out）。

### The Hanbury-Brown–Twiss Effect

密度–密度相関（density-density correlation）が干渉を明らかにする。場の演算子（field operator）

$$
\hat\Psi(\vec r)=\Psi_1(\vec r)\hat a_1+\Psi_2(\vec r)\hat a_2,\qquad \hat\Psi^\dagger(\vec r)=\Psi_1^*(\vec r)\hat a_1^\dagger+\Psi_2^*(\vec r)\hat a_2^\dagger,
$$

$$
n(\vec r)=\langle \hat\Psi^\dagger(\vec r)\hat\Psi(\vec r)\rangle\ \overset{\langle a_1^\dagger a_2\rangle=0}{=\!=\!=}\ \big[\Psi_1^*(\vec r)\Psi_1(\vec r)\langle a_1^\dagger a_1\rangle+(1\to2)\big],
$$

$$
\begin{aligned}
&\langle \hat\Psi^\dagger(\vec r)\hat\Psi(\vec r)\hat\Psi^\dagger(\vec r')\hat\Psi(\vec r')\rangle\\
&=\Big\langle\big(\Psi_1^*(\vec r)\hat a_1^\dagger+\Psi_2^*(\vec r)\hat a_2^\dagger\big)\big(\Psi_1(\vec r)\hat a_1+\Psi_2(\vec r)\hat a_2\big)
\times\big(\Psi_1^*(\vec r')\hat a_1^\dagger+\Psi_2^*(\vec r')\hat a_2^\dagger\big)\big(\Psi_1(\vec r')\hat a_1+\Psi_2(\vec r')\hat a_2\big)\Big\rangle\\
&=n(\vec r)n(\vec r')+\underbrace{\Big(\langle \hat a_1^\dagger\hat a_1\rangle\langle \hat a_2^\dagger\hat a_2\rangle\Psi_1^*(\vec r)\Psi_2^*(\vec r')\Psi_2(\vec r)\Psi_1(\vec r')+\text{h.c.}\Big)}_{\text{干渉項}}
\end{aligned}
$$

$\langle a_1^\dagger a_2\rangle=\langle a_2^\dagger a_1\rangle=0$ を用いた。

。

；Single measurement；Ensemble measurement。

$\langle n(\mathbf r)\rangle$；Yes；No。

$\langle n(\mathbf r)n(\mathbf r')\rangle$；Yes；Yes。

。

### Symmetry Breaking

$$
\text{Symmetry Group of wave function}\ \subsetneq\ \text{Symmetry Group of Hamiltonian}\ \Rightarrow\ \text{{degeneracy}}
$$

一体問題では GS に縮退がないことを厳密に証明できるが、多体系では縮退はごくありふれている（common）。

### Landau’s theory of phase transition

異なる相 $\Leftrightarrow$ 異なる対称性の群（symmetric group）。

### Schrödinger Cat State & Spontaneous Symmetry Breaking

#### $U<0$ MF

GS が 2 つ存在する：$\alpha_0=\arcsin\big(\frac{2J}{|U|N}\big)$ & $\pi-\alpha_0$；$U\to-\infty$ は $a_1^{\dagger N}|0\rangle$、$a_2^{\dagger N}|0\rangle$ に対応する。 このときの波動関数 $a_i^{\dagger N}|0\rangle$ は明らかに symmetry breaking を起こしている（Hamiltonian は $\mathbb Z_2$ symmetry をもつが、波動関数はもたないから）。 しかし実際の Hamiltonian には縮退はない $\Rightarrow$ パラドックス。

#### $U<0$ General Form Solution

やはり Schrödinger 方程式を解く

$$
E\Psi_l=-J_{l+1}\Psi_{l+1}-J_l\Psi_{l-1}+Ul^2\Psi_l,
$$

解は $\Psi_l\propto e^{-(l-l_0/2)^2/2\sigma^2}+e^{-(l+l_0/2)^2/2\sigma^2}$ の形をとる：**double peak**。

![図 19](/posts/cold-atom-course-notes-1/fig_19.png)

$U\to-\infty$ のとき基底状態は $\Psi_+=\frac{1}{\sqrt2}\big(|N,0\rangle+|0,N\rangle\big)$（NOON state）であり、対応する 1-body density matrix は

$$
\rho=\frac N2\begin{pmatrix}1&0\\0&1\end{pmatrix}\qquad\text{fragmented}.
$$

しかし 2-body density matrix を考えると、$U>0$ の pair condensate とは異なり、pair condensate として表せないことがわかる。 **Macroscopically distinct state $\to$ Schrödinger Cat state。**

### Instability of Cat state

$$
{}|\Psi_-\rangle=\frac{1}{\sqrt2}\big(|N,0\rangle-|0,N\rangle\big)\ \text{と}\ |\Psi_+\rangle\ \text{はエネルギーが近い}.
$$

$$
\text{縮退摂動}\quad \begin{Bmatrix}|0,N\rangle\\ |N,0\rangle\end{Bmatrix}\ \overset{\text{coupling}}{\Longrightarrow}\ \begin{Bmatrix}|\Psi_-\rangle\\ |\Psi_+\rangle\end{Bmatrix},\qquad E_-\gtrsim E_+,\qquad \Delta E_\pm\propto e^{-N}.
$$

### Generalized Cat State

巨視的に異なる状態の重ね合わせ（macroscopically different d.o.f）。 物理系 $\to$ 局所性（locality）$\to$ 各項は微視的な数の自由度しか変えない（microscopical \# of d.o.f）。 したがって巨視的に異なる状態間の結合は非常に小さく、$\Delta E$ が非常に小さい $|G\rangle$ & $|E\rangle$ が存在する——**しかし $E$ のゆらぎがあると不安定である**。

### Another view：Stability of Symmetry Breaking states

![図 20](/posts/cold-atom-course-notes-1/fig_20.png)

*図中の表記：个不简并的基态 = 個の非縮退な基底状態、本征态为 = 固有状態は、应有 = …があるはず、的 = の、由于 = …のため、很弱， = 非常に弱く、十分稳定 = 非常に安定*

symmetry breaking は、大きな自由度をもつ多体系（many-body system with large d.o.f）に特有の効果である！

## Chap. 4　Vortex

## 4.1　Homotopy Group

$n$-th homotopy $\pi_n(\mathcal M)=\{f\mid f:S^n\to\mathcal M\}/\text{連続変形}$：

1.  $\pi_1(S^1)=\mathbb Z$：**巻き数**（winding number）；

2.  $\pi_1(S^2)$ は trivial；

3.  $\pi_2(S^2)=\mathbb Z$：**Chern 数**（Chern number）；

4.  $\pi_2(S^3)$ は trivial；

5.  $\pi_3(S^3)=\mathbb Z$，$\pi_3(SU(3))=\mathbb Z$；

6.  $\pi_3(S^2)=\mathbb Z$：Hopf number。

## 4.2　Vortex — Another kind of excitation in BEC

phonon 励起 $\to$ 位相／密度を局所的に変える；vortex $\to$ BEC の性質を大域的に変える。 トポロジーは次元と深く関係するので、トポロジーが現れるように 2D condensate を考える。

極座標での vortex の波動関数：

$$
\psi(\vec r)=\sqrt{n_0}\,\underbrace{e^{i\kappa\varphi}}_{\text{phase part}}\,\underbrace{f(r/\xi)}_{\text{density part}},\qquad \xi:\ \text{healing length},\quad U=\frac{\hbar^2}{2m\xi^2}.
$$

位相 $\theta=\kappa\varphi\Rightarrow\vec v=\frac{\hbar\nabla\theta}{m}=\frac{\hbar\kappa}{mr}\hat z\times\hat r$ は渦（vortex）としてふるまう； $\kappa\in\mathbb Z$ が波動関数の一価性を保証する。

## 4.3　$v\sim\frac1r$ velocity field

1.  $\nabla\times\vec v=\frac{2\pi\hbar\kappa}{m}\delta^{(2)}(\vec r)\hat z$（その回転（curl）は中心に特異性をもつ）： (i) $\kappa=0\Rightarrow$ phonon、発散なし；(ii) $\kappa\neq0\Rightarrow$ vortex（トポロジカル励起）。

2.  vortex のエネルギー $\mathcal E$ とエントロピー $S$ は系のサイズに対数的に依存する。サイズは $f(r/\xi)$ の性質で決まる。

## 4.4　Vortex Core

$$
\mathcal E=\langle \Psi |H|\Psi\rangle=\int\mathrm d^2r\Big\{\frac{\hbar^2n_0}{2m}\Big[-\frac fr\frac{\partial}{\partial r}\Big(r\frac{\partial f}{\partial r}\Big)+\frac{\kappa^2f^2}{r^2}\Big]+\frac U2n_0^2f^4-\underbrace{\mu n_0f^2}_{\text{化学ポテンシャルを導入}}\Big\}
$$

$\delta\mathcal E=0$，$\tilde r=r/\xi$

$$
\Rightarrow\quad -\frac{1}{\tilde r}\frac{\partial}{\partial\tilde r}\Big(\tilde r\frac{\partial f}{\partial\tilde r}\Big)+\frac{\kappa^2f}{\tilde r^2}+f^3=f .
$$

$$
\begin{cases} f\to1, & r/\xi\gg1\\ f\to0, & r/\xi\to0\end{cases}\qquad\text{したがって }\xi\text{ はおおよそ vortex core の領域を表す}.
$$

別の見方：$v(r)\sim\frac{\hbar\kappa}{mr}\sim\frac{\hbar}{mr}$，$c=v_c=\frac{\hbar}{m\xi}$ とすると、$r/\xi<1$ では $v>v_c$ となって凝縮が枯渇し（depleted）、$f\to0$；逆の場合は $f\to1$。

## 4.5　Topological Defect

写像：境界での位相 $S^1\cong[0,2\pi)\longrightarrow$ 境界 $\cong S^1$。これは $\pi_1(S^1)=\mathbb Z$ に対応し、winding number でトポロジカルに分類できる。 vortex core では $f\to0$ なので、well-defined な位相がない $\Rightarrow$ 特異点 $\Rightarrow$ **topological defect**。

## 4.6　KT-transition（Berezinskii–Kosterlitz–Thouless Transition）

$\kappa=1$（single vortex）を考え、$f(r/\xi)$ を $\theta(r-\xi)$ に簡単化し、さらに境界のある半径 $R$ の disk 領域を考える：

$$
\begin{array}{lll}
\text{energy} & E=\dfrac{\pi\hbar^2n_0}{m}\ln\Big(\dfrac R\xi\Big) & \propto\log R/\xi\\[8pt]
\text{entropy} & S=k_B\ln\Omega=k_B\ln\dfrac{R^2}{\xi^2} & \propto\log R/\xi
\end{array}
$$

$\Omega$ は、Disk の中に大きさ $(\pi\xi^2)$ の Vortex Core を置ける位置の数とみなせる（係数の違いを除いて）。

> **【Free energy】**
> 
> $$F=E-TS=k_BT\Big(n_0\frac{\pi\hbar^2}{mk_BT}-2\Big)\ln\frac R\xi=\frac12k_BT\big(n_0\lambda_T^2-4\big)\ln\frac R\xi,\qquad \lambda_T=\sqrt{2\pi\hbar^2/mk_BT}.$$
>

![図 21](/posts/cold-atom-course-notes-1/fig_21.png)

*図中の表記：低温 = 低温、高温 = 高温*

；<span style="color: annot">低温</span> $n_0\lambda_T^2>4$；<span style="color: alert">高温</span> $n_0\lambda_T^2<4$。

熱ゆらぎ（thermal fluctuation）；小；大。

vortex–anti-vortex confinement；強；弱 **(proliferation of vortices)**。

Quasi-long range order of phase coherence；$\checkmark$；$\times$。

SF；$\checkmark$；$\times$。

。

$\longrightarrow$ トポロジカル相転移（実際には topological defect-driven phase transition）。

## 4.7　Topological Phase Transition

1.  **Topological Defect-Driven Phase Transition**，e.g. KT transition。二つの相のトポロジカルな性質は同じであり、

![図 22](/posts/cold-atom-course-notes-1/fig_22.png)

*図中の表記：均为 = いずれも*

相転移は相関の性質によって決まる。

2.  **Topological Phase Transition**，e.g. QHE、QAHE $\cdots$ 二つの相のトポロジカル数（topological \#）が異なる。トポロジカルな性質が異なるからであり、それによって二つの相を区別する。

## 4.8　KT 転移の条件

1.  トポロジカルな条件。e.g. 2D を選ぶのは $\pi_1(S^1)$（**phase**、2D の境界）が nontrivial だからであり、3D なら $\pi_1(S^2)$ は trivial である。 e.g. XY Model の spin $\in U(1)$（KT 転移あり）；等方的 Heisenberg Model の spin $\in S^2$（KT 転移なし）。

2.  エネルギーの条件：$\mathcal E$ と $S\sim$ size の関係が同じであること。 e.g. $\pi_2(S^2)=\mathbb Z\Rightarrow$ **monopole** では $\mathcal E,S\sim$ size の関係が異なる $\to$ KT 転移は起こらない。

## 参考文献

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
