---
title: "😏拓扑绝缘体note(1)｜从Dirac方程到边缘态"
date: 2022-02-18T22:06:02+08:00
draft: false
math: true
tags: ["Topological Insulator", "Topology", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

你说这 [@O空O扬O](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7)，一次一次一次学了多少次拓扑绝缘体了，换汤不换药啊！

<!--more-->

别人也有理由说，我搞其他方向的，我不需要会这些的啊。

你这都什么知识啊，你让[@O空O扬O](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7)学，[@O空O扬O](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7) 现在什么水平，就这么点固体物理和拓扑的知识储备它能学吗？学不了，没这个能力知道吗？

再下去要学不会了，学不会之后退学，退学之后寄，寄了就remake。

画外音：但换句话说，[@O空O扬O](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7) 是目前最有潜力学会拓扑绝缘体的...

哎哟，谢天谢地！我已经说了，你像这样的知识点本身基础就没打好，你能跟我保证以后读paper、面试这样关键的时候[@O空O扬O](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7) 能发挥出来啊，务实一点！

我劝[@O空O扬O](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7)，先把自己的基础知识，拓扑绝缘体的这个理念先搞懂，跟着书本推式子推得蛮好的，你跳步干什么你告诉我。

到头来学不会看了一遍又一遍，还怪教材，你倒告诉我怎么解释？

脸都不要了！

![](/posts/topological-insulator-note-1/intro_2.jpg)

---

整活结束，上正文。

**手写原稿 PDF：**[topoins_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topoins_01/topoins_01_handwritten.pdf)

**LaTeX 排版 PDF：**[topoins_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topoins_01/topoins_01_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/469284696>

---

## 2　Starting from the Dirac Equation

## 2.1　Dirac Equation

$$
H=c\,\vec p\cdot\vec\alpha+mc^2\beta ,\qquad \alpha_i^2=\beta^2=1,\qquad \{\alpha_i,\alpha_j\}=0\quad(i\neq j;\ i=0\Leftrightarrow\alpha_0=\beta).
$$

$\Rightarrow$ Clifford algebra $\Rightarrow$ matrix form.

1.  1D / 2D：Pauli matrix（$D$ 不包含时间维度）。

$$
\{\sigma_i,\sigma_j\}=2\delta_{ij},\qquad
         \sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad
         \sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad
         \sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.
$$

从而 1D、2D 从中选 2 / 3 个即可（均为 $2\times2$ matrix）：

- e.g. 1D：$\alpha_x=\sigma_x$，$\beta=\sigma_z$；

    - e.g. 2D：$\alpha_x=\sigma_x$，$\alpha_y=\sigma_y$，$\beta=\sigma_z$。

2.  3D：至少要 $4\times4$ matrix representation：

$$
\alpha_i=\begin{pmatrix}0&\sigma_i\\ \sigma_i&0\end{pmatrix}=\sigma_x\otimes\sigma_i,\qquad
         \beta=\begin{pmatrix}\sigma_0&0\\0&-\sigma_0\end{pmatrix}=\sigma_z\otimes\sigma_0 .
$$

$H_{\text{Dirac}}$ 对应本征能量 $E_\pm=\pm\sqrt{m^2c^4+p^2c^2}$。负能部分 $\Rightarrow$ anti-particle。

$H_{\text{Dirac}}$ 描述 (non-interacting) many-body state，负能态填满：

- particle $\Rightarrow$ 正能态一个态被占据；

- hole $\Rightarrow$ 负能态一个态未占据。

**$m\to-m$，令 $\beta\to-\beta$，则方程不变，且 $\alpha_i,\beta$ 满足所有 anticommutation relation** $\Rightarrow$ particles with $\pm$ masses 没有 topological distinction。

## 2.2　Solutions of Bound States

当 $m$ 随空间位置发生变化（反号），可能形成 bound state **$\Rightarrow$ 这体现 Dirac Eqn. 与 TI 的联系。**

**例 1** 一维 example　 取 $v\vec p\cdot\vec\alpha$ 中 $p_x=-i\hbar\partial_x$，$\alpha_x=\sigma_x$：

$$
h(x)=-iv\hbar\partial_x\sigma_x+m(x)v^2\sigma_z,\qquad
   m(x)=\begin{cases}-m_1, & x<0\\ +m_2, & x\ge0\end{cases}\qquad(m_{1,2}>0).
$$

将矩阵写开，本征方程为

$$
\begin{pmatrix} m(x)v^2 & -iv\hbar\partial_x\\ -iv\hbar\partial_x & -m(x)v^2\end{pmatrix}
   \begin{pmatrix}\varphi_1(x)\\ \varphi_2(x)\end{pmatrix}=E\begin{pmatrix}\varphi_1(x)\\ \varphi_2(x)\end{pmatrix}.
$$

**代入试探解** $\begin{pmatrix}\varphi_1\\ \varphi_2\end{pmatrix}=\begin{pmatrix}\varphi_1^+\\ \varphi_2^+\end{pmatrix}e^{-\lambda_+x}$（$x>0$），则

$$
\det\begin{pmatrix} m_2v^2-E & iv\hbar\lambda_+\\ iv\hbar\lambda_+ & -E-m_2v^2\end{pmatrix}=0
   \quad\Rightarrow\quad \lambda_+=\pm\sqrt{m_2^2v^4-E^2}\,/\,v\hbar .
$$

1.  $m_2^2v^4< E^2$ 时，$\lambda_+$ pure imaginary $\Rightarrow$ extended state（bulk state），此处不感兴趣。

2.  $m_2^2v^4>E^2$ 时，此为 bound state：$\displaystyle \varphi_1^+=-\frac{iv\hbar\lambda_+}{m_2v^2-E}\,\varphi_2^+$。

类似地，对 $x<0$ 也有试探解 $\vec\varphi(x)=\vec\varphi^-e^{+\lambda_-x}$，得

$$
\lambda_-=\sqrt{m_1^2v^4-E^2}\,/\,v\hbar,\qquad \varphi_1^-=-\frac{iv\hbar\lambda_-}{m_1v^2+E}\,\varphi_2^- .
$$

$x=0$ 处波函数连续 $\Rightarrow$ $\vec\varphi^+=\vec\varphi^-$，从而

$$
\frac{-\sqrt{m_2^2v^4-E^2}}{m_2v^2-E}=-\frac{\sqrt{m_1^2v^4-E^2}}{m_1v^2+E}.
$$

从而有 $E=0$ 解

$$
\Psi(x)=\sqrt{\frac{v}{\hbar}\frac{m_1m_2}{m_1+m_2}}\begin{pmatrix}1\\ i\end{pmatrix}e^{-|m(x)vx|/\hbar}.
$$

> **【零能边界态】**
>
> 若将真空视为 $m\to+\infty$（对应真空中波函数衰减迅速），则对于 $m<0$ 的 OBC 材料，存在零能边界态。

## 2.3　Robustness of zero mode

$$
H\varphi=E\varphi\overset{E=0}{=}0
   \ \Rightarrow\ \big(-iv\hbar\partial_x\sigma_x+m(x)v^2\sigma_z\big)\varphi(x)=0
   \ \overset{\ \sigma_x\times\ }{\Longrightarrow}\ \partial_x\varphi(x)=-\frac{m(x)v}{\hbar}\sigma_y\varphi(x).
$$

取 $\sigma_y$ 的本征态：$\sigma_y\varphi_\eta(x)=\eta\,\varphi_\eta(x)$，$\varphi_\pm=\frac1{\sqrt2}\begin{pmatrix}1\\ \pm i\end{pmatrix}\varphi(x)$。

$$
\Rightarrow\ \partial_x\varphi(x)=-\eta\frac{m(x)v}{\hbar}\varphi(x),\qquad
   \varphi_\eta(x)\propto\frac1{\sqrt2}\begin{pmatrix}1\\ \eta i\end{pmatrix}\exp\Big[-\int^x\eta\frac{m(x')v}{\hbar}\,dx'\Big].
$$

$x\to\pm\infty$：$\varphi(x)\propto\exp\big(-|m(\pm\infty)vx|/\hbar\big)$。 对任意 $m(x)$ 分布，总存在零能模 $\Rightarrow$ Robustness。

## 2.4　2D case

$p_y=\hbar k_y$ 为好量子数。此时有 2 个解

$$
\begin{aligned}
\Psi_+(x,k_y)&=\sqrt{\frac{v}{\hbar}\frac{m_1m_2}{m_1+m_2}}\begin{pmatrix}1\\0\\0\\i\end{pmatrix}e^{-|m(x)vx|/\hbar+ik_yy},\\
\Psi_-(x,k_y)&=\sqrt{\frac{v}{\hbar}\frac{m_1m_2}{m_1+m_2}}\begin{pmatrix}0\\1\\i\\0\end{pmatrix}e^{-|m(x)vx|/\hbar+ik_yy},
\end{aligned}
\qquad\text{对应能量}\quad
\begin{cases}\epsilon_+=\hbar vk_y\\ \epsilon_-=-\hbar vk_y\end{cases}
$$

两个 spinor 在 spin / 正反粒子自由度上正交。 取 $\vec\Sigma=\begin{pmatrix}\vec\sigma&\\&\vec\sigma\end{pmatrix}$，$\langle\Psi|\vec\Sigma|\Psi\rangle$ 可给出 spin 方向：$\langle\vec\Sigma\rangle_\pm=\pm\hat z$。

**检验**：将 $H$ 拆为 2 部分 $m(x)v^2\beta+vp_x\alpha_x$ 与 $vp_y\alpha_y$，则

$$
\big(m(x)v^2\beta+vp_x\alpha_x\big)\Psi_\pm=0,\qquad (vp_y\alpha_y)\Psi_\pm=\pm vp_y\Psi_\pm .
$$

对应群速度 $v_\pm=\dfrac{\partial\epsilon_\pm}{\hbar\,\partial k}=\pm v$。 此时存在 helical state，因为体系有 TRS，群速度与 spin 绑定（2D QSHE）。

![图 1](/posts/topological-insulator-note-1/fig_1.png)

更进一步，$p_z=0$ 的 Dirac Eqn. 对于不同 spin 退化为 2 个 indep. 方程：

$$
h(x)=vp_x\sigma_x\pm vp_y\sigma_y+m(x)v^2\sigma_z ,
$$

其中 $\pm vp_y\sigma_y$ 对应不同 velocity。

## 2.5　Why not Dirac Equation?

类真空的纯 linear Dirac Eqn. $\Rightarrow$ 解释边界态； 但由于 Dirac Eqn. 的 symmetry（TRS）$\Rightarrow$ $m>0$、$m<0$ 无拓扑区别。 综上，linear Dirac Eqn. 不适于描述……

## 2.6　Quadratic Correction to the Dirac Equation

$$
H=v\vec p\cdot\vec\alpha+(mv^2-B\vec p^{\,2})\beta .
$$

平方项使 $m$ 与 $-m$ 的对称破缺，从而与 linear Dirac Eqn. 在拓扑上不同。

![图 2](/posts/topological-insulator-note-1/fig_2.png)

## 2.7　Bound States of Modified Dirac Equation

**1D case.** **$\alpha_x=\sigma_x$，$\beta=\sigma_z$ 即可**：

$$
h(x)=vp_x\sigma_x+(mv^2-Bp_x^2)\sigma_z .
$$

考虑 $x\ge0$ 的 OBC，考虑 zero mode：

$$
\sigma_x\times\big(h(x)\varphi(x)=0\big)\ \Rightarrow\
   \partial_x\varphi(x)=-\frac1{v\hbar}\big(mv^2+B\hbar^2\partial_x^2\big)\sigma_y\varphi(x).
$$

令 $\varphi(x)=\chi_\eta\phi(x)$（$\chi_\eta$ 为 $\sigma_y$ 本征态），

$$
\partial_x\phi(x)=-\frac{\eta}{v\hbar}\big(mv^2+B\hbar^2\partial_x^2\big)\phi(x).
$$

令 $\phi(x)\propto e^{-\lambda x}$，从而

$$
B\hbar^2\lambda^2-\eta v\hbar\lambda+mv^2=0\quad\Rightarrow\quad
   \lambda_++\lambda_-=\frac{\eta v}{\hbar B},\qquad \lambda_+\lambda_-=\frac{mv^2}{B\hbar^2}.
$$

组合以满足边条件。OBC 要求 $\phi(x=0)=\phi(x=+\infty)=0$：

$$
\varphi_\eta(x)=\frac{C}{\sqrt2}\begin{pmatrix}\mathrm{sgn}(B)\\ i\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big),\qquad
   \xi_\pm^{-1}=\frac{v}{2|B|\hbar}\big(1\pm\sqrt{1-4mB}\big).
$$

> **【存在条件】**
>
> 此解在 $mB>0$ 才存在！2D、3D case 也一样。

分布如图：

![图 3](/posts/topological-insulator-note-1/fig_3.png)

等效 4 分量形式为（在高维系统中用到）

$$
\Psi_1=\frac{C}{\sqrt2}\begin{pmatrix}\mathrm{sgn}(B)\\0\\0\\i\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big),\qquad
   \Psi_2=\frac{C}{\sqrt2}\begin{pmatrix}0\\ \mathrm{sgn}(B)\\ i\\0\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big).
$$

**2D case：Helical state.** 分解为 2 支

$$
h_\pm=vp_x\sigma_x\pm vp_y\sigma_y+(mv^2-Bp^2)\sigma_z .
$$

$h_\pm$ 分别不是 TRS 的，但原先的 4 分量 $H$ 为 TRS 的。 **将 $y$ 部分视为 perturbation，以 $\{\Psi_1,\Psi_2\}$ 为 basis**：

$$
\Delta H_{2D}=vp_y\alpha_y-Bp_y^2\beta,\qquad
   H_{\text{eff}}=\big(\langle\Psi_1|,\langle\Psi_2|\big)\,\Delta H_{2D}\begin{pmatrix}|\Psi_1\rangle\\ |\Psi_2\rangle\end{pmatrix}
   =vp_y\,\mathrm{sgn}(B)\,\sigma_z .
$$

$\mathrm{sgn}(B)$ 说明 $B=0$ 则 helical state 将消失。 $\epsilon_{p_y,\pm}=\pm vp_y$ $\to$ 2 种群速度 $+v\hat y$ 与 $-v\hat y$ $\Rightarrow$ helical states。

Exact solution of edge states：

$$
\epsilon_{p_y,\pm}=\pm vp_y\,\mathrm{sgn}(B),\qquad
   \xi_\pm^{-1}=\frac{v}{2|B|\hbar}\Big(1\pm\sqrt{1-4mB+4B^2p_y^2/v^2}\Big),
$$

$$
\begin{gathered}\Psi_1=\frac{C}{\sqrt2}\begin{pmatrix}\mathrm{sgn}(B)\\0\\0\\i\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big)e^{+ip_yy/\hbar},\\
   \Psi_2=\frac{C}{\sqrt2}\begin{pmatrix}0\\ \mathrm{sgn}(B)\\ i\\0\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big)e^{+ip_yy/\hbar}.\end{gathered}
$$

**Chern number.** 对 2D 系统，Chern number / TKNN integer 可用于区分 topologically trivial / nontrivial state。 2-band $H(p)=\vec d(p)\cdot\vec\sigma$ $\Rightarrow$

$$
n_c=-\frac1{4\pi}\int_{\text{BZ}}d^2p\,\frac{\vec d\cdot(\partial_{p_x}\vec d\times\partial_{p_y}\vec d)}{d^3}.
$$

lattice $\Rightarrow\int_{\text{BZ}}\Rightarrow n_c$ 为整数；continuum $\Rightarrow\int_{\mathbb R^2}\Rightarrow$ fractional。

continuum：$h_\pm=vp_x\sigma_x\pm vp_y\sigma_y+(mv^2-Bp^2)\sigma_z$ $\Rightarrow$

$$
n_\pm=\pm\big(\mathrm{sgn}(m)+\mathrm{sgn}(B)\big)/2 .
$$

**不同自旋有不同 Chern \#**，相反 $\sigma_\pm$ 会抵消 Hall current。 **对应 Hall conductance** $\sigma_\pm=n_\pm e^2/h$：

> **【QSHE 判据】**
>
> $mB>0$；$\Rightarrow n_\pm=\pm1$；$\Rightarrow$ topologically nontrivial（QSHE）。
>
> $mB<0$；$\Rightarrow n_\pm=0$；$\Rightarrow$ topologically trivial（trivial）。

**3D case：Surface state.** 此时 $p_y,p_z$ 为好量子数，仍用 perturbation method：

$$
\Delta H_{3D}=vp_y\alpha_y+vp_z\alpha_z-B(p_y^2+p_z^2)\beta .
$$

利用

$$
\begin{gathered}\Psi_1=\frac{C}{\sqrt2}\begin{pmatrix}\mathrm{sgn}(B)\\0\\0\\i\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big)e^{i(p_yy+p_zz)/\hbar},\\
   \Psi_2=\frac{C}{\sqrt2}\begin{pmatrix}0\\ \mathrm{sgn}(B)\\ i\\0\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big)e^{i(p_yy+p_zz)/\hbar},\end{gathered}
$$

则

$$
H_{\text{eff}}=\big(\langle\Psi_1|\ \langle\Psi_2|\big)\,\Delta H_{3D}\begin{pmatrix}|\Psi_1\rangle\\ |\Psi_2\rangle\end{pmatrix}=v\,\mathrm{sgn}(B)\,(\vec p\times\vec\sigma)_x \quad\text{（{不好看}）}.
$$

作 unitary transformation $\begin{pmatrix}\bar\Psi_1\\ \bar\Psi_2\end{pmatrix}=\frac1{\sqrt2}\begin{pmatrix}1&-i\\-i&1\end{pmatrix}\begin{pmatrix}\Psi_1\\ \Psi_2\end{pmatrix}$：

$$
H_{\text{eff}}=v\,\mathrm{sgn}(B)\,(p_y\sigma_y+p_z\sigma_z).
$$

**从而有 dispersion relation** $\epsilon_{p,\pm}=\pm vp$，$p=\sqrt{p_y^2+p_z^2}$（**锥形色散**）： single Dirac cone for the surface state。

![图 4](/posts/topological-insulator-note-1/fig_4.png)

此处的 $\sigma_i$ 并非 real spin。在一些系统中 $|\Psi_1\rangle$、$|\Psi_2\rangle$ almost polarized along $z$，则可将 $\sigma_i$ 认为是 real spin。

**Exact solution**：

$$
\Psi_\pm=C\,\Psi_\pm^0\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big)\exp\big[+i(p_yy+p_zz)/\hbar\big],\qquad \tan\theta=p_y/p_z,
$$

$$
\Psi_+^0=\begin{pmatrix}\cos\frac\theta2\,\mathrm{sgn}(B)\\ -i\sin\frac\theta2\,\mathrm{sgn}(B)\\ \sin\frac\theta2\\ i\cos\frac\theta2\end{pmatrix},\qquad
   \Psi_-^0=\begin{pmatrix}\sin\frac\theta2\,\mathrm{sgn}(B)\\ i\cos\frac\theta2\,\mathrm{sgn}(B)\\ -\cos\frac\theta2\\ i\sin\frac\theta2\end{pmatrix},
$$

$$
\xi_\pm^{-1}=\frac{v}{2|B|\hbar}\Big(1\pm\sqrt{1-4mB+4B^2p^2/v^2}\Big).
$$

此时 $\xi$ 与 $p$ 有关。

> **【Summary】**
>
> 以上边界态均要求 $mB>0$（即 topologically nontrivial）才存在，这给出了 $\mathbb Z_2$ index，描述了一大类 TI。

上述 modified Dirac Eqn. 并非凭空产生，可由能带 $\Gamma$ 点附近的 $k\cdot p$ 展开得到。

## 3　Minimal Lattice Model for Topological Insulator

## 3.1　Tight-Binding Model

$$
H=\sum_{i,\sigma=\uparrow\downarrow}\epsilon_0\,c_{i,\sigma}^\dagger c_{i,\sigma}+\sum_{\langle i,j\rangle,\sigma=\uparrow\downarrow}t_{ij}\,c_{i,\sigma}^\dagger c_{j,\sigma}.
$$

引入 PBC $c_{i,\sigma}=c_{i+N,\sigma}$，令 $t_{ij}=t$，作 Fourier transformation：

$$
c_{i,\sigma}=\frac1{\sqrt N}\sum_{k_n}e^{ik_nR_i}c_{k_n,\sigma},\qquad
   c_{i,\sigma}^\dagger=\frac1{\sqrt N}\sum_{k_n}e^{-ik_nR_i}c_{k_n,\sigma}^\dagger,\qquad
   k_n=\frac{2n\pi}{Na},\quad n=0,1,2,\dots,N-1 .
$$

从而

$$
H=\sum_{k_n}\epsilon(k_n)\,c_{k_n,\sigma}^\dagger c_{k_n,\sigma},\qquad \epsilon(k_n)=\epsilon_0+2t\cos k_na .
$$

## 3.2　From Continuous to Lattice Model

continuous model $\to$ low-$E$ physics in long-wavelength limit；lattice model $\to$ finite BZ。作变换

$$
\begin{cases}
k_i\to\dfrac1a\sin k_ia & \text{{($x\approx\sin x$, $|x|\ll1$)}}\\[6pt]
k_i^2\to\dfrac4{a^2}\sin^2\dfrac{k_ia}2=\dfrac2{a^2}(1-\cos k_ia) & \text{{用 $\sin^2\frac{k_ia}2$ 来避免 $\sin^2k_ia$ 导致的 long-distance hopping}}
\end{cases}
$$

**Fermion doubling problem in lattice model for massless Dirac particles.** **$k_i\to\frac1a\sin k_ia$ 导致 $k_ia=\pi$ 多出一个零点；从而对 square lattice，$k=(0,0),\ (0,\frac\pi a),\ (\frac\pi a,0),\ (\frac\pi a,\frac\pi a)$ 有 4 个 Dirac cone。** 零点位于 $k_i=\frac{\pi}{2a}$。

大的 $B$ 项可移除 $(\frac\pi a,\frac\pi a)$ 处的零点，因为 $\frac{4B}{a^2}\sin^2\frac{ka}2\to Bk^2$。 lattice model 仅在 $B$ 很大时与 continuous model 等价；对于较小的 $B$ 项，$\Gamma$ 点 gap 不一定会打开 $\to$ topological transition。

利用上面的变换，得 topological lattice model：

> **【Topological lattice model】**
> 
> $$H=\frac{\hbar v}{a}\sum_{i=x,y,z}\sin k_ia\,\alpha_i+\Big(mv^2-B\frac{4\hbar^2}{a^2}\sum_{i=x,y,z}\sin^2\frac{k_ia}2\Big)\beta$$
>
> 对应色散关系
> 
> $$E=\pm\sqrt{\frac{\hbar^2v^2}{a^2}\sum_{i=x,y,z}\sin^2k_ia+\Big(mv^2-B\frac{4\hbar^2}{a^2}\sum_{i=x,y,z}\sin^2\frac{k_ia}2\Big)^2}$$
>

- $mB<0$ 时，质量项不变号，总存在 gap $\Delta E=2|m|v^2$；

- $mB=0$（$B\neq0$），则有 gap closing at $k_ia=0$，$E_{0,+}=E_{0,-}$；

- $mB>0$：在 $mv^2=4B\hbar^2/a^2$（1D 2D 3D）、$8B\hbar^2/a^2$（2D 3D）、$12B\hbar^2/a^2$（3D）有 gapless points。

将 $k$-space Bloch Hamiltonian 变为 lattice space Hamiltonian，来看此变换的作用：

$$
\begin{aligned}
H=&\sum_{i,n,m}\Delta\,c_{i,n}^\dagger\beta_{nm}c_{i,m}-t\sum_{\langle i,j\rangle}c_{j,n}^\dagger\beta_{nm}c_{i,m}\\
&+it'\sum_{i,a,n,m}\Big[c_{i+a,n}^\dagger(\alpha_a)_{nm}c_{i,m}-c_{i,n}^\dagger(\alpha_a)_{nm}c_{i+a,m}\Big],
\end{aligned}
$$

$i,j$ 为 site index，$n,m$ 为 Dirac matrix 维度的指标，$a=x,y,z$。 令 $c_i^\dagger\equiv(c_{i,1}^\dagger,\dots,c_{i,D}^\dagger)$，$D$ 为 Dirac matrix 维度，可写得更紧凑：

$$
H=\sum_i\Delta\,c_i^\dagger\beta c_i-t\sum_{\langle i,j\rangle}c_j^\dagger\beta c_i+it'\sum_{i,a}\big[c_{i+a}^\dagger\alpha_ac_i-c_i^\dagger\alpha_ac_{i+a}\big].
$$

参数关系：

$$
t'=\frac{\hbar v}{2a}=\frac v2,\qquad \Delta-2dt=mv^2,\qquad t=-B\hbar^2/a^2=-B .
$$

## 3.3　1D Lattice Model

$$
H=\Delta\sum_{j=1}^Nc_j^\dagger\sigma_zc_j-t\sum_{j=1}^{N-1}\big(c_{j+1}^\dagger\sigma_zc_j+c_j^\dagger\sigma_zc_{j+1}\big)
     +it'\sum_{j=1}^{N-1}\big(c_{j+1}^\dagger\sigma_xc_j-c_j^\dagger\sigma_xc_{j+1}\big),
$$

此处 $c_j^\dagger=(c_{j,\uparrow}^\dagger,c_{j,\downarrow}^\dagger)$。 OBC $\Rightarrow$ find edge state；**只有写成 lattice basis 才能写出 OBC & edge state。**

以 $(c_1^\dagger,\dots,c_N^\dagger)$ 为 basis，Hamiltonian 可写为（**$2N\times2N$**）

$$
H=\begin{pmatrix}
\Delta\sigma_z & T & 0 & 0 & \cdots & 0\\
T^\dagger & \Delta\sigma_z & T & 0 & \cdots & 0\\
0 & T^\dagger & \Delta\sigma_z & T & \cdots & 0\\
\vdots & \vdots & \ddots & \ddots & \ddots & \vdots\\
0 & 0 & 0 & T^\dagger & \Delta\sigma_z & T\\
0 & 0 & 0 & 0 & T^\dagger & \Delta\sigma_z
\end{pmatrix},\qquad T=-t\sigma_z-it'\sigma_x .
$$

令本征态为 $\Psi^\dagger=(\Psi_1^\dagger,\dots,\Psi_{2N}^\dagger)$，则 eigenequation 为

$$
\Delta\sigma_z\Psi_j+T\Psi_{j+1}+T^\dagger\Psi_{j-1}=E\Psi_j ,
$$

**令 $\Psi_0=0$（semi-infinite）**。 引入试探解 $\Psi_{j+1}=\lambda\Psi_j=\lambda^{j+1}\Psi$，则

$$
\big(\Delta\sigma_z+\lambda T+\lambda^{-1}T^\dagger\big)\Psi\equiv P\Psi=E\Psi,\qquad
   P=\vec\gamma\cdot\vec\sigma,\quad
   \begin{cases}\gamma_x=-it'(\lambda-\lambda^{-1})\\ \gamma_y=0\\ \gamma_z=\Delta-\lambda t-t\lambda^{-1}\end{cases}
$$

一般 $P$ 为 non-Hermitian，但 $E\in\mathbb R$，这要求

1.  $P$（或者 $\gamma$ 分量均）为实数 $\Rightarrow$ $\lambda=e^{ik}$，从而给出 bulk band；

2.  或者非零复分量给出 $E=0$ $\Rightarrow$ “annihilator condition”（给出 edge state）： if $\gamma_z=is\gamma_x$（$s=\pm1$），

$$
P=\gamma_x(\sigma_x+is\sigma_z),\qquad \Psi=\frac1{\sqrt2}(1,-is)^T,\qquad\text{从而 } P\Psi=0 .
$$

从而

$$
\gamma_z=\Delta-\lambda t-t\lambda^{-1}=is\big(-it'(\lambda-\lambda^{-1})\big)=st'(\lambda-\lambda^{-1}),\qquad
   \lambda_\pm(s)=\frac{\Delta}{2(t+st')}\Big[1\pm\sqrt{1-\frac{4(t^2-t'^2)}{\Delta^2}}\Big].
$$

边条件要求 $|\lambda_\pm|<1$（$j\to+\infty$ 不能发散）。 **从而 $\lambda_+\lambda_-=\dfrac{t-st'}{t+st'}<1$（或者为复共轭模平方，或者为 2 个实数相乘，都应小于 1）$\Rightarrow s=\mathrm{sgn}(t'/t)$**（**$s$ 取值由充分条件决定**）：

- Case ①：$4(t^2-t'^2)>\Delta^2$ 时 $\lambda_\pm$ 为复数， $|\lambda_\pm|^2=\dfrac{t-st'}{t+st'}=\dfrac{1-|t'/t|}{1+|t'/t|}$；

- Case ②：$4(t^2-t'^2)<\Delta^2$ 时解为实数，要求

$$
{}|\lambda_\pm|^2=\frac{\Delta^2}{4(t+st')^2}\Big[2-\frac{4(t^2-t'^2)}{\Delta^2}\pm2\sqrt{1-\frac{4(t^2-t'^2)}{\Delta^2}}\Big]<1,
$$

这要求 $4(t^2-t'^2)<\Delta^2<4t^2$。

> **【1D edge state 存在条件】**
>
> ①② $\Rightarrow$ $\Delta^2<4t^2$ 才有 edge state。

边条件 $\Psi_0$ 给出解为 $\Psi_j=(\lambda_+^j-\lambda_-^j)\Psi$，在 $j=1$ 有 non-vanishing 项。

**Special case：$t=t'$，$\Delta=0$**，有（**对应 $E=0$ 解**）

$$
\Psi_L=(\varphi_1,0,0,\dots)^T,\qquad \Psi_R=(0,\dots,\varphi_N)^T,
$$

$$
T^\dagger\varphi_1=0,\quad T\varphi_N=0,\qquad
   \varphi_1=\frac1{\sqrt2}\begin{pmatrix}1\\-i\end{pmatrix},\quad \varphi_N=\frac1{\sqrt2}\begin{pmatrix}1\\ i\end{pmatrix}.
$$

degenerate edge state $\to$ 线性组合仍然为 $E=0$ 的 edge state。

## 3.4　2D Lattice Model

**Integer Quantum Hall Effect.**

$$
H=\frac{\hbar v}{a}\sum_{i=x,y}\sin k_ia\,\alpha_i+\Big(mv^2-B\frac{4\hbar^2}{a^2}\sum_{i=x,y}\sin^2\frac{k_ia}2\Big)\beta,\qquad
   {\alpha_x=\sigma_x,\ \alpha_y=\sigma_y,\ \beta=\sigma_z}.
$$

Bloch Hamiltonian 可写成 2-band 形式 $H=\vec d(\vec k)\cdot\vec\sigma$：

$$
d_x=A\sin k_xa,\qquad d_y=A\sin k_ya,\qquad d_z=\Delta-4B\sin^2\frac{k_xa}2-4B\sin^2\frac{k_ya}2 .
$$

**对应本征态** $E_{k,\pm}=\pm|\vec d(\vec k)|$。 zero-points：

$$
{}|\vec d(\vec k)|=0\iff\begin{cases}\sin^2k_xa=\sin^2k_ya=0\\[2pt] \Delta=4B\sin^2\frac{k_xa}2+4B\sin^2\frac{k_ya}2\end{cases}
$$

3 个解：

1.  $\Delta=0$，$k_xa=k_ya=0$；

2.  $\Delta=4B$，$(k_xa,k_ya)=(\pi,0)$ 或 $(0,\pi)$；

3.  $\Delta=8B$，$(k_xa,k_ya)=(\pi,\pi)$。

故 $\Delta$ 变化时会在 $(0,0)$、$(0,\pi)$、$(\pi,0)$、$(\pi,\pi)$ 发生 gap closing & reopening $\Rightarrow$ topological transition。

**Edge state.** 考虑 ribbon geometry：$x$ 方向取 PBC，$y$ 方向取 OBC。仅对 $x$ 方向作 FT 可得

$$
H(k_x)=\sum_{j=1}^Nc_{k_x,j}^\dagger h_{j,j}(k_x)c_{k_x,j}+\sum_{j=1}^{N-1}\Big(c_{k_x,j}^\dagger h_{j,j+1}(k_x)c_{k_x,j+1}+c_{k_x,j+1}^\dagger h_{j+1,j}(k_x)c_{k_x,j}\Big),
$$

其中（化为 1D 问题）

$$
\begin{aligned}
h_{j,j}(k_x)&=A\sin k_x\,\sigma_x+\Big(\Delta-2B-4B\sin^2\frac{k_xa}2\Big)\sigma_z,\\
h_{j,j+1}(k_x)&=B\sigma_z-\frac i2A\sigma_y,\\
h_{j+1,j}(k_x)&=h_{j,j+1}^\dagger(k_x)=B\sigma_z+\frac i2A\sigma_y .
\end{aligned}
$$

从而可用上一 section 的方法找 edge state（dimensional reduction）。

**QSHE.** 在 time reversal $\Theta=i\sigma_yK$ 的作用下，$k_i\to-k_i$，$\sigma_i\to-\sigma_i$：

$$
\begin{aligned}
\Theta\,\vec d(-\vec k)\cdot\vec\sigma\,\Theta^{-1}&=-\vec d(-\vec k)\cdot\vec\sigma\\
&=A\sigma_x\sin k_xa+A\sigma_y\sin k_ya-\sigma_z\Big(\Delta-4B\sin^2\frac{k_xa}2-4B\sin^2\frac{k_ya}2\Big).
\end{aligned}
$$

令 $\vec d(\vec k)\cdot\vec\sigma$ 为 “spin-up” sector，$-\vec d(-\vec k)\cdot\vec\sigma$ 为 “spin-down” sector：

$$
H_{\text{QSHE}}=\begin{pmatrix}\vec d(\vec k)\cdot\vec\sigma & \\ & -\vec d(-\vec k)\cdot\vec\sigma\end{pmatrix}.
$$

## 3.5　3D Lattice Model

$$
H=A\sum_{i=x,y,z}\alpha_i\sin k_ia+\beta\Big(\Delta-4B\sum_{i=x,y,z}\sin^2\frac{k_ia}2\Big).
$$

对应 zero-points（可能有 gap closing & reopening）：

$$
\sin^2k_xa=\sin^2k_ya=\sin^2k_za=0,\qquad \Delta=4B\sum_{i=x,y,z}\sin^2\frac{k_ia}2 ,
$$

则在 $\Delta=0,\ 4B,\ 8B,\ 12B$ 处有解；$0<\Delta<4B$ 与 $8B<\Delta<12B$ 为 topological nontrivial。 **可通过类似的 dimensional reduction 找到 edge state。**

## 3.6　Parity at TRIMs

Parity of eigenstates at TRIMs 在发生拓扑相变时将改变。

**Parity operator**：$\pi^\dagger\vec x\pi=-\vec x$，$\pi^\dagger\vec p\pi=-\vec p$。 $\pi$：unitary & Hermitian，$\pi^\dagger=\pi^{-1}=\pi$，$\pi^2=1$，**eigenvalues：$\pm1$**。

在 Dirac equation 中，full parity operator $P=\pi\beta$，从而 $P\alpha_iP=-\alpha_i$，$P\beta P=\beta$， 从而 Dirac equation 在 $P$ 作用下不变。

**1D lattice model.** 2-level 系统本征态为（$\Theta$ 代表 time reversal）

$$
\psi_1=\begin{pmatrix}-\dfrac{A\sin k_xa}{\sqrt{2E_+(E_++\Delta-4B\sin^2\frac{k_xa}2)}}\\ 0\\ 0\\ \dfrac{\Delta-4B\sin^2\frac{k_xa}2+E_+}{\sqrt{2E_+(E_++\Delta-4B\sin^2\frac{k_xa}2)}}\end{pmatrix},\qquad \psi_2=\Theta\psi_1 .
$$

系统有 parity symmetry（full parity for Dirac Eqn.）：$PH(k)P=H(-k)$。 对于 TRIMs，$\Gamma_i=-\Gamma_i$ 在 BZ 中为相同点。 对 1D lattice，$\Gamma_1=0$，$\Gamma_2=\frac12K=\frac\pi a$。 可以计算 $|\psi_1\rangle$ 本征态的 parity（**对应 $\vec d(k)$ 方向 $E_+$ 态**）。定义

$$
\delta\big|_{k=\Gamma_i}\equiv\langle\psi_1|P|\psi_1\rangle=\mathrm{sgn}\Big(-\Delta+4B\sin^2\frac{\Gamma_ia}2\Big),
$$

从而

$$
\delta|_{\Gamma_1}=\mathrm{sgn}(-\Delta),\qquad \delta|_{\Gamma_2}=\mathrm{sgn}(-\Delta+4B).
$$

**parity 变号对应 $\Delta=0$ 或 $\Delta=4B$。**

> **【1D：$\mathbb Z_2$ index $\nu$】**
> 
> $$(-1)^\nu=\delta|_{\Gamma_1}\,\delta|_{\Gamma_2}=\mathrm{sgn}(\Delta)\,\mathrm{sgn}(\Delta-4B)$$
>
> 其中 $\nu=1$ 的态对应 $0<\Delta^2<4B\Delta$，为 topologically nontrivial；$\nu=0$ 则为 topologically trivial state。
>

**2D (square) lattice.** 此时本征态为

$$
\psi_1=\begin{pmatrix}-\dfrac{A\sin k_xa}{\sqrt{2E_+(E_++\Delta-4B\sin^2\frac{k_xa}2)}}\\ 0\\ 0\\ \dfrac{\Delta-4B\sin^2\frac{k_xa}2+E_+}{\sqrt{2E_+(E_++\Delta-4B\sin^2\frac{k_xa}2)}}\end{pmatrix},\qquad \psi_2=\Theta\psi_1 .
$$

$$
\delta|_{\Gamma_i}=\langle\psi_1|P|\psi_1\rangle=\mathrm{sgn}\Big(-\Delta+4B\sum_{j=x,y}\sin^2\frac{\Gamma_i^{(j)}a}2\Big).
$$

2D square lattice 的 TRIMs：$\Gamma_1=(0,0)$，$\Gamma_2=\frac1a(0,\pi)$，$\Gamma_3=\frac1a(\pi,0)$，$\Gamma_4=\frac1a(\pi,\pi)$。对应 $|\psi_1\rangle$ 的 parity 为

$$
\delta|_{\Gamma_1}=-\mathrm{sgn}\Delta,\qquad \delta|_{\Gamma_2}=\delta|_{\Gamma_3}=-\mathrm{sgn}(\Delta-4B),\qquad \delta|_{\Gamma_4}=-\mathrm{sgn}(\Delta-8B).
$$

> **【2D：$\mathbb Z_2$ index $\nu$】**
> 
> $$(-1)^\nu=\mathrm{sgn}(\Delta)\,[\mathrm{sgn}(\Delta-4B)]^2\,\mathrm{sgn}(\Delta-8B)$$
>
> $\nu=1\Rightarrow0<\Delta^2<8B\Delta\Rightarrow$ topologically nontrivial。
>

**3D cubic lattice** 有 8 个 TRIMs：

$$
\begin{aligned}
&\delta|_{\Gamma_ia=(0,0,0)}=-\mathrm{sgn}(\Delta),\\
&\delta|_{\Gamma_ia=(0,0,\pi)}=\delta|_{\Gamma_ia=(0,\pi,0)}=\delta|_{\Gamma_ia=(\pi,0,0)}=\mathrm{sgn}(-\Delta+4B),\\
&\delta|_{\Gamma_ia=(0,\pi,\pi)}=\delta|_{\Gamma_ia=(\pi,\pi,0)}=\delta|_{\Gamma_ia=(\pi,0,\pi)}=\mathrm{sgn}(-\Delta+8B),\\
&\delta|_{\Gamma_ia=(\pi,\pi,\pi)}=\mathrm{sgn}(-\Delta+12B).
\end{aligned}
$$

$$
\begin{aligned}
&\text{对于 } k_x=0:\ (-1)^{\nu_1}=\mathrm{sgn}(\Delta)\,\mathrm{sgn}(\Delta-8B),\\
&\text{对于 } k_y=0:\ (-1)^{\nu_2}=\mathrm{sgn}(\Delta)\,\mathrm{sgn}(\Delta-8B),\\
&\text{对于 } k_z=0:\ (-1)^{\nu_3}=\mathrm{sgn}(\Delta)\,\mathrm{sgn}(\Delta-8B),\\
&\text{对于 } k_xa=\pi:\ (-1)^{\nu_1'}=\mathrm{sgn}(\Delta-4B)\,\mathrm{sgn}(\Delta-12B).
\end{aligned}
$$

将所有 TRIMs 考虑的 $\mathbb Z_2$ index：

$$
(-1)^{\nu_0}=\prod_i\delta_i=(-1)^{\nu_1+\nu_1'}=\mathrm{sgn}(\Delta)\,\mathrm{sgn}(\Delta-4B)\,\mathrm{sgn}(\Delta-8B)\,\mathrm{sgn}(\Delta-12B).
$$

从而 $B>0$ 时，$0<\Delta<4B$、$8B<\Delta<12B$ 时为 topologically nontrivial。

> **【Summary：对于 $B>0$ 的 cubic lattice】**
>
> 1.  In one dimension, it is topologically nontrivial for $0<\Delta<4B$.
>
> 2.  In two dimensions, it is topologically nontrivial for $0<\Delta<4B$ and $4B<\Delta<8B$.
>
> 3.  In three dimensions, it is topologically nontrivial for $0<\Delta<4B$ and $8B<\Delta<12B$.

前提为 continuous lattice Dirac eqn.：

$$
H=\frac{\hbar v}{a}\sum_{i=x,y,z}\sin k_ia\,\alpha_i+\Big(mv^2-B\frac{4\hbar^2}{a^2}\sum_{i=x,y,z}\sin^2\frac{k_ia}2\Big)\beta .
$$

## 参考文献

1.  Shun-Qing Shen（沈顺清）. *Topological Insulators: Dirac Equation in Condensed Matter*. Springer.
