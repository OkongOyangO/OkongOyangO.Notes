---
title: "🥹量子场论note(1)｜自由场的量子化和传播子"
date: 2022-04-08T16:28:07+08:00
draft: false
math: true
tags: ["Quantum Field Theory", "Feynman Diagrams", "Handwritten Notes"]
categories: ["Physics Notes"]
---

QFT好难，尝试速成（

<!--more-->

本部分为速成开个头，主要速成一下量子场论的一些高量基础以及一些自由场的canonical quantization，即将经典场算符化，并引入基本对易关系，同时梳理了量子化后如何保持与Lorentz Invariance的consistency（特别是因果律），以及各种propagator的定义、物理含义、围道积分。

---

贴一个 [@潮汐](https://www.zhihu.com/people/598755911f31fc1a5bc3b2a7993b9230) 的QFT教材推荐～

[量子场论（QFT）书籍推荐及pdf资源](https://zhuanlan.zhihu.com/p/324029079)

**手写原稿 PDF：**[qft_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qft_01/qft_01_handwritten.pdf)

**LaTeX 排版 PDF：**[qft_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qft_01/qft_01_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/495216345>

---

## 1　Units & Scales

仅有 $L$、$M$、$T$ 3 种量纲。

$$
[c]=LT^{-1},\qquad [\hbar]=L^2MT^{-1},\qquad [G]=L^3M^{-1}T^{-2}.
$$

**自然单位**（natural unit）：$c=\hbar=1$ $\Rightarrow$ dimension 仅剩 $M$（mass）或 Energy 为独立量纲，均可用 eV 等来表述。

$$
\lambda=\frac{\hbar}{mc}:\quad [\lambda]=M^{-1}\ \longrightarrow\ \text{dimension 为 }-1;\qquad
   [X]=M^{d}\ \longrightarrow\ \text{dimension 为 }d;
$$

$$
G=\frac{\hbar c}{M_p^2}:\quad [G]=[c][\hbar]M^{-2}\ \longrightarrow\ \text{dimension 为 }-2 .
$$

对 $[G]$，将 $L^3T^{-2}$ 消去，唯一确定：

$$
[c]^{\nu_1}[\hbar]^{\nu_2}=L^3T^{-2}M^{d},\qquad \begin{cases}\nu_1+2\nu_2=3\\ -\nu_1-\nu_2=-2\end{cases}
$$

## 2　Classical Field Theory

$$
L(t)=\int d^3x\,\mathcal L(\phi_a,\partial_\mu\phi_a),\qquad S=\int_{t_1}^{t_2}dt\int d^3x\,\mathcal L=\int d^4x\,\mathcal L ,
$$

其中 $\mathcal L$ 为 **拉格朗日密度**（Lagrangian density）。

**Equation of motion：**

$$
\begin{aligned}
\delta S&=\int d^4x\,\delta\mathcal L(\phi_a,\partial_\mu\phi_a)
=\int d^4x\Big[\frac{\partial\mathcal L}{\partial\phi_a}\delta\phi_a+\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\delta(\partial_\mu\phi_a)\Big]\\
&=\int d^4x\Big[\frac{\partial\mathcal L}{\partial\phi_a}\delta\phi_a+\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\partial_\mu(\delta\phi_a)\Big]
\qquad\text{（分部积分）}\\
&=\int d^4x\Big[\frac{\partial\mathcal L}{\partial\phi_a}-\partial_\mu\Big(\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\Big)\Big]\delta\phi_a=0 .
\end{aligned}
$$

> **【Euler–Lagrange 方程】**
> 
> $$\frac{\partial\mathcal L}{\partial\phi_a}-\partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}=0$$
>
> 极值路径 = 经典路径。
>

**例 1** K-G Eqn.

$$
\mathcal L=\frac12(\partial_\mu\phi)(\partial^\mu\phi)-\frac12m^2\phi^2=\frac12\big(\dot\phi^2-(\nabla\phi)^2\big)-\frac12m^2\phi^2,
\qquad \frac12(\partial_\mu\phi)(\partial^\mu\phi)=\frac12(\partial_\mu\phi)\eta^{\mu\nu}(\partial_\nu\phi),
$$

$$
\frac{\partial\mathcal L}{\partial\phi}=-m^2\phi,\qquad \frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}=\eta^{\mu\nu}(\partial_\nu\phi)=\partial^\mu\phi
\qquad\Rightarrow\qquad \text{EOM：}(\partial_\mu\partial^\mu+m^2)\phi=0 .
$$

**例 2**

$$
\mathcal L=\frac{i}{2}(\psi^*\dot\psi-\dot\psi^*\psi)-\nabla\psi^*\cdot\nabla\psi-m\psi^*\psi,
$$

$$
\begin{gathered} \frac{\partial\mathcal L}{\partial\psi}=-\frac i2\dot\psi^*-m\psi^*,\quad \frac{\partial\mathcal L}{\partial\psi^*}=\frac i2\dot\psi-m\psi,\quad \\
\frac{\partial\mathcal L}{\partial\dot\psi}=\frac i2\psi^*,\quad \frac{\partial\mathcal L}{\partial\dot\psi^*}=-\frac i2\psi,\quad \\
\frac{\partial\mathcal L}{\partial(\partial_i\psi)}=-\partial_i\psi^*,\quad \frac{\partial\mathcal L}{\partial(\partial_i\psi^*)}=-\partial_i\psi . \end{gathered}
$$

$$
\begin{gathered} \text{EOM}\Rightarrow\ \Big(-\frac i2\dot\psi^*-m\psi^*\Big)-\partial_t\Big(\frac i2\psi^*\Big)-\partial_i(-\partial_i\psi^*)=-i\dot\psi^*-m\psi^*+\nabla^2\psi^*=0 \\
\ \Rightarrow\ -i\frac{\partial\psi^*}{\partial t}=(-\nabla^2+m)\psi^* , \end{gathered}
$$

$$
\text{Similarly}\qquad i\frac{\partial\psi}{\partial t}=(-\nabla^2+m)\psi .
$$

两式互为复共轭。

**例 3**

$$
\mathcal L=-\frac12(\partial_\mu A_\nu)(\partial^\mu A^\nu)+\frac12(\partial_\mu A^\mu)^2
$$

每个 $\nu$ 指标代表一个场，4 个方程。

$$
\frac{\partial\mathcal L}{\partial(\partial_\mu A_\nu)}=-\partial^\mu A^\nu+(\partial_\rho A^\rho)\eta^{\mu\nu},
$$

$$
\partial_\mu\Big(\frac{\partial\mathcal L}{\partial(\partial_\mu A_\nu)}\Big)=-\partial^2A^\nu+\partial^\nu(\partial_\mu A^\mu)=-\partial_\mu(\partial^\mu A^\nu-\partial^\nu A^\mu)\equiv-\partial_\mu F^{\mu\nu},
$$

$$
\frac{\partial\mathcal L}{\partial A_\nu}=0\quad\Rightarrow\quad\text{EOM：}\ \partial_\mu F^{\mu\nu}=0 .
$$

也可以用 $F_{\mu\nu}$ 作为场 $\Rightarrow$ $\mathcal L(F^{\mu\nu},\partial_\rho F^{\mu\nu})=-\frac14F_{\mu\nu}F^{\mu\nu}$，

$$
\frac{\partial\mathcal L}{\partial F_{\mu\nu}}=-\frac12F^{\mu\nu}=\partial_\rho\frac{\partial\mathcal L}{\partial(\partial_\rho F_{\mu\nu})}=0,
$$

但不反映 $F_{\mu\nu}=-F_{\nu\mu}$。

## Only local coupling

没有 $L=\int d^3x\,d^3y\,\phi(\vec x)\phi(\vec y)$ 项，可以有 $\delta(\vec x-\vec y)$、$\partial\delta(\vec x-\vec y)$、……

## 2.1　Lorentz Invariance

Lorentz 群元素作用于 vector，或作用于 field（scalar、spinor、vector），有不同 representation，从而有不同的变换方式。

- 作用在 vector 上最 familiar：$x^\mu\to(x')^\mu=\Lambda^\mu{}_\nu x^\nu$（作用后）。

- 作用在 scalar field 上：$\phi(x)\to\phi'(x)=\phi(\Lambda^{-1}x)$ （active transformation）； （passive：$\phi(x)\to\phi'(x)=\phi(\Lambda x)$）。

- 作用在 vector field 上：$A^\mu(x)\to A'^\mu(x)=\Lambda^\mu{}_\nu A^\nu(\Lambda^{-1}x)$。 $\Lambda^\mu{}_\nu$ 部分即正常的矢量变化（有限维群表示）；$(\Lambda^{-1}x)$ 部分与 scalar field 相同，为 active transformation。

- 作用在 spinor 上之后讨论。

> **【Lorentz invariance】**
>
> 若 $\phi(x)$ 为 EOM 的解，$\phi(\Lambda^{-1}x)$ 也为 EOM 的解。

**例 4** K-G Eqn.　 $\phi(x)\to\phi'(x)=\phi(\Lambda^{-1}x)$，则

$$
(\partial_\mu\phi)(x)\to(\partial_\mu\phi')(x)=\partial_\mu\big(\phi(\Lambda^{-1}x)\big)=(\Lambda^{-1})^\nu{}_\mu(\partial_\nu\phi)(y),\qquad y\equiv\Lambda^{-1}x,
$$

$$
\begin{aligned}
\mathcal L(x)=\frac12(\partial_\mu\phi)(\partial^\mu\phi)-\frac12m^2\phi^2\ \to\ \mathcal L'(x)&=\frac12(\partial_\mu\phi')(\partial^\mu\phi')-\frac12m^2\phi'^2\\
&=\frac12(\Lambda^{-1})^\rho{}_\mu(\partial_\rho\phi)(y)\,(\Lambda^{-1})^\sigma{}_\nu(\partial_\sigma\phi)(y)\,\eta^{\mu\nu}-\frac12m^2\phi^2(y)\\
&=\frac12(\partial_\rho\phi)(y)\,\eta^{\rho\sigma}(\partial_\sigma\phi)(y)-\frac12m^2\phi^2(y)=\mathcal L(\Lambda^{-1}x),
\end{aligned}
$$

其中用了 $\Lambda^\mu{}_\sigma\eta^{\sigma\tau}\Lambda^\nu{}_\tau=\eta^{\mu\nu}$。于是

$$
S=\int d^4x\,\mathcal L(x)\ \longrightarrow\ S'=\int d^4x\,\mathcal L(\Lambda^{-1}x)=\det\Lambda\,S=S .
$$

其他 Lorentz invariant objects：$\eta_{\mu\nu}$，$\epsilon_{\mu\nu\sigma\tau}$（全反对称张量），$\gamma_\mu$（gamma matrices）。

![图 1](/posts/qft-note-1/fig_1.png)

  
对矢量场作转动时，不仅改变场所在区域的位置，也改变矢量本身的取向。

## 2.2　Noether Thm

> **【Noether 定理】**
>
> continuous symmetry $\longrightarrow$ conserved current.

$\phi_a(x)\to\phi'_a(x)=\phi_a(x)+\delta\phi_a(x)$，若 $\delta\mathcal L=\partial_\mu F^\mu$（Lagrangian 可差散度项，从而 $\delta S=0$）。又

$$
\begin{aligned}
\delta\mathcal L&=\frac{\partial\mathcal L}{\partial\phi_a}\delta\phi_a+\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\partial_\mu(\delta\phi_a)\\
&=\Big[\frac{\partial\mathcal L}{\partial\phi_a}-\partial_\mu\Big(\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\Big)\Big]\delta\phi_a+\partial_\mu\Big(\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\delta\phi_a\Big)
\ \equiv\ \partial_\mu F^\mu\quad\text{（symmetry 要求）}.
\end{aligned}
$$

若 $\phi_a$ 满足 EOM，则

> **【守恒流】**
> 
> $$\partial_\mu\Big(\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\delta\phi_a-F^\mu\Big)=0\quad\Rightarrow\quad\partial_\mu j^\mu=0,\qquad j^\mu=\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\delta\phi_a-F^\mu .$$
>

对应守恒荷：$\partial j^0/\partial t+\nabla\cdot\vec j=0$，

$$
Q=\int_{\mathbb R^3}d^3x\,j^0\ \Rightarrow\ \frac{dQ}{dt}=\int_{\mathbb R^3}d^3x\,\frac{\partial j^0}{\partial t}=-\int_{\mathbb R^3}d^3x\,\nabla\cdot\vec j=-\oint\vec j\cdot d\vec S=0 .
$$

此为 global charge conservation，为 local charge conservation 的推论。

$$
\partial_\mu j^\mu=0\quad\Rightarrow\quad\text{变化}=\text{净流入}.
$$

**例 5** spacetime translation symmetry $\Rightarrow$ Energy-Momentum Tensor

$$
x^\nu\to x^\nu-\epsilon^\nu\ \ \text{（infinitesimal）},\qquad \phi_a(x)\to\phi_a(T^{-1}x)=\phi_a(x)+\epsilon^\nu\partial_\nu\phi_a(x)\ \ \text{（active representation）},
$$

$$
\mathcal L(x)\to\mathcal L(x)+\epsilon^\nu\partial_\nu\mathcal L(x)=\mathcal L(x)+\partial_\nu F^\nu,\qquad F^\nu=\epsilon^\nu\mathcal L(x).
$$

从而

$$
j^\mu=\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\delta\phi_a-F^\mu=\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}(\epsilon^\nu\partial_\nu\phi_a)-\epsilon^\mu\mathcal L(x).
$$

$\epsilon^\nu$ 可任取 $\Rightarrow$

> <strong>【</strong>能动张量<strong>（energy-momentum tensor）】</strong>
> 
> $$\begin{gathered} (j^\mu)_\nu=\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}(\partial_\nu\phi_a)-\delta^\mu{}_\nu\mathcal L\equiv T^\mu{}_\nu,\qquad \\ E=\int d^3x\,T^{00}\ \ \text{（total energy）},\quad P^i=\int d^3x\,T^{0i}\ \ \text{（total momentum）}. \end{gathered}$$
>

$T^{\mu\nu}$ 不一定为对称张量，但总能加一项 s.t. 变为对称张量：

$$
\Theta^{\mu\nu}=T^{\mu\nu}+\partial_\rho\Gamma^{\rho\mu\nu},\qquad \Gamma^{\rho\mu\nu}=-\Gamma^{\mu\rho\nu}\ \Rightarrow\ \partial_\mu\partial_\rho\Gamma^{\rho\mu\nu}=0,
$$

$\Gamma$ 为场的某个函数。

Trick：与 General Relativity 对比

$$
\Theta^{\mu\nu}=-\frac{2}{\sqrt{-g}}\frac{\partial(\sqrt{-g}\,\mathcal L)}{\partial g_{\mu\nu}}\bigg|_{g_{\mu\nu}=\eta_{\mu\nu}} .
$$

**例 6** Lorentz Transformation & Angular Momentum　 Infinitesimal Lorentz Transformation：$\Lambda^\mu{}_\nu=\delta^\mu{}_\nu+\omega^\mu{}_\nu$，

$$
\Lambda^\mu{}_\sigma\eta^{\sigma\tau}\Lambda^\nu{}_\tau=\eta^{\mu\nu}\ \Rightarrow\ (\delta^\mu{}_\sigma+\omega^\mu{}_\sigma)\eta^{\sigma\tau}(\delta^\nu{}_\tau+\omega^\nu{}_\tau)
=\eta^{\mu\nu}+(\omega^{\mu\nu}+\omega^{\nu\mu})+O(\omega^2)=\eta^{\mu\nu},
$$

$$
\Rightarrow\ \omega^{\mu\nu}+\omega^{\nu\mu}=0\quad\text{（反对称：3 rotation + 3 boost）}.
$$

$$
\phi(x)\to\phi'(x)=\phi(\Lambda^{-1}x)=\phi(x^\mu-\omega^\mu{}_\nu x^\nu)=\phi(x)\underbrace{-\,\omega^\mu{}_\nu x^\nu\partial_\mu\phi(x)}_{\delta\phi(x)},
$$

$$
\delta\mathcal L=\mathcal L(\Lambda^{-1}x)-\mathcal L(x)=-\omega^\mu{}_\nu x^\nu\partial_\mu\mathcal L=-\partial_\mu(\omega^\mu{}_\nu x^\nu\mathcal L)=\partial_\mu F^\mu,
$$

其中 $\partial_\mu(\omega^\mu{}_\nu x^\nu\mathcal L)=(\partial_\mu\omega^\mu{}_\nu)x^\nu\mathcal L+\omega^\mu{}_\nu\delta^\nu{}_\mu\mathcal L+\omega^\mu{}_\nu x^\nu\partial_\mu\mathcal L$：第一项 $\omega$ 与 $x_\mu$ 无关，为 0；第二项 $\omega^\mu{}_\mu=0$，因为反对称。

$$
\begin{aligned}
\Rightarrow\ j^\mu&=\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\delta\phi_a-F^\mu
=-\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\omega^\rho{}_\nu x^\nu\partial_\rho\phi+\omega^\mu{}_\nu x^\nu\mathcal L\\
&=-\omega^\rho{}_\nu\Big[\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\partial_\rho\phi-\delta^\mu{}_\rho\mathcal L\Big]x^\nu
=-\omega^\rho{}_\nu T^\mu{}_\rho x^\nu=-\omega_{\rho\nu}T^{\mu\rho}x^\nu\\
&=\frac12\big(-\omega_{\rho\nu}T^{\mu\rho}x^\nu-\omega_{\nu\rho}T^{\mu\nu}x^\rho\big)=\frac12\omega_{\rho\sigma}\big(x^\rho T^{\mu\sigma}-x^\sigma T^{\mu\rho}\big).
\end{aligned}
$$

每个 $\rho,\sigma$ 指标均对应一个守恒流：

> **【Lorentz 变换对应的守恒流】**
> 
> $$(\mathcal J^\mu)^{\rho\sigma}=x^\rho T^{\mu\sigma}-x^\sigma T^{\mu\rho}\quad\text{（对 }\rho\sigma\text{ 反对称）},\qquad \partial_\mu(\mathcal J^\mu)^{\rho\sigma}=0 .$$
>

- $\rho,\sigma=1,2,3$ $\to$ 角动量 $\vec L$ $\to$ 守恒荷：$\displaystyle Q^{ij}=\int d^3x\,\underbrace{(x^iT^{0j}-x^jT^{0i})}_{\vec x\times\vec p}$。

- boost $\to$ $\displaystyle Q^{0i}=\int d^3x\,(x^0T^{0i}-x^iT^{00})$，

$$
0=\frac{dQ^{0i}}{dt}=\int d^3x\,T^{0i}+t\int d^3x\,\frac{\partial T^{0i}}{\partial t}-\frac{d}{dt}\int d^3x\,x^iT^{00}
    =P^i+t\frac{dP^i}{dt}-\frac{d}{dt}\int d^3x\,x^iT^{00}.
$$

$P^i$ conserved $\Rightarrow$ $\dfrac{dP^i}{dt}=0$，$P^i=\text{const}$ $\Rightarrow$

$$
\underbrace{\frac{d}{dt}}_{\text{变化率}}\underbrace{\int d^3x\,x^iT^{00}}_{\text{质心位置}}=\underbrace{P^i=\text{const}}_{\text{总动量}} .
$$

## Internal Symmetry of complex scalar field

$$
\mathcal L=\partial_\mu\psi^*\partial^\mu\psi-V(|\psi|^2),\qquad \psi\to e^{i\alpha}\psi,\quad \delta\psi=i\alpha\psi,\quad \delta\mathcal L=0,
$$

$$
\Rightarrow\ \text{conserved current：}\ j^\mu=i(\partial^\mu\psi^*)\psi-i\psi^*(\partial^\mu\psi).
$$

## Non-Abelian Internal Symmetry

$\to$ global symmetry，与 local gauge symmetry 区别开。

$$
\mathcal L=\frac12\sum_{a=1}^N\partial_\mu\phi_a\partial^\mu\phi_a-\frac12\sum_{a=1}^Nm^2\phi_a^2-g\Big(\sum_{a=1}^N\phi_a^2\Big)^2,
$$

在 $SO(N)$ 群作用下不变，e.g. Isospin。

## Trick of internal symmetry-induced conserved current

$\delta\psi=\alpha\psi$，$\alpha$ 为与 $x$ 无关的常数。可令 $\delta\psi=\alpha(x)\psi$ $\Rightarrow$（化为此形式）$\delta\mathcal L=(\partial_\mu\alpha)h^\mu(\phi)$，则 $j^\mu=h^\mu$。

## 3　Free Field Quantization

<strong></strong>正则量子化<strong>（canonical quantization）</strong>：

$$
[q_a,q_b]=[p^a,p^b]=0,\qquad [q_a,p^b]=i\delta_a^b
$$

$\downarrow$ Generalize（未考虑 Lorentz invariance；Schrödinger Picture）

> **【等时对易关系】**
> 
> $$[\phi_a(\vec x),\phi_b(\vec y)]=[\pi^a(\vec x),\pi^b(\vec y)]=0,\qquad [\phi_a(\vec x),\pi^b(\vec y)]=i\delta^{(3)}(\vec x-\vec y)\,\delta_a^b .$$
>

$\vec x$、$\vec y$ 也是 index。

K-G eqn.：$\partial_\mu\partial^\mu\phi+m^2\phi=0$，代入 $\displaystyle\phi=\int\frac{d^3p}{(2\pi)^3}e^{i\vec p\cdot\vec x}\phi(\vec p,t)$：

$$
\Big(\frac{\partial^2}{\partial t^2}+(\vec p^{\,2}+m^2)\Big)\phi(\vec p,t)=0,\qquad \omega_{\vec p}=+\sqrt{\vec p^{\,2}+m^2}.
$$

## 3.1　Free Scalar Field Quantization

（free theory 可用 FT 对角化）

> **【自由标量场的模式展开（Schrödinger picture）】**
> 
> $$\phi(\vec x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2\omega_{\vec p}}}\big[a_{\vec p}e^{i\vec p\cdot\vec x}+a_{\vec p}^\dagger e^{-i\vec p\cdot\vec x}\big],\qquad \pi(\vec x)=\int\frac{d^3p}{(2\pi)^3}(-i)\sqrt{\frac{\omega_{\vec p}}{2}}\big[a_{\vec p}e^{i\vec p\cdot\vec x}-a_{\vec p}^\dagger e^{-i\vec p\cdot\vec x}\big],$$
> 
> $$\phi,\pi\ \text{满足的对易关系}\iff [a_{\vec p},a_{\vec q}]=[a_{\vec p}^\dagger,a_{\vec q}^\dagger]=0,\qquad [a_{\vec p},a_{\vec q}^\dagger]=(2\pi)^3\delta^{(3)}(\vec p-\vec q).$$
>

$\frac{1}{\sqrt{2\omega_{\vec p}}}$、$\sqrt{\omega_{\vec p}/2}$ 这两个因子，之后会看到为 Lorentz invariant measure。

**Hamiltonian.**

$$
\pi^a(x)=\frac{\partial\mathcal L}{\partial\dot\phi_a},\qquad \mathcal H=\pi^a(x)\dot\phi_a(x)-\mathcal L(x),\qquad H=\int d^3x\,\mathcal H .
$$

free scalar field：$\mathcal L=\frac12(\partial_\mu\phi)(\partial^\mu\phi)-\frac12m^2\phi^2$，$\pi=\dfrac{\partial\mathcal L}{\partial\dot\phi}=\dot\phi$，$\mathcal H=\frac12\big[\pi^2+(\nabla\phi)^2+m^2\phi^2\big]$。

$$
\begin{aligned}
H=\int d^3x\,\mathcal H&=\frac12\int d^3x\,\big[\pi^2+(\nabla\phi)^2+m^2\phi^2\big]\\
&=\frac12\int\frac{d^3x\,d^3p\,d^3q}{(2\pi)^6}\Big[-\frac{\sqrt{\omega_{\vec p}\omega_{\vec q}}}{2}(a_{\vec p}e^{i\vec p\cdot\vec x}-a_{\vec p}^\dagger e^{-i\vec p\cdot\vec x})(a_{\vec q}e^{i\vec q\cdot\vec x}-a_{\vec q}^\dagger e^{-i\vec q\cdot\vec x})\\
&\qquad+\frac{1}{2\sqrt{\omega_{\vec p}\omega_{\vec q}}}(i\vec p\,a_{\vec p}e^{i\vec p\cdot\vec x}-i\vec p\,a_{\vec p}^\dagger e^{-i\vec p\cdot\vec x})\cdot(i\vec q\,a_{\vec q}e^{i\vec q\cdot\vec x}-i\vec q\,a_{\vec q}^\dagger e^{-i\vec q\cdot\vec x})\\
&\qquad+\frac{m^2}{2\sqrt{\omega_{\vec p}\omega_{\vec q}}}(a_{\vec p}e^{i\vec p\cdot\vec x}+a_{\vec p}^\dagger e^{-i\vec p\cdot\vec x})(a_{\vec q}e^{i\vec q\cdot\vec x}+a_{\vec q}^\dagger e^{-i\vec q\cdot\vec x})\Big]
\end{aligned}
$$

继续化简：

$$
\begin{aligned}
H&=\frac14\int\frac{d^3p}{(2\pi)^3}\frac{1}{\omega_{\vec p}}\Big[\underbrace{(-\omega_{\vec p}^2+\vec p^{\,2}+m^2)}_{=0,\ \omega_{\vec p}^2=m^2+\vec p^{\,2}}(a_{\vec p}a_{-\vec p}+a_{\vec p}^\dagger a_{-\vec p}^\dagger)
+(\omega_{\vec p}^2+\vec p^{\,2}+m^2)(a_{\vec p}a_{\vec p}^\dagger+a_{\vec p}^\dagger a_{\vec p})\Big]\\
&=\frac12\int\frac{d^3p}{(2\pi)^3}\omega_{\vec p}\big[a_{\vec p}a_{\vec p}^\dagger+a_{\vec p}^\dagger a_{\vec p}\big]
=\int\frac{d^3p}{(2\pi)^3}\omega_{\vec p}\Big[a_{\vec p}^\dagger a_{\vec p}+\frac12(2\pi)^3\delta^{(3)}(0)\Big],
\end{aligned}
$$

$$
(2\pi)^3\delta^{(3)}(0)=\lim_{L\to\infty}\int_{-L/2}^{L/2}d^3x\,e^{i\vec x\cdot\vec p}\Big|_{\vec p=0}=\lim_{L\to\infty}\int_{-L/2}^{L/2}d^3x=V .
$$

energy density：$\displaystyle\mathcal E_0=\frac{E_0}{V}=\int\frac{d^3p}{(2\pi)^3}\frac12\omega_{\vec p}$。 此时仍有发散，应引入 high-energy cut off，因为场论忽略了 short-distance info.

<strong></strong>正规排序<strong>（normal ordering）</strong>：$:\phi_1(\vec x_1)\cdots\phi_n(\vec x_n):$ 将湮灭算符右移，产生算符左移。

## 3.2　The Casimir Effect

![图 2](/posts/qft-note-1/fig_2.png)

能量面密度：

$$
\frac{E(d)}{A}=\sum_{n=1}^\infty\int\frac{dp_y\,dp_z}{(2\pi)^2}\,\frac12\sqrt{\Big(\frac{n\pi}{d}\Big)^2+p_y^2+p_z^2}\quad\text{（发散）},
$$

$$
E=E(d)+E(L-d).
$$

引入 cutoff：

$$
\frac{E(d)}{A}=\lim_{a\to0^+}\sum_{n=1}^\infty\int\frac{dp_y\,dp_z}{(2\pi)^2}\,\frac12\sqrt{\Big(\frac{n\pi}{d}\Big)^2+p_y^2+p_z^2}\ e^{-a\sqrt{(n\pi/d)^2+p_y^2+p_z^2}} .
$$

不妨考察 1d 情形：

$$
\begin{aligned}
E_{1D}(d)&=\lim_{a\to0^+}\frac{\pi}{2d}\sum_{n=1}^\infty n\,e^{-an\pi/d}
=\lim_{a\to0^+}-\frac12\frac{\partial}{\partial a}\sum_{n=1}^\infty e^{-an\pi/d}
=\lim_{a\to0^+}-\frac12\frac{\partial}{\partial a}\frac{1}{1-e^{-a\pi/d}}\\
&=\lim_{a\to0^+}\Big[\frac{d}{2\pi a^2}-\frac{\pi}{24d}+O(a^2)\Big],
\end{aligned}
$$

$$
E_{1D}=E_{1D}(d)+E_{1D}(L-d)=\frac{L}{2\pi a^2}-\frac{\pi}{24}\Big(\frac1d+\frac{1}{L-d}\Big)+O(a^2).
$$

> **【Casimir force（1d）】**
> 
> $$F=-\frac{\partial}{\partial d}E_{1D}=-\frac{\pi}{24d^2}+\cdots$$
>

Differences in energy of vacuum fluctuations can be measured.

## 3.3　Particles

$$
H=\int\frac{d^3p}{(2\pi)^3}\omega_{\vec p}\Big[a_{\vec p}^\dagger a_{\vec p}+\frac12(2\pi)^3\delta^{(3)}(0)\Big]
$$

易得 $[H,a_{\vec p}^\dagger]=\omega_{\vec p}a_{\vec p}^\dagger$，$[H,a_{\vec p}]=-\omega_{\vec p}a_{\vec p}$。令 $|\vec p\rangle=a_{\vec p}^\dagger|0\rangle$，则 $H|\vec p\rangle=\omega_{\vec p}|\vec p\rangle$： momentum eigenstate of a single particle of mass $m$。

total momentum operator：$\displaystyle P^i=-\int d^3x\,\dot\phi\,\partial_i\phi$（能动张量对应守恒荷），

$$
\hat{\vec P}=-\int d^3x\,\hat\pi\nabla\hat\phi=\int\frac{d^3p}{(2\pi)^3}\vec p\,a_{\vec p}^\dagger a_{\vec p},\qquad\text{从而}\quad \hat{\vec P}|\vec p\rangle=\vec p|\vec p\rangle.
$$

total angular momentum：$J^i=\epsilon^{ijk}\int d^3x\,(\mathcal J^0)^{jk}$，$J^i|\vec p=0\rangle=0$：no internal A.M.

## 3.4　Relativistic Normalization

（Lorentz invariance）

$$
\begin{gathered} \langle\vec p|\vec q\rangle=(2\pi)^3\delta^{(3)}(\vec p-\vec q)\quad\text{常见，但非 Lorentz invariant};\qquad \\
\langle\vec p|\vec q\rangle=\langle 0|a_{\vec p}a_{\vec q}^\dagger|0\rangle=[a_{\vec p},a_{\vec q}^\dagger]\quad\text{这是 Bose commutation 要求的}. \end{gathered}
$$

Lorentz Transformation：$p^\mu\to(p')^\mu=\Lambda^\mu{}_\nu p^\nu$，$\vec p\to\vec p\,{}'$。其实只要 $|\vec p\rangle\propto a_{\vec p}^\dagger|0\rangle$（之后 redefine）。

不妨取 boost：$p_3'=\gamma(p_3+\beta E)$，$E'=\gamma(E+\beta p_3)$。由 $\delta(f(x)-f(x_0))=\frac{1}{|f'(x_0)|}\delta(x-x_0)$，

$$
\begin{aligned}
\delta^{(3)}(\vec p-\vec q)\ \longrightarrow\ \delta^{(3)}(\vec p\,{}'-\vec q\,{}')\cdot\frac{dp_3'}{dp_3}
&=\delta^{(3)}(\vec p\,{}'-\vec q\,{}')\cdot\gamma\Big(1+\beta\frac{dE}{dp_3}\Big)\\
&=\delta^{(3)}(\vec p\,{}'-\vec q\,{}')\cdot\frac{\gamma}{E}(E+\beta p_3)=\delta^{(3)}(\vec p\,{}'-\vec q\,{}')\frac{E'}{E},
\end{aligned}
$$

其中 $E=\sqrt{\vec p^{\,2}+m^2}$，$\dfrac{dE}{dp_3}=\dfrac{p_3}{E}$。则不妨令

> **【Relativistic normalization】**
> 
> $$|\vec p\rangle=\sqrt{2E_{\vec p}}\,a_{\vec p}^\dagger|0\rangle,\qquad \langle\vec p|\vec q\rangle=2E_{\vec p}(2\pi)^3\delta^{(3)}(\vec p-\vec q).$$
>

原先有 $\displaystyle(\mathbb 1)_{\text{1-particle}}=\int\frac{d^3p}{(2\pi)^3}|\vec p\rangle\langle \vec p|=\int\frac{d^3p}{(2\pi)^3}a_{\vec p}^\dagger|0\rangle\langle 0|a_{\vec p}$。

$$
U(\Lambda)|\vec p\rangle=|\Lambda\vec p\rangle=U(\Lambda)\sqrt{2E_{\vec p}}\,a_{\vec p}^\dagger|0\rangle=\sqrt{2E_{\Lambda\vec p}}\,a_{\Lambda\vec p}^\dagger|0\rangle,
$$

作用在 $a_{\vec p}^\dagger$ 上：$\displaystyle U(\Lambda)a_{\vec p}^\dagger U^{-1}(\Lambda)=\sqrt{\frac{E_{\Lambda\vec p}}{E_{\vec p}}}\,a_{\Lambda\vec p}^\dagger$。

Redefine 后有（此时 $|\vec p\rangle=\sqrt{2E_{\vec p}}a_{\vec p}^\dagger|0\rangle$）

$$
(\mathbb 1)_{\text{1-particle}}=\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}|\vec p\rangle\langle \vec p|.
$$

事实上

$$
\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}=\int\frac{d^4p}{(2\pi)^4}(2\pi)\delta(p^2-m^2)\Big|_{p^0>0}
$$

是一个 Lorentz invariant 的 3 重积分。

## 3.5　Heisenberg Picture

$$
\phi_H(x)=\phi(\vec x,t)=e^{iHt}\phi_S(\vec x)e^{-iHt}.
$$

利用 $Ha_{\vec p}=a_{\vec p}(H-E_{\vec p})$，$H^na_{\vec p}=a_{\vec p}(H-E_{\vec p})^n$：

$$
e^{iHt}a_{\vec p}e^{-iHt}=e^{-iE_{\vec p}t}a_{\vec p},\qquad e^{iHt}a_{\vec p}^\dagger e^{-iHt}=e^{+iE_{\vec p}t}a_{\vec p}^\dagger ,
$$

> **【Heisenberg picture 中的自由标量场】**
> 
> $$\phi(\vec x,t)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\big(a_{\vec p}e^{-ip_\mu x^\mu}+a_{\vec p}^\dagger e^{ip_\mu x^\mu}\big)\Big|_{p^0=E_{\vec p}},\qquad \pi(\vec x,t)=\frac{\partial}{\partial t}\phi(\vec x,t).$$
>

## 3.6　Complex Scalar Field

$$
\mathcal L=\partial_\mu\psi^*\partial^\mu\psi-M^2\psi^*\psi\quad\Rightarrow\quad\text{EOM：}\ \partial_\mu\partial^\mu\psi+M^2\psi=0,\quad \partial_\mu\partial^\mu\psi^*+M^2\psi^*=0 .
$$

守恒荷：

$$
Q=i\int d^3x\,(\dot\psi^*\psi-\psi^*\dot\psi)=i\int d^3x\,(\pi\psi-\psi^*\pi^*)\ \xrightarrow{\ \text{Quantization}\ }\ Q=\int\frac{d^3p}{(2\pi)^3}\big(c_{\vec p}^\dagger c_{\vec p}-b_{\vec p}^\dagger b_{\vec p}\big).
$$

Schrödinger Eqn. 此时的 F.T.（有 particle & anti-particle 2 种粒子）：

> **【复标量场的模式展开】**
> 
> $$\hat\psi(\vec x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\big(b_{\vec p}e^{+i\vec p\cdot\vec x}+c_{\vec p}^\dagger e^{-i\vec p\cdot\vec x}\big),\qquad \hat\psi^\dagger(\vec x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\big(b_{\vec p}^\dagger e^{-i\vec p\cdot\vec x}+c_{\vec p}e^{+i\vec p\cdot\vec x}\big),$$
> 
> $$\hat\pi(\vec x)=\int\frac{d^3p}{(2\pi)^3}\,i\sqrt{\frac{E_{\vec p}}{2}}\big(b_{\vec p}^\dagger e^{-i\vec p\cdot\vec x}-c_{\vec p}e^{+i\vec p\cdot\vec x}\big),\qquad \hat\pi^\dagger(\vec x)=\int\frac{d^3p}{(2\pi)^3}(-i)\sqrt{\frac{E_{\vec p}}{2}}\big(b_{\vec p}e^{+i\vec p\cdot\vec x}-c_{\vec p}^\dagger e^{-i\vec p\cdot\vec x}\big).$$
>

从而有

$$
[\psi(\vec x),\pi(\vec y)]=i\delta^{(3)}(\vec x-\vec y),\qquad [\psi(\vec x),\pi^\dagger(\vec y)]=0,\qquad [\psi(\vec x),\psi(\vec y)]=[\psi(\vec x),\psi^\dagger(\vec y)]=0 .
$$

$b$、$c$ 为 2 种不同粒子的产生湮灭算符。

## 3.7　Causality

causal：$[O_1(x),O_2(y)]=0$ if $(x-y)^2<0$（间隔类空）。

对 Klein-Gordon Field，不妨令 $\displaystyle\phi=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\big(a_{\vec p}e^{-ip_\mu x^\mu}+a_{\vec p}^\dagger e^{ip_\mu x^\mu}\big)\Big|_{p^0=E_{\vec p}}$，

$$
\begin{aligned}
\Delta(x-y)=[\phi(x),\phi(y)]
&=\int\frac{d^3p\,d^3q}{(2\pi)^6}\frac{1}{\sqrt{2E_{\vec p}}}\frac{1}{\sqrt{2E_{\vec q}}}\big[a_{\vec p}e^{-ip\cdot x}+a_{\vec p}^\dagger e^{+ip\cdot x},\ a_{\vec q}e^{-iq\cdot y}+a_{\vec q}^\dagger e^{+iq\cdot y}\big]\\
&=\int\frac{d^3p\,d^3q}{(2\pi)^6}\frac{1}{\sqrt{2E_{\vec p}}}\frac{1}{\sqrt{2E_{\vec q}}}\Big([a_{\vec p},a_{\vec q}^\dagger]e^{i(q\cdot y-p\cdot x)}+[a_{\vec p}^\dagger,a_{\vec q}]e^{i(p\cdot x-q\cdot y)}\Big)\\
&=\int\underbrace{\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}}_{\text{Lorentz invariant measure}}\big(e^{-ip\cdot(x-y)}-e^{ip\cdot(x-y)}\big)\qquad\text{（Lorentz invariant）},
\end{aligned}
$$

其中 $[a_{\vec p},a_{\vec q}^\dagger]=(2\pi)^3\delta^{(3)}(\vec p-\vec q)$。

1.  $x-y=(t,0,0,0)$：$\displaystyle\Delta(x-y)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}\big(e^{-iE_{\vec p}t}-e^{iE_{\vec p}t}\big)\sim e^{-imt}-e^{imt}$，doesn’t vanish。

2.  $(x-y)^2=-|\vec x-\vec y|^2<0$（取 $x^0=y^0$）：

$$
\begin{gathered} \Delta(x-y)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{2\sqrt{\vec p^{\,2}+m^2}}\big(e^{i\vec p\cdot(\vec x-\vec y)}-e^{-i\vec p\cdot(\vec x-\vec y)}\big) \\
      =\int\frac{d^3p}{(2\pi)^3}\frac{1}{2\sqrt{\vec p^{\,2}+m^2}}\big(e^{i\vec p\cdot(\vec x-\vec y)}-e^{i\vec p\cdot(\vec x-\vec y)}\big)=0 . \end{gathered}
$$

第二步对第二项作 $\vec p\to-\vec p$。

由 $\Delta(x-y)$ 的 Lorentz 不变性，所有 $(x-y)^2<0$ 均有 $\Delta(x-y)=0$。

## 3.8　Propagator

（Heisenberg Picture）粒子从 $y$ 传播到 $x$ 的振幅为 $\langle 0|\phi(x)\phi(y)|0\rangle$。 对 free real scalar field，$\phi=\phi^\dagger$，相当于 $y$ 处产生，$x$ 处湮灭。

Define：

> **【$D(x-y)$】**
> 
> $$D(x-y)=\langle 0|\phi(x)\phi(y)|0\rangle=\int\frac{d^3p\,d^3p'}{(2\pi)^6}\frac{1}{\sqrt{4E_{\vec p}E_{\vec p\,{}'}}}\langle 0|a_{\vec p}a_{\vec p\,{}'}^\dagger|0\rangle e^{-ip\cdot x+ip'\cdot y} =\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}e^{-ip\cdot(x-y)} .$$
>

$(x-y)^2<0$ $\Rightarrow$ $D(x-y)\sim e^{-m|\vec x-\vec y|}$，有可能 leak out？

$$
[\phi(x),\phi(y)]=D(x-y)-D(y-x)=0
$$

（若 $x\to y$ 传播，则有相同概率幅的 $y\to x$ 传播以抵消）

<strong>causality 应由 commutator 来反映！</strong>对于 complex field，有 $[\psi(x),\psi^\dagger(y)]=0$，$(x-y)^2<0$。

## Lightcone View

Lorentz Transform 可在双曲面上移动。$(x-y)^2<0$ 时，有 Lorentz Transform 可将 $x-y\to-(x-y)$，从而抵消振幅； 而 $(x-y)^2>0$ 时，则无法抵消！

![图 3](/posts/qft-note-1/fig_3.png)

  

## 3.9　Feynman Propagator

$$
\Delta_F(x-y)=\langle 0|T\phi(x)\phi(y)|0\rangle=\begin{cases}\langle 0|\phi(x)\phi(y)|0\rangle, & x^0>y^0\\ \langle 0|\phi(y)\phi(x)|0\rangle, & x^0< y^0\end{cases}
=\begin{cases}D(x-y), & x^0>y^0\\ D(y-x), & x^0< y^0\end{cases}
$$

给出从先到后的 amplitude。可用 F.T. 形式写出：

> **【Feynman propagator】**
> 
> $$\begin{gathered} \Delta_F(x-y)=\int\frac{d^4p}{(2\pi)^4}\frac{i}{p^2-m^2}e^{-ip\cdot(x-y)}\ \ \text{（围道如左下图）} \\ =\int\frac{d^4p}{(2\pi)^4}\frac{i}{p^2-m^2+i\epsilon}e^{-ip\cdot(x-y)}\ \ \text{（极点如右下图）}. \end{gathered}$$
>

![图 4](/posts/qft-note-1/fig_4.png)

## 3.10　围道选取

$[\phi(x),\phi(y)]$ 为 c-number。令 $x^0>y^0$。

$$
\begin{aligned}
[\phi(x),\phi(y)]=\langle 0|[\phi(x),\phi(y)]|0\rangle
&=\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}\big(e^{-ip\cdot(x-y)}-e^{ip\cdot(x-y)}\big)\\
&=\int\frac{d^3p}{(2\pi)^3}\Big\{\frac{1}{2E_{\vec p}}e^{-ip\cdot(x-y)}\Big|_{p^0=E_{\vec p}}+\frac{1}{-2E_{\vec p}}e^{-ip\cdot(x-y)}\Big|_{p^0=-E_{\vec p}}\Big\}\\
&=\int\frac{d^3p}{(2\pi)^3}\int\frac{dp^0}{2\pi i}\frac{-1}{p^2-m^2}e^{-ip\cdot(x-y)}\quad\text{（留数定理）}\\
&=\int\frac{d^4p}{(2\pi)^4}\frac{i}{p^2-m^2}e^{-ip\cdot(x-y)},
\end{aligned}
$$

第二行：化为 delta-function 再展开；第三行：留数定理，应当定义好围道。其中 $p^0$ 积分为

$$
-\sum_{z_0\in\text{极点}}\operatorname{Res}f(z_0)
=+\lim_{p^0\to E_{\vec p}}(p^0-E_{\vec p})\frac{e^{-ip\cdot(x-y)}}{(p^0-E_{\vec p})(p^0+E_{\vec p})}
+\lim_{p^0\to-E_{\vec p}}(p^0+E_{\vec p})\frac{e^{-ip\cdot(x-y)}}{(p^0-E_{\vec p})(p^0+E_{\vec p})} .
$$

由此：$x^0>y^0$ 取下半围道（包含 2 个极点）；$x^0< y^0$ 取上半围道（不包含极点）$\Rightarrow 0$。

![图 5](/posts/qft-note-1/fig_5.png)

> **【Retarded propagator】**
> 
> $$D_R(x-y)\equiv\theta(x^0-y^0)\langle 0|[\phi(x),\phi(y)]|0\rangle=\theta(x^0-y^0)\big[D(x-y)-D(y-x)\big].$$
>

![图 6](/posts/qft-note-1/fig_6.png)

![图 7](/posts/qft-note-1/fig_7.png)

![图 8](/posts/qft-note-1/fig_8.png)

上半（大圆弧）自动对应 $x^0< y^0$，且积分 $\to0$；下半反之。故仅有 Re $p^0$ 轴上的。

## 3.11　Propagator in Momentum-Energy Space

$$
D_{R/A/F}(x-y)=\int\frac{d^4p}{(2\pi)^4}e^{-ip\cdot(x-y)}\tilde D_{R/A/F}(p),\qquad \tilde D_{R/A/F}(p)=\frac{i}{p^2-m^2}.
$$

但还与围道有关。引入 Feynman Prescription s.t. 围道均为实轴：

![图 9](/posts/qft-note-1/fig_9.png)

$$
\begin{aligned}
\tilde D_R&=\frac{i}{(p^0-E_{\vec p}+i\epsilon)(p^0+E_{\vec p}+i\epsilon)},&& \text{分母}=p_0^2-E_{\vec p}^2+2ip^0\epsilon\quad\text{depends on sign of }p^0\text{},\\
\tilde D_A&=\frac{i}{(p^0-E_{\vec p}-i\epsilon)(p^0+E_{\vec p}-i\epsilon)},&& \text{分母}=p_0^2-E_{\vec p}^2-2ip^0\epsilon\quad\text{depends on sign of }p^0\text{},\\
\tilde D_F&=\frac{i}{(p^0-E_{\vec p}+i\epsilon)(p^0+E_{\vec p}-i\epsilon)},&& \text{分母}=p_0^2-(E_{\vec p}-i\epsilon)^2\\
&&&\phantom{\text{分母}}=p_0^2-E_{\vec p}^2+2i\epsilon E_{\vec p}+O(\epsilon^2)\quad\text{always positive}.
\end{aligned}
$$

## 3.12　Propagators as Green Function

> **【传播子是 K-G 算符的 Green 函数】**
> 
> $$\begin{gathered} (\partial^2+m^2)D(x-y)=\int\frac{d^4p}{(2\pi)^4}\frac{i}{p^2-m^2}(\partial^2+m^2)e^{-ip\cdot(x-y)} \\ =-i\int\frac{d^4p}{(2\pi)^4}\frac{p^2-m^2}{p^2-m^2}e^{-ip\cdot(x-y)}=-i\delta^{(4)}(x-y). \end{gathered}$$
>

## 4　Dirac Spinor

类比 3D Rotation $\to$ 生成元：角动量 $J^{ij}=-i(x^i\partial^j-x^j\partial^i)$。

4D Lorentz Transformation $\to$ 生成元：$J^{\mu\nu}=-i(x^\mu\partial^\nu-x^\nu\partial^\mu)$，对易关系：

> **【Lorentz algebra】**
> 
> $$[J^{\mu\nu},J^{\rho\sigma}]=i\big(g^{\nu\rho}J^{\mu\sigma}-g^{\mu\rho}J^{\nu\sigma}-g^{\nu\sigma}J^{\mu\rho}+g^{\mu\sigma}J^{\nu\rho}\big).$$
>

## One example for such a representation

$$
(\mathcal J^{\mu\nu})_{\alpha\beta}=i\big(\delta^\mu_\alpha\delta^\nu_\beta-\delta^\mu_\beta\delta^\nu_\alpha\big)\quad\text{（}4\times4\text{ matrix）}
$$

满足上述对易关系。从而 infinitesimal L.T. of 4-vector：

$$
V^\alpha\to\Big(\delta^\alpha{}_\beta-\frac i2\omega_{\mu\nu}(\mathcal J^{\mu\nu})^\alpha{}_\beta\Big)V^\beta .
$$

$$
\begin{gathered} \omega_{12}=-\omega_{21}=\theta:\ \ V\to\begin{pmatrix}1&&&\\&1&-\theta&\\&\theta&1&\\&&&1\end{pmatrix}V\ \ \text{（对应 $x^3$ 轴 $\theta$ 角 rotation）};\qquad \\
\omega_{01}=-\omega_{10}=\beta:\ \ V\to\begin{pmatrix}1&\beta&&\\ \beta&1&&\\&&1&\\&&&1\end{pmatrix}V\ \ \text{（对应 $x^1$ 轴 $\beta$ 的 boost）}. \end{gathered}
$$

## 4.1　How to derive general finite-d representation

最基本的是要满足以下对易关系的生成元：

$$
[J^{\mu\nu},J^{\rho\sigma}]=i\big(g^{\nu\rho}J^{\mu\sigma}-g^{\mu\rho}J^{\nu\sigma}-g^{\nu\sigma}J^{\mu\rho}+g^{\mu\sigma}J^{\nu\rho}\big),
$$

$$
J^{\mu\nu}=-i(x^\mu\partial^\nu-x^\nu\partial^\mu)\ \longrightarrow\ \text{某个矩阵}\quad\text{s.t.\ 保乘法，形成 representation}
$$

（不同维度有不同对象）。

$$
(\mathcal J^{\mu\nu})_{\alpha\beta}=i(\delta^\mu_\alpha\delta^\nu_\beta-\delta^\mu_\beta\delta^\nu_\alpha):\ \text{4 维矩阵}\ \longrightarrow\ \text{对象：4-vector}\quad\text{（仅对此对象成立）}.
$$

还有很多 Lorentz 群元素可作用的对象，各对应一个群表示。

Answer：**Dirac 代数**（Dirac algebra）。

> **【Dirac algebra（Clifford algebra）】**
> 
> $$\{\gamma^\mu,\gamma^\nu\}\equiv\gamma^\mu\gamma^\nu+\gamma^\nu\gamma^\mu=2g^{\mu\nu}\times\mathbb 1_{n\times n}\qquad\text{（}\gamma\text{ 可以为 c-number、矩阵）},$$
>
> 从而 $S^{\mu\nu}=\dfrac i4[\gamma^\mu,\gamma^\nu]$ 满足 Lorentz Algebra 对应的对易关系。
>

$g^{\mu\nu}$ 为 $4\times4$ 的 Minkowski metric 时，$\gamma$ 至少为 4 阶。

**手征表示**（chiral representation）：

$$
\gamma^0=\begin{pmatrix}0&\mathbb 1\\ \mathbb 1&0\end{pmatrix},\qquad \gamma^i=\begin{pmatrix}0&\sigma^i\\ -\sigma^i&0\end{pmatrix}.
$$

从而可构造对应生成元：

$$
S^{0i}=\frac i4[\gamma^0,\gamma^i]=-\frac i2\begin{pmatrix}\sigma^i&0\\0&-\sigma^i\end{pmatrix},\qquad
S^{ij}=\frac12\epsilon^{ijk}\begin{pmatrix}\sigma^k&0\\0&\sigma^k\end{pmatrix}.
$$

$S^{0i}$ non-Hermitian $\Rightarrow$ 对应 boost 的群表示 non-unitary（Lorentz 群 noncompact）。

## 4.2　Properties of $\gamma$ matrices ①

$$
[\gamma^\mu,S^{\rho\sigma}]=(\mathcal J^{\rho\sigma})^\mu{}_\nu\gamma^\nu
$$

（$S^{\rho\sigma}$：spinor Lorentz repre. generator；$\mathcal J^{\rho\sigma}$：4-vector Lorentz repre. generator）

$$
\Updownarrow\qquad \Big(1+\frac i2\omega_{\rho\sigma}S^{\rho\sigma}\Big)\gamma^\mu\Big(1-\frac i2\omega_{\rho\sigma}S^{\rho\sigma}\Big)=\Big(1-\frac i2\omega_{\rho\sigma}\mathcal J^{\rho\sigma}\Big)^\mu{}_\nu\gamma^\nu
$$

$\Downarrow$ finite transformation

> **【$\gamma$ 矩阵的 Lorentz 协变性】**
> 
> $$\Lambda_{\frac12}^{-1}\gamma^\mu\Lambda_{\frac12}=\Lambda^\mu{}_\nu\gamma^\nu,\qquad \Lambda_{\frac12}=\exp\Big(-\frac i2\omega_{\mu\nu}S^{\mu\nu}\Big).$$
>

$\gamma$ matrices are invariant under simultaneous rotation of their vector & spinor indices（具体体现在 $\mu,\nu$ 指标中）。

## 4.3　Dirac Eqn.

> **【Dirac 方程】**
> 
> $$(i\gamma^\mu\partial_\mu-m)\psi(x)=0$$
>

<strong>Lorentz Invariance：</strong>用 $x$ 来表示，检验 eqn. 是否成立。

$$
(i\gamma^\mu\partial_\mu-m)\psi(x)\xrightarrow{\ \text{LT}\ }\big[i\gamma^\mu\partial_\mu'-m\big]\psi'(x')\equiv\Big[i\gamma^\mu\underbrace{(\Lambda^{-1})^\nu{}_\mu\partial_\nu}_{\partial'_\mu\text{：偏导变化}}-m\Big]\underbrace{\Lambda_{\frac12}}_{\text{spinor 变化}}\psi\underbrace{(\Lambda^{-1}x)}_{\text{active repre.}}
$$

$\Lambda^\mu{}_\nu$、$(\Lambda^{-1})^\nu{}_\mu$ 为 c-number；$\Lambda_{\frac12}$ 为矩阵（对于 internal spinor d.o.f.）。

$$
\begin{aligned}
&=\Lambda_{\frac12}\Lambda_{\frac12}^{-1}\big[i\gamma^\mu(\Lambda^{-1})^\nu{}_\mu\partial_\nu-m\big]\Lambda_{\frac12}\psi(\Lambda^{-1}x)
=\Lambda_{\frac12}\big[i\Lambda_{\frac12}^{-1}\gamma^\mu\Lambda_{\frac12}(\Lambda^{-1})^\nu{}_\mu\partial_\nu-m\big]\psi(\Lambda^{-1}x)\\
&=\Lambda_{\frac12}\big[i\Lambda^\mu{}_\sigma\gamma^\sigma(\Lambda^{-1})^\nu{}_\mu\partial_\nu-m\big]\psi(\Lambda^{-1}x)
=\Lambda_{\frac12}\underbrace{\big[i\gamma^\nu\partial_\nu-m\big]\psi(\Lambda^{-1}x)}_{\text{处处为 0}}=0 .
\end{aligned}
$$

$\gamma$ 矩阵在 L.T. 下不变，通用（与 $\gamma$ matrix 的 properties 区分！）。

## 4.4　Lagrangian

构造出 Lorentz-scalar，即有 Lorentz invariant $\mathcal L$。

1.  $\psi^\dagger\psi\xrightarrow{\text{L.T.}}\psi^\dagger\Lambda_{\frac12}^\dagger\Lambda_{\frac12}\psi$，但 $\Lambda_{\frac12}$ non-unitary（boost），fail！

2.  $\bar\psi\equiv\psi^\dagger\gamma^0$，$\bar\psi\psi=\psi^\dagger\gamma^0\psi\xrightarrow{\text{L.T.}}\psi^\dagger\Lambda_{\frac12}^\dagger\gamma^0\Lambda_{\frac12}\psi\overset{?}{=}\bar\psi\psi$。

> **【Dirac Lagrangian】**
> 
> $$\mathcal L_{\text{Dirac}}=\bar\psi(i\gamma^\mu\partial_\mu-m)\psi\ \xrightarrow{\ \text{EOM}\ }\ \begin{cases}(i\gamma^\mu\partial_\mu-m)\psi=0\\ \bar\psi(i\gamma^\mu\overleftarrow{\partial}_\mu+m)=0\end{cases}$$
>

## 4.5　Properties of $\gamma$ matrices ②

$$
\gamma^0\gamma^\mu\gamma^0=(\gamma^\mu)^\dagger,\qquad (S^{\mu\nu})^\dagger=\gamma^0S^{\mu\nu}\gamma^0,
$$

$$
\Lambda_{\frac12}^\dagger\gamma^0\simeq\Big(1+\frac i2\omega_{\mu\nu}(S^{\mu\nu})^\dagger\Big)\gamma^0=\gamma^0\Big(1+\frac i2\omega_{\mu\nu}S^{\mu\nu}\Big)\simeq\gamma^0\Lambda_{\frac12}^{-1}.
$$

从而

$$
\bar\psi\psi(x)=\psi^\dagger\gamma^0\psi(x)\xrightarrow{\text{L.T.}}\psi^\dagger\Lambda_{\frac12}^\dagger\gamma^0\Lambda_{\frac12}\psi(y)=\psi^\dagger\gamma^0\psi(y)=\bar\psi\psi(y),\qquad y=\Lambda^{-1}x .
$$

进一步：

$$
\bar\psi\gamma^\mu\psi\to\bar\psi\Lambda_{\frac12}^{-1}\gamma^\mu\Lambda_{\frac12}\psi\overset{?}{=}\Lambda^\mu{}_\nu\bar\psi\gamma^\nu\psi(\Lambda^{-1}x),
$$

利用 $-[S^{\rho\sigma},\gamma^\mu]=i\big(g^{\rho\mu}\gamma^\sigma-g^{\sigma\mu}\gamma^\rho\big)$。 从而$\bar\psi\gamma^\mu\gamma^\nu\cdots\gamma^\rho\psi$ 可构造 Lorentz Tensor。

## 4.6　Weyl Spinor

$S^{\mu\nu}$ 为 block-diagonal $\Rightarrow$ 可约：

$$
S^{0i}=\frac i4[\gamma^0,\gamma^i]=-\frac i2\begin{pmatrix}\sigma^i&\\&-\sigma^i\end{pmatrix},\qquad S^{ij}=\frac12\epsilon^{ijk}\begin{pmatrix}\sigma^k&\\&\sigma^k\end{pmatrix}.
$$

> <strong>【</strong>Weyl 旋量<strong>（Weyl spinor）】</strong>
> 
> $$\psi=\begin{pmatrix}\psi_L\\ \psi_R\end{pmatrix}:\qquad \psi_L\xrightarrow{\text{L.T.}}\Big(1-i\vec\theta\cdot\frac{\vec\sigma}{2}-\vec\beta\cdot\frac{\vec\sigma}{2}\Big)\psi_L,\qquad \psi_R\xrightarrow{\text{L.T.}}\Big(1-i\vec\theta\cdot\frac{\vec\sigma}{2}+\vec\beta\cdot\frac{\vec\sigma}{2}\Big)\psi_R\quad\text{（2-d repre.）}$$
>

$m=0$ 的 Dirac Eqn.（极限相对论情形）decoupled：

$$
i(\partial_0-\vec\sigma\cdot\nabla)\psi_L=0,\qquad i(\partial_0+\vec\sigma\cdot\nabla)\psi_R=0 .
$$

记 $\sigma^\mu\equiv(1,\vec\sigma)$，$\bar\sigma^\mu\equiv(1,-\vec\sigma)$，则 $i\bar\sigma\cdot\partial\psi_L=0$，$i\sigma\cdot\partial\psi_R=0$。

## 4.7　Dirac Eqn. 平面波解

（Quantization Prerequisite）令 $\psi(x)=u(p)e^{-ip\cdot x}$，$p^2=m^2$（on-shell），$p^0>0$（正能解），代入 Dirac Eqn. 得

$$
(\gamma^\mu p_\mu-m)u(p)=0 .
$$

在 rest frame 解，再 boost 到 general frame：

$$
p_\mu=(m,\vec 0)\ \Rightarrow\ (\gamma^0-1)u(p_\mu)=0\ \Rightarrow\ \begin{pmatrix}-1&1\\1&-1\end{pmatrix}u(p_\mu)=0,\qquad u(m,\vec0)=\sqrt m\begin{pmatrix}\xi\\ \xi\end{pmatrix},
$$

$\xi$ 为任意 $\xi^\dagger\xi=1$ 的 2-component spinor（spin d.o.f.）。

$x^3$-boost（infinitesimal）：$\Lambda=\Big(1+\eta\begin{pmatrix}0&1\\1&0\end{pmatrix}\Big)$；（finite）： $p^\mu=\begin{pmatrix}E\\p^3\end{pmatrix}=\Lambda\begin{pmatrix}m\\0\end{pmatrix}=\begin{pmatrix}m\cosh\eta\\ m\sinh\eta\end{pmatrix}$。由此得：

$$
\begin{aligned}
u(p)&=\exp\Big[-\frac12\eta\begin{pmatrix}\sigma^3&\\&-\sigma^3\end{pmatrix}\Big]\sqrt m\begin{pmatrix}\xi\\ \xi\end{pmatrix}
=\Big[\cosh\big(\tfrac12\eta\big)\begin{pmatrix}1&\\&1\end{pmatrix}-\sinh\big(\tfrac12\eta\big)\begin{pmatrix}\sigma^3&\\&-\sigma^3\end{pmatrix}\Big]\sqrt m\begin{pmatrix}\xi\\ \xi\end{pmatrix}\\
&=\begin{pmatrix}e^{\eta/2}\big(\frac{1-\sigma^3}{2}\big)+e^{-\eta/2}\big(\frac{1+\sigma^3}{2}\big)&\\&e^{\eta/2}\big(\frac{1+\sigma^3}{2}\big)+e^{-\eta/2}\big(\frac{1-\sigma^3}{2}\big)\end{pmatrix}\sqrt m\begin{pmatrix}\xi\\ \xi\end{pmatrix}\\
&=\begin{pmatrix}\big[\sqrt{E+p^3}\big(\frac{1-\sigma^3}{2}\big)+\sqrt{E-p^3}\big(\frac{1+\sigma^3}{2}\big)\big]\xi\\[2pt]
\big[\sqrt{E+p^3}\big(\frac{1+\sigma^3}{2}\big)+\sqrt{E-p^3}\big(\frac{1-\sigma^3}{2}\big)\big]\xi\end{pmatrix}
=\begin{pmatrix}\sqrt{p\cdot\sigma}\,\xi\\ \sqrt{p\cdot\bar\sigma}\,\xi\end{pmatrix}.
\end{aligned}
$$

极限情形（$m\to0$）：此时有 Weyl Spinor Decoupling。

Large Boost：

$$
u(p)=\sqrt{2E}\begin{pmatrix}0\\0\\1\\0\end{pmatrix}\ \ \text{（}x^3\text{ 方向 spin-up）},\qquad u(p)=\sqrt{2E}\begin{pmatrix}0\\1\\0\\0\end{pmatrix}\ \ \text{（}x^3\text{ 方向 spin-down）},
$$

$\Downarrow$ eigenstate of **螺旋度**（helicity）：

$$
h=\hat p\cdot\vec S=\frac12\hat p_i\begin{pmatrix}\sigma^i&\\&\sigma^i\end{pmatrix},\qquad h=\tfrac12:\ \text{Right-Handed},\quad h=-\tfrac12:\ \text{Left-Handed}.
$$

在极限相对论条件下，$\psi_L$、$\psi_R$ 为不同手性粒子，属于不同 representation。

类似地还有负能解 $\psi(x)=v(p)e^{ip\cdot x}$，$p^2=m^2$，$p^0>0$。正、负能解各有 2 个线性独立的解， e.g. $\xi^1=\begin{pmatrix}0\\1\end{pmatrix}$，$\xi^2=\begin{pmatrix}1\\0\end{pmatrix}$，$\eta^1=\begin{pmatrix}0\\1\end{pmatrix}$，$\eta^2=\begin{pmatrix}1\\0\end{pmatrix}$。

> **【平面波解与归一化】**
> 
> $$u^s(p)=\begin{pmatrix}\sqrt{p\cdot\sigma}\,\xi^s\\ \sqrt{p\cdot\bar\sigma}\,\xi^s\end{pmatrix},\qquad v^s(p)=\begin{pmatrix}\sqrt{p\cdot\sigma}\,\eta^s\\ -\sqrt{p\cdot\bar\sigma}\,\eta^s\end{pmatrix},\qquad s=1,2;$$
> 
> $$\bar u^r(p)u^s(p)=2m\delta^{rs},\quad u^{r\dagger}(p)u^s(p)=2E_{\vec p}\delta^{rs},\quad \bar v^r(p)v^s(p)=-2m\delta^{rs},\quad v^{r\dagger}(p)v^s(p)=+2E_{\vec p}\delta^{rs}.$$
>

对应的我们选取的 Normalization；$\bar u u$ 为 Lorentz invariant（scalar）。

$u$、$v$ 相互正交：$\bar u^r(p)v^s(p)=\bar v^r(p)u^s(p)=0$。 一个 $p$ 对应 4 个正交的 spinor。$u^\dagger v$、$v^\dagger u$ 一般不正交，但有 $u^{r\dagger}(\vec p)v^s(-\vec p)=v^{r\dagger}(-\vec p)u^s(\vec p)=0$。

## 4.8　Spin Sum

将 $s$ 指标（spin 指标）求和。

$$
\sum_{s=1,2}u^s(p)\bar u^s(p)=\sum_s\begin{pmatrix}\sqrt{p\cdot\sigma}\,\xi^s\\ \sqrt{p\cdot\bar\sigma}\,\xi^s\end{pmatrix}\begin{pmatrix}\xi^{s\dagger}\sqrt{p\cdot\bar\sigma} & \xi^{s\dagger}\sqrt{p\cdot\sigma}\end{pmatrix}.
$$

利用 completeness $\sum_s\xi^s\xi^{s\dagger}=\mathbb 1$：

> **【Spin sums】**
> 
> $$\sum_su^s(p)\bar u^s(p)=\begin{pmatrix}\sqrt{p\cdot\sigma}\sqrt{p\cdot\bar\sigma}&\sqrt{p\cdot\sigma}\sqrt{p\cdot\sigma}\\ \sqrt{p\cdot\bar\sigma}\sqrt{p\cdot\bar\sigma}&\sqrt{p\cdot\bar\sigma}\sqrt{p\cdot\sigma}\end{pmatrix} =\begin{pmatrix}m&p\cdot\sigma\\ p\cdot\bar\sigma&m\end{pmatrix}=\gamma\cdot p+m,$$
> 
> $$\sum_sv^s(p)\bar v^s(p)=\gamma\cdot p-m .$$
>

之后的推导有用！

## 4.9　Dirac Matrices & Dirac Field Bilinears

$\bar\psi\Gamma\psi$，$\Gamma$ 为 $4\times4$ matrix，$\Gamma$ 可 decompose 为 16 个 matrix：

$\Gamma$；个数；bilinear。

$1$；1；$\bar\psi\psi$；scalar。

$\gamma^\mu$；4；$\bar\psi\gamma^\mu\psi$；vector $\Rightarrow$ current。

$\gamma^{\mu\nu}=\frac12[\gamma^\mu,\gamma^\nu]\equiv\gamma^{[\mu}\gamma^{\nu]}\equiv-i\sigma^{\mu\nu}$；6；$\bar\psi S^{\mu\nu}\psi$；tensor。

$\gamma^{\mu\nu\rho}=\gamma^{[\mu}\gamma^\nu\gamma^{\rho]}$；4；$\bar\psi\gamma^5\gamma^\mu\psi$；pseudo vector $\Rightarrow$ axial current。

$\gamma^{\mu\nu\rho\sigma}=\gamma^{[\mu}\gamma^\nu\gamma^\rho\gamma^{\sigma]}$；1；$\bar\psi\gamma^5\psi$；pseudo scalar。

。

$$
\gamma^5\equiv i\gamma^0\gamma^1\gamma^2\gamma^3=\underbrace{-\frac{i}{4!}\epsilon^{\mu\nu\rho\sigma}\gamma_\mu\gamma_\nu\gamma_\rho\gamma_\sigma}_{\text{antisymmetric}} .
$$

> **【Properties of $\gamma^5$】**
> 
> $$(\gamma^5)^\dagger=\gamma^5,\qquad (\gamma^5)^2=\mathbb 1,\qquad \{\gamma^5,\gamma^\mu\}=0,\qquad [\gamma^5,S^{\mu\nu}]=0 .$$
>
> 在 Chiral Repre. 中 $\gamma^5=\begin{pmatrix}-1&0\\0&1\end{pmatrix}$：left/right handed $\Rightarrow$ $-1$（$+1$）eigenvalue。
>

$j^\mu=\bar\psi(x)\gamma^\mu\psi(x)$ 为电流密度，$j^{\mu5}(x)=\bar\psi\gamma^\mu\gamma^5\psi$ 为 axial current。

$$
\partial_\mu j^\mu=(\partial_\mu\bar\psi)\gamma^\mu\psi+\bar\psi\gamma^\mu\partial_\mu\psi=(im\bar\psi)\psi+\bar\psi(-im\psi)=0
$$

（$\Leftarrow$ Dirac eqn. $(i\gamma^\mu\partial_\mu-m)\psi=0$，$\bar\psi(i\gamma^\mu\overleftarrow\partial_\mu+m)=0$）。 $j^\mu$ 来自 Dirac Eqn. 某一 continuous symmetry 对应的守恒流。

$$
\partial_\mu j^{5\mu}=2im\bar\psi\gamma^5\psi\qquad\text{（}m=0\text{ 时守恒）}.
$$

$$
\psi(x)\to e^{i\alpha}\psi(x)\ \Rightarrow\ j^\mu\ \ \text{（Global }U(1)\text{）};\qquad \psi(x)\to e^{i\alpha\gamma^5}\psi(x)\ \Rightarrow\ j^{5\mu}\ \ \text{（Chiral transformation）}.
$$

可将 $j^\mu$、$j^{5\mu}$ 组合为

$$
j^\mu_L=\bar\psi\gamma^\mu\Big(\frac{1-\gamma^5}{2}\Big)\psi,\qquad j^\mu_R=\bar\psi\gamma^\mu\Big(\frac{1+\gamma^5}{2}\Big)\psi,
$$

分别为 left/right handed particle current。

## 4.10　Quantization of Dirac Spinor

Classical Lagrangian：$\mathcal L=\bar\psi(x)(i\partial\!\!\!/-m)\psi(x)$，$\partial\!\!\!/=\gamma^\mu\partial_\mu$。

Hamilton Formalism：

$$
\pi=\frac{\partial\mathcal L}{\partial\dot\psi}=\frac{\partial}{\partial\dot\psi}\big[\bar\psi(i\gamma^0\dot\psi+i\gamma^i\partial_i\psi-m\psi)\big]=i\bar\psi\gamma^0=i\psi^\dagger,\qquad
\mathcal H=\pi\dot\psi-\mathcal L=\bar\psi(-i\gamma^i\partial_i+m)\psi .
$$

Hamiltonian：

$$
H=\int d^3x\,\mathcal H=\int d^3x\,\psi^\dagger\big[-i\gamma^0\vec\gamma\cdot\nabla+m\gamma^0\big]\psi,
$$

则单粒子 Hamiltonian 为 $h_D=-i\vec\alpha\cdot\nabla+m\beta$，$\vec\alpha=\gamma^0\vec\gamma$，$\beta=\gamma^0$。

类比 free scalar field，元激发应为**正/负频平面波对应的激发**：

$$
\begin{aligned}
\text{Dirac Eqn.}\quad &(i\gamma^0\partial_0+i\vec\gamma\cdot\nabla-m)u^s(p)e^{-ip\cdot x}=0\\
\Rightarrow\quad &(-i\vec\alpha\cdot\nabla+m\beta)u^s(\vec p)e^{i\vec p\cdot\vec x}=h_Du^s(\vec p)e^{i\vec p\cdot\vec x}=E_{\vec p}u^s(\vec p)e^{i\vec p\cdot\vec x},\\
\text{类似地}\quad &h_Dv^s(-\vec p)e^{+i\vec p\cdot\vec x}=-E_{\vec p}v^s(-\vec p)e^{+i\vec p\cdot\vec x}.
\end{aligned}
$$

从而可将 $\psi$ 展开为（Schrödinger Picture）

$$
\psi(\vec x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}e^{i\vec p\cdot\vec x}\sum_{s=1,2}\Big(\underbrace{a^s_{\vec p}u^s(\vec p)}_{\text{对应产生一个 }u^s(p)}+\underbrace{b^s_{-\vec p}v^s(-\vec p)}_{\text{对应产生一个 }v^s(-p)}\Big).
$$

## Commutation Relation 尝试

令

$$
[a^r_{\vec p},a^{s\dagger}_{\vec q}]=[b^r_{\vec p},b^{s\dagger}_{\vec q}]=(2\pi)^3\delta^{(3)}(\vec p-\vec q)\delta^{rs},
$$

可证 $[\psi(\vec x),\psi^\dagger(\vec y)]=\delta^{(3)}(\vec x-\vec y)\times\mathbb 1_{4\times4}$。

$$
H=\int d^3x\,\psi^\dagger\big[-i\gamma^0\vec\gamma\cdot\nabla+m\gamma^0\big]\psi=\int\frac{d^3p}{(2\pi)^3}\sum_s\big(E_{\vec p}a^{s\dagger}_{\vec p}a^s_{\vec p}\underbrace{-E_{\vec p}b^{s\dagger}_{\vec p}b^s_{\vec p}}\big).
$$

此时，更多填布 $b^{s\dagger}_{\vec p}$ 粒子，能量反而更低；$b^s_{\vec p}|0\rangle=0$ 的态 $|0\rangle$ 似乎不再是基态；而作 $b\leftrightarrow b^\dagger$ 互换将破坏对易关系。

进一步引入 Heisenberg Picture：$e^{iHt}a^s_{\vec p}e^{-iHt}=a^s_{\vec p}e^{-iE_{\vec p}t}$，$e^{iHt}b^s_{\vec p}e^{-iHt}=b^s_{\vec p}e^{+iE_{\vec p}t}$，则

$$
\begin{gathered} \psi(x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_s\big(a^s_{\vec p}u^s(p)e^{-ip\cdot x}+b^s_{\vec p}v^s(p)e^{ip\cdot x}\big),\qquad \\
\bar\psi(x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_s\big(a^{s\dagger}_{\vec p}\bar u^s(p)e^{ip\cdot x}+b^{s\dagger}_{\vec p}\bar v^s(p)e^{-ip\cdot x}\big). \end{gathered}
$$

来考查 Causality（if $\forall(x-y)^2<0$，$[O(x),O(y)]=0$）。不妨计算

$$
\begin{aligned}
[\psi_a(x),\bar\psi_b(y)]&=\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}\sum_s\big(u^s_a(p)\bar u^s_b(p)e^{-ip\cdot(x-y)}+v^s_a(p)\bar v^s_b(p)e^{ip\cdot(x-y)}\big)\\
&=\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}\big[(p\!\!\!/+m)_{ab}e^{-ip\cdot(x-y)}+(p\!\!\!/-m)_{ab}e^{ip\cdot(x-y)}\big]\\
&=(i\partial\!\!\!/_x+m)_{ab}\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}\big[e^{-ip\cdot(x-y)}-e^{ip\cdot(x-y)}\big]\qquad\text{（对 }\vec x\text{）}\\
&=(i\partial\!\!\!/_x+m)_{ab}[\phi(x),\phi(y)].
\end{aligned}
$$

K-G theory 已证 $[\phi(x),\phi(y)]=0$，$\forall(x-y)^2<0$，故似乎成立。

但有疑点：不是 particle & antiparticle 的 amplitude 相互抵消，而是正/负能同向传播的抵消。

$$
[\psi_a(x),\bar\psi_b(y)]=\langle 0|[\psi_a(x),\bar\psi_b(y)]|0\rangle\quad(\text{其中 }a|0\rangle=0,\ b|0\rangle=0)
=\langle 0|\psi_a(x)\bar\psi_b(y)|0\rangle-\langle 0|\bar\psi_b(y)\psi_a(x)|0\rangle,
$$

第二项无贡献，因为 $\psi|0\rangle\sim a|0\rangle+b|0\rangle$；但 K-G theory 中 2 项相互抵消。

不妨放弃 commutation relation，以及 $a|0\rangle=0$、$b|0\rangle=0$ 的 vacuum 定义，来看是否能让 positive-energy particle 在 2 个方向传播。

$\downarrow$ 希望 $\langle 0|\psi(x)\bar\psi(y)|0\rangle$ 中仅有 $a^\dagger$ 贡献，从而有 $b^\dagger|0\rangle=0$（说明负能可以是填满的）：

$$
\langle 0|\psi(x)\bar\psi(y)|0\rangle=\langle 0|\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_ra^r_{\vec p}u^r(p)e^{-ip\cdot x}\times\int\frac{d^3q}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec q}}}\sum_sa^{s\dagger}_{\vec q}\bar u^s(q)e^{iq\cdot y}|0\rangle .
$$

会有 $\langle 0|a^r_{\vec p}a^{s\dagger}_{\vec q}|0\rangle$。虽不知 $a^r_{\vec p}a^{s\dagger}_{\vec q}$ 的对易关系，但由 vacuum 的平移对称性 $|0\rangle=e^{i\vec P\cdot\vec x}|0\rangle$：

$$
\begin{aligned}
\langle 0|a^r_{\vec p}a^{s\dagger}_{\vec q}|0\rangle=\langle 0|a^r_{\vec p}a^{s\dagger}_{\vec q}e^{i\vec P\cdot\vec x}|0\rangle
&=e^{i(\vec p-\vec q)\cdot\vec x}\langle 0|e^{i\vec P\cdot\vec x}a^r_{\vec p}a^{s\dagger}_{\vec q}|0\rangle
=e^{i(\vec p-\vec q)\cdot\vec x}\langle 0|a^r_{\vec p}a^{s\dagger}_{\vec q}|0\rangle\qquad\forall\vec x.
\end{aligned}
$$

若 $\langle 0|a^r_{\vec p}a^{s\dagger}_{\vec q}|0\rangle\neq0$，有 $\vec p=\vec q$；利用旋转不变性 $\Rightarrow$ 若 $\neq0$，有 $r=s$。从而

$$
\langle 0|a^r_{\vec p}a^{s\dagger}_{\vec q}|0\rangle=(2\pi)^3\delta^{(3)}(\vec p-\vec q)\delta^{rs}\cdot A(\vec p),
$$

$$
\begin{aligned}
\langle 0|\psi(x)\bar\psi(y)|0\rangle&=\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}\sum_su^s(p)\bar u^s(p)A(\vec p)e^{-ip\cdot(x-y)}
=\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}(p\!\!\!/+m)A(\vec p)e^{-ip\cdot(x-y)}.
\end{aligned}
$$

properly invariant $\Rightarrow$ $A(\vec p)=A(p^2)=A(m^2)=A$。类似有

$$
\langle 0|\bar\psi_b(y)\psi_a(x)|0\rangle=-(i\partial\!\!\!/_x+m)_{ab}\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}e^{ip\cdot(x-y)}\cdot B .
$$

为使 $\langle 0|[\psi,\bar\psi]|0\rangle=0$，有 $A=-B$。但 $\langle 0|aa^\dagger|0\rangle=A>0$，因为 norm $>0$，同理 $B>0$？

$$
\Rightarrow\ \langle 0|[\psi,\bar\psi]|0\rangle\ \text{在}\ \begin{cases}a|0\rangle=0\\ b^\dagger|0\rangle=0\end{cases}\ \text{条件下，无法抵消}\quad\Rightarrow\quad\text{What about Anti-commutator?}
$$

从而应有

> **【Dirac 场的反对易关系】**
> 
> $$\{\psi_a(\vec x),\psi_b^\dagger(\vec y)\}=\delta^{(3)}(\vec x-\vec y)\delta_{ab},\qquad \{\psi_a(\vec x),\psi_b(\vec y)\}=\{\psi_a^\dagger(\vec x),\psi_b^\dagger(\vec y)\}=0,$$
>
> 以及 $a|0\rangle=0$，$b^\dagger|0\rangle=0$（不妨令 $\tilde b=b^\dagger$，$\tilde b^\dagger=b$）。对应地有
> 
> $$\{a^r_{\vec p},a^{s\dagger}_{\vec q}\}=\{b^r_{\vec p},b^{s\dagger}_{\vec q}\}=(2\pi)^3\delta^{(3)}(\vec p-\vec q)\delta^{rs}.$$
>

从而

$$
H=\int\frac{d^3p}{(2\pi)^3}\sum_s\big(E_{\vec p}a^{s\dagger}_{\vec p}a^s_{\vec p}-E_{\vec p}b^{s\dagger}_{\vec p}b^s_{\vec p}\big)
=\int\frac{d^3p}{(2\pi)^3}\sum_s\big(E_{\vec p}a^{s\dagger}_{\vec p}a^s_{\vec p}\underbrace{-E_{\vec p}\tilde b^s_{\vec p}\tilde b^{s\dagger}_{\vec p}}_{=+E_{\vec p}\tilde b^{s\dagger}_{\vec p}\tilde b^s_{\vec p}+\text{(const)}}\big),
$$

(const) 对应于填满的总负能。 $a_{\vec p}^\dagger a_{\vec q}^\dagger|0\rangle=-a_{\vec q}^\dagger a_{\vec p}^\dagger|0\rangle$ $\Rightarrow$ Fermi-Dirac Statistics。

对应的 quantized field（operator）：

> **【量子化的 Dirac 场】**
> 
> $$\psi(x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_s\big(a^s_{\vec p}u^s(p)e^{-ip\cdot x}+b^{s\dagger}_{\vec p}v^s(p)e^{ip\cdot x}\big),$$
> 
> $$\bar\psi(x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_s\big(b^s_{\vec p}\bar v^s(p)e^{-ip\cdot x}+a^{s\dagger}_{\vec p}\bar u^s(p)e^{ip\cdot x}\big).$$
>

## 4.11　内禀角动量

Noether Thm：作无穷小 L.T.

$$
\psi(x)\to\psi'(x')=\Lambda_{\frac12}\psi(\Lambda^{-1}x),\qquad \text{则}\ \ \delta\psi=\psi'(x'(x))-\psi(x)=\Lambda_{\frac12}\psi(\Lambda^{-1}x)-\psi(x).
$$

令 $\Lambda$ 为沿 $x^3$ 轴转 $\theta$ 角，$\omega_{12}=-\omega_{21}=\theta$：

$$
\begin{aligned}
\Lambda_{\frac12}&\approx1-\frac i2\omega_{\mu\nu}S^{\mu\nu}=1-\frac i2\theta\Sigma^3,\\
\delta\psi(x)&=\Big(1-\frac i2\theta\Sigma^3\Big)\psi(t,x+\theta y,y-\theta x,z)-\psi(x)=-\theta\Big(x\partial_y-y\partial_x+\frac i2\Sigma^3\Big)\psi(x)\equiv\theta\Delta\psi,\\
j^0&=\frac{\partial\mathcal L}{\partial(\partial_0\psi)}\Delta\psi=-i\bar\psi\gamma^0\Big(x\partial_y-y\partial_x+\frac i2\Sigma^3\Big)\psi
=\psi^\dagger\Big(\underbrace{\vec x\times(-i\nabla)}_{\text{OAM}}+\underbrace{\tfrac12\vec\Sigma}_{\text{Spin A.M.}}\Big)_3\psi .
\end{aligned}
$$

特别地：

$$
\begin{gathered}
\hat J_z\,a^{s\dagger}_0|0\rangle=\begin{cases}\ \ \frac12a^{s\dagger}_0|0\rangle, & \xi^s=\begin{pmatrix}1\\0\end{pmatrix}\ \ (+1\ \text{eigenvector for }\sigma^3)\\[4pt] -\frac12a^{s\dagger}_0|0\rangle, & \xi^s=\begin{pmatrix}0\\1\end{pmatrix}\ \ (-1\ \text{eigenvector for }\sigma^3)\end{cases}\\
\hat J_z\,b^{s\dagger}_0|0\rangle=\begin{cases}-\frac12b^{s\dagger}_0|0\rangle, & \xi^s=\begin{pmatrix}1\\0\end{pmatrix}\ \ (+1\ \text{eigenvector for }\sigma^3)\\[4pt] \ \ \frac12b^{s\dagger}_0|0\rangle, & \xi^s=\begin{pmatrix}0\\1\end{pmatrix}\ \ (-1\ \text{eigenvector for }\sigma^3)\end{cases}
\end{gathered}
$$

## 4.12　Charge

$\psi(x)\to e^{i\alpha}\psi(x)$ 对应 $j^\mu=\bar\psi\gamma^\mu\psi$ 守恒流，对应守恒荷：

$$
Q=\int d^3x\,j^0=\int d^3x\,\bar\psi\gamma^0\psi=\int d^3x\,\psi^\dagger\psi=\int\frac{d^3p}{(2\pi)^3}\sum_s\big(\underbrace{a^{s\dagger}_{\vec p}a^s_{\vec p}}_{\text{charge }+1}-\underbrace{b^{s\dagger}_{\vec p}b^s_{\vec p}}_{\text{charge }-1}\big).
$$

## 4.13　Dirac Propagator

经过正确的 Quantization，可以计算：

$$
\begin{aligned}
\langle 0|\psi(x)\bar\psi(y)|0\rangle&=\langle 0|\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_s\big(a^s_{\vec p}u^s(p)e^{-ip\cdot x}+b^{s\dagger}_{\vec p}v^s(p)e^{ip\cdot x}\big)\\
&\qquad\times\int\frac{d^3q}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec q}}}\sum_r\big(\bar u^r(q)a^{r\dagger}_{\vec q}e^{iq\cdot y}+\underbrace{\bar v^r(q)b^r_{\vec q}e^{-iq\cdot y}}_{\text{no contribution}}\big)|0\rangle\\
&=\langle 0|\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}\sum_su^s(p)\bar u^s(p)e^{-ip\cdot(x-y)}|0\rangle
=(i\partial\!\!\!/_x+m)\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}e^{-ip\cdot(x-y)} .
\end{aligned}
$$

Similarly

$$
\langle 0|\bar\psi(y)\psi(x)|0\rangle=-(i\partial\!\!\!/_x+m)\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}e^{-ip\cdot(y-x)}\qquad\text{（仅有 }bb^\dagger\text{ 有贡献）}.
$$

可以用不同的 boundary condition 定义不同的 Green Function。retarded GF：

$$
S_R^{ab}(x-y)\equiv\theta(x^0-y^0)\langle 0|\{\psi_a(x),\bar\psi_b(y)\}|0\rangle\quad\Rightarrow\quad S_R^{ab}(x-y)=(i\partial\!\!\!/_x+m)_{ab}D_R(x-y),
$$

$D_R(x-y)=\theta(x^0-y^0)\langle 0|[\phi(x),\phi(y)]|0\rangle$ 为 K-G field 的 retarded GF。且 $S_R$ 为 Dirac Eqn. 的 GF：

$$
(i\partial\!\!\!/_x-m)S_R(x-y)=i\delta^{(4)}(x-y)\cdot\mathbb 1_{4\times4}.
$$

Fourier Transformed Version：

$$
\int\frac{d^4p}{(2\pi)^4}(p\!\!\!/-m)\tilde S_R(p)e^{-ip\cdot(x-y)}=i\delta^{(4)}(x-y),
$$

> **【Dirac propagator（动量空间）】**
> 
> $$\tilde S_R(p)=\frac{i}{p\!\!\!/-m}=\frac{i(p\!\!\!/+m)}{(p\!\!\!/-m)(p\!\!\!/+m)}=\underbrace{\frac{1}{p^2-m^2}}_{\text{K-G propagator in }p\text{-space}}i(p\!\!\!/+m).$$
>

所有 Dirac Propagator 均可写为 $\tilde S(p)=i(p\!\!\!/+m)/(p^2-m^2)$，但区别在于积分围道的选取（Feynman：$i(p\!\!\!/+m)/(p^2-m^2+i\epsilon)$）：

![图 10](/posts/qft-note-1/fig_10.png)

此时 time order：

$$
\langle 0|T\psi(x)\bar\psi(y)|0\rangle\equiv\theta(x^0-y^0)\langle 0|\psi(x)\bar\psi(y)|0\rangle-\theta(y^0-x^0)\langle 0|\bar\psi(y)\psi(x)|0\rangle .
$$

## 4.14　Discrete Symmetry of Dirac Theory（C, P, T）

之前关注 continuous symmetry：$U(\Lambda)\psi(x)U(\Lambda)^{-1}=\Lambda_{\frac12}^{-1}\psi(\Lambda x)$。preserve the Minkowski interval：

![图 11](/posts/qft-note-1/fig_11.png)

（proper：$L_+$；improper：$L_-$） 除了 $P$、$T$，还关心 $C$：charge conjugate。

## 4.15　Parity

改变动量但不改变自旋（unitary operator）：

$$
Pa^s_{\vec p}P=\eta_aa^s_{-\vec p},\qquad Pb^s_{\vec p}P=\eta_bb^s_{-\vec p},
$$

$\eta_a$、$\eta_b$ 为 relative phase。$P^2a^s_{\vec p}P^2=\eta_a^2a^s_{\vec p}$ $\longrightarrow$ $P$ 操作 2 次后 observable 应不变；$\hat O$ 由偶数个产生湮灭算符构成 $\Rightarrow$ $\eta_a^2=\eta_b^2=\pm1$。

类似 $\Lambda_{\frac12}$，$P$ 作用在 spinor 上也应有 $4\times4$ 矩阵表示：

$$
P\psi(x)P=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_s\big(\eta_aa^s_{-\vec p}u^s(p)e^{-ip\cdot x}+\eta_b^*b^{s\dagger}_{-\vec p}v^s(p)e^{ip\cdot x}\big).
$$

改变积分变量：$\tilde p=(p^0,-\vec p)$，$p\cdot x=\tilde p\cdot(t,-\vec x)$，$\tilde p\cdot\sigma=p\cdot\bar\sigma$，$\tilde p\cdot\bar\sigma=p\cdot\sigma$； $u(p)=\gamma^0u(\tilde p)$，$v(p)=-\gamma^0v(\tilde p)$。从而

$$
\begin{aligned}
P\psi(x)P&=\int\frac{d^3\tilde p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\tilde p}}}\sum_s\big(\eta_aa^s_{\tilde p}\gamma^0u^s(\tilde p)e^{-i\tilde p\cdot(t,-\vec x)}-\eta_b^*b^{s\dagger}_{\tilde p}\gamma^0v^s(\tilde p)e^{i\tilde p\cdot(t,-\vec x)}\big)\\
&=\text{Matrix}\cdot\psi(t,-\vec x).
\end{aligned}
$$

令 $\eta_b^*=-\eta_a$，则可以提出一个常数：

> **【Parity】**
> 
> $$P\psi(x)P=\eta_a\gamma^0\psi(t,-\vec x)$$
>
> 此即 $P$ 作用于 $\psi$ 上的矩阵表示。
>

现在关心 $P$ 作用于 Dirac Bilinears：

1.  $\bar\psi\psi$ （charge）

$$
P\bar\psi(t,\vec x)P=P\psi^\dagger(t,\vec x)P\gamma^0=(P\psi(t,\vec x)P)^\dagger\gamma^0=\eta_a^*\bar\psi(t,-\vec x),
$$

$$
\text{从而}\quad P\bar\psi\psi P(t,\vec x)=|\eta_a|^2\bar\psi(t,-\vec x)\gamma^0\gamma^0\psi(t,-\vec x)=+\bar\psi\psi(t,-\vec x).
$$

2.  $\bar\psi\gamma^\mu\psi$ （current）

$$
P\bar\psi\gamma^\mu\psi P=\bar\psi\gamma^0\gamma^\mu\gamma^0\psi(t,-\vec x)=\begin{cases}+\bar\psi\gamma^\mu\psi(t,-\vec x), & \mu=0\\ -\bar\psi\gamma^\mu\psi(t,-\vec x), & \mu=1,2,3\end{cases}
$$

minus sign on spatial component.

3.  pseudo-scalar/vector：

$$
Pi\bar\psi\gamma^5\psi P=i\bar\psi\gamma^0\gamma^5\gamma^0\psi(t,-\vec x)=-i\bar\psi\gamma^5\psi(t,-\vec x),
$$

$$
P\bar\psi\gamma^\mu\gamma^5\psi P=\bar\psi\gamma^0\gamma^\mu\gamma^5\gamma^0\psi(t,-\vec x)=\begin{cases}-\bar\psi\gamma^\mu\gamma^5\psi, & \mu=0\\ +\bar\psi\gamma^\mu\gamma^5\psi, & \mu=1,2,3.\end{cases}
$$

Parity transformation of Dirac Bilinear 与 $\eta_a$ 的相位无关，不妨取 $\eta_a=-\eta_b=1$。 说明 $a$（fermion）与 $b$（antifermion）在 $P$ 作用下差一个负号：

$$
P\big(a^{s\dagger}_{\vec p}b^{s'\dagger}_{\vec q}|0\rangle\big)=-\big(a^{s\dagger}_{-\vec p}b^{s'\dagger}_{-\vec q}|0\rangle\big)\qquad\text{（fermion-antifermion bound state）},
$$

从而 $\psi(\vec x)=-\psi(-\vec x)$（奇函数）有偶宇称。 $L=0$ bound state $\to$ odd parity；$J=0$ acts like a pseudo-scalar，$J=1$ as a vector。

## 4.16　Time Reversal

动量、自旋均反向。

1.  作用于 c-number：$Te^{+iHt}=e^{-iHt}T$ $\to$ $T$ is antiunitary $\to$ $Tc=c^*T$。

2.  作用于 spinor：spinor 不过是向量，故 $TuT=u^*$，但可写成其他形式便于之后推导。

$$
\xi^{-s}=-i\sigma^2K\xi^s=\big(\xi(\downarrow),-\xi(\uparrow)\big),\qquad \sigma^2\equiv\sigma^y .
$$

自旋、动量反向后（利用 $\sqrt{\tilde p\cdot\sigma}\,\sigma^2=\sigma^2\sqrt{p\cdot\sigma^*}$）：

$$
u^{-s}(\tilde p)=\begin{pmatrix}\sqrt{\tilde p\cdot\sigma}(-i\sigma^2\xi^{s*})\\ \sqrt{\tilde p\cdot\bar\sigma}(-i\sigma^2\xi^{s*})\end{pmatrix}
      =\begin{pmatrix}-i\sigma^2\sqrt{p\cdot\sigma^*}\,\xi^{s*}\\ -i\sigma^2\sqrt{p\cdot\bar\sigma^*}\,\xi^{s*}\end{pmatrix}
      =-i\begin{pmatrix}\sigma^2&\\&\sigma^2\end{pmatrix}[u^s(p)]^*=-\gamma^1\gamma^3K\,u^s(p),
$$

类似地 $v^{-s}(\tilde p)=-\gamma^1\gamma^3[v^s(p)]^*$。

3.  作用于 operator：

$$
Ta^s_{\vec p}T=a^{-s}_{-\vec p},\qquad Tb^s_{\vec p}T=b^{-s}_{-\vec p},\qquad a^s_{\vec p}=(a^1_{\vec p},a^2_{\vec p}),\quad a^{-s}_{\vec p}=(a^2_{\vec p},-a^1_{\vec p})\quad\text{（same for }b\text{）}.
$$

**Reminder：c-number 也是特殊的 operator，与 $K$ 以外部分对易。**

结合上述，作用于 Dirac Spinor Field：

$$
\begin{aligned}
T\psi(t,\vec x)T&=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_sT\big(a^s_{\vec p}u^s(p)e^{-ip\cdot x}+b^{s\dagger}_{\vec p}v^s(p)e^{ip\cdot x}\big)T\\
&=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_s\big(a^{-s}_{-\vec p}[u^s(p)]^*e^{ip\cdot x}+b^{-s\dagger}_{-\vec p}[v^s(p)]^*e^{-ip\cdot x}\big)\qquad(p\cdot x=\tilde p\cdot(t,-\vec x))\\
&=\gamma^1\gamma^3\int\frac{d^3\tilde p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\tilde p}}}\sum_s\big(a^{-s}_{\tilde p}u^{-s}(\tilde p)e^{i\tilde p\cdot(t,-\vec x)}+b^{-s\dagger}_{\tilde p}v^{-s}(\tilde p)e^{-i\tilde p\cdot(t,-\vec x)}\big)\\
&=\gamma^1\gamma^3\underbrace{\int\frac{d^3q}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec q}}}\sum_r\big(a^r_{\vec q}u^r(q)e^{-iq\cdot(-t,\vec x)}+\cdots\big)}_{\psi(-t,\vec x)} .
\end{aligned}
$$

故

> **【Time reversal】**
> 
> $$T\psi(t,\vec x)T=\gamma^1\gamma^3\psi(-t,\vec x)$$
>

类似地，求 Dirac Bilinear 的 Time Reversal counterpart：

$$
T\bar\psi T=(T\psi T)^\dagger(\gamma^0)^*=\psi^\dagger(-t,\vec x)(\gamma^1\gamma^3)^\dagger\gamma^0=\bar\psi(-t,\vec x)[-\gamma^1\gamma^3],
$$

$$
\text{从而}\quad T\bar\psi\psi T=\bar\psi\psi(-t,\vec x)\ \ \text{（just like scalar field）},\qquad Ti\bar\psi\gamma^5\psi T=-i\bar\psi\gamma^5\psi(-t,\vec x),
$$

$$
T\bar\psi\gamma^\mu\psi T=\begin{cases}+\bar\psi\gamma^\mu\psi(-t,\vec x), & \mu=0\\ -\bar\psi\gamma^\mu\psi(-t,\vec x), & \mu=1,2,3\end{cases}\qquad\text{（just like TR of current）}.
$$

## 4.17　Charge Conjugation

将 fermion、antifermion 互换：$Ca^s_{\vec p}C=b^s_{\vec p}$，$Cb^s_{\vec p}C=a^s_{\vec p}$。 为了进一步推导，应找出 $u^s(p)$ 与 $v^s(p)$ 2 个平面波之间的关系：

$$
(v^s(p))^*=\begin{pmatrix}\sqrt{p\cdot\sigma}(-i\sigma^2\xi^{s*})\\ -\sqrt{p\cdot\bar\sigma}(-i\sigma^2\xi^{s*})\end{pmatrix}^*
=\begin{pmatrix}-i\sigma^2\sqrt{p\cdot\bar\sigma^*}\,\xi^{s*}\\ i\sigma^2\sqrt{p\cdot\sigma^*}\,\xi^{s*}\end{pmatrix}^*
=\begin{pmatrix}0&-i\sigma^2\\ i\sigma^2&0\end{pmatrix}\begin{pmatrix}\sqrt{p\cdot\sigma}\,\xi^s\\ \sqrt{p\cdot\bar\sigma}\,\xi^s\end{pmatrix},
$$

$$
\text{从而}\quad u^s(p)=-i\gamma^2(v^s(p))^*,\qquad v^s(p)=-i\gamma^2(u^s(p))^* .
$$

可导出

$$
C\psi(x)C=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_s\big(-i\gamma^2b^s_{\vec p}(v^s(p))^*e^{-ip\cdot x}-i\gamma^2a^{s\dagger}_{\vec p}(u^s(p))^*e^{ip\cdot x}\big),
$$

> **【Charge conjugation】**
> 
> $$\begin{gathered} C\psi(x)C=-i\gamma^2\psi^*(x)=-i\gamma^2(\psi^\dagger)^T=-i(\bar\psi\gamma^0\gamma^2)^T,\qquad \\ C\bar\psi(x)C=C\psi^\dagger(x)C\gamma^0=(-i\gamma^2\psi)^T\gamma^0=(-i\gamma^0\gamma^2\psi)^T . \end{gathered}$$
>

于是

$$
C\bar\psi\psi C=+\bar\psi\psi,\qquad Ci\bar\psi\gamma^5\psi C=i\bar\psi\gamma^5\psi,\qquad C\bar\psi\gamma^\mu\psi C=-\bar\psi\gamma^\mu\psi,\qquad C\bar\psi\gamma^\mu\gamma^5\psi C=+\bar\psi\gamma^\mu\gamma^5\psi .
$$

## 4.18　Summary of C, P, T Symmetry

$$
(-1)^\mu=\begin{cases}1, & \mu=0\\ -1, & \mu=1,2,3\end{cases}
$$

> **【C、P、T 下的 Dirac bilinears】**
>
> $\bar\psi\psi$；$i\bar\psi\gamma^5\psi$；$\bar\psi\gamma^\mu\psi$；$\bar\psi\gamma^\mu\gamma^5\psi$；$\bar\psi\sigma^{\mu\nu}\psi$；$\partial_\mu$。
>
> $P$；$+1$；$-1$；$(-1)^\mu$；$-(-1)^\mu$；$(-1)^\mu(-1)^\nu$；$(-1)^\mu$。
>
> $T$；$+1$；$-1$；$(-1)^\mu$；$(-1)^\mu$；$-(-1)^\mu(-1)^\nu$；$-(-1)^\mu$。
>
> $C$；$+1$；$+1$；$-1$；$+1$；$-1$；$+1$。
>
> $CPT$；$+1$；$+1$；$-1$；$-1$；$+1$；$-1$。
>
> $P$ 一行的 $\partial_\mu$：空间反演；$T$ 一行的 $\partial_\mu$：时间反演。

Free Dirac Lagrangian $\mathcal L=\bar\psi(i\gamma^\mu\partial_\mu-m)\psi$ 在 C、P、T 下均不变。

有些系统分别破坏 C、P、T Symmetry，但 CPT 尚未破坏。

## 参考文献

1.  David Tong. *Lectures on Quantum Field Theory*. University of Cambridge, Part III Mathematical Tripos lecture notes, 2006.

2.  Michael E. Peskin and Daniel V. Schroeder. *An Introduction to Quantum Field Theory*. Addison-Wesley, 1995.
