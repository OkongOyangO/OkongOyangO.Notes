---
title: "😢高等量子力学Note(1)｜相对论量子力学"
date: 2021-12-30T10:24:30+08:00
draft: false
math: true
tags: ["Quantum Mechanics", "Advanced Quantum Mechanics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

考完冷原子开始复（预）习高量～

<!--more-->

第一步，先把K-G 方程和Dirac 方程学会～

本次笔记内容主要包括：

+ Klein-Gordon方程的引入及其问题

+ Dirac方程的引入、对称性及其内禀自由度

+ Dirac方程的协变性以及Dirac Spinor的Lorentz变换

+ Dirac方程的非相对论极限、中心场问题与精细结构的导出

快要2022了，提前祝大家2023年快乐吧～

**手写原稿 PDF：**[aqm_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/aqm_01/aqm_01_handwritten.pdf)

**LaTeX 排版 PDF：**[aqm_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/aqm_01/aqm_01_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/451532972>

---

## 1　相对论 QM

**自然单位制**（natural units）：$\hbar=c=1$。

## 相对论运动方程：Klein–Gordon Eqn.

$$
E=\frac{\vec{p}^{\,2}}{2m}\ \Longrightarrow\ E^2=\vec{p}^{\,2}+m^2 .
$$

量子化：$\hat E=i\partial_t$，$\hat{\vec{p}}=-i\nabla$。从而得

$$
-\partial_t^2\varphi(x)=(-\nabla^2+m^2)\varphi(x).
$$

协变形式

$$
(\partial_\mu\partial^\mu+m^2)\varphi(x)=0,\qquad (\Box^2+m^2)\varphi=0\quad\text{（K-G Eqn.）}
$$

此处

$$
\partial_\mu\equiv\frac{\partial}{\partial x^\mu}=(\partial_t,-\nabla),\qquad \partial^\mu\equiv\frac{\partial}{\partial x_\mu}=(\partial_t,\nabla),
$$

$$
g_{\mu\nu}=g^{\mu\nu}=\mathrm{diag}(1,-1,-1,-1),\qquad \partial^\mu\partial_\mu=\partial_t^2-\nabla^2 .
$$

## K-G 方程的几率不正定困难

$$
\begin{cases} \varphi^*(\partial_\mu\partial^\mu+m^2)\varphi=0\\ \big[(\partial_\mu\partial^\mu+m^2)\varphi^*\big]\varphi=0 \end{cases}
$$

$\Rightarrow$ 相减

$$
\varphi^*(\partial_\mu\partial^\mu\varphi)-(\partial_\mu\partial^\mu\varphi^*)\varphi =\partial_\mu\big[\varphi^*\partial^\mu\varphi-\varphi\,\partial^\mu\varphi^*\big]=0 .
$$

$$
\begin{cases} \partial_\mu j^\mu=0, & j^\mu=\dfrac{i}{2m}(\varphi^*\partial^\mu\varphi-\varphi\,\partial^\mu\varphi^*)\\[6pt] \partial^\mu j_\mu=0, & j_\mu=\dfrac{i}{2m}(\varphi^*\partial_\mu\varphi-\varphi\,\partial_\mu\varphi^*) \end{cases} \ \Longleftrightarrow\ \partial_tj_0+\partial_ij_i=\partial_tj_0+\nabla\cdot\vec{j}=0 .
$$

$$
\rho=j_0=\frac{i}{2m}(\varphi^*\partial_t\varphi-\varphi\,\partial_t\varphi^*),\qquad \vec{j}=-\frac{i}{2m}(\varphi^*\nabla\varphi-\varphi\nabla\varphi^*).
$$

在非相对论情形下 $\rho=\varphi^*\varphi$，正定。

K-G Eqn. 二阶，$\varphi$、$\partial_t\varphi$ 为独立的初条件，可使 $\rho(0)<0$ （不正定）。

## K-G Eqn. 负能困难

$$
(\partial_\mu\partial^\mu+m^2)\varphi(x)=0
$$

自由空间平面波解 $\varphi(x)=e^{-ip^\mu x_\mu}=e^{-i(Et-\vec{p}\cdot\vec{x})}$， where $E^2=\vec{p}^{\,2}+m^2$，从而可以有负能 $E=\pm\sqrt{\vec{p}^{\,2}+m^2}$。

## 2　Dirac Eqn.

想要一阶方程，从而无负几率问题：

$$
E=\vec{\alpha}\cdot\vec{p}+\beta m .
$$

为满足 $E^2=\vec{p}^{\,2}+m^2$，$\beta$、$\vec{\alpha}$ 必须为矩阵。量子化：

$$
(i\partial_t+i\vec{\alpha}\cdot\nabla-\beta m)\psi=0 .
$$

$\alpha,\beta$ 为 matrix $\Rightarrow$ $\psi$ 也为列矩阵，**旋量波函数**（spinor wave function）。左乘 $\beta$：

$$
(i\beta\partial_t+i\beta\vec{\alpha}\cdot\nabla-\beta^2m)\psi=0 .
$$

**$\gamma$ 矩阵**（gamma matrices）：$\gamma_\mu=(\gamma_0,\vec{\gamma})=(\beta,\beta\vec{\alpha})$，并令 $\gamma_0^2=1$，从而变为 Dirac 方程

> **【Dirac 方程】**
> 
> $$(i\gamma_\mu\partial^\mu-m)\psi=0$$
>

## $\gamma$ 矩阵性质 ①：$\{\gamma_\mu,\gamma_\nu\}=2g_{\mu\nu}\,(\otimes I)$

保证 K-G Eqn.，or 相对论色散关系。

用 $(i\gamma_\mu\partial^\mu+m)$ 作用 Dirac Eqn.：

$$
(i\gamma_\mu\partial^\mu+m)(i\gamma_\nu\partial^\nu-m)\psi=0 \ \Rightarrow\ (\gamma_\mu\gamma_\nu\partial^\mu\partial^\nu+m^2)\psi=0
$$

（$\gamma$ 矩阵与 spacetime 坐标无关）

$$
\Big(\frac12\{\gamma_\mu,\gamma_\nu\}\partial^\mu\partial^\nu+m^2\Big)\psi=0 .
$$

对比 K-G 方程 $(\partial_\mu\partial^\mu+m^2)\psi=0$ $\Rightarrow$ $\{\gamma_\mu,\gamma_\nu\}=2g_{\mu\nu}$。

$\psi$ 一直为有 4 个分量的旋量波函数，这说明 $\psi$ 每个分量均满足 K-G 方程，也存在对应负几率、负能的分量，**Dirac 方程仍有负能困难**。

此时 $\{\gamma_0,\gamma_0\}=2\gamma_0^2=2g_{00}=2$，满足了 $\gamma_0^2=1$ 的前提。

## $\gamma$ 矩阵性质 ②：$\gamma_\mu^\dagger=\gamma_0\gamma_\mu\gamma_0$

保证 Hermiticity of $\hat H$。

为保证 $\hat H$ 为厄米算符 （回忆色散关系 $E=\vec{\alpha}\cdot\vec{p}+\beta m$）：

$$
\hat H=\vec{\alpha}\cdot\vec{p}+\beta m=\gamma_0\vec{\gamma}\cdot\vec{p}+\gamma_0m, \qquad \text{}\gamma_0\vec{\gamma}=\gamma_0\beta\vec{\alpha}=\vec{\alpha},\ \ \gamma_0=\beta\text{}
$$

则

$$
\hat H^\dagger=\vec{\gamma}^\dagger\gamma_0^\dagger\cdot\vec{p}+\gamma_0^\dagger m=\hat H
$$

（各分量为矩阵；$\vec{p}$ 的各分量看成标量），得

$$
\gamma_0^\dagger=\gamma_0,\qquad \vec{\gamma}^\dagger\gamma_0^\dagger=\gamma_0\vec{\gamma}\ \Longleftrightarrow\ \gamma_0\vec{\gamma}^\dagger\gamma_0=\vec{\gamma},
$$

或写成 $\gamma_0\gamma_\mu\gamma_0=\gamma_\mu^\dagger$。

> **【Summary】**
>
> $\gamma_\mu=(\gamma_0,\vec{\gamma})$，各分量为内禀（Dirac）空间的矩阵，满足
> 
> $$\{\gamma_\mu,\gamma_\nu\}=2g_{\mu\nu},\qquad \gamma_\mu^\dagger=\gamma_0\gamma_\mu\gamma_0 .$$
>

$\Downarrow$

$$
\gamma_0^2=1,\qquad \gamma_1^2=\gamma_2^2=\gamma_3^2=-1,\qquad \gamma^\mu\gamma_\mu=\gamma_0^2-\vec{\gamma}^{\,2}=4 .
$$

技巧：用对易关系得到 $\gamma^\mu\gamma_\mu$。

$$
\begin{aligned} \gamma^\mu\gamma^\nu\gamma_\mu&=(2g^{\mu\nu}-\gamma^\nu\gamma^\mu)\gamma_\mu=-2\gamma^\nu,\\ \gamma^\mu\gamma^\nu\gamma^\rho\gamma_\mu&=(2g^{\mu\nu}-\gamma^\nu\gamma^\mu)\gamma^\rho\gamma_\mu =2\gamma^\rho\gamma^\nu-\gamma^\nu(2g^{\mu\rho}-\gamma^\rho\gamma^\mu)\gamma_\mu\\ &=2\gamma^\rho\gamma^\nu-2\gamma^\nu\gamma^\rho+4\gamma^\nu\gamma^\rho=2\{\gamma^\rho,\gamma^\nu\}=4g^{\rho\nu},\\ \gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma_\mu&=-2\gamma^\sigma\gamma^\rho\gamma^\nu,\qquad\cdots \end{aligned}
$$

## $\gamma$ 矩阵在一些表象下的具体形式

以上讨论 $\gamma$ matrix 的代数性质，现在 $\gamma$-matrix 可在**手征表象**（chiral representation）下写成 （4 阶对应 $4\times4$，更低阶可有 Pauli matrix 对应）：

$$
\gamma_0=\begin{pmatrix}0&-I\\-I&0\end{pmatrix},\qquad \vec{\gamma}=\begin{pmatrix}0&\vec{\sigma}\\-\vec{\sigma}&0\end{pmatrix},\qquad \gamma_0\vec{\gamma}=\begin{pmatrix}\vec{\sigma}&0\\0&-\vec{\sigma}\end{pmatrix}.
$$

此时 $\psi$ 对应一个 4 维旋量。

## 3　Dirac Eqn. 的几率正定

$\overleftarrow{\partial}{}^\mu$ 代表向左作用。

$$
(i\gamma_\mu\partial^\mu-m)\psi=0\quad\xrightarrow{\ \text{h.c.}\ }\quad \psi^\dagger(-i\gamma_0\gamma_\mu\gamma_0\overleftarrow{\partial}{}^\mu-m)=0
$$

or $(\partial^\mu\psi^\dagger)(-i\gamma_0\gamma_\mu\gamma_0)-\psi^\dagger m=0$。

令 $\bar\psi=\psi^\dagger\gamma_0$，从而

$$
\bar\psi(i\gamma_\mu\overleftarrow{\partial}{}^\mu\gamma^0+m\gamma^0)=0
$$

这里交换（$\overleftarrow{\partial}{}^\mu$ 与 $\gamma^0$）是自然的：矩阵作用于 Dirac 空间，$\overleftarrow{\partial}{}^\mu$ 作用于每个旋量分量。 右乘 $\gamma^0$ $\Rightarrow$ $\bar\psi(i\gamma_\mu\overleftarrow{\partial}{}^\mu+m)=0$，类似于 $(i\gamma_\mu\partial^\mu-m)\psi=0$ 的共轭。于是

$$
\begin{cases} \bar\psi(i\gamma_\mu\overleftarrow{\partial}{}^\mu+m)\psi=0\\ \bar\psi(i\gamma_\mu\partial^\mu-m)\psi=0 \end{cases} \ \Rightarrow\ (\partial^\mu\bar\psi)\gamma_\mu\psi+\bar\psi\gamma_\mu(\partial^\mu\psi)=0 \ \Rightarrow\ \partial^\mu(\bar\psi\gamma_\mu\psi)=0 .
$$

由 Dirac Eqn. 推出的概率流守恒。从而

> **【Dirac 概率流】**
> 
> $$j_\mu=\bar\psi\gamma_\mu\psi\ \Rightarrow\ \partial^\mu j_\mu=0=\partial_t\rho+\nabla\cdot\vec{j},$$
> 
> $$\rho=j_0=\bar\psi\gamma_0\psi=\psi^\dagger\gamma_0\gamma_0\psi=\psi^\dagger\psi\ge0\ \ \text{（正定！）},\qquad \vec{j}=\bar\psi\vec{\gamma}\psi .$$
>

## 4　Dirac Eqn. 的自旋结构

$$
\hat H=\vec{\alpha}\cdot\vec{p}+\beta m=\gamma_0\vec{\gamma}\cdot\vec{p}+\gamma_0m .
$$

**轨道角动量**（orbital angular momentum） $\hat{\vec{L}}=\hat{\vec{x}}\times\hat{\vec{p}}$：

$$
[\hat{\vec{L}},\hat H]=[\hat{\vec{x}}\times\hat{\vec{p}},\ \gamma_0\vec{\gamma}\cdot\vec{p}+\gamma_0m]=\gamma_0\gamma_j[\hat{\vec{L}},p_j],
$$

（$\gamma_0m$ 项与 $\hat{\vec{L}}$ 对易，划去。）

$$
[L_i,p_j]=[\varepsilon_{ilm}x_lp_m,\ p_j]=\varepsilon_{ilm}[x_l,p_j]p_m=i\varepsilon_{ijm}p_m .
$$

从而 $[\vec{L},H]=i\gamma_0\vec{\gamma}\times\vec{p}$，轨道 A.M. 不守恒。

利用 Chiral Representation，$\vec{\Sigma}=\begin{pmatrix}\vec{\sigma}&\\&\vec{\sigma}\end{pmatrix}=\vec{\sigma}\otimes I$，从而 $[\vec{\Sigma},H]=-2i\gamma_0\vec{\gamma}\times\vec{p}$，从而

> **【总角动量守恒】**
> 
> $$\Big[\vec{L}+\frac{\vec{\Sigma}}{2},\ \hat H\Big]=0,\qquad \vec{s}=\frac{\vec{\Sigma}}{2}\ \text{为自旋 A.M.}$$
>

$\Rightarrow$ Dirac 方程的内禀空间正是 spin 空间。Dirac 方程自动包含自旋结构。

## 5　Massless fermion：2-component theorem

$$
m=0\ \Rightarrow\ \gamma^\mu\partial_\mu\psi=0\ \Rightarrow\ \gamma_0\gamma^\mu\partial_\mu\psi=0\ \Rightarrow\ \partial_t\psi+\vec{\alpha}\cdot\nabla\psi=0 .
$$

仅出现 3 个 $\alpha_i$ 矩阵。在手征表象中 $\gamma_0\vec{\gamma}=\begin{pmatrix}\vec{\sigma}&0\\0&-\vec{\sigma}\end{pmatrix}$， $m=0$ 对应上 2 个 component 与下 2 个分离(?)

观察 $\alpha$ 的**代数结构**（algebraic structure）：

$$
\begin{aligned} &\{\gamma^i,\gamma^j\}=2g^{ij}=-2\delta^{ij} \ \Rightarrow\ \gamma^0\gamma^i\gamma^j\gamma^0+\gamma^0\gamma^j\gamma^i\gamma^0=-2\delta^{ij}\\ &\xrightarrow{\ \{\gamma^i,\gamma^0\}=0\ }\ (\gamma^0\gamma^i)(\gamma^0\gamma^j)+(\gamma^0\gamma^j)(\gamma^0\gamma^i)=2\delta^{ij} \ \Rightarrow\ \alpha^i\alpha^j+\alpha^j\alpha^i=2\delta^{ij}. \end{aligned}
$$

与 $\vec{\sigma}$ 一样。此时可仅用 2 个分量的表示来描述 $\Rightarrow$ 2-component 波函数：

$$
\text{}(\partial_t+\vec{\sigma}\cdot\nabla)\psi=0,\qquad \hat H=\gamma_0\vec{\gamma}\cdot\vec{p}\text{}
$$

守恒量：

1.  $[\vec{p},\hat H]=0$，动量守恒；

2.  **手征算符**（helicity） $\dfrac{\vec{\sigma}\cdot\vec{p}}{|\vec{p}|}$，自旋在动量方向上的投影：

$$
\Big[\frac{\vec{\sigma}\cdot\vec{p}}{|\vec{p}|},\hat H\Big]=0,\qquad \Big(\frac{\vec{\sigma}\cdot\vec{p}}{|\vec{p}|}\Big)^2=1\ \Rightarrow\ \text{本征值为}\ \pm1\ \Rightarrow\ \text{右手／左手费米子}.
$$

仅对应 Chiral Repre. 的 2 个分量 $\Rightarrow$ $\frac12\vec{\sigma}$ 即为自旋。

3.  $[\hat P,\hat H]\neq0$，宇称不守恒。

## 6　Dirac 方程的协变性

2 个空间：spacetime & 内禀空间 （似乎 Lorentz 变换不涉及内禀空间）

- $\partial_\mu$ 为时空中的 Lorentz 矢量；

- $\psi(x)$ 为内禀空间中的旋量，是 spacetime 的函数；

- $\gamma$ 为内禀空间的矩阵，与 spacetime 无关。会变化？

Lorentz 变换：$x_\mu\to x_\mu'=\Lambda_\mu{}^\nu x_\nu$，$\gamma$ 不变。 **$\partial_\mu$ 与 $\psi(x)$ 如何变换才使 Dirac Eqn. 协变？**

1.

$$
\displaystyle\partial_\mu=\frac{\partial}{\partial x^\mu},\qquad
\partial_\nu'=\frac{\partial}{\partial x'^\nu}=\frac{\partial x^\mu}{\partial x'^\nu}\frac{\partial}{\partial x^\mu}=(\Lambda^{-1})^\mu{}_\nu\,\partial_\mu
$$

。 仅由 Lorentz 变换可推，因为也仅涉及 spacetime 分量。

2.  令 $\psi(x)\to\psi'(x')=S\psi(x)$。$S(\Lambda)$ 为与 spacetime Lorentz 变换 $\Lambda$ 相关的内禀空间的变换。

上述变换后的 Dirac 方程为

$$
\big(i\gamma^\mu(\Lambda^{-1})^\nu{}_\mu\partial_\nu-m\big)\big(S(\Lambda)\psi\big)=0 \ \xrightarrow{\ S^{-1}\ }\ \big(iS^{-1}\gamma^\mu S(\Lambda^{-1})^\nu{}_\mu\partial_\nu-m\big)\psi=0,
$$

（$S$ 与 $\Lambda$、$\partial_\nu$ 均对易）。对比 Dirac Eqn. $(i\gamma^\nu\partial_\nu-m)\psi=0$，为保证协变性，应有 $S^{-1}\gamma^\mu S(\Lambda^{-1})^\nu{}_\mu=\gamma^\nu$，

> **【对变换 $S$ 的约束条件】**
> 
> $$S\gamma^\nu S^{-1}=\gamma^\mu(\Lambda^{-1})^\nu{}_\mu$$
>

## 连续 Lorentz 变换 $\to$ 讨论 $S(\Lambda)$ 的生成元

**无穷小 Lorentz 变换**（infinitesimal Lorentz transformation）：

$$
x'^\mu=\Lambda^\mu{}_\nu x^\nu,\qquad \Lambda^\mu{}_\nu=\delta^\mu{}_\nu+\omega^\mu{}_\nu,
$$

$$
\Lambda^T\Lambda=1\ \Rightarrow\ \Lambda_\mu{}^\nu\Lambda^\mu{}_\sigma=\delta^\nu{}_\sigma\ \Rightarrow\ \omega^\mu{}_\nu=-\omega_\nu{}^\mu ,
$$

$\omega$ 为全反对称矩阵，$(\Lambda^{-1})^\mu{}_\nu=\delta^\mu{}_\nu-\omega^\mu{}_\nu$。 （6 个独立分量：对应空间旋转 3 分量，Boost 3 分量。）

与此 $\Lambda$ 对应的 $S(\Lambda)$ 变换为

$$
S=I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu},\qquad S^{-1}=I+\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}.
$$

$\sigma_{\mu\nu}$ 为 Lorentz 张量，每个分量均为 Dirac 空间的 $4\times4$ 矩阵。由 $S\gamma^\nu S^{-1}=\gamma^\mu(\Lambda^{-1})^\nu{}_\mu$ 确定 $\sigma_{\mu\nu}$ 的具体形式。

## 7　Lorentz 张量 $\sigma_{\mu\nu}$ 的具体形式

$$
S\gamma^\nu S^{-1}=\gamma^\mu(\Lambda^{-1})^\nu{}_\mu,\qquad S=I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu},\quad S^{-1}=I+\frac i4\sigma_{\mu\nu}\omega^{\mu\nu},\quad (\Lambda^{-1})^\mu{}_\nu=\delta^\mu{}_\nu-\omega^\mu{}_\nu
$$

$$
\Rightarrow\ \Big(I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}\Big)\gamma^\rho\Big(I+\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}\Big)=\gamma^\nu(\delta^\rho{}_\nu-\omega^\rho{}_\nu)
$$

仅保留 1 阶 $\omega$ 项：

$$
\gamma^\rho+\frac i4(\gamma^\rho\sigma_{\mu\nu}-\sigma_{\mu\nu}\gamma^\rho)\omega^{\mu\nu}=\gamma^\rho-\omega^{\rho\nu}\gamma_\nu
$$

$$
\begin{aligned} \Rightarrow\ \frac i4[\gamma^\rho,\sigma_{\mu\nu}]\omega^{\mu\nu}&=-\omega^{\rho\nu}\gamma_\nu =-\frac12(\gamma_\nu\omega^{\rho\nu}+\gamma_\mu\omega^{\rho\mu})\\ &=-\frac12(\gamma_\nu\delta^\rho{}_\mu\omega^{\mu\nu}+\gamma_\mu\delta^\rho{}_\nu\omega^{\nu\mu}) =-\frac12(\gamma_\nu\delta^\rho{}_\mu-\gamma_\mu\delta^\rho{}_\nu)\,\omega^{\mu\nu}. \end{aligned}
$$

$\omega^{\rho\nu}$ 各分量为标量，$\gamma^\nu$ 各分量为矩阵，二者对易；最后一步用 $\omega^{\mu\nu}$ 反称。

由于 $\omega^{\mu\nu}$ 是任取的，故上式对所有 $\omega^{\mu\nu}$ 成立，则

> **【$\sigma_{\mu\nu}$ 的约束条件】**
> 
> $$[\gamma^\rho,\sigma_{\mu\nu}]=2i(\gamma_\nu\delta^\rho{}_\mu-\gamma_\mu\delta^\rho{}_\nu)$$
>

此为 $\sigma_{\mu\nu}$ 在 Dirac 空间的约束条件。（似乎还有自由度？）

$\sigma_{\mu\nu}$ 可以取为 $\sigma_{\mu\nu}=\dfrac i2[\gamma_\mu,\gamma_\nu]$，从而 $\sigma_{\mu\nu}=-\sigma_{\nu\mu}$ 为全反对称矩阵。

## 8　旋转 & 角动量

无限小 Lorentz 变换后的 Dirac spinor：

$$
\psi'(x')=\psi'(\Lambda x)=\psi'(x+\omega x)=(1+\omega^{\nu\mu}x_\mu\partial_\nu)\psi'(x)=(1-\omega^{\mu\nu}x_\mu\partial_\nu)\psi'(x)
$$

$\Rightarrow\ (1+\omega^{\mu\nu}x_\mu\partial_\nu)\psi'(x')=\psi'(x)$。**由 $S$ 变换定义 $\psi(x)\to\psi'(x')=S\psi(x)$**：

$$
\begin{aligned} \psi'(x)&=(1+\omega^{\mu\nu}x_\mu\partial_\nu)\psi'(x') =(1+\omega^{\mu\nu}x_\mu\partial_\nu)\Big(I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}\Big)\psi(x)\\ &=\Big(I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}+\omega^{\mu\nu}x_\mu\partial_\nu\Big)\psi(x) \qquad\text{（}\omega^{\mu\nu}\text{ 各分量为标量）}\\ &=\Big(I-\frac i2\Big(\underbrace{\tfrac12\sigma_{\mu\nu}}_{\text{类似 spin}}+\underbrace{i(x_\mu\partial_\nu-x_\nu\partial_\mu)}_{\text{类似轨道角动量}}\Big)\omega^{\mu\nu}\Big)\psi(x). \end{aligned}
$$

**Infinitesimal Lorentz 变换对应的“生成元” $\longrightarrow$ “总角动量”。**

if $\Lambda$ 为转动，则由角动量生成一个 $\psi(x)\to\psi'(x)$ 的变换：

$$
\psi'(x)=e^{-\frac i2J_{\mu\nu}\omega^{\mu\nu}}\psi(x)=\Big(I-\frac i2J_{\mu\nu}\omega^{\mu\nu}\Big)\psi(x)\quad\text{（一个无限小转动）},
$$

比较得

> **【Lorentz 变换的生成元】**
> 
> $$J_{\mu\nu}=\frac12\sigma_{\mu\nu}+i(x_\mu\partial_\nu-x_\nu\partial_\mu)$$
>

取 $\sigma_{\mu\nu}=\frac i2[\gamma_\mu,\gamma_\nu]$，考虑 $\gamma$ 的手征表象 $\gamma_0=\begin{pmatrix}0&-I\\-I&0\end{pmatrix}$，$\vec{\gamma}=\begin{pmatrix}0&\vec{\sigma}\\-\vec{\sigma}&0\end{pmatrix}$：

$$
\vec{J}=(J_{23},J_{31},J_{12})=\frac12\begin{pmatrix}\vec{\sigma}&\\&\vec{\sigma}\end{pmatrix}+\vec{r}\times(-i\nabla) =\underbrace{\frac{\vec{\Sigma}}{2}}_{\text{来自内禀空间的转动}}+\underbrace{\vec{L}}_{\text{来自 spacetime 的转动}} .
$$

自旋为相对论效应，Dirac 方程自动包含 spin。

## 9　空间反演

$P$ 变换也是 Lorentz 变换的一种。

$$
x'=\Lambda x,\qquad \Lambda=\mathrm{diag}(1,-1,-1,-1)=\Lambda^{-1}\quad\text{（仅空间反演）}.
$$

取 $S=\gamma_0$，则 $\gamma_0\gamma_0=1\Rightarrow S=S^{-1}$； $\gamma_0\vec{\gamma}+\vec{\gamma}\gamma_0=0\Rightarrow S\gamma^\nu S^{-1}=\gamma^\mu(\Lambda^{-1})^\nu{}_\mu$。 从而 Dirac Eqn. 空间反演不变。

## 10　时间反演

$\Lambda=\mathrm{diag}(-1,1,1,1)$。取 $S=\gamma_1\gamma_2\gamma_3$，则

$$
SS=\gamma_1\gamma_2\gamma_3\gamma_1\gamma_2\gamma_3=-\gamma_1\gamma_2\gamma_1\gamma_3\gamma_2\gamma_3=-\gamma_1\gamma_1\gamma_2\gamma_2\gamma_3\gamma_3=I,
$$

从而 $S=S^{-1}$，

$$
S\gamma^\mu S^{-1}=S\gamma^\mu S=S\gamma^\mu\gamma_1\gamma_2\gamma_3=\delta^\mu{}_\nu S\gamma^\nu\gamma_1\gamma_2\gamma_3 =\Lambda^\mu{}_\nu S\gamma_1\gamma_2\gamma_3\gamma^\nu=\Lambda^\mu{}_\nu SS\gamma^\nu=(\Lambda^{-1})^\mu{}_\nu\gamma^\nu .
$$

Dirac 方程时间反演不变。

## 11　力学量的 Lorentz 结构

力学量 $\hat F$ 的期望值 （坐标空间 $+$ 内禀空间）：

$$
\langle\hat F\rangle=\int d^4x\,\bar\psi(x)\hat F\psi(x),\qquad \text{}\bar\psi=\psi^\dagger\gamma_0\text{}
$$

因为有 $\psi^\dagger(\dots)\psi$，故在内禀空间也作了内积。

$$
\psi=\begin{pmatrix}\psi_1\\\psi_2\\\psi_3\\\psi_4\end{pmatrix},\qquad \bar\psi=\psi^\dagger\gamma_0=(\psi_1^*\ \ \psi_2^*\ \ \psi_3^*\ \ \psi_4^*)\,\gamma_0 .
$$

此时 $\bar\psi$ 更像 $\psi$ 的 “conjugate”。运动方程：

$$
(i\gamma_\mu\partial^\mu-m)\psi=0,\qquad \psi^\dagger(i\gamma_0\gamma_\mu\gamma_0\overleftarrow{\partial}{}^\mu+m)=0,\qquad \bar\psi(i\gamma_\mu\overleftarrow{\partial}{}^\mu+m)=0 .
$$

关注 $\hat F$ 在 Dirac 内禀空间的结构：$\hat F$ 应由 $4\times4=16$ 个独立矩阵构成，从 $\gamma$-matrix 构造：

> **【16 个独立的 $4\times4$ matrix $\in\Gamma$】**
> 
> $$\Gamma=I,\ \gamma_\mu,\ \sigma_{\mu\nu},\ \gamma_5,\ \gamma_5\gamma_\mu;\qquad \gamma_5\equiv i\gamma_0\gamma_1\gamma_2\gamma_3,\quad \{\gamma_5,\gamma_\mu\}=0,\quad \gamma_5^2=1 .$$
>

$\gamma_0,\dots,\gamma_5$ 中选 4 个作为 $\gamma_\mu$。 从而力学量在内禀空间的平均值 $\bar\psi(x)\hat F\psi(x)$ 为 $\bar\psi(x)\Gamma\psi(x)$ 的线性组合。

## 12　内禀空间平均值的 Lorentz 变换性质

$$
\psi'(x')=S\psi(x),\qquad \psi'^\dagger(x')=\psi^\dagger(x)S^\dagger .
$$

要求 Lorentz 变换后的平均值，要 $\psi'(x')$ & $\bar\psi'(x')$。

$$
S=I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu},\quad \sigma_{\mu\nu}=\frac i2[\gamma_\mu,\gamma_\nu],\quad S^\dagger=I+\frac i4\sigma^\dagger_{\mu\nu}\omega^{\mu\nu},
$$

$$
\gamma_\mu^\dagger=\gamma_0\gamma_\mu\gamma_0\ \to\ \sigma_{\mu\nu}^\dagger=\gamma_0\sigma_{\mu\nu}\gamma_0\ \Rightarrow\ \text{}\gamma_0S^\dagger\gamma_0=S^{-1}\text{}.
$$

从而

$$
\bar\psi'(x')=\psi'^\dagger(x')\gamma_0=\psi^\dagger(x)S^\dagger\gamma_0=\psi^\dagger(x)\gamma_0\gamma_0S^\dagger\gamma_0 =\bar\psi(x)\Big(I+\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}\Big)=\bar\psi(x)S^{-1}.
$$

$\gamma$ 矩阵在 Lorentz 变换下不变：

$$
\begin{aligned} \bar\psi(x)I\psi(x)&\to\bar\psi'(x')I\psi'(x')=\bar\psi(x)S^{-1}IS\psi(x)\\ \bar\psi(x)\gamma^\mu\psi(x)&\to\bar\psi'(x')\gamma^\mu\psi'(x')=\bar\psi(x)S^{-1}\gamma^\mu S\psi(x)\\ \bar\psi(x)\sigma^{\mu\nu}\psi(x)&\to\bar\psi'(x')\sigma^{\mu\nu}\psi'(x')=\bar\psi(x)S^{-1}\sigma^{\mu\nu}S\psi(x)\\ \bar\psi(x)\gamma^5\psi(x)&\to\bar\psi'(x')\gamma^5\psi'(x')=\bar\psi(x)S^{-1}\gamma^5S\psi(x)\\ \bar\psi(x)\gamma^5\gamma^\mu\psi(x)&\to\bar\psi'(x')\gamma^5\gamma^\mu\psi'(x')=\bar\psi(x)S^{-1}\gamma^5\gamma^\mu S\psi(x) \end{aligned}
$$

利用 $S$ 矩阵的条件 $S\gamma^\nu S^{-1}=\gamma^\mu(\Lambda^{-1})^\nu{}_\mu$，有

$$
\begin{gathered} S^{-1}IS=I,\quad S^{-1}\gamma_\mu S=\Lambda_\mu{}^\nu\gamma_\nu,\quad S^{-1}\sigma_{\mu\nu}S=\Lambda_\mu{}^\sigma\Lambda_\nu{}^\rho\sigma_{\sigma\rho},\\ S^{-1}\gamma_5S=\gamma_5,\quad S^{-1}\gamma_5\gamma_\mu S=\Lambda_\mu{}^\nu\gamma_5\gamma_\nu . \end{gathered}
$$

其中 $\Lambda_\mu{}^\nu\gamma_\nu=\Lambda_\mu{}^\nu S^{-1}\gamma^\rho(\Lambda^{-1})_{\nu\rho}S=S^{-1}\gamma_\mu S$（$\Lambda$ 的分量是标量）。从而

> **【双线性型的 Lorentz 结构】**
> 
> $$\begin{aligned} \bar\psi(x)I\psi(x)&\to\bar\psi'(x')I\psi'(x')=\big(\bar\psi(x)I\psi(x)\big) &&\text{标量}\\ \bar\psi(x)\gamma^\mu\psi(x)&\to\bar\psi'(x')\gamma^\mu\psi'(x')=\Lambda^\mu{}_\nu\big(\bar\psi(x)\gamma^\nu\psi(x)\big) &&\text{矢量}\\ \bar\psi(x)\sigma^{\mu\nu}\psi(x)&\to\bar\psi'(x')\sigma^{\mu\nu}\psi'(x')=\Lambda^\mu{}_\rho\Lambda^\nu{}_\sigma\big(\bar\psi(x)\sigma^{\rho\sigma}\psi(x)\big) &&\text{张量}\\ \bar\psi(x)\gamma^5\psi(x)&\to\bar\psi'(x')\gamma^5\psi'(x')=\big(\bar\psi(x)\gamma^5\psi(x)\big) &&\text{（赝）标量}\\ \bar\psi(x)\gamma^5\gamma^\mu\psi(x)&\to\bar\psi'(x')\gamma^5\gamma^\mu\psi'(x')=\Lambda^\mu{}_\nu\big(\bar\psi(x)\gamma^5\gamma^\nu\psi(x)\big) &&\text{（赝）矢量} \end{aligned}$$
>

## 13　电磁场问题

给自由 Dirac Eqn. 引入电磁相互作用。

## 局域 Gauge Invariance

$$
A_\mu=(A_0,\vec{A}),\qquad \vec{E}=-\nabla A_0-\frac{\partial\vec{A}}{\partial t},\qquad \vec{B}=\nabla\times\vec{A} .
$$

引入相互作用原则：保持局部规范不变性，**由最小电磁耦合引入相互作用**：

$$
\text{偏微分}\ \partial_\mu\ \longrightarrow\ \text{协变微分}\ D_\mu=\partial_\mu+ieA_\mu
$$

（类似机械动量 & 正则动量关系）

$$
\text{Dirac Eqn.}\quad (i\gamma^\mu D_\mu-m)\psi=0\ \Longleftrightarrow\ (i\gamma^\mu\partial_\mu-\underbrace{e\gamma^\mu A_\mu}_{\text{费米场与电磁场的作用}}-m)\psi=0
$$

其中“$-$”号来自 $i\times i=-1$；费米场为物质场，电磁场为规范场。

## Minimum Coupling

保证 $U(1)$ 局域变换下

$$
\psi(x)\to e^{ie\alpha(x)}\psi(x),\qquad A_\mu(x)\to A_\mu(x)-\partial_\mu\alpha(x)\quad\text{（非相对论规范变换推广）},
$$

此时 ① Dirac 方程不变；② $\vec{E}$、$\vec{B}$ 场强不变。

## 14　非相对论极限 & 电子自旋

对于电子，电荷为 $(-e)$：

$$
(i\gamma^\mu\partial_\mu+e\gamma^\mu A_\mu-m)\psi=0\qquad\text{（}+e=-(-e)\text{）}
$$

左乘 $\gamma_0$：

$$
\big(i\partial_t-\gamma_0\vec{\gamma}\cdot(\vec{p}+e\vec{A})+eA_0-m\gamma_0\big)\psi(x)=0 .
$$

对于定态波函数 $\psi(x)=\psi(\vec{x})e^{-iEt}$ （能量确定），代入，变为定态方程：

$$
\big(\gamma_0\vec{\gamma}\cdot(\vec{p}+e\vec{A})-eA_0+m\gamma_0\big)\psi(\vec{x})=E\psi(\vec{x}).
$$

过渡到非相对论：$E=\sqrt{m^2+\vec{p}^{\,2}}=E'+m$。将 $\psi$ 写为 2 分量形式 $\psi(\vec{x})=\begin{pmatrix}\varphi(\vec{x})\\\chi(\vec{x})\end{pmatrix}$。

**现在对 $\gamma^\mu$ 的矩阵表示换为 Pauli–Dirac 表示**： $\gamma_0=\begin{pmatrix}I&\\&-I\end{pmatrix}$，$\vec{\gamma}=\begin{pmatrix}0&\vec{\sigma}\\-\vec{\sigma}&0\end{pmatrix}$。从而 2 分量的定态方程为

$$
\left[\begin{pmatrix}I&\\&-I\end{pmatrix}\begin{pmatrix}0&\vec{\sigma}\\-\vec{\sigma}&0\end{pmatrix}\cdot(\vec{p}+e\vec{A})-eA_0+m\begin{pmatrix}I&\\&-I\end{pmatrix}\right]\begin{pmatrix}\varphi\\\chi\end{pmatrix} =E\begin{pmatrix}\varphi\\\chi\end{pmatrix}=(E'+m)\begin{pmatrix}\varphi\\\chi\end{pmatrix}
$$

$$
\Rightarrow\ \begin{cases} \vec{\sigma}\cdot(\vec{p}+e\vec{A})\chi-eA_0\varphi=E'\varphi & ①\\ \vec{\sigma}\cdot(\vec{p}+e\vec{A})\varphi-eA_0\chi-2m\chi=E'\chi & ② \end{cases} \qquad ②\Rightarrow\ \chi=\frac{\vec{\sigma}\cdot(\vec{p}+e\vec{A})\varphi}{2m+E'+eA_0}.
$$

非相对论极限 $2m\gg|E'+eA_0|$，保留至 $1/m$ 阶：

$$
\chi=\frac{\vec{\sigma}\cdot(\vec{p}+e\vec{A})}{2m}\varphi .
$$

从而 $\varphi$ 为主要分量，$\chi$ 为小分量，代回 ① 得

$$
\Big[\frac1{2m}\big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)\big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)-eA_0\Big]\varphi=E'\varphi .
$$

Pauli 矩阵的性质：$[\sigma_j,\sigma_k]=2i\varepsilon_{jkl}\sigma_l$，$\{\sigma_j,\sigma_k\}=2\delta_{jk}I$，

$$
\sigma_j\sigma_k=\frac12\big([\sigma_j,\sigma_k]+\{\sigma_j,\sigma_k\}\big)=\delta_{jk}I+i\varepsilon_{jkl}\sigma_l,
$$

$$
a_j\sigma_jb_k\sigma_k=a_jb_k(\sigma_j\sigma_k)=a_jb_k(\delta_{jk}I+i\varepsilon_{jkl}\sigma_l)=a_jb_jI+i\varepsilon_{jkl}a_jb_k\sigma_l .
$$

$$
\big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)\big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)=(\vec{p}+e\vec{A})^2\,I+i\big[(\vec{p}+e\vec{A})\times(\vec{p}+e\vec{A})\big]\cdot\vec{\sigma }.
$$

$\varepsilon_{jkl}a_ja_k=\frac12\varepsilon_{jkl}[a_j,a_k]$， $[p_i+eA_i,\,p_j+eA_j]=e(p_iA_j-p_jA_i)=-ie(\partial_iA_j-\partial_jA_i)=-ie\,\varepsilon_{ijk}(\nabla\times\vec{A})_k=-ie\,\varepsilon_{ijk}B_k$。

$$
\begin{aligned} \big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)\big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)&=(\vec{p}+e\vec{A})^2+\frac12\,e\,\varepsilon_{jkl}\varepsilon_{jkm}B_m\sigma_l \qquad\text{（}\delta_{kk}\delta_{lm}-\delta_{km}\delta_{lk}=2\delta_{lm}\text{）}\\ &=(\vec{p}+e\vec{A})^2+e\,\vec{\sigma}\cdot\vec{B} . \end{aligned}
$$

从而变为

> **【Pauli 方程】**
> 
> $$\Big[\frac1{2m}\big(\vec{p}-(-e)\vec{A}\big)^2-\Big(\frac{-e}{2m}\vec{\sigma}\Big)\cdot\vec{B}-eA_0\Big]\varphi=E'\varphi$$
>

得到 $g_s=2$。

## 15　中心场问题：SOC & Darwin 项的来源

$$
\text{自由粒子}\ \ \hat H=\gamma_0\vec{\gamma}\cdot\vec{p}+m\gamma_0,\qquad \text{引入相互作用}\ \ \hat H=\gamma_0\vec{\gamma}\cdot\vec{p}+m\gamma_0+V(\vec{r}).
$$

对于定态波函数 $\psi(x)=\psi(\vec{x})e^{-iEt}$，有

$$
\big(\gamma_0\vec{\gamma}\cdot\vec{p}+m\gamma_0+V(\vec{r})\big)\psi(\vec{x})=E\psi(\vec{x}).
$$

非相对论极限 $E=E'+m$，$\psi(\vec{x})=\begin{pmatrix}\varphi(\vec{x})\\\chi(\vec{x})\end{pmatrix}$；Pauli–Dirac 表象 $\gamma_0=\begin{pmatrix}I&\\&-I\end{pmatrix}$，$\vec{\gamma}=\begin{pmatrix}&\vec{\sigma}\\-\vec{\sigma}&\end{pmatrix}$。 **定态方程的 2 分量形式**：

$$
\begin{cases}\vec{\sigma}\cdot\vec{p}\,\chi=(E'-V)\varphi\\ \vec{\sigma}\cdot\vec{p}\,\varphi=(2m+E'-V)\chi\end{cases}
$$

非相对论极限 **$2m\gg|E'-V|$**：

$$
\chi=\frac{\vec{\sigma}\cdot\vec{p}}{2m}\varphi,\qquad \frac1{2m}(\vec{\sigma}\cdot\vec{p})^2\varphi=\frac{\vec{p}^{\,2}}{2m}\varphi=(E'-V)\varphi .
$$

$\frac1m$ 阶的定态方程：$\big(\frac{\vec{p}^{\,2}}{2m}+V\big)\varphi=E'\varphi$。

$\Rightarrow$ $\frac1{m^2}$ 阶定态方程：

$$
\chi=\frac{\vec{\sigma}\cdot\vec{p}}{2m+E'-V}\varphi=\frac1{2m}\Big(1-\frac{E'-V}{2m}\Big)(\vec{\sigma}\cdot\vec{p})\varphi,
$$

从而

$$
\frac1{2m}(\vec{\sigma}\cdot\vec{p})\Big(1-\frac{E'-V}{2m}\Big)(\vec{\sigma}\cdot\vec{p})\varphi=(E'-V)\varphi .
$$

由于 $[\hat{\vec{p}},V(\vec{r})]=-i\nabla V(\vec{r})$，计算 **$(\vec{\sigma}\cdot\vec{p})\big(\vec{\sigma}\cdot(1-\frac{E'-V}{2m})\vec{p}\big)$**。 Pauli 矩阵的性质：

$$
a_j\sigma_jb_k\sigma_k=a_jb_k(\sigma_j\sigma_k)=a_jb_k(\delta_{jk}I+i\varepsilon_{jkl}\sigma_l)=a_jb_jI+i\varepsilon_{jkl}a_jb_k\sigma_l
$$

<strong>（$a_jb_k$ 不可以对易，因为 $a$、$b$ 不同。）</strong>利用 $[V,p_j]=i(\nabla V)_j$：

$$
\begin{aligned} &p_j\sigma_j\Big[\Big(1-\frac{E'-V}{2m}\Big)p_k\Big]\sigma_k =p_j\Big(1-\frac{E'-V}{2m}\Big)p_j+i\varepsilon_{jkl}\,p_j\Big(1-\frac{E'-V}{2m}\Big)p_k\sigma_l\\ &=p_jp_j\Big(1-\frac{E'}{2m}\Big)+\frac{p_jVp_j}{2m}+i\varepsilon_{jkl}\,p_j\Big(1-\frac{E'-V}{2m}\Big)p_k\sigma_l\\ &=\vec{p}^{\,2}\Big(1-\frac{E'-V}{2m}\Big)+\frac i{2m}p_j(\partial_jV)+\frac i{2m}\varepsilon_{jkl}\,p_jVp_k\sigma_l\\ &=\vec{p}^{\,2}\Big(1-\frac{E'-V}{2m}\Big)+\frac1{2m}\big(\nabla^2V+i(\nabla V)\cdot\vec{p}\big)-\frac1{2m}\varepsilon_{jkl}\,p_j(\partial_kV)\sigma_l\\ &=\vec{p}^{\,2}\Big(1-\frac{E'-V}{2m}\Big)+\frac1{2m}\big(\nabla^2V+i(\nabla V)\cdot\vec{p}\big)-\frac1{2m}\vec{\sigma}\cdot\big(\vec{p}\times(\nabla V)\big). \end{aligned}
$$

中心势场 $\nabla V=\frac{\vec{r}}{r}\frac{dV}{dr}$：

$$
\begin{aligned} &=\vec{p}^{\,2}\Big(1-\frac{E'-V}{2m}\Big)+\frac1{2m}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)-\frac1{2m}\frac1r\frac{dV}{dr}\,\vec{\sigma}\cdot(\vec{p}\times\vec{r})\\ &=\vec{p}^{\,2}\Big(1-\frac{E'-V}{2m}\Big)+\frac1{2m}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)+\frac1{2m}\frac1r\frac{dV}{dr}\,\vec{\sigma}\cdot\vec{L} . \end{aligned}
$$

对于中心势场 $V(r)$：

$$
\Big[\frac{\vec{p}^{\,2}}{2m}+V-\underbrace{\frac{\vec{p}^{\,2}}{4m^2}(E'-V)}_{\text{代入 }\frac{\vec{p}^{\,2}}{2m}\varphi=(E'-V)\varphi}+\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L}+\frac1{4m^2}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)\Big]\varphi=E'\varphi
$$

（引入 $\frac1m$ 阶近似定态方程）得

> **【$1/m^2$ 阶定态方程（未归一化的大分量）】**
> 
> $$\Big[\frac{\vec{p}^{\,2}}{2m}+V-\underbrace{\frac{\vec{p}^{\,4}}{8m^3}}_{\text{动能相对论修正}}+\underbrace{\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L}}_{\text{自旋轨道耦合 SOC}}+\underbrace{\frac1{4m^2}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)}_{\text{Darwin 项}}\Big]\varphi=E'\varphi$$
>

**自动包含在 Dirac 方程中。**

## 问题：将 $\psi$ 归结为大分量 $\varphi$ 后，改变了波函数的归一化

$$
\begin{aligned} 1=\langle\psi|\psi\rangle&=\langle\varphi|\varphi\rangle+\langle\chi|\chi\rangle \simeq\langle\varphi|\varphi\rangle+\langle\varphi|\frac{\vec{\sigma}\cdot\vec{p}}{2m}\frac{\vec{\sigma}\cdot\vec{p}}{2m}|\varphi\rangle\\ &=\Big(1+\frac{p^2}{4m^2}\Big)\langle\varphi|\varphi\rangle\simeq\langle\varphi|\Big(1+\frac{p^2}{8m^2}\Big)\Big(1+\frac{p^2}{8m^2}\Big)|\varphi\rangle . \end{aligned}
$$

从而 $(1+\frac{p^2}{8m^2})|\varphi\rangle$ 才归一。令 $\psi=(1+\frac{p^2}{8m^2})\varphi$，$\varphi=(1-\frac{p^2}{8m^2})\psi$。代入得

$$
\Big[\frac{p^2}{2m}+V-\frac{p^4}{8m^3}+\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L}+\frac1{4m^2}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)\Big]\Big(1-\frac{p^2}{8m^2}\Big)\psi=E'\Big(1-\frac{p^2}{8m^2}\Big)\psi
$$

$\Downarrow$

$$
\Big[\frac{p^2}{2m}+V-\Big(\frac18+\frac1{16}\Big)\frac{p^4}{m^3}+\frac{(E'-V)p^2}{8m^2}+\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L} +\frac1{4m^2}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)\Big]\psi=E'\psi
$$

利用

$$
\text{}[V,p^2]=[V,\vec{p}]\cdot\vec{p}+\vec{p}\cdot[V,\vec{p}]=i\big[(\nabla V)\cdot\vec{p}+\vec{p}\cdot(\nabla V)\big]=\nabla^2V+2i(\nabla V)\cdot\vec{p}=\nabla^2V+2\frac{dV}{dr}\frac{\partial}{\partial r}\text{}
$$

取 $\frac{p^2}{m^2}(E'-V)\psi\approx\frac{p^4}{2m^3}\psi$：

$$
\Big[\frac{p^2}{2m}+V-\Big(\frac18+\frac1{16}\Big)\frac{p^4}{m^3}+\frac{p^4}{16m^3}-\frac1{4m^2}\frac{dV}{dr}\frac{\partial}{\partial r}+\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L} +\frac1{4m^2}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)\Big]\psi=E'\psi
$$

> **【Fine Structure】**
> 
> $$\Big(\frac{p^2}{2m}+V-\underbrace{\frac{p^4}{8m^3}}_{\text{相对论动能修正}}+\underbrace{\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L}}_{\text{SOC：对 }l\neq0\text{ 作用}}+\underbrace{\frac1{8m^2}\nabla^2V}_{\text{Darwin 项：对 }l=0\text{ 作用}}\Big)\psi=E'\psi$$
>

后三项构成 Fine Structure；Darwin 项对 Coulomb 势重要。

**SOC**：$\vec{s}=\frac{\vec{\sigma}}2$，从而写为

$$
\hat H_{\text{SOC}}=\frac1{2m^2}\frac1r\frac{dV}{dr}\,\vec{s}\cdot\vec{L}=\xi(r)\,\vec{s}\cdot\vec{L} .
$$

## 16　自由 Dirac 方程的平面波解

$$
(i\gamma^\mu\partial_\mu-m)\psi(x)=0
$$

之前已证明 $\psi(x)$ 旋量的各个分量均满足 K-G 方程，**有正负能平面波解**。令

$$
\psi_+(x)=u(p)e^{-ip^\mu x_\mu}\ \text{（正能量）},\qquad \psi_-(x)=v(p)e^{ip^\mu x_\mu}\ \text{（负能量）},
$$

$$
p^\mu=(p_0,\vec{p}),\ p_0=\sqrt{\vec{p}^{\,2}+m^2}.
$$

自旋结构包含在 $u(p)$、$v(p)$ 中。Plane wave $\to$ Dirac Eqn.：

$$
(\gamma^\mu p_\mu-m)u(p)=0,\qquad (\gamma^\mu p_\mu+m)v(p)=0 .
$$

粒子静止系 $p=(m,\vec{0})$：

$$
\Rightarrow\ (\gamma_0-1)u(m,\vec{0})=0,\qquad (\gamma_0+1)v(m,\vec{0})=0 .
$$

Pauli–Dirac 表象下 $\gamma_0=\begin{pmatrix}I&\\&-I\end{pmatrix}$，$\vec{\gamma}=\begin{pmatrix}0&\vec{\sigma}\\-\vec{\sigma}&0\end{pmatrix}$， 从而 $u(m,\vec{0})$ 与 $v(m,\vec{0})$ 分别有 2 个独立解：

$$
u_\uparrow(m,\vec{0})=\begin{pmatrix}1\\0\\0\\0\end{pmatrix},\quad u_\downarrow(m,\vec{0})=\begin{pmatrix}0\\1\\0\\0\end{pmatrix},\qquad v_\uparrow(m,\vec{0})=\begin{pmatrix}0\\0\\1\\0\end{pmatrix},\quad v_\downarrow(m,\vec{0})=\begin{pmatrix}0\\0\\0\\1\end{pmatrix}.
$$

换到运动系，Lorentz 变换：

$$
u_\alpha(p)=U\,u_\alpha(m,\vec{0}),\qquad v_\alpha(p)=V\,v_\alpha(m,\vec{0}),\qquad \alpha=\uparrow,\downarrow .
$$

代入 $u(p)$、$v(p)$ 满足的方程：

$$
(\gamma^\mu p_\mu-m)U\,u_\alpha(m,\vec{0})=0,\qquad (\gamma^\mu p_\mu+m)V\,v_\alpha(m,\vec{0})=0 .
$$

由于

$$
(\gamma^\mu p_\mu-m)(\gamma^\mu p_\mu+m)=(\gamma^\mu p_\mu+m)(\gamma^\mu p_\mu-m)=p^2-m^2=0\qquad\text{（}p^2=p_0^2-\vec{p}^{\,2}\text{）}
$$

$\Rightarrow$ $U=A(\gamma^\mu p_\mu+m)$，$V=B(\gamma^\mu p_\mu-m)$，$A$、$B$ 为常数。从而非静止系中

$$
u_\alpha(p)=A(\gamma^\mu p_\mu+m)\,u_\alpha(m,\vec{0}),\qquad v_\alpha(p)=B(\gamma^\mu p_\mu-m)\,v_\alpha(m,\vec{0}).
$$

正交归一条件要求

$$
\bar u_\alpha(p)u_\beta(p)=\delta_{\alpha\beta},\qquad \bar v_\alpha(p)v_\beta(p)=-\delta_{\alpha\beta},\qquad \bar u_\alpha(p)v_\beta(p)=0,\qquad \bar v_\alpha(p)u_\beta(p)=0 .
$$

$$
\begin{aligned} \bar u_\alpha(p)&=u_\alpha^\dagger(p)\gamma_0=A\,u_\alpha^\dagger(m,\vec{0})(\gamma_\mu^\dagger p^\mu+m)\gamma_0=A\,\bar u_\alpha(m,\vec{0})(\gamma^\mu p_\mu+m),\\ \bar v_\alpha(p)&=B\,\bar v_\alpha(m,\vec{0})(\gamma^\mu p_\mu-m). \end{aligned}
$$

从而

> **【归一化常数】**
> 
> $$A=-B=\frac1{\sqrt{2m(m+E)}}$$
>

这便解出了自由 Dirac Eqn. 的平面波解（正能量、负能量）。
