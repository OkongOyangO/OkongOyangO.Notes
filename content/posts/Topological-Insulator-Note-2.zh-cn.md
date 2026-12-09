---
title: "😒拓扑绝缘体note(2)｜陈数与Z2拓扑不变量"
date: 2022-02-21T22:07:16+08:00
draft: false
math: true
tags: ["Topological Insulator", "Topology", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

啊哈哈哈哈！笔记来咯！

<!--more-->

诶，这笔记都来了，怎么都不看啊？

tnnd，为什么不看！好吧，既然被你们知道了，这戏就不演了！

这次note，就是Chern Number，和Z2 invariant，代号——拓扑不变量！

只要把它上传了，我滴任务就完成啦！

nnd，给我玩阴的是吧（指不点赞），直接来吧（指求求你们了）

整活结束，上note～

![](/posts/topological-insulator-note-2/intro_2.jpg)

**手写原稿 PDF：**[topoins_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topoins_02/topoins_02_handwritten.pdf)

**LaTeX 排版 PDF：**[topoins_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topoins_02/topoins_02_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/470466041>

---

## 4　Topological Invariants

2 类 topological invariant：

- $\mathbb Z$：Quantized Hall conductance (2D)；

- $\mathbb Z_2$：**odd / even \# of surface state (3D) / helical state (2D)**。

## 4.1　Berry Phase & Berry Curvature

$$
\begin{aligned}
&\text{TISE}\quad H(R(t))\,|u_n(R(t))\rangle=\varepsilon_n(R(t))\,|u_n(R(t))\rangle\qquad\text{（存在 phase uncertainty）}\\
&\text{TDSE}\quad i\hbar\partial_t|\Psi(t)\rangle=H(R(t))\,|\Psi(t)\rangle
\end{aligned}
$$

在绝热近似下

$$
{}|\Psi(t)\rangle=e^{i\gamma_c(t)}\,e^{-\frac i\hbar\int_0^tdt'\,\varepsilon_n(R(t'))}\,|u_n(R(t))\rangle ,
$$

有 $\partial_t\gamma_c=i\langle u_n(t)|\partial_t|u_n(t)\rangle$：

$$
\gamma_c(R(t))=i\int dt\,\langle u_n(R(t))|\partial_t|u_n(R(t))\rangle
   =\int_C d\vec R\cdot\big[i\langle u_n(R)|\nabla_R|u_n(R)\rangle\big]
   =\int_C d\vec R\cdot\vec A_n(\vec R).
$$

> **【Berry connection】**
> 
> $$\vec A_n(\vec R)=i\langle u_n(\vec R)|\nabla_R|u_n(\vec R)\rangle\qquad\text{}\Rightarrow\text{ 参数空间的 vector potential}$$
>
> $A$ is gauge dependent：$|u_n(R)\rangle\to e^{i\chi}|u_n(R)\rangle$ 时 $A_n(R)\to A_n(R)-\nabla_R\chi$。
>

对于 loop $C$，$\gamma_c$ 将 gauge invariant。对 loop，可用 Stokes’ Thm：

$$
\gamma_c=\oint_Cd\vec R\cdot\vec A(\vec R)=\int_Sd\vec S\cdot\vec\Omega(\vec R).
$$

> **【Berry curvature】**
> 
> $$\vec\Omega^n(\vec R)=\nabla_R\times\vec A_n(\vec R)\qquad\text{}\Rightarrow\text{ 参数空间的 magnetic field}$$
> 
> $$\Omega^n_{\mu\nu}=\partial_\mu(A_n)_\nu-\partial_\nu(A_n)_\mu=i\big(\langle\partial_\mu u_n|\partial_\nu u_n\rangle-\langle\partial_\nu u_n|\partial_\mu u_n\rangle\big)$$
>

利用 completeness relation $\sum_n|u_n(R)\rangle\langle u_n(R)|=\mathbb 1$，以及

$$
\langle u_m(R)|\nabla_R|u_n(R)\rangle=\frac{\langle u_m(R)|\nabla_RH(R)|u_n(R)\rangle}{E_n-E_m}\qquad(m\neq n),
$$

则 Berry curvature 有另一种表述形式

$$
\vec\Omega^n=-\,\mathrm{Im}\sum_{m\neq n}\frac{\langle u_n(R)|\nabla_RH(R)|u_m(R)\rangle\times\langle u_m(R)|\nabla_RH(R)|u_n(R)\rangle}{(E_n-E_m)^2}.
$$

## 4.2　QH & Chern \#（从反常速度导出 QHE）

给晶格加入电场，一般而言加入 potential $\phi(\vec r)$，且 $\vec E(\vec r)=-\nabla\phi$。 但线性的 $\phi$ 均将破坏空间平移对称性，波矢 $k$ 不再是好量子数，Bloch Thm 不适用。 则可以引入一个 spatially uniform $\vec A=\vec A(t)$，对应 $\partial_t\vec A(t)=-\vec E$。Hamiltonian

$$
H(t)=\frac1{2m}\big(\vec p+e\vec A(t)\big)^2+V(r),
$$

$$
H(\vec q,t)=H\big(\vec q+\tfrac e\hbar\vec A(t)\big)\quad\text{{（无外场时的 Bloch Hamiltonian 形式）}}.
$$

令 $\vec k=\vec q+\frac e\hbar\vec A(t)$，用于表示电子在**无外场晶格中对应的波矢**。$\vec q$ 仍为好量子数：

$$
\frac{d\vec q}{dt}=0\quad\Rightarrow\quad\frac{d\vec k}{dt}=-\frac e\hbar\vec E .
$$

Velocity operator $\vec v=\dfrac{d\vec r}{dt}=\dfrac i\hbar[H,\vec r]$，在 momentum space 中为

$$
\vec v(\vec q)=e^{-i\vec q\cdot\vec r}\,\frac i\hbar[H,\vec r]\,e^{i\vec q\cdot\vec r}=\frac1\hbar\nabla_qH(\vec q,t).
$$

$\vec A(t)$ 的存在使 Hamiltonian 含时：$i\hbar\partial_t|\psi(t)\rangle=H(t)|\psi(t)\rangle$。 $|\psi(t)\rangle$ 总可用 $t$ 时刻 $|u_n(\vec q,t)\rangle$ 展开：

$$
{}|\psi(t)\rangle=\sum_ne^{-\frac i\hbar\int_{t_0}^tdt'\,E_n(t')}\,a_n(t)\,|u_n(\vec q,t)\rangle .
$$

代入 TDSE 得

$$
\frac{da_n(t)}{dt}=-\sum_ma_m(t)\,\langle u_n(t)|\partial_tu_m(t)\rangle\exp\Big(-i\int_{t_0}^tdt'\,\omega_{mn}(t')\Big),\qquad
   \omega_{mn}(t)=\big(E_m(t)-E_n(t)\big)/\hbar .
$$

考虑参数变化缓慢：$\langle u_n(q,t)|\partial_tu_n(q,t)\rangle=\partial_t\vec R\cdot\langle u_n(q,R)|\nabla_R|u_n(q,R)\rangle\ll1$。

- （零阶）$\partial_tR\approx0$ 时 $\partial_ta_n=0$ $\Rightarrow$ 绝热定理。

- （一阶）**令 $a_m^{(0)}=\delta_{mn}$**：

$$
\frac{da_m^{(1)}(t)}{dt}=-\langle u_m(q,t)|\partial_t|u_n(q,t)\rangle\,e^{-i\int_{t_0}^tdt'\,\omega_{nm}(t')} ,
$$

$$
m=n\ \Rightarrow\ \frac{da_n^{(1)}(t)}{dt}=0\ \ \text{（必然正交）};
$$

$$
m\neq n\ \Rightarrow\ a_m^{(1)}(t)=-i\hbar\frac{\langle u_m(q,t)|\partial_tu_n(q,t)\rangle}{E_n-E_m}\,e^{-i\int_{t_0}^tdt'\,\omega_{nm}(t')} .
$$

**部分演化到了其他态**。

从而

$$
\begin{aligned}
\vec v_n(\vec q)&=\langle u_n(t)|\vec v(\vec q)|u_n(t)\rangle\\
&=\frac1\hbar\nabla_qE_n(\vec q)-i\sum_{m\neq n}\Big(\frac{\langle u_n(\vec q,t)|\nabla_qH|u_m(\vec q,t)\rangle\langle u_m(\vec q,t)|\partial_tu_n(\vec q,t)\rangle}{E_n-E_m}-\text{h.c.}\Big).
\end{aligned}
$$

**利用** $\langle u_n(q,t)|\nabla_qH|u_m(q,t)\rangle=(E_n-E_m)\langle\nabla_qu_n(q,t)|u_m(q,t)\rangle$，从而

$$
\vec v_n(\vec q)=\frac1\hbar\nabla_qE_n(\vec q)-\Omega^n_{\vec q,t},\qquad
   \Omega^n_{\vec q,t}=i\big(\langle\nabla_qu_n|\partial_tu_n\rangle-\langle\partial_tu_n|\nabla_qu_n\rangle\big).
$$

**从而在电场中，$e^-$ 将得到一个反常横向速度 $\propto$ Berry curvature：**

$$
\nabla_q=\nabla_k,\qquad \partial_t=\partial_t\vec k\cdot\nabla_k=-\frac e\hbar\vec E\cdot\nabla_k ,
$$

$$
\Rightarrow\ \vec v_n(\vec q)=\frac1\hbar\nabla_kE_n(\vec k)-\frac e\hbar\vec E\times\vec\Omega^n(\vec k),\qquad
   \vec\Omega^n(\vec k)=i\langle\nabla_ku_n|\times|\nabla_ku_n\rangle .
$$

对应的电流（$f(\vec k)$：FD 分布，假设 FS 下填满）

$$
\vec j=-e\sum_n\int_{\text{BZ}}\frac{d^2\vec k}{(2\pi)^2}\,\vec v_n(\vec k)\,f(\vec k),
$$

其中 $\vec v_n$ 的两项分别为：$\frac1\hbar\nabla_kE_n(\vec k)$——对于满带，积分结果为 0；$-\frac e\hbar\vec E\times\vec\Omega^n(\vec k)$——Hall current。

$$
j_\alpha=\sigma_H\,\varepsilon_{\alpha\beta}E_\beta\quad\text{（{纵向电场 $\to$ 横向电流}）},\qquad
   \sigma_H=\frac{e^2}{h}\frac1{2\pi}\sum_n\int_{\text{BZ}}d^2\vec k\;\Omega^n(\vec k).
$$

由于 BZ $\sim$ torus，这将给出一个 Chern \# $\in\mathbb Z$。

> **【量子化 Hall 电导】**
> 
> $$\sigma_H=\nu\,\frac{e^2}{h},\qquad \nu=\frac1{2\pi}\sum_n\int_{\text{BZ}}d^2\vec k\;\Omega^n(\vec k)\in\mathbb Z$$
>

上述推导也可从 Kubo formula 导出，即 $\sigma_H\propto\sum_n\int_{\text{BZ}}d^2k\,\Omega^n(k)$。

## 4.3　Electric Polarization in a Cyclic Adiabatic Evolution

$$
\nabla\cdot\vec D=-\rho(t),\qquad \vec D=\varepsilon_0\vec E+\vec P,\qquad \partial_t\rho+\nabla\cdot\vec j=0 .
$$

无外场 $E$ 时（或 $E$ 很小时？？）：$\nabla\cdot\vec P+\rho=0\ \Rightarrow\ \nabla\cdot(\partial_t\vec P-\vec j)=0$。

在绝热过程中，up to a divergence free part，

$$
\Delta P_\alpha=\int_0^Tdt\,j_\alpha\qquad\text{（polarization density 变化）}.
$$

<strong>Polarization difference 有其拓扑含义 $\sim$ Berry phase。</strong>绝热过程中

$$
\vec v_n(\vec q)=\frac1\hbar\nabla_qE_n(\vec q)-\Omega^n_{\vec q,t},\qquad
   \vec j=-e\sum_n\int_{\text{BZ}}\frac{d^2k}{(2\pi)^2}\,\vec v_n(\vec k)f(\vec k),
$$

从而

$$
\Delta P_\alpha=e\sum_n\int_0^Tdt\int_{\text{BZ}}\frac{d\vec q}{(2\pi)^d}\,\Omega^n_{q_\alpha,t}\qquad\text{（Berry curvature）}.
$$

当绝热过程由 parameter $\lambda=\lambda(t)$ 描述：

$$
\Delta P_\alpha=e\sum_n\int_{\lambda(0)}^{\lambda(T)}d\lambda\int_{\text{BZ}}\Omega^n_{q_\alpha,\lambda},\qquad
   \Omega^n_{q_\alpha,\lambda}=\partial_{q_\alpha}A^n_\lambda-\partial_\lambda A^n_{q_\alpha}.
$$

在 cyclic evolution 中 $\lambda(T)$ 与 $\lambda(0)$ 为相同态，则 $q_\alpha$–$\lambda$ 形成 torus $\Rightarrow$ $\Delta P_\alpha$ 量子化。 Integral doesn’t track the history of $\lambda$，从而与 $\lambda$ 走多少圈无关。

> **【绝热循环的极化变化】**
>
> each cycle $\to$ $\Delta P_\alpha=e\nu a$（$a$：lattice constant；$\nu$：topological invariant）

Wannier function：$|\vec R,n\rangle=\dfrac1{(2\pi)^d}\displaystyle\int d\vec k\,e^{-i\vec k\cdot(\vec R-\vec r)}|u_{n,\vec k}\rangle$。

King-Smith & Vanderbilt：Polarization can be defined by the sum over all the bands of the center of the Wannier state associated with $\vec R=0$：

$$
\vec P=-e\sum_n\langle\vec R=0,n|\vec r|\vec R=0,n\rangle=-\frac e{2\pi}\oint d\vec k\cdot\vec A(\vec k),\qquad
   \vec A(\vec k)=i\sum_n\langle u_{n,k}|\nabla_k|u_{n,k}\rangle
$$

（**此处利用 $\vec r=i\nabla_k$**）。

<strong>Summary：</strong>绝热过程（cyclic）产生的 polarization difference 可能有拓扑量子化效应（无实例计算）。

## 4.4　Thouless Pump

考虑 1D insulator 的 cyclic adiabatic evolution $H(k,t+T)=H(k,t)$：charge pump $\in\mathbb Z$ $\Rightarrow$ topological invariant。 对应的 polarization change

$$
\Delta P=\frac e{2\pi}\oint\big[A(k,T)-A(k,0)\big]=nea .
$$

**例 1** Rice-Mele model　 **奇数 & 偶数 site 的 potential / hopping 不同**：

$$
H=+h_{st}(t)\sum_i(-1)^ic_i^\dagger c_i+\frac12\sum_{i=1}^N\big[t_0+\delta(t)(-1)^i\big]c_i^\dagger c_{i+1}+\text{h.c.},
$$

$$
\delta(t)=\delta_0\cos\frac{2\pi t}T,\qquad h_{st}(t)=h_0\sin\frac{2\pi t}T ,
$$

其中 $\delta(t)$ $\to$ displacement of $i$-th & $(i+1)$-th $e^-$ from their respective equilibrium；$h_{st}(t)$ $\to$ staggered on-site potential。

考虑 $2N$ lattice sites 并采用 PBC 边条件，则可用 FT

$$
a_k=\frac1{\sqrt N}\sum_{j\in2n}c_je^{-ikj},\qquad b_k=\frac1{\sqrt N}\sum_{j\in2n+1}c_je^{-ikj},
$$

从而

$$
H=\sum_k\big(a_k^\dagger\ b_k^\dagger\big)\,\vec d(k,t)\cdot\vec\sigma\begin{pmatrix}a_k\\ b_k\end{pmatrix},\qquad
   \begin{cases}
   d_x=\frac12\big(t_0+\delta(t)\big)+\frac12\big(t_0-\delta(t)\big)\cos k\\[2pt]
   d_y=-\frac12\big(t_0-\delta(t)\big)\sin k\\[2pt]
   d_z=h_{st}(t)
   \end{cases}
$$

从而瞬时 dispersion relation 为

$$
\epsilon_\pm(k,t)=\pm|\vec d(k,t)|=\pm\Big[h_0^2\sin^2\frac{2\pi t}T+\delta_0^2\cos^2\frac{2\pi t}T\sin^2\frac k2+t_0^2\cos^2\frac k2\Big]^{1/2}.
$$

简并点 $\Rightarrow$ $h_0=0$ 或 $\delta_0=0$，$t_0=0$，这将成为拓扑相变点。gap $\Delta E=\min(2|t_0|,2|h_0|,2|\delta_0|)$。 Adiabatic condition：$T\gg\hbar/\min(2|t_0|,2|h_0|,2|\delta_0|)$。

> **【Charge pump】**
> 
> $$n_c=\int_0^Tdt\int_{\text{BZ}}\frac{dk}{2\pi}\,\Omega^n_{k,t} =-\frac1{4\pi}\int dk\int_0^Tdt\,\frac{\vec d(k,t)\cdot\big[\partial_k\vec d(k,t)\times\partial_t\vec d(k,t)\big]}{|\vec d(k,t)|^3} =-\mathrm{sgn}(t_0h_0\delta_0)$$
>
> **Chern number 为 $\pm1$ if $t_0h_0\delta_0\neq0$，且在 $t_0h_0\delta_0=0$ 将发生拓扑相变。**
>

**Charge pumping 可由 open chain 的 edge state 解释.** $\delta(t)\neq0$，$h_{st}(t)=0$ $\Rightarrow$ Rice-Mele model 变为 SSH model（此时 $h_0\neq0$）。 $t=0$ 时，不妨设 $(\delta(t),h_{st}(t))=(+\delta_0,0)$，此时 hopping term 为 $t_0-\delta_0,\ t_0+\delta_0,\ t_0-\delta_0,\ t_0+\delta_0,\ \dots$ $t_0>\delta_0>0$ 时，存在 2 个 end state（zero mode），degenerate at $h_0=0$。

- half-filling 时，可认为 left end state **empty**，right end state **occupied**。

- increase $t$，$h_{st}(t)\neq0$，zero mode 分离到 valence / conduction band。

- $t=T/2$ 时，$(\delta(t),h_{st}(t))=(-\delta_0,0)$，此时 end state 变为 bulk state。

- increase $t$，end state 再次出现，但变为 left end state **empty** $\to$ occupied，right end state **occupied** $\to$ empty。

- $t=T$ 时，回到 $t=0$ 初态，Hamiltonian 不变，但 charge pump 发生。

![图 1](/posts/topological-insulator-note-2/fig_1.png)

![图 2](/posts/topological-insulator-note-2/fig_2.png)

## 4.5　Fu-Kane Spin Pump

将 Rice-Mele model 从 spinless 推广到 spin-1/2 即可：

$$
H=h_{st}(t)\sum_{i,\sigma=\pm1}(-1)^ic_{i,\sigma}^\dagger\sigma^z_{\sigma\sigma'}c_{i,\sigma'}+\frac12\sum_{i,\sigma=\pm1}\big[t_0+(-1)^i\delta(t)\big]c_{i,\sigma}^\dagger c_{i+1,\sigma}+\text{h.c.},
$$

$$
\big(\delta(t),h_{st}(t)\big)=\Big(\delta_0\cos\frac{2\pi t}T,\ h_0\sin\frac{2\pi t}T\Big).
$$

此时 staggered on-site potential 变为 staggered magnetic field（对不同 spin 有相反的场）。

令 $\phi_{k,\uparrow}^\dagger=(a_{k,\uparrow}^\dagger,b_{k,\uparrow}^\dagger)$，$\phi_{k,\downarrow}^\dagger=(a_{k,\downarrow}^\dagger,b_{k,\downarrow}^\dagger)$，可将 Hamiltonian 写为（$4\times4$ Bloch Hamiltonian 的和）

$$
H=\sum_k\big(\phi_{k,\uparrow}^\dagger\ \phi_{k,\downarrow}^\dagger\big)\begin{pmatrix}\vec d_+\cdot\vec\sigma & \\ & \vec d_-\cdot\vec\sigma\end{pmatrix}\begin{pmatrix}\phi_{k,\uparrow}\\ \phi_{k,\downarrow}\end{pmatrix},\qquad
   \begin{cases}
   (\mathbf d_\pm)_x=\frac12\big(t_0+\delta(t)\big)+\frac12\big(t_0-\delta(t)\big)\cos k\\[2pt]
   (\mathbf d_\pm)_y=-\frac12\big(t_0-\delta(t)\big)\sin k\\[2pt]
   (\mathbf d_\pm)_z=\pm h_{st}(t)
   \end{cases}
$$

此时 model 中的 spin-up & spin-down 被 decouple $\to$ spin-up & spin-down 可分别对应 Chern number（不守恒时？）。 由于 $(\vec d_\pm)_z$ 正负号不同，则 2 者的 Berry curvature 相差负号：

$$
\Delta P_\uparrow=+ea,\qquad \Delta P_\downarrow=-ea .
$$

> **【Spin pump】**
>
> 合并来看，总体无 charge pump，但有 quantized spin pump。

**推广到自旋不守恒的例子（引入 SOC，Fu & Kane）**：

$$
V_{so}=\sum_{i,\sigma,\sigma'}i\,\vec e_{so}\cdot\vec\sigma_{\sigma\sigma'}\big(c_{i,\sigma}^\dagger\sigma_{\sigma\sigma'}c_{i+1,\sigma'}-c_{i+1,\sigma}^\dagger\sigma_{\sigma\sigma'}c_{i,\sigma'}\big),
$$

$\vec e_{so}$：characterize SOC 的任意 vector。 从而 $\sigma^z$ 不再为好量子数，写成 Bloch Hamiltonian 形式为

$$
V_{so}=\sum_{k,\sigma\sigma'}i\,\vec e_{so}\cdot\vec\sigma_{\sigma\sigma'}\big[(1-e^{ik})a_{k,\sigma}^\dagger b_{k,\sigma'}-(1-e^{-ik})b_{k,\sigma}^\dagger a_{k,\sigma'}\big],
$$

即引入了 off-diagonal 项。

但此时还有 TRS：

$$
H(-t)=\Theta H(t)\Theta^{-1}\qquad\text{（$\Theta=i\sigma_yK$ 并不作用于此 $t$？不然有点废话）}.
$$

对于 cyclic adiabatic evolution，有 $H(t)=H(t+T)$，有 2 个 time reversal invariant 时刻

$$
H(t_i^*)=\Theta H(t_i^*)\Theta^{-1},\qquad t_1^*=0,\quad t_2^*=T/2 .
$$

在 $t_1^*$、$t_2^*$ 存在 Kramers degeneracy：互为 TR counterpart 的 2 个态有 same energy。

## 4.6　Integer Quantum Hall Effect：Laughlin Argument

cylinder——2D $e^-$ gas：

![图 3](/posts/topological-insulator-note-2/fig_3.png)

$$
J_x=\sigma_{xy}E_y ,
$$

$$
\frac{dQ}{dt}=-\oint_{C_y}dl\,J_x=-\sigma_{xy}\oint_{C_y}dl\,E_y=-\sigma_{xy}\iint_{S_y}d\vec S\cdot\nabla\times\vec E
   =-\sigma_{xy}\iint_{S_y}d\vec S\cdot\Big(-\frac{\partial\vec B}{\partial t}\Big)=\sigma_{xy}\frac{d\Phi}{dt},
$$

$$
\Delta Q=\sigma_{xy}\Delta\Phi
$$

（当 $\Delta Q$ 与 $\Delta\Phi$ 分别取 quantum 时，$\sigma_{xy}$ 也量子化）。 $\Delta\Phi$ 取磁通量子 $\Delta\Phi=\phi_0=h/e$ $\Rightarrow$ $\sigma_{xy}=\frac eh\Delta Q$。

**$\Delta Q$ 的确定.** $\Phi$ 的变化 $\Leftrightarrow$ gauge transformation of $\vec A$ field：$\vec p+e\vec A\to\vec p+e(\vec A+\delta\vec A)$。 $\delta\vec A=\frac\hbar e\nabla\lambda$ 对应 wave function 的 gauge transformation $\Psi(r)\to e^{i\lambda(r)}\Psi(r)$。 One flux quantum 的变化对应

$$
\oint_{C_y}\delta\vec A\cdot d\vec l=\phi_0=\oint\nabla\Big(\frac\hbar e\lambda\Big)\cdot d\vec l=\frac\hbar e\Delta\lambda\Big|_{C_y(0)}^{C_y(2\pi)}=2\pi\frac\hbar e
   \quad\Rightarrow\quad \lambda(\vec r,\Phi=\phi_0)-\lambda(\vec r,\Phi=0)=2\pi .
$$

则 $e^{i\Delta\lambda}=1$ $\to$ 对 single particle 无影响（单体 spectrum 回复），**但可以改变 occupancy of electron，从而 $\Delta Q=ne$。**

![图 4](/posts/topological-insulator-note-2/fig_4.png)

> **【Laughlin argument】**
>
> 从而 $\sigma_{xy}=n\dfrac{e^2}{h}$。

可以视为 adiabatic charge pump 的 2D generalization。

同样可以将 Fu-Kane argument 推广到 Laughlin argument 中，从而得到 QSHE：

$$
H(\Phi=0)=\Theta H(\Phi=0)\Theta^{-1},\qquad H(\Phi=\phi_0/2)=\Theta H(\Phi=\phi_0/2)\Theta^{-1},
$$

TRS 给出不同的 topological invariant。 **Variation by half flux quantum $\Rightarrow$ 改变 electron parity at two ends。**

## 4.7　TRS & $\mathbb Z_2$ index（从 TRS 定义一个 topological invariant）

TRS means：$[\mathcal H(\vec r),\Theta]=0$ $\Leftrightarrow$ $H(-\vec k)=\Theta H(\vec k)\Theta^{-1}$（**动量空间的等价表述**）。

**TRIMs：$H(\Gamma_i)=\Theta H(\Gamma_i)\Theta^{-1}$ $\to$ doubly degenerate（Kramers degeneracy）**，因为 spin 导致 $\Theta=i\sigma_yK$。

引入 spin 的 TI 至少需要 4-band，因为 spin 间的 band 有简并点。 **共有 $2N$ bands，可用 $(n,\mathrm I)$ 与 $(n,\mathrm{II})$ 表示 time reversal counterpart**：

$$
{}|u_n^{\mathrm I}(-k)\rangle=-e^{i\chi_{k,n}}\,\Theta\,|u_n^{\mathrm{II}}(k)\rangle ,
$$

$\chi_{k,n}$ 取决于所取 eigenstate $|u_n^s(k)\rangle$ 的相位。

![图 5](/posts/topological-insulator-note-2/fig_5.png)

**$N=4$ 例子，$2N=8$ bands**

$$
\Theta|u_n^{\mathrm I}(-k)\rangle=-\Theta e^{i\chi_{k,n}}\Theta|u_n^{\mathrm{II}}(k)\rangle=e^{-i\chi_{k,n}}|u_n^{\mathrm{II}}(k)\rangle\qquad\text{（利用 }\Theta^2=-1\text{ for spin-1/2）},
$$

从而有

$$
{}|u_n^{\mathrm{II}}(-k)\rangle=e^{i\chi_{-k,n}}\,\Theta\,|u_n^{\mathrm I}(k)\rangle .
$$

**Partial polarization.**

$$
P^s=\int_{\text{BZ}}\frac{dk}{2\pi}A_k^s,\qquad A_k^s=i\sum_n\langle u_n^s(k)|\nabla_k|u_n^s(k)\rangle ,
$$

$A_k^s$ 为所有 $s$-index band 的 Berry connection 的叠加。 但这与 I、II 的 arbitrary choice 有关。

$$
P^{\mathrm I}=\int_0^\pi\frac{dk}{2\pi}A_k^{\mathrm I}+\int_{-\pi}^0\frac{dk}{2\pi}A_k^{\mathrm I}
   =\int_0^\pi\frac{dk}{2\pi}A_k^{\mathrm I}+\int_0^\pi\frac{dk}{2\pi}A_{-k}^{\mathrm I}.
$$

TRS $\Rightarrow$ $\langle\Theta u_n^{\mathrm{II}}(k)|\partial_k|\Theta u_n^{\mathrm{II}}(k)\rangle=-\langle u_n^{\mathrm{II}}(k)|\partial_k|u_n^{\mathrm{II}}(k)\rangle$。

$$
A_{-k}^{\mathrm I}=i\sum_n\langle u_n^{\mathrm I}(-k)|\partial_k|u_n^{\mathrm I}(-k)\rangle ,
$$

代入 $|u_n^{\mathrm I}(-k)\rangle=-e^{i\chi_{k,n}}\Theta|u_n^{\mathrm{II}}(k)\rangle$：

$$
A_{-k}^{\mathrm I}=i\sum_n\big[\langle\Theta u_n^{\mathrm{II}}(k)|\partial_k|\Theta u_n^{\mathrm{II}}(k)\rangle+i\partial_k\chi_{k,n}\big]=A_k^{\mathrm{II}}-\sum_n\partial_k\chi_{k,n} ,
$$

$$
\Rightarrow\ P^{\mathrm I}=\int_0^\pi\frac{dk}{2\pi}A_k-\frac1{2\pi}\sum_n(\chi_{\pi,n}-\chi_{0,n}),
$$

其中 $A_k=A_k^{\mathrm I}+A_k^{\mathrm{II}}$（depending on eigenvector phase choice）。

引入 $U(2N)$ matrix（$m,n$：**band index**）

$$
w_{mn}(k)=\langle u_m(-k)|\Theta|u_n(k)\rangle ,
$$

$\Theta|u_n(k)\rangle$ 变为 TR counterpart。从而非零矩阵元仅能是

$$
\langle u_n^{\mathrm I}(-k)|\Theta|u_n^{\mathrm{II}}(k)\rangle=-e^{-i\chi_{k,n}},\qquad
   \langle u_n^{\mathrm{II}}(-k)|\Theta|u_n^{\mathrm I}(k)\rangle=e^{-i\chi_{-k,n}} ,
$$

从而 $w(k)$ matrix 为 $2\times2$ 小矩阵的直和（分块对角），上面两式为小矩阵元的 off-diagonal term。

> **【TRIM 处 $w$ 反对称】**
>
> 在 $k=0,\pi$ 的 TRIMs，$w$ is antisymmetric：**因为此时 $\chi_{k,n}$ 与 $\chi_{-k,n}$ 相同，而 $2\times2$ off-diagonal term 差负号。**

反对称矩阵 $\to$ characterized by **Pfaffian**：

$$
\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}=\exp\Big[i\sum_n(\chi_{\pi,n}-\chi_{0,n})\Big],\qquad
   \mathrm{Pf}\begin{pmatrix}0&e^{-i\chi_{0,n}}\\-e^{-i\chi_{0,n}}&0\end{pmatrix}=e^{-i\chi_{0,n}}
$$

（**TRIM 点的本征性质**）。

从而

$$
P^{\mathrm I}=\int_0^\pi\frac{dk}{2\pi}A_k-\frac1{2\pi}\sum_n(\chi_{\pi,n}-\chi_{0,n})
   =\frac1{2\pi}\Big[\int_0^\pi dk\,A_k+i\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big].
$$

$P^{\mathrm{II}}$ 也有类似表达：

$$
P^{\mathrm{II}}=\frac1{2\pi}\Big[\int_{-\pi}^0dk\,A_k-i\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big],\qquad
   \text{}P^{\mathrm{II}}=P^{\mathrm I}\text{ modulo an integer}.
$$

> **【Charge / time-reversal polarization】**
>
> charge polarization $P_\rho=P^{\mathrm I}+P^{\mathrm{II}}$；time-reversal polarization $P_\theta=P^{\mathrm I}-P^{\mathrm{II}}$。

$$
\begin{aligned}
P_\theta&=\frac1{2\pi}\Big[\int_0^\pi dk\,A_k-\int_{-\pi}^0dk\,A_k+2i\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big]\\
&=\frac1{2\pi i}\Big[\int_0^\pi dk\,\mathrm{Tr}[w^\dagger\nabla_kw]-2\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big],
\end{aligned}
$$

其中

$$
\mathrm{Tr}[w^\dagger\nabla_kw]=\mathrm{Tr}\Big[\begin{pmatrix}0&e^{-i\chi_{-k,n}}\\-e^{i\chi_{k,n}}&0\end{pmatrix}\nabla_k\begin{pmatrix}0&-e^{-i\chi_{k,n}}\\e^{i\chi_{-k,n}}&0\end{pmatrix}\Big]
   =i\nabla_k\chi_{-k,n}-i\nabla_k\chi_{k,n} .
$$

**利用 $w$ 的幺正性 $w^\dagger=w^{-1}$**：

$$
\mathrm{Tr}[w^\dagger\nabla_kw]=\mathrm{Tr}[w^{-1}\nabla_kw]=\mathrm{Tr}[\nabla_k\ln w(k)]=\nabla_k\ln\det[w(k)] ,
$$

$$
\begin{aligned}
\Rightarrow\ P_\theta&=\frac1{2\pi i}\Big[\int_0^\pi dk\,\mathrm{Tr}[w^\dagger\nabla_kw]-2\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big]
=\frac1{2\pi i}\Big[\int_0^\pi dk\,\nabla_k\big(\ln\det[w(k)]\big)-2\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big]\\
&=\frac1{2\pi i}\Big[\ln\frac{\det(w(\pi))}{\det(w(0))}-2\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big].
\end{aligned}
$$

> **【$\mathbb Z_2$ index $P_\theta$】**
> 
> $$(-1)^{P_\theta}=\frac{\sqrt{\det(w(0))}}{\mathrm{Pf}(w(0))}\,\frac{\sqrt{\det(w(\pi))}}{\mathrm{Pf}(w(\pi))}=\mathrm{sgn}\big[\mathrm{Pf}(w(0))\,\mathrm{Pf}(w(\pi))\big]\qquad\big([\mathrm{Pf}(A)]^2=\det(A)\big)$$
>
> 此处看出有一个 gauge-$\chi_{k,n}$-invariant $\mathbb Z_2$-index $P_\theta$：因为 LHS $=\pm1$，而右侧是一个波函数空间的性质量，从而 $P_\theta$ 在 modulo 2 后**与 gauge 选择无关**。
>

对于 cyclic process $H(t+T)=H(t)$，有

$$
H(t_1^*=0)=\Theta H(0)\Theta^{-1},\qquad H(t_2^*=T/2)=\Theta H(T/2)\Theta^{-1} .
$$

The change of time reversal polarization $P_\theta$ is gauge invariant：

$$
\nu=\big[P_\theta(T/2)-P_\theta(0)\big]\bmod2\qquad\text{（{仅有 mod 2 后对不同 gauge 有意义}）}.
$$

可以将 cyclic process 中的 $t_i^*$ 与 TRIM $\Gamma_i$ 作一一对应，从而

> **【$\mathbb Z_2$ index（TRIM 形式）】**
> 
> $$(-1)^\nu=\prod_i\frac{\sqrt{\det[w(\Gamma_i)]}}{\mathrm{Pf}[w(\Gamma_i)]}$$
>
> $\nu=0$；$\to$ topologically trivial；$\to$ absence of Kramers degenerate edge state。
> 
> $\nu=1$；$\to$ topologically nontrivial；$\to$ presence of Kramers degenerate edge state。
>
> （体边对应）

edge $\to$ bulk $\to$ edge 对应有限系统中的 pump（？）

## 参考文献

1.  Shun-Qing Shen（沈顺清）. *Topological Insulators: Dirac Equation in Condensed Matter*. Springer.
