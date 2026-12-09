---
title: "😢高等量子力学ノート(1)｜相対論的量子力学"
date: 2021-12-30T10:24:30+08:00
draft: false
math: true
tags: ["Quantum Mechanics", "Advanced Quantum Mechanics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

冷却原子の試験が終わったので、高等量子力学の復習（予習）を始める～

<!--more-->

第一歩として、まず K-G 方程式と Dirac 方程式をマスターしよう～

今回のノートの主な内容：

+ Klein-Gordon 方程式の導入とその問題点

+ Dirac 方程式の導入、対称性、およびその内部自由度

+ Dirac 方程式の共変性と Dirac スピノルの Lorentz 変換

+ Dirac 方程式の非相対論的極限、中心力場の問題と微細構造の導出

もうすぐ 2022 年なので、一足早くみなさんに 2023 年おめでとうと言っておこう～

**手書き原稿（PDF）：**[aqm_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/aqm_01/aqm_01_handwritten.pdf)

**LaTeX 組版版（PDF）：**[aqm_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/aqm_01/aqm_01_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/451532972>

---

## 1　相対論的量子力学

**自然単位系**（natural units）：$\hbar=c=1$。

## 相対論的な運動方程式：Klein–Gordon 方程式

$$
E=\frac{\vec{p}^{\,2}}{2m}\ \Longrightarrow\ E^2=\vec{p}^{\,2}+m^2 .
$$

量子化：$\hat E=i\partial_t$、$\hat{\vec{p}}=-i\nabla$。これより

$$
-\partial_t^2\varphi(x)=(-\nabla^2+m^2)\varphi(x).
$$

共変形式は

$$
(\partial_\mu\partial^\mu+m^2)\varphi(x)=0,\qquad (\Box^2+m^2)\varphi=0\quad\text{（K-G Eqn.）}
$$

ここで

$$
\partial_\mu\equiv\frac{\partial}{\partial x^\mu}=(\partial_t,-\nabla),\qquad \partial^\mu\equiv\frac{\partial}{\partial x_\mu}=(\partial_t,\nabla),
$$

$$
g_{\mu\nu}=g^{\mu\nu}=\mathrm{diag}(1,-1,-1,-1),\qquad \partial^\mu\partial_\mu=\partial_t^2-\nabla^2 .
$$

## K-G 方程式の確率が正定値でないという困難

$$
\begin{cases} \varphi^*(\partial_\mu\partial^\mu+m^2)\varphi=0\\ \big[(\partial_\mu\partial^\mu+m^2)\varphi^*\big]\varphi=0 \end{cases}
$$

$\Rightarrow$ 引き算すると

$$
\varphi^*(\partial_\mu\partial^\mu\varphi)-(\partial_\mu\partial^\mu\varphi^*)\varphi =\partial_\mu\big[\varphi^*\partial^\mu\varphi-\varphi\,\partial^\mu\varphi^*\big]=0 .
$$

$$
\begin{cases} \partial_\mu j^\mu=0, & j^\mu=\dfrac{i}{2m}(\varphi^*\partial^\mu\varphi-\varphi\,\partial^\mu\varphi^*)\\[6pt] \partial^\mu j_\mu=0, & j_\mu=\dfrac{i}{2m}(\varphi^*\partial_\mu\varphi-\varphi\,\partial_\mu\varphi^*) \end{cases} \ \Longleftrightarrow\ \partial_tj_0+\partial_ij_i=\partial_tj_0+\nabla\cdot\vec{j}=0 .
$$

$$
\rho=j_0=\frac{i}{2m}(\varphi^*\partial_t\varphi-\varphi\,\partial_t\varphi^*),\qquad \vec{j}=-\frac{i}{2m}(\varphi^*\nabla\varphi-\varphi\nabla\varphi^*).
$$

非相対論的な場合には $\rho=\varphi^*\varphi$ となり、正定値である。

K-G 方程式は 2 階なので、$\varphi$ と $\partial_t\varphi$ は独立な初期条件であり、$\rho(0)<0$ とすることもできる（正定値でない）。

## K-G 方程式の負エネルギーの困難

$$
(\partial_\mu\partial^\mu+m^2)\varphi(x)=0
$$

自由空間の平面波解 $\varphi(x)=e^{-ip^\mu x_\mu}=e^{-i(Et-\vec{p}\cdot\vec{x})}$、ここで $E^2=\vec{p}^{\,2}+m^2$。したがって負エネルギー $E=\pm\sqrt{\vec{p}^{\,2}+m^2}$ もありうる。

## 2　Dirac 方程式

1 階の方程式が欲しい。そうすれば負の確率の問題はなくなる：

$$
E=\vec{\alpha}\cdot\vec{p}+\beta m .
$$

$E^2=\vec{p}^{\,2}+m^2$ を満たすためには、$\beta$ と $\vec{\alpha}$ は行列でなければならない。量子化すると：

$$
(i\partial_t+i\vec{\alpha}\cdot\nabla-\beta m)\psi=0 .
$$

$\alpha,\beta$ は行列 $\Rightarrow$ $\psi$ も列行列であり、**スピノル波動関数**（spinor wave function）である。左から $\beta$ を掛けると：

$$
(i\beta\partial_t+i\beta\vec{\alpha}\cdot\nabla-\beta^2m)\psi=0 .
$$

**$\gamma$ 行列**（gamma matrices）：$\gamma_\mu=(\gamma_0,\vec{\gamma})=(\beta,\beta\vec{\alpha})$、さらに $\gamma_0^2=1$ とおくと、Dirac 方程式になる。

> **【Dirac 方程式】**
> 
> $$(i\gamma_\mu\partial^\mu-m)\psi=0$$
>

## $\gamma$ 行列の性質 ①：$\{\gamma_\mu,\gamma_\nu\}=2g_{\mu\nu}\,(\otimes I)$

K-G 方程式、すなわち相対論的分散関係を保証する。

$(i\gamma_\mu\partial^\mu+m)$ を Dirac 方程式に作用させると：

$$
(i\gamma_\mu\partial^\mu+m)(i\gamma_\nu\partial^\nu-m)\psi=0 \ \Rightarrow\ (\gamma_\mu\gamma_\nu\partial^\mu\partial^\nu+m^2)\psi=0
$$

（$\gamma$ 行列は時空座標に依存しない）

$$
\Big(\frac12\{\gamma_\mu,\gamma_\nu\}\partial^\mu\partial^\nu+m^2\Big)\psi=0 .
$$

K-G 方程式 $(\partial_\mu\partial^\mu+m^2)\psi=0$ と比べると $\Rightarrow$ $\{\gamma_\mu,\gamma_\nu\}=2g_{\mu\nu}$。

$\psi$ はあくまで 4 成分をもつスピノル波動関数であり、これは $\psi$ の各成分がいずれも K-G 方程式を満たすことを意味する。対応する負の確率・負エネルギーの成分も存在するので、**Dirac 方程式にもやはり負エネルギーの困難がある**。

このとき $\{\gamma_0,\gamma_0\}=2\gamma_0^2=2g_{00}=2$ であり、$\gamma_0^2=1$ の前提が満たされる。

## $\gamma$ 行列の性質 ②：$\gamma_\mu^\dagger=\gamma_0\gamma_\mu\gamma_0$

$\hat H$ のエルミート性を保証する。

$\hat H$ がエルミート演算子であることを保証するために （分散関係 $E=\vec{\alpha}\cdot\vec{p}+\beta m$ を思い出そう）：

$$
\hat H=\vec{\alpha}\cdot\vec{p}+\beta m=\gamma_0\vec{\gamma}\cdot\vec{p}+\gamma_0m, \qquad \text{}\gamma_0\vec{\gamma}=\gamma_0\beta\vec{\alpha}=\vec{\alpha},\ \ \gamma_0=\beta\text{}
$$

すると

$$
\hat H^\dagger=\vec{\gamma}^\dagger\gamma_0^\dagger\cdot\vec{p}+\gamma_0^\dagger m=\hat H
$$

（各成分は行列；$\vec{p}$ の各成分はスカラーとみなす）、これより

$$
\gamma_0^\dagger=\gamma_0,\qquad \vec{\gamma}^\dagger\gamma_0^\dagger=\gamma_0\vec{\gamma}\ \Longleftrightarrow\ \gamma_0\vec{\gamma}^\dagger\gamma_0=\vec{\gamma},
$$

あるいは $\gamma_0\gamma_\mu\gamma_0=\gamma_\mu^\dagger$ と書ける。

> **【まとめ】**
>
> $\gamma_\mu=(\gamma_0,\vec{\gamma})$、各成分は内部（Dirac）空間の行列であり、次を満たす：
> 
> $$\{\gamma_\mu,\gamma_\nu\}=2g_{\mu\nu},\qquad \gamma_\mu^\dagger=\gamma_0\gamma_\mu\gamma_0 .$$
>

$\Downarrow$

$$
\gamma_0^2=1,\qquad \gamma_1^2=\gamma_2^2=\gamma_3^2=-1,\qquad \gamma^\mu\gamma_\mu=\gamma_0^2-\vec{\gamma}^{\,2}=4 .
$$

コツ：交換関係を使って $\gamma^\mu\gamma_\mu$ を得る。

$$
\begin{aligned} \gamma^\mu\gamma^\nu\gamma_\mu&=(2g^{\mu\nu}-\gamma^\nu\gamma^\mu)\gamma_\mu=-2\gamma^\nu,\\ \gamma^\mu\gamma^\nu\gamma^\rho\gamma_\mu&=(2g^{\mu\nu}-\gamma^\nu\gamma^\mu)\gamma^\rho\gamma_\mu =2\gamma^\rho\gamma^\nu-\gamma^\nu(2g^{\mu\rho}-\gamma^\rho\gamma^\mu)\gamma_\mu\\ &=2\gamma^\rho\gamma^\nu-2\gamma^\nu\gamma^\rho+4\gamma^\nu\gamma^\rho=2\{\gamma^\rho,\gamma^\nu\}=4g^{\rho\nu},\\ \gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma_\mu&=-2\gamma^\sigma\gamma^\rho\gamma^\nu,\qquad\cdots \end{aligned}
$$

## いくつかの表示における $\gamma$ 行列の具体形

以上では $\gamma$ 行列の代数的性質を議論した。ここで $\gamma$ 行列は**カイラル表示**（chiral representation）で次のように書ける （4 次は $4\times4$ に対応し、より低次では Pauli 行列が対応しうる）：

$$
\gamma_0=\begin{pmatrix}0&-I\\-I&0\end{pmatrix},\qquad \vec{\gamma}=\begin{pmatrix}0&\vec{\sigma}\\-\vec{\sigma}&0\end{pmatrix},\qquad \gamma_0\vec{\gamma}=\begin{pmatrix}\vec{\sigma}&0\\0&-\vec{\sigma}\end{pmatrix}.
$$

このとき $\psi$ は 1 つの 4 次元スピノルに対応する。

## 3　Dirac 方程式の確率の正定値性

$\overleftarrow{\partial}{}^\mu$ は左向きに作用することを表す。

$$
(i\gamma_\mu\partial^\mu-m)\psi=0\quad\xrightarrow{\ \text{h.c.}\ }\quad \psi^\dagger(-i\gamma_0\gamma_\mu\gamma_0\overleftarrow{\partial}{}^\mu-m)=0
$$

あるいは $(\partial^\mu\psi^\dagger)(-i\gamma_0\gamma_\mu\gamma_0)-\psi^\dagger m=0$。

$\bar\psi=\psi^\dagger\gamma_0$ とおくと

$$
\bar\psi(i\gamma_\mu\overleftarrow{\partial}{}^\mu\gamma^0+m\gamma^0)=0
$$

ここでの入れ替え（$\overleftarrow{\partial}{}^\mu$ と $\gamma^0$）は自然である：行列は Dirac 空間に作用し、$\overleftarrow{\partial}{}^\mu$ は各スピノル成分に作用する。 右から $\gamma^0$ を掛ける $\Rightarrow$ $\bar\psi(i\gamma_\mu\overleftarrow{\partial}{}^\mu+m)=0$、これは $(i\gamma_\mu\partial^\mu-m)\psi=0$ の共役に似ている。よって

$$
\begin{cases} \bar\psi(i\gamma_\mu\overleftarrow{\partial}{}^\mu+m)\psi=0\\ \bar\psi(i\gamma_\mu\partial^\mu-m)\psi=0 \end{cases} \ \Rightarrow\ (\partial^\mu\bar\psi)\gamma_\mu\psi+\bar\psi\gamma_\mu(\partial^\mu\psi)=0 \ \Rightarrow\ \partial^\mu(\bar\psi\gamma_\mu\psi)=0 .
$$

Dirac 方程式から導かれる確率流の保存である。したがって

> **【Dirac 確率流】**
> 
> $$j_\mu=\bar\psi\gamma_\mu\psi\ \Rightarrow\ \partial^\mu j_\mu=0=\partial_t\rho+\nabla\cdot\vec{j},$$
> 
> $$\rho=j_0=\bar\psi\gamma_0\psi=\psi^\dagger\gamma_0\gamma_0\psi=\psi^\dagger\psi\ge0\ \ \text{（正定値！）},\qquad \vec{j}=\bar\psi\vec{\gamma}\psi .$$
>

## 4　Dirac 方程式のスピン構造

$$
\hat H=\vec{\alpha}\cdot\vec{p}+\beta m=\gamma_0\vec{\gamma}\cdot\vec{p}+\gamma_0m .
$$

**軌道角運動量**（orbital angular momentum） $\hat{\vec{L}}=\hat{\vec{x}}\times\hat{\vec{p}}$：

$$
[\hat{\vec{L}},\hat H]=[\hat{\vec{x}}\times\hat{\vec{p}},\ \gamma_0\vec{\gamma}\cdot\vec{p}+\gamma_0m]=\gamma_0\gamma_j[\hat{\vec{L}},p_j],
$$

（$\gamma_0m$ の項は $\hat{\vec{L}}$ と交換するので消す。）

$$
[L_i,p_j]=[\varepsilon_{ilm}x_lp_m,\ p_j]=\varepsilon_{ilm}[x_l,p_j]p_m=i\varepsilon_{ijm}p_m .
$$

したがって $[\vec{L},H]=i\gamma_0\vec{\gamma}\times\vec{p}$ であり、軌道角運動量は保存しない。

カイラル表示（chiral representation）を用いると、$\vec{\Sigma}=\begin{pmatrix}\vec{\sigma}&\\&\vec{\sigma}\end{pmatrix}=\vec{\sigma}\otimes I$、よって $[\vec{\Sigma},H]=-2i\gamma_0\vec{\gamma}\times\vec{p}$、したがって

> **【全角運動量の保存】**
> 
> $$\Big[\vec{L}+\frac{\vec{\Sigma}}{2},\ \hat H\Big]=0,\qquad \vec{s}=\frac{\vec{\Sigma}}{2}\ \text{はスピン角運動量}$$
>

$\Rightarrow$ Dirac 方程式の内部空間はまさにスピン空間である。Dirac 方程式は自動的にスピン構造を含んでいる。

## 5　質量ゼロのフェルミオン：2 成分定理

$$
m=0\ \Rightarrow\ \gamma^\mu\partial_\mu\psi=0\ \Rightarrow\ \gamma_0\gamma^\mu\partial_\mu\psi=0\ \Rightarrow\ \partial_t\psi+\vec{\alpha}\cdot\nabla\psi=0 .
$$

$\alpha_i$ 行列は 3 つしか現れない。カイラル表示では $\gamma_0\vec{\gamma}=\begin{pmatrix}\vec{\sigma}&0\\0&-\vec{\sigma}\end{pmatrix}$、 $m=0$ に対応して上の 2 成分と下の 2 成分が分離する(?)

$\alpha$ の**代数構造**（algebraic structure）を見ると：

$$
\begin{aligned} &\{\gamma^i,\gamma^j\}=2g^{ij}=-2\delta^{ij} \ \Rightarrow\ \gamma^0\gamma^i\gamma^j\gamma^0+\gamma^0\gamma^j\gamma^i\gamma^0=-2\delta^{ij}\\ &\xrightarrow{\ \{\gamma^i,\gamma^0\}=0\ }\ (\gamma^0\gamma^i)(\gamma^0\gamma^j)+(\gamma^0\gamma^j)(\gamma^0\gamma^i)=2\delta^{ij} \ \Rightarrow\ \alpha^i\alpha^j+\alpha^j\alpha^i=2\delta^{ij}. \end{aligned}
$$

$\vec{\sigma}$ と同じである。このとき 2 成分の表現だけで記述できる $\Rightarrow$ 2 成分波動関数：

$$
\text{}(\partial_t+\vec{\sigma}\cdot\nabla)\psi=0,\qquad \hat H=\gamma_0\vec{\gamma}\cdot\vec{p}\text{}
$$

保存量：

1.  $[\vec{p},\hat H]=0$、運動量保存；

2.  **ヘリシティ演算子**（helicity） $\dfrac{\vec{\sigma}\cdot\vec{p}}{|\vec{p}|}$、スピンの運動量方向への射影：

$$
\Big[\frac{\vec{\sigma}\cdot\vec{p}}{|\vec{p}|},\hat H\Big]=0,\qquad \Big(\frac{\vec{\sigma}\cdot\vec{p}}{|\vec{p}|}\Big)^2=1\ \Rightarrow\ \text{固有値は}\ \pm1\ \Rightarrow\ \text{右巻き／左巻きフェルミオン}.
$$

カイラル表示の 2 成分のみに対応する $\Rightarrow$ $\frac12\vec{\sigma}$ がまさにスピンである。

3.  $[\hat P,\hat H]\neq0$、パリティは保存しない。

## 6　Dirac 方程式の共変性

2 つの空間：時空 & 内部空間 （Lorentz 変換は内部空間には関わらないように見える）

- $\partial_\mu$ は時空における Lorentz ベクトル；

- $\psi(x)$ は内部空間におけるスピノルで、時空の関数；

- $\gamma$ は内部空間の行列で、時空に依存しない。変化するのだろうか？

Lorentz 変換：$x_\mu\to x_\mu'=\Lambda_\mu{}^\nu x_\nu$、$\gamma$ は不変。 **$\partial_\mu$ と $\psi(x)$ がどう変換すれば Dirac 方程式は共変になるのか？**

1.

$$
\displaystyle\partial_\mu=\frac{\partial}{\partial x^\mu},\qquad
\partial_\nu'=\frac{\partial}{\partial x'^\nu}=\frac{\partial x^\mu}{\partial x'^\nu}\frac{\partial}{\partial x^\mu}=(\Lambda^{-1})^\mu{}_\nu\,\partial_\mu
$$

。 Lorentz 変換だけから導ける。時空成分にしか関わらないからである。

2.  $\psi(x)\to\psi'(x')=S\psi(x)$ とおく。$S(\Lambda)$ は時空の Lorentz 変換 $\Lambda$ に付随する内部空間の変換である。

上の変換を施した後の Dirac 方程式は

$$
\big(i\gamma^\mu(\Lambda^{-1})^\nu{}_\mu\partial_\nu-m\big)\big(S(\Lambda)\psi\big)=0 \ \xrightarrow{\ S^{-1}\ }\ \big(iS^{-1}\gamma^\mu S(\Lambda^{-1})^\nu{}_\mu\partial_\nu-m\big)\psi=0,
$$

（$S$ は $\Lambda$、$\partial_\nu$ のいずれとも交換する）。Dirac 方程式 $(i\gamma^\nu\partial_\nu-m)\psi=0$ と比べると、共変性を保証するには $S^{-1}\gamma^\mu S(\Lambda^{-1})^\nu{}_\mu=\gamma^\nu$ でなければならない。

> **【変換 $S$ に対する拘束条件】**
> 
> $$S\gamma^\nu S^{-1}=\gamma^\mu(\Lambda^{-1})^\nu{}_\mu$$
>

## 連続 Lorentz 変換 $\to$ $S(\Lambda)$ の生成子を議論する

**無限小 Lorentz 変換**（infinitesimal Lorentz transformation）：

$$
x'^\mu=\Lambda^\mu{}_\nu x^\nu,\qquad \Lambda^\mu{}_\nu=\delta^\mu{}_\nu+\omega^\mu{}_\nu,
$$

$$
\Lambda^T\Lambda=1\ \Rightarrow\ \Lambda_\mu{}^\nu\Lambda^\mu{}_\sigma=\delta^\nu{}_\sigma\ \Rightarrow\ \omega^\mu{}_\nu=-\omega_\nu{}^\mu ,
$$

$\omega$ は完全反対称行列であり、$(\Lambda^{-1})^\mu{}_\nu=\delta^\mu{}_\nu-\omega^\mu{}_\nu$。 （独立成分は 6 個：空間回転の 3 成分と Boost の 3 成分に対応する。）

この $\Lambda$ に対応する $S(\Lambda)$ の変換は

$$
S=I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu},\qquad S^{-1}=I+\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}.
$$

$\sigma_{\mu\nu}$ は Lorentz テンソルであり、各成分は Dirac 空間の $4\times4$ 行列である。$S\gamma^\nu S^{-1}=\gamma^\mu(\Lambda^{-1})^\nu{}_\mu$ から $\sigma_{\mu\nu}$ の具体形が決まる。

## 7　Lorentz テンソル $\sigma_{\mu\nu}$ の具体形

$$
S\gamma^\nu S^{-1}=\gamma^\mu(\Lambda^{-1})^\nu{}_\mu,\qquad S=I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu},\quad S^{-1}=I+\frac i4\sigma_{\mu\nu}\omega^{\mu\nu},\quad (\Lambda^{-1})^\mu{}_\nu=\delta^\mu{}_\nu-\omega^\mu{}_\nu
$$

$$
\Rightarrow\ \Big(I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}\Big)\gamma^\rho\Big(I+\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}\Big)=\gamma^\nu(\delta^\rho{}_\nu-\omega^\rho{}_\nu)
$$

$\omega$ の 1 次の項だけを残すと：

$$
\gamma^\rho+\frac i4(\gamma^\rho\sigma_{\mu\nu}-\sigma_{\mu\nu}\gamma^\rho)\omega^{\mu\nu}=\gamma^\rho-\omega^{\rho\nu}\gamma_\nu
$$

$$
\begin{aligned} \Rightarrow\ \frac i4[\gamma^\rho,\sigma_{\mu\nu}]\omega^{\mu\nu}&=-\omega^{\rho\nu}\gamma_\nu =-\frac12(\gamma_\nu\omega^{\rho\nu}+\gamma_\mu\omega^{\rho\mu})\\ &=-\frac12(\gamma_\nu\delta^\rho{}_\mu\omega^{\mu\nu}+\gamma_\mu\delta^\rho{}_\nu\omega^{\nu\mu}) =-\frac12(\gamma_\nu\delta^\rho{}_\mu-\gamma_\mu\delta^\rho{}_\nu)\,\omega^{\mu\nu}. \end{aligned}
$$

$\omega^{\rho\nu}$ の各成分はスカラー、$\gamma^\nu$ の各成分は行列なので両者は交換する。最後のステップでは $\omega^{\mu\nu}$ の反対称性を用いた。

$\omega^{\mu\nu}$ は任意にとれるので、上式はすべての $\omega^{\mu\nu}$ について成り立つ。よって

> **【$\sigma_{\mu\nu}$ の拘束条件】**
> 
> $$[\gamma^\rho,\sigma_{\mu\nu}]=2i(\gamma_\nu\delta^\rho{}_\mu-\gamma_\mu\delta^\rho{}_\nu)$$
>

これが Dirac 空間における $\sigma_{\mu\nu}$ の拘束条件である。（まだ自由度が残っている？）

$\sigma_{\mu\nu}$ は $\sigma_{\mu\nu}=\dfrac i2[\gamma_\mu,\gamma_\nu]$ ととることができ、このとき $\sigma_{\mu\nu}=-\sigma_{\nu\mu}$ は完全反対称行列である。

## 8　回転 & 角運動量

無限小 Lorentz 変換後の Dirac スピノル：

$$
\psi'(x')=\psi'(\Lambda x)=\psi'(x+\omega x)=(1+\omega^{\nu\mu}x_\mu\partial_\nu)\psi'(x)=(1-\omega^{\mu\nu}x_\mu\partial_\nu)\psi'(x)
$$

$\Rightarrow\ (1+\omega^{\mu\nu}x_\mu\partial_\nu)\psi'(x')=\psi'(x)$。**$S$ 変換から $\psi(x)\to\psi'(x')=S\psi(x)$ を定義する**：

$$
\begin{aligned} \psi'(x)&=(1+\omega^{\mu\nu}x_\mu\partial_\nu)\psi'(x') =(1+\omega^{\mu\nu}x_\mu\partial_\nu)\Big(I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}\Big)\psi(x)\\ &=\Big(I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}+\omega^{\mu\nu}x_\mu\partial_\nu\Big)\psi(x) \qquad\text{（}\omega^{\mu\nu}\text{ の各成分はスカラー）}\\ &=\Big(I-\frac i2\Big(\underbrace{\tfrac12\sigma_{\mu\nu}}_{\text{スピンに類似}}+\underbrace{i(x_\mu\partial_\nu-x_\nu\partial_\mu)}_{\text{軌道角運動量に類似}}\Big)\omega^{\mu\nu}\Big)\psi(x). \end{aligned}
$$

**無限小 Lorentz 変換に対応する「生成子」$\longrightarrow$「全角運動量」。**

$\Lambda$ が回転であれば、角運動量によって $\psi(x)\to\psi'(x)$ の変換が生成される：

$$
\psi'(x)=e^{-\frac i2J_{\mu\nu}\omega^{\mu\nu}}\psi(x)=\Big(I-\frac i2J_{\mu\nu}\omega^{\mu\nu}\Big)\psi(x)\quad\text{（無限小回転）},
$$

比較すると

> **【Lorentz 変換の生成子】**
> 
> $$J_{\mu\nu}=\frac12\sigma_{\mu\nu}+i(x_\mu\partial_\nu-x_\nu\partial_\mu)$$
>

$\sigma_{\mu\nu}=\frac i2[\gamma_\mu,\gamma_\nu]$ をとり、$\gamma$ のカイラル表示 $\gamma_0=\begin{pmatrix}0&-I\\-I&0\end{pmatrix}$、$\vec{\gamma}=\begin{pmatrix}0&\vec{\sigma}\\-\vec{\sigma}&0\end{pmatrix}$ を考えると：

$$
\vec{J}=(J_{23},J_{31},J_{12})=\frac12\begin{pmatrix}\vec{\sigma}&\\&\vec{\sigma}\end{pmatrix}+\vec{r}\times(-i\nabla) =\underbrace{\frac{\vec{\Sigma}}{2}}_{\text{内部空間の回転に由来}}+\underbrace{\vec{L}}_{\text{時空の回転に由来}} .
$$

スピンは相対論的効果であり、Dirac 方程式は自動的にスピンを含んでいる。

## 9　空間反転

$P$ 変換も Lorentz 変換の一種である。

$$
x'=\Lambda x,\qquad \Lambda=\mathrm{diag}(1,-1,-1,-1)=\Lambda^{-1}\quad\text{（空間反転のみ）}.
$$

$S=\gamma_0$ をとると $\gamma_0\gamma_0=1\Rightarrow S=S^{-1}$； $\gamma_0\vec{\gamma}+\vec{\gamma}\gamma_0=0\Rightarrow S\gamma^\nu S^{-1}=\gamma^\mu(\Lambda^{-1})^\nu{}_\mu$。 したがって Dirac 方程式は空間反転に対して不変である。

## 10　時間反転

$\Lambda=\mathrm{diag}(-1,1,1,1)$。$S=\gamma_1\gamma_2\gamma_3$ をとると

$$
SS=\gamma_1\gamma_2\gamma_3\gamma_1\gamma_2\gamma_3=-\gamma_1\gamma_2\gamma_1\gamma_3\gamma_2\gamma_3=-\gamma_1\gamma_1\gamma_2\gamma_2\gamma_3\gamma_3=I,
$$

したがって $S=S^{-1}$、

$$
S\gamma^\mu S^{-1}=S\gamma^\mu S=S\gamma^\mu\gamma_1\gamma_2\gamma_3=\delta^\mu{}_\nu S\gamma^\nu\gamma_1\gamma_2\gamma_3 =\Lambda^\mu{}_\nu S\gamma_1\gamma_2\gamma_3\gamma^\nu=\Lambda^\mu{}_\nu SS\gamma^\nu=(\Lambda^{-1})^\mu{}_\nu\gamma^\nu .
$$

Dirac 方程式は時間反転に対して不変である。

## 11　力学量の Lorentz 構造

力学量 $\hat F$ の期待値 （座標空間 $+$ 内部空間）：

$$
\langle\hat F\rangle=\int d^4x\,\bar\psi(x)\hat F\psi(x),\qquad \text{}\bar\psi=\psi^\dagger\gamma_0\text{}
$$

$\psi^\dagger(\dots)\psi$ があるので、内部空間でも内積をとっていることになる。

$$
\psi=\begin{pmatrix}\psi_1\\\psi_2\\\psi_3\\\psi_4\end{pmatrix},\qquad \bar\psi=\psi^\dagger\gamma_0=(\psi_1^*\ \ \psi_2^*\ \ \psi_3^*\ \ \psi_4^*)\,\gamma_0 .
$$

このとき $\bar\psi$ のほうが $\psi$ の「共役（conjugate）」らしい。運動方程式：

$$
(i\gamma_\mu\partial^\mu-m)\psi=0,\qquad \psi^\dagger(i\gamma_0\gamma_\mu\gamma_0\overleftarrow{\partial}{}^\mu+m)=0,\qquad \bar\psi(i\gamma_\mu\overleftarrow{\partial}{}^\mu+m)=0 .
$$

Dirac 内部空間における $\hat F$ の構造に注目する：$\hat F$ は $4\times4=16$ 個の独立な行列から構成されるはずであり、$\gamma$ 行列から構成する：

> **【16 個の独立な $4\times4$ 行列 $\in\Gamma$】**
> 
> $$\Gamma=I,\ \gamma_\mu,\ \sigma_{\mu\nu},\ \gamma_5,\ \gamma_5\gamma_\mu;\qquad \gamma_5\equiv i\gamma_0\gamma_1\gamma_2\gamma_3,\quad \{\gamma_5,\gamma_\mu\}=0,\quad \gamma_5^2=1 .$$
>

$\gamma_0,\dots,\gamma_5$ の中から 4 つを選んで $\gamma_\mu$ とする。 したがって力学量の内部空間での平均値 $\bar\psi(x)\hat F\psi(x)$ は $\bar\psi(x)\Gamma\psi(x)$ の線形結合である。

## 12　内部空間の平均値の Lorentz 変換性

$$
\psi'(x')=S\psi(x),\qquad \psi'^\dagger(x')=\psi^\dagger(x)S^\dagger .
$$

Lorentz 変換後の平均値を求めるには、$\psi'(x')$ & $\bar\psi'(x')$ が必要である。

$$
S=I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu},\quad \sigma_{\mu\nu}=\frac i2[\gamma_\mu,\gamma_\nu],\quad S^\dagger=I+\frac i4\sigma^\dagger_{\mu\nu}\omega^{\mu\nu},
$$

$$
\gamma_\mu^\dagger=\gamma_0\gamma_\mu\gamma_0\ \to\ \sigma_{\mu\nu}^\dagger=\gamma_0\sigma_{\mu\nu}\gamma_0\ \Rightarrow\ \text{}\gamma_0S^\dagger\gamma_0=S^{-1}\text{}.
$$

したがって

$$
\bar\psi'(x')=\psi'^\dagger(x')\gamma_0=\psi^\dagger(x)S^\dagger\gamma_0=\psi^\dagger(x)\gamma_0\gamma_0S^\dagger\gamma_0 =\bar\psi(x)\Big(I+\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}\Big)=\bar\psi(x)S^{-1}.
$$

$\gamma$ 行列は Lorentz 変換のもとで不変である：

$$
\begin{aligned} \bar\psi(x)I\psi(x)&\to\bar\psi'(x')I\psi'(x')=\bar\psi(x)S^{-1}IS\psi(x)\\ \bar\psi(x)\gamma^\mu\psi(x)&\to\bar\psi'(x')\gamma^\mu\psi'(x')=\bar\psi(x)S^{-1}\gamma^\mu S\psi(x)\\ \bar\psi(x)\sigma^{\mu\nu}\psi(x)&\to\bar\psi'(x')\sigma^{\mu\nu}\psi'(x')=\bar\psi(x)S^{-1}\sigma^{\mu\nu}S\psi(x)\\ \bar\psi(x)\gamma^5\psi(x)&\to\bar\psi'(x')\gamma^5\psi'(x')=\bar\psi(x)S^{-1}\gamma^5S\psi(x)\\ \bar\psi(x)\gamma^5\gamma^\mu\psi(x)&\to\bar\psi'(x')\gamma^5\gamma^\mu\psi'(x')=\bar\psi(x)S^{-1}\gamma^5\gamma^\mu S\psi(x) \end{aligned}
$$

$S$ 行列の条件 $S\gamma^\nu S^{-1}=\gamma^\mu(\Lambda^{-1})^\nu{}_\mu$ を用いると

$$
\begin{gathered} S^{-1}IS=I,\quad S^{-1}\gamma_\mu S=\Lambda_\mu{}^\nu\gamma_\nu,\quad S^{-1}\sigma_{\mu\nu}S=\Lambda_\mu{}^\sigma\Lambda_\nu{}^\rho\sigma_{\sigma\rho},\\ S^{-1}\gamma_5S=\gamma_5,\quad S^{-1}\gamma_5\gamma_\mu S=\Lambda_\mu{}^\nu\gamma_5\gamma_\nu . \end{gathered}
$$

ここで $\Lambda_\mu{}^\nu\gamma_\nu=\Lambda_\mu{}^\nu S^{-1}\gamma^\rho(\Lambda^{-1})_{\nu\rho}S=S^{-1}\gamma_\mu S$（$\Lambda$ の成分はスカラー）。したがって

> **【双線形形式の Lorentz 構造】**
> 
> $$\begin{aligned} \bar\psi(x)I\psi(x)&\to\bar\psi'(x')I\psi'(x')=\big(\bar\psi(x)I\psi(x)\big) &&\text{スカラー}\\ \bar\psi(x)\gamma^\mu\psi(x)&\to\bar\psi'(x')\gamma^\mu\psi'(x')=\Lambda^\mu{}_\nu\big(\bar\psi(x)\gamma^\nu\psi(x)\big) &&\text{ベクトル}\\ \bar\psi(x)\sigma^{\mu\nu}\psi(x)&\to\bar\psi'(x')\sigma^{\mu\nu}\psi'(x')=\Lambda^\mu{}_\rho\Lambda^\nu{}_\sigma\big(\bar\psi(x)\sigma^{\rho\sigma}\psi(x)\big) &&\text{テンソル}\\ \bar\psi(x)\gamma^5\psi(x)&\to\bar\psi'(x')\gamma^5\psi'(x')=\big(\bar\psi(x)\gamma^5\psi(x)\big) &&\text{（擬）スカラー}\\ \bar\psi(x)\gamma^5\gamma^\mu\psi(x)&\to\bar\psi'(x')\gamma^5\gamma^\mu\psi'(x')=\Lambda^\mu{}_\nu\big(\bar\psi(x)\gamma^5\gamma^\nu\psi(x)\big) &&\text{（擬）ベクトル} \end{aligned}$$
>

## 13　電磁場の問題

自由 Dirac 方程式に電磁相互作用を導入する。

## 局所ゲージ不変性（Local Gauge Invariance）

$$
A_\mu=(A_0,\vec{A}),\qquad \vec{E}=-\nabla A_0-\frac{\partial\vec{A}}{\partial t},\qquad \vec{B}=\nabla\times\vec{A} .
$$

相互作用を導入する原則：局所ゲージ不変性を保つこと。**最小電磁結合によって相互作用を導入する**：

$$
\text{偏微分}\ \partial_\mu\ \longrightarrow\ \text{共変微分}\ D_\mu=\partial_\mu+ieA_\mu
$$

（力学的運動量 & 正準運動量の関係に類似）

$$
\text{Dirac Eqn.}\quad (i\gamma^\mu D_\mu-m)\psi=0\ \Longleftrightarrow\ (i\gamma^\mu\partial_\mu-\underbrace{e\gamma^\mu A_\mu}_{\text{フェルミ場と電磁場の相互作用}}-m)\psi=0
$$

ここで「$-$」の符号は $i\times i=-1$ から来る。フェルミ場は物質場、電磁場はゲージ場である。

## 最小結合（Minimum Coupling）

$U(1)$ 局所変換のもとで保証されるのは

$$
\psi(x)\to e^{ie\alpha(x)}\psi(x),\qquad A_\mu(x)\to A_\mu(x)-\partial_\mu\alpha(x)\quad\text{（非相対論的ゲージ変換の一般化）},
$$

このとき ① Dirac 方程式は不変；② $\vec{E}$、$\vec{B}$ の場の強さは不変。

## 14　非相対論的極限 & 電子スピン

電子の場合、電荷は $(-e)$：

$$
(i\gamma^\mu\partial_\mu+e\gamma^\mu A_\mu-m)\psi=0\qquad\text{（}+e=-(-e)\text{）}
$$

左から $\gamma_0$ を掛けると：

$$
\big(i\partial_t-\gamma_0\vec{\gamma}\cdot(\vec{p}+e\vec{A})+eA_0-m\gamma_0\big)\psi(x)=0 .
$$

定常状態の波動関数 $\psi(x)=\psi(\vec{x})e^{-iEt}$ （エネルギーが確定）を代入すると、定常状態の方程式になる：

$$
\big(\gamma_0\vec{\gamma}\cdot(\vec{p}+e\vec{A})-eA_0+m\gamma_0\big)\psi(\vec{x})=E\psi(\vec{x}).
$$

非相対論へ移行する：$E=\sqrt{m^2+\vec{p}^{\,2}}=E'+m$。$\psi$ を 2 成分の形 $\psi(\vec{x})=\begin{pmatrix}\varphi(\vec{x})\\\chi(\vec{x})\end{pmatrix}$ に書く。

**ここで $\gamma^\mu$ の行列表示を Pauli–Dirac 表示に替える**： $\gamma_0=\begin{pmatrix}I&\\&-I\end{pmatrix}$、$\vec{\gamma}=\begin{pmatrix}0&\vec{\sigma}\\-\vec{\sigma}&0\end{pmatrix}$。したがって 2 成分の定常状態の方程式は

$$
\left[\begin{pmatrix}I&\\&-I\end{pmatrix}\begin{pmatrix}0&\vec{\sigma}\\-\vec{\sigma}&0\end{pmatrix}\cdot(\vec{p}+e\vec{A})-eA_0+m\begin{pmatrix}I&\\&-I\end{pmatrix}\right]\begin{pmatrix}\varphi\\\chi\end{pmatrix} =E\begin{pmatrix}\varphi\\\chi\end{pmatrix}=(E'+m)\begin{pmatrix}\varphi\\\chi\end{pmatrix}
$$

$$
\Rightarrow\ \begin{cases} \vec{\sigma}\cdot(\vec{p}+e\vec{A})\chi-eA_0\varphi=E'\varphi & ①\\ \vec{\sigma}\cdot(\vec{p}+e\vec{A})\varphi-eA_0\chi-2m\chi=E'\chi & ② \end{cases} \qquad ②\Rightarrow\ \chi=\frac{\vec{\sigma}\cdot(\vec{p}+e\vec{A})\varphi}{2m+E'+eA_0}.
$$

非相対論的極限 $2m\gg|E'+eA_0|$ で、$1/m$ の次数まで残すと：

$$
\chi=\frac{\vec{\sigma}\cdot(\vec{p}+e\vec{A})}{2m}\varphi .
$$

したがって $\varphi$ が主要成分、$\chi$ が小さい成分であり、① に代入し直すと

$$
\Big[\frac1{2m}\big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)\big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)-eA_0\Big]\varphi=E'\varphi .
$$

Pauli 行列の性質：$[\sigma_j,\sigma_k]=2i\varepsilon_{jkl}\sigma_l$、$\{\sigma_j,\sigma_k\}=2\delta_{jk}I$、

$$
\sigma_j\sigma_k=\frac12\big([\sigma_j,\sigma_k]+\{\sigma_j,\sigma_k\}\big)=\delta_{jk}I+i\varepsilon_{jkl}\sigma_l,
$$

$$
a_j\sigma_jb_k\sigma_k=a_jb_k(\sigma_j\sigma_k)=a_jb_k(\delta_{jk}I+i\varepsilon_{jkl}\sigma_l)=a_jb_jI+i\varepsilon_{jkl}a_jb_k\sigma_l .
$$

$$
\big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)\big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)=(\vec{p}+e\vec{A})^2\,I+i\big[(\vec{p}+e\vec{A})\times(\vec{p}+e\vec{A})\big]\cdot\vec{\sigma }.
$$

$\varepsilon_{jkl}a_ja_k=\frac12\varepsilon_{jkl}[a_j,a_k]$、 $[p_i+eA_i,\,p_j+eA_j]=e(p_iA_j-p_jA_i)=-ie(\partial_iA_j-\partial_jA_i)=-ie\,\varepsilon_{ijk}(\nabla\times\vec{A})_k=-ie\,\varepsilon_{ijk}B_k$。

$$
\begin{aligned} \big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)\big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)&=(\vec{p}+e\vec{A})^2+\frac12\,e\,\varepsilon_{jkl}\varepsilon_{jkm}B_m\sigma_l \qquad\text{（}\delta_{kk}\delta_{lm}-\delta_{km}\delta_{lk}=2\delta_{lm}\text{）}\\ &=(\vec{p}+e\vec{A})^2+e\,\vec{\sigma}\cdot\vec{B} . \end{aligned}
$$

これより次のようになる：

> **【Pauli 方程式】**
> 
> $$\Big[\frac1{2m}\big(\vec{p}-(-e)\vec{A}\big)^2-\Big(\frac{-e}{2m}\vec{\sigma}\Big)\cdot\vec{B}-eA_0\Big]\varphi=E'\varphi$$
>

$g_s=2$ が得られる。

## 15　中心力場の問題：SOC & Darwin 項の起源

$$
\text{自由粒子}\ \ \hat H=\gamma_0\vec{\gamma}\cdot\vec{p}+m\gamma_0,\qquad \text{相互作用を導入}\ \ \hat H=\gamma_0\vec{\gamma}\cdot\vec{p}+m\gamma_0+V(\vec{r}).
$$

定常状態の波動関数 $\psi(x)=\psi(\vec{x})e^{-iEt}$ に対して

$$
\big(\gamma_0\vec{\gamma}\cdot\vec{p}+m\gamma_0+V(\vec{r})\big)\psi(\vec{x})=E\psi(\vec{x}).
$$

非相対論的極限 $E=E'+m$、$\psi(\vec{x})=\begin{pmatrix}\varphi(\vec{x})\\\chi(\vec{x})\end{pmatrix}$；Pauli–Dirac 表示 $\gamma_0=\begin{pmatrix}I&\\&-I\end{pmatrix}$、$\vec{\gamma}=\begin{pmatrix}&\vec{\sigma}\\-\vec{\sigma}&\end{pmatrix}$。 **定常状態の方程式の 2 成分形式**：

$$
\begin{cases}\vec{\sigma}\cdot\vec{p}\,\chi=(E'-V)\varphi\\ \vec{\sigma}\cdot\vec{p}\,\varphi=(2m+E'-V)\chi\end{cases}
$$

非相対論的極限 **$2m\gg|E'-V|$**：

$$
\chi=\frac{\vec{\sigma}\cdot\vec{p}}{2m}\varphi,\qquad \frac1{2m}(\vec{\sigma}\cdot\vec{p})^2\varphi=\frac{\vec{p}^{\,2}}{2m}\varphi=(E'-V)\varphi .
$$

$\frac1m$ 次の定常状態の方程式：$\big(\frac{\vec{p}^{\,2}}{2m}+V\big)\varphi=E'\varphi$。

$\Rightarrow$ $\frac1{m^2}$ 次の定常状態の方程式：

$$
\chi=\frac{\vec{\sigma}\cdot\vec{p}}{2m+E'-V}\varphi=\frac1{2m}\Big(1-\frac{E'-V}{2m}\Big)(\vec{\sigma}\cdot\vec{p})\varphi,
$$

したがって

$$
\frac1{2m}(\vec{\sigma}\cdot\vec{p})\Big(1-\frac{E'-V}{2m}\Big)(\vec{\sigma}\cdot\vec{p})\varphi=(E'-V)\varphi .
$$

$[\hat{\vec{p}},V(\vec{r})]=-i\nabla V(\vec{r})$ なので、**$(\vec{\sigma}\cdot\vec{p})\big(\vec{\sigma}\cdot(1-\frac{E'-V}{2m})\vec{p}\big)$** を計算する。 Pauli 行列の性質：

$$
a_j\sigma_jb_k\sigma_k=a_jb_k(\sigma_j\sigma_k)=a_jb_k(\delta_{jk}I+i\varepsilon_{jkl}\sigma_l)=a_jb_jI+i\varepsilon_{jkl}a_jb_k\sigma_l
$$

**（$a_jb_k$ は交換できない。$a$ と $b$ が異なるからである。）**$[V,p_j]=i(\nabla V)_j$ を用いると：

$$
\begin{aligned} &p_j\sigma_j\Big[\Big(1-\frac{E'-V}{2m}\Big)p_k\Big]\sigma_k =p_j\Big(1-\frac{E'-V}{2m}\Big)p_j+i\varepsilon_{jkl}\,p_j\Big(1-\frac{E'-V}{2m}\Big)p_k\sigma_l\\ &=p_jp_j\Big(1-\frac{E'}{2m}\Big)+\frac{p_jVp_j}{2m}+i\varepsilon_{jkl}\,p_j\Big(1-\frac{E'-V}{2m}\Big)p_k\sigma_l\\ &=\vec{p}^{\,2}\Big(1-\frac{E'-V}{2m}\Big)+\frac i{2m}p_j(\partial_jV)+\frac i{2m}\varepsilon_{jkl}\,p_jVp_k\sigma_l\\ &=\vec{p}^{\,2}\Big(1-\frac{E'-V}{2m}\Big)+\frac1{2m}\big(\nabla^2V+i(\nabla V)\cdot\vec{p}\big)-\frac1{2m}\varepsilon_{jkl}\,p_j(\partial_kV)\sigma_l\\ &=\vec{p}^{\,2}\Big(1-\frac{E'-V}{2m}\Big)+\frac1{2m}\big(\nabla^2V+i(\nabla V)\cdot\vec{p}\big)-\frac1{2m}\vec{\sigma}\cdot\big(\vec{p}\times(\nabla V)\big). \end{aligned}
$$

中心ポテンシャル $\nabla V=\frac{\vec{r}}{r}\frac{dV}{dr}$：

$$
\begin{aligned} &=\vec{p}^{\,2}\Big(1-\frac{E'-V}{2m}\Big)+\frac1{2m}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)-\frac1{2m}\frac1r\frac{dV}{dr}\,\vec{\sigma}\cdot(\vec{p}\times\vec{r})\\ &=\vec{p}^{\,2}\Big(1-\frac{E'-V}{2m}\Big)+\frac1{2m}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)+\frac1{2m}\frac1r\frac{dV}{dr}\,\vec{\sigma}\cdot\vec{L} . \end{aligned}
$$

中心ポテンシャル $V(r)$ に対して：

$$
\Big[\frac{\vec{p}^{\,2}}{2m}+V-\underbrace{\frac{\vec{p}^{\,2}}{4m^2}(E'-V)}_{\text{代入 }\frac{\vec{p}^{\,2}}{2m}\varphi=(E'-V)\varphi}+\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L}+\frac1{4m^2}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)\Big]\varphi=E'\varphi
$$

（$\frac1m$ 次の近似的な定常状態の方程式を代入して）次を得る：

> **【$1/m^2$ 次の定常状態の方程式（規格化されていない大きい成分）】**
> 
> $$\Big[\frac{\vec{p}^{\,2}}{2m}+V-\underbrace{\frac{\vec{p}^{\,4}}{8m^3}}_{\text{運動エネルギーの相対論的補正}}+\underbrace{\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L}}_{\text{スピン軌道相互作用 SOC}}+\underbrace{\frac1{4m^2}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)}_{\text{Darwin 項}}\Big]\varphi=E'\varphi$$
>

**Dirac 方程式に自動的に含まれている。**

## 問題：$\psi$ を大きい成分 $\varphi$ に帰着させると、波動関数の規格化が変わってしまう

$$
\begin{aligned} 1=\langle\psi|\psi\rangle&=\langle\varphi|\varphi\rangle+\langle\chi|\chi\rangle \simeq\langle\varphi|\varphi\rangle+\langle\varphi|\frac{\vec{\sigma}\cdot\vec{p}}{2m}\frac{\vec{\sigma}\cdot\vec{p}}{2m}|\varphi\rangle\\ &=\Big(1+\frac{p^2}{4m^2}\Big)\langle\varphi|\varphi\rangle\simeq\langle\varphi|\Big(1+\frac{p^2}{8m^2}\Big)\Big(1+\frac{p^2}{8m^2}\Big)|\varphi\rangle . \end{aligned}
$$

したがって $(1+\frac{p^2}{8m^2})|\varphi\rangle$ にしてはじめて規格化される。$\psi=(1+\frac{p^2}{8m^2})\varphi$、$\varphi=(1-\frac{p^2}{8m^2})\psi$ とおいて代入すると

$$
\Big[\frac{p^2}{2m}+V-\frac{p^4}{8m^3}+\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L}+\frac1{4m^2}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)\Big]\Big(1-\frac{p^2}{8m^2}\Big)\psi=E'\Big(1-\frac{p^2}{8m^2}\Big)\psi
$$

$\Downarrow$

$$
\Big[\frac{p^2}{2m}+V-\Big(\frac18+\frac1{16}\Big)\frac{p^4}{m^3}+\frac{(E'-V)p^2}{8m^2}+\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L} +\frac1{4m^2}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)\Big]\psi=E'\psi
$$

次を用いて

$$
\text{}[V,p^2]=[V,\vec{p}]\cdot\vec{p}+\vec{p}\cdot[V,\vec{p}]=i\big[(\nabla V)\cdot\vec{p}+\vec{p}\cdot(\nabla V)\big]=\nabla^2V+2i(\nabla V)\cdot\vec{p}=\nabla^2V+2\frac{dV}{dr}\frac{\partial}{\partial r}\text{}
$$

$\frac{p^2}{m^2}(E'-V)\psi\approx\frac{p^4}{2m^3}\psi$ をとると：

$$
\Big[\frac{p^2}{2m}+V-\Big(\frac18+\frac1{16}\Big)\frac{p^4}{m^3}+\frac{p^4}{16m^3}-\frac1{4m^2}\frac{dV}{dr}\frac{\partial}{\partial r}+\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L} +\frac1{4m^2}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)\Big]\psi=E'\psi
$$

> **【微細構造（Fine Structure）】**
> 
> $$\Big(\frac{p^2}{2m}+V-\underbrace{\frac{p^4}{8m^3}}_{\text{相対論的運動エネルギー補正}}+\underbrace{\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L}}_{\text{SOC：}l\neq0\text{ に作用}}+\underbrace{\frac1{8m^2}\nabla^2V}_{\text{Darwin 項：}l=0\text{ に作用}}\Big)\psi=E'\psi$$
>

後ろの 3 項が微細構造を構成する。Darwin 項は Coulomb ポテンシャルに対して重要である。

**SOC**：$\vec{s}=\frac{\vec{\sigma}}2$、したがって次のように書ける：

$$
\hat H_{\text{SOC}}=\frac1{2m^2}\frac1r\frac{dV}{dr}\,\vec{s}\cdot\vec{L}=\xi(r)\,\vec{s}\cdot\vec{L} .
$$

## 16　自由 Dirac 方程式の平面波解

$$
(i\gamma^\mu\partial_\mu-m)\psi(x)=0
$$

先に $\psi(x)$ スピノルの各成分がいずれも K-G 方程式を満たすことを示したので、**正エネルギーと負エネルギーの平面波解がある**。次のようにおく：

$$
\psi_+(x)=u(p)e^{-ip^\mu x_\mu}\ \text{（正エネルギー）},\qquad \psi_-(x)=v(p)e^{ip^\mu x_\mu}\ \text{（負エネルギー）},
$$

$$
p^\mu=(p_0,\vec{p}),\ p_0=\sqrt{\vec{p}^{\,2}+m^2}.
$$

スピン構造は $u(p)$、$v(p)$ に含まれる。平面波 $\to$ Dirac 方程式：

$$
(\gamma^\mu p_\mu-m)u(p)=0,\qquad (\gamma^\mu p_\mu+m)v(p)=0 .
$$

粒子の静止系 $p=(m,\vec{0})$：

$$
\Rightarrow\ (\gamma_0-1)u(m,\vec{0})=0,\qquad (\gamma_0+1)v(m,\vec{0})=0 .
$$

Pauli–Dirac 表示では $\gamma_0=\begin{pmatrix}I&\\&-I\end{pmatrix}$、$\vec{\gamma}=\begin{pmatrix}0&\vec{\sigma}\\-\vec{\sigma}&0\end{pmatrix}$、 したがって $u(m,\vec{0})$ と $v(m,\vec{0})$ はそれぞれ 2 つの独立な解をもつ：

$$
u_\uparrow(m,\vec{0})=\begin{pmatrix}1\\0\\0\\0\end{pmatrix},\quad u_\downarrow(m,\vec{0})=\begin{pmatrix}0\\1\\0\\0\end{pmatrix},\qquad v_\uparrow(m,\vec{0})=\begin{pmatrix}0\\0\\1\\0\end{pmatrix},\quad v_\downarrow(m,\vec{0})=\begin{pmatrix}0\\0\\0\\1\end{pmatrix}.
$$

運動系に移る。Lorentz 変換：

$$
u_\alpha(p)=U\,u_\alpha(m,\vec{0}),\qquad v_\alpha(p)=V\,v_\alpha(m,\vec{0}),\qquad \alpha=\uparrow,\downarrow .
$$

$u(p)$、$v(p)$ の満たす方程式に代入すると：

$$
(\gamma^\mu p_\mu-m)U\,u_\alpha(m,\vec{0})=0,\qquad (\gamma^\mu p_\mu+m)V\,v_\alpha(m,\vec{0})=0 .
$$

ここで

$$
(\gamma^\mu p_\mu-m)(\gamma^\mu p_\mu+m)=(\gamma^\mu p_\mu+m)(\gamma^\mu p_\mu-m)=p^2-m^2=0\qquad\text{（}p^2=p_0^2-\vec{p}^{\,2}\text{）}
$$

$\Rightarrow$ $U=A(\gamma^\mu p_\mu+m)$、$V=B(\gamma^\mu p_\mu-m)$、$A$、$B$ は定数。したがって静止していない系では

$$
u_\alpha(p)=A(\gamma^\mu p_\mu+m)\,u_\alpha(m,\vec{0}),\qquad v_\alpha(p)=B(\gamma^\mu p_\mu-m)\,v_\alpha(m,\vec{0}).
$$

正規直交条件から

$$
\bar u_\alpha(p)u_\beta(p)=\delta_{\alpha\beta},\qquad \bar v_\alpha(p)v_\beta(p)=-\delta_{\alpha\beta},\qquad \bar u_\alpha(p)v_\beta(p)=0,\qquad \bar v_\alpha(p)u_\beta(p)=0 .
$$

$$
\begin{aligned} \bar u_\alpha(p)&=u_\alpha^\dagger(p)\gamma_0=A\,u_\alpha^\dagger(m,\vec{0})(\gamma_\mu^\dagger p^\mu+m)\gamma_0=A\,\bar u_\alpha(m,\vec{0})(\gamma^\mu p_\mu+m),\\ \bar v_\alpha(p)&=B\,\bar v_\alpha(m,\vec{0})(\gamma^\mu p_\mu-m). \end{aligned}
$$

したがって

> **【規格化定数】**
> 
> $$A=-B=\frac1{\sqrt{2m(m+E)}}$$
>

これで自由 Dirac 方程式の平面波解（正エネルギー、負エネルギー）が求まった。
