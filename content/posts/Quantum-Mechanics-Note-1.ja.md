---
title: "😀量子力学ノート(1)｜量子力学の基本原理、力学量の演算子表示"
date: 2020-02-22T21:14:47+08:00
draft: false
math: true
tags: ["Quantum Mechanics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part 1. 量子力学の基本原理、一次元ポテンシャル問題

🤯それなりに（あまり盤石とはいえない）数理の基礎を積み上げてきたおかげで、量子力学がなんとなく分かってきた気がする。これまでずっとつまずきながら学んできて、本質を理解できていなかった（今も完全には理解できていない☹️）。ここに自分の勉強ノートを貼って、記録としておく😐

<!--more-->

**手書き原稿（PDF）：**[qm_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qm_01/qm_01_handwritten.pdf)

**LaTeX 組版版（PDF）：**[qm_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qm_01/qm_01_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/108514448>

---

### 1.2.3　ゾンマーフェルト（Sommerfeld）の量子化条件

量子化条件を一般の周期運動へ拡張する：

$$
\oint p\,dq=nh\qquad(n=1,2,\cdots),
$$

積分は一周期にわたって行う。$q$ は一般化座標、$p$ はそれに共役な一般化運動量である。

**波動と粒子の二重性**

保持される古典的概念；保持されない古典的概念。

粒子：確定した質量・電荷・スピンをもつ；確定した軌道はもたない。

波動：干渉・回折現象を示す；振幅に絶対的な意味はない。

## 2.1　波動関数

**波動関数**（wave function）：**確率振幅**（probability amplitude）。

1.  観測の意味では、数学的な確率と同じである；

2.  確率は根源的な対象ではなく、確率振幅の絶対値の二乗で与えられる；

3.  数学：確率に対して演算する；量子：確率振幅に対して演算する。

**確率密度**（probability density）：$\rho(\vec r,t)=|\Psi(\vec r,t)|^2$。

波動関数は粒子のその他のあらゆる物理量を決定できる。

**規格化：**

$$
\int_{\text{全空間}}|\psi(\vec r)|^2d^3r=1 .
$$

1.  規格化されていても、$e^{i\theta}$ を掛けた系は同じである：位相の不定性。

2.  $\displaystyle\int_{\text{全空間}}|\psi(\vec r,t)|^2d^3r=\infty$ ならば、規格化できない。このとき $|\psi|^2$ は相対的な確率を表す（例：平面波）。

$N$ 粒子系の規格化条件は

$$
\int_{\text{全空間}}|\psi(\vec r_1,\dots,\vec r_N)|^2d^3r_1\cdots d^3r_N=1 .
$$

$d\tau$ は一般の系の配位空間の体積要素を表す：

$$
\text{一次元：}d\tau=dx;\qquad \text{三次元：}d\tau=dx\,dy\,dz;\qquad N\text{ 個の三次元：}d\tau=dx_1dy_1dz_1\cdots dx_Ndy_Ndz_N .
$$

### 2.1.4　状態の重ね合わせの原理

$$
\psi=\sum_{i=1}^{n}c_i\psi_i\quad\Rightarrow\quad n\text{ は自由度に対応}.
$$

重ね合わせの原理を満たす $\Rightarrow$ 線形空間、Hilbert 空間。

### 2.1.5　運動量分布の確率

運動量 $\vec p$、エネルギー $E\,(=p^2/2m)$ の自由粒子：

$$
\psi_{\vec p}(\vec r,t)=e^{-i(Et-\vec p\cdot\vec r)/\hbar} .
$$

**重ね合わせの原理：**$\Psi(\vec r,t)$ は次のように書ける

$$
\Psi(\vec r,t)=\int_{\infty}\Phi(\vec p,t)\sqrt{\frac{1}{(2\pi\hbar)^3}}\,e^{i\vec p\cdot\vec r/\hbar}\,d^3p,
$$

$$
\Phi(\vec p,t)=\int_{\infty}\Psi(\vec r,t)\sqrt{\frac{1}{(2\pi\hbar)^3}}\,e^{-i\vec p\cdot\vec r/\hbar}\,d^3r .
$$

ここで $\Phi(\vec p,t)$ は運動量の確率振幅である。二つの式はまさに Fourier 変換である： $x$ 空間 $\leftrightarrow$ $k$ 空間；$x$ 空間 $\leftrightarrow$ $p$ 空間，$k=\dfrac{2\pi}{\lambda}=\dfrac{2\pi}{h/p}=\dfrac{p}{\hbar}$。

**一次元の場合**

$$
\psi(x,t)=\frac{1}{\sqrt{2\pi\hbar}}\int_{\infty}\Phi(p,t)\,e^{ipx/\hbar}\,dp,\qquad
   \Phi(p,t)=\frac{1}{\sqrt{2\pi\hbar}}\int_{\infty}\psi(x,t)\,e^{-ipx/\hbar}\,dx,
$$

$$
\int_{\infty}\Phi^*(p,t)\Phi(p,t)\,dp=\int_{\infty}\psi^*(x,t)\psi(x,t)\,dx=1 .
$$

上式は Parseval の関係式である。

波動関数の統計的解釈には次も含めるべきである：$|\Phi(\vec p,t)|^2$ は粒子の**運動量確率密度**（momentum probability density）を表す。

![図 1](/posts/quantum-mechanics-note-1/fig_1.png)

*図中の表記：衍射屏 = 回折スクリーン、位置） = 位置）、衍射图样 = 回折パターン、反映动量密度分布） = 運動量密度分布を反映）*

### 2.1.6　不確定性関係

**不確定性関係**（uncertainty relation）：

$$
\Delta x\cdot\Delta p\geqslant\hbar/2 .
$$

### 2.1.7　力学量の平均値と力学量の演算子表示

規格化済みで時間に依存しない波動関数 $\psi(\vec r)$ に対して：

$$
\bar x=\int_{\infty}|\psi(\vec r)|^2x\,d^3r,\qquad \bar{\vec r}=\int_{\infty}\vec r\,|\psi(\vec r)|^2d^3r=\int_{\infty}\psi^*(\vec r)\,\vec r\,\psi(\vec r)\,d^3r .
$$

ポテンシャルエネルギー $V(\vec r)$ の平均値：

$$
\bar V=\int_{\infty}\psi^*(\vec r)V(\vec r)\psi(\vec r)\,d^3r .
$$

運動量の平均値を求める：

$$
\bar{\vec p}\neq\int_{\infty}|\psi(\vec r)|^2\,\vec p(\vec r)\,d^3r\qquad\text{（}\vec p(\vec r)\text{ という対応関係は存在しない）}.
$$

$\phi(\vec p)$ を用いれば：$\displaystyle\bar{\vec p}=\int_{\infty}\phi^*(\vec p)\,\vec p\,\phi(\vec p)\,d^3p$。$\psi(\vec r)$ を用いるために、次に注意する

$$
\phi(\vec p)=\int_{\infty}\psi(\vec r)\frac{1}{(2\pi\hbar)^{3/2}}e^{-i\vec p\cdot\vec r/\hbar}\,d^3r ,
$$

すると

$$
\begin{aligned}
\bar{\vec p}&=\int_{\infty}\phi^*(\vec p)\,\vec p\,\phi(\vec p)\,d^3p
=\int_{\infty}\Big[\int_{\infty}\psi(\vec r)\frac{1}{(2\pi\hbar)^{3/2}}e^{-i\vec p\cdot\vec r/\hbar}d^3r\Big]^*\vec p\,\phi(\vec p)\,d^3p\\
&=\int_{\infty}\int_{\infty}\psi^*(\vec r)\frac{1}{(2\pi\hbar)^{3/2}}e^{i\vec p\cdot\vec r/\hbar}d^3r\;\vec p\,\phi(\vec p)\,d^3p\\
&=\int_{\infty}\psi^*(\vec r)\Big(\int_{\infty}\frac{1}{(2\pi\hbar)^{3/2}}\phi(\vec p)\,\big(e^{i\vec p\cdot\vec r/\hbar}\,\vec p\big)\,d^3p\Big)d^3r\\
&=\int_{\infty}\psi^*(\vec r)\Big(\int_{\infty}\frac{1}{(2\pi\hbar)^{3/2}}\phi(\vec p)\,(-i\hbar\nabla)e^{i\vec p\cdot\vec r/\hbar}\,d^3p\Big)d^3r\\
&=\int_{\infty}\psi^*(\vec r)\,(-i\hbar\nabla)\Big(\int_{\infty}\frac{1}{(2\pi\hbar)^{3/2}}\phi(\vec p)\,e^{i\vec p\cdot\vec r/\hbar}\,d^3p\Big)d^3r\\
&=\int_{\infty}d^3r\,\psi^*(\vec r)(-i\hbar\nabla)\psi(\vec r) .
\end{aligned}
$$

三行目の $\vec p$ についての積分では、$\vec r$ は単なるパラメータである；$e^{i\vec p\cdot\vec r/\hbar}\vec p=(-i\hbar\nabla)e^{i\vec p\cdot\vec r/\hbar}$ であり、$\vec r$ についての勾配は $\int(\text{積分変数 }\vec p)$ と順序を交換できる。 最後から二行目の括弧の中はちょうど $\psi(\vec r)$ である。

こうして $\phi(\vec p)$ に頼らず、$\psi(\vec r)$（座標表示の波動関数）だけで直接計算できる。すると

> **【運動量演算子】**
> 
> $$\hat{\vec p}=-i\hbar\nabla,\qquad \bar{\vec p}=\int\psi^*(\vec r)\,\hat{\vec p}\,\psi(\vec r)\,d^3r .$$
>

運動量の平均値は $\psi(\vec r)$ の勾配に関係している。de Broglie の関係 $\Rightarrow$ 運動量は波長の逆数に比例する；したがって $\psi(\vec r)$ の勾配が大きいほど波長は短く $\Rightarrow$ $\vec p$ は大きい。

**一般化：**$T=\dfrac{\vec p^{\,2}}{2m}$ より、運動エネルギー演算子は

$$
\hat T=\frac{\hat{\vec p}^{\,2}}{2m}=-\frac{\hbar^2}{2m}\nabla^2,\qquad \bar T=\int_{\infty}\psi^*(\vec r)\,\hat T\,\psi(\vec r)\,d^3r .
$$

角運動量演算子：$\vec l=\vec r\times\vec p$，

$$
\hat{\vec l}=\vec r\times\hat{\vec p}=-i\hbar\,\vec r\times\nabla=-i\hbar\begin{vmatrix}\vec i&x&\dfrac{\partial}{\partial x}\\[4pt] \vec j&y&\dfrac{\partial}{\partial y}\\[4pt] \vec k&z&\dfrac{\partial}{\partial z}\end{vmatrix},
\qquad \bar{\vec l}=\int_{\infty}\psi^*(\vec r)\,\hat{\vec l}\,\psi(\vec r)\,d^3r .
$$

よって任意の力学量演算子 $\hat A$ と規格化された波動関数 $\psi(\vec r)$ について：

> **【力学量の平均値】**
> 
> $$\bar A=\int\psi^*(\vec r)\,\hat A\,\psi(\vec r)\,d^3r=(\psi,\hat A\psi) .$$
>

### 2.1.8　波動関数が満たすべき条件

$\Psi(\vec r,t)$ は、至るところで一価・有限・連続であるべきである。これは Schrödinger 方程式から来る要請である。

1. **一価性**：波動関数は力学変数について一価である。力学変数とは Schrödinger 方程式の中で微分される変数のことで、例えば $\vec r$ である。
2. 波動関数の統計的解釈だけから出発すれば、三次元空間のいくつかの孤立点で発散する（スパイク状の）ことは排除されない。しかし通常、そのような発散を引き起こす Schrödinger 方程式のポテンシャルは非常に特異なので、普通は考えない。
3. **連続性**：Schrödinger 方程式は二階の微分方程式なので、$\Psi(\vec r,t)$ とその一階導関数の連続性が要求される。実際には $\Rightarrow$ 一階導関数が跳びを持つこともある。

## 2.2　Schrödinger 方程式

### 2.2.1　Schrödinger 方程式の導入

\(1\) 性質：

- 線形関係を満たす $\longrightarrow$ 重ね合わせの原理；

- 粒子の内在的な属性（電荷・質量・スピン）とは関係してよいが、状態パラメータ（エネルギー・運動量・角運動量）は現れてはならない——方程式は粒子のとりうるあらゆる状態を与えるものだからである。

**de Broglie の関係：**$E,\vec p$ の粒子 $\Rightarrow$ $\Psi(\vec r,t)$ は単色平面波であり、

$$
\Psi(\vec r,t)\sim e^{i(\vec k\cdot\vec r-\omega t)}=e^{i(\vec p\cdot\vec r-Et)/\hbar} .
$$

すると

$$
i\hbar\frac{\partial\Psi}{\partial t}=E\Psi\quad\text{（}t\text{ で偏微分）},\qquad -i\hbar\nabla\Psi=\vec p\,\Psi\quad\text{（}\vec r\text{ で偏微分）}.
$$

しかしこれは基本方程式ではない：状態パラメータ $E$、$\vec p$ が現れているからである。

そこで $E=\dfrac{\vec p^{\,2}}{2m}$ を用いると、

$$
i\hbar\frac{\partial\Psi}{\partial t}=(-i\hbar\nabla)^2\frac{1}{2m}\Psi=-\frac{\hbar^2}{2m}\nabla^2\Psi .
$$

これは古典的な関係式に次の置き換えを施したものとみなせる

$$
E\to i\hbar\frac{\partial}{\partial t},\qquad \vec p\to-i\hbar\nabla,\qquad E=\frac{\vec p^{\,2}}{2m}\ \text{作用対象 }\Psi .
$$

さらに $\Psi(\vec r,t)$ は線形に重ね合わせられるので、平面波の線形結合

$$
\Psi(\vec r,t)=\sqrt{\frac{1}{(2\pi\hbar)^3}}\int_{\infty}\varphi(\vec p)\,e^{-i(Et-\vec p\cdot\vec r)/\hbar}\,d^3p
$$

もこの方程式を満たす。

これを外部ポテンシャル場 $V(\vec r)$ 中の運動へ拡張する：

$$
E\to i\hbar\frac{\partial}{\partial t},\qquad \vec p\to-i\hbar\nabla,\qquad E=\frac{\vec p^{\,2}}{2m}+V(\vec r)\ \text{作用対象 }\Psi .
$$

すると

> **【外部ポテンシャル中の一粒子の Schrödinger 方程式（1926）】**
> 
> $$i\hbar\frac{\partial\Psi}{\partial t}=\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big]\Psi$$
>

Schrödinger 方程式は量子力学の基本法則である：本質的には仮定あるいは公理であり、その正しさは実験によって検証される。

### 2.2.2　確率の保存則

確率密度 $\rho(\vec r,t)=\Psi^*(\vec r,t)\Psi(\vec r,t)$，

$$
\frac{\partial\rho}{\partial t}=\Psi^*\frac{\partial\Psi}{\partial t}+\frac{\partial\Psi^*}{\partial t}\Psi .
$$

Schrödinger 方程式より

$$
i\hbar\frac{\partial\Psi}{\partial t}=-\frac{\hbar^2}{2m}\nabla^2\Psi+V\Psi\quad\Rightarrow\quad\frac{\partial\Psi}{\partial t}=\frac{i\hbar}{2m}\nabla^2\Psi+\frac{1}{i\hbar}V\Psi,
$$

複素共役をとると（$V=V^*$）$\Rightarrow$

$$
\frac{\partial\Psi^*}{\partial t}=-\frac{i\hbar}{2m}\nabla^2\Psi^*-\frac{1}{i\hbar}V\Psi^* .
$$

$\dfrac{\partial\rho}{\partial t}=\Psi^*\dfrac{\partial\Psi}{\partial t}+\dfrac{\partial\Psi^*}{\partial t}\Psi$ に代入する：

$$
\begin{aligned}
\frac{\partial\rho}{\partial t}&=\frac{i\hbar}{2m}\Psi^*\nabla^2\Psi+\frac{1}{i\hbar}\Psi^*V\Psi-\frac{i\hbar}{2m}\Psi\nabla^2\Psi^*-\frac{1}{i\hbar}\Psi V\Psi^*\\
&=\frac{i\hbar}{2m}\big(\Psi^*\nabla^2\Psi-\Psi\nabla^2\Psi^*\big)
=\frac{i\hbar}{2m}\nabla\cdot\big(\Psi^*\nabla\Psi-\Psi\nabla\Psi^*\big),
\end{aligned}
$$

$$
\begin{aligned}
\nabla\cdot(\Psi^*\nabla\Psi-\Psi\nabla\Psi^*)&=(\nabla\Psi^*)\cdot(\nabla\Psi)+\Psi^*(\nabla\cdot\nabla\Psi)-(\nabla\Psi)\cdot(\nabla\Psi^*)-\Psi(\nabla\cdot\nabla\Psi^*)\\
&=\Psi^*\nabla^2\Psi-\Psi\nabla^2\Psi^* .
\end{aligned}
$$

次のようにおく

> **【確率の保存】**
> 
> $$\vec J=-\frac{i\hbar}{2m}\big(\Psi^*\nabla\Psi-\Psi\nabla\Psi^*\big),\qquad \frac{\partial\rho}{\partial t}+\nabla\cdot\vec J=0 .$$
>

このとき $\vec J$ は**確率流密度**（probability current density）である：

$$
\int_V\frac{\partial\rho}{\partial t}d^3r=-\int_V(\nabla\cdot\vec J)\,d^3r=-\oint_S\vec J\cdot d\vec S .
$$

$\varphi$ がスカラー場、$\vec F$ がベクトル場ならば、$\nabla\cdot(\varphi\vec F)=\varphi\nabla\cdot\vec F+\vec F\cdot\nabla\varphi$。

*証明.* $\varphi\vec F=(\varphi F_x,\varphi F_y,\varphi F_z)$，

$$
\begin{aligned}
\nabla\cdot(\varphi\vec F)&=\frac{\partial}{\partial x}(\varphi F_x)+\frac{\partial}{\partial y}(\varphi F_y)+\frac{\partial}{\partial z}(\varphi F_z)
=\varphi\Big(\frac{\partial F_x}{\partial x}+\frac{\partial F_y}{\partial y}+\frac{\partial F_z}{\partial z}\Big)
+\frac{\partial\varphi}{\partial x}F_x+\frac{\partial\varphi}{\partial y}F_y+\frac{\partial\varphi}{\partial z}F_z\\
&=\varphi\nabla\cdot\vec F+\vec F\cdot\nabla\varphi .
\end{aligned}
$$

$\square$

**場の理論（ベクトル解析）の初歩**

$$
\nabla\times(\varphi\vec F)=\varphi\nabla\times\vec F+\nabla\varphi\times\vec F,\qquad
   \nabla\cdot(\vec F_1\times\vec F_2)=(\nabla\times\vec F_1)\cdot\vec F_2-(\nabla\times\vec F_2)\cdot\vec F_1 .
$$

*証明.*

$$
\begin{aligned}
\nabla\times(\varphi\vec F)&=\begin{vmatrix}\vec i&\partial_x&\varphi F_x\\ \vec j&\partial_y&\varphi F_y\\ \vec k&\partial_z&\varphi F_z\end{vmatrix}\\
&=\Big(\frac{\partial}{\partial y}(\varphi F_z)-\frac{\partial}{\partial z}(\varphi F_y),\ \frac{\partial}{\partial z}(\varphi F_x)-\frac{\partial}{\partial x}(\varphi F_z),\ \frac{\partial}{\partial x}(\varphi F_y)-\frac{\partial}{\partial y}(\varphi F_x)\Big),
\end{aligned}
$$

$$
\frac{\partial}{\partial y}(\varphi F_z)-\frac{\partial}{\partial z}(\varphi F_y)=\Big(\frac{\partial\varphi}{\partial y}F_z-\frac{\partial\varphi}{\partial z}F_y\Big)+\varphi\Big(\frac{\partial F_z}{\partial y}-\frac{\partial F_y}{\partial z}\Big)
=(\nabla\varphi\times\vec F)_x+\varphi(\nabla\times\vec F)_x ,
$$

これより容易に $\nabla\times(\varphi\vec F)=\nabla\varphi\times\vec F+\varphi(\nabla\times\vec F)$ が得られる。 $\square$

上では回転の $x$ 成分だけを書いたが、他の成分も同様である。

Schrödinger 方程式は全空間での確率の保存を保証する $\Rightarrow$ 粒子数の保存。

de Broglie 波を例にとる，$\Psi=Ae^{-i(Et-\vec p\cdot\vec r)/\hbar}$：

$$
\vec J=-\frac{i\hbar}{2m}\big(\Psi^*\nabla\Psi-\Psi\nabla\Psi^*\big)
=-\frac{i\hbar}{2m}\Big(|A|^2\frac{i\vec p}{\hbar}+|A|^2\frac{i\vec p}{\hbar}\Big)
=|A|^2\frac{\vec p}{m}=|\Psi|^2\frac{\vec p}{m}=\rho\vec v,
$$

古典的な流れの密度とまったく同様である。$\hat{\vec p}=-i\hbar\nabla$ なので、

$$
\vec J=\frac{1}{2m}\big(\psi^*\hat{\vec p}\psi-\psi\hat{\vec p}\psi^*\big) .
$$

### 2.2.3　初期値問題

Schrödinger 方程式は $t$ について一階の微分方程式である。自由粒子を例にとる：

$$
\Psi(\vec r,t)=\sqrt{\frac{1}{(2\pi\hbar)^3}}\int_{\infty}\varphi(\vec p)\,e^{-i(Et-\vec p\cdot\vec r)/\hbar}\,d^3p .
$$

初期値：

$$
\Psi(\vec r,0)=\sqrt{\frac{1}{(2\pi\hbar)^3}}\int_{\infty}\varphi(\vec p)\,e^{i\vec p\cdot\vec r/\hbar}\,d^3p ,
$$

逆変換：

$$
\varphi(\vec p)=\sqrt{\frac{1}{(2\pi\hbar)^3}}\int_{\infty}\Psi(\vec r,0)\,e^{-i\vec p\cdot\vec r/\hbar}\,d^3r .
$$

したがって $\varphi(\vec p)$ は初期状態 $\Psi(\vec r,0)$ によって完全に決まる（自由粒子なので $\varphi(\vec p)$ は時間変化しない）：

$$
\begin{aligned}
\Psi(\vec r,t)&=\sqrt{\frac{1}{(2\pi\hbar)^3}}\int_{\infty}\varphi(\vec p)\,e^{-i(Et-\vec p\cdot\vec r)/\hbar}\,d^3p\\
&=\frac{1}{(2\pi\hbar)^3}\iint_{\infty}\Psi(\vec r\,{}',0)\,e^{-i[Et-\vec p\cdot(\vec r-\vec r\,{}')]/\hbar}\,d^3r'\,d^3p .
\end{aligned}
$$

$d^3r'\,d^3p$ について積分すると、結果は … の関数となる。

初期時刻を $t'$ に一般化すると、$0\to t'$，$t\to t-t'$：

$$
\Psi(\vec r,t)=\frac{1}{(2\pi\hbar)^3}\iint_{\infty}\Psi(\vec r\,{}',t')\,e^{-i[E(t-t')-\vec p\cdot(\vec r-\vec r\,{}')]/\hbar}\,d^3r'\,d^3p ,
$$

これは $\Psi(\vec r,t)=\int d^3r'\,G(\vec r,t;\vec r\,{}',t')\Psi(\vec r\,{}',t')$ と書ける。ここで

$$
G(\vec r,t;\vec r\,{}',t')=\frac{1}{(2\pi\hbar)^3}\int_{\infty}e^{-i[E(t-t')-\vec p\cdot(\vec r-\vec r\,{}')]/\hbar}\,d^3p
=\Big(-i\frac{m}{2\pi\hbar(t-t')}\Big)^{3/2}\exp\Big[i\frac{m}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}\Big] .
$$

その中の積分：

$$
\begin{aligned}
&\int_{\infty}e^{-i\big[\frac{\vec p^{\,2}}{2m}(t-t')-\vec p\cdot(\vec r-\vec r\,{}')\big]/\hbar}\,d^3p\\
&=\int_{\infty}e^{-\frac{i}{2m\hbar}(t-t')\Big(\vec p^{\,2}-2\vec p\cdot\frac{m(\vec r-\vec r\,{}')}{t-t'}+m^2\frac{(\vec r-\vec r\,{}')^2}{(t-t')^2}\Big)}\,
  e^{\frac{i}{2}\frac{m}{\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}}\,d^3p\\
&=\Big[\int_{\infty}e^{-\Big[\big(i\frac{t-t'}{2m\hbar}\big)^{1/2}\big(\vec p-m\frac{\vec r-\vec r\,{}'}{t-t'}\big)\Big]^2}d^3p\,\Big(i\frac{t-t'}{2m\hbar}\Big)^{3/2}\Big]
  \frac{e^{\frac{im}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}}}{\big(i\frac{t-t'}{2m\hbar}\big)^{3/2}}\\
&=\pi^{3/2}\frac{e^{\frac{im}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}}}{\big(i\frac{t-t'}{2m\hbar}\big)^{3/2}}
=\frac{1}{\big(i\frac{t-t'}{2\pi m\hbar}\big)^{3/2}}\exp\Big[i\frac{m}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}\Big] .
\end{aligned}
$$

よって

$$
\begin{aligned}
G(\vec r,t;\vec r\,{}',t')&=\frac{1}{(2\pi\hbar)^3}\cdot\frac{1}{\big(i\frac{t-t'}{2\pi m\hbar}\big)^{3/2}}\exp\Big[i\frac{m}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}\Big]
=\Big(\frac{m}{i\,2\pi\hbar(t-t')}\Big)^{3/2}\exp\Big[i\frac{m}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}\Big]\\
&=\Big(-i\frac{m}{2\pi\hbar(t-t')}\Big)^{3/2}\exp\Big[i\frac{m}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}\Big] .
\end{aligned}
$$

最終結果は上と一致する。

<strong>物理的意味：</strong>初期時刻 $t'$ に点 $\vec r_0\,{}'$ にいる粒子については、$\Psi(\vec r\,{}',t')=\delta(\vec r\,{}'-\vec r_0\,{}')$，

$$
\begin{aligned}
\Psi(\vec r,t)&=\int d^3r'\,G(\vec r,t;\vec r\,{}',t')\,\Psi(\vec r\,{}',t')
=\int d^3r'\,G(\vec r,t;\vec r\,{}',t')\,\delta(\vec r\,{}'-\vec r_0\,{}')
=G(\vec r,t;\vec r_0\,{}',t') .
\end{aligned}
$$

したがってこの粒子にとって、$G(\vec r,t;\vec r_0\,{}',t')$ は位置 $\vec r$、時刻 $t$ にその粒子を見いだす確率振幅である：粒子は $(\vec r_0\,{}',t')$ から $(\vec r,t)$ へ伝播したのである。

それでは初期分布が $\Psi(\vec r\,{}',t')$ である粒子について、位置 $\vec r$、時刻 $t$ にその粒子を見いだす確率振幅は、空間の各点から $\vec r,t$ へ伝わってきた波を重ね合わせたものになる：

> **【伝播関数（プロパゲーター）】**
> 
> $$\Psi(\vec r,t)=\int_{\infty}d^3r'\,G(\vec r,t;\vec r\,{}',t')\,\Psi(\vec r\,{}',t')$$
>
> （波動のホイヘンスの原理；数学的には、伝播関数を Green 関数と呼ぶ）場の量子論で Important！
>

上式の積分は初期時刻 $t'$ における分布についてのみ行う。

実際、単独の $G$ は自由粒子（質点）（位置の確定した平面物質波）の波動方程式であり、自由粒子の Schrödinger 方程式を満たす。

### 2.2.4　定常状態の Schrödinger 方程式、エネルギー固有値方程式

$V(\vec r)$ が $t$ によらないならば、Schrödinger 方程式は変数分離法で特解を求めることができる。すなわち $\Psi(\vec r,t)=f(t)\psi(\vec r)$ とおく。すると

$$
i\hbar\frac{\partial}{\partial t}\Psi=\Big(-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big)\Psi ,
$$

よって

$$
i\hbar\frac{df}{dt}\psi(\vec r)=-\frac{\hbar^2}{2m}f(t)\nabla^2\psi(\vec r)+V(\vec r)f(t)\psi(\vec r),
$$

よって

$$
i\hbar\frac{df/dt}{f(t)}\psi(\vec r)=-\frac{\hbar^2}{2m}\nabla^2\psi(\vec r)+V(\vec r)\psi(\vec r) .
$$

右辺は $t$ によらないので、

$$
i\hbar\frac{df/dt}{f(t)}=\text{定数}=E
$$

$\Rightarrow$ この定数とエネルギー $E$ に同じ文字を使うのには意味がある。すなわち

$$
E\psi=\Big(-\frac{\hbar^2}{2m}\nabla^2+V\Big)\psi,\qquad \frac{df}{f}=-i\frac{E}{\hbar}dt\ \Rightarrow\ f\sim e^{-iEt/\hbar}
$$

（思い出そう：$\psi(\vec r,t)$ に $e^{i\delta}$ を掛けても同じ確率分布を表す）。書き直すと

$$
E\psi_E=\Big(-\frac{\hbar^2}{2m}\nabla^2+V\Big)\psi_E,\qquad \psi_E\text{ の添字は }\psi_E\text{ が属する固有値 }E,
$$

よって

$$
\Psi(\vec r,t)=e^{-iEt/\hbar}\psi_E(\vec r)\qquad\text{（定常状態の波動関数）}.
$$

観察：$E\psi_E=\Big(-\dfrac{\hbar^2}{2m}\nabla^2+V\Big)\psi_E$ の中の演算子は、古典的な意味では $\dfrac{\hat{\vec p}^{\,2}}{2m}+\hat V$ である。Hamilton 演算子を導入する

$$
\hat H=\frac{\hat{\vec p}^{\,2}}{2m}+\hat V=\hat T+\hat V ,
$$

すると $\hat H$（演算子）$\psi_E=E$（定数）$\psi_E$ （固有値・固有ベクトルとの類比）。

> **【エネルギー固有値方程式】**
> 
> $$\hat H\psi_E=E\psi_E$$
>
> これは $\hat H$ の**固有値方程式**（eigen-equation）であり、$E$ は**固有値**（eigenvalue）、$\psi_E$ は固有値 $E$ に属する**固有関数**（eigenfunction）である。 $\hat H\psi_E=E\psi_E$ を**エネルギー固有値方程式**と呼ぶ。
>

定常状態、すなわち $\Psi(\vec r,t)=e^{-iEt/\hbar}\psi_E(\vec r)$ のとき、物理的性質は時間とともに変化しない。

時間を含まない Schrödinger 方程式が、すなわち**エネルギー固有値方程式**である。

### 2.2.5　非定常状態、Schrödinger 方程式の一般解

（$V(\vec r)$ が時間によらないことを要求する）定常状態の波動関数 $\Psi(\vec r,t)=\psi_E(\vec r)e^{-iEt/\hbar}$ は特解である。

線形性 $\Rightarrow$ $\Psi(\vec r,t)=\sum_Ec_E\psi_E(\vec r)e^{-iEt/\hbar}$ もまた Schrödinger 方程式の解である。この解

$$
\Psi(\vec r,t)=\sum_Ec_E\psi_E(\vec r)e^{-iEt/\hbar}
$$

は**非定常状態**（nonstationary state）である。$c_E$ は $\Psi(\vec r,t)=\sum_Ec_E\psi_E(\vec r)e^{-iEt/\hbar}$ から見ると、$\psi_E(\vec r)$ の重み因子である。

**$c_E$ の物理的意味を考える**

$$
\bar E=\int_{\infty}\Psi^*\hat H\Psi\,d^3r,\qquad \Psi(\vec r,t)=\sum_Ec_E\psi_E(\vec r)e^{-iEt/\hbar} .
$$

$E$ が異なれば $\psi_E$ は直交する（$\hat H$ には何らかの対称行列的な性質があるのだろう）。すると

$$
\begin{aligned}
\bar E&=\sum_{E,E'}c_{E'}^*c_E\int d^3r\,\psi_{E'}^*(\vec r,t)\,\hat H\,\psi_E(\vec r,t)
=\sum_{E,E'}c_{E'}^*c_E\int d^3r\,\psi_{E'}^*(\vec r,t)\,E\,\psi_E(\vec r,t)\\
&=\sum_{E,E'}c_{E'}^*c_E\,E\,\delta_{EE'}=\sum_E|c_E|^2E .
\end{aligned}
$$

ゆえに $|c_E|^2$ は粒子のエネルギーを測って $E$ を得る確率であり、この確率は時間とともに変化しない！

したがって、まず定常解を求める $\Rightarrow$ 線形結合 $\Rightarrow$ 非定常解。

### 2.2.6　一般の系の Schrödinger 方程式

古典力学の正準形式（ハミルトン形式）では、系の物理的特徴はその Hamilton 関数によって完全に記述され、系の力学的過程もそれによって完全に決まる。

量子力学でも同様である：Hamilton 演算子 $\hat H$。系の時間依存 Schrödinger 方程式 $\Rightarrow$

$$
i\hbar\frac{\partial\Psi}{\partial t}=\hat H\Psi .
$$

$\hat H$ が時間をあらわに含まなければ、変数分離した定常解 $\Psi=e^{-iEt/\hbar}\psi$，$\hat H\psi=E\psi$ が存在する。

**多粒子系**

$$
\hat H=\sum_{i=1}^N(\hat T_i+U_i)+V=\sum_{i=1}^N\Big[-\frac{\hbar^2}{2m_i}\nabla_i^2+U_i(\vec r_i)\Big]+V(\vec r_1,\cdots,\vec r_N),
$$

$\hat T_i$：運動エネルギー；$U_i$：ポテンシャルエネルギー；$V$：相互作用エネルギー；$\nabla_i^2$：第 $i$ 粒子の座標についての Laplace 演算子。

### 2.2.7　量子力学の表示

量子状態の記述 $\Rightarrow$ 波動関数 $\Psi(\vec r,t)$ $\overset{\text{F-T}}{\underset{\text{Inv. F-T}}{\rightleftharpoons}}$ $\Phi(\vec p,t)$：

$$
\Phi(\vec p,t)=\int_{\infty}\Psi(\vec r,t)\,\frac{1}{(2\pi\hbar)^{3/2}}e^{-i\vec p\cdot\vec r/\hbar}\,d^3r,\qquad
   \text{}\frac{1}{(2\pi\hbar)^{3/2}}e^{-i\vec p\cdot\vec r/\hbar}\text{：運動量固有関数}.
$$

$\Psi(\vec r,t)$ と $\Phi(\vec p,t)$ は、粒子の状態を記述する資格を同等にもつ：

- $\Psi(\vec r,t)$ による記述 $\Rightarrow$ 量子力学の「**座標表示**（coordinate representation）」；

- $\Phi(\vec p,t)$ による記述 $\Rightarrow$ 量子力学の「**運動量表示**（momentum representation）」。

非定常状態 $\Psi(\vec r,t)=\sum_Ec_E\psi_E(\vec r)e^{-iEt/\hbar}$ において、$\{\psi_E\}$ がすべて解けているならば、状態を表す役割は $\{c_E\}$ が担う。これを「**エネルギー表示**（energy representation）」と呼び、 $c_E$ は「エネルギー表示」における波動関数である。$\{c_E\}$ は状態ベクトルとも呼ばれる。

### 2.2.8　量子状態の重ね合わせ、測定と波動関数の収縮

波の重ね合わせ $\Rightarrow$ 量子状態の重ね合わせ。

$\psi(\vec r)$ が記述する量子状態 $=$ 確定した運動量 $\vec p$ をもつ平面波の重ね合わせ。$\psi(\vec r)$ という波束で記述される粒子の運動量を測定すると、さまざまな結果 $\vec p_1,\vec p_2,\dots$ がありうる。 これをどう理解するか？**量子状態の重ね合わせ**として理解するのである。

力学量 $A$ の測定について：$\psi_i$ は $A$ の固有状態、$a_i$ は $A$ の固有値であり、$a_i$ が測定結果となる。

$$
\psi=c_1\psi_1+c_2\psi_2:\quad \text{測定値は }a_1,a_2;\ c_1,c_2\text{ は重みを表す}.
$$

定常状態と非定常状態をあらためて理解する：$\psi=\psi_E$（固有関数）ならば、測定結果はただ一つの $E$ なので定常状態である；$\psi=\sum_Ec_E\psi_E$ の非定常状態はその逆である。

さらに測定結果が $E$ であったとき、波動関数は対応するエネルギー固有状態 $\psi_E$ になっているはずである。von Neumann（フォン・ノイマン）の見方にしたがい、量子力学ではこれを**量子状態の収縮**（collapse of quantum state）と呼ぶ。

測定しないとき、粒子の状態は Schrödinger 方程式が示す法則にしたがって時間発展する；しかし測定の場合は、測定装置（巨視的物体）が介入し、被測定物体との間に非常に複雑な相互作用が生じる。

## Chapter 3　一次元ポテンシャル中の粒子

### 3.1　一次元運動の問題の一般的な分析

一次元の定常 Schrödinger 方程式：

$$
\frac{d^2\psi}{dx^2}+\frac{2m}{\hbar^2}\big(E-V(x)\big)\psi=0 .
$$

$E>V$：**古典的許容領域**（classically allowed region）；$E< V$：**古典的禁止領域**（classically forbidden region）。

$$
\frac{1}{\psi}\frac{d^2\psi}{dx^2}=-\frac{2m}{\hbar^2}\big(E-V(x)\big) .
$$

- $E>V$，古典的に許容：このとき $\psi$ と $\psi''$ は逆符号（曲線は $x$ 軸の方へ曲がる）；

- $E< V$，古典的に禁止：$\psi$ と $\psi''$ は同符号（曲線は $x$ 軸から離れるように曲がる）。

![図 2](/posts/quantum-mechanics-note-1/fig_2.png)

*図中の表記：与 = と、反号 = 逆符号、同号 = 同符号*

> **【Wronski の定理（ロンスキーの定理）】**
>
> $V(x)$ が $x\in(-\infty,\infty)$ で特異点をもたず、$\psi_1$、$\psi_2$ がともにエネルギー $E$ に属する固有関数ならば、
> 
> $$\Delta\equiv\begin{vmatrix}\psi_1&\psi_2\\ \psi_1'&\psi_2'\end{vmatrix}=\psi_1\psi_2'-\psi_1'\psi_2=\text{定数},\qquad \psi'=\frac{d\psi}{dx}.$$
>

同じ固有値に属する異なる固有状態 $\to$ 線形従属か、線形独立か。

*証明.*

$$
\psi_1''+\frac{2m}{\hbar^2}(E-V)\psi_1=0,\qquad \psi_2''+\frac{2m}{\hbar^2}(E-V)\psi_2=0,
$$

すると

$$
\frac{\psi_1''}{\psi_2''}=\frac{\psi_1}{\psi_2},\qquad \psi_2''\psi_1-\psi_2\psi_1''=0,\qquad (\psi_1\psi_2'-\psi_1'\psi_2)'=0 .
$$

$\square$

ここで $\Delta\equiv\begin{vmatrix}\psi_1&\psi_2\\ \psi_1'&\psi_2'\end{vmatrix}$ を **Wronski 行列式**（Wronskian）と呼ぶ：$\Delta=0$ のとき $\psi_1$ と $\psi_2$ は線形従属；$\Delta\neq0$ のとき $\psi_1$ と $\psi_2$ は線形独立である。

**束縛状態と非束縛状態**

**定義**：$\psi(x)\xrightarrow{|x|\to\infty}0$ ならば、粒子が無限遠に見いだされる確率は $0$ であり、これを**束縛状態**（bound state）という；そうでなければ**非束縛状態**（unbound state）、あるいは**散乱状態**（scattering state）という。

**判定法**：$V(x)$ が $x\to\pm\infty$ で確定した極限（$\mathbb R\cup\{\pm\infty\}$ でもよい）をもつならば、

- $E< V(+\infty)$ かつ $E< V(-\infty)$ ならば、束縛状態；

- $E>V(+\infty)$ または $E>V(-\infty)$ ならば、非束縛状態。

**一次元束縛状態の一般的性質**

\(1\) **共役定理**：$\psi(x)$ が定常 Schrödinger 方程式の解ならば、$\psi^*(x)$ もその方程式の解である（しかもエネルギーは同じ）。 ここでは $V(x)$ を実関数、$V^*(x)=V(x)$ と仮定しており、$\big(-\frac{\hbar^2}{2m}\nabla^2+V\big)\psi=E\psi$ の複素共役をとればよい。

\(2\) **反転定理**：$V(x)=V(-x)$ で、$\psi(x)$ がこの方程式の解ならば、$\psi(-x)$ もこの方程式の解である：

$$
-\frac{\hbar^2}{2m}\frac{d^2\psi(-x)}{dx^2}+V(x)\psi(-x)=\Big(-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}+V(x)\Big)\psi(-x)=E\psi(-x) .
$$

**縮退と縮退度**

定義：与えられたエネルギー $E$ に対して線形独立な波動関数が一つしか存在しないならば、その準位は**非縮退**（non-degenerate）であるといい、そうでなければ**縮退**（degenerate）しているという。 線形独立な波動関数の個数をその**縮退度**（degeneracy）と呼ぶ；非縮退ならば 1 である。

**パリティ**

定義：$\psi(-x)=\psi(x)$ または $-\psi(x)$ ならば、$\psi(x)$ は正または負の**パリティ**（parity）をもつ。多次元空間では $\psi(-\vec r)=\pm\psi(\vec r)$ に一般化される。

**一次元束縛状態の定理**

> **【非縮退定理】**
>
> **一次元の束縛状態**は必ず非縮退である。（「一次元」と「束縛状態」のどちらが欠けても成り立たない。）

*証明.* $\psi_1(x)$、$\psi_2(x)$ が束縛状態で、エネルギーが同じであるとすると、

$$
\Delta\equiv\begin{vmatrix}\psi_1&\psi_2\\ \psi_1'&\psi_2'\end{vmatrix}=\text{Const}=c .
$$

$x\to\infty$ とすると $\psi(x)\to0$ なので、$\Delta(x\to\infty)=c=0$，よって $\psi_1$、$\psi_2$ は線形従属である。 $\square$

波動関数は複素関数なので、次のように書ける

$$
\psi(x)=\rho(x)e^{i\theta(x)},\qquad \rho(x)\text{：絶対値関数},\quad \theta(x)\text{：位相関数}.
$$

> **【定理】**
>
> 一次元束縛状態の $\theta(x)$ は必ず定数である。

共役定理と非縮退定理より：

$$
\psi(x)=A\psi^*(x),\qquad e^{i\theta(x)}=Ae^{-i\theta(x)},\qquad \text{よって }e^{i2\theta(x)}=A=\text{定数}.
$$

**系**：一次元束縛状態の波動関数は実関数にとることができ、$\theta=$ 定数は $0$ にとれる。

**注意**：非束縛状態（散乱状態）の波動関数は境界条件によって決まり、通常は実の波動関数にはならない。

> **【パリティ定理】**
>
> $V(x)=V(-x)$ ならば、一次元束縛状態の波動関数は必ず確定したパリティをもつ。すなわち $\psi(-x)=\pm\psi(x)$。

**束縛状態**

![図 3](/posts/quantum-mechanics-note-1/fig_3.png)

*図中の表記：右侧由 = 右側は、和 = と、此点的边界条件决定 = この点の境界条件によって決まる、只有特殊的 = 特別な、能实现， = のみが実現でき、且物理上允许 = かつ物理的に許される*

数学的には、厳密な理論（Sturm–Liouville 理論）によって離散固有値の存在が証明されている。

## 3.2　井戸型ポテンシャル

### 3.2.1　一次元の無限に深い井戸型ポテンシャル

$$
V(x)=\begin{cases}0, & -a< x< a\\ +\infty, & |x|>a\end{cases}
$$

井戸の外では $V=+\infty$ なので、必ず $\psi(x)\equiv0$（$|x|>a$）。井戸の中では

$$
\frac{d^2\psi}{dx^2}+\frac{2mE}{\hbar^2}\psi(x)=0,\qquad \text{よって}\quad \frac{d^2\psi}{dx^2}+k^2\psi(x)=0,\quad k=\frac{\sqrt{2mE}}{\hbar},
$$

$$
\psi(x)=A\cos kx+B\sin kx\qquad(-a< x< a),
$$

$x=\pm a$ で両側を接続する必要がある。ポテンシャル関数が $|+\infty|$ の跳びをもつ点では、$\psi(x)$ の連続性だけを保証すればよく、$\psi'(x)$ を連続にする必要はない（跳びが有限ならば $\psi$、$\psi'$ はともに連続）。すると

$$
\psi(\pm a)=A\cos ka\pm B\sin ka=0 .
$$

1.  $B=0$，$\cos ka=0$，$A\neq0$：

$$
k=\frac{(n+\frac12)\pi}{a}=\frac{\sqrt{2mE}}{\hbar},\quad\text{よって}\quad E=\frac{\hbar^2\pi^2}{2ma^2}\Big(n+\frac12\Big)^2,
$$

$$
\text{よって}\quad \psi(x)=A\cos\Big(n+\frac12\Big)\frac{\pi}{a}x\quad\text{（偶パリティ状態）};
$$

2.  $A=0$，$\sin ka=0$，$B\neq0$：

$$
k=\frac{n\pi}{a},\quad E=\frac{\hbar^2\pi^2}{2ma^2}n^2,\quad\text{よって}\quad \psi(x)=B\sin\frac{n\pi x}{a}\quad\text{（奇パリティ状態）}.
$$

まとめて書くと：

$$
k_n=\frac{n\pi}{2a},\qquad E_n=\frac{\hbar^2\pi^2}{8ma^2}n^2,\qquad \text{よって}\quad \psi_n(x)=A_n'\sin\frac{n\pi}{2a}(x+a),
$$

$A_n'$ は規格化定数である。規格化条件は

$$
\begin{aligned}
\int_{-a}^{a}|\psi_n(x)|^2dx&=A_n'^2\int_{-a}^{a}\sin^2\frac{n\pi}{2a}(x+a)\,dx=\frac12A_n'^2\int_{-a}^{a}\Big[1-\cos\frac{n\pi}{a}(x+a)\Big]dx\\
&=\frac12A_n'^2\Big[2a-\frac{a}{n\pi}\int_0^{2n\pi}\cos\Big(\frac{n\pi}{a}x'\Big)\,d\Big(\frac{n\pi}{a}x'\Big)\Big]=A_n'^2a=1,
\end{aligned}
$$

$$
A_n'=\frac{1}{\sqrt a},\qquad\text{よって}\quad \psi_n(x)=\frac{1}{\sqrt a}\sin\frac{n\pi}{2a}(x+a) .
$$

**議論：**

1.  量子化条件 $k=n\pi/2a$ において、$\hbar k=\sqrt{2mE}=p$ は粒子の運動量であり、

$$
2Lp=nh,\qquad L\text{ はポテンシャルの幅}.
$$

位相空間 $(x,p)$ で表すと：各量子状態は位相空間の中で $h$ だけの体積を占める（統計物理で重要な役割を果たす）。

![図 4](/posts/quantum-mechanics-note-1/fig_4.png)

2.  エネルギーの量子化：$E_n\propto n^2$，基底エネルギー $E_1=\dfrac{\hbar^2\pi^2}{2mL^2}$ は「**零点エネルギー**（zero-point energy）」と呼ばれる。ゼロでない零点エネルギーは不確定性関係に由来する：静止して動かない粒子は存在しない。

3.  波動関数は定在波である。

4.  状態のパリティは偶・奇が交互に現れ、基底状態は偶パリティである。

5.  波動関数の節の数は $n-1$ である。

井戸の区間を $0\sim L$ にとることもできるが、そうするとパリティの特徴が失われる：$V(x)\neq V(-x)$。

### 3.2.2　対称な有限の深さの井戸型ポテンシャル

$$
V(x)=\begin{cases}0, & |x|< a\\ V_0, & |x|>a\end{cases}
$$

![図 5](/posts/quantum-mechanics-note-1/fig_5.png)

束縛状態 $0< E< V_0$ について：

$$
\frac{d^2\psi}{dx^2}+\frac{2m(E-V)}{\hbar^2}\psi=0 ,
$$

よって方程式は

$$
\text{(1)}\ |x|< a:\quad \frac{d^2\psi}{dx^2}+k^2\psi=0,\quad k=\frac{\sqrt{2mE}}{\hbar};
$$

$$
\text{(2)}\ |x|>a:\quad \frac{d^2\psi}{dx^2}-\beta^2\psi=0,\quad \beta=\frac{\sqrt{2m(V_0-E)}}{\hbar} .
$$

(2) の一般解は $\psi(x)=Ce^{\beta x}+De^{-\beta x}$：

- $x<-a$ では、$x\to-\infty$ で $e^{-\beta x}\to+\infty$ となるので捨てる：$D=0$；

- $x>a$ では、$x\to+\infty$ で $e^{\beta x}\to+\infty$ となるので捨てる：$C'=0$。

よって

$$
\psi(x)=\begin{cases}Ce^{\beta x}, & x<-a\\ A\cos kx+B\sin kx, & |x|< a\\ De^{-\beta x}, & x>a\end{cases}
$$

このとき跳びは有限 $\Rightarrow$ $\pm a$ で $\psi$、$\psi'$ は連続。パリティ定理により、すべての状態は確定したパリティをもつ。

**(1) 偶パリティ解**：$\psi(-x)=\psi(x)$，よって $B=0$，$C=D$。$x=a$ で $\psi$、$\psi'$ が連続、あるいは $(\ln\psi(x))'=\dfrac{\psi'(x)}{\psi(x)}$ が連続となるようにする：

$$
(\ln A\cos kx)'\Big|_{x=a^-}=\big(\ln(Ce^{-\beta x})\big)'\Big|_{x=a^+},
$$

よって $-k\tan ka=-\beta$，すなわち

$$
k\tan ka=\beta,\qquad k=\frac{\sqrt{2mE}}{\hbar},\quad \beta=\frac{\sqrt{2m(V_0-E)}}{\hbar} .
$$

これは $E$ を含む超越方程式であり、ここから $E$ を解くことができる。

**(2) 奇パリティ解**：$A=0$，$C=-D$ とすると、$k\cot ka=-\beta$ を得る。

**図式解法**：$\xi=ka$，$\eta=\beta a$（$\xi,\eta$ は無次元）とおくと、$\xi,\eta$ は次を満たす

$$
\eta=\xi\tan\xi\ \ \text{（偶パリティ）}\quad\text{または}\quad \eta=-\xi\cot\xi\ \ \text{（奇パリティ）},\qquad \eta^2+\xi^2=k^2a^2+\beta^2a^2=\frac{2mV_0a^2}{\hbar^2} .
$$

$\{\eta=\xi\tan\xi,\ \eta=-\xi\cot\xi\}$ と $\{\eta^2+\xi^2=2mV_0a^2/\hbar^2\}$ の交点 $\xi_1,\xi_2,\xi_3$ を求めれば、

$$
E_n=\frac{\hbar^2}{2m}k_n^2=\frac{\hbar^2}{2ma^2}\xi_n^2 .
$$

![図 6](/posts/quantum-mechanics-note-1/fig_6.png)

**議論：**

1.  準位のパリティは偶・奇が交互に現れ、最低準位は偶パリティである。

2.  $0<\xi_1<\frac{\pi}{2}<\xi_2<\pi<\cdots$ なので、各準位は無限に深い井戸の対応する準位より少し低い。$V_0\to\infty$：交点 $\to$ 漸近線，$\xi_n\to\frac{n\pi}{2}$，無限に深い井戸に近づく。

3.  $V_0$ がどれほど小さくても、$a$ がどれほど小さくても、少なくとも一つの束縛状態が存在する。（……へ一般化できる。一次元運動にのみ適用される）

4.  与えられた井戸の中で、準位の個数は $\geqslant\sqrt{8mV_0a^2/\hbar^2\pi^2}$ であり、この値に最も近い整数である。

5.  基底状態の波動関数は節をもたない；準位が $+1$ 上がるごとに、節も $+1$ 増える。

---

## Part 2. デルタ関数ポテンシャル、量子トンネル効果

😳「自宅警備員大学」での生活が始まった。オタクはオタクのまま、罪悪感に支配されて無理やり量子力学の勉強を続けている。少し学んでは大半を忘れ、今回は復習と煩雑な計算もいくらか含まれている🤢。同時に、一次元の場合のシュレーディンガー方程式の解法と、いくつかの特殊なポテンシャル分布のもとでの量子的振る舞いを引き続き学んだ。級数で Hermite 方程式を解く方法も重要で、数理の基礎が盤石でない自分でもなんとか理解できた。。🤪ここに再び自分の勉強ノートを貼って記録とする😐 同時に、各位の大先輩方のご指導（という名のマウント）も歓迎する🤨

それから、読者の皆さんの「いいね」👍で、勉強が大嫌いな「華清」中退生をちょっと励ましてもらえるとうれしい😣

## 3.3　$\delta$ 関数ポテンシャル井戸

### 3.3.1　一般的性質

$\delta$ 関数は、パラメータを含む連続関数の極限とみなすことができる：

$$
\lim_{\alpha\to\infty}\frac{\alpha}{\sqrt\pi}e^{-\alpha^2x^2}=\delta(x) .
$$

同様の極限として次のようなものもある

$$
\lim_{k\to+\infty}\frac{\sin kx}{\pi x}=\delta(x),\qquad \lim_{k\to+\infty}\frac{\sin^2kx}{\pi kx^2}=\delta(x) .
$$

$$
\delta(x)=\frac{d\varepsilon(x)}{dx},\qquad \varepsilon(x)\text{ は単位階段関数}:\ \varepsilon(x)=\begin{cases}0, & x<0\\ 1, & x>0\end{cases}
$$

$$
\delta\big(f(x)\big)=\sum_i\frac{\delta(x-x_i)}{|f'(x_i)|},
$$

ここで $\{x_i\}$ は $f(x)=0$ の各単実根、$f'(x)$ は一階導関数である。

$$
\int_{\infty}f(x)\delta'(x-a)\,dx=-f'(a),\qquad \int_{\infty}f(x)\delta^{(n)}(x-a)\,dx=(-1)^nf^{(n)}(a),
$$

$$
\int_{-\infty}^{+\infty}e^{ikx}dx=\lim_{M\to+\infty}\int_{-M}^{M}e^{ikx}dx=2\lim_{M\to\infty}\frac{\sin kM}{k}=2\pi\delta(k) .
$$

最後の式では、上の $\sin kx/\pi x$ の極限を用いた。

### 3.3.2　一次元 $\delta$ 関数ポテンシャル井戸の束縛状態

$$
V(x)=-\gamma\delta(x),\qquad \gamma\text{：井戸の強さ}.
$$

$E$ のとる値は $E<0$。

![図 7](/posts/quantum-mechanics-note-1/fig_7.png)

$x=0$ で $V$ は無限大の跳びをもつので、$\psi'(0)$ は不連続である。定常 Schrödinger 方程式：

$$
\frac{d^2\psi}{dx^2}+\frac{2m}{\hbar^2}\big(E+\gamma\delta(x)\big)\psi=0 .
$$

(1) **境界条件**：$-\varepsilon< x<\varepsilon$（$\varepsilon\to0^+$）で積分すると、

$$
\begin{aligned}
&\lim_{\varepsilon\to0^+}\int_{-\varepsilon}^{\varepsilon}\Big(\frac{d^2\psi}{dx^2}+\frac{2m}{\hbar^2}\big(E+\gamma\delta(x)\big)\psi\Big)dx\\
&=\psi'(0^+)-\psi'(0^-)+\int_{-\varepsilon}^{\varepsilon}\frac{2m\gamma}{\hbar^2}\psi\,\delta(x)\,dx
=\psi'(0^+)-\psi'(0^-)+\frac{2m\gamma}{\hbar^2}\psi(0)=0 ,
\end{aligned}
$$

（$E\psi$ の項の積分は $\to0$。）すなわち

> **【$\delta$ ポテンシャル井戸での跳びの条件】**
> 
> $$\psi'(0^+)-\psi'(0^-)=-\frac{2m\gamma}{\hbar^2}\psi(0)$$
>

\(2\) **$x\neq0$ の領域**：

$$
\frac{d^2\psi}{dx^2}-\beta^2\psi=0,\qquad \beta=\frac{\sqrt{2m|E|}}{\hbar} .
$$

偶パリティ状態については

$$
\psi(x)=\begin{cases}Ce^{\beta x}, & x<0\\ Ce^{-\beta x}, & x>0\end{cases}
$$

![図 8](/posts/quantum-mechanics-note-1/fig_8.png)

境界条件 $\psi'(0^+)-\psi'(0^-)=-\dfrac{2m\gamma}{\hbar^2}\psi(0)$ に代入すると：

$$
-2C\beta=-\frac{2m\gamma}{\hbar^2}C\quad\Rightarrow\quad\beta=\frac{m\gamma}{\hbar^2} .
$$

したがってエネルギー固有値は

$$
E=-\frac{\hbar^2\beta^2}{2m}=-\frac{m\gamma^2}{2\hbar^2} .
$$

波動関数の規格化：

$$
\int_{-\infty}^{+\infty}|\psi|^2dx=2\int_0^{+\infty}|C|^2e^{-2\beta x}dx=\frac{|C|^2}{\beta}=1,\qquad\text{よって}\quad C=\sqrt\beta .
$$

$\delta$ ポテンシャルの特性長（$\delta$ ポテンシャルの影響範囲を表す）を導入する

$$
L=\frac{1}{\beta}=\frac{\hbar^2}{m\gamma},
$$

![図 9](/posts/quantum-mechanics-note-1/fig_9.png)

$$
V(x)=-\frac{\hbar^2}{mL}\delta(x) .
$$

Schrödinger 方程式は次のようになる

$$
\frac{d^2\psi}{dx^2}+\Big[\frac{2mE}{\hbar^2}+\frac{2}{L}\delta(x)\Big]\psi=0,
$$

波動関数は $\psi(x)=\dfrac{1}{\sqrt L}e^{-|x|/L}$，エネルギー固有値は $E=-\dfrac{\hbar^2}{2mL^2}$ である。

容易に示せるように、奇パリティ状態は $x=0$ での $\psi'(x)$ の跳びの条件を満たしえないので、偶パリティの束縛状態がただ一つ存在するだけである。

### 3.3.3　$\delta$ ポテンシャル井戸と井戸型ポテンシャルの関係

$\delta$ ポテンシャル井戸は井戸型ポテンシャルの極限とみなせる：

$$
V(x)=\begin{cases}-V_0\ (V_0>0), & |x|<\varepsilon\\ 0, & |x|>\varepsilon\end{cases}
$$

![図 10](/posts/quantum-mechanics-note-1/fig_10.png)

$\varepsilon\to0$，$V_0\to+\infty$，$2\varepsilon V_0\to\gamma$。すると

$$
\psi'(0^+)-\psi'(0^-)=-\frac{2m}{\hbar^2}(2\varepsilon V_0)\psi(0)=-\frac{2m\gamma}{\hbar^2}\psi(0),
$$

これはまさに $\delta$ ポテンシャル井戸が要求する波動関数の条件である。$\delta$ ポテンシャル井戸は短距離相互作用の一種の理想化された近似である。

### 3.3.4　矩形ポテンシャル障壁による反射と透過

$$
V(x)=\begin{cases}V_0, & 0< x< a\\ 0, & \text{otherwise}\end{cases}
$$

![図 11](/posts/quantum-mechanics-note-1/fig_11.png)

まず $E< V_0$ を考える。

\(1\) **障壁の外**（古典的許容領域）$x<0$ または $x>a$：エネルギー固有値方程式は

$$
\frac{d^2}{dx^2}\psi+\frac{2mE}{\hbar^2}\psi=0 ,
$$

二つの線形独立な解は $\psi(x)\sim e^{\pm ikx}$，$k=\dfrac{\sqrt{2mE}}{\hbar}$ にとることができ、準位は二重縮退している。

入射の境界条件によって解を定める：粒子が左から入射するならば、$x<0$ には入射波と反射波があり、$x>a$ には透過波だけがある：

$$
\psi(x)=\begin{cases}e^{ikx}+Re^{-ikx}, & x<0\\ Se^{ikx}, & x>a\end{cases}
$$

ここで$R$、$S$ は未定である。

ここでは入射波の振幅を任意に $1$ ととった。$\vec J=-\dfrac{i\hbar}{2m}(\Psi^*\nabla\Psi-\Psi\nabla\Psi^*)$ より：

$$
\text{入射流密度}\quad j_i=\frac{\hbar}{i2m}\Big(e^{-ikx}\frac{\partial}{\partial x}e^{ikx}-e^{ikx}\frac{\partial}{\partial x}e^{-ikx}\Big)=\frac{\hbar k}{m}=v,
$$

$$
\text{反射流密度}\quad j_r=|R|^2v,\qquad \text{透過流密度}\quad j_t=|S|^2v,
$$

$$
\text{反射係数}=j_r/j_i=|R|^2,\qquad \text{透過係数}=j_t/j_i=|S|^2 .
$$

\(2\) **障壁の内部**（古典的禁止領域）$0< x< a$：

$$
\frac{d^2}{dx^2}\psi-(V_0-E)\frac{2m}{\hbar^2}\psi=0,\qquad \beta=\frac{\sqrt{2m(V_0-E)}}{\hbar},
$$

一般解は $\psi(x)=Ae^{\beta x}+Be^{-\beta x}$（$0< x< a$）にとれる。$\psi$、$\psi'$ の連続性より：

$$
x=0\ \Rightarrow\ 1+R=A+B,\qquad ik(1-R)=\beta(A-B),
$$

よって

$$
A=\frac12\Big[\Big(1+\frac{ik}{\beta}\Big)+R\Big(1-\frac{ik}{\beta}\Big)\Big],\qquad B=\frac12\Big[\Big(1-\frac{ik}{\beta}\Big)+R\Big(1+\frac{ik}{\beta}\Big)\Big];
$$

$$
x=a\ \Rightarrow\ Ae^{\beta a}+Be^{-\beta a}=Se^{ika},\qquad \beta Ae^{\beta a}-\beta Be^{-\beta a}=ikSe^{ika},
$$

よって

$$
A=\frac S2\Big(1+\frac{ik}{\beta}\Big)e^{ika-\beta a},\qquad B=\frac S2\Big(1-\frac{ik}{\beta}\Big)e^{ika+\beta a} .
$$

したがって

$$
\begin{aligned}
A&=\frac12\Big[\Big(1+\frac{ik}{\beta}\Big)+R\Big(1-\frac{ik}{\beta}\Big)\Big]=\frac S2\Big(1+\frac{ik}{\beta}\Big)e^{ika-\beta a},\\
B&=\frac12\Big[\Big(1-\frac{ik}{\beta}\Big)+R\Big(1+\frac{ik}{\beta}\Big)\Big]=\frac S2\Big(1-\frac{ik}{\beta}\Big)e^{ika+\beta a} .
\end{aligned}
$$

$R$ を消去すると

$$
R=\big(Se^{ika+\beta a}-1\big)\frac{1-ik/\beta}{1+ik/\beta}=\big(Se^{ika-\beta a}-1\big)\frac{1+ik/\beta}{1-ik/\beta}
\quad\Rightarrow\quad \frac{Se^{ika-\beta a}-1}{Se^{ika+\beta a}-1}=\Big(\frac{1-ik/\beta}{1+ik/\beta}\Big)^2,
$$

これより

$$
Se^{ika}=\frac{-2ik/\beta}{\big[1-(k/\beta)^2\big]\operatorname{sh}\beta a-2i(k/\beta)\operatorname{ch}\beta a} .
$$

よって

$$
\begin{aligned}
T=|S|^2&=\frac{4k^2\beta^2}{(k^2-\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2\operatorname{ch}^2\beta a}
=\frac{4k^2\beta^2}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}\\
&=\Big[1+\frac{(k^2+\beta^2)^2}{4k^2\beta^2}\operatorname{sh}^2\beta a\Big]^{-1}
=\Bigg[1+\frac{\operatorname{sh}^2\beta a}{\frac{4E}{V_0}\big(1-\frac{E}{V_0}\big)}\Bigg]^{-1} .
\end{aligned}
$$

反射係数は次のように得られる

$$
{}|R|^2=\frac{(k^2+\beta^2)^2\operatorname{sh}^2\beta a}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2},
$$

そして

$$
{}|R|^2+|S|^2=1 .
$$

ここで $|R|^2$ は跳ね返される確率、$|S|^2$ は障壁を透過する確率を表す。

> **【トンネル効果】**
>
> $E< V_0$ のとき $|S|^2>0$ となる。これを**トンネル効果**（tunnel effect）と呼ぶ：粒子の波動性の現れである。

$\beta a\gg1$ のとき $\operatorname{sh}\beta a\approx\frac12e^{\beta a}\gg1$，

$$
\begin{aligned}
T=|S|^2&=\Bigg[1+\frac{\operatorname{sh}^2\beta a}{\frac{4E}{V_0}\big(1-\frac{E}{V_0}\big)}\Bigg]^{-1}
\approx\Bigg(\frac{e^{2\beta a}}{\frac{16E(V_0-E)}{V_0^2}}\Bigg)^{-1}=\frac{16E(V_0-E)}{V_0^2}\exp(-2\beta a)\\
&=\frac{16E(V_0-E)}{V_0^2}\exp\Big[-\frac{2a}{\hbar}\sqrt{2m(V_0-E)}\Big] .
\end{aligned}
$$

$T$ は $m$、$a$、$(V_0-E)$ に敏感に依存する。巨視的な条件では $T$ は非常に小さく、障壁の透過現象は観測しにくい。これで $\alpha$ 崩壊が説明される。

$E>V_0$ のとき、$\beta\to ik'$，$k'=\dfrac{\sqrt{2m(E-V_0)}}{\hbar}$ とすると、$\operatorname{sh}\beta a\to i\sin k'a$，$\operatorname{ch}\beta a\to\cos k'a$，

$$
T=\frac{4k^2\beta^2}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}=\frac{4k^2k'^2}{(k^2-k'^2)^2\sin^2k'a+4k^2k'^2}
=\Big[1+\frac14\Big(\frac{k}{k'}-\frac{k'}{k}\Big)^2\sin^2k'a\Big]^{-1} .
$$

### 3.3.5　井戸型ポテンシャルによる反射・透過と共鳴

井戸型ポテンシャルに対しても上の理論はそのまま適用できるが、$V_0\to-V_0$ とする必要がある。すなわち $k'$ を次で置き換える

$$
k'=\sqrt{2m(E+V_0)}/\hbar>k=\sqrt{2mE}/\hbar .
$$

もう一度導出してみる：

![図 12](/posts/quantum-mechanics-note-1/fig_12.png)

\(1\) $x<0$，$x>a$：定常 Schrödinger 方程式

$$
\frac{d^2}{dx^2}\psi+\frac{2mE}{\hbar^2}\psi=0,\qquad k=\frac{\sqrt{2mE}}{\hbar},
$$

固有状態の波動関数は $\psi\sim e^{\pm ikx}$ となり、準位は二重縮退である。左から入射：入射波は $e^{ikx}$，反射波は $Re^{-ikx}$，透過波は $Se^{ikx}$，

$$
\psi(x)=\begin{cases}e^{ikx}+Re^{-ikx}, & x<0\\ Se^{ikx}, & x>a\end{cases}
$$

(2) $x\in(0,a)$：

$$
\frac{d^2}{dx^2}\psi-\frac{2m(V_0-E)}{\hbar^2}\psi=0,\qquad \beta=\frac{\sqrt{2m(V_0-E)}}{\hbar} .
$$

$$
\psi=Ce^{\beta x}+De^{-\beta x}\qquad(0< x< a).
$$

$\psi$、$\psi'$ の連続性：

$$
x=0:\quad 1+R=C+D,\quad \frac{ik}{\beta}(1-R)=C-D\quad\Rightarrow
$$

$$
C=\frac12\Big[\Big(1+i\frac k\beta\Big)+R\Big(1-i\frac k\beta\Big)\Big],\quad D=\frac12\Big[\Big(1-i\frac k\beta\Big)+R\Big(1+i\frac k\beta\Big)\Big];
$$

$$
x=a:\quad Se^{ika}=Ce^{\beta a}+De^{-\beta a},\quad \frac{ik}{\beta}Se^{ika}=Ce^{\beta a}-De^{-\beta a}\quad\Rightarrow
$$

$$
C=\frac S2\Big(1+i\frac k\beta\Big)e^{ika-\beta a},\quad D=\frac S2\Big(1-i\frac k\beta\Big)e^{ika+\beta a} .
$$

$$
\Big(1+i\frac k\beta\Big)+R\Big(1-i\frac k\beta\Big)=S\Big(1+i\frac k\beta\Big)e^{ika-\beta a},\qquad
   \Big(1-i\frac k\beta\Big)+R\Big(1+i\frac k\beta\Big)=S\Big(1-i\frac k\beta\Big)e^{ika+\beta a},
$$

$$
\frac{1+i\frac k\beta}{1-i\frac k\beta}\big(Se^{ika-\beta a}-1\big)=\frac{1-i\frac k\beta}{1+i\frac k\beta}\big(Se^{ika+\beta a}-1\big),
$$

$$
\begin{gathered}
\frac{Se^{ika}e^{-\beta a}-1}{Se^{ika}e^{\beta a}-1}=\Big(\frac{1-ik/\beta}{1+ik/\beta}\Big)^2,\qquad
Se^{ika}e^{-\beta a}-1=\Big(\frac{1-ik/\beta}{1+ik/\beta}\Big)^2\big(Se^{ika}e^{\beta a}-1\big),\\
Se^{ika}e^{-\beta a}\Big(1+i\frac k\beta\Big)^2-\Big(1+i\frac k\beta\Big)^2=Se^{ika}e^{\beta a}\Big(1-i\frac k\beta\Big)^2-\Big(1-i\frac k\beta\Big)^2,\\
Se^{ika}\Big[e^{\beta a}\Big(1-i\frac k\beta\Big)^2-e^{-\beta a}\Big(1+i\frac k\beta\Big)^2\Big]=\Big(1-i\frac k\beta\Big)^2-\Big(1+i\frac k\beta\Big)^2,\\
Se^{ika}\Big[\Big(1-\frac{k^2}{\beta^2}\Big)\big(e^{\beta a}-e^{-\beta a}\big)-2i\frac k\beta\big(e^{\beta a}+e^{-\beta a}\big)\Big]=-4i\frac k\beta,\\
Se^{ika}\Big[2\Big(1-\frac{k^2}{\beta^2}\Big)\operatorname{sh}\beta a-4i\frac k\beta\operatorname{ch}\beta a\Big]=-4i\frac k\beta,
\end{gathered}
$$

$$
Se^{ika}=\frac{-2i\frac k\beta}{\big(1-\frac{k^2}{\beta^2}\big)\operatorname{sh}\beta a-2i\frac k\beta\operatorname{ch}\beta a} .
$$

これは前ページの結果と一致する。

**透過係数**

$$
\begin{aligned}
T=|S|^2&=\frac{-2i\frac k\beta}{\big(1-\frac{k^2}{\beta^2}\big)\operatorname{sh}\beta a-2i\frac k\beta\operatorname{ch}\beta a}\cdot
\frac{2i\frac k\beta}{\big(1-\frac{k^2}{\beta^2}\big)\operatorname{sh}\beta a+2i\frac k\beta\operatorname{ch}\beta a}\\
&=\frac{4k^2/\beta^2}{\big(1-\frac{k^2}{\beta^2}\big)^2\operatorname{sh}^2\beta a+4\frac{k^2}{\beta^2}\operatorname{ch}^2\beta a}\\
&=\frac{4k^2\beta^2}{(k^2-\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2\operatorname{ch}^2\beta a}
\\
&=\frac{4k^2\beta^2}{(k^2-\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2(\operatorname{sh}^2\beta a+1)}
=\frac{4k^2\beta^2}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}\\
&=\frac{1}{1+\frac{(k^2+\beta^2)^2}{4k^2\beta^2}\operatorname{sh}^2\beta a}\qquad\Big(k=\frac{\sqrt{2mE}}{\hbar},\ \beta=\frac{\sqrt{2m(V_0-E)}}{\hbar}\Big)\\
&=\Bigg(1+\frac{(2mV_0/\hbar^2)^2}{4\frac{2mE}{\hbar^2}\frac{2m(V_0-E)}{\hbar^2}}\operatorname{sh}^2\beta a\Bigg)^{-1}
=\Bigg[1+\frac{\operatorname{sh}^2\beta a}{4\frac{E}{V_0}\big(1-\frac{E}{V_0}\big)}\Bigg]^{-1} .
\end{aligned}
$$

最後の行の結果は前ページと同じである。

反射係数：

$$
R=\frac{1-i\frac k\beta}{1+i\frac k\beta}\big(Se^{ika+\beta a}-1\big),
$$

$$
\begin{aligned}
{}|R|^2&=\big(Se^{ika}e^{\beta a}-1\big)\big(S^*e^{-ika}e^{\beta a}-1\big)
=|S|^2e^{2\beta a}-e^{\beta a}\big(Se^{ika}+S^*e^{-ika}\big)+1\\
&=\frac{4k^2\beta^2e^{2\beta a}}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}\\
&\quad-e^{\beta a}\Big[\frac{2ik\beta}{(\beta^2-k^2)\operatorname{sh}\beta a+2ik\beta\operatorname{ch}\beta a}+\frac{-2ik\beta}{(\beta^2-k^2)\operatorname{sh}\beta a-2ik\beta\operatorname{ch}\beta a}\Big]+1\\
&=\frac{4k^2\beta^2e^{2\beta a}}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}
-e^{\beta a}\frac{1}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}\\
&\qquad\cdot\Big(2ik\beta\big((\beta^2-k^2)\operatorname{sh}\beta a-2ik\beta\operatorname{ch}\beta a\big)-2ik\beta\big((\beta^2-k^2)\operatorname{sh}\beta a+2ik\beta\operatorname{ch}\beta a\big)\Big)+1\\
&=\frac{4k^2\beta^2e^{2\beta a}}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}-e^{\beta a}\frac{8k^2\beta^2\operatorname{ch}\beta a}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}+1\\
&=\frac{4k^2\beta^2e^{2\beta a}-4k^2\beta^2e^{\beta a}(e^{\beta a}+e^{-\beta a})+4k^2\beta^2+(k^2+\beta^2)^2\operatorname{sh}^2\beta a}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}\\
&=\frac{(k^2+\beta^2)^2\operatorname{sh}^2\beta a}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2} .
\end{aligned}
$$

ゆえに $|S|^2+|R|^2=1$。

$E>V_0$ のとき、$k'=\dfrac{\sqrt{2m(E-V_0)}}{\hbar}$，$\beta\to ik'$，$\operatorname{sh}(ik'a)=i\sin k'a$，$\operatorname{ch}(ik'a)=\cos k'a$ となるので、

$$
T=\frac{4k^2\beta^2}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}=\frac{4k^2k'^2}{(k^2-k'^2)^2\sin^2k'a+4k^2k'^2}
=\Big[1+\frac14\Big(\frac{k}{k'}-\frac{k'}{k}\Big)^2\sin^2k'a\Big]^{-1} .
$$

井戸型ポテンシャルに対しては、$V_0\to-V_0$（$V_0>0$）とすべきである。すなわち

$$
k'=\frac{\sqrt{2m(E+V_0)}}{\hbar}\geqslant k=\frac{\sqrt{2mE}}{\hbar} .
$$

![図 13](/posts/quantum-mechanics-note-1/fig_13.png)

このとき

$$
T=\Big[1+\frac14\Big(\frac{k}{k'}-\frac{k'}{k}\Big)^2\sin^2k'a\Big]^{-1}
=\Bigg[1+\frac{\sin^2k'a}{4\frac{k^2k'^2}{(k^2-k'^2)^2}}\Bigg]^{-1}
=\Bigg[1+\frac{\sin^2k'a}{4\frac{E}{V_0}\big(1+\frac{E}{V_0}\big)}\Bigg]^{-1} .
$$

$V_0=0$ のとき $T=1$；$V_0\neq0$ ならば一部はやはり反射される。これは古典論とは異なる点である。

![図 14](/posts/quantum-mechanics-note-1/fig_14.png)

$E\ll V_0$ のとき $T$ の値は非常に小さい；入射粒子のエネルギーがちょうどよく $\sin k'a=0$ となるときにのみ、$T=1$ となる。

> **【共鳴透過】**
>
> この現象を**共鳴透過**（resonant transmission）と呼ぶ：
> 
> $$k'a=n\pi\quad(n=1,2,\cdots),\qquad\text{あるいは}\quad 2a=n\lambda' .$$
>

入射粒子は井戸に入ると、両側の壁で反射と透過を起こす。エネルギーがちょうどよく $n\lambda'=2a$（井戸内の波長が適切）であれば、井戸の壁での各回の反射を経て透過していく波の位相はすべて揃い、互いに強め合うように干渉する。 一方 $k'a=(n+\frac12)\pi$ のときには、反射が最も強くなる。

共鳴時のエネルギー：

$$
\frac{\sqrt{2m(E_n+V_0)}}{\hbar}a=n\pi,\qquad E_n=-V_0+\frac{n^2\pi^2\hbar^2}{2ma^2},
$$

$-V_0$ は定数；$\frac{n^2\pi^2\hbar^2}{2ma^2}$ は無限に深い井戸型ポテンシャルの準位の公式である。

![図 15](/posts/quantum-mechanics-note-1/fig_15.png)

*図中の表記：无限深方势阱 = 無限に深い井戸型ポテンシャル、有限深方势阱 = 有限の深さの井戸型ポテンシャル、非束缚态， = 非束縛状態、、但出现共振透射 = しかし共鳴透過が現れる、量子数较小， = 量子数が小さく、、形成束缚态 = 束縛状態を形成*

## 3.4　一次元調和振動子

Schrödinger のエネルギー固有値方程式から、調和振動子のエネルギー固有値と固有関数を求める。

$$
V(x)=\frac12Kx^2,\qquad K\text{：調和的な力の強さを表す};\qquad \omega=\sqrt{K/m}\text{ は古典調和振動子の固有角振動数}.
$$

エネルギー固有値方程式（$\big(-\frac{\hbar^2}{2m}\nabla^2+V\big)\psi=\hat H\psi=E\psi$）：

$$
\Big[-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}+\frac12m\omega^2x^2\Big]\psi=E\psi .
$$

理想的な調和振動子ポテンシャルは無限に深い井戸であり、束縛状態しか存在しない。

無次元パラメータを導入する

$$
\xi=\alpha x,\qquad \alpha=\sqrt{m\omega/\hbar},\qquad \lambda=\frac{E}{\frac12\hbar\omega},
$$

すると

$$
\frac{2}{\hbar\omega}E\psi+\frac{d^2\psi}{d\big(\sqrt{\frac{m\omega}{\hbar}}x\big)^2}-\Big(\sqrt{\frac{m\omega}{\hbar}}x\Big)^2\psi=0
\quad\Rightarrow\quad (\lambda-\xi^2)\psi+\frac{d^2\psi}{d\xi^2}=0 .
$$

有限の $\xi$ は微分方程式の正則点（通常点）であり、$\xi=\pm\infty$ は方程式の非確定特異点である。

まず $\xi\to\pm\infty$ での漸近的振る舞いを議論する：$\xi\to\pm\infty$ では

$$
\frac{d^2\psi}{d\xi^2}-\xi^2\psi=0,\qquad\text{よって}\quad \psi\sim e^{\pm\xi^2/2} .
$$

ところが $\psi\sim e^{\xi^2/2}$ は**束縛状態の境界条件**を満たさないので捨てる。そこで $\dfrac{d^2\psi}{d\xi^2}+(\lambda-\xi^2)\psi=0$ の解を次のようにおく

$$
\psi=u(\xi)e^{-\xi^2/2},
$$

すると

$$
\frac{d\psi}{d\xi}=\Big(\frac{du}{d\xi}-\xi u(\xi)\Big)e^{-\xi^2/2},\qquad
   \frac{d^2\psi}{d\xi^2}=\Big[\frac{d^2u}{d\xi^2}-u(\xi)-\xi\frac{du}{d\xi}-\xi\Big(\frac{du}{d\xi}-\xi u(\xi)\Big)\Big]e^{-\xi^2/2},
$$

よって

> **【Hermite 方程式】**
> 
> $$\frac{d^2u}{d\xi^2}-2\xi\frac{du}{d\xi}+(\lambda-1)u=0$$
>

$\xi=0$ は方程式の正則点なので、$\xi=0$ の近傍（$|\xi|<\infty$）でべき級数展開により解くことができる。

**\* Hermite 多項式**

Hermite 方程式 $u''-2zu'+(\lambda-1)u=0$。級数解法：$|z|<\infty$ で $u(z)=\sum_{k=0}^{\infty}c_kz^k$ とおくと、

$$
\begin{aligned}
&\sum_{k=0}^{\infty}k(k-1)c_kz^{k-2}-2\sum_{k=0}^{\infty}kc_kz^k+(\lambda-1)\sum_{k=0}^{\infty}c_kz^k=0\\
\Rightarrow\ &\sum_{k=0}^{\infty}(k+2)(k+1)c_{k+2}z^k-\sum_{k=0}^{\infty}2kc_kz^k+\sum_{k=0}^{\infty}(\lambda-1)c_kz^k\\
=\ &\sum_{k=0}^{\infty}\big[(k+2)(k+1)c_{k+2}-2kc_k+(\lambda-1)c_k\big]z^k=0,
\end{aligned}
$$

よって

$$
c_{k+2}=\frac{2k-(\lambda-1)}{(k+2)(k+1)}c_k,\qquad k=0,1,2,\cdots
$$

したがって、偶数次の項の係数は $c_0$ で、奇数次の項の係数は $c_1$ で表せる。

$c_0$、$c_1$ を二つの任意定数とすると、二つの線形独立な解が得られる

$$
\begin{cases}u_1(z)=c_0+c_2z^2+c_4z^4+\cdots\\ u_2(z)=c_1z+c_3z^3+c_5z^5+\cdots\end{cases}
$$

$z$ が有限ならば、どちらも収束する（$\because c_k\sim\frac{1}{k!}$）（収束半径 $R=+\infty$）。

$z\to\infty$ での漸近的振る舞いを考える：$k\to\infty$ で $\dfrac{c_{k+2}}{c_k}\sim\dfrac2k$。

- $k=2m$ のとき $\dfrac{c_{2m+2}}{c_{2m}}\sim\dfrac1m$；$e^{z^2}$ の $z=0$ のまわりの Taylor 展開は $e^{z^2}=\sum_{m=0}^{\infty}\dfrac{z^{2m}}{m!}$ （比較：隣り合う項の比が同じ）。ゆえに $|z|\to\infty$ で $u_1(z)\propto e^{z^2}$。

- 同様に $k=2m+1$ のとき $\dfrac{c_{2m+3}}{c_{2m+1}}\sim\dfrac1m$，$ze^{z^2}=\sum_{m=0}^{\infty}\dfrac{z^{2m+1}}{m!}$ なので、$|z|\to\infty$ で $u_2(z)\propto ze^{z^2}$。

解は $\psi=u(\xi)e^{-\xi^2/2}$ であるが、$u_1$、$u_2$ を代入するといずれも $\xi=\pm\infty$ で発散することがわかる。したがって $u_1$、$u_2$ という二つの無限級数解のうち**少なくとも一方が途中で切れて多項式になる**ことが要求される（そうすればその一方の解をとって収束させられる）。

途中で切れるためには、$c_{k+2}=\dfrac{2k-(\lambda-1)}{(k+1)(k+2)}c_k$ より、$2n=\lambda-1$ とおけば級数は途中で切れる：

$$
\begin{cases}n\text{ が偶数}\ \to\ u_1\text{ が切れる（}u_2\text{ は無限級数のまま）}\\ n\text{ が奇数}\ \to\ u_2\text{ が切れる（}u_1\text{ は無限級数のまま）}\end{cases}
$$

$2n=\lambda-1$，$n=0,1,2,\cdots$ でありさえすれば、必ず多項式解が存在し、$n$ 次で切れる。

通常、多項式の最高次の係数を $c_n=2^n$ と定める：

$$
c_n=2^n=\frac{2(n-2)-2n}{n(n-1)}c_{n-2}=-\frac{4\cdot1}{n(n-1)}c_{n-2},
$$

$$
c_{n-2}=\frac{2(n-4)-2n}{(n-2)(n-3)}c_{n-4}=-\frac{4\cdot2}{(n-2)(n-3)}c_{n-4},\qquad\cdots
$$

こうして

$$
c_n=2^n,\quad c_{n-2}=-n(n-1)\frac{2^{n-2}}{1!},\quad c_{n-4}=(-1)^2n(n-1)(n-2)(n-3)\frac{2^{n-4}}{2!},\quad\cdots,
$$

$$
c_{n-2k}=(-1)^k\frac{n!}{(n-2k)!\,k!}2^{n-2k},\qquad 0\leqslant k\leqslant\Big[\frac n2\Big] .
$$

> **【Hermite 多項式】**
> 
> $$H_n(z)=\sum_{k=0}^{[n/2]}(-1)^k\frac{n!}{(n-2k)!\,k!}(2z)^{n-2k}$$
> 
> $$=(2z)^n-n(n-1)(2z)^{n-2}+\cdots+(-1)^{[n/2]}\frac{n!}{[\frac n2]!}(2z)^{n-2[n/2]}$$
>
> （最後の項の分母で省略した $(n-2[\frac n2])!$ は、ここでは $0!$ または $1!$ である。）
>

これがすなわち最高次数が $n$ の Hermite 多項式である。

**性質：**$H_n(-z)=(-1)^nH_n(z)$，

$$
\begin{aligned}
H_0(z)&=1, & H_1(z)&=2z, & H_2(z)&=4z^2-2,\\
H_3(z)&=8z^3-12z, & H_4(z)&=16z^4-48z^2+12, & H_5(z)&=32z^5-160z^3+120z,\quad\cdots
\end{aligned}
$$

このうち $H_5$ は上の $c_{n-2k}$ の公式から直接確かめられる。

Hermite 多項式の**母関数**（generating function）（確率母関数に類似）は次のようになることが示せる

> **【母関数】**
> 
> $$e^{-s^2+2zs}=\sum_{n=0}^{\infty}\frac{H_n(z)}{n!}s^n,\qquad \frac{\partial^n}{\partial s^n}\Big|_{s=0}e^{-s^2+2xs}=H_n(x) .$$
>

$$
\begin{gathered}
e^{-s^2+2xs}\Big|_{s=0}=1=H_0(x),\qquad
\frac{\partial}{\partial s}\Big|_{s=0}e^{-s^2+2xs}=(-2s+2x)e^{-s^2+2xs}\Big|_{s=0}=2x=H_1(x),\\
\frac{\partial^2}{\partial s^2}\Big|_{s=0}e^{-s^2+2xs}=\big[(-2s+2x)^2+(-2)\big]e^{-s^2+2xs}\Big|_{s=0}=4x^2-2=H_2(x),\qquad\cdots
\end{gathered}
$$

これを用いて Hermite 多項式の**直交規格性**が証明できる：

$$
\int_{-\infty}^{+\infty}H_m(x)H_n(x)\,e^{-x^2}dx=\sqrt\pi\,2^n\,n!\,\delta_{mn} .
$$

**漸化式：**

$$
H_{n+1}(x)-2xH_n(x)+2nH_{n-1}(x)=0,\qquad H_n'(x)=2nH_{n-1}(x) .
$$

\* $\dfrac{d^2}{d\xi^2}\psi+(\lambda-\xi^2)\psi=0$ に対し、$\psi=u(\xi)e^{-\xi^2/2}$ とすると、$u(\xi)$ は Hermite 方程式を満たす

$$
\frac{d^2}{d\xi^2}u-2\xi\frac{d}{d\xi}u+(\lambda-1)u=0 .
$$

以上より、（束縛状態の）解が存在する条件は $\lambda-1=2n$，$n=0,1,2,\cdots$ であり、

$$
\lambda=2n+1=\frac{E}{\frac12\hbar\omega},
$$

したがって調和振動子のエネルギーには一定の制限がつく：

> **【調和振動子のエネルギー固有値】**
> 
> $$E_n=\Big(n+\frac12\Big)\hbar\omega,\qquad n=0,1,2,\cdots$$
>

直交性の公式

$$
\int_{-\infty}^{+\infty}H_m(\xi)H_n(\xi)e^{-\xi^2}d\xi=\sqrt\pi\,2^n\,n!\,\delta_{mn},
$$

を用いれば、**直交規格化**された調和振動子のエネルギー固有関数（実）が次のようになることが示せる

$$
\psi_n(x)=A_nu(\xi)e^{-\xi^2/2}=A_ne^{-\frac{\alpha^2x^2}{2}}H_n(\alpha x) .
$$

規格化：

$$
\int_{-\infty}^{+\infty}\psi_n^2(x)\,dx=A_n^2\frac1\alpha\int_{-\infty}^{+\infty}H_n^2(\xi)e^{-\xi^2}d\xi=\frac{A_n^2}{\alpha}\sqrt\pi\cdot2^n\cdot n!=1,
$$

よって

$$
A_n=\sqrt{\frac{\alpha}{\sqrt\pi\cdot2^n\cdot n!}},\qquad \int_{-\infty}^{+\infty}\psi_m(x)\psi_n(x)\,dx=\delta_{mn} .
$$

具体的には：

$$
\begin{aligned}
\psi_0(x)&=\frac{\sqrt\alpha}{\pi^{1/4}}e^{-\frac{\alpha^2x^2}{2}},\\
\psi_1(x)&=\sqrt{\frac{\alpha}{2\sqrt\pi}}\cdot2\alpha x\cdot e^{-\frac{\alpha^2x^2}{2}}=\frac{\sqrt{2\alpha}}{\pi^{1/4}}\alpha x\,e^{-\frac{\alpha^2x^2}{2}},\\
\psi_2(x)&=\sqrt{\frac{\alpha}{8\sqrt\pi}}\cdot(4\alpha^2x^2-2)e^{-\frac{\alpha^2x^2}{2}}=\frac{1}{\pi^{1/4}}\sqrt{\frac\alpha2}(2\alpha^2x^2-1)e^{-\frac{\alpha^2x^2}{2}},\\
\psi_3(x)&=\sqrt{\frac{\alpha}{48\sqrt\pi}}(8\alpha^3x^3-12\alpha x)e^{-\frac{\alpha^2x^2}{2}}=\frac{1}{\pi^{1/4}}\sqrt{\frac\alpha3}\,\alpha x(2\alpha^2x^2-3)e^{-\frac{\alpha^2x^2}{2}},\\
\psi_4(x)&=\sqrt{\frac{\alpha}{384\sqrt\pi}}(16\alpha^4x^4-48\alpha^2x^2+12)e^{-\frac{\alpha^2x^2}{2}}=\frac{1}{\pi^{1/4}}\sqrt{\frac{\alpha}{24}}(4\alpha^4x^4-12\alpha^2x^2+3)e^{-\frac{\alpha^2x^2}{2}},\\
&\ \ \cdots
\end{aligned}
$$

**基底状態のエネルギー** $E_0=\dfrac{\hbar\omega}{2}$：**零点エネルギー**。基底状態にある調和振動子の空間的な確率分布は

$$
{}|\psi_0(x)|^2=\frac{\alpha}{\sqrt\pi}e^{-\alpha^2x^2},\qquad \alpha=\sqrt{\frac{m\omega}{\hbar}} .
$$

これは Gauss 型の分布であり、原点（$x=0$）で粒子を見いだす確率が最大となる。

$x=\dfrac1\alpha=\sqrt{\dfrac{\hbar}{m\omega}}$ では $V(x)\big|_{x=1/\alpha}=E_0$ となるので、$1/\alpha$ は調和振動子の**特性長**である。

古典的禁止領域に見いだす確率は

$$
\frac{\int_1^{\infty}e^{-\xi^2}d\xi}{\int_0^{\infty}e^{-\xi^2}d\xi}\approx16\%,
$$

これは一種の量子効果である。

![図 16](/posts/quantum-mechanics-note-1/fig_16.png)

*図中の表記：经典禁区 = 古典的禁止領域、经典允许区 = 古典的許容領域*

## 演習問題 2

**1. 直方体のポテンシャル井戸**

$$
V(x,y,z)=\begin{cases}0, & 0< x< a,\ 0< y< b,\ 0< z< c\\ \infty, & \text{otherwise}\end{cases}
$$

$V=\infty$：$\psi=0$。$V=0$：

$$
-\frac{\hbar^2}{2m}\nabla^2\psi=E\psi,\qquad \nabla^2\psi=-\frac{2mE}{\hbar^2}\psi=-k^2\psi,
$$

$\psi\sim e^{\pm i\vec k\cdot\vec r}$，ゆえに

$$
\psi=A\cos(\vec k\cdot\vec r)+B\sin(\vec k\cdot\vec r),\qquad \psi=B\sin(\vec k\cdot\vec r),\quad(x,y,z)\in\partial D .
$$

$$
\begin{cases}k_x=\dfrac{m\pi}{a}\\[4pt] k_y=\dfrac{n\pi}{b}\\[4pt] k_z=\dfrac{i\pi}{c}\end{cases}\quad m,n,i=1,2,\cdots;\qquad k_x^2+k_y^2+k_z^2=k^2=\frac{2mE}{\hbar^2} .
$$

$a=b=c$：

$$
k_x=\frac{m\pi}{a},\quad k_y=\frac{n\pi}{a},\quad k_z=\frac{i\pi}{a},\qquad \sum k_i^2=\frac{\pi^2}{a^2}(m^2+n^2+i^2)=\frac{2mE}{\hbar^2} .
$$

縮退度：

$$
E_{n_1n_2n_3}=\frac{\pi^2\hbar^2}{2ma^2}(n_1^2+n_2^2+n_3^2) .
$$

**2.2**

$$
E_n=\frac{n^2\pi^2\hbar^2}{2ma^2},\qquad k_n=\frac{\sqrt{2mE_n}}{\hbar}=\frac{n\pi}{a},
$$

$$
\psi_n=A\sin\frac{n\pi}{a}x,\qquad \int_0^a\psi_n^2dx=\frac{A^2a}{n\pi}\int_0^{n\pi}\sin^2\theta\,d\theta=\frac{A^2a}{2},\qquad A=\sqrt{\frac2a},
$$

$$
\begin{aligned}
\bar x&=\int_0^a\psi_n^2x\,dx=\int_0^ax\frac2a\sin^2\frac{n\pi}{a}x\,dx=\frac2a\Big(\int_0^a\frac12x\,dx-\int_0^a\frac12x\cos\frac{2n\pi}{a}x\,dx\Big)\\
&=\frac a2-\Big(x\frac{a}{2n\pi}\sin\frac{2n\pi}{a}x\Big|_0^a-\int_0^a\frac{a}{2n\pi}\sin\frac{2n\pi}{a}x\,dx\Big)=\frac a2 .
\end{aligned}
$$

$$
\begin{aligned}
\overline{(x-\bar x)^2}&=\int_0^a\Big(x-\frac a2\Big)^2\frac2a\sin^2\frac{n\pi x}{a}\,dx
\\
&=\int_0^ax^2\frac2a\sin^2\frac{n\pi x}{a}dx-\int_0^a\frac2a\cdot ax\cdot\sin^2\frac{n\pi x}{a}dx+\frac{a^2}{4}\int_0^a\psi^2(x)\,dx\\
&=\frac2a\int_0^a\Big(\frac12-\frac12\cos\frac{2n\pi}{a}x\Big)x^2dx-\frac{a^2}{2}+\frac{a^2}{4}
\end{aligned}
$$

$$
\begin{aligned}
&=\frac1a\Big(\int_0^ax^2dx-\int_0^ax^2\cos\frac{2n\pi}{a}x\,dx\Big)-\frac{a^2}{4}
=\frac1a\Big(\frac13a^3-\int_0^ax^2\,d\Big(\frac{a}{2n\pi}\sin\frac{2n\pi x}{a}\Big)\Big)-\frac{a^2}{4}\\
&=\frac1a\Big[\frac13a^3-\Big(x^2\frac{a}{2n\pi}\sin\frac{2n\pi x}{a}\Big|_0^a+\int_0^a2x\frac{a}{2n\pi}\,d\Big(\frac{a}{2n\pi}\cos\frac{2n\pi x}{a}\Big)\Big)\Big]-\frac{a^2}{4}\\
&=\frac1a\Big[\frac13a^3-2x\Big(\frac{a}{2n\pi}\Big)^2\cos\frac{2n\pi x}{a}\Big|_0^a+\int_0^a2\Big(\frac{a}{2n\pi}\Big)^2\cos\frac{2n\pi x}{a}\,dx\Big]-\frac{a^2}{4}\\
&=\frac1{12}a^2-\frac1a\cdot2a\cdot\Big(\frac{a}{2n\pi}\Big)^2
=\frac{a^2}{12}-\frac{a^2}{2n^2\pi^2}=\frac{a^2}{12}\Big(1-\frac{6}{n^2\pi^2}\Big) .
\end{aligned}
$$

## 3.6　$\delta$ ポテンシャル障壁の透過

$$
V(x)=\gamma\delta(x)\qquad(\gamma>0)
$$

![図 17](/posts/quantum-mechanics-note-1/fig_17.png)

$$
\frac{d^2\psi}{dx^2}+\frac{2m}{\hbar^2}\big(E-\gamma\delta(x)\big)\psi=0 .
$$

$\psi'$ の $x=0$ における跳びの条件を得る（両側から $0^-$ から $0^+$ まで積分する）：

$$
\lim_{\varepsilon\to0^+}\int_{-\varepsilon}^{+\varepsilon}\Big(\frac{d^2\psi}{dx^2}+\frac{2m}{\hbar^2}\big(E-\gamma\delta(x)\big)\psi\Big)dx=0\quad\Rightarrow\quad
   \psi'(0^+)-\psi'(0^-)=\frac{2m\gamma\psi(0)}{\hbar^2} .
$$

上式が $\delta$ ポテンシャル障壁における跳びの条件である。

$x\neq0$ のとき、左から入射する：

$$
\psi(x)=\begin{cases}e^{ikx}+Re^{-ikx}, & x<0\\ Se^{ikx}, & x>0\end{cases}
$$

$$
x=0:\quad 1+R=S\ \ \text{（}\Leftarrow\psi\text{ が連続）},\qquad \psi'(0^+)-\psi'(0^-)=\frac{2m\gamma\psi(0)}{\hbar^2}\ \ \text{（}\Leftarrow\psi'\text{ は既知の跳びをもつ）},
$$

$$
ikS-ik(1-R)=\frac{2m\gamma S}{\hbar^2}\quad\Rightarrow\quad S=\frac{\hbar^2k}{\hbar^2k+im\gamma},\qquad R=-\frac{im\gamma}{\hbar^2k+im\gamma},
$$

$$
{}|S|^2=\frac{1}{1+\frac{m^2\gamma^2}{\hbar^4k^2}}=\frac{1}{1+(m\gamma^2/2\hbar^2E)},\qquad
{}   |R|^2=\frac{1}{1+\frac{\hbar^4k^2}{m^2\gamma^2}}=\frac{m\gamma^2/2\hbar^2E}{1+(m\gamma^2/2\hbar^2E)} .
$$

上のポテンシャルでは $\gamma$ はいずれも $\gamma^2$ の形で現れるので、$|S|^2$、$|R|^2$ からは障壁と井戸を区別できない。

- 障壁：散乱状態のみが存在する；

- 井戸：散乱状態と、偶パリティの束縛状態が存在する。

$\delta$ ポテンシャル障壁の特性長 $L=\dfrac{\hbar^2}{m\gamma}$，$\bar\lambda=\lambda/2\pi=1/k$ $\Rightarrow$

$$
{}|S|^2=\frac{1}{1+(\bar\lambda/L)^2},\qquad |R|^2=\frac{(\bar\lambda/L)^2}{1+(\bar\lambda/L)^2} .
$$

入射粒子のエネルギーが非常に高い $\Rightarrow$ $\bar\lambda\ll L$ $\Rightarrow$ $|S|^2\approx1$：高エネルギー粒子は $\delta$ ポテンシャル障壁をほぼ完全に透過する。

## 3.7　周期ポテンシャルのバンド構造

### 3.7.1　有限並進不変性、フロケ–ブロッホの定理

周期ポテンシャル $U(x+a)=U(x)$（$a$：（最小の正の）周期），

$$
\hat H=\frac{1}{2m}\hat p^2+U(x),
$$

は有限の並進 $x\to x+a$ のもとで不変である。

> **【Floquet の定理】**
>
> 周期ポテンシャル中の波動関数 $\psi(x)$ は次を満たす
> 
> $$\psi(x+a)=e^{iKa}\psi(x)\qquad\text{（準周期関数；}e^{iKa}\text{：位相因子）}$$
>

$K$ は定数であり、$\frac{2\pi}{a}$ を周期とする（$K$ が $\frac{2\pi}{a}$ だけ変わっても影響はない）。$K\in\big(-\frac\pi a,\frac\pi a\big)$ を**第一ブリルアンゾーン**（first Brillouin zone）と呼ぶ。

$|\psi(x+a)|^2=|\psi(x)|^2$ $\Rightarrow$ 確率密度も周期性をもつ $\Rightarrow$ $\psi(x)$ は位相因子だけ異なりうる。

> **【Bloch の定理】**
>
> 周期ポテンシャル中の波動関数は次のように書ける
> 
> $$\psi(x)=e^{iKx}\Phi_K(x),\qquad \Phi_K(x+a)=\Phi_K(x),$$
>
> $\Phi_K(x)$ は厳密な周期関数である。これを **Bloch 波**（Bloch wave）と呼び、$K$ を Bloch 数と呼ぶ。
>

$\Phi_K(x)e^{iKx}$（$\Phi_K$：周期的な振幅；$e^{iKx}$：平面波）は、平面波の振幅を変調した結果とみなせる。

Bloch 波数に絶対的な意味はない：$K$ と $K+\frac{2n\pi}{a}$ は同じ意味をもつ（de Broglie 波とは大きく異なる）。

### 3.7.2　Kronig–Penney モデル：エネルギーバンドの形成

周期的な矩形の井戸–障壁、$0< E< U_0$：

![図 18](/posts/quantum-mechanics-note-1/fig_18.png)

*図中の表記：势垒 = ポテンシャル障壁、势阱 = ポテンシャル井戸*

$$
k=\frac{\sqrt{2mE}}{\hbar},\qquad \alpha=\frac{\sqrt{2m(U_0-E)}}{\hbar};
$$

$$
\text{井戸の中：}\ \psi''+k^2\psi=0;\qquad \text{障壁の中：}\ \psi''-\alpha^2\psi=0 .
$$

すると

$$
\psi(x)=\begin{cases}Ae^{ikx}+Be^{-ikx}, & 0< x< b\\ Ce^{\alpha x}+De^{-\alpha x}, & b< x< a\end{cases}
$$

Floquet の定理より、$a< x<2a$ では

$$
\psi(x)=e^{iKa}\psi(x-a)=\begin{cases}e^{iKa}\big(Ae^{ik(x-a)}+Be^{-ik(x-a)}\big), & a< x< b+a\\ e^{iKa}\big(Ce^{\alpha(x-a)}+De^{-\alpha(x-a)}\big), & b+a< x<2a\end{cases}
$$

そして $x=a$ と $x=b$ で $\psi$、$\psi'$ が連続であることから：

$$
\Rightarrow\quad\begin{cases}
Ae^{ikb}+Be^{-ikb}=Ce^{\alpha b}+De^{-\alpha b}\\
ik\big(Ae^{ikb}-Be^{-ikb}\big)=\alpha\big(Ce^{\alpha b}-De^{-\alpha b}\big)\\
e^{iKa}(A+B)=Ce^{\alpha a}+De^{-\alpha a}\\
ike^{iKa}(A-B)=\alpha\big(Ce^{\alpha a}-De^{-\alpha a}\big)
\end{cases}
$$

これは線形斉次連立方程式であり、非零解をもつので

$$
\begin{vmatrix}
e^{ikb} & e^{-ikb} & -e^{\alpha b} & -e^{-\alpha b}\\
ike^{ikb} & -ike^{-ikb} & -\alpha e^{\alpha b} & \alpha e^{-\alpha b}\\
e^{iKa} & e^{iKa} & -e^{\alpha a} & -e^{-\alpha a}\\
ike^{iKa} & -ike^{iKa} & -\alpha e^{\alpha a} & \alpha e^{-\alpha a}
\end{vmatrix}=0 ,
$$

これから

> **【Kronig–Penney の条件】**
> 
> $$\cos Ka=\cos kb\,\operatorname{ch}\alpha c-\frac{k^2-\alpha^2}{2k\alpha}\sin kb\,\operatorname{sh}\alpha c\qquad(c=a-b)$$
>

$|\cos Ka|\leqslant1$ より

$$
-1\leqslant\cos kb\,\operatorname{ch}\alpha c-\frac{k^2-\alpha^2}{2k\alpha}\sin kb\,\operatorname{sh}\alpha c\leqslant1 .
$$

$k,\alpha$ は $E$ で決まり、$a,b,c$ は既知のパラメータなので、$E$ の許される範囲を解くことができる。

極限を考え、障壁を $\delta$ ポテンシャル障壁に近づける。これを **Dirac のくし**（Dirac comb）と呼ぶ：

![図 19](/posts/quantum-mechanics-note-1/fig_19.png)

すなわち $b\to a^-$（$c\to0^+$），$U_0\to\infty$，$cU_0\to A$（有限値、$\delta$ ポテンシャルの強さ）。無次元量を導入する

$$
\Lambda\equiv\frac{mAa}{\hbar^2},\qquad \xi\equiv ka=\frac{\sqrt{2mEa^2}}{\hbar}>0,
$$

すると $-1\leqslant f(\xi)\leqslant1$，

$$
\begin{aligned}
f(\xi)&=\cos kb\,\operatorname{ch}\alpha c-\frac{k^2-\alpha^2}{2k\alpha}\sin kb\,\operatorname{sh}\alpha c\\
&\xrightarrow[\ U_0\to\infty\ ]{c\to0,\ b\to a}\ \cos ka-\frac{\frac{2m}{\hbar^2}(2E-U_0)}{2\cdot\frac{2m}{\hbar^2}\sqrt{E(U_0-E)}}\sin ka\,\operatorname{sh}\frac{\sqrt{2m(U_0-E)}}{\hbar}c
\qquad\Big(\alpha=\frac{\sqrt{2m(U_0-E)}}{\hbar}\Big)\\
&=\cos\xi+\frac{(\alpha^2-k^2)c}{2k}\sin\xi=\cos\xi+\frac{\frac{2mc(U_0-2E)a}{\hbar^2}}{2(ka)}\sin\xi
=\cos\xi+\frac{\Lambda}{\xi}\sin\xi .
\end{aligned}
$$

（$\frac{2mc(U_0-2E)a}{\hbar^2}\big/2\to\Lambda$，$ka\to\xi$。）

> **【Dirac のくしの許されるエネルギー】**
> 
> $$-1\leqslant f(\xi)=\cos\xi+\frac{\Lambda}{\xi}\sin\xi\leqslant1,\qquad E=\frac{\hbar^2\xi^2}{2ma^2}$$
>

したがって $E$ の許される値はとびとびに現れる。

![図 20](/posts/quantum-mechanics-note-1/fig_20.png)

*図中の表記：右端点均为 = 右端点はいずれも、可行域 = 許容域、对应允许的能量值 = 許されるエネルギー値に対応*

![図 21](/posts/quantum-mechanics-note-1/fig_21.png)

*図中の表記：梳子能带结构 = くし型ポテンシャルのバンド構造、允带 = 許容帯、电子完全填满（满带） = 電子が完全に詰まっている（充満帯）、电子不完全填满（导带） = 電子が完全には詰まっていない（伝導帯）、禁带 = 禁制帯、或 = または、能隙 = エネルギーギャップ*

$E$ の許容帯の中では

$$
\cos Ka=f(ka)=\cos ka+\frac{\Lambda}{ka}\sin ka\qquad\Big(ka=\frac{\sqrt{2mEa^2}}{\hbar}\Big),
$$

から $K$ を求めることができる。$E=f(K)$ を**分散関係**（dispersion relation）と呼ぶ。

- 実軸全体に広がっている場合、バンド内のエネルギーは連続的に変化する；

- $N$ 周期分だけ広がっている場合、バンド内の準位は準連続であり、一本のバンドの準位の総数は $N$ である。

$\Rightarrow$ 固体物理で大きな役割を果たす。

---

## Part 3. 力学量の演算子表示、角運動量演算子

もう勉強しすぎて🤮しそう、もうハゲそう🤯、誰か助けて～

論文の締め切りが迫っていて、そろそろ手をつけないと本当に退学させられる🥶（🐦🐦=サボりの言い訳である🤨）

それから、読者の皆さんの「いいね」👍で、退学寸前の「華清」中退生をちょっと励ましてもらえるとうれしい😣

## Chapter 4　力学量を演算子で表す

### 4.1　演算子とその演算

**演算子**（operator）：**波動関数**に作用し、それを別の関数に変える操作。

基本的な力学量の演算子：$\hat{\vec r}=\vec r$，$\hat x=x$，$\hat y=y$，$\hat z=z$。運動量演算子 $\hat{\vec p}=-i\hbar\nabla$：

$$
\hat p_x=-i\hbar\frac{\partial}{\partial x},\qquad \hat p_y=-i\hbar\frac{\partial}{\partial y},\qquad \hat p_z=-i\hbar\frac{\partial}{\partial z} .
$$

古典的な力学量が $F=f(\vec r,\vec p)$ ならば、対応する演算子は

$$
\hat F=f(\hat{\vec r},\hat{\vec p})=f(\vec r,-i\hbar\nabla) .
$$

**注意**：

- ここで定義した演算子は「座標表示」における演算子である。

- 量子力学には古典的な定義をもたない物理量もある（パリティ、スピンなど）。それらの演算子は分析によって導入する必要がある。

**(a) 線形演算子**

$$
\hat A(c_1\psi_1+c_2\psi_2)=c_1(\hat A\psi_1)+c_2(\hat A\psi_2),
$$

例えば $\hat{\vec r}$、$\hat{\vec p}$。可観測量を表す演算子はすべて線形演算子である（状態の重ね合わせの原理と関係する）。例外：時間反転演算子、複素共役をとる演算子。

例：単位演算子 $I\psi=\psi$。

例：演算子の相等 $\hat A=\hat B\Leftrightarrow\forall\psi,\ \hat A\psi=\hat B\psi$。

**(b) 演算子の和** $\Rightarrow$ 交換法則、結合法則（行列と同様）。

**(c) 演算子の積** $\Rightarrow$ 結合法則、分配法則。

**(d) 逆演算子** $\Rightarrow$ $\hat O\hat O^{-1}=\hat O^{-1}\hat O=I$。

**(e) 演算子の関数** $\Rightarrow$ 多項式または収束するべき級数。

**(f) エルミート共役** $\hat A^\dagger$。定義は

$$
\int\psi^*(\hat F\phi)\,d\tau=\int(\hat F^\dagger\psi)^*\phi\,d\tau\qquad(\forall\psi,\phi),
$$

$$
(\hat F\hat G)^\dagger=\hat G^\dagger\hat F^\dagger,\qquad \hat A^\dagger=\tilde{\hat A}^*\quad(\sim\text{ は転置を表す}).
$$

$\hat F^\dagger=\hat F$ ならば、$\hat F$ は自己エルミート共役演算子であり、略して**エルミート演算子**（Hermitian operator）と呼ぶ。

**量子力学の基本交換関係**

$$
\begin{aligned}
x\hat p_x\psi&=-i\hbar x\frac{\partial}{\partial x}\psi &&\text{（$\hat p_x$ がまず $\psi$ に作用し、次に $x$ が作用する）}\\
\text{しかし}\quad \hat p_xx\psi&=-i\hbar\frac{\partial}{\partial x}(x\psi)=-i\hbar\psi-i\hbar x\frac{\partial}{\partial x}\psi &&\text{（$x$ がまず $\psi$ に作用し、次に $\hat p_x$ が作用する）}
\end{aligned}
$$

すると $(x\hat p_x-\hat p_xx)\psi=i\hbar\psi$。ここで $\psi$ は任意にとれるので、演算子について

$$
x\hat p_x-\hat p_xx=i\hbar .
$$

同様に $y\hat p_y-\hat p_yy=i\hbar$，$z\hat p_z-\hat p_zz=i\hbar$ も証明できる。

> **【まとめ：基本交換関係】**
> 
> $$x_\alpha\hat p_\beta-\hat p_\beta x_\alpha=i\hbar\delta_{\alpha\beta}$$
>
> これが量子力学における最も基本的な交換関係である。
>

**交換子**（commutator）$[\hat A,\hat B]=\hat A\hat B-\hat B\hat A$ を定義すると、上式は $[x_\alpha,\hat p_\beta]=i\hbar\delta_{\alpha\beta}$ と書き直せる。

$$
\begin{aligned}
&[\hat A,\hat B]=-[\hat B,\hat A]\qquad\text{（外積と同様）},\qquad [\hat A,\hat B+\hat C]=[\hat A,\hat B]+[\hat A,\hat C],\\
&[\hat A,\hat B\hat C]=\hat B[\hat A,\hat C]+[\hat A,\hat B]\hat C,\qquad [\hat A\hat B,\hat C]=\hat A[\hat B,\hat C]+[\hat A,\hat C]\hat B,\\
&[\hat A,[\hat B,\hat C]]+[\hat B,[\hat C,\hat A]]+[\hat C,[\hat A,\hat B]]=0\qquad\text{（Jacobi 恒等式）},\\
&[\hat p_x^2,\psi(x)]=\hat p_x[\hat p_x,\psi(x)] .
\end{aligned}
$$

**角運動量の交換関係**

演算子の定義 $\hat{\vec l}=\vec r\times\hat{\vec p}$：

$$
\begin{aligned}
\hat l_x&=y\hat p_z-z\hat p_y=-i\hbar\Big(y\frac{\partial}{\partial z}-z\frac{\partial}{\partial y}\Big),\\
\hat l_y&=z\hat p_x-x\hat p_z=-i\hbar\Big(z\frac{\partial}{\partial x}-x\frac{\partial}{\partial z}\Big),\\
\hat l_z&=x\hat p_y-y\hat p_x=-i\hbar\Big(x\frac{\partial}{\partial y}-y\frac{\partial}{\partial x}\Big),
\end{aligned}
$$

すると

$$
\begin{aligned}
[\hat l_x,x]&=0, & [\hat l_x,y]&=i\hbar z, & [\hat l_x,z]&=-i\hbar y,\\
[\hat l_y,x]&=-i\hbar z, & [\hat l_y,y]&=0, & [\hat l_y,z]&=i\hbar x,\\
[\hat l_z,x]&=i\hbar y, & [\hat l_z,y]&=-i\hbar x, & [\hat l_z,z]&=0 .
\end{aligned}
$$

まとめると

$$
[\hat l_\alpha,x_\beta]=\varepsilon_{\alpha\beta\gamma}\,i\hbar x_\gamma\qquad\text{（$\gamma$ は $\alpha$、$\beta$ のどちらとも異なるとみなす）}.
$$

同様に次が証明できる

$$
[\hat l_\alpha,\hat p_\beta]=\varepsilon_{\alpha\beta\gamma}\,i\hbar\hat p_\gamma,\qquad [\hat l_\alpha,\hat l_\beta]=\varepsilon_{\alpha\beta\gamma}\,i\hbar\hat l_\gamma,
$$

$$
\begin{aligned}
[\hat l_x,\hat l_x]&=0, & [\hat l_y,\hat l_y]&=0, & [\hat l_z,\hat l_z]&=0,\\
[\hat l_x,\hat l_y]&=i\hbar\hat l_z, & [\hat l_y,\hat l_z]&=i\hbar\hat l_x, & [\hat l_z,\hat l_x]&=i\hbar\hat l_y .
\end{aligned}
$$

$0$ でない三つの式はしばしば次のようにまとめて書かれる

> **【角運動量の交換関係】**
> 
> $$\hat{\vec l}\times\hat{\vec l}=i\hbar\hat{\vec l}$$
>

$$
\hat{\vec l}\times\hat{\vec l}=\begin{vmatrix}\vec i&\hat l_x&\hat l_x\\ \vec j&\hat l_y&\hat l_y\\ \vec k&\hat l_z&\hat l_z\end{vmatrix}
=\vec i\,[\hat l_y,\hat l_z]+\vec j\,[\hat l_z,\hat l_x]+\vec k\,[\hat l_x,\hat l_y]=i\hbar\hat{\vec l} .
$$

$\hat{\vec l}^{\,2}=\hat l_x^2+\hat l_y^2+\hat l_z^2$ と定義すると

$$
[\hat{\vec l}^{\,2},\hat l_\alpha]=0,\qquad\alpha=x,y,z .
$$

$$
\begin{aligned}
[\hat{\vec l}^{\,2},\hat l_x]&=[\hat l_x^2,\hat l_x]+[\hat l_y^2,\hat l_x]+[\hat l_z^2,\hat l_x]\\
&=\hat l_x[\hat l_x,\hat l_x]+[\hat l_x,\hat l_x]\hat l_x+\hat l_y[\hat l_y,\hat l_x]+[\hat l_y,\hat l_x]\hat l_y+\hat l_z[\hat l_z,\hat l_x]+[\hat l_z,\hat l_x]\hat l_z\\
&=i\hbar\big(-\hat l_y\hat l_z-\hat l_z\hat l_y+\hat l_z\hat l_y+\hat l_y\hat l_z\big)=0 .\qquad\#
\end{aligned}
$$

**球座標系では**、座標変換の関係

$$
\begin{cases}x=r\sin\theta\cos\varphi\\ y=r\sin\theta\sin\varphi\\ z=r\cos\theta\end{cases}\qquad
   \begin{cases}r=\sqrt{x^2+y^2+z^2}\\ \theta=\arctan\dfrac{\sqrt{x^2+y^2}}{z}\\ \varphi=\arctan\Big(\dfrac yx\Big)\end{cases}
$$

![図 22](/posts/quantum-mechanics-note-1/fig_22.png)

を用いると

$$
\begin{aligned}
\hat l_x&=-i\hbar\Big(y\frac{\partial}{\partial z}-z\frac{\partial}{\partial y}\Big)
=-i\hbar\Big(y\Big(\frac{\partial\theta}{\partial z}\frac{\partial}{\partial\theta}+\frac{\partial r}{\partial z}\frac{\partial}{\partial r}\Big)-z\Big(\frac{\partial\theta}{\partial y}\frac{\partial}{\partial\theta}+\frac{\partial r}{\partial y}\frac{\partial}{\partial r}+\frac{\partial\varphi}{\partial y}\frac{\partial}{\partial\varphi}\Big)\Big)\\
&=-i\hbar\Big[y\Big(\underbrace{\frac{1}{1+\frac{x^2+y^2}{z^2}}\cdot\Big(-\frac{\sqrt{x^2+y^2}}{z^2}\Big)}_{-\sin\theta/r}\frac{\partial}{\partial\theta}+\underbrace{\frac{z}{\sqrt{x^2+y^2+z^2}}}_{\cos\theta}\frac{\partial}{\partial r}\Big)\\
&\qquad-z\Big(\frac{1}{1+\frac{x^2+y^2}{z^2}}\frac1z\frac{y}{\sqrt{x^2+y^2}}\frac{\partial}{\partial\theta}+\underbrace{\frac{y}{\sqrt{x^2+y^2+z^2}}}_{\sin\theta\sin\varphi}\frac{\partial}{\partial r}+\underbrace{\frac{1}{1+(\frac yx)^2}\frac1x}_{\frac{x}{x^2+y^2}}\frac{\partial}{\partial\varphi}\Big)\Big]\\
&=-i\hbar\Big[r\sin\theta\sin\varphi\Big(-\frac1r\sin\theta\frac{\partial}{\partial\theta}+\cos\theta\frac{\partial}{\partial r}\Big)\\
&\qquad-r\cos\theta\Big(\frac1r\sin\varphi\cos\theta\frac{\partial}{\partial\theta}+\sin\theta\sin\varphi\frac{\partial}{\partial r}+\frac1r\frac{\cos\varphi}{\sin\theta}\frac{\partial}{\partial\varphi}\Big)\Big]\\
&=i\hbar\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big),
\end{aligned}
$$

ここで $\frac{1}{1+\frac{x^2+y^2}{z^2}}\frac1z\frac{y}{\sqrt{x^2+y^2}}=\frac{zy}{z^2+x^2+y^2}\frac{1}{\sqrt{x^2+y^2}}=\frac{r\cos\theta\cdot r\sin\theta\sin\varphi}{r^2\,r\sin\theta}=\frac1r\sin\varphi\cos\theta$； $\frac{x}{x^2+y^2}=\frac{r\sin\theta\cos\varphi}{r^2\sin^2\theta}=\frac1r\frac{\cos\varphi}{\sin\theta}$。

同様にして

$$
\hat l_y=i\hbar\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big),\qquad \hat l_z=-i\hbar\frac{\partial}{\partial\varphi} .
$$

次が証明できる

$$
\begin{aligned}
[\hat{\vec l},r^2]&=r[\hat{\vec l},r]+[\hat{\vec l},r]r=r(\hat{\vec l}r-r\hat{\vec l})+(\hat{\vec l}r-r\hat{\vec l})r=\hat{\vec l}r^2-r^2\hat{\vec l}=0,
\end{aligned}
$$

$$
[\hat{\vec l},\hat{\vec p}^{\,2}]=0,\qquad [\hat{\vec l},\vec r\cdot\hat{\vec p}]=0,\qquad [\hat{\vec l},V(r)]=0 .
$$

**運動エネルギー演算子**

$$
\hat T=\frac{\hat{\vec p}^{\,2}}{2m}=-\frac{\hbar^2}{2m}\Big(\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}\Big)=-\frac{\hbar^2}{2m}\ \cdots
$$

$$
\begin{aligned}
\frac{\partial}{\partial x}&=\frac{\partial r}{\partial x}\frac{\partial}{\partial r}+\frac{\partial\theta}{\partial x}\frac{\partial}{\partial\theta}+\frac{\partial\varphi}{\partial x}\frac{\partial}{\partial\varphi}
\\
&=\frac{x}{\sqrt{x^2+y^2+z^2}}\frac{\partial}{\partial r}+\frac{1}{1+\frac{x^2+y^2}{z^2}}\frac1z\frac{x}{\sqrt{x^2+y^2}}\frac{\partial}{\partial\theta}+\frac{1}{1+\frac{y^2}{x^2}}\Big(-\frac{y}{x^2}\Big)\frac{\partial}{\partial\varphi}\\
&=\sin\theta\cos\varphi\frac{\partial}{\partial r}+\frac{r\cos\theta\,r\sin\theta\cos\varphi}{r^2\cdot r\sin\theta}\frac{\partial}{\partial\theta}-\frac{r\sin\theta\sin\varphi}{r^2\sin^2\theta}\frac{\partial}{\partial\varphi}\\
&=\sin\theta\cos\varphi\frac{\partial}{\partial r}+\frac1r\cos\theta\cos\varphi\frac{\partial}{\partial\theta}-\frac1r\frac{\sin\varphi}{\sin\theta}\frac{\partial}{\partial\varphi},\\
\frac{\partial}{\partial y}&=\sin\theta\sin\varphi\frac{\partial}{\partial r}+\frac1r\cos\theta\sin\varphi\frac{\partial}{\partial\theta}+\frac1r\frac{\cos\varphi}{\sin\theta}\frac{\partial}{\partial\varphi},\\
\frac{\partial}{\partial z}&=\cos\theta\frac{\partial}{\partial r}+\frac{1}{1+\frac{x^2+y^2}{z^2}}\Big(-\frac{\sqrt{x^2+y^2}}{z^2}\Big)\frac{\partial}{\partial\theta}=\cos\theta\frac{\partial}{\partial r}-\frac1r\sin\theta\frac{\partial}{\partial\theta} .
\end{aligned}
$$

$$
\nabla^2=\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2},
$$

$$
\begin{aligned}
\frac{\partial^2}{\partial x^2}
&=\Big(\sin\theta\cos\varphi\,\partial_r+\frac1r\cos\theta\cos\varphi\,\partial_\theta-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big)\\
&\qquad\cdot\Big(\sin\theta\cos\varphi\,\partial_r+\frac1r\cos\theta\cos\varphi\,\partial_\theta-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big)\\
&=\sin^2\theta\cos^2\varphi\,\partial_{rr}+\sin\theta\cos\varphi\,\partial_r\Big(\frac1r\cos\theta\cos\varphi\,\partial_\theta\Big)\\
&\quad+\sin\theta\cos\varphi\,\partial_r\Big(-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big)\\
&\quad+\frac1r\cos\theta\cos\varphi\,\partial_\theta(\sin\theta\cos\varphi\,\partial_r)+\frac1r\cos\theta\cos\varphi\,\partial_\theta\Big(\frac1r\cos\theta\cos\varphi\,\partial_\theta\Big)\\
&\quad+\frac1r\cos\theta\cos\varphi\,\partial_\theta\Big(-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big)\\
&\quad-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi(\sin\theta\cos\varphi\,\partial_r)-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big(\frac1r\cos\theta\cos\varphi\,\partial_\theta\Big)\\
&\quad+\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big(\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big)\\
&=\sin^2\theta\cos^2\varphi\,\partial_{rr}+\Big(-\sin\theta\cos^2\varphi\cos\theta\frac1{r^2}\partial_\theta+\frac1r\sin\theta\cos^2\varphi\cos\theta\,\partial_{r\theta}\Big)\\
&\quad+\sin\varphi\cos\varphi\frac1{r^2}\partial_{r\varphi}+\Big(\frac1r\cos^2\theta\cos^2\varphi\,\partial_r+\frac1r\cos\theta\cos^2\varphi\sin\theta\,\partial_{r\theta}\Big)\\
&\quad+\Big(\frac1{r^2}\cos\theta\cos^2\varphi\sin\theta\,\partial_\theta+\frac1{r^2}\cos^2\theta\cos^2\varphi\,\partial_{\theta\theta}\Big)\\
&\quad+\Big(\frac1r\cos\theta\cos\varphi\,\frac1r\frac{\sin\varphi\cos\theta}{\sin^2\theta}\partial_\varphi-\frac1{r^2}\frac{\cos\theta\cos\varphi\sin\varphi}{\sin\theta}\partial_{\theta\varphi}\Big)\\
&\quad+\Big(\frac1r\sin^2\varphi\,\partial_\varphi\partial_r-\frac1r\sin\varphi\cos\varphi\,\partial_{\varphi r}\Big)\\
&\quad+\Big(\frac1{r^2}\frac{\sin^2\varphi}{\sin\theta}\cos\theta\,\partial_\theta-\frac1{r^2}\frac{\sin\varphi\cos\theta\cos\varphi}{\sin\theta}\partial_{\varphi\theta}\Big)+\Big(\cdots\Big)
\end{aligned}
$$

**直交曲線座標系における勾配・発散・回転**

$p=(x_1,x_2,x_3)$。$p=f(u_1,u_2,u_3)$ がパラメータ空間の領域 $D$ から $\mathbb R^3$ への写像であり、$x_i=x_i(u_1,u_2,u_3)$ で、さらに

- $f\in C^1(D)$，$f$ は単射；

- $\dfrac{\partial f}{\partial u_1}$、$\dfrac{\partial f}{\partial u_2}$、$\dfrac{\partial f}{\partial u_3}$ が互いに直交する；

- $\det Jf>0$，

ならば、$f$ によって $D$ と $f(D)$ の間に一対一で連続微分可能な可逆写像が定まる。$f(D)\subset\mathbb R^3$ もまた一つの領域であり、その任意の点 $p$ と $(u_1,u_2,u_3)\in D$ とを一対一に対応させることができる。このとき $(u_1,u_2,u_3)$ を点 $p$ の**曲線座標**（curvilinear coordinates）と呼ぶ。

$p=(x,y,z)$：

$$
(r,\theta,\varphi)\xrightarrow{\ f\ }(x,y,z),\qquad \begin{cases}x=r\sin\theta\cos\varphi\\ y=r\sin\theta\sin\varphi\\ z=r\cos\theta\end{cases}
$$

$$
\begin{gathered}
\frac{\partial f}{\partial r}=(\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta),\qquad
   \frac{\partial f}{\partial\theta}=(r\cos\theta\cos\varphi,\ r\cos\theta\sin\varphi,\ -r\sin\theta),\\
   \frac{\partial f}{\partial\varphi}=(-r\sin\theta\sin\varphi,\ r\sin\theta\cos\varphi,\ 0) .
\end{gathered}
$$

$$
\|h_i\|=\Big\|\frac{\partial f}{\partial u_i}\Big\|,\qquad\text{すると}\quad \frac{\partial f}{\partial u_i}=h_ie_i .
$$

![図 23](/posts/quantum-mechanics-note-1/fig_23.png)

*図中の表記：参数空间 = パラメータ空間、直角坐标系空间 = 直交座標系の空間*

$e_1,e_2,e_3$ は互いに直交する単位ベクトルであり、点とともに変化する正規直交右手系をなす。

**「勾配」**$\Phi$ を $f(D)$ 上で定義されたスカラー関数とする。直交座標系 $\mathbb R^3$ では、$\Phi$ の勾配 $\nabla\Phi$ はベクトル

$$
\nabla\Phi=\Big(\frac{\partial\Phi}{\partial x_1},\frac{\partial\Phi}{\partial x_2},\frac{\partial\Phi}{\partial x_3}\Big) .
$$

Q：直交座標 $(u_1,u_2,u_3)$ を用いると、どう表されるか？ $\nabla\Phi=\sum_{i=1}^3\lambda_ie_i$，$p=f(u_1,u_2,u_3)$ とおくと、

$$
dp=\sum_{i=1}^3\frac{\partial f}{\partial u_i}du_i=\sum_{i=1}^3h_i\,du_i\,e_i,
$$

すると

$$
\nabla\Phi\cdot dp=\sum_{i=1}^3\lambda_ih_i\,du_i\qquad\text{$\Leftarrow$ $p$ 方向の方向微分};
$$

一方で

$$
\nabla\Phi\cdot dp=\sum_{i=1}^3\frac{\partial\Phi}{\partial x_i}dx_i=d\Phi=\sum_{i=1}^3\frac{\partial\Phi}{\partial u_i}du_i\qquad\text{}\Leftarrow\text{ 全微分},
$$

したがって $\lambda_ih_i=\dfrac{\partial\Phi}{\partial u_i}$，$\lambda_i=\dfrac{1}{h_i}\dfrac{\partial\Phi}{\partial u_i}$，ゆえに

> **【直交曲線座標における勾配】**
> 
> $$\nabla\Phi=\sum_{i=1}^3\frac{1}{h_i}\frac{\partial\Phi}{\partial u_i}e_i$$
>

**補題：**

$$
\nabla u_i=\frac{e_i}{h_i},\qquad \nabla\times\frac{e_i}{h_i}=0,\qquad
   \nabla\cdot\frac{e_1}{h_2h_3}=\nabla\cdot\frac{e_2}{h_1h_3}=\nabla\cdot\frac{e_3}{h_1h_2}=0 ,
$$

$$
\nabla\cdot\frac{e_1}{h_2h_3}=\nabla\cdot\Big(\frac{e_2}{h_2}\times\frac{e_3}{h_3}\Big)=(\nabla\times a)\cdot b-(\nabla\times b)\cdot a=0 .
$$

**「発散」**$\vec F=F_1e_1+F_2e_2+F_3e_3$ はベクトル関数：

$$
(u_1,u_2,u_3)\xrightarrow{\ f\ }(x,y,z)\xrightarrow{\ F\ }(F_x,F_y,F_z),\qquad (u_1,u_2,u_3)\longrightarrow(F_1,F_2,F_3)\quad\text{（}f^{-1}\cdot F\cdot f\text{）}.
$$

$$
F_1e_1=F_1h_2h_3\frac{e_1}{h_2h_3}\qquad\text{（}\nabla\cdot(\varphi A)=\nabla\varphi\cdot A+\varphi\nabla\cdot A\text{）},
$$

$$
\begin{aligned}
\nabla\cdot(F_1e_1)&=\nabla\cdot\Big((F_1h_2h_3)\frac{e_1}{h_2h_3}\Big)=\nabla(F_1h_2h_3)\cdot\frac{e_1}{h_2h_3}+F_1h_2h_3\underbrace{\nabla\cdot\Big(\frac{e_1}{h_2h_3}\Big)}_{0}\\
&=\nabla(F_1h_2h_3)\cdot\frac{e_1}{h_2h_3}\\
&=\Big(\frac1{h_1}\frac{\partial}{\partial u_1}(F_1h_2h_3)e_1+\frac1{h_2}\frac{\partial}{\partial u_2}(F_1h_2h_3)e_2+\frac1{h_3}\frac{\partial}{\partial u_3}(F_1h_2h_3)e_3\Big)\cdot\frac{e_1}{h_2h_3}\\
&=\frac{1}{h_1h_2h_3}\frac{\partial(F_1h_2h_3)}{\partial u_1},
\end{aligned}
$$

（$\nabla\Phi=\sum\frac1{h_i}\frac{\partial\Phi}{\partial u_i}e_i$ を用いた。）すると

> **【直交曲線座標における発散】**
> 
> $$\nabla\cdot\vec F=\frac{1}{h_1h_2h_3}\Big(\frac{\partial(F_1h_2h_3)}{\partial u_1}+\frac{\partial(h_1F_2h_3)}{\partial u_2}+\frac{\partial(h_1h_2F_3)}{\partial u_3}\Big)$$
>

**「回転」**$\vec F=F_1e_1+F_2e_2+F_3e_3$，

$$
\nabla\times\vec F=\nabla\times(F_1e_1+F_2e_2+F_3e_3)=\nabla\times(F_1e_1)+\nabla\times(F_2e_2)+\nabla\times(F_3e_3)\qquad\text{（}\nabla\times\frac{e_i}{h_i}=0\text{）},
$$

$$
\begin{aligned}
\nabla\times(F_1e_1)&=\nabla\times\Big(F_1h_1\frac{e_1}{h_1}\Big)=\nabla(F_1h_1)\times\frac{e_1}{h_1}+F_1h_1\Big(\nabla\times\frac{e_1}{h_1}\Big)\\
&=\nabla(F_1h_1)\times\frac{e_1}{h_1}\qquad\text{（}\nabla\times(\varphi A)=\nabla\varphi\times A+\varphi\nabla\times A\text{）}\\
&=\Big(\frac1{h_1}\frac{\partial(F_1h_1)}{\partial u_1}e_1+\frac1{h_2}\frac{\partial(F_1h_1)}{\partial u_2}e_2+\frac1{h_3}\frac{\partial(F_1h_1)}{\partial u_3}e_3\Big)\times\frac{e_1}{h_1}\\
&=\frac{1}{h_1h_2h_3}\Big(\frac{\partial(F_1h_1)}{\partial u_3}(h_2e_2)-\frac{\partial(F_1h_1)}{\partial u_2}(h_3e_3)\Big) .
\end{aligned}
$$

すると

> **【直交曲線座標における回転】**
> 
> $$\nabla\times\vec F=\frac{1}{h_1h_2h_3}\begin{vmatrix}h_1e_1&h_2e_2&h_3e_3\\ \dfrac{\partial}{\partial u_1}&\dfrac{\partial}{\partial u_2}&\dfrac{\partial}{\partial u_3}\\ F_1h_1&F_2h_2&F_3h_3\end{vmatrix}$$
>

**「Laplace」**

$$
\begin{aligned}
\nabla^2\Phi&=\nabla\cdot(\nabla\Phi)=\nabla\cdot\Big(\frac1{h_1}\frac{\partial\Phi}{\partial u_1}e_1+\frac1{h_2}\frac{\partial\Phi}{\partial u_2}e_2+\frac1{h_3}\frac{\partial\Phi}{\partial u_3}e_3\Big)\\
&=\frac{1}{h_1h_2h_3}\Bigg(\frac{\partial\big(\frac1{h_1}\frac{\partial\Phi}{\partial u_1}h_2h_3\big)}{\partial u_1}+\frac{\partial\big(h_1\frac1{h_2}\frac{\partial\Phi}{\partial u_2}h_3\big)}{\partial u_2}+\frac{\partial\big(h_1h_2\frac1{h_3}\frac{\partial\Phi}{\partial u_3}\big)}{\partial u_3}\Bigg)
\end{aligned}
$$

> **【直交曲線座標における Laplace 演算子】**
> 
> $$\nabla^2\Phi=\frac{1}{h_1h_2h_3}\sum_{i=1}^3\frac{\partial}{\partial u_i}\Big(\frac{h_1h_2h_3}{h_i^2}\frac{\partial\Phi}{\partial u_i}\Big)$$
>

**例 1** 極座標系における Laplace 演算子　 $x=r\cos\theta$，$y=r\sin\theta$，

$$
\frac{\partial p}{\partial r}=(\cos\theta,\sin\theta),\qquad \frac{\partial p}{\partial\theta}=r(-\sin\theta,\cos\theta),\qquad \text{よって}\ \frac{\partial p}{\partial r}\cdot\frac{\partial p}{\partial\theta}=0,
$$

したがって極座標は**直交曲線座標**であり、$h_1=\big\|\frac{\partial p}{\partial r}\big\|=1$，$h_2=\big\|\frac{\partial p}{\partial\theta}\big\|=r$，

$$
\Delta\Phi=\frac{1}{h_1h_2}\Big(\frac{\partial}{\partial r}\Big(\frac{h_2}{h_1}\frac{\partial\Phi}{\partial r}\Big)+\frac{\partial}{\partial\theta}\Big(\frac{h_1}{h_2}\frac{\partial\Phi}{\partial\theta}\Big)\Big)
=\frac1r\Big(\frac{\partial}{\partial r}\Big(r\frac{\partial\Phi}{\partial r}\Big)+\frac{\partial}{\partial\theta}\Big(\frac1r\frac{\partial\Phi}{\partial\theta}\Big)\Big)
=\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial\Phi}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2\Phi}{\partial\theta^2} .
$$

**例 2** 円柱座標系　 $h_1=1$，$h_2=r$，$h_3=1$：

$$
\nabla\Phi=\frac{\partial\Phi}{\partial r}e_1+\frac1r\frac{\partial\Phi}{\partial\theta}e_2+\frac{\partial\Phi}{\partial z}e_3,\qquad
   \Delta\Phi=\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial\Phi}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2\Phi}{\partial\theta^2}+\frac{\partial^2\Phi}{\partial z^2} .
$$

**例 3** 球座標系　 $f:\begin{cases}x=r\sin\theta\cos\varphi\\ y=r\sin\theta\sin\varphi\\ z=r\cos\theta\end{cases}$

$$
\begin{aligned}
h_1&=\Big\|\frac{\partial f}{\partial r}\Big\|=\|(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta)\|=1,\\
h_2&=\Big\|\frac{\partial f}{\partial\theta}\Big\|=\|(r\cos\theta\cos\varphi,r\cos\theta\sin\varphi,-r\sin\theta)\|=r,\\
h_3&=\Big\|\frac{\partial f}{\partial\varphi}\Big\|=\|(-r\sin\theta\sin\varphi,r\sin\theta\cos\varphi,0)\|=r\sin\theta,
\end{aligned}
$$

$$
\begin{aligned}
\Delta\Phi&=\frac{1}{h_1h_2h_3}\Big(\frac{\partial}{\partial r}\Big(\frac{h_2h_3}{h_1}\frac{\partial\Phi}{\partial r}\Big)+\frac{\partial}{\partial\theta}\Big(\frac{h_1h_3}{h_2}\frac{\partial\Phi}{\partial\theta}\Big)+\frac{\partial}{\partial\varphi}\Big(\frac{h_1h_2}{h_3}\frac{\partial\Phi}{\partial\varphi}\Big)\Big)\\
&=\frac{1}{r^2\sin\theta}\Big(\sin\theta\frac{\partial}{\partial r}\Big(r^2\frac{\partial\Phi}{\partial r}\Big)+\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial\Phi}{\partial\theta}\Big)+\frac{1}{\sin\theta}\frac{\partial^2\Phi}{\partial\varphi^2}\Big)\\
&=\frac1{r^2}\Big(\frac{\partial}{\partial r}\Big(r^2\frac{\partial\Phi}{\partial r}\Big)+\frac1{\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial\Phi}{\partial\theta}\Big)+\frac1{\sin^2\theta}\frac{\partial^2\Phi}{\partial\varphi^2}\Big) .
\end{aligned}
$$

よって

$$
\hat T=\frac{\hat{\vec p}^{\,2}}{2m}=-\frac{\hbar^2}{2m}\Big(\frac1{r^2}\frac{\partial}{\partial r}r^2\frac{\partial}{\partial r}+\frac{1}{r^2\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{r^2\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big) .
$$

（欄外：$\hat l_x=i\hbar\big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\big)$，$\hat l_y=i\hbar\big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\big)$，$\hat l_z=-i\hbar\frac{\partial}{\partial\varphi}$。）

$$
\begin{aligned}
\hat{\vec l}^{\,2}&=\hat l_x^2+\hat l_y^2+\hat l_z^2\\
&=-\hbar^2\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big)\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big)\\
&\quad-\hbar^2\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big)\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big)-\hbar^2\frac{\partial^2}{\partial\varphi^2}\\
&=-\hbar^2\Big(\sin^2\varphi\frac{\partial^2}{\partial\theta^2}+\Big(-\frac{\sin\varphi}{\sin^2\theta}\cos\varphi\frac{\partial}{\partial\varphi}+\sin\varphi\cot\theta\cos\varphi\frac{\partial^2}{\partial\theta\partial\varphi}\Big)\\
&\qquad+\Big(\cot\theta\cos^2\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\cos\varphi\frac{\partial^2}{\partial\theta\partial\varphi}\Big)+\Big(-\cot^2\theta\cos\varphi\sin\varphi\frac{\partial}{\partial\varphi}+\cot^2\theta\cos^2\varphi\frac{\partial^2}{\partial\varphi^2}\Big)\Big)\\
&\quad-\hbar^2\Big(\cos^2\varphi\frac{\partial^2}{\partial\theta^2}+\Big(\frac{\sin\varphi}{\sin^2\theta}\cos\varphi\frac{\partial}{\partial\varphi}-\cot\theta\sin\varphi\cos\varphi\frac{\partial^2}{\partial\theta\partial\varphi}\Big)\\
&\qquad+\Big(\cot\theta\sin^2\varphi\frac{\partial}{\partial\theta}-\cot\theta\sin\varphi\cos\varphi\frac{\partial^2}{\partial\theta\partial\varphi}\Big)+\Big(\cot^2\theta\cos\varphi\sin\varphi\frac{\partial}{\partial\varphi}+\cot^2\theta\sin^2\varphi\frac{\partial^2}{\partial\varphi^2}\Big)\Big)\\
&\quad-\hbar^2\frac{\partial^2}{\partial\varphi^2}\\
&=-\hbar^2\Big(\frac{\partial^2}{\partial\theta^2}+\cot\theta\frac{\partial}{\partial\theta}+\frac{\partial^2}{\partial\varphi^2}+\cot^2\theta\frac{\partial^2}{\partial\varphi^2}\Big)\\
&=-\hbar^2\Big(\frac{1}{\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big) .
\end{aligned}
$$

各項をまとめると上式になる。よって

$$
\begin{aligned}
\hat T&=-\frac{\hbar^2}{2m}\Big(\frac1{r^2}\frac{\partial}{\partial r}r^2\frac{\partial}{\partial r}+\frac{1}{r^2\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{r^2\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big)
=-\frac{\hbar^2}{2m}\frac1{r^2}\frac{\partial}{\partial r}r^2\frac{\partial}{\partial r}+\frac{\hat{\vec l}^{\,2}}{2mr^2}\\
&=-\frac{\hbar^2}{2m}\frac1{r^2}\Big(2r\frac{\partial}{\partial r}+r^2\frac{\partial^2}{\partial r^2}\Big)+\frac{\hat{\vec l}^{\,2}}{2mr^2} .
\end{aligned}
$$

$$
\hat p_r\psi=-i\hbar\Big(\frac{\partial}{\partial r}+\frac1r\Big)\psi,
$$

$$
\begin{aligned}
\hat p_r^2\psi&=-\hbar^2\Big(\frac{\partial}{\partial r}+\frac1r\Big)\Big(\frac{\partial}{\partial r}+\frac1r\Big)\psi
=-\hbar^2\Big(\frac{\partial^2\psi}{\partial r^2}+\frac{\partial}{\partial r}\Big(\frac1r\psi\Big)+\frac1r\frac{\partial}{\partial r}\psi+\frac1{r^2}\psi\Big)\\
&=-\hbar^2\Big(\frac{\partial^2\psi}{\partial r^2}-\frac1{r^2}\psi+\frac1r\frac{\partial\psi}{\partial r}+\frac1r\frac{\partial}{\partial r}\psi+\frac1{r^2}\psi\Big)
=-\hbar^2\Big(\frac{\partial^2}{\partial r^2}+\frac2r\frac{\partial}{\partial r}\Big)\psi,
\end{aligned}
$$

すると

$$
\hat p_r^2=-\hbar^2\Big(\frac{\partial^2}{\partial r^2}+\frac2r\frac{\partial}{\partial r}\Big)=-\hbar^2\Big(\frac1{r^2}\frac{\partial}{\partial r}r^2\frac{\partial}{\partial r}\Big) .
$$

> **【運動エネルギー演算子（球座標）】**
> 
> $$\hat T=\frac{\hat p_r^2}{2m}+\frac{\hat{\vec l}^{\,2}}{2mr^2},\qquad \hat p_r=-i\hbar\Big(\frac{\partial}{\partial r}+\frac1r\Big)$$
>

**演算子の関数**

$$
F(x)=\sum_{n=0}^{\infty}\frac{F^{(n)}(0)}{n!}x^n,\qquad\text{と定義できる}\quad F(\hat A)=\sum_{n=0}^{\infty}\frac{F^{(n)}(0)}{n!}\hat A^n .
$$

例：$F(x)=e^{ax}=\sum_{n=0}^{\infty}\frac{a^n}{n!}x^n$ ならば $F\big(\frac{d}{dx}\big)=e^{a\frac{d}{dx}}=\sum_{n=0}^{\infty}\frac{a^n}{n!}\frac{d^n}{dx^n}$，よって

$$
e^{a\frac{d}{dx}}\psi(x)=\sum_{n=0}^{\infty}\frac{a^n}{n!}\frac{d^n}{dx^n}\psi(x)=\sum_{n=0}^{\infty}\frac{\psi^{(n)}(x)}{n!}a^n=\psi(x+a) .
$$

系を $x$ 方向に $a$ だけ並進させる……演算子

**多変数演算子の関数**も同様に定義できる。

$$
F^{(n,m)}(x,y)=\frac{\partial^n}{\partial x^n}\frac{\partial^m}{\partial y^m}F(x,y),
$$

$F(x,y)=\sum_{n=0}^{\infty}\sum_{m=0}^{\infty}\dfrac{F^{(n,m)}(0,0)}{n!\,m!}x^ny^m$ であるから、次のように定義できる

$$
F(\hat A,\hat B)=\sum_{n=0}^{\infty}\sum_{m=0}^{\infty}\frac{F^{(n,m)}(0,0)}{n!\,m!}\hat A^n\hat B^m .
$$

量子系における任意の二つの波動関数（状態）$\psi$ と $\varphi$ の「**スカラー積**（scalar product）」を定義する：

$$
(\psi,\varphi)=\int d\tau\,\psi^*\varphi,\qquad d\tau\text{ は座標空間の体積要素}.
$$

次が証明できる

$$
\begin{cases}(\psi,\psi)\geqslant0\\ (\psi,\varphi)^*=(\varphi,\psi)\\ (\psi,c_1\varphi_1+c_2\varphi_2)=c_1(\psi,\varphi_1)+c_2(\psi,\varphi_2)\\ (c_1\psi_1+c_2\psi_2,\varphi)=c_1^*(\psi_1,\varphi)+c_2^*(\psi_2,\varphi)\end{cases}
$$

**転置演算子**：$\hat A$ の転置を $\tilde A$ と定義する，

$$
\text{定義}\quad \int d\tau\,\psi^*\hat A\varphi=\int d\tau\,\varphi\tilde A\psi^*,\qquad\text{すなわち}\quad (\psi,\hat A\varphi)=(\varphi^*,\tilde A\psi^*),
$$

$\psi,\varphi$ は任意にとった二つの波動関数である。

例：$\widetilde{\dfrac{\partial}{\partial x}}=-\dfrac{\partial}{\partial x}$。

*証明.*

$$
\begin{aligned}
\Big(\psi,\frac{\partial}{\partial x}\varphi\Big)&=\int_{-\infty}^{+\infty}dx\,\psi^*\frac{\partial}{\partial x}\varphi
=\psi^*\varphi\Big|_{-\infty}^{+\infty}-\int_{-\infty}^{+\infty}dx\,\varphi\frac{\partial}{\partial x}\psi^*\\
&=-\int_{-\infty}^{+\infty}dx\,(\varphi^*)^*\frac{\partial}{\partial x}\psi^*\qquad\text{（$|x|\to\infty$ で $\psi\to0$ となることを用いた）}\\
&=\Big(\varphi^*,-\frac{\partial}{\partial x}\psi^*\Big),
\end{aligned}
$$

すると $\displaystyle\int_{-\infty}^{+\infty}dx\,\psi^*\Big(\widetilde{\frac{\partial}{\partial x}}+\frac{\partial}{\partial x}\Big)\varphi=0$。$\varphi,\psi$ は任意なので $\widetilde{\dfrac{\partial}{\partial x}}+\dfrac{\partial}{\partial x}=0$。 $\square$

これより、座標表示では $\tilde p_x=-\hat p_x$ であることが示せる。また $\widetilde{(\hat A\hat B)}=\tilde B\tilde A$ も証明できる。

**複素共役演算子とエルミート共役演算子**

**定義**（$\hat A^*$）：$\hat A^*\psi=(\hat A\psi^*)^*$。座標表示では、$\hat A$ の表式に含まれるすべての量をその複素共役に置き換えればよい。例：

$$
\hat p^*=(-i\hbar\nabla)^*=i\hbar\nabla=-\hat p
$$

（表示に依存する。運動量表示では $p^*=p$）。

**定義**（エルミート共役）：

$$
(\psi,\hat A^\dagger\varphi)=(\hat A\psi,\varphi)\qquad\text{（}(\psi,\hat A\varphi)=(\varphi^*,\tilde A\psi^*)\text{）},
$$

$$
(\psi,\hat A^\dagger\varphi)=(\hat A\psi,\varphi)=(\varphi,\hat A\psi)^*=(\varphi^*,\hat A^*\psi^*)=(\psi,\tilde A^*\varphi),
$$

ゆえに $\hat A^\dagger=\tilde A^*$，$(\hat A\hat B\hat C\cdots)^\dagger=\cdots\hat C^\dagger\hat B^\dagger\hat A^\dagger$。

**エルミート演算子**（自己共役演算子）：$(\psi,\hat A\varphi)=(\hat A\psi,\varphi)$，$\hat A^\dagger=\hat A$。

$\vec r(x,y,z)$、$\vec p(p_x,p_y,p_z)$、$\vec l(l_x,l_y,l_z)$、$V(x)$（実）はいずれもエルミート演算子であることが証明できる。$[\hat A,\hat B]=0$ のときに限り、エルミート演算子 $\hat A$、$\hat B$ の積はエルミート演算子となる。

> **【定理】**
>
> 系のどんな状態でも（任意の波動関数 $\psi$ に対して）、エルミート演算子の平均値は必ず実数である。

*証明.* $\bar A=(\psi,\hat A\psi)=(\psi,\hat A^\dagger\psi)=(\hat A\psi,\psi)=\bar A^*$。 $\square$

> **【定理（逆）】**
>
> どんな状態でも平均値が実数となる演算子は、必ずエルミート演算子である。

$\forall\psi$，$\bar A=\bar A^*$，$(\psi,\hat A\psi)=(\hat A\psi,\psi)$。$\psi=\psi_1+c\psi_2$ とおく：

$$
\begin{aligned}
&\big(\psi_1+c\psi_2,\hat A(\psi_1+c\psi_2)\big)=\big(\hat A(\psi_1+c\psi_2),\psi_1+c\psi_2\big)\\
\Leftrightarrow\ &(\psi_1,\hat A\psi_1)+c^*(\psi_2,\hat A\psi_1)+c(\psi_1,\hat A\psi_2)+|c|^2(\psi_2,\hat A\psi_2)\\
&=(\hat A\psi_1,\psi_1)+c^*(\hat A\psi_2,\psi_1)+c(\hat A\psi_1,\psi_2)+|c|^2(\hat A\psi_2,\psi_2) .
\end{aligned}
$$

$\bar A$ がどんな場合にも実数ならば

$$
(\psi_1,\hat A\psi_1)=(\psi_1,\hat A\psi_1)^*=(\hat A\psi_1,\psi_1),\qquad (\psi_2,\hat A\psi_2)=(\hat A\psi_2,\psi_2),
$$

すると

$$
c^*(\psi_1,\hat A\psi_2)+c(\psi_1,\hat A\psi_2)=c^*(\hat A\psi_2,\psi_1)+c(\hat A\psi_1,\psi_2),
$$

すなわち

$$
c\big[(\psi_1,\hat A\psi_2)-(\hat A\psi_1,\psi_2)\big]=c^*\big[(\hat A\psi_2,\psi_1)-(\psi_2,\hat A\psi_1)\big].
$$

$c=1$，$c=i$ とおくと、二つの方程式が得られる

$$
\Rightarrow\ (\psi_1,\hat A\psi_2)=(\hat A\psi_1,\psi_2),\qquad (\hat A\psi_2,\psi_1)=(\psi_2,\hat A\psi_1)\ \Rightarrow\ \hat A=\hat A^\dagger .
$$

実験で観測される量は、どんな状態でも平均値が実数であることが要求されるので、対応する演算子はエルミート演算子でなければならない。

**系**：$\overline{A^2}=(\psi,\hat A^2\psi)=(\hat A\psi,\hat A\psi)\ge0$。

### エルミート演算子の固有値と固有関数

ゆらぎ：

$$
\overline{\Delta A^2}=\overline{(\hat A-\bar A)^2}=\int\psi^*(\hat A-\bar A)^2\psi\,d\tau .
$$

$\hat A$ はエルミート演算子なので $\bar A$ は必ず実数であり、したがって $\Delta\hat A=\hat A-\bar A$ もエルミート演算子である。すると

$$
\overline{\Delta A^2}=\int\big|(\hat A-\bar A)\psi\big|^2d\tau\ge0 .
$$

系がある特別な状態にあり $\overline{\Delta A^2}=0$、すなわち $A$ を測定して得られうる結果がただ一つであるとする。この特別な状態関数を $\psi$ とすると

$$
\int\big|(\hat A-\bar A)\psi\big|^2d\tau=0\ \Rightarrow\ (\hat A-\bar A)\psi=0
$$

あるいは $\hat A\psi=\text{定数}\times\psi$，すなわち

>
> $$\hat A\psi_n=A_n\psi_n\qquad(A_n:\ \text{固有値},\ \psi_n:\ \text{固有状態}).$$
>

$\psi_n$ はさらにいくつかの物理的な要請を満たす必要がある。$\bar A=(\psi_n,\hat A\psi_n)=A_n(\psi_n,\psi_n)=A_n$（$\psi_n$ は規格化済み）。

> **【定理 1】**
>
> エルミート演算子の固有値は必ず実数である。

> **【定理 2（直交性定理）】**
>
> エルミート演算子の異なる固有値に属する固有関数は互いに直交する。

*証明.* $\hat A\psi_m=A_m\psi_m$，$\hat A\psi_n=A_n\psi_n$，$A_m\ne A_n$ とする。複素共役をとると $\hat A^*\psi_m^*=A_m^*\psi_m^*=A_m\psi_m^*$，ゆえに

$$
(\hat A\psi_m,\psi_n)=A_m(\psi_m,\psi_n),
$$

一方、左辺 $=(\psi_m,\hat A\psi_n)=A_n(\psi_m,\psi_n)$。したがって $(A_m-A_n)(\psi_m,\psi_n)=0$ であり、$A_m\ne A_n$ なので $(\psi_m,\psi_n)=0$。 $\square$

**例：角運動量の $z$ 成分**

$\hat l_z=-i\hbar\,\partial/\partial\varphi$，固有方程式

$$
-i\hbar\frac{\partial}{\partial\varphi}\psi=l_z'\psi\ \Rightarrow\ \frac{\partial\ln\psi}{\partial\varphi}=\frac{i\,l_z'}{\hbar},\qquad \ln\psi=\frac{i\,l_z'}{\hbar}\varphi+C',\qquad \psi=C\,e^{i l_z'\varphi/\hbar},
$$

$C$ は規格化定数である。

境界条件：$\varphi\to\varphi+2\pi$ のとき系は元の位置に戻るので、$\psi(\varphi+2\pi)=\psi(\varphi)$，

$$
\Rightarrow\ e^{i l_z'2\pi/\hbar}=1,\qquad\text{すなわち}\quad l_z'=m\hbar,\quad m=0,\pm1,\pm2,\cdots
$$

すなわち $l_z'$ の固有値は量子化されている（境界条件によって決まる）。対応する固有状態は $\psi=C\,e^{im\varphi}$。規格化：

$$
\int_0^{2\pi}|\psi|^2d\varphi=|C|^2\,2\pi=1,\qquad C=\frac{1}{\sqrt{2\pi}},
$$

すなわち

$$
\psi_m(\varphi)=\frac{1}{\sqrt{2\pi}}e^{im\varphi},\qquad m=0,\pm1,\pm2,\cdots
$$

直交規格性 $(\psi_m,\psi_n)=\delta_{mn}$ は容易に証明できる。

**例：平面回転子：エネルギー固有値と固有状態**

$z$ 軸のまわりを回転する平面回転子を考えると、Hamilton 演算子は

$$
\hat H=\frac{\hat l_z^2}{2I}=-\frac{\hbar^2}{2I}\frac{\partial^2}{\partial\varphi^2}\qquad\text{（Hamilton 演算子は特別な Hermite 演算子である）}
$$

エネルギー固有方程式

$$
-\frac{\hbar^2}{2I}\frac{\partial^2}{\partial\varphi^2}\psi=E\psi\ \Rightarrow\ \frac{\partial^2\psi}{\partial\varphi^2}=-\frac{2IE}{\hbar^2}\psi .
$$

$\psi=C\,e^{\pm i\sqrt{2IE/\hbar^2}\,\varphi}$ であることは容易に確かめられる，

$$
\psi(\varphi+2\pi)=\psi(\varphi)\ \Rightarrow\ \sqrt{\frac{2IE}{\hbar^2}}=\frac{l_z'}{\hbar}=m,\quad m=0,\pm1,\cdots,\qquad E_m=\frac{m^2\hbar^2}{2I},
$$

上の例と同じである。

$E_m$ は $m^2$ にのみ依存し、一つのエネルギー固有値 $E_m$ に対して二つの固有状態 $\psi_m=\frac{1}{\sqrt{2\pi}}e^{\pm i|m|\varphi}$ がある $\Rightarrow$ 準位は二重に縮退している。

$\hat H\psi=E\psi$ の解は $\sin m\varphi$、$\cos m\varphi$ でもよい。エネルギー固有値問題では準位の縮退が生じる。例えば $E_m$ に対して $\psi\sim e^{im\varphi},e^{-im\varphi}$ があれば、$\frac12e^{im\varphi}+\frac12e^{-im\varphi}=\cos m\varphi$ は同じ固有値のもとでの線形結合であり、$\hat H\psi=E_m\psi$ を満たす。

しかし $\sin m\varphi$、$\cos m\varphi$ は $\hat l_z$ の固有状態ではない！$\Rightarrow$ **他の物理量**を使ってエネルギー固有状態を**分類**できる！

**例：運動量 $\hat p_x=-i\hbar\,\partial/\partial x$**

固有方程式 $\hat p_x\psi=p_x'\psi$：

$$
\Rightarrow\ -i\hbar\frac{\partial}{\partial x}\psi=p_x'\psi\ \Rightarrow\ \psi=C\,e^{ip_x'x/\hbar}.
$$

粒子の位置が制限されていなければ、$p_x'$ はあらゆる実数値をとりうる

$$
\Big(\hat p_x^\dagger=\widetilde{(\hat p_x^*)}=\widetilde{\Big(i\hbar\frac{\partial}{\partial x}\Big)}=-i\hbar\frac{\partial}{\partial x}=\hat p_x,\ \text{Hermite 演算子}\Big).
$$

$\psi=C\,e^{ip_x'x/\hbar}$ は平面波であり、規格化できない。しかし慣例として次のようにとる

$$
\psi_{p_x'}(x)=\frac{1}{\sqrt{2\pi\hbar}}e^{ip_x'x/\hbar},\qquad\text{s.t.}\quad \int_{-\infty}^{+\infty}\psi_{p_x'}^*\,\psi_{p_x''}\,dx=\delta(p_x'-p_x'') .
$$

**例：1 次元自由粒子：エネルギー固有状態**

$$
\hat H\psi=E\psi\ \Rightarrow\ -\frac{\hbar^2}{2m}\frac{\partial^2}{\partial x^2}\psi=E\psi\ \Rightarrow\ \psi_E(x)\sim e^{\pm ikx},\qquad k=\sqrt{2mE}/\hbar,
$$

$$
E=\frac{\hbar^2k^2}{2m}=\frac{2\pi^2p_x'^2}{m},
$$

二重に縮退した状態が現れる。

### 縮退と同時固有関数

力学量（例えばエネルギー）の固有値問題では、しばしば**固有状態の縮退**が現れる（系の対称性と関係する）：

$$
\hat A\psi_{n\alpha}=A_n\psi_{n\alpha},\qquad \alpha=1,2,\cdots,f_n .
$$

固有値 $A_n$ に $f_n$ 個の固有状態があるとき、$f_n$ 重に縮退しているという。適当な線形結合をとって互いに直交させられることが証明できる。次のようにおく

$$
\phi_{n\beta}=\sum_{\alpha=1}^{f_n}a_{\beta\alpha}\psi_{n\alpha}\qquad\text{（}a_{\beta\alpha}\text{：係数）},
$$

$a_{\beta\alpha}$ を、$(\phi_{n\beta},\phi_{n\beta'})=\delta_{\beta\beta'}$ となるように選ぶ。これは $\frac12f_n(f_n-1)+f_n=\frac12f_n(f_n+1)$ 個の条件を課すが、$a_{\beta\alpha}$ は $f_n^2$ 個あるので、直交規格化された縮退状態は常に見つけられる。線形代数では Gram–Schmidt の直交化がよく使われる。

よくある問題では、$\hat A$ 以外の力学量 $\hat B$ を用いて固有値を分類できる。例えば $\hat H$ と $\hat p_x$、$\hat l_z$。このとき直交性の問題は**自動的に解決する**（$\hat A$ については同じ固有値でも $\hat B$ については固有値が異なり、$\hat B$ の固有値が異なる $\psi$ どうしは直交するからである）。

これは複数の力学量の**同時固有状態**（simultaneous eigenstate）に関わる。例：$\hat H$ と $\hat l_z$，$\hat H$ と $\hat p_x$ には、同時に確定した値をもつ状態関数 $\psi$ がある。

### 4.3 同時固有関数

$\hat A$ の固有状態 $\psi_A$ のもとでは、$A$ の測定値には**ゆらぎがない**。

Q：では $\psi_A$ のもとで $\hat B$ を測るとどうなるか？ゆらぎはないだろうか？

A：そうとは限らない。例えば $x$、$p_x$ には不確定性関係がある。

**分析**：異なる力学量 $A$、$B$ があるとする。次を考える

$$
I(\xi)=\int\big|\xi\hat A\psi+i\hat B\psi\big|^2d\tau\ge0,\qquad \psi:\ \forall\ \text{量子状態},\quad \xi:\ \forall\ \text{実パラメータ}.
$$

$\hat A$、$\hat B$ はいずれもエルミート演算子である（平均値は必ず実数），

$$
\begin{aligned}
I(\xi)&=(\xi\hat A\psi+i\hat B\psi,\ \xi\hat A\psi+i\hat B\psi)\\
&=\xi^2(\hat A\psi,\hat A\psi)+i\xi(\hat A\psi,\hat B\psi)-i\xi(\hat B\psi,\hat A\psi)+(\hat B\psi,\hat B\psi)\\
&=\xi^2(\psi,\hat A^2\psi)+i\xi\big(\psi,[\hat A,\hat B]\psi\big)+(\psi,\hat B^2\psi)\qquad(\hat A,\hat B\ \text{Hermite}).
\end{aligned}
$$

$\hat C=[\hat A,\hat B]/i$ を導入する。なぜなら

$$
\hat C^\dagger=\Big(\frac{\hat A\hat B-\hat B\hat A}{i}\Big)^\dagger=\frac{\hat B^\dagger\hat A^\dagger-\hat A^\dagger\hat B^\dagger}{-i}=\frac{\hat B\hat A-\hat A\hat B}{-i}=\frac{\hat A\hat B-\hat B\hat A}{i}=\hat C \qquad(\hat A,\hat B\ \text{Hermite}),
$$

ゆえに $\hat C$ は Hermite 演算子であり、したがって $\bar C$ は実数である。

$$
\begin{aligned}
I(\xi)&=\xi^2\,\overline{A^2}-\xi\,\bar C+\overline{B^2}\\
&=\overline{A^2}\Big(\xi-\frac{\bar C}{2\overline{A^2}}\Big)^2+\Big(\overline{B^2}-\frac{\bar C^2}{4\overline{A^2}}\Big)\ge0 .
\end{aligned}
$$

$\xi$ は任意なので、次のようにおく

$$
I(\xi)_{\min}=I\Big(\xi=\frac{\bar C}{2\overline{A^2}}\Big)=\overline{B^2}-\frac{\bar C^2}{4\overline{A^2}}\ge0
$$

（$\hat C$ は Hermite、$\bar C$ は実数なので、この $\xi$ は実数である），すなわち $\overline{A^2}\cdot\overline{B^2}\ge\frac14\bar C^2$ であり、これは次のように表される

$$
\sqrt{\overline{A^2}\cdot\overline{B^2}}\ge\frac12|\bar C|=\frac12\big|\overline{[\hat A,\hat B]}\big|\qquad\text{（}|\cdot|\text{：絶対値）}.
$$

上式は任意の Hermite 演算子 $\hat A$、$\hat B$ について成り立つ。次のようにおくと

$$
\hat A\to\Delta\hat A=\hat A-\bar A,\qquad \hat B\to\Delta\hat B=\hat B-\bar B,
$$

すると

$$
\sqrt{\overline{(\Delta A)^2}\cdot\overline{(\Delta B)^2}}\ge\frac12\big|\overline{[\hat A,\hat B]}\big| ,
$$

しばしば次のように略記する

> **【不確定性関係】**
> 
> $$\Delta A\cdot\Delta B\ge\frac12\big|\overline{[\hat A,\hat B]}\big|$$
>

これが**不確定性関係**（uncertainty relation）である。

$\hat A=x$，$\hat B=\hat p_x$，$[x,p_x]=i\hbar$ とすると

$$
\Delta x\cdot\Delta p_x\ge\frac12\big|[x,p_x]\big|=\frac{\hbar}{2}=\frac{h}{4\pi}.
$$

ゆえに $A$、$B$ が交換しなければ、$\Delta A$、$\Delta B$ は同時に零にはなれない。すなわち $A$ と $B$ は同時に確定させられない（$\overline{[\hat A,\hat B]}=0$ となる特別な状態は例外となりうる）。

$[\hat A,\hat B]=0$ ならば、$\exists\,\psi$：$\Delta A=0$ かつ $\Delta B=0$ を同時に満たす。すなわち両者の**同時固有状態**を見つけることができる。

**例：運動量 $\hat{\vec p}(\hat p_x,\hat p_y,\hat p_z)$ の同時固有状態**

$[\hat p_\alpha,\hat p_\beta]=0$ なので、$(\hat p_x,\hat p_y,\hat p_z)$ は同時固有状態をもちうる。それが平面波

$$
\psi_{\vec p}(\vec r)=\psi_{p_x}(x)\psi_{p_y}(y)\psi_{p_z}(z)=\frac{1}{(2\pi\hbar)^{3/2}}e^{i(p_xx+p_yy+p_zz)/\hbar}=\frac{1}{(2\pi\hbar)^{3/2}}e^{i\vec p\cdot\vec r/\hbar},
$$

であり、固有値 $\vec p(p_x,p_y,p_z)$ に対応する。

**例：$\vec r(x,y,z)$ の同時固有状態**

$[x_\alpha,x_\beta]=0$ なので、

$$
x\psi=x_0\psi,\qquad (x-x_0)\psi=0\quad\&\quad\int|\psi|^2dx=1\ \Rightarrow\ \psi=\delta(x-x_0).
$$

すると

$$
\psi_{x_0y_0z_0}(\vec r)=\delta(\vec r-\vec r_0)=\delta(x-x_0)\,\delta(y-y_0)\,\delta(z-z_0).
$$

**不確定性原理**：

$$
\Delta A\,\Delta B\ge\frac12\big|\langle \psi|[A,B]|\psi\rangle\big|,
$$

ここで

$$
\Delta X=\sqrt{\langle \psi|X^2|\psi\rangle-\langle \psi|X|\psi\rangle^2}=\sqrt{\overline{X^2}-\bar X^2}
$$

は $X$ の不確定さ（二乗平均平方根偏差）である。

**4.3.2 $(\hat l^2,\hat l_z)$ の同時固有状態、球面調和関数**

角運動量の三成分は互いに交換しないので、一般には同時固有状態をもたない。しかし $[\hat l^2,\hat l_\alpha]=0$（$\alpha=x,y,z$）なので、$\hat l^2$ と $\hat l_\alpha$ の同時固有状態は見つけられる。

球座標：

$$
\hat l^2=-\hbar^2\Big[\frac{1}{\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big]=-\frac{\hbar^2}{\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\hat l_z^2 .
$$

$[\hat l^2,\hat l_z]=0$ なので、$\hat l^2$ の固有関数として $\hat l_z$ の固有関数をとることができる

$$
\psi_m(\varphi)=\frac{1}{\sqrt{2\pi}}e^{im\varphi},\qquad m=0,\pm1,\cdots
$$

このとき $\hat l^2$ の固有関数はすでに変数分離されている。すなわち $Y(\theta,\varphi)=\Theta(\theta)\psi_m(\varphi)$ とおき、固有方程式に代入する

$$
\hat l^2\,Y(\theta,\varphi)=\lambda\hbar^2\,Y(\theta,\varphi),
$$

$\lambda\hbar^2$ は $\hat l^2$ の固有値である。すると

$$
\begin{aligned}
&-\frac{\hbar^2}{\sin\theta}\frac{d}{d\theta}\Big(\sin\theta\frac{d}{d\theta}\Theta(\theta)\psi_m(\varphi)\Big)+\frac{1}{\sin^2\theta}\hat l_z^2\,\Theta(\theta)\psi_m(\varphi)=\lambda\hbar^2\,\Theta(\theta)\psi_m(\varphi)\\
\Rightarrow\ &-\frac{\hbar^2}{\sin\theta}\frac{d}{d\theta}\Big(\sin\theta\frac{d}{d\theta}\Theta\Big)\psi_m(\varphi)+\frac{m^2\hbar^2\psi_m(\varphi)}{\sin^2\theta}\Theta(\theta)=\lambda\hbar^2\,\Theta(\theta)\psi_m(\varphi)\\
\Rightarrow\ &\frac{1}{\sin\theta}\frac{d}{d\theta}\Big(\frac{\sin^2\theta}{\sin\theta}\frac{d}{d\theta}\Theta\Big)+\Big(\lambda-\frac{m^2}{\sin^2\theta}\Big)\Theta=0,\qquad 0\le\theta\le\pi .
\end{aligned}
$$

$\xi=\cos\theta$（$|\xi|\le1$）とおくと

$$
\frac{d}{d\xi}\Big((1-\xi^2)\frac{d\Theta}{d\xi}\Big)+\Big(\lambda-\frac{m^2}{1-\xi^2}\Big)\Theta=0,
$$

すなわち

$$
(1-\xi^2)\frac{d^2\Theta}{d\xi^2}-2\xi\frac{d\Theta}{d\xi}+\Big(\lambda-\frac{m^2}{1-\xi^2}\Big)\Theta=0 .
$$

これは**ルジャンドル陪微分方程式**（associated Legendre equation）である。

$\lambda=l(l+1)$，$l=0,1,2,\cdots$ のとき、方程式は多項式解をもつことが証明できる（もう一方の解は無限級数）。

$m=0$ のとき、上の方程式は Legendre 方程式になる。級数解法で Legendre 方程式を解く

$$
(1-x^2)y''-2xy'+\lambda y=0 .
$$

$y=\sum_{k=0}^\infty c_kx^k$ とおくと

$$
\begin{aligned}
&(1-x^2)\sum_{k=0}^\infty k(k-1)c_kx^{k-2}-2x\sum_{k=0}^\infty kc_kx^{k-1}+\lambda\sum_{k=0}^\infty c_kx^k=0\\
\Rightarrow\ &\sum_{k=0}^\infty(k+1)(k+2)c_{k+2}x^k-\sum_{k=0}^\infty k(k-1)c_kx^k-\sum_{k=0}^\infty2kc_kx^k+\sum_{k=0}^\infty\lambda c_kx^k=0\\
\Rightarrow\ &\sum_{k=0}^\infty\big[(k+1)(k+2)c_{k+2}-\big(k(k-1)+2k-\lambda\big)c_k\big]x^k=0\\
\Rightarrow\ &(k+1)(k+2)c_{k+2}=\big[k(k+1)-\lambda\big]c_k\\
\Rightarrow\ &c_{k+2}=\frac{k(k+1)-\lambda}{(k+1)(k+2)}c_k ,
\end{aligned}
$$

$c_0\to c_2\to c_4\to\cdots$，$c_1\to c_3\to\cdots$ から、二つの線形独立な解が得られる

$$
\begin{cases} y_1(x)=c_0+c_2x^2+c_4x^4+\cdots\\ y_2(x)=c_1x+c_3x^3+c_5x^5+\cdots \end{cases}
$$

確定特異点（$x=\pm1$）の近傍での振る舞いを調べる：

$$
k\to\infty:\quad \frac{c_{k+2}}{c_k}\sim\frac{k}{k+2}\sim1-\frac2k .
$$

$k=2m$ に対して $\dfrac{c_{k+2}}{c_k}\sim1-\dfrac1m$ であり、これは

$$
\ln(1-x^2)=\sum_{m=1}^\infty-\frac1m x^{2m}\qquad\Big(\ln(1-x)\sim\sum_{m=1}^\infty-\frac1mx^m\Big)
$$

の Taylor 展開の隣り合う係数の比と同じである。すると $|x|\to1$ で $y_1(x)\to C\ln(1-x^2)\to\infty$。同様に $y_2(x)\to\infty$。このような解は**有界性の条件を満たさない**ので、級数が途中で切れること $\Rightarrow$ 有限次の多項式であることが要求される。

$\lambda=l(l+1)$，$l=0,1,2,\cdots$ のとき、$c_{l+2},c_{l+4},\cdots$ はすべて 0 となり、$y_1$、$y_2$ のどちらか一方が途中で切れて $l$ 次多項式になる：$l$ が奇数 $\Rightarrow$ $y_2$ が切れる；$l$ が偶数 $\Rightarrow$ $y_1$ が切れる。

通常、最高次の項 $x^l$ の係数を次のようにとる

$$
c_l=\frac{(2l)!}{2^l\,(l!)^2},
$$

すると

> **【Legendre 多項式】**
> 
> $$P_l(x)=\sum_{k=0}^{[l/2]}\frac{(-1)^k(2l-2k)!}{2^l\,k!\,(l-k)!\,(l-2k)!}\,x^{l-2k}$$
>

明らかに $P_l(-x)=(-1)^lP_l(x)$：$l$ が奇数 $\Rightarrow$ $P_l$ は奇関数；$l$ が偶数 $\Rightarrow$ $P_l$ は偶関数。

$$
P_0(x)=1,\qquad P_1(x)=x,\qquad P_2(x)=\frac12(3x^2-1),\qquad P_3(x)=\frac52x^3-\frac32x .
$$

$$
P_l(x)=\frac{1}{2^l\,l!}\frac{d^l}{dx^l}(x^2-1)^l\qquad\text{(Rodrigues)}
$$

母関数

$$
\big[1-2xt+t^2\big]^{-1/2}=\sum_{l=0}^\infty P_l(x)\,t^l .
$$

$P_l(x)$ の直交性の公式が成り立つ

$$
\int_{-1}^{+1}P_l(x)P_{l'}(x)\,dx=\frac{2}{2l+1}\delta_{ll'} .
$$

**$P_l$ の漸化式**

$$
\begin{aligned}
&(l+1)P_{l+1}-(2l+1)xP_l+lP_{l-1}=0,\\
&xP_l'-P_{l-1}'=lP_l,\\
&P_{l+1}'=xP_l'+(l+1)P_l,\\
&P_{l+1}'-P_{l-1}'=(2l+1)P_l,\\
&(x^2-1)P_l'=xlP_l-lP_{l-1},\\
&(2l+1)(x^2-1)P_l'=l(l+1)(P_{l+1}-P_{l-1}).
\end{aligned}
$$

**Legendre 陪多項式**

$$
(1-x^2)y''-2xy'+\Big(\lambda-\frac{m^2}{1-x^2}\Big)y=0 .
$$

$x=+1$ の近傍での振る舞い：$z=1-x$ とおく，

$$
z(2-z)\frac{d^2y}{dz^2}+2(1-z)\frac{dy}{dz}+\Big(\lambda-\frac{m^2}{z(2-z)}\Big)y=0
$$

$$
\Rightarrow\ \frac{d^2y}{dz^2}+\frac{2(1-z)}{z(2-z)}\frac{dy}{dz}+\Big[\frac{\lambda}{z(2-z)}-\frac{m^2}{z^2(2-z)^2}\Big]y=0 .
$$

$z\approx0$ のとき、上式は次のようになる

$$
\frac{d^2y}{dz^2}+\frac1z\frac{dy}{dz}-\frac{m^2}{4z^2}y=0 .
$$

$y=z^s$ とおくと $s(s-1)+s-\frac{m^2}{4}=0$ となり、$s=\pm\frac{|m|}{2}$ を得る。しかし $z\approx0$ のとき $y\propto z^{-|m|/2}\to\infty$ となるので、$z\approx0$ では

$$
y\propto z^{|m|/2}=(1-x)^{|m|/2} .
$$

同様に $x=-1$ では $y\propto(1+x)^{|m|/2}$。そこで方程式の解を次のように表す

$$
y=(1+x)^{|m|/2}(1-x)^{|m|/2}v(x)=(1-x^2)^{|m|/2}v(x),
$$

代入し、$a=|m|/2$ と書くと，

$$
\begin{aligned}
\Rightarrow\ &(1-x^2)\frac{d^2}{dx^2}\big((1-x^2)^{a}v(x)\big)-2x\frac{d}{dx}\big((1-x^2)^{a}v(x)\big)+\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{a}v(x)=0\\
\Rightarrow\ &(1-x^2)\frac{d}{dx}\Big(\frac{|m|}{2}(1-x^2)^{a-1}(-2x)v(x)+(1-x^2)^{a}v'(x)\Big)\\
&-2x\Big(\frac{|m|}{2}(1-x^2)^{a-1}(-2x)v(x)+(1-x^2)^{a}v'(x)\Big)+\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{a}v(x)=0\\
\Rightarrow\ &(1-x^2)\Big[\frac{|m|}{2}\frac{|m|-2}{2}(1-x^2)^{a-2}(-2x)^2v(x)+\frac{|m|}{2}(1-x^2)^{a-1}(-2)v(x)\\
&\quad+\frac{|m|}{2}(1-x^2)^{a-1}(-2x)v'(x)+\frac{|m|}{2}(1-x^2)^{a-1}(-2x)v'(x)+(1-x^2)^{a}v''(x)\Big]\\
&-2x\Big(\frac{|m|}{2}(1-x^2)^{a-1}(-2x)v(x)+(1-x^2)^{a}v'(x)\Big)+\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{a}v(x)=0 .
\end{aligned}
$$

$v$、$v'$、$v''$ について整理する：

$$
\begin{aligned}
&\Big[\big(m^2{-2|m|}\big)(1-x^2)^{a-1}x^2-|m|(1-x^2)^{a}{+2|m|}\,x^2(1-x^2)^{a-1}+\lambda(1-x^2)^{a}-m^2(1-x^2)^{a-1}\Big]v(x)\\
&+\Big(-2|m|(1-x^2)^{a}x-2x(1-x^2)^{a}\Big)v'(x)+(1-x^2)^{a+1}v''(x)=0
\end{aligned}
$$

したがって

$$
\begin{aligned}
\Rightarrow\ &\big(\lambda-|m|-m^2\big)(1-x^2)^{a}v-2(|m|+1)\,x\,(1-x^2)^{a}v'+(1-x^2)(1-x^2)^{a}v''=0\\
\Rightarrow\ &(1-x^2)v''-2(|m|+1)xv'+\big[\lambda-|m|(|m|+1)\big]v=0 . \qquad(1)
\end{aligned}
$$

$x$ で微分すると

$$
(1-x^2)v'''-2(|m|+2)xv''+\big[\lambda-(|m|+1)(|m|+2)\big]v'=0 . \qquad(2)
$$

(1)(2) を比べると、$|m|\to(|m|+1)$，$v\to v'$ と置き換えただけであることがわかる。$m=0$ のとき (1) は Legendre 方程式そのものなので、(1) は Legendre 方程式を $|m|$ 回微分して得られる。すると

$$
v(x)=\frac{d^{|m|}}{dx^{|m|}}P_l(x),
$$

すると

>
> $$P_l^{|m|}(x)=(1-x^2)^{|m|/2}\frac{d^{|m|}}{dx^{|m|}}P_l(x) .$$
>

Rodrigues の公式 $P_l(x)=\frac{1}{2^l\,l!}\frac{d^l}{dx^l}(x^2-1)^l$ より、$m\ge0$ に対して

$$
\Rightarrow\ P_l^{|m|}=\frac{1}{2^l\,l!}(1-x^2)^{|m|/2}\frac{d^{m+l}}{dx^{m+l}}(x^2-1)^l .
$$

次が証明できる

$$
P_l^{-m}(x)=(-1)^m\frac{(l-m)!}{(l+m)!}P_l^m(x) .
$$

直交性

$$
\int_{-1}^{+1}P_l^m(x)P_{l'}^m(x)\,dx=\frac{(l+m)!}{(l-m)!}\frac{2}{2l+1}\delta_{ll'} .
$$

**球面調和関数**

> **【球面調和関数】**
> 
> $$Y_{lm}(\theta,\varphi)=(-1)^m\sqrt{\frac{2l+1}{4\pi}\frac{(l-m)!}{(l+m)!}}\,P_l^m(\cos\theta)\,e^{im\varphi},\qquad l=0,1,2,\cdots,\quad m=l,l-1,\cdots,-l$$
>

これを**球面調和関数**（spherical harmonic function）と呼び、$(\hat l^2,\hat l_z)$ の同時固有関数である。

## 参考文献

1.  曾谨言. *量子力学教程*. 北京: 科学出版社.
