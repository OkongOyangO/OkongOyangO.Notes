---
title: "😰有限温度量子场论笔记(4)｜Dirac场和矢量场"
date: 2022-02-14T20:04:55+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

大家过年好～开学快乐～

<!--more-->

本次的内容继续补完虚时路径积分中Dirac场和矢量场的相关内容。

由于Dirac场的路径积分需要引入Grassmann数，并需要将bosonic field虚时路径积分中的周期边界条件改为反周期边界条件，这将导致Fermionic Matsubara sum。

bosonic矢量场涉及有质量和无质量两部分，对于无质量的电磁场，由于存在local gauge invariance，在路径积分时需考虑gauge transformation下等价场的redundancy，本note中用axial gauge固定该自由度，并推广到一般规范条件，从而推出正确的spin degeneracy。我们还可以将以上结果推广到Non-Abelian Gauge Field中去

下面是笔记内容：

**手写原稿 PDF：**[ftqft_04_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_04/ftqft_04_handwritten.pdf)

**LaTeX 排版 PDF：**[ftqft_04_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_04/ftqft_04_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/467414194>

---

## 2.5　Dirac Field

Lagrangian Density：

$$
\mathcal L_0=\bar\psi(i\not\partial-m)\psi,\qquad \bar\psi\equiv\psi^\dagger\gamma^0,\qquad \not\partial\equiv\gamma^\mu\partial_\mu .
$$

Dirac Matrix：

$$
\gamma^0=\begin{pmatrix}I_2&\\&-I_2\end{pmatrix},\qquad \gamma^i=\begin{pmatrix}&\sigma_i\\-\sigma_i&\end{pmatrix}.
$$

对应的 Euler–Lagrange 方程给出 **Dirac Equation**：

$$
\partial_\mu\Big(\frac{\partial\mathcal L_0}{\partial(\partial_\mu\bar\psi)}\Big)=\frac{\partial\mathcal L_0}{\partial\bar\psi}
\ \Rightarrow\ (i\not\partial-m)\psi=0,\qquad
\partial_\mu\Big(\frac{\partial\mathcal L_0}{\partial(\partial_\mu\psi)}\Big)=\frac{\partial\mathcal L_0}{\partial\psi}
\ \Rightarrow\ \bar\psi(i\overleftarrow{\not\partial}+m)=0 .
$$

对应的 canonically conjugate fields are given by

$$
\Pi\equiv\frac{\partial\mathcal L_0}{\partial\dot\psi}=\bar\psi i\gamma^0=i\psi^\dagger,\qquad
\bar\Pi\equiv\frac{\partial\mathcal L_0}{\partial\dot{\bar\psi}}=0
$$

$\Rightarrow$ $\psi^\dagger$ & $\psi$ should be treat independently in the Hamiltonian Formalism.

Hamiltonian density using Legendre transformation：

$$
\begin{aligned}
\mathcal H_0&=\Pi\dot\psi-\mathcal L_0(\bar\psi\to-i\Pi\gamma^0)\\
&=\Pi\dot\psi+i\Pi\gamma^0(i\gamma^0\partial_t+i\vec\gamma\cdot\nabla-m)\psi\\
&=-\Pi(\vec\alpha\cdot\nabla+im\gamma^0)\psi,\qquad \vec\alpha\equiv\gamma^0\vec\gamma .
\end{aligned}
$$

可将 $\Pi$ 换为 $\bar\psi$，但要保证 $\bar\psi$ 与 $\psi$ 在 Path Integral Formalism 中是独立的，从而

$$
\mathcal H_0=\bar\psi(-i\vec\gamma\cdot\nabla+m)\psi .
$$

## 对称性与守恒荷

$\mathcal L_0$ 同样有 global $U(1)$ symmetry，即在

$$
\psi\to\psi'=e^{i\alpha}\psi,\qquad \bar\psi\to\bar\psi'=\bar\psi e^{-i\alpha}
$$

变换下，有 $\mathcal L_0$ 不变。由 Noether Theorem，对应的**守恒流**

$$
J^\mu=\bar\psi\gamma^\mu\psi,
$$

conserved charge $\Rightarrow$ $\mathcal N\equiv J^0=\bar\psi\gamma^0\psi=\psi^\dagger\psi$.

## Partition Function $\mathcal Z$

引入化学势，得

$$
\mathcal Z(T,V,\mu)=\mathrm{Tr}\big(e^{-\beta\hat K}\big)=\mathrm{Tr}\big(e^{-\beta(\hat H-\mu\hat N)}\big),
$$

对应的 Path Integral Form：

> **【Dirac 场配分函数的路径积分形式】**
> 
> $$\begin{aligned} \mathcal Z&=\mathcal R\int\mathcal D\Pi\,\mathcal D\psi\,\exp\Big[\int_X\big(\Pi\dot\psi-\mathcal H_0+\mu\mathcal N\big)\Big]\\ &=\mathcal R'\int\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big[\int_X\big(-\bar\psi\gamma^0\partial_\tau\psi-\mathcal H_0+\mu\mathcal N\big)\Big]\\ &=\mathcal R'\int\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big[\int_X\bar\psi(i\not\partial+\mu\gamma^0-m)\psi\Big], \end{aligned} \qquad \int_X\equiv\int_0^\beta d\tau\int_Vd^3\vec x,\quad \dot\psi=i\partial_\tau\psi .$$
>

## Remarks

1.  可以类似引入一个 artificial gauge field $A_\mu=(\mu,\vec 0)$，并定义 covariant derivative $D_\mu\equiv\partial_\mu-iA_\mu$，则指数项可写为

$$
\int_X\bar\psi(i\not\partial+\mu\gamma^0-m)\psi=\int\bar\psi(i\not D-m)\psi .
$$

2.  我们尚未定义 $\psi$ & $\bar\psi$ 场在 Path Integral 时的边条件。 这将由 Grassmann Algebraic Nature of Dirac Field 决定 $\Rightarrow$ **对应 anti-PBC**：

$$
\psi(0,\vec x)=-\psi(\beta,\vec x),\qquad \bar\psi(0,\vec x)=-\bar\psi(\beta,\vec x).
$$

## Grassmann Algebra 复习

**(i) function of Grassmann variables.** $\eta\in\{\text{real Grassmann number}\}$

$$
\Rightarrow\ \{\eta,\eta\}=0\ \Rightarrow\ \eta^2=0 .
$$

then the general function of Grassmann variable can be expressed as

$$
f(\eta)=a+b\eta\qquad \text{{(Taylor expansion)}},\quad a,\,b:\ \text{classical c-numbers}.
$$

Let $\eta_1,\eta_2,\dots,\eta_N$ be $N$ independent Grassmann numbers, then

$$
\{\eta_i,\eta_j\}=0,\qquad i,j=1,2,\dots,N .
$$

$N$-variable Grassmann-valued function：

$$
f(\eta_1,\dots,\eta_N)=a+\sum_{i=1}^Na_i\eta_i+\sum_{i,j=1}^Na_{ij}\eta_i\eta_j+\cdots+b\,\eta_1\cdots\eta_N .
$$

e.g. 2-variable Grassmann-valued function：

$$
f(\eta_1,\eta_2)=a+a_1\eta_1+a_2\eta_2+b\,\eta_1\eta_2 .
$$

其他 function，例如指数函数，可从其 Taylor expansion 延拓到此 Grassmann 域，

$$
\text{e.g.}\quad \exp(\eta_1\eta_2)=1+\eta_1\eta_2 .
$$

**(ii) Differentiation of Grassmann variables.**

$$
\begin{aligned}
\text{left side:}\quad&\frac{\partial^L}{\partial\eta_i}(\eta_1\eta_2)=\frac{\partial^L\eta_1}{\partial\eta_i}\eta_2-\frac{\partial^L\eta_2}{\partial\eta_i}\eta_1=\delta_{1i}\eta_2-\delta_{2i}\eta_1,\\
\text{right side:}\quad&\frac{\partial^R}{\partial\eta_i}(\eta_1\eta_2)=\eta_1\frac{\partial^R\eta_2}{\partial\eta_i}-\eta_2\frac{\partial^R\eta_1}{\partial\eta_i}=-\frac{\partial^L}{\partial\eta_i}(\eta_1\eta_2).
\end{aligned}
$$

我们采用 L 的定义，并略去“L”。

推论：

$$
\frac{\partial}{\partial\eta_i}\big[\eta_jf(\{\eta\})\big]=\delta_{ij}f(\{\eta\})-\eta_j\frac{\partial f(\{\eta\})}{\partial\eta_i},
$$

从而

$$
\Big\{\frac{\partial}{\partial\eta_i},\eta_j\Big\}=\delta_{ij}
\ \Rightarrow\ \Big\{\frac{\partial}{\partial\eta_i},\frac{\partial}{\partial\eta_j}\Big\}=0
\ \Rightarrow\ \Big(\frac{\partial}{\partial\eta_i}\Big)^2=0 .
$$

则对 Grassmann variable 的 derivative 也为 Grassmann number。

**(iii) Integration.** Integration over $\eta$ is not the inverse of differentiation. 否则

$$
0=\int d\eta\Big(\frac{\partial}{\partial\eta}\Big)^2f(\eta)=\int d\eta\,\frac{\partial}{\partial\eta}\frac{\partial(a+b\eta)}{\partial\eta}=b .
$$

$\Rightarrow$ 要求 integration 与 differentiation 作用相同：

$$
\frac{\partial f(\eta)}{\partial\eta}=b\qquad\&\qquad\int d\eta\,f(\eta)=b ,
$$

则

$$
\int d\eta=0,\qquad \int\eta\,d\eta=1 .
$$

对于多重积分：

$$
\begin{aligned}
\text{inner first:}\quad&\int d\eta_1\int d\eta_2(\eta_2\eta_1)=\int d\eta_1\Big(\int d\eta_2\,\eta_2\eta_1\Big)=+1\qquad\text{{采取此 convention}}\\
\text{outer first:}\quad&\int d\eta_1\int d\eta_2(\eta_2\eta_1)=\int d\eta_2\Big(\int d\eta_1\,\eta_2\eta_1\Big)=-1
\end{aligned}
$$

**(iv) complex conjugate.**

$$
(\eta_1\eta_2)^*=\eta_2^*\eta_1^*=-\eta_1^*\eta_2^*,
$$

定义

$$
\int d\eta^*d\eta\,(\eta\eta^*)=1 .
$$

对于 Gaussian Integral：

$$
\begin{aligned}
\int d\eta^*d\eta\,\exp(-\eta^*b\eta)&=\int d\eta^*d\eta\,(1-\eta^*b\eta)\\
&=\int d\eta^*d\eta\,(1+b\eta\eta^*)\\
&=b .
\end{aligned}
$$

对于 $N$ complex Grassmann variables：

$$
\int\prod_{i=1}^Nd\eta_i^*d\eta_i\,\exp\Big(-\sum_{i,j=1}^N\eta_i^*M_{ij}\eta_j\Big)\equiv\int d\eta^*d\eta\,\exp(-\eta^\dagger M\eta),\qquad
\text{}M\text{ 为 Hermitian Matrix}.
$$

对 $\eta$ 作 Unitary Transformation：

$$
\begin{aligned}
\prod_{i=1}^N\eta_i'&=\frac{1}{N!}\varepsilon^{ij\cdots l}\eta_i'\cdots\eta_l'\\
&=\frac{1}{N!}\varepsilon^{ij\cdots l}U_{ii'}\eta_{i'}U_{jj'}\eta_{j'}\cdots U_{ll'}\eta_{l'}\\
&=(\det U)\prod_{i=1}^N\eta_i .
\end{aligned}
$$

对于 Unitary transformation $(\det U)(\det U)^*=1$。令此变换使得 $M$ 对角化，从而

> **【Grassmann Gaussian 积分】**
> 
> $$\begin{aligned} \int\prod_{i=1}^Nd\eta_i^*d\eta_i\,\exp\Big(-\sum_{i,j=1}^N\eta_i^*M_{ij}\eta_j\Big) &=\int\prod_{i=1}^Nd\eta_i'^*d\eta_i'\,\exp\Big(-\sum_{i=1}^N\eta_i'^*\lambda_i\eta_i'\Big)\\ &=\prod_{i=1}^N\int d\eta_i'^*d\eta_i'\,\exp(-\lambda_i\eta_i'^*\eta_i') =\prod_{i=1}^N\lambda_i=\det M . \end{aligned}$$
>

## Grassmann Algebra & Fermi Statistics

Fermion 产生湮灭算符满足反对易关系

$$
\{a,a^\dagger\}=1,\qquad \hat a|0\rangle=0,\qquad \hat a^\dagger|0\rangle=|1\rangle
$$

$\Rightarrow$ Matrix Representation：

$$
\hat a=\begin{pmatrix}0&0\\1&0\end{pmatrix},\qquad \hat a^\dagger=\begin{pmatrix}0&1\\0&0\end{pmatrix}.
$$

令 $\eta,\eta^*$ 为 generators of 2-d Grassmann Algebra，假设 $\eta,\eta^*$ 与 $a,a^\dagger$ 反对易。 定义 **费米型相干态**（coherent fermionic state）：

$$
{}|\eta\rangle=e^{-\eta a^\dagger}|0\rangle=(1-\eta\hat a^\dagger)|0\rangle=|0\rangle-\eta|1\rangle,
$$

从而

$$
a|\eta\rangle=\eta|\eta\rangle=\eta|0\rangle .
$$

$$
\langle\eta|=\langle0|e^{-\hat a\eta^*}=\langle0|-\langle1|\eta^*\qquad\text{这等价于 }(\eta\hat a)^\dagger=\hat a^\dagger\eta^*\text{}
$$

$$
\langle\eta|0\rangle=\langle0|\eta\rangle=1,\qquad \langle1|\eta\rangle=\langle\eta|1\rangle^*=-\eta,\qquad
\langle\eta|\eta'\rangle=\exp(\eta^*\eta').
$$

从而

$$
\begin{aligned}
&\int d\eta^*d\eta\,\exp(-\eta^*\eta)\,|\eta\rangle\langle\eta|=|0\rangle\langle0|+|1\rangle\langle1|=1,\\
&\int d\eta^*d\eta\,\exp(-\eta^*\eta)\,\langle-\eta|\hat A|\eta\rangle=\langle0|\hat A|0\rangle+\langle1|\hat A|1\rangle=\mathrm{Tr}(\hat A).
\end{aligned}
$$

## Path Integral for fermionic field

对于形如 $\hat H=\omega\hat a^\dagger\hat a$ 的 Hamiltonian，

$$
\mathcal Z=\mathrm{Tr}\,e^{-\beta\hat H}=\int d\eta^*d\eta\,\exp(-\eta^*\eta)\,\langle-\eta|e^{-\beta\hat H}|\eta\rangle .
$$

在 Bosonic case 中，我们在 $[0,\beta]$ 中插入 $(n+1)$ intervals；对应地，在 Fermionic case 中，我们插入 completeness relation

$$
\int d\eta_i^*d\eta_i\,\exp(-\eta_i^*\eta_i)\,|\eta_i\rangle\langle\eta_i|=1 .
$$

下面来计算形如 $\langle\eta_i|e^{-\varepsilon\hat H(\hat a^\dagger,\hat a)}|\eta_{i-1}\rangle$ 的 term：

$$
\begin{aligned}
\langle\eta_i|e^{-\varepsilon\hat H(\hat a^\dagger,\hat a)}|\eta_{i-1}\rangle
&\simeq\langle\eta_i|1-\varepsilon\hat H(\hat a^\dagger,\hat a)|\eta_{i-1}\rangle\\
&=\exp(\eta_i^*\eta_{i-1})\big[1-\varepsilon H(\eta_i^*,\eta_{i-1})\big]\\
&\simeq\exp\big(\eta_i^*\eta_{i-1}-\varepsilon H(\eta_i^*,\eta_{i-1})\big).
\end{aligned}
$$

此时 Partition Function 为

$$
\mathcal Z=\int d\eta^*d\eta\prod_{i=1}^nd\eta_i^*d\eta_i\,e^{-S(\eta_i^*,\eta_i)},
$$

$$
\begin{aligned}
S(\eta_i^*,\eta_i)={}&\eta^*(\eta_n+\eta)+\eta_n^*(\eta_n-\eta_{n-1})+\cdots+\eta_1^*(\eta_1-\eta)\\
&+\varepsilon H(-\eta^*,\eta_n)+\varepsilon H(\eta_n^*,\eta_{n-1})+\cdots+\varepsilon H(\eta_1^*,\eta).
\end{aligned}
$$

引入反周期边条件 $\eta_0=\eta$，$\eta_{n+1}=-\eta$，从而

$$
S(\eta_i^*,\eta_i)=\sum_{i=1}^{n+1}\eta_i^*(\eta_i-\eta_{i-1})+\varepsilon\sum_{i=1}^{n+1}H(\eta_i^*,\eta_{i-1}).
$$

取 $n\to\infty$，$\varepsilon\to0$ 的 continuum limit：

> **【费米子的虚时路径积分】**
> 
> $$\mathcal Z=\int_{\text{anti-PBC}}\mathcal D\eta^*\mathcal D\eta\,\exp\Big\{\int_0^\beta d\tau\big[-\eta^*\partial_\tau\eta-H(\eta^*,\eta)\big]\Big\},$$
>
> anti-PBC 要求遍历的路径中 $\eta(0)=-\eta(\beta)$，$\eta^*(0)=-\eta^*(\beta)$。
>

## 从 0 维推广到 3 维即 QFT’s Path Integral

对于 Dirac Field，每个 $\vec x$ index 都对应一个 Fermionic mode，从而 Dirac Field’s partition function 为

$$
\mathcal Z_0=\int_{\text{anti-PBC}}\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big\{\int_X\bar\psi(i\not\partial+\mu\gamma^0-m)\psi\Big\},
$$

此 functional integral 遍历 Grassmann functions $\psi(\tau,\vec x)$ & $\bar\psi(\tau,\vec x)$ with anti-PBC：

$$
\psi(0,\vec x)=-\psi(\beta,\vec x),\qquad \bar\psi(0,\vec x)=-\bar\psi(\beta,\vec x).
$$

## Fermionic Matsubara Mode

对于 anti-PBC，可用对应的 Fourier Transformation

$$
\begin{aligned}
\psi(\tau,\vec x)&=\frac{1}{\sqrt V}\sum_{n=-\infty}^{+\infty}\sum_{\vec k}e^{i\omega_n\tau+i\vec k\cdot\vec x}\,\tilde\psi(\omega_n,\vec k),\\
\bar\psi(\tau,\vec x)&=\frac{1}{\sqrt V}\sum_{n=-\infty}^{+\infty}\sum_{\vec k}e^{-i\omega_n\tau-i\vec k\cdot\vec x}\,\tilde{\bar\psi}(\omega_n,\vec k),
\end{aligned}
\qquad\text{anti-PBC on }\tau\text{-axis 体现在 Matsubara}
$$

对应的 short notation：

$$
\psi(X)=\frac{1}{\sqrt V}\sum_Ke^{-iK\cdot X}\psi_K,\qquad \bar\psi(X)=\frac{1}{\sqrt V}\sum_Ke^{iK\cdot X}\bar\psi_K .
$$

$1/\sqrt V$ 使得 $\psi_K,\bar\psi_K$ dimensionless：

$$
[\mathcal L_0]=\mathrm{MeV}^4,\qquad [\bar\psi]=[\psi]=\mathrm{MeV}^{3/2}.
$$

$$
\text{anti-PBC}\ \Rightarrow\ \omega_n=(2n+1)\pi/\beta=(2n+1)\pi T,\quad n\in\mathbb Z\qquad\text{(Fermionic Matsubara Mode)}
$$

## Partition Function of Free Dirac Field

$$
\mathcal Z_0=\int_{\text{anti-PBC}}\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big[\int_X\bar\psi(i\not\partial+\mu\gamma^0-m)\psi\Big].
$$

指数部分：

$$
\begin{aligned}
\int_X\bar\psi(i\not\partial+\mu\gamma^0-m)\psi
&=\frac1V\sum_{K,Q}\bar\psi_K(\not Q+\mu\gamma^0-m)\psi_Q\int_Xe^{i(K-Q)\cdot X}\\
&=\frac1V\sum_{K,Q}\bar\psi_K(\not Q+\mu\gamma^0-m)\psi_Q\,\frac VT\delta^{(4)}_{K,Q}\\
&=-\sum_{K,Q}\bar\psi_KD_{K,Q}\psi_Q ,
\end{aligned}
$$

此处应用 Fermionic Matsubara freq. 的完备归一关系；最后一步写成频率之间的二次型，因为更熟悉 Grassmann integral with quadratic exponent。此处

$$
D_{K,Q}\equiv\frac{S_0^{-1}(K)}{T}\delta^{(4)}_{K,Q},\qquad S_0^{-1}(K)\equiv m-\not K-\mu\gamma^0 ,
$$

$S_0^{-1}(K)$：inverse of thermal propagator of the free Dirac field in freq. space.

从而利用 Grassmann Integral

$$
\mathcal Z_0=\int\prod_Kd\bar\psi_Kd\psi_K\,\exp\Big(-\sum_{K,Q}\bar\psi_KD_{K,Q}\psi_Q\Big)
=\det_{K,4\times4}D=\prod_K\det_{4\times4}\Big[\frac{S_0^{-1}(K)}{T}\Big].
$$

在 Dirac 内禀空间的行列式计算：

$$
\det_{2N\times2N}\begin{pmatrix}A&B\\C&D\end{pmatrix}=\det_{N\times N}(AD-BD^{-1}CD),
$$

从而

$$
\begin{aligned}
\det_{4\times4}\Big(\frac{S_0^{-1}(K)}{T}\Big)&=\det_{4\times4}\Big(\frac{m-\not K-\mu\gamma^0}{T}\Big)\\
&=\det_{4\times4}\begin{pmatrix}\dfrac{m-k_0-\mu}{T}I_2&\dfrac1T\vec k\cdot\vec\sigma\\[2mm]-\dfrac1T\vec k\cdot\vec\sigma&\dfrac{m+k_0+\mu}{T}I_2\end{pmatrix}
\qquad\text{利用 }\gamma_\mu\text{ 的具体表示形式}\\
&=\det_{2\times2}\Big[\frac{m^2-(k_0+\mu)^2}{T^2}I_2+\frac{1}{T^2}(\vec k\cdot\vec\sigma)^2\Big].
\end{aligned}
$$

利用 $(\vec k\cdot\vec\sigma)^2=\vec k^2I_2$ 得

$$
\det_{4\times4}\Big[\frac{S_0^{-1}(K)}{T}\Big]=\Big[\frac{m^2-(k_0+\mu)^2+\vec k^2}{T^2}\Big]^2=\Big(\frac{E_{\vec k}^2-(k_0+\mu)^2}{T^2}\Big)^2,
$$

$$
\mathcal Z_0=\prod_K\Big[\frac{E_{\vec k}^2-(k_0+\mu)^2}{T^2}\Big]^2 .
$$

## $\ln\mathcal Z_0$ 中的 Matsubara sum

先来求 $K$ 与 $-K$ 项的乘积<strong>（整理成 $\pm\mu$ 的 (anti-)particle 形式）</strong>：

$$
\begin{aligned}
&\big[E_{\vec k}^2-(k_0+\mu)^2\big]\big[E_{\vec k}^2-(-k_0+\mu)^2\big]\\
&=\big[E_{\vec k}^2-(k_0+\mu)^2\big]\big[E_{\vec k}^2-(k_0-\mu)^2\big]\\
&=(E_{\vec k}^2-\mu^2-k_0^2)^2-4\mu^2k_0^2\qquad\text{}k_0=i\omega_n\text{}\\
&=(E_{\vec k}^2-\mu^2+\omega_n^2)^2+4\mu^2\omega_n^2\\
&=\omega_n^4+\omega_n^2\big[(E_{\vec k}-\mu)^2+(E_{\vec k}+\mu)^2\big]+(E_{\vec k}-\mu)^2(E_{\vec k}+\mu)^2\\
&=\big[\omega_n^2+(E_{\vec k}-\mu)^2\big]\big[\omega_n^2+(E_{\vec k}+\mu)^2\big].
\end{aligned}
$$

此结果在 $\mu\to-\mu$ 变换下不变。

$$
\begin{aligned}
\mathcal Z_0&=\prod_{(K,-K)}\Big[\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big]^2\Big[\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big]^2
=\prod_K\Big[\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big]\Big[\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big],\\
\ln\mathcal Z_0&=\sum_K\Big\{\ln\Big[\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big]+\ln\Big[\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big]\Big\}.
\end{aligned}
$$

这与 Bosonic field 有类似处，但也有几点不同：

1.  **sign（boson 为“$-$”）；**

2.  **additional factor “2”（boson 为 $\frac12$，而 spin-$\frac12$ 为 $2\times\frac12$）；**

3.  **$K$ 中的 $k_0=i\omega_n=i(2n+1)\pi T$ 取 Fermion Matsubara freq.**

## Matsubara sum （最后可解析化简的部分）

$$
\begin{aligned}
\ln\frac{\omega_n^2+(E_{\vec k}\mp\mu)^2}{T^2}&=\ln\Big[(2n+1)^2\pi^2+\Big(\frac{E_{\vec k}\mp\mu}{T}\Big)^2\Big]\\
&=2\int_1^{(E_{\vec k}\mp\mu)/T}dx\,\frac{x}{(2n+1)^2\pi^2+x^2}+\ln\big[(2n+1)^2\pi^2+1\big],
\end{aligned}
$$

最后一项 $\sum_n$ 后为热力学无关的 divergent term；第一项对应求和

$$
\sum_{n=-\infty}^{+\infty}\frac{1}{(2n+1)^2\pi^2+x^2}.
$$

<strong>Method 1：直接写出求和 $\sum$ 解析表达式。</strong>由

$$
\sum_{n=1}^{\infty}\frac{1}{(2n-1)^2+x^2}=\frac{\pi}{4x}\tanh\frac{\pi x}{2}
$$

得

$$
\sum_{n=-\infty}^{+\infty}\frac{1}{(2n+1)^2\pi^2+x^2}=\frac1x\Big(\frac12-\frac{1}{e^x+1}\Big)\qquad\text{fermionic!}
$$

**Method 2：Residue Theorem**（见讲义）。

从而

$$
\begin{aligned}
\sum_n\ln\frac{\omega_n^2+(E_{\vec k}\mp\mu)^2}{T^2}&=\int_1^{(E_{\vec k}\mp\mu)/T}dx\Big(1-\frac{2}{e^x+1}\Big)+C\\
&=\frac{E_{\vec k}\mp\mu}{T}+2\ln\big(1+e^{-(E_{\vec k}\mp\mu)/T}\big)+C'.
\end{aligned}
$$

从而巨势 $\Omega_0=-T\ln\mathcal Z_0$：

$$
\Omega_0=-2V\int\frac{d^3\vec k}{(2\pi)^3}\Big[E_{\vec k}+T\ln\big(1+e^{-(E_{\vec k}-\mu)/T}\big)+T\ln\big(1+e^{-(E_{\vec k}+\mu)/T}\big)\Big].
$$

对应的 net charge density：

$$
n_0=-\frac1V\frac{\partial\Omega_0}{\partial\mu}\Big|_{T,V}=\underbrace{2}_{\text{{spin degeneracy}}}\int\frac{d^3\vec k}{(2\pi)^3}
\Big[\underbrace{\frac{1}{e^{(E_{\vec k}-\mu)/T}+1}}_{\text{particle with }+\mu\text{}}-\underbrace{\frac{1}{e^{(E_{\vec k}+\mu)/T}+1}}_{\text{anti-particle with }-\mu\text{}}\Big].
$$

当 $T\ll m$，$n_0\ll m^3$ 时，可回到 non-relativistic limit $\mu_{\text{NR}}=\mu-m$。

## 2.6　Vector Field (Spin-1)

- massless spin-1 field $\Rightarrow$ EM field；

- massive spin-1 field $\Rightarrow$ electroweak theory ($W$, $Z$ bosons) & phenomenological models of hadron (vector mesons)。

Lagrangian density （场为 $V^\mu$ 场）：

$$
\mathcal L_0=\underbrace{-\frac14F_{\mu\nu}F^{\mu\nu}}_{\text{有 gauge invariance}}+\underbrace{\frac12m^2V_\mu V^\mu}_{\text{有质量时则无}},
$$

场强张量 $F^{\mu\nu}\equiv\partial^\mu V^\nu-\partial^\nu V^\mu$。利用

$$
\frac{\partial\mathcal L_0}{\partial(\partial_\mu V_\nu)}=-F^{\mu\nu},
$$

从而对应的场的运动方程为 Euler–Lagrange Eqn.

$$
\partial_\mu\frac{\partial\mathcal L_0}{\partial(\partial_\mu V_\nu)}=\frac{\partial\mathcal L_0}{\partial V_\nu}
\ \Rightarrow\ \partial_\mu F^{\mu\nu}+m^2V^\nu=0 .
$$

$m=0$ 时则为电动力学中的 Maxwell 方程组。 进一步利用 $F^{\mu\nu}=\partial^\mu V^\nu-\partial^\nu V^\mu$ 展开，则 EOM 为

$$
\partial_\mu(\partial^\mu V^\nu-\partial^\nu V^\mu)+m^2V^\nu=0\ \Rightarrow\ (\square+m^2)V^\nu-\partial^\nu(\partial_\mu V^\mu)=0 .
$$

## conjugated field

定义 $\dot X\equiv\partial_0X$。

$$
\Pi_\mu\equiv(\Pi_0,\vec\Pi)\equiv\frac{\partial\mathcal L_0}{\partial\dot V^\mu}=-F_{0\mu}=\big(0,\{-\dot V_i+\partial_iV_0\}_{i=1,2,3}\big),
$$

从而得

$$
\Pi_0=0,\qquad \vec\Pi=-\nabla V^0-\dot{\vec V}.
$$

$\Pi_0=0$ 说明 **$V^0$ 不是一个独立自由度**（Gauge d.o.f.） $\Rightarrow$ A massive vector field has 3 d.o.f.，对应 $+1,0,-1$ 3 个 spin/polarization，parameterized as $\vec V$ of 4-vector $V^\mu$。

## $V^\mu$ 场的 $V^0$ 分量

由运动方程 $\partial_\mu F^{\mu\nu}+m^2V^\nu=0$：

$$
\partial_\nu\partial_\mu F^{\mu\nu}+m^2\partial_\nu V^\nu=0,\qquad\text{由 }F^{\mu\nu}=-F^{\nu\mu}\text{ 得 }m^2\partial_\mu V^\mu=0 .
$$

虽然此条件可用于 eliminate $V^0$，但 $\partial_\mu V^\mu=\partial_tV^0+\nabla\cdot\vec V=0$ 仍需对时间积分来求 $V^0$ $\Rightarrow$ non-local expression。

可用 EOM 的 0 分量来解决：

$$
m^2V^0=-\partial_\mu F^{\mu0}=-\partial_iF^{i0}=-\partial_iF_{0i}=-\nabla\cdot\vec\Pi,
$$

从而

$$
V^0=-\frac{1}{m^2}\nabla\cdot\vec\Pi .
$$

在 Hamiltonian formalism 中，$\vec\Pi$ 3 分量 & $\vec V$ 3 分量为独立分量。令 $V^0=-\frac{1}{m^2}\nabla\cdot\vec\Pi$，从而使 $V^0$ 由 $\vec\Pi$ 的 3 个独立分量来确定，从而**得到一个仅由独立场分量描述的 field theory**。

## Hamiltonian Density

类似电动力学，记 $-\frac14F^{\mu\nu}F_{\mu\nu}=\frac12(\vec E^2-\vec B^2)$，where

$$
\vec E=-\nabla V^0-\dot{\vec V}\equiv\vec\Pi,\qquad B^i=-\frac12\varepsilon^{ijk}F^{jk}.
$$

从而（用可用的独立分量表示）

$$
\begin{aligned}
\mathcal H_0&=\big(\Pi_\mu\dot V^\mu-\mathcal L_0\big)\Big|_{\dot{\vec V}=-\vec\Pi-\nabla V^0,\ V^0=-\nabla\cdot\vec\Pi/m^2}\\
&=\big(-\vec\Pi\cdot\dot{\vec V}-\mathcal L_0\big)\Big|_{\dot{\vec V}=-\vec\Pi-\nabla V^0,\ V^0=-\nabla\cdot\vec\Pi/m^2}\\
&=\vec\Pi^2-\frac{1}{m^2}\vec\Pi\cdot\nabla(\nabla\cdot\vec\Pi)-\frac12(\vec\Pi^2-\vec B^2)-\frac{m^2}{2}\Big[\frac{1}{m^4}(\nabla\cdot\vec\Pi)^2-\vec V^2\Big].
\end{aligned}
$$

**将第 2 项重写：**

$$
-\frac{1}{m^2}\vec\Pi\cdot\nabla(\nabla\cdot\vec\Pi)=-\frac{1}{m^2}\underbrace{\nabla\cdot(\vec\Pi\,\nabla\cdot\vec\Pi)}_{\text{surface term}}+\frac{1}{m^2}(\nabla\cdot\vec\Pi)^2 ,
$$

surface term 在积分时为 0，**删去**。从而

$$
\mathcal H_0=\frac12\Big[\vec\Pi^2+\frac{1}{m^2}(\nabla\cdot\vec\Pi)^2+\vec B^2+m^2\vec V^2\Big].
$$

## 虚时 Path Integral

neutral vector field 无 conserved charge，无法引入化学势 $\mu$。 用 Imaginary-Time Path Integral 计算 $\mathcal Z_0=\mathrm{Tr}\,e^{-\beta\hat H_0}$：

$$
\mathcal Z_0=\mathcal R\int_{\text{PBC}}\mathcal D\vec\Pi\,\mathcal D\vec V\,\exp\Big(\int_X\big(-\vec\Pi\cdot\dot{\vec V}-\mathcal H_0\big)\Big).
$$

同样利用 Fourier Transform 计算：

$$
\vec V(X)=\frac{1}{\sqrt{TV}}\sum_Ke^{-iK\cdot X}\vec V_K,\qquad \vec\Pi(X)=\sqrt{\frac TV}\sum_Ke^{-iK\cdot X}\vec\Pi_K .
$$

利用

$$
\vec B^2=\frac14\epsilon^{nij}\epsilon^{nlm}F^{ij}F^{lm}=\frac12F^{ij}F^{ij}=(\partial^iV^j-\partial^jV^i)\partial^iV^j
$$

来计算指数中的积分：

$$
\begin{aligned}
\int_X\big(-\vec\Pi\cdot\dot{\vec V}-\mathcal H_0\big)=\sum_{K,Q}\Big[&-\frac1V\vec\Pi_K\underbrace{(-iq_0)}_{\text{{来自 time 导数}}}\cdot\vec V_Q-\frac{T}{2V}\vec\Pi_K\cdot\vec\Pi_Q
+\frac{T}{2m^2V}\vec\Pi_K\cdot\vec k\vec q\cdot\vec\Pi_Q\\
&-\frac{m^2}{2TV}\vec V_K\cdot\vec V_Q+\frac{1}{2TV}(k^iV_K^j-k^jV_K^i)q^iV_Q^j\Big]\frac VT\delta^{(4)}_{K,-Q}
\end{aligned}
$$

**写得更紧凑：**

$$
=-\frac12\sum_K\Big[\vec\Pi_K\cdot\overleftrightarrow M(\vec k)\cdot\vec\Pi_{-K}+2i\frac{k_0}{T}\vec\Pi_K\cdot\vec V_{-K}+\vec V_K\cdot\overleftrightarrow N^{-1}(\vec k)\cdot\vec V_{-K}\Big],
$$

$$
\overleftrightarrow M(\vec k)\equiv I_3+\frac{\vec k\vec k}{m^2},\qquad \overleftrightarrow N^{-1}(\vec k)\equiv\frac{E_{\vec k}^2}{T^2}I_3-\frac{\vec k\vec k}{T^2}
$$

（这在 $m^2\neq0$ 时可行！即 massive Vector field）

作 $\vec\Pi$ 场 shift 使得便于将 $\vec\Pi$ 场 Gaussian Integral **先积掉**（配平方；得到热力学无关的常数）：

$$
\begin{aligned}
\vec\Pi_K\to\vec\Pi_K'&=\vec\Pi_K-i\frac{k_0}{T}\overleftrightarrow M^{-1}(\vec k)\cdot\vec V_K\\
&=\vec\Pi_K-i\frac{k_0}{T}\vec V_K\cdot\overleftrightarrow M^{-1}(\vec k).
\end{aligned}
$$

从而

$$
\text{指数项}=-\frac12\sum_K\Big\{\vec\Pi_K'\cdot\overleftrightarrow M(\vec k)\cdot\vec\Pi_{-K}'+\vec V_K\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]\cdot\vec V_{-K}\Big\}.
$$

类似地，作积分变量代换，将 $\mathcal D\vec\Pi\,\mathcal D\vec V$ 场变为独立的 Fourier mode 的积分。 并非所有 Fourier mode 均独立，**Vector field 是实的 $\Rightarrow$** 从而 $\vec\Pi_0$，$\vec V_0$ 为实值，且

$$
\mathrm{Re}\,\vec\Pi_K'=\mathrm{Re}\,\vec\Pi_{-K}',\quad \mathrm{Im}\,\vec\Pi_K'=-\mathrm{Im}\,\vec\Pi_{-K}',\qquad
\mathrm{Re}\,\vec V_K'=\mathrm{Re}\,\vec V_{-K}',\quad \mathrm{Im}\,\vec V_K'=-\mathrm{Im}\,\vec V_{-K}',
$$

带“$'$”号代表平移之后的场。

$$
\text{指数项}=-\frac12\sum_K\Big\{\underbrace{\vec\Pi_K'\cdot\overleftrightarrow M(\vec k)\cdot\vec\Pi_{-K}'}+\underbrace{\vec V_K\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]\cdot\vec V_{-K}}\Big\},
$$

均用独立的成分来表述：

$$
\begin{aligned}
\vec\Pi_K'\cdot\overleftrightarrow M(\vec k)\cdot\vec\Pi_{-K}'&=\mathrm{Re}\,\vec\Pi_K'\cdot\overleftrightarrow M\cdot\mathrm{Re}\,\vec\Pi_K'+\mathrm{Im}\,\vec\Pi_K'\cdot\overleftrightarrow M\cdot\mathrm{Im}\,\vec\Pi_K',\\
\vec V_K\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]\cdot\vec V_{-K}
&=\mathrm{Re}\,\vec V_K\cdot\Big[\overleftrightarrow N^{-1}-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}\Big]\cdot\mathrm{Re}\,\vec V_K\\
&\quad+\mathrm{Im}\,\vec V_K\cdot\Big[\overleftrightarrow N^{-1}-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}\Big]\cdot\mathrm{Im}\,\vec V_K .
\end{aligned}
$$

而 Partition Function 为（up to an irrelevant constant）

$$
\begin{aligned}
\mathcal Z_0={}&\int d\vec\Pi_0\,d\vec V_0\,\exp\Big[-\frac12\vec\Pi_0\cdot\overleftrightarrow M(0)\cdot\vec\Pi_0-\frac12\vec V_0\cdot\overleftrightarrow N^{-1}\cdot\vec V_0\Big]\\
&\times\prod_{K>0}\int d\,\mathrm{Re}\,\vec\Pi_K\,\exp\big[-\mathrm{Re}\,\vec\Pi_K\cdot\overleftrightarrow M(\vec k)\cdot\mathrm{Re}\,\vec\Pi_K\big]\\
&\times\prod_{K>0}\int d\,\mathrm{Im}\,\vec\Pi_K\,\exp\big[-\mathrm{Im}\,\vec\Pi_K\cdot\overleftrightarrow M(\vec k)\cdot\mathrm{Im}\,\vec\Pi_K\big]\\
&\times\prod_{K>0}\int d\,\mathrm{Re}\,\vec V_K\,\exp\Big\{-\mathrm{Re}\,\vec V_K\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]\cdot\mathrm{Re}\,\vec V_K\Big\}\\
&\times\prod_{K>0}\int d\,\mathrm{Im}\,\vec V_K\,\exp\Big\{-\mathrm{Im}\,\vec V_K\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]\cdot\mathrm{Im}\,\vec V_K\Big\}.
\end{aligned}
$$

Complete the Gaussian Integral：

$$
\begin{aligned}
\mathcal Z_0&=\Big\{\det_{3\times3}\big[\overleftrightarrow M(0)\cdot\overleftrightarrow N^{-1}(0)\big]\Big\}^{-1/2}
\times\prod_{K>0}\Big\{\det_{3\times3}\Big[\overleftrightarrow M(\vec k)\cdot\Big(\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big)\Big]\Big\}^{-1}\\
&=\prod_K\Big\{\det_{3\times3}\Big[\overleftrightarrow M(\vec k)\cdot\Big(\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big)\Big]\Big\}^{-1/2}
\end{aligned}
$$

**（利用 $K>0$ 与 $K<0$ 部分的积分结果一样，不妨拆成 2 倍。）**

$$
\begin{aligned}
&\overleftrightarrow M(\vec k)\cdot\Big(\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big),\qquad
\overleftrightarrow M(\vec k)\equiv I_3+\frac{\vec k\vec k}{m^2},\quad \overleftrightarrow N^{-1}(\vec k)\equiv\frac{E_{\vec k}^2}{T^2}I_3-\frac{\vec k\vec k}{T^2}\\
&=\Big[\Big(I_3+\frac{\vec k\vec k}{m^2}\Big)\cdot\Big(\frac{E_{\vec k}^2}{T^2}I_3-\frac{\vec k\vec k}{T^2}\Big)\Big]-\frac{k_0^2}{T^2}\underbrace{I_3}_{\text{}\overleftrightarrow M\cdot\overleftrightarrow M^{-1}\text{}}\\
&=\frac{E_{\vec k}^2}{T^2}I_3+\underbrace{\frac{E_{\vec k}^2}{T^2}\frac{\vec k\vec k}{m^2}-\frac{\vec k\vec k}{m^2}\frac{\vec k^2}{T^2}-\frac{\vec k\vec k}{T^2}}_{\text{}=\frac{\vec k\vec k}{m^2T^2}(E_{\vec k}^2-\vec k^2-m^2)=0\text{}}-\frac{k_0^2}{T^2}I_3
=\frac{E_{\vec k}^2-k_0^2}{T^2}I_3 .
\end{aligned}
$$

从而

> **【Massive vector field】**
> 
> $$\mathcal Z_0=\prod_K\Big(\frac{\omega_n^2+E_{\vec k}^2}{T^2}\Big)^{-3/2},\qquad \ln\mathcal Z_0=-\frac32\sum_K\ln\frac{\omega_n^2+E_{\vec k}^2}{T^2},$$
> 
> $$p_0=-\underbrace{3}_{\text{spin degeneracy 3}}\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{E_{\vec k}}{2}+T\ln\big(1-e^{-E_{\vec k}/T}\big)\Big].$$
>

**此处 $\omega_n=2\pi nT$ 为 boson Matsubara freq.；类比 scalar field 结果，可得压力 $p_0$。**

## Remarks

- 此处并非简单引入 spin degeneracy factor 3。此处我们发现对 conjugated field 的积分并非像之前的 scalar field 那样得到 irrelevant constant，而是得到 $\overleftrightarrow M(\vec k)$ 的行列式，**再与 $V$ 场结果相结合，才得到正确结果。**

- 令 $m\to0$，并不得到光子气结果，因为 $m=0$ 时系统有 gauge invariance，应重新小心计算，得 spin degeneracy 2。

- **另一种计算 massive vector field 的方法是考虑** Stueckelberg Lagrangian：

$$
\mathcal L_0=-\frac14F_{\mu\nu}F^{\mu\nu}+\frac12m^2V_\mu V^\mu-\frac\lambda2(\partial_\mu V^\mu)^2,
$$

same form as the gauge-fixing term in electrodynamics，从而 $\Pi_\mu$，$V^\mu$ 四分量有 d.o.f. ，对应结果为

$$
\ln\mathcal Z_0=-\frac32\sum_K\ln\frac{\omega_n^2+E_{\vec k}^2}{T^2}-\frac12\sum_K\ln\frac{\omega_n^2+E_{\vec k,\lambda}^2}{T^2}, \qquad
    E_{\vec k,\lambda}=\sqrt{\vec k^2+m^2/\lambda},
$$

$\lambda\to0$ 时，引入的 boson 质量过重，可忽略其影响。

## EM Field

$$
\mathcal L_0=-\frac14F_{\mu\nu}F^{\mu\nu},\qquad F^{\mu\nu}\equiv\partial^\mu A^\nu-\partial^\nu A^\mu ,
$$

此处 $A$ 即 $m=0$ 时的 $V$，电动力学中更习惯用 $A$。对应的场的 Euler–Lagrange Eqn. 为

$$
\partial_\mu\frac{\partial\mathcal L_0}{\partial(\partial_\mu A_\nu)}=\frac{\partial\mathcal L_0}{\partial A_\nu}\ \Rightarrow\ \partial_\mu F^{\mu\nu}=0\qquad\text{{此即 Maxwell 方程}}
$$

**canonically conjugated field：**

$$
\Pi_\mu\equiv(\Pi_0,-\vec\Pi)\equiv\frac{\partial\mathcal L_0}{\partial\dot A^\mu}=-F_{0\mu}=(0,-\vec E),
$$

从而 $\Pi_0=0$，$\vec\Pi=\vec E$。

$$
\Pi_0=0\ \Rightarrow\ A^0\text{ 不是独立的物理量}\ \Rightarrow\ \vec A\text{ 的一个分量必须也不独立}\ \Rightarrow\ \text{2 indep.\ d.o.f.}
$$

对应电磁场 2 个独立的偏振方向；longitudinal d.o.f. 因为 gauge invariance 而消失。

**Gauge Invariance：**$\mathcal L_0$ 在 local $U(1)$ transformation 下不变：

$$
A^\mu(X)\to A'^\mu(X)=A^\mu(X)+\partial^\mu\Lambda(X),
$$

则可以取 $\Lambda(X)$ s.t. **$A'^3(X)=0$**（**轴规范**（axial gauge））。 **这是可以做到的。Given $A^3(X)$，找 $\partial^3\Lambda(X)=-\partial_3\Lambda(X)=-A^3(X)$：**

$$
\Lambda(t,x,y,z)=\int_{z_0}^zdz'\,A^3(t,x,y,z')+F(t,x,y).
$$

之后假设 $A^\mu(X)$ 已事先满足 Axial Gauge。 Canonical conjugate field：

$$
\Pi_i=-\Pi^i=-E^i=\partial_iA_0-\partial_0A_i=\partial_iA^0+\dot A^i,\qquad i=1,2 .
$$

**从而 Maxwell Eqn. $\partial_\mu F^{\mu\nu}=0$ 可用于消去 $A^0$，$\Pi_3=-E^3$ 在物理上的自由度：**

$$
\nu=0\ \Rightarrow\ \partial_\mu F^{\mu0}=\partial_iF^{i0}=\nabla\cdot\vec E=0\qquad\text{(Gauss's Law)}
$$

$$
\partial_3E^3=-\partial_1E^1-\partial_2E^2=\partial_1\Pi_1+\partial_2\Pi_2 .
$$

从而

$$
\begin{aligned}
E^3(t,x,y,z)&=\int_{z_0}^zdz'\big[\partial_1\Pi_1(t,x,y,z')+\partial_2\Pi_2(t,x,y,z')\big]+C_E(t,x,y)\\
&\equiv E_3[\Pi_1,\Pi_2],
\end{aligned}
$$

从而 $E^3$ 为 $\Pi_1,\Pi_2$ 场定义的泛函。

$$
E^3=\partial^3A^0-\partial^0A^3=-\partial_3A^0-\underbrace{\partial_0A^3}_{\text{Axial Gauge}}=-\partial_3A^0 .
$$

从而可定出 $A^0$ 场：

$$
A^0=-\int_{z_0}^zdz'\,E^3(t,x,y,z')+C_A(t,x,y)=(\text{展开 }E^3)\equiv A^0[\Pi_1,\Pi_2]\qquad\text{也是 }\Pi_1,\Pi_2\text{ 场的泛函}
$$

**上述常数**

$$
C_E(t,x,y)=E^3(t,x,y,z_0),\qquad C_A(t,x,y)=A^0(t,x,y,z_1)\qquad\text{{从而 gauge 完全确定}}
$$

现在考虑此 gauge 下的 Hamiltonian：$\Pi_0=0$，$\dot A^3=0$。从而

$$
\begin{aligned}
\mathcal H_0&=\Pi_\mu\dot A^\mu-\mathcal L_0
=\sum_{i=1,2}\Pi_i\dot A^i-\mathcal L_0\Big|_{\dot A^i=\Pi_i-\partial_iA^0,\ i=1,2}\\
&=-\sum_{i=1,2}\Pi^i(-\Pi^i-\partial_iA^0)-\frac12(\Pi_1^2+\Pi_2^2+E_3^2-\vec B^2)\\
&=\frac12(\Pi_1^2+\Pi_2^2)-\frac12E_3^2+\frac12\vec B^2+\sum_{i=1,2}\Pi^i\partial_iA^0 .
\end{aligned}
$$

$$
\sum_{i=1,2}\Pi^i\partial_iA^0\ \xrightarrow{\text{分部积分并消去 surface term}}\ -A^0\sum_{i=1,2}\partial_i\Pi^i=-A^0\nabla\cdot\vec\Pi+A^0\partial_3E^3=A^0\partial_3E^3
$$

（最后一步利用 Gauss’s Law $\nabla\cdot\vec\Pi=0$）

$$
A^0\partial_3E^3\longrightarrow-E^3\partial_3A^0=E_3^2 .
$$

从而

$$
\begin{aligned}
\mathcal H_0&=\frac12(\Pi_1^2+\Pi_2^2)-\frac12E_3^2+\frac12\vec B^2+\sum_{i=1,2}\Pi^i\partial_iA^0\\
&=\frac12(\Pi_1^2+\Pi_2^2)-\frac12E_3^2+\frac12\vec B^2+E_3^2\\
&=\frac12(\vec E^2+\vec B^2).
\end{aligned}
$$

$$
\begin{aligned}
\mathcal Z_0={}&\mathcal R\int\underbrace{\prod_{i=1,2}\mathcal D\Pi_i\,\mathcal DA^i}_{\text{在 axial gauge 下仅有 }\Pi_1\,\Pi_2\,A^1\,A^2\text{ 有物理自由度}}\\
&\times\exp\Big\{\int_X\Big[\sum_{i=1,2}\Pi_i\dot A^i-\frac12\big(\Pi_1^2+\Pi_2^2+\underbrace{E_3^2[\Pi_1,\Pi_2]}_{\text{表示为 }\Pi_1,\Pi_2\text{ 场的泛函}}+\vec B^2\big)\Big]\Big\}
\end{aligned}
$$

**这又是 shifted Gaussian integrals，可解析计算。** 但此处 $E_3$ 为 $\Pi_1\,\Pi_2$ 场的泛函，无法直接计算，我们引入 additional functional integral of the form

$$
1=\int\mathcal D\Pi_3\,\delta\big[\Pi_3+E^3[\Pi_1,\Pi_2]\big].
$$

从而

$$
\mathcal Z_0=\mathcal R\int\prod_{i=1,2,3}\mathcal D\Pi_i\int\prod_{i=1,2}\mathcal DA^i\,\delta\big[\Pi_3+E^3[\Pi_1,\Pi_2]\big]
\times\exp\Big\{\int_X\Big[\sum_{i=1,2}\Pi_i\dot A^i-\frac12(\vec\Pi^2+\vec B^2)\Big]\Big\}.
$$

但 $E^3[\Pi_1,\Pi_2]$ 的形式仍存在，利用 Gauss’s law $\nabla\cdot\vec\Pi=\nabla\cdot\vec E=0$ 将其转化为 $\nabla\cdot\vec\Pi$ 的 functional delta function：

$$
\delta[\Pi_3+E^3]=\Big|\det\Big[\frac{\delta(\nabla\cdot\vec\Pi(X))}{\delta\Pi_3(Y)}\Big]\Big|\,\delta[\nabla\cdot\vec\Pi],
$$

$$
\det\Big[\frac{\delta(\nabla\cdot\vec\Pi(X))}{\delta\Pi_3(Y)}\Big]=\det\big[-\partial_3\delta^{(4)}(X-Y)\big]\equiv\det M_{XY} .
$$

$M_{XY}\equiv-\partial_3\delta^{(4)}(X-Y)$ 为 QFT 中的 **Faddeev–Popov 行列式**（Faddeev–Popov determinant），它会引入一个与温度 $T$ 相关的贡献。

再引入对 $A^3$ 场的 functional integral

$$
1=\int\mathcal DA^3\,\delta[A^3],
$$

从而

$$
\mathcal Z_0=\mathcal R\int\mathcal D\vec\Pi\,\mathcal D\vec A\,\delta[\nabla\cdot\vec\Pi]\,\delta[A^3]\,\det M_{XY}\,
\exp\Big\{\int_X\Big[-\vec\Pi\cdot\dot{\vec A}-\frac12(\vec\Pi^2+\vec B^2)\Big]\Big\}.
$$

再将 $\delta[\nabla\cdot\vec\Pi]$ 写成 functional integral：

$$
\begin{aligned}
\delta[\nabla\cdot\vec\Pi]&=\mathcal R'\int\mathcal DA^\tau\,\exp\Big(i\int_XA^\tau\nabla\cdot\vec\Pi\Big)\qquad\text{}A^0=iA^\tau\text{}\\
&=\mathcal R''\int\mathcal DA^0\,\exp\Big(\int_XA^0\nabla\cdot\vec\Pi\Big).
\end{aligned}
$$

分部积分（$A^0\nabla\cdot\vec\Pi\to-\vec\Pi\cdot\nabla A^0$）：

$$
\mathcal Z_0=\mathcal R\int\mathcal D\vec\Pi\,\mathcal DA\,\delta[A^3]\,\det M_{XY}\,
\exp\Big[\int_X-\vec\Pi\cdot(\nabla A^0+\dot{\vec A})-\frac12(\vec\Pi^2+\vec B^2)\Big],\qquad\text{}\mathcal DA=\mathcal DA^0\mathcal D\vec A\text{}
$$

作 $\vec\Pi'=\vec\Pi+\nabla A^0+\dot{\vec A}$ 代换，可提取积分中的 Gaussian Integral：

$$
\begin{aligned}
\mathcal Z_0&=\underbrace{\mathcal R\int\mathcal D\vec\Pi'\,\exp\Big(-\frac12\int_X\vec\Pi'^2\Big)}_{\text{吸收为常数}}\times\int\mathcal DA\,\delta[A^3]\,\det M_{XY}\,\exp\Big(\int_X\mathcal L_0\Big)\\
&=\mathcal R'\int\mathcal DA\,\delta[A^3]\,\det M_{XY}\,\exp\Big(\int_X\mathcal L_0\Big),\qquad \mathcal L_0[A]=\frac12(\vec E^2-\vec B^2).
\end{aligned}
$$

下面来计算黑体辐射。在 axial gauge 下，Lagrangian density 为

$$
\begin{aligned}
\mathcal L_0\big|_{A^3=0}&=\frac12\Big[(\nabla A^0+\dot{\vec A})^2-(\partial_2A^3-\partial_3A^2)^2-(\partial_1A^3-\partial_3A^1)^2-(\partial_1A^2-\partial_2A^1)^2\Big]\\
&=\frac12\Big[(\nabla A^0)^2+2(\partial_1A^0)\dot A^1+2(\partial_2A^0)\dot A^2+(\dot A^1)^2+(\dot A^2)^2\\
&\qquad\ -(\partial_3A^2)^2-(\partial_3A^1)^2-(\partial_1A^2-\partial_2A^1)^2\Big]
\end{aligned}
$$

$\to$ 分部积分后可写成

$$
\mathcal L_0\big|_{A^3=0}=-\frac12\begin{pmatrix}A^0&A^1&A^2\end{pmatrix}
\begin{pmatrix}\Delta&\partial_0\partial_1&\partial_0\partial_2\\ \partial_0\partial_1&\partial_0^2-\partial_2^2-\partial_3^2&\partial_1\partial_2\\ \partial_0\partial_2&\partial_1\partial_2&\partial_0^2-\partial_1^2-\partial_3^2\end{pmatrix}
\begin{pmatrix}A^0\\A^1\\A^2\end{pmatrix}.
$$

Fourier Transformation：

$$
A^\mu(X)=\frac{1}{\sqrt{TV}}\sum_Ke^{-iK\cdot X}A^\mu_K,\qquad \mu=\tau,1,2;\qquad \text{$A^0=iA^\tau$，$\partial_0=i\partial_\tau$}
$$

将对 $\mathcal L_0$ 的 spatial integral 用 Fourier mode 表示，得

$$
\begin{aligned}
\int_X\mathcal L_0&=-\frac{1}{2T^2}\sum_K\begin{pmatrix}A^\tau_K&A^1_K&A^2_K\end{pmatrix}
\begin{pmatrix}\vec k^2&\omega_nk_x&\omega_nk_y\\ \omega_nk_x&\omega_n^2+\vec k^2-k_x^2&-k_xk_y\\ \omega_nk_y&-k_xk_y&\omega_n^2+\vec k^2-k_y^2\end{pmatrix}
\begin{pmatrix}A^\tau_{-K}\\A^1_{-K}\\A^2_{-K}\end{pmatrix}\\
&=-\frac12\sum_K\vec A_K^{T}\cdot\frac{\overleftrightarrow B(K)}{T^2}\cdot\vec A_{-K},
\end{aligned}
$$

$$
\overleftrightarrow B(K)\equiv\begin{pmatrix}\vec k^2&\omega_nk_x&\omega_nk_y\\ \omega_nk_x&\omega_n^2+\vec k^2-k_x^2&-k_xk_y\\ \omega_nk_y&-k_xk_y&\omega_n^2+\vec k^2-k_y^2\end{pmatrix},\qquad
\vec A_K=\begin{pmatrix}A^\tau\\A^1\\A^2\end{pmatrix}.
$$

在对所有独立 mode 求和时，zero mode $A_0$ 与 $A_K$ with $\vec k=0$ 应予排除。

Partition Function：

$$
\mathcal Z_0=\det M_{XY}\int\prod_{n,\vec k\neq0}d\,\mathrm{Re}\,\vec A_K\,d\,\mathrm{Im}\,\vec A_K\,\exp\Big(-\frac12\sum_K\vec A_K^{T}\cdot\frac{\overleftrightarrow B(K)}{T^2}\cdot\vec A_{-K}\Big),
$$

作 Gaussian integral 得

$$
\mathcal Z_0=\det M_{XY}\prod_{n,\vec k\neq0}\Big[\det_{3\times3}\frac{\overleftrightarrow B(K)}{T^2}\Big]^{-1/2}.
$$

行列式

$$
T^6\det_{3\times3}\frac{\overleftrightarrow B(K)}{T^2}=(\omega_n^2+\vec k^2)^2k_z^2,
$$

存在 anisotropic term $k_z^2$，它将被 Faddeev–Popov determinant cancel。

Faddeev–Popov determinant 可用 Grassmann field 积分来表达。在 axial gauge 下

$$
\begin{aligned}
\det M_{XY}&=\mathcal R\int\mathcal D\bar\eta\,\mathcal D\eta\,\exp\Big[-\int_{X,Y}\bar\eta(X)M_{XY}\eta(Y)\Big]\\
&=\mathcal R\int\mathcal D\bar\eta\,\mathcal D\eta\,\exp\Big[\int_X\bar\eta(X)\partial_3\eta(X)\Big].
\end{aligned}
$$

$\eta$ 场，spin 0，满足 Bose–Einstein 统计，用带 PBC 的虚时路径积分：

$$
\eta(X)=\frac{1}{\sqrt V}\sum_Ke^{-iK\cdot X}\eta_K,\qquad \bar\eta(X)=\frac{1}{\sqrt V}\sum_Ke^{iK\cdot X}\bar\eta_K .
$$

从而

$$
\int_X\bar\eta(X)\partial_3\eta(X)=\sum_K\bar\eta_K\frac{ik_z}{T}\eta_K ,
$$

$$
\det M_{XY}=\det_{\vec k\neq0}\Big[\frac{-ik_z}{T}\delta_{K,K'}\Big]=\mathcal R\prod_{\vec k\neq0}\frac{k_z}{T}.
$$

从而

$$
\mathcal Z_0=\mathcal R\prod_{n,\vec k\neq0}\frac{k_z}{T}\Big(\frac{(\omega_n^2+\vec k^2)^2k_z^2}{T^6}\Big)^{-1/2}=\mathcal R\prod_{n,\vec k\neq0}\Big(\frac{\omega_n^2+\vec k^2}{T^2}\Big)^{-1},
$$

$$
\ln\mathcal Z_0=-\sum_{n,\vec k\neq0}\ln\frac{\omega_n^2+\vec k^2}{T^2}\qquad\text{{得到没有零模、spin degeneracy 2 的 EM 场 partition function}}
$$

利用之前 Matsubara sum 的结果，在热力学极限下，$\sum$ 变为 $\int$，从而 $\vec k\neq0$ exclusion 条件可 neglect：

$$
p_0=\frac TV\ln\mathcal Z_0=-2\int\frac{d^3\vec k}{(2\pi)^3}\Big[\underbrace{\frac k2}_{\text{vacuum term}}+T\ln\big(1-e^{-k/T}\big)\Big],\qquad k=|\vec k| .
$$

去掉 vacuum term 之后

> **【黑体辐射】**
> 
> $$\begin{aligned} p_0&=-2T\int\frac{d^3\vec k}{(2\pi)^3}\ln\big(1-e^{-k/T}\big)=-2\frac{T^4}{2\pi^2}\int_0^\infty dx\,x^2\ln(1-e^{-x})\\ &=2\frac{T^4}{6\pi^2}\int dx\,\frac{x^3}{e^x-1}=\frac{2\pi^2T^4}{90}. \end{aligned}$$
>

这与 Black Body Radiation 结果符合！

## Arbitrary Gauge

在 axial gauge 中

$$
\mathcal Z_0=\mathcal R'\int\mathcal DA\,\det\big[-\partial_3\delta^{(4)}(X-Y)\big]\,\delta[A^3]\,\exp\Big(\int_X\mathcal L_0\Big).
$$

作 gauge transformation（记 gauge transformed $A$ field 为 $A_\Lambda$）：

$$
A^3(X)\to A^3_\Lambda(X)=A^3(X)+\partial^3\Lambda(X),
$$

从而

$$
\det\big[\partial_3\delta^{(4)}(X-Y)\big]=\det\frac{\delta A^3_\Lambda(X)}{\delta\Lambda(Y)}.
$$

令新的规范条件为 $G[A]=0$（**认为对 $A$ 场线性**）：

$$
\delta[A^3]=\delta\big[G[A]\big]\,\det\frac{\delta G[A_\Lambda(X)]}{\delta A^3_\Lambda(Y)},
$$

而

$$
\det\frac{\delta G[A_\Lambda(X)]}{\delta A^3_\Lambda(Y)}\,\det\frac{\delta A^3_\Lambda(X)}{\delta\Lambda(Y)}=\det\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)} .
$$

从而可以将 $\mathcal Z_0$ 表达式变为与任意规范条件的表达式：

$$
\mathcal Z_0=\mathcal R''\int\mathcal DA\,\det\Big[\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)}\Big]\,\delta\big[G[A]\big]\,\exp\Big(\int_X\mathcal L_0\Big).
$$

理解：$\mathcal Z_0=\int\mathcal DA\,\exp\big(\int_X\mathcal L_0\big)$ 中，各种 gauge 下等价的 $A$ 仅计算一次；这相当于加入

$$
1=\int\mathcal D\Lambda\,\delta\big[G[A_\Lambda]\big]\det\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)},\qquad A^\mu_\Lambda(X)\equiv A^\mu(X)+\partial^\mu\Lambda(X).
$$

从而

$$
\mathcal Z_0=\underbrace{\Big(\mathcal R\int\mathcal D\Lambda\Big)}_{\text{仅给出一个无关的 divergent constant}}
\underbrace{\int\mathcal DA\,\det\Big[\frac{\delta G[A(X)]}{\delta\Lambda(Y)}\Big]\,\delta\big[G[A]\big]\,\exp\Big(\int_X\mathcal L_0[A]\Big)}_{\text{{recover the result for arbitrary gauge}}}.
$$

进一步考察 covariant gauge $G[A]=\partial_\mu A^\mu-f(X)$，从而

$$
\begin{aligned}
G[A_\Lambda(X)]&=\partial_\mu\big(A^\mu(X)+\partial^\mu\Lambda(X)\big)-f(X)\\
&=\partial_\mu A^\mu(X)-f(X)+\partial_\mu\partial^\mu\Lambda(X)\qquad\text{（仅此部分与 }\Lambda\text{ 有关）}
\end{aligned}
$$

从而

$$
\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)}=\partial_\mu\partial^\mu\delta^{(4)}(X-Y)=\square\delta^{(4)}(X-Y).
$$

此时

$$
\mathcal Z_0=\int\mathcal DA^\mu\,\det\big[\square\delta^{(4)}(X-Y)\big]\,\delta\big[\partial_\mu A^\mu-f\big]\,\exp\Big(\int_X\mathcal L_0\Big).
$$

$\mathcal Z_0$ 与 $f(X)$ 的具体形式无关，可添入 $\exp\big(-\frac{1}{2\xi}\int_Xf^2\big)$，从而

> **【Covariant gauge】**
> 
> $$\mathcal Z_0=\int\mathcal DA\,\det\big[\square\delta^{(4)}(X-Y)\big]\,\exp\Big(\int_X\mathcal L_{\text{eff}}\Big),\qquad \mathcal L_{\text{eff}}\equiv\mathcal L_0-\frac{1}{2\xi}f^2\quad\text{(gauge fixing term)}$$
>
> Feynman gauge $\xi=1$；Landau gauge $\xi=0$。
>

由 $\mathcal L_0=-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu$，从而对 $\mathcal L_{\text{eff}}$ 的积分可表示为

$$
\begin{aligned}
\int_X\mathcal L_{\text{eff}}&=\int_X\Big[-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu-\frac{1}{2\xi}(\partial_\mu A^\mu)^2\Big]\\
&=\frac12\int_XA^\mu(X)\Big[\square g_{\mu\nu}-\Big(1-\frac1\xi\Big)\partial_\mu\partial_\nu\Big]A^\nu(X)\qquad\text{（分部积分，neglect surface term）}
\end{aligned}
$$

变为 2 次型，则可变为 Fourier mode 的求和：

$$
A^\mu(X)=\frac{1}{\sqrt{TV}}\sum_Ke^{-iK\cdot X}A^\mu_K ,
$$

$$
\int_X\mathcal L_{\text{eff}}=-\frac12\sum_KA^\mu_K\frac{\Delta^{-1}_{0,\mu\nu}(K)}{T^2}A^\nu_{-K},\qquad
\Delta^{-1}_{0,\mu\nu}(K)=K^2g_{\mu\nu}-\Big(1-\frac1\xi\Big)K_\mu K_\nu .
$$

$\Delta_{0,\mu\nu}(K)$ 给出 $K$-space 中的 thermal propagator：

$$
\Delta_0^{\mu\nu}(K)=\frac{1}{K^2}\Big[g^{\mu\nu}-(1-\xi)\frac{K^\mu K^\nu}{K^2}\Big],,
$$

$$
K^\mu=(k_0,\vec k),\qquad k_0=-i\omega_n,\qquad \omega_n=2n\pi T\ \text{(boson Matsubara mode)}
$$

**从而由上式可求 $\mathcal Z_0$**，结果与 axial gauge 相同，spin-degeneracy $=2$。

## Non-Abelian Gauge Field

EM 场的计算结果可以推广到有限温度 non-Abelian gauge field，e.g. hot gluon gas。

gauge group $SU(N_c)$，$N_c=2,3,\dots$；生成元 $T^a$，$a=1,2,\dots,N_c^2-1$。生成元对易关系：

$$
[T^a,T^b]=if^{abc}T^c,\qquad f^{abc}\text{ 为 group structure constant}.
$$

Lagrangian：

$$
\mathcal L=-\frac14F^{a\mu\nu}F^a_{\mu\nu},
$$

场强张量现在为

$$
F^a_{\mu\nu}\equiv\partial_\mu A^a_\nu-\partial_\nu A^a_\mu+gf^{abc}A^b_\mu A^c_\nu,\qquad g:\ \text{gauge coupling constant}.
$$

引入 covariant derivative：$D^{ac}_\mu\equiv\partial_\mu\delta^{ac}+gf^{abc}A^b_\mu$，从而场强张量

$$
F^a_{\mu\nu}=\partial_\mu A^a_\nu-D^{ac}_\nu A^c_\mu=D^{ac}_\mu A^c_\nu-\partial_\nu A^a_\mu .
$$

无穷小 local gauge transformation $\alpha^a(X)$：

$$
A^a_\mu\to A^a_\mu+gf^{abc}A^b_\mu\alpha^c+\partial_\mu\alpha^a=A^a_\mu+D^{ac}_\mu\alpha^c ,
$$

对应 field strength tensor 的 gauge transformation 为

$$
F^a_{\mu\nu}\to F^a_{\mu\nu}+gf^{abc}F^b_{\mu\nu}\alpha^c ,
$$

但 $\mathcal L$ 不变，故存在 local gauge symmetry。

用 $A^a_\mu$ 表示的 Lagrangian：

$$
\begin{aligned}
\mathcal L={}&-\frac12(\partial_\mu A^a_\nu-\partial_\nu A^a_\mu)\partial^\mu A^{a\nu}\\
&-gf^{abc}A^{a\mu}A^{b\nu}\partial_\mu A^c_\nu\\
&-\frac{g^2}{4}f^{abe}f^{cde}A^{a\mu}A^{b\nu}A^c_\mu A^d_\nu
\end{aligned}
$$

**不同于 Abelian case，在 non-Abelian case 中没有 non-interacting theory。**

Partition Function 导出类似 EM 场，为消除 unphysical d.o.f. 可以插入 identity（考虑在规范变化下等价的场）：

$$
1=\int\mathcal D\alpha\,\delta\big[G[A_\alpha]\big]\det\Big[\frac{\delta G[A_\alpha(X)]}{\delta\alpha(Y)}\Big],
$$

$G[A]=0$ 为 gauge fixing 条件；规范 $\alpha$ 与 Abelian case 中 $\Lambda$ 相同。 Partition Function 为

$$
\mathcal Z=\int\mathcal DA\,\det\Big[\frac{\delta G[A_\alpha]}{\delta\alpha}\Big]\,\delta\big[G[A_\alpha]\big]\,\exp\Big(\int_X\mathcal L\Big).
$$

e.g. covariant gauge

$$
G[A^a_\mu]=\partial^\mu A^a_\mu-f^a(X)\qquad\text{（$f^{abc}$ 与 $f^a$ 不同）}
$$

在 infinitesimal gauge transformation 下

$$
\begin{aligned}
G[A^a_\mu]\to{}&\partial^\mu\big(A^a_\mu+gf^{abc}A^b_\mu\alpha^c+\partial_\mu\alpha^a\big)-f^a\\
={}&\partial^\mu\big(A^a_\mu+D^{ac}_\mu\alpha^c\big)-f^a\equiv G[A_\alpha{}^a_\mu],
\end{aligned}
$$

**此处 $A_\alpha$ 代表用 $\alpha$ 场进行规范变换后的场；仅 $D^{ac}_\mu\alpha^c$ 部分与 $\alpha$ 场有关。** Faddeev–Popov determinant：

$$
\frac{\delta G[A_\alpha{}^a_\mu(X)]}{\delta\alpha^c(Y)}=\partial^\mu D^{ac}_\mu\delta^{(4)}(X-Y)\equiv M^{ac}_{XY} .
$$

类似地引入 Gaussian $\exp\big(-\frac{1}{2\xi}\int_Xf^{a2}\big)$，并对 $f^a$ 路径积分后得

$$
\mathcal Z=\int\mathcal DA\,\det M^{ac}_{XY}\,\exp\Big\{\int_X\Big[\mathcal L-\frac{1}{2\xi}(\partial^\mu A^a_\mu)^2\Big]\Big\}.
$$

再引入 **鬼场**（ghost field） $\bar C_a$，$C_a$：

> **【Non-Abelian gauge field 的有效 Lagrangian】**
> 
> $$\mathcal Z=\int\mathcal DA\,\mathcal D\bar C\,\mathcal DC\,\exp\Big\{\int_X\mathcal L_{\text{eff}}\Big\},$$
> 
> $$\mathcal L_{\text{eff}}=\mathcal L-\frac{1}{2\xi}(\partial^\mu A^a_\mu)^2+(\partial^\mu\bar C_a)(\partial_\mu C_a)+gf^{abc}(\partial_\mu\bar C_a)A^\mu_bC_c .$$
>

与 Abelian case 不同，non-Abelian case 中，ghost field 与 gauge field 发生了耦合（最后一项）。

## 2.7　Schrödinger Field

低能场论，非相对论系统。

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
