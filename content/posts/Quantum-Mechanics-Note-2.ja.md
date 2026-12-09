---
title: "😃量子力学ノート(2)｜ハイゼンベルク描像、中心力場問題、WKB近似法、散乱理論"
date: 2020-05-08T20:58:30+08:00
draft: false
math: true
tags: ["Quantum Mechanics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 ハイゼンベルク描像、中心力場問題

2か月ぶりの更新である。その間に中間試験があり、論文と格闘し……先延ばし癖はろくなものではない。それでも「量力」（量子力学と「身の丈に合わせる」をかけたダジャレ）を合言葉に、量子力学をかじり続けている☹️ とりあえず画像を貼って記録しておく。一緒に頑張ろう🤘

<!--more-->

**手書き原稿（PDF）：**[qm_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qm_02/qm_02_handwritten.pdf)

**LaTeX 組版版（PDF）：**[qm_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qm_02/qm_02_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/139096177>

---

**$P_l(x)$ の直交性の公式**

$$
\int_{-1}^{+1}P_l(x)P_{l'}(x)\,dx=\frac{2}{2l+1}\,\delta_{ll'}
$$

**$P_l$ の漸化式**

$$
\begin{aligned} &(l+1)P_{l+1}-(2l+1)xP_l+lP_{l-1}=0\\ &xP_l'-P_{l-1}'=lP_l\\ &P_{l+1}'=xP_l'+(l+1)P_l\\ &P_{l+1}'-P_{l-1}'=(2l+1)P_l\\ &(x^2-1)P_l'=xlP_l-lP_{l-1}\\ &(2l+1)(x^2-1)P_l'=l(l+1)(P_{l+1}-P_{l-1}) \end{aligned}
$$

## ルジャンドル陪多項式

$$
(1-x^2)y''-2xy'+\Big(\lambda-\frac{m^2}{1-x^2}\Big)y=0
$$

$x=+1$ 近傍での振る舞い：$z=1-x$ とおくと、

$$
z(2-z)\frac{d^2y}{dz^2}+2(1-z)\frac{dy}{dz}+\Big(\lambda-\frac{m^2}{z(2-z)}\Big)y=0
$$

$$
\Rightarrow\quad \frac{d^2y}{dz^2}+\frac{2(1-z)}{z(2-z)}\frac{dy}{dz}+\Big[\frac{\lambda}{z(2-z)}-\frac{m^2}{z^2(2-z)^2}\Big]y=0
$$

$z\approx0$ のとき上式は

$$
\frac{d^2y}{dz^2}+\frac1z\frac{dy}{dz}-\frac{m^2}{4z^2}y=0 .
$$

となる。$y=z^s$ とおくと $s(s-1)+s-\dfrac{m^2}{4}=0$、よって $s=\pm\dfrac{|m|}{2}$ を得る。

しかし $z\approx0$ のとき $y\propto z^{-|m|/2}\to\infty$ となる。したがって $z\approx0$ では $y\propto z^{|m|/2}=(1-x)^{|m|/2}$ である。

同様に $x=-1$ では $y\propto(1+x)^{|m|/2}$ である。そこで方程式の解を次のように表す：

$$
y=(1+x)^{\frac{|m|}{2}}(1-x)^{\frac{|m|}{2}}v(x)=(1-x^2)^{\frac{|m|}{2}}v(x)
$$

$$
\begin{aligned} \Rightarrow\ &(1-x^2)\frac{d^2}{dx^2}\Big((1-x^2)^{\frac{|m|}{2}}v(x)\Big)-2x\frac{d}{dx}\Big((1-x^2)^{\frac{|m|}{2}}v(x)\Big) +\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{\frac{|m|}{2}}v(x)=0\\ \Rightarrow\ &(1-x^2)\frac{d}{dx}\Big(\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2x)v(x)+(1-x^2)^{\frac{|m|}{2}}v'(x)\Big)\\ &-2x\Big(\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2x)v(x)+(1-x^2)^{\frac{|m|}{2}}v'(x)\Big) +\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{\frac{|m|}{2}}v(x)=0\\ \Rightarrow\ &(1-x^2)\Big[\frac{|m|}{2}\frac{|m|-2}{2}(1-x^2)^{\frac{|m|}{2}-2}(-2x)^2v(x)+\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2)v(x)\\ &\qquad+\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2x)v'(x)+\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2x)v'(x)+(1-x^2)^{\frac{|m|}{2}}v''(x)\Big]\\ &-2x\Big(\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2x)v(x)+(1-x^2)^{\frac{|m|}{2}}v'(x)\Big) +\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{\frac{|m|}{2}}v(x)=0 \end{aligned}
$$

整理すると

$$
\begin{aligned} &\Big[(m^2-2|m|)(1-x^2)^{\frac{|m|}{2}-1}x^2-|m|(1-x^2)^{\frac{|m|}{2}}+2|m|x^2(1-x^2)^{\frac{|m|}{2}-1}\\ &\qquad +\lambda(1-x^2)^{\frac{|m|}{2}}-m^2(1-x^2)^{\frac{|m|}{2}-1}\Big]v(x)\\ &+\Big(-2|m|(1-x^2)^{\frac{|m|}{2}}x-2x(1-x^2)^{\frac{|m|}{2}}\Big)v'(x)+(1-x^2)^{\frac{|m|}{2}+1}v''(x) \end{aligned}
$$

$$
\begin{aligned} \Rightarrow\ &(\lambda-|m|-m^2)(1-x^2)^{\frac{|m|}{2}}v-2(|m|+1)x(1-x^2)^{\frac{|m|}{2}}v'+(1-x^2)(1-x^2)^{\frac{|m|}{2}}v''=0\\ \Rightarrow\ &(1-x^2)v''-2(|m|+1)xv'+\big[\lambda-|m|(|m|+1)\big]v=0 \qquad(1) \end{aligned}
$$

$x$ で微分すると：

$$
(1-x^2)v'''-2(|m|+2)xv''+\big[\lambda-(|m|+1)(|m|+2)\big]v'=0 \qquad(2)
$$

(1)(2) を比べると、$|m|\to(|m|+1)$、$v\to v'$ と置き換えただけであることがわかる。

$m=0$ のとき (1) はルジャンドル方程式そのものである。よって (1) はルジャンドル方程式を $|m|$ 回微分して得られ、したがって

$$
v(x)=\frac{d^{|m|}}{dx^{|m|}}P_l(x),\qquad\text{then}\quad P_l^{|m|}=(1-x^2)^{\frac{|m|}{2}}\frac{d^{|m|}}{dx^{|m|}}P_l(x).
$$

Rodrigues の公式より

$$
P_l(x)=\frac{1}{2^l\,l!}\frac{d^l}{dx^l}(x^2-1)^l ,
$$

$m\ge0$ に対して、

$$
\Rightarrow\quad P_l^{|m|}=\frac{1}{2^l\,l!}(1-x^2)^{\frac{|m|}{2}}\frac{d^{m+l}}{dx^{m+l}}(x^2-1)^l .
$$

次が証明できる：

$$
P_l^{-m}(x)=(-1)^m\frac{(l-m)!}{(l+m)!}P_l^m(x).
$$

> **【ルジャンドル陪関数の直交性】**
> 
> $$\int_{-1}^{+1}P_l^m(x)P_{l'}^m(x)\,dx=\frac{(l+m)!}{(l-m)!}\,\frac{2}{2l+1}\,\delta_{ll'}$$
>

## 球面調和関数

> **【球面調和関数】**
> 
> $$Y_{lm}(\theta,\varphi)=(-1)^m\sqrt{\frac{2l+1}{4\pi}\frac{(l-m)!}{(l+m)!}}\,P_l^m(\cos\theta)\,e^{im\varphi},\qquad l=0,1,2,\cdots,\quad m=l,l-1,\cdots,-l$$
>
> を**球面調和関数**（spherical harmonic function）と呼ぶ。これは $(\hat l^2,\hat l_z)$ の同時固有関数である。
>

$\hat l^2$ と $\hat l_z$ の固有値はいずれも量子化されている：$l$ は**軌道角運動量量子数**（orbital angular momentum quantum number）、$m$ は**磁気量子数**（magnetic quantum number）である。

$l$ を与えても $\hat l^2$ の固有関数は一意に定まらず、$(2l+1)$ 個の縮退状態がある。$Y_{lm}$ は $\hat l_z$ の固有値を用いてこれらの縮退状態を区別する。

## 4.3.3　可換な力学量の完全系（CSCO）

（complete set of commuting observables）

多自由度系 $\Rightarrow$ 縮退。

互いに可換な一組の物理量 $\hat A\,(\hat A_1,\hat A_2,\cdots)$ を用いて、一組の量子数 $\alpha$ を与えれば縮退が解け、系のとりうる状態が一意に定まるようにする。

$$
\forall\psi:\quad \psi=\sum_\alpha a_\alpha\psi_\alpha,\qquad a_\alpha=(\psi_\alpha,\psi),
$$

$|a_\alpha|^2$ は状態 $\psi$ において $A$ を測定して結果 $A_\alpha$ を得る確率である。

完全系に含まれる力学量の数は（一般に）：古典力学の自由度 $+$ 純粋に量子力学的な追加の自由度（e.g. パリティ、スピン）。

選び方は一意ではない。e.g. 三次元空間中のスピンのない粒子なら $\{\hat x,\hat y,\hat z\}$ を選んでもよいし、$\{\hat p_x,\hat p_y,\hat p_z\}$ を選んでもよい。

**保存量の完全系** CSCCO（a complete set of commuting conserved observables）：一般に系のハミルトニアンを含む（$\partial H/\partial t=0$ のとき）。

$H$ を含む保存量の完全系の同時固有状態は必ず定常状態であり（$\psi_\alpha$ は時間に依存しない）、対応する量子数を**よい量子数**（good quantum number）と呼ぶ。この展開のもとでは $|a_\alpha|^2$ は時間とともに変化しない。

> **【可換な力学量の完全系（CSCO）】**
>
> もし $\exists$（存在する）互いに独立かつ互いに可換なエルミート演算子の組 $\hat A\,(\hat A_1,\hat A_2,\cdots)$ があり、その同時固有状態を $\psi_\alpha$（$\alpha$ は完全な量子数の組）と記すとする。一組の量子数 $\alpha$ を与えれば系のとりうる状態が一意に定まる（座標のように）とき、$(\hat A_1,\hat A_2,\cdots)$ は **可換な可観測量の完全系**（complete set of commuting observables, CSCO）、あるいは可換な力学量の完全系、略して力学量の完全系をなすという。

状態の重ね合わせの原理により、系の任意の状態 $\psi$ は $\{\psi_\alpha\}$ で展開できる：

$$
\psi=\sum_\alpha a_\alpha\psi_\alpha .
$$

$\psi_\alpha$ の正規直交性を用いると $a_\alpha=(\psi_\alpha,\psi)$ である。$|a_\alpha|^2$ は状態 $\psi$ において力学量 $A$ を測定して $A_\alpha$ を得る確率である（ここでは量子数 $\alpha$、すなわち力学量の値 $A_\alpha$ は離散的に変化すると仮定している）。座標表示、運動量表示での展開も同様である。

系のハミルトニアンが時間 $t$ をあらわに含まなければ $\partial H/\partial t=0$ であり、$H$ は保存量である。さらに CSCO が $H$ を含むなら、完全系の各力学量はすべて保存量となる（すべての $\psi$ が $H$ の固有状態であるから $\psi$ は $t$ によらず、よって $t$ は CSCO のすべての力学量と無関係である）。

このとき CSCO を**可換な保存量の完全系**（a complete set of commuting conserved observables, CSCCO）と呼ぶ。CSCCO の $H$ を含む同時固有状態は必ず定常状態であり、対応する量子数 $\Rightarrow$ よい量子数。この展開のもとで $|a_\alpha|^2$ は時間とともに変化しない（ただし $a_\alpha$ には位相 $e^{i\varphi}$ の変化がありうる）。

**例 1** 一次元調和振動子　 $H$（ハミルトニアン）それ自身が CSCO をなす。エネルギー固有関数 $\psi_n(x)$（すなわち同時固有状態）は正規直交な完全関数系をなす。一次元調和振動子の任意の状態は $\{\psi_n\}_{n=0}^{\infty}$ で展開でき、$\psi(x)=\sum_n a_n\psi_n$ となる。

**例 2** 一次元運動する粒子　 運動量固有状態（平面波）は $\psi_p(x)\sim e^{ipx/\hbar}$ である。Fourier 展開の定理により、任意の二乗可積分な波動関数はこれで展開できる：

$$
\psi(x)=\frac{1}{(2\pi\hbar)^{1/2}}\int_{-\infty}^{+\infty}\varphi(p)\,e^{ipx/\hbar}\,dp ,
$$

よって運動量 $p$ は一次元粒子の力学量の完全系をなす。

**例 3** 三次元自由粒子　 $H=\hat{\vec p}^{\,2}/2m$、$[\hat{\vec p},H]=0$：

$$
[\hat{\vec p},H]=\hat{\vec p}\,\frac{\hat{\vec p}^{\,2}}{2m}-\frac{\hat{\vec p}^{\,2}}{2m}\,\hat{\vec p}=0 .
$$

運動量 $\vec p$ は保存量であり、$\vec p$ の三成分 $(p_x,p_y,p_z)$ は CSCO をなし、しかも CSCCO でもある。それらの同時固有関数（固有値は $\vec p$、$-\infty< p_x,p_y,p_z<+\infty$（実数））は $\psi_{\vec p}(\vec r)\sim e^{i\vec p\cdot\vec r/\hbar}$ である。任意の波動関数 $\psi(\vec r)$（二乗可積分）は次のように展開できる：

$$
\psi(\vec r)=\frac{1}{(2\pi\hbar)^{3/2}}\int\varphi(\vec p)\,e^{i\vec p\cdot\vec r/\hbar}\,d^3p .
$$

一次元自由粒子と同様に、座標 $\vec r\,(x,y,z)$ も CSCO をなすが、CSCCO ではない。

**例 4** 三次元中心力場 $V(r)$ 中の粒子

$$
H=\frac{\vec p^{\,2}}{2m}+V(r)=-\frac{\hbar^2}{2m}\nabla^2+V(r).
$$

$[\vec l,H]=0$ が示せるので、角運動量 $\vec l$ は保存する。$(H,\vec l^{\,2},l_z)$ は CSCO をなし、しかも CSCCO である。注意：$(p_x,p_y,p_z)$、$(x,y,z)$ はそれぞれ CSCO をなすが、いずれも CSCCO ではない。

**補足：**

1.  CSCO は最小の集合に限る。すなわち CSCO から可観測量を一つでも取り除けば、もはや系の CSCO ではなくなる；

2.  CSCO に含まれる可観測量の数は一般に系の自由度の数に等しい（それより多いこともある）；

3.  与えられた系に対して複数の CSCO、CSCCO が見つかることが多い。CSCCO のメンバーの選び方は系の対称性に関わる。

系の量子状態を互いに可換な力学量の完全系で展開するには、完全性の問題が絡む。

> **【李政道（T. D. Lee）】**
>
> $\hat H$ を系のあるエルミート演算子とし、任意の状態 $\psi$ に対して $(\psi,\hat H\psi)/(\psi,\psi)$ が下に有界だが上に有界でないならば、$\hat H$ の固有状態の集合（縮退、すなわち同じ固有値をもつものがありうる）は系の状態空間の完全系をなす。

注目すべき点が二つある：

1.  現実の物理系のハミルトニアン $\hat H$ はすべてエルミート演算子であるべきで（エネルギー固有値が実であることを保証する）、しかも下に有界であるべきである。よって系の任意の量子状態は、$\hat H$ を含むある CSCCO の同時固有状態の完全系でつねに展開できる。

2.  $\hat H$ に縮退があるときは、$\hat H$ を含む CSCCO が必要であり、その固有値によって量子状態を決定する。

> **【量子力学の基本仮定の一つ】**
>
> 量子系の可観測量（力学量）は線形エルミート演算子で記述できる。

（基本仮定の正しさは実験によって判定される）

意味：

1.  $\psi$ が与えられたとき、$\bar A$（力学量の平均値）$=\dfrac{(\psi,\hat A\psi)}{(\psi,\psi)}$；

2.  実験で $A$ を観測したとき、とりうる値 $A'$ は $\hat A$ のある固有値である。$A'$ は実数でなければならないので、$\hat A$ は Hermite 演算子である；

3.  力学量の間の関係 $\to$ 演算子の間の関係で表す：$[\hat A,\hat B]=0$ なら同時に確定した観測値をもちうる；$[\hat A,\hat B]\neq0$ ならそうはいかない$\cdots$

$H$ が $t$ をあらわに含まない系（エネルギー保存）では：もし $[\hat A,H]=0$ なら $A$ は保存量であり、そうでなければ保存量ではない。

## 4.4　連続スペクトルの固有関数の「規格化」

$$
\begin{array}{cc} \text{力学量} & \text{固有値}\\ \hline \vec r & \text{連続}\\ \vec p & \text{連続}\\ \vec l & \text{離散}\\ H & \text{連続 or 離散} \end{array}
$$

**連続スペクトルの固有関数は規格化できない！**

e.g. 運動量の固有値方程式

$$
\hat{\vec p}\,\psi_{\vec p}=\vec p\,\psi_{\vec p},\qquad \hat{\vec p}=-i\hbar\nabla ,
$$

よって $\psi_{\vec p}\sim e^{i\vec p\cdot\vec r/\hbar}$、すなわち $\psi_{\vec p}(\vec r)=Ce^{i\vec p\cdot\vec r/\hbar}$ であり、これは互いに可換な 3 つの演算子 $\{\hat p_x,\hat p_y,\hat p_z\}$ の縮退を解いた同時固有関数である。

3-D 自由粒子は自由度 3 なので、$\{\hat p_x,\hat p_y,\hat p_z\}$ は CSCO である。固有値スペクトル $\Rightarrow$ 連続スペクトル：

$$
\int_{\mathbb R^3}|\psi_{\vec p}(\vec r)|^2\,d^3r=|C|^2\int_{\mathbb R^3}d^3r=\infty ,
$$

$\psi_{\vec p}$ は規格化できない！

**$\delta$ 関数規格化**

$$
\int_{-\infty}^{+\infty}f(x)\,\delta(x-x_0)\,dx=f(x_0).
$$

ここで

$$
f(x_0)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}dx\int_{-\infty}^{+\infty}dk\,f(x)\,e^{ik(x-x_0)} ,
$$

$$
f(x')\ \Rightarrow\ \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}dx'\,f(x')\,e^{-ikx'}\ \Rightarrow\ \frac{1}{2\pi}\int_{-\infty}^{+\infty}dk\,e^{ik(x-x')}\int_{-\infty}^{+\infty}f(x')\,dx' ,
$$

であるから

$$
\delta(x-x_0)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}dk\,e^{ik(x-x_0)} .
$$

$$
\int_{\infty}\psi^*_{\vec p'}(\vec r)\,\psi_{\vec p}(\vec r)\,d^3r=\delta^3(\vec p-\vec p') ,
$$

さらに

$$
\int_{\infty}e^{i(\vec p-\vec p')\cdot\vec r/\hbar}\,d^3r=(2\pi\hbar)^3\,\delta^3(\vec p-\vec p'),
$$

よって $C=\dfrac{1}{(2\pi\hbar)^{3/2}}$ と取れる（位相 $e^{i\delta}$ は無視した）。こうして

$$
\begin{aligned} \text{1-D:}\quad &(\psi_{p'},\psi_{p''})=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dx\,e^{i(p''-p')x/\hbar}=\delta(p''-p'),\\ \text{3-D:}\quad &(\psi_{\vec p'},\psi_{\vec p''})=\frac{1}{(2\pi\hbar)^3}\int_{\mathbb R^3}d^3x\,e^{i(\vec p''-\vec p')\cdot\vec r/\hbar}=\delta^3(\vec p''-\vec p'). \end{aligned}
$$

$$
\begin{aligned} \Psi(x,t)&=\int_\infty\Phi(p,t)\,\psi_p(x)\,dp=\int_\infty\Phi(p,t)\frac{1}{\sqrt{2\pi\hbar}}e^{ipx/\hbar}\,dp,\\ \Phi(p,t)&=\int_\infty\Psi(x,t)\,\psi_p^*(x)\,dx=\int_\infty\Psi(x,t)\frac{1}{\sqrt{2\pi\hbar}}e^{-ipx/\hbar}\,dx . \end{aligned}
$$

$\Phi(p,t)$、$\Psi(x,t)$：連続スペクトルの展開係数。$|\Phi(p,t)|^2$ は運動量の確率密度を与える。

**座標固有状態の規格化：**$x$ の固有状態は $\psi_{x'}(x)=\delta(x-x')$ であり、よって

$$
(\psi_{x'},\psi_{x''})=\int_{\mathbb R}\delta(x-x')\,\delta(x-x'')\,dx=\delta(x'-x'').
$$

もし

$$
i\hbar\frac{\partial\Psi}{\partial t}=\Big(-\frac{\hbar^2}{2m}\frac{\partial^2}{\partial x^2}+V(x)\Big)\Psi ,
$$

ならば

> **【運動量空間の Schrödinger 方程式】**
> 
> $$i\hbar\frac{\partial\Phi}{\partial t}=\Big(\frac{p^2}{2m}+V\big(i\hbar\tfrac{\partial}{\partial p}\big)\Big)\Phi$$
>
> $i\hbar\,\partial/\partial p$：運動量空間における座標演算子。
>

**箱規格化**

平面波の「規格化」には、まず粒子を有限の空間 $[-\frac L2,\frac L2]$ に閉じ込め、その後 $L\to\infty$ とすればよい。$\hat p_x=-i\hbar\frac{\partial}{\partial x}$ がエルミート演算子であることを保証するには、波動関数が**周期境界条件**を満たすことが要求される。

エルミート演算子の定義 $(\varphi,\hat p\psi)=(\hat p\varphi,\psi)$ より

$$
\int_{-L/2}^{L/2}dx\,\varphi^*\frac{\hbar}{i}\frac{\partial}{\partial x}\psi=\int_{-L/2}^{L/2}dx\Big(\frac{\hbar}{i}\frac{\partial}{\partial x}\varphi\Big)^*\psi ,
$$

よって

$$
\int_{-L/2}^{L/2}dx\,\frac{\partial}{\partial x}(\varphi^*\psi)=0,\qquad\text{then}\quad \varphi^*\psi\Big|_{-L/2}^{L/2}=0,
$$

すなわち $\varphi^*(\frac L2)\psi(\frac L2)=\varphi^*(-\frac L2)\psi(-\frac L2)$（$\forall\varphi,\psi$）。よって

$$
\frac{\varphi^*(L/2)}{\varphi^*(-L/2)}=\frac{\psi(-L/2)}{\psi(L/2)}=\text{Const},\qquad\forall\varphi,\psi .
$$

すなわち任意の波動関数 $\psi$ は $\dfrac{\psi(-L/2)}{\psi(L/2)}=e^{i\alpha}$ を満たす。$\alpha$ はいったん決めれば、すべての波動関数に対して同じである。

$p=0$ の運動量固有状態 $\psi_{p=0}=C$ に対しては $\alpha=0$ となり、よって $\psi(L/2)=\psi(-L/2)$ である。

**3.3.**$F=\sum_{m,n}C_{mn}x^mp^n$ とおく：

$$
\begin{aligned} [p,F]&=pF-Fp\\ &=-i\hbar\frac{\partial}{\partial x}\sum_{m,n}C_{mn}x^mp^n+i\hbar\sum_{m,n}C_{mn}x^mp^n\frac{\partial}{\partial x}\\ &=-i\hbar\frac{\partial}{\partial x}(F)-i\hbar\sum_{m,n}C_{mn}x^mp^n\frac{\partial}{\partial x}+i\hbar\sum_{m,n}C_{mn}x^mp^n\frac{\partial}{\partial x}\\ &=-i\hbar\frac{\partial}{\partial x}(F), \end{aligned}
$$

$$
[x,F]=i\hbar\frac{\partial}{\partial p}\sum C_{mn}x^mp^n-i\hbar\sum C_{mn}x^mp^n\frac{\partial}{\partial p}=i\hbar\frac{\partial}{\partial p}(F).
$$

**3.4.反交換子**（anticommutator） $[A,B]_+\equiv AB+BA$：

$$
\begin{aligned} [AB,C]&=ABC-CAB=ABC+ACB-ACB-CAB=A[B,C]_+-[A,C]_+B,\\ [A,BC]&=ABC-BCA=ABC+BAC-BAC-BCA=[A,B]_+C-B[A,C]_+ . \end{aligned}
$$

**3.5.**$\vec A\cdot\vec B=\sum_\alpha A_\alpha B_\alpha$、$(\vec A\times\vec B)_\gamma=\sum_{\alpha\beta}\varepsilon_{\alpha\beta\gamma}A_\alpha B_\beta$。

$$
\begin{aligned} \vec A\cdot(\vec B\times\vec C)&=\sum_\gamma A_\gamma(\vec B\times\vec C)_\gamma=\sum_\gamma A_\gamma\sum_{\alpha\beta}\varepsilon_{\alpha\beta\gamma}B_\alpha C_\beta\\ &=\sum_{\alpha\beta\gamma}\varepsilon_{\alpha\beta\gamma}A_\gamma B_\alpha C_\beta=\sum_\beta C_\beta\sum_{\gamma\alpha}\varepsilon_{\gamma\alpha\beta}A_\gamma B_\alpha\\ &=\sum_\gamma C_\gamma\sum_{\alpha\beta}\varepsilon_{\alpha\beta\gamma}A_\alpha B_\beta=(\vec A\times\vec B)\cdot\vec C , \end{aligned}
$$

$$
\begin{aligned} [\vec A\times(\vec B\times\vec C)]_\alpha&=\sum_{\beta\gamma}\varepsilon_{\beta\gamma\alpha}A_\beta(\vec B\times\vec C)_\gamma =\sum_{\beta\gamma}\varepsilon_{\beta\gamma\alpha}A_\beta\sum_{\delta\varepsilon}\varepsilon_{\delta\varepsilon\gamma}B_\delta C_\varepsilon\\ &=\sum_{\beta\gamma\delta\varepsilon}\varepsilon_{\beta\gamma\alpha}\varepsilon_{\delta\varepsilon\gamma}A_\beta B_\delta C_\varepsilon =\sum_{\beta\gamma\delta\varepsilon}\varepsilon_{\alpha\beta\gamma}\varepsilon_{\delta\varepsilon\gamma}A_\beta B_\delta C_\varepsilon\\ &=\sum_{\substack{\alpha=\delta\\ \beta=\varepsilon}}A_\beta B_\delta C_\varepsilon-\sum_{\substack{\alpha=\varepsilon\\ \beta=\delta}}A_\beta B_\delta C_\varepsilon =\sum_\varepsilon A_\varepsilon(B_\alpha C_\varepsilon)-\sum_\delta A_\delta B_\delta C_\alpha\\ &=\vec A\cdot(B_\alpha\vec C)-(\vec A\cdot\vec B)\,C_\alpha . \end{aligned}
$$

運動量固有状態 $\psi_p(x)\sim e^{ipx/\hbar}$。周期境界条件のもとで $\psi_p(-\frac L2)=\psi_p(\frac L2)$ であるから

$$
e^{-i\frac{pL}{2\hbar}}=e^{i\frac{pL}{2\hbar}},\qquad\text{then}\quad \frac{pL}{\hbar}=2n\pi,\quad n=0,\pm1,\cdots,
$$

よって

$$
p_n=\frac{2n\pi\hbar}{L}=\frac{nh}{L}\qquad\Big(\text{波長 }\lambda_n=\Big|\frac{h}{p_n}\Big|=\Big|\frac{L}{n}\Big|\Big)
$$

ゆえに $L\neq\infty$ である限り、$p$ の固有値は離散的である。

$$
\psi_{p_n}(x)=Ce^{ip_nx/\hbar},\qquad \int_{-L/2}^{L/2}|\psi_{p_n}(x)|^2\,dx=|C|^2L=1,\qquad C=\frac{1}{\sqrt L},
$$

よって

$$
\psi_{p_n}(x)=\frac{1}{\sqrt L}e^{ip_nx/\hbar}=\frac{1}{\sqrt L}e^{i2\pi nx/L} .
$$

は正規直交条件を満たす：

$$
\int_{-L/2}^{L/2}dx\,\psi^*_{p_n}(x)\psi_{p_m}(x)=\int_{-L/2}^{L/2}\frac1L e^{i2\pi(m-n)x/L}\,dx =\frac{L}{2\pi(m-n)i}\cdot\frac1L\cdot e^{i2\pi(m-n)x/L}\Big|_{-L/2}^{L/2}=\delta_{mn}.
$$

正規直交完全な関数 $\psi_{p_n}(x)$ を用いると、次を得る：

> **【箱規格化のもとでの完全性】**
> 
> $$\delta(x-x')=\sum_{n=-\infty}^{+\infty}\psi^*_{p_n}(x')\,\psi_{p_n}(x)=\frac1L\sum_{-\infty}^{+\infty}e^{i2n\pi\frac{x-x'}{L}}$$
>

$L\to\infty$ とすると $\Delta p_n=p_{n+1}-p_n=h/L\to0$ で、運動量は連続スペクトルに近づき、$h/L\to dp$ となる：

$$
\sum_{n=-\infty}^{+\infty}\Delta p_n=\frac hL\sum_{n=-\infty}^{+\infty}\to\int_{-\infty}^{+\infty}dp,\qquad \text{ゆえに}\quad \sum_{n=-\infty}^{+\infty}\to\frac Lh\int_{-\infty}^{+\infty}dp ,
$$

よって

$$
\delta(x-x')=\frac1L\Big(\sum_{-\infty}^{+\infty}\Big)e^{i2n\pi\frac{x-x'}{L}}=\frac1h\int_{-\infty}^{+\infty}dp\,e^{ip(x-x')/\hbar} .
$$

これは $\delta$ 関数「規格化」と一致する。

具体的な問題では、平面波の「規格化」の問題を避けるため、まず箱規格化した波動関数 $\psi_{p_n}(x)$ で $\psi_p(x)$ を置き換え、そのあとで $L\to\infty$ とする。

三次元：

$$
\psi_{\vec p}=\frac{1}{L^{3/2}}e^{i\vec p\cdot\vec r/\hbar},\qquad\text{then}\quad \int_{(L^3)}\psi^*_{\vec p'}(\vec r)\,\psi_{\vec p''}(\vec r)\,d\tau=\delta_{p_x'p_x''}\,\delta_{p_y'p_y''}\,\delta_{p_z'p_z''} ,
$$

$$
\delta(\vec r-\vec r')=\delta(x-x')\,\delta(y-y')\,\delta(z-z')=\frac{1}{L^3}\sum_{n,m,l=-\infty}^{+\infty}e^{i2\pi[n(x-x')+l(y-y')+m(z-z')]/L} .
$$

$\Delta p_{x,y,z}=h/L$、$L\to\infty$、$\Delta p\to dp$：

$$
\frac{1}{L^3}\sum_{n,l,m=-\infty}^{+\infty}\ \to\ \frac{1}{h^3}\int_{-\infty}^{+\infty}dp_x\,dp_y\,dp_z
$$

補足：位相空間の体積要素 $h^3$ が一つの量子状態に相当する。よって

$$
\delta(\vec r-\vec r')=\frac{1}{h^3}\int_{-\infty}^{+\infty}d^3p\,e^{i\vec p\cdot(\vec r-\vec r')/\hbar} .
$$

### 演習 3

**3.1**$F=F_++iF_-$。

**3.2**

$$
\hat{\vec l}=\vec r\times\hat{\vec p}=\vec r\times(-i\hbar\nabla)=-i\hbar\begin{vmatrix}\vec i & x & \partial_x\\ \vec j & y & \partial_y\\ \vec k & z & \partial_z\end{vmatrix} =-i\hbar\begin{pmatrix} y\partial_z-z\partial_y\\ z\partial_x-x\partial_z\\ x\partial_y-y\partial_x\end{pmatrix},
$$

$$
\hat{\vec l}^\dagger=i\hbar\begin{pmatrix} y(-\partial_z)-z(-\partial_y)\\ \vdots\end{pmatrix}=\hat{\vec l} .
$$

$$
\vec r\cdot\hat{\vec p}=-i\hbar\Big(x\frac{\partial}{\partial x}+y\frac{\partial}{\partial y}+z\frac{\partial}{\partial z}\Big),\qquad (\vec r\cdot\hat{\vec p})^\dagger=-i\hbar\Big(\frac{\partial}{\partial x}x+\frac{\partial}{\partial y}y+\frac{\partial}{\partial z}z\Big).
$$

しかし $\frac12[\vec r\cdot\vec p+\vec p\cdot\vec r]=\vec r\cdot\vec p-\frac{3i\hbar}{2}$ はエルミート演算子である。

$$
\hat{\vec p}\times\hat{\vec l}=-\hbar^2\begin{vmatrix}\vec i & \partial_x & y\partial_z-z\partial_y\\ \vec j & \partial_y & z\partial_x-x\partial_z\\ \vec k & \partial_z & x\partial_y-y\partial_x\end{vmatrix} =-\hbar^2\begin{pmatrix} \partial_y(x\partial_y-y\partial_x)-\partial_z(z\partial_x-x\partial_z)\\ \partial_z(y\partial_z-z\partial_y)-\partial_x(x\partial_y-y\partial_x)\\ \partial_x(z\partial_x-x\partial_z)-\partial_y(y\partial_z-z\partial_y) \end{pmatrix}
$$

$$
=-\hbar^2\begin{pmatrix} x\partial_{yy}-\partial_x-y\partial_{xy}-\partial_x-z\partial_{xz}+x\partial_{zz}\\ y\partial_{zz}-\partial_y-z\partial_{yz}-\partial_y-x\partial_{yx}+y\partial_{xx}\\ z\partial_{xx}-\partial_z-x\partial_{zx}-\partial_z-y\partial_{zy}+z\partial_{yy} \end{pmatrix},
$$

$$
(\hat{\vec p}\times\hat{\vec l})^\dagger=-\hbar^2\begin{pmatrix} x\partial_{yy}+\partial_x-y\partial_{xy}+\partial_x-z\partial_{xz}+x\partial_{zz}\\ y\partial_{zz}+\partial_y-z\partial_{yz}+\partial_y-x\partial_{yx}+y\partial_{xx}\\ z\partial_{xx}+\partial_z-x\partial_{zx}+\partial_z-y\partial_{zy}+z\partial_{yy} \end{pmatrix}\neq(\hat{\vec p}\times\hat{\vec l}) .
$$

$\frac12[(\hat{\vec p}\times\hat{\vec l})-(\hat{\vec l}\times\hat{\vec p})]=\hat{\vec p}\times\hat{\vec l}-i\hbar\hat{\vec p}$ は Hermite である。

## Chapter 4$^*$　力学量の時間発展と対称性

### 4.1.1　保存量

古典：各時刻に確定した値をもつ。

量子：各時刻に確定しているのは確率分布と平均値だけである。

時間依存 Schrödinger 方程式 $i\hbar\dfrac{\partial}{\partial t}\psi=H\psi$。

$$
\begin{aligned} \bar A(t)&=(\psi(t),A\psi(t)),\\ \frac{d}{dt}\bar A(t)&=\Big(\frac{\partial\psi}{\partial t},A\psi\Big)+\Big(\psi,A\frac{\partial\psi}{\partial t}\Big)+\Big(\psi,\frac{\partial A}{\partial t}\psi\Big)\\ &=\Big(\frac{H\psi}{i\hbar},A\psi\Big)+\Big(\psi,A\frac{H\psi}{i\hbar}\Big)+\Big(\psi,\frac{\partial A}{\partial t}\psi\Big)\\ &=\frac{1}{-i\hbar}(\psi,(HA-AH)\psi)+\Big(\psi,\frac{\partial A}{\partial t}\psi\Big)\\ &=\frac{1}{i\hbar}(\psi,[A,H]\psi)+\Big(\psi,\frac{\partial A}{\partial t}\psi\Big) =\frac{1}{i\hbar}\overline{[A,H]}+\overline{\frac{\partial A}{\partial t}} . \end{aligned}
$$

$A$ が $t$ をあらわに含まない、すなわち $\partial A/\partial t=0$ ならば

$$
\frac{d}{dt}\bar A=\frac{1}{i\hbar}\overline{[A,H]} .
$$

したがって、$[A,H]=0$ ならば $\frac{d}{dt}\bar A=0$、すなわちどんな状態 $\psi(t)$ における平均値も時間とともに変化しない。

以下、さらに $\forall\psi$ について確率分布も変化しないことを証明する。

$[A,H]=0\Rightarrow$ $H$ と $A$ を含む CSCO を選ぶことができ、同時固有状態 $\psi_k$（$k$ は完全な量子数の組）をもつ。すなわち

$$
H\psi_k=E_k\psi_k,\qquad A\psi_k=A_k\psi_k
$$

（$\psi_k$ はすべて定常状態）。$\forall\psi$ に対して

$$
\psi(t)=\sum_k a_k(t)\,\psi_k,\qquad a_k(t)=(\psi_k,\psi(t)),
$$

$$
\begin{aligned} \frac{d}{dt}|a_k(t)|^2&=\Big(\frac{da_k^*}{dt}\Big)a_k+a_k^*\frac{da_k}{dt} =\frac{d}{dt}(\psi_k,\psi(t))^*\,(\psi_k,\psi(t))+\text{複素共役項}\\ &=(\psi_k,\psi(t))\,\frac{d}{dt}(\psi(t),\psi_k)+\text{複素共役項} =(\psi_k,\psi(t))\Big(\frac{\partial}{\partial t}\psi(t),\psi_k\Big)+\text{複素共役項}\\ &=(\psi_k,\psi(t))\Big(-\frac{i}{\hbar}H\psi(t),\psi_k\Big)+\text{複素共役項}\\ &=-\frac{1}{i\hbar}(\psi(t),H\psi_k)(\psi_k,\psi(t))+(\cdots)\qquad\text{（エルミート行列）}\\ &=-\frac{1}{i\hbar}(\psi(t),E_k\psi_k)(\psi_k,\psi(t))+(\cdots) =-\frac{E_k}{i\hbar}(\psi(t),\psi_k)(\psi_k,\psi(t))+(\cdots)\\ &=-\frac{E_k}{i\hbar}|(\psi_k,\psi(t))|^2+(\cdots) =-\frac{E_k}{i\hbar}|a_k|^2+\Big(-\frac{E_k}{i\hbar}|a_k|^2\Big)^*=0 , \end{aligned}
$$

よって $|a_k(t)|^2=$ 定数。

> **【Summary】**
>
> ハミルトニアン $H$ が時間に依存しない系において、$A$ が $H$ と可換、$[A,H]=0$ ならば、$\forall\psi$ について $\bar A$ と $|a_k(t)|^2$（すなわち $A$ の測定値の分布）はいずれも時間とともに変化しない。

**例 5**　 $H$ が $t$ をあらわに含まないなら $[H,H]=0$ であるから $H$ は保存量、すなわちエネルギーは保存する（ポテンシャル中の粒子 $H=\frac{p^2}{2m}+V(\vec r)$）。

**例 6** 自由粒子　 $H=\dfrac{p^2}{2m}$、$[\vec p,H]=0$ であるから $\vec p$ は保存量である。さらに $[\vec l,H]=\vec r\times\vec p\,H-H\,\vec r\times\vec p=0$。

**例 7** 中心力場中の粒子　 $H=\dfrac{p^2}{2m}+V(r)$、

$$
[\vec l,p^2]=0,\qquad [\vec l,V(r)]=0,
$$

よって $[\vec l,H]=0$ であり、$\vec l$ も保存量である。

$$
\hat l_x=i\hbar\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big),\quad \hat l_y=i\hbar\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big),\quad \hat l_z=-i\hbar\frac{\partial}{\partial\varphi}
$$

**Note**

1.  保存量 $\neq$ 固有状態（$\neq$ 定常状態 $=$ エネルギー固有状態）。初期条件が固有状態 $\to$ その後もずっと固有状態（その量子数を**よい量子数**（good quantum number）と呼ぶ）。初期条件が固有状態でない $\to$ その後もずっと固有状態ではないが、$\bar A$ と $|a_k(t)|^2$ は変化しない。

2.  保存量どうしが同時に確定値をとれるとは限らない。e.g. 中心力場中の粒子では $\vec l$ の三成分はいずれも保存量であるが、$l_x,l_y,l_z$ は可換でない（$[\hat l_\alpha,\hat l_\beta]=\varepsilon_{\alpha\beta\gamma}i\hbar\hat l_\gamma$）ので、一般に同時に確定値をとることはできない。

力学量 $\backslash$ 量子状態；定常状態（固有状態）；非定常状態。

保存量；不変；不変。

非保存量；不変；要検討。

保存量の行と定常状態の列：平均値も測定値の確率分布も変化しない。非保存量 $\times$ 非定常状態：平均値と確率分布の時間変化を調べる必要がある。

### 4.1.2　エネルギー準位の縮退と保存量の関係

Q：(a) エネルギー準位は縮退しているか？ (b) 縮退している場合、各縮退状態をどうラベル付けするか？

> **【Thm】**
>
> 系が互いに可換でない二つの保存量 $F,G$（$[F,H]=0$、$[G,H]=0$）をもち、しかし $[F,G]\neq0$ ならば、系のエネルギー準位は一般に縮退している。

$[F,H]=0\Rightarrow F$ と $H$ は同時固有関数 $\psi$ をもちうる：

$$
\hat H\psi=E\psi,\qquad \hat F\psi=F'\psi .
$$

$[G,H]=0\Rightarrow$

$$
\hat H\hat G\psi=\hat G\hat H\psi=\hat GE\psi=E\hat G\psi,\qquad\text{すなわち}\quad \hat H(\hat G\psi)=E(\hat G\psi)
$$

（$\psi$ と $\hat G\psi$ はいずれも $\hat H$ の固有値 $E$ の固有状態である）。

そこで Q：$\hat G\psi$ と $\psi$ は同じ量子状態か？ そうであれば固有値 $E$ の準位は縮退していないかもしれない。そうでなければ準位 $E$ は縮退している。

ここまでで $[F,H]=0$、$[G,H]=0$ の条件を使った。$[F,G]\neq0$ を用いて、$\hat F$ で検証する（$\psi$ は $F$ と $H$ の同時固有状態だから）（$\hat F(\hat G\psi)\overset{?}{=}F'(\hat G\psi)$ を検証する）：

$$
\hat F(\hat G\psi)\neq\hat G\hat F\psi=\hat GF'\psi=F'(\hat G\psi),
$$

ゆえに $\psi$ と $\hat G\psi$ は同じ量子状態ではないが、$\psi$ と $\hat G\psi$ はいずれも $H$ の固有値 $E$ の固有状態である。したがって準位 $E$ は縮退している。

> **【Cor】**
>
> 系が保存量 $F$（$[H,F]=0$）をもち、系のある準位が縮退していない（すなわちあるエネルギー固有値 $E$ に対応する固有状態が $\psi_E$ ただ一つで、$\hat H\psi_E=E\psi_E$）ならば、$\psi_E$ は必ず $F$ の固有状態である。

なぜなら

$$
\hat H(\hat F\psi_E)=\hat F\hat H\psi_E=\hat FE\psi_E=E(\hat F\psi_E),
$$

よって $\hat F\psi_E$ も $\hat H$ の固有値 $E$ の固有状態である。しかし仮定より準位 $E$ は縮退していないので、$\hat F\psi_E$ と $\psi_E$ は線形従属、すなわち $\hat F\psi_E=F'\psi_E$ である。

**例 8**　 一次元調和振動子ポテンシャル $V(x)=\frac12m\omega^2x^2$ では準位は縮退しておらず、空間反転 $\hat P$ は保存量である。$\hat P\psi(x)=\psi(-x)$ で $[P,H]=0$ であるから、エネルギー固有状態 $\psi_E$ は $\hat P$ の固有状態でもある（$\hat P\psi(x)=P'\psi(-x)$；$P'=1$ は偶パリティ、$P'=-1$ は奇パリティ）。$\Rightarrow\psi_E$ は確定したパリティをもつ。実際 $P\psi_n(x)=\psi_n(-x)=(-1)^n\psi_n(x)$ であり、パリティは $(-1)^n$ である。

> **【Summary】**
>
> 以上の定理 $\Rightarrow$ 系の保存量はつねに何らかの対称性と結びついており、エネルギー準位の縮退も一般に系の何らかの対称性と結びついている。

同時固有状態の導入 $\Rightarrow$ 縮退状態の直交性の問題を解消する。

e.g. 平面回転子や一次元自由粒子で縮退状態を扱う問題 $\Rightarrow$ 直交化 $\Leftarrow$ Gram–Schmidt；$\uparrow$ 他の力学量、同時固有状態。

より一般に、準位が縮退しているときは、系の対称性を解析して $\Rightarrow$ 保存量 $F$ を見つけ、$[F,H]=0$ とする。さらにエネルギー固有状態 $\psi_E$ が $H$ を含む CSCCO の同時固有状態でもあることを要求する $\Rightarrow$ Final Goal：各縮退状態をはっきりラベル付けすること。

### ビリアル（virial）定理

系が定常状態にあるとき（保存量であるか否かにかかわらず $\bar F$ は変化しない）、平均値の時間変化について virial 定理が成り立つ。

ポテンシャル $V(\vec r)$ 中で $\hat H=\dfrac{p^2}{2m}+V(\vec r)$、

$$
\begin{aligned} i\hbar\frac{d}{dt}\overline{(\vec r\cdot\vec p)}&=\overline{[\vec r\cdot\vec p,H]}=\frac{1}{2m}\overline{[\vec r\cdot\vec p,p^2]}+\overline{[\vec r\cdot\vec p,V(\vec r)]}\\ &=\frac{1}{2m}\big(2i\hbar\,\overline{p^2}\big)+\big(-i\hbar\,\overline{\vec r\cdot\nabla V}\big) =i\hbar\Big(\frac1m\overline{p^2}-\overline{\vec r\cdot\nabla V}\Big). \end{aligned}
$$

$$
\begin{aligned}\bar A&=(\psi(t),A\psi(t)),\\ \frac{d}{dt}\bar A(t)&=\Big(\frac{H\psi}{i\hbar},A\psi\Big)+\Big(\psi,A\frac{H\psi}{i\hbar}\Big)+\Big(\psi,\frac{\partial A}{\partial t}\psi\Big) =\frac{1}{i\hbar}(\psi,[A,H]\psi)+\overline{\frac{\partial A}{\partial t}}=\frac{1}{i\hbar}\overline{[A,H]}\end{aligned}
$$

（係数を外に出すときは複素共役をとる必要がある；$A=\vec r\cdot\vec p$ は $t$ によらないので $\partial A/\partial t=0$。）

**補足 \#**

$$
\begin{aligned} [\vec r\cdot\vec p,p^2]\psi&=\big(\vec r\cdot(-i\hbar\nabla)\big)(-\hbar^2\nabla^2)\psi-(-\hbar^2\nabla^2)\big(\vec r\cdot(-i\hbar\nabla)\big)\psi\\ &=i\hbar^3\big[(\vec r\cdot\nabla)(\nabla^2)\psi-(\nabla^2)(\vec r\cdot\nabla)\psi\big], \end{aligned}
$$

$$
\vec r\cdot\nabla\psi=x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z},
$$

$$
\begin{aligned} \nabla^2\big((\vec r\cdot\nabla)\psi\big)&=\frac{\partial^2}{\partial x^2}\Big(x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z}\Big) +\frac{\partial^2}{\partial y^2}\Big(x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z}\Big)\\ &\quad+\frac{\partial^2}{\partial z^2}\Big(x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z}\Big), \end{aligned}
$$

$$
\begin{aligned} \frac{\partial^2}{\partial x^2}\Big(x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z}\Big) &=\frac{\partial}{\partial x}\Big(\frac{\partial}{\partial x}\Big(x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z}\Big)\Big)\\ &=\frac{\partial}{\partial x}\Big(\frac{\partial\psi}{\partial x}+x\frac{\partial^2\psi}{\partial x^2}+y\frac{\partial^2\psi}{\partial x\partial y}+z\frac{\partial^2\psi}{\partial x\partial z}\Big)\\ &=\underbrace{\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial x^2}}_{\text{left}}+x\frac{\partial^3}{\partial x^3}+y\frac{\partial^3}{\partial x^2\partial y}+z\frac{\partial^3}{\partial x^2\partial z}, \end{aligned}
$$

$$
(\vec r\cdot\nabla)(\nabla^2\psi)=\Big(x\frac{\partial}{\partial x}+y\frac{\partial}{\partial y}+z\frac{\partial}{\partial z}\Big)\Big(\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}\Big)
$$

$$
=x\frac{\partial^3}{\partial x^3}+y\frac{\partial^3}{\partial y\partial x^2}+z\frac{\partial^3}{\partial z\partial x^2}+\cdots
$$

以上をまとめると

$$
[\vec r\cdot\vec p,p^2]\psi=(-2\nabla^2\psi)\,i\hbar^3=-2i\hbar^3\nabla^2\psi=2i\hbar\,p^2\psi,\qquad\text{すなわち}\quad [\vec r\cdot\vec p,p^2]=2i\hbar\,p^2 .
$$

$$
\begin{aligned} [\vec r\cdot\vec p,V(\vec r)]&=-i\hbar(\vec r\cdot\nabla)V(\vec r)+i\hbar V(\vec r)(\vec r\cdot\nabla)\\ &=-i\hbar\,\vec r\cdot(\nabla V+V\nabla)+i\hbar V(\vec r\cdot\nabla)=-i\hbar\,\vec r\cdot\nabla V\qquad\# \end{aligned}
$$

一方、定常状態に対しては、

$$
\frac{d}{dt}\overline{\vec r\cdot\vec p}=0=i\hbar\Big(\frac1m\overline{p^2}-\overline{\vec r\cdot\nabla V}\Big),
$$

> **【ビリアル定理（定常状態）】**
> 
> $$\frac1m\overline{p^2}=\overline{\vec r\cdot\nabla V},\qquad\text{すなわち}\quad 2\bar T=\overline{\vec r\cdot\nabla V}$$
>

Q：エルミート化した $\vec r\cdot\vec p$ $\Rightarrow$ $\frac12(\vec r\cdot\vec p+\vec p\cdot\vec r)$ $\,=\vec r\cdot\vec p-\frac{3i\hbar}{2}$。

$$
\begin{aligned} i\hbar\frac{d}{dt}\overline{\Big(\tfrac12(\vec r\cdot\vec p+\vec p\cdot\vec r)\Big)}&=\overline{\Big[\tfrac12(\vec r\cdot\vec p+\vec p\cdot\vec r),H\Big]} =\frac12\big([\vec r\cdot\vec p,H]+[\vec p\cdot\vec r,H]\big),\\ [\vec p\cdot\vec r,H]&=\frac{1}{2m}[\vec p\cdot\vec r,p^2]+[\vec p\cdot\vec r,V(\vec r)], \end{aligned}
$$

$$
\begin{aligned} [\vec p\cdot\vec r,p^2]&=(-i\hbar\nabla\cdot\vec r)(-\hbar^2\nabla^2)-(-\hbar^2\nabla^2)(-i\hbar\nabla\cdot\vec r)\\ &=\big(-i\hbar(\vec r\cdot\nabla+3)\big)(-\hbar^2\nabla^2)-(-\hbar^2\nabla^2)\big(-i\hbar(\vec r\cdot\nabla+3)\big)\\ &=[\vec r\cdot\vec p,p^2], \end{aligned}
$$

$$
[\vec p\cdot\vec r,V(\vec r)]=\big(-i\hbar(\vec r\cdot\nabla+3)\big)V-V\big(-i\hbar(\vec r\cdot\nabla+3)\big)=[\vec r\cdot\vec p,V(\vec r)]=-i\hbar\,\vec r\cdot\nabla V .
$$

したがって

$$
i\hbar\frac{d}{dt}\overline{\Big(\tfrac12(\vec r\cdot\vec p+\vec p\cdot\vec r)\Big)}=\overline{\Big[\tfrac12(\vec r\cdot\vec p+\vec p\cdot\vec r),H\Big]}=\frac12\big([\vec r\cdot\vec p,H]+[\vec p\cdot\vec r,H]\big)=0
$$

これではビリアル定理を証明できない。

**練習：**$V(\vec r)$ が $x,y,z$ の $n$ 次同次関数、$V(c\vec r)=c^nV(\vec r)$ のとき。

1.  調和振動子ポテンシャル $V(r)=\frac12m\omega^2r^2$：$\vec r\cdot\nabla V=2V$、よって $2\bar V=2\bar T$。

2.  Coulomb $V(r)=\dfrac{\alpha}{r}$：$\nabla V=-\dfrac{\alpha}{r^2}\vec e_r$、$\vec r\cdot\nabla V=-1V$、$-\bar V=2\bar T$。

3.  $\delta$ ポテンシャル $V(r)=\delta(r)$：$\vec r\cdot\nabla V=-V$、$-\bar V=2\bar T$。

![図 1](/posts/quantum-mechanics-note-2/fig_1.png)

### 4.2　波束の運動：Ehrenfest Thm

質量 $m$ の粒子がポテンシャル $V(\vec r)$ 中を運動し、波束 $\psi(\vec r,t)$ で記述されるとする。$\psi(\vec r,t)$ は必ず非定常状態である。なぜなら定常状態にある粒子の空間確率密度 $|\psi(\vec r,t)|^2$ は時間変化しないからである（そうでなければ $\bar{\vec r}$ は一定値になってしまう）。

粒子のハミルトニアンは $H=\dfrac{p^2}{2m}+V(\vec r)$。$\partial\vec r/\partial t=0$ であるから、

$$
\frac{d}{dt}\bar{\vec r}=\frac{1}{i\hbar}\overline{[\vec r,H]}=\frac{\bar{\vec p}}{m},
$$

（$\partial\nabla/\partial t=0$）

$$
\frac{d}{dt}\bar{\vec p}=\frac{1}{i\hbar}\overline{[\vec p,H]}=-\overline{\nabla V}=\overline{\vec F(\vec r)} .
$$

\# 補足：

$$
\begin{aligned}&[\vec r,H]=\Big[\vec r,\frac{p^2}{2m}\Big]+\underbrace{[\vec r,V(\vec r)]}_{=0}=\frac{1}{2m}[\vec r,\hat p\hat p]=\frac{1}{2m}\big(p[r,p]+[r,p]p\big),\\ &[r,p]=-i\hbar(\vec r\nabla-\nabla\vec r)=i\hbar,\qquad\text{then }[\vec r,H]=\frac{i\hbar}{m}\vec p\ \ \#\end{aligned}
$$

\# 補足 2：

$$
[\vec p,H]=\Big[\vec p,\frac{p^2}{2m}\Big]+[\vec p,V(\vec r)]=0+(-i\hbar\nabla)V-V(-i\hbar\nabla)=-i\hbar\nabla V\ \ \#
$$

これらは古典粒子の運動の正準方程式に似ている：

$$
\frac{d\vec r}{dt}=\frac{\vec p}{m},\qquad \frac{d\vec p}{dt}=-\nabla V .
$$

$\frac{d}{dt}\bar{\vec r}=\frac{\bar{\vec p}}{m}$、$\frac{d}{dt}\bar{\vec p}=\overline{\vec F(\vec r)}$ より

> **【Ehrenfest Thm】**
> 
> $$m\frac{d^2\bar{\vec r}}{dt^2}=\overline{\vec F(\vec r)}$$
>

古典的な Newton 方程式に似ている。ただし $\overline{F(\vec r)}$ が $F(\bar{\vec r})$ で近似できる場合に限って、波束の中心の運動法則は古典粒子と同じになる。

Q：どのようなときにこの近似が許されるか？

A. 波束が非常に狭く、波束の大きさが粒子の大きさと同程度であり、$V(r)$ の空間変化が非常に緩やかなとき。波束はさらに広がっていく！ $\to$ 波束の幅 & 粒子の質量・エネルギーに関係する。

一次元：波束の中心のまわりで Taylor 展開する。$\xi=x-x_c$、$\bar\xi=0$、$\bar x=x_c$：

$$
\frac{\partial V}{\partial x}=\frac{\partial V(x_c)}{\partial x_c}+\xi\frac{\partial^2V(x_c)}{\partial x_c^2}+\frac12\xi^2\frac{\partial^3V(x_c)}{\partial x_c^3}+\cdots
$$

$$
-\overline{F(x)}=\overline{\frac{\partial V}{\partial x}}=\frac{\partial V(x_c)}{\partial x_c}+\frac12\overline{\xi^2}\frac{\partial^3V(x_c)}{\partial x_c^3}+\cdots
$$

$\Big|\dfrac12\overline{\xi^2}\dfrac{\partial^3V(x_c)}{\partial x_c^3}\Big|\ll\Big|\dfrac{\partial V(x_c)}{\partial x_c}\Big|$ のときに限り、$\overline{F(x)}=-\overline{(\partial V(x)/\partial x)}$ は $F(x_c)=-\partial V(x_c)/\partial x_c$ で近似でき、よって Newton 方程式と一致する。

$\Rightarrow$ 条件 $\Big|\dfrac12\overline{\xi^2}\dfrac{\partial^3V(x_c)}{\partial x_c^3}\Big|\ll\Big|\dfrac{\partial V(x_c)}{\partial x_c}\Big|$ が運動の全過程で成り立つことが必要 $\Rightarrow$ (1) 波束が非常に狭く、広がりがひどくない；(2) $V$ の変化が緩やか。

特に $V(x)=a+bx+cx^2$ のときは $\dfrac{\partial^3V}{\partial x^3}=0$ $\Rightarrow$ $\Big|\frac12\overline{\xi^2}\frac{\partial^3V(x_c)}{\partial x_c^3}\Big|\ll\Big|\frac{\partial V(x_c)}{\partial x_c}\Big|$ が自動的に満たされる！！ ゆえにこのポテンシャル中の粒子の運動は古典粒子に似ている。

**例 9** $\alpha$ 粒子の原子による散乱

$$
\begin{aligned} &\alpha\text{ 粒子 } E_\alpha\sim5\,\text{MeV}\ \Rightarrow\ p_\alpha\sim\sqrt{2m_\alpha E_\alpha}\sim10^{-14}\,\text{g}\cdot\text{cm}\cdot\text{s}^{-1},\qquad \text{原子半径 } a\sim10^{-10}\,\text{m},\\ &\alpha\text{ 粒子の通過時間 }\ \delta t\sim\frac{a}{v_\alpha}=\frac{m_\alpha a}{p_\alpha},\qquad \text{波束の広がり }\ \delta x\sim\Delta v_\alpha\cdot\delta t=\frac{\Delta p}{m_\alpha}\cdot\frac{m_\alpha a}{p_\alpha}=a\Big(\frac{\Delta p}{p_\alpha}\Big). \end{aligned}
$$

軌道で近似的に記述できるならば $\dfrac{\Delta p}{p_\alpha}\ll1$ である：

$$
\Delta p\sim\frac{\hbar}{\Delta x}\sim\frac{\hbar}{a}\sim10^{-19}\,\text{g}\cdot\text{cm}\cdot\text{s}^{-1},\qquad \frac{\Delta p}{p_\alpha}\sim10^{-5}\ll1 ,
$$

確かに成り立つ！ $\alpha$ 粒子の散射は軌道で近似的に記述できる。

しかし $E_e\sim100\,\text{eV}$ の電子では $p_e\sim\sqrt{2m_eE_e}\sim5.4\times10^{-19}\,\text{g}\cdot\text{cm}\cdot\text{s}^{-1}$ で $p_e\sim\Delta p$ となり、軌道による記述はもはや適切ではない。

### 4.3　Schrödinger 描像 & Heisenberg 描像

これまで：力学量の変化 $\Longrightarrow$ $\psi$ の変化（演算子 $A$ そのものは変化しない）。$\psi(t)$ の時間発展は Schrödinger Equation に従う：

$$
i\hbar\frac{\partial}{\partial t}\psi(t)=H\psi(t),\qquad \frac{d}{dt}\bar A(t)=\frac{1}{i\hbar}\overline{[A,H]} .
$$

これが **Schrödinger 描像**（Schrödinger picture）（表示）である。別の表し方として **Heisenberg 描像**（Heisenberg picture）がある。

$i\hbar\frac{\partial}{\partial t}\psi(t)=H\psi(t)$ より、$\psi(t)$ の解は形式的に次のように表せる：

$$
\psi(t)=U(t,0)\,\psi(0),
$$

ゆえに

$$
i\hbar\frac{\partial}{\partial t}U(t,0)\psi(0)=HU(t,0)\psi(0).
$$

さらに $\psi(0)$ は任意にとれるので

$$
i\hbar\frac{\partial}{\partial t}U(t,0)=HU(t,0) .
$$

初期条件より $U(t,0)=e^{-iHt/\hbar}$。$U(t,0)$ は $\psi(0)$ を $\psi(t)$ に変える連続変換とみなせ、

$$
U(t,0)^\dagger U(t,0)=U(t,0)U(t,0)^\dagger=I ,
$$

すなわち $U(t,0)$ は**ユニタリ変換**（unitary transformation）であり、これにより $(\psi(t),\psi(t))=(\psi(0),\psi(0))$ が保証される。

$$
\begin{aligned} \bar A(t)&=(U(t,0)\psi(0),AU(t,0)\psi(0))=(\psi(0),U(t,0)^\dagger AU(t,0)\psi(0))=(\psi(0),A(t)\psi(0)),\\ A(t)&=U(t,0)^\dagger A\,U(t,0), \end{aligned}
$$

すると $\bar A(t)$ の変化は演算子の変化 $A(t)$ が担い、状態関数（状態ベクトル）の変化は担わない。状態ベクトルは $\psi(0)$ のまま変わらない。これが Heisenberg 描像である。

**演算子 $A(t)$ の時間変化**

$$
\frac{d}{dt}A(t)=\Big(\frac{d}{dt}U(t,0)^\dagger\Big)AU(t,0)+U(t,0)^\dagger A\Big(\frac{d}{dt}U(t,0)\Big),
$$

$$
U(t,0)=e^{-iHt/\hbar},\qquad U^\dagger(t,0)=e^{iHt/\hbar},
$$

$$
\frac{d}{dt}\big(e^{-iHt/\hbar}\big)=\frac{1}{i\hbar}HU(t,0),\qquad \frac{d}{dt}\big(e^{iHt/\hbar}\big)=-\frac{1}{i\hbar}U(t,0)^\dagger H ,
$$

$$
\begin{aligned} \frac{d}{dt}A(t)&=\frac{1}{i\hbar}\big(-U(t,0)^\dagger HAU(t,0)+U(t,0)^\dagger AHU(t,0)\big)\\ &=\frac{1}{i\hbar}\big(-U^\dagger HUU^\dagger AU+U^\dagger AUU^\dagger HU\big)\qquad(\text{ただし }U^\dagger U=I)\\ &=\frac{1}{i\hbar}\big(-HA(t)+A(t)H\big)\qquad(U^\dagger HU=H)\\ &=\frac{1}{i\hbar}[A(t),H], \end{aligned}
$$

> **【Heisenberg 方程式】**
> 
> $$\frac{d}{dt}A(t)=\frac{1}{i\hbar}[A(t),H]$$
>
> を Heisenberg 方程式と呼び、$A(t)$ の時間変化を記述する。
>

> **【Summary】**
>
> <strong>Schrödinger 描像：</strong>状態ベクトルが時間変化し、Schrödinger 方程式 $i\hbar\frac{\partial}{\partial t}\psi(t)=H\psi(t)$ に従う。演算子は時間変化しない。ゆえに CSCO の同時固有状態（一つの表示の完全基底として）も時間変化せず、任意の力学量のこの基底ベクトル間の行列要素は変化しない。一方、状態ベクトルのこれらの基底ベクトルへの射影は変化する。
>
> <strong>Heisenberg 描像：</strong>状態ベクトルそのものは変化しない。ゆえに CSCO の同時固有状態（一つの表示の完全基底として）が**時間とともに変化し**、任意の力学量のこの基底ベクトル間の行列要素も**変化する**。

演算子 $\hat A$ で表された既知の力学量から、Heisenberg 描像での $A(t)$ を導く：$A(t)\sim\hat A,\,t$。

**例 10** 自由粒子　 $H=\dfrac{p^2}{2m}$、$[p,H]=0$ であり $p$ は保存量、よって $p(t)=p(0)=p$。しかし

$$
\frac{d}{dt}r(t)=\frac{1}{i\hbar}[r(t),H]=\frac{1}{i\hbar}e^{iHt/\hbar}[r,p^2/2m]e^{-iHt/\hbar}=e^{iHt/\hbar}\frac pme^{-iHt/\hbar}=\frac pm ,
$$

ゆえに

$$
r(t)=r(0)+\frac pm\,t .
$$

**例 11** 一次元調和振動子　 $H=\dfrac{p^2}{2m}+\dfrac12m\omega^2x^2$、

$$
x(t)=e^{iHt/\hbar}xe^{-iHt/\hbar},\qquad p(t)=e^{iHt/\hbar}pe^{-iHt/\hbar},
$$

$$
\frac{d}{dt}x(t)=\frac{1}{i\hbar}e^{iHt/\hbar}[x,H]e^{-iHt/\hbar}=\frac{p(t)}{m},\qquad \frac{d}{dt}p(t)=\frac{1}{i\hbar}e^{iHt/\hbar}[p,H]e^{-iHt/\hbar}=-m\omega^2x(t),
$$

$$
\Rightarrow\ \frac{d^2}{dt^2}x(t)=\frac1m\frac{d}{dt}p(t)=-\omega^2x(t)\ \Rightarrow\ x(t)=c_1\cos\omega t+c_2\sin\omega t,
$$

$$
p(t)=m\frac{d}{dt}(x(t))=-m\omega c_1\sin\omega t+m\omega c_2\cos\omega t ,
$$

$x(0)=c_1=x$、$p(0)=m\omega c_2=p$、

$$
\Rightarrow\quad x(t)=x\cos\omega t+\frac{p}{m\omega}\sin\omega t,\qquad p(t)=p\cos\omega t-m\omega x\sin\omega t .
$$

### 4.4　保存量と対称性の関係

$$
i\hbar\frac{\partial}{\partial t}\psi=H\psi
$$

線形変換 $Q$（$\exists Q^{-1}$、時間によらない）：$\psi\to\psi'=Q\psi$。

系の $Q$ 変換に対する不変性 $\Rightarrow$ $\psi'$、$\psi$ がともに同じ運動方程式を満たすことに現れる：

$$
\begin{aligned} &\Rightarrow\ i\hbar\frac{\partial}{\partial t}\psi'=H\psi'\ \Rightarrow\ i\hbar\frac{\partial}{\partial t}Q\psi=HQ\psi \ \Rightarrow\ Q^{-1}\Big(i\hbar\frac{\partial}{\partial t}Q\psi\Big)=Q^{-1}HQ\psi\\ &\Rightarrow\ i\hbar\frac{\partial}{\partial t}(Q^{-1}Q\psi)=i\hbar\frac{\partial}{\partial t}\psi=Q^{-1}HQ\psi\qquad\text{（}Q\text{ 線形、時間に依存しない）} \end{aligned}
$$

$i\hbar\frac{\partial}{\partial t}\psi=H\psi$ と比較すると $\Rightarrow$ $H=Q^{-1}HQ$ $\Rightarrow$ $QH=HQ$ $\Rightarrow$ $[Q,H]=0$。

これが変換 $Q$ のもとでの系（ハミルトニアン）の不変性の数学的表現である。

$[Q,H]=0$ を満たす変換 $Q$ を系の**対称変換**（symmetry transformation）と呼ぶ。

確率の保存 $(\psi',\psi')=(Q\psi,Q\psi)=(\psi,Q^\dagger Q\psi)=(\psi,\psi)$ を要求すると $\Rightarrow$ $Q$ はユニタリ演算子、$QQ^\dagger=Q^\dagger Q=I$。

連続変換に対しては $Q=I+i\varepsilon F$、$\varepsilon\to0^+$ とおく：

$$
Q^\dagger Q=(I-i\varepsilon F^\dagger)(I+i\varepsilon F)=I+i\varepsilon(F-F^\dagger)+O(\varepsilon^2)=I ,
$$

よって $F^\dagger=F$。$F$ はエルミート演算子であり、$Q$ の**無限小生成子**（infinitesimal generator）と呼ばれる。

$$
[Q,H]=0\ \Rightarrow\ [I+i\varepsilon F,H]=i\varepsilon(FH-HF)=0\ \Rightarrow\ [F,H]=0 .
$$

> **【対称性と保存量】**
>
> $F$ はまさに系の保存量である。

**並進不変性 & 運動量保存**

系を $x$ 方向に無限小変位させる：$x\to x'=x+\delta x$。系の波動関数は $\psi\to\psi'\equiv D\psi$、$\psi'(x)=\psi(x-\delta x)$ と変化する。

![図 2](/posts/quantum-mechanics-note-2/fig_2.png)

*図中の表記：变换 = 変換*

よって $\psi'(x')=\psi'(x+\delta x)=\psi(x)$。さらに $\psi'(x)=D\psi(x)$ より、

$$
\psi'(x')=D\psi(x')=D\psi(x+\delta x)=\psi(x)
$$

$$
\Rightarrow\ D\psi(x)=\psi(x-\delta x)\overset{\text{Taylor}}{=}\psi(x)-\delta x\frac{\partial\psi}{\partial x}+\cdots =\sum_{k=0}^{\infty}\frac{(-\delta x)^k}{k!}\Big(\frac{\partial}{\partial x}\Big)^k\psi(x)=\exp\Big[-\delta x\frac{\partial}{\partial x}\Big]\psi(x).
$$

すると右へ $\delta x$ 並進させる演算子は

$$
D_{\delta x}=D(\delta x)=\exp\Big[-\delta x\frac{\partial}{\partial x}\Big]=\exp[-i\delta x\,\hat p_x/\hbar]\qquad\Big(\hat p_x=-i\hbar\frac{\partial}{\partial x}\Big)
$$

三次元空間での無限小変位 $\vec r\to\vec r'=\vec r+\delta\vec r$：

$$
D(\delta\vec r)=\exp[-i\delta\vec r\cdot\vec p/\hbar]=D_x(\delta x)D_y(\delta y)D_z(\delta z)=\prod_{\alpha=x,y,z}\exp[-i\delta\alpha\,\hat p_\alpha/\hbar],\qquad \vec p=-i\hbar\nabla .
$$

系が並進に対して不変ならば $[D,H]=0$ $\Leftrightarrow[F,H]=0\Leftrightarrow F$ は保存する。これを無限小並進 $D=1-i\delta\vec r\cdot\vec p/\hbar$ に適用すると、$Q=D=I+i\varepsilon F$（極めて小さい変換を考える）：

$$
\varepsilon=|\delta\vec r|/\hbar,\qquad F=-\frac{\delta\vec r\cdot\vec p}{|\delta\vec r|}=-\vec e\cdot\vec p,\qquad [F,H]=0
$$

$\Rightarrow$ $\vec e$ は任意にとれるので、任意の方向の $p$ 成分が保存し、ゆえに $\vec p$ が保存する。

**空間回転対称性 & 角運動量保存**

まず系を $z$ 軸のまわりに無限小角度 $\delta\varphi$ だけ回転させることを考える：

$$
\begin{aligned} &\varphi\to\varphi'=\varphi+\delta\varphi,\qquad \psi\to\psi'\equiv R\psi,\qquad \psi'(\varphi')=\psi'(\varphi+\delta\varphi)=\psi(\varphi)\\ \Rightarrow\ &R\psi(\varphi+\delta\varphi)=\psi(\varphi)\\ \Rightarrow\ &R\psi(\varphi)=\psi(\varphi-\delta\varphi)=\sum_{k=0}^{\infty}\frac{1}{k!}\Big(-\delta\varphi\frac{\partial}{\partial\varphi}\Big)^k\psi=\exp\Big[-\delta\varphi\frac{\partial}{\partial\varphi}\Big]\psi(\varphi)\\ \Rightarrow\ &R(\delta\varphi)=\exp\Big[-\delta\varphi\frac{\partial}{\partial\varphi}\Big]=\exp[-i\delta\varphi\,\hat l_z/\hbar],\qquad \hat l_z=-i\hbar\frac{\partial}{\partial\varphi} . \end{aligned}
$$

三次元空間における $\hat n$ 方向の無限小位置ベクトルを考える：

$$
\vec r\to\vec r'=\vec r+\delta\vec r,\qquad \delta\vec r=\delta\vec\varphi\times\vec r=\delta\varphi\,\hat n\times\vec r ,
$$

$$
\begin{aligned} &\psi\to\psi'\equiv R\psi,\qquad \psi'(\vec r')=\psi(\vec r),\qquad R\psi(\vec r+\delta\vec r)=\psi(\vec r),\\ &R\psi(\vec r)=\psi(\vec r-\delta\vec r)=\psi(\vec r-\delta\varphi\,\vec n\times\vec r) =\psi(\vec r)-\delta\varphi(\vec n\times\vec r)\cdot\nabla\psi(\vec r)+\cdots\qquad\text{多変数 Taylor}\\ &\phantom{R\psi(\vec r)}=\exp[-\delta\varphi(\vec n\times\vec r)\cdot\nabla]\,\psi(\vec r)\\ \Rightarrow\ &R(\delta\varphi)=R(\delta\varphi\,\vec n)=\exp[-\delta\varphi(\vec n\times\vec r)\cdot\nabla] =\exp[-i\delta\varphi(\vec n\times\vec r)\cdot\vec p/\hbar]\\ &\phantom{R(\delta\varphi)}=\exp[-i\delta\varphi\,\vec n\cdot(\vec r\times\vec p)/\hbar]=\exp[-i\delta\varphi\,\vec n\cdot\vec l/\hbar]. \end{aligned}
$$

$\delta\varphi\to0$：$R=1-i\delta\varphi\,\vec n\cdot\vec l/\hbar$、すると $[\vec l,H]=0$ であり、角運動量は保存する。

$$
\psi^S_{n_1\cdots n_N}(q_1,\cdots,q_N)=\sqrt{\frac{\prod_i n_i!}{N!}}\sum_P P\big[\varphi_{k_1}(q_1)\cdots\varphi_{k_N}(q_N)\big]
$$

e.g. $N=3$ の系：

1.  $\displaystyle\psi^S_{111}(q_1,q_2,q_3)=\frac{1}{\sqrt{3!}}\big[1+P_{23}P_{31}+P_{12}P_{23}+P_{23}+P_{31}+P_{12}\big]\big[\varphi_1(q_1)\varphi_2(q_2)\varphi_3(q_3)\big]$、この対称状態はただ一つである。

2.  $\displaystyle\psi^S_{210}(q_1,q_2,q_3)=\frac{1}{\sqrt3}\big[\varphi_1(q_1)\varphi_1(q_2)\varphi_2(q_3)+\varphi_1(q_1)\varphi_1(q_3)\varphi_2(q_2)+\varphi_1(q_2)\varphi_1(q_3)\varphi_2(q_1)\big]$、この対称状態は全部で 6 個ある。

3.  $n_1=3$、$n_2=n_3=0$：$\psi^S_{300}(q_1,q_2,q_3)=\varphi_1(q_1)\varphi_1(q_2)\varphi_1(q_3)$。

### 4.5　同種粒子系と波動関数の交換対称性

**4.5.1　交換対称性**

同じ種類の粒子：**同種粒子**（identical particles）。この概念は粒子の状態の量子化と本質的に結びついている。

同種粒子からなる多体系：あらゆる可観測量、特にハミルトニアンは、任意の二粒子の交換に対して不変である——**交換対称性**（exchange symmetry）。

e.g. He の二電子：

$$
H=\frac{p_1^2}{2m}+\frac{p_2^2}{2m}-\frac{2e^2}{r_1}-\frac{2e^2}{r_2}+\frac{e^2}{|\vec r_1-\vec r_2|},
$$

$P_{12}HP_{12}^{-1}=H$、$P_{12}$ は交換演算子、すなわち $[P_{12},H]=0$。同種粒子系は粒子の交換に対して一定の対称性をもつ。

相互作用を無視して、交換対称性をもつ波動関数を構成する（相互作用がある場合はそれらで展開すればよい）。

波動関数 $\psi(q_1,\cdots,q_i,\cdots,q_j,\cdots,q_N)$、$q_i$：座標。

$$
P_{ij}\psi(q_1,\cdots,q_i,\cdots,q_j,\cdots,q_N)\equiv\psi(q_1,\cdots,q_j,\cdots,q_i,\cdots,q_N),
$$

$P_{ij}\psi$ と $\psi$ は同じ量子状態であるから $P_{ij}\psi=C\psi$、$P_{ij}^2\psi=C^2\psi=\psi$ $\Rightarrow$ $C=\pm1$ であり、$P_{ij}$ の固有値は $\pm1$ の二つだけである。

よって同種粒子系は $P_{ij}\psi=+\psi$ または $P_{ij}\psi=-\psi$ でなければならない（$\forall i\neq j$）：

$$
P_{ij}\psi=\psi\quad\text{対称波動関数},\qquad P_{ij}\psi=-\psi\quad\text{反対称波動関数}.
$$

$[P_{ij},H]=0$ であるから $P_{ij}$ はすべて保存量である。さらに $P_{ij}$ はすべて対等なので $\Rightarrow$ $P_{ij}$ の同時固有状態が存在する：完全対称 / 完全反対称。

実験 $\Rightarrow$ 交換対称性は粒子のスピンと関係している：

Bose 粒子；Fermi 粒子。

スピン；$0,1,2\ \hbar$；$\frac12,\frac32,\frac52\ \hbar$。

例；$\pi$ 中間子 ($s=0$)、光子 ($s=1$)；電子、陽子、中性子。

対称；反対称。

「素粒子」からなる複合粒子：$\alpha$ 粒子。内部状態が変わらなければ、同種粒子の扱いが適用できる：

- 奇数個の Fermi 粒子 $\to$ Fermi 粒子、e.g. ${}^3_1\mathrm H_2$（三重水素）、${}^3_2\mathrm{He}_1$；

- 偶数個の Fermi 粒子 / Bose 粒子 $\to$ Bose 粒子、e.g. ${}^2_1\mathrm H_1$（重水素）、${}^4_2\mathrm{He}_2$。

実例：同種二原子分子の回転スペクトル線の強度の交互変化；同種粒子の散乱断面積。

**4.5.2　2-identical particle system**

相互作用を無視すると $H=h(q_1)+h(q_2)$、$h(q)$：一粒子ハミルトニアン、$[P_{12},H]=0$。

$h(q)$ の固有値方程式 $h(q)\varphi_k(q)=\varepsilon_k\varphi_k(q)$。一方が $\varphi_{k_1}$ 状態、もう一方が $\varphi_{k_2}$ 状態にあるとすると

$$
\varphi_{k_1}(q_1)\varphi_{k_2}(q_2)\quad\text{と}\quad\varphi_{k_1}(q_2)\varphi_{k_2}(q_1)
$$

対応するエネルギー（二粒子）はいずれも $\varepsilon_{k_1}+\varepsilon_{k_2}$：**交換縮退**（exchange degeneracy）（$\neq$ 交換対称性）。

**Bose 粒子：交換対称**

1.  $k_1\neq k_2$：

$$
\psi^S_{k_1k_2}(q_1,q_2)=\frac{1}{\sqrt2}\big[\varphi_{k_1}(q_1)\varphi_{k_2}(q_2)+\varphi_{k_1}(q_2)\varphi_{k_2}(q_1)\big]=\frac{1}{\sqrt2}(1+P_{12})\varphi_{k_1}(q_1)\varphi_{k_2}(q_2),
$$

$\frac{1}{\sqrt2}$：規格化因子。

2.  $k_1=k_2=k$：$\psi^S_{kk}(q_1,q_2)=\varphi_k(q_1)\varphi_k(q_2)$。

**Fermi 粒子：反対称**

$$
\begin{aligned} \psi^A_{k_1k_2}(q_1,q_2)&=\frac{1}{\sqrt2}\big[\varphi_{k_1}(q_1)\varphi_{k_2}(q_2)-\varphi_{k_1}(q_2)\varphi_{k_2}(q_1)\big] =\frac{1}{\sqrt2}\begin{vmatrix}\varphi_{k_1}(q_1) & \varphi_{k_1}(q_2)\\ \varphi_{k_2}(q_1) & \varphi_{k_2}(q_2)\end{vmatrix}\\ &=\frac{1}{\sqrt2}(1-P_{12})\varphi_{k_1}(q_1)\varphi_{k_2}(q_2), \end{aligned}
$$

$k_1=k_2\Rightarrow\psi^A\equiv0$。

> **【Pauli の排他原理】**
>
> 二つの同種 Fermi 粒子が同じ一粒子状態を占めることは許されない。

**例 12**　 二つの同種自由粒子がともに運動量固有状態にある。

\(a\) 交換対称性を考慮しない場合：

$$
\psi_{k_\alpha k_\beta}(\vec r_1,\vec r_2)=\frac{1}{(2\pi)^3}e^{i(\vec k_\alpha\cdot\vec r_1+\vec k_\beta\cdot\vec r_2)},
$$

$\hbar\vec k_\alpha$、$\hbar\vec k_\beta$ はそれぞれ粒子 1、2 の運動量。

$$
\vec r=\vec r_1-\vec r_2,\quad \vec R=\tfrac12(\vec r_1+\vec r_2),\quad \vec k=\tfrac12(\vec k_\alpha-\vec k_\beta),\quad \vec K=\vec k_\alpha+\vec k_\beta
$$

$$
\Rightarrow\ \vec r_1=\vec R+\tfrac12\vec r,\quad \vec r_2=\vec R-\tfrac12\vec r,\quad \vec k_\alpha=\tfrac12\vec K+\vec k,\quad \vec k_\beta=\tfrac12\vec K-\vec k \ \Rightarrow\ \psi_{k_\alpha k_\beta}(\vec r_1,\vec r_2)\sim e^{i\vec K\cdot\vec R+i\vec k\cdot\vec r} .
$$

粒子 1、2 を交換しても $\vec R$ は変わらない。相対運動部分の波動関数は

$$
\phi_{\vec k}(\vec r)=\frac{1}{(2\pi)^{3/2}}e^{i\vec k\cdot\vec r},
$$

よって $(r,r+dr)$ の球殻中にこの粒子を見出す確率は

$$
r^2dr\int|\phi_{\vec k}(\vec r)|^2d\Omega=\frac{4\pi r^2}{(2\pi)^3}dr=(4\pi r^2dr)P(r),\qquad P(r)=\frac{1}{(2\pi)^3}\ \ \text{確率密度}.
$$

\(b\) 交換反対称な波動関数：$1\leftrightarrow2$、$\vec r\to-\vec r$、反対称な相対運動波動関数

$$
\begin{aligned} \phi^A_{\vec k}(\vec r)&=\frac{1}{\sqrt2}(1-P_{12})\frac{1}{(2\pi)^{3/2}}e^{i\vec k\cdot\vec r} =\frac{1}{\sqrt2}\frac{1}{(2\pi)^{3/2}}e^{i\vec k\cdot\vec r}-\frac{1}{\sqrt2}\frac{1}{(2\pi)^{3/2}}e^{i\vec k\cdot(-\vec r)} =\frac{i\sqrt2}{(2\pi)^{3/2}}\sin(\vec k\cdot\vec r), \end{aligned}
$$

$$
\begin{aligned} 4\pi r^2P^A(r)\,dr&\equiv r^2dr\int|\phi^A_{\vec k}(\vec r)|^2d\Omega=\frac{2r^2dr}{(2\pi)^3}\int\sin^2(\vec k\cdot\vec r)\,d\Omega\\ &=\frac{2r^2dr}{(2\pi)^3}\int_0^{2\pi}d\varphi\int_0^\pi\sin^2(kr\cos\theta)\sin\theta\,d\theta =\frac{4\pi r^2dr}{(2\pi)^3}\Big[1-\frac{\sin(2kr)}{2kr}\Big], \end{aligned}
$$

$$
P^A(r)=\frac{1}{(2\pi)^3}\Big(1-\frac{\sin(2kr)}{2kr}\Big).
$$

(c) 交換対称な波動関数：

$$
P^S(r)=\frac{1}{(2\pi)^3}\Big(1+\frac{\sin(2kr)}{2kr}\Big).
$$

![図 3](/posts/quantum-mechanics-note-2/fig_3.png)

$\vec r\to0$ のとき交換反対称の確率 $\to0$。$\vec r\to\infty$ では三つの場合に違いはない。

**4.5.3　$N$-Fermi System**

$$
\psi^A_{k_1k_2k_3}(q_1,q_2,q_3)=\frac{1}{\sqrt{3!}}\begin{vmatrix}\varphi_{k_1}(q_1)&\varphi_{k_1}(q_2)&\varphi_{k_1}(q_3)\\ \vdots&\vdots&\vdots\end{vmatrix} =\mathcal A\,\varphi_{k_1}(q_1)\varphi_{k_2}(q_2)\varphi_{k_3}(q_3),
$$

$$
\mathcal A=\frac{1}{\sqrt{3!}}\big[I+P_{23}P_{31}+P_{12}P_{23}-P_{23}-P_{31}-P_{12}\big].
$$

一般化：

$$
\mathcal A=\frac{1}{\sqrt{N!}}\sum_P\delta_PP,\qquad \delta_P=\begin{cases}1, & \text{偶置換}\\ -1, & \text{奇置換}\end{cases}
$$

$P$：$N$ 個の粒子の一つの置換。

**4.5.4　$N$-Bose System**

Pauli 原理の制約を受けない。$n_i$ 個の Bose 粒子が $k_i$ 状態にある（$i=1,2,\cdots,N$）、$\sum_{i=1}^Nn_i=N$。波動関数は

$$
\sum_PP\big[\underbrace{\varphi_{k_1}(q_1)\cdots\varphi_{k_1}(q_{n_1})}_{n_1\text{ 個}}\cdot\underbrace{\varphi_{k_2}(q_{n_1+1})\cdots\varphi_{k_2}(q_{n_1+n_2})}_{n_2\text{ 個}}\cdots\big],
$$

$P$ は異なる一粒子状態にある粒子の置換を指し、そのような置換は全部で $\dfrac{N!}{n_1!\,n_2!\cdots n_N!}$ 個ある（$N$ 個を $n_1,\cdots,n_N$ のグループに分ける）。

## 第 5 章　中心力場

### 5.1.1　角運動量保存と動径方程式

$$
H=\frac{p^2}{2\mu}+V(r)=-\frac{\hbar^2}{2\mu}\nabla^2+V(r)
$$

*証明.* （$[\vec l,H]=0$）

$$
[\vec l,p_x^2+p_y^2+p_z^2]=[\hat l_x\vec i+\hat l_y\vec j+\hat l_z\vec k,\ p_x^2+p_y^2+p_z^2],
$$

$$
[\hat l_\alpha,\hat p_\beta]=\varepsilon_{\alpha\beta\gamma}i\hbar p_\gamma,\qquad \sum_\beta[\hat l_\alpha,\hat p_\beta^2]=\sum_\beta\big(p_\beta[\hat l_\alpha,\hat p_\beta]+[\hat l_\alpha,\hat p_\beta]p_\beta\big)=0,
$$

$$
[\vec l,p^2]=0 .
$$

さらに $[\vec l,H]=0$ $\Rightarrow$ $\vec l=\vec r\times\vec p$ は保存量である。$V(r)$ は球対称。 $\square$

$$
\begin{aligned} p^2=-\hbar^2\nabla^2&=-\frac{\hbar^2}{r^2}\frac{\partial}{\partial r}r^2\frac{\partial}{\partial r}+\frac{\vec l^{\,2}}{r^2} =-\hbar^2\Big[\frac{\partial^2}{\partial r^2}+\frac2r\frac{\partial}{\partial r}\Big]+\frac{\vec l^{\,2}}{r^2} =-\frac{\hbar^2}{r}\frac{\partial^2}{\partial r^2}r+\frac{\vec l^{\,2}}{r^2}. \end{aligned}
$$

**エネルギー固有値方程式**

$$
\Big[\underbrace{-\frac{\hbar^2}{2\mu}\frac1r\frac{\partial^2}{\partial r^2}r}_{\text{動径運動エネルギー}}+\underbrace{\frac{\vec l^{\,2}}{2\mu r^2}}_{\text{遠心力ポテンシャル}}+V(r)\Big]\psi=E\psi
$$

$\vec l$ の各成分はいずれも保存量であるが、各成分どうしは交換しない。4.1.2 の定理により、系のエネルギー準位は一般に縮退する。

$[\vec l^{\,2},l_\alpha]=0$ なので、CSCCO として $(H,\vec l^{\,2},l_z)$ をとれる。エネルギー固有値方程式の解は $(\vec l^{\,2},l_z)$ の固有状態（同時固有状態）にとれる：

$$
\psi(r,\theta,\varphi)=R_l(r)\,Y_{lm}(\theta,\varphi),\qquad l=0,1,2,\cdots,\quad m=l,l-1,\cdots,-l .
$$

**\# 復習：$(\vec l^{\,2},l_z)$ の同時固有状態**

$$
\begin{cases} \hat l_x=i\hbar\Big(\sin\varphi\dfrac{\partial}{\partial\theta}+\cot\theta\cos\varphi\dfrac{\partial}{\partial\varphi}\Big)\\[2mm] \hat l_y=i\hbar\Big(-\cos\varphi\dfrac{\partial}{\partial\theta}+\cot\theta\sin\varphi\dfrac{\partial}{\partial\varphi}\Big)\\[2mm] \hat l_z=-i\hbar\dfrac{\partial}{\partial\varphi} \end{cases}
$$

導出：

$$
\begin{cases} x=r\sin\theta\cos\varphi\\ y=r\sin\theta\sin\varphi\\ z=r\cos\theta\end{cases}\qquad \begin{cases} r=\sqrt{x^2+y^2+z^2}\\ \theta=\arctan\dfrac{\sqrt{x^2+y^2}}{z}\\ \varphi=\arctan\dfrac yx\end{cases}
$$

$$
\begin{aligned} \hat l_z&=-i\hbar\Big(x\frac{\partial}{\partial y}-y\frac{\partial}{\partial x}\Big)\\ &=-i\hbar\Big[r\sin\theta\cos\varphi\Big(\frac{\partial r}{\partial y}\frac{\partial}{\partial r}+\frac{\partial\theta}{\partial y}\frac{\partial}{\partial\theta}+\frac{\partial\varphi}{\partial y}\frac{\partial}{\partial\varphi}\Big) -r\sin\theta\sin\varphi\Big(\frac{\partial r}{\partial x}\frac{\partial}{\partial r}+\frac{\partial\theta}{\partial x}\frac{\partial}{\partial\theta}+\frac{\partial\varphi}{\partial x}\frac{\partial}{\partial\varphi}\Big)\Big]\\ &=-i\hbar\,r\sin\theta\Big[\cos\varphi\Big(\sin\theta\sin\varphi\frac{\partial}{\partial r}+\frac{r\cos\theta}{r^2}\frac{r\sin\theta\sin\varphi}{r\sin\theta}\frac{\partial}{\partial\theta}+\frac{r\sin\theta\cos\varphi}{r^2\sin^2\theta}\frac{\partial}{\partial\varphi}\Big)\\ &\qquad\qquad-\sin\varphi\Big(\sin\theta\cos\varphi\frac{\partial}{\partial r}+\frac{r\cos\theta}{r^2}\cos\varphi\frac{\partial}{\partial\theta}-\frac{r\sin\theta\sin\varphi}{r^2\sin^2\theta}\frac{\partial}{\partial\varphi}\Big)\Big]\\ &=-i\hbar\frac{\partial}{\partial\varphi} . \end{aligned}
$$

$$
\begin{aligned} \vec l^{\,2}&=\hat l_x\hat l_x+\hat l_y\hat l_y+\hat l_z\hat l_z\\ &=-\hbar^2\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big)\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big)\\ &\quad-\hbar^2\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big)\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big) -\hbar^2\frac{\partial^2}{\partial\varphi^2}\\ &=-\hbar^2\Big[\sin^2\varphi\frac{\partial^2}{\partial\theta^2}+2\sin\varphi\cot\theta\cos\varphi\frac{\partial^2}{\partial\theta\partial\varphi}-\frac{1}{\sin^2\theta}\sin\varphi\cos\varphi\frac{\partial}{\partial\varphi}\\ &\qquad\quad+\cot\theta\cos^2\varphi\frac{\partial}{\partial\theta}+\cot^2\theta\cos^2\varphi\frac{\partial^2}{\partial\varphi^2}-\cot^2\theta\cos\varphi\sin\varphi\frac{\partial}{\partial\varphi}\Big]\\ &\quad-\hbar^2\Big[\cos^2\varphi\frac{\partial^2}{\partial\theta^2}-2\cos\varphi\sin\varphi\cot\theta\frac{\partial^2}{\partial\theta\partial\varphi}+\frac{1}{\sin^2\theta}\sin\varphi\cos\varphi\frac{\partial}{\partial\varphi}\\ &\qquad\quad+\cot\theta\sin^2\varphi\frac{\partial}{\partial\theta}+\cot^2\theta\sin^2\varphi\frac{\partial^2}{\partial\varphi^2}+\cot^2\theta\cos\varphi\sin\varphi\frac{\partial}{\partial\varphi}\Big] -\hbar^2\frac{\partial^2}{\partial\varphi^2}\\ &=-\hbar^2\Big(\frac{\partial^2}{\partial\theta^2}+\cot\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big)\qquad(\cot^2\theta+1)\\ &=-\hbar^2\Big[\frac{1}{\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big] =-\frac{\hbar^2}{\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\hat l_z^2 . \end{aligned}
$$

$l_z$ の固有状態をとる

$$
\psi_m(\varphi)=\frac{1}{\sqrt{2\pi}}e^{im\varphi},\qquad m=0,\pm1,\pm2,\cdots,
$$

このとき $\vec l^{\,2}$ の固有関数は変数分離されている：$Y(\theta,\varphi)=\Theta(\theta)\,\psi_m(\varphi)$。

$\vec l^{\,2}Y(\theta,\varphi)=\lambda\hbar^2Y(\theta,\varphi)$ に代入すると：

$$
\begin{aligned} \Rightarrow\ &-\frac{\hbar^2}{\sin\theta}\frac{d}{d\theta}\Big[\sin\theta\frac{d}{d\theta}\Theta(\theta)\Big]\frac{1}{\sqrt{2\pi}}e^{im\varphi}+\frac{\hbar^2}{\sqrt{2\pi}}m^2e^{im\varphi}\frac{1}{\sin^2\theta}\Theta(\theta) =\lambda\hbar^2\Theta(\theta)\frac{1}{\sqrt{2\pi}}e^{im\varphi}\\ \Rightarrow\ &\frac{1}{\sin\theta}\frac{d}{d\theta}\big(\sin\theta\,\Theta'(\theta)\big)+\Big(\lambda-\frac{m^2}{\sin^2\theta}\Big)\Theta(\theta)=0 . \end{aligned}
$$

$\xi=\cos\theta$ とおくと：

$$
\frac{d}{d\xi}\Big[(1-\xi^2)\frac{d}{d\xi}\Theta\Big]+\Big(\lambda-\frac{m^2}{1-\xi^2}\Big)\Theta=0,
$$

$$
(1-\xi^2)\frac{d^2}{d\xi^2}\Theta-2\xi\frac{d}{d\xi}\Theta+\Big(\lambda-\frac{m^2}{1-\xi^2}\Big)\Theta=0 ,
$$

すなわち **Legendre 陪微分方程式**（associated Legendre equation）である。

**Legendre 多項式**

Legendre 方程式

$$
(1-x^2)\frac{d^2y}{dx^2}-2x\frac{dy}{dx}+\lambda y=0,
$$

解を $y=\sum_{k=0}^\infty c_kx^k$ とおくと：

$$
(1-x^2)\sum_{k=2}^\infty c_kx^{k-2}\cdot k(k-1)-2\sum_{k=1}^\infty c_kx^k\,k+\lambda\sum c_kx^k=0,
$$

$$
(k+1)(k+2)c_{k+2}-k(k+1)c_k+\lambda c_k=0\ \Rightarrow\ c_{k+2}=\frac{k(k+1)-\lambda}{(k+1)(k+2)}c_k
$$

$\Rightarrow$ 線形独立な二つの解：$c_0\to c_2,c_4,\cdots$；$c_1\to c_3,c_5,\cdots$。

$$
y_1(x)=c_0+c_2x^2+c_4x^4+\cdots,\qquad y_2(x)=c_1x+c_3x^3+\cdots
$$

**$x=\pm1$ での振る舞い**

$$
k\to\infty:\quad \frac{c_{k+2}}{c_k}\sim1-\frac2k,\qquad k=\text{偶数}=2m:\quad \frac{c_{k+2}}{c_k}\sim1-\frac1m,\quad \frac{c_{2m+2}}{c_{2m}}=\frac{m-1}{m}.
$$

これは

$$
\begin{aligned} \ln(1+x)+\ln(1-x)=\ln(1-x^2)&=-\sum_{n=1}^\infty\frac{(-1)^n}{n}x^n-\sum_{n=1}^\infty\frac{(-1)^n}{n}(-x)^n\\ &=-\sum_{n=1}^\infty\Big(\frac{1+(-1)^n}{n}\Big)x^n=-\sum_{m=1}^\infty\frac1mx^{2m},\\ \frac{c_{2m+2}}{c_{2m}}&=\frac{\frac{1}{m+1}}{\frac1m}\sim\frac{m-1}{m} \end{aligned}
$$

と係数比が同じである。$|x|\to1$ で $\ln(1-x^2)\to\infty$ となるので、$y_1$ は発散する。同様に $y_2$ も発散する $\Rightarrow$ 級数は途中で打ち切られて多項式になる

$$
\Rightarrow\ \lambda=l(l+1),\qquad l=0,1,\cdots
$$

通常 $c_l=\dfrac{(2l)!}{2^l(l!)^2}$ と定める。

$$
\begin{aligned} c_{k+2}&=\frac{k(k+1)-\lambda}{(k+1)(k+2)}c_k,\qquad c_{k+2}=-\frac{l(l+1)-k(k+1)}{(k+1)(k+2)}c_k,\\ c_k&=-\frac{(k+1)(k+2)}{l(l+1)-k(k+1)}c_{k+2},\\ c_{l-2}&=-\frac{(l-1)l}{l(l+1)-(l-2)(l-1)}c_l=-\frac{l(l-1)}{4l-2}c_l,\\ c_{l-2k}&=-\frac{(l-2k+1)(l-2k+2)}{l(l+1)-(l-2k)(l-2k+1)}c_{l-2k+2}=-\frac{(l-2k+1)(l-2k+2)}{4kl-2k(2k-1)}c_{l-2k+2}\\ &=-\frac{(l-2k+1)(l-2k+2)}{2k(2l-2k+1)}c_{l-2k+2}\\ &=(-1)^k\frac{l(l-1)\cdots(l-2k+1)}{2^kk!\,(2l-1)(2l-3)\cdots(2l-2k+1)}c_l =(-1)^k\frac{\frac{l!}{(l-2k)!}}{2^kk!\,\frac{(2l-1)!!}{(2l-2k-1)!!}}\cdot\frac{(2l)!}{2^l(l!)^2}, \end{aligned}
$$

$$
(2l-1)!!=(2l)!/(2l)!!=\frac{(2l)!}{2^l\,l!},\qquad (2l-2k-1)!!=\frac{(2(l-k))!}{2^{l-k}(l-k)!},
$$

$$
c_{l-2k}=(-1)^k\frac{(2l-2k)!\,2^k\,(l!)^2}{2^kk!\,(l-k)!\,(l-2k)!\,(2l)!}\cdot\frac{(2l)!}{2^l(l!)^2}=(-1)^k\frac{(2l-2k)!}{2^l\,k!\,(l-k)!\,(l-2k)!} .
$$

> **【Legendre 多項式】**
> 
> $$P_l(x)=\sum_{k=0}^{[l/2]}c_{l-2k}\,x^{l-2k},\qquad c_{l-2k}=(-1)^k\frac{(2l-2k)!}{2^l\,k!\,(l-k)!\,(l-2k)!}$$
>
> $P_l(-x)=(-1)^lP_l(x)$ が成り立つ。$P_0(x)=1$，$P_1(x)=x$，$P_2(x)=\frac12(3x^2-1)$。
>

**Legendre 陪多項式**

$$
\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+\Big(\lambda-\frac{m^2}{1-x^2}\Big)y=0
$$

$z=1-x$ とおく：

$$
-\frac{d}{dz}\Big[z(2-z)\Big(-\frac{dy}{dz}\Big)\Big]+\Big(\lambda-\frac{m^2}{z(2-z)}\Big)y=0
$$

$$
\Rightarrow\ \frac{d^2y}{dz^2}+\frac{2(1-z)}{z(2-z)}\frac{dy}{dz}+\Big[\frac{\lambda}{z(2-z)}-\frac{m^2}{z^2(2-z)^2}\Big]y=0 .
$$

$x\to+1$，$z\to0$ のとき：

$$
\frac{d^2y}{dz^2}+\frac1z\frac{dy}{dz}-\frac{m^2}{4z^2}y=0 .
$$

$y=z^s$ を代入：$s(s-1)+s-\frac{m^2}{4}=0$ $\Rightarrow$ $s=\pm\frac{|m|}{2}$。しかし $s=-\frac{|m|}{2}$ のとき $y=z^{-|m|/2}$ は $z\to0$ で発散する $\Rightarrow$ $z\approx0$（$x\approx+1$）では $y\propto(1-x)^{|m|/2}$。$x\approx-1$ についても同様に議論すると $\Rightarrow$ $y\propto(1+x)^{|m|/2}$。そこで解を次のようにおける

$$
y(x)=(1+x)^{\frac{|m|}{2}}(1-x)^{\frac{|m|}{2}}v(x)=(1-x^2)^{\frac{|m|}{2}}v(x),
$$

$\frac{d}{dx}\big[(1-x^2)\frac{dy}{dx}\big]+\big(\lambda-\frac{m^2}{1-x^2}\big)y=0$ に代入すると：

$$
\begin{aligned} \Rightarrow\ &\frac{d}{dx}\Big[(1-x^2)^{\frac{|m|}{2}}\cdot|m|\cdot(-x)v(x)+(1-x^2)^{\frac{|m|}{2}+1}v'(x)\Big]\\ &+\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{\frac{|m|}{2}}v(x)=0\\ \Rightarrow\ &(1-x^2)^{\frac{|m|}{2}+1}v''(x)+(|m|+2)(1-x^2)^{\frac{|m|}{2}}(-x)v'(x)\\ &-(1-x^2)^{\frac{|m|}{2}}|m|v(x)+(1-x^2)^{\frac{|m|}{2}-1}|m|^2(x^2)v(x)\\ &-x(1-x^2)^{\frac{|m|}{2}}|m|v'(x)+\lambda(1-x^2)^{\frac{|m|}{2}}v(x)-m^2(1-x^2)^{\frac{|m|}{2}-1}v(x)=0\\ \Rightarrow\ &(1-x^2)v''-2(|m|+1)xv'+\big(\lambda-|m|(|m|+1)\big)v=0\\ \Rightarrow\ &(1-x^2)v'''-2(|m|+2)xv''+\big(\lambda-(|m|+1)(|m|+2)\big)v'=0 \end{aligned}
$$

わかること：$|m|\to|m|+1$ のとき $v\to v'$ となる。

$m=0$ を考えると：$(1-x^2)v''-2xv'+\lambda v=0$、すなわち Legendre 方程式である。したがって $m$ に対する解は $v(x)=\dfrac{d^{|m|}}{dx^{|m|}}P_l(x)$ であり、Legendre 陪微分方程式の解は

$$
P_l^{|m|}(x)=(1-x^2)^{|m|/2}\frac{d^{|m|}}{dx^{|m|}}P_l(x);\qquad m\ge0\text{ のとき}\quad P_l^m(x)=(1-x^2)^{\frac m2}\frac{d^m}{dx^m}P_l(x).
$$

> **【Rodrigues の公式】**
> 
> $$P_l(x)=\frac{1}{2^l\cdot l!}\frac{d^l}{dx^l}(x^2-1)^l$$
>

*証明.*

$$
\begin{aligned} \frac{1}{2^l\cdot l!}\frac{d^l}{dx^l}(x^2-1)^l&=\frac{1}{2^l\cdot l!}\frac{d^l}{dx^l}\Big(\sum_{n=0}^{l}\frac{l!}{n!(l-n)!}(-1)^nx^{2(l-n)}\Big)\\ &=\frac{1}{2^l\cdot l!}\sum_{n=0}^{[l/2]}\frac{l!}{n!(l-n)!}(-1)^n\frac{(2l-2n)!}{(l-2n)!}x^{l-2n}\\ &=\sum_{n=0}^{[l/2]}(-1)^n\frac{(2l-2n)!}{2^l\cdot n!\,(l-n)!\,(l-2n)!}x^{l-2n}=P_l(x)\qquad\# \end{aligned}
$$

$\square$

Rodrigues の公式を使うと：

$$
P_l^m(x)=\frac{1}{2^l\cdot l!}(1-x^2)^{\frac m2}\frac{d^{l+m}}{dx^{l+m}}(x^2-1)^l .
$$

$m$ が負の値をとるとき（$|m|\le l$）も上式は成り立つ：

$$
\begin{aligned} P_l^m(x)&=(1-x^2)^{-\frac m2}\frac{d^{-m}}{dx^{-m}}P_l(x)=\frac{1}{2^l\cdot l!}(1-x^2)^{-\frac m2}\frac{d^{l-m}}{dx^{l-m}}(x^2-1)^l\\ &=\frac{1}{2^l\cdot l!}(1-x^2)^{\frac m2}\cdot(1-x^2)^{-m}\frac{d^{l-m}}{dx^{l-m}}(x^2-1)^l,\\ &(1-x^2)^{-m}\frac{d^{l-m}}{dx^{l-m}}(x^2-1)^l=\frac{d^{l+m}}{dx^{l+m}}(x^2-1)^l . \end{aligned}
$$

> **【$P_l^m$ の直交性】**
> 
> $$\int_{-1}^{+1}P_l^mP_{l'}^m\,dx=\frac{(l+m)!}{(l-m)!}\frac{2}{2l+1}\delta_{ll'}$$
>

**球面調和関数**

$$
Y_{lm}(\theta,\varphi)=(-1)^m\sqrt{\frac{2l+1}{4\pi}\frac{(l-m)!}{(l+m)!}}\,P_l^m(\cos\theta)\,e^{im\varphi},
$$

$$
l=0,1,2,\cdots,\qquad m=l,l-1,\cdots,0,\cdots,1-l,-l
$$

は $(\vec l^{\,2},l_z)$ の同時固有関数である：

$$
\vec l^{\,2}Y_{lm}=l(l+1)\hbar^2Y_{lm},\qquad l_zY_{lm}=m\hbar Y_{lm}\qquad\text{（$m$ は $l_z$ の量子数）}
$$

![図 4](/posts/quantum-mechanics-note-2/fig_4.png)

$Y^*_{lm}=(-1)^mY_{l,-m}$ が証明でき、

$$
\int_0^{2\pi}d\varphi\int_0^\pi\sin\theta\,d\theta\,Y^*_{lm}(\theta,\varphi)Y_{l'm'}(\theta,\varphi)=\delta_{ll'}\delta_{mm'}\qquad\text{（正規直交性）}.
$$

**空間反転** $\vec r\to-\vec r$：$(r,\theta,\varphi)\mapsto(r,\pi-\theta,\pi+\varphi)$。

$P_l^m(\cos\theta)$ は $\cos\theta$ の $(l-m)$ 次多項式であるから、

$$
P_l^m(\cos(\pi-\theta))=P_l^m(-\cos\theta)=(-1)^{l-m}P_l^m(\cos\theta) .
$$

なぜなら

$$
P_l^m(x)=\frac{1}{2^l\cdot l!}(1-x^2)^{m/2}\frac{d^{l+m}}{dx^{l+m}}(x^2-1)^l,
$$

$$
P_l^m(-x)=\frac{1}{2^l\cdot l!}(1-x^2)^{m/2}\frac{d^{l+m}}{d(-x)^{l+m}}\big((-x)^2-1\big)^l\ \ (-1)^{l-m}=(-1)^{l-m}P_l^m(x).
$$

$$
e^{im(\pi+\varphi)}=(-1)^me^{im\varphi}\ \Rightarrow\ Y_{lm}(\pi-\theta,\pi+\varphi)=(-1)^lY_{lm}(\theta,\varphi) .
$$

**簡単な球面調和関数**

$l\ m$；$Y_{lm}(\theta,\varphi)$；$r^lY_{lm}(\theta,\varphi)$。

$0\ 0$；$1/\sqrt{4\pi}$；$1/\sqrt{4\pi}$。

$1\ 0$；$\sqrt{3/4\pi}\,\cos\theta$；$\sqrt{3/4\pi}\,z$。

$1\ \pm1$；$\mp\sqrt{3/8\pi}\,\sin\theta\,e^{\pm i\varphi}$；$\mp\sqrt{3/8\pi}\,(x\pm iy)$。

$2\ 0$；$\sqrt{5/16\pi}\,(3\cos^2\theta-1)$；$\sqrt{5/16\pi}\,(2z^2-x^2-y^2)$。

$2\ \pm1$；$\mp\sqrt{15/8\pi}\,\cos\theta\sin\theta\,e^{\pm i\varphi}$；$\mp\sqrt{15/8\pi}\,(x\pm iy)z$。

$2\ \pm2$；$\frac12\sqrt{15/8\pi}\,\sin^2\theta\,e^{\pm2i\varphi}$；$\frac12\sqrt{15/8\pi}\,(x\pm iy)^2$。

**いくつかの有用な展開式**

1.

$$
e^{ikz}=e^{ikr\cos\theta}=\sum_{l=0}^\infty(2l+1)i^l\,j_l(kr)\,P_l(\cos\theta)=\sum_{l=0}^\infty\sqrt{4\pi(2l+1)}\,i^l\,j_l(kr)\,Y_{l0}(\theta),
$$

$$
Y_{l0}(\theta)=\sqrt{\frac{2l+1}{4\pi}}P_l(\cos\theta).
$$

2.

$$
\frac{1}{|\vec r_1-\vec r_2|}=\begin{cases}\dfrac{1}{r_2}\displaystyle\sum_{l=0}^\infty\Big(\frac{r_1}{r_2}\Big)^l\cdot P_l(\cos\theta), & r_1< r_2\\[3mm] \dfrac{1}{r_1}\displaystyle\sum_{l=0}^\infty\Big(\frac{r_2}{r_1}\Big)^l\cdot P_l(\cos\theta), & r_2< r_1\end{cases}
$$

$\theta$ は $\vec r_1$ と $\vec r_2$ のなす角である。

3.

$$
P_l(\cos\theta)=\frac{4\pi}{2l+1}\sum_{m=-l}^{l}Y^*_{lm}(\theta_1,\varphi_1)\,Y_{lm}(\theta_2,\varphi_2),
$$

$\theta$ は $\vec r_1$ の向き $(\theta_1,\varphi_1)$ と $\vec r_2$ の向き $(\theta_2,\varphi_2)$ のなす角である。

![図 5](/posts/quantum-mechanics-note-2/fig_5.png)

$\theta=0$、すなわち $\vec r_1\parallel\vec r_2$ のとき：$P_l(1)=1$，$\theta_1=\theta_2=\theta$，$\varphi_1=\varphi_2=\varphi$

> **【球面調和関数の加法定理】**
> 
> $$\sum_{m=-l}^{+l}Y^*_{lm}(\theta,\varphi)\,Y_{lm}(\theta,\varphi)=\frac{2l+1}{4\pi}$$
>

中心力場のエネルギー固有値方程式に戻ろう

$$
\Big[-\frac{\hbar^2}{2\mu}\frac1r\frac{\partial^2}{\partial r^2}r+\frac{\vec l^{\,2}}{2\mu r^2}+V(r)\Big]\psi=E\psi ,
$$

$(H,\vec l^{\,2},l_z)$ は CSCCO の一組であるから、上の解は $(\vec l^{\,2},l_z)$ の固有状態に選べる：

$$
\psi(r,\theta,\varphi)=R_l(r)\,Y_{lm}(\theta,\varphi),\qquad l=0,1,2,\cdots,\quad m=-l,\cdots,l .
$$

代入すると $R_l(r)$ が満たす条件が得られる（$\vec l^{\,2}\psi=l(l+1)\hbar^2\psi$）：

$$
\frac{\hbar^2}{2\mu}\frac1r\frac{d^2}{dr^2}\big(rR_l(r)\big)-\frac{l(l+1)\hbar^2}{2\mu r^2}R_l(r)+[E-V(r)]R_l(r)=0
$$

$$
\Rightarrow\ \frac{d^2}{dr^2}R_l(r)+\frac2r\frac{d}{dr}R_l(r)+\Big(\frac{2\mu}{\hbar^2}(E-V(r))-\frac{l(l+1)}{r^2}\Big)R_l(r)=0 .
$$

ときには次の置き換え $\chi_l(r)=rR_l(r)$ を行う：

> **【動径方程式】**
> 
> $$\chi_l''(r)+\Big(\frac{2\mu}{\hbar^2}[E-V(r)]-\frac{l(l+1)}{r^2}\Big)\chi_l(r)=0$$
>

よって、異なる中心力場のエネルギー固有関数の違いは動径波動関数 $R_l(r)$、あるいは $\chi_l(r)=rR_l(r)$ だけに現れる。 $R_l(r)$ には $l_z$ の固有値に関係する磁気量子数 $m$ が現れないので、$E$ は $m$ によらない（中心対称性 $\Rightarrow$ $z$ 軸の向きによらない） $\Rightarrow$ 中心力場中の粒子のエネルギー準位の縮退度は $2l+1$ である。$(H,\vec l^{\,2},l_z)$ を選べば、準位の縮退とその直交性の問題は自動的に解決される。

$l=0$ のとき、遠心力ポテンシャルは消える：

$$
\chi_l''(r)+\frac{2\mu}{\hbar^2}[E-V(r)]\chi_l(r)=0 ,
$$

一次元ポテンシャル $V(x)$ と似ている。ただし $V(r)$ の定義域は $r\ge0$、$V(x)$ の定義域は $-\infty< x<+\infty$ である。

境界条件：非束縛状態 $\to$ $E$ は連続；束縛状態 $\to$ $E$ は離散。

動径方程式 $\to$ **動径量子数**（radial quantum number） $n_r$，$n_r=0,1,2,\cdots$。これは $R_l(r)$ の節の数（$0,\infty$ を除く）を表す。

原子分光学：$l=0,1,2,3,4,5,6,\cdots$ の状態を $s,p,d,f,g,h,i,\cdots$ と呼ぶ。

### 5.1.2　$r\to0$ 近傍での動径波動関数の漸近的振る舞い

$\lim_{r\to0}r^2V(r)=0$ ならば、$r\to0$ で：

$$
\frac{d^2}{dr^2}R_l(r)+\frac2r\frac{d}{dr}R_l(r)+\Big(\frac{2\mu}{\hbar^2}(E-V(r))-\frac{l(l+1)}{r^2}\Big)R_l(r)=0
$$

$$
\Rightarrow\ \frac{d^2}{dr^2}R_l(r)+\frac2r\frac{d}{dr}R_l(r)-\frac{l(l+1)}{r^2}R_l(r)=0 .
$$

$r=0$ の近傍で $R_l(r)\propto r^s$ とすると：

$$
\Rightarrow\ s(s-1)+2s-l(l+1)=0\ \Rightarrow\ s(s+1)=l(l+1)\ \Rightarrow\ s=l\ \text{or}\ -(l+1).
$$

$\int|\psi|^2d^3r=$ 有限値 が要求されるので、$r=0$ の近傍で $R_l(r)\propto\dfrac{1}{r^s}$ ならば $s<\frac32$ でなければならない。

$l\ge1$ のとき $R_l(r)\propto r^{-(l+1)}$ は捨てなければならない。

$l=0$ のとき $R_0(r)\propto1/r$ はこの要請に反しないが、$r=0$ を含めると、$\psi\propto R_0(r)Y_{00}\propto1/r$ はエネルギー固有値方程式 $\big[-\frac{\hbar^2}{2m}\nabla^2+V(r)\big]\psi=E\psi$ の解ではない：

$$
\begin{aligned} \nabla^2\frac1r&=\frac{1}{r^2}\Big(\frac{\partial}{\partial r}\Big(r^2\frac{\partial}{\partial r}\Big(\frac1r\Big)\Big)\Big)=-4\pi\delta(\vec r),\\ &\int_0^{2\pi}d\varphi\int_0^\pi r^2\sin\theta\,d\theta\int_0^{+\infty}\frac{1}{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial}{\partial r}\Big(\frac1r\Big)\Big)dr\\ &=4\pi\int_0^{+\infty}d\Big(r^2\frac{\partial}{\partial r}\Big(\frac1r\Big)\Big)=4\pi\Big(r^2\frac{\partial}{\partial r}\Big(\frac1r\Big)\Big|_0^{+\infty}\Big)=-4\pi \end{aligned}
$$

$$
\Rightarrow\ -\frac{\hbar^2}{2m}\big(-4\pi\delta(\vec r)\big)=(E-V(r))\frac1r\qquad\text{満たさない}
$$

$\Rightarrow$ したがって $r\to0$ では $R_l(r)\propto r^l$ の解だけが残る

$$
\Rightarrow\ \lim_{r\to0}\chi_l(r)=0\qquad\text{（}r=0\text{ での境界条件）}
$$

### 5.1.3　二体問題の一体問題への帰着

質量 $m_1$、$m_2$ の粒子があり、相互作用 $V(|\vec r_1-\vec r_2|)=V(r)$ は $r=|\vec r_1-\vec r_2|$ だけに依存するとする。エネルギー固有値方程式：

$$
\Big[-\frac{\hbar^2}{2m_1}\nabla_1^2-\frac{\hbar^2}{2m_2}\nabla_2^2+V(|\vec r_1-\vec r_2|)\Big]\psi(\vec r_1,\vec r_2)=E_T\,\psi(\vec r_1,\vec r_2)\qquad(E_T\text{：全エネルギー})
$$

$$
\vec R=\frac{m_1\vec r_1+m_2\vec r_2}{m_1+m_2},\qquad \vec r=\vec r_1-\vec r_2,\qquad \frac{1}{m_1}\nabla_1^2+\frac{1}{m_2}\nabla_2^2=\frac1M\nabla_R^2+\frac1\mu\nabla_r^2 ,
$$

$$
\vec R+\frac{m_2}{m_1+m_2}\vec r=\vec r_1,\qquad \vec R-\frac{m_1}{m_1+m_2}\vec r=\vec r_2,
$$

$$
\frac{d}{dR}=\frac{\partial}{\partial r_1}+\frac{\partial}{\partial r_2},\qquad \frac{d}{dr}=\frac{m_2}{m_1+m_2}\frac{\partial}{\partial r_1}-\frac{m_1}{m_1+m_2}\frac{\partial}{\partial r_2},
$$

$$
\begin{aligned} &\frac{1}{m_1+m_2}\Big(\frac{\partial}{\partial r_1}+\frac{\partial}{\partial r_2}\Big)\Big(\frac{\partial}{\partial r_1}+\frac{\partial}{\partial r_2}\Big)\\ &\quad+\frac{m_1+m_2}{m_1m_2}\Big(\frac{m_2}{m_1+m_2}\frac{\partial}{\partial r_1}-\frac{m_1}{m_1+m_2}\frac{\partial}{\partial r_2}\Big)\Big(\frac{m_2}{m_1+m_2}\frac{\partial}{\partial r_1}-\frac{m_1}{m_1+m_2}\frac{\partial}{\partial r_2}\Big)\\ &=\frac{1}{m_1+m_2}\Big(\frac{\partial^2}{\partial r_1^2}+\frac{\partial^2}{\partial r_2^2}+2\frac{\partial^2}{\partial r_1\partial r_2}\Big)\\ &\quad+\frac{m_2}{m_1(m_1+m_2)}\frac{\partial^2}{\partial r_1^2}+\frac{m_1}{m_2(m_1+m_2)}\frac{\partial^2}{\partial r_2^2}-2\frac{1}{m_1+m_2}\frac{\partial^2}{\partial r_1\partial r_2}\\ &=\frac{1}{m_1}\frac{\partial^2}{\partial r_1^2}+\frac{1}{m_2}\frac{\partial^2}{\partial r_2^2}, \end{aligned}
$$

すると次のようになる

$$
\Big(-\frac{\hbar^2}{2M}\nabla_R^2-\frac{\hbar^2}{2\mu}\nabla^2+V(r)\Big)\Psi=E_T\Psi .
$$

変数分離 $\Psi=\phi(\vec R)\psi(\vec r)$ を行うと：

$$
-\frac{\hbar^2}{2M}\psi(\vec r)\nabla_R^2\phi(\vec R)-\frac{\hbar^2}{2\mu}\phi(\vec R)\nabla^2\psi(\vec r)+V(r)\psi(\vec r)\phi(\vec R)=E_T\,\phi(\vec R)\psi(\vec r)
$$

$$
\Rightarrow\ -\frac{\hbar^2}{2M}\nabla_R^2\phi(\vec R)=E_C\,\phi(\vec R),\qquad \Big(-\frac{\hbar^2}{2\mu}\nabla^2+V(r)\Big)\psi(\vec r)=E\psi(\vec r),\qquad E=E_T-E_C .
$$

以下では $V(r)$ の具体例を考える。

### 5.2　無限に深い球形井戸型ポテンシャル

$$
V(r)=\begin{cases}0, & r< a\\ \infty, & r>a\end{cases}\qquad\text{束縛状態のみ存在}
$$

復習：動径方程式、$\chi_l(r)=rR_l(r)$，

$$
\chi_l''(r)+\Big[\frac{2\mu}{\hbar^2}(E-V(r))-\frac{l(l+1)}{r^2}\Big]\chi_l(r)=0 .
$$

$s$ 状態（$l=0$）のとき：

$$
\chi_0''(r)+\frac{2\mu}{\hbar^2}(E-V(r))\chi_0(r)=0,\qquad \text{境界条件：}\ \chi_0(0)=0,\quad \chi_0(a)=0 .
$$

井戸の内部（$0\le r\le a$）：

$$
\chi_0''(r)+\frac{2\mu}{\hbar^2}E\chi_0(r)=0,\qquad\text{then}\quad k=\frac{\sqrt{2\mu E}}{\hbar} .
$$

$\chi_0(0)=0$ より $\Rightarrow$ $\chi_0(r)\propto\sin(kr)$。$\chi_0(a)=0$ より $\Rightarrow$ $ka=(n_r+1)\pi$，$n_r=0,1,2,\cdots$。よって

$$
E_{n_r0}=\frac{\pi^2\hbar^2(n_r+1)^2}{2\mu a^2}\qquad(n_r\text{ は動径量子数}),
$$

$$
\chi_{n_r0}(r)=\sqrt{\frac2a}\sin\frac{(n_r+1)\pi}{a}r\qquad\text{（規格化済み）}
$$

$\Big[\int_0^a[\chi_{n_r0}(r)]^2dr\Big]$，$\Big[\iiint r^2\sin\theta\,|R_l(r)Y_{lm}(\theta,\varphi)|^2d\theta\,d\varphi\,dr\Big]$， $\Big[$ここで $\iint|Y_{lm}(\theta,\varphi)|^2d\theta\,d\varphi\,\sin\theta=1\Big]$。

次に $l\neq0$ を考える：

$$
R_l''(r)+\frac2rR_l'(r)+\Big[\frac{2\mu}{\hbar^2}(E-V(r))-\frac{l(l+1)}{r^2}\Big]R_l(r)=0 .
$$

このとき

$$
R_l''(r)+\frac2rR_l'(r)+\Big(k^2-\frac{l(l+1)}{r^2}\Big)R_l(r)=0,\qquad k^2=\frac{2\mu E}{\hbar^2}\qquad(0\le r\le a),
$$

境界条件は $R_l(a)=0$。$\rho=kr$ を導入すると：

$$
\frac{d^2}{d\rho^2}R_l+\frac2\rho\frac{d}{d\rho}R_l+\Big[1-\frac{l(l+1)}{\rho^2}\Big]R_l=0 ,
$$

これは球 Bessel 方程式である。

**\# Bessel 関数**

Bessel 方程式

$$
\frac{d^2y}{dz^2}+\frac1z\frac{dy}{dz}+\Big(1-\frac{\nu^2}{z^2}\Big)y=0\qquad(\nu\in\mathbb C)
$$

この方程式の一つの解は

$$
J_\nu(z)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(\nu+k+1)}\Big(\frac z2\Big)^{2k+\nu},\qquad|\arg z|<\pi .
$$

Wronski 行列式について次が証明できる：

$$
\begin{vmatrix}J_\nu & J_{-\nu}\\ J_\nu' & J_{-\nu}'\end{vmatrix}=-\frac{2\sin\nu\pi}{\pi z}\qquad\text{（}'\text{：微分）}
$$

すなわち $\nu\neq n$（整数）のとき $\sin\nu\pi\neq0$，$\det\neq0$ であり、$J_\nu$ と $J_{-\nu}$ は線形独立である。しかし $\nu=$ 整数 のとき、$J_n$ と $J_{-n}$ は独立ではない。 $J_{-n}(z)=(-1)^nJ_n(z)$ なので、両者は同じ一つの解である。

Bessel 方程式の解としては $J_\nu$ と次をとることが多い

$$
N_\nu=\frac{\cos(\nu\pi)J_\nu(z)-J_{-\nu}(z)}{\sin(\nu\pi)} ,
$$

こうすれば $J_\nu$、$N_\nu$ はつねに線形独立である。$J_\nu$：**Bessel 関数**（Bessel function），$N_\nu$：**Neumann 関数**（Neumann function）。次は容易に示せる

$$
\begin{vmatrix}J_\nu & N_\nu\\ J_\nu' & N_\nu'\end{vmatrix}=\frac{2}{\pi z} .
$$

さまざまな境界条件に対応するため、別の独立解の組を導入することも多い：

$$
H_\nu^{(1)}(z)=J_\nu+iN_\nu,\qquad H_\nu^{(2)}(z)=J_\nu-iN_\nu ,
$$

すると

$$
\begin{vmatrix}H_\nu^{(1)} & H_\nu^{(2)}\\ H_\nu^{(1)\prime} & H_\nu^{(2)\prime}\end{vmatrix}=-\frac{4i}{\pi z},
$$

よって独立である。

$|z|\to\infty$ のとき：

$$
\begin{aligned} J_\nu(z)&\approx\sqrt{\frac{2}{\pi z}}\cos\Big[z-\Big(\nu+\frac12\Big)\frac\pi2\Big],\\ N_\nu(z)&\approx\sqrt{\frac{2}{\pi z}}\sin\Big[z-\Big(\nu+\frac12\Big)\frac\pi2\Big],\\ H_\nu^{(1)}(z)&\approx\sqrt{\frac{2}{\pi z}}\exp\Big\{i\Big[z-\Big(\nu+\frac12\Big)\frac\pi2\Big]\Big\},\\ H_\nu^{(2)}(z)&\approx\sqrt{\frac{2}{\pi z}}\exp\Big\{-i\Big[z-\Big(\nu+\frac12\Big)\frac\pi2\Big]\Big\}. \end{aligned}
$$

**整数次の Bessel 関数**

$$
J_n(z)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,(n+k)!}\Big(\frac z2\Big)^{2k+n},\qquad n=0,1,2,\cdots
$$

$z=0$ は $J_n(z)$ の正則点だが、$N_n(z)$ の特異点である。$z\to0$ のとき：

$$
\begin{aligned} &J_0(0)=1, && J_n(0)=0,\quad n\ge1,\\ &N_0(z)\approx\frac2\pi\ln\Big(\frac z2\Big), && N_n(z)\approx-\frac{(n-1)!}{\pi}\Big(\frac z2\Big)^{-n},\quad n\ge1,\\ &H_0^{(1)}(z)\approx i\frac2\pi\ln\Big(\frac z2\Big), && H_n^{(1)}(z)\approx-i\frac{(n-1)!}{\pi}\Big(\frac z2\Big)^{-n},\quad n\ge1,\\ &H_0^{(2)}(z)\approx-i\frac2\pi\ln\Big(\frac z2\Big), && H_n^{(2)}(z)\approx i\frac{(n-1)!}{\pi}\Big(\frac z2\Big)^{-n},\quad n\ge1. \end{aligned}
$$

**球 Bessel 関数**

球 Bessel 方程式は：

$$
\frac{d^2y}{dx^2}+\frac2x\frac{dy}{dx}+\Big[1-\frac{l(l+1)}{x^2}\Big]y=0,\qquad l=0,1,2,\cdots
$$

$y=\dfrac{1}{\sqrt x}v(x)$ とおくと、

$$
\frac{d^2v}{dx^2}+\frac1x\frac{dv}{dx}+\Big[1-\frac{(l+1/2)^2}{x^2}\Big]v=0 ,
$$

これは半奇数次の Bessel 方程式である。独立解としては通常次をとる

$$
j_l(x)=\sqrt{\frac{\pi}{2x}}J_{l+\frac12}(x),\qquad n_l(x)=(-1)^{l+1}\sqrt{\frac{\pi}{2x}}J_{-l-\frac12}(x)=(-1)^{l+1}j_{-l-1}(x),
$$

$j_l$：**球 Bessel 関数**（spherical Bessel function）；$n_l$：**球 Neumann 関数**（spherical Neumann function）。

あるいはそれらの線形結合をとってもよい：**球 Hankel 関数**（spherical Hankel function）

$$
h_l(x)=j_l(x)+i\,n_l(x),\qquad h_l^*(x)=j_l(x)-i\,n_l(x).
$$

初等関数で表すと：

$$
\begin{aligned} j_l(x)&=(-1)^lx^l\Big(\frac1x\frac{d}{dx}\Big)^l\frac{\sin x}{x},\qquad n_l(x)=(-1)^{l+1}x^l\Big(\frac1x\frac{d}{dx}\Big)^l\frac{\cos x}{x},\\ h_l(x)&=-i(-1)^lx^l\Big(\frac1x\frac{d}{dx}\Big)^l\frac{e^{ix}}{x}. \end{aligned}
$$

e.g.

$$
\begin{aligned} j_0(x)&=\frac{\sin x}{x}, & j_1(x)&=\frac{\sin x}{x^2}-\frac{\cos x}{x},\\ n_0(x)&=-\frac{\cos x}{x}, & n_1(x)&=-\frac{\cos x}{x^2}-\frac{\sin x}{x},\\ h_0(x)&=-\frac ix e^{ix}, & h_1(x)&=-\Big(\frac1x+\frac{i}{x^2}\Big)e^{ix}. \end{aligned}
$$

$$
x\to0:\quad j_l(x)\approx\frac{x^l}{(2l+1)!!},\quad n_l(x)\approx-\frac{(2l-1)!!}{x^{l+1}},\quad h_l(x)\approx-i\frac{(2l-1)!!}{x^{l+1}};
$$

$$
x\to\infty:\quad j_l(x)\approx\frac1x\sin\Big(x-\frac{l\pi}{2}\Big),\quad n_l(x)\approx-\frac1x\cos\Big(x-\frac{l\pi}{2}\Big),\quad h_l(x)\approx\frac{-i}{x}e^{i(x-\frac{l\pi}{2})}.
$$

**球形井戸型ポテンシャル**

$$
R_l''(r)+\frac2rR_l'(r)+\Big(k^2-\frac{l(l+1)}{r^2}\Big)R_l(r)=0 ,
$$

$\rho=kr$，$k=\sqrt{2\mu E}/\hbar$ を導入すると：

$$
\Rightarrow\ \frac{d^2}{d\rho^2}R_l+\frac2\rho\frac{d}{d\rho}R_l+\Big[1-\frac{l(l+1)}{\rho^2}\Big]R_l=0
$$

$\Rightarrow$ 解は $j_l(\rho)$、$n_l(\rho)$。$\rho\to0$ のとき

$$
j_l(\rho)\to\rho^l/(2l+1)!!,\qquad n_l(\rho)\to-(2l-1)!!\,\rho^{-(l+1)},
$$

$l>0$ のとき $n_l(\rho)$ は受け入れられないので、解は $R_l(r)\propto j_l(kr)$。境界条件 $\Rightarrow$ $j_l(ka)=0$。

$a$ が有限値のとき、$k$ は一連の離散的な値しかとれない。$j_l(\xi)=0$ の根を $\xi_{n_rl}$ と記すと、

> **【無限に深い球形井戸型ポテンシャル】**
>
> 固有エネルギー
> 
> $$E_{n_rl}=\frac{\hbar^2}{2\mu a^2}\xi_{n_rl}^2 ,$$
>
> $E_{n_rl}$ に対応する動径固有関数
> 
> $$R_{n_rl}=C_{n_rl}\,j_l(k_{n_rl}r),\qquad k_{n_rl}=\frac{\xi_{n_rl}}{a}\quad\Big(k=\frac{\sqrt{2\mu E}}{\hbar}>0\Big),$$
> 
> $$C_{n_rl}=\Big[-\frac{2}{a^3}\Big/\big(j_{l-1}(k_{n_rl}a)\,j_{l+1}(k_{n_rl}a)\big)\Big]^{1/2},$$
>
> $\int_0^aR_{n_rl}(r)R_{n_r'l}(r)\,r^2dr=\delta_{n_rn_r'}$ が成り立つ。
>

$a\to\infty$ のとき $\Rightarrow$ 自由粒子：$\rho\to\infty$ で $j_l(\rho)\to0$ なので境界条件は自動的に満たされ、$k$ と $E$ は連続的に変化できる。「規格化」：

$$
R_{kl}=\sqrt{\frac2\pi}\,k\,j_l(kr),\qquad \int_0^\infty R_{kl}(r)R_{k'l}(r)\,r^2dr=\delta(k-k') .
$$

早く学校に戻りたいなあ😣😣😣

---

## Part.2 同種粒子、WKB 近似法

前学期に iPad で書いたノートは少なめなので、ざっと整理しておく～

冬休みの勉強もしんどすぎる。眠いし、サボりたい。

## Chap. 5　同種粒子（Identical Particles）

**二粒子系**：$i\hbar\dfrac{\partial}{\partial t}\Psi=H\Psi$，

$$
H=-\frac{\hbar^2}{2m_1}\nabla_1^2-\frac{\hbar^2}{2m_2}\nabla_2^2+V(\vec r_1,\vec r_2,t) .
$$

規格化：

$$
\int|\Psi(\vec r_1,\vec r_2,t)|^2\,d^3\vec r_1\,d^3\vec r_2=1 .
$$

変数分離（$V$ が $t$ によらない場合）：

$$
\Psi(\vec r_1,\vec r_2,t)=\psi(\vec r_1,\vec r_2)\,e^{-iEt/\hbar},\qquad H\psi=E\psi .
$$

**P5.1**$\vec r\equiv\vec r_1-\vec r_2$，$\vec R=\dfrac{m_1\vec r_1+m_2\vec r_2}{m_1+m_2}$，$V=V(\vec r)$ ならば、次は容易に示せる

$$
\left\{ \begin{aligned} \nabla_1&=\frac{\mu}{m_2}\nabla_R+\nabla_r,\\ \nabla_2&=\frac{\mu}{m_1}\nabla_R-\nabla_r, \end{aligned} \right. \qquad \mu\equiv\frac{m_1m_2}{m_1+m_2} .
$$

したがって

$$
H\psi=-\frac{\hbar^2}{2(m_1+m_2)}\nabla_R^2\psi-\frac{\hbar^2}{2\mu}\nabla_r^2\psi+V(\vec r)\psi=E\psi .
$$

さらに変数分離 $\psi(\vec R,\vec r)=\psi_R(\vec R)\,\psi_r(\vec r)$ ができる：

$$
\Rightarrow\quad \begin{aligned} &-\frac{\hbar^2}{2(m_1+m_2)}\nabla_R^2\psi_R=E_R\psi_R &&\text{自由粒子}\\ &-\frac{\hbar^2}{2\mu}\nabla_r^2\psi_r+V(\vec r)\psi_r=E_r\psi_r &&\text{ポテンシャル中の粒子} \end{aligned}
$$

H 原子の導出で $m_e$ を $\mu$ に置き換えることで補正できる。

### 1.1　ボソンとフェルミオン

**ボソン**（boson）、**フェルミオン**（fermion）。粒子 1 が状態 $\psi_a(\vec r_1)$、粒子 2 が状態 $\psi_b(\vec r_2)$ にあるとき、二粒子系の状態は

$$
\psi(\vec r_1,\vec r_2)=\psi_a(\vec r_1)\,\psi_b(\vec r_2) ,
$$

これは粒子 1、2 を区別できることを前提としている。

古典論 $\to$ 常に区別できる；量子論 $\to$ 必ずしもそうではない！例えば電子はすべて同種である。

量子力学では、波動関数を二通りの方法で構成できる：

$$
\psi_\pm(\vec r_1,\vec r_2)=A\big(\psi_a(\vec r_1)\psi_b(\vec r_2)\pm\psi_b(\vec r_1)\psi_a(\vec r_2)\big) .
$$

ボソンは「$+$」符号（光子、中間子など）；フェルミオンは「$-$」符号（陽子、電子など）。

$$
\text{Spin } 0,1,2,\dots\ \to\ \text{ボソン};\qquad \text{Spin } \tfrac12,\tfrac32,\tfrac52,\dots\ \to\ \text{フェルミオン} .
$$

相対論的量子力学では証明できるが、非相対論的理論では公理として扱う。

二つの同種フェルミオンは同じ状態を占めることができない：

$$
\psi_-(\vec r_1,\vec r_2)=A\big[\psi_a(\vec r_1)\psi_a(\vec r_2)-\psi_a(\vec r_2)\psi_a(\vec r_1)\big]=0 .
$$

**Pauli の排他原理**（Pauli exclusion principle）。

**交換演算子**（exchange operator） $P$：$Pf(\vec r_1,\vec r_2)=f(\vec r_2,\vec r_1)$。$P^2=1$ であり、固有値は $\pm1$。

同種粒子に対しては、Hamiltonian はそれらを同等に扱うべきである：$m_1=m_2$，$V(\vec r_1,\vec r_2)=V(\vec r_2,\vec r_1)$。すると $[P,H]=0$ で交換するので、完全な関数系（同時固有状態）を見つけることができる。したがって $H$ の固有状態（定常状態）は $P$ の固有状態にもなり、固有値 $\pm1$ に対応する：

$$
\text{}+1\text{ symmetric},\qquad \text{}-1\text{ antisymmetric};\qquad \psi(\vec r_1,\vec r_2)=\pm\psi(\vec r_2,\vec r_1) .
$$

このような状態は $P$ の固有状態であると同時に $H$ の固有状態でもあるので、定常状態である。逆に言えば、**同種粒子系の定常状態は対称か反対称のいずれかである**——**対称化の要請**（symmetrization requirement）。しかもすべての $P_{ij}$ は同等なので、Bose 統計か Fermi 統計のどちらかに従う！

**例 13** 例 5.1 無限に深い井戸型ポテンシャル中の同種粒子　 一粒子の定常状態は

$$
\psi_n(x)=\sqrt{\frac2a}\sin\Big(\frac{n\pi}{a}x\Big),\qquad E_n=n^2K,\quad K\equiv\frac{\pi^2\hbar^2}{2ma^2} .
$$

異なる粒子（二つ）の場合、$\psi_{n_1n_2}(x_1,x_2)=\psi_{n_1}(x_1)\psi_{n_2}(x_2)$，$E_{n_1n_2}=(n_1^2+n_2^2)K$：

$$
\begin{aligned} &\text{ground state} && \psi_{11}=\frac2a\sin\frac{\pi x_1}{a}\sin\frac{\pi x_2}{a}, && E_{11}=2K,\\ &\text{first excited state} && \psi_{12}=\frac2a\sin\frac{\pi x_1}{a}\sin\frac{2\pi x_2}{a}, && E_{12}=5K,\\ & && \psi_{21}=\frac2a\sin\frac{2\pi x_1}{a}\sin\frac{\pi x_2}{a}, && E_{21}=5K, \end{aligned}
$$

二重に縮退（doubly degenerate）…

二粒子が同種ボソンなら、第一励起状態は縮退しない：

$$
\frac{\sqrt2}{a}\Big(\sin\frac{\pi x_1}{a}\sin\frac{2\pi x_2}{a}+\sin\frac{\pi x_2}{a}\sin\frac{2\pi x_1}{a}\Big) .
$$

同種フェルミオンなら $\psi_{11}$ は存在せず、基底状態は

$$
\frac{\sqrt2}{a}\Big(\sin\frac{\pi x_1}{a}\sin\frac{2\pi x_2}{a}-\sin\frac{\pi x_2}{a}\sin\frac{2\pi x_1}{a}\Big) .
$$

**Problem 5.4** 2 個の同種粒子の波動関数の規格化。

(a)$\psi_\pm(\vec r_1,\vec r_2)=A\big(\psi_a(\vec r_1)\psi_b(\vec r_2)\pm\psi_b(\vec r_1)\psi_a(\vec r_2)\big)$，

$$
\begin{aligned} \int\psi^*\psi&=|A|^2\int\big(\psi_a^*(\vec r_1)\psi_b^*(\vec r_2)\pm\psi_b^*(\vec r_1)\psi_a^*(\vec r_2)\big)\big(\psi_a(\vec r_1)\psi_b(\vec r_2)\pm\psi_b(\vec r_1)\psi_a(\vec r_2)\big)\\ &\overset{\psi_a,\psi_b\ \text{直交}}{=}2|A|^2 , \end{aligned} \qquad A=\frac1{\sqrt2} .
$$

(b)$\psi_a=\psi_b$ のとき、

$$
\psi^*\psi=A^2\,2\psi_a^*(\vec r_1)\psi_a^*(\vec r_2)\cdot2\psi_a(\vec r_1)\psi_a(\vec r_2)\ \Rightarrow\ \int\psi^*\psi=4A^2,\qquad A=\frac12 .
$$

### 5.1.2　交換力（Exchange Forces）

一次元の二粒子系で、粒子がそれぞれ $\psi_a$、$\psi_b$ にあり、$\psi_a$、$\psi_b$ は正規直交であるとする。

1.  区別可能：$\psi(x_1,x_2)=\psi_a(x_1)\psi_b(x_2)$；

2.  同種ボソン：$\psi_+(x_1,x_2)=\frac1{\sqrt2}\big[\psi_a(x_1)\psi_b(x_2)+\psi_b(x_1)\psi_a(x_2)\big]$；

3.  同種フェルミオン：$\psi_-(x_1,x_2)=\frac1{\sqrt2}\big[\psi_a(x_1)\psi_b(x_2)-\psi_b(x_1)\psi_a(x_2)\big]$。

$$
\langle(x_1-x_2)^2\rangle=\langle x_1^2\rangle+\langle x_2^2\rangle-2\langle x_1x_2\rangle .
$$

(1)

$$
\begin{aligned} \langle x_1^2\rangle&=\langle x^2\rangle_a=\langle \psi_a|x^2|\psi_a\rangle,\qquad \langle x_2^2\rangle=\langle x^2\rangle_b,\\ \langle x_1x_2\rangle&=\langle \psi_a\psi_b|x_1x_2|\psi_a\psi_b\rangle=\langle x\rangle_a\langle x\rangle_b , \end{aligned}
$$

すると $\langle(x_1-x_2)^2\rangle=\langle x^2\rangle_a+\langle x^2\rangle_b-2\langle x\rangle_a\langle x\rangle_b$。

(2)(3)

$$
\begin{aligned} \langle x_1^2\rangle&=\int\psi_\pm^*(x_1,x_2)\,x_1^2\,\psi_\pm(x_1,x_2)\,dx_1dx_2\\ &=\frac12\int\big[\psi_a^*(x_1)\psi_b^*(x_2)\pm\psi_b^*(x_1)\psi_a^*(x_2)\big]x_1^2\big[\psi_a(x_1)\psi_b(x_2)\pm\psi_b(x_1)\psi_a(x_2)\big]dx_1dx_2\\ &=\frac12\Big(\langle x^2\rangle_a\pm\langle \psi_b^{(2)}|\psi_a^{(2)}\rangle\langle \psi_a^{(1)}|x_1^2|\psi_b^{(1)}\rangle\\ &\qquad\ \pm\langle \psi_b^{(1)}|x_1^2|\psi_a^{(1)}\rangle\langle \psi_a^{(2)}|\psi_b^{(2)}\rangle+\langle x^2\rangle_b\Big)\\ &=\frac{\langle x^2\rangle_a+\langle x^2\rangle_b}{2} . \end{aligned}
$$

同様に $\langle x_2^2\rangle=\dfrac{\langle x^2\rangle_a+\langle x^2\rangle_b}{2}$，

$$
\begin{aligned} \langle x_1x_2\rangle=\frac12\Big(&\langle \psi_a|x_1|\psi_a\rangle\langle \psi_b|x_2|\psi_b\rangle\pm\langle \psi_a|x_1|\psi_b\rangle\langle \psi_b|x_2|\psi_a\rangle\\ &\pm\langle \psi_b|x_1|\psi_a\rangle\langle \psi_a|x_2|\psi_b\rangle+\langle \psi_b|x_1|\psi_b\rangle\langle \psi_a|x_2|\psi_a\rangle\Big) \end{aligned}
$$

$$
\begin{aligned} \Rightarrow\ \langle x_1x_2\rangle&=\langle x\rangle_a\langle x\rangle_b\pm\langle x\rangle_{ab}\langle x\rangle_{ba}\\ &=\langle x\rangle_a\langle x\rangle_b\pm|\langle x\rangle_{ab}|^2,\qquad \langle x\rangle_{ab}\equiv\int x\,\psi_a^*\psi_b . \end{aligned}
$$

よって

$$
\langle(x_1-x_2)^2\rangle_\pm=\langle x^2\rangle_a+\langle x^2\rangle_b-2\langle x\rangle_a\langle x\rangle_b\mp2|\langle x\rangle_{ab}|^2 ,
$$

干渉項 $\mp2|\langle x\rangle_{ab}|^2$ が加わる。

> **【交換「力」】**
> 
> $$\langle(\Delta x)^2\rangle_\pm=\langle(\Delta x)^2\rangle_d\mp2|\langle x\rangle_{ab}|^2\qquad(d:\ \text{distinguishable})$$
>
> ボソンは「$-$」符号、フェルミオンは「$+$」符号をとる。区別可能な粒子と比べて、ボソンの $\langle(\Delta x)^2\rangle$ はより小さく、フェルミオンの $\langle(\Delta x)^2\rangle$ はより大きい。
>

$\psi_a$、$\psi_b$ が重ならなければ、$\langle x\rangle_{ab}\to0$：

![図 6](/posts/quantum-mechanics-note-2/fig_6.png)

*図中の表記：相独立 = 互いに独立、要考虑 = 考慮が必要*

波動関数が重ならない電子どうしは区別可能であるとみなしてかまわない（さもなければ宇宙中のすべての電子を考えなければならない！）。

重なりがある場合：交換力

![図 7](/posts/quantum-mechanics-note-2/fig_7.png)

これは H$_2$ 分子の説明に使える。もし $e^-$ がボソンなら、二つの $e^-$ は互いに近づき（$\oplus\ (e^-e^-)\ \oplus$） $\to$ 電子がさらに陽子を引きつける $\to$ 共有結合。

Q：しかし電子はフェルミオンなので、H$_2$ はばらばらになってしまうのでは？  
A：スピン（Spin）を考慮する必要がある。

$e^-$ の完全な波動関数は次のようになるべきである

$$
\underbrace{\psi(\vec r)}_{\text{Spatial part}}\ \underbrace{\chi(\vec s)}_{\text{Spin part}} ,
$$

これですべてである！

系全体は**交換に対して反対称**でなければならない。

二電子のスピン合成状態については、

$$
\underbrace{|0\,0\rangle}_{\text{スピン一重項}}=\frac1{\sqrt2}(\uparrow\downarrow-\downarrow\uparrow)\quad\text{は反対称}; \qquad \text{スピン三重項}\left\{ \begin{aligned} |1\,1\rangle&=\uparrow\uparrow\\ |1\,0\rangle&=\tfrac1{\sqrt2}(\uparrow\downarrow+\downarrow\uparrow)\\ |1\,{-1}\rangle&=\downarrow\downarrow \end{aligned} \right.\quad\text{はすべて対称} .
$$

したがってスピン一重項が結合状態、三重項が反結合状態である。共有結合では、二つの電子が全スピンゼロのスピン一重項を占める必要がある。

**Problem 5.6**(a) 区別可能：$\psi_n(x)=\sqrt{\dfrac2a}\sin\Big(\dfrac{n\pi x}{a}\Big)$，

$$
\begin{aligned} \langle \psi_n|x^2|\psi_n\rangle&=\int_0^a\frac2a\sin^2\frac{n\pi x}{a}\cdot x^2dx=\langle x^2\rangle_n\\ &=\frac{a^2(4n^3\pi^3-6n\pi)}{12n^3\pi^3}=\frac{a^2}{3}-a^2\frac{1}{2n^2\pi^2}, \end{aligned}
$$

$$
\begin{aligned} \langle(x_1-x_2)^2\rangle&=\langle x^2\rangle_n+\langle x^2\rangle_l-2\langle x\rangle_n\langle x\rangle_l\\ &=\frac23a^2-\frac{a^2}{2\pi^2}\Big(\frac1{n^2}+\frac1{l^2}\Big)-2\,\frac a2\cdot\frac a2\\ &=\Big[\frac16-\frac1{2\pi^2}\Big(\frac1{n^2}+\frac1{l^2}\Big)\Big]a^2 . \end{aligned}
$$

(b) 同種ボソン／フェルミオン：

$$
\langle(x_1-x_2)^2\rangle_\pm=\Big[\frac16-\frac1{2\pi^2}\Big(\frac1{n^2}+\frac1{l^2}\Big)\Big]a^2\mp2|\langle x\rangle_{nl}|^2 ,
$$

$$
\begin{aligned} \langle x\rangle_{nl}&=\langle \psi_n|x|\psi_l\rangle=\int_0^a\frac2a\sin\frac{n\pi x}{a}\sin\frac{l\pi x}{a}\cdot x\,dx\\ &=\frac{1}{(l^2-n^2)^2\pi^2}\,2a\big(-2ln+l\cos(l\pi)(2n\cos n\pi)\big)\\ &=\frac{4nla}{(l^2-n^2)^2\pi^2}(\cos l\pi\cos n\pi-1)\\ &=\frac{4nla}{(l^2-n^2)^2\pi^2}\big[(-1)^{l+n}-1\big] =\left\{ \begin{aligned} &\frac{-8nla}{(l^2-n^2)^2\pi^2}, && l,n\ \text{偶奇が異なる}\\ &0, && \text{偶奇が一致} \end{aligned} \right. \end{aligned}
$$

$$
\Rightarrow\ \langle(x_1-x_2)^2\rangle_\pm=\Big[\frac16-\frac1{2\pi^2}\Big(\frac1{n^2}+\frac1{l^2}\Big)\pm\frac{64n^2l^2}{(l^2-n^2)^4\pi^4}\big((-1)^{l+n}-1\big)\Big]a^2 .
$$

**Problem 5.7** 三粒子系：$\psi_a$、$\psi_b$、$\psi_c$ は互いに直交する。

\(a\) 区別可能：$\psi=\psi_a(x_1)\psi_b(x_2)\psi_c(x_3)$。

\(b\) ボソン：

$$
\begin{aligned} \psi=\frac1{\sqrt6}\big[&\psi_a(x_1)\psi_b(x_2)\psi_c(x_3)+\psi_a(x_1)\psi_b(x_3)\psi_c(x_2)+\psi_a(x_2)\psi_b(x_1)\psi_c(x_3)\\ &+\psi_a(x_2)\psi_b(x_3)\psi_c(x_1)+\psi_a(x_3)\psi_b(x_1)\psi_c(x_2)+\psi_a(x_3)\psi_b(x_2)\psi_c(x_1)\big] . \end{aligned}
$$

(c) フェルミオン：

$$
\psi=\frac1{\sqrt{3!}} \begin{vmatrix} \psi_a(x_1)&\psi_a(x_2)&\psi_a(x_3)\\ \psi_b(x_1)&\psi_b(x_2)&\psi_b(x_3)\\ \psi_c(x_1)&\psi_c(x_2)&\psi_c(x_3) \end{vmatrix} .
$$

**さらなる一般化：**

\(1\) N フェルミオン系：すべての粒子は異なる状態にあり、状態 $k_1,k_2,\dots,k_N$ を占めているとすると、

$$
\begin{aligned} \psi&=\frac1{\sqrt{N!}}\det\big(\varphi_{k_i}(q_j)\big)=\mathcal A\,\varphi_{k_1}(q_1)\varphi_{k_2}(q_2)\varphi_{k_3}(q_3)\cdots\varphi_{k_N}(q_N),\\ \mathcal A&=\frac1{\sqrt{N!}}\sum_P\delta_PP . \end{aligned}
$$

$P$ は一つの置換を表し、全部で $N!$ 通りある。その半分が奇置換（二つずつの入れ替えを奇数回）、残り半分が偶置換である。

$$
\delta_P=\left\{\begin{aligned}&1, && \text{偶 }P\\ &-1, && \text{奇 }P\end{aligned}\right. \qquad\text{行列式は行/列の入れ替えで符号が変わる性質を利用}
$$

\(2\) N ボソン系：ボソンは Pauli 原理の制約を受けず、$n_i$ 個の粒子が状態 $k_i$ に入りうる。$\sum_{i=1}^Nn_i=N$ で、$n_i$ は 0 でもよく、1 より大きくてもよい。対称な多粒子波動関数は次のように表せる

$$
\sum_PP\big[\varphi_{k_1}(q_1)\cdots\varphi_{k_1}(q_{n_1})\,\varphi_{k_2}(q_{n_1+1})\cdots\varphi_{k_2}(q_{n_1+n_2})\cdots\big] ,
$$

$P$ は異なる状態にある粒子どうしの交換だけをとる（さもないと直交しない）。全部で $N!/(n_1!\cdots n_N!)$ 個の $P$ がある：

$$
\psi^S_{n_1\cdots n_N}(q_1,\dots,q_N)=\sqrt{\frac{\prod_in_i!}{N!}}\sum_PP\big[\varphi(q)\cdots\big] .
$$

### 5.2　原子

Hamiltonian：

$$
H=\sum_{j=1}^Z\Big\{\underbrace{-\frac{\hbar^2}{2m}\nabla_j^2}_{\text{電子の運動エネルギー}}\underbrace{-\Big(\frac1{4\pi\varepsilon_0}\Big)\frac{Ze^2}{r_j}}_{\text{原子核との相互作用}}\Big\}+\underbrace{\frac12\Big(\frac1{4\pi\varepsilon_0}\Big)\sum_{j\neq k}^Z\frac{e^2}{|\vec r_j-\vec r_k|}}_{\text{電子間相互作用}} .
$$

TISE：$H\psi=E\psi$。ただし、すべての解が許されるわけではない。$e^-$ は同種フェルミオン（交換に対して反対称）だからである。解はスピンを含めて $\psi(\vec r)\chi(\vec s)$ とすべきである。

しかし解けるのは $Z=1$ などの簡単な場合だけである。

**Problem 5.8** 解 $\psi(\vec r_1,\dots,\vec r_Z)$ が一つ見つかれば、次を構成できる

$$
\psi=\frac1{\sqrt{Z!}}\big(P_{11}\pm P_{12}+\cdots\big) ,
$$

$+$ は奇置換、$-$ は偶置換。

#### 2.1　ヘリウム

$Z=2$，

$$
H=\underbrace{\Big\{-\frac{\hbar^2}{2m}\nabla_1^2-\frac{2e^2}{4\pi\varepsilon_0r_1}\Big\}+\Big\{-\frac{\hbar^2}{2m}\nabla_2^2-\frac{2e^2}{4\pi\varepsilon_0r_2}\Big\}}_{\text{2 つの H 原子の Hamiltonian}}+\underbrace{\frac1{4\pi\varepsilon_0}\frac{e^2}{|\vec r_1-\vec r_2|}}_{\text{電子間反発}} .
$$

これを無視すると、

$$
\psi(\vec r_1,\vec r_2)=\psi_{nlm}(\vec r_1)\,\psi_{n'l'm'}(\vec r_2) ,
$$

Bohr 半径は半分、エネルギーは Bohr エネルギーの 4 倍：

$$
E=4(E_n+E_{n'}),\qquad E_n\equiv-\frac{13.6\,\text{eV}}{n^2} ,
$$

$$
\psi_0(\vec r_1,\vec r_2)=\psi_{100}(\vec r_1)\psi_{100}(\vec r_2)=\frac{8}{\pi a^3}e^{-2(r_1+r_2)/a},\qquad E_0=2\cdot4\cdot(-13.6\,\text{eV})=-109\,\text{eV} .
$$

要請：反対称！スピンは反平行。実際の値は $E_0^{\text{real}}=-78.975\,\text{eV}$。

励起状態：$\psi_{nlm}\psi_{100}$。二電子がともに励起状態にあると、一方の電子が基底状態に戻り、放出したエネルギーでもう一方の電子が飛び出してしまう。

次のように構成できる

$$
\begin{array}{ccc} \text{symmetric} & & \text{antisymmetric}\\ \downarrow & & \downarrow\\ \text{triplet spin configuration} & & \text{singlet spin configuration}\ \ \leftarrow\ \text{二電子系で議論済み}\\[4pt] |1\,1\rangle=\uparrow\uparrow & & |0\,0\rangle=\frac1{\sqrt2}(\uparrow\downarrow-\downarrow\uparrow)\\ |1\,0\rangle=\frac1{\sqrt2}(\uparrow\downarrow+\downarrow\uparrow) & & \text{反対称性を満たすスピンの重ね合わせ状態}\\ |1\,{-1}\rangle=\downarrow\downarrow & & \\[4pt] \text{orthohelium} & & \text{parahelium}\\ \text{基底状態/励起状態} & & \text{基底状態} \end{array}
$$

対称な空間状態では電子どうしが互いに引き寄せ合うので、parahelium の電子間相互作用エネルギーのほうが大きい。

**Problem 11** 二電子がともに基底状態にあるとき、推定した波動関数を用いて

$$
\psi_0=\psi_{100}(\vec r_1)\psi_{100}(\vec r_2)=\frac{8}{\pi a^3}e^{-2(r_1+r_2)/a} ,
$$

$$
\begin{aligned} \Big\langle\frac1{|\vec r_1-\vec r_2|}\Big\rangle &=\int d^3\vec r_1\int d^3\vec r_2\,\frac{1}{\sqrt{r_1^2+r_2^2-2r_1r_2\cos\theta_2}}\Big(\frac{8}{\pi a^3}\Big)^2e^{-4r_1/a}e^{-4r_2/a}\\ &=\int d^3\vec r_1\int_0^\infty\!\!\int_0^\pi\!\!\int_0^{2\pi}\frac{r_2^2\sin\theta_2\,dr_2\,d\theta_2\,d\varphi_2}{\sqrt{r_1^2+r_2^2-2r_1r_2\cos\theta_2}}\Big(\frac{8}{\pi a^3}\Big)^2e^{-4r_1/a}e^{-4r_2/a}\\ &=2\pi\int d^3\vec r_1\int_0^\infty\frac{r_2}{r_1}\sqrt{r_1^2+r_2^2-2r_1r_2\cos\theta_2}\,\Big|_{\theta_2=0}^{\theta_2=\pi}\cdot\frac{64}{\pi^2a^6}e^{-4r_2/a}e^{-4r_1/a}\,dr_2\\ &=2\pi\int d^3\vec r_1\int_0^\infty\frac{r_2}{r_1}\frac{64}{\pi^2a^6}e^{-4r_2/a}e^{-4r_1/a}\big[(r_1+r_2)-|r_1-r_2|\big]dr_2\\ &=2\pi\int d^3\vec r_1\,\frac1{r_1}\frac{64}{\pi^2a^6}e^{-4r_1/a}\Big(\int_0^{r_1}r_2e^{-4r_2/a}\cdot2r_2\,dr_2+\int_{r_1}^\infty r_2e^{-4r_2/a}\cdot2r_1\,dr_2\Big)\\ &=2\pi\int d^3\vec r_1\,\frac1{r_1}\frac{64}{\pi^2a^6}e^{-4r_1/a}\,\frac1{16}a^2e^{-4r_1/a}\big(-2r_1+a(e^{4r_1/a}-1)\big)\\ &=4\pi^2\cdot2\cdot\frac{4}{\pi^2a^4}\int_0^\infty e^{-8r_1/a}\frac1{r_1}\big(-2r_1+a(e^{4r_1/a}-1)\big)\,r_1^2\,dr_1\\ &=2\cdot\frac{16}{a^4}\cdot\frac{5}{128}a^3=\frac{5}{4a} . \end{aligned}
$$

#### 2.2　周期表

まず電子間相互作用を無視すると、各電子は原子軌道（H 原子の量子数 $(n,l,m)$ で表す、orbitals）を占める。

もし $e^-$ がすべて区別可能な粒子かボソンなら、$e^-$ はすぐに $(1,0,0)$ に詰まってしまう——退屈な化学（Dull Chemistry）。

準位 $n$ には $n^2$ 個の波動関数がある：

$n=1$；$(1,0,0)$；1。

$n=2$；$(2,1,1)$, $(2,1,0)$, $(2,1,-1)$; $(2,0,0)$；4。

$n=3$；$(3,2,2)$, $(3,2,1)$, $(3,2,0)$, $(3,2,-1)$, $(3,2,-2)$;。

$(3,1,1)$, $(3,1,0)$, $(3,1,-1)$; $(3,0,0)$；9。

さらにスピンを考えると、準位 $n$ には $2n^2$ 個の電子が入れる。

He：$n=1$ の殻が満たされる。Li：2 個が $n=1$、1 個が $n=2$。

電子間相互作用のため、$n=2$ の各状態のエネルギーは異なる $\to$ 電子間反発は最小の $l$ （軌道角運動量が最小）を好む。角運動量は $e^-$ をより外側へ押しやる：

![図 8](/posts/quantum-mechanics-note-2/fig_8.png)

外側へ行くほど、内側の $e^-$ が原子核をより効果的に<strong>遮蔽（screen）</strong>する——$e^-$ の殻が核の電場を遮蔽する。

したがって Li の 3 番目の電子はまず $(2,0,0)$ を占め、順に Ne（$Z=10$）で $n=2$ が満たされる。

Na、Mg：$e^-$ はまず $(3,0,0)$ を占める。Al、Si、P、S、Cl、Ar：$e^-$ は続いて $(3,1,\pm1/0)$ を占める。

理論上は Ar の後に 10 種類の元素で $e^-$ が順に $(3,2,x)$ を占めるはずだが、遮蔽効果（screening effect）のほうが強いため、K（$Z=19$）、Ca（$Z=20$）では先に $n=4$，$l=0$ が占められる。その後 $e^-$ は $n=3$，$l=2$ を埋め、次に $n=4$，$l=1$（$l=0$ は K、Ca で埋まっている）を埋め、さらに $n=5$，$l=0$ を埋める——再び異常な順序の充填が現れる；$\downarrow$ $n=4$，$l=2$；$n=4$，$l=3$；$\downarrow\ \cdots$

原子状態の古い命名法：

$l=0$；s；sharp。

$l=1$；p；principal。

$l=2$；d；diffuse。

$l=3$；f；fundamental。

$l=4,5,6,7,8,9,\dots$；g, h, i, k, l, m, …；$\downarrow$ アルファベット順（‘j’ は飛ばす）。

**例 14** $(1s)^2(2s)^2(2p)^2$ の意味　 $2e^-$ が $(1,0,0)$ に、$2e^-$ が $(2,0,0)$ に、$2e^-$ が $(2,1,x)$ に入り、$x\in\{1,0,-1\}$——炭素の基底状態。

この例では $l=1$ の粒子が二つあるので、全軌道角運動量は $L=0$ または $1$ または $2$。一方、1s の 2 個の $e^-$ は $|0\,0\rangle$ の一重項状態に固定されており、$S^{(1s)}_{\text{tot}}=0$——反対称でなければならない（軌道波動関数はすでに同じだから）。2s の 2 個の $e^-$ も同様である。しかし 2p の 2 個の $e^-$ は一重項状態にも三重項状態にもなれ、$S^{(2p)}_{\text{tot}}=1$ または $0$。以上より全スピン $=1$ または $0$、全角運動量 $J=3$ または $2$ または $1$ または $0$。

**フントの規則**（Hund’s Rules）：同じ電子副殻では、$e^-$ はできるだけ別々の軌道に入り、かつスピンの向きをそろえる。これにより原子全体のエネルギーが最も低くなる。

結果は ${}^{2S+1}L_J$ と記す。例えば基底状態の C 原子は次のように記す

$$
{}^{3}P_{0}:\qquad S=1,\quad L=1,\quad J=0 .
$$

**Problem 5.13**

(a)**フントの第 1 規則**：全スピン ($S$) が最大 $\to$ エネルギー最低。

He では：$E_{S=1}< E_{S=0}$，$E_{\text{parahelium}}>E_{\text{orthohelium}}$。

(b)**フントの第 2 規則**：スピンが与えられたとき、*全体の反対称化と矛盾しない範囲で*全軌道角運動量 ($L$) が最大の状態 $\to$ エネルギー最低。

C では：

$$
\begin{array}{cccc} & l=0 & l=0 & l=1\\ & (1s)^2 & (2s)^2 & (2p)^2\\ & \downarrow & \downarrow & \downarrow\\ & S=0 & S=0 & S=0,1 \end{array}
$$

フントの第 1 規則 $\to S=1$ $\to$ スピンは対称；$L=2$ $\to$ 軌道角運動量部分は対称 $\to\ \times$。したがって $L=2$ はとれない。

(c)**フントの第 3 規則**：副殻 $(n,l)$ が半分以下しか埋まっていなければ、最低エネルギー $\to J=|L-S|$；半分より多く埋まっていれば、最低エネルギー $\to J=L+S$。

B（$Z=5$）：$(1s)^2(2s)^2(2p)^1$，$S=0,\,0,\,\tfrac12$；$l=0,\,0,\,1$。半分以下しか埋まっていない $\to$ 最低エネルギーは $J=|L-S|=\tfrac12$，配置は ${}^2P_{1/2}$。

(d)フントの規則 $+$（s スピン $+$ a 軌道、または s 軌道 $+$ a スピン）（s：対称、a：反対称）。

C（$Z=6$）：$(1s)^2(2s)^2(2p)^2$，

$$
S\to\left\{\begin{aligned}&1 && \text{sym}\\ &0 && \text{anti}\end{aligned}\right.\qquad\qquad L\to\left\{\begin{aligned}&2\\&1\\&0\end{aligned}\right.
$$

### 3.　固体

電子は周囲の原子核からも影響を受ける。2 つの極端に素朴なモデル：(1) Sommerfeld の $e^-$ ガス理論；(2) Bloch 理論。

#### 3.1　自由 $e^-$ ガス

直方体 $\to$ 無限に深い井戸型ポテンシャルで近似する：

$$
V(x,y,z)=\left\{\begin{aligned}&0, && 0< x< l_x,\ 0< y< l_y,\ 0< z< l_z\\ &\infty, && \text{otherwise}\end{aligned}\right.
$$

変数分離 $\psi=XYZ$ を行うと、$V=0$ の領域では

$$
\Rightarrow\ -\frac{\hbar^2}{2m}\partial_{xx}X=E_xX\quad(Y,Z\ \text{も同様}),\qquad k_{x,y,z}\equiv\frac{\sqrt{2mE_{x,y,z}}}{\hbar} ,
$$

$$
\Rightarrow\ X(x)=A_x\cos k_xx+B_x\sin k_xx,\ \dots
$$

境界条件：境界でゼロ、$k_xl_x=n_x\pi$，…，$n_x,n_y,n_z=1,2,\dots$

$$
\Rightarrow\ \psi_{n_xn_yn_z}=\sqrt{\frac{8}{l_xl_yl_z}}\sin\Big(\frac{n_x\pi x}{l_x}\Big)\sin\Big(\frac{n_y\pi y}{l_y}\Big)\sin\Big(\frac{n_z\pi z}{l_z}\Big) ,
$$

$$
E_{n_xn_yn_z}=\frac{\hbar^2\pi^2}{2m}\Big(\frac{n_x^2}{l_x^2}+\cdots\Big)=\frac{\hbar^2k^2}{2m},\qquad k^2\equiv k_x^2+k_y^2+k_z^2,\quad \vec k\equiv(k_x,k_y,k_z) .
$$

![図 9](/posts/quantum-mechanics-note-2/fig_9.png)

*図中の表記：整数点 = 整数点（格子点）、对应一个态 = 一つの状態に対応、每个态占 = 各状態が占める、空间体积 = 空間の体積*

原子数 $N$ $\gg1$、各原子の電子数 $q$。電子はフェルミオンなので、$\frac18$ 球（半径 $k_F$）を占め、電子 2 個ごとに $\frac{\pi^3}{V}$ を占める：

$$
\Rightarrow\ \frac18\Big(\frac43\pi k_F^3\Big)=\frac{Nq}{2}\Big(\frac{\pi^3}{V}\Big) ,
$$

両辺はともに $k$ 空間の体積；$Nq$：自由電子の総数；$\pi^3/V$：$k$ 空間での単位体積；$1/2$：スピン $\uparrow\downarrow$ の 2 状態。

$$
\Rightarrow\ k_F=(3\rho\pi^2)^{1/3},\qquad \rho=\frac{Nq}{V}\ \text{数密度};\qquad E_F=\frac{\hbar^2}{2m}(3\rho\pi^2)^{2/3}=\frac{\hbar^2k_F^2}{2m}\ \text{境界でのエネルギー} .
$$

**フェルミ面**（Fermi Surface）（境界面）、**フェルミエネルギー**（Fermi Energy）（境界のエネルギー）。

厚さ $dk$ の球殻：

$$
dV=\frac18(4\pi k^2)\,dk=\frac12\pi k^2dk ,
$$

$dV$ に含まれる電子状態の数は

$$
\frac{2\big(\frac12\pi k^2dk\big)}{\pi^3/V}=\frac{V}{\pi^2}k^2dk ,
$$

$$
dE=\underbrace{\frac{\hbar^2k^2}{2m}}_{\text{一粒子のエネルギー}}\ \underbrace{\frac{V}{\pi^2}k^2dk}_{\text{状態数}} ,
$$

積分すれば全エネルギーが得られる：

$$
E_{\text{tot}}=\frac{\hbar^2V}{2\pi^2m}\int_0^{k_F}k^4dk=\frac{\hbar^2k_F^5V}{10\pi^2m}=\frac{\hbar^2(3\pi^2Nq)^{5/3}}{10\pi^2m}V^{-2/3}\qquad\text{（球殻内のエネルギー）}
$$

熱力学の内部エネルギーに似ている $\to$ 内部エネルギー $\sim$ 体積の関係。$V=l_xl_yl_z=$ 固体の体積。

$$
dE_{\text{tot}}=-\frac23\frac{\hbar^2(3\pi^2Nq)^{5/3}}{10\pi^2m}V^{-5/3}\,dV=-\frac23E_{\text{tot}}\frac{dV}{V} ,
$$

$dW=P\,dV$ は外部にする仕事で、$dE_{\text{tot}}+dW=0$

$$
\Rightarrow\ P=\frac23\frac{E_{\text{tot}}}{V}=\frac23\frac{\hbar^2k_F^5}{10\pi^2m}=\frac{(3\pi^2)^{2/3}\hbar^2}{5m}\rho^{5/3} .
$$

**Problem 5.15**$\dfrac{E_{\text{tot}}}{Nq}=\dfrac35E_F$。

**Problem 5.16** フェルミ温度：$k_BT=E_F$。

**Problem 5.17**$B=-V\dfrac{dP}{dV}=\dfrac53P$。

#### 3.2　バンド構造

自由 $e^-$ ガスモデルを改良する $\Downarrow$ $e^-$ に働く力として空間的に周期変化するポテンシャルを導入 $\Rightarrow$ 1 次元 Dirac comb。周期ポテンシャル $V(x+a)=V(x)$。

**Bloch の定理**（Bloch’s theorem）：TISE の解は次を満たす

$$
-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}+V(x)\psi=E\psi\ \Rightarrow\ \psi(x+a)=e^{iKa}\psi(x) .
$$

![図 10](/posts/quantum-mechanics-note-2/fig_10.png)

*証明.* $D$：並進演算子（displacement operator），$Df(x)=f(x+a)$，$[D,H]=0$，

$$
\psi(x+a)=\lambda\psi(x),\qquad \lambda=e^{iKa} .
$$

境界条件 $\psi(x+Na)=\psi(x)$

$$
\Rightarrow\ e^{iNKa}\psi(x)=\psi(x)\ \Rightarrow\ K=\frac{2\pi n}{Na}\quad(n=0,\pm1,\pm2,\dots)
$$

$\square$

$$
V(x)=\alpha\sum_{j=0}^{N-1}\delta(x-ja)\qquad\text{Comb Potential}
$$

$0< x< a$ では $k\equiv\sqrt{2mE}/\hbar$ として、一般解は $\psi(x)=A\sin(kx)+B\cos(kx)$；$-a< x<0$ では

$$
\psi(x)=e^{-iKa}\big[A\sin k(x+a)+B\cos k(x+a)\big] .
$$

$x=0$ で $\psi$ が連続 $\Rightarrow B=e^{-iKa}[A\sin ka+B\cos ka]$；$x=0$ で $\psi'$ は跳びをもつ

$$
\Rightarrow\ kA-e^{-iKa}k\big[A\cos(ka)-B\sin(ka)\big]=\frac{2m\alpha}{\hbar^2}B .
$$

$$
A\sin(ka)=\big[e^{iKa}-\cos(ka)\big]B ,
$$

$$
\cos(Ka)=\cos(ka)+\frac{m\alpha}{\hbar^2k}\sin(ka) ,\qquad\text{ここで } z\equiv ka,\ \beta\equiv\frac{m\alpha a}{\hbar^2} ,
$$

> **【Dirac comb のバンド条件】**
> 
> $$\cos(Ka)=\cos(z)+\beta\frac{\sin(z)}{z}\equiv f(z),\qquad z\sim ka\sim\frac{\sqrt{2mE}}{\hbar}a,\qquad K=\frac{2\pi n}{aN} .$$
>
> $f(z)$ が $+1$、$-1$ を超えると $\cos(Ka)$ は解をもたず、これを **ギャップ（gap）** と呼ぶ。解がある部分を **バンド（band）** と呼ぶ。一つのバンドには $N$ 個の解がある。
>

![図 11](/posts/quantum-mechanics-note-2/fig_11.png)

一つのバンドが電子で満たされていると、次の電子がギャップを越えるには比較的大きなエネルギーが必要 $\Rightarrow$ 絶縁体；満たされていなければ $\Rightarrow$ 比較的小さなエネルギーでよい $\Rightarrow$ 導体。

絶縁体に $q$（価電子数）の異なる原子をいくつか混ぜる（ドープする） $\Rightarrow$ 「余分な」$e^-$ がより高いエネルギーギャップの側に入る（$V(x)=\alpha\sum\delta(x-ja)$ の $\alpha$ が異なる）、$\Rightarrow$ 下のバンドに正孔ができる $\Downarrow$ 弱い電流が流れるようになる——半導体。

自由 $e^-$ モデル $\Rightarrow$ 完全な導体。

**Problem 5.20** デルタ関数井戸：$V(x)=\sum_j-\alpha\,\delta(x-ja)$。

![図 12](/posts/quantum-mechanics-note-2/fig_12.png)

このとき $0< x< a$ では、

$$
-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}\psi=E\psi,\qquad k\equiv\frac{\sqrt{-2mE}}{\hbar},\qquad \psi''=k^2\psi ,
$$

$\psi(x)=Ae^{kx}+Be^{-kx}$。$\psi$ は $x=0$ で連続：

$$
\psi(0^+)=A+B=\psi(0^-)=e^{-iKa}\psi(a^-)=e^{-iKa}\big(Ae^{ka}+Be^{-ka}\big) ;
$$

$\psi'$ は $x=0$ で跳ぶ：

$$
\psi'(0^+)-\psi'(0^-)=-\frac{2m\alpha}{\hbar^2}\psi(0)
$$

$$
\Rightarrow\ k(A-B)-e^{-iKa}k\big(Ae^{ka}-Be^{-ka}\big)=-\frac{2m\alpha}{\hbar^2}(A+B) .
$$

連続条件より

$$
\Rightarrow\ A\big(1-e^{(k-iK)a}\big)+B\big(1-e^{(-k-iK)a}\big)=0
$$

$$
\Rightarrow\ A=\frac{1-e^{-ka}e^{-iKa}}{e^{ka}e^{-iKa}-1}B=\frac{e^{iKa}-e^{-ka}}{e^{ka}-e^{iKa}}B .
$$

跳びの条件に代入すると：

$$
\Big[e^{-iKa}\Big(e^{ka}\frac{e^{iKa}-e^{-ka}}{e^{ka}-e^{iKa}}-e^{-ka}\Big)-\Big(\frac{e^{iKa}-e^{-ka}}{e^{ka}-e^{iKa}}-1\Big)\Big]kB=\frac{2m\alpha}{\hbar^2}\Big(\frac{e^{iKa}-e^{-ka}}{e^{ka}-e^{iKa}}+1\Big)B
$$

$$
\begin{aligned} \Rightarrow\ 1&=\frac{2m\alpha}{k\hbar^2}\, \frac{\dfrac{e^{iKa}-e^{-ka}}{e^{ka}-e^{iKa}}+1}{\dfrac{e^{ka}-e^{-iKa}}{e^{ka}-e^{iKa}}-e^{-iKa}e^{-ka}-\dfrac{2e^{iKa}-e^{-ka}-e^{ka}}{e^{ka}-e^{iKa}}}\\ &=\frac{2m\alpha}{k\hbar^2}\,\frac{e^{ka}-e^{-ka}}{e^{ka}-e^{-iKa}-(e^{-iKa}-e^{-ka})-2e^{iKa}+e^{-ka}+e^{ka}}\\ &=\frac{m\alpha}{k\hbar^2}\,\frac{\sinh(ka)}{\cosh(ka)-\cos(Ka)} \end{aligned}
$$

$$
\Rightarrow\ \cosh(ka)-\cos(Ka)=\frac{m\alpha}{k\hbar^2}\sinh(ka) ;\qquad ka\equiv z,\quad \beta\equiv\frac{m\alpha a}{\hbar^2} ,
$$

> **【デルタ関数井戸のバンド条件】**
> 
> $$\cos(Ka)=\cosh(z)-\beta\frac{\sinh(z)}{z} .$$
>

## M.Q.M.　5.4　変分法（Variational Method）

**変分法**（variational method）：基底状態 $|0\rangle$ がわからない状況で、基底状態のエネルギー $E_0$ を（近似的に）決める方法である。試行ケット（trial ket）$|\tilde 0\rangle$ をとり、

$$
\bar H\equiv\frac{\langle \tilde 0|H|\tilde 0\rangle}{\langle \tilde 0|\tilde 0\rangle} .
$$

> **【変分原理】**
>
> 定理．$\bar H\geq E_0$ であり、「$=$」$\Leftrightarrow$ $|\tilde 0\rangle=|0\rangle$。

*証明.* $|\tilde 0\rangle=\sum_k|k\rangle\langle k|\tilde 0\rangle$、$H|k\rangle=E_k|k\rangle$ とすると

$$
\begin{aligned} &\Rightarrow\ H|\tilde 0\rangle=\sum_kE_k|k\rangle\langle k|\tilde 0\rangle\\ &\Rightarrow\ \langle \tilde 0|H|\tilde 0\rangle=\sum_kE_k\langle \tilde 0|k\rangle\langle k|\tilde 0\rangle\geq\sum_kE_0\langle \tilde 0|k\rangle\langle k|\tilde 0\rangle\\ &\Rightarrow\ \bar H\geq E_0,\qquad \text{“}=\text{”}\Leftrightarrow|\tilde 0\rangle=|0\rangle . \end{aligned}
$$

$\square$

別の言い方——変分による表現：$|\tilde 0\rangle=|0\rangle$ ならば $\bar H$ は極小をとるので、変分 $|\tilde 0\rangle\to|\tilde 0\rangle+\delta|\tilde 0\rangle$ に対して $\delta\bar H=0$ が成り立つ。

$|\tilde 0\rangle=|\tilde 0(\lambda_1,\lambda_2,\dots)\rangle$ とおき、$\lambda_i$ をパラメータとする。$\dfrac{\partial\bar H}{\partial\lambda_i}=0$ とし、得られた $\lambda_i$ を $\bar H$ に代入して基底状態のエネルギー $E_0$ を近似する。

**例 15** 水素原子　 $\langle x|0\rangle\propto e^{-r/a}$ と見当をつけ、$a$ をパラメータとみなす。$|\tilde 0(a)\rangle=e^{-r/a}$ とおくと、

$$
\frac{\partial\bar H}{\partial a}=0\ \Rightarrow\ \bar H_{\min}=-\frac{e^2}{2a_0}\qquad(a_0:\ \text{Bohr radius}) .
$$

**例 16** 一次元無限井戸型ポテンシャル　 $V(x)=\left\{\begin{aligned}&0, && |x|< a\\ &\infty, && |x|>a\end{aligned}\right.$。境界条件から $\psi(x)=A(a^2-x^2)$ と推測すると、$\bar H=\dfrac{10}{\pi^2}E_0\simeq1.0132E_0$ となり、非常に近い。さらに $\langle x|\tilde 0\rangle=|a|^\lambda-|x|^\lambda$ とおき、$\lambda$ をパラメータとみなすこともできる：

$$
\bar H=\frac{(\lambda+1)(2\lambda+1)}{(2\lambda-1)}\frac{\hbar^2}{4ma^2}\ \Rightarrow\ \lambda_0=\frac{1+\sqrt6}{2},\qquad \bar H_{\min}=\Big(\frac{5+2\sqrt6}{\pi^2}\Big)E_0\simeq1.00298E_0 .
$$

$|0\rangle$ に具体的にどれだけ近いかを知りたければ、次の不等式がある。

$$
\bar H_{\min}=\sum_{k=0}^\infty|\langle k|\tilde 0\rangle|^2E_k\geq|\langle 0|\tilde 0\rangle|^2E_0+E_1\big(1-|\langle 0|\tilde 0\rangle|^2\big) .
$$

$\langle 0|\tilde 0\rangle$ は $|\tilde 0\rangle$（試行ケット）の $|0\rangle$ 方向の成分の大きさ（真の $|0\rangle$ から具体的にどれだけ離れているか）を表す。$\langle 0|\tilde 0\rangle=\cos\theta$ とおけば、$\theta$ が小さいほど $|0\rangle$ に近いことを意味する。

### 時間依存ポテンシャルと相互作用表示

これまでの仮定：$V(\vec r,t)=V(\vec r)$。そのため TDSE $H\Psi=i\hbar\dfrac{\partial\Psi}{\partial t}$ は変数分離でき、TISE $H\psi=E\psi$、$\Psi=\psi e^{-iEt/\hbar}$ となる。

因子 $e^{-iEt/\hbar}$ の絶対値の二乗は 1 なので、$|\Psi|^2=|\psi|^2$ は $t$ によらない $\Rightarrow$ $|\Psi|^2$、$E$、… などはすべて $t$ によらない。

ここでは量子跳躍（quantum jumps）に関心があるので、時間依存ポテンシャル（time-dependent potential）を導入する。ただし厳密解はほとんど存在しない。それでも、時間依存部分が小さい摂動であれば摂動論で解くことができる。

$H$ を $H=H_0+V(t)$ に分ける。$H_0$ は時間に依存せず $\Rightarrow$ $H_0|n\rangle=E_n|n\rangle$ の固有値・固有ケットは解ける（既知）。

一般に、$V(t)\neq0$ は粒子を各 $|i\rangle$ 状態の間で遷移（transition）させる。

初期状態を $|\alpha\rangle=\sum_nc_n(0)|n\rangle$ とする。$c_n(t)$（$t>0$）を求めたい。$H=H^0+V(t)$ のもとで、

$$
{}|\alpha,t_0=0;t\rangle=\sum_nc_n(t)\,e^{-iE_nt/\hbar}|n\rangle .
$$

$|n\rangle$ の係数の時間依存性を分離した。$e^{-iE_nt/\hbar}$ は常に現れる因子である。こうすることで $c_n(t)$ は $V(t)$ のみに依存し、$c_n(t)\equiv c_n(0)$ となるのは $V(t)=0$ のときである。

#### 相互作用表示（The Interaction Picture）

系の状態ケットは $|\alpha\rangle$ に $t=t_0$ で一致するとする。その後の時刻における Schrödinger 表示の状態ケットを $|\alpha,t_0;t\rangle_S$ と書く（$S$：Schrödinger 表示の状態ケットを扱っていることを示す）。

$$
{}|\alpha,t_0;t\rangle_I=e^{iH_0t/\hbar}|\alpha,t_0;t\rangle_S ,
$$

$|\ \rangle_I$ $\Rightarrow$ 相互作用表示。$t=0$ では $|\ \rangle_I$ は明らかに $|\ \rangle_S$ と一致する。

（観測量を表す）演算子については、相互作用表示における観測量を次のように定義する。

$$
A_I\equiv e^{iH_0t/\hbar}A_S\,e^{-iH_0t/\hbar} .
$$

特に

$$
V_I=e^{iH_0t/\hbar}\,V\,e^{-iH_0t/\hbar} .
$$

## Chapter 9　WKB 近似（The WKB Approximation）

エネルギー $E$ の粒子がポテンシャル $V(x)$ を通過するとき：

$$
\begin{aligned} E>V:&\quad \psi(x)=Ae^{\pm ikx},\quad k\equiv\sqrt{2m(E-V)}/\hbar;\\ E< V:&\quad \psi(x)=Ae^{\pm\kappa x},\quad \kappa\equiv\sqrt{2m(V-E)}/\hbar;\\ \text{turning point}:&\quad E\approx V . \end{aligned}
$$

### 9.1　「古典的」領域（The “Classical” Region）

TISE

$$
-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}+V(x)\psi=E\psi\ \Rightarrow\ \frac{d^2\psi}{dx^2}=-\frac{p^2}{\hbar^2}\psi,\qquad p(x)\equiv\sqrt{2m(E-V(x))} .
$$

解を $\psi(x)=A(x)e^{i\phi(x)}$、$A,\phi\in\mathbb R$ とおくと、

$$
\frac{d\psi}{dx}=(A'+iA\phi')e^{i\phi},\qquad \frac{d^2\psi}{dx^2}=\big[A''+2iA'\phi'+iA\phi''-A(\phi')^2\big]e^{i\phi} .
$$

方程式に代入すると

$$
A''+2iA'\phi'+iA\phi''-A(\phi')^2=-\frac{p^2}{\hbar^2}A ,
$$

$A,\phi\in\mathbb R$ なので、実部と虚部からそれぞれ一つずつ方程式が得られる：

$$
\left\{ \begin{aligned} &A''-A(\phi')^2+\frac{p^2}{\hbar^2}A=0\\ &2A'\phi'+A\phi''=0 \end{aligned} \right. \qquad\text{または}\qquad \left\{ \begin{aligned} &A''=A\Big[(\phi')^2-\frac{p^2}{\hbar^2}\Big]\\ &(A^2\phi')'=0 \end{aligned} \right.
$$

$$
\Rightarrow\ A^2\phi'=C^2\quad\text{or}\quad A=\frac{C}{\sqrt{\phi'}} .
$$

第一の方程式を近似的に解く。近似：$A$ はゆっくり変化する $\Rightarrow$ $A''$ は無視できる、

$$
\begin{aligned} &\phi'^2=\frac{p^2}{\hbar^2}\ \to\ \frac{d\phi}{dx}=\pm\frac p\hbar\\ \Rightarrow\ &\phi(x)=\pm\frac1\hbar\int p(x)\,dx\\ \Rightarrow\ &\psi(x)\cong\frac{C}{\sqrt{p(x)}}e^{\pm\frac i\hbar\int p(x)dx}\\ \Rightarrow\ &|\psi(x)|^2\propto\frac{|C|^2}{p(x)}\qquad\text{古典論と一致} . \end{aligned}
$$

**例 17** Example 1. 両側に垂直な壁をもつ井戸型ポテンシャル　

![図 13](/posts/quantum-mechanics-note-2/fig_13.png)

すると

$$
\psi(x)\cong\frac1{\sqrt{p(x)}}\big[C_+e^{i\phi(x)}+C_-e^{-i\phi(x)}\big]\quad\text{または}\quad \psi(x)\cong\frac1{\sqrt{p(x)}}\big[C_1\sin\phi+C_2\cos\phi\big],
$$

$$
\phi(x)=\frac1\hbar\int_0^xp(x')\,dx' .
$$

$\psi(0)=0$ より $\psi(x)=C\dfrac1{\sqrt{p(x)}}\sin(\phi(x))$；さらに $\psi(a)=0$ より $\phi(a)=n\pi$ である。

> **【WKB 量子化条件（両側が垂直な壁）】**
> 
> $$\int_0^ap(x)\,dx=n\pi\hbar .$$
>

$\int_0^ap(x)dx=n\pi\hbar$、$p(x)\equiv\sqrt{2m(E-V)}$ を一次元無限井戸型ポテンシャルに適用すると

$$
\Rightarrow\ a\sqrt{2mE}=n\pi\hbar\ \Rightarrow\ E_n=\frac{n^2\pi^2\hbar^2}{2ma^2} .
$$

**Problem 9.1**WKB：

![図 14](/posts/quantum-mechanics-note-2/fig_14.png)

$$
\begin{aligned} \int_0^ap(x)\,dx=n\pi\hbar&=\frac a2\sqrt{2mE}+\frac a2\sqrt{2m(E-V_0)}\\ \frac{2n\pi\hbar}{\sqrt{2m}\,a}&=\sqrt E+\sqrt{E-V_0}\\ \Rightarrow\ 2E-V_0+2\sqrt E\sqrt{E-V_0}&=\frac{2n^2\pi^2\hbar^2}{ma^2}\\ 4E(E-V_0)&=\Big(V_0+\frac{2n^2\pi^2\hbar^2}{ma^2}\Big)^2+4E^2-4E\Big(V_0+\frac{2n^2\pi^2\hbar^2}{ma^2}\Big)\\ \Rightarrow\ E\cdot\frac{8n^2\pi^2\hbar^2}{ma^2}&=\Big(V_0+\frac{2n^2\pi^2\hbar^2}{ma^2}\Big)^2\\ \Rightarrow\ E_n&=\frac{\Big(V_0+\frac{2n^2\pi^2\hbar^2}{ma^2}\Big)^2}{\frac{8n^2\pi^2\hbar^2}{ma^2}}=E_n^0+\frac{V_0}{2}+\frac{V_0^2}{16E_n^0} . \end{aligned}
$$

一次摂動論 $\to E_n\cong E_n^0+\frac{V_0}{2}$；$n$ が大きいとき $E_n\sim E_n^0+\frac{V_0}{2}$。

**Problem 9.2**WKB 法の別の導出として、$\hbar$ のべき級数で展開する。$\psi(x)=e^{if(x)/\hbar}$、$f\in\mathbb C$ とおき、Schrödinger 方程式に代入する：

$$
i\hbar f''-(f')^2+p^2=0 .
$$

$f$ を $\hbar$ のべき級数で書く。

$$
f(x)=f_0(x)+\hbar f_1(x)+\hbar^2f_2(x)+\cdots ,
$$

すると $f'=f_0'+\hbar f_1'+\hbar^2f_2'+\cdots$、$f''=f_0''+\hbar f_1''+\hbar^2f_2''+\cdots$。方程式に代入して

$$
i\hbar(f_0''+\hbar f_1''+\hbar^2f_2'')-(f_0'+\hbar f_1'+\hbar^2f_2')^2+p^2=0 .
$$

係数を比較すると

$$
(f_0')^2=p^2,\qquad if_0''=2f_0'f_1',\qquad if_1''=2f_0'f_2'+(f_1')^2,\qquad\text{etc.}
$$

$$
f_0'=\pm p=\pm\sqrt{2m(E-V(x))}\ \Rightarrow\ f_0=\pm\int p(x)\,dx ,
$$

$$
f_1'=\frac{if_0''}{2f_0'}=i\,\frac{\sqrt{2m}\,\frac{-V'}{2\sqrt{E-V(x)}}}{2\sqrt{2m}\sqrt{E-V}}=-i\frac{V'}{4(E-V)}=\frac i4\frac{d}{dx}\ln(E-V) .
$$

$$
\begin{aligned} \Rightarrow\ &f_1'=i\frac{d\ln p}{2}\ \Rightarrow\ f_1=\frac i2\ln p+\text{const}\\ \Rightarrow\ &\psi=\exp\Big(\frac{if}{\hbar}\Big)\cong\exp\Big(\frac{i(f_0+f_1\hbar)}{\hbar}\Big) =\exp\Big(-\frac12\ln p+\text{const}\Big)\exp\Big(\pm\frac{i\int p}{\hbar}\Big)\\ &\phantom{\psi}=\frac{C}{\sqrt p}\exp\Big(\pm\frac i\hbar\int p\Big)\qquad\text{一致} . \end{aligned}
$$

### 2　トンネル効果（Tunneling）

これまでは $E>V$ $\Rightarrow$ $p(x)\in\mathbb R$ を仮定していた。ここで $E< V$ の領域（非古典的領域）での結果を書き下せる：

$$
\psi(x)=\frac{C}{\sqrt{|p(x)|}}e^{\pm\frac1\hbar\int|p(x)|dx} .
$$

右図のように：

![図 15](/posts/quantum-mechanics-note-2/fig_15.png)

$$
\begin{aligned} &\text{左側}\ (x<0):\quad \psi=Ae^{ikx}+Be^{-ikx},\qquad k\equiv\sqrt{2mE}/\hbar;\\ &\text{右側}\ (x>a):\quad \psi=Fe^{ikx} . \end{aligned}
$$

透過確率（transmission probability）$T=\dfrac{|F|^2}{|A|^2}$。トンネル領域では

$$
\psi(x)\cong\frac{C}{\sqrt{|p(x)|}}e^{\frac1\hbar\int_0^x|p|dx'}+\frac{D}{\sqrt{|p(x)|}}e^{-\frac1\hbar\int_0^x|p|dx'} .
$$

第一項は指数関数的に増大する。障壁が非常に高いか厚ければトンネル確率は小さく、$C\to0$。このとき全体の減衰は：

$$
\frac{|F|}{|A|}\sim e^{-\frac1\hbar\int_0^a|p(x')|dx'} ,
$$

> **【WKB トンネル確率】**
> 
> $$T=\Big(\frac{|F|}{|A|}\Big)^2\cong e^{-2\gamma},\qquad \gamma\equiv\frac1\hbar\int_0^a|p(x)|\,dx .$$
>

**例 18** Example 9.2Gamow による $\alpha$ 崩壊の理論　 ウラン原子核の $\alpha$ 崩壊。$\alpha$ 粒子は陽子 2 個と中性子 2 個からなる（電荷 $2e$）。核力から逃れられるほど遠ざかると、残りの電荷（$Ze$、原子核の残りの電荷）に反発される。しかしその前に、既知のポテンシャル障壁を通過しなければならない。核内は有限深さの井戸型ポテンシャル（引力的な核力を表す）とみなす。

![図 16](/posts/quantum-mechanics-note-2/fig_16.png)

*図中の表記：库仑势 = Coulomb ポテンシャル、有限深势阱 = 有限深さの井戸型ポテンシャル*

$E$ を放出される $\alpha$ 粒子のエネルギーとすると、外側の転回点（outer turning point）は

$$
\frac1{4\pi\varepsilon_0}\frac{(Ze)(2e)}{r_2}=E .
$$

この問題では

$$
\begin{aligned} \gamma&=\frac1\hbar\int_{r_1}^{r_2}\sqrt{2m\Big(\frac1{4\pi\varepsilon_0}\frac{2Ze^2}{r}-E\Big)}\,dr =\frac{\sqrt{2mE}}{\hbar}\int_{r_1}^{r_2}\sqrt{\frac{r_2}{r}-1}\,dr , \end{aligned}
$$

$r=r_2\sin^2u$ とおくと：

$$
\begin{aligned} \int_{r_1}^{r_2}\sqrt{\frac{r_2}{r}-1}\,dr&=\int_{\sin^{-1}\sqrt{r_1/r_2}}^{\pi/2}\cot u\cdot2r_2\sin u\cos u\,du =2r_2\int_{\sin^{-1}\sqrt{r_1/r_2}}^{\pi/2}\cos^2u\,du\\ &=r_2\arctan\sqrt{\frac{r_2}{r_1}-1}-r_1\sqrt{\frac{r_2}{r_1}-1}\\ &\overset{\text{または}}{=}r_2\Big(\frac\pi2-\arcsin\sqrt{\frac{r_1}{r_2}}\Big)-\sqrt{r_1(r_2-r_1)} . \end{aligned}
$$

あるいは $r_1\ll r_2$ ならば、簡単になって

$$
\gamma\cong\frac{\sqrt{2mE}}{\hbar}\Big[\frac\pi2r_2-2\sqrt{r_1r_2}\Big]=K_1\frac{Z}{\sqrt E}-K_2\sqrt{Zr_1} ,
$$

$$
K_1\equiv\Big(\frac{e^2}{4\pi\varepsilon_0}\Big)\frac{\pi\sqrt{2m}}{\hbar}=1.980\ \text{MeV}^{1/2},\qquad K_2\equiv\Big(\frac{e^2}{4\pi\varepsilon_0}\Big)^{1/2}\frac{4\sqrt m}{\hbar}=1.485\ \text{fm}^{-1/2} .
$$

有限深さの井戸の内部を WKB 近似で扱うと、粒子は壁の間を往復運動し、「壁」に衝突する時間間隔は $T=\dfrac{2r_1}{v}$ である。衝突のたびに $e^{-2\gamma}$ の確率で逃げ出すので、

$$
\tau=\frac{2r_1}{v}e^{2\gamma}\qquad\text{(lifetime)} .
$$

ただし $v$ は未知である。しかしそれはほとんど問題にならない：ある放射性核から別の放射性核へ移ると、指数因子はとてつもない範囲（25 桁）で変化し、それに比べれば $v$ にはほとんど敏感でない。

有限のポテンシャル段差（finite potential step）に適用すると：

$$
\begin{aligned} T&=e^{-2\gamma},\qquad \gamma=\frac1\hbar\int_0^{2a}\sqrt{2m(V_0-E)}\,dx=\frac{2a}{\hbar}\sqrt{2m(V_0-E)},\\ T&\approx e^{-4a\sqrt{2m(V_0-E)}/\hbar} . \end{aligned}
$$

厳密解は

$$
T=\frac{1}{1+\frac{V_0^2}{4E(V_0-E)}\sinh^2\gamma} .
$$

$\gamma\gg1$ のとき、

$$
T_{\text{WKB}}=e^{-2\gamma},\qquad T_{\text{exact}}\approx\frac{1}{1+\frac{V_0^2}{16E(V_0-E)}e^{2\gamma}}\approx\Big\{\frac{16E(V_0-E)}{V_0^2}\Big\}e^{-2\gamma} ,
$$

$E$ の主要項は $e^{-2\gamma}$ の中にある。

**Problem 9.4**U$^{238}$ と Po$^{212}$ の寿命。原子核の密度はほぼ一定 $\Rightarrow$ $r_1^3$ は $A$ に比例し、おおよそ $r_1\cong(1.07\,\text{fm})A^{1/3}$ である。放出される $\alpha$ 粒子のエネルギーは

$$
E=\underbrace{m_pc^2}_{\text{parent}}-\underbrace{m_dc^2}_{\text{daughter}}-m_\alpha c^2 .
$$

$E=\frac12m_\alpha v^2$ と近似すれば、$\tau=\Big(\dfrac{2r_1}{v}\Big)e^{2\gamma}$ から次が得られる。

$$
\tau(\text{U}^{238})=2.4\times10^{14}\ \text{yrs},\qquad \tau(\text{Po}^{212})=3.2\times10^{-4}\ \text{s} ;
$$

実験値は $\tau(\text{U}^{238})=6\times10^9$ 年、$\tau(\text{Po}^{212})=0.5\ \mu$s である。

### 3　接続公式（The Connection Formulas）

ここまでは境界が垂直な壁である場合を扱った。境界が急激に変化しない場合でも近似はそこそこ良い。しかし転回点の近くでは WKB 近似は破綻する。まず束縛状態の問題を扱う：

![図 17](/posts/quantum-mechanics-note-2/fig_17.png)

転回点の近くでは $p(x)\to0$、$\dfrac1{\sqrt p}\to\infty$ となる。そこで $x=0$ の近くで「つぎはぎ」をする：一次の線形ポテンシャル

$$
V(x)\cong E+V'(0)x .
$$

線形ポテンシャルの TISE

$$
-\frac{\hbar^2}{2m}\psi''+\big[E+V'(0)x\big]\psi=E\psi ,
$$

あるいは

$$
\frac{d^2\psi_p}{dx^2}=\alpha^3x\psi_p,\qquad \alpha\equiv\Big[\frac{2m}{\hbar^2}V'(0)\Big]^{1/3} .
$$

$z\equiv\alpha x$ とおくと $\dfrac{d^2\psi_p}{dz^2}=z\psi_p$——**Airy 方程式**（Airy Equation）であり、解は **Airy 関数**（Airy Function）である：

$$
\text{Ai}(z)=\frac1\pi\int_0^\infty\cos\Big(\frac{s^3}{3}+sz\Big)ds,\qquad \text{Bi}(z)=\frac1\pi\int_0^\infty\Big[e^{-\frac{s^3}{3}+sz}+\sin\Big(\frac{s^3}{3}+sz\Big)\Big]ds .
$$

漸近形：

$$
z\to+\infty:\ \left\{ \begin{aligned} \text{Ai}(z)&\sim\frac{1}{2\sqrt\pi z^{1/4}}e^{-\frac23z^{3/2}}\\ \text{Bi}(z)&\sim\frac{1}{\sqrt\pi z^{1/4}}e^{\frac23z^{3/2}} \end{aligned}\right. \qquad z\to-\infty:\ \left\{ \begin{aligned} \text{Ai}(z)&\sim\frac{1}{\sqrt\pi(-z)^{1/4}}\sin\Big[\frac23(-z)^{3/2}+\frac\pi4\Big]\\ \text{Bi}(z)&\sim\frac{1}{\sqrt\pi(-z)^{1/4}}\cos\Big[\frac23(-z)^{3/2}+\frac\pi4\Big] \end{aligned}\right.
$$

つなぎ領域（patching region）：$\psi_p(x)=a\,\text{Ai}(\alpha x)+b\,\text{Bi}(\alpha x)$。$\psi_p$ は $x=0$ の転回点付近の波動関数である。中間領域には次が要求される：(i) 線形な $V(x)$ の近似が成り立つほど十分狭いこと；(ii) WKB の $1/\sqrt{|p|}$ が発散しないほど十分広いこと。

![図 18](/posts/quantum-mechanics-note-2/fig_18.png)

重なり領域（overlap region）：

$$
p(x)\cong\sqrt{2m\big(E-E-V'(0)x\big)}=\hbar\alpha^{3/2}\sqrt{-x} .
$$

(1)Overlap Region 2 における WKB 近似を求める。Overlap Region 2 では

$$
\int_0^x|p(x')|dx'\cong\hbar\alpha^{3/2}\int_0^x\sqrt{x'}\,dx'=\frac23\hbar(\alpha x)^{3/2} ,
$$

したがって WKB 波動関数は

$$
\psi(x)\cong\frac{D}{\sqrt\hbar\,\alpha^{3/4}x^{1/4}}e^{-\frac23(\alpha x)^{3/2}}\qquad\text{大きな }z\text{ における Airy 関数の漸近級数に近い項を含む} .
$$

(2)同時に、$z\to+\infty$ の漸近形を用いて Overlap Region 2 におけるつなぎ領域の $\psi_p$ を求める：

$$
\psi_p\cong a\,\text{Ai}(\alpha x)+b\,\text{Bi}(\alpha x)=\frac{a}{2\sqrt\pi(\alpha x)^{1/4}}e^{-\frac23(\alpha x)^{3/2}}+\frac{b}{\sqrt\pi(\alpha x)^{1/4}}e^{\frac23(\alpha x)^{3/2}} .
$$

二つの近似関数を比較すると、

$$
a=\sqrt{\frac{4\pi}{\alpha\hbar}}\,D,\qquad b=0 .
$$

同様に $x<0$ の部分を接続する：

$$
\int_x^0p(x')\,dx'\cong\frac23\hbar(-\alpha x)^{3/2} ,
$$

これから WKB 近似解を書き下すと

$$
\psi(x)\cong\frac{1}{\sqrt\hbar\,\alpha^{3/4}(-x)^{1/4}}\Big[Be^{i\frac23(-\alpha x)^{3/2}}+Ce^{-i\frac23(-\alpha x)^{3/2}}\Big] .
$$

同様に、$x<0$ の Overlap Region 1 における Airy 関数（$z\to-\infty$）を書く：

$$
\begin{aligned} \psi_p(x)&\cong\frac{a}{\sqrt\pi(-\alpha x)^{1/4}}\sin\Big[\frac23(-\alpha x)^{3/2}+\frac\pi4\Big]\\ &=\frac{a}{\sqrt\pi(-\alpha x)^{1/4}}\frac1{2i}\Big[e^{i\frac\pi4}e^{i\frac23(-\alpha x)^{3/2}}-e^{-i\frac\pi4}e^{-i\frac23(-\alpha x)^{3/2}}\Big] , \end{aligned}
$$

比較すると $B=-ie^{i\pi/4}D$、$C=ie^{-i\pi/4}D$ を得る。

以上がいわゆる **接続公式**（connection formula）であり、転回点の両側の WKB 解をつなぐものである。$x_2$ を転回点とすると、まとめて次のように書ける：

> **【接続公式（右側の転回点 $x_2$）】**
> 
> $$\psi(x)\cong\left\{ \begin{aligned} &\frac{2D}{\sqrt{p(x)}}\sin\Big[\frac1\hbar\int_x^{x_2}p(x')\,dx'+\frac\pi4\Big], && x< x_2\\ &\frac{D}{\sqrt{|p(x)|}}\exp\Big[-\frac1\hbar\int_{x_2}^x|p(x')|\,dx'\Big], && x>x_2 \end{aligned} \right.$$
>

**例 19** Example 9.3片側に垂直な壁をもつ井戸型ポテンシャル　 上の $\psi(x)$ より：

![図 19](/posts/quantum-mechanics-note-2/fig_19.png)

$\psi(0)=0$ から

$$
\psi(0)\propto\sin\Big[\frac1\hbar\int_0^{x_2}p(x')\,dx'+\frac\pi4\Big]=0 ,
$$

したがって

$$
\int_0^{x_2}p(x)\,dx=\Big(n-\frac14\Big)\pi\hbar .
$$

**例 20** 半調和振動子（Half-harmonic Oscillator）

$$
V(x)=\left\{\begin{aligned}&\tfrac12m\omega^2x^2, && x>0\\ &\infty, && \text{elsewhere}\end{aligned}\right.
$$

すると $p(x)=m\omega\sqrt{x_2^2-x^2}$、$x_2\equiv\dfrac1\omega\sqrt{\dfrac{2E}{m}}$、

$$
\int_0^{x_2}p(x)\,dx=m\omega\int_0^{x_2}\sqrt{x_2^2-x^2}\,dx=\frac\pi4m\omega x_2^2=\frac{\pi E}{2\omega}\ \Rightarrow\ E_n=\Big(2n-\frac12\Big)\hbar\omega ,
$$

一次元調和振動子の奇パリティ状態だけが残る。

**例 21** Example 9.4垂直な壁がない場合　 一般に転回点は二つ存在する：

![図 20](/posts/quantum-mechanics-note-2/fig_20.png)

$x_2$ の近くは上の接続公式そのものである。同様に $x_1$ の近くの波動関数も書ける：

$$
\psi(x)\cong\left\{ \begin{aligned} &\frac{D'}{\sqrt{|p(x)|}}\exp\Big[-\frac1\hbar\int_x^{x_1}|p(x')|\,dx'\Big], && x< x_1\\ &\frac{2D'}{\sqrt{p(x)}}\sin\Big[\frac1\hbar\int_{x_1}^xp(x')\,dx'+\frac\pi4\Big], && x>x_1 \end{aligned} \right.
$$

「井戸」の内部の波動関数を考える：

$$
\begin{aligned} \psi(x)&\cong\frac{2D}{\sqrt{p(x)}}\sin\theta_2(x), && \theta_2(x)\equiv\frac1\hbar\int_x^{x_2}p(x')\,dx'+\frac\pi4,\\ \psi(x)&\cong\frac{2D'}{\sqrt{p(x)}}\sin\theta_1(x), && \theta_1(x)=\frac1\hbar\int_{x_1}^xp(x')\,dx'+\frac\pi4 . \end{aligned}
$$

両者が矛盾しないためには $\theta_2=-\theta_1+n\pi$、すなわち

$$
\int_{x_1}^{x_2}p(x)\,dx=\Big(n-\frac12\Big)\pi\hbar .
$$

この量子化条件は、「お椀型」の井戸型ポテンシャルにおけるエネルギー準位を近似的に与える。

> **【まとめ：WKB 量子化条件】**
> 

![図 21](/posts/quantum-mechanics-note-2/fig_21.png)

---

## Part.3 散乱理論

電磁気学の試験の前に関係ない本を読んでいて、自分がちゃんと勉強していないことに気づいた。調子が最悪だ、早く立ち直らねば😣

## 曾謹言『量子力学 I』Chap. 13　散乱理論

### 13.1　散乱状態の一般的記述

束縛状態の理論 $\to$ エネルギーは離散的 $\to$ 離散的なエネルギー固有値・固有状態および状態間の遷移に注目する；実験 $\to$ スペクトル線の観測。

散乱状態の理論 $\to$ エネルギーは連続的 $\to$ 角度分布と散乱過程における粒子の性質の変化に注目する；実験 $\to$ 一般に $r\to\infty$ での波動関数の漸近的振る舞いを観測する。

#### 13.1.1　古典的記述

$$
\text{散乱断面積}\quad \sigma=\frac1{j_i}\Big(\frac{dn}{d\Omega}\Big),\qquad \text{全散乱断面積}\quad \sigma_t=\int\sigma\,d\Omega .
$$

![図 22](/posts/quantum-mechanics-note-2/fig_22.png)

軌道について $b$ と $\theta$ の関係を具体的に求めると、

$$
\sigma=\Big|\frac{b\,db}{\sin\theta\,d\theta}\Big| .
$$

$b=r\sin\theta$ を用いると、

$$
\sigma(\theta)=r\Big|\frac{d(r\sin\theta)}{d\theta}\Big|=r^2\Big|\cos\theta+\sin\theta\frac{d\ln r}{d\theta}\Big| ,
$$

ここでは軌道の $r\sim\theta$ の関係を用いる。

**例 22** Coulomb 場　 $V=\dfrac\kappa r$、$\sigma(\theta)=\dfrac{\kappa^2}{16E^2}\dfrac{1}{\sin^4\frac\theta2}$、$\sigma_t=\infty$。長距離力である。

**例 23** 短距離ポテンシャル　 $\sigma_t=\pi a^2$、$a$ は力の到達距離である。

**例 24** 吸収係数　

![図 23](/posts/quantum-mechanics-note-2/fig_23.png)

単位体積あたり $n_0$ 個の散乱中心があり、$dx$ だけ進むと、

$$
dj=-j\sigma_tn_0\,dx ,\qquad \text{したがって}\quad j(x)=j(0)\exp(-\sigma_tn_0x)=j(0)\exp(-\lambda x) ,
$$

$\lambda=n_0\sigma_t$ が**吸収係数**（absorption coefficient）である。

#### 13.1.2　量子力学的記述

$\psi$ は入射波と散乱波からなり、$r\to\infty$ での漸近形に注目する：

$$
\psi\xrightarrow{r\to\infty}\underbrace{\exp(ikz)}_{\text{入射波}}+f(\theta)\underbrace{\frac{\exp(ikr)}{r}}_{\text{外向き球面波}} ,
$$

$f(\theta)$：**散乱振幅**（scattering amplitude）（次元は L）。流れの密度：$\vec j=\dfrac{i\hbar}{2m}(\psi\nabla\psi^*-\psi^*\nabla\psi)$。

入射流密度は $j_i=\hbar k/\mu$；散乱流密度は

$$
j_s=\frac{i\hbar}{2\mu}\Big\{f(\theta)\frac{\exp(ikr)}{r}\frac{\partial}{\partial r}\Big(f^*(\theta)\frac{\exp(-ikr)}{r}\Big)+\text{c.c.}\Big\}=\frac{\hbar k}{\mu}|f(\theta)|^2/r^2\qquad\text{（c.c.：複素共役項）}.
$$

すると $\theta$ 方向の立体角要素 $d\Omega$ に単位時間あたり出ていく粒子数は

$$
dn=j_sr^2d\Omega=\frac{\hbar k}{\mu}|f(\theta)|^2d\Omega ,
$$

> **【微分散乱断面積と散乱振幅】**
> 
> $$\sigma(\theta)=\frac1{j_i}\frac{dn}{d\Omega}=|f(\theta)|^2 .$$
>

これが微分散乱断面積 $\sigma(\theta)$ と散乱振幅 $f(\theta)$ の関係である。導出には QM の流れの密度を用いた。$f(\theta)$ は Schrödinger 方程式を解き、$r\to\infty$ とすることで得られる：

$$
\Big[-\frac{\hbar^2}{2\mu}\nabla^2+\underbrace{V(r)}_{\text{散乱ポテンシャル}}\Big]\psi=E\psi .
$$

次のことが示せる：遠方（$r\to\infty$）では、$\theta\sim0^\circ$ を除いて干渉効果は無視できる。

*証明.*

$$
\vec j=\frac{\hbar}{2i\mu}(\psi^*\nabla\psi-\psi\nabla\psi^*),\qquad \nabla=\vec e_r\frac{\partial}{\partial r}+\vec e_\theta\frac1r\frac{\partial}{\partial\theta}+\vec e_\varphi\frac{1}{r\sin\theta}\frac{\partial}{\partial\varphi} ,
$$

$\psi\sim\exp(ikz)+\dfrac{f(\theta)}{r}\exp(ikr)$ を代入する。$\psi$ は $\varphi$ によらないので $j_\varphi=0$。一方

$$
\begin{aligned} j_r&=\frac{\hbar}{2i\mu}\Big\{\Big[\exp(-ikz)+f(\theta)^*\frac1r\exp(-ikr)\Big]\times\frac{\partial}{\partial r}\Big[\exp(ikz)+f(\theta)\frac1r\exp(ikr)\Big]-\text{c.c.}\Big\},\\ j_\theta&=\frac{\hbar}{2i\mu}\Big\{\Big[\exp(-ikz)+f(\theta)^*\frac1r\exp(-ikr)\Big]\times\frac1r\frac{\partial}{\partial\theta}\Big[\exp(ikz)+f(\theta)\frac1r\exp(ikr)\Big]-\text{c.c.}\Big\}, \end{aligned}
$$

$z=r\cos\theta$。丁寧に計算すると：

$$
\begin{aligned} j_r&=\frac{\hbar k}{\mu}\Big(\cos\theta+\frac1{r^2}|f|^2\Big)+\frac{\hbar}{2\mu}\Big\{f(\theta)\big[kr(1+\cos\theta)+i\big]\frac1{r^2}\exp[ik(r-z)]+\text{c.c.}\Big\},\\ j_\theta&=-\frac{\hbar k}{\mu}\sin\theta+\frac{\hbar}{2i\mu}\Big\{(f'-ikr\sin\theta)\frac1{r^2}\exp[ik(r-z)]-\text{c.c.}\Big\}+\frac{\hbar}{2i\mu}(f'f^*-ff^{*\prime})/r^3 . \end{aligned}
$$

$r\to\infty$：$\dfrac1{r^3}$ の項は無視できる；$[kr(1+\cos\theta)+i]$ の $i$ は無視できる；$(f'-ikr\sin\theta)$ は $\theta$ があまり小さくなければ $f'$ を無視できる。したがって

$$
\begin{aligned} j_r&=\frac{\hbar k}{\mu}\Big(\cos\theta+\frac{|f|^2}{r^2}+\frac{1+\cos\theta}{2r}\big\{f\exp[ik(r-z)]+f^*\exp[-ik(r-z)]\big\}\Big),\\ j_\theta&=\frac{\hbar k}{\mu}\Big(-\sin\theta-\frac{\sin\theta}{2r}\big\{f\exp[ik(r-z)]+f^*\exp[-ik(r-z)]\big\}\Big). \end{aligned}
$$

このうち $\cos\theta$、$-\sin\theta$ は $r$ によらず、入射流密度の $\hat r$、$\hat\theta$ 方向成分を表す；$|f|^2/r^2$ は散乱粒子の流れの密度で、$\big|\frac fr\exp(ikr)\big|^2$ の絶対値の二乗にすぎない；残りは干渉項である。

干渉項には角度について急激に変化する因子 $\exp[ik(r-z)]=\exp[ikr(1-\cos\theta)]$ が含まれる。$r$ が大きいとき、$\theta$ がわずかに変化するだけで $kr(1-\cos\theta)$ は大きく変化する（$\theta\approx0^\circ$ 付近を除く）。そのため実際の観測立体角 $\Delta\Omega$ の範囲内で打ち消し合う。したがって $\theta\approx0^\circ$ 付近を除けば、入射波と散乱波の干渉は無視できる。 $\square$

### 13.2　Born 近似

#### 13.2.1　Green 関数、Lippmann–Schwinger 方程式

$V(\vec r)$ の散乱場 $\to$ Schrödinger 方程式

$$
\Big[-\frac{\hbar^2}{2\mu}\nabla^2+V(r)\Big]\psi=E\psi\ \to\ (\nabla^2+k^2)\psi=\frac{2\mu}{\hbar^2}V(\vec r)\psi(\vec r),\qquad E=\frac{\hbar^2k^2}{2\mu} .
$$

$\psi(\vec r)$ は次の境界条件を満たす。

$$
\psi(\vec r)\xrightarrow{r\to\infty}\exp(i\vec k\cdot\vec r)+f(\theta,\varphi)\frac{\exp(ikr)}{r},\qquad \vec k\ \text{は入射波} .
$$

Green 関数を次で定義する：

$$
(\nabla^2+k^2)G(\vec r,\vec r')=\delta(\vec r-\vec r') ,
$$

$$
\begin{aligned} &\int_\Omega\big[\psi(\vec r)(\nabla^2+k^2)G(\vec r,\vec r')-G(\vec r,\vec r')(\nabla^2+k^2)\psi(\vec r)\big]d^3\vec r\\ ={}&\psi(\vec r')-\int\frac{2\mu}{\hbar^2}V(\vec r)G(\vec r,\vec r')\psi(\vec r)\,d^3\vec r\\ ={}&\oint_\Sigma\big(\psi(\vec r)\nabla G(\vec r,\vec r')-G(\vec r,\vec r')\nabla\psi(\vec r)\big)\cdot d\vec\Sigma=0 , \end{aligned}
$$

したがって

$$
\psi(\vec r)=\frac{2\mu}{\hbar^2}\int d^3r'\,G(\vec r,\vec r')V(\vec r')\psi(\vec r') .
$$

解は一意ではなく、$\psi$ に $(\nabla^2+k^2)\psi^{(0)}=0$ の斉次解を加えてもよい。この不定性は入射波・外向き波の境界条件によって決まる。力の到達距離が有限の場合：$\psi_i(\vec r)\xrightarrow{r\to\infty}\exp(i\vec k\cdot\vec r)$（入射波の境界条件）はちょうど斉次解になっている。そこで

$$
\psi(\vec r)=\psi_i(\vec r)+\psi_{sc}(\vec r)=\exp(i\vec k\cdot\vec r)+\frac{2\mu}{\hbar^2}\int d^3r'\,G(\vec r,\vec r')V(\vec r')\psi(\vec r') ,
$$

とおく。外向き波の境界条件は

$$
\psi_{sc}(\vec r)=\frac{2\mu}{\hbar^2}\int d^3r'\,G(\vec r,\vec r')V(\vec r')\psi(\vec r')\xrightarrow{r\to\infty}f(\theta,\varphi)\frac{\exp(ikr)}{r} .
$$

**Green 関数を求める**：空間並進不変性より $G(\vec r,\vec r')=G(\vec r-\vec r')$。Fourier 変換すると

$$
G(\vec r-\vec r')=\int d^3q\,\exp[i\vec q\cdot(\vec r-\vec r')]\,\tilde G(\vec q) ,
$$

ここで

$$
\delta(\vec r-\vec r')=\frac1{(2\pi)^3}\int d^3q\,\exp[i\vec q\cdot(\vec r-\vec r')],\qquad \nabla^2\exp[i\vec q\cdot(\vec r-\vec r')]=-q^2\exp[i\vec q\cdot(\vec r-\vec r')] ,
$$

を $(\nabla^2+k^2)G(\vec r,\vec r')=\delta(\vec r-\vec r')$ に代入すると：

$$
\int d^3q\,(-q^2+k^2)\exp[i\vec q\cdot(\vec r-\vec r')]\tilde G(\vec q)=\frac1{(2\pi)^3}\int d^3q\,\exp[i\vec q\cdot(\vec r-\vec r')] ,
$$

$$
(-q^2+k^2)\tilde G(\vec q)=\frac1{(2\pi)^3}\ \Rightarrow\ \tilde G(\vec q)=-\frac1{(2\pi)^3}\frac1{q^2-k^2} .
$$

したがって

$$
G(\vec r-\vec r')=-\frac1{(2\pi)^3}\int d^3q\,\frac1{q^2-k^2}\exp[i\vec q\cdot(\vec r-\vec r')] ,
$$

$$
\begin{aligned} G(\vec R)&=-\frac1{(2\pi)^3}\int d^3q\,\frac{\exp[i\vec q\cdot\vec R]}{q^2-k^2}\\ &\overset{\text{球座標}}{=}-\frac1{(2\pi)^3}\int_0^\infty q^2dq\int_0^\pi\sin\theta\,d\theta\int_0^{2\pi}d\varphi\,\frac{\exp(iqR\cos\theta)}{q^2-k^2}\\ &=\frac1{(2\pi)^2}\int_0^\infty\frac{q^2}{q^2-k^2}dq\int_0^\pi\exp(iqR\cos\theta)\,d(\cos\theta)\\ &=-\frac1{(2\pi)^2iR}\int_0^\infty\frac{q}{q^2-k^2}dq\,\big[\exp(iqR)-\exp(-iqR)\big]\\ &=-\frac1{(2\pi)^2iR}\int_{-\infty}^{+\infty}\frac{q\exp(iqR)}{q^2-k^2}dq , \end{aligned}
$$

留数定理で積分を求めると：

$$
G(\vec R)=-\frac1{4\pi R}\exp(ikR),\qquad\text{すなわち}\quad G(\vec r-\vec r')=-\frac{\exp(ik|\vec r-\vec r'|)}{4\pi|\vec r-\vec r'|} .
$$

> **【Lippmann–Schwinger 方程式】**
> 
> $$\psi(\vec r)=\exp(i\vec k\cdot\vec r)-\frac{\mu}{2\pi\hbar^2}\int d^3r'\,\frac{\exp(ik|\vec r-\vec r'|)}{|\vec r-\vec r'|}V(\vec r')\psi(\vec r')$$
>
> これは積分方程式である。
>

#### 13.2.2　Born 近似

ポテンシャルを摂動とみなせば、この積分方程式は反復によって解くことができる。$\psi^{(0)}(\vec r)=\exp(i\vec k\cdot\vec r)$ を零次の解とすると：

$$
\psi(\vec r)=\exp(i\vec k\cdot\vec r)-\frac{\mu}{2\pi\hbar^2}\int d^3r'\times\frac{\exp(ik|\vec r-\vec r'|)}{|\vec r-\vec r'|}V(\vec r')\exp(i\vec k\cdot\vec r') ,
$$

これを $r\to\infty$ での外向き波の境界条件と比べれば、散乱振幅 $f$ が得られる。

$V(\vec r)$ は短距離ポテンシャルと仮定したので、積分領域は有限である。$r\to\infty$ のとき

$$
{}|\vec r-\vec r'|=(r^2-2\vec r\cdot\vec r'+r'^2)^{1/2}\approx r(1-\vec r\cdot\vec r'/r^2) .
$$

分母の $|\vec r-\vec r'|$ はゆっくり変化するので $r$ で置き換えてよい。しかし分子はそうはいかない：

$$
\exp(ik|\vec r-\vec r'|)\approx\exp\Big(ikr\Big(1-\frac{\vec r\cdot\vec r'}{r^2}\Big)\Big)\approx\exp(ikr-i\vec k_f\cdot\vec r') ,
$$

$\vec k_f=k\dfrac{\vec r}{r}$ であり、$\hbar\vec k_f$ は出ていく粒子の運動量、弾性散乱では $|\vec k_f|=k$ である。これより

$$
\psi_{sc}(\vec r)\xrightarrow{r\to\infty}-\frac{\mu\exp(ikr)}{2\pi\hbar^2r}\int d^3r'\exp[-i(\vec k_f-\vec k)\cdot\vec r']V(\vec r') ,
$$

散乱波の境界条件 $\psi_{sc}(\vec r)\xrightarrow{r\to\infty}f(\theta,\varphi)\dfrac{\exp(ikr)}{r}$ より、

> **【一次 Born 近似】**
> 
> $$f(\theta,\varphi)=f(\vec k,\vec k_f)=-\frac{\mu}{2\pi\hbar^2}\int d^3r'\exp(i\vec q\cdot\vec r')V(\vec r') ,$$
>

$\vec q=\vec k-\vec k_f$ は移行運動量であり、積分は $V(\vec r)$ の Fourier 変換である。

![図 24](/posts/quantum-mechanics-note-2/fig_24.png)

*図中の表記：弹性散射 = 弾性散乱、散射角 = 散乱角、则 = すると、与 = と、越大，转移动量 = が大きいほど移行運動量、愈大 = も大きい*

$V$ が中心力場ならば、$f$ は $\varphi$ によらない：

$$
f(\theta)=-\frac{2\mu}{\hbar^2q}\int_0^\infty r'V(r')\sin(qr')\,dr',\qquad q=2k\sin\frac\theta2
$$

（$\theta$：散乱角に関係する；$k$：入射（出射）エネルギーに関係する）。

微分散乱断面積は

$$
\sigma(\theta)=|f(\theta)|^2=\frac{4\mu^2}{\hbar^4q^2}\Big|\int_0^\infty r'V(r')\sin(qr')\,dr'\Big|^2,\qquad q^2=4k^2\sin^2\frac\theta2 .
$$

注：$q$ が大きいほど $\sigma$ は小さい。したがって高エネルギー（$k$ が大きい）の粒子では、$\sigma(\theta)$ は小角度の範囲に集中する。

**Born 近似の適用条件**：摂動を用いたので、$\psi_{sc}$ が零次の解 $\psi^{(0)}=\exp(i\vec k\cdot\vec r)$ に比べて実際に小さいこと、すなわち $|\psi_{sc}(\vec r)|\ll|\psi^{(0)}|=1$ が要求される。$V$ の影響はポテンシャルの中心で最も強いはずなので、上の条件は次と同値である。

$$
{}|\psi_{sc}(0)|\ll1,\qquad |\psi_{sc}(0)|=\frac{\mu}{2\pi\hbar^2}\Big|\int d^3r'\frac{\exp(ikr')}{r'}V(r')\exp(i\vec k\cdot\vec r')\Big| ,
$$

> **【Born 近似の適用条件】**
> 
> $$\frac{2\mu}{\hbar^2k}\Big|\int_0^\infty dr'\exp(ikr')V(r')\sin kr'\Big|\ll1 .$$
>

入射粒子のエネルギーが低いとき：$\sin kr'\approx kr'$、$\exp(ikr')\approx1$ となり、Born 近似の条件は

$$
\frac{2\mu}{\hbar^2}\Big|\int_0^\infty r'V(r')\,dr'\Big|\ll1 ;
$$

となる。$V(r)$ の到達距離が有限なら、上式は $\frac{\mu}{\hbar^2}|V_0|r_0^2\ll1$ となる。

入射粒子のエネルギーが高いときは、$r'$ とともに速く振動する：

$$
\exp(ikr')\sin kr'=\underbrace{\cos kr'\sin kr'}_{\text{速く振動し、寄与は }0}+\underbrace{i\sin^2kr'}_{\text{領域 }kr'\lesssim\pi\text{ で積分に寄与}} ,
$$

その値はおよそ $\int_0^{\pi/k}\sin^2kr'\,dr'=\dfrac1{2k}$ である。すると Born 近似の条件は

$$
\frac{2\mu}{\hbar^2k}\frac{|V_0|}{2k}\ll1\quad\text{または}\quad \frac{\mu|V_0|}{\hbar^2}r_0^2\ll k^2r_0^2 ,
$$

となり、$k^2r_0^2\gg1$ なので高エネルギー領域では成り立つ。このように Born 近似は低エネルギー・高エネルギーいずれの領域でも成り立つ。

#### 13.2.3　Coulomb 散乱の Born 近似

Coulomb ポテンシャルは長距離力なので、Coulomb ポテンシャルを湯川ポテンシャル

$$
V(r)=\frac{\kappa\exp(-\alpha r)}{r}
$$

の長距離極限（$\alpha^{-1}\to\infty$）とみなしてみる。湯川ポテンシャルに対する Born 近似の条件は

$$
\frac{2\mu}{\hbar^2}\Big|\int_0^\infty rV(r)\,dr\Big|=\frac{2\mu\kappa}{\hbar^2\alpha}\ll1 ,
$$

であり、$\alpha$ が十分大きければこの条件は成り立つ（Coulomb の場合 $\alpha\to0$ であることはひとまず置いておく）。Born 近似によれば

$$
\begin{aligned} f(\theta)&=-\frac{2\mu}{\hbar^2q}\int_0^\infty r'V(r')\sin(qr')\,dr'=-\frac{2\mu}{\hbar^2q}\int_0^\infty r'\frac{\kappa e^{-\alpha r'}}{r'}\sin(qr')\,dr'=-\frac{2\mu\kappa}{\hbar^2}\frac1{\alpha^2+q^2},\\ \sigma(\theta)&=|f(\theta)|^2=\frac{4\mu^2\kappa^2}{\hbar^4}\frac1{(\alpha^2+q^2)^2}\xrightarrow{\alpha\to0}\frac{4\mu^2\kappa^2}{\hbar^4q^4},\qquad q=2k\sin\frac\theta2 , \end{aligned}
$$

こうして古典力学の Rutherford の公式が得られる。

> **【Rutherford の公式】**
> 
> $$\sigma(\theta)=\frac{4\mu^2\kappa^2}{16\hbar^4k^4\sin^4\frac\theta2}=\frac{\kappa^2}{16E^2\sin^4\frac\theta2} .$$
>

Rutherford 散乱の特徴：(1) 小角度付近に集中する；(2) $\sigma\propto\dfrac1{E^2}$。

Born 近似の振幅（$\alpha=0$ とおく）：

$$
f_B(\theta)=-\frac{2\mu\kappa}{\hbar^2q^2}=-\frac{\mu q_1q_2}{2\hbar^2k^2\sin^2\frac\theta2} .
$$

Coulomb 散乱は厳密に解くことができる：

$$
f_c(\theta)=f_B(\theta)\,e^{-i\gamma\ln(\sin^2\frac\theta2)+2i\delta_0} ,
$$

Born 近似とは位相因子一つしか違わない。古典論と一致する理由：$\sigma(\theta)\sim E$ は $\hbar$ をあらわに含まない（Coulomb の場合に限る）。

#### 原子による電子の散乱と形状因子

電子は原子核 $+$ 核外電子からの作用を受ける。多体問題の複雑さを避けるため、電子を電荷分布で記述する：

$$
V(r)=-\frac{Ze^2}{r}+e^2\int\frac{\rho(\vec r')\,d^3r'}{|\vec r-\vec r'|} .
$$

Born 近似で扱うと

$$
f(\theta)=-\frac{\mu e^2}{2\pi\hbar^2}\int\exp(i\vec q\cdot\vec r)\Big[-\frac Zr+\int\frac{\rho(\vec r')}{|\vec r-\vec r'|}d^3r'\Big]d^3r ,
$$

ここで

$$
\int\frac{\exp(i\vec q\cdot\vec r)}{|\vec r-\vec r'|}d^3r=\frac{4\pi}{q^2}\exp(i\vec q\cdot\vec r'),\qquad \int\frac{\exp(i\vec q\cdot\vec r)}{r}d^3r=\frac{4\pi}{q^2} ,
$$

を用いると

> **【電子–原子散乱と形状因子】**
> 
> $$f(\theta)=\frac{2\mu e^2}{\hbar^2q^2}\big[Z-F(\theta)\big],\qquad F(\theta)\equiv\int\exp(i\vec q\cdot\vec r')\rho(\vec r')\,d^3r' .$$
>

$F(\theta)$ は $\rho(r)$ の Fourier 変換であり、$\rho(r)$ に対応する**形状因子**（form factor）と呼ばれ、核外電子による遮蔽効果を反映する。したがって

$$
\sigma(\theta)=|f(\theta)|^2=\frac{\mu^2e^4}{4\hbar^4k^4}\frac{|Z-F(\theta)|^2}{\sin^4\frac\theta2} .
$$

**例 25** 指数分布をとる場合　 $\rho=\rho_0\exp(-r/a)$、$\int_0^\infty\rho(r)\,4\pi r^2dr=Z$ とすると、

$$
F(\theta)=\rho_0\int\exp(i\vec q\cdot\vec r'-r'/a)\,d^3r'=\frac{Z}{(1+a^2q^2)^2}=\frac{Z}{\big(1+4a^2k^2\sin^2\frac\theta2\big)^2} .
$$

$\theta=0$ のとき $F(\theta)=Z$ で完全に遮蔽される；$\theta>0$ では $F(\theta)< Z$ で部分的に遮蔽される。小角度 $\theta\ll\dfrac1{ak}$ では $a^2q^2\ll1$ となり：

$$
F(\theta)\approx Z(1-2a^2q^2),\qquad Z-F(\theta)\approx2Za^2q^2,\qquad f(\theta)\approx\frac{4Z\mu e^2a^2}{\hbar^2} .
$$

### 13.3　同種粒子

#### 13.3.1　スピンをもたない異種粒子

$\alpha$ と $^{16}$O の散乱を重心系で考え、$D_1$、$D_2$ で検出する。$D_1$ で粒子が検出される断面積を求める。

![図 25](/posts/quantum-mechanics-note-2/fig_25.png)

*図中の表記：的散射振幅为 = の散乱振幅は、与左图相比， = 左図と比べて、与 = と、正好交换 = がちょうど入れ替わる*

左図：$D_1$：$\alpha$ の散乱振幅は $f(\theta)$ で、対応する散乱断面積は $|f(\theta)|^2$；$D_2$：O の散乱振幅は $f(\pi-\theta)$。

右図：左図と比べて $\alpha$ と O がちょうど入れ替わっている。O の $\theta$ 方向の散乱振幅は、$\alpha$ 粒子の $(\pi-\theta)$ 方向の散乱振幅 $f(\pi-\theta)$ と同じである；$D_1$：O の散乱断面積は $|f(\pi-\theta)|^2$。

したがって $\theta$ 方向で粒子（$\alpha$ または O）が検出される断面積は

$$
\sigma(\theta)=|f(\theta)|^2+|f(\pi-\theta)|^2 .
$$

解釈 1：振幅は干渉しない。解釈 2：$\alpha$ 粒子が $\theta$ に散乱されても $\pi-\theta$ に散乱されても、$D_1$ は必ず原子核を 1 個捕らえる；$f(\theta)$ はまさに $\alpha$ 粒子の散乱振幅である。

#### 13.3.2　スピンをもたない同種粒子の衝突

（スピン 0、実際には Boson）$\alpha$ と $\alpha$：$D_1$ で一つ検出されたとき（$D_2$ でも一つ検出される）、それが 2 個の $\alpha$ 粒子のどちらなのか判別できない $\Downarrow$ 2 通りの場合がともに散乱振幅に寄与し、振幅は

$$
f^s(\theta)=f(\theta)+f(\pi-\theta)
$$

となる（二つの項がそれぞれ一つの場合に対応する）。このとき外向きの波動関数は交換について対称である；$f^s$ は、$\alpha$ と $\alpha$ の衝突を区別できない粒子どうしの衝突とみなした結果であるべきである。

$$
\sigma(\theta)=|f(\theta)+f(\pi-\theta)|^2=|f(\theta)|^2+|f(\pi-\theta)|^2+2\,\mathrm{Re}\big[f^*(\theta)f(\pi-\theta)\big] .
$$

重心系では交換対称性のため、入射波は $\psi_i=\exp(ikz)+\exp(-ikz)$ となる。Schrödinger 方程式

$$
H\psi(\vec r)=\Big[-\frac{\hbar^2}{2\mu}\nabla^2+V(\vec r)\Big]\psi(\vec r)=E\psi(\vec r) ,
$$

$$
\psi(\vec r)\to\psi_i+\psi_{sc},\qquad \psi_{sc}\xrightarrow{r\to\infty}\big[f(\theta)+f(\pi-\theta)\big]\frac{\exp(ikr)}{r} .
$$

#### 13.3.3　スピン 1/2 の同種粒子の衝突

$e^-$ と $e^-$：Fermion の同種粒子状態であり、$\psi$ は交換について反対称である。全スピン：

$$
\begin{aligned} S=0\ \text{一重項}:&\quad \text{スピン部分のみ見ると反対称 }\to\text{ 空間波動関数は対称},\quad f^s=f(\theta)+f(\pi-\theta);\\ S=1\ \text{三重項}:&\quad \text{スピン部分のみ見ると対称 }\to\text{ 空間波動関数は反対称},\quad f^a=f(\theta)-f(\pi-\theta). \end{aligned}
$$

偏極していない電子の散乱：$\frac14$ が一重項、$\frac34$ が三重項にあるので、

$$
\begin{aligned} \sigma(\theta)&=\frac14\sigma_s(\theta)+\frac34\sigma_a(\theta)=\frac14|f(\theta)+f(\pi-\theta)|^2+\frac34|f(\theta)-f(\pi-\theta)|^2\\ &=|f(\theta)|^2+|f(\pi-\theta)|^2-\frac12\big[f^*(\theta)f(\pi-\theta)+f(\theta)f^*(\pi-\theta)\big] . \end{aligned}
$$

偏極した電子の、偏極した標的電子による散乱：

![図 26](/posts/quantum-mechanics-note-2/fig_26.png)

入射電子 (1)；標的電子 (2)；$D_1$；$D_2$；$\sigma(\theta)$。

$\uparrow$；$\uparrow$；$\uparrow$；$\uparrow$；$|f(\theta)-f(\pi-\theta)|^2$。

$\downarrow$；$\downarrow$；$\downarrow$；$\downarrow$；$|f(\theta)-f(\pi-\theta)|^2$。

$\uparrow$；$\downarrow$；$\uparrow$；$\downarrow$；$|f(\theta)|^2$必ず 1 が $D_1$ に到達し、散乱角は $\theta$。

$\downarrow$；$\uparrow$；$|f(\pi-\theta)|^2$。

$\downarrow$；$\uparrow$；$\uparrow$；$\downarrow$；$|f(\pi-\theta)|^2$必ず 1 が $D_2$ に到達し、散乱角は $\pi-\theta$。

$\downarrow$；$\uparrow$；$|f(\theta)|^2$。

最初の二行：この場合はスピンを観測しても判別できないので、交換対称性を考慮する必要がある。後の四行：この場合は散乱後の粒子のスピン状態を観測しており、「軌跡」が確定できるなら交換対称性を考慮する必要はない。

この結論を用いて偏極していない電子の散乱を求め直しても、結果は一致する（上記の $(\uparrow\uparrow)(\uparrow\downarrow)(\downarrow\downarrow)(\downarrow\uparrow)$ の確率はいずれも $1/4$）：

$$
\begin{aligned} \sigma(\theta)=\frac14\Big\{&|f(\theta)-f(\pi-\theta)|^2+|f(\theta)-f(\pi-\theta)|^2\\ &+\underbrace{|f(\theta)|^2+|f(\pi-\theta)|^2}+|f(\pi-\theta)|^2+|f(\theta)|^2\Big\} , \end{aligned}
$$

$\uparrow$ が $\theta$ に散乱されても $\pi-\theta$ に散乱されても、角度 $\theta$ にある $D_1$ は必ず粒子を一つ受け取る。

**低エネルギー np（中性子–陽子）散乱、s 波のみ考える**。np 相互作用：$V=V_0(r)+V_\sigma(r)\,\vec s_n\cdot\vec s_p$。 n は $|\uparrow\rangle$ 状態、p は $|\downarrow\rangle$ 状態にあるとする：

$$
\psi_i=\begin{pmatrix}1\\0\end{pmatrix}_n\begin{pmatrix}0\\1\end{pmatrix}_p\exp(ikz) .
$$

始状態は $S_z=S_z^{(n)}+S_z^{(p)}$ の固有状態にすぎず、$S^2$ の固有状態ではない。$(S^2,S_z)$ の同時固有状態で展開すると $\psi_i=\frac1{\sqrt2}(\chi_{00}+\chi_{10})\exp(ikz)$、

$$
\begin{aligned} \chi_{00}&=\frac1{\sqrt2}\Big[\begin{pmatrix}1\\0\end{pmatrix}_n\begin{pmatrix}0\\1\end{pmatrix}_p-\begin{pmatrix}0\\1\end{pmatrix}_n\begin{pmatrix}1\\0\end{pmatrix}_p\Big], && S=0,\ S_z=0;\\ \chi_{10}&=\frac1{\sqrt2}\Big[\begin{pmatrix}1\\0\end{pmatrix}_n\begin{pmatrix}0\\1\end{pmatrix}_p+\begin{pmatrix}0\\1\end{pmatrix}_n\begin{pmatrix}1\\0\end{pmatrix}_p\Big], && S=1,\ S_z=0 \end{aligned}
$$

（同時固有状態）。$S^2$ は保存するので、$S=0$ と $S=1$ の成分はそれぞれ別々に散乱される：

$$
\chi_{00}\exp(ikz)\to f_1\chi_{00}\frac{\exp(ikr)}{r},\qquad \chi_{10}\exp(ikz)\to f_3\chi_{10}\frac{\exp(ikr)}{r} ,
$$

$f_1$、$f_3$ はそれぞれスピン一重項とスピン三重項の s 波散乱振幅である。散乱波は

$$
\psi_{sc}\xrightarrow{r\to\infty}\frac1{\sqrt2}(f_1\chi_{00}+f_3\chi_{10})\frac{\exp(ikr)}{r} ,
$$

となるので、$\sigma=\frac12\big(|f_1|^2+|f_3|^2\big)$。

### 13.4　部分波展開法

#### 13.4.1　保存量の解析

スピンをもたない粒子の中心力場による散乱では、$l$ が保存する。$\psi_i=\exp(ikz)$ は $l_z$ の固有状態であるが $l^2$ の固有状態ではなく、$l^2$ の固有状態の重ね合わせである：

$$
\begin{aligned} \exp(ikz)=\exp(ikr\cos\theta)&=\sum_{l=0}^\infty(2l+1)i^l\,j_l(kr)P_l(\cos\theta)\\ &=\sum_{l=0}^\infty\sqrt{4\pi(2l+1)}\,i^l\,j_l(kr)Y_l^0(\theta)\\ &\xrightarrow{r\to\infty}\sum_{l=0}^\infty\sqrt{4\pi(2l+1)}\,i^l\frac{1}{2ikr}\Big\{e^{i(kr-\frac{l\pi}{2})}-e^{-i(kr-\frac{l\pi}{2})}\Big\}Y_l^0(\theta) . \end{aligned}
$$

運動量固有状態を、エネルギーと角運動量 $(H,l^2,l_z)$ の同時固有状態で展開する。$e^{ikz}$ はすでに $H$、$l_z$ の固有状態なので、展開では $l^2$ の固有状態についての和をとるだけでよい。

#### 13.4.2　部分波の散乱振幅と位相のずれ

中心力場 $V(r)$ のもとで、波動関数は次のように表せる。

$$
\psi=\sum_{l=0}^\infty R_l(kr)Y_l^0(\theta) ,\qquad V(r)=0\ \text{のとき}\ R_l(kr)\propto j_l(kr) .
$$

Schrödinger 方程式 $\Big[-\dfrac{\hbar^2}{2\mu}\nabla^2+V(r)\Big]\psi=E\psi$ に代入すると、動径方程式は

$$
\Big[\frac1{r^2}\frac{d}{dr}r^2\frac{d}{dr}+k^2-\frac{l(l+1)}{r^2}-U(r)\Big]R_l=0,\qquad U(r)=\frac{2\mu V(r)}{\hbar^2} .
$$

異なる $l$ の部分波はすでに $\sum_{l=0}^\infty R_l(kr)Y_l^0(\theta)$ のように分離されており、それぞれが一定の動径方程式と境界条件を満たす。

$$
\psi\ \text{の境界条件}:\quad e^{ikz}\xrightarrow{\text{sc}}e^{ikz}+\psi_{sc},\qquad \psi_{sc}\xrightarrow{r\to\infty}f(\theta)\frac{e^{ikr}}{r}
$$

$\Downarrow$ Q：これを部分波展開法の境界条件にどう書き直すか？

$$
f(\theta)=\sum_lf_l(\theta)\quad(f_l(\theta)\ \text{は } l \text{ 部分波の散乱による}),
$$

$$
\sqrt{4\pi(2l+1)}\,i^lj_l(kr)Y_l^0(\theta)\xrightarrow{\text{sc}}\underbrace{f_l(\theta)\frac{e^{ikr}}{r}}_{\text{散乱波の } l \text{ 部分波}} ,
$$

入射波の $l$ 部分波は、散乱されると外向き波を生じなければならない。

> **【球 Bessel 関数の漸近的振る舞い】**
> 
> $$j_l(kr)\to\frac1{kr}\sin\Big(kr-\frac{l\pi}{2}\Big),\qquad n_l(kr)\to-\frac1{kr}\cos\Big(kr-\frac{l\pi}{2}\Big),$$
> 
> $$h_l=j_l+in_l\to\frac1{ikr}\exp\Big(i\Big(kr-\frac{l\pi}{2}\Big)\Big) .$$
>

中心力場のもとでの動径関数は

$$
\begin{aligned} R_l(kr)&\to\sqrt{4\pi(2l+1)}\,i^l\Big[\underbrace{j_l(kr)}_{\text{入射波}}+\underbrace{\frac{a_l}{2}h_l(kr)}_{\text{散乱外向き波}}\Big]\\ &\xrightarrow{r\to\infty}\sqrt{4\pi(2l+1)}\,i^l\,\frac{(1+a_l)\exp[i(kr-\frac{l\pi}{2})]-\exp[-i(kr-\frac{l\pi}{2})]}{2ikr} , \end{aligned}
$$

$a_l$ は未定で、ポテンシャルの影響を反映する。弾性散乱では各部分波の振幅は変わらず位相だけが変化する、すなわち $|1+a_l|=1$ なので、

![図 27](/posts/quantum-mechanics-note-2/fig_27.png)

> **【位相のずれ】**
> 
> $$1+a_l=e^{2i\delta_l},\quad \delta_l\in\mathbb R;\qquad a_l=e^{2i\delta_l}-1=2i\exp(i\delta_l)\sin\delta_l ,$$
>
> $\delta_l$ を $l$ 部分波の**位相のずれ**（phase shift）と呼ぶ。したがって
> 
> $$R_l(kr)\to\sqrt{4\pi(2l+1)}\,i^l\exp(i\delta_l)\frac1{kr}\sin\Big(kr-\frac{l\pi}{2}+\delta_l\Big) .$$
>

$l$ 部分波の散乱波は

$$
\begin{aligned} &\sqrt{4\pi(2l+1)}\,i^l\frac{a_l}{2}h_l(kr)Y_l^0(\theta)\\ \xrightarrow{r\to\infty}{}&\sqrt{4\pi(2l+1)}\,i^l\frac{a_l}{2ikr}\exp\Big[i\Big(kr-\frac{l\pi}{2}\Big)\Big]Y_l^0(\theta)\\ ={}&\sqrt{4\pi(2l+1)}\,\frac{\exp(i\delta_l)}{kr}\sin\delta_l\exp(ikr)Y_l^0(\theta)\\ ={}&\frac{2l+1}{k}\exp(i\delta_l)\sin\delta_l\,P_l(\cos\theta)\frac{\exp(ikr)}{r} , \end{aligned}
$$

$f_l(\theta)\dfrac{e^{ikr}}{r}$ と比較すると：

$$
f_l(\theta)=\frac{2l+1}{k}\exp(i\delta_l)\sin\delta_l\,P_l(\cos\theta) .
$$

これより散乱振幅は

> **【部分波展開法：散乱振幅と断面積】**
> 
> $$\begin{aligned} f(\theta)&=\sum_{l=0}^\infty f_l(\theta)=\frac1k\sum_{l=0}^\infty(2l+1)\exp(i\delta_l)\sin\delta_l\,P_l(\cos\theta)\\ &=\frac1{2ik}\sum_{l=0}^\infty(2l+1)\big[\exp(2i\delta_l)-1\big]P_l(\cos\theta),\\ \sigma(\theta)&=|f(\theta)|^2=\frac1{k^2}\Big|\sum_{l=0}^\infty(2l+1)\exp(i\delta_l)\sin\delta_l\,P_l(\cos\theta)\Big|^2\\ &=\frac{4\pi}{k^2}\Big|\sum_{l=0}^\infty\sqrt{2l+1}\exp(i\delta_l)\sin\delta_l\,Y_l^0(\theta)\Big|^2 . \end{aligned}$$
>
> 球面調和関数の正規直交性を用いると、全断面積が求まる。
> 
> $$\sigma_t=\int|f(\theta)|^2d\Omega=\frac{4\pi}{k^2}\sum_{l=0}^\infty(2l+1)\sin^2\delta_l .$$
>

したがって断面積の計算は、各部分波の位相のずれ $\delta_l$ を求めることに帰着する。これは $r$ が有限の領域での方程式の厳密解によって決まる。

## 参考文献

1.  曾谨言. *量子力学教程*. 北京：科学出版社. 

2.  David J. Griffiths and Darrell F. Schroeter. *Introduction to Quantum Mechanics*, 3rd ed. Cambridge University Press, 2018. 

3.  J. J. Sakurai and Jim Napolitano. *Modern Quantum Mechanics*, 2nd ed. Addison-Wesley, 2011. 

4.  曾谨言. *量子力学（卷 I）*. 北京：科学出版社.
