---
title: "🥲電磁気学ノート｜Helmholtzの定理、電磁現象の一般法則、特殊相対論、電磁波の伝播、電磁波の放射、静場と定常場の一般解法、リエナール＝ヴィーヒェルト・ポテンシャル、電磁質量と電磁減衰、電磁波の散乱、分散と吸収"
date: 2021-06-02T10:23:00+08:00
draft: false
math: true
tags: ["Electrodynamics", "Special Relativity", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 Helmholtzの定理、電磁現象の一般法則

また小テストがあるのに、まったく準備していない

<!--more-->

終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった終わった

**手書き原稿（PDF）：**[electrodyn_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/electrodyn/electrodyn_handwritten.pdf)

**LaTeX 組版版（PDF）：**[electrodyn_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/electrodyn/electrodyn_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/377216315>

---

**講義シラバス**

- 序：数学の準備

- 電磁現象の一般法則

- 静電場と定常電流の電磁場

- 電磁波の伝播

- 電磁波の放射

- 特殊相対論

- 荷電粒子と電磁場の相互作用

## 0.6　Helmholtz の定理

> **【Helmholtz の定理】**
>
> ある領域内のベクトル場は、その**発散**と**回転**、および領域の**境界条件**によって完全に決まる。

定義

$$
U(\vec r)\equiv\int d^3r'\,\frac{\nabla'\cdot\vec F(\vec r')}{4\pi|\vec r-\vec r'|},\qquad \vec W(\vec r)\equiv\int d^3r'\,\frac{\nabla'\times\vec F(\vec r')}{4\pi|\vec r-\vec r'|} .
$$

![図 56](/posts/electrodynamics-note/fig_56.png)

$\nabla'\cdot\vec F(\vec r')$ の部分は $\vec r$ に依存しない。

![図 57](/posts/electrodynamics-note/fig_57.png)

このうち最後の項は

![図 58](/posts/electrodynamics-note/fig_58.png)

Laplace の作用する対象を $\vec F(\vec r')$ から $\dfrac{1}{|\vec r-\vec r'|}$ に移すと：

$$
=-\int d^3r'\Big\{\nabla'\cdot\frac{\nabla'\vec F(\vec r')}{4\pi|\vec r-\vec r'|}-\nabla'\cdot\Big[\Big(\nabla'\frac{1}{4\pi|\vec r-\vec r'|}\Big)\vec F(\vec r')\Big]\Big\}+\vec F(\vec r) .
$$

こうして（発散に依存する項、回転に依存する項、境界条件に依存する項）が現れることがわかる

![図 59](/posts/electrodynamics-note/fig_59.png)

**議論**：非有界空間で、$\vec F(\vec r)$ が速く減衰して $\to0$ なら、境界項は 0 になる。したがって

$$
\vec F(\vec r)=-\nabla U(\vec r)+\nabla\times\vec W(\vec r)
$$

左辺は自由度 3；$-\nabla U$ は**縦場**（longitudinal field）で自由度 1；$\nabla\times\vec W$ は**横場**（transverse field）で、ゲージ対称性のため自由度は 2 しかない。

**縦場と横場は直交する！**

$$
\int d^3r\,(-1)(\nabla U)\cdot(\nabla\times\vec W)=-\int d^3r\,\nabla\cdot[U\,\nabla\times\vec W]=0
$$

**Fourier 変換**

$$
U(\vec r)=\int d^3k\,U_{\vec k}\,e^{i\vec k\cdot\vec r},\qquad \vec W(\vec r)=\int d^3k\,\vec W_{\vec k}\,e^{i\vec k\cdot\vec r}
$$

$$
\Rightarrow\quad \nabla U(\vec r)=i\int d^3k\,\vec k\,U_{\vec k}\,e^{i\vec k\cdot\vec r},\qquad \nabla\times\vec W(\vec r)=i\int d^3k\,\vec k\times\vec W_{\vec k}\,e^{i\vec k\cdot\vec r}
$$

$\vec k\times\vec W_{\vec k}$ には波数ベクトル方向の成分がないので、独立な成分は 2 つだけである。

一般に、

![図 60](/posts/electrodynamics-note/fig_60.png)

すなわち、場は発散・回転・境界条件によって決まる。

**Helmholtz の定理から見る Maxwell 方程式（静的な電場・磁場）**

非有界空間では

$$
\vec F(\vec r)=\frac{1}{4\pi}\int d^3r'\,\frac{\nabla'\cdot\vec F(\vec r')}{|\vec r-\vec r'|^3}(\vec r-\vec r') +\frac{1}{4\pi}\int d^3r'\,\frac{[\nabla'\times\vec F(\vec r')]\times(\vec r-\vec r')}{|\vec r-\vec r'|^3} .
$$

- $\nabla\times\vec E=0$ の静電場（$\nabla\cdot\vec E=\rho/\varepsilon_0$）に適用すると： $\displaystyle \vec E(\vec r)=\frac1{4\pi}\int d^3r'\,\frac{\rho(\vec r')/\varepsilon_0}{|\vec r-\vec r'|^3}(\vec r-\vec r')$；

- $\nabla\cdot\vec B=0$ の磁場に適用すると： $\displaystyle \vec B(\vec r)=\frac1{4\pi}\int d^3r'\,\frac{\mu_0\vec j(\vec r')\times(\vec r-\vec r')}{|\vec r-\vec r'|^3}$。

## Chap. 1　電磁現象の一般法則

### 1.1　電磁相互作用の源

静的な分布：点電荷 $\rho(\vec r)=q\,\delta(\vec r-\vec r_0)$。

動的な場合：体積電流密度 $\vec j=\rho\vec v$、複数種の電荷があるときは $\vec j=\sum_i\rho_i\vec v_i$； 面電流密度 $\vec i=\sigma\vec v$、複数種の電荷があるときは $\vec i=\sum_i\sigma_i\vec v_i$。

### 1.2.1　電磁相互作用の場

**場：相互作用を伝える担い手。**

![図 61](/posts/electrodynamics-note/fig_61.png)

このように導入した場には、力を受ける・運動するという概念がなく、あるのは源と場を受ける物体という概念だけである。 上の $\vec F_{11}=0$ は証明できる。

**Lorentz 力**：

$$
\vec F=\int d\tau\,\big[\rho(\vec r)\vec E(\vec r)+\vec j(\vec r)\times\vec B(\vec r)\big]=\int d\tau\,\rho(\vec r)\vec E(\vec r)+\int J\,d\vec l\times\vec B(\vec r)
$$

ここでの $\vec E$、$\vec B$ には、力を受ける物体自身が作る場 $\vec E_s$、$\vec B_s$ と外部の場 $\vec E_e$、$\vec B_e$ が含まれる。

$\vec E$ と $\vec B$ のある種の和が存在することがわかる：

$$
\vec E=k_1\int d\tau''\,\frac{\rho_2(\vec r'')}{R^3}\vec R,\qquad \vec B=k_2\int d\tau''\,\frac{\vec j_2(\vec r'')}{R^3}\times\vec R,\qquad \vec R=\vec r'-\vec r'' .
$$

$\vec E$ は**極性ベクトル**（polar vector）、$\vec B$ は**軸性ベクトル**（axial vector）であり、$\vec j\times\vec B$ はまた極性ベクトルである。

**Faraday の法則**：

$$
\varepsilon=-\frac{d\Phi}{dt},\qquad \varepsilon=\oint_S d\vec l\cdot\vec E,\qquad \Phi=\int_S d\vec S\cdot\vec B .
$$

もともと低周波の条件で成り立つ法則だが、のちに高周波でも成り立つことがわかった。

### 1.2.2　真空中の実験法則

**電荷保存則**：

$$
\oint_\tau d\vec S\cdot\vec j=-\frac{d}{dt}\int_\tau d\tau\,\rho
$$

**重ね合わせの原理**：$\vec f=\sum_i\vec f_i$。

**Coulomb の法則**：$q_2$ が $q_1$ に及ぼす力

$$
\vec f_{21}=k_1\frac{q_1q_2}{R^3}\vec R
$$

$\xrightarrow{\ \text{重ね合わせの原理}\ }$ 有限体積の帯電体どうしの相互作用。

**ビオ＝サバールの法則**：

$$
\begin{aligned} d\vec F_{21}&=k_2J_1\,d\vec l_1\times\Big(\frac{J_2\,d\vec l_2\times\vec R}{R^3}\Big) =\frac{k_2J_1J_2}{R^3}\big[(\vec R\cdot d\vec l_1)\,d\vec l_2-(d\vec l_1\cdot d\vec l_2)\vec R\big] \end{aligned}
$$

そして

$$
d\vec F_{12}=\frac{k_2J_1J_2}{R^3}\big[-(\vec R\cdot d\vec l_2)\,d\vec l_1+(d\vec l_1\cdot d\vec l_2)\vec R\big]
$$

$d\vec F_{21}\neq-d\vec F_{12}$、$\vec F_1+\vec F_2\neq0$ $\longrightarrow$ **運動量が保存しない**。

## 1.3　真空中の電磁相互作用の場の方程式

### 1.3.1　Maxwell 方程式の積分形

**電荷保存**：

$$
\oint_\tau d\vec S\cdot\vec j=-\int_\tau d\tau\,\frac{\partial\rho}{\partial t}
$$

**Coulomb**：

$$
\vec E=k_1\int d\tau'\,\frac{\rho(\vec r')}{R^3}\vec R=-k_1\int d\tau'\,\rho(\vec r')\nabla\frac1R =-\nabla_{\vec r}\Big[k_1\int d\tau'\,\rho(\vec r')\frac{1}{R(\vec r)}\Big]
$$

$\displaystyle\phi=k_1\int d\tau'\,\rho(\vec r')\frac1R$ とおくと、$\vec E=-\nabla\phi$ である。

循環を調べる：

$$
\oint_S d\vec l\cdot\vec E=\int_S d\vec S\cdot\nabla\times\vec E=-\int d\vec S\cdot[\nabla\times(\nabla\phi)]=0
$$

束（フラックス）：

![図 62](/posts/electrodynamics-note/fig_62.png)

ここで $4\pi k_1=1/\varepsilon_0$ を用いた。

**ビオ＝サバールの法則**：

![図 63](/posts/electrodynamics-note/fig_63.png)

$$
\vec A(\vec r)\equiv k_2\int J\,\frac{d\vec l'}{R}\ (+\nabla\chi)=k_2\int d\tau'\,\frac{\vec j(\vec r')}{R}+\nabla\chi ,
$$

すると $\vec B(\vec r)=\nabla\times\vec A(\vec r)$ である。

束を調べる：

$$
\oint_\tau d\vec S\cdot\vec B=\int_\tau d\tau\,\nabla\cdot(\nabla\times\vec A)=0
$$

循環：

![図 64](/posts/electrodynamics-note/fig_64.png)

ただし（$R=|\vec r-\vec r'|$）

![図 65](/posts/electrodynamics-note/fig_65.png)

無限遠では $\vec j$ は 0；静的な場合 $\partial\rho/\partial t=0\to\nabla\cdot\vec j=0$。

したがって

![図 66](/posts/electrodynamics-note/fig_66.png)

$J$ は電流の強さである。

**Faraday**：

$$
\oint d\vec l\cdot\vec E=-\int_S d\vec S\cdot\frac{\partial\vec B}{\partial t}
$$

Coulomb の法則の拡張（静的な場合）

### 1.3.2　Maxwell 方程式の微分形

**電荷保存**：

![図 67](/posts/electrodynamics-note/fig_67.png)

![図 68](/posts/electrodynamics-note/fig_68.png)

*図中の表記：电场通量 = 電場の束、磁场通量 = 磁場の束、电场环量 = 電場の循環、磁场环量 = 磁場の循環*

$$
\vec F=\int_\tau d\tau\,\big[\rho(\vec r)\vec E(\vec r)+\vec j\times\vec B(\vec r)\big]\ \to\ \int_\tau d\tau\,(\vec f-\rho\vec E-\vec j\times\vec B)
$$

**Lorentz 力**：$\vec f=\rho\vec E+\vec j\times\vec B$ は独立！上の 4 式と電荷保存は独立ではない $\to$ さらに議論する。

$$
\frac{\partial\rho}{\partial t}+\nabla\cdot\vec j=0,\qquad \nabla\cdot\vec E=\frac{1}{\varepsilon_0}\rho,\qquad \nabla\times\vec B=\mu_0\vec j
$$

$$
\Downarrow
$$

![図 69](/posts/electrodynamics-note/fig_69.png)

電荷保存と矛盾することがわかる。

$\nabla\times\vec B=\mu_0\vec j$ は**定常電流**に対してしか成り立たないので、次のように書く

$$
\nabla\times\vec B=\mu_0\vec j+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}\qquad(\text{{変位電流}（displacement current）項})
$$

すると $\dfrac{\partial\rho}{\partial t}+\nabla\cdot\vec j=0$ が得られる：Maxwell の 4 つの方程式にはすでに電荷保存が含まれている。したがって

> **【真空中の Maxwell 方程式】**
> 
> $$\begin{cases} \nabla\cdot\vec E=\rho/\varepsilon_0\\[2pt] \nabla\times\vec E=-\dfrac{\partial\vec B}{\partial t} \end{cases}\xrightarrow{\ \text{Helmholtz}\ }\vec E\ \text{場},\qquad \begin{cases} \nabla\cdot\vec B=0\\[2pt] \nabla\times\vec B=\mu_0\vec j+\mu_0\varepsilon_0\dfrac{\partial\vec E}{\partial t} \end{cases}\xrightarrow{\ \text{Helmholtz}\ }\vec B\ \text{場}$$
>

**Q：Maxwell 方程式は過剰決定（overdetermined）ではないか？** 変数 6 に対して方程式 8。

![図 70](/posts/electrodynamics-note/fig_70.png)

要点は、回転の独立成分が 2 つしかないことである。

Helmholtz の縦場・横場分解から見ると（縦場は $\nabla\times=0$、横場は $\nabla\cdot=0$）：

$$
\vec E=\vec E_L+\vec E_T,\qquad \vec B=\vec B_L+\vec B_T
$$

![図 71](/posts/electrodynamics-note/fig_71.png)

$\vec B_L$ は $\nabla\cdot\vec B_L=0$、$\nabla\times\vec B_L=0$ を満たす：縦場は自明である。

**磁気単極子 $\rho_m$ を加えると**、方程式はより対称になる：

![図 72](/posts/electrodynamics-note/fig_72.png)

**電磁双対性**（electric–magnetic duality）：

![図 73](/posts/electrodynamics-note/fig_73.png)

下の方程式は形を変えない。

![図 74](/posts/electrodynamics-note/fig_74.png)

**より一般的な電磁双対性**：

![図 75](/posts/electrodynamics-note/fig_75.png)

方程式は因子 $e^{i\theta}$ を掛けても不変；$\theta=-\dfrac{\pi}{2}$ が上の電磁双対性である。

![図 1](/posts/electrodynamics-note/fig_1.png)

*図中の表記：积分方程：需积分域 = 積分形の方程式：積分領域が必要、微分方程：要求可微 = 微分形の方程式：微分可能性が必要*

## 1.4　媒質中の電磁相互作用の場の方程式

### 1.4.1　物質の電磁的性質

巨視的な物質は原子からなり、原子内では電磁相互作用が支配的である $\ \Downarrow\;$ 大部分の原子に共通する電磁的振る舞いを論じる $\longrightarrow$ 巨視的効果。

**電荷の観点**：

![図 2](/posts/electrodynamics-note/fig_2.png)

*図中の表記：非极性 = 無極性、极性 = 有極性*

共通点：巨視的な双極子モーメントが現れる。

> **【分極（polarization）】**
> 
> $$\vec P=\lim_{\Delta\tau\to0}\frac{\sum\vec p}{\Delta\tau}=n_p\vec p,\qquad \vec P=\vec P(\vec E,\vec B)\quad\text{物質の電磁的性質を表す式}$$
>

**電流の観点**：巨視的な磁気モーメントが形成される。

> **【磁化（magnetization）】**
> 
> $$\vec M=\lim_{\Delta\tau\to0}\frac{\sum\vec m}{\Delta\tau}=n_m\vec m,\qquad \vec M=\vec M(\vec E,\vec B)\quad\text{物質の電磁的性質を表す式}$$
>

### 1.4.2　分極電荷と磁化電荷

**分極電荷と磁化電流（非導体）**：これらの余分な電荷 $\rho'$ と電流 $\vec j'$ を Maxwell 方程式に取り入れる； $\rho_f$ と $\vec j_c$ は自由電荷と伝導電流である。

**Q**：$\vec P$ が作る $\rho'$ はいくらか？$\vec P$、$\vec M$ が作る $\vec j'$ はいくらか？

電気双極子 $\displaystyle\phi=\frac{1}{4\pi\varepsilon_0}\frac{\vec r\cdot\vec p}{r^3}+\phi_0$、 磁気双極子 $\displaystyle\vec A=\frac{\mu_0}{4\pi}\frac{\vec m\times\vec r}{r^3}+\vec A_0$。

一般には（$\vec R=\vec r-\vec r'$）：

$$
\phi(\vec r)=\int d\tau'\,\frac{k_1\rho'(\vec r')}{R}+\int dS'\,\frac{k_1\sigma'(\vec r')}{R}
$$

双極子モーメントによる記述：

$$
\phi(\vec r)=\int\frac{k_1\vec R\cdot\vec P(\vec r')\,d\tau'}{R^3}+\phi_0
$$

両者は等価である $\longrightarrow$

![図 76](/posts/electrodynamics-note/fig_76.png)

比較すると

$$
\rho'(\vec r)=-\nabla\cdot\vec P(\vec r),\qquad \sigma'(\vec r)=\hat n\cdot\vec P(\vec r) .
$$

**磁化電流**：$\vec j'=\vec j_1+\vec j_2$、$\vec j_1$ は $\vec P\sim t$ に関係する：

$$
\frac{\partial\rho'}{\partial t}+\nabla\cdot\vec j_1=0\ \longrightarrow\ \vec j_1=\frac{\partial\vec P}{\partial t}
$$

一般に

$$
\vec A(\vec r)=\int d\tau'\,\frac{k_2\vec j_2(\vec r')}{R}+\int dS'\,\frac{k_2\,\vec i'(\vec r')}{R}
$$

双極子

![図 77](/posts/electrodynamics-note/fig_77.png)

すると

$$
\vec j_2(\vec r)=\nabla\times\vec M(\vec r),\qquad \vec i'(\vec r)=\vec M(\vec r)\times\hat n .
$$

### 1.4.3　物質中の電磁場の方程式

媒質の $\rho'$、$\vec j'$ の寄与を加える：

![図 78](/posts/electrodynamics-note/fig_78.png)

$$
\rho'=-\nabla\cdot\vec P,\qquad \vec j'=\nabla\times\vec M+\frac{\partial\vec P}{\partial t}
$$

次のようにおく

$$
\vec D=\varepsilon_0\vec E+\vec P,\qquad \vec H=\frac{1}{\mu_0}\vec B-\vec M ,
$$

すると

> **【媒質中の Maxwell 方程式】**
> 
> $$\nabla\cdot\vec D=\rho_f,\qquad \nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\times\vec H=\vec j_c+\frac{\partial\vec D}{\partial t},\qquad \nabla\cdot\vec B=0$$
>

成分は 12 個あり、方程式が足りない。

**誘電体**：実験から

$$
\vec P=\chi_e\varepsilon_0\vec E,\qquad \vec D=\varepsilon_0(1+\chi_e)\vec E=\varepsilon_0\varepsilon_r\vec E=\varepsilon\vec E .
$$

線形 / 非線形。

**導体**：

$$
J=\frac{\Delta\varphi}{R},\qquad R=\lambda\frac{l}{S},\qquad \vec j=\frac{J}{S}=\gamma\vec E
$$

$\vec E$ は電流を生じさせる電場；磁場によって駆動される電流もある。

**磁性体**：

$$
\vec M=\chi_m\vec H,\qquad \vec B=\mu_0(1+\chi_m)\vec H=\mu_0\mu_r\vec H=\mu\vec H .
$$

電場による磁化や、磁場による分極もある。

**屈折率**：$n(\omega)=\sqrt{\varepsilon(\omega)\mu(\omega)}$。

## 1.5　電磁場の境界値関係

積分形の方程式の、境界における特殊な形。

![図 3](/posts/electrodynamics-note/fig_3.png)

![図 79](/posts/electrodynamics-note/fig_79.png)

## 1.6　電磁相互作用のエネルギー・運動量の転化と保存

### 1.6.1　場と電荷系のエネルギー転化・保存則の一般形

- 場のエネルギー密度 $w(\vec r,t)$；

- 運動量密度 $\vec g(\vec r,t)$；

- エネルギー流密度 $\vec S(\vec r,t)$；

- 運動量流密度 $\overleftrightarrow{\mathcal T}(\vec r,t)$、2 階のテンソル：$d\vec S\cdot\overleftrightarrow{\mathcal T}=\vec g$

**エネルギーの転化と保存則**：

$$
-\oint_V d\vec\sigma\cdot\vec S=\int_V dV\,\vec f\cdot\vec v+\frac{d}{dt}\int_V dV\,w
$$

$\vec f$ は Lorentz 力、$\vec f\cdot\vec v$ は電磁力のする仕事である。

$$
-\nabla\cdot\vec S=\vec f\cdot\vec v+\frac{\partial w}{\partial t}
$$

左辺：内部へのエネルギー流；右辺第 1 項：力学的エネルギーへの転化；右辺第 2 項：電磁エネルギーへの転化。

**運動量**：

$$
-\oint_V d\vec\sigma\cdot\overleftrightarrow{\mathcal T}=\int_V dV\,\vec f+\frac{d}{dt}\int_V dV\,\vec g,\qquad -\nabla\cdot\overleftrightarrow{\mathcal T}=\vec f+\frac{\partial\vec g}{\partial t}
$$

### 1.6.2　Maxwell 方程式からのエネルギー保存の導出

$$
\vec f\cdot\vec v=(\rho_f\vec E+\rho_f\vec v\times\vec B)\cdot\vec v=\rho_f\vec v\cdot\vec E=\vec j_c\cdot\vec E
$$

これを発散の項にまとめると $\nabla\cdot(\cdots)+\dfrac{\partial}{\partial t}(\cdots)=0$ の形になり、$\vec S$、$w$ の表式が得られる。

![図 80](/posts/electrodynamics-note/fig_80.png)

すると

$$
\vec S=\vec E\times\vec H,\qquad \frac{\partial w}{\partial t}=\vec E\cdot\frac{\partial\vec D}{\partial t}+\vec H\cdot\frac{\partial\vec B}{\partial t} .
$$

線形媒質では

$$
\frac{\partial w}{\partial t}=\varepsilon\vec E\cdot\frac{\partial\vec E}{\partial t}+\frac1\mu\vec B\cdot\frac{\partial\vec B}{\partial t}=\frac{\partial}{\partial t}\Big(\frac12(\vec E\cdot\vec D+\vec H\cdot\vec B)\Big) ,
$$

このとき

> **【エネルギー密度とエネルギー流密度】**
> 
> $$w=\frac12(\vec E\cdot\vec D+\vec H\cdot\vec B)\quad(\text{場はエネルギーをもつ}),\qquad \vec S=\vec E\times\vec H$$
>

真空中のものと媒質中のもの：

![図 81](/posts/electrodynamics-note/fig_81.png)

*図中の表記：介质束缚 = 媒質中の束縛、束 = 束縛*

**束縛電荷の受ける力を考えると**：

![図 82](/posts/electrodynamics-note/fig_82.png)

*図中の表記：全 = 全、束缚电荷受力 = 束縛電荷の受ける力*

それぞれ導出すると

$$
\vec f\cdot\vec v=-\nabla\cdot\vec S-\frac{\partial w}{\partial t},\qquad \vec f_{\text{束縛}}\cdot\vec v=\nabla\cdot\vec S_{\text{束縛}}+\frac{\partial w_{\text{束縛}}}{\partial t}
$$

束縛電荷にする仕事 = 媒質に正味で蓄えられるエネルギー。したがって

$$
\vec f_{\text{全}}\cdot\vec v=-\nabla\cdot\vec S_0-\frac{\partial w_0}{\partial t} .
$$

### 1.6.3　Maxwell 方程式からの運動量保存の導出

すべて $\vec E$、$\vec B$、$\vec D$、$\vec H$ で表す：

![図 83](/posts/electrodynamics-note/fig_83.png)

項を補う：$(\nabla\cdot\vec B)=0$、$\vec E\times\dfrac{\partial\vec B}{\partial t}+\vec E\times(\nabla\times\vec E)=0$。

![図 84](/posts/electrodynamics-note/fig_84.png)

$\vec f=-\nabla\cdot\overleftrightarrow{\mathcal T}-\dfrac{\partial\vec g}{\partial t}$ と比較して、

> **【運動量流密度と運動量密度】**
> 
> $$\overleftrightarrow{\mathcal T}=-\varepsilon_0\vec E\vec E+\frac12\varepsilon_0E^2\overleftrightarrow{I}-\frac{\vec B\vec B}{\mu_0}+\frac1{2\mu_0}B^2\overleftrightarrow{I},\qquad \vec g=\varepsilon_0\vec E\times\vec B$$
>

2 つの帯電体の間では、運動量は一般に保存しない（場の運動量を考える必要がある）。

### 1.6.3　電磁エネルギーの保存

**導線を流れる電流**：

![図 4](/posts/electrodynamics-note/fig_4.png)

$$
\vec E=E_t\hat n_z+E_n\hat n_r,\qquad \varepsilon_0E_n=\sigma
$$

$E_n\hat n_r$ は導体表面の正味の電荷に由来する；$E_t$ は導体内の $z$ 方向の電場である。

$$
\vec H=\frac{J}{2\pi a}\hat n_\phi
$$

$$
\vec S=\vec E\times\vec H=\frac{J}{2\pi a}(-E_t\hat n_r+E_n\hat n_z)=\frac{J}{2\pi a}\Big(-E_t\hat n_r+\frac{\sigma}{\varepsilon_0}\hat n_z\Big)
$$

![図 5](/posts/electrodynamics-note/fig_5.png)

$z$ 方向のエネルギー流は導体に出入りできない；$r$ 方向に導体へ入るエネルギー流は $\dfrac{JE_t}{2\pi a}$ で決まり、これがすなわちジュール熱である。

電池の場合：側面から外向きにエネルギー流がある。

**したがって、エネルギーが電子の運動エネルギーによって運ばれるとする考えは誤りである。**

### 1.6.4　テンソル力　輻射圧

体積 $V$ の領域を選ぶ：

$$
-\oint_V d\vec\sigma\cdot\overleftrightarrow{\mathcal T}=\int_V dV\,\vec f+\frac{d}{dt}\int_V dV\,\vec g,\qquad \int_V dV\,\vec f=\frac{d\vec P_m}{dt}\ (\text{力学的運動量}),\quad \int_V dV\,\vec g=\vec P_e\ (\text{電磁運動量})
$$

すると

$$
\frac{d}{dt}\big[\vec P_m+\vec P_e\big]=-\oint_V d\vec\sigma\cdot\overleftrightarrow{\mathcal T}
$$

（表面に働く力の総和）

$-\overleftrightarrow{\mathcal T}$ は $V$ の単位表面が外部から受ける力を表す：

$$
\vec f_{\text{表面}}=-\hat n\cdot\overleftrightarrow{\mathcal T}=\varepsilon_0\Big(\hat n\cdot\vec E\vec E-\frac12E^2\hat n\Big)+\frac1{\mu_0}\Big(\hat n\cdot\vec B\vec B-\frac12B^2\hat n\Big)
$$

$\vec E$ と $\hat n$ の張る平面内で見ると：

![図 6](/posts/electrodynamics-note/fig_6.png)

![図 85](/posts/electrodynamics-note/fig_85.png)

*図中の表記：表面 = 表面*

$$
\vec f_E=\frac12\varepsilon_0E^2(\hat n\cos2\theta_E+\vec e_E\sin2\theta_E),\qquad \vec f_B=\frac1{2\mu_0}B^2(\hat n\cos2\theta_B+\vec e_B\sin2\theta_B)
$$

**Faraday**：電気力線・磁力線はゴムひものような張力の向きをもつ。

「流管」を考える：

![図 7](/posts/electrodynamics-note/fig_7.png)

*図中の表記：侧面 = 側面*

電磁場が物質の表面に現れるとき、$\theta$ が定まっていなければ：

$$
\overline{\cos2\theta}=\frac{\int d\Omega\,\cos2\theta}{\int d\Omega}=-\frac13,\qquad \overline{\sin2\theta}=0
$$

したがって

$$
\overline{\vec f}=-\frac{\hat n}{3}\Big(\frac12\varepsilon_0E^2+\frac1{2\mu_0}B^2\Big)=-\frac{\hat n}{3}\,w\qquad\text{圧力}
$$

太陽：輻射圧と重力が釣り合う。

### 1.6.5　角運動量保存　磁気単極子　電荷の量子化

$$
\vec L_{\text{場}}=\int dV\,\vec r\times\vec g=\mu_0\varepsilon_0\int dV\,\vec r\times(\vec E\times\vec H)
$$

$\vec r$、$\vec r'$ にそれぞれ電荷、磁荷があるとし、$\hat n\equiv\dfrac{\vec r}{r}$、$\hat n'\equiv\dfrac{\vec r'}{r'}$ とおく。

磁荷については $\displaystyle\vec H=\frac{g}{4\pi\mu_0}\frac{\vec r}{r^3}=\frac{g}{4\pi\mu_0}\frac{\hat n}{r^2}$； 電荷については $\displaystyle\vec E=\frac{e}{4\pi\varepsilon_0}\frac{\hat n'}{r'^2}$。

系の角運動量

![図 86](/posts/electrodynamics-note/fig_86.png)

*図中の表記：场的角动量） = 場の角運動量）*

ここで境界を $\to\infty$ とすると第 1 項は $\sim\int d\Omega\,\hat n=0$；第 2 項は $\sim\int dV\,\dfrac{e}{\varepsilon_0}\delta(\vec r-\vec R)\hat n$、$\vec R=\vec r'-\vec r$ である。（量子化？）

$$
\vec F=e\vec v\times\vec B=e\Big(\frac{d\vec R}{dt}\Big)\times\mu_0\vec H=\frac{eg}{4\pi}\frac{(d\vec R/dt)\times\vec R}{R^3}
$$

![図 87](/posts/electrodynamics-note/fig_87.png)

*図中の表記：机械 = 力学的*

したがって $\Delta(\vec L_{\text{機械}}+\vec L_{\text{場}})=0$：**角運動量は保存する**。

---

## Part.2　特殊相対論

期末試験が始まってしまったけど、今から勉強して間に合うのだろうか？

## Chap. 5　特殊相対論

### 5.1　基礎

**5.1.1　成り立ち**

特殊相対論（SR）は電磁力学から生まれたものであり、電磁波の伝播に関する知識が必要である。

**5.1.2　相対性原理**

異なる慣性系で物理法則は同じ：速度は相対的、加速度は絶対的である。

ガリレイ、Newton：力学の法則はすべての慣性系で成り立つ。

Q：Maxwell 方程式はどの系で成り立つのか？従来の相対性原理は Maxwell 方程式には成り立たないので、「エーテル」が仮想された。

**5.1.3　実験的基礎**

- エーテルに対する速さの測定：マイケルソン＝モーリーの実験 $\to$ エーテルは存在しない；

- 連星の観測：光速が光源に依存することを否定。

### 5.2　相対論の基本原理　Lorentz 変換

**5.2.1　基本原理**

> **【特殊相対論の基本原理】**
>
> **相対性原理**：すべての慣性系は等価である。
>
> **光速不変の原理**：真空中を伝わる電磁波の速さは $c$ である。

光速不変の原理 $\Downarrow$ 時間 $t$ を定義するのに用いる；片道の光速は検証できない；超光速の物質は存在しない。

**5.2.2　ガリレイ変換**

仮定：

1.  時空は一様 $\longrightarrow$ $\begin{cases}x'=\alpha x+\beta t\\ t'=\gamma x+\delta t\end{cases}$

2.  運動の相対性：

    - $S$ から見ると $S'$ は速度 $V$ をもつ：$dx'=0$、$\dfrac{dx}{dt}=-\dfrac{\beta}{\alpha}=V$；

    - $S'$ から見ると $S$ は速度 $-V$ をもつ：$dx=0$、$\dfrac{dx'}{dt'}=\dfrac{\beta}{\delta}=-V$；

    したがって $x'=\alpha(x-Vt)$、$t'=\gamma x+\alpha t$。

3.  時間は絶対：$t=t'$ $\to$ $\delta=1$、$x'=x-Vt$、$t'=t$。

**5.2.3　Lorentz 変換**

時空の一様性と運動の相対性の仮定はそのままにして：

$$
x'=\alpha(x-Vt),\qquad t'=\gamma x+\alpha t .
$$

絶対時間を改め、$t=t'=0$ に原点から球面電磁波が出るとすると、

$$
\begin{cases} x^2+y^2+z^2-c^2t^2=0\\ x'^2+y'^2+z'^2-c^2t'^2=0\end{cases}\quad\text{（すべての光波の到達事象が満たす）} \qquad\text{代入}\quad \begin{cases}x'=\alpha(x-Vt)\\ t'=\gamma x+\alpha t\end{cases}
$$

が得られ

$$
\begin{cases} x^2+y^2+z^2-c^2t^2=0\\ \alpha^2(x-Vt)^2+y^2+z^2-c^2(\gamma x+\alpha t)^2=0\end{cases}
$$

したがって

$$
(\alpha^2-1-c^2\gamma^2)x^2-2\alpha^2Vxt-(\alpha^2-1)c^2t^2-2c^2\alpha\gamma xt+\alpha^2V^2t^2=0
$$

したがって

![図 88](/posts/electrodynamics-note/fig_88.png)

*図中の表記：解得 = 解くと*

こうして次が得られる

> **【Lorentz 変換】**
> 
> $$x'=\frac{x-Vt}{\sqrt{1-V^2/c^2}},\qquad t'=\frac{t-\frac{V}{c^2}x}{\sqrt{1-V^2/c^2}}$$
>

拡張：

![図 89](/posts/electrodynamics-note/fig_89.png)

さらに

$$
\begin{cases} \vec r'=\vec r-\vec Vt+\Big(\dfrac{1}{\sqrt{1-V^2/c^2}}-1\Big)(\vec r-\vec Vt)\cdot\dfrac{\vec V\vec V}{VV}\\[12pt] t'=\dfrac{t-\frac{\vec r\cdot\vec V}{c^2}}{\sqrt{1-V^2/c^2}} \end{cases}
$$

**速度の変換を調べる**：$\vec u=\dfrac{d\vec r}{dt}$、

![図 90](/posts/electrodynamics-note/fig_90.png)

さらに

> **【相対論的速度の合成則】**
> 
> $$\vec u'=\frac{1}{1-\frac{\vec V\cdot\vec u}{c^2}}\Big(\sqrt{1-\frac{V^2}{c^2}}\,(\vec u-\vec V)+\Big(1-\sqrt{1-\frac{V^2}{c^2}}\Big)(\vec u-\vec V)\cdot\frac{\vec V\vec V}{VV}\Big)$$
>

### 5.3　相対論的時空論

**同時性　運動する時計と物差し**

同時性の相対性：

$$
\Delta t'=\frac{\Delta t-\frac{V}{c^2}\Delta x}{\sqrt{1-V^2/c^2}}
$$

- $\Delta x'\to0$：$\Delta t=\dfrac{\Delta t'}{\sqrt{1-V^2/c^2}}$、動く時計は遅れる；

- $\Delta t\to0$：$\Delta x'=\dfrac{\Delta x}{\sqrt{1-V^2/c^2}}$、動く物差しは縮む。運動学のみに関わる。

**時間についての注釈**

- Newton：絶対時間、それ自身で一様に流れる；

- Lorentz：「純形式的」な新しい局所時間；

- Poincaré：局所時間を、エーテルに対して運動する系における静止した時計の読みと解釈した；

- Einstein：絶対時間は存在せず、局所時間がそのまま慣性系の物理的な時間である。

**間隔の不変性**（座標系によらない絶対的な基準を探す）：

> **【間隔】**
> 
> $$\Delta s^2\equiv c^2(t_1-t_2)^2-(x_1-x_2)^2-(y_1-y_2)^2-(z_1-z_2)^2\qquad\text{Lorentz 変換のもとで不変}$$
>

無限小の間隔については（$\vec v=d\vec r/dt$）

$$
ds^2=c^2dt^2-d\vec r\cdot d\vec r=c^2dt^2\Big(1-\frac{v^2}{c^2}\Big)=c^2d\tau^2=-dl_0^2 .
$$

- $ds^2>0$ のとき：$d\tau\equiv\frac1c\sqrt{ds^2}$ は時計の固有時間であり、間隔から導かれる時間の次元をもつ不変量である；

- $ds^2<0$ のとき：$dl_0\equiv\sqrt{-ds^2}$ は物差しの固有長さであり、間隔から導かれる長さの次元をもつ不変量である。

**2 つの事象の関係の分類**：$\Delta s^2>0$ 時間的；$\Delta s^2<0$ 空間的；$\Delta s^2=0$ 光的。

**時間的間隔**

- 信号速度 $v=\sqrt{\dfrac{\Delta x^2}{\Delta t^2}+\dfrac{\Delta y^2}{\Delta t^2}+\dfrac{\Delta z^2}{\Delta t^2}}$、$0<\Delta s^2=(c^2-v^2)\Delta t^2$ より $v< c$。 したがって 2 つの事象は光信号で結ぶことができる。結ぶのに必要な信号速度が $< c$ だからである。

- 時間の順序：

$$
\Delta t'=\frac{\Delta t-\frac{V}{c^2}\Delta x}{\sqrt{1-\frac{V^2}{c^2}}}=\frac{\Delta t}{\sqrt{1-\frac{V^2}{c^2}}}\Big[1-\frac{Vv}{c^2}\Big]
$$

$v< c$ なので、$\Delta t'$ と $\Delta t$ は同符号：事象の順序は変わらない。

- 空間の順序：$\Delta y=\Delta z=0$、

$$
\Delta x'=\frac{\Delta x-V\Delta t}{\sqrt{1-V^2/c^2}}=\Delta x\,\frac{1-\frac{V}{v}}{\sqrt{1-\frac{V^2}{c^2}}}
$$

空間の順序は定まらず、2 つの事象が同じ場所で起こるような系が存在する。

**空間的間隔**

- 信号速度 $v>c$；

- 時間の順序：$\Delta t'$ と $\Delta t$ の符号は定まらず、同時に起こるような系が存在する；

- 空間の順序：$\Delta x'$ と $\Delta x$ は同符号。

**光的間隔**

- 信号速度 $v=c$；

- 時間の順序：$\Delta t'$ と $\Delta t$ は同符号、$V\to c$ のとき $\Delta t'\to0$；

- 空間の順序：$\Delta x'$ と $\Delta x$ は同符号、$V\to c$ のとき $\Delta x'\to0$。

古典力学では $c\to\infty$ とするので、このときは時間的な事象しかない。

$(x,y,z,t)$ を座標とし、$\Delta s^2$ が不変 $\longrightarrow$ **Minkowski 空間**（Minkowski space）。

![図 8](/posts/electrodynamics-note/fig_8.png)

*図中の表記：类时 = 時間的、类光 = 光的、类空 = 空間的、有因果性：类时 = 因果性あり：時間的、无因果性：类空 = 因果性なし：空間的、所有信号速度 = すべての信号の速度、无超距作用 = 遠隔作用なし*

### 5.4　相対論的理論の共変性

**4 次元時空の座標変換**

一般の Lorentz 変換には独立な自由度が 6 つある：相対運動が 3 つ、座標軸どうしの相対回転が 3 つ。

$$
x'_\mu=a_{\mu\nu}x_\nu
$$

間隔が不変なので

$$
x'_\mu x'_\mu=a_{\mu\nu}x_\nu a_{\mu\lambda}x_\lambda=a_{\mu\nu}a_{\mu\lambda}x_\nu x_\lambda=x_\nu x_\nu ,
$$

すると $a_{\mu\nu}a_{\mu\lambda}=\delta_{\nu\lambda}$ となり、10 個の拘束式が得られる；$16-10=6$ $\to$ $a_{\mu\nu}$ の自由度。

逆変換も導ける：

$$
x_\mu=\delta_{\mu\nu}x_\nu=a_{\lambda\mu}a_{\lambda\nu}x_\nu=a_{\lambda\mu}x'_\lambda .
$$

$$
X'=AX,\quad X=A^{\mathrm T}X';\qquad A^{\mathrm T}A=I,\quad AA^{\mathrm T}=I\ \longrightarrow\ \det I=1=(\det A)^2
$$

$\Downarrow\quad\det A=1$：純粋な回転；$\det A=-1$：空間反転 or 時間反転。

**時空の平坦性：なぜ Lorentz 変換は線形か**

相対速度 $\vec V$ で運動する任意の慣性系 $S$、$S'$ をとり、$\vec V$ を $x$ 方向にとって、$t=t'=0$ で 2 つの系が重なるとする：

$$
x'=f_x(x,t),\qquad y'=y,\qquad z'=z,\qquad t'=f_t(x,t) .
$$

$S$ における $x$、$t$ 方向の並進 $x\to x+x_0$、$t\to t+t_0$ を考える。 時空が一様なら、$S'$ 系でも対応する並進 $x'\to x'+x_0'$、$t'\to t'+t_0'$ が見えるはずで、したがって

$$
f_x(x,t)+x_0'=f_x(x+x_0,t+t_0),\qquad f_t(x,t)+t_0'=f_t(x+x_0,t+t_0) .
$$

$\to$ $x=0$、$t=0$ とおくと：

$$
f_x(0,0)+x_0'=f_x(x_0,t_0),\qquad f_t(0,0)+t_0'=f_t(x_0,t_0) .
$$

（2 式を引いて）$x_0'$、$t_0'$ を消去すると：

$$
\begin{aligned} f_x(x,t)-f_x(0,0)+f_x(x_0,t_0)&=f_x(x+x_0,t+t_0)\\ f_t(x,t)-f_t(0,0)+f_t(x_0,t_0)&=f_t(x+x_0,t+t_0) \end{aligned}
$$

$g_x(x,t)\equiv f_x(x,t)-f_x(0,0)$、$g_t(x,t)\equiv f_t(x,t)-f_t(0,0)$ とおくと

$$
\begin{aligned} g_x(x+x_0,t+t_0)&=f_x(x+x_0,t+t_0)-f_x(0,0)=g_x(x,t)+g_x(x_0,t_0)\\ g_t(x+x_0,t+t_0)&=f_t(x+x_0,t+t_0)-f_t(0,0)=g_t(x,t)+g_t(x_0,t_0) \end{aligned}
$$

これで線形であることが示された。$f_x(0,0)$、$f_t(0,0)$ は、$t=t'=0$ で座標系が重なるという条件によって除かれる。

- 線形 $x_\mu'=a_{\mu\nu}x_\nu$：**Lorentz 群**；

- より一般的な変換 $x_\mu'=a_{\mu\nu}x_\nu+b_\mu$：**Poincaré 群**。

実験的には慣性の法則が成り立つことだけが要請される：**慣性運動群**

$$
x_\mu'=\frac{a_{\mu\nu}x_\nu+b_\mu}{c_\lambda x_\lambda+d},\qquad \left|\begin{array}{c|c} a_{\mu\nu} & b_\mu\\ \hline c_\lambda & d\end{array}\right|\neq0 ,
$$

このとき時空はもはや一様ではない。

**相対性原理の数学的表現**

3+1 次元のテンソル方程式：

- 0 階のテンソル：スカラー、変換後も不変、$\varphi'=\varphi$；

- 1 階：$A_\mu'=a_{\mu\nu}A_\nu$、座標変換の一般化；

- 2 階：$B_{\mu\nu}'=a_{\mu\mu'}a_{\nu\nu'}B_{\mu'\nu'}$；

- $\vdots$

- $n$ 階：$T'_{\mu_1\cdots\mu_n}=a_{\mu_1\mu_1'}\cdots a_{\mu_n\mu_n'}T_{\mu_1'\cdots\mu_n'}$。

テンソルの等式はどの慣性系でも同じ：新しい座標系での方程式は、形式の上で古い座標系のものと同じ $\longrightarrow$ 相対性原理。

テンソルを用いれば、相対性原理を満たす物理法則の方程式を書き下せる $\longrightarrow$ 物理法則の共変表現。

Q：演算規則、テンソル系、物理法則はテンソルでどう表すのか？

**テンソル演算**

- $n$ 階 $\pm$ $n$ 階は $n$ 階のまま；

- $m$ 階 $\times$ $n$ 階 $=$ $(m+n)$ 階：テンソル積；

- 縮約：$m$ 階 $\to$ $m-2$ 階。

**テンソルの例**

- $c$、$\tau$、電荷、静止質量 $\longrightarrow$ Lorentz スカラー；

- 4 次元の体積要素 $d^4x'=|\det A|\,d^4x=d^4x$；

- 4 元速度 $u_\mu=\dfrac{dx_\mu}{d\tau}$：$dx_\mu$ は 4 元ベクトル、$d\tau$ は不変量；

- **共変微分** $\partial/\partial x_\mu$：1 階のテンソル、 $\dfrac{\partial}{\partial x_\mu'}=\dfrac{\partial x_\nu}{\partial x_\mu'}\dfrac{\partial}{\partial x_\nu}=a_{\mu\nu}\dfrac{\partial}{\partial x_\nu}$；

- **d’Alembert 演算子**（d’Alembertian） $\Box\equiv\partial_\mu\partial_\mu=\nabla^2-\dfrac{1}{c^2}\dfrac{\partial^2}{\partial t^2}$ は 0 階のテンソルである。

### 相対論的力学

最小作用の原理：

$$
S=\int_a^b dt\,L(q,\dot q)
$$

実際の経路

$$
0=\delta S\ \longrightarrow\ -\frac{\partial L}{\partial q}+\frac{d}{dt}\frac{\partial L}{\partial\dot q}=0
$$

$$
p=\frac{\partial L}{\partial\dot q},\qquad H=p\dot q-L
$$

$$
\frac{dp}{dt}=\frac{\partial L}{\partial q},\qquad \frac{dH}{dt}=\frac{dp}{dt}\dot q+p\frac{d\dot q}{dt}-\frac{\partial L}{\partial q}\frac{dq}{dt}-\frac{\partial L}{\partial\dot q}\frac{d\dot q}{dt}
$$

**質点の力学：自由質点**

$$
S=-m_0c\int_a^b ds,\qquad ds=c\sqrt{1-v^2/c^2}\,dt\ \longrightarrow\ S=-m_0c^2\int_a^b dt\,\sqrt{1-v^2/c^2}
$$

$$
L=-m_0c^2\sqrt{1-v^2/c^2}\ \xrightarrow{\ c\to\infty\ }\ -m_0c^2+\frac12m_0v^2
$$

$$
p_i=\frac{\partial L}{\partial v_i}=\frac{m_0v_i}{\sqrt{1-v^2/c^2}},\qquad \vec p=\frac{m_0\vec v}{\sqrt{1-v^2/c^2}}=m_0\vec u=m\vec v,\qquad m=\frac{m_0}{\sqrt{1-v^2/c^2}}
$$

$$
H=\vec p\cdot\vec v-L=\frac{m_0v^2}{\sqrt{1-v^2/c^2}}+m_0c^2\sqrt{1-v^2/c^2}=\frac{m_0c^2}{\sqrt{1-v^2/c^2}}=mc^2
$$

自由粒子（free particle）については：$\dfrac{dp_i}{dt}=0$、$\dfrac{d\vec p}{dt}=0$、$\dfrac{dH}{dt}=0$。

> **【4 元速度と 4 元運動量】**
> 
> $$u^\mu=\frac{dx^\mu}{d\tau}=\frac{1}{\sqrt{1-v^2/c^2}}\frac{dx^\mu}{dt}=\frac{(\vec v,ic)}{\sqrt{1-v^2/c^2}},\qquad \vec p=m_0\vec u=m\vec v,\qquad p^\mu\equiv m_0u^\mu=\Big(\vec p,\frac{iH}{c}\Big)$$
>

**外部電磁場中の荷電質点および電荷分布**：$\big(\vec A,\frac ic\phi\big)$ は 4 元ベクトルである。

自由粒子（free particle）に、電荷と EM 場の相互作用項を加える：

$$
S=-m_0c\int_a^b ds+e\int_a^b dx_\mu A_\mu
$$

こうするとゲージ不変性が成り立つ：$A_\mu\to A_\mu'=A_\mu+\partial_\mu\chi$（ゲージ変換）、これは $L\to L'+\dfrac{d\Phi}{dt}$ に相当する。

$$
S=\int_a^b\big(-m_0c\,ds+e\vec A\cdot d\vec r-e\phi\,dt\big)
$$

ここで $e\vec v\cdot\vec A-e\phi$ は、荷電粒子に対する Lagrangian の付加項である。対応する Lagrangian

$$
L=-m_0c^2\sqrt{1-v^2/c^2}+e\vec v\cdot\vec A-e\phi ,
$$

$$
\vec p=\vec p_m+e\vec A\quad(\text{正準運動量}=\text{力学的運動量}+e\vec A),\qquad H=\frac{m_0c^2}{\sqrt{1-v^2/c^2}}+e\phi .
$$

次を用いて

$$
\nabla(\vec a\cdot\vec b)=\vec a\cdot\nabla\vec b+\vec b\cdot\nabla\vec a+\vec b\times(\nabla\times\vec a)+\vec a\times(\nabla\times\vec b),
$$

$$
\sum_{i=1}^3\frac{\partial L}{\partial x_i}\vec e_i=\nabla L=e\nabla(\vec A\cdot\vec v)-e\nabla\phi=e\vec v\cdot\nabla\vec A+e\vec v\times(\nabla\times\vec A)-e\nabla\phi .
$$

$-\dfrac{\partial L}{\partial x_i}+\dfrac{d}{dt}\dfrac{\partial L}{\partial v_i}=0$ から、

$$
\frac{d}{dt}\Big(\frac{m_0\vec v}{\sqrt{1-v^2/c^2}}\Big)=\frac{d\vec p_{\text{正準}}}{dt}-e\frac{d\vec A}{dt}=\nabla L-e\frac{d\vec A}{dt} .
$$

上で求めた $\nabla L$ を用いると：

![図 91](/posts/electrodynamics-note/fig_91.png)

$\vec E=-\nabla\phi-\dfrac{\partial\vec A}{\partial t}$、$\vec B=\nabla\times\vec A$ より。

$\big(\vec A,\frac ic\phi\big)$ は 4 元ベクトルなので、$\vec E$、$\vec B$ の変換公式が得られる：

> **【$\vec E$、$\vec B$ の変換公式】**
> 
> $$\begin{aligned} E_x'&=E_x, & E_y'&=\frac{E_y-vB_z}{\sqrt{1-v^2/c^2}}, & E_z'&=\frac{E_z+vB_y}{\sqrt{1-v^2/c^2}},\\ B_x'&=B_x, & B_y'&=\frac{B_y+\frac{v}{c^2}E_z}{\sqrt{1-v^2/c^2}}, & B_z'&=\frac{B_z-\frac{v}{c^2}E_y}{\sqrt{1-v^2/c^2}} . \end{aligned}$$
>

**点電荷とその流れ** $\longrightarrow$ 連続的な電荷分布とその流れの特別な場合として一般化する：

$$
\rho(\vec r,\vec r')=e\,\delta(\vec r-\vec r'),\qquad \vec j(\vec r,\vec r')=\rho(\vec r,\vec r')\,\vec v
$$

$$
e\,\delta(\vec r-\vec r')\,d\tau\,dx_\mu=\rho\,d\tau\,dx_\mu=\rho\frac{dx_\mu}{dt}dt\,d\tau=j_\mu\,dt\,d\tau
$$

$$
j_\mu\equiv\rho\frac{dx_\mu}{dt}=(\vec j,ic\rho)\qquad\overset{\text{比較}}{\Longleftrightarrow}\qquad x_\mu=(\vec r,ict)
$$

$$
\frac{\partial\rho}{\partial t}+\nabla\cdot\vec j=0\iff\partial_\mu j_\mu=0\qquad\Big(\frac{\partial j_4}{\partial x_4}+\frac{\partial j_i}{\partial x_i}=0\Big)
$$

$\partial_\mu j_\mu$ はスカラーであり、Lorentz 変換で不変である。

### 相対論的力学の共変表現

$$
P_\mu=p_\mu+eA_\mu\quad(\text{正準}=\text{機械}+eA_\mu),\qquad p_\mu\equiv m_0u_\mu,\qquad u_\mu=\Big(\frac{\vec v}{\sqrt{1-v^2/c^2}},\frac{ic}{\sqrt{1-v^2/c^2}}\Big)
$$

テンソルを構成する：

> **【電磁場テンソル】**
> 
> $$F_{\mu\nu}\equiv\partial_\mu A_\nu-\partial_\nu A_\mu= \begin{pmatrix} 0 & B_3 & -B_2 & -\frac ic E_1\\ -B_3 & 0 & B_1 & -\frac ic E_2\\ B_2 & -B_1 & 0 & -\frac ic E_3\\ \frac ic E_1 & \frac ic E_2 & \frac ic E_3 & 0 \end{pmatrix}$$
>

$\longrightarrow$ Lorentz 変換：

$$
F_{\mu\nu}'=a_{\mu\lambda}a_{\nu\lambda'}F_{\lambda\lambda'},\qquad F'=AFA^{\mathrm T}=a_{\mu\lambda}F_{\lambda\lambda'}(a^{\mathrm T})_{\lambda'\nu} .
$$

すなわち 2 階のテンソルの変換である。

**$F_{\mu\nu}$ と場 $\vec E$、$\vec B$ の関係**：

$$
\begin{cases}F_{ij}=\varepsilon_{ijk}B_k\\ F_{4i}=-F_{i4}=\frac ic E_i\end{cases}\iff \begin{cases}B_i=\frac12\varepsilon_{ijk}F_{jk}\\ E_i=-ic\,F_{4i}\end{cases}
$$

**4 次元の力**：

$$
f_\mu\equiv F_{\mu\nu}j_\nu=\Big(\rho\vec E+\vec j\times\vec B,\ \frac ic\,\vec j\cdot\vec E\Big)
$$

![図 92](/posts/electrodynamics-note/fig_92.png)

*図中の表記：功率 = 仕事率*

$\vec j\cdot\vec E\,(=\sigma E^2)$ = 仕事率。

$$
f_\mu\equiv F_{\mu\nu}j_\nu=\Big(\rho\vec E+\vec j\times\vec B,\ \frac ic\,\vec j\cdot\vec E\Big)
$$

**点電荷の場合**：

![図 93](/posts/electrodynamics-note/fig_93.png)

*図中の表記：标量 = スカラー、矢量 = ベクトル*

したがって $j_\mu$ は 4 元ベクトルである。

$$
\underbrace{\frac{dp_\mu}{d\tau}=K_\mu}_{\text{Newton の方程式}}\ \Longrightarrow\ K_\mu=\Big(\vec K,\frac ic\vec K\cdot\vec v\Big)=eF_{\mu\nu}u_\nu\qquad(K_\mu:\ \text{4 元力})
$$

4 元 Lorentz 力密度（エネルギー・運動量の変化率）：

$$
f_\mu=\int d\tau\,\delta^{(4)}(\vec x-\vec x')\,K_\mu =\Big(\frac{e}{\sqrt{1-v^2/c^2}}(\vec E+\vec v\times\vec B),\ \frac{\frac{ie}{c}\vec E\cdot\vec v}{\sqrt{1-v^2/c^2}}\Big)
$$

4 元力ベクトル $K_\mu$ を用いて点電荷へ移行する。

あるいは

$$
\vec F=\vec K\sqrt{1-\frac{v^2}{c^2}},\qquad \vec F=\frac{d\vec p}{dt},\qquad \vec F\cdot\vec v=\frac{dH}{dt} \quad\Longrightarrow\quad \vec F'=\frac{d\vec p'}{dt'},\qquad \vec F'\cdot\vec v'=\frac{dH'}{dt'} .
$$

**作用から出発した共変な導出**：

$$
S=-m_0c\int_a^b\sqrt{-dx_\mu dx_\mu}+e\int_a^b dx_\mu A_\mu
$$

![図 94](/posts/electrodynamics-note/fig_94.png)

$\delta x_\mu$ は独立 $\longrightarrow$ $-m_0\dfrac{du_\mu}{d\tau}+eu_\nu F_{\mu\nu}=0$、すなわち

> **【共変な運動方程式】**
> 
> $$\frac{dp_\mu}{d\tau}=eF_{\mu\nu}u_\nu$$
>

### 相対論的電磁力学

電磁場の運動を記述するには、作用に電磁場だけを反映する項を加え、ゲージ不変の原理を満たすようにする。 そのような項は次のものしかありえない：

![図 95](/posts/electrodynamics-note/fig_95.png)

*図中の表記：标量 = スカラー*

後者は空間反転を破り、しかも 4 次元発散の全微分項である。

**電荷・電流を与えて、外部の電磁場を調べる**：

$$
S=\int dt\,d\tau\Big[-\frac1{4\mu_0}F_{\mu\nu}F_{\mu\nu}+j_\mu A_\mu\Big]\qquad(j_\mu:\ \text{電流と電荷})
$$

![図 96](/posts/electrodynamics-note/fig_96.png)

全微分 $\to$ 境界を 0 とおく。$\delta S=0$ と等価：

$$
\partial_\mu F_{\mu\nu}=-\mu_0j_\nu ;
$$

$F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu$ から自動的に次が得られる：

$$
\partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0 .
$$

![図 97](/posts/electrodynamics-note/fig_97.png)

$\delta S=0$ から導かれる $\partial_\mu F_{\mu\nu}=-\mu_0j_\nu$ は、$\nabla\times\vec B=\mu_0\vec j+\mu_0\varepsilon_0\dfrac{\partial\vec E}{\partial t}$、$\nabla\cdot\vec E=\rho/\varepsilon_0$ などと等価である。

![図 98](/posts/electrodynamics-note/fig_98.png)

そこで

$$
S=\int dt\,d\tau\Big[\Big(-\frac1{4\mu_0}\Big)F_{\mu\nu}F_{\mu\nu}+j_\mu A_\mu\Big]
$$

とおいて極値 $\delta S=0$ をとれば、Maxwell 方程式が得られる。

**ベクトルポテンシャルと Maxwell 方程式**

Maxwell 方程式の由来は？実験法則？Lagrangian？

$$
\delta S=0\ \Longrightarrow\ \partial_\mu F_{\mu\nu}=-\mu_0j_\nu,\qquad \partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0
$$

- **ベクトルポテンシャル $A_\mu$ を定義した** $\Longrightarrow$ 場の強さ $F_{\mu\nu}\equiv\partial_\mu A_\nu-\partial_\nu A_\mu$ を定義できる  
  $\Longrightarrow$ 場の強さの構造から $\partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0$ が自然に成り立ち、 さらに $\partial_\mu\partial_\nu F_{\mu\nu}=0$ も自然に成り立つ；

- （電荷保存 $\iff\partial_\mu j_\mu=0$ により）$\Longrightarrow$ $j_\nu=-\dfrac{1}{\mu_0}\partial_\mu F_{\mu\nu}$ を定義できる。

**分極と磁化**

$\vec E$、$\vec B$ の座標系変換の公式

![図 99](/posts/electrodynamics-note/fig_99.png)

すなわち $F_{\mu\nu}'=a_{\mu\mu'}a_{\nu\nu'}F_{\mu'\nu'}$。

媒質中の Maxwell 方程式：

![図 100](/posts/electrodynamics-note/fig_100.png)

$\vec E$、$\vec B$、$\vec P$、$\vec M$ が座標系を変えても上式が成り立つようにするには、対応関係が必要である：$\vec E\Rightarrow\dfrac{\vec P}{\varepsilon_0}$、$\vec B\Rightarrow-\mu_0\vec M$ とおくと、 $\Big(\dfrac{\vec P}{\varepsilon_0},-\mu_0\vec M\Big)$ は $(\vec E,\vec B)$ の変換に従うはずである。そこで次を導入する

$$
M_{\mu\nu}\equiv\begin{pmatrix} 0 & -M_3 & M_2 & -icP_1\\ M_3 & 0 & -M_1 & -icP_2\\ -M_2 & M_1 & 0 & -icP_3\\ icP_1 & icP_2 & icP_3 & 0 \end{pmatrix}
$$

すると Maxwell 方程式は

> **【媒質中の Maxwell 方程式の共変形】**
> 
> $$\partial_\mu\big[F_{\mu\nu}+\mu_0M_{\mu\nu}\big]=-\mu_0j_\nu\quad(j_\nu:\ \text{自由電荷}),\qquad \partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0$$
>

### エネルギー・運動量の保存（共変形）

真空中の Maxwell 方程式：

$$
\partial_\mu F_{\mu\nu}=-\mu_0j_\nu,\qquad \partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0 ;\qquad f_\mu\equiv F_{\mu\nu}j_\nu\quad(\text{4-Lorentz Force})
$$

![図 101](/posts/electrodynamics-note/fig_101.png)

$F_{\mu\nu}$ の反対称性を用いると：

![図 102](/posts/electrodynamics-note/fig_102.png)

2 つ目の等号では $\partial_{(\mu}F_{\nu\lambda)}=0$ を用いた。すなわち

> **【エネルギー・運動量テンソル】**
> 
> $$f_\mu=-\partial_\nu T_{\mu\nu},\qquad T_{\mu\nu}\equiv\frac1{\mu_0}\Big(F_{\mu\nu'}F_{\nu\nu'}-\frac14\delta_{\mu\nu}F_{\mu'\nu'}F_{\mu'\nu'}\Big)=T_{\nu\mu}\quad(\text{対称テンソル})$$
>

ここで $F_{\mu'\nu'}F_{\mu'\nu'}=2\Big(B^2-\dfrac{E^2}{c^2}\Big)$、$F_{ij}=\varepsilon_{ijk}B_k$、$F_{4i}=-F_{i4}=\dfrac ic E_i$ である。したがって

![図 103](/posts/electrodynamics-note/fig_103.png)

*図中の表記：动量流密度张量 = 運動量流密度テンソル、电磁场能量密度 = 電磁場のエネルギー密度、能流密度、动量密度 = エネルギー流密度、運動量密度*

**まとめ**：$T_{ij}=\mathcal T_{ij}$、$T_{i4}=T_{4i}=icg_i=\dfrac ic S_i$、$T_{44}=-W$。

$T_{\mu\nu}$ は**トレースレステンソル**である：$T_{\mu\mu}=0$。

![図 104](/posts/electrodynamics-note/fig_104.png)

$$
\vec f\cdot\vec v=\rho\vec v\cdot\vec E=\vec j\cdot\vec E
$$

$$
T_{\mu\nu}=\left(\begin{array}{c|c}\overleftrightarrow{\mathcal T} & \frac ic\vec S=ic\vec g\\ \hline \frac ic\vec S=ic\vec g & -W\end{array}\right)\qquad\text{エネルギー・運動量テンソル}
$$

- 静的、3 次元等方 $\longrightarrow$ $T=\begin{pmatrix}p&&&\\&p&&\\&&p&\\&&&-\rho\end{pmatrix}$；

- 4 次元等方 $\longrightarrow$ $T=-E_{\text{真空}}\begin{pmatrix}1&&&\\&1&&\\&&1&\\&&&1\end{pmatrix}$。

相対論的物質：$T_{\mu\nu}$ がトレースレス $\to$ $p=\frac13\rho$；非相対論的物質：$p=0$。

等方的な場合：$\vec S=c^2\vec g=0$、$\overleftrightarrow{\mathcal T}=p\overleftrightarrow I=-E_{\text{真空}}\overleftrightarrow I$、$W=\rho=E_{\text{真空}}$、$p=-E_{\text{真空}}$。

表面の圧力：

$$
\vec f_{\text{surface}}=-\hat n\cdot\overleftrightarrow{\mathcal T}=-\hat n\,p=\hat n\,E_{\text{真空}}
$$

真空のエネルギーは宇宙を膨張させる。

### エネルギー・運動量の Lorentz 変換

4 元電磁エネルギー・運動量

$$
P_\mu(t)=\int_{\text{全空間}}d\vec r\,T_{4\mu}(\vec r,t)
$$

$T$ の一列に相当する $\longrightarrow$ 4 元ベクトルか？

![図 105](/posts/electrodynamics-note/fig_105.png)

*図中の表記：全空间 = 全空間*

すなわち

$$
a_{4\lambda}a_{\mu\nu}\int_{\text{全空間}}d\vec r'\,T_{\lambda\nu}(\vec r,t)\overset{?}{=}a_{\mu\nu}\int_{\text{全空間}}d\vec r\,T_{4\nu}(\vec r,t) .
$$

等しければ、$T$ で定義したエネルギー・運動量は 4 次元のエネルギー・運動量と一致する。

$S$ 系で静止していて、相対距離が一定に保たれた電荷系の 4 元エネルギー・運動量を考える：$T_{4i}=T_{i4}=0$（運動量の流れがない）。したがって

$$
P_\mu=\delta_{\mu4}\int d\vec r\,T_{44}(\vec r)\equiv im_0c\,\delta_{\mu4}\qquad(S\ \text{系})
$$

$S$ 系では電荷系は静止している。$P_\mu=(\vec p,iE/c)$：静止系では磁場がない $\to$ 電磁運動量はなく、$t$ も含まない。

定義から自然に導かれるので、$T_{44}$ と $T_{ij}$ だけを考える：

$$
P_\mu'(t')=a_{4\lambda}a_{\mu\nu}\int d\vec r'\,T_{\lambda\nu}(\vec r) =a_{44}a_{\mu4}\int d\vec r'\,T_{44}(\vec r')+a_{4i}a_{\mu j}\int d\vec r'\,T_{ij}(\vec r')\qquad(S'\ \text{系})
$$

$S'$ 系は $v$ で $S$ に対して運動し、$\gamma=\dfrac{1}{\sqrt{1-v^2/c^2}}=a_{44}$；$\vec r=\vec r(\vec r',t')$：

![図 106](/posts/electrodynamics-note/fig_106.png)

*図中の表記：全空间 = 全空間、换元 = 変数変換、相当于 = に相当、此项使 = この項により、矢量偏离 = ベクトルがずれる*

第 1 項は $a_{\mu\nu}P_\nu$ に相当し、ここでもともと $P_\nu=im_0c\,\delta_{4\nu}$ だった：この部分は 4 元運動量の Lorentz 変換を満たす；第 2 項：一般の電荷系ではこの項を 0 にすることはできない。

しかし、このような系は**電磁力**だけでは保てない。 この系に対する外力を考える $\longrightarrow$ Poincaré 応力 $T^{\text{poincaré}}_{\mu\nu}$。 エネルギー・運動量の計算においては

$$
\partial_\mu\big(T_{\mu\nu}+T^{\text{poincaré}}_{\mu\nu}\big)=0
$$

系の各時空点で合力は 0 である。

> **【Laue の定理】**
> 
> $$\partial_\mu\tilde T_{\mu\nu}=0,\qquad \tilde T_{\mu\nu}\equiv T_{\mu\nu}+T^{\text{poincaré}}_{\mu\nu}$$
>

$S$ 系では $T_{\mu\nu}$ は時間をあらわに含まず、その安定を保つ $T^{\text{poincaré}}_{\mu\nu}$ も時間をあらわに含まない $\longrightarrow$ $\tilde T_{\mu\nu}$ は時間をあらわに含まない $\Rightarrow$ $\partial_4\tilde T_{\mu\nu}=0$ $\Rightarrow$ $\partial_k\tilde T_{k\nu}=0$。したがって

![図 107](/posts/electrodynamics-note/fig_107.png)

*図中の表記：全空间 = 全空間*

（第 2 項は $\partial_k\tilde T_{kj}=0$ より 0；境界で 0 と仮定する：$T_{kj}$ は十分速く減衰する。）したがって

$$
P_\mu'(t')=a_{\mu4}\,im_0c+\frac1\gamma a_{4i}a_{\mu j}\underbrace{\int d\vec r\,\tilde T_{ij}(\vec r)}_{\to0} \quad\Longrightarrow\quad P_\mu'(t')=a_{\mu4}\,im_0c\quad\text{4 元ベクトルの変換を満たす}
$$

$$
E=\frac{m_0c^2}{\sqrt{1-v^2/c^2}},\qquad \vec p=\frac{m_0\vec v}{\sqrt{1-v^2/c^2}},\qquad im_0c=\int_{\text{全空間}}d\vec r\,\tilde T_{44}(\vec r) .
$$

別の全エネルギー・運動量の定義（Landau）：

$$
P_\mu(t)=\int dS_\nu\,T_{\nu\mu}(\vec r,t)
$$

### 磁気単極子 – ゲージ不変性 – Witten 効果

**Dirac の磁気単極子**

![図 9](/posts/electrodynamics-note/fig_9.png)

*図中の表記：弦 = 弦、螺线管 = ソレノイド*

![図 108](/posts/electrodynamics-note/fig_108.png)

**末端の曲率が異なる場合**：

![図 10](/posts/electrodynamics-note/fig_10.png)

すると

$$
\vec A_{L'}(\vec r)-\vec A_L(\vec r)=\frac{g}{4\pi}\oint_{C=L'-L}d\vec l'\times\nabla'\frac{1}{|\vec r-\vec r'|}
$$

弦上の正負の磁極が厳密に打ち消し合うと考えるなら、経路 $L$ によらないはずである。

![図 109](/posts/electrodynamics-note/fig_109.png)

$\Omega(\vec r)$ は $C$ が点 $\vec r$ に対して張る立体角である。

したがって

$$
\vec A_{L'}(\vec r)-\vec A_L(\vec r)=-\nabla\frac{g\,\Omega(\vec r)}{4\pi}\qquad\Big(\chi=-\frac{g\,\Omega}{4\pi}\ \text{のゲージ変換}\Big)
$$

$L$ は Dirac 弦だが、Dirac 弦をなくせないか？

Dirac 弦がなければ $\to$ 特異性がない $\to$ Helmholtz の定理が使える：

![図 110](/posts/electrodynamics-note/fig_110.png)

*図中の表記：纵场 = 縦場、横场，决定磁感应强度 = 横場、磁束密度を決める*

![図 111](/posts/electrodynamics-note/fig_111.png)

*図中の表記：磁单极磁感应强度 = 磁気単極子の磁束密度、无穷大边界： = 無限大の境界：、有限 = 有限*

ここで $d\tau'\,\nabla'=dx\,dy\,dz\Big(\dfrac{\partial}{\partial x}\vec e_x+\cdots\Big)=dy\,dz\,\vec e_x+\cdots=d\vec S'$ を用いた。

すると $\vec B$ を決める横場は $\vec A_T=0$：**Dirac 弦を残さないわけにはいかない**。

**電荷の量子化**

$$
\Big(i\hbar\frac{\partial}{\partial t}+e\phi\Big)^2\Psi=\big[(-i\hbar\nabla+e\vec A)^2c^2+m_0^2c^4\big]\Psi
$$

Dirac 弦の取り替えの変換を行う：

$$
\vec A'(\vec r,t)\equiv\vec A(\vec r,t)-\nabla\frac{g\,\Omega(\vec r)}{4\pi},\qquad \phi'(\vec r,t)\equiv\phi(\vec r,t) .
$$

Dirac 弦の取り替えは、すなわちゲージ変換であり、**波動関数の変化**に対応する：

$$
\Psi'(\vec r,t)\equiv e^{\frac{ieg}{4\pi\hbar}\Omega(\vec r)}\,\Psi(\vec r,t)
$$

![図 11](/posts/electrodynamics-note/fig_11.png)

要請：$\Psi(\vec r,t)$ が不連続でなく一価なら、$\Psi'(\vec r,t)$ も一価で不連続でないはずである。 $\vec r$ が $S$ 面を横切る $\longrightarrow$ $\Delta\Omega=4\pi$、したがって

$$
e^{\frac{ieg}{4\pi\hbar}\Delta\Omega}=1\ \longrightarrow\ \frac{eg}{\hbar}=2\pi n,\qquad n\in\mathbb Z ,
$$

**電荷の量子化条件**が得られる。

**Witten 効果**：$\theta\neq0$ の媒質中では、磁気単極子が分数電荷をもたらす。

## Chap. 3　電磁波の伝播

### 3.1　理想的な絶縁媒質中の波動方程式と平面電磁波解

電磁場が時間とともに急速に変化する場合。

**波動方程式**

$\vec B=\mu\vec H$、$\vec D=\varepsilon\vec E$；理想的な絶縁媒質 $\gamma=0$：自由電荷も伝導電流もゼロ。Maxwell 方程式を書き直すと：

![図 112](/posts/electrodynamics-note/fig_112.png)

$\xrightarrow{\ \times\mu\ }$

$$
\nabla\times\vec B-(\nabla\ln\mu)\times\vec B=\mu\varepsilon\frac{\partial\vec E}{\partial t},\qquad \nabla\cdot\vec E=-(\nabla\ln\varepsilon)\cdot\vec E .
$$

すると

$$
\nabla^2\vec E=-\nabla\big[\nabla\cdot\vec E+(\nabla\ln\varepsilon)\cdot\vec E\big]+\nabla^2\vec E=-\nabla\times(\nabla\times\vec E)-\nabla\big[(\nabla\ln\varepsilon)\cdot\vec E\big] .
$$

\# ただし

![図 113](/posts/electrodynamics-note/fig_113.png)

すると

![図 114](/posts/electrodynamics-note/fig_114.png)

すると

> **【非一様媒質中の $\vec E$ の波動方程式】**
> 
> $$\nabla^2\vec E-\frac{1}{v^2}\frac{\partial^2\vec E}{\partial t^2}=(\nabla\ln\mu)\cdot\nabla\vec E-(\nabla\vec E)\cdot(\nabla\ln\mu)-\nabla\big[(\nabla\ln\varepsilon)\cdot\vec E\big],\qquad v^2=\frac{1}{\mu\varepsilon}$$
>
続いて $\nabla^2\vec B$ を導く：

![図 115](/posts/electrodynamics-note/fig_115.png)

まとめると

> **【非一様媒質中の $\vec B$ の波動方程式】**
> 
> $$\Big(\nabla^2-\frac{1}{v^2}\frac{\partial^2}{\partial t^2}\Big)\vec B=-\nabla\ln(\mu\varepsilon)\times\big[\nabla\times\vec B-(\nabla\ln\mu)\times\vec B\big]-\nabla\times\big[(\nabla\ln\mu)\times\vec B\big]$$
>

---

## Part.3　電磁現象の基本法則、特殊相対論におけるいくつかの計算

GR の試験の前に 3 日間 cram（詰め込み）して、もう crawl（這ってでも進む）しようと決めた。寝転がって諦めたいのに、全然寝転がれない：（

でも何日も一つのことだけに追われていると、忙しさの中でふっと息抜きしているような心地よさがある～

この部分は小テスト前の復習のときに書いたもので、少し散らかっているが、ご容赦を：（

## 20210323　場の理論とテンソル解析

**内積（ドット積）**

1.  $(\vec f\cdot\overleftrightarrow T)_j=(f_i\vec e_i\cdot T_{kl}\vec e_k\vec e_l)_j=(f_iT_{il}\vec e_l)_j=f_iT_{ij}$、 $(\overleftrightarrow T\cdot\vec f)_j=T_{jk}f_k$。一般には $\vec f\cdot\overleftrightarrow T\neq\overleftrightarrow T\cdot\vec f$。 $\overleftrightarrow T$ が対称 $T_{jk}=T_{kj}$ なら $f_iT_{ij}=T_{ji}f_i$ となり、$\vec f\cdot\overleftrightarrow T=\overleftrightarrow T\cdot\vec f$。

2.  $\vec f\cdot(\vec g\vec h)=f_ig_ih_k\vec e_k=(\vec f\cdot\vec g)\vec h$、$(\vec g\vec h)\cdot\vec f=\vec g(\vec h\cdot\vec f)$。

3.  $\overleftrightarrow S:\overleftrightarrow T=S_{ij}T_{ji}=T_{ji}S_{ij}=\overleftrightarrow T:\overleftrightarrow S$。

**外積（クロス積）**：$\varepsilon_{ijk}\equiv\vec e_i\cdot(\vec e_j\times\vec e_k)$、$(\vec e_j\times\vec e_k)_i=\varepsilon_{ijk}$、$\vec e_j\times\vec e_k=\varepsilon_{ijk}\vec e_i$。

![図 116](/posts/electrodynamics-note/fig_116.png)

*図中の表記：将前面叉乘 = 前の式に外積を掛ける*

一般には $\vec f\times\overleftrightarrow T\neq\overleftrightarrow T\times\vec f$。

$$
\vec f\times\overleftrightarrow I=\overleftrightarrow I\times\vec f=\varepsilon_{mnj}\delta_{im}f_n=\varepsilon_{inj}f_n=\begin{pmatrix}0&-f_3&f_2\\ f_3&0&-f_1\\ -f_2&f_1&0\end{pmatrix}
$$

**微分演算子** $\nabla=\vec e_i\dfrac{\partial}{\partial x_i}$：

![図 117](/posts/electrodynamics-note/fig_117.png)

![図 118](/posts/electrodynamics-note/fig_118.png)

> **【よく使う結果】**
> 
> $$\nabla|\vec r|=\vec e_r,\qquad \nabla f(r)=\frac{\partial f}{\partial r}\vec e_r,\qquad \nabla\vec r=\overleftrightarrow I,\qquad \nabla\cdot\vec r=3$$
>

![図 119](/posts/electrodynamics-note/fig_119.png)

![図 120](/posts/electrodynamics-note/fig_120.png)

![図 121](/posts/electrodynamics-note/fig_121.png)

![図 122](/posts/electrodynamics-note/fig_122.png)

![図 123](/posts/electrodynamics-note/fig_123.png)

**積分定理**

![図 124](/posts/electrodynamics-note/fig_124.png)

したがって

$$
\oint d\vec\sigma=\iiint_V dV\,\nabla,\qquad \oint d\vec l=\iint_S d\vec\sigma\times\nabla .
$$

**第 1 Green の公式**

$$
\oint_S\psi\nabla\varphi\cdot d\vec\sigma=\iiint_V(\psi\nabla^2\varphi+\nabla\psi\cdot\nabla\varphi)\,dV,\qquad \oint d\vec\sigma\cdot\psi\nabla\varphi=\iiint_V dV\,\nabla\cdot(\psi\nabla\varphi)
$$

**第 2 Green の公式**

$$
\oint_S(\psi\nabla\varphi-\varphi\nabla\psi)\cdot d\vec\sigma=\iiint dV\,\nabla\cdot(\psi\nabla\varphi-\varphi\nabla\psi)=\iiint dV\,(\psi\nabla^2\varphi-\varphi\nabla^2\psi)
$$

**第 3 Green の公式**

$$
\oint_S\varphi\nabla\varphi\cdot d\vec\sigma=\iiint dV\,\nabla\cdot(\varphi\nabla\varphi)=\iiint\big((\nabla\varphi)^2+\varphi\nabla^2\varphi\big)\,dV
$$

**$\delta$ 関数**：

$$
\delta(\vec r-\vec r_0)=-\frac{1}{4\pi}\nabla^2\frac{1}{|\vec r-\vec r_0|}
$$

![図 125](/posts/electrodynamics-note/fig_125.png)

**Maxwell 方程式**

![図 126](/posts/electrodynamics-note/fig_126.png)

**Helmholtz の定理**

$$
U(\vec r)\equiv\int d^3r'\,\frac{\nabla'\cdot\vec F(\vec r')}{4\pi|\vec r-\vec r'|}\ (\text{スカラーポテンシャルに相当}),\qquad \vec W(\vec r)\equiv\int d^3r'\,\frac{\nabla'\times\vec F(\vec r')}{4\pi|\vec r-\vec r'|}\ (\text{ベクトルポテンシャルに相当})
$$

$\nabla(fg)-f\nabla g=g\nabla f$ を用いて：

![図 127](/posts/electrodynamics-note/fig_127.png)

![図 128](/posts/electrodynamics-note/fig_128.png)

ここで $\nabla\times(\nabla\times\vec A)=\nabla(\nabla\cdot\vec A)-\nabla^2\vec A$ を用いた。$\varphi=\dfrac{1}{4\pi|\vec r-\vec r'|}$ と書くと、

$$
\varphi\nabla^2\vec F=\nabla\cdot(\varphi\nabla\vec F)-\nabla\varphi\cdot\nabla\vec F=\nabla\cdot(\varphi\nabla\vec F)-\nabla\cdot\big((\nabla\varphi)\vec F\big)+\nabla^2\varphi\,\vec F ,
$$

![図 129](/posts/electrodynamics-note/fig_129.png)

したがって

![図 130](/posts/electrodynamics-note/fig_130.png)

![図 131](/posts/electrodynamics-note/fig_131.png)

*図中の表記：纵场 = 縦場、横场 = 横場*

**電磁現象の一般法則**

![図 132](/posts/electrodynamics-note/fig_132.png)

および：

$$
d\vec B=\frac{\mu_0}{4\pi}\frac{\vec j\,d\tau\times\vec R}{R^3}
$$

1 時間 30 分、半分持ち込み可；教科書、講義ノート、宿題；3 題 $\times$ 3 小問； 数学の準備 $\times$；Chap 1；特殊相対論と、共変性以降の部分。

## Chap. 1

2 が 1 に及ぼす力：

![図 133](/posts/electrodynamics-note/fig_133.png)

Lorentz 力：

$$
\vec F=\int d\tau\,\big[\rho(\vec r)\vec E(\vec r)+\vec j(\vec r)\times\vec B(\vec r)\big]
$$

**実験法則**

- 電荷保存：$\displaystyle\oint d\vec S\cdot\vec j=-\frac{d}{dt}\int_\tau d\tau\,\rho$；

- 重ね合わせの原理：$\vec f=\sum\vec f_i$；

- Coulomb の法則：$\vec f_{21}=k_1\dfrac{q_1q_2}{R^3}\vec R$；

- ビオ＝サバールの法則：

$$
d\vec F_{21}=k_2J_1\,d\vec l_1\times\Big(\frac{J_2\,d\vec l_2\times\vec R}{R^3}\Big)=\frac{k_2J_1J_2}{R^3}\big[(d\vec l_1\cdot\vec R)\,d\vec l_2-(d\vec l_1\cdot d\vec l_2)\vec R\big]
$$

（$\vec A\times(\vec B\times\vec C)=(\vec A\cdot\vec C)\vec B-(\vec A\cdot\vec B)\vec C$）

$$
d\vec F_{12}=\frac{k_2J_2J_1}{R^3}\big[(d\vec l_2\cdot(-\vec R))\,d\vec l_1-(d\vec l_1\cdot d\vec l_2)(-\vec R)\big]=\frac{k_2J_2J_1}{R^3}\big[-(d\vec l_2\cdot\vec R)\,d\vec l_1+(d\vec l_1\cdot d\vec l_2)\vec R\big]
$$

$\Downarrow$ Maxwell 方程式を導く

$$
\vec E=k_1\int d\tau'\,\frac{\rho(\vec r')}{R^3}\vec R=-k_1\int d\tau'\,\rho(\vec r')\nabla\frac1R=-\nabla_{\vec r}\Big(k_1\int d\tau'\,\rho(\vec r')\frac1R\Big),\qquad \phi=k_1\int d\tau'\,\rho(\vec r')\frac1R
$$

![図 134](/posts/electrodynamics-note/fig_134.png)

$$
\vec B=\int\frac{k_2J(\vec r')\,d\vec l'\times\vec R}{R^3}=-\int k_2J(\vec r')\,d\vec l'\times\nabla\frac1R=\int\nabla\frac1R\times k_2J(\vec r')\,d\vec l'=\nabla\times\int\frac{k_2J(\vec r')\,d\vec l'}{R}
$$

![図 12](/posts/electrodynamics-note/fig_12.png)

![図 135](/posts/electrodynamics-note/fig_135.png)

![図 136](/posts/electrodynamics-note/fig_136.png)

$$
\nabla^2\frac1R=-4\pi\delta(\vec R)\quad\Longrightarrow\quad\oint d\vec l\cdot\vec B=\int_S d\vec S\cdot k_2\cdot4\pi\,\vec j(\vec r)
$$

![図 137](/posts/electrodynamics-note/fig_137.png)

![図 138](/posts/electrodynamics-note/fig_138.png)

$$
\oint\vec B\cdot d\vec l=4\pi k_2\int d\vec S\cdot\vec j(\vec r)
$$

Faraday：$\displaystyle\oint d\vec l\cdot\vec E=-\int_S d\vec S\cdot\frac{\partial\vec B}{\partial t}$ $\to$ 拡張。

**Maxwell 方程式**

$$
\nabla\cdot\vec E=\rho/\varepsilon_0,\qquad \nabla\cdot\vec B=0,\qquad \nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\times\vec B=\mu_0\vec j
$$

Lorentz 力 $\displaystyle\vec F=\int_\tau d\tau\,\big[\rho(\vec r)\vec E(\vec r)+\vec j(\vec r)\times\vec B(\vec r)\big]$。

$$
\frac{\partial\rho}{\partial t}+\nabla\cdot\vec j=0,\qquad \rho/\varepsilon_0=\nabla\cdot\vec E,\qquad \nabla\times\vec B=\mu_0\vec j
$$

$$
\varepsilon_0\nabla\cdot\frac{\partial\vec E}{\partial t}+\frac1{\mu_0}\nabla\cdot(\nabla\times\vec B)=\varepsilon_0\frac{\partial}{\partial t}\nabla\cdot\vec E=0\qquad\text{矛盾}
$$

$$
\nabla\times\vec B=\mu_0\vec j+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}
$$

したがって次が成り立つ：

$$
\nabla\cdot\vec D=\rho_f,\qquad \nabla\cdot\vec B=0,\qquad \nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\times\vec H=\vec j+\frac{\partial\vec D}{\partial t}
$$

**縦場・横場分解**：$-\nabla U$ が縦場、$\nabla\times\vec A$ が横場。

![図 139](/posts/electrodynamics-note/fig_139.png)

$$
\vec B_L\equiv0,\qquad \vec B_T\equiv\nabla\times\vec A
$$

磁場の縦場は自明である。

**磁気単極子 $\rho_m$ を加えると**：

![図 140](/posts/electrodynamics-note/fig_140.png)

$$
\nabla\times(\vec E+i\vec H)=i(\vec j_e+i\vec j_m)+i\frac{\partial}{\partial t}(\vec D+i\vec B),\qquad \nabla\cdot(\vec D+i\vec B)=(\rho_e+i\rho_m)
$$

$\vec P=\vec P(\vec E,\vec B)$、$\vec M=\vec M(\vec E,\vec B)$。

**双極子**：

$$
\phi(\vec r)=\frac{\vec p\cdot\vec r}{4\pi\varepsilon_0r^3}+\phi_0,\qquad \vec A(\vec r)=\frac{\mu_0}{4\pi}\frac{\vec m\times\vec r}{r^3}+\vec A_0
$$

一般には

$$
\phi(\vec r)=\int d\tau'\,\frac{k_1\rho'(\vec r')}{R}+\int dS'\,\frac{k_1\sigma'(\vec r')}{R}
$$

![図 141](/posts/electrodynamics-note/fig_141.png)

（上の「一般」の式と比較する）

$$
\sigma'(\vec r)=\vec P\cdot\hat n,\qquad \rho'(\vec r)=-\nabla\cdot\vec P
$$

![図 142](/posts/electrodynamics-note/fig_142.png)

$$
\vec A'=\int d\tau'\,\frac{k_2\,\vec j(\vec r)}{R}=\int d\tau'\,\frac{k_2\,\vec j'(\vec r)}{R}+\int dS'\,\frac{k_2\,\vec i'(\vec r)}{R}
$$

$$
\vec A'=k_2\int d\tau'\,\frac{\vec M\times\vec R}{R^3}=-k_2\int d\tau'\Big(\nabla'\times\Big(\frac{\vec M}{R}\Big)-\frac1R\nabla'\times\vec M\Big)
$$

$\dfrac{\vec R}{R^3}=-\nabla\dfrac1R$：$\vec M\times\Big(-\nabla\dfrac1R\Big)=-\nabla'\dfrac1R\times\vec M$、これは $(\nabla\varphi)\times\vec M$ に対応するので、

$$
\nabla\times\vec M=\vec j'(\vec r),\qquad -\hat n\times\vec M=\vec i' .
$$

**まとめ**

$$
\nabla\times\vec M=\vec j',\qquad \vec M\times\hat n=\vec i',\qquad \nabla\cdot\vec P=-\rho',\qquad \hat n\cdot\vec P=\sigma'
$$

**誘電体の Maxwell 方程式**

$$
\nabla\cdot\vec D=\rho_e,\qquad \nabla\cdot\vec B=0,\qquad \nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\times\vec H=\vec j_e+\frac{\partial\vec D}{\partial t}
$$

### 電磁場のエネルギー・運動量・角運動量

$$
\rho=\rho_++\rho_-,\qquad \vec j=\rho_+\vec v_++\rho_-\vec v_-
$$

$$
\vec f=\rho(\vec E+\vec v\times\vec B)=\rho\vec E+\vec j\times\vec B,\qquad \text{仕事率}\ p=\vec f\cdot\vec v=\rho\vec v\cdot\vec E=\vec j\cdot\vec E
$$

Maxwell 方程式から導く：

![図 143](/posts/electrodynamics-note/fig_143.png)

*図中の表記：介质中即 = 媒質中ではすなわち*

![図 144](/posts/electrodynamics-note/fig_144.png)

ここで $\varepsilon_{ijk}(\partial_iB_j)E_k=\partial_i(\varepsilon_{ijk}B_jE_k)-\partial_iE_k\,\varepsilon_{ijk}B_j$。

$$
\nabla\cdot\Big(\underbrace{\frac1{\mu_0}\vec E\times\vec B}_{\text{エネルギー流密度}}\Big)+\frac{\partial}{\partial t}\big(\underbrace{w_e}_{\text{エネルギー密度}}\big)=-\vec j\cdot\vec E
$$

媒質内：$\vec j=\nabla\times\vec H-\dfrac{\partial\vec D}{\partial t}$、

![図 145](/posts/electrodynamics-note/fig_145.png)

![図 146](/posts/electrodynamics-note/fig_146.png)

線形で損失のない媒質では、最後の括弧は 0 になる。

$$
w=\frac12(\vec E\cdot\vec D+\vec B\cdot\vec H)=\frac12\varepsilon_0E^2+\frac1{2\mu_0}B^2+w_{\text{束縛}},\qquad w_{\text{束縛}}=\frac12(\vec E\cdot\vec P-\vec M\cdot\vec B);\qquad \vec S_{\text{束縛}}=-\vec E\times\vec M
$$

![図 13](/posts/electrodynamics-note/fig_13.png)

$$
\vec j\cdot\vec E+\nabla\cdot\vec S=-\frac{\partial w}{\partial t},\qquad -\frac{d}{dt}\iiint dV\,w=\iiint_V\vec j\cdot\vec E\,dV+\oint\vec S\cdot d\vec\sigma
$$

**力学的エネルギーとの関係**

$V$ はすべての帯電体を含む（含まないなら、$\dfrac{dW_m}{dt}$ には $\oint\vec S_m\cdot d\vec\sigma$ の寄与も加わる）：

$$
\frac{dW_m}{dt}=\iiint\vec j\cdot\vec E\,dV=\iiint\vec f\cdot\vec v\,dV
$$

力学的エネルギーの変化 $\leftarrow$ 電磁力のする仕事；電磁エネルギーはまだ考えていない。したがって

$$
\frac{dW_m}{dt}+\frac{d}{dt}\iiint_V w\,dV=-\oint\vec S\cdot d\vec\sigma\qquad(\text{電磁エネルギーが流出する；}S\text{ 上に電磁場がある})
$$

### 電磁場の運動量、運動量流密度

$$
\vec f=\rho\vec E+\vec j\times\vec B=\big(\nabla\cdot(\varepsilon_0\vec E)\big)\vec E+\frac1{\mu_0}\Big(\nabla\times\vec B-\varepsilon_0\mu_0\frac{\partial\vec E}{\partial t}\Big)\times\vec B
$$

![図 147](/posts/electrodynamics-note/fig_147.png)

ここで $(\nabla\vec B)\cdot\vec B=\vec e_i(\partial_iB_j)B_j=\vec e_i\partial_i(B_jB_j)-\vec e_i(\partial_iB_j)B_j$、すなわち $\frac12\nabla B^2=\nabla\cdot\big(\frac12B^2\overleftrightarrow I\big)$。

$$
(\nabla\times\vec E)\times\vec E=\nabla\cdot\Big(\vec E\vec E-\frac12E^2\overleftrightarrow I\Big)-\vec E(\nabla\cdot\vec E)
$$

Maxwell 方程式と合わせると：$(\nabla\times\vec B)\times\vec B=\nabla\cdot\Big(\vec B\vec B-\dfrac12B^2\overleftrightarrow I\Big)$。

$$
\vec f=\rho\vec E+\vec j\times\vec B=\big(\nabla\cdot(\varepsilon_0\vec E)\big)\vec E+\frac1{\mu_0}\Big(\nabla\times\vec B-\varepsilon_0\mu_0\frac{\partial\vec E}{\partial t}\Big)\times\vec B
$$

$\vec f=-\nabla\cdot(\ \ )+\dfrac{\partial}{\partial t}(\ \ )$ の形にまとめる：電磁運動量流、電磁運動量密度。

![図 148](/posts/electrodynamics-note/fig_148.png)

したがって

![図 149](/posts/electrodynamics-note/fig_149.png)

電磁の側から力学の側へ：

![図 150](/posts/electrodynamics-note/fig_150.png)

![図 151](/posts/electrodynamics-note/fig_151.png)

$$
\vec S'=\vec S+\nabla\times\vec A,\qquad \overleftrightarrow{\mathcal T}'=\overleftrightarrow{\mathcal T}+\nabla\times\overleftrightarrow{\mathcal J}
$$

**角運動量**

![図 152](/posts/electrodynamics-note/fig_152.png)

![図 153](/posts/electrodynamics-note/fig_153.png)

![図 154](/posts/electrodynamics-note/fig_154.png)

$\overleftrightarrow R=-\overleftrightarrow{\mathcal T}\times\vec r$、$\vec l=\vec r\times\vec g$ とおくと：

![図 155](/posts/electrodynamics-note/fig_155.png)

$$
\frac{d}{dt}\Big(\vec L_m+\iiint_V d\tau\,\vec l\Big)+\oint d\vec S\cdot\overleftrightarrow R=0
$$

**媒質のない系**（あるいは媒質のある系。その場合は束縛電荷と変位電流を考慮する）：

> **【エネルギー・運動量・角運動量の保存】**
> 
> $$\begin{aligned} p&=\vec j\cdot\vec E=-\frac{\partial}{\partial t}\underbrace{\Big(\frac12\varepsilon_0E^2+\frac1{2\mu_0}B^2\Big)}_{w}-\nabla\cdot\underbrace{\Big(\vec E\times\frac{\vec B}{\mu_0}\Big)}_{\vec S}\\ \vec f&=-\frac{\partial}{\partial t}\underbrace{(\varepsilon_0\vec E\times\vec B)}_{\vec g}-\nabla\cdot\underbrace{\Big(w\overleftrightarrow I-\varepsilon_0\vec E\vec E-\frac1{\mu_0}\vec B\vec B\Big)}_{\overleftrightarrow{\mathcal T}}\\ \vec r\times\vec f&=-\frac{\partial}{\partial t}\underbrace{(\vec r\times\vec g)}_{\vec l}-\nabla\cdot\underbrace{(-\overleftrightarrow{\mathcal T}\times\vec r)}_{\overleftrightarrow R} \end{aligned}$$
>

**おもしろい計算**

**媒質がある場合**（線形で損失のない媒質 $D_i=\varepsilon_{ij}E_j$、$B_i=\mu_{ij}H_j$）：

$$
p=\vec j\cdot\vec E=\Big(\nabla\times\vec H-\frac{\partial\vec D}{\partial t}\Big)\cdot\vec E
$$

![図 156](/posts/electrodynamics-note/fig_156.png)

線形 $\to$

$$
\frac{\partial\vec B}{\partial t}\cdot\vec H=\partial_t(\mu_{ij}H_j)H_i=\partial_t(\mu_{ji}H_j)H_i=\partial_t(H_i)\mu_{ij}H_j=\frac{\partial\vec H}{\partial t}\cdot\vec B ,
$$

したがって

$$
p_0=-\nabla\cdot\underbrace{(\vec E\times\vec H)}_{\vec S_0}-\frac{\partial}{\partial t}\underbrace{\frac12(\vec D\cdot\vec E+\vec B\cdot\vec H)}_{w_0} .
$$

**運動量の補正**

$$
\vec f_0=\rho_0\vec E+\vec j_0\times\vec B=(\nabla\cdot\vec D)\vec E+\Big(\nabla\times\vec H-\frac{\partial\vec D}{\partial t}\Big)\times\vec B
$$

![図 157](/posts/electrodynamics-note/fig_157.png)

$$
(\nabla\times\vec E)\times\vec D=\nabla\cdot(\vec D\vec E)-\vec E(\nabla\cdot\vec D)-\nabla(\vec E\cdot\vec D)+\vec E\cdot\nabla\vec D,
$$

$$
\nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\quad -\nabla(\vec E\cdot\vec D)+\vec E\cdot\nabla\vec D=-(\nabla\vec E)\cdot\vec D
$$

すると

![図 158](/posts/electrodynamics-note/fig_158.png)

**線形等方　界面　エネルギー・運動量の保存**

エネルギー保存：

![図 14](/posts/electrodynamics-note/fig_14.png)

$$
\hat n\cdot(\vec S_{02}-\vec S_{01})
$$

**界面での運動量保存**

$$
\vec f_0=\rho_0\vec E+\vec j_0\times\vec B=-\frac{\partial(\vec D\times\vec B)}{\partial t}+\nabla\cdot(\vec D\vec E+\vec B\vec H)-(\nabla\vec E)\cdot\vec D-(\nabla\vec H)\cdot\vec B ,
$$

![図 159](/posts/electrodynamics-note/fig_159.png)

![図 160](/posts/electrodynamics-note/fig_160.png)

したがって

$$
\vec f_0-\frac12E^2\nabla\varepsilon+\frac12B^2\nabla\frac1\mu=-\frac{\partial\vec g_0}{\partial t}-\nabla\cdot\overleftrightarrow{\mathcal T}_0
$$

![図 15](/posts/electrodynamics-note/fig_15.png)

*図中の表記：界面对自由电荷的力： = 界面が自由電荷に及ぼす力：、对其积分 = これを積分*

$$
-\hat n\cdot\big(\overleftrightarrow{\mathcal T}_{02}-\overleftrightarrow{\mathcal T}_{01}\big)=\frac{d\vec F}{d\sigma},\qquad \oint(-\nabla\cdot\overleftrightarrow{\mathcal T}_0)\cdot d\vec S=
$$

$$
-\oint d\vec\sigma\cdot\overleftrightarrow{\mathcal T}=\int dV\,\vec f+\frac{d}{dt}\int_V dV\,\vec g
$$

$-\overleftrightarrow{\mathcal T}$ はテンソル力である。$-d\vec S\cdot\overleftrightarrow{\mathcal T}$：運動量の増加率；**表面力** $-d\vec S\cdot\overleftrightarrow{\mathcal T}$。

![図 16](/posts/electrodynamics-note/fig_16.png)

### SR：一般の Lorentz 変換

![図 161](/posts/electrodynamics-note/fig_161.png)

> **【一般の Lorentz 変換】**
> 
> $$\vec r'=\vec r-\frac{\vec v\cdot\vec r}{v^2}\vec v+\gamma\Big(\frac{\vec v\cdot\vec r}{v^2}\vec v-\vec vt\Big)=\vec r+(\gamma-1)\frac{\vec v\cdot\vec r}{v^2}\vec v-\gamma\vec vt,\qquad t'=\gamma\Big(t-\frac{\vec v\cdot\vec r}{c^2}\Big)$$
>

**共変形**：$x_\mu'=a_{\mu\nu}x_\nu$、

![図 162](/posts/electrodynamics-note/fig_162.png)

$$
a_{\mu\nu}=a_{\nu\mu}^*,\qquad AA^{\mathrm T}=1,\qquad A=A^\dagger
$$

![図 163](/posts/electrodynamics-note/fig_163.png)

**時空の平坦性：なぜ Lorentz 変換は線形か**

$x'=f_x(x,t)$、$t'=f_t(x,t)$。$S$ を $x$、$t$ 方向に平行移動する $x\to x+x_0$、$t\to t+t_0$； 時空が一様 $\to$ $S'$ でも対応する平行移動 $x'\to x'+x_0'$、$t'\to t'+t_0'$ がある：

$$
f_x(x,t)+x_0'=f_x(x+x_0,t+t_0),\qquad f_t(x,t)+t_0'=f_t(x+x_0,t+t_0) .
$$

$x=0$、$t=0$：

$$
\begin{cases}f_x(0,0)+x_0'=f_x(x_0,t_0)\\ f_t(0,0)+t_0'=f_t(x_0,t_0)\end{cases}
$$

$$
f_x(x+x_0,t+t_0)-f_x(x_0,t_0)=f_x(x,t)-f_x(0,0),\qquad f_t(x+x_0,t+t_0)-f_t(x_0,t_0)=f_t(x,t)-f_t(0,0)
$$

$g_x(x,t)\equiv f_x(x,t)-f_x(0,0)$：原点をそろえた変換、

$$
g_x(x+x_0,t+t_0)=g_x(x,t)+g_x(x_0,t_0)\qquad\text{線形},\qquad x_\mu'=a_{\mu\nu}x_\nu .
$$

**相対性原理の数学的表現**：$A_\mu'=a_{\mu\nu}A_\nu$、$B_{\mu\nu}'=a_{\mu\mu'}a_{\nu\nu'}B_{\mu'\nu'}$。

物理法則の共変な表現：テンソルで方程式を書く。

### 相対論的力学

$$
S=-m_0c\int_a^b ds\ (\text{間隔}),\qquad ds=c\sqrt{1-v^2/c^2}\,dt,\qquad L=-m_0c^2\sqrt{1-\frac{v^2}{c^2}}
$$

$$
p_i=\frac{\partial L}{\partial v_i}=\frac{m_0v_i}{\sqrt{1-\frac{v^2}{c^2}}}=m_0u_i=m\vec v,\qquad H=\vec p\cdot\vec v-L=mv^2-\big(-m(c^2-v^2)\big)=mc^2
$$

**4 元速度**：

$$
u^\mu=\frac{dx^\mu}{d\tau}=\frac{1}{\sqrt{1-v^2/c^2}}\frac{dx^\mu}{dt}=\frac{(\vec v,ic)}{\sqrt{1-v^2/c^2}}
$$

$\big(\vec A,\frac ic\phi\big)=A_\mu$、質点の作用：

$$
S=-m_0c\int_A^B ds+e\int_A^B dx_\mu A_\mu,\qquad L=-m_0c^2\sqrt{1-\frac{v^2}{c^2}}+e\vec v\cdot\vec A-e\phi,\qquad \vec p=\frac{\partial L}{\partial\vec v}=\vec p_{\text{機械}}+e\vec A
$$

$$
L=-m_0c^2\sqrt{1-v^2/c^2}+e\vec v\cdot\vec A-e\phi,\qquad S=\int_{\tau_1}^{\tau_2}\gamma L\,d\tau,\qquad \gamma L=-m_0c^2\ \cdots
$$

$\dfrac{d}{dt}(\nabla_uL)=\nabla L$：Lorentz 力の方程式に対応する。

![図 164](/posts/electrodynamics-note/fig_164.png)

$$
H=\vec P\cdot\vec u-L=(\vec p+e\vec A)\cdot\vec u+m_0c^2\sqrt{1-u^2/c^2}-e\vec u\cdot\vec A+e\phi=mc^2+e\phi
$$

$$
P_\mu=p_\mu+eA_\mu=\begin{pmatrix}\vec p\\ imc\end{pmatrix}+\begin{pmatrix}e\vec A\\ ie\frac{\phi}{c}\end{pmatrix}=\begin{pmatrix}\vec P\\ i\frac Hc\end{pmatrix}
$$

$$
\frac{\partial(ic\rho)}{ic\,\partial t}+\nabla\cdot\vec j=0,\qquad J_\mu=(\vec j,ic\rho),\qquad \partial_\mu J_\mu=0
$$

**Lorentz 条件**：$\nabla\cdot\vec A+\dfrac{1}{c^2}\dfrac{\partial\varphi}{\partial t}=0$、すなわち $\partial_\mu A_\mu=0$。

**d’Alembert 方程式**

> **【d’Alembert 方程式】**
> 
> $$\nabla^2\vec A-\frac1{c^2}\frac{\partial^2\vec A}{\partial t^2}=-\mu_0\vec j,\qquad \nabla^2\varphi-\frac1{c^2}\frac{\partial^2\varphi}{\partial t^2}=-\frac{\rho}{\varepsilon_0},$$
> 
> $$\Big(\nabla^2-\frac1{c^2}\frac{\partial^2}{\partial t^2}\Big)\Big(\vec A,\frac ic\varphi\Big)=-\mu_0(\vec j,ic\rho),\qquad \Box A_\mu=-\mu_0J_\mu$$
>

**電磁場テンソル**

![図 165](/posts/electrodynamics-note/fig_165.png)

![図 166](/posts/electrodynamics-note/fig_166.png)

**4 次元の力の密度**

点電荷の場合：

![図 167](/posts/electrodynamics-note/fig_167.png)

$$
\frac{dp_\mu}{d\tau}=K_\mu\ \Rightarrow\ K_\mu=\Big(\vec K,\frac ic\vec K\cdot\vec v\Big)=eF_{\mu\nu}U_\nu,\qquad f_\mu=\int d\tau\,\delta^{(4)}(x-x')K_\mu,\qquad f_\mu=F_{\mu\nu}J_\nu
$$

電気量 $e=\iiint\rho\,dV$：

$$
dV'=dV_0,\quad \rho'=\rho_0;\qquad dV=\frac{dV_0}{\gamma},\quad \rho=\gamma\rho_0 .
$$

$$
\partial_iE_i=\rho/\varepsilon_0,\qquad \partial_\mu F_{4\mu}=\frac ic\frac{\rho}{\varepsilon_0}=\frac{J_4}{c^2\varepsilon_0}=\mu_0J_4\quad(J_4=ic\rho),\qquad \partial_\mu F_{\nu\mu}=\mu_0J_\nu
$$

![図 168](/posts/electrodynamics-note/fig_168.png)

$$
(\vec A,0)\longrightarrow(\vec A',0)
$$

$\nabla\cdot\vec E=\rho/\varepsilon_0$、

$$
F_{\mu\nu}'=a_{\mu\mu'}a_{\nu\nu'}F_{\mu'\nu'},\qquad J_\mu'=a_{\mu\mu'}J_{\mu'},\qquad \partial_\mu'=a_{\mu\mu'}\partial_{\mu'}
$$

$$
\frac ci\partial_\mu F_{4\mu}=\frac{J_4}{ic\varepsilon_0}\ \longrightarrow\ \partial_\mu'F_{4\mu}',\qquad \partial_\mu F_{4\mu}=\frac{1}{c^2\varepsilon_0}J_4=\mu_0J_4\ \longrightarrow\ \partial_\mu'F_{4\mu}'=\mu_0J_4'
$$

$$
\partial_\mu'=a_{\mu\nu}\partial_\nu,\qquad F_{4\mu}'=a_{4\rho}a_{\mu\lambda}F_{\rho\lambda},\qquad J_4'=a_{4\rho}J_\rho
$$

したがって

$$
\underbrace{a_{\mu\nu}a_{\mu\lambda}}_{\delta_{\nu\lambda}}a_{4\rho}\,\partial_\nu F_{\rho\lambda}=\mu_0a_{4\rho}J_\rho\ \Longrightarrow\ a_{4\rho}\,\partial_\nu F_{\rho\nu}=a_{4\rho}\,\mu_0J_\rho .
$$

### 質点の力学

**自由粒子**：

$$
S=\int_a^bL\,dt=\int_a^b\gamma L\,d\tau,\qquad \gamma L\equiv-m_0c^2,\qquad L=-m_0c^2/\gamma
$$

**電荷**：

$$
S=\int_a^bL\,dt+e\int_a^bA_\mu dx_\mu\quad\Big(A_4dx_4=\frac{i\phi}{c}\,d(ict)\Big),\qquad L=-m_0c^2\sqrt{1-v^2/c^2}+e\vec v\cdot\vec A-e\phi
$$

$$
\vec P=\frac{\partial L}{\partial\vec v}=\vec p+e\vec A,\qquad \boxed{P_\mu\equiv\Big(\vec P,\frac{iH}{c}\Big)}
$$

$$
H=\vec P\cdot\vec v-L=\frac{m_0v^2}{\sqrt{1-v^2/c^2}}+e\vec v\cdot\vec A+\frac{m_0(c^2-v^2)}{\sqrt{1-v^2/c^2}}-e\vec v\cdot\vec A+e\phi=\frac{m_0c^2}{\sqrt{1-v^2/c^2}}+e\phi
$$

![図 169](/posts/electrodynamics-note/fig_169.png)

ただし

$$
\vec v\times(\nabla\times\vec A)=v_l(-\varepsilon_{ijk}\varepsilon_{klm})(\partial_iA_j)\vec e_m
$$

$$
=(\delta_{im}\delta_{jl}-\delta_{il}\delta_{jm})(\partial_iA_j)v_l\vec e_m=\nabla(\vec v\cdot\vec A)-\vec v\cdot\nabla\vec A,\qquad \nabla(\vec v\cdot\vec A)=\vec e_i(\partial_iA_j)v_j .
$$

$$
\frac{dp_\mu}{d\tau}=(\vec K,K_4),\qquad \vec K=\frac{d\vec p}{d\tau}=\frac{d\vec p}{dt}\frac{dt}{d\tau}=\gamma\vec F
$$

$$
K_4=\frac{dp_4}{d\tau}=\frac ic\frac{d}{d\tau}\sqrt{p^2c^2+m_0^2c^4}=\frac{ic}{2W}\frac{d}{d\tau}(\vec p\cdot\vec p)=\frac{ic}{W}\vec K\cdot\vec p=\frac ic\vec K\cdot\vec v
$$

$$
K_\mu=\gamma\Big(\vec F,\frac ic\vec F\cdot\vec v\Big),\qquad \vec F=e(\vec E+\vec v\times\vec B),
$$

$$
K_\mu=\gamma\Big(e(\vec E+\vec v\times\vec B),\ \frac ic e\vec v\cdot\vec E\Big)=eF_{\mu\nu}U_\nu\ \ \Updownarrow\ \ f_\mu=F_{\mu\nu}J_\nu
$$

**質点**：$\rho(\vec x)=e\,\delta(\vec x-\vec x')$、$\dfrac{d\vec x'}{dt}=\vec v$、$\vec j(\vec x)=\rho(\vec x)\vec v(\vec x)$、$J_\nu=$

$$
f_\mu=F_{\mu\nu}J_\nu=\Big(\rho\vec E+\vec j\times\vec B,\ \frac ic\vec j\cdot\vec E\Big)
$$

![図 170](/posts/electrodynamics-note/fig_170.png)

![図 171](/posts/electrodynamics-note/fig_171.png)

*図中の表記：全 = 全、空间 = 空間*

$$
\Big(\vec F,\frac ic\vec F\cdot\vec v\Big)=\frac{K_\mu}{\gamma}
$$

### 電磁場テンソル

$$
F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu,\qquad F_{ij}=\partial_iA_j-\partial_jA_i,
$$

$$
F_{i4}=\partial_iA_4-\partial_4A_i=\partial_i\frac{i\phi}{c}-\frac{1}{ic}\frac{\partial}{\partial t}A_i=-\frac ic\Big(-\partial_i\phi-\frac{\partial}{\partial t}A_i\Big)=-\frac icE_i
$$

$$
B_k=\varepsilon_{ijk}\partial_iA_j,\qquad \varepsilon_{ijk}B_k=\varepsilon_{ijk}\varepsilon_{kmn}\partial_mA_n=\partial_iA_j-\partial_jA_i
$$

**Maxwell 方程式**

$$
\nabla\cdot\vec E=\rho/\varepsilon_0,\qquad \nabla\times\vec B-\varepsilon_0\mu_0\frac{\partial\vec E}{\partial t}=\mu_0\vec j\qquad\Longrightarrow\qquad \partial_\nu F_{\mu\nu}=\mu_0J_\mu
$$

$$
\nabla\cdot\vec B=0,\qquad \nabla\times\vec E+\frac{\partial\vec B}{\partial t}=0
$$

$$
\varepsilon_{ijk}B_k=F_{ij}:\qquad \partial_1F_{23}+\partial_2F_{31}+\partial_3F_{12}=\partial_1B_1+\partial_2B_2+\partial_3B_3=0
$$

> **【Maxwell 方程式（共変形）】**
> 
> $$\partial_\nu F_{\mu\nu}=\mu_0J_\mu,\qquad \partial_\lambda F_{\mu\nu}+\partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}=0$$
>

![図 172](/posts/electrodynamics-note/fig_172.png)

**点電荷とその流れは特別な場合**

$$
\rho(\vec r,\vec r')=e\,\delta(\vec r-\vec r'),\qquad \vec j(\vec r,\vec r')=\rho(\vec r,\vec r')\vec v
$$

$$
e\,dx_\mu=e\,\delta(\vec r-\vec r')\,d\tau\,dx_\mu=\rho\,d\tau\,dx_\mu=\rho\frac{dx_\mu}{dt}dt\,d\tau=j_\mu\,dt\,d\tau,\qquad J_\mu\equiv\rho\frac{dx_\mu}{dt}=(\vec j,ic\rho)
$$

$$
\int_a^bdx_\mu\,eA_\mu=\int j_\mu\,dt\,d\tau\,A_\mu=\int dt\,d\tau\,(\vec A\cdot\vec j-\phi\rho),\qquad 0=\int j_\mu\,dt\,d\tau\,\partial_\mu\chi=-\int dt\,d\tau\,(\partial_\mu j_\mu)\chi
$$

$A_\mu\to A_\mu+\partial_\mu\chi$ に対する不変性を保つために

### 作用から Lorentz 力を直接導く

$$
S=-m_0c\int ds+e\int dx_\mu A_\mu=-m_0c\int\sqrt{-dx_\mu dx_\mu}+e\int dx_\mu A_\mu
$$

![図 173](/posts/electrodynamics-note/fig_173.png)

>
> $$m_0\,dU_\mu=e\,dx_\nu F_{\mu\nu},\qquad \frac{dp_\mu}{d\tau}=eF_{\mu\nu}U_\nu$$
>

$$
\nabla\cdot\vec E=\rho/\varepsilon_0,\qquad \nabla\times\vec B-\varepsilon_0\mu_0\frac{\partial\vec E}{\partial t}=\mu_0\vec j
$$

![図 174](/posts/electrodynamics-note/fig_174.png)

$$
\vec E\leftrightarrow c^2\vec D,\qquad \vec B\leftrightarrow\vec H,\qquad \mu_0\rho\leftrightarrow\rho_0,\qquad \mu_0\vec j\leftrightarrow\vec j_0
$$

$$
G_{\mu\nu}=\begin{pmatrix}0&H_3&-H_2&-icD_1\\ -H_3&0&H_1&-icD_2\\ H_2&-H_1&0&-icD_3\\ icD_1&icD_2&icD_3&0\end{pmatrix},\qquad G_{ij}=\varepsilon_{ijk}H_k,\quad G_{4i}=icD_i,
$$

$$
\partial_\mu G_{\mu\nu}=J_{0\mu},\quad J_{0\mu}=(\vec j_0,ic\rho_0)
$$

**Maxwell 方程式**

>
> $$\begin{aligned} &\nabla\cdot\vec D=\rho_0,\quad \nabla\times\vec H-\frac{\partial\vec D}{\partial t}=\vec j_0 &&\Longleftrightarrow\quad \partial_\mu G_{\mu\nu}=J_{0\nu}\\ {}&\nabla\times\vec E+\frac{\partial\vec B}{\partial t}=0,\quad \nabla\cdot\vec B=0 &&\Longleftrightarrow\quad \partial_{(\lambda}F_{\mu\nu)}=0 \end{aligned}$$
>

$$
f_\mu=F_{\mu\nu}J_\nu=\Big(\underbrace{\rho\vec E+\vec j\times\vec B}_{\vec f},\ \underbrace{\frac{i\vec j\cdot\vec E}{c}}_{i\dot W/c}\Big)
$$

![図 175](/posts/electrodynamics-note/fig_175.png)

*図中の表記：能量守恒 = エネルギー保存、动量守恒 = 運動量保存*

組み合わせると：

![図 176](/posts/electrodynamics-note/fig_176.png)

$$
(f_1\ \ f_2\ \ f_3\ \ f_4)=\Big(\partial_1\ \ \partial_2\ \ \partial_3\ \ \frac{\partial}{ic\,\partial t}\Big)\big(\quad\big)
$$

$$
\Big(\vec f,\frac ic\vec j\cdot\vec E\Big)=\Big(\nabla,-\frac{i\partial}{c\,\partial t}\Big) \begin{pmatrix}-\overleftrightarrow{\mathcal T}&-\frac ic\vec S\\ -ic\vec g&w\end{pmatrix}
$$

$$
f_\mu=\partial_\nu T_{\mu\nu}\qquad\Big(\overleftrightarrow F\cdot\overleftrightarrow F-\frac14(\overleftrightarrow F:\overleftrightarrow F)\overleftrightarrow I\Big)
$$

> **【エネルギー・運動量テンソル】**
> 
> $$T_{\mu\nu}=\frac1{\mu_0}\Big(F_{\mu\alpha}F_{\alpha\nu}+\frac14F_{\alpha\sigma}F_{\alpha\sigma}\delta_{\mu\nu}\Big)$$
> 
> $$\overleftrightarrow{\mathcal T}=w\overleftrightarrow I-\varepsilon_0\vec E\vec E-\frac1{\mu_0}\vec B\vec B,\qquad \mathcal T_{ij}=\Big(\frac12\varepsilon_0E^2+\frac1{2\mu_0}B^2\Big)\delta_{ij}-\varepsilon_0E_iE_j-\frac1{\mu_0}B_iB_j$$
> 
> $$\vec S=\frac1{\mu_0}\vec E\times\vec B,\qquad \vec g=\varepsilon_0\vec E\times\vec B,\qquad w=\frac12\varepsilon_0E^2+\frac1{2\mu_0}B^2$$
>

$$
S=\int dt\,d\tau\Big[-\frac1{4\mu_0}F_{\mu\nu}F_{\mu\nu}+j_\mu A_\mu\Big]
$$

![図 177](/posts/electrodynamics-note/fig_177.png)

**$J_\mu$ を与える**

$$
S=\int dt\,d\tau\Big[-\frac1{4\mu_0}F_{\mu\nu}F_{\mu\nu}+J_\mu A_\mu\Big],\qquad \delta S\ \Leftrightarrow\ \partial_\mu F_{\mu\nu}=-\mu_0J_\nu
$$

$$
\partial_iF_{ij}+\partial_4F_{4j},\qquad \varepsilon_{ijk}B_k,\qquad -\nabla\times\vec B=-\mu_0\vec j
$$

**場の強さの座標系変換**

$$
F_{\mu\nu}'=a_{\mu\mu'}a_{\nu\nu'}F_{\mu'\nu'},\qquad \vec E_\parallel'=\vec E_\parallel,\qquad \vec B_\parallel'=
$$

![図 178](/posts/electrodynamics-note/fig_178.png)

$$
\partial_\nu G_{\mu\nu}=J_{0\mu},\qquad \partial_\nu F_{\mu\nu}=\mu_0J_\mu,\qquad J_\mu-J_{0\mu}=J_\mu'=\partial_\nu\Big(\frac1{\mu_0}F_{\mu\nu}-G_{\mu\nu}\Big)
$$

$$
F_{ij}=\varepsilon_{ijk}B_k,\quad F_{4i}=\frac icE_i;\qquad G_{ij}=\varepsilon_{ijk}H_k,\quad G_{4i}=
$$

### エネルギー・運動量の保存　共変形

![図 179](/posts/electrodynamics-note/fig_179.png)

![図 180](/posts/electrodynamics-note/fig_180.png)

**$T_{\mu\nu}$ と $F_{\mu\nu}$ の関係**

$$
\partial_\mu F_{\mu\nu}=-\mu_0J_\nu,\qquad \partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0,\qquad f_\mu\equiv F_{\mu\nu}J_\nu
$$

![図 181](/posts/electrodynamics-note/fig_181.png)

したがって

>
> $$f_\mu=\partial_{\mu'}T_{\mu'\mu},\qquad T_{\mu'\mu}=-\frac1{\mu_0}\Big(F_{\nu\mu'}F_{\nu\mu}-\frac14F_{\nu\mu''}F_{\nu\mu''}\delta_{\mu\mu'}\Big)$$
>

$$
T_{ij}=-\frac1{\mu_0}\Big(F_{\nu i}F_{\nu j}-\frac14F_{\alpha\sigma}F_{\alpha\sigma}\delta_{ij}\Big)
$$

![図 182](/posts/electrodynamics-note/fig_182.png)

$$
F_{ij}=\varepsilon_{ijk}B_k,\qquad F_{ij}=\varepsilon_{ijl}B_l,\qquad \varepsilon_{jli}\varepsilon_{ijk},\qquad \delta_{jj}\delta_{lk},\qquad (\delta_{ji}\delta_{ml}-\delta_{jl}\delta_{mi})B_lB_m
$$

![図 183](/posts/electrodynamics-note/fig_183.png)

$$
-\Big(w\overleftrightarrow I-\Big(\varepsilon_0\vec E\vec E+\frac1{\mu_0}\vec B\vec B\Big)\Big)=-\overleftrightarrow{\mathcal T}
$$

したがって $\vec f$

![図 184](/posts/electrodynamics-note/fig_184.png)

![図 185](/posts/electrodynamics-note/fig_185.png)

![図 186](/posts/electrodynamics-note/fig_186.png)

$$
(-\overleftrightarrow{\mathcal T}\times\vec r)_{ij}=(\vec r\times\overleftrightarrow{\mathcal T})_{ij}
$$

![図 187](/posts/electrodynamics-note/fig_187.png)

$$
i\neq m;\qquad i=m:\ -2\mathcal T_{im}=\mathcal T_{ll}-\mathcal T_{mi}
$$

$$
\nabla\cdot\overleftrightarrow R=\vec r\times\nabla\cdot\overleftrightarrow{\mathcal T}
$$

---
## Part.4　電磁波の伝播

試験まであと一週間。先週の一般相対論は大惨事で、期末全体がもうダメな気がする……。

anyway、電磁気学ノートいくよ～

**真空の場合**：$\mu=\mu_0$、$\varepsilon=\varepsilon_0$、

$$
\Big(\nabla^2-\frac1{c^2}\frac{\partial^2}{\partial t^2}\Big)\vec E=0,\qquad \Big(\nabla^2-\frac1{c^2}\frac{\partial^2}{\partial t^2}\Big)\vec B=0
$$

**量子論的な見方**：

![図 188](/posts/electrodynamics-note/fig_188.png)

真空中の電磁波の波動方程式を書き直すと：

$$
(-\vec p\cdot\vec p+E^2/c^2)\vec B=0,\qquad (-\vec p\cdot\vec p+E^2/c^2)\vec E=0
$$

相対論：$E^2/c^2-\vec p\cdot\vec p=m^2c^2\ \Rightarrow\ m_{\text{光子}}=0$。

**一様媒質**：この形の解が次を満たすことを示そう

$$
\left\{\begin{aligned}\vec E(\vec r,t)&=\vec E\Big(t-\frac{\hat n\cdot\vec r}{v}\Big)\\ \vec B(\vec r,t)&=\vec B\Big(t-\frac{\hat n\cdot\vec r}{v}\Big)\end{aligned}\right.\qquad |\hat n|=1
$$

これは $\hat n$ に沿って伝播する電磁波の解であることがわかる。

![図 189](/posts/electrodynamics-note/fig_189.png)

**Discussion**

① 与えられた時刻では、等値面は $\hat n$ に垂直な平面である：$\vec r_\perp\cdot\hat n=0$、$\hat n\cdot\vec r=\hat n\cdot(\vec r+\vec r_\perp)$。等値面は速度 $v$ で $\hat n$ に沿って運動する。

② 二つの時刻 $t_1< t_2$ で、等値面が $\vec r_1$ から $\vec r_2$ へ移るとすると：

$$
t_1-\frac{\hat n\cdot\vec r_1}{v}=t_2-\frac{\hat n\cdot\vec r_2}{v}\ \to\ v=\hat n\cdot\Big(\frac{\vec r_2-\vec r_1}{t_2-t_1}\Big)
$$

上の解に対しては：

$$
\nabla\times\vec E=\nabla\Big(t-\frac{\vec r\cdot\hat n}{v}\Big)\times\frac{\partial\vec E}{\partial t}=-\frac{\hat n}{v}\times\frac{\partial\vec E}{\partial t}=-\frac{\partial\vec B}{\partial t}
$$

### 定常波動方程式 & 平面波解

（一様な）**導体**：$\vec j=\gamma\vec E$；$\gamma=0$ は理想的な絶縁媒質。

$$
\frac{\partial\rho}{\partial t}=-\nabla\cdot\vec j=-\nabla\cdot(\gamma\vec E)=-\frac\gamma\varepsilon\nabla\cdot\vec D=-\frac\gamma\varepsilon\rho,\qquad \text{すると}\ \rho(t)=\rho(0)\,e^{-\frac\gamma\varepsilon t}
$$

導体中では電荷密度の減衰が非常に速い $\to$ 電荷は表面にだけ分布する。2 つの場合がある：

$$
\left\{\begin{aligned}{}&\gamma\sim0\ (\text{絶縁体}):\ \rho(0)=0,\ \text{電荷を置かない}\\ {}&\gamma\gg\varepsilon\omega:\ \text{減衰が速い}\end{aligned}\right.
$$

**定常電磁波** $\to$ 応答は周波数に依存する：

![図 17](/posts/electrodynamics-note/fig_17.png)

*図中の表記：要求 = 要請、定态解 = 定常解、振幅 = 振幅、代入物质 = 物質に代入、电磁方程 = 電磁方程式*

![図 190](/posts/electrodynamics-note/fig_190.png)

*図中の表記：无自由电荷 = 自由電荷なし*

![図 191](/posts/electrodynamics-note/fig_191.png)

$k^2\equiv\omega^2\mu\varepsilon+i\omega\mu\gamma$ とおくと、次が成り立つ

> **【Helmholtz 方程式】**
> 
> > $$\left\{\begin{aligned}{}&(\nabla^2+k^2)\vec E=0\\ {}&\nabla\cdot\vec E=0\\ {}&\vec B=-\frac i\omega\nabla\times\vec E\end{aligned}\right. \qquad\qquad \left\{\begin{aligned}{}&(\nabla^2+k^2)\vec B=0\\ {}&\nabla\cdot\vec B=0\\ {}&\vec E=\frac{1}{\mu(\gamma-i\omega\varepsilon)}\nabla\times\vec B\end{aligned}\right.$$
>

$\vec E$ と $\vec B$ の役割を入れ替えてもよく、両者は独立ではない。導体の電気伝導率 $\gamma$ は $\varepsilon$ の虚部に吸収できる：$\varepsilon\to\varepsilon+i\dfrac\gamma\omega$。

**解の推測**：

![図 192](/posts/electrodynamics-note/fig_192.png)

*図中の表記：振幅 = 振幅、平面波解 = 平面波解*

$$
\vec k\cdot\vec k\equiv k^2=\omega^2\mu\varepsilon+i\omega\mu\gamma
$$

$\vec k=\vec k_R+i\vec k_I$：$\vec k$ は今や複素数でもよく、振幅も複素数でよい。

$$
t-\frac{\vec k}{\omega}\cdot\vec r=t-\frac{\hat n\cdot\vec r}{v},\qquad \text{}\hat n=\frac{\vec k}{k},\ v=\omega/k\ \text{とおけばよい}
$$

$\vec E_0$、$\vec B_0$：複素振幅。$E_{0n}=\|E_{0n}\|e^{i\delta_{En}}$、$B_{0n}=\|B_{0n}\|e^{i\delta_{Bn}}$（$n=1,2,3$ は三つの成分）。したがって

![図 193](/posts/electrodynamics-note/fig_193.png)

*図中の表記：振幅 = 振幅、相位因子 = 位相因子*

**Note**：

- 与えられた時刻 $t$ で、等位相面は $\vec k_R$ に垂直である：$\vec k_R\cdot\vec r=\vec k_R\cdot(\vec r+\vec r_\perp)\ \to\ \vec r_\perp\cdot\vec k_R=0$。

- 等位相面は $v_\varphi=\omega/k_R$ で $\vec k_R$ の方向に運動する：$v_\varphi=\dfrac{\vec r_2-\vec r_1}{t_2-t_1}\cdot\dfrac{\vec k_R}{k_R}$。

位相が等しい $\to$ $-\omega t_1+\vec k_R\cdot\vec r_1=-\omega t_2+\vec k_R\cdot\vec r_2$、よって

$$
1=\frac{\vec k_R}{\omega}\cdot\frac{\vec r_2-\vec r_1}{t_2-t_1}=\frac{k_R}{\omega}\frac{\vec k_R}{k_R}\cdot\frac{\vec r_2-\vec r_1}{t_2-t_1}=\frac{k_R}{\omega}v_\varphi .
$$

$\vec k_I=0$：等位相面がそのまま**等値面**になる；成分の振幅は $\|E_{0n}\|e^{-\vec k_I\cdot\vec r}$、位相因子は $e^{i(\vec k_R\cdot\vec r-\omega t+\delta_{En})}$。$\vec E$ は完全に同じである。

$\vec k_I\neq0$：**等値領域**

$$
\left\{\begin{aligned}\vec k_R\cdot\vec r&=\text{Const}\\ \vec k_I\cdot\vec r&=\text{Const}\end{aligned}\right.\ \to\ \text{一般には一本の線}
$$

$\vec k_I$ の方向には $\|E_{0n}\|e^{-\vec k_I\cdot\vec r}$ により、振幅が最も速く減衰する。

**波数ベクトル**：$\vec k_R$ は位相の伝播方向、$\vec k_I$ は減衰が最大となる方向。

なぜなら

$$
k^2=\omega^2\mu\varepsilon+i\omega\mu\gamma=\vec k\cdot\vec k=\underbrace{(k_R^2-k_I^2)}_{=\ \omega^2\mu\varepsilon}+\underbrace{2i\vec k_R\cdot\vec k_I}_{=\ i\omega\mu\gamma} ,
$$

だから常に $\vec k_R\cdot\vec k_I>0$ であり、位相の伝播方向に沿って振幅は必ず減衰する。

絶縁媒質 $\gamma=0$ では $k_I=0$：吸収はなく、エネルギーは失われない。

**浸透深さ** $\delta$：

$$
\delta=\frac{k_R}{\vec k_I\cdot\vec k_R}=\frac{2k_R}{\omega\mu\gamma}
$$

$k_I$ は $\omega$ に依存する $\to$ 物質による特定周波数の電磁波の吸収を反映している。

**振幅**：複素振幅 $\vec E_0$、$\vec B_0$ は次を満たす

$$
\vec k\cdot\vec E_0=0,\qquad \vec B_0=\frac{\vec k}{\omega}\times\vec E_0
$$

$k_I=0$：$\vec k$、$\vec E_0$、$\vec B_0$ は右手系をなし、$B_0=\dfrac k\omega E_0$、**$\vec B$ と $\vec E$ は同位相**。

$k_I\neq0$：右手系の関係は成り立たず、$\vec B$ と $\vec E$ の位相は異なる。

$$
\vec k=\vec k_R+i\vec k_I,\qquad \vec E_0=\vec E_{0R}+i\vec E_{0I},\qquad \vec B_0=\vec B_{0R}+i\vec B_{0I}
$$

これで $\vec k\cdot\vec E_0=0$、$\vec B_0=\dfrac{\vec k}{\omega}\times\vec E_0$ を書き下すと、関係は複雑になる。

### 偏光

とりあえず電磁波の $\vec k$ が実数の場合だけを考える。$\vec k$ が実数なので $\vec k=k\vec e_z$ とおく。$\vec B_0=\frac1\omega\vec k\times\vec E_0$ だから、$\vec E_0$ を解析すれば十分である。すると $\vec E_0$ は $x$-$y$ 平面内にある：

$$
\vec E_0=\|E_{0x}\|e^{i(kz-\omega t+\delta_{Ex})}\vec e_x+\|E_{0y}\|e^{i(kz-\omega t+\delta_{Ey})}\vec e_y
$$

実部を解析すると：

$$
\left\{\begin{aligned}\mathrm{Re}(E_{0x})&=\|E_{0x}\|\cos(kz-\omega t+\delta_{Ex})\\ \mathrm{Re}(E_{0y})&=\|E_{0y}\|\cos(kz-\omega t+\delta_{Ey})\end{aligned}\right.
$$

![図 18](/posts/electrodynamics-note/fig_18.png)

> **【偏光】**
> 
> > $$\left\{\begin{aligned} &\delta_{Ex}-\delta_{Ey}=0\ \text{or}\ \pi && \text{直線偏光}\\ {}&\|E_{0x}\|=\|E_{0y}\|,\quad \delta_{Ex}-\delta_{Ey}=\begin{cases}\pi/2&\text{左回り}\\ 3\pi/2&\text{右回り}\\ \text{不定}&\text{自然光}\end{cases}\\ {}&\text{otherwise} && \text{楕円偏光} \end{aligned}\right.$$
>

### エネルギー密度、エネルギー流密度

$$
w_e=\frac12\varepsilon\vec E_R\cdot\vec E_R,\qquad w_m=\frac1{2\mu}\vec B_R\cdot\vec B_R,\qquad \vec S=\frac1\mu\vec E_R\times\vec B_R
$$

実際の電磁場は、デフォルトでは実部をとる。

**具体的な計算**：

![図 194](/posts/electrodynamics-note/fig_194.png)

![図 195](/posts/electrodynamics-note/fig_195.png)

ここで関心があるのは**時間平均の効果**である：

$$
\overline{\cos^2(\vec k_R\cdot\vec r-\omega t+\delta_{Ei})}=\overline{\cos^2(\vec k_R\cdot\vec r-\omega t+\delta_{Bi})}=\frac12
$$

$$
\overline{\cos(\vec k_R\cdot\vec r-\omega t+\delta_{En})\cos(\vec k_R\cdot\vec r-\omega t+\delta_{Bm})}=\frac12\cos(\delta_{En}-\delta_{Bm})
$$

したがって

$$
\overline{\vec E_R\cdot\vec E_R}=\frac12\sum_{n=1}^3\|E_{0n}\|^2e^{-2\vec k_I\cdot\vec r}=\frac12\mathrm{Re}(\vec E\cdot\vec E^*),
$$

$$
\overline{\vec B_R\cdot\vec B_R}=\frac12\mathrm{Re}(\vec B\cdot\vec B^*),\qquad \overline{\vec E_R\times\vec B_R}=\frac12\mathrm{Re}(\vec E\times\vec B^*)
$$

![図 196](/posts/electrodynamics-note/fig_196.png)

絶縁体では $\vec k=\vec k^*$、$\vec k\cdot\vec E=0$ なので $\overline{w_e}=\overline{w_m}$；導体では $\overline{w_e}\neq\overline{w_m}$。

![図 197](/posts/electrodynamics-note/fig_197.png)

## 3.3　界面での電磁波の反射 & 屈折

**境界条件**

入射波：$\vec A_1=\vec A_{10}e^{i(\vec k_1\cdot\vec r-\omega t)}$；屈折波：2、$\omega_2$；反射波：3、$\omega_3$。$\vec A\subset(\vec E,\vec H)$。

$$
k_{2R}^2-k_{2I}^2=\mu_2\varepsilon_2\omega_2^2,\qquad \vec k_{2R}\cdot\vec k_{2I}=\frac12\omega_2\mu_2\gamma_2
$$

![図 19](/posts/electrodynamics-note/fig_19.png)

*図中の表記：令 = とおく、方向为 = 方向は、界面 = 界面、入射 = 入射、反射 = 反射、透射 = 透過、假设入射介质 = 入射媒質を仮定、为绝缘介质 = は絶縁媒質*

既知：$\underbrace{\vec k_1,\omega,\vec A_{10}}_{\text{入射波}}$、$\underbrace{\mu_1,\varepsilon_1,\gamma_1,\mu_2,\varepsilon_2,\gamma_2}_{\text{2 種類の媒質}}$；求めるもの：$\underbrace{\vec k_2,\vec k_3,\omega_2,\omega_3,\vec A_{20},\vec A_{30}}_{\text{反射波、屈折波}}$。

境界条件：

$$
\hat n\times(\vec E_2-\vec E_1)=0,\qquad \hat n\times(\vec H_2-\vec H_1)=\vec i_c,\qquad \hat n\cdot(\vec D_2-\vec D_1)=\sigma_f,\qquad \hat n\cdot(\vec B_2-\vec B_1)=0
$$

$\vec i_c=0$、$\sigma_f=0$ とおくと、$\hat n\times(\vec A_1+\vec A_3)=\hat n\times\vec A_2$：

$$
\hat n\times\big[\vec A_{10}e^{i(k_{1x}x+k_{1y}y-\omega t)}+\vec A_{30}e^{i(k_{3x}x+k_{3y}y-\omega_3t)}\big]=\hat n\times\vec A_{20}e^{i(k_{2x}x+k_{2y}y-\omega_2t)}\qquad\forall(x,y,t)
$$

![図 198](/posts/electrodynamics-note/fig_198.png)

*図中の表記：振幅 = 振幅*

前の三つの式：位相；$k_{2x}$、$k_{2y}$：これらも $x$、$y$ 平面に沿って減衰してはならず、$z$ 方向はない。

**反射波**：$\omega_3=\omega$、$k_3=k_1$（虚部なし）、$k_{3x}=k_{1x}$、$\theta_1=\theta_3$。

![図 20](/posts/electrodynamics-note/fig_20.png)

**透過波**：$\omega_2=\omega$、

$$
\left\{\begin{aligned}k_{2Rx}&=\sqrt{\mu_1\varepsilon_1}\,\omega\sin\theta,\quad k_{2Ix}=0\\ k_{2Ry}&=k_{2Iy}=0\end{aligned}\right.\qquad\text{}z\text{ 方向の情報が欠けている。}
$$

（$k_3=k_1$ と同様に）次が成り立つ

$$
\left\{\begin{aligned}{}&k_{2R}^2-k_{2I}^2=\mu_2\varepsilon_2\omega_2^2\\ {}&\vec k_{2R}\cdot\vec k_{2I}=\frac12\omega_2\mu_2\gamma_2\end{aligned}\right.\qquad\text{$z$ 方向の $\vec k$ の決定に用いる}
$$

![図 199](/posts/electrodynamics-note/fig_199.png)

$\to$ これにより $k_{2Rz},k_{2Iz}\in\mathbb R$ が解ける：

![図 200](/posts/electrodynamics-note/fig_200.png)

### 絶縁媒質中の透過波

媒質 2 が電気を通さない、$\gamma_2=0$ ならば、$n\equiv\sqrt{\mu_r\varepsilon_r}=c\sqrt{\mu\varepsilon}$（屈折率）、

$$
k_2=\sqrt{\mu_2\varepsilon_2}\,\omega=\frac{n_2}{c}\omega,\qquad \frac{k_2}{k_1}=\frac{n_2}{n_1}
$$

![図 201](/posts/electrodynamics-note/fig_201.png)

*図中の表記：暂时保留 = しばらく保留*

① $\mu_2\varepsilon_2\geq\mu_1\varepsilon_1\Rightarrow n_2\geq n_1$、光学的に疎 $\to$ 密：

$$
k_{2Rz}=\omega\sqrt{\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1},\qquad k_{2Iz}=0\qquad\text{減衰なし}
$$

**屈折の法則** $n_2\sin\theta_2=n_1\sin\theta_1$ が成り立つ。

② $\mu_2\varepsilon_2<\mu_1\varepsilon_1\Rightarrow n_2< n_1$、光学的に密 $\to$ 疎：

$$
k_{2Rz}=\omega\sqrt{\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1},\qquad k_{2Iz}=0\qquad\text{減衰なし}
$$

そして $\sin\theta_1>\sqrt{\dfrac{\mu_2\varepsilon_2}{\mu_1\varepsilon_1}}=\dfrac{n_2}{n_1}$ のとき、

![図 202](/posts/electrodynamics-note/fig_202.png)

したがって透過波は

![図 203](/posts/electrodynamics-note/fig_203.png)

*図中の表記：方向衰减 = 方向に減衰、方向传播 = 方向に伝播*

> **【全反射のときの透過波】**
> 
> > $$\vec A_2=\vec A_{20}\,e^{-\omega\sqrt{\mu_1\varepsilon_1\sin^2\theta_1-\mu_2\varepsilon_2}\,z}\,e^{i(\sqrt{\mu_1\varepsilon_1}\,\omega\sin\theta_1x-\omega t)}$$
>

### 導電媒質中の透過波

$\gamma\neq0$、透過波 $\vec A_2=\vec A_{20}e^{-k_{2Iz}z}e^{i(k_{2Rx}x+k_{2Rz}z-\omega t)}$。

$$
k_{2Rx}=\sqrt{\mu_1\varepsilon_1}\,\omega\sin\theta_1,\qquad k_{2Ix}=0,\qquad k_{2Ry}=k_{2Iy}=0
$$

これは先に行った一般的な議論の結論である：

>
> > $$\begin{aligned} k_{2Rz}&=\frac1{\sqrt2}\sqrt{(\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1)\omega^2+\sqrt{(\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1)^2\omega^4+\mu_2^2\gamma_2^2\omega^2}}\\ k_{2Iz}&=\frac{\omega\mu_2\gamma_2}{\sqrt2\sqrt{(\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1)\omega^2+\sqrt{(\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1)^2\omega^4+\mu_2^2\gamma_2^2\omega^2}}} \end{aligned}$$
>

等位相面は上で求めた $\vec k_{2R}=k_{2Rx}\vec e_x+k_{2Rz}\vec e_z$ の方向に伝播する；周波数 $\omega$、速さは

$$
v=\frac{\omega}{k_{2R}}=\frac{\omega}{\sqrt{k_{2Rx}^2+k_{2Rz}^2}} .
$$

$\vec k_{2I}=k_{2Iz}\vec e_z$ なので、振幅は $z$ 方向にのみ減衰する。

### 反射波・透過波の振幅

二つの場合に分ける：

![図 21](/posts/electrodynamics-note/fig_21.png)

*図中の表記：垂直平面方向 = 平面に垂直な方向、平面内 = 平面内*

![図 204](/posts/electrodynamics-note/fig_204.png)

*図中の表記：给出振幅限制 = 振幅への制約を与える*

$\vec B$ は $\vec E$ から独立ではない：

$$
\vec B_{30}=\frac{\vec k_3}{\omega}\times\vec E_{30},\qquad \vec B_{20}=\frac{\vec k_2}{\omega}\times\vec E_{20}
$$

**電場が入射面内にある場合**

$$
\vec E_{10}=E_{10}(\vec e_x\cos\theta_1-\vec e_z\sin\theta_1),\qquad \vec B_{10}=\frac{\vec k_1}{\omega}\times\vec E_{10}=\frac{k_1}{\omega}E_{10}\vec e_y
$$

境界条件 $\vec E_{10t}+\vec E_{30t}=\vec E_{20t}$、$\vec H_{10t}+\vec H_{30t}=\vec H_{20t}$ より、

![図 205](/posts/electrodynamics-note/fig_205.png)

1 行目：$x$-$y$ 平面の $\vec E$；2 行目：$x$-$y$ 平面の $\vec H$。

①：

![図 206](/posts/electrodynamics-note/fig_206.png)

また $E_{30y}=E_{20y}$ $\to$ $E_{30y}=E_{20y}=0$ $\to$ $B_{30x}=B_{20x}=0$。

次のようにおく：

![図 207](/posts/electrodynamics-note/fig_207.png)

屈折波の $\vec e_{2\parallel}$ も複素数になりうる。入射面内で光線の伝播方向に垂直な方向の単位ベクトルとみなす。「$\parallel$」は入射面内であることを表す。

![図 22](/posts/electrodynamics-note/fig_22.png)

すると（$E_{20y}=0$）

![図 208](/posts/electrodynamics-note/fig_208.png)

②：

$$
\to\ \frac{\mu_1}{\mu_2}\frac{k_2^2}{k_1k_{2z}}E_{20x}+\frac1{\cos\theta_1}E_{30x}=E_{10},\qquad E_{20x}-E_{30x}=E_{10}\cos\theta_1
$$

![図 209](/posts/electrodynamics-note/fig_209.png)

したがって

>
> > $$\vec E_{20\parallel}=\frac{2\cos\theta_1}{\frac{k_{2z}}{k_2}+\frac{k_2\mu_1}{k_1\mu_2}\cos\theta_1}E_{10\parallel}\vec e_{2\parallel},\qquad \vec E_{30\parallel}=\frac{-\frac{k_{2z}}{k_2}+\frac{k_2\mu_1}{k_1\mu_2}\cos\theta_1}{\frac{k_{2z}}{k_2}+\frac{k_2\mu_1}{k_1\mu_2}\cos\theta_1}E_{10}\vec e_{3\parallel}$$
>

$\gamma_2=0$、$\mu_1=\mu_2$ のとき：

$$
E_{20\parallel}=\frac{2\sin\theta_2\cos\theta_1}{\sin\theta_2\cos\theta_2+\sin\theta_1\cos\theta_1}E_{10\parallel},
$$

$$
E_{30\parallel}=\frac{\tan(\theta_1-\theta_2)}{\tan(\theta_1+\theta_2)}E_{10\parallel}=\frac{-\sin\theta_2\cos\theta_2+\sin\theta_1\cos\theta_1}{\sin\theta_2\cos\theta_2+\sin\theta_1\cos\theta_1}E_{10\parallel}
$$

$E_{30\parallel}=\dfrac{\tan(\theta_1-\theta_2)}{\tan(\theta_1+\theta_2)}E_{10\parallel}$ について：

![図 210](/posts/electrodynamics-note/fig_210.png)

*図中の表記：时 = 時、与 = と、同号，无半波损失 = 同符号・半波損失なし、反号 = 逆符号*

後の二つの符号が反転する場合：半波損失。

次の式について

$$
E_{20\parallel}=\frac{2\cos\theta_1\sin\theta_2}{\sin(\theta_1+\theta_2)\cos(\theta_1-\theta_2)}E_{10\parallel}=\begin{cases}\dfrac{2n_1}{n_1+n_2}&\theta_1\to0\\ 0&\theta_1\to\dfrac\pi2\end{cases}\qquad\text{半波損失なし}
$$

$\vec E_{10}=E_{10}\vec e_2$、$\vec B_{10}=\dfrac{\vec k_1}{\omega}\times\vec E_{10}=-\dfrac{k_1}{\omega}E_{10}\vec e_{1\parallel}$ に対して、次を得る

>
> > $$E_{20\perp}=\frac{2}{1+\frac{\mu_1k_{2z}}{\mu_2k_1\cos\theta_1}}E_{10\perp},\qquad E_{30\perp}=\frac{1-\frac{\mu_1k_{2z}}{\mu_2k_1\cos\theta_1}}{1+\frac{\mu_1k_{2z}}{\mu_2k_1\cos\theta_1}}E_{10\perp}$$
>

$\gamma_2=0$、$\mu_1=\mu_2$。反射波：

![図 211](/posts/electrodynamics-note/fig_211.png)

*図中の表記：可能半波损失 = 半波損失の可能性あり、半波损失 = 半波損失*

透過波：

![図 212](/posts/electrodynamics-note/fig_212.png)

*図中の表記：无半波损失 = 半波損失なし*

$\vec E_{30}$ 反射波、$\theta_1=0$：右旋 $\Leftrightarrow$ 左旋。$\vec E_{20}$ 透過波、$\theta_1=0$：旋光性は変わらない。

### 反射波・透過波のエネルギー流

$$
\overline{\vec S}=\frac1{2\mu\omega}\mathrm{Re}\big[\vec k(\vec E\cdot\vec E^*)-\vec E(\vec k\cdot\vec E^*)\big]
$$

$\hookrightarrow$ 入射波（$\vec k_1=\vec k_1^*$、$\vec k_1\cdot\vec E_{10}=0$）に対しては：

![図 213](/posts/electrodynamics-note/fig_213.png)

$$
\overline{\vec S_{1\parallel}}=\frac{\vec k_1}{2\mu\omega}E_{10\parallel}E_{10\parallel}^*,\qquad \overline{\vec S_{1\perp}}=\frac{\vec k_1}{2\mu\omega}E_{10\perp}E_{10\perp}^*
$$

反射波：$\overline{\vec S_3}=\overline{\vec S_{3\parallel}}+\overline{\vec S_{3\perp}}=\dfrac{\vec k_3}{2\mu_1\omega}(\cdots)$

透過波：

![図 214](/posts/electrodynamics-note/fig_214.png)

*図中の表記：有点留在 = ～に点が残る、处 = ～において*

$\vec E_{2\parallel}$、$\vec E_{2\perp}$ に添字 0 がないのは、振幅の減衰が関わりうるからである。

$z=0$ 上の微小面素 $\Delta\vec S=\Delta S\vec e_3$ をとる（界面だけを考える）：

![図 215](/posts/electrodynamics-note/fig_215.png)

*図中の表記：方向透射率 = 方向の透過率、单位面积能量 = 単位面積あたりのエネルギー、方向反射率 = 方向の反射率*

>
> > $$R_\perp+D_\perp=1\qquad\text{エネルギー保存}$$
>

エネルギー保存を導くため（矢印は上の「$\parallel$ に点が残る」の項を指す）。同様に、

![図 216](/posts/electrodynamics-note/fig_216.png)

## 3.4　空洞共振器

良導体で一定の境界を作る $\to$ その中の電磁波。

$$
(\nabla^2+k^2)\vec E=0,\qquad \nabla\cdot\vec E=0,\qquad \vec B=-\frac i\omega\nabla\times\vec E,\qquad k^2=\omega^2\mu\varepsilon
$$

境界で $\gamma\gg1$ なので、電磁波は導体のごく浅いところまでしか入れず、したがって

$$
\left\{\begin{aligned}\hat n\times\vec E&=0\\ \hat n\times\vec H&=\vec i_c\\ \hat n\cdot\vec D&=\sigma_f\\ \hat n\cdot\vec B&=0\end{aligned}\right.
$$

**導体表面**：$\vec E$ は表面に垂直、$\vec B$ は表面に接する。

**矩形空洞共振器**：$u\in\{E_x,E_y,E_z\}$ は任意の一成分を指す。

$$
\nabla^2u+k^2u=0,\qquad \text{変数分離法}\ u=XYZ
$$

$$
X''+k_x^2X=0,\quad Y''+k_y^2Y=0,\quad Z''+k_z^2Z=0,\qquad k^2=k_x^2+k_y^2+k_z^2,
$$

$$
\text{固有解}\ u=\prod_{i=1}^3(C_i\cos k_ix_i+D_i\sin k_ix_i)
$$

境界条件

$$
\left\{\begin{aligned}E_x\big|_{y=0}&=0\\ E_x\big|_{z=0}&=0\end{aligned}\right.\ \to\ E_x=(A_1\cos k_xx+A_1'\sin k_xx)\sin k_yy\sin k_zz
$$

同様にして $\to$

$$
E_y=\sin k_xx\,(A_2\cos k_yy+A_2'\sin k_yy)\sin k_zz,\qquad E_z=\sin k_xx\sin k_yy\,(A_3\cos k_zz+A_3'\sin k_zz)
$$

$\nabla\cdot\vec E=0$ より $A_1'=A_2'=A_3'=0$、$k_xA_1+k_yA_2+k_zA_3=0$。$\to$ さらに $x=L_1$、$y=L_2$、$z=L_3$ での境界条件から

![図 217](/posts/electrodynamics-note/fig_217.png)

$(m,n,p)$ が空洞内の固有振動を一つ与える。対応する周波数は：

> **【空洞共振器の固有振動数】**
> 
> > $$\omega_{mnp}=\frac{\pi}{\sqrt{\mu\varepsilon}}\sqrt{\Big(\frac m{L_1}\Big)^2+\Big(\frac n{L_2}\Big)^2+\Big(\frac p{L_3}\Big)^2},$$
> 
> > $$\lambda_{mnp}=\frac{2\pi}{\omega_{mnp}\sqrt{\mu\varepsilon}}=\frac{2}{\sqrt{\Big(\frac m{L_1}\Big)^2+\Big(\frac n{L_2}\Big)^2+\Big(\frac p{L_3}\Big)^2}}$$
>

空洞内で周波数が 0 でない最低の電磁波：$(110)$、$(101)$、$(011)$。波長は空洞の長さと同じオーダーである。\[0 が 2 個あると $E_x,E_y,E_z$ はすべて 0 になる\]

## 3.5　電磁波の指向性伝播

（$z$ 方向に無限に長いとし、$z$ 方向を単振動にとってよい）

平面波：

![図 218](/posts/electrodynamics-note/fig_218.png)

*図中の表記：边界 = 境界*

$$
\nabla=\nabla_{xy}+\frac{\partial}{\partial z}\vec e_z,
$$

$$
\vec E=[\vec E_z(x,y)+\vec E_t(x,y)]e^{ik_zz},\quad \vec B=[\vec B_z(x,y)+\vec B_t(x,y)]e^{ik_zz}\quad(\text{$z$、$x$-$y$ 方向に分ける})
$$

![図 219](/posts/electrodynamics-note/fig_219.png)

$$
\text{管壁電流}\quad \vec i_c=\hat n\times\vec H=\frac1\mu\hat n\times\vec B=\frac1\mu\hat n\times(\vec B_t+\vec B_z)e^{i(k_zz-\omega t)},
$$

$$
\text{管壁電荷}\quad \sigma_f=\hat n\cdot\vec D=\varepsilon\hat n\cdot\vec E=\varepsilon\hat n\cdot\vec E_te^{i(k_zz-\omega t)}
$$

$z$ 成分を別に取り出して議論する

$$
\left\{\begin{aligned}&E_z=B_z=0&&\text{TEM 波}\\ &E_z=0,\ B_z\neq0&&\text{TE 波}\\ &B_z=0,\ E_z\neq0&&\text{TM 波}\end{aligned}\right.\qquad\text{（3 種類を重ね合わせればよい）}
$$

**TEM 波**：$B_z=E_z=0$ とおくと、方程式は次のようになる

![図 220](/posts/electrodynamics-note/fig_220.png)

*図中の表記：静电问题 = 静電問題、边界 = 境界*

$$
\vec E_t=-\nabla_{xy}\phi_t,\qquad \nabla_{xy}^2\phi_t=0,\qquad \phi_t\big|_{\text{境界}}=\text{Const}
$$

- 中空の場合：$\phi_t=\text{Const}$ が常に解である $\to$ $\vec E_t=\vec B_t=0$。

- 中空でない場合：内外の電位が等しければ $\phi_t=\text{Const}$ が常に解；電位が異なれば $\to$ 2 次元の静電問題。

$z$ を固定すると、$\vec E$：2 次元のポテンシャル場で、$\phi_t$ は境界上で等電位。

![図 221](/posts/electrodynamics-note/fig_221.png)

したがって $\vec i_c=\dfrac{k_z}{\mu\varepsilon\omega}\sigma_f\vec e_z$ となる。

### TE 波

$E_z=0$。方程式は

![図 222](/posts/electrodynamics-note/fig_222.png)

$$
\left\{\begin{aligned}\nabla_{xy}\cdot\vec E_t+ik_zE_z&=0\\ \nabla_{xy}\cdot\vec B_t+ik_zB_z&=0\end{aligned}\right.
$$

を得る

![図 223](/posts/electrodynamics-note/fig_223.png)

![図 224](/posts/electrodynamics-note/fig_224.png)

*図中の表記：边界 = 境界*

すると

![図 225](/posts/electrodynamics-note/fig_225.png)

したがって

$$
\vec B_t=\frac{i}{\mu\varepsilon\omega}\frac{1}{\frac{\omega}{k_z}-\frac{k_z}{\mu\varepsilon\omega}}\nabla_{xy}B_z=\frac{ik_z}{\mu\varepsilon\omega^2-k_z^2}\nabla_{xy}B_z
$$

![図 226](/posts/electrodynamics-note/fig_226.png)

$$
\nabla_{xy}\cdot\vec B_t=-ik_zB_z\ \to\ \frac{ik_z}{\mu\varepsilon\omega^2-k_z^2}\nabla_{xy}^2B_z=-ik_zB_z\ \to\ \underbrace{(\nabla_{xy}^2+\mu\varepsilon\omega^2-k_z^2)B_z=0}_{B_z\text{ 方程式}}
$$

$B_z$ の境界条件に改めると：

$$
\hat n\times\vec E_t\big|_{\text{境界}}=\frac{-i\omega}{\mu\varepsilon\omega^2-k_z^2}\hat n\cdot\nabla_{xy}B_z\big|_{\text{境界}}=0\ \to\ \boxed{\frac{\partial B_z}{\partial n}\Big|_{\text{境界}}=0}
$$

$$
k_z=\sqrt{\mu\varepsilon\omega^2-k_x^2-k_y^2}\geq0\ \Rightarrow\ \text{カットオフ周波数}\ \omega_c=\sqrt{\frac{k_x^2+k_y^2}{\mu\varepsilon}}
$$

![図 227](/posts/electrodynamics-note/fig_227.png)

**e.g. 矩形導波管**

**中空**なので、TEM 波は存在しない。

TE 波：$(\nabla_{xy}^2+\mu\varepsilon\omega^2-k_z^2)B_z=0$、境界条件 $\dfrac{\partial B_z}{\partial n}\Big|_{\text{境界}}=0$ $\to$

$$
\frac{\partial B_z}{\partial x}\Big|_{x=0}=\frac{\partial B_z}{\partial x}\Big|_{x=a}=0,\qquad \frac{\partial B_z}{\partial y}\Big|_{y=0}=\frac{\partial B_z}{\partial y}\Big|_{y=b}=0
$$

$$
B_z=A\cos k_xx\cos k_yy,\qquad k_xa=m\pi,\quad k_yb=n\pi,\qquad m,n=0,1,2,\cdots
$$

$$
\Big(\frac{m\pi}{a}\Big)^2+\Big(\frac{n\pi}{b}\Big)^2=\omega^2\mu\varepsilon-k_z^2
$$

> **【カットオフ周波数】**
> 
> > $$\omega_c=\frac{1}{\sqrt{\mu\varepsilon}}\sqrt{\Big(\frac{m\pi}{a}\Big)^2+\Big(\frac{n\pi}{b}\Big)^2},\qquad \omega\geq\omega_c,\qquad \lambda\leq\lambda_c=\frac{2\pi}{\sqrt{\mu\varepsilon}\,\omega_c}$$
>

$(m,n)$ モードの TM 波について。

同軸ケーブルには**静的な場**が現れる：TEM；導波管には**定在波の場**が現れる：TE、TM。

### 電磁波の幾何光学的極限

波動光学の幾何光学近似：

![図 228](/posts/electrodynamics-note/fig_228.png)

*図中の表記：的波动方程（假设 = ～の波動方程式（仮定：～、为常数） = ～は定数）*

次の形の解

$$
\vec E(\vec r,t)=\vec C(\vec r)e^{i\Phi(\vec r)-i\omega t},\qquad \vec B(\vec r,t)=\vec C'(\vec r)e^{i\Phi(\vec r)-i\omega t}
$$

を仮定する（定常電磁波解で、$t$ への依存は $e^{-i\omega t}$ に現れる）。$\nabla\times\vec E=-\dfrac{\partial\vec B}{\partial t}$ なので、

$$
\vec B(\vec r,t)=\frac1\omega\big[-i\nabla\times\vec C+(\nabla\Phi)\times\vec C\big]e^{i\Phi(\vec r)-i\omega t},\qquad \nabla\cdot\vec C=-(\nabla\ln\varepsilon)\cdot\vec C,\quad (\nabla\Phi)\cdot\vec C=0
$$

**波動方程式の幾何光学近似**

非一様媒質に対して、電磁波の伝播には軌跡があるだろうか？ $\varepsilon=\varepsilon(\vec r)$、$\mu$ は定数の場合を議論する：

![図 229](/posts/electrodynamics-note/fig_229.png)

*図中の表記：无贡献 = 寄与なし、有贡献 = 寄与あり*

$$
\nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\cdot\vec E=-(\nabla\ln\varepsilon)\cdot\vec E,\qquad v^2=\frac1{\mu\varepsilon}=\frac{c^2}{n^2(\vec r)}
$$

一般の定常波

$$
\vec E(\vec r,t)=\vec C(\vec r)e^{i\Phi(\vec r)-i\omega t},\qquad \vec B(\vec r,t)=\vec C'(\vec r)e^{i\Phi(\vec r)-i\omega t}\qquad(\text{なぜ位相を同じにとるのか})
$$

$\vec C$、$\vec C'$、$\Phi$ はいずれも実関数で、$\omega\vec C'=(\nabla\Phi)\times\vec C$（?）。

![図 230](/posts/electrodynamics-note/fig_230.png)

$$
\Downarrow\qquad \text{Re}:\ \nabla\cdot\vec C=-(\nabla\ln\varepsilon)\cdot\vec C,\qquad \text{Im}:\ (\nabla\Phi)\cdot\vec C=0
$$

$$
\nabla^2\vec E-\frac1{v^2}\frac{\partial^2}{\partial t^2}\vec E=-\nabla\big[(\nabla\ln\varepsilon)\cdot\vec E\big]\ \downarrow
$$

![図 231](/posts/electrodynamics-note/fig_231.png)

したがって

![図 232](/posts/electrodynamics-note/fig_232.png)

さらに $\vec C\cdot\nabla\Phi=0$ より：

$$
\nabla\cdot(C^2\nabla\Phi)=\nabla\Phi\cdot\nabla C^2+C^2\nabla^2\Phi=0
$$

これで次を得る

$$
\left\{\begin{aligned}{}&\nabla^2\vec C-\vec C(\nabla\Phi)\cdot\nabla\Phi+\vec C\frac{\omega^2n^2}{c^2}=\nabla(\nabla\cdot\vec C)\\ {}&\nabla\cdot(C^2\nabla\Phi)=0\end{aligned}\right.
$$

$$
\overline{\vec S}=\frac1{2\mu}\mathrm{Re}(\vec E\times\vec B^*)=\frac1{2\mu\omega}\mathrm{Re}\big\{\vec C\times\big[i\nabla\times\vec C+(\nabla\Phi)\times\vec C\big]\big\}=\frac{C^2\nabla\Phi}{2\mu\omega}
$$

したがって $\nabla\cdot\overline{\vec S}=0$、なぜなら $\nabla\cdot(C^2\nabla\Phi)=0$ だからである。

これで次を得る

$$
\left\{\begin{aligned}{}&\nabla^2\vec C-\vec C(\nabla\Phi)\cdot\nabla\Phi+\vec C\frac{\omega^2n^2}{c^2}=\nabla(\nabla\cdot\vec C)\\ {}&\nabla\cdot(C^2\nabla\Phi)=0\end{aligned}\right.
$$

**幾何光学近似**：$\vec C$ は空間的にゆっくり変化する $\Rightarrow$

![図 233](/posts/electrodynamics-note/fig_233.png)

電磁波の軌跡は、等位相面 $\Phi=$ 定数の法線で定義される軌跡とし、$s$ に依存する $\vec r(s)$ で記述する。

$\nabla\Phi\propto$ 等位相面の法線、$\dfrac{d\vec r}{ds}\propto$ 等位相面の法線、$s$ は軌跡の長さのパラメータで、$\Big|\dfrac{d\vec r}{ds}\Big|=1$。$\nabla\Phi=a\dfrac{d\vec r}{ds}$ とおく：

$$
a^2=\frac{\omega^2n^2}{c^2}+\frac{\vec C\cdot(\nabla^2\vec C-\nabla\nabla\cdot\vec C)}{C^2}\quad(\text{この式は厳密に成り立つ})\ \Rightarrow\ a=\frac{\omega n}{c}\ \text{近似},\qquad \nabla\Phi=\frac{\omega n}{c}\frac{d\vec r}{ds}
$$

$\vec C\perp\nabla\Phi$ の条件 $\to$ $\vec C\perp\dfrac{d\vec r}{ds}$ を得る。

$$
\vec C'=\frac1\omega\nabla\Phi\times\vec C=\frac nc\frac{d\vec r}{ds}\times\vec C\ \Rightarrow\ \text{横波条件が得られる：$\vec E$、$\vec B$、$\frac{d\vec r}{ds}$ は右手系をなす}
$$

平面波では：$\Phi=\vec k\cdot\vec r$、$k^2=\dfrac{\omega^2n^2}{c^2}\ \Rightarrow\ \dfrac{d\vec r}{ds}=\dfrac{\vec k}{k}$。

光線上の $s$ において：

![図 234](/posts/electrodynamics-note/fig_234.png)

> **【光線方程式】**
> 
> > $$\frac{d}{ds}\Big(a\frac{d\vec r}{ds}\Big)=\nabla a,\qquad a\simeq\frac{\omega n}{c}$$
>

一様媒質では $\dfrac{d\vec r}{ds}=\text{Const}$：一様媒質中で電磁波は直進する。

$$
\Phi(s)=\Phi(\vec r(s))\ \Rightarrow\ \frac{d\Phi}{ds}=\frac{d\vec r}{ds}\cdot\nabla\Phi=a\frac{d\vec r}{ds}\cdot\frac{d\vec r}{ds}=a
$$

$\dfrac{d\Phi}{ds}=a$ より、$\Phi(s_2)-\Phi(s_1)=\displaystyle\int_{s_1}^{s_2}ds\,a(\vec r(s))$。 **光路長汎関数**：

$$
\Phi(\vec r_1,\vec r_2)\equiv\int_{s_1}^{s_2}ds\,a(\vec r(s))=\int_{\vec r_1}^{\vec r_2}\sqrt{d\vec r^2}\,a(\vec r)
$$

**フェルマーの原理**：実際の電磁波の伝播軌跡は、光路長汎関数を極値にする。

![図 235](/posts/electrodynamics-note/fig_235.png)

したがって $\delta\Phi=0$ という汎関数の極値条件 $\Rightarrow$ $\dfrac{d}{ds}\Big(a\dfrac{d\vec r}{ds}\Big)=\nabla a$、$a\simeq\dfrac{\omega n}{c}$。

**Summary**：幾何光学は、電磁波の伝播の 0 次近似としてどのように現れるか？

非一様媒質（$\varepsilon=\varepsilon(\vec r)$ のみ、$\mu=\text{Const}$）中の波動方程式から出発して

![図 236](/posts/electrodynamics-note/fig_236.png)

*図中の表記：再加 = さらに加える*

**振幅変調された波動解**を代入する

$$
\vec E=\vec C(\vec r)e^{i\Phi(\vec r)-i\omega t},\qquad \vec B=\vec C'(\vec r)e^{i\Phi(\vec r)-i\omega t}
$$

方程式 $\left\{\begin{aligned}\nabla\times\vec E&=-\frac{\partial\vec B}{\partial t}\\ \nabla\cdot\vec E&=-(\nabla\ln\varepsilon)\cdot\vec E\end{aligned}\right.$ に代入すると、

$$
\vec C'=\frac1\omega\big(-i\nabla\times\vec C+(\nabla\Phi)\times\vec C\big),\qquad \text{(1)}\ \nabla\cdot\vec C=-(\nabla\ln\varepsilon)\cdot\vec C,\qquad \text{(2)}\ (\nabla\Phi)\cdot\vec C=0
$$

$\nabla^2\vec E-\dfrac1{v^2}\dfrac{\partial^2}{\partial t^2}\vec E=-\nabla\big[(\nabla\ln\varepsilon)\cdot\vec E\big]$ に代入して、

![図 237](/posts/electrodynamics-note/fig_237.png)

**幾何光学近似**とは $\vec C$ の空間変化が非常にゆるやかであるとすること（$\nabla\vec C$、$\nabla\cdot\vec C$ のような項を落とす）で、すると

![図 238](/posts/electrodynamics-note/fig_238.png)

$\nabla\Phi\perp\Phi$ 等位相面を考える：

$$
\nabla\Phi=a\frac{d\vec r}{ds},\quad ds=\sqrt{d\vec r^2},\qquad \text{すると}\ a^2=\frac{\omega^2n^2}{c^2}+\frac{\vec C\cdot(\nabla^2\vec C-\nabla\nabla\cdot\vec C)}{C^2}\ \xrightarrow{\text{近似すると}}\ a=\frac{\omega n}{c}
$$

すると $\vec r(s)$ は**光線の軌跡**である：各 $\vec r(s)$ で、接ベクトルは等位相面に垂直。

$\vec r(s)$ を古典力学の確定した軌跡と見なせば、汎関数の極値で決められるのでは？

さらに導かれる

$$
\frac{d}{ds}\Big(a\frac{d\vec r}{ds}\Big)=\nabla a
$$

**光路長汎関数の定義**：

$$
\Phi(\vec r_1,\vec r_2)=\Phi(s_2)-\Phi(s_1)=\Phi(\vec r_2)-\Phi(\vec r_1)=\int_{s_1}^{s_2}ds\,a(\vec r(s))=\int_{\vec r_1}^{\vec r_2}\sqrt{d\vec r^2}\,a(\vec r)
$$

すると

$$
\delta\Phi=0\ \Leftrightarrow\ \frac{d}{ds}\Big(a\frac{d\vec r}{ds}\Big)=\nabla a
$$

## Chap.4　電磁波の放射

### 4.1　電磁場のベクトルポテンシャルとスカラーポテンシャル

![図 239](/posts/electrodynamics-note/fig_239.png)

![図 240](/posts/electrodynamics-note/fig_240.png)

したがって

![図 241](/posts/electrodynamics-note/fig_241.png)

*図中の表記：不唯一，可有 = 一意ではなく、～がありうる*

ある条件を課してゲージの自由度を制限する：

> **【ゲージ】**
> 
> > $$\text{Coulomb ゲージ}\quad \nabla\cdot\vec A=0;\qquad \text{Lorentz ゲージ}\quad \nabla\cdot\vec A+\frac1{c^2}\frac{\partial\phi}{\partial t}=0$$
>

$\bigstar$ $(\vec A,\phi)$ を導入したことで、$\left\{\begin{aligned}\nabla\cdot\vec B&=0\\ \nabla\times\vec E&=-\frac{\partial\vec B}{\partial t}\end{aligned}\right.$ は完全に成り立つ。

残りの二つの Maxwell 方程式：

![図 242](/posts/electrodynamics-note/fig_242.png)

*図中の表記：对直角分析而言 = 直交座標での解析について*

この二つもゲージ不変性を満たす。

**Coulomb ゲージ** $\nabla\cdot\vec A=0$ について、条件を加えて簡単にする：

![図 243](/posts/electrodynamics-note/fig_243.png)

すると

$$
\nabla^2\vec A-\frac1{c^2}\frac{\partial^2\vec A}{\partial t^2}=-\mu_0\vec j+\frac1{c^2}\frac{\partial}{\partial t}\nabla\phi=-\mu_0\vec j^{\,*},\qquad \nabla^2\phi=-\frac{\rho}{\varepsilon_0}
$$

こうしてスカラーポテンシャルの式は静磁場の場合と一致する。

**Lorentz ゲージ** $\nabla\cdot\vec A+\dfrac1{c^2}\dfrac{\partial\phi}{\partial t}=0$ について：

![図 244](/posts/electrodynamics-note/fig_244.png)

すると

> **【Lorentz ゲージでの d’Alembert 方程式】**
> 
> > $$\nabla^2\vec A-\frac1{c^2}\frac{\partial^2\vec A}{\partial t^2}=-\mu_0\vec j,\qquad \nabla^2\phi-\frac1{c^2}\frac{\partial^2}{\partial t^2}\phi=-\frac{\rho}{\varepsilon_0}$$
>

$c\to\infty$ では静電磁場の場合に戻る；SR（特殊相対論）では共変性を満たすことがわかる。

---

## Part.5　電磁波の放射

期末前にメンタルが崩壊した。ある授業の小テストを、第二週になってようやく思い出した。通知を見た前日の夜にははっきり覚えていたはずなのに、なぜ翌日には丸ごと忘れるのか～

anyway、今回は電磁波の放射に関するノートで、主に Lorentz gauge の下での遅延ポテンシャルの解き方、ポテンシャルが遅延ポテンシャルになったとき場に現れる（1/r）項の放射項、そして静電気学と電磁放射における多重極展開を扱う。

P.S. 授業をサボるのは一瞬の快楽、期末は火葬場：（

## 4.2　遅延ポテンシャル

### 4.2.1　非斉次（ソースあり）波動方程式の球面波解

**Lorentz ゲージ**

$$
\nabla^2\varphi(\vec r,t)-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\varphi(\vec r,t)=-\frac{\rho(\vec r,t)}{\varepsilon_0}
$$

$\downarrow$ **Green 関数法**：$\vec r=\vec r\,{}'$ に電荷があるとすると、

$$
\nabla_r^2U(\vec r,\vec r\,{}',t)-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}U(\vec r,\vec r\,{}',t)=-\frac{1}{\varepsilon_0}\delta(\vec r-\vec r\,{}')\rho(\vec r\,{}',t)
$$

$$
\varphi(\vec r,t)=\int d\tau'\,U(\vec r,\vec r\,{}',t)\qquad\text{重ね合わせの原理の結果}
$$

$$
U(\vec r,\vec r\,{}',t)=U(R,\vec r\,{}',t),\qquad \vec R=\vec r-\vec r\,{}'=x_i\vec e_i
$$

ここでは $\vec r\,{}'$ 点に関する球対称性を用いた。

したがって

![図 245](/posts/electrodynamics-note/fig_245.png)

$\nabla^2$ の $R$ に依存する発散項を除くために：

$$
\nabla_r^2U(R,\vec r\,{}',t)=\frac1R\frac{\partial^2(RU)}{\partial R^2}
$$

$$
\to\quad \frac1R\frac{\partial^2(RU)}{\partial R^2}-\frac{1}{c^2}\frac{\partial^2U}{\partial t^2}=-\frac{1}{\varepsilon_0}\delta(\vec R)\rho(\vec r\,{}',t)\qquad\text{グリーン関数の方程式}
$$

$R\neq0$ の領域では、

$$
\frac{\partial^2(UR)}{\partial R^2}-\frac{1}{c^2}\frac{\partial^2(UR)}{\partial t^2}=0 ,
$$

したがって解は

$$
RU(R,\vec r\,{}',t)=f\Big(t-\frac Rc,\vec r\,{}'\Big)+g\Big(t+\frac Rc,\vec r\,{}'\Big).
$$

![図 246](/posts/electrodynamics-note/fig_246.png)

*図中の表記：推迟解（对 = 遅延解（～に対する、处点源的推迟响应） = ～にある点源の遅延応答）、超前解 = 先進解、仅在 = ～でのみ、有定义 = 定義される*

ここで $R=0$ 点での解との接続を考える（関心があるのは遅延解である）。$\frac1Rf(t-\frac Rc,\vec r\,{}')$ を直接方程式に代入し、$\delta(\vec R)$ の項との対応を調べる：

![図 247](/posts/electrodynamics-note/fig_247.png)

最後のステップは、$R\neq0$ での波動方程式 $\big(\frac{\partial^2}{\partial R^2}-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\big)f=0$ による。

![図 248](/posts/electrodynamics-note/fig_248.png)

したがって

$$
U_1(R,\vec r\,{}';t)=\frac{\rho(\vec r\,{}',t-\frac Rc)}{4\pi\varepsilon_0R}\ \ \text{（遅延ポテンシャル）},\qquad U_2(R,\vec r\,{}';t)=\frac{\rho(\vec r\,{}',t+\frac Rc)}{4\pi\varepsilon_0R}\ \ \text{（先進ポテンシャル）}.
$$

与えられた時刻 $t$ では、等値面は $\vec r\,{}'$ を中心とする球面 $R=|\vec r-\vec r\,{}'|=\text{Const}$ である、

$$
\to\quad \frac{\rho(\vec r\,{}',t-\frac Rc)}{4\pi\varepsilon_0R}\quad\text{等値}
$$

等値面は速さ $c$ で運動し、値の大きさは $\frac1R$ に従って変化する。

- 遅延ポテンシャル：$t-\frac Rc=\text{Const}$。時間が経つと $t$ が大きくなり、したがって $R$ は速さ $c$ で大きくなり、対応する値は $\frac1R$ で減衰する。

- 先進ポテンシャル：$t+\frac Rc=\text{Const}$、……

### 4.2.2　Lorentz ゲージ

$$
\varphi(\vec r,t)=\int d\tau'\,\frac{\rho(\vec r\,{}',t-\frac Rc)}{4\pi\varepsilon_0R}
$$

これは $\big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\big)\varphi=-\frac{\rho}{\varepsilon_0}$ という条件の下で解いたものである。

Review：Lorentz ゲージでは $\big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\big)\vec A=-\mu_0\vec j$ が成り立つので、直ちに

$$
\vec A(\vec r,t)=\int d\tau'\,\frac{\mu_0\vec j(\vec r\,{}',t-\frac Rc)}{4\pi R}\qquad\text{成分の観点から見れば明らかに正しい！}
$$

Lorentz ゲージを改めて導く：（$t^*=t-\frac Rc$）

![図 249](/posts/electrodynamics-note/fig_249.png)

ここで $\nabla t^*+\nabla't^*=0$ であり、$\nabla\cdot\vec j+\frac{\partial}{\partial t}\rho=0$ を用いた。 最後のステップでは

$$
\varphi(\vec r,t)=\int d\tau'\,U(\vec r\,{}',t^*)=\int d\tau'\,\frac{\rho(\vec r\,{}',t^*)}{4\pi\varepsilon_0R}.
$$

を用いた。

**Lorentz ゲージをもう一度見よう**

$$
\text{Lorentz ゲージ：}\quad \begin{aligned} \varphi(\vec r,t)&=\int d\tau'\,\frac{\rho(\vec r\,{}',t-\frac Rc)}{4\pi\varepsilon_0R}\\ \vec A(\vec r,t)&=\int d\tau'\,\frac{\mu_0\vec j(\vec r\,{}',t-\frac Rc)}{4\pi R} \end{aligned}
$$

![図 250](/posts/electrodynamics-note/fig_250.png)

*図中の表記：规范（ = ゲージ（、势）： = ポテンシャル）：*

### 4.2.3　光子質量による逆二乗則の修正

**光子がゼロでない質量をもつとすると：**

$$
\Big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}-\frac{m_{\text{光子}}^2c^2}{\hbar^2}\Big)\tilde\varphi(\vec r,t)=-\frac{\rho(\vec r,t)}{\varepsilon_0}
$$

（$\frac{m_{\text{光子}}^2c^2}{\hbar^2}$ の項：どう導くのか？）

$$
\Big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}-\frac{m_{\text{光子}}^2c^2}{\hbar^2}\Big)\tilde U(\vec r,\vec r\,{}',t)=-\frac{1}{\varepsilon_0}\delta(\vec R)\rho(\vec r\,{}',t)
$$

同様に Green 関数の方法で議論する：

$$
\tilde\varphi(\vec r,t)=\int d\tau'\,\tilde U(\vec r,\vec r\,{}',t),\qquad \tilde U(\vec r,\vec r\,{}',t)=\tilde U(R,\vec r\,{}',t)\quad\text{（}\vec r\,{}'\text{ に関する球対称性は依然として成り立つ）}
$$

- $m_{\text{光子}}\to0$：$\tilde U(R,\vec r\,{}',t)\to U(R,\vec r\,{}',t)=\dfrac{\rho(\vec r\,{}',t\mp\frac Rc)}{4\pi\varepsilon_0R}$ が成り立つ。

- $m_{\text{光子}}\neq0$：試行解として $\tilde U(R,\vec r\,{}',t)=h(R)\dfrac{\rho(\vec r\,{}',t\mp\frac Rc)}{4\pi\varepsilon_0R}$ とおく。

$h(R)$ を求めるため、方程式に代入する：

![図 251](/posts/electrodynamics-note/fig_251.png)

*図中の表記：光子 = 光子*

$h(0)=1$、したがって

$$
\Big\{\frac{\partial^2}{\partial R^2}-\frac{m_{\text{光子}}^2c^2}{\hbar^2}+2\Big[\frac{\partial}{\partial R}\ln\rho\Big(\vec r\,{}',t\mp\frac Rc\Big)\Big]\frac{\partial}{\partial R}\Big\}h(R)=0 .
$$

電荷密度が時間変化しないときにのみ自己無撞着になる：$h(R)=e^{\pm\frac{c}{\hbar}m_{\text{光子}}R}$；無限遠での境界条件を考えると、$h(R)=e^{-\frac c\hbar m_{\text{光子}}R}$ だけが満たす。

したがって

$$
\tilde U(\vec r,\vec r\,{}',t)=\frac{\rho(\vec r\,{}')}{4\pi\varepsilon_0R}e^{-\frac c\hbar m_{\text{光子}}R}.
$$

**逆二乗則の修正：**

![図 252](/posts/electrodynamics-note/fig_252.png)

*図中の表記：光子 = 光子、则 = すると、测 = 測定、来验证 = で検証する*

遠隔作用 $\longrightarrow$ 近接作用。歴史的に、$|\varepsilon|$ の上限は下がり続けてきた。

## 4.3　有効光子質量

真空の場の方程式（一般の方程式）：

![図 253](/posts/electrodynamics-note/fig_253.png)

*図中の表記：有自由、极化 = 自由度・偏極を持つ*

ゲージ不変性がある：$\vec A'=\vec A+\nabla\chi$、$\varphi'=\varphi-\dfrac{\partial\chi}{\partial t}$。

導電媒質中では（媒質が光子に質量を与えうる）：

![図 254](/posts/electrodynamics-note/fig_254.png)

*図中の表記：光子 = 光子、无自由电荷、电流 = 自由電荷・電流なし*

ここで $-\frac{m_{\text{光子}}^2c^2}{\hbar^2}$ は加えた等価質量；$\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\to-\frac{p^2}{\hbar^2}+\frac{E^2}{c^2\hbar^2}$。（実際には超伝導体に対応する）

媒質中の方程式と真空の方程式を比べると

$$
\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\vec A,\qquad \rho=-\frac{m^2\varepsilon_0c^2}{\hbar^2}\varphi .
$$

媒質が与える有効な $(\rho,\vec j)$、すなわち電磁応答の方程式である。

このとき**ゲージ対称性は破れ**、かつ

$$
0=\nabla\cdot\vec j+\frac{\partial\rho}{\partial t}=-\frac{m^2c^2}{\mu_0\hbar^2}\underbrace{\Big[\nabla\cdot\vec A+\mu_0\varepsilon_0\frac{\partial\varphi}{\partial t}\Big]}_{\text{Lorentz ゲージ}}
$$

ゲージ不変ではない：$\vec A'=\vec A+\nabla\chi$、$\varphi'=\varphi-\frac{\partial\chi}{\partial t}$ とすると、明らかに $\vec j,\rho$ も変化するので、場 $\vec E,\vec B$ が不変であることはありえない。 ［Lorentz ゲージが必須で、さもなければ保存しない］

まず Lorentz ゲージの下で議論する：媒質中の方程式の第 2 項はすべて 0 になり、次のようになる

![図 255](/posts/electrodynamics-note/fig_255.png)

*図中の表記：又有 = さらに、规范 = ゲージ*

電磁応答の方程式

$$
\left\{ \begin{aligned} \vec j&=-\frac{m^2c^2}{\mu_0\hbar^2}\vec A\\ \rho&=-\frac{m^2\varepsilon_0c^2}{\hbar^2}\varphi \end{aligned} \right.
$$

両辺の回転をとり、$\vec j=\gamma\vec E$ とおく：

$$
-\gamma\frac{\partial\vec B}{\partial t}=\gamma\nabla\times\vec E=\nabla\times\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\nabla\times\vec A=-\frac{m^2c^2}{\mu_0\hbar^2}\vec B
$$

**London の第二方程式**が得られる

$$
\nabla\times\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\vec B ,
$$

すると

$$
B(t)=B(0)\,e^{\frac{m^2c^2}{\gamma\mu_0\hbar^2}t}.
$$

$\gamma\to\infty$（**理想導体**）のときにのみ、$\vec B$ は際限なく大きくならない。

さらに電荷保存から

$$
\frac{\partial\rho}{\partial t}=-\nabla\cdot\vec j=-\nabla\cdot(\gamma\vec E)=-\frac{\gamma}{\varepsilon_0}\rho ,
$$

$\rho(t)=\rho(0)e^{-\frac{\gamma}{\varepsilon_0}t}$ を得る。$\gamma\neq0$ ならば、電荷は速やかに減衰する。 するとほぼ $\rho=0$ であり、したがって $\nabla\cdot\vec j=0$、かつ $\varphi=0$（電磁応答）、かつ

$$
\vec E=-\Big(\nabla\varphi+\frac{\partial\vec A}{\partial t}\Big)=\frac{\mu_0\hbar^2}{m^2c^2}\frac{\partial\vec j}{\partial t}\qquad\text{London 第一方程式}
$$

さらに

$$
\vec j=\gamma\vec E=\frac{\gamma\mu_0\hbar^2}{m^2c^2}\frac{\partial\vec j}{\partial t}\quad\Rightarrow\quad \vec j(t)=\vec j(0)\,e^{\frac{m^2c^2}{\gamma\mu_0\hbar^2}t} ,
$$

$\gamma\to\infty$ でない限り、$\vec j$ は指数関数的に増加する。

$$
\xrightarrow{\ \text{有限の電流密度}\ }\ \left\{ \begin{aligned} &(1)\ \gamma=\infty: && \vec j(t)=\vec j(0)\quad\text{定常電流}\\ &(2)\ \vec j(0)=0: && \vec j(t)=0\quad\text{（この場合は議論しない）} \end{aligned} \right.
$$

したがって $\vec E=0$、$\dfrac{\partial\vec j}{\partial t}=0$。

$\dfrac{\partial\vec j}{\partial t}=0$、$\vec j=-\dfrac{m^2c^2}{\mu_0\hbar^2}\vec A$ なので、

$$
\Big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}-\frac{m^2c^2}{\hbar^2}\Big)\vec A=0\ \xrightarrow{\ \text{簡略化}\ }\ \Big(\nabla^2-\frac{m^2c^2}{\hbar^2}\Big)\vec j=0
$$

（$\nabla\cdot\vec j=0$、$\frac{\partial\vec j}{\partial t}=0$、$\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\vec A$、$\vec E=0$）

次を利用する：

$$
\underbrace{\mu_0\vec j=\nabla\times\vec B}_{\text{Maxwell}},\qquad \underbrace{\vec B=-\frac{\mu_0\hbar^2}{m^2c^2}\nabla\times\vec j}_{\text{London 2nd Eq.}},\qquad \underbrace{\nabla\cdot\vec B=0}_{\text{Maxwell}}
$$

すると

![図 256](/posts/electrodynamics-note/fig_256.png)

ここで $\vec e_k\varepsilon_{ijk}\varepsilon_{jlm}\partial_i\partial_lB_m=\vec e_k(\delta_{kl}\delta_{im}-\delta_{km}\delta_{il})\partial_i\partial_lB_m=\vec e_k(\partial_i\partial_kB_i-\partial_i\partial_iB_m\vec e_m)=\nabla(\nabla\cdot\vec B)-\nabla^2\vec B$。

したがって

$$
\Big(\nabla^2-\frac{m^2c^2}{\hbar^2}\Big)\vec B=0 .
$$

$\vec B=\vec B_0e^{i\vec k\cdot\vec r}$ とし、波動部分に代入する（$\vec r=0$ を界面の境界にとる）、方程式に代入して $\to$ $\vec k\cdot\vec k+\dfrac{m^2c^2}{\hbar^2}=0$、$\vec k\cdot\vec B_0=0$。

$$
\vec k=ik_I\vec e_k\ \Rightarrow\ k_I=\frac{mc}{\hbar}>0,\qquad\text{すると}\ \vec B=\vec B_0e^{-k_Ir_k}.
$$

![図 23](/posts/electrodynamics-note/fig_23.png)

媒質の界面で、$\vec e_k$ と外向き法線 $\vec e_n$ のなす角が $<\frac\pi2$ または $>\frac\pi2$：

$$
\left\{ \begin{aligned} &(\vec e_k,\vec e_n)<\pi/2: && e^{-k_Ir_k}\ \text{増強因子（媒質内 }-k_Ir_k>0\text{）}\\ &(\vec e_k,\vec e_n)>\pi/2: && \text{減衰因子} \end{aligned} \right.
$$

媒質内部には電場 & 電荷がないので、$\vec B$、$\vec j$ は浸透距離とともに指数関数的に減衰する。これが SC（超伝導）であり、マイスナー効果である：

$$
\vec B=\vec B_0e^{-k_I(\vec r\cdot\vec e_k)},\qquad k_I=\frac{mc}{\hbar},\qquad (\vec e_k,\vec e_n)>\pi/2 .
$$

![図 24](/posts/electrodynamics-note/fig_24.png)

$\vec j\neq0$ の領域があるので、$\vec j(0)=0$ は成り立たず、$\gamma=\infty$ しかありえない。

$$
\lambda_L=\frac{1}{k_I}=\frac{\hbar}{mc}\qquad\text{浸透深さ}
$$

完全反磁性：

$$
\vec B_{\text{in}}=\mu_0(\vec H_{\text{in}}+\vec M_{\text{in}})=\mu_0(1+\chi_m)\vec H_{\text{in}},\qquad \chi_m=-1 .
$$

$$
\frac{1+\chi_e}{\chi_e}\vec P=\varepsilon_0(1+\chi_e)\vec E_{\text{in}}=\vec D_{\text{in}}=\varepsilon_0\vec E_{\text{in}}+\vec P=\vec P \ \to\ \chi_e=\infty,\quad \varepsilon=\varepsilon_0(1+\chi_e)=\infty\quad\text{導体}
$$

**導体上の電荷・電流が光子の有効質量だけで完全に決まるとすると**、次が得られる：媒質内では

$$
\vec E_{\text{in}}=0,\quad \rho=0\ \ \big(\rho(t)=\rho(0)e^{-\frac{\gamma}{\varepsilon_0}t}\big);\qquad \vec B_{\text{in}},\ \vec j_{\text{in}}\ \text{指数関数的減衰};\qquad \chi_e,\ \varepsilon\to\infty,\quad \mu\to0 .
$$

すなわち、もし

$$
\left\{ \begin{aligned} \vec j&=-\frac{m^2c^2}{\mu_0\hbar^2}\vec A\\ \rho&=-\frac{m^2\varepsilon_0c^2}{\hbar^2}\varphi \end{aligned} \right.
$$

を仮定すれば、$\gamma=\infty$、$(\mu=0)$ の**超伝導**が導かれる。$\mu=0$ がなければ理想導体である。

逆に、超伝導ならば必ず $\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\vec A$、$\rho=-\frac{m^2\varepsilon_0c^2}{\hbar^2}\varphi$ となるだろうか？

超伝導 $\to$ 必ず London 2nd Eq. が成り立つ

$$
\nabla\times\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\vec B=-\frac{m^2c^2}{\mu_0\hbar^2}\nabla\times\vec A ,
$$

したがって必ず

$$
\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}(\vec A+\nabla\chi)\qquad\text{ゲージ対称性により }\chi\text{ を除く}
$$

また $\rho=-\dfrac{m^2\varepsilon_0c^2}{\hbar^2}\Big(\varphi-\dfrac{\partial\chi}{\partial t}\Big)$ は共変性から得られる。

これは拡張された London 1st Eq. に等しい：

$$
\frac{\partial\vec j}{\partial t}+c^2\nabla\rho=-\frac{m^2c^2}{\mu_0\hbar^2}\Big(\nabla\varphi+\frac{\partial\vec A}{\partial t}\Big)=\frac{m^2c^2}{\mu_0\hbar^2}\vec E .
$$

- SC $\Rightarrow$ 内部に磁場なし（$\checkmark$）；内部に磁場なし $\Rightarrow$ SC（$\times$）。反例：$\mu$ の大きい物質、磁気遮蔽。

- 内部に磁場のない導体 $\Rightarrow$ SC（$\checkmark$）。

- 内部に電場なし $\Leftrightarrow$ SC（どちらの向きも $\checkmark$）。

**Lorentz ゲージ**

$$
\Big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\Big)\vec B=-\mu_0\nabla\times\vec j=-\mu_0\gamma\nabla\times\vec E=\mu_0\gamma\frac{\partial\vec B}{\partial t}
$$

![図 257](/posts/electrodynamics-note/fig_257.png)

位相の伝播方向に沿って減衰する：$i\cdot(i\vec k_I)(\hat k_Rr)<0$。

$$
\left\{ \begin{aligned} &\omega>0: && \text{指数関数的減衰}\\ &\omega=0: && \begin{cases}\gamma\omega=0 & \text{媒質中で減衰しない}\\ \gamma\omega>0 & \text{媒質中で指数関数的に減衰}\end{cases} \end{aligned} \right. \qquad \omega=0\ \text{(SC)},\ \gamma\to\infty
$$

**Lorentz ゲージを超えて**（ゲージ対称性で記述できるか？）

![図 258](/posts/electrodynamics-note/fig_258.png)

*図中の表記：波动算符的逆 = 波動演算子の逆*

この項が 0 でないと仮定すると、Lorentz ゲージとは限らない。**0 ならば質量 0 の粒子；0 でなければソースの寄与がある。**

**電位の多重極展開**

![図 259](/posts/electrodynamics-note/fig_259.png)

$$
\varphi_0=\frac{1}{4\pi\varepsilon_0r}\int d\tau'\rho(\vec r\,{}')\quad\text{点電荷}
$$

![図 260](/posts/electrodynamics-note/fig_260.png)

*図中の表記：多极矩 = 多重極モーメント*

$$
q_{i_1\cdots i_n}=\int d\tau'\,x'_{i_1}\cdots x'_{i_n}\rho(\vec r\,{}')
$$

または

$$
\varphi_n=\frac{1}{\varepsilon_0}\sum_{m=-n}^{n}\frac{1}{2n+1}\frac{1}{r^{n+1}}Y_{nm}(\theta,\phi)\int d\tau'\,\rho(\vec r\,{}')r'^{\,n}Y^*_{nm}(\theta',\phi').
$$

対応して $\vec E=\vec E_0+\vec E_1+\cdots$、$\vec E_n=-\nabla\varphi_n$、$\varphi_{n+1}/\varphi_n\sim r'/r$。

**電気双極子**

![図 261](/posts/electrodynamics-note/fig_261.png)

$$
\vec p=\sum_{i_1=1}^{3}q_{i_1}\vec e_{i_1}=\int d\tau'\,\vec r\,{}'\rho(\vec r\,{}')
$$

$$
\vec E_1=\frac{1}{4\pi\varepsilon_0}\vec p\cdot\nabla\nabla\frac1r=\frac{1}{4\pi\varepsilon_0}\Big[-\frac{\vec p}{r^3}+\frac{3\vec r(\vec p\cdot\vec r)}{r^5}\Big]-\frac{\vec p}{3\varepsilon_0}\delta(\vec r)
$$

**電気四重極子**

![図 262](/posts/electrodynamics-note/fig_262.png)

ここで

$$
Q_{ij}=\int d\tau'\,(3x'_ix'_j-r'^2\delta_{ij})\rho(\vec r\,{}')\quad\text{電気四重極モーメント},\qquad \sum_iQ_{ii}=0 ,
$$

$$
\overleftrightarrow{Q}=\int d\tau'\,(3\vec r\,{}'\vec r\,{}'-r'^2\overleftrightarrow{I})\rho(\vec r\,{}').
$$

対応する**電気四重極モーメントの電場**：

![図 263](/posts/electrodynamics-note/fig_263.png)

**電気四重極モーメント**

![図 25](/posts/electrodynamics-note/fig_25.png)

![図 264](/posts/electrodynamics-note/fig_264.png)

すると

![図 265](/posts/electrodynamics-note/fig_265.png)

**電気多重極子のエネルギー**

![図 266](/posts/electrodynamics-note/fig_266.png)

$$
\vec E(\vec r)=\vec E(0)+\sum_{n=1}^{\infty}\frac{1}{n!}\sum_{i_1\cdots i_n}^{3}x_{i_1}\cdots x_{i_n}\Big[\frac{\partial}{\partial x_{i_1}}\cdots\frac{\partial}{\partial x_{i_n}}\vec E(\vec r)\Big]_{r=0}
$$

エネルギー

![図 267](/posts/electrodynamics-note/fig_267.png)

*図中の表記：多极矩的能量 = 多重極モーメントのエネルギー*

ここで

![図 268](/posts/electrodynamics-note/fig_268.png)

$\vec E$ の $r$ 付近での振る舞いにのみ関係する。

それぞれ列挙すると：

![図 269](/posts/electrodynamics-note/fig_269.png)

*図中の表記：点电荷 = 点電荷、偶极矩 = 双極子モーメント、四极矩 = 四重極モーメント*

ここで $\nabla\cdot\vec E=0$ を用いると、$\sum_{i,j=1}^3\delta_{ij}q_{kk}\frac{\partial E_i}{\partial x_j}=q_{kk}\nabla\cdot\vec E=0$；また $Q_{ij}=3q_{ij}-\delta_{ij}q_{kk}$。

**力**

![図 270](/posts/electrodynamics-note/fig_270.png)

ここで $\vec F_0=Q\vec E(0)$、$\vec F_n=\dfrac{1}{n!}\sum_{i_1\cdots i_n}^{3}q_{i_1\cdots i_n}\big(\partial_{x_{i_1}}\cdots\partial_{x_{i_n}}\vec E\big)_0$。

![図 271](/posts/electrodynamics-note/fig_271.png)

*図中の表記：电偶极 = 電気双極子、电四极 = 電気四重極*

$\nabla^2\vec E=-\nabla[\nabla^2\varphi]_{r=0}=0$ を用いた。

ゲージ変換 $\vec A'=\vec A+\nabla\chi$、$\varphi'=\varphi-\dfrac{\partial\chi}{\partial t}$ $\Rightarrow$ $\tilde\varphi\to\tilde\varphi'=\tilde\varphi-\chi$：

![図 272](/posts/electrodynamics-note/fig_272.png)

そこで

$$
\mu_0\vec j=\frac{m^2c^2}{\hbar^2}\big[\vec A+\nabla\tilde\varphi\big],\qquad \frac{\rho}{\varepsilon_0}=\frac{m^2c^2}{\hbar^2}\Big[\varphi-\frac{\partial\tilde\varphi}{\partial t}\Big]
$$

**これはゲージ不変である**。すなわちゲージ変換を行うと

$$
\left\{ \begin{aligned} \vec A'&=\vec A+\nabla\chi\\ \varphi'&=\varphi-\partial\chi/\partial t\\ \tilde\varphi'&=\tilde\varphi-\chi \end{aligned} \right. \qquad\text{が成り立つ。}
$$

先ほどのもの：$\chi=\tilde\varphi$ とし、$\tilde\varphi'=\tilde\varphi-\tilde\varphi=0$ とすれば、$\mu_0\vec j=\frac{m^2c^2}{\hbar^2}\vec A$、$\rho/\varepsilon_0=\frac{m^2c^2}{\hbar^2}\varphi$ が得られる。これらは直接の類推から得たものだが、今回のものは拡張されたゲージ不変な表式である。

先に、Lorentz ゲージ $\Rightarrow$ 電荷保存、と述べた。実は、直接推測した $\mu_0\vec j=\frac{m^2c^2}{\hbar^2}\vec A$、$\rho/\varepsilon_0=\frac{m^2c^2}{\hbar^2}\varphi$ が、$\chi=-\tilde\varphi$ というゲージの特殊な結果だったからである。つまり先に拡張された結果があり、そこから $\chi=-\tilde\varphi$ をとったのである。

拡張後（……）はより一般的な形になる

$$
\mu_0\vec j=\frac{m^2c^2}{\hbar^2}\big[\vec A+\nabla\tilde\varphi\big],\qquad \frac{\rho}{\varepsilon_0}=\frac{m^2c^2}{\hbar^2}\Big[\varphi-\frac{\partial\tilde\varphi}{\partial t}\Big]
$$

かつ

![図 273](/posts/electrodynamics-note/fig_273.png)

拡張後も電荷保存は成り立つ。条件は

$$
\tilde\varphi=\frac{-1}{\big[\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\big]}\Big[\nabla\cdot\vec A+\frac{1}{c^2}\frac{\partial\varphi}{\partial t}\Big].
$$

したがって、いわゆる「Lorentz ゲージ $\Leftrightarrow$ 電荷保存」は、次のことにすぎない：

$$
\text{任意のゲージ}\Leftarrow\tilde\varphi\ \Rightarrow \begin{cases} \tilde\varphi=0\Leftrightarrow\text{Lorentz ゲージ}\\ \nabla\cdot\vec j+\dfrac{\partial\rho}{\partial t}=0 \end{cases}
$$

**有効光子質量の起源**：これまでの議論では、$m$ は**現象論的なパラメータ**にすぎなかった。$\downarrow$ 拡張の方法の一つ：

$$
\mu_0\vec j=\frac{m^2c^2}{\hbar^2}\big(\vec A+\nabla\tilde\varphi\big),\qquad \frac{\rho}{\varepsilon_0}=\frac{m^2c^2}{\hbar^2}\Big(\varphi-\frac{\partial\tilde\varphi}{\partial t}\Big)
$$

$\dfrac{mc}{\hbar}=\bar\Phi$ とおく（$\bar\Phi$ はここでは定数項としたが、本来は動力学的な場であるはず）：

$$
\mu_0\vec j=\bar\Phi^2\big(\vec A+\nabla\tilde\varphi\big),\qquad \frac{\rho}{\varepsilon_0}=\bar\Phi^2\Big(\varphi-\frac{\partial\tilde\varphi}{\partial t}\Big)
$$

さらに拡張する：

**拡張された電磁的性質の方程式**

![図 274](/posts/electrodynamics-note/fig_274.png)

ここで $\Phi\equiv\bar\Phi e^{i\tilde\varphi}$**（$\bar\Phi$：絶対値、$\tilde\varphi$：偏角）**。

$$
-\Big(\nabla\cdot\vec A+\frac{1}{c^2}\frac{\partial\varphi}{\partial t}\Big)=\Big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\Big)\tilde\varphi\qquad\text{（}\tilde\varphi\text{ の定義）}
$$

$$
\Rightarrow\ -\Big[\nabla\cdot\big(\vec A+\nabla\tilde\varphi\big)+\frac{1}{c^2}\frac{\partial}{\partial t}\Big(\varphi-\frac{\partial\tilde\varphi}{\partial t}\Big)\Big]
$$

![図 275](/posts/electrodynamics-note/fig_275.png)

*図中の表記：作为常数放入） = 定数として入れる）*

![図 276](/posts/electrodynamics-note/fig_276.png)

ここから $\bar\Phi$ 場の質量の二乗が $4\phi_0^2V''(\phi_0^2)$ と読み取れる。ただし $\phi_0=\frac{mc}{\hbar}$。上の二式はそれぞれ Im、Re の部分で、まとめて書くと：

![図 277](/posts/electrodynamics-note/fig_277.png)

*図中の表記：则 = すると*

**静的、ゼロ電位**：$\vec A\to\dfrac{e^*}{c\hbar}\vec A$、$\Phi=\sqrt{\dfrac{\mu_0e^*\hbar}{m^*}}\Psi$、

$$
V'(|\Phi|^2)=-\frac{2m^*}{\hbar^2}\Big[\alpha+\frac{\beta m^*}{\mu_0e^*\hbar}|\Phi|^2\Big]
$$

$$
\Big(\nabla-\frac{e^*}{c\hbar}i\vec A\Big)\cdot\Big(\nabla-\frac{e^*}{c\hbar}i\vec A\Big)\Psi-\frac{2m^*}{\hbar^2}\big[\alpha+\beta|\Psi|^2\big]\Psi=0\qquad\text{Ginzburg--Landau}
$$

$\Psi$ は**秩序パラメータ**。$\downarrow$ 渦解。

**多重極展開**

**一般的な議論**

- 電荷分布の塊 $=$ 球対称 $+$ 双極子分布 $+$ 四重極分布 $+\cdots$

- 電荷 $=$（多重極）$+$ 遠方での電気的な等価効果

- 電流 $=$（磁気双極子モーメント $+\cdots$）$+$ 遠方での磁気的な等価効果

$$
g(x')=g(0)+\sum_{n=1}^{\infty}\frac{1}{n!}\frac{\partial^ng(x')}{\partial x'^n}\Big|_{x'=0}x'^n\qquad\text{3 変数関数への拡張}
$$

![図 278](/posts/electrodynamics-note/fig_278.png)

![図 279](/posts/electrodynamics-note/fig_279.png)

*図中の表記：换为对 = ～に関する、的微商 = ～の微分、可先取 = まず～をとってよい、再微商 = その後で微分、球谐函数 = 球面調和関数*

**トルク**

![図 280](/posts/electrodynamics-note/fig_280.png)

対応する

![図 281](/posts/electrodynamics-note/fig_281.png)

**ベクトルポテンシャルの多重極展開 & 磁気多重極モーメント**

![図 282](/posts/electrodynamics-note/fig_282.png)

$$
\vec A_n(\vec r)=\frac{\mu_0}{4\pi}\sum_{i_1\cdots i_n}^{3}\frac{(-1)^n}{n!}\Big[\partial_{x_{i_1}}\cdots\partial_{x_{i_n}}\frac1r\Big]\vec J_{i_1\cdots i_n}
$$

$\frac{1}{4\pi\varepsilon_0}\to\frac{\mu_0}{4\pi}$、$\rho\to\vec j$ と置き換えるだけである。

$$
\vec B=\vec B_0+\cdots,\qquad \vec B_n=\nabla\times\vec A_n
$$

**磁荷**

$$
\vec A_0(\vec r)=\frac{\mu_0}{4\pi}\frac{\vec J}{r},\qquad \vec J=\int d\tau'\,\vec j(\vec r\,{}')=\int d\tau'\,\nabla'\cdot\big[\vec j(\vec r\,{}')\vec r\,{}'\big]=\oint_\infty d\vec S'\cdot\big[\vec j(\vec r\,{}')\vec r\,{}'\big]=0
$$

したがって $\vec A_0(\vec r)=0$、$\vec B_0(\vec r)=0$。系の大きさの効果を無視すると $\to$ 点磁荷は 0 である。

**磁気双極子**

![図 283](/posts/electrodynamics-note/fig_283.png)

![図 284](/posts/electrodynamics-note/fig_284.png)

次を利用した

$$
\int d\tau'\,(x'_ij_k+x'_kj_i)=\sum_{l=1}^{3}\int d\tau'\,\frac{\partial}{\partial x'_l}(j_lx'_ix'_k)=\oint_\infty d\vec S'\cdot(\vec j\,x'_ix'_k)=0
$$

![図 285](/posts/electrodynamics-note/fig_285.png)

$$
\vec m=\frac12\int d\tau'\,\vec r\,{}'\times\vec j
$$

$$
\vec m=\frac12\sum_i\vec r_i\times q_i\vec v_i'=\frac12\sum_i\frac{q_i}{M_i}\vec L_i\ \overset{\text{電荷質量比が等しい}}{=}\ \frac{q}{2M}\vec L
$$

系は一つの**磁気双極子モーメント** $\vec m$ に簡約される：電流 $J$ が面 $S$ 上に一様に分布し、$S\to0$、$J\to\infty$ で $JS$ は有限という電流ループである。

この系に対し、最低次は**磁気双極子の寄与**である：

![図 286](/posts/electrodynamics-note/fig_286.png)

*図中の表記：电流环） = 電流ループ）*

**放射電磁場**

時間変化するもの：

![図 287](/posts/electrodynamics-note/fig_287.png)

*図中の表記：推迟时间记号 = 遅延時間の記号*

$$
\oint_\infty d\vec\sigma\cdot\vec S=\oint_\infty d\vec\sigma\cdot(\vec E\times\vec H)\overset{?}{=}0
$$

> **【遅延効果と $1/R$ 項】**
>
> 遅延効果がなければ $t^*=t$、$\nabla t^*=0$ なので、場の強さ $\sim$ のうち $\nabla\frac1R\sim\frac{1}{R^2}$ のみ（場の強さは $\infty$ で $\frac{1}{R^2}$ に従って減衰する）；  
> 遅延効果があれば $\frac{\nabla t^*}{R}\sim\frac{\nabla R}{R}\sim\frac1R$ が現れうるので、$\frac1R$ に従って減衰する項が現れる（これらは……とみなす）。

$$
\vec n=\frac{\vec R}{R}=\frac{\vec r}{r}+O\Big(\frac1r\Big),\qquad \frac{\partial t^*}{\partial t}=1,\qquad \nabla t^*=-\nabla\frac Rc=-\frac{\vec n}{c}
$$

![図 288](/posts/electrodynamics-note/fig_288.png)

![図 289](/posts/electrodynamics-note/fig_289.png)

*図中の表記：辐 = 放射*

なぜ $\frac1R$ に作用させないのか？A：ここでは $\frac1r$ で減衰する項だけを考えるから。

![図 290](/posts/electrodynamics-note/fig_290.png)

*図中の表記：辐 = 放射、规范） = ゲージ）*

そこで

> **【放射場】**
> 
> > $$\vec n\times\vec E_{\text{放射}}=c\vec B_{\text{放射}},\qquad c\vec B_{\text{放射}}\times\vec n=\vec E_{\text{放射}}$$
>
> $\vec E_{\text{放射}}$、$\vec B_{\text{放射}}$ は $\frac1r$ の部分である。
>

![図 291](/posts/electrodynamics-note/fig_291.png)

**放射パワー**

![図 292](/posts/electrodynamics-note/fig_292.png)

*図中の表記：球 = 球*

$$
R=|\vec r-\vec r\,{}'|=(r^2+r'^2-2\vec r\cdot\vec r\,{}')^{1/2}=r\Big(1-\vec n\cdot\frac{\vec r\,{}'}{r}+\cdots\Big)=r-\vec n\cdot\vec r\,{}'+\cdots
$$

![図 293](/posts/electrodynamics-note/fig_293.png)

*図中の表記：辐 = 放射、仅想保留 = ～だけを残したい、的项 = ～の項*

ここで $\big(\frac{\vec n\cdot\vec r\,{}'}{c}\big)^k=\sum_{i_1\cdots i_k}^{3}\big(\frac{n_{i_1}x'_{i_1}}{c}\big)\cdots\big(\frac{n_{i_k}x'_{i_k}}{c}\big)$。

$$
\vec J_{i_1\cdots i_k}(t)=\int d\tau'\,\vec j(\vec r\,{}',t)\,x'_{i_1}\cdots x'_{i_k}
$$

![図 26](/posts/electrodynamics-note/fig_26.png)

以上より、**放射部分のベクトルポテンシャル**は

$$
\vec A(\vec r,t)\big|_{\text{放射}}=\frac{\mu_0}{4\pi r}\sum_{k=0}^{\infty}\frac{1}{k!}\frac{1}{c^k}\,\underbrace{\vec n\vec n\cdots\vec n}_{k}\ \vdots\ \overset{(k)}{\overleftrightarrow{J}}\Big(t-\frac rc\Big)
$$

（$\overset{(k)}{\overleftrightarrow J}$：$k$ 階テンソル $\vec J_{i_1\cdots i_k}$ の $t$ に関する $k$ 階導関数。）

したがって

![図 294](/posts/electrodynamics-note/fig_294.png)

*図中の表記：辐 = 放射*

各多重極展開の部分に対応して：

$$
\vec B_k=\frac{\mu_0}{4\pi r}\frac{1}{k!}\sum_{i_1\cdots i_k=1}^{3}\frac{n_{i_1}\cdots n_{i_k}}{c^{k+1}}\frac{\partial^{k+1}}{\partial t^{k+1}}\vec J_{i_1\cdots i_k}\Big(t-\frac rc\Big)\times\vec n
$$

$\vec B_{k+1}$ は $\vec B_k$ より $\frac1cx'\frac{\partial}{\partial t}\sim\frac{(\text{空間スケール }l')\,\omega}{c}\sim\frac{l'}{\lambda}$ だけ余分に含むので、展開には**空間スケール $l'\ll\lambda$** が必要である。

ここで各項の構成を調べる。

![図 295](/posts/electrodynamics-note/fig_295.png)

第一項は全微分で、境界では 0；第二項では $\nabla\cdot\vec j=-\frac{\partial\rho}{\partial t}$ を用いる。ここで $\vec p=q_i\vec e_i$、$q_i=\int d\tau'\,x'_i\rho(\vec r\,{}',t)$。

**次に $\vec B_1$ の部分を求める**

![図 296](/posts/electrodynamics-note/fig_296.png)

*図中の表記：全微商项 = 全微分項*

（$\nabla\cdot\vec j+\frac{\partial}{\partial t}\rho=0$ を用いた。）

![図 297](/posts/electrodynamics-note/fig_297.png)

$\left.\frac{\partial}{\partial t^*}\rho(\vec r\,{}',t^*)\right|_{t^*=t'-\frac rc}=\left.\frac{\partial}{\partial t}\rho\big(\vec r\,{}',t-\frac rc\big)\right|_{t=t'}$；$\int d\tau'$ をとった後は $r,t$ の関数である。

**電気双極子放射**（短いアンテナ）

![図 27](/posts/electrodynamics-note/fig_27.png)

$$
J=\frac{dQ_A}{dt}=J_0\cos\omega t,\qquad Q_A=\frac{J_0}{\omega}\sin\omega t,
$$

$$
l\to0,\ \frac{J_0}{\omega}\to\infty,\ l\frac{J_0}{\omega}\ \text{固定},\qquad \vec p=Q_A\vec l=\frac{J_0}{\omega}\vec l\sin\omega t
$$

**双極子放射**

$$
\vec B(\vec r,t)=\frac{\mu_0}{4\pi cr}\ddot{\vec p}\Big(t-\frac rc\Big)\times\vec n
$$

$$
\vec S(\vec r,t)=\frac{c}{\mu_0}B^2\vec n=\frac{\mu_0l^2}{(4\pi)^2cr^2}\dot J^2\Big(t-\frac rc\Big)\sin^2\theta\,\vec n,\qquad \frac{dI}{d\Omega}=\frac{\mu_0l^2}{(4\pi)^2c}\dot J^2\Big(t-\frac rc\Big)\sin^2\theta=Sr^2
$$

![図 298](/posts/electrodynamics-note/fig_298.png)

$$
\bar I=\frac{\mu_0l^2\omega^2J_0^2}{12\pi c}=\frac{\mu_0l^2\omega^2}{6\pi cR}\Big(\frac12J_0^2R\Big)=\frac{R_{\text{放射}}}{R}P_{\text{熱}}
$$

**電気四重極放射**

![図 28](/posts/electrodynamics-note/fig_28.png)

![図 299](/posts/electrodynamics-note/fig_299.png)

![図 300](/posts/electrodynamics-note/fig_300.png)

$$
\vec S(\vec r,t)=\frac{c}{\mu_0}B^2\vec n=\frac{\mu_0l^4q_0^2\omega^6}{c^3r^2(4\pi)^2}\sin^2\omega\Big(t-\frac rc\Big)\sin^2\theta\cos^2\theta\,\vec n
$$

$$
\frac{dI}{d\Omega}=Sr^2=\frac{\mu_0l^4q_0^2\omega^6}{(4\pi)^2c^3}\sin^2\theta\cos^2\theta\sin^2\omega\Big(t-\frac rc\Big)
$$

**立体角積分**を行う：

![図 301](/posts/electrodynamics-note/fig_301.png)

$$
\bar I=\frac{\mu_0l^4q_0^2\omega^6}{60c^3\pi}=\frac{\mu_0l^4J_0^2\omega^4}{60c^3\pi}=\frac{R_{\text{放射}}}{R}\Big(\frac12J_0^2R\Big),\qquad R_{\text{放射}}=\frac{\mu_0l^4\omega^4}{30\pi c^3}
$$

**磁気双極子放射**

半径 $a$ の電流ループ、$I=I_0\cos\omega t$、$\vec m=I\pi a^2\vec e_z$。

![図 302](/posts/electrodynamics-note/fig_302.png)

そこで

$$
\vec B(\vec r,t)=\frac{\mu_0}{4\pi c^2r}(\ddot{\vec m}\times\vec n)\times\vec n=-\frac{\omega^2\mu_0\pi a^2}{4\pi c^2r}I_0\cos\omega t^*\,(\vec e_z\times\vec n)\times\vec n
$$

![図 303](/posts/electrodynamics-note/fig_303.png)

したがって

![図 304](/posts/electrodynamics-note/fig_304.png)

*図中の表記：辐 = 放射*

**電磁波の回折**　**ホイヘンスの原理**

$u\subset E_x,E_y,E_z,B_x,B_y,B_z$；$\vec R=\vec r\,{}'-\vec r$、$\vec r\subset\tau$。

成分は波動方程式を満たす

$$
\nabla^2u(\vec r,t)-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}u(\vec r,t)=0
$$

示したいのは、波動方程式を満たしさえすれば、**空間中の一点と波面上の波との関係**、あるいは曲面上の一点の波の振幅との関連が成り立つということである。

![図 29](/posts/electrodynamics-note/fig_29.png)

*図中の表記：空间曲面 = 空間曲面*

![図 305](/posts/electrodynamics-note/fig_305.png)

*図中の表記：分部 = 部分積分*

$$
\nabla't^*=-\frac1c\nabla'R=-\frac{\vec R}{cR}
$$

![図 306](/posts/electrodynamics-note/fig_306.png)

（波動方程式を利用）

以上より

$$
\frac1R\nabla'^2u\Big(\vec r\,{}',t-\frac Rc\Big)=-\frac2c\nabla'\cdot\Big\{\frac{\vec R}{R^2}\frac{\partial}{\partial t^*}u(\vec r\,{}',t^*)\Big\}.
$$

したがって

![図 307](/posts/electrodynamics-note/fig_307.png)

**小さな孔のある無限に広い平面に平面波が入射する場合を考える**

**キルヒホッフの仮定**：孔の内側を除き、$u$、$\nabla u$ は $S$ 面上の至るところで 0；孔の内側では $u$、$\nabla u$ は遮蔽物がないときの入射波の値をとる。すると

$$
u(\vec r,t)=\begin{cases}0 & \text{孔の外側}\\ Ae^{i(\omega t-\frac{\omega z}{c})} & \text{孔の内側}\end{cases}
$$

$$
u(\vec r,t)=\frac{1}{4\pi}\oint d\vec S'\cdot\Big\{\frac1R\nabla'u(\vec r\,{}',t^*)\big|_{t^*}+\frac{\vec R}{R^3}u(\vec r\,{}',t^*)+\frac{\vec R}{cR^2}\frac{\partial}{\partial t^*}u(\vec r\,{}',t^*)\Big\}\Big|_{t^*=t-\frac Rc}
$$

$$
\nabla'u(\vec r\,{}',t^*)\big|_{t^*}=-\frac{i\omega}{c}\vec e_zu(\vec r\,{}',t^*),\qquad \frac{\partial}{\partial t^*}u(\vec r\,{}',t^*)=i\omega u(\vec r\,{}',t^*)
$$

![図 308](/posts/electrodynamics-note/fig_308.png)

*図中の表記：孔 = 孔*

- 観測点がスクリーンから遠いとき、$\frac{i\omega}{cR}(1+\cos\theta)$ の寄与が大きい $\to$ フラウンホーファー回折；

- 近いとき、$\frac{\cos\theta}{R^2}$ の寄与が大きい $\to$ フレネル回折。

**例：円孔による回折**

半径 $a$ の円形の小さな孔に対し、$\vec\rho=\rho\cos\phi\,\vec e_\parallel+\rho\sin\phi\,\vec e_\perp$、

$$
-\vec R=\vec r-\vec\rho,\qquad \vec r\cdot\vec e_z=r\cos\theta_3,\qquad \vec r\cdot\vec e_\parallel=r\sin\theta_3 .
$$

![図 30](/posts/electrodynamics-note/fig_30.png)

$$
R=(r^2+\rho^2-2\vec r\cdot\vec\rho)^{1/2}=\big[r^2+\rho^2-2r\rho\cos\phi\sin\theta_3\big]^{1/2}
$$

$$
\cos\theta=\frac{-\vec R\cdot\vec e_z}{R}=\frac{r\cos\theta_3}{R}=\frac{r\cos\theta_3}{[r^2+\rho^2-2r\rho\cos\phi\sin\theta_3]^{1/2}}
$$

$$
R=r\Big[1+\frac{\rho^2}{r^2}-\frac{2\rho}{r}\cos\phi\sin\theta_3\Big]^{1/2}\ \overset{\rho\ll r}{=}\ r-\rho\cos\phi\sin\theta_3+\cdots
$$

$$
\cos\theta=\cos\theta_3\Big[1+\frac\rho r\cos\phi\sin\theta_3+\cdots\Big]
$$

そこで

![図 309](/posts/electrodynamics-note/fig_309.png)

*図中の表記：孔 = 孔*

$$
J_0(z)=\frac{1}{2\pi}\int_0^{2\pi}d\phi\,e^{iz\cos\phi},\qquad \frac{d}{dz}\big(zJ_1(z)\big)=zJ_0(z)
$$

したがって

![図 310](/posts/electrodynamics-note/fig_310.png)

## Chap.2　静電場と定常電流の電磁場

**静電ポテンシャルとその微分方程式**

$$
\nabla\cdot\vec D=\rho_f,\qquad \nabla\cdot\vec B=0,\qquad \nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\times\vec H=\vec j_c+\frac{\partial\vec D}{\partial t}
$$

静的な電磁場は $\dfrac{\partial\vec E}{\partial t}=0$、$\dfrac{\partial\vec B}{\partial t}=0$ を満たす（$\frac{\partial\vec B}{\partial t}$、$\frac{\partial\vec D}{\partial t}$ の項が消える）ので、

$$
\left\{\begin{aligned}\nabla\cdot\vec D&=\rho_f\\ \nabla\times\vec E&=0\end{aligned}\right. \qquad \left\{\begin{aligned}\nabla\cdot\vec B&=0\\ \nabla\times\vec H&=\vec j_c\end{aligned}\right.
$$

静電場と静磁場は互いに結合しないので、別々に議論でき、単独で扱える。

**静電場**

$$
\left\{\begin{aligned}\nabla\cdot\vec D&=\rho_f\\ \nabla\times\vec E&=0\end{aligned}\right. \qquad\text{さらに電磁的な構成方程式を加えて}\quad \left\{\begin{aligned}\vec D&=\varepsilon\vec E\\ \vec j&=\rho\vec E\end{aligned}\right.
$$

境界条件

$$
\left\{\begin{aligned}\vec n\cdot(\vec D_2-\vec D_1)&=\sigma_f\\ \vec n\times(\vec E_2-\vec E_1)&=0\end{aligned}\right.\qquad \vec n:\ 1\to2
$$

$$
\oint d\vec l\cdot\vec E=\int d\vec S\cdot(\nabla\times\vec E)=0,\qquad\text{このとき}\ \int_1^2d\vec l\cdot\vec E\ \text{は経路によらない}.
$$

**電位関数**

$$
\varphi_2-\varphi_1=-\int_1^2d\vec l\cdot\vec E\quad\Longleftrightarrow\quad\vec E=-\nabla\varphi
$$

渦なし場 $=$ スカラー場の勾配。

$\varphi|_\infty=0$ とおくと、$\varphi_1=\int_1^\infty d\vec l\cdot\vec E=\int_1^\infty d\vec l\cdot\vec F_{\text{単位電荷}}$ となる。

$\varphi(\vec r)$：単位正電荷を $\vec r$ から $\infty$ まで動かすときの仕事；$\vec E=-\nabla\varphi$。

**電位の形式**（逆二乗則に由来する局所的な方程式）：

![図 311](/posts/electrodynamics-note/fig_311.png)

*図中の表記：边界） = 境界）、电偶极层密度） = 電気双極子層の密度）*

![図 31](/posts/electrodynamics-note/fig_31.png)

一般には双極子層はないので、**電位は連続**である。

**極値なし定理**

> 一様な媒質中の、電荷分布のない領域内のどの点でも、静電ポテンシャルが極大値や極小値をとることはない。

もし成り立たないなら、ある点 $\varphi$ が存在し、したがってそこに電荷があることになって矛盾する。

![図 32](/posts/electrodynamics-note/fig_32.png)

---

## Part.6　静場と定常場の一般的な解法

書いているうちに👴は電磁気学の試験がもうすぐに迫ってきたので、はは、もう寝そべることにした、はは😄

anyway、今回は静場と定常場の一般的な解法で、Laplace 方程式を数理的な方法で厳密に解く方法、およびその解をうまく使ってできるだけ多くの問題を解く方法、さらに電気映像法や Green 関数法などを扱う。

期末頑張れTAT

一様な線形媒質では、電位分布は $\nabla^2\varphi=-\rho_f/\varepsilon=-\rho_f/\varepsilon_0\varepsilon_r$ を満たす。真空の $\nabla^2\varphi=-\rho/\varepsilon_0$ と比べると、

$$
\rho=\rho_f+\rho',\qquad \rho'=\Big(\frac{1}{\varepsilon_r}-1\Big)\rho_f .
$$

分極によって、自由電荷のところの**総電荷量**は元の $\dfrac{1}{\varepsilon_r}$ になる。

無限に広い一様な線形媒質なら、電位分布は

$$
\nabla^2\varphi=-\frac{\rho_f}{\varepsilon}=-\frac{\rho_f}{\varepsilon_0\varepsilon_r},\qquad \varphi|_{r\to\infty}\to\frac1r ;
$$

を満たす；真空の場合

$$
\nabla^2\varphi_f=-\frac{\rho_f}{\varepsilon_0},\qquad \varphi_f|_{r\to\infty}\to\frac1r ,
$$

と比べて、$\varphi=\dfrac{\varphi_f}{\varepsilon_r}$、$\vec E=\dfrac{\vec E_f}{\varepsilon_r}$ が解である。

## 等角写像

$w=f(z)$ が $\forall z$ で満たすこと：(1) 伸縮が不変（弦の選び方によらない）；(2) 回転角が不変（点だけで決まる）。

**導関数の幾何学的な意味**：$z_0$ を通る曲線 $C$ $\xrightarrow{\ f\ }$ $w_0=f(z_0)$ を通る曲線 $\Gamma$。

1.  $|f'(z_0)|$ は伸縮係数（$w_0$ を通る弦の長さと $z_0$ を通る弦の長さの比）である；

2.  $\arg f'(z_0)$ は回転角である。

> **【等角写像】**
>
> **必要十分条件**：$f(z)$ が $D$ 内で解析的であり、かつ $f'(z)$ が $D$ 内のどこでも零でないこと。
>
> **性質**：
>
> 1.  $D$ 内の小さな円周は、高次の無限小の差を除いて円周である；
>
> 2.  $D$ 内の 2 曲線のなす角は変換後も変わらない；
>
> 3.  $D$ 内の任意の領域の像は領域である；
>
> 4.  $D$ 内の任意の点で $f(z)$ は極大値も極小値もとれない；
>
> 5.  $D$ 内の任意の点で $f(z)$ は単葉である。

**2 次元 Laplace 方程式**

$$
\nabla^2\varphi=\frac{\partial^2\varphi}{\partial x^2}+\frac{\partial^2\varphi}{\partial y^2}=-\frac{\rho}{\varepsilon_0}
$$

$z=x+iy$、$w=f(z)=\xi+i\eta$ を用いる変換とする。

$$
\text{解析的}\ \Leftrightarrow\ \frac{\partial\xi}{\partial x}=\frac{\partial\eta}{\partial y},\qquad \frac{\partial\xi}{\partial y}=-\frac{\partial\eta}{\partial x}
$$

![図 312](/posts/electrodynamics-note/fig_312.png)

すると

![図 313](/posts/electrodynamics-note/fig_313.png)

![図 314](/posts/electrodynamics-note/fig_314.png)

を用いて

![図 315](/posts/electrodynamics-note/fig_315.png)

したがって

$$
\frac{\partial^2\varphi}{\partial\xi^2}+\frac{\partial^2\varphi}{\partial\eta^2}=-\frac{\rho}{|f'(z)|^2\varepsilon_0}=-\frac{\rho}{|f'(f^{-1}(w))|^2\varepsilon_0}\qquad\text{新しい Laplace 方程式}
$$

**例：導体のくさび**

$$
w=\xi+i\eta=(x+iy)^{\pi/\beta}=r^{\frac\pi\beta}e^{i\frac\pi\beta\theta}
$$

![図 33](/posts/electrodynamics-note/fig_33.png)

$$
\begin{aligned} \varphi&=V_0-E_0\eta=V_0-E_0\,\mathrm{Im}(x+iy)^{\frac\pi\beta}=V_0-E_0r^{\frac\pi\beta}\sin\Big(\frac\pi\beta\theta\Big),\qquad \vec E=E_0\vec e_\eta \end{aligned}
$$

**例：偏心した導体円筒**

$$
w=\xi+i\eta=\frac{az+b}{cz+d}
$$

![図 34](/posts/electrodynamics-note/fig_34.png)

**Laplace 方程式**

1.  自由電荷がない場合：$\nabla^2\varphi=0$（境界がもたらす $\varphi\neq0$）；

2.  自由電荷がある場合：電位への寄与は $\dfrac{1}{4\pi\varepsilon}\displaystyle\int\frac{\rho\,d\tau'}{R}$（境界電荷および領域外の電荷による電位への寄与を $\varphi'$ とする）。

すると

$$
\varphi=\frac{1}{4\pi\varepsilon}\int d\tau'\,\frac{\rho}{R}+\varphi' ,
$$

$$
\nabla^2\varphi'=\nabla^2\Big[\varphi-\frac{1}{4\pi\varepsilon}\int d\tau'\,\frac{\rho}{R}\Big]=-\frac{\rho_f}{\varepsilon}-\frac{1}{4\pi\varepsilon}\int d\tau'\,\rho\,\nabla^2\frac1R=0 .
$$

したがって、電荷があるときは**電荷なし** $+\dfrac{1}{4\pi\varepsilon}\displaystyle\int d\tau'\,\frac{\rho}{R}$ と見なせばよく、どちらも**斉次 Laplace 方程式**を満たすことが要求される。

## 球座標

**例：**

![図 35](/posts/electrodynamics-note/fig_35.png)

![図 316](/posts/electrodynamics-note/fig_316.png)

*図中の表記：有限 = 有限*

$z$ 軸まわりに軸対称で $\phi$ によらない球座標の Laplace 解

$$
\varphi(r,\theta)=\sum_n\Big(a_nr^n+\frac{b_n}{r^{n+1}}\Big)P_n(\cos\theta) .
$$

を利用する。

境界条件で解の形を簡単にする：

![図 317](/posts/electrodynamics-note/fig_317.png)

*図中の表記：有限 = 有限、即 = すなわち*

接続条件 $\to$ 各次数の $P_n(\cos\theta)$ の係数に関する等式になる：

$$
\begin{aligned} &A_0=\frac{B_0}{a}+B', && A_1a=\frac{B_1}{a^2}+B''a,\\ &\varepsilon_rA_1=-2\frac{B_1}{a^3}+B'', && -\frac{B_0}{a^2}=0, \end{aligned}
$$

$$
\left.\begin{aligned} A_na^n&=\frac{B_n}{a^{n+1}}\\ \varepsilon_rnA_na^{n-1}&=-(n+1)\frac{B_n}{a^{n+2}} \end{aligned}\right\}\ n>1, \qquad B''=-E_0,\quad B'=C .
$$

を得る

$$
A_0=C;\qquad A_1=\frac{-3E_0}{\varepsilon_r+2};\qquad B_1=\frac{\varepsilon_r-1}{\varepsilon_r+2}E_0a^3;\qquad A_n=B_n=0 .
$$

したがって

$$
\varphi_1=C-\frac{3\vec E_0\cdot\vec r}{\varepsilon_r+2},\qquad \varphi_2=C+\frac{\varepsilon_r-1}{\varepsilon_r+2}a^3\frac{\vec E_0\cdot\vec r}{r^3}-\vec E_0\cdot\vec r .
$$

## 円柱座標の例 1

![図 36](/posts/electrodynamics-note/fig_36.png)

$$
\varphi=\underbrace{\varphi_0}_{\text{線電荷}}+\underbrace{\varphi_1}_{\text{電荷なしの Laplace 解}}
$$

$$
\begin{aligned} \varphi_0&=-2k_1\eta\ln|\vec r-\vec r_0|+C=2k_1\eta\sum_{n=1}^{\infty}\frac1n\Big(\frac{r_<}{r_>}\Big)^n\cos n\theta-2k_1\eta\ln r_>+C \end{aligned}
$$

$$
\nabla^2\varphi_1=0\ \to\ \varphi_1(r,\theta)=A_0\ln r+B_0+\sum_{n=1}^{\infty}B_nr^{-n}\cos(n\theta+\alpha_n)
$$

$\varphi(r,\theta)=\varphi(r,-\theta)$ という対称性から $\to\alpha_n=0$。

$$
\varphi(a,\theta)=\text{定数},\qquad -a\int_0^{2\pi}d\theta\,\frac{\partial\varphi}{\partial r}\Big|_{r=a}=\frac{\eta'}{\varepsilon}\quad\text{（Gauss の定理、誘導線電荷密度）}
$$

$$
C+2k_1\eta\sum_{n=1}^{\infty}\frac1n\Big(\frac{a}{r_0}\Big)^n\cos n\theta-2k_1\eta\ln r_0+A_0\ln a+B_0+\sum_{n=1}^{\infty}B_na^{-n}\cos n\theta=\text{定数}
$$

$$
\int_0^{2\pi}d\theta\Big[2k_1\eta\sum_{n=1}^{\infty}\Big(\frac{a}{r_0}\Big)^{n-1}\frac{1}{r_0}\cos n\theta+\frac{A_0}{a}-\sum_{n=1}^{\infty}nB_na^{-n-1}\cos n\theta\Big]=-\frac{\eta'}{a\varepsilon_0}
$$

$$
\hookrightarrow\ 2k_1\eta\Big(\frac{a}{r_0}\Big)^n\frac1n+B_na^{-n}=0;\qquad B_n=-2k_1\eta\Big(\frac{a}{r_0}\Big)^n\frac{a^n}{n},\qquad 2\pi\frac{A_0}{a}=-\frac{\eta'}{a\varepsilon_0}
$$

解くと

![図 318](/posts/electrodynamics-note/fig_318.png)

*図中の表記：电像 = 電気映像*

## 球座標の例 2　帯電したリングの電位

![図 37](/posts/electrodynamics-note/fig_37.png)

**特別な場合：$z$ 軸上**。$z$ 軸上の場の点までの距離は $R=|z\vec e_z-\vec c\,|$ で、母関数

$$
\frac1R=\sum_{n=0}^{\infty}\frac{r_<^n}{r_>^{n+1}}P_n(\cos\gamma),
$$

を用いる。

$\gamma$：リングが $z$ 軸に対して張る角；$r_<=\min(z,c)$、$r_>=\max(z,c)$。

$$
\varphi(z,0)=\oint_{\text{リング}}dl\,\frac{k_1\frac{q}{2\pi a}}{R}=\frac{k_1q}{R}=k_1q\sum_{n=0}^{\infty}\frac{r_<^n}{r_>^{n+1}}P_n(\cos\gamma)
$$

一般にリング上以外の場所では：$\nabla^2\varphi=0$；$\varphi|_{r=0}$ は有限、$\varphi|_{r\to\infty}$ には自然境界条件。境界条件と合わせて：

$$
\varphi(r,\theta)=\begin{cases}\displaystyle\sum_{n=0}^{\infty}\frac{B_n}{r^{n+1}}P_n(\cos\theta) & r>c\\[2ex] \displaystyle\sum_{n=0}^{\infty}A_nr^nP_n(\cos\theta) & r< c\end{cases}
$$

$z$ 軸上の電位を用いて係数を決められる：$P_n(1)=1$、

$$
B_n=k_1qc^nP_n(\cos\gamma),\qquad A_n=k_1q\frac{1}{c^{n+1}}P_n(\cos\gamma).
$$

したがって

$$
\varphi(r,\theta)=k_1q\sum_{n=0}^{\infty}\frac{r_<^n}{r_>^{n+1}}P_n(\cos\gamma)P_n(\cos\theta).
$$

一般の領域の電位は積分でも計算できる：

$$
\varphi(r,\theta)=\oint_{\text{リング}}dl\,\frac{k_1(\frac{q}{2\pi a})}{R},
$$

したがって

$$
\varphi(r,\theta)=\frac{k_1qa}{2\pi a}\int_\phi^{\phi+2\pi}d\phi_0\,\frac{1}{\sqrt{r^2+a^2-2ra\sin\theta\cos(\phi_0-\phi)}} .
$$

$\phi_0-\phi=2\alpha+\pi$ とおくと、$\cos(\phi_0-\phi)=-\cos(2\alpha)=2\sin^2\alpha-1$、$d\phi_0=2d\alpha$ なので、

![図 319](/posts/electrodynamics-note/fig_319.png)

*図中の表記：第一类完全椭圆积分 = 第 1 種完全楕円積分*

## 円柱座標の例 2

**接地した導体のくさび**、$0\le\theta\le\beta$：

$$
\varphi(r,\theta)=A_0\ln r+B_0\theta+C_0+\sum_\nu(A_\nu r^\nu+B_\nu r^{-\nu})\cos(\nu\theta+\alpha_\nu)
$$

$$
\varphi(r,0)=\varphi(r,\beta)=0\ \Rightarrow\ \cos\alpha_\nu=\cos(\nu\beta+\alpha_\nu)=0
$$

$\varphi(0,\theta)=0\ \Rightarrow\ B_\nu=0$、$A_0=B_0=C_0=0$ なので、

$$
\varphi(r,\theta)=\sum_{n=1}^{\infty}a_nr^{\frac{n\pi}{\beta}}\sin\Big(\frac{n\pi}{\beta}\theta\Big)
$$

$a_n$ は $r=0$ から離れた境界での境界条件で決まる。

$a_1\neq0$ なら $\Rightarrow$ $\varphi(r,\theta)\xrightarrow{r\to0}a_1r^{\frac\pi\beta}\sin\big(\frac\pi\beta\theta\big)$（一般には最低次は $a_1$ の項である）、

![図 320](/posts/electrodynamics-note/fig_320.png)

$$
\sigma(r)\ \overset{r\to0}{=\!=}\ \pm\varepsilon_0E_\theta(r,0\text{ または }\beta)=\frac{\pi\varepsilon_0a_1}{\beta}r^{\frac\pi\beta-1}
$$

したがって、くさびの頂角の近くでは、面電荷密度は $r^\alpha$ のべき乗で変化する：

![図 38](/posts/electrodynamics-note/fig_38.png)

ゆえに $\beta>\pi$ で尖った角ができるときは、尖った角で面電荷が発散し、尖るほど大きくなる。

## 球座標の例 3

**接地した導体のくさび（3 次元）**、円錐形、$0\le\theta\le\beta$。

一般解

$$
\varphi(r,\theta)=\sum_\nu\Big(a_\nu r^\nu+\frac{b_\nu}{r^{\nu+1}}\Big)P_\nu(\cos\theta)
$$

境界条件：$\varphi(r,\beta)=0\ \Rightarrow\ P_\nu(\cos\beta)=0$；$\varphi(0,\theta)$ は有限 $\Rightarrow b_\nu=0$。したがって

$$
\varphi(r,\theta)=\sum_{n=1}^{\infty}a_nr^{\nu_n}P_{\nu_n}(\cos\theta)\ \overset{\text{もし }a_1\neq0}{\Longrightarrow}\ \varphi(r,\theta)\overset{r\to0}{=}a_1r^{\nu_1}P_{\nu_1}(\cos\theta)
$$

$r\to0$ での電場

![図 321](/posts/electrodynamics-note/fig_321.png)

$r\to0$ での面電荷

$$
\sigma(r)=-\varepsilon_0E_\theta=-a_1\varepsilon_0r^{\nu_1-1}\sin\beta\,P'_{\nu_1}(\cos\beta)
$$

$$
\nu_1=\begin{cases}>1 & 0\le\beta<\frac\pi2\\ 1 & \beta=\frac\pi2\\ <1 & \pi>\beta>\frac\pi2\end{cases}
$$

## 静電問題の一意性定理

静電問題は $\varphi$ で完全に記述される。

![図 39](/posts/electrodynamics-note/fig_39.png)

領域 $\tau$ は外側の境界 $S_0$ と内側の境界 $S_1,S_2,\cdots$ で囲まれているとする；$\tau$ 内の誘電率は**区分的に連続**で、$\tau$ 内の $\rho_f$ の分布は既知であり、かつ次の条件のいずれかが成り立つとする：

1.  $\varphi|_{S_i}$ が既知（第 1 種境界条件）；

2.  $\dfrac{\partial\varphi}{\partial n}\Big|_{S_i}=-E_n|_{S_i}$ が既知（第 2 種境界条件）；

3.  一部では $\varphi|_{S_i}$ が既知で、一部では $\dfrac{\partial\varphi}{\partial n}\Big|_{S_i}$ が既知。

$S_0$ が無限遠にある場合は、無限遠の自然境界条件 $\varphi|_{r\to\infty}\to\frac1r$ または $E|_{r\to\infty}\to\frac{1}{r^2}$ を採用する。

> **【一意性定理】**
>
> このとき、静電場の微分方程式とその境界条件で決まる $\tau$ 内の**電場は一意**である。

![図 40](/posts/electrodynamics-note/fig_40.png)

![図 322](/posts/electrodynamics-note/fig_322.png)

すなわち $\varphi_1'$、$\varphi_1''$ は同じ方程式を満たす。条件

![図 323](/posts/electrodynamics-note/fig_323.png)

*図中の表記：已知 = 既知*

のもとで、$(\varphi_1'\,|\,\varphi_2')$ と $(\varphi_1''\,|\,\varphi_2'')$ の電場が同じであることを示したい。

方程式を引き算すると

![図 324](/posts/electrodynamics-note/fig_324.png)

![図 325](/posts/electrodynamics-note/fig_325.png)

*図中の表記：或 = または*

$$
\int_{\tau_1}d\tau\,\varepsilon_1|\vec E_1'-\vec E_1''|^2+\int_{\tau_2}d\tau\,\varepsilon_2|\vec E_2'-\vec E_2''|^2\overset{?}{=}0\quad\Longleftrightarrow\quad\vec E_1'=\vec E_1'',\ \ \vec E_2'=\vec E_2''
$$

![図 326](/posts/electrodynamics-note/fig_326.png)

*図中の表記：边界上为 = 境界上で、边界上相同 = 境界上で等しい、得证 = 証明終わり*

## 導体が存在するときの一意性定理（大幅に簡単になる）

**導体は等電位**：$\varphi_1-\varphi_2=\int_1^2d\vec l\cdot\vec E$；内部は帯電せず、**電荷は表面に分布する**。

導体の外表面：$E_t=0$、$\vec E_n=\dfrac{\sigma_f}{\varepsilon}\vec n$；$\vec n\times(\vec E_2-\vec E_1)=0$、$\vec n\cdot(\varepsilon_2\vec E_2-\varepsilon_1\vec E_1)=\sigma_f$。

> **【導体があるときの一意性定理】**
>
> 内側の境界 $S_1,S_2,\cdots$ の一部が導体の境界であるとき、$\tau$ が区分的に連続で $\varepsilon_i>0$、$\tau$ 内の $\rho_f$、$\sigma_f$ が既知で、導体の境界について (1)(2) のどちらかが満たされるなら： (1) 導体の電位が既知；(2) 導体上の総電荷が既知、  
> 解は一意である。

**数学的な証明**：外側の境界を $S_0$、内側の境界 $S_1$ を導体とする。

![図 41](/posts/electrodynamics-note/fig_41.png)

同様に 2 つの解 $\varphi'$、$\varphi''$ があると仮定する：

![図 327](/posts/electrodynamics-note/fig_327.png)

*図中の表記：或 = または、常数 = 定数*

$S_0$ の境界条件は先ほどと同じである。すると

$$
\nabla\cdot\big[\varepsilon\nabla(\varphi'-\varphi'')\big]=0,\qquad \oint_{S_1}dS\,\varepsilon\frac{\partial}{\partial n}(\varphi'-\varphi'')=0\quad\text{または}\quad(\varphi'-\varphi'')|_{S_1}=0
$$

![図 328](/posts/electrodynamics-note/fig_328.png)

<strong>例：</strong>静電遮蔽。

<strong>例：</strong>孤立した導体が作る電位分布は、その総電荷量に比例する。

$$
\nabla\cdot(\varepsilon\nabla\varphi)=0,\qquad \oint_\tau d\vec S\cdot\varepsilon\nabla\varphi=Q
$$

$Q\to\lambda Q$ とすると：

$$
\nabla\cdot(\varepsilon\nabla\lambda\varphi)=0,\qquad \oint_\tau d\vec S\cdot\varepsilon\nabla\lambda\varphi=\lambda Q
$$

さらに一意性定理により、$\lambda\varphi$ は $\lambda Q$ の条件に対する唯一の解である。

<strong>例：</strong>導体からなる系で、第 $i$ 導体上の総電荷が $q_i$ であり、導体の外には媒質があってもよいが自由電荷はないとする。空間の任意の点 $\vec r$ での電位と $q_i$ の関係が**線形斉次**であることが示せる：

$$
\varphi(\vec r,q_1,\cdots,q_n)=\sum_{i=1}^{n}p_i(\vec r)q_i\qquad\text{（$p_i(\vec r)$ は $q_i$ によらない）}
$$

第 $i$ 導体上の電位を $\varphi_i$ とすると、$\varphi_i=\sum_{j=1}^{n}p_{ij}q_j$；逆に解いて $q_i=\sum_{j=1}^{n}c_{ij}\varphi_j$ を得る。

- $p_{ij}$：**電位係数**——導体 $j$ に単位電荷量を与え、他は帯電させないときの導体 $i$ の電位；

- $c_{ij}$：**容量係数**。

$c_j(\vec r)=\sum_ip_i(\vec r)c_{ij}$ とおくと、

$$
\varphi(\vec r)=\sum_ip_i(\vec r)q_i=\sum_{ij}p_i(\vec r)c_{ij}\varphi_j=\sum_jc_j(\vec r)\varphi_j .
$$

真空中に 2 組の電荷分布からなる系がある：$\rho=\rho_1+\rho_2$、

$$
W=W_1+W_2+W_{\text{相互}} .
$$

$W=\dfrac{1}{8\pi\varepsilon_0}\displaystyle\int d\tau\,d\tau'\,\frac{\rho_f(\vec r)\rho_f(\vec r\,{}')}{R}$ を上記の 3 つの部分に分ける：

![図 329](/posts/electrodynamics-note/fig_329.png)

$$
W_{\text{相互}}=\int d\tau\,\rho\varphi\quad\text{（外場中の点電荷のエネルギー：}q\varphi\text{）}
$$

$$
\text{例えば}\ W_{\text{相互}}=\int d\tau\,\rho_1\varphi_2,\quad \varphi_2=\frac{1}{4\pi\varepsilon_0}\int d\tau'\,\frac{\rho_2(\vec r\,{}')}{R}
$$

静電位置エネルギーは電場のエネルギーの**現象論的な表現**である（現象論的な外場）。

これは一般的なことで、すなわち $W_{\text{tot}}\overset{\text{一般}}{\neq}W_1+W_2$ である。

- Newton の第 0 定理：$m_{\text{tot}}=m_1+m_2$。$E=mc^2$ を用いると、Newton の第 0 定理は誤りであり、$W_{\text{相互}}\overset{\text{一般}}{<}0$ となる。

- ミクロになるほど $W_{\text{相互}}$ は重要になる。

## Thomson の定理

> **【Thomson の定理】**
>
> 接地されていない導体上の電荷の静的な分布は、つねに静電エネルギーを極小にする。

もし静電エネルギーを極小にする別の分布があるとする：現在の分布 $\to$ 新しい分布により導体上の電荷が変化する（絶縁体では電荷は変えられない）。

**電気エネルギーの変化**

![図 330](/posts/electrodynamics-note/fig_330.png)

*図中の表記：导体外 = 導体の外*

![図 42](/posts/electrodynamics-note/fig_42.png)

![図 331](/posts/electrodynamics-note/fig_331.png)

*図中の表記：导体外 = 導体の外、导体内表面 = 導体の内表面、导体外表面 = 導体の外表面、导体内外 = 導体の内外*

（電荷の総量は不変；導体の外には電荷がないか、電荷分布が不変。）

したがって

$$
\Delta W=\frac12\int d\tau\,\varepsilon\Delta\vec E\cdot\Delta\vec E\geq0 .
$$

逆に、与えられた電位分布 $\varphi(\vec r)$ に対して、ある電荷分布 $\rho$ が静電エネルギーを極小にするとすれば、これは**拘束条件つきの変分問題**に相当する：

![図 332](/posts/electrodynamics-note/fig_332.png)

*図中の表記：导体 = 導体、导体带电不变 = 導体の帯電は不変、静电能极值 = 静電エネルギーの極値、导体外 = 導体の外、导体外电荷分布不变 = 導体外の電荷分布は不変*

Lagrange の未定乗数 $\varphi_i$（$\leftarrow$ 物理的な意味は導体の電位）を導入する：

$$
\sum_{\text{導体}i}\int_{\text{導体}i}d\tau\,\varphi\delta\rho=0
$$

## 定常電流の電場

$$
\nabla\cdot\vec D=\rho_f,\qquad \nabla\times\vec E=0,\qquad \vec D=\varepsilon\vec E,\qquad \vec j_c=\gamma\vec E
$$

定常電流では $\dfrac{\partial\vec j_c}{\partial t}=0$（時間変化しない伝導電流分布）である。

**定常状態の系**：外部から入力されたエネルギー $\longrightarrow$ 電場のエネルギー $\longrightarrow$ 電子の運動エネルギー $\longrightarrow$ 格子の熱エネルギー。

**Joule の法則、熱出力**：

$$
W=\frac{Q\,\Delta\varphi}{\Delta t\,\Delta\tau}=\frac{j_c\,\Delta t\,\Delta S\cdot\delta l\,E}{\Delta t\,\Delta S\,\delta l}=\vec j_c\cdot\vec E=\frac{j_c^2}{\gamma}
$$

（$Q=j_c\Delta t\Delta S$、$\Delta\varphi=\delta l\,E$）

![図 43](/posts/electrodynamics-note/fig_43.png)

**非静電力**とそれに対応する等価な電場 $\vec E'=\vec F_{\text{非}}/q$ を導入する<strong>（非静電力も電荷に仕事をする）</strong>。

**修正された Ohm の法則**：$\vec j_c=\gamma(\vec E+\vec E')$。

**起電力**

![図 333](/posts/electrodynamics-note/fig_333.png)

*図中の表記：非 = 非*

**場の方程式系**：$\vec j$、$\vec E'$ が時間変化しない $\Rightarrow$ $\vec E$ が時間変化しない。

$$
\nabla\cdot\vec D=\rho_f,\qquad \nabla\times\vec E=0,\qquad \frac{\partial\rho_f}{\partial t}+\nabla\cdot\vec j_c=0,\qquad \vec j_c=\gamma(\vec E+\vec E')
$$

$$
\frac{\partial\rho_f}{\partial t}=0\ \to\ \nabla\cdot\vec j_c=0\ \to\ \nabla\cdot(\gamma\vec E)=-\nabla\cdot(\gamma\vec E');\qquad \nabla\times\vec E=0,\qquad \nabla\cdot(\varepsilon\vec E)=\rho_f
$$

$\gamma$ は $\varepsilon$ に対応し、$-\nabla\cdot(\gamma\vec E')$ は $\rho_f$ に対応する。

**電極 $A$、$B$ が導電性媒質 $\gamma_1$、$\gamma_2$ の中に置かれた場合**

![図 44](/posts/electrodynamics-note/fig_44.png)

$$
\begin{aligned} &\nabla\times\vec E_1=0, && \nabla\times\vec E_2=0, && \gamma_1E_{1n}=\gamma_2E_{2n}\ \ \text{（電流の連続）}\\ &\nabla\cdot(\gamma_1\vec E_1)=0, && \nabla\cdot(\gamma_2\vec E_2)=0, && E_{1t}=E_{2t} \end{aligned}
$$

電極以外では $\vec E'=0$ で、$\gamma_1$、$\gamma_2$ が $\varepsilon$ の役割を果たし、$\vec E=-\nabla\varphi$：

$$
\nabla^2\varphi_1=0,\qquad \nabla^2\varphi_2=0,\qquad \gamma_1\frac{\partial\varphi_1}{\partial n}=\gamma_2\frac{\partial\varphi_2}{\partial n},\qquad \varphi_1|_{\text{境界}}=\varphi_2|_{\text{境界}}
$$

電極 $A$、$B$ の性質と無限遠の自然境界条件を加え、電極は理想導体 $\gamma=\infty$ とする：

$$
\vec j_c=\gamma\vec E\ (\vec E'=0)\ \to\ \vec E=0,\qquad\text{電極は{等電位体}}.
$$

$$
\text{境界条件}\ \left\{\begin{aligned}\varphi_A-\varphi_B&=V\\ Q_A&=-Q_B\end{aligned}\right.\qquad \varphi_B=0,\quad\varphi_A=V
$$

無限遠の自然境界条件 $\varphi|_\infty\to\frac1r$ を加えると、方程式系の**解は一意**である。

$$
\rho_f=\nabla\cdot\vec D=\nabla\cdot(\varepsilon\vec E),\qquad \sigma_f=D_{2n}-D_{1n},\qquad \sigma=\varepsilon_0(E_{2n}-E_{1n})
$$

媒質が一様で、$\gamma$、$\varepsilon$ が定数なら $\rho_f=0$ である。

## 2.6　Green 関数

**一般の場合**

$V$ 内の電荷分布 $\rho$ と

$$
\left\{\begin{array}{l}V\text{ 境界 }S\text{ 上の }\varphi_S\\[0.5ex] \text{境界の電場の法線成分 }\dfrac{\partial\varphi}{\partial n}\Big|_S\\[1ex] \text{または無限遠の自然境界条件}\end{array}\right.\quad\text{境界条件のいずれか}
$$

が与えられたとき、$V$ 内の各点の電位を求める：

![図 334](/posts/electrodynamics-note/fig_334.png)

*図中の表記：边条件 = 境界条件、化为齐次方程 = 斉次方程式に帰着、解方程 = 方程式を解く、满足边条件 = 境界条件を満たす、整体边值问题 = 全体の境界値問題*

$$
\xrightarrow[\text{点源の境界値問題に帰着}]{\text{Green 関数}} \left\{\begin{array}{l}\nabla'^2G(\vec r\,{}',\vec r)=-\dfrac{1}{\varepsilon_0}\delta(\vec r\,{}'-\vec r)\quad\text{（点電荷の電位）}\\[1ex] G\text{ に対応する境界条件}\end{array}\right.
$$

点電荷の電位は、鏡像法などの方法で求められる。

![図 335](/posts/electrodynamics-note/fig_335.png)

（第 3 ステップでは $\nabla'\cdot\big((\nabla'\varphi)G\big)=(\nabla'\varphi)\cdot\nabla'G+\nabla'^2\varphi\,G$ を用いた。）

**第 1 種境界値問題**：$\varphi|_{\vec r\in S}$ が既知のとき、$G$ に対応する境界条件を $G(\vec r\,{}',\vec r)|_{\vec r\,{}'\in S}=0$ にとる、

![図 336](/posts/electrodynamics-note/fig_336.png)

![図 337](/posts/electrodynamics-note/fig_337.png)

*図中の表記：边界值已知 = 境界値は既知、方程 = 方程式、可得 = 得られる*

**第 2 種境界値問題**：$\dfrac{\partial\varphi}{\partial n}\Big|_S$ が既知のとき、

$$
\frac{\partial G(\vec r\,{}',\vec r)}{\partial n}\Big|_{\vec r\in S}=c,\qquad 1=-\varepsilon_0cS_V\quad\text{（}S_V\text{：表面積）}
$$

にとる（0 にとってはいけない。これは点源の電荷量だからである；このようにとって初めて自己無撞着になる。）このとき

![図 338](/posts/electrodynamics-note/fig_338.png)

*図中の表記：这一项虽有贡献，但积分后为常数 = この項は寄与するが、積分すると定数になる*

**第 1 種・第 2 種の混合境界条件**：$S=S_1+S_2$、$\varphi|_{S_1}$ と $\dfrac{\partial\varphi}{\partial n}\Big|_{S_2}$ が既知で、対応して

$$
G(\vec r\,{}',\vec r)|_{\vec r\,{}'\in S_1}=0,\qquad \frac{\partial G(\vec r\,{}',\vec r)}{\partial n'}\Big|_{\vec r\,{}'\in S_2}=c .
$$

**非有界空間**（$V$ が無限大）：$\varphi|_\infty$ は無限遠の自然境界条件を満たし、$G(\vec r\,{}',\vec r)|_\infty$ も無限遠の自然境界条件を満たす、

$$
\varphi(\vec r)=\int_Vd\tau'\,\rho(\vec r\,{}')G(\vec r\,{}',\vec r).
$$

ここで特に**第 2 種境界値問題**について議論する：

$$
1=\int_Vd\tau'\,\delta(\vec r\,{}'-\vec r)=-\varepsilon_0\int_Vd\tau'\,\nabla'\cdot\big(\nabla'G(\vec r\,{}',\vec r)\big)=-\varepsilon_0\int_VdS'\,\frac{\partial}{\partial n'}G(\vec r\,{}',\vec r)
$$

$$
\frac{\partial G(\vec r\,{}',\vec r)}{\partial n'}\Big|_{\vec r\,{}'\in S}=c\quad\text{（定数にとるのが最も簡単だが、自己無撞着でなければならない）},\qquad 1=-\varepsilon_0cS_V
$$

**Green 関数：例**

**非有界空間の Green 関数**

$$
G(\vec r,\vec r\,{}')=\frac{1}{4\pi\varepsilon_0}\frac{1}{|\vec r-\vec r\,{}'|},\qquad\text{したがって}\quad \varphi(\vec r)=\frac{1}{4\pi\varepsilon_0}\int d\tau'\,\frac{\rho(\vec r\,{}')}{|\vec r-\vec r\,{}'|}
$$

**上半空間（$z>0$）の第 1 種境界値問題の Green 関数**（$\varphi(x,y,z=0)$ が既知）

![図 45](/posts/electrodynamics-note/fig_45.png)

*図中の表記：对 = に対して、取为 = とおく*

$$
G(\vec r,\vec r\,{}')=\frac{1}{4\pi\varepsilon_0}\Big(\frac{1}{|\vec r-\vec r\,{}'|}-\frac{1}{|\vec r-x'\vec e_x-y'\vec e_y+z'\vec e_z|}\Big)
$$

第 1 種境界値問題の解を思い出すと

$$
\varphi(\vec r)=\int_Vd\tau'\,\rho(\vec r\,{}')G(\vec r\,{}',\vec r)+\varepsilon_0\oint_SdS'\,\varphi(\vec r\,{}')\frac{\partial G(\vec r\,{}',\vec r)}{\partial n}
$$

<strong>（$\varphi(\vec r\,{}')$ は実際には既知の境界電位分布に関係する。）</strong>したがって

![図 339](/posts/electrodynamics-note/fig_339.png)

**球の外側の空間 $r>r_0$ の第 1 種境界値問題**

まず $G$ について：$G|_{r=r_0}=0$、$G|_\infty$ は自然。これはすなわち接地した導体球の電気映像法である。

$$
G(\vec r,\vec r\,{}')=\frac{1}{4\pi\varepsilon_0}\bigg(\frac{1}{|\vec r-\vec r\,{}'|}-\frac{\frac{r_0}{r'}}{\big|\vec r-\frac{r_0^2}{r'^2}\vec r\,{}'\big|}\bigg)
$$

したがって第 1 種境界値問題の解は

![図 340](/posts/electrodynamics-note/fig_340.png)

## 2.7　静電場のエネルギー

![図 341](/posts/electrodynamics-note/fig_341.png)

*図中の表記：边界项 = 境界項*

静電場について：$\varphi|_{r\to\infty}\sim\frac1r$、$D|_{r\to\infty}\sim\frac{1}{r^2}$ $\Rightarrow$ $\oint_\infty d\vec S\cdot\varphi\vec D\to0$。したがって

$$
W=\frac12\int d\tau\,\vec E\cdot\vec D=\frac12\int_\infty d\tau\,\rho_f\varphi=\frac{1}{8\pi}\int d\tau\,d\tau'\,\frac{\rho_f(\vec r\,{}')\rho_f(\vec r)}{\varepsilon R} .
$$

真空中の電荷分布 $\rho(\vec r)=\rho_f(\vec r)$ について：

> **【真空の電磁エネルギー】**
> 
> $$W=\frac{1}{8\pi\varepsilon_0}\int d\tau\,d\tau'\,\frac{\rho_f(\vec r)\rho_f(\vec r\,{}')}{R}$$
>

## 定常電流の磁場

**ベクトルポテンシャルとその方程式**

![図 342](/posts/electrodynamics-note/fig_342.png)

*図中の表記：边条件 = 境界条件*

発散のないベクトル場 $\vec B$ $\Rightarrow$ $\vec A(\vec r)\equiv\displaystyle\int_0^1d\lambda\,\vec B(\lambda\vec r)\times(\lambda\vec r)$、

![図 343](/posts/electrodynamics-note/fig_343.png)

$\vec A$ は一意ではなく、ゲージ変換 $\vec A'=\vec A+\nabla\chi$ の分だけ違ってよい。**Coulomb ゲージ**：$\nabla\cdot\vec A=0$。

$$
\vec B=\nabla\times\vec A\ \Rightarrow\ \nabla\cdot(\nabla\times\vec A)=\nabla\cdot\vec B=0\quad\text{（磁気単極子がないことを意味する）}
$$

$$
\vec A\big|_{\text{Coulomb}}=\int d\tau'\,\frac{\mu_0\vec j}{4\pi R}\quad\text{（静電場、静磁場）}
$$

**一様な媒質中**

$$
\nabla^2\vec A-\nabla(\nabla\cdot\vec A)=-\nabla\times(\nabla\times\vec A)=-\nabla\times\vec B=-\mu\nabla\times\vec H=-\mu\vec j_c
$$

Coulomb ゲージ：$\nabla^2\vec A=-\mu\vec j_c$（Laplace）。

**定常電流の磁場のエネルギー**

![図 344](/posts/electrodynamics-note/fig_344.png)

*図中の表記：边界项 = 境界項*

したがって

$$
W=\frac12\int_\infty d\tau\,\vec A\cdot\vec j_c=\frac{\mu_0}{8\pi}\int_\infty d\tau\,d\tau'\,\frac{\vec j_c(\vec r)\cdot\vec j(\vec r\,{}')}{R} .
$$

偏極、**有効光子質量**、**多重極展開**　（議論と密接に関係する）

真空中の電流について

$$
W=\frac{\mu_0}{8\pi}\int_\infty d\tau\,d\tau'\,\frac{\vec j_c(\vec r)\cdot\vec j_c(\vec r\,{}')}{R} .
$$

同様に、真空中の電流分布を 2 つの部分に分ける：$\vec j=\vec j_1+\vec j_2$、$W=W_1+W_2+W_3$、

$$
W_i=\frac12\frac{\mu_0}{4\pi}\int_\infty\frac{d\tau\,d\tau'\,\vec j_i(\vec r)\cdot\vec j_i(\vec r\,{}')}{R},\qquad W_3=\frac{\mu_0}{4\pi}\int_\infty\frac{d\tau\,d\tau'\,\vec j_1\cdot\vec j_2}{R}
$$

形式的に $\vec j_1$ を外場と見なす $\to$ $W=\int d\tau\,\vec j\cdot\vec A_{\text{外場}}$。

**磁場問題の一般的な解法**：伝導電流がなく、**残留磁化がない**場合は、電場との類推でよい：

$$
\vec H\leftrightarrow\vec E,\qquad \vec B\leftrightarrow\vec D,\qquad \mu\leftrightarrow\varepsilon\qquad\text{（Laplace、変数分離法）}
$$

対応して磁気スカラーポテンシャル $\varphi_m$ を構成できる：$-\nabla\varphi_m=\vec H$。

**伝導電流がなく、残留磁化がある場合**

$$
\text{媒質内}\ \left\{\begin{aligned}\nabla\times\vec H_1&=0\\ \nabla\cdot\vec B_1&=0\end{aligned}\right.\qquad \text{媒質外}\ \left\{\begin{aligned}\nabla\times\vec H_2&=0\\ \nabla\cdot\vec B_2&=0\end{aligned}\right.
$$

$$
\text{境界上}\ \left\{\begin{aligned}H_{1t}&=H_{2t}\\ B_{1n}&=B_{2n}\end{aligned}\right.\qquad \text{電磁的な構成方程式}\ \left\{\begin{aligned}\vec B_2&=\mu_0\vec H_2\\ \vec B_1&=\mu_1\vec H_1+\mu_0\vec M_0\end{aligned}\right.
$$

伝導電流がないので、やはり $\nabla^2\varphi_m=0$ である。上の方程式を $\vec H$ で書き直すと：

![図 345](/posts/electrodynamics-note/fig_345.png)

比べてみると

![図 346](/posts/electrodynamics-note/fig_346.png)

残留磁化を「自由電荷」と見なせばよい：

$$
\rho_f=-\nabla\cdot(\mu_0\vec M_0),\qquad \sigma_f=\mu_0M_{0n} .
$$

**永久磁石 $\mu=\mu_0$**：$\varepsilon=\varepsilon_0$（媒質なし）に対応し、したがって分極電荷はなく、電場は完全に $\rho_f$、$\sigma_f$ によって作られる：

$$
\vec E=\int d\tau'\,\frac{\rho_f\vec R}{4\pi\varepsilon_0R^3}+\int dS'\,\frac{\sigma_f\vec R}{4\pi\varepsilon_0R^3}
$$

対応して

$$
\vec H=-\int d\tau'\,\frac{\nabla'\cdot(\mu_0\vec M_0)\vec R}{4\pi\mu_0R^3}+\int dS\,\frac{\mu_0M_{0n}\vec R}{4\pi\mu_0R^3} .
$$

**非永久磁石**の場合は、分極電荷（磁荷）が $\vec H$ に寄与するが、それは自由電荷だけが寄与する場合と同じ扱いになる。

**伝導電流がある場合**

![図 347](/posts/electrodynamics-note/fig_347.png)

何とかして伝導電流のない問題に変える：

$$
\vec B_0=\int d\tau'\,\frac{\mu_0\vec j_c\times\vec R}{4\pi R^3}+\int dS'\,\frac{\mu_0\vec i_c\times\vec R}{4\pi R^3}
$$

$$
\nabla\cdot\vec B_0=0,\qquad \nabla\times\vec B_0=\mu_0\vec j,\qquad \vec n\times(\vec B_{02}-\vec B_{01})=\mu_0\vec i_c,\qquad \vec n\cdot(\vec B_{02}-\vec B_{01})=0
$$

---

## Part.7　Liénard–Wiechert ポテンシャル、電磁質量と電磁的な減衰、電磁波の散乱・分散・吸収

明日の夜は、THU 電磁気学の夜～うぇーい～もう電気で動けない😅

四大の（力学）ノートもだいたい一区切りついたので、今後も頑（サ）張（ボ）っていく

とおく

$$
\vec H=\frac{1}{\mu_0}\vec B_0+\vec H',\qquad \vec B=\mu\vec H=\frac{\mu}{\mu_0}\vec B_0+\mu\vec H' .
$$

すると $\vec H'$ が満たす方程式は

![図 348](/posts/electrodynamics-note/fig_348.png)

したがって

$$
\vec H'\sim\vec E,\qquad \mu\sim\varepsilon,\qquad -(\nabla\mu)\cdot\frac{\vec B_0}{\mu_0}\sim\rho_f,\qquad \frac{\mu_1-\mu_2}{\mu_0}\vec n\cdot\vec B_0\sim\sigma_f .
$$

## 磁気の鏡像法

![図 46](/posts/electrodynamics-note/fig_46.png)

![図 349](/posts/electrodynamics-note/fig_349.png)

磁化電流の一部は $\vec j_c$ に付いて、それを $\mu_r\vec j_c$ に変える；もう一部は媒質の境界面上の $\vec i\,{}'$ である。

- $\mu_r\vec j_c$ は磁束密度 $\vec B_0$ を作る；

- $\vec i\,{}'$ は媒質 1、2 の中でそれぞれ磁束密度 $\vec B_{10}$、$\vec B_{20}$ を作る。

したがって $\vec B_1=\vec B_0+\vec B_{10}$、$\vec B_2=\vec B_0+\vec B_{20}$。

$\vec i\,{}'$ の効果を、解く領域の外にある $\vec j\,{}'$、$\vec j\,{}''$ で代表させる：$\vec i\,{}'$ は対称な場を作るので、$\vec j\,{}'$ は $\vec j_c$ と同じ位置にあり、$\vec j\,{}''$ は媒質 2 の中の $\vec j_c$ の鏡像の位置にある。

![図 350](/posts/electrodynamics-note/fig_350.png)

（$\mu_{1r}$ にはすでに周囲の磁化電荷が考慮されている。）

**境界条件で鏡像電流を決める**：$\vec R_1=(-x_0,y,z)$、$\vec R_2=(x_0,y,z)$、$R_1\equiv R_2\equiv R$。

![図 351](/posts/electrodynamics-note/fig_351.png)

$B_{1n}=B_{2n}$（$n$ 方向）：

$$
(\vec j_t''+\mu_{1r}\vec j_{ct})\times(y\vec e_2+z\vec e_3)=(\vec j_t''+\mu_{1r}\vec j_{ct})\times(y\vec e_2+z\vec e_3)
$$

$\vec H_{1t}=\vec H_{2t}$（$t$ 方向）：

![図 352](/posts/electrodynamics-note/fig_352.png)

$H_t$ の連続の式 $\to$

![図 353](/posts/electrodynamics-note/fig_353.png)

*図中の表記：部分 = 部分*

を得る

$$
J'=J''=\frac{\mu_2-\mu_1}{\mu_2+\mu_1}\mu_{1r}J_c\qquad\text{（大きさの比例関係）}
$$

## Chap.6　荷電粒子の相互作用

**運動する荷電粒子の電磁場**

**運動する点電荷**

$$
\rho(\vec r,t)=q\delta(\vec r-\vec r_0(t)),\qquad \vec j(\vec r,t)=\rho(\vec r,t)\vec v(\vec r,t)=q\vec v_0(t)\delta(\vec r-\vec r_0(t))
$$

**遅延ポテンシャル**

![図 354](/posts/electrodynamics-note/fig_354.png)

$\delta$ 関数は $\vec r\,{}'-\vec r_0(t-\frac{|\vec r-\vec r\,{}'|}{c})=0$ のところでだけ 0 でない。この方程式の解を $\vec r^{\,*}$ とする：

![図 355](/posts/electrodynamics-note/fig_355.png)

![図 47](/posts/electrodynamics-note/fig_47.png)

*図中の表記：起作用的场源，时刻 = 効いている場の源、時刻、考查点 = 観測点、经 = 経由*

![図 356](/posts/electrodynamics-note/fig_356.png)

$$
\int d^3x'\,\delta\Big(\vec r\,{}'-\vec r_0\big(t-\tfrac{|\vec r-\vec r\,{}'|}{c}\big)\Big)=\int d^3x^{*\prime}\,\frac{1}{J(\vec r,\vec r\,{}')}\delta(\vec r^{\,*\prime})=\frac{1}{J(\vec r,\vec r^{\,*})}
$$

変数変換 $\vec r^{\,*\prime}=\vec r\,{}'-\vec r_0(t-\frac{|\vec r-\vec r\,{}'|}{c})$（$t$、$\vec r$ はパラメータと見なす）、 $d^3x^{*\prime}=\Big\|\dfrac{\partial x^{*\prime}}{\partial x'}\Big\|d^3x'=J_t(\vec r,\vec r\,{}')\,d^3r'$。成分は：

![図 357](/posts/electrodynamics-note/fig_357.png)

したがって

> **【Liénard–Wiechert ポテンシャル（リエナール–ヴィーヘルトポテンシャル）】**
> 
> $$\varphi(\vec r,t)=\underbrace{\frac{q}{4\pi\varepsilon_0|\vec r-\vec r^{\,*}|}}_{t^*\text{ の瞬間作用}}\cdot\underbrace{\frac{1}{1-\frac{(\vec r-\vec r^{\,*})\cdot\vec v^{\,*}}{|\vec r-\vec r^{\,*}|c}}}_{\text{因子}},\qquad \vec A(\vec r,t)=\frac{\mu_0q\vec v^{\,*}}{4\pi|\vec r-\vec r^{\,*}|}\cdot\frac{1}{1-\frac{(\vec r-\vec r^{\,*})\cdot\vec v^{\,*}}{|\vec r-\vec r^{\,*}|c}}$$
>

**運動する荷電粒子の電磁場**

L-W ポテンシャルからさらに $\vec E$、$\vec B$ 場が得られる：

![図 358](/posts/electrodynamics-note/fig_358.png)

$\vec r^{\,*}$ は方程式 $\vec r^{\,*}-\vec r_0\big(t-\frac{|\vec r-\vec r^{\,*}|}{c}\big)=0$ を満たす。

**微分のための補助公式**：$\vec R^*=\vec r-\vec r^{\,*}$、$\vec r^{\,*}=\vec r_0(t^*)$。

![図 359](/posts/electrodynamics-note/fig_359.png)

![図 360](/posts/electrodynamics-note/fig_360.png)

$$
R^*=c(t-t^*)\ \to\ \frac{\partial R^*}{\partial t}=c-c\frac{\partial t^*}{\partial t},\qquad \nabla R^*=-c\nabla t^*
$$

![図 361](/posts/electrodynamics-note/fig_361.png)

*図中の表記：种计算方法等价） = 種の計算方法は等価）*

$\nabla t^*$ の求め方：

![図 362](/posts/electrodynamics-note/fig_362.png)

*図中の表記：从而 = したがって*

![図 363](/posts/electrodynamics-note/fig_363.png)

したがって

![図 364](/posts/electrodynamics-note/fig_364.png)

![図 365](/posts/electrodynamics-note/fig_365.png)

**$\big(\partial_iv_j^*\big)R_j=\Big(\dfrac{\partial v_j^*}{\partial x_i}\Big)R_j=\dfrac{\partial t^*}{\partial x_i}\dfrac{\partial v_j^*}{\partial t^*}R_j$**

![図 366](/posts/electrodynamics-note/fig_366.png)

![図 367](/posts/electrodynamics-note/fig_367.png)

$\varepsilon_0\mu_0=\frac{1}{c^2}$、$\mu_0=\frac{1}{c^2\varepsilon_0}$：

![図 368](/posts/electrodynamics-note/fig_368.png)

$$
\frac{R^*}{S^*}=\frac{1}{1-\frac{\vec R^*\cdot\vec v^{\,*}}{R^*c}}=1+\frac{R^*}{S^*}\frac{\vec R^*\cdot\vec v^{\,*}}{R^*c}
$$

![図 369](/posts/electrodynamics-note/fig_369.png)

![図 370](/posts/electrodynamics-note/fig_370.png)

$$
(\vec R^*\cdot\vec a^{\,*})\vec R^*+\frac{R^*}{c}\vec a^{\,*}(\vec R^*\cdot\vec v^{\,*}),\qquad -S^*\frac{R^*}{c^2}\vec a^{\,*}=-\frac{R^{*2}}{c^2}\Big(1-\frac{\vec R^*\cdot\vec v^{\,*}}{R^*c}\Big)\vec a^{\,*}
$$

以上をまとめると

> **【運動する点電荷の場】**
> 
> $$\vec E(\vec r,t)=\underbrace{\frac{q}{4\pi\varepsilon_0S^{*3}}\Big(\vec R^*-\frac{R^*\vec v^{\,*}}{c}\Big)\Big(1-\frac{v^{*2}}{c^2}\Big)}_{\vec E_{\text{非放射}}} +\underbrace{\frac{q}{4\pi\varepsilon_0c^2S^{*3}}\Big[\vec R^*\times\Big[\Big(\vec R^*-\frac{R^*\vec v^{\,*}}{c}\Big)\times\vec a^{\,*}\Big]\Big]}_{\vec E_{\text{放射}}}$$
> 
> $$\vec B(\vec r,t)=\frac{\vec R^*}{cR^*}\times\vec E(\vec r,t),\qquad \vec R^*=\vec r-\vec r^{\,*},\quad \vec a^{\,*}\equiv\frac{d^2\vec r_0(t)}{dt^2}\Big|_{t=t^*},\quad S^*=R^*\Big(1-\frac{\vec R^*\cdot\vec v^{\,*}}{R^*c}\Big)$$
>

（$\vec a^{\,*}$：信号を発したときの加速度。）

- 点電荷の電磁場は球面波の形で、光速で外へ伝わる；

- 球面波の球面上の各位置で電磁場は異なる；

- 電磁波の観点から、点電荷が作る静電場を理解する。

![図 371](/posts/electrodynamics-note/fig_371.png)

*図中の表記：非辐 = 非放射、辐 = 放射*

$$
\vec B=\vec B_{\text{非放射}}+\vec B_{\text{放射}},\qquad \vec B_{\text{非放射}}=\frac{\vec R^*}{cR^*}\times\vec E_{\text{非放射}},\qquad \vec B_{\text{放射}}=\frac{\vec R^*}{cR^*}\times\vec E_{\text{放射}}
$$

とおく

$$
\vec R=\vec R^*-\frac{R^*\vec v^{\,*}}{c},
$$

つまり、その点以降は等速直線運動を保つ<strong>「擬相対位置」</strong>である。

![図 48](/posts/electrodynamics-note/fig_48.png)

![図 372](/posts/electrodynamics-note/fig_372.png)

![図 373](/posts/electrodynamics-note/fig_373.png)

*図中の表記：定义 = 定義*

（目的は $R^*$ によらない $S^{*2}$ の表式を得ることである。）

したがって

$$
\vec E_{\text{非放射}}=\frac{q\vec R}{4\pi\varepsilon_0S^3}\Big(1-\frac{v^{*2}}{c^2}\Big),\qquad \vec B_{\text{非放射}}=\frac{\vec v^{\,*}}{c^2}\times\vec E_{\text{非放射}}
$$

ここで擬相対位置ベクトルは $\vec R=\vec R^*-R^*\frac{\vec v^{\,*}}{c}$、$S^2=\big(1-\frac{v^{*2}}{c^2}\big)R^2+\frac{(\vec R\cdot\vec v^{\,*})^2}{c^2}$。

**等速運動のとき**、$\vec r_0(t)=\vec Vt$ $\Rightarrow$ $\vec v^{\,*}\equiv\vec V$、$\vec r^{\,*}=\vec Vt^*$、$c(t-t^*)=R^*=|\vec r-\vec r^{\,*}|$ で、非放射場だけが存在する。

$$
\vec R=\vec R^*-R^*\frac{\vec v^{\,*}}{c}=\vec r-\vec r^{\,*}-\vec v^{\,*}(t-t^*)=\vec r-\vec Vt^*-\vec V(t-t^*)=\vec r-\vec Vt
$$

![図 374](/posts/electrodynamics-note/fig_374.png)

*図中の表記：对 = に対して、非辐 = 非放射*

$v^*\ll c$ のとき、$\vec E_{\text{非放射}}$ の大きさは全方向で同じである；$v^*\to c$ では、$E_{\text{非放射}\parallel}\to0$、$E_{\text{非放射}\perp}\to\infty$。

![図 49](/posts/electrodynamics-note/fig_49.png)

*図中の表記：增大 = 増大*

**次に放射の部分を見る**

$$
\vec E_{\text{放射}}=\frac{q}{4\pi\varepsilon_0c^2S^{*3}}\Big[\vec R^*\times\Big[\Big(\vec R^*-\frac{R^*\vec v^{\,*}}{c}\Big)\times\vec a^{\,*}\Big]\Big],\qquad \vec B_{\text{放射}}=\frac{\vec R^*}{cR^*}\times\vec E_{\text{放射}}
$$

性質：$\vec E_{\text{放射}}\perp\vec R^*$、$\vec n^*=\frac{\vec R^*}{R^*}$、$\vec n^*\cdot\vec E_{\text{放射}}=0$、**横波**。

**$\bigstar$** 等速運動する粒子は決して放射しないのか？——$v^*< c$ のとき（$\vec a^{\,*}$ の項のほかに、分母の $S^*$ の項もある）。

等速運動する粒子では、$\vec n^*\cdot\frac{\vec v^{\,*}}{c}=1$ のとき $S^*=0$ となり、$\frac00$ $\to$ **Cerenkov 放射**。

**放射エネルギー流密度**

![図 375](/posts/electrodynamics-note/fig_375.png)

*図中の表記：辐 = 放射*

$$
I^*\equiv\int_{S^*}d\Omega^*\,\frac{dI^*}{d\Omega^*}=\int_{S^*}d\vec\sigma^*\cdot\Big(\vec S\frac{dt}{dt^*}\Big)=\int_{S^*}d\Omega^*\,R^{*2}\vec n^*\cdot\Big(\vec S\frac{dt}{dt^*}\Big)
$$

![図 376](/posts/electrodynamics-note/fig_376.png)

$\dfrac{\partial t^*}{\partial t}=\dfrac{1}{1-\frac{\vec R^*}{R^*}\cdot\frac{\vec v^{\,*}}{c}}$ $\to$ $\dfrac{dt}{dt^*}=1-\vec n^*\cdot\dfrac{\vec v^{\,*}}{c}$ より、

$$
\frac{dI^*}{d\Omega^*}=\frac{q^2}{16\pi^2\varepsilon_0c^3}\frac{\big|\vec n^*\times\big[(\vec n^*-\frac{\vec v^{\,*}}{c})\times\vec a^{\,*}\big]\big|^2}{\big(1-\frac{\vec v^{\,*}\cdot\vec n^*}{c}\big)^5}
$$

![図 377](/posts/electrodynamics-note/fig_377.png)

![図 378](/posts/electrodynamics-note/fig_378.png)

*図中の表記：以 = を、为 = とする、轴 = 軸*

![図 50](/posts/electrodynamics-note/fig_50.png)

![図 379](/posts/electrodynamics-note/fig_379.png)

**(1) $\vec a^{\,*}\parallel\vec v^{\,*}$ のとき**、$\langle\vec v^{\,*},\vec n^*\rangle=\theta^*$ とおく：

![図 380](/posts/electrodynamics-note/fig_380.png)

したがって

$$
\frac{dI^*}{d\Omega^*}=\frac{q^2a^{*2}\sin^2\theta^*}{16\pi^2\varepsilon_0c^3\big(1-\frac{v^*}{c}\cos\theta^*\big)^5},\qquad I^*=\frac{q^2}{6\pi\varepsilon_0c^3}\frac{a^{*2}}{\big(1-\frac{v^{*2}}{c^2}\big)^3}
$$

全放射パワーは非相対論の場合に比べて因子 $\big(1-\frac{v^{*2}}{c^2}\big)^{-3}$ だけ大きい。放射が最も強い方向 $\theta_0^*$ は、速いほど $\theta_0^*=0$ に近づく。

![図 51](/posts/electrodynamics-note/fig_51.png)

**(2) $\vec a^{\,*}\perp\vec v^{\,*}$ のとき**、$\vec v^{\,*}$ を $z$ 軸、$\vec a^{\,*}$ を $x$ 軸にとる。したがって

$$
\Big|\vec n^*\times\Big[\Big(\vec n^*-\frac{\vec v^{\,*}}{c}\Big)\times\vec a^{\,*}\Big]\Big|^2=a^{*2}\Big[\Big(1-\frac{v^*}{c}\cos\theta^*\Big)^2-\Big(1-\frac{v^{*2}}{c^2}\Big)\sin^2\theta^*\cos^2\phi^*\Big]
$$

![図 381](/posts/electrodynamics-note/fig_381.png)

$xz$ 平面では $\phi^*=0$：

$$
\frac{dI^*}{d\Omega^*}=\frac{q^2a^{*2}}{16\pi^2\varepsilon_0c^3}\frac{\big(\frac{v^*}{c}-\cos\theta^*\big)^2}{\big(1-\frac{v^*}{c}\cos\theta^*\big)^5}
$$

![図 52](/posts/electrodynamics-note/fig_52.png)

*図中の表記：弱 = 弱、强 = 強*

$I^*$ は非相対論の場合より因子 $\big(1-\frac{v^{*2}}{c^2}\big)^{-2}$ だけ大きいが、$\vec a^{\,*}\parallel\vec v^{\,*}$ の場合よりは $\big(1-\frac{v^{*2}}{c^2}\big)$ だけ大きいにとどまる。放射分布は軸対称でない：$\phi^*=0,\pi$ で最も弱く、$\phi^*=\frac\pi2$ で最も強い。高速で運動するときは $\theta^*=0$ で放射が最も強い。

**放射スペクトルの解析**

$$
\vec E_{\text{放射}}(\vec r,t)=\int_{-\infty}^{+\infty}d\omega\,\vec E_\omega(\vec r)e^{-i\omega t},\qquad \vec E_\omega(\vec r)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}dt\,\vec E_{\text{放射}}(\vec r,t)e^{i\omega t}
$$

**運動する点電荷について**

![図 382](/posts/electrodynamics-note/fig_382.png)

![図 383](/posts/electrodynamics-note/fig_383.png)

*図中の表記：振荡剧烈） = 激しく振動する）、与 = と、无关 = 無関係*

（$t$ で積分して、$t$ によらないようにする。）

**制動放射**：荷電粒子が物質の標的に入射し、衝突の過程で減速して放射を出す（$\vec a^{\,*}$ がある）。

$$
\Big(\frac{dW}{d\Omega}\Big)^*=\int_{-\infty}^{+\infty}dt^*\Big(\frac{dI^*}{d\Omega^*}\Big)\qquad\text{（単位立体角あたりに放射される全エネルギー）}
$$

（$\frac{dI^*}{d\Omega^*}=R^{*2}\vec n^*\cdot\big(\vec S\frac{dt}{dt^*}\big)$、$\vec S=\varepsilon_0cE_{\text{放射}}^2\vec n^*$。）

![図 384](/posts/electrodynamics-note/fig_384.png)

*図中の表記：辐 = 放射、写成 = と書く、也无妨） = としても構わない）*

$\frac{1}{2\pi}\int_{-\infty}^{+\infty}dt\,e^{i\omega t}=\delta(\omega)$ を用いると：

![図 385](/posts/electrodynamics-note/fig_385.png)

> **【単位立体角あたりに放射される全エネルギーのスペクトル】**
> 
> $$\Big(\frac{dW_\omega^*}{d\Omega}\Big)=4\pi\varepsilon_0cR^{*2}\vec E_\omega(\vec r)\cdot\vec E_\omega^*(\vec r)$$
>

![図 386](/posts/electrodynamics-note/fig_386.png)

*図中の表記：与 = と、无关 = 無関係*

（$\Theta$ は $\vec n^*$ と $\Delta\vec v^{\,*}$ のなす角。）

$$
W_\omega^*=\int d\Omega\Big(\frac{dW_\omega^*}{d\Omega}\Big)=\int d\Omega\,4\pi\varepsilon_0cR^{*2}\vec E_\omega(\vec r)\cdot\vec E_\omega^*(\vec r)
$$

![図 387](/posts/electrodynamics-note/fig_387.png)

*図中の表記：高频部分辐射能 = 高周波部分の放射エネルギー、与 = と、无关 = 無関係、低频部分辐射能 = 低周波部分の放射エネルギー、常数 = 定数*

![図 53](/posts/electrodynamics-note/fig_53.png)

## チェレンコフ（Cerenkov）放射

**無限に広い一様な媒質 $(\mu,\varepsilon)$ 中の放射場**

![図 388](/posts/electrodynamics-note/fig_388.png)

![図 389](/posts/electrodynamics-note/fig_389.png)

*図中の表記：交换积分顺序 = 積分順序を入れ替える*

すると

![図 390](/posts/electrodynamics-note/fig_390.png)

*図中の表記：取 = とる*

$$
\vec A_\omega(\vec r)=\frac{e\mu}{8\pi^2r}e^{i\frac{\omega rn}{c}}\int_{-\infty}^{+\infty}dt\,\vec v_0(t)e^{i\omega(t-\frac nc\vec n\cdot\vec r_0(t))}
$$

**等速運動**：$\vec v_0(t)=\vec v_0$、$\vec r_0(t)=\vec r_0+\vec v_0t$、$\frac nc=\frac1v$。

![図 391](/posts/electrodynamics-note/fig_391.png)

- 真空では：$v=c$、$v_0< c$、$\frac{\vec n\cdot\vec v_0}{v}=\vec n\cdot\frac{\vec v_0}{c}<1$ なので、$\delta\big[\omega(1-\frac{\vec n\cdot\vec v_0}{v})\big]$ は恒に零である；

- 媒質中では：$v< c$、$v_0< c$ で、$\frac{\vec n\cdot\vec v_0}{v}=1$ となりうる。$\cos\theta=\frac{v}{v_0}$。

このときの放射場が **Cerenkov 放射**である：荷電粒子の速度が媒質中の光速を超え、媒質内に誘導電流が生じ、励起された二次波が元の粒子の電磁場と干渉する。

![図 392](/posts/electrodynamics-note/fig_392.png)

したがって

![図 393](/posts/electrodynamics-note/fig_393.png)

（$1-\frac{\vec n\cdot\vec v_0}{v}=0$ のときだけ零でない；$\vec n\cdot\vec v_0=v_0\cos\theta$。）

![図 394](/posts/electrodynamics-note/fig_394.png)

![図 395](/posts/electrodynamics-note/fig_395.png)

$v=v(\omega)$：$W_\omega$ は $v(\omega)< v_0$ で与えられる周波数帯でだけ**零でない寄与**をもつ。

$\cos\theta=\frac{v(\omega)}{v_0}$：周波数帯が違えば電磁波の放射角も異なる。フィルターである周波数帯を選べば $\theta$ の値が得られ $\to$ 粒子の速度がわかる。

Cerenkov 放射は粒子計数器によく用いられる。

## 荷電粒子の電磁場が粒子自身に及ぼす反作用

外部の非電磁的な力が電子に作用して、$dt$ の時間に距離 $d\vec l$ だけ動かしたとする：

$$
\vec F_{\text{非電磁}}+\underbrace{\vec F_{\text{電磁}}}_{\text{自分が作る電磁場が自分に及ぼす作用}}=m\vec a
$$

エネルギーの変換と保存則から考える：

$$
\vec F_{\text{非電磁}}+\vec F_{\text{電磁}}=m\vec a,\qquad -\oint d\vec\sigma\cdot\vec S=\int_VdV\,f_{\text{電磁}}+\frac{d}{dt}\int_VdV\,w
$$

$$
(\vec F_{\text{非電磁}}-m\vec a)\cdot d\vec l=-\vec F_{\text{電磁}}\cdot d\vec l=-\int dV\,\vec f_{\text{電磁}}\cdot d\vec l=\underbrace{dW_{\text{自己}}+\oint d\vec\sigma\cdot\vec S\,dt}_{\text{総称して }dW_{\text{電磁}}}
$$

（運動時にはこの項は 0 でないことがある。）

$$
W_{\text{自己}}=\int_\infty dV\,\frac12\Big(\varepsilon_0E^2+\frac{1}{\mu_0}B^2\Big),\qquad dW_{\text{放射}}=\oint_\infty d\vec\sigma\cdot\vec S=\int_{t_1}^{t_2}dt\,I
$$

$dW_{\text{電磁}}\equiv dW_{\text{自}}+dW_{\text{放射}}$ は**荷電粒子の運動が電磁場を作ることによるエネルギー変化**であり、自分の場から受ける力の作用も含めて議論している。

- 帯電していない粒子：$dW_{\text{電磁}}=0\ \to\ (\vec F_{\text{非電磁}}-m\vec a)\cdot d\vec l=0\ \to\ \vec F_{\text{非電磁}}=m\vec a$；

- 荷電粒子：$dW_{\text{電磁}}\neq0\ \to\ (\vec F_{\text{非電磁}}-m\vec a)\cdot d\vec l=dW_{\text{電磁}}=dW_{\text{自}}+dW_{\text{放射}}$。

**モデル**：半径 $r_0$ の球の中に一様に分布した電荷、総電荷量 $-e$。

$$
E=\begin{cases}-\dfrac{er}{4\pi\varepsilon_0r_0^3} & r\le r_0\\[2ex] -\dfrac{e}{4\pi\varepsilon_0r^2} & r>r_0\end{cases}
$$

![図 396](/posts/electrodynamics-note/fig_396.png)

*図中の表記：球内球外均成立 = 球の内外で成り立つ*

$$
W_{\text{自己}}=W_e+W_m
$$

ここで

![図 397](/posts/electrodynamics-note/fig_397.png)

$$
W_{\text{自己}}=W_e\Big(1+\frac{2v^2}{3c^2}\Big),\qquad dW_{\text{自己}}=\frac{4}{3c^2}W_e\vec v\cdot\vec a\,dt
$$

![図 398](/posts/electrodynamics-note/fig_398.png)

*図中の表記：辐 = 放射*

$\vec v\cdot\vec a|_{t_1}=\vec v\cdot\vec a|_{t_2}$ となる場合を考える：

$$
W_{\text{放射}}=-\frac{\mu_0e^2}{6\pi c}\int_{t_1}^{t_2}dt\,\vec v\cdot\dot{\vec a},\qquad dW_{\text{放射}}=-\frac{\mu_0e^2}{6\pi c}\vec v\cdot\dot{\vec a}\,dt
$$

したがって $(\vec F_{\text{非電磁}}-m\vec a)\cdot d\vec l=dW_{\text{電磁}}=dW_{\text{自}}+dW_{\text{放射}}$ に代入して、

$$
(\vec F_{\text{非電磁}}-m\vec a)\cdot d\vec l=\frac{4}{3c^2}W_e\vec v\cdot\vec a\,dt-\frac{\mu_0e^2}{6\pi c}\vec v\cdot\dot{\vec a}\,dt
$$

> **【電磁質量と放射減衰力】**
> 
> $$\vec F_{\text{非電磁}}+\vec F_s=\Big(m+\frac{4}{3c^2}W_e\Big)\vec a,\qquad \vec F_s=\frac{\mu_0e^2}{6\pi c}\dot{\vec a}$$
>

荷電粒子の電磁場が粒子自身に及ぼす反作用：**電磁質量**、**放射減衰力**。

$$
\vec F+\vec F_s=\Big(m+\underbrace{\frac{4}{3c^2}W_e}_{\text{電磁相互作用による磁場エネルギーの質量への寄与}}\Big)\vec a,\qquad \vec F_s=\frac{\mu_0e^2}{6\pi c}\dot{\vec a}
$$

電子の電磁質量は、電子から切り離せない電磁場によって形成される。

**有効質量**（effective mass）：$m_e\equiv m+\dfrac{4W_e}{3c^2}$。

実験的な観測では $m_e\sim\dfrac{W_e}{c^2}=\dfrac{3\mu_0}{20\pi}\dfrac{e^2}{r_0}$ $\to$ $r_0\sim10^{-15}\,\mathrm m\ll r_{\text{核子}}$。

電子は運動中に電磁場を放射するので、反跳力 $\vec F_s$ を受ける：

$$
\frac{\mu_0e^2}{6\pi c}\dot{\vec a}=m\vec a\ \Rightarrow\ \vec r(t)=\vec r(0)+\vec v(0)t+\frac{\mu_0e^2}{6\pi cm_e}\vec a(0)e^{\frac{6\pi cm_e}{\mu_0e^2}t}\qquad\text{（無限に加速する運動）}
$$

## スペクトル線の自然幅

**半古典的な原子発光モデル**：電子は原子内に一様に分布し、原子核は電子雲の中心にある；原子が外部の作用で励起されると、原子核は中心から $\vec r_0(t)$ だけずれ、**弾性的な復元力**を受ける

$$
\vec f=-e\vec E=-\frac{e\rho\vec r_0(t)}{3\varepsilon_0}=-m_e\omega_0^2\vec r_0(t),\qquad \omega_0^2=\frac{e\rho}{3\varepsilon_0m_e}=\frac{e^2}{4\pi\varepsilon_0m_er_0^3} .
$$

電子は加速運動をするので、放射して光を出す。ところが実験で見える発光は単一の周波数ではなく、ある**周波数分布**をもっている。

減衰があるので：

$$
-m_e\omega_0^2\vec r_0(t)+\frac{\mu_0e^2}{6\pi c}\dddot{\vec r}_0(t)=m_e\ddot{\vec r}_0(t)
$$

試行解 $\vec r_0(t)=\vec r_0(0)e^{-i\omega t}$ を入れると、

![図 399](/posts/electrodynamics-note/fig_399.png)

*図中の表記：视为微小扰动 = 微小な摂動と見なす、不考虑辐射反冲 = 放射の反跳を考えない、辐射反冲 = 放射の反跳*

したがって

$$
\vec r_0(t)=\vec r_0(0)e^{-\frac\Gamma2t}e^{-i\omega_0t},\qquad \vec a(t)=\vec a(0)e^{-\frac\Gamma2t}e^{-i\omega_0t},\qquad \vec a(0)=-\omega_0^2\vec r_0(0) .
$$

**放射場**

$$
\vec B(\vec r,t)=\frac{e\mu_0}{4\pi cr}\vec a(t^*)\times\vec n
$$

![図 400](/posts/electrodynamics-note/fig_400.png)

$$
\vec E(\vec r,0)\equiv\frac{e\mu_0}{4\pi r}\big[\vec a(0)\cdot\vec n\,\vec n-\vec a(0)\big]e^{i\frac{\omega r}{c}}=\frac{e\mu_0\omega^2}{4\pi r}\big[-\vec r_0(0)\cdot\vec n\,\vec n+\vec r_0(0)\big]e^{i\frac{\omega r}{c}}
$$

外部からの励起：

$$
\vec E(\vec r,t)=\begin{cases}0 & t<0\\ \vec E(\vec r,0)e^{-i\omega t} & t\ge0\end{cases}\ =\underbrace{\int_{-\infty}^{+\infty}d\omega'\,\vec E_{\omega'}e^{-i\omega't}}_{\text{スペクトル分解}}
$$

![図 401](/posts/electrodynamics-note/fig_401.png)

$$
\vec E_{\omega'}=\frac{1}{2\pi}\vec E(\vec r,0)\int_0^\infty dt\,e^{i(\omega'-\omega)t}=\frac{i\vec E(\vec r,0)}{2\pi(\omega'-\omega)}\qquad\text{（なぜなら }t\ge0\text{ から初めて電場が存在するため）}
$$

1 個の原子が出す、単位断面積を流れる光のエネルギー

![図 402](/posts/electrodynamics-note/fig_402.png)

**光強度**＝単位時間・単位断面積あたりを流れる光のエネルギー：

$$
=\underbrace{n_0}_{\text{単位時間あたりに発光する原子数}}\int_{-\infty}^{+\infty}dt\,\bar S\ \equiv\ \underbrace{\int_{-\infty}^{+\infty}d\omega'\,I_{\omega'}}_{\text{スペクトル分解}}\qquad\text{（対照）}
$$

$$
I_{\omega'}\equiv\pi n_0c\varepsilon_0\vec E_{\omega'}\cdot\vec E_{\omega'}^*
$$

$t>0$ の時刻になってはじめて存在する放射場のスペクトル分解 $\vec E_{\omega'}=\dfrac{i\vec E(\vec r,0)}{2\pi(\omega'-\omega)}$（$\omega$ は $\omega^2=\omega_0^2-\frac{i\mu_0e^2}{6\pi cm_e}\omega^3$ を満たす）を用いて：

![図 403](/posts/electrodynamics-note/fig_403.png)

![図 54](/posts/electrodynamics-note/fig_54.png)

$$
\Delta\lambda=\Big|\Delta\Big(\frac{2\pi c}{\omega'}\Big)\Big|=\frac{2\pi c}{\omega_0^2}\Delta\omega'=\frac{2\pi c}{\omega_0^2}\Gamma=\frac{\mu_0e^2}{3m_e}\qquad\text{広がりは }\omega_0\text{ によらない！}
$$

## 電磁波の散乱・吸収と媒質の分散

**自由電子による電磁波の散乱**：ある周波数の電磁波は電子を同じ周波数の**強制振動**をさせ、その結果として電子が電磁波を外へ放射する。

$v\ll c$ とすると、電子の運動の大きさ $vT\ll cT=\lambda$（電磁波の空間的な周期）となるので、外場は $\vec r$ によらず、電子の運動範囲で一様な場と近似できる；また電子が受ける磁気力 $evB\sim ev\frac Ec$ も電気力に比べて無視できる。

$$
m\ddot{\vec r}_0(t)=\underbrace{\frac{\mu_0e^2}{6\pi c}\dddot{\vec r}_0(t)}_{\text{放射減衰}}+\underbrace{e\vec E_0e^{-i\omega t}}_{\text{外場}}
$$

試行解：$\vec r_0(t)=\vec r_0(0)e^{-i\omega t}$ $\to$

$$
-m\omega^2\vec r_0(0)=\frac{\mu_0e^2i\omega^3}{6\pi c}\vec r_0(0)+e\vec E_0
$$

したがって

![図 404](/posts/electrodynamics-note/fig_404.png)

$$
\vec a(t)=\vec a(0)e^{-i\omega t},\qquad \vec a(0)=-\omega^2\vec r_0(0)=\frac{e\vec E_0}{m}
$$

放射場：

$$
\vec E_{\text{散乱}}(\vec r,t)=\vec E_{\text{散乱}}(\vec r,0)e^{-i\omega t},\qquad \vec E_{\text{散乱}}(\vec r,0)=e^{i\frac{\omega r}{c}}\frac{e\mu_0\omega^2}{4\pi r}\big[\vec r_0(0)-\vec r_0(0)\cdot\vec n\,\vec n\big]
$$

![図 405](/posts/electrodynamics-note/fig_405.png)

$$
\vec n\cdot\vec E_0=E_0\cos\alpha,\qquad I_0=\frac{E_0^2}{2\mu_0c},\qquad r_e=\frac{\mu_0e^2}{4\pi m_e}
$$

直線偏光の入射波について、$z$ 方向に入射するとする：

$$
\text{入射波}\quad \vec S_0(\vec r,t)=\frac{\varepsilon_0c}{2}\big[E_0e^{-i\omega t}\big]\big[E_0e^{-i\omega t}\big]^*\vec e_z=I_0\vec e_z;\qquad \text{散乱波}\quad \frac{dI}{d\Omega}=I_0r_e^2\sin^2\alpha
$$

$$
\underbrace{I}_{\text{単位時間あたりの散乱エネルギー}}=\oint d\vec\sigma\cdot\bar{\vec S}=\int d\Omega\,r^2\bar{\vec S}\cdot\vec n=2\pi I_0r_e^2\int_0^\pi d\alpha\,\sin^3\alpha=\frac83\pi r_e^2I_0=\sigma\underbrace{I_0}_{\text{単位時間・単位面積あたりの入射エネルギー}}
$$

$\sigma=\frac83\pi r_e^2$ は **Thomson 散乱断面積**（Thomson cross section）である。

入射波の振幅がランダムに分布するなら、平均をとればよい。

![図 55](/posts/electrodynamics-note/fig_55.png)

単位ベクトル：$n_{Ex}=\cos\phi$、$n_{Ez}=0$；$n_{rx}=\sin\theta$、$n_{ry}=0$（$\phi$ について平均をとるので、つねに $\vec r$ を $xOz$ 平面内にとれる）。

$$
\sin^2\alpha=1-\cos^2\alpha=1-(\vec n_E\cdot\vec n_r)^2=1-\cos^2\phi\sin^2\theta,\qquad \overline{\sin^2\alpha}=1-\frac12\sin^2\theta=\frac12(1+\cos^2\theta)
$$

$$
\overline{\frac{dI}{d\Omega}}=\overline{I_0r_e^2\sin^2\alpha}=\frac12I_0r_e^2(1+\cos^2\theta)
$$

> **【Thomson 微分散乱断面積】**
> 
> $$\overline{\frac{d\sigma}{d\Omega}}=\frac{d(\bar I/I_0)}{d\Omega}=\frac12r_e^2(1+\cos^2\theta)$$
>

ここまで自由電子の散乱を議論したので、次は**束縛電子**の場合を見る。

運動方程式：

$$
m\ddot{\vec r}_0=\underbrace{-m\tilde\gamma\dot{\vec r}_0}_{\text{線形減衰}}\ \underbrace{-\,\omega_0^2m\vec r_0}_{\text{線形復元力}}+\underbrace{e\vec E_0e^{-i\omega t}}_{\text{駆動力}}
$$

解：$\vec r_0(t)=\vec r_0(0)e^{-i\omega t}$（定常解）、したがって

$$
\vec r_0(0)=\frac{e\vec E_0}{(\omega_0^2-\omega^2)m-\underbrace{im\omega\tilde\gamma}_{\text{位相シフト}}}=\frac{e\vec E_0}{m\sqrt{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}}e^{i\delta}=\vec r_0e^{i\delta}
$$

$$
\vec a(t)=\vec a(0)e^{-i\omega t},\quad \vec a(0)=-\omega^2\vec r_0(0);\qquad \vec r_0=\frac{e\vec E_0}{m\sqrt{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}},\quad \tan\delta=\frac{\omega\tilde\gamma}{\omega_0^2-\omega^2}
$$

（自由電子と同様に運動の様式が求まる。）次にその放射場を求める：

$$
\vec E_{\text{散乱}}(\vec r,t)=\vec E_{\text{散乱}}(\vec r,0)e^{-i\omega t},\qquad \vec E_{\text{散乱}}(\vec r,0)=\frac{e\mu_0\omega^2}{4\pi r}e^{i\frac{\omega r}{c}}\big[\vec r_0(0)-\vec r_0(0)\cdot\vec n\,\vec n\big]
$$

![図 406](/posts/electrodynamics-note/fig_406.png)

$$
I_0=\frac{E_0^2}{2\mu_0c},\qquad r_e=\frac{\mu_0e^2}{4\pi m},\qquad \overline{\frac{d\sigma}{d\Omega}}=\frac12r_e^2(1+\cos^2\theta)\frac{\omega^4}{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}
$$

$$
\bar I=\sigma I_0,\qquad \sigma=\frac83\pi r_e^2\frac{\omega^4}{(\omega^2-\omega_0^2)^2+\omega^2\tilde\gamma^2}
$$

自由電子に比べて、因子 $\dfrac{\omega^4}{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}$ が増えている。

**特別な場合**

- $\omega\ll\omega_0$ のとき：$\overline{\dfrac{d\sigma}{d\Omega}}=\dfrac12r_e^2(1+\cos^2\theta)\Big(\dfrac{\omega}{\omega_0}\Big)^4$、$\sigma=\dfrac83\pi r_e^2\Big(\dfrac{\omega}{\omega_0}\Big)^4$、$\bar I=\sigma I_0$。

  **レイリー散乱**（Rayleigh scattering）$\to$ $\omega$ が大きいほど散乱強度は大きくなり、可視光では青い光が目立つ $\to$ 空が青く見える。

- $\omega\gg\omega_0$ のとき：$\overline{\dfrac{d\sigma}{d\Omega}}=\dfrac12r_e^2(1+\cos^2\theta)$、$\sigma=\dfrac83\pi r_e^2$、自由粒子の散乱になる。

- $\omega=\omega_0$ のとき：$\overline{\dfrac{d\sigma}{d\Omega}}=\dfrac12r_e^2(1+\cos^2\theta)\Big(\dfrac{\omega_0}{\tilde\gamma}\Big)^2$、$\sigma=\dfrac83\pi r_e^2\Big(\dfrac{\omega_0}{\tilde\gamma}\Big)^2$、**共鳴**。

入射波のエネルギーは**強く吸収されて再放出される**。入射波の単位周波数間隔あたり単位面積に入射するエネルギーを $I_0(\omega)$ とする（入射波を周波数で展開する）と、各周波数 $\omega$ の散乱エネルギーを重ね合わせて：

$$
W=\frac83\pi r_e^2\int_{-\infty}^{+\infty}d\omega\,\frac{\omega^4}{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}I_0(\omega)
$$

$\omega_0$ の付近では $\dfrac{\omega^4}{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}$ が鋭いので、

$$
\text{上式}\approx\frac{\omega^4}{(\omega_0+\omega)^2(\omega_0-\omega)^2+\omega^2\tilde\gamma^2}=\frac{\omega_0^4}{4\omega_0^2(\omega_0-\omega)^2+\omega^2\tilde\gamma^2}
$$

$I_0(\omega)$ が主に $\omega_0$ の付近に分布しているとき

![図 407](/posts/electrodynamics-note/fig_407.png)

エネルギー保存により、これは電子が単位時間に入射波から吸収するエネルギーでもある。

## 媒質の分散

媒質中に数密度 $N$ の**束縛電子**がある。

$$
\vec E=\vec E_0e^{-i\omega t},\qquad \vec P=\chi_e\varepsilon_0\vec E=Ne\vec r_0(t)=Ne\frac{e\vec E_0e^{-i\omega t}}{(\omega_0^2-\omega^2)m-im\omega\tilde\gamma}
$$

比べると

$$
\chi_e=\frac{Ne^2}{m\varepsilon_0(\omega_0^2-\omega^2-i\omega\tilde\gamma)},\qquad \varepsilon=\varepsilon_0(1+\chi_e)=\varepsilon_0+\frac{Ne^2}{m(\omega_0^2-\omega^2-i\omega\tilde\gamma)}
$$

![図 408](/posts/electrodynamics-note/fig_408.png)

**復習：媒質中の電磁波の伝播**

$$
k^2=k_R^2-k_I^2+2i\vec k_R\cdot\vec k_I=\omega^2\mu\varepsilon+i\omega\mu\gamma
$$

$\mu$、$\gamma$、$\omega$ は実数とする。（$\varepsilon$ が虚部をもつのは導電のためではなく、散乱による損失のためである。）すると

$$
k_R^2-k_I^2=\omega^2\mu\varepsilon_0\varepsilon_r',\qquad 2\vec k_R\cdot\vec k_I=\omega^2\mu\varepsilon_0\varepsilon_r''+\omega\mu\gamma=\omega\mu(\gamma+\omega\varepsilon_0\varepsilon_r'')\equiv\omega\mu\gamma'
$$

$\varepsilon_r$ の虚部の働き：電磁波の吸収を $\gamma$ に取り込み、$\gamma\to\gamma'$ とすること。

$\gamma'=0$ なら、$\varepsilon$ の実部（$\to$ 屈折率 $n$）と $\omega$ の関係が**媒質の分散の性質**を表す。

$$
\varepsilon=\varepsilon_0(1+\chi_e)=\varepsilon_0+\frac{Ne^2}{m[\omega_0^2-\omega^2-i\omega\tilde\gamma]}
$$

変分をとり、虚部を落とすと：

$$
\delta\varepsilon=\frac{Ne^2\,\delta\omega^2}{m[\omega_0^2-\omega^2-i\omega\tilde\gamma]^2}=(\varepsilon-\varepsilon_0)\frac{\delta\omega^2}{\omega_0^2-\omega^2-i\omega\tilde\gamma}
$$

$\omega\ll\omega_0$（可視光ではほぼ成り立つ）$\Rightarrow$ $\delta\varepsilon\approx(\varepsilon-\varepsilon_0)\dfrac{\delta\omega^2}{\omega_0^2}=(\varepsilon-\varepsilon_0)\delta\dfrac{\omega^2}{\omega_0^2}$。

屈折光線 $\sqrt\varepsilon\sin\theta=\text{Const}$：

$$
\frac{\delta\varepsilon}{2\sqrt\varepsilon}\sin\theta+\sqrt\varepsilon\cos\theta\,\delta\theta=0
$$

![図 409](/posts/electrodynamics-note/fig_409.png)

屈折角の $\omega$ による変化（近似的な関係）。

**さらに議論する**

$$
\varepsilon_r=1+\frac{Ne^2}{\varepsilon_0m(\omega_0^2-\omega^2-i\omega\tilde\gamma)}\equiv\varepsilon_r'+i\varepsilon_r''
$$

![図 410](/posts/electrodynamics-note/fig_410.png)

$\tilde\gamma$：粘性係数；$\gamma$：電気伝導率；$\gamma'=\gamma+\omega^2\varepsilon_0\varepsilon_r''$。

$$
\text{低周波極限}\quad \omega=0:\ \omega_0\begin{cases}\neq0 & \text{絶縁体}\quad\varepsilon_r''=0\\ =0 & \text{導体}\quad\varepsilon_r''\neq0\end{cases}
$$

$\omega\neq0$ では一般にどれも導電性をもつ。

**高周波極限** $\omega\gg\omega_0$：$\varepsilon_r=1-\dfrac{Ne^2}{\varepsilon_0m\omega^2}$、**プラズマ周波数**（plasma frequency） $\omega_p\equiv\sqrt{\dfrac{Ne^2}{\varepsilon_0m}}$ が存在する。$\omega<\omega_p$ のとき $\varepsilon_r<0$ で、$\sqrt{\varepsilon_r}$ は純虚数となり、電磁波は同位相のまま急速に減衰する。

## 電磁誘起透明化

媒質にある特別な**隠れた自由度**があるとする：

$$
\begin{aligned} m\ddot{\vec r}&=-m\gamma\dot{\vec r}-\omega_0^2m\vec r+\Omega^2m\vec\xi+e\vec E_0e^{-i\omega t}\qquad(\Omega=0\text{：通常の分散})\\ m\ddot{\vec\xi}&=-\omega_0^2m\vec\xi+\Omega^2m\vec r \end{aligned}
$$

$$
\vec E(t)=\vec E_0e^{-i\omega t},\qquad \vec r(t)=\vec r(0)e^{-i\omega t},\qquad \vec\xi(t)=\vec\xi(0)e^{-i\omega t}
$$

$\vec r(t)$ と $\vec\xi(t)$ は互いに結合しており、パラメータは $\Omega$ である。

試行解 $\vec r(t)=\vec r(0)e^{-i\omega t}$、$\vec\xi(t)=\vec\xi(0)e^{-i\omega t}$ を代入すると、

$$
\vec r(0)=\frac{(\omega_0^2-\omega^2)\frac em\vec E_0}{(\omega_0^2-\omega^2)(\omega_0^2-\omega^2-i\omega\tilde\gamma)-\Omega^4},\qquad \vec\xi(0)=\frac{\Omega^2}{\omega_0^2-\omega^2}\vec r(0)
$$

$$
\vec r(t)=\frac{(\omega_0^2-\omega^2)\frac em}{(\omega_0^2-\omega^2)(\omega_0^2-\omega^2-i\omega\tilde\gamma)-\Omega^4}\vec E(t),\qquad \vec P(t)\equiv Ne\vec r(t)=\varepsilon_0\chi_e\vec E(t)
$$

$$
\chi_e=\frac{\frac{Ne^2}{\varepsilon_0m}(\omega_0^2-\omega^2)}{(\omega_0^2-\omega^2)(\omega_0^2-\omega^2-i\omega\tilde\gamma)\underbrace{-\,\Omega^4}_{\text{ }\xi\text{ との結合は共鳴を発散させないだけである}}}
$$

$\omega\to\omega_0$ のとき $\chi_e\to0$ となり、このとき $\chi_e\to0$：**電磁誘起透明化**。

## 因果律と分散関係

ここでは線形誘電体の分極率 $\chi_e$ と電磁波の周波数 $\omega$ の関係を調べる。一般の $\vec P$ と $\vec E$ の関係は次のように表される

$$
\vec P(\vec r,t)=\int_0^\infty dt'\,\underbrace{f(t')}_{\text{時間的影響因子}}\vec E(\vec r,t-t')\qquad\text{（因果律の最も一般的な形）}
$$

**因果律**：時刻 $t$ より後の $\vec E$ は $\vec P$ に影響しない。

各周波数に分解するほうが解析しやすい：

$$
\vec E(\vec r,t)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}d\omega\,e^{-i\omega t}\vec E(\omega,\vec r),\qquad \vec P(\vec r,t)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}d\omega\,e^{-i\omega t}\vec P(\omega,\vec r)
$$

そして単色波については $\vec P(\omega,\vec r)=\varepsilon_0\chi_e(\omega)\vec E(\omega,\vec r)$ である：

![図 411](/posts/electrodynamics-note/fig_411.png)

したがって

$$
\chi_e(\omega)=\int_0^\infty dt\,e^{i\omega t}f(t)=\chi_e^*(-\omega) .
$$

被積分関数は **$\omega$ の上半平面で減衰し**、より早い時刻の $\vec E$ ほど $\vec P$ への影響は小さく、$\lim_{t\to\infty}f(t)=0$ である。

> $\chi_e(\omega)$ は $\omega$ の上半平面で存在して解析的であり、$\lim_{t\to\infty}f(t)=0$（$-\infty$ の影響は極めて小さい）。

**Cauchy の定理**

$$
\chi_e(\omega)=\frac{1}{2\pi i}\oint_{\text{上半平面の積分路}}d\omega'\,\frac{\chi_e(\omega')}{\omega'-\omega}=\frac{1}{2\pi i}\int_{-\infty}^{+\infty}d\omega'\,\frac{\chi_e(\omega')}{\omega'-\omega-i0^+}
$$

$$
\frac{1}{\omega'-\omega-i0^+}=\underbrace{P\frac{1}{\omega'-\omega}}_{\text{主値}}+i\pi\delta(\omega'-\omega)
$$

$$
\chi_e(\omega)=\frac{1}{2\pi i}\int_{-\infty}^{+\infty}d\omega'\,\chi_e(\omega')P\frac{1}{\omega'-\omega}+\frac12\int_{-\infty}^{+\infty}\chi_e(\omega')\delta(\omega'-\omega)
$$

$\Rightarrow$

> **【分散関係】**
> 
> $$\chi_e(\omega)=\frac{1}{\pi i}\int_{-\infty}^{+\infty}d\omega'\,P\frac{\chi_e(\omega')}{\omega'-\omega}$$
>

これは分極率が満たす積分等式であり、係数に $\frac12$ があるので、この（因果律から導かれる）等式は $\chi_e(\omega)$ の実部と虚部を結びつける。

**特別な例**

$$
\chi_e=\frac{Ne^2}{m\varepsilon_0[\omega_0^2-\omega^2-i\omega\tilde\gamma]}=\frac{Ne^2[\omega_0^2-\omega^2+i\omega\tilde\gamma]}{m\varepsilon_0[(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2]}
$$

![図 412](/posts/electrodynamics-note/fig_412.png)

（$\int_{-\infty}^{+\infty}d\omega'\,P\frac{1}{\omega'-\omega}=0$ を用いた。）

## 参考文献

1.  郭硕鸿. *电动力学*. 北京：高等教育出版社. 

2.  L. D. Landau and E. M. Lifshitz. *The Classical Theory of Fields*. Oxford: Pergamon Press.
