---
title: "😨有限温度量子场论笔记(5)｜自由场虚时路径积分总结"
date: 2022-05-03T21:55:55+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

趁着五一假期重新复习了一下有限温度量子场论和凝聚态场论的基础。

<!--more-->

一般而言，前者，即有限温度量子场论（Finite Temprature Field Theory, FTFT）比较关注相对论协变场，采用的路径积分是对field和canonical conjugate field的积分，亦即量子力学（0+1维量子场论）路径积分中x和p的积分。后者更关注非相对论色散关系的场，应用了所谓的coherent state构造的unit $\mathbf{1}$ ，和前者类似的插入在每一小段虚时的传播子之间。

事实上这是两种相通的方法，coherent state构造的单位矩阵本质是将canonical conjugate field与field内积的部分提前计算出来，得到一个量子力学（0+1维量子场论）路径积分中类似 $\langle p_i | x_i \rangle = e^{-i p_i x_i}$ 的“过渡项”，这直接对应了coherent state完备关系： $\mathbf{1} = \int \Pi_i \frac{d \bar{\psi_i} d \psi_i}{\pi} | \psi \rangle \langle \psi | e^{-\sum_i \bar{\psi_i} \psi_i}$ 中的指数部分 $e^{-\sum_i \bar{\psi_i} \psi_i}$ ，此处差一个虚数单位i是为因为此时 $i \bar{\psi_i}$ 是 $\psi_i$ 场的canonical conjugate field，但这样提出一个i因子后， $\psi_i$ 与 $\bar{\psi_i}$ 便直接是湮灭算符 $a_i$ 和产生算符 $a_i^\dagger$ 的本征态，这样做路径积分时，可以将 $\hat{\mathcal{H}} = \mathcal{H}(a_i,\ a_i^\dagger)$ 直接替换为 $\mathcal{H}(\psi_i,\ \bar{\psi_i})$ ，在凝聚态中$\hat{\mathcal{H}} = \mathcal{H}(a_i,\ a_i^\dagger)$ 形式的Hamiltonian更常见，因而用coherent state这套路径积分方法更加方便。

总之，两种方法各有各的优点，同时也互不独立。

之后总结了实标量场、复标量场、Spin-1/2 Dirac场、Massive Spin-1 Field和Massless Spin-1 Field（电磁场）的路径积分量子化方法：一般而言先将canonical conjugate field $\Pi$ 积分出一个热力学无关的量，再用Fourier分解将场的路径积分变为独立mode的多重Gaussian积分，最终求Matsubara sum。在凝聚态场论中也会遇到求各种Matsubara sum的情形，总共遇到了两种利用围道积分和留数定理求Matsubara sum时用到的辅助函数，即在Matsubara frequency处有极点且留数为1的函数，如下式所示：

$$
g(z)=\left\{\begin{array}{ll} \frac{\beta}{\exp (\beta z)-1}, & \text { bosons, } \\ \frac{\beta}{\exp (\beta z)+1}, & \text { fermions, } \end{array} \quad \text { or } g(z)=\begin{array}{rl} \frac{\beta}{3} \operatorname{coth}(\beta z / 2), & \text { bosons, } \\ \frac{\beta}{2} \tanh (\beta z / 2), & \text { fermions, } \end{array}\right.
$$

将其与想要求和的部分相乘，再改变围道即可变为对求和部分函数极点留数按照Bose/Fermi分布的加权求和。不过应当注意，不是所有情况下改变围道时用到的辅助大圆弧积分均为0的，例如求mixed representation的情形则应当灵活处理围道，anyway，其essence是相同的。

---

本次笔记的参考书目为如下，直接还愿五一书单（bushi）:

[你的五一假期书单是什么？](https://www.zhihu.com/question/530625597/answer/2466795820)

Condensed Matter Field Theory, Second Edition by Altland Alexander, Simons Ben D.

![](/posts/finite-temperature-qft-note-5/intro_2.jpg)

Finite-temperature field theory principles and applications (Joseph I. Kapusta, Charles Gale)

![](/posts/finite-temperature-qft-note-5/intro_3.jpg)

参考了Lianyi He老师的网课，B站就有，可以一键追番：

[https://www.bilibili.com/video/BV12b4y1t7Sg](https://www.bilibili.com/video/BV12b4y1t7Sg)

---

笔记部分如下：

**手写原稿 PDF：**[ftqft_05_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_05/ftqft_05_handwritten.pdf)

**LaTeX 排版 PDF：**[ftqft_05_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_05/ftqft_05_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/508889318>

---

## 1　虚时路径积分

$$
Z=\sum_{\text{所有微观态 }R}e^{-(E_R-\sum_{i=1}^M\mu_iN_i)/T}
=\sum_R\langle R|\,e^{-(\hat H-\sum_i\mu_i\hat N_i)/T}\,|R\rangle=\operatorname{Tr}\hat\rho,
\qquad
\langle\hat O\rangle=\frac1Z\operatorname{Tr}\big(\hat O\hat\rho\big).
$$

## 1.1　Single particle state

把 $\beta$ 分成 $N$ 段，$\beta=N\delta\tau$：

$$
\begin{aligned}
Z&=\int dx\,\langle x|e^{-\beta\hat H}|x\rangle
 =\int dx\,\langle x|e^{-\delta\tau\hat H}e^{-\delta\tau\hat H}\cdots e^{-\delta\tau\hat H}|x\rangle\\
&=\int dx\int\prod_{i=1}^N dx_i\,dp_i\ \langle x|p_N\rangle\langle p_N|e^{-\delta\tau\hat H}|x_N\rangle\langle x_N|p_{N-1}\rangle
 \langle p_{N-1}|e^{-\delta\tau\hat H}|x_{N-1}\rangle\langle x_{N-1}|p_{N-2}\rangle\cdots\\
&\qquad\cdots\langle p_1|e^{-\delta\tau\hat H}|x_1\rangle\langle x_1|x\rangle .
\end{aligned}
$$

由于 $\hat H=H(\hat x,\hat p)$，矩阵元 $\langle p|H(\hat x,\hat p)|x\rangle$ 可以直接写成本征值的函数：

$$
\begin{aligned}
Z&=\int dx\int\prod_{i=1}^N\Big(dx_i\,dp_i\,\underbrace{\langle x_{i+1}|p_i\rangle\langle p_i|e^{-\delta\tau\hat H(\hat x,\hat p)}|x_i\rangle}_{
=\frac{1}{2\pi\hbar}e^{ip_ix_{i+1}}\exp(-\delta\tau H(x_i,p_i))\,e^{-ip_ix_i}}\Big)\langle x_1|x\rangle\\
&=\mathcal N\int_{x(\beta)=x(0)}\mathcal D[x(\tau)]\,\mathcal D[p(\tau)]\,\exp\Big\{\int d\tau\,\big[ip\dot x-H(x,p)\big]\Big\}.
\end{aligned}
$$

**Non-relativistic version.** 对于 **非相对论情形**（non-relativistic version），可提前对 $p(\tau)$ 作积分：

$$
\begin{aligned}
Z&=\mathcal N\int_{x(\beta)=x(0)}\mathcal D[x(\tau)]\,\mathcal D[p(\tau)]\exp\Big\{\int d\tau\Big[ip\dot x-\frac{p^2}{2m}-V(x)\Big]\Big\}\\
&=\mathcal N\int_{x(\beta)=x(0)}\mathcal D[x(\tau)]\Big\{\int\mathcal D[p(\tau)]\exp\Big[\int d\tau\Big(-\frac1{2m}(p-im\dot x)^2\Big)\Big]\Big\}\\
&\qquad\times\exp\Big[\int d\tau\Big(-\frac{m\dot x^2}{2}-V(x)\Big)\Big]\\
&=\mathcal N\int_{x(\beta)=x(0)}\mathcal D[x(\tau)]\exp\Big[-\int_0^\beta d\tau\Big(\frac{m\dot x^2}{2}+V(x)\Big)\Big].
\end{aligned}
$$

此处为虚时，故指数不是 $\int dt\,L$。

## 1.2　具体求解：谐振子

$V(x)=\frac m2\omega^2x^2$。利用 $x(\beta)=x(0)$ 作 Fourier 展开：

$$
x(\tau)=\frac1\beta\sum_{n=-\infty}^{+\infty}x_n e^{i\omega_n\tau},
$$

$$
e^{i\omega_n\beta}=1\ \Rightarrow\ \omega_n=\frac{2\pi n}{\beta}\quad\text{（{Matsubara 频率}（Matsubara frequency））}.
$$

$x(\tau)\in\mathbb R\Rightarrow x_n=x_{-n}^*=a_n+ib_n$，从而

$$
x(\tau)=\frac1\beta\Big\{a_0+\sum_{n=1}^\infty\big[(a_n+ib_n)e^{i\omega_n\tau}+(a_n-ib_n)e^{-i\omega_n\tau}\big]\Big\},
$$

$$
\int_0^\beta d\tau\,x^*(\tau)y(\tau)=\int_0^\beta\frac1{\beta^2}\sum_{n,m}x_n^*y_me^{i(\omega_m-\omega_n)\tau}d\tau=\frac1\beta\sum_nx_ny_{-n}.
$$

于是

$$
\begin{aligned}
Z&=\mathcal N\int da_0\prod_{n=1}^\infty da_n\,db_n\,\exp\Big\{-\frac1\beta\frac m2\sum_n\big[(i\omega_n)(i\omega_{-n})x_nx_{-n}+\omega^2x_nx_{-n}\big]\Big\}\\
&=\mathcal N\int da_0\prod_{n=1}^\infty da_n\,db_n\,\exp\Big\{-\frac m{2\beta}\sum_n(\omega^2+\omega_n^2)(a_n^2+b_n^2)\Big\}\\
&=\mathcal N\int da_0\prod_{n=1}^\infty da_n\,db_n\,\exp\Big\{-\frac m\beta\sum_{n=1}^\infty(\omega^2+\omega_n^2)(a_n^2+b_n^2)-\frac m{2\beta}\omega^2a_0^2\Big\}\\
&=\mathcal N\sqrt{\frac{2\pi\beta}{m\omega^2}}\times\prod_{n=1}^\infty\frac{\pi\beta}{m(\omega^2+\omega_n^2)},
\end{aligned}
$$

其中用到 Gauss 积分 $\displaystyle\int_{-\infty}^{+\infty}dx\,e^{-\frac12ax^2}=\sqrt{\frac{2\pi}{a}}$。 归一化常数：将 $\omega=0$ 与 free particle 对比来确定。

## 1.3　Boson field path integral

场算符本征态：

$$
\hat\phi(\vec x,0)|\phi_0\rangle=\phi_0(\vec x)|\phi_0\rangle,\qquad \hat\pi(\vec x,0)|\pi_0\rangle=\pi_0(\vec x)|\pi_0\rangle .
$$

完备基与内积：

$$
\int\prod_{\vec x}d\phi_0(\vec x)\,|\phi_0\rangle\langle\phi_0|=\mathbb 1,\qquad
\int\prod_{\vec x}\frac{d\pi_0(\vec x)}{2\pi}\,|\pi_0\rangle\langle\pi_0|=\mathbb 1,
$$

$$
\langle\phi_a|\phi_b\rangle=\prod_{\vec x}\delta\big(\phi_a(\vec x)-\phi_b(\vec x)\big)\equiv\delta[\phi_a-\phi_b],\qquad
\langle\pi_a|\pi_b\rangle=\prod_{\vec x}2\pi\delta\big(\pi_a(\vec x)-\pi_b(\vec x)\big),
$$

$$
\langle\phi_a|\pi_b\rangle=\exp\Big[i\int d\vec x\,\pi_b(\vec x)\phi_a(\vec x)\Big].
$$

于是（$\phi_{N+1}\equiv\phi_0$）

$$
\begin{aligned}
Z&=\int\prod_{\vec x}d\phi_0(\vec x)\,\langle\phi_0|e^{-\beta\hat H}|\phi_0\rangle\\
&=\int\prod_{\vec x}d\phi_0(\vec x)\prod_{i=1}^N\frac{d\pi_i(\vec x)\,d\phi_i(\vec x)}{2\pi}\,
\langle\phi_{N+1}|\pi_N\rangle\langle\pi_N|e^{-\delta\tau H}|\phi_N\rangle\cdots\\
&\qquad\cdots\langle\phi_{i+1}|\pi_i\rangle\langle\pi_i|e^{-\delta\tau H}|\phi_i\rangle\cdots
\langle\phi_2|\pi_1\rangle\langle\pi_1|e^{-\delta\tau H}|\phi_1\rangle\langle\phi_1|\phi_0\rangle\\
&=\int\prod_{\vec x}d\phi_0(\vec x)\prod_{i=1}^N\frac{d\pi_i(\vec x)\,d\phi_i(\vec x)}{2\pi}\,
\exp\Big(i\int d\vec x\,\pi_i(\vec x)\big[\phi_{i+1}(\vec x)-\phi_i(\vec x)\big]-\delta\tau\,H[\phi_i,\pi_i]\Big)\\
&=\mathcal N\int_{\phi(\beta)=\phi(0)}\mathcal D[\phi(\vec x,\tau)]\,\mathcal D[\pi(\vec x,\tau)]\,\exp\int_X\big[i\pi\,\partial_\tau\phi-\mathcal H(\phi,\pi)\big],\\
&\qquad \int_X\equiv\int_0^\beta d\tau\int d\vec x,
\end{aligned}
$$

$\mathcal H$ 为 **哈密顿密度**（Hamiltonian density）。

对于 free scalar field：

$$
\mathcal L_0=\tfrac12(\partial\phi)^2-\tfrac12m^2\phi^2=\tfrac12\big[(\partial_t\phi)^2-(\nabla\phi)^2\big]-\tfrac12m^2\phi^2,\qquad
\pi=\frac{\partial\mathcal L}{\partial(\partial_t\phi)}=\partial_t\phi,
$$

$$
\mathcal H_0=\pi\partial_t\phi-\mathcal L=\tfrac12\pi^2+\tfrac12(\nabla\phi)^2+\tfrac12m^2\phi^2 .
$$

有 Wick rotation $\tau=it$。从而指数中为

$$
\int_X\big(i\pi\partial_\tau\phi-\mathcal H_0\big)=\int_X\Big(\underbrace{i\pi\partial_\tau\phi-\frac{\pi^2}{2}}_{}-\frac12(\nabla\phi)^2-\frac12m^2\phi^2\Big).
$$

类似可以将 $\pi$ 场积掉：配方得

$$
-\frac12\int_X\underbrace{(\pi-i\partial_\tau\phi)^2}_{\pi'^2}
-\int_X\underbrace{\Big[\frac12(\partial_\tau\phi)^2+\frac12(\nabla\phi)^2+\frac12m^2\phi^2\Big]}_{\mathcal L_E}.
$$

从而 $\phi$ 场积分为

> **【自由标量场的虚时路径积分】**
> 
> $$Z=\mathcal N\int_{\phi(\beta)=\phi(0)}\mathcal D[\phi(\vec x,\tau)]\,\exp\Big[-\int_X\mathcal L_E(\phi)\Big],\qquad \mathcal L_E(\phi)=-\mathcal L_M(\tau\equiv it).$$
>

## 1.4　Bosonic coherent state approach

上述考虑的是 $\hat{\mathcal H}=\mathcal H(\hat\phi,\hat\pi)$ 场的形式，对 $\hat\phi,\hat\pi$ 的本征值作积分构成 identity：

$$
\mathbb 1=\int\prod_{\vec x}d\phi_0(\vec x)\,|\phi_0(\vec x)\rangle\langle\phi_0(\vec x)|,\qquad
\mathbb 1=\int\prod_{\vec x}\frac{d\pi_0(\vec x)}{2\pi}\,|\pi_0(\vec x)\rangle\langle\pi_0(\vec x)| .
$$

CMP 中更多遇到 $\hat{\mathcal H}=\mathcal H(a_i^\dagger,a_i)$ 的形式 **$\to$ 希望用 $a_i^\dagger,a_i$ 的本征值作积分得 identity。**

**相干态**（coherent state）：$|\phi\rangle=\exp\big(\sum_i\phi_ia_i^\dagger\big)|0\rangle$，从而 $a_i|\phi\rangle=\phi_i|\phi\rangle$； $\langle\theta|\phi\rangle=\exp\big(\sum_i\bar\theta_i\phi_i\big)$。对于 fermionic state，则 $\phi_i$ 均为 **Grassmann 数**（Grassmann number）。

Fock space 中的 identity：

$$
\mathbb 1_F=\int\prod_i\frac{d\bar\phi_i\,d\phi_i}{\pi}\,e^{-\sum_i\bar\phi_i\phi_i}\,|\phi\rangle\langle\phi| .
$$

于是（$\zeta=\pm1$ 对应玻色/费米）

$$
\begin{aligned}
Z&=\int d(\bar\psi,\psi)\,e^{-\sum_i\bar\psi_i\psi_i}\sum_R\langle R|\psi\rangle\langle\psi|e^{-\beta\hat{\mathcal H}}|R\rangle
 =\int d(\bar\psi,\psi)\,e^{-\sum_i\bar\psi_i\psi_i}\sum_R\langle\zeta\psi|e^{-\beta\hat{\mathcal H}}|R\rangle\langle R|\psi\rangle\\
&=\int d(\bar\psi,\psi)\,e^{-\sum_i\bar\psi_i\psi_i}\langle\zeta\psi|e^{-\beta\mathcal H(a_i^\dagger,a_i)}|\psi\rangle\\
&=\int d(\bar\psi^0,\psi^0)\,e^{-\sum_i\bar\psi^0_i\psi^0_i}\int\prod_{n=1}^Nd(\bar\psi^n,\psi^n)\,
\langle\zeta\psi^0|e^{-\delta\tau\hat{\mathcal H}}|\psi^N\rangle e^{-\sum_i\bar\psi^N_i\psi^N_i}\langle\psi^N|e^{-\delta\tau\hat{\mathcal H}}|\psi^{N-1}\rangle\\
&\qquad\cdots\underbrace{e^{-\sum_i\bar\psi_i^{n+1}\psi_i^{n+1}}\langle\psi^{n+1}|e^{-\delta\tau\hat{\mathcal H}}|\psi^n\rangle}_{
=e^{-\sum_i\bar\psi_i^{n+1}(\psi_i^{n+1}-\psi_i^n)-\delta\tau\mathcal H(\bar\psi^{n+1},\psi^n)}}
\cdots\langle\psi^2|e^{-\delta\tau\hat{\mathcal H}}|\psi^1\rangle e^{-\sum_i\bar\psi^1_i\psi^1_i}\langle\psi^1|\psi^0\rangle .
\end{aligned}
$$

（$i$ 指标可视为空间指标。）下划线部分给出了与场形式相同的效果。取连续极限 $\sum_i\Rightarrow\int d\vec x$，$\sum_n\delta\tau\Rightarrow\int d\tau$：

$$
Z=\mathcal N\int_{\substack{\psi(\beta)=\zeta\psi(0)\\ \bar\psi(\beta)=\zeta\bar\psi(0)}}\mathcal D\big(\bar\psi(\tau),\psi(\tau)\big)\,
e^{-\int d\tau\,d\vec x\,(\bar\psi\partial_\tau\psi+\mathcal H(\bar\psi,\psi))}
=\mathcal N\int\mathcal D(\bar\psi,\psi)\,e^{-S[\bar\psi,\psi]},
$$

其中 $a^\dagger\to\bar\psi$，$a\to\psi$。

> **【相干态路径积分】**
> 
> $$S[\bar\psi,\psi]\equiv\int d\tau\,d\vec x\,\big(\bar\psi\partial_\tau\psi+\mathcal H(\bar\psi,\psi)\big)\quad\text{（{欧氏作用量}（Euclidean action））},$$
> 
> $$\mathcal L_E[\bar\psi,\psi]\equiv\bar\psi\partial_\tau\psi+\mathcal H(\bar\psi,\psi)\quad\text{（{欧氏拉氏量}（Euclidean Lagrangian））}.$$
>

此处与 $\int\mathcal D\phi\,e^{-\int_X\mathcal L_E(\phi)}$ 不同：$\psi$ 场既有 $\mathrm{Re}\,\psi$ 也有 $\mathrm{Im}\,\psi$ 成分。

## 2　两种 identity 的关系

<strong>Q：</strong>为何“两种方法”插入的 identity 那么不同？<strong>A：</strong>是相通的。

![图 1](/posts/finite-temperature-qft-note-5/fig_1.png)

**(a) 场和共轭场**：

$$
\text{Single-particle:}\quad \mathbb 1=\Big(\int dp_i\,|p_i\rangle\langle p_i|\Big)\Big(\int dx_i\,|x_i\rangle\langle x_i|\Big);
$$

$$
\text{Many-body:}\quad \mathbb 1=\Big(\int\prod_i\frac{d\pi_i}{2\pi}|\pi_i\rangle\langle\pi_i|\Big)\Big(\int\prod_i d\phi_i\,|\phi_i\rangle\langle\phi_i|\Big).
$$

$\downarrow$ 将两个积分变为一个上的积分；把 $\langle p|x\rangle$ 算出。

**(b) 相干态**：

$$
\text{Single-particle:}\quad \mathbb 1=\Big(\int dp_i\,|p_i\rangle\langle p_i|\Big)\Big(\int dx_i\,|x_i\rangle\langle x_i|\Big)=\int dp_i\,dx_i\,|p_i\rangle\langle x_i|\,\frac{e^{-ip_ix_i}}{\sqrt{2\pi}};
$$

$$
\text{Many-body:}\quad \mathbb 1=\int\prod_i\frac{d\bar\phi_i\,d\phi_i}{\pi}|\phi\rangle\langle\phi|e^{-\sum_i\bar\phi_i\phi_i}
=\int\prod_i\frac{d\mathrm{Re}\phi_i\,d\mathrm{Im}\phi_i}{\pi}|\phi\rangle\langle\phi|e^{-\sum_i\bar\phi_i\phi_i}.
$$

单粒子相干态一式与多体一栏的差别： 差一个指数中的 $i$，因为 $\bar\phi$ 不是共轭场（共轭场为 $i\bar\phi$），差一个 $i$。

相干态是产生湮灭算符的本征态，所以从 $\mathcal H(a_i^\dagger,a_i)\to\mathcal H(\bar\psi,\psi)$ 比较方便，e.g. 2-body interaction：

$$
\hat{\mathcal H}(a^\dagger,a)=\sum_{ij}h_{ij}\,a_i^\dagger a_j+\sum_{ijkl}V_{ijkl}\,a_i^\dagger a_j^\dagger a_ka_l
$$

$$
\Rightarrow\ S=\int_0^\beta d\tau\Big[\sum_{ij}\bar\psi_i(\tau)\big[(\partial_\tau-\mu)\delta_{ij}+h_{ij}\big]\psi_j(\tau)
+\sum_{ijkl}V_{ijkl}\,\bar\psi_i(\tau)\bar\psi_j(\tau)\psi_k(\tau)\psi_l(\tau)\Big].
$$

也不一定要用连续空间指标 $\vec x$。

## 3　Fourier 变换与 Matsubara 求和

具体计算要作 Fourier transformation，将积分变为 mode 求和，以及会遇到 **Matsubara 求和**（Matsubara sum）。

$$
\begin{cases}
\phi(\vec x,\tau)=\sqrt{\dfrac\beta V}\displaystyle\sum_{n=-\infty}^{+\infty}\sum_{\vec k}e^{i\omega_n\tau+i\vec k\cdot\vec x}\,\tilde\phi(\omega_n,\vec k),\\[3mm]
\pi(\vec x,\tau)=\sqrt{\dfrac1{\beta V}}\displaystyle\sum_{n=-\infty}^{+\infty}\sum_{\vec k}e^{i\omega_n\tau+i\vec k\cdot\vec x}\,\tilde\pi(\omega_n,\vec k).
\end{cases}
$$

记号：$K^\mu=(k_0,\vec k)$，$X^\mu=(x_0,\vec x)$，

$$
k_0=-i\omega_n,\quad x_0=-i\tau=t;\qquad
\omega_n\tau+\vec k\cdot\vec x=-k_0x_0+\vec k\cdot\vec x=-K_\mu X^\mu\equiv-K\cdot X,
$$

$$
\sum_{n=-\infty}^{+\infty}\sum_{\vec k}\equiv\sum_K,\qquad \phi(\tau,\vec x)\equiv\phi(X),\qquad \tilde\phi(\omega_n,\vec k)\equiv\phi_K,\qquad \tilde\pi(\omega_n,\vec k)\equiv\pi_K .
$$

> **【Fourier 展开与正交完备性】**
> 
> $$\phi(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}\phi_K,\qquad \pi(X)=\sqrt{\frac1{\beta V}}\sum_Ke^{-iK\cdot X}\pi_K ;$$
> 
> $$\int_Xe^{-i(K+Q)\cdot X}=\int_0^\beta d\tau\,e^{i(\omega_n+\omega_m)\tau}\int_Vd^3x\,e^{i(\vec k+\vec q)\cdot\vec x} =\beta V\,\delta_{n,-m}\,\delta^{(3)}_{\vec k,-\vec q}=\beta V\,\delta^{(4)}_{K,-Q},$$
> 
> $$\sum_Ke^{-iK\cdot X}=\beta V\,\delta^{(3)}(\vec x)\sum_{m=-\infty}^{+\infty}\delta(\tau-m\beta).$$
>

$\tau$ 积分域在 $(0,\beta)$ 时可仅有 $\delta(\tau)$。

**$\triangle$ 此处 $\pi$ 场能展开，说明也引入了 $\pi$ 场的 PBC。**

**量纲.** 自然单位制 $\hbar=c=k_B=1$。$S=\int d\tau\int_Vd^3x\,\mathcal L_0$ 无量纲（dimensionless）。

$$
[\tau]=[\vec x]=\mathrm{MeV}^{-1}\ \ (k_BT,\ \hbar c/\lambda),\qquad [\mathcal L_0]=\mathrm{MeV}^4 ;
$$

$$
\mathcal L_0=\tfrac12\partial_\mu\phi\,\partial^\mu\phi-\tfrac12m^2\phi^2:\quad [m]=[\partial_\mu]=\mathrm{MeV},\quad[\phi]=\mathrm{MeV},
$$

$$
[\pi]=\Big[\frac{\partial\mathcal L_0}{\partial(\partial_\tau\phi)}\Big]=\frac{\mathrm{MeV}^4}{\mathrm{MeV}\cdot\mathrm{MeV}}=\mathrm{MeV}^2 .
$$

## 4　时空离散化与归一化常数

Space-time 离散化处理：

$$
V/T=L^3/T=(Ma)^3N\varepsilon,\qquad(\vec x,\tau)=(\vec na,\ j\varepsilon),
$$

空间每个方向分为 $M$ 份，虚时分为 $N$ 份。现在场 $\phi,\pi$ 定义在格点上：$\phi(\vec x,\tau)=\phi(\vec na,j\varepsilon)\equiv\phi_{j,\vec n}$。

$$
\begin{aligned}
Z&=\mathcal N\int\mathcal D\pi(\vec x,\tau)\int_{\text{PBC}}\mathcal D\phi(\vec x,\tau)\,\exp\Big\{\int_X\big(\pi\,i\partial_\tau\phi-\mathcal H\big)\Big\}\\
&=\mathcal N\int\prod_{j=1}^N\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\int\prod_{j=0}^N\prod_{\vec n}d\phi_{j,\vec n}\ \delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\\
&\qquad\times\exp\Big\{\sum_{l=1}^N\varepsilon\sum_{\vec m}a^3\Big[i\pi_{l,\vec m}\frac{\phi_{l,\vec m}-\phi_{l-1,\vec m}}{\varepsilon}-\mathcal H_{l,\vec m}\Big]\Big\}.
\end{aligned}
$$

此时 $\pi$ 场无 PBC；$\phi$ 因为有 $j=0$ 和 $j=N$ 才有 PBC，$\delta^{(M^3)}$ 引入 $\phi$ 场的 PBC 限制。 其中

$$
\mathcal H_{l,\vec m}=\frac12\pi_{l,\vec m}^2+\frac12\sum_{i=x,y,z}\Big(\frac{\phi_{l,\vec m}-\phi_{l,\vec m-\vec e_i}}{a}\Big)^2+\frac{m^2}{2}\phi_{l,\vec m}^2 .
$$

Review：$\pi\to\pi'$ 换元。从而指数中为

$$
\int_X\big(i\pi\partial_\tau\phi-\mathcal H_0\big)=\int_X\Big(i\pi\partial_\tau\phi-\frac{\pi^2}{2}-\frac12(\nabla\phi)^2-\frac12m^2\phi^2\Big)
$$

$$
=-\frac12\int_X\underbrace{(\pi-i\partial_\tau\phi)^2}_{\pi'^2}-\int_X\underbrace{\Big[\frac12(\partial_\tau\phi)^2+\frac12(\nabla\phi)^2+\frac12m^2\phi^2\Big]}_{\mathcal L_E}.
$$

离散版本：$\displaystyle\pi'_{l,\vec m}=\pi_{l,\vec m}-i\,\frac{\phi_{l,\vec m}-\phi_{l-1,\vec m}}{\varepsilon}$。

$$
\begin{aligned}
Z_0&=\mathcal N\int\prod_{j=1}^N\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\int\prod_{j=0}^N\prod_{\vec n}d\phi_{j,\vec n}\,\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\\
&\qquad\times\exp\Big\{\sum_{l=1}^N\varepsilon\sum_{\vec m}a^3\Big[i\pi_{l,\vec m}\frac{\phi_{l,\vec m}-\phi_{l-1,\vec m}}{\varepsilon}-\mathcal H_{l,\vec m}\Big]\Big\}\\
&=\mathcal N\int\prod_{j=1}^N\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\,
\exp\Big\{-\frac12\sum_{l,\vec m}\varepsilon a^3\Big(\pi_{l,\vec m}-i\frac{\phi_{l,\vec m}-\phi_{l-1,\vec m}}{\varepsilon}\Big)^2\Big\}\\
&\qquad\times\int\prod_{j=0}^N\prod_{\vec n}d\phi_{j,\vec n}\,\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\,\exp\Big\{-\frac12\sum_{l,\vec m}W_{l,\vec m}\Big\}.
\end{aligned}
$$

离散化的 $\pi'$ 场 Gaussian 积分给出

$$
Z_0=\mathcal N\,(2\pi\varepsilon a^3)^{-NM^3/2}\int\prod_{j=0}^N\prod_{\vec n}d\phi_{j,\vec n}\,\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\,\exp\Big\{-\frac12\sum_{l,\vec m}W_{l,\vec m}\Big\}.
$$

$\mathcal N\equiv\mathcal N_\pi\mathcal N_\phi$，可令 $\mathcal N_\pi=(2\pi\varepsilon a^3)^{NM^3/2}$，从而与 $\pi'$ 场积分常数抵消。从而

$$
Z_0=\mathcal N_\phi\int\prod_{j=0}^N\prod_{\vec n}d\phi_{j,\vec n}\,\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\,\exp\Big\{-\frac12\sum_{l,\vec m}W_{l,\vec m}\Big\},
$$

$$
W_{l,\vec m}=\frac{a^3}{\varepsilon}(\phi_{l,\vec m}-\phi_{l-1,\vec m})^2+\varepsilon a\sum_{i=x,y,z}(\phi_{l,\vec m}-\phi_{l,\vec m-\vec e_i})^2+\varepsilon a^3m^2\phi_{l,\vec m}^2 .
$$

换元 $\phi'=\sqrt{a^3/\varepsilon}\,\phi$ 将第一项系数变为 1。利用 $\delta(\alpha x)=\frac1{|\alpha|}\delta(x)$：

$$
\int\prod_{j=0}^N\prod_{\vec n}d\phi_{j,\vec n}\,\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})
=\Big(\frac{\varepsilon}{a^3}\Big)^{(N+1)M^3/2}\Big(\frac{a^3}{\varepsilon}\Big)^{M^3/2}\int\prod_{j=0}^N\prod_{\vec n}d\phi'_{j,\vec n}\,\delta^{(M^3)}(\phi'_{0,\vec n}-\phi'_{N,\vec n}).
$$

从而

$$
Z_0=\mathcal N_\phi\Big(\frac{a^3}{\varepsilon}\Big)^{-NM^3/2}\int\prod_{j=0}^N\prod_{\vec n}d\phi'_{j,\vec n}\,\delta^{(M^3)}(\phi'_{0,\vec n}-\phi'_{N,\vec n})\,\exp\Big\{-\frac12\sum_{l,\vec m}W_{l,\vec m}\Big\}.
$$

令 $\mathcal N_\phi=\big(\frac{a^3}{2\pi\varepsilon}\big)^{NM^3/2}$（引入 $2\pi$ 为了方便），从而

> **【归一化常数】**
> 
> $$\mathcal N=\mathcal N_\phi\mathcal N_\pi=(a^3)^{NM^3}=V^{NM^3}M^{-3NM^3}\qquad\text{——与温度无关。}$$
>

到这里便难以计算！但看出 $\mathcal N$ 为与热力学无关的变量。

**给 $\pi$ 场也引入 PBC 条件.** 引入 $\pi_{0,\vec n}$ 场：

$$
\mathbb 1=\int\prod_{\vec n}d\pi_{0,\vec n}\,\delta^{(M^3)}(\pi_{0,\vec n}-\pi_{N,\vec n}).
$$

这样

$$
\int\prod_{j=0}^N\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\,\delta^{(M^3)}(\pi_{0,\vec n}-\pi_{N,\vec n})=\int_{\text{PBC}}\mathcal D[\pi(\vec x,\tau)].
$$

此时 $\pi$ 场从 $\tau\in(0,\beta]$ 的定义变为 $\tau\in[0,\beta]$ 的定义，与 $\phi$ 场相同，这又是修正了 $\pi$ 场的定义问题。 故 $\int_{\text{PBC}}\mathcal D[\pi(\vec x,\tau)]$ 与 $\int\mathcal D[\pi(\vec x,\tau)]$ 事实上无区别，**但可以大胆对 $\pi$ 场作 Fourier transform。**

放心使用 FT 之后：

$$
\begin{aligned}
-\frac12\int_X\pi^2&=-\frac12\int_X\frac1{\beta V}\sum_K\sum_{K'}e^{-i(K+K')\cdot X}\pi_K\pi_{K'}\\
&=-\frac1{2\beta V}\sum_K\sum_{K'}\beta V\,\delta^{(4)}(K+K')\,\pi_K\pi_{K'}=-\frac12\sum_K\pi_K\pi_{-K},\\
-\int_X\mathcal L_E&=-\frac12\int_X\big[(\partial_\tau\phi)^2+(\nabla\phi)^2+m^2\phi^2\big]\\
&=-\frac12\beta^2\sum_K\sum_{K'}\delta^{(4)}_{K,-K'}\,(K\cdot K'+m^2)\,\phi_K\phi_{K'}\\
&=-\frac12\sum_K\beta^2\underbrace{(m^2-K^2)}_{D_0^{-1}(K)}\phi_K\phi_{-K}.
\end{aligned}
$$

$D_0(K)$ 为 **热传播子**（thermal propagator）。

## 5　自由标量场的配分函数

作 FT 后，$\int\mathcal D\pi\,\mathcal D\phi$ 也发生变化。由于 $\phi,\pi$ 场均为实数，$\phi_K^*=\phi_{-K}$，$\pi_K^*=\pi_{-K}$：

$$
\begin{cases}\mathrm{Re}\,\phi_{-K}=\mathrm{Re}\,\phi_K\\ \mathrm{Im}\,\phi_{-K}=-\mathrm{Im}\,\phi_K\end{cases}\qquad
\begin{cases}\mathrm{Re}\,\pi_{-K}=\mathrm{Re}\,\pi_K\\ \mathrm{Im}\,\pi_{-K}=-\mathrm{Im}\,\pi_K\end{cases}
$$

仅有一半的 $\phi_K$ 独立，记为 $K>0$：

$$
\begin{aligned}
K>0:\quad&\{\omega_n:\ n>0\}\ \text{or}\ \{\omega_n=0,\ k_x>0\}\\
\text{or}\quad&\{\omega_n=k_x=0,\ k_y>0\}\ \text{or}\ \{\omega_n=k_x=k_y=0,\ k_z>0\}.
\end{aligned}
$$

此时 $\{K>0\}$、$\{K=0\}$、$\{K<0\}$ 包含所有 mode。

从 $\pi(X),\phi(X)$ 换到 $\pi(K),\phi(K)$ 有 Jacobian，但与热力学无关，故可直接将独立场成分的 path integral 相等（差一个与热力学无关的常数）：

$$
\int\mathcal D\pi=\int d\pi_0\prod_{K>0}d\mathrm{Re}\,\pi_K\,d\mathrm{Im}\,\pi_K .
$$

从而

$$
\begin{aligned}
\int\mathcal D\pi\,\exp\Big\{-\int_X\frac12\pi^2\Big\}
&=\Big[\int d\pi_0\prod_{K>0}d\mathrm{Re}\,\pi_K\,d\mathrm{Im}\,\pi_K\Big]\exp\Big\{-\frac12\sum_K\pi_K\pi_{-K}\Big\}\\
&=\Big[\int d\pi_0\prod_{K>0}d\mathrm{Re}\,\pi_K\,d\mathrm{Im}\,\pi_K\Big]\exp\Big\{-\frac12\pi_0^2\Big\}\\
&\qquad\times\exp\Big\{-\sum_{K>0}\big[(\mathrm{Re}\,\pi_K)^2+(\mathrm{Im}\,\pi_K)^2\big]\Big\}\\
&=\int d\pi_0\,e^{-\frac12\pi_0^2}\\
&\qquad\times\prod_{K>0}\Big\{\int d\mathrm{Re}\,\pi_K\,d\mathrm{Im}\,\pi_K\,\exp\Big\{-\big[(\mathrm{Re}\,\pi_K)^2+(\mathrm{Im}\,\pi_K)^2\big]\Big\}\Big\}\\
&=\sqrt{2\pi}\prod_{K>0}(\sqrt\pi)^2\qquad\text{——与热力学无关的发散项。}
\end{aligned}
$$

类似地，$D_0^{-1}(K)=m^2-K^2$：

$$
\begin{aligned}
\int\mathcal D\phi\,\exp\Big\{-\int_X\mathcal L_E\Big\}
&=\Big[\int d\phi_0\prod_{K>0}d\mathrm{Re}\,\phi_K\,d\mathrm{Im}\,\phi_K\Big]\\&\qquad\times e^{-\frac12\sum_K\beta^2D_0^{-1}(K)\,(\mathrm{Re}\,\phi_K^2+\mathrm{Im}\,\phi_K^2)}\\
&=\int d\phi_0\,e^{-\frac12m^2\beta^2\phi_0^2}\\&\qquad\times\prod_{K>0}\int d\mathrm{Re}\,\phi_K\,d\mathrm{Im}\,\phi_K\,e^{-\beta^2D_0^{-1}(K)\,[\mathrm{Re}\,\phi_K^2+\mathrm{Im}\,\phi_K^2]}\\
&=\frac{\sqrt{2\pi}}{m\beta}\prod_{K>0}\frac{2\pi}{2(m^2-K^2)\beta^2}\\
&=\mathcal Q\prod_K\big[\beta^2D_0^{-1}(K)\big]^{-1/2}=\mathcal Q\big[\det\nolimits_K(\beta^2D_0^{-1})\big]^{-1/2}.
\end{aligned}
$$

> **【自由标量场】**
> 
> $$\ln Z_0=-\frac12\ln\det\nolimits_K(\beta^2D_0^{-1})=-\frac12\operatorname{Tr}_K\ln(\beta^2D_0^{-1})=-\frac12\sum_K\ln\big[\beta^2D_0^{-1}(K)\big].$$
>

## 6　Matsubara 求和

$$
m^2-K^2=m^2-(k_0^2-\vec k^2)=m^2-(i\omega_n)^2+\vec k^2=\omega_n^2+E_k^2,
$$

$$
\frac12\sum_n\ln\big[\beta^2D_0^{-1}(K)\big]=\frac12\sum_n\ln\big[\beta^2(m^2-K^2)\big]=\frac12\sum_n\ln\big[\beta^2(\omega_n^2+E_k^2)\big]
=\frac12\sum_n\ln\big[(2\pi n)^2+\beta^2E_k^2\big].
$$

> **【Tricky technique】**
> 
> $$\ln\big[(2\pi n)^2+\beta^2E_k^2\big]=2\int_1^{\beta E_k}dx\,\frac{x}{(2\pi n)^2+x^2}+\underbrace{\ln\big[(2\pi n)^2+1\big]}_{\text{}\sum_n\text{ 后 irrelevant}} .$$
>
> 作 $\sum_n$，需要 $\displaystyle\int_1^{\beta E_k}dx\,x\sum_n\frac1{(2\pi n)^2+x^2}$，其中
> 
> $$\begin{aligned} \sum_n\frac1{(2\pi n)^2+x^2}&=\frac1{x^2}+2\sum_{n=1}^\infty\frac1{(2\pi n)^2+x^2} =\frac1{x^2}+\frac1{2\pi^2}\sum_{n=1}^\infty\frac1{n^2+(x/2\pi)^2}\\ &=\frac1{x^2}+\frac1{2\pi^2}\Big[\frac{\pi^2}{x}\coth\Big(\frac x2\Big)-\frac{2\pi^2}{x^2}\Big] =\frac1x\Big(\frac12+\frac1{e^x-1}\Big). \end{aligned}$$
>
> 利用
> 
> $$\sum_{n=1}^{+\infty}\frac1{n^2+x^2}=\frac{\pi}{2x}\coth(\pi x)-\frac1{2x^2}\quad\text{或}\quad\sum_{n=-\infty}^{+\infty}\frac1{n^2+x^2}=\frac\pi x\coth(\pi x),$$
> 
> $$\coth\frac x2=\frac{e^{x/2}+e^{-x/2}}{e^{x/2}-e^{-x/2}}=\frac2{e^x-1}+1 .$$
>

**利用留数定理进行此类求和.** 令 $k_0=-i\omega_n$，

$$
\sum_{n=-\infty}^{+\infty}\frac1{(2\pi n)^2+x^2}=\frac1{\beta^2}\sum_{n=-\infty}^{+\infty}\frac1{(xT)^2-k_0^2}\equiv T\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n),
\qquad f(k_0)=\frac{T}{(xT)^2-k_0^2}.
$$

用 **留数定理**（residue theorem） 证明：

> **【Matsubara 求和的围道积分表示】**
> 
> $$\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n)=\frac1{2\pi i}\oint_C dk_0\,f(k_0)\,\frac1{2T}\coth\frac{k_0}{2T}.$$
>

从而可用围道积分计算 Matsubara sum，不再 tricky。此处的围道应为包住所有 poles of $\coth\frac{k_0}{2T}$ 的围道。

*证明.* $\coth\frac{k_0}{2T}=1+\frac2{e^{k_0/T}-1}$，poles $=\{k_0=-i\omega_n,\ \omega_n=\frac{2\pi n}\beta=2\pi nT\}$。

$$
\begin{aligned}
\frac1{2\pi i}\oint_Cdk_0\,f(k_0)\frac1{2T}\coth\frac{k_0}{2T}
&=\sum_n\Big[(k_0+i\omega_n)f(-i\omega_n)\frac1{2T}\coth\frac{k_0}{2T}\Big]_{k_0\to-i\omega_n}\\
&=\sum_nf(-i\omega_n)\frac1{\frac{d}{d(k_0/2T)}\tanh\big(\frac{k_0}{2T}\big)\Big|_{k_0/T=-i2\pi n}}\\
&=\sum_nf(-i\omega_n)\cosh^2(-i\pi n)=\sum_nf(-i\omega_n).
\end{aligned}
$$

还应要求 $f(k_0)$ 自身的 poles 不在 $C$ 以内（此处为 $\pm xT$）。 $\square$

![图 2](/posts/finite-temperature-qft-note-5/fig_2.png)

从而在两条直线上（$\uparrow$：$k_0=\delta+ik$；$\downarrow$：$k_0=-\delta-ik$）分别写成

$$
\uparrow:\ \frac1{2T}\coth\frac{k_0}{2T}=\frac1T\Big(\frac12+\frac1{e^{k_0/T}-1}\Big),\qquad
\downarrow:\ \frac1{2T}\coth\frac{k_0}{2T}=\frac1T\Big(-\frac12+\frac1{1-e^{-k_0/T}}\Big).
$$

从而

$$
\begin{aligned}
\sum_nf(k_0=-i\omega_n)
&=\frac1{2\pi i}\int_{-i\infty+\delta}^{+i\infty+\delta}dk_0\,f(k_0)\frac1{2T}\coth\frac{k_0}{2T}\\
&\qquad+\frac1{2\pi i}\int_{+i\infty-\delta}^{-i\infty-\delta}dk_0\,f(k_0)\frac1{2T}\coth\frac{k_0}{2T}\\
&=\frac1{2\pi i}\int_{-i\infty+\delta}^{+i\infty+\delta}dk_0\,f(k_0)\frac1T\Big(\frac12+\frac1{e^{k_0/T}-1}\Big)\\
&\qquad+\frac1{2\pi i}\int_{+i\infty-\delta}^{-i\infty-\delta}dk_0\,f(k_0)\frac1T\Big(-\frac12+\frac1{1-e^{-k_0/T}}\Big)\\
&=\frac1{2\pi i}\int_{-i\infty+\delta}^{+i\infty+\delta}dk_0\,f(k_0)\frac1T\Big(\frac12+\frac1{e^{k_0/T}-1}\Big)\\
&\qquad-\frac1{2\pi i}\int_{-i\infty+\delta}^{+i\infty+\delta}dk_0\,f(-k_0)\frac1T\Big(-\frac12+\frac1{1-e^{k_0/T}}\Big)\\
&=\frac1{2\pi i}\int_{-i\infty+\delta}^{+i\infty+\delta}dk_0\,f(k_0)\frac1T\Big(\frac12+\frac1{e^{k_0/T}-1}\Big)\\
&\qquad+\frac1{2\pi i}\int_{-i\infty+\delta}^{+i\infty+\delta}dk_0\,f(-k_0)\frac1T\Big(\frac12+\frac1{e^{k_0/T}-1}\Big)\\
&=\frac1{2\pi i}\int_{-i\infty+\delta}^{+i\infty+\delta}dk_0\,\big(f(k_0)+\underbrace{f(-k_0)}_{=f(k_0)}\big)\frac1T\Big(\frac12+\frac1{e^{k_0/T}-1}\Big)
\\&=\frac1{2\pi i}\int dk_0\,2f(k_0)\,\frac1T\Big(\frac12+\frac1{e^{k_0/T}-1}\Big)\\
&=-\frac2T\Big(\frac12+\frac1{e^{k_0/T}-1}\Big)\operatorname{Res}f(k_0=+xT)\Big|_{k_0=+xT}\\
&=-\frac2T\Big(\frac12+\frac1{e^x-1}\Big)\frac1{\frac{d}{dk_0}\big(\frac1f\big)\big|_{k_0=+xT}}\\
&=\frac1{xT}\Big(\frac12+\frac1{e^x-1}\Big),
\end{aligned}
$$

倒数第二步：向右闭合围道，顺时针围绕极点 $+xT$；$f^{-1}=\frac{(xT)^2-k_0^2}{T}$，$\frac{d}{dk_0}(f^{-1})=-\frac{2k_0}{T}=-2x$。

> **【Generally】**
> 
![图 3](/posts/finite-temperature-qft-note-5/fig_3.png)

> 
![图 4](/posts/finite-temperature-qft-note-5/fig_4.png)

而 $f(k_0)$ 一般来自 thermal propagator $\frac1{E_k^2-k_0^2}$，从而 Matsubara sum $\sim$ thermal propagator residue $\sim\operatorname{Res}$(spectra) $\leftarrow$ propagator 发散处为元激发。

**最终：**

$$
\begin{aligned}
\ln Z_0&=-\frac12\sum_K\ln\big[\beta^2D_0^{-1}(K)\big]\\&=\sum_{\vec k}\Big\{-\frac12\sum_n\ln\big[(2\pi n)^2+\beta^2E_k^2\big]\Big\}\\
&=-\frac12\sum_{\vec k}2\int_1^{\beta E_k}x\,dx\sum_n\frac1{(2\pi n)^2+x^2}+\text{Divergence}\\
&=-\frac12\sum_{\vec k}2\int_1^{\beta E_k}x\,dx\,\frac1x\Big(\frac12+\frac1{e^x-1}\Big)\\
&=-\sum_{\vec k}\Big[\frac{\beta E_k}{2}+\ln\big(1-e^{-\beta E_k}\big)\Big]+\text{Divergence}.
\end{aligned}
$$

**Note：** (1) Perturbation theory 中不再关心 $Z_0$；(2) 有守恒荷时 $\pi$ 场积分将有 non-trivial 贡献（有化学势 $\mu$）。

**Remark.**

1.  上述计算选取 $\frac1{2T}\coth\frac{k_0}{2T}$ 作为**辅助函数**，但此辅助函数的选取并不唯一。 为了与 Bosonic / Fermionic distribution 有关系，CMP FT 中会用 Bosonic / Fermionic distribution 直接作为辅助函数：

$$
g(z)=\begin{cases}\dfrac{\beta}{\exp(\beta z)-1}&\text{boson}\\[3mm] \dfrac{\beta}{\exp(\beta z)+1}&\text{fermions}\end{cases}
      \qquad\text{or}\qquad
      \begin{cases}\dfrac\beta2\coth\dfrac{\beta z}2&\text{boson}\\[3mm] \dfrac\beta2\tanh\dfrac{\beta z}2&\text{fermions}\end{cases}
$$

左边：直接记分布函数即可。两种选取仅差 const，故在 $\sum_n\operatorname{Res}f(z_n)$ 上相同。

2.  上述等式要求**大圆弧积分为 0**！一般一侧有 $e^{-\infty}$，一侧有 $\frac1\infty$ 的收敛； 但若 Matsubara sum 中有 $e^{\tau z}$，则会破坏此收敛性。在 mixed representation 中将遇到！

## 7　Complex scalar field

$$
\mathcal L_0=\partial_\mu\Phi^*\partial^\mu\Phi-m^2\Phi^*\Phi-V(2\Phi^*\Phi).
$$

有连续对称性 $\Phi\to\Phi'=e^{i\alpha}\Phi$（无穷小变换：$\Phi'=\Phi+i\alpha\Phi$），对应 **Noether 流**（Noether current）：

$$
J^\mu=i\big[\Phi^*\partial^\mu\Phi-(\partial^\mu\Phi^*)\Phi\big]=\phi_2\partial^\mu\phi_1-\phi_1\partial^\mu\phi_2 .
$$

可将 $\Phi$ 分为 Re、Im 两个部分 $\Phi=\frac1{\sqrt2}(\phi_1+i\phi_2)$，从而

$$
\mathcal L_0=\frac12\big[\partial_\mu\phi_1\partial^\mu\phi_1+\partial_\mu\phi_2\partial^\mu\phi_2-m^2(\phi_1^2+\phi_2^2)\big]-V(\phi_1^2+\phi_2^2).
$$

共轭场 $\pi_1\equiv\frac{\partial\mathcal L}{\partial\dot\phi_1}=\dot\phi_1$，$\pi_2\equiv\frac{\partial\mathcal L}{\partial\dot\phi_2}=\dot\phi_2$。**守恒荷**（conserved charge）：

$$
Q=\int_Vd^3\vec x\,J^0=\int_Vd^3\vec x\,(\phi_2\pi_1-\phi_1\pi_2),\qquad \mathcal N=\phi_2\pi_1-\phi_1\pi_2,
$$

$$
\mathcal H=\pi_1\dot\phi_1+\pi_2\dot\phi_2-\mathcal L(\phi,\pi)=\frac12\sum_{i=1,2}\big[\pi_i^2+(\nabla\phi_i)^2+m^2\phi_i^2\big]+V(\phi_1^2+\phi_2^2).
$$

$$
\begin{aligned}
Z&=\operatorname{Tr}e^{-\beta(\hat H-\mu\hat N)}
=\int_{\text{PBC}}\mathcal D\pi_1\mathcal D\pi_2\int_{\text{PBC}}\mathcal D\phi_1\mathcal D\phi_2\,\exp\Big\{\int_X\big(\pi_1i\partial_\tau\phi_1+\pi_2i\partial_\tau\phi_2-\mathcal H+\mu\mathcal N\big)\Big\}.
\end{aligned}
$$

其中 $\mu\mathcal N=\mu\phi_2\pi_1-\mu\phi_1\pi_2$，配方：

$$
\begin{aligned}
&\pi_1i\partial_\tau\phi_1+\pi_2i\partial_\tau\phi_2-\mathcal H+\mu\mathcal N\\
&=-\frac12(\pi_1-i\partial_\tau\phi_1-\mu\phi_2)^2-\frac12(\pi_2-i\partial_\tau\phi_2+\mu\phi_1)^2
-\frac12(\partial_\tau\phi_1-i\mu\phi_2)^2-\frac12(\partial_\tau\phi_2+i\mu\phi_1)^2\\
&\quad-\frac12(\nabla\phi_1)^2-\frac12(\nabla\phi_2)^2-\frac12m^2\phi_1^2-\frac12m^2\phi_2^2-V(\phi_1^2+\phi_2^2)\\
&=-\frac12\sum_{i=1,2}\big[(\partial_\tau\phi_i)^2+(\nabla\phi_i)^2+(m^2-\mu^2)\phi_i^2\big]-V+\mu(\dot\phi_1\phi_2-\dot\phi_2\phi_1),\qquad \dot\phi\equiv i\partial_\tau\phi\\
&=\mathcal L_0(m^2\to m^2-\mu^2)+\mu\mathcal N(\phi,\partial_\tau\phi)\equiv\mathcal L_{\text{eff}}.
\end{aligned}
$$

最后两行中 $\pi$ 场已被积掉，$\pi$ 部分用对应的 $\phi,\partial_\tau\phi$ 表达式代入。所以说有守恒荷时 $\pi$ 场 path integral 并非无贡献，可能有 mixing。从而

$$
Z=\int\mathcal D\phi_1\mathcal D\phi_2\,\exp\Big(\int_X\mathcal L_{\text{eff}}\Big).
$$

**Remarks.**

1.  当 $\mu^2>m^2$ 时发生 SSB；**此时 $\langle\Phi\rangle$ 平均值可以非零。**

2.

$$
\mathcal L_{\text{eff}}=(\partial_0+i\mu)\Phi^*(\partial_0-i\mu)\Phi-\nabla\Phi^*\cdot\nabla\Phi-m^2\Phi^*\Phi-V
=(D_\mu\Phi)^*(D^\mu\Phi)-m^2|\Phi|^2-V
$$

$A_\mu=(\mu,\vec 0)$，$D_\mu\equiv\partial_\mu-iA_\mu$。

3.  $V(|\Phi|^2)=0$ 则为 free theory；$V(|\Phi|^2)\neq0$，e.g. $V=|\Phi|^4$，则为 interacting theory。

## 7.1　Noninteracting complex scalar field 的严格计算

先转为独立的 Fourier mode $\longrightarrow$ 路径积分 $\int\mathcal D\phi$ $\longrightarrow$ 多重积分 $\int\prod_Kd\phi_K$。沿用

$$
\phi(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}\phi_K,\quad
\pi(X)=\sqrt{\frac1{\beta V}}\sum_Ke^{-iK\cdot X}\pi_K;
$$

$$
\int_Xe^{-i(K+Q)\cdot X}=\beta V\delta^{(4)}_{K,-Q},\quad
\sum_Ke^{-iK\cdot X}=\beta V\delta^{(3)}(\vec x)\sum_{m=-\infty}^{+\infty}\delta(\tau-m\beta);
$$

$$
\omega_n\tau+\vec k\cdot\vec x=-k_0x_0+\vec k\cdot\vec x=-K_\mu X^\mu\equiv-K\cdot X,\qquad k_0=-i\omega_n,\quad x_0=-i\tau .
$$

从而

$$
\begin{aligned}
\int_X\mathcal L_{\text{eff}}&=\int_X\Big\{-\frac12\sum_{i=1,2}\big[(\partial_\tau\phi_i)^2+(\nabla\phi_i)^2+(m^2-\mu^2)\phi_i^2\big]+\mu(\dot\phi_1\phi_2-\dot\phi_2\phi_1)\Big\}\\
&=-\frac{\beta^2}2\sum_K\Big\{\sum_i\big[(-iK)\cdot(-iK)+m^2-\mu^2\big]\phi_{i,K}\phi_{i,-K}+\mu\,2ik_0\big(\phi_{1,K}\phi_{2,-K}-\phi_{2,K}\phi_{1,-K}\big)\Big\}\\
&=-\frac{\beta^2}2\sum_K\Big\{\sum_i(m^2-\mu^2-K^2)\phi_{i,K}\phi_{i,-K}+2i\mu k_0\underbrace{\big(\phi_{1,K}\phi_{2,-K}-\phi_{2,K}\phi_{1,-K}\big)}_{}\Big\}.
\end{aligned}
$$

有 mixing term，应当换元来凑平方（相当于对角化）：

$$
=-\frac{\beta^2}2\sum_K\begin{pmatrix}\phi_{1,K}&\phi_{2,K}\end{pmatrix}
\begin{pmatrix}m^2-\mu^2-K^2&2i\mu k_0\\-2i\mu k_0&m^2-\mu^2-K^2\end{pmatrix}
\begin{pmatrix}\phi_{1,-K}\\\phi_{2,-K}\end{pmatrix}
$$

（矩阵 Hermitian，可以对角化。）令

$$
\begin{cases}\phi_K^+\equiv\frac1{\sqrt2}(\phi_{1,K}+i\phi_{2,K})\\ \phi_K^-\equiv\frac1{\sqrt2}(\phi_{1,K}-i\phi_{2,K})\end{cases}
\iff
\begin{cases}\phi_{1,K}=\frac1{\sqrt2}(\phi_K^++\phi_K^-)\\ \phi_{2,K}=\frac1{\sqrt2\,i}(\phi_K^+-\phi_K^-)\end{cases}
$$

从而有

$$
\begin{cases}
\phi_{1,K}\phi_{1,-K}+\phi_{2,K}\phi_{2,-K}=\phi_K^-\phi_{-K}^++\phi_K^+\phi_{-K}^-,\\
i\big(\phi_{1,K}\phi_{2,-K}-\phi_{2,K}\phi_{1,-K}\big)=\phi_K^-\phi_{-K}^+-\phi_K^+\phi_{-K}^- .
\end{cases}
$$

旁注：$U=\frac1{\sqrt2}\begin{pmatrix}1&i\\1&-i\end{pmatrix}$，$\phi_{-K}=U\Phi_{-K}$，$\phi_K^T=\phi_{-K}^\dagger=\Phi_K^TU^\dagger$， $U^\dagger U=\frac12\begin{pmatrix}1&1\\-i&i\end{pmatrix}\begin{pmatrix}1&i\\1&-i\end{pmatrix}=\frac12\begin{pmatrix}2&0\\0&2\end{pmatrix}$。实际使用：

$$
\phi_{-K}=\frac1{\sqrt2}\begin{pmatrix}1&1\\i&-i\end{pmatrix}\Phi_{-K},\qquad
\Phi_{-K}=\frac1{\sqrt2}\begin{pmatrix}1&-i\\1&i\end{pmatrix}\phi_{-K},\qquad
\Phi_K^T=\Phi_{-K}^\dagger=\phi_K^T\frac1{\sqrt2}\begin{pmatrix}1&1\\i&-i\end{pmatrix}.
$$

从而

$$
\begin{aligned}
\int_X\mathcal L_{\text{eff}}
&=-\frac{\beta^2}2\sum_K\Phi_K^T\,\frac12\begin{pmatrix}1&-i\\1&i\end{pmatrix}
\begin{pmatrix}m^2-\mu^2-K^2&2i\mu k_0\\-2i\mu k_0&m^2-\mu^2-K^2\end{pmatrix}
\begin{pmatrix}1&1\\i&-i\end{pmatrix}\Phi_{-K}\\
&=-\frac{\beta^2}2\sum_K\Phi_K^T\,\frac12\begin{pmatrix}1&-i\\1&i\end{pmatrix}\\
&\qquad\times\begin{pmatrix}m^2-\mu^2-K^2-2\mu k_0&m^2-\mu^2-K^2+2\mu k_0\\-2i\mu k_0+i(m^2-\mu^2-K^2)&-2i\mu k_0-i(m^2-\mu^2-K^2)\end{pmatrix}\Phi_{-K}\\
&=-\frac{\beta^2}2\sum_K\Phi_K^T\begin{pmatrix}m^2-\mu^2-K^2-2\mu k_0&0\\0&m^2-\mu^2-K^2+2\mu k_0\end{pmatrix}\Phi_{-K}\\
&=-\frac{\beta^2}2\sum_K\big\{\Phi_{1,K}(m^2-\mu^2-K^2-2\mu k_0)\Phi_{1,-K}\\
&\qquad+\Phi_{2,K}(m^2-\mu^2-K^2+2\mu k_0)\Phi_{2,-K}\big\}\\
&=\sum_{i=1,2}\Big\{-\frac{\beta^2}2(m^2-\mu^2)\Phi_{i,0}^2\\
&\qquad-\beta^2\sum_{K>0}(m^2-\mu^2-K^2+\xi_i\,2\mu k_0)\big[(\mathrm{Re}\,\Phi_{i,K})^2+(\mathrm{Im}\,\Phi_{i,K})^2\big]\Big\},
\quad \xi_i=\begin{cases}-1,&i=1\\+1,&i=2\end{cases}
\end{aligned}
$$

从而

$$
\begin{aligned}
Z&=\int\mathcal D\phi_1\mathcal D\phi_2\exp\Big(\int_X\mathcal L_{\text{eff}}\Big)\\
&=\int\prod_{i=1,2}d\Phi_{i,0}\prod_{K>0}d\mathrm{Re}\,\Phi_{i,K}\,d\mathrm{Im}\,\Phi_{i,K}\\
&\qquad\times\exp\Big(\sum_{i=1,2}\Big\{-\frac{\beta^2}2(m^2-\mu^2)\Phi_{i,0}^2\\
&\qquad\qquad-\beta^2\sum_{K>0}(m^2-\mu^2-K^2+\xi_i2\mu k_0)\big[(\mathrm{Re}\,\Phi_{i,K})^2+(\mathrm{Im}\,\Phi_{i,K})^2\big]\Big\}\Big)\\
&=\prod_{i=1,2}\Big\{\sqrt{\frac{2\pi}{\beta^2(m^2-\mu^2)}}\prod_{K>0}\frac{\pi}{\beta^2(m^2-\mu^2-K^2+\xi_i2\mu k_0)}\Big\}\qquad(\mu< m)\\
&=\frac{2\pi}{\beta^2(m^2-\mu^2)}\prod_{K>0}\frac{\pi}{\beta^2(m^2-\mu^2-K^2+2\mu k_0)}\\
&\qquad\times\prod_{K>0}\frac{\pi}{\beta^2(m^2-\mu^2-K^2-2\mu k_0)}\\
&=2\prod_K\frac{\pi}{\beta^2(m^2-\mu^2-K^2+2\mu k_0)}\\
&=\mathcal N\prod_K\big[\beta^2(m^2-\mu^2-k_0^2+\vec k^2+2\mu k_0)\big]^{-1}.
\end{aligned}
$$

> **【自由复标量场（化学势 $\mu< m$）】**
> 
> $$Z=\mathcal N\prod_K\Big\{\beta^2\big[E_k^2-(k_0-\mu)^2\big]\Big\}^{-1}.$$
>

## 7.2　Matsubara sum of free complex scalar field

考虑 $(K,-K)$ pair：

$$
\begin{aligned}
\big[E_k^2-(k_0+\mu)^2\big]\big[E_k^2-(-k_0+\mu)^2\big]&=(E_k^2-k_0^2-\mu^2)^2-(2\mu k_0)^2
=\big[E_k^2-\mu^2+\omega_n^2\big]^2+4\mu^2\omega_n^2\\
&=\big[\omega_n^2+(E_k-\mu)(E_k+\mu)\big]^2+4\mu^2\omega_n^2\\
&=\omega_n^4+2(E_k-\mu)(E_k+\mu)\omega_n^2+(E_k-\mu)^2(E_k+\mu)^2+4\mu^2\omega_n^2\\
&=\omega_n^4+2(E_k^2+\mu^2)\omega_n^2+(E_k-\mu)^2(E_k+\mu)^2\\
&=\omega_n^4+(E_k+\mu)^2\omega_n^2+(E_k-\mu)^2\omega_n^2+(E_k-\mu)^2(E_k+\mu)^2\\
&=\big[\omega_n^2+(E_k-\mu)^2\big]\big[\omega_n^2+(E_k+\mu)^2\big].
\end{aligned}
$$

从而

$$
\ln Z=-\sum_K\ln\beta^2\big[E_k^2-(k_0+\mu)^2\big]
=-\frac12\Big\{\sum_K\ln\beta^2\big[\omega_n^2+(E_k-\mu)^2\big]+\sum_K\ln\beta^2\big[\omega_n^2+(E_k+\mu)^2\big]\Big\}.
$$

类比 real scalar field 的 Matsubara sum：

$$
\sum_{\vec k}\Big\{-\frac12\sum_n\ln\big[(2\pi n)^2+\beta^2E_k^2\big]\Big\}=-\sum_{\vec k}\Big[\frac{\beta E_k}2+\ln\big(1-e^{-\beta E_k}\big)\Big]+\text{Divergence}.
$$

从而

> **【自由复标量场】**
> 
> $$\ln Z=-\sum_{\vec k}\Big[\frac{\beta(E_k-\mu)}2+\ln\big(1-e^{-\beta(E_k-\mu)}\big)\Big] -\sum_{\vec k}\Big[\frac{\beta(E_k+\mu)}2+\ln\big(1-e^{-\beta(E_k+\mu)}\big)\Big].$$
>
> 第一项：particle，化学势为 $+\mu$；第二项：antiparticle，化学势为 $-\mu$。
>

## 7.3　$\mu=m$ 时，发生 SSB

$$
\begin{aligned}
\int_X\mathcal L_{\text{eff}}&=\sum_{i=1,2}\Big\{-\frac{\beta^2}2\underbrace{(m^2-\mu^2)}_{\to0}\Phi_{i,0}^2\\
&\qquad-\beta^2\sum_{K>0}(m^2-\mu^2-K^2+\xi_i2\mu k_0)\big[(\mathrm{Re}\,\Phi_{i,K})^2+(\mathrm{Im}\,\Phi_{i,K})^2\big]\Big\},
\quad \xi_i=\begin{cases}-1,&i=1\\+1,&i=2\end{cases}
\end{aligned}
$$

**此时 zero mode 的贡献应被提出：**$\phi_i(X)=\langle\phi_i(X)\rangle+\phi_i'(X)$。不妨令

$$
\phi_1(X)=\sqrt2\,\zeta+\sqrt{\frac\beta V}\sum_{K\neq0}e^{-iK\cdot X}\phi'_{1,K},\qquad
\phi_2(X)=\sqrt{\frac\beta V}\sum_{K\neq0}e^{-iK\cdot X}\phi'_{2,K}.
$$

$$
Z_0=\prod_{K\neq0}\Big(\frac{\omega_n^2+(E_k+\mu)^2}{T^2}\Big)^{-1/2}\Big(\frac{\omega_n^2+(E_k-\mu)^2}{T^2}\Big)^{-1/2}
\times\underbrace{\exp\Big\{-\frac VT(m^2-\mu^2)\zeta^2\Big\}}_{\text{不参与积分}},
$$

$$
\ln Z_0=-\frac12\sum_{K\neq0}\Big(\ln\frac{\omega_n^2+(E_k+\mu)^2}{T^2}+\ln\frac{\omega_n^2+(E_k-\mu)^2}{T^2}\Big)-\frac VT(m^2-\mu^2)\zeta^2 .
$$

经 Matsubara sum：

$$
\frac\Omega V=(m^2-\mu^2)\zeta^2+\int\frac{d^3\vec k}{(2\pi)^3}\Big[E_k+T\ln\big(1-e^{-(E_k-\mu)/T}\big)+T\ln\big(1-e^{-(E_k+\mu)/T}\big)\Big],
$$

$$
n_0=-\frac1V\frac{\partial\Omega_0}{\partial\mu}\Big|_{T,V}=n_c+n_{\text{ex}}(T,\mu),
$$

$$
n_c=2\zeta^2\mu\ \ \text{（condensate 密度）},
$$

$$
n_{\text{ex}}=\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac1{e^{(E_k-\mu)/T}-1}-\frac1{e^{(E_k+\mu)/T}-1}\Big]\ \ \text{（激发态密度）}.
$$

$\zeta$ 的确定由 $\Omega_0$ 的极小化决定：$0=\frac{\partial\Omega_0}{\partial\zeta}=2V\zeta(m^2-\mu^2)$。 则 $\mu< m$ 时 $\zeta=0$；$\mu=m$ 时 $\zeta$ 不定，由 $\zeta=\sqrt{\frac{n_0-n_{\text{ex}}}{2\mu}}=\sqrt{\frac{n_0-n_{\text{ex}}(T,m)}{2m}}$ 得。

> **【临界温度】**
> 
> $$n_0=n_{\text{ex}}(T=T_c,\ \mu=m).$$
>

**例 1** Relativistic bosons　 $n_0\gg m^3$，$m\ll T_c$：

$$
E_k\simeq|\vec k|\ \Rightarrow\ n_{\text{ex}}(T,\mu)\approx\frac{\mu T^2}{3}+\frac{\mu^3}{6\pi^2},\qquad T_c=\sqrt{\frac{3n_0}{m}} .
$$

**例 2** Non-relativistic limit　 $n_0\ll m^3$，$T_c\ll m$：

$$
E_k\simeq m+\frac{\vec k^2}{2m}\ \Rightarrow\ n_{\text{ex}}(T,\mu)\simeq\int\frac{d^3k}{(2\pi)^3}\frac1{e^{k^2/2mT}-1}=\Big(\frac{mT}{2\pi}\Big)^{3/2}\zeta(3/2),\qquad
T_c=\frac{2\pi}{m}\Big(\frac{n_0}{\zeta(3/2)}\Big)^{2/3}.
$$

## 8　Dirac field

Free Dirac field：$\mathcal L_0=\bar\psi(i\partial\!\!\!/-m)\psi$，

$$
\gamma^0=\begin{pmatrix}I_2&0\\0&-I_2\end{pmatrix},\qquad \gamma^i=\begin{pmatrix}0&\sigma_i\\-\sigma_i&0\end{pmatrix}.
$$

共轭场：

$$
\Pi\equiv\frac{\partial\mathcal L_0}{\partial\dot\psi}=\bar\psi\,i\gamma^0=i\psi^\dagger .
$$

将 $\psi$ 视为 independent field：在 Hamiltonian formalism 中 $\psi$ 与 $\psi^\dagger$ 独立。

$$
\begin{aligned}
\mathcal H_0(\psi,\Pi)&=\Pi\dot\psi-\mathcal L_0(\bar\psi\to-i\Pi\gamma^0)
=\Pi\dot\psi+i\Pi\gamma^0\big(i\gamma^0\partial_t+i\vec\gamma\cdot\nabla-m\big)\psi\\
&=-\Pi\big(\vec\alpha\cdot\nabla+im\gamma^0\big)\psi,\qquad \vec\alpha\equiv\gamma^0\vec\gamma .
\end{aligned}
$$

可以等效地将独立场从 $(\psi,\Pi)$ 变为 $(\psi,\bar\psi)$（可能改变正则方程），**但在 path integral 层面无影响。**

$$
\mathcal H_0=\bar\psi\big(-i\vec\gamma\cdot\nabla+m\big)\psi,\qquad \bar\psi=\psi^\dagger\gamma_0=-i\Pi\gamma_0\quad\text{（$\bar\psi$ 与真・共轭场 $\Pi$ 的关系）}.
$$

**守恒荷.** $\psi\to\psi'=e^{i\alpha}\psi$，global $U(1)$ symmetry，对应 Noether current $J^\mu=\bar\psi\gamma^\mu\psi$，$\mathcal N=\bar\psi\gamma^0\psi$。 利用 $\dot\psi=\partial_t\psi=i\partial_\tau\psi$：

$$
\begin{aligned}
Z&=\mathcal N\int\mathcal D\Pi\,\mathcal D\psi\,\exp\Big\{\int_X\Pi\dot\psi-(\mathcal H_0-\mu\mathcal N)\Big\}\\
&=\mathcal N'\int\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big\{\int_X-\bar\psi\gamma_0\partial_\tau\psi-\bar\psi\big(-i\vec\gamma\cdot\nabla+m\big)\psi+\mu\bar\psi\gamma^0\psi\Big\}\\
&=\int\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big\{\int_X\bar\psi\big(i\partial\!\!\!/+\mu\gamma^0-m\big)\psi\Big\}
=\int\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big\{\int_X\bar\psi\big(iD\!\!\!\!/-m\big)\psi\Big\},
\end{aligned}
$$

$D_\mu\equiv\partial_\mu-iA_\mu$，$A_\mu=(\mu,\vec0)$。

## 8.1　Free Dirac field’s calculation of $Z_0$

对于 anti-PBC，也可以用 Fourier expansion：

$$
\begin{cases}
\psi(\tau,\vec x)=\dfrac1{\sqrt V}\displaystyle\sum_{n=-\infty}^{+\infty}e^{i\omega_n\tau+i\vec k\cdot\vec x}\tilde\psi(\omega_n,\vec k)\\[3mm]
\bar\psi(\tau,\vec x)=\dfrac1{\sqrt V}\displaystyle\sum_{n=-\infty}^{+\infty}e^{-i\omega_n\tau-i\vec k\cdot\vec x}\tilde{\bar\psi}(\omega_n,\vec k)
\end{cases}
\quad\text{or}\quad
\begin{cases}
\psi(X)=\dfrac1{\sqrt V}\displaystyle\sum_Ke^{-iK\cdot X}\psi_K\\[3mm]
\bar\psi(X)=\dfrac1{\sqrt V}\displaystyle\sum_Ke^{iK\cdot X}\bar\psi_K
\end{cases}
$$

$\psi_K$ 为 Grassmann number；$\omega_n=(2n+1)\pi/\beta$ 为 **费米 Matsubara 频率**（fermionic Matsubara mode）。 **此处 $\psi(X),\bar\psi(X)$ 为有 APBC 限制的独立 Grassmann 场，而 $\psi_K,\bar\psi_K$ 为独立 Grassmann 数。**

**量纲分析.** $[\mathcal L_0]=\mathrm{MeV}^4$，$[\bar\psi]=[\psi]=\mathrm{MeV}^{3/2}$，从而此处取 $\frac1{\sqrt V}$，使 $\psi_K,\bar\psi_K$ 为 dimensionless。

$$
\begin{aligned}
\int_X\bar\psi\big(i\partial\!\!\!/+\mu\gamma^0-m\big)\psi
&=\frac1V\int_X\sum_K\sum_{K'}e^{iK\cdot X}\bar\psi_K\big(i\partial\!\!\!/+\mu\gamma^0-m\big)e^{-iK'\cdot X}\psi_{K'}\\
&=\frac1V\int_X\sum_K\sum_{K'}\bar\psi_Ke^{i(K-K')\cdot X}\big(K\!\!\!/+\mu\gamma^0-m\big)\psi_{K'}\\
&=\frac1V\beta V\sum_K\sum_{K'}\delta^{(4)}_{KK'}\,\bar\psi_K\big(K\!\!\!/+\mu\gamma^0-m\big)\psi_{K'}\\
&=-\sum_{KQ}\bar\psi_KD_{KQ}\psi_Q,
\end{aligned}
$$

$$
D_{K,Q}\equiv\frac{S_0^{-1}(K)}{T}\delta^{(4)}_{KQ},\qquad S_0^{-1}(K)\equiv m-\mu\gamma^0-K\!\!\!/ .
$$

$$
Z_0=\int\prod_Kd\bar\psi_Kd\psi_K\exp\Big(-\sum_{K,Q}\bar\psi_KD_{KQ}\psi_Q\Big)=\det\nolimits_{K,4\times4}D=\prod_K\det\nolimits_{4\times4}\frac{S_0^{-1}(K)}{T}.
$$

利用 $\det_{2N\times2N}\begin{pmatrix}A&B\\C&D\end{pmatrix}=\det_{N\times N}(AD-BD^{-1}CD)$。在 Dirac 表示下，

$$
\frac{S_0^{-1}}{T}=\frac{m-K\!\!\!/-\mu\gamma^0}{T}=\begin{pmatrix}\frac{m-k_0-\mu}{T}I_2&\frac1T\vec k\cdot\vec\sigma\\[1mm]-\frac1T\vec k\cdot\vec\sigma&\frac{m+k_0+\mu}{T}I_2\end{pmatrix},
$$

$$
\det\frac{S_0^{-1}}{T}=\det\Big(\frac{m-k_0-\mu}{T}\frac{m+k_0+\mu}{T}I_2+\frac1{T^2}(\vec k\cdot\vec\sigma)^2\Big)
$$

$$
\overset{(\vec k\cdot\vec\sigma)^2=\vec k^2}{=\!=}\det\Big(\frac{m^2-(k_0+\mu)^2+\vec k^2}{T^2}I_2\Big)=\Big(\frac{E_k^2-(k_0+\mu)^2}{T^2}\Big)^2 .
$$

> **【自由 Dirac 场】**
> 
> $$Z_0=\prod_K\det\frac{S_0^{-1}(K)}{T}=\prod_K\Big(\frac{E_k^2-(k_0+\mu)^2}{T^2}\Big)^2 .$$
>

## 8.2　Fermionic Matsubara sum

同理将 $\omega_n$ dependence 提出，考虑 $K,-K$ pair：

$$
\begin{aligned}
\big[E_k^2-(k_0+\mu)^2\big]\big[E_k^2-(-k_0+\mu)^2\big]
&=\big(E_k^2-(k_0+\mu)^2\big)\big(E_k^2-(k_0-\mu)^2\big)\\
&=(E_k^2-k_0^2-\mu^2)^2-(2k_0\mu)^2
=(E_k^2+\omega_n^2-\mu^2)^2+4\omega_n^2\mu^2\\
&=\omega_n^4+2\omega_n^2(E_k^2+\mu^2)+(E_k+\mu)^2(E_k-\mu)^2\\
&=\omega_n^4+\omega_n^2\big[(E_k+\mu)^2+(E_k-\mu)^2\big]+(E_k+\mu)^2(E_k-\mu)^2\\
&=\big[\omega_n^2+(E_k+\mu)^2\big]\big[\omega_n^2+(E_k-\mu)^2\big].
\end{aligned}
$$

$$
Z_0=\prod_K\Big(\frac{E_k^2-(k_0+\mu)^2}{T^2}\Big)\Big(\frac{E_k^2-(-k_0+\mu)^2}{T^2}\Big)
=\prod_K\frac{\omega_n^2+(E_k+\mu)^2}{T^2}\,\frac{\omega_n^2+(E_k-\mu)^2}{T^2},
$$

$$
\ln Z_0=\sum_K\Big\{\ln\frac{\omega_n^2+(E_k-\mu)^2}{T^2}+\ln\frac{\omega_n^2+(E_k+\mu)^2}{T^2}\Big\}.
$$

其中

$$
\sum_n\ln\frac{\omega_n^2+(E_k-\mu)^2}{T^2}=\sum_n\ln\Big[(2n+1)^2\pi^2+\Big(\frac{E_k-\mu}{T}\Big)^2\Big]
$$

$$
=2\sum_n\int_1^{\beta(E_k-\mu)}dx\,\frac{x}{(2n+1)^2\pi^2+x^2}+\ln\big[(2n+1)^2\pi^2+1\big].
$$

$$
\begin{aligned}
\sum_n\frac1{(2n+1)^2\pi^2+x^2}&=\sum_{n=-\infty}^{+\infty}\frac{T^2}{(xT)^2-k_0^2}=T\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n),\quad f(k_0)=\frac{T}{(xT)^2-k_0^2}\\
&=\frac1\beta\,\frac1{2\pi i}\oint dk_0\,f(k_0)\,\frac\beta2\tanh\frac{\beta k_0}2\\
&=\frac1{2\pi i}\oint dk_0\,\frac{T}{(xT)^2-k_0^2}\Big(\frac12-\frac1{e^{\beta k_0}+1}\Big)\\
&=-\sum_\pm\operatorname{Res}\frac{T}{(xT)^2-k_0^2}\Big(\frac12-\frac1{e^{\beta k_0}+1}\Big)\Big|_{k_0\to\pm xT}\\
&=-\Big(-\frac{T}{2xT}\Big(\frac12-\frac1{e^x+1}\Big)+\frac{T}{2xT}\Big(\frac12-\frac1{e^{-x}+1}\Big)\Big)\\
&=\frac1{2x}\Big(\frac1{1+e^{-x}}-\frac1{e^x+1}\Big)=\frac1{2x}\,\frac{e^x-1}{e^x+1}.
\end{aligned}
$$

（围道同前：先包住 $\tanh$ 的极点，再变形为顺时针包住 $f$ 的极点 $\pm xT$。）

$$
\begin{aligned}
\Rightarrow\ \sum_n\ln\frac{\omega_n^2+(E_k-\mu)^2}{T^2}&=\int_1^{\beta(E_k-\mu)}dx\,\frac{e^x-1}{e^x+1}+\text{Divergence}\\
&=\int_1^{\beta(E_k-\mu)}dx\Big(\frac{2e^x}{e^x+1}-1\Big)+\text{Divergence}\\
&=-\beta(E_k-\mu)+2\ln\big[1+e^{\beta(E_k-\mu)}\big]\\
&=\beta(E_k-\mu)+\ln\frac{(1+e^{\beta(E_k-\mu)})^2}{(e^{\beta(E_k-\mu)})^2}\\
&=\beta(E_k-\mu)+2\ln\big(1+e^{-\beta(E_k-\mu)}\big).
\end{aligned}
$$

> **【自由 Dirac 场的热力学】**
> 
> $$\ln Z_0=\sum_{\vec k}2\Big(\beta E_k+\ln\big(1+e^{-\beta(E_k-\mu)}\big)+\ln\big(1+e^{-\beta(E_k+\mu)}\big)\Big)$$
> 
> $$=2V\int\frac{d^3k}{(2\pi)^3}\Big(\beta E_k+\ln\big(1+e^{-\beta(E_k-\mu)}\big)+\ln\big(1+e^{-\beta(E_k+\mu)}\big)\Big),$$
> 
> $$\Omega_0=-T\ln Z_0=-2V\int\frac{d^3k}{(2\pi)^3}\Big\{E_k+T\ln\big(1+e^{-\beta(E_k-\mu)}\big)+T\ln\big(1+e^{-\beta(E_k+\mu)}\big)\Big\},$$
> 
> $$n_0=-\frac1V\frac{\partial\Omega_0}{\partial\mu}=2\int\frac{d^3\vec k}{(2\pi)^3}\Big[\underbrace{\frac1{e^{\beta(E_k-\mu)}+1}}_{\text{particle}}-\underbrace{\frac1{e^{\beta(E_k+\mu)}+1}}_{\text{anti-particle}}\Big].$$
>

因子 2 来自 spin degeneracy。

## 9　Spin-1 vector field

$$
\text{Spin-1 vector field}\begin{cases}\text{massless:}&\text{EM field}\\ \text{massive:}&\begin{cases}W,Z\ \text{bosons}\ \ \text{（电弱理论）}\\ \text{vector mesons}\end{cases}\end{cases}
$$

## 9.1　先讨论 massive vector field

Free Lagrangian 与 conjugate field：

$$
\mathcal L_0=-\frac14F_{\mu\nu}F^{\mu\nu}+\frac12m^2V_\mu V^\mu,\qquad F^{\mu\nu}\equiv\partial^\mu V^\nu-\partial^\nu V^\mu,
$$

$$
\Pi_\mu\equiv(\Pi_0,\vec\Pi)\equiv\frac{\partial\mathcal L_0}{\partial(\partial_0V^\mu)}=-F_{0\mu}=(0,\ -\dot V_i+\partial_iV_0).
$$

$\Pi_0=0$ 说明 $V^0$ 不是一个独立自由度 $\to$ 剩下 3 个独立自由度。

在经典场论中，$V_0$ 不独立。EOM：$\partial_\mu F^{\mu\nu}+m^2V^\nu=0$ $\Rightarrow$ 0 分量：

$$
V^0=-\frac1{m^2}\partial_\mu F^{\mu0}=-\frac1{m^2}\partial_iF^{i0}=-\frac1{m^2}\nabla\cdot\vec\Pi .
$$

Hamiltonian formalism 中，$\vec V,\vec\Pi$ 为独立场分量，$V^0=-\frac1{m^2}\nabla\cdot\vec\Pi$ 可确定 $V^0$。

$$
\mathcal H_0=\big(\Pi_\mu\dot V^\mu-\mathcal L_0\big)(V,\Pi)=\big(\underbrace{-\vec\Pi\cdot\dot{\vec V}}_{}-\mathcal L_0\big)(V,\Pi),
$$

$\Pi_\mu\dot V^\mu=-\vec\Pi\cdot\dot{\vec V}$，从而无非独立的 $\Pi_0,V^0$ 部分。**此时 $\vec V,\vec\Pi$ 为自变量：** $\dot{\vec V}=-\vec\Pi-\nabla V^0=-\vec\Pi+\frac1{m^2}\nabla(\nabla\cdot\vec\Pi)$。

电动力学中 $-\frac14F^{\mu\nu}F_{\mu\nu}=\frac12(\vec E^2-\vec B^2)$，$\vec E\equiv-\nabla V^0-\dot{\vec V}\equiv\vec\Pi$，$B^i=-\frac12\varepsilon^{ijk}F^{jk}$。于是

$$
\begin{aligned}
\mathcal H_0&=-\vec\Pi\cdot\Big(-\vec\Pi+\frac1{m^2}\nabla(\nabla\cdot\vec\Pi)\Big)-\frac12(\vec\Pi^2-\vec B^2)-\frac12m^2\Big[\frac1{m^4}(\nabla\cdot\vec\Pi)^2-\vec V^2\Big]\\
&=\frac12(\vec\Pi^2+\vec B^2)\ \underbrace{-\frac1{m^2}\vec\Pi\cdot\nabla(\nabla\cdot\vec\Pi)}_{=-\frac1{m^2}\nabla\cdot(\vec\Pi(\nabla\cdot\vec\Pi))+\frac1{m^2}(\nabla\cdot\vec\Pi)^2}\ -\frac{m^2}2\Big(\frac1{m^4}(\nabla\cdot\vec\Pi)^2-\vec V^2\Big),
\end{aligned}
$$

其中 $-\frac1{m^2}\nabla\cdot(\vec\Pi(\nabla\cdot\vec\Pi))$ 为 surface term。从而

> **【Massive vector field 的哈密顿密度】**
> 
> $$\mathcal H_0=\frac12\Big[\vec\Pi^2+\frac1{m^2}(\nabla\cdot\vec\Pi)^2+\vec B^2+m^2\vec V^2\Big],\qquad\text{独立场为 }\vec\Pi,\ \vec V .$$
>

**没有 conserved charge，无法引入化学势。**

## 9.2　Path integral

$$
Z_0=\int_{\text{PBC}}\mathcal D\vec\Pi\,\mathcal D\vec V\,\exp\Big\{\int_X\big(-\vec\Pi\cdot\dot{\vec V}-\mathcal H_0\big)\Big\}
$$

（PBC：因为不是 Grassmann field。）Fourier 分解：

$$
\vec V(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}\vec V_K,\qquad \vec\Pi(X)=\sqrt{\frac1{\beta V}}\sum_Ke^{-iK\cdot X}\vec\Pi_K .
$$

利用 $\vec B^2=\frac14\varepsilon^{nij}\varepsilon^{nlm}F^{ij}F^{lm}=\frac12F^{ij}F^{ij}=(\partial^iV^j-\partial^jV^i)\partial^iV^j$：

$$
\begin{aligned}
\int_X\big(-\vec\Pi\cdot\dot{\vec V}-\mathcal H_0\big)
&=\sum_{KQ}\Big[-\frac1V\vec\Pi_K(-iq_0)\cdot\vec V_Q-\frac{T}{2V}\vec\Pi_K\cdot\vec\Pi_Q+\frac{T}{2m^2V}\vec\Pi_K\cdot\vec k\,\vec q\cdot\vec\Pi_Q\\
&\qquad-\frac{m^2}{2TV}\vec V_K\cdot\vec V_Q+\frac1{2TV}(k^iV_K^j-k^jV_K^i)q^iV_Q^j\Big]\frac VT\delta^{(4)}_{K,-Q}\\
&=-\frac12\sum_K\Big[\vec\Pi_K\cdot\overleftrightarrow M(\vec k)\cdot\vec\Pi_{-K}+\underbrace{2i\frac{k_0}T\vec\Pi_K\cdot\vec V_{-K}}_{}+\vec V_K\cdot\overleftrightarrow N^{-1}(\vec k)\cdot\vec V_{-K}\Big],
\end{aligned}
$$

（交叉项：$K$ 给出 $i\frac{k_0}T\vec\Pi_K\cdot\vec V_{-K}$，$-K$ 给出 $-i\frac{k_0}T\vec\Pi_{-K}\cdot\vec V_K$，二者在 $\sum_K$ 下相加。）

$$
\overleftrightarrow M(\vec k)\equiv I_3+\frac{\vec k\vec k}{m^2},\qquad \overleftrightarrow N^{-1}(\vec k)\equiv\frac{E_k^2}{T^2}I_3-\frac{\vec k\vec k}{T^2}.
$$

先对 $\vec\Pi_K$ 场作积分，类似配平方，将交叉项去掉：

$$
\vec\Pi_K\cdot\overleftrightarrow M(\vec k)\cdot\vec\Pi_{-K}+2i\frac{k_0}T\vec\Pi_K\cdot\vec V_{-K}
=\underbrace{\Big(\vec\Pi_K-i\frac{k_0}T\vec V_KM^{-1}\Big)}_{\vec\Pi'_K}\cdot\overleftrightarrow M\cdot\Big(\vec\Pi_{-K}+i\frac{k_0}TM^{-1}\vec V_{-K}\Big)-\frac{k_0^2}{T^2}\vec V_KM^{-1}\vec V_{-K}.
$$

从而

$$
\begin{aligned}
\int_X\big(-\vec\Pi\cdot\dot{\vec V}-\mathcal H_0\big)&=-\frac12\sum_K\Big\{\vec\Pi_K'^{\,T}M(\vec k)\vec\Pi'_{-K}+\vec V_K^T\Big[N^{-1}(\vec k)-\frac{k_0^2}{T^2}M^{-1}\Big]\vec V_{-K}\Big\}\\
&=-\frac12\sum_K\Big\{\big(\mathrm{Re}\,\vec\Pi'_K\cdot\overleftrightarrow M\cdot\mathrm{Re}\,\vec\Pi'_K+\mathrm{Im}\cdots\big)+(\cdots)\Big\}.
\end{aligned}
$$

从而（下标 $0$ 表示 $K=0$ 的 mode）

$$
\begin{aligned}
Z_0&=\int d\vec\Pi_0\,d\vec V_0\,\exp\Big\{-\frac12\vec\Pi'_0\cdot\overleftrightarrow M(0)\cdot\vec\Pi'_0-\frac12\vec V_0\cdot\overleftrightarrow N^{-1}(0)\cdot\vec V_0\Big\}\\
&\quad\times\int\prod_{K>0}d\mathrm{Re}\,\vec\Pi_K\,d\mathrm{Im}\,\vec\Pi_K\,\exp\Big\{-\mathrm{Re}\,\vec\Pi_K\cdot\overleftrightarrow M(\vec k)\cdot\mathrm{Re}\,\vec\Pi_K-\mathrm{Im}\cdots\Big\}\\
&\quad\times\int\prod_{K>0}d\mathrm{Re}\,\vec V_K\,d\mathrm{Im}\,\vec V_K\,\exp\Big\{-\mathrm{Re}\,\vec V_K\cdot\Big(\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big)\cdot\mathrm{Re}\,\vec V_K-\mathrm{Im}\cdots\Big\}.
\end{aligned}
$$

即

$$
Z_0=\Big\{\det\nolimits_{3\times3}\overleftrightarrow M(0)\cdot\overleftrightarrow N^{-1}(0)\Big\}^{-1/2}
$$

$$
\times\prod_{K>0}\Big\{\det\nolimits_{3\times3}\overleftrightarrow M(\vec k)\cdot\Big(\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big)\Big\}^{-1}
$$

$$
=\prod_K\Big\{\det\nolimits_{3\times3}\overleftrightarrow M(\vec k)\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]\Big\}^{-1/2},
$$

$$
\begin{aligned}
\overleftrightarrow M(\vec k)\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]
&=\Big(I_3+\frac{\vec k\vec k}{m^2}\Big)\cdot\Big(\frac{E_k^2}{T^2}I_3-\frac{\vec k\vec k}{T^2}\Big)-\frac{k_0^2}{T^2}I_3\\
&=\frac{E_k^2}{T^2}I_3+\frac{E_k^2}{T^2}\frac{\vec k\vec k}{m^2}-\frac{m^2\vec k\vec k}{T^2m^2}-\frac{(\vec k\cdot\vec k)\vec k\vec k}{m^2T^2}-\frac{k_0^2}{T^2}I_3
=\frac1{T^2}(E_k^2+\omega_n^2)I_3 .
\end{aligned}
$$

（$\vec k\vec k$ 项：$E_k^2-m^2-\vec k\cdot\vec k=0$。）从而

> **【Massive vector field】**
> 
> $$Z_0=\prod_K\Big(\frac{\omega_n^2+E_k^2}{T^2}\Big)^{-3/2},\qquad \ln Z_0=-\frac32\sum_K\ln\frac{\omega_n^2+E_k^2}{T^2},$$
> 
> $$\text{Matsubara sum}\ \Rightarrow\ \ln Z_0=-3\frac VT\int\frac{d^3k}{(2\pi)^3}\Big[\frac{E_k}2+T\ln\big(1-e^{-E_k/T}\big)\Big],\qquad \Omega=-T\ln Z_0=-pV .$$
>

spin degeneracy $=3$。

## 9.3　再讨论 massless vector field

$$
\mathcal L_0=-\frac14F_{\mu\nu}F^{\mu\nu},\qquad F^{\mu\nu}\equiv\partial^\mu A^\nu-\partial^\nu A^\mu .
$$

conjugate field：$\Pi_\mu=(\Pi_0,-\vec\Pi)=\dfrac{\partial\mathcal L_0}{\partial\dot A^\mu}=-F_{0\mu}=(0,-\vec E)$。

$\Pi_0,A_0$ 不独立，与 massive field 一致；但 EM field 仅有 2 个偏振方向，则 $\vec A$ 场中仍有一个分量不独立， **这是由 gauge invariance 导致的，即 $\mathcal L_0$ 在 gauge transformation 下不变。**

$\mathcal L_0$ 在 local $U(1)$ transformation 下不变：

$$
A^\mu\to A'^\mu=A^\mu+\partial^\mu\Lambda\qquad\text{$\Rightarrow$ 若 $A^\mu$ physical，则 $A^\mu+\partial^\mu\Lambda$ 也 physical，且 $\Lambda$ 任取。}
$$

可以取 $\Lambda=F(t,x,y)-\int_{z_0}^zdz'\,A^3(t,x,y,z')$，s.t. 消去 $A^3$ 分量，此为 **轴规范**（axial gauge）。

$$
\Pi_i=-\Pi^i=-E^i=\partial_iA_0-\partial_0A_i=\partial_iA^0+\dot A^i,\qquad i=1,2 .
$$

$\Pi_3=-E^3$。由于 $\nabla\cdot\vec E=0$，$\partial_3E^3=\partial_1\Pi_1+\partial_2\Pi_2$，从而 $E^3=E^3[\Pi_1,\Pi_2]$ 由 $\Pi_1,\Pi_2$ 场确定。

**现在 Hamiltonian formalism 仅有 $A_1,A_2,\Pi_1,\Pi_2$ 两组独立共轭变量。**

$$
\begin{aligned}
\mathcal H_0&=\big(\Pi_\mu\dot A^\mu-\mathcal L_0\big)(\Pi^i,A^i)=\sum_{i=1,2}\Pi_i\dot A^i-\mathcal L_0\\
&=-\sum_{i=1,2}\Pi^i(-\Pi^i-\partial_iA^0)-\frac12\big(\Pi_1^2+\Pi_2^2+\underbrace{E_3^2}_{\text{}\Pi_1,\Pi_2\text{ 泛函}}-\vec B^2\big)\\
&=\frac12(\Pi_1^2+\Pi_2^2)-\frac12E_3^2+\frac12\vec B^2+\sum_{i=1,2}\Pi^i\partial_iA^0\\
&=\frac12(\vec E^2+\vec B^2),
\end{aligned}
$$

其中 $\sum_{i=1,2}\Pi^i\partial_iA^0\xrightarrow{\text{分部积分}}-A^0\sum_{i=1,2}\partial_i\Pi^i=-A^0\nabla\cdot\vec\Pi+A^0\partial_3E^3=A^0\partial_3E^3\xrightarrow{\text{分部积分}}-E^3\partial_3A^0=E_3^2$。

## 9.4　Path integral（massless）

$$
Z_0=\int\mathcal D\Pi_1\mathcal D\Pi_2\mathcal DA^1\mathcal DA^2\,\exp\Big\{\int_X\sum_{i=1,2}\Pi_i\dot A^i-\mathcal H_0\Big\}.
$$

此处有 $E_3=E_3[\Pi_1,\Pi_2]$，不好计算，不妨引入

$$
\mathbb 1=\int\mathcal D\Pi_3\,\delta\big[\Pi_3+E^3[\Pi_1,\Pi_2]\big]\qquad\text{（{泛函 $\delta$ 函数}（functional delta function），无限维）},
$$

$$
Z_0=\int\mathcal D\Pi_1\mathcal D\Pi_2\mathcal D\Pi_3\mathcal DA^1\mathcal DA^2\,\delta\big[\Pi_3+E^3[\Pi_1,\Pi_2]\big]\exp\Big\{\int_X\sum_{i=1,2}\Pi_i\dot A^i-\mathcal H_0\Big\}.
$$

利用 $\nabla\cdot\vec\Pi=0=\partial_1\Pi^1+\partial_2\Pi^2+\partial_3\Pi^3\iff E^3=E^3[\Pi_1,\Pi_2]$：

$$
\delta[\Pi_3+E^3]=\Big|\det\frac{\delta(\nabla\cdot\vec\Pi(X))}{\delta(\Pi_3(Y))}\Big|\,\delta[\nabla\cdot\vec\Pi],\qquad
\det\frac{\delta(\nabla\cdot\vec\Pi(X))}{\delta(\Pi_3(Y))}=\det\big[-\partial_3\delta^{(4)}(X-Y)\big]=\det M_{XY}.
$$

<strong>此为 </strong>Faddeev–Popov 行列式<strong>（Faddeev–Popov determinant），会引入与温度 $T$ 相关的贡献。</strong> 此处也有 $A_3=0$，不妨引入 $\mathbb 1=\int\mathcal DA^3\,\delta[A^3]$，从而

$$
Z_0=\mathcal N\int\mathcal D\vec\Pi\,\mathcal D\vec A\,\delta[\nabla\cdot\vec\Pi]\,\delta[A^3]\,\det M_{XY}\,\exp\Big\{\int_X-\vec\Pi\cdot\dot{\vec A}-\mathcal H_0\Big\}.
$$

将 $\Pi^3,A^3$ 的独立性恢复，而引入 gauge 限制 $\Rightarrow$ 可推广到其他 gauge。

Functional delta function 也可表示为形如 $\frac1{2\pi}\int e^{ik\cdot x}dk$ 的积分：

$$
\delta[\nabla\cdot\vec\Pi]=\mathcal N\int\mathcal DA^\tau\,\exp\Big(i\int_XA^\tau\,\nabla\cdot\vec\Pi\Big)
$$

$$
=\mathcal N'\int\mathcal DA^0\,\exp\Big(\int_XA^0\,\nabla\cdot\vec\Pi\Big)
\overset{\text{分部积分}}{=}\mathcal N''\int\mathcal DA^0\,\exp\Big(\int_X-\vec\Pi\cdot\nabla A^0\Big).
$$

从而

$$
Z_0=\mathcal N\int\mathcal D\vec\Pi\,\mathcal DA^0\,\mathcal D\vec A\,\det M_{XY}\,\delta[A^3]\,\exp\Big[\int_X-\vec\Pi\cdot(\nabla A^0+\dot{\vec A})-\frac12(\vec\Pi^2+\vec B^2)\Big].
$$

作 $\vec\Pi'=\vec\Pi+\nabla A^0+\dot{\vec A}$ 代换：

$$
Z_0=\underbrace{\mathcal N\int\mathcal D\vec\Pi'\exp\Big(-\frac12\int_X\vec\Pi'^2\Big)}_{\mathcal N'}\times\int\mathcal DA^0\mathcal DA^1\mathcal DA^2\,\det M_{XY}\,\exp\Big(\int_X\mathcal L_0\Big|_{A^3=0}\Big),
$$

$$
\mathcal L_0\big|_{A^3=0}=\frac12\big[(\nabla A^0+\dot{\vec A})^2-\vec B^2\big]
=-\frac12\begin{pmatrix}A^0&A^1&A^2\end{pmatrix}
\begin{pmatrix}\Delta&\partial_0\partial_1&\partial_0\partial_2\\ \partial_0\partial_1&\partial_0^2-\partial_2^2-\partial_3^2&\partial_1\partial_2\\ \partial_0\partial_2&\partial_1\partial_2&\partial_0^2-\partial_1^2-\partial_3^2\end{pmatrix}
\begin{pmatrix}A^0\\A^1\\A^2\end{pmatrix}.
$$

（分部积分后的形式。）作 Fourier transform：$A^\mu(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}A^\mu_K$，$iA^\tau=A^0$，$\partial_0=i\partial_\tau$：

$$
\int_X\mathcal L_0=-\frac1{2T^2}\sum_K\begin{pmatrix}A^\tau_K&A^1_K&A^2_K\end{pmatrix}
\begin{pmatrix}\vec k^2&\omega_nk_x&\omega_nk_y\\ \omega_nk_x&\omega_n^2+\vec k^2-k_x^2&-k_xk_y\\ \omega_nk_y&-k_xk_y&\omega_n^2+\vec k^2-k_y^2\end{pmatrix}
\begin{pmatrix}A^\tau_{-K}\\A^1_{-K}\\A^2_{-K}\end{pmatrix}
$$

$$
=-\frac1{2T^2}\sum_KA_K^TB(K)A_{-K}.
$$

应注意排除 $K=0$ 的项。从而

$$
Z_0=\mathcal N'\det M_{XY}\prod_{K\neq0}\Big(\det\nolimits_{3\times3}\frac{B(K)}{T^2}\Big)^{-1/2}
=\mathcal N'\det M_{XY}\prod_{K\neq0}\Big\{\frac1{T^6}(\omega_n^2+\vec k^2)^2k_z^2\Big\}^{-1/2}.
$$

发现并不各向同性，因为还未计算 Faddeev–Popov determinant。

## 9.5　Faddeev–Popov determinant

$\det M_{XY}$ 可用 Grassmann field 积分来表示：

$$
\det M_{XY}=\mathcal N\int\mathcal D\bar\eta\,\mathcal D\eta\,\exp\Big\{-\int_{X,Y}\bar\eta(X)M_{XY}\eta(Y)\Big\}
=\mathcal N\int\mathcal D\bar\eta\,\mathcal D\eta\,\exp\Big\{-\int_X\bar\eta(X)(-\partial_3)\eta(X)\Big\}.
$$

用 Fourier transformation 将 path integral 变为多重积分： $\eta(X)=\frac1{\sqrt V}\sum_Ke^{-iK\cdot X}\eta_K$，$\bar\eta(X)=\frac1{\sqrt V}\sum_Ke^{iK\cdot X}\bar\eta_K$。

$$
\begin{aligned}
\int_X\bar\eta(X)\partial_3\eta(X)&=\frac1V\int_X\sum_K\sum_{K'}e^{iK\cdot X}\bar\eta_K\,(ik'_z)\,e^{-iK'\cdot X}\eta_{K'}\\
&=\frac1V\sum_K\sum_{K'}\beta V\delta^{(4)}_{KK'}\,\bar\eta_K(ik_z)\eta_{K'}
=\beta\sum_K\bar\eta_K\,ik_z\,\eta_K .
\end{aligned}
$$

从而

$$
\det M_{XY}=\mathcal N\int\prod_Kd\bar\eta_Kd\eta_K\,\exp\{\bar\eta_K(ik_z\beta)\eta_K\}=\mathcal N'\prod_{K\neq0}\frac{k_z}{T}
$$

> **【Massless vector field（光子气）】**
> 
> $$\Rightarrow\ Z_0=\prod_{K\neq0}\Big(\frac{\omega_n^2+\vec k^2}{T^2}\Big)^{-1},\qquad \ln Z_0=-\frac22\sum_{K\neq0}\ln\Big(\frac{\omega_n^2+\vec k^2}{T^2}\Big),$$
> 
> $$p_0=\frac TV\ln Z_0=-2\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac k2+T\ln\big(1-e^{-k/T}\big)\Big].$$
>

从而 polarization degeneracy 为 2；$\frac k2$ 项为 divergent vacuum pressure。去掉真空项：

$$
p=-2T\int\frac{d^3k}{(2\pi)^3}\ln\big(1-e^{-k/T}\big)=-2\frac{T^4}{2\pi^2}\int_0^\infty dx\,x^2\ln\big(1-e^{-x}\big)=2\,\frac{\pi^2T^4}{90}.
$$

## 10　General discussion for arbitrary gauge

从其他 gauge 变为 axial gauge：

$$
A^3(X)\longrightarrow A^3_{\text{axial}}(X)=A^3(X)+\partial^3\Lambda(X)=0\ \Rightarrow\ \frac{\delta A^3(X)}{\delta\Lambda(Y)}=-\partial_3\delta^{(4)}(X-Y).
$$

这与 Faddeev–Popov determinant 相同，因为 $\Lambda$ 与一个特定 gauge 有关。

对于任意 gauge $G[A]=0$：

$$
\delta[A^3]=\delta\big[G[A]\big]\,\Big|\det\frac{\delta G[A(X)]}{\delta A^3(Y)}\Big| .
$$

从而

$$
\begin{aligned}
Z_0&=\mathcal N'\int\mathcal DA\,\det\big(-\partial_3\delta^{(4)}(X-Y)\big)\,\delta[A^3]\,\exp\Big(\int_X\mathcal L_0\Big)\\
&=\mathcal N'\int\mathcal DA\,\det\frac{\delta A^3(X)}{\delta\Lambda(Y)}\,\delta\big[G[A]\big]\,\Big|\det\frac{\delta G[A(X)]}{\delta A^3(Y)}\Big|\,\exp\Big(\int_X\mathcal L_0\Big)\\
&=\mathcal N\int\mathcal DA\,\det\Big|\frac{\delta G[A(X)]}{\delta\Lambda(Y)}\Big|\,\delta\big[G[A]\big]\,\exp\Big(\int_X\mathcal L_0\Big),
\end{aligned}
$$

其中 $A(X)$ 为任意场，$\Lambda(Y)$ 对应变为 axial gauge 所用的 gauge transform。

**另一种思路.** $Z_0=\mathcal N\int\mathcal DA\,\exp\big(\int_X\mathcal L_0[A]\big)$ **本身有 gauge redundancy**。引入

$$
\mathbb 1=\int\mathcal D\Lambda\,\delta\big[G[A_\Lambda]\big]\det\Big|\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)}\Big|\ \Big(=\int\mathcal D\Lambda\,\delta[\Lambda]\Big),\qquad
A^\mu_\Lambda(X)=A^\mu(X)+\partial^\mu\Lambda(X),
$$

从而

$$
Z_0=\Big(\mathcal N\int\mathcal D\Lambda\Big)\int\mathcal DA\,\delta\big[G[A_\Lambda]\big]\det\Big|\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)}\Big|\exp\Big(\int_X\mathcal L_0[A]\Big)
$$

（与上式最多差常数），**得到相同结果；axial gauge 中取 $G[A]=A^3$ 即可。**

## 10.1　Covariant gauge

来计算另一种特殊的 gauge，从而得到相同结果，验证 gauge invariance。

$$
G[A]=\partial_\mu A^\mu-f(X),\qquad G[A_\Lambda]=\partial_\mu\big[A^\mu+\partial^\mu\Lambda\big]-f(X),
$$

$$
\Rightarrow\ \frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)}=\partial_\mu\partial^\mu\delta^{(4)}(X-Y)=\Box\,\delta^{(4)}(X-Y).
$$

$$
\begin{aligned}
Z_0&=\mathcal N\int\mathcal DA^\mu\,\det\Big|\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)}\Big|\,\delta\big[G[A_\Lambda]\big]\exp\Big(\int_X\mathcal L_0[A]\Big)\\
&=\int\mathcal DA^\mu\,\underbrace{\det\big[\Box\,\delta^{(4)}(X-Y)\big]}_{}\,\underbrace{\delta\big[\partial_\mu A^\mu-f\big]}_{}\exp\Big(\int_X\mathcal L_0[A]\Big).
\end{aligned}
$$

第一个下括号：另一种 Faddeev–Popov determinant，也可以用 Grassmann ghost field 方式求出。 第二个下括号：可以乘以 $\exp(-\frac1{2\xi}\int_Xf^2)$ 后对 $f$ 场积分，只多出与热力学无关的常数。

$$
Z_0=\Big(\mathcal N\int\mathcal Df\Big)\int\mathcal DA\,\det\big[\Box\,\delta^{(4)}(X-Y)\big]\exp\Big(\int_X\mathcal L_0\underbrace{-\frac1{2\xi}(\partial_\mu A^\mu)^2}_{\text{gauge fixing term}}\Big).
$$

$$
\begin{aligned}
\int_X\mathcal L_{\text{eff}}&=\int_X\Big[\mathcal L_0-\frac1{2\xi}(\partial_\mu A^\mu)^2\Big]
=\int_X\Big[-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu-\frac1{2\xi}(\partial_\mu A^\mu)^2\Big]\\
&=\int_X\frac12\Big[\underbrace{-\partial_\mu(A_\nu\partial^\mu A^\nu)}_{\text{全微分}}+A_\nu\partial_\mu\partial^\mu A^\nu\Big]
+\int_X\frac12\Big[\underbrace{\partial_\nu(A_\mu\partial^\mu A^\nu)}_{\text{全微分}}-A_\mu\partial_\nu\partial^\mu A^\nu\Big]\\
&\quad-\int_X\frac1{2\xi}(\partial_\nu A^\nu)(\partial_\mu A^\mu)\\
&=\int_X\frac12A_\nu\Box A^\nu-\int_X\frac1{2\xi}A_\mu\partial_\nu\partial^\mu A^\nu-\frac12\int_X\Big(1-\frac1\xi\Big)A_\mu\partial_\nu\partial^\mu A^\nu
-\frac1{2\xi}\int_X(\partial_\nu A^\nu)(\partial_\mu A^\mu)\\
&\overset{\text{交换 }\partial\text{ 次序}}{=}\int_X\frac12A_\nu\Box A^\nu-\frac1{2\xi}\int_X\big[A^\mu\partial_\mu(\partial_\nu A^\nu)+(\partial_\nu A^\nu)(\partial_\mu A^\mu)\big]\\
&\quad-\frac12\int_X\Big(1-\frac1\xi\Big)A_\mu\partial_\nu\partial^\mu A^\nu\\
&=\int_X\frac12A_\nu\Box A^\nu-\frac1{2\xi}\int_X\underbrace{\partial^\mu(A_\mu\partial_\nu A^\nu)}_{\text{全微分}}-\frac12\int_X\Big(1-\frac1\xi\Big)A^\mu\partial_\nu\partial_\mu A^\nu\\
&=\frac12\int_XA^\mu\Big(\Box g_{\mu\nu}-\Big(1-\frac1\xi\Big)\partial_\mu\partial_\nu\Big)A^\nu .
\end{aligned}
$$

Ghost 部分：

$$
\det\big[\Box\,\delta^{(4)}(X-Y)\big]=\mathcal N\int\mathcal D\bar\eta\,\mathcal D\eta\,\exp\Big[-\int_{X,Y}\bar\eta(X)\,\Box\,\delta^{(4)}(X-Y)\,\eta(Y)\Big]
$$

$$
=\mathcal N\int\mathcal D\bar\eta\,\mathcal D\eta\,\exp\Big[-\int_X\bar\eta(X)\,\partial_\mu\partial^\mu\eta(X)\Big].
$$

Fourier transformation：$\eta(X)=\frac1{\sqrt V}\sum_Ke^{-iK\cdot X}\eta_K$，$\bar\eta(X)=\frac1{\sqrt V}\sum_Ke^{iK\cdot X}\bar\eta_K$。

$$
\int_X\bar\eta(X)\,\partial_\mu\partial^\mu\eta(X)=\sum_K\bar\eta_K\frac{K^2}{T^2}\eta_K
$$

$$
\Rightarrow\ \det\big[\Box\,\delta^{(4)}(X-Y)\big]=\mathcal N'\int\prod_Kd\bar\eta_Kd\eta_K\exp\Big[-\sum_K\bar\eta_K\frac{K^2}{T^2}\eta_K\Big]
$$

$$
=\mathcal N'\det_{K\neq0}\Big(\frac{K^2}{T^2}\Big)=\mathcal N'\prod_{K\neq0}\frac{K^2}{T^2}.
$$

**完成最终对 $A^\mu$ 场的 path integral.**

$$
A^\mu=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}A^\mu_K\ \Rightarrow\ \int_X\mathcal L_{\text{eff}}=-\frac12\sum_KA^\mu_K\,\frac{\Delta^{-1}_{0,\mu\nu}(K)}{T^2}\,A^\nu_{-K},
$$

> **【Covariant gauge 中的自由光子传播子】**
> 
> $$\Delta^{-1}_{0,\mu\nu}(K)\equiv K^2g_{\mu\nu}-\Big(1-\frac1\xi\Big)K_\mu K_\nu,\qquad \Delta_0^{\mu\nu}(K)=\frac1{K^2}\Big[g^{\mu\nu}-(1-\xi)\frac{K^\mu K^\nu}{K^2}\Big].$$
>

从而 $\int\mathcal DA\,\exp\big(\int_X\mathcal L_{\text{eff}}\big)$ 化为 Gaussian integral：

$$
\begin{aligned}
Z_0&=\Big(\prod_{K\neq0}\frac{K^2}{T^2}\Big)\int\prod_KdA_K\,\exp\Big(-\frac12\sum_KA^\mu_K\frac{\Delta^{-1}_{0,\mu\nu}(K)}{T^2}A^\nu_{-K}\Big)\\
&=\Big(\prod_K\frac{K^2}{T^2}\Big)\det_{K\neq0}\big[\Delta_0^{\mu\nu}\big]
=\Big(\prod_{K\neq0}\frac{K^2}{T^2}\Big)\Big(\prod_{K\neq0}\det\frac1{K^2}\Big[g_{\mu\nu}-(1-\xi)\frac{K^\mu K^\nu}{K^2}\Big]\Big)\\
&=\prod_{K\neq0}(-\xi)\Big(\frac{\omega_n^2+\vec k^2}{T^2}\Big)^{-1}.
\end{aligned}
$$

$\prod_K(-\xi)$ 可吸收到 $\mathcal N$ 中，从而

> **【Covariant gauge 结果】**
> 
> $$Z_0=\prod_{n,\vec k\neq0}\Big(\frac{\omega_n^2+\vec k^2}{T^2}\Big)^{-1},\qquad \ln Z_0=-\sum_{n,\vec k\neq0}\ln\frac{\omega_n^2+\vec k^2}{T^2}$$
>
> ——与 axial gauge 结果相同！
>

**这便验证了 path integral**

$$
\mathcal N\int\mathcal DA^\mu\,\det\Big|\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)}\Big|\,\delta\big[G[A]\big]\exp\Big(\int_X\mathcal L_0[A]\Big)
$$

**的 gauge invariance，即对不同 $G[A]$ 给出结果相同。**

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.

2.  A. Altland, B. Simons. *Condensed Matter Field Theory*, 2nd ed. Cambridge University Press, 2010.

3.  J. I. Kapusta, C. Gale. *Finite-Temperature Field Theory: Principles and Applications*, 2nd ed. Cambridge University Press, 2006.
