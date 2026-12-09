---
title: "😣量子多体note(4)｜横场Ising模型和路径积分Formalism"
date: 2022-04-24T23:57:42+08:00
draft: false
math: true
tags: ["Many-Body Physics", "Green's Function", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

在四月底考砸了两场考试，在emo中迎来了21岁。总体来说，去年一年一直在缓慢下坡，在科研、学业、健身、社交、摸鱼的平衡中举步维艰，希望新的一岁能够找到更robust的平衡点，还有就是希望更加快乐自在一些吧。

<!--more-->

不过过去的一年也得到了不少知友的支持，我会继续努力的*･゜ﾟ･*:.｡..｡.:*･'(*ﾟ▽ﾟ*)'･*:.｡. .｡.:*･゜ﾟ･*

本次笔记参考自Roger Melko的网课：

[PHYS 733 - Quantum Many-Body Physics (W2016) - Roger Melko](https://pirsa.org/C15078)

本次笔记内容包括：

横场Ising模型及其相图，量子d维Ising模型与经典d+1维Ising模型的对应（Classical-Quantum Correspondence），多体相干态，Boson、Fermionic Field以及Spin系统的Path Integral Formalism。

**手写原稿 PDF：**[manybody_04_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_04/manybody_04_handwritten.pdf)

**LaTeX 排版 PDF：**[manybody_04_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_04/manybody_04_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/504382585>

---

## 1　Topic：CM & QI

- **横场 Ising 模型**（Transverse-Field Ising Model, TFIM） $\Rightarrow$ Quantum/Classical Correspondence

- Many Particle Path Integrals

- Quantum Critical Points：Universality

- $\phi^4$ theories

- Ising gauge theories Q.C.

- Numerical Methods in diagonalization (Lattice Models)

**Quantum (Many-Body)** $\to$ interested in Hilbert spaces —— solutions to TISE：$\hat H|\psi\rangle=E|\psi\rangle$。

**CM：**

1.  GS properties；elementary excitation；topological invariants (GS property)。 前两项 $\}$ “gap”：“是否有 gap” matters。

2.  Finite-$T$ Temperature：$\rho=|\psi\rangle\langle \psi|\ \to\ \rho=\sum_i e^{-\beta E_i}|\psi_i\rangle\langle \psi_i|$。

3.  Time-evolution：$|\psi,t\rangle=\mathcal U(t,t_0)|\psi,t_0\rangle$，$\mathcal U(t,t_0)=e^{-i\frac{\hat H}{\hbar}(t-t_0)}$。

4.  Other unitary solutions。

$\Rightarrow$ Full Solution to These Problems $\Rightarrow$ Diagonalizing Hamiltonian （spin-$\tfrac12$：$\sim 16$–$20$ 个）

- **Approximate (iterative) diagonalizations**：Lanczos $\Rightarrow\ \sim40$

- series expansions (high-$T$ expansions)

- (Quantum) Monte-Carlo：$10^6\sim10^8$

  - equilibrium

  - fermion “sign problem” $\leftarrow$ severe restriction

- DMRG — Tensor Network Methods — G. Vidal

**QC (Quantum Computing)**

- Quantum Annealing (D-wave)

- **Analog Quantum Simulator** $N>40$ qubits

- Universal (Gate) QC (powerful / general) $N>1000$s qubits

**“Traditional” analytical techniques for the many-body problem**

- effective models

- low-$E$ effective theories

## 2　横场 Ising 模型

多体基矢中单格点算符的矩阵元：

$$
\langle \{\sigma_i'\}|S_j^a|\{\sigma_i\}\rangle=\Big(\prod_{i\neq j}\langle \sigma_i'|\sigma_i\rangle\Big)\langle \sigma_j'|S_j^a|\sigma_j\rangle.
$$

> **【TFIM Hamiltonian】**
> 
> $$\mathcal H=-\sum_{ij}J_{ij}\,\sigma_i^z\sigma_j^z\;-\;h\sum_i\sigma_i^x ,$$
>
> 第一项为 exchange，第二项为 transverse（横场）。**Restriction：nearest-neighbour**，
> 
> $$\mathcal H=-J\sum_{\langle ij\rangle}\sigma_i^z\sigma_j^z-h\sum_i\sigma_i^x .$$
>

**Note：Symmetry of TFIM Hamiltonian.** **Unitary Operator** $\mathcal U=\prod_{j=1}^N\sigma_j^x$（$\mathcal U^2=1$，$\mathcal U$ Hermitian）：

$$
\mathcal U^\dagger\sigma_j^z\mathcal U=-\sigma_j^z,\qquad \mathcal U^\dagger\sigma_j^y\mathcal U=-\sigma_j^y,\qquad \mathcal U^\dagger\sigma_j^x\mathcal U=\sigma_j^x,\qquad [\mathcal U,\mathcal H]=0 .
$$

$(\mathbb 1,\mathcal U)\to$ permutation group —— $\mathbb Z_2$ symmetry。

Other symmetries are possible：

$$
\begin{array}{lll}
\text{XY-Model }(S=\tfrac12): & H=-\sum_{\langle ij\rangle}\big(S_i^xS_j^x+S_i^yS_j^y\big) & U(1)\ \text{symmetry}\\[2pt]
\text{Heisenberg-Model }(S=\tfrac12): & H=-\sum_{\langle ij\rangle}\vec S_i\cdot\vec S_j & SU(2)\ \text{symmetry}
\end{array}
$$

## 3　Phase Diagram of TFIM

**例 1** ensemble　 (canonical — fixed \# of spin)

$$
P(n)=\frac1Z e^{-E_n/kT},\qquad Z=\sum_n e^{-E_n/kT}=\operatorname{Tr}e^{-\beta H},\qquad \langle O\rangle=\frac1Z\operatorname{Tr}\big(O\,e^{-\beta H}\big).
$$

Draw the phase diagram（坐标 $h/J$–$T/J$）：

![图 1](/posts/many-body-note-4/fig_1.png)

## 3.1　Special case ①：$h=0$

Ising Model in $d$-dimensional hypercubic lattice。$T=0\to$ ground state：

$$
{}|\uparrow\uparrow\cdots\uparrow\rangle\quad\text{or}\quad|\downarrow\downarrow\cdots\downarrow\rangle\qquad\text{Ferromagnetic phase},\qquad
E=E_0=-NdJ\quad(d:\ \text{dimensionality}).
$$

![图 2](/posts/many-body-note-4/fig_2.png)

Excitation $\to$ $\left|\begin{matrix}\uparrow&\uparrow&\uparrow\\ \uparrow&\downarrow&\uparrow\\ \uparrow&\uparrow&\uparrow\end{matrix}\right\rangle$， $E=E_0+2d\cdot 2J$。

**Paradox：GS has 2 possible configuration.** Apply the $\mathbb Z_2$ symmetry：

$$
\begin{aligned}
\langle \sigma_i^z\rangle&=\frac1Z\operatorname{Tr}\big(\sigma^z e^{-\beta H}\big)=\frac1Z\operatorname{Tr}\big(\mathcal U^\dagger\sigma_i^z e^{-\beta H}\mathcal U\big)
=\frac1Z\operatorname{Tr}\big[(\underbrace{\mathcal U^\dagger\sigma_i^z\mathcal U}_{=-\sigma_i^z})(\underbrace{\mathcal U^\dagger e^{-\beta H}\mathcal U}_{=e^{-\beta H}})\big]\\
&=-\langle \sigma_i^z\rangle\quad\Rightarrow\quad\langle \sigma_i^z\rangle=0 .
\end{aligned}
$$

**Thermodynamical limit，modification of $H$（微小扰动）** $\to$ **SSB**（$\mathbb Z_2$ symmetry broken）$\to$ FM Phase。

## 3.2　Turn on the Temperature

**Q：Does FM Phase survive thermal fluctuation?** **Peierls’s argument (1936)**

**$d=1$)** droplets of minority phase in the FM background：

$$
\uparrow\uparrow\uparrow\uparrow\,\big|\,\downarrow\downarrow\downarrow\downarrow\,\big|\,\uparrow\uparrow\uparrow\uparrow\uparrow
\qquad E=E_0+(4J)\quad\text{indep.\ of size of droplet}
$$

**Not the only thing that matters.**

Free Energy：$F=E-TS$ (System choose to minimize $F$)。

**Entropy gain associated with the droplet of size $L$**：one droplet $\to$ how many states $|\{\sigma_i\}\rangle$ does site $i$ have a down-spin?

![图 3](/posts/many-body-note-4/fig_3.png)

> **【$d=1$ 的自由能】**
> 
> $$F=E-TS=4J-T\ln L\ (+E_0)$$
>
> 其中 $4J$ 与 droplet 的 size 无关（1D）。$T\neq0$ 时为了 minimize $F$，larger $L$（size of droplet）is preferred。
>

There will always be a droplet that lowers the free energy

- droplets proliferation

- FM phase destroyed for any $T>0$

- no finite temperature Phase Transition

**$d=2$)**

![图 4](/posts/many-body-note-4/fig_4.png)

Length of Boundary：$L$，energy cost $2JL$。

<strong>Entropy gain：</strong>construct droplets with random walks。Each step 4 choice $\Rightarrow$ $4^L$ diff. random walks。 Another restriction：

1.  After $L$ steps，return to starting point；

2.  No back stepping $\Rightarrow$ 3 direction；

3.  No intersections $\Rightarrow$ 2 choices each step。

$\Downarrow$  **$C^L$ random walks**，$\Delta S=kL\ln C$。

> **【$d=2$：有限温相变】**
> 
> $$F=E-TS=2JL-TL\ln C\ (+E_0)\qquad\Rightarrow\qquad T_c=\frac{2J}{\ln C},\qquad \begin{cases}T< T_c & \text{FM}\\ T>T_c & \text{Normal}\end{cases}$$
>
> 对应有限温度 phase transition。$C\in(2,3)$ 给出 $1.82J< T_c<2.89J$。
>

**2D Ising Model（Onsager）**：$T_c\approx2.269J=\dfrac{2J}{\ln(1+\sqrt2)}$。

Thus for $d\ge2$（无横场情形）：

![图 5](/posts/many-body-note-4/fig_5.png)

## 4　Lec 03. Phase Diagram of TFIM

So far $h=0$。What about $h\neq0$？$[\sigma^z,H]\neq0$。

## 4.1　Small $h/J\ll1$：Perturbation Theory

![图 6](/posts/many-body-note-4/fig_6.png)

$$
H=H_0+H'=-J\sum_{\langle ij\rangle}\sigma_i^z\sigma_j^z-h\sum_i\big(\sigma_i^++\sigma_i^-\big).
$$

Recall：$H_0|\uparrow\uparrow\cdots\uparrow\rangle=E_0|\uparrow\uparrow\cdots\uparrow\rangle$，记 $|\varphi_0\rangle\equiv|\uparrow\uparrow\cdots\uparrow\rangle$，$E_0=-NdJ$。

$$
E=E_0+E_1+E_2+\cdots,\qquad
{}|\psi_0\rangle=|\varphi_0\rangle+\underbrace{|\delta\psi\rangle}_{O(h)}+\underbrace{|\delta^2\psi\rangle}_{O(h^2)}+\cdots
$$

$$
H'|\uparrow\uparrow\cdots\uparrow\rangle=-h\sum_i\big(\sigma_i^++\sigma_i^-\big)|\uparrow\uparrow\cdots\uparrow\rangle
=-h\sum_i|\uparrow\uparrow\cdots\underset{i\text{th}}{\downarrow}\cdots\uparrow\uparrow\rangle.
$$

1 阶**能量**修正：$E_1=\langle \uparrow\cdots\uparrow|H'|\uparrow\cdots\uparrow\rangle=0$。

Check the Broken symmetry：$H_0|\uparrow\cdots\downarrow_i\cdots\uparrow\rangle=(E_0+2d\cdot2J)|\uparrow\cdots\downarrow_i\cdots\uparrow\rangle$。

1 阶**波函数**修正：

$$
{}|\delta\psi\rangle=\frac{H'}{E_0-H_0}|\varphi_0\rangle,\qquad
{}|\psi_0\rangle=|\varphi_0\rangle+|\delta\psi\rangle+\cdots=|\uparrow\cdots\uparrow\rangle+\frac{h}{4dJ}\sum_i|\uparrow\cdots\downarrow_i\cdots\uparrow\rangle.
$$

Order parameter：

$$
\langle \sigma_i^z\rangle=\frac{\langle \psi_0|\sigma_i^z|\psi_0\rangle}{\langle \psi_0|\psi_0\rangle},
$$

$$
\langle \psi_0|\psi_0\rangle=1+\Big(\frac{h}{4dJ}\Big)^2\sum_i\sum_j\langle \cdots\downarrow_i\cdots|\cdots\downarrow_j\cdots\rangle+o(h^2)=1+\Big(\frac{h}{4dJ}\Big)^2N+o(h^2),
$$

$$
\begin{aligned}
\langle \psi_0|\sigma_i^z|\psi_0\rangle&=\langle \varphi_0|\sigma_i^z|\varphi_0\rangle+\underbrace{\langle \varphi_0|\sigma_i^z|\delta\psi\rangle}_{0}+\underbrace{\langle \delta\psi|\sigma_i^z|\varphi_0\rangle}_{0}+\langle \delta\psi|\sigma_i^z|\delta\psi\rangle\\
&\quad+\underbrace{\langle \varphi_0|\sigma_i^z|\delta^2\psi\rangle}_{0}+\underbrace{\langle \delta^2\psi|\sigma_i^z|\varphi_0\rangle}_{0}+o(h^2)\\
&=1+\Big(\frac{h}{4dJ}\Big)^2\sum_j\sum_{j'}\langle\cdots\downarrow_j\cdots|\underbrace{\sigma_i^z|\cdots\downarrow_{j'}\cdots\rangle}_{(1-2\delta_{ij'})|\cdots\downarrow_{j'}\cdots\rangle}
=1+\Big(\frac{h}{4dJ}\Big)^2(N-2).
\end{aligned}
$$

> **【小 $h$：序参量】**
> 
> $$\langle \sigma_i^z\rangle=\frac{1+\big(\frac{h}{4dJ}\big)^2(N-2)+\cdots}{1+\big(\frac{h}{4dJ}\big)^2N+\cdots}=1-2\Big(\frac{h}{4dJ}\Big)^2+\cdots$$
>
> nonzero order，以 $-h^2$ 的形式衰减。
>

![图 7](/posts/many-body-note-4/fig_7.png)

## 4.2　Large $h$ Limit：Perturbative Approach

$$
H=H_0+H'=-h\sum_i\sigma_i^x-J\sum_{\langle ij\rangle}\sigma_i^z\sigma_j^z .
$$

**$J=0$** $\Rightarrow$ $|\psi_0\rangle=|\rightarrow\rightarrow\rightarrow\cdots\rightarrow\rangle=\bigotimes_{i=1}^N\frac{1}{\sqrt2}\big(|\uparrow\rangle_i+|\downarrow\rangle_i\big)$ $\Rightarrow$ $\langle \sigma_i^z\rangle=0$，true to all orders in perturbation theory。

![图 8](/posts/many-body-note-4/fig_8.png)

精确解 impossible，only solved numerically。

## 5　TFIM Classical/Quantum Correspondence

$$
H=-J\sum_{\langle ij\rangle}\sigma_i^z\sigma_j^z-h\sum_i\sigma_i^x\quad\text{(}d\text{ dimensional)}
$$

$\Downarrow$ **Relate to a $d+1$ dimensional classical model (Ising)**。

“Problem” with quantum mechanics is that the partition function is hard to evaluate：

$$
Z=\operatorname{Tr}e^{-\beta H}=\operatorname{Tr}e^{-\beta H_0-\beta H_1}\qquad\text{{(can't write all many-body basis)}}
$$

**Classical/Quantum Correspondence $\Leftrightarrow$ Trotter decomposition.** $\beta=\frac1{k_BT}$，$\epsilon=\frac{\beta}{M}$（$M$：some big integer）。**Fix $\beta$，$M\to\infty\Rightarrow\epsilon\to0$**，以 $\epsilon$ 为 perturbation parameter：

$$
\begin{aligned}
Z&=\operatorname{Tr}\big(e^{-\epsilon H}\big)^{\beta/\epsilon},\\
\epsilon\ll1\ \Rightarrow\ e^{-\epsilon H}&\simeq1-\epsilon H+O(\epsilon^2)=1-\underbrace{\epsilon H_0}_{\text{Ising}}-\underbrace{\epsilon H_1}_{\text{TF}}+O(\epsilon^2)
\simeq e^{-\epsilon H_0+O(\epsilon^2)}\,e^{-\epsilon H_1+O(\epsilon^2)},
\end{aligned}
$$

then $Z=\operatorname{Tr}\big(e^{-\beta H}\big)\simeq\operatorname{Tr}\big(e^{-\epsilon H_0}e^{-\epsilon H_1}\big)^M$（neglect $O(\epsilon^2)$ terms）。

Recall：in $\{\sigma_i^z\}$ basis， $\mathbb 1=\sum_{\{\sigma_i^z=\pm1\}}|\{\sigma_i\}\rangle\langle \{\sigma_i\}|$，$\operatorname{Tr}O=\sum_{\{\sigma_i^z=\pm1\}}\langle \{\sigma_i\}|O|\{\sigma_i\}\rangle$。在 $M$ 个因子之间 insert $\mathbb 1$：

$$
\begin{aligned}
Z&=\sum_{\{\sigma_i\}}\langle \{\sigma_i\}|\underbrace{\big(e^{-\epsilon H_0}e^{-\epsilon H_1}\big)\big(e^{-\epsilon H_0}e^{-\epsilon H_1}\big)\cdots\big(e^{-\epsilon H_0}e^{-\epsilon H_1}\big)}_{M}|\{\sigma_i\}\rangle
\qquad(\sigma_i(\beta)=\sigma_i(0))\\
&=\Big[\prod_\tau\sum_{\{\sigma_i(\tau)\}}\Big]\prod_\tau\langle \{\sigma_i^z(\tau+\epsilon)\}|e^{-\epsilon H_0}e^{-\epsilon H_1}|\{\sigma_i^z(\tau)\}\rangle\qquad\text{(Path Integral)}
\end{aligned}
$$

Now consider the matrix element（注：下式第二行把两个指数因子的次序对调了；在 $O(\epsilon^2)$ 精度内两种次序等价，下文右栏亦写作 $e^{-\epsilon H_1}e^{-\epsilon H_0}$）：

$$
\begin{aligned}
\langle \{\sigma_i^z(\tau+\epsilon)\}|e^{-\epsilon H_0}e^{-\epsilon H_1}|\{\sigma_i^z(\tau)\}\rangle
&=\langle \{\sigma_i'\}|e^{\epsilon h\sum_i\sigma_i^x}\,e^{\epsilon J\sum_{\langle ij\rangle}\sigma_i^z\sigma_j^z}|\{\sigma_i\}\rangle\\
&=\underbrace{\langle \{\sigma_i'\}|e^{\epsilon h\sum_i\sigma_i^x}|\{\sigma_i^z\}\rangle}_{X=\prod_{j=1}^N\langle \{\sigma'\}|e^{\epsilon h\sigma_j^x}|\{\sigma\}\rangle}\;e^{\epsilon J\sum_{\langle ij\rangle}\sigma_i^z\sigma_j^z}.
\end{aligned}
$$

**$e^{\epsilon h\sigma_j^x}=\cosh(\epsilon h\sigma_j^x)+\sinh(\epsilon h\sigma_j^x)$**（$\sigma_j^x=\pm1$）$=\cosh(\epsilon h)+\sigma_j^x\sinh(\epsilon h)$，于是

$$
X=\prod_{j=1}^N\langle \{\sigma_i'\}|\cosh(\epsilon h)\mathbb 1+\sinh(\epsilon h)\sigma_j^x|\{\sigma_i\}\rangle
=\prod_{j=1}^N\langle \sigma_j^{z\prime}|\cosh(\epsilon h)\mathbb 1+\sinh(\epsilon h)\sigma_j^x|\sigma_j^z\rangle,
$$

$$
C_{\sigma'\sigma}=\begin{cases}\cosh(\epsilon h), & \sigma'\sigma=1\ \ (\text{相同 }\sigma_j^z\sigma_j^{z\prime})\\ \sinh(\epsilon h), & \sigma'\sigma=-1\ \ (\text{不同 }\sigma_j^z\sigma_j^{z\prime})\end{cases}
$$

**Write the matrix element in the form** $C_{\sigma'\sigma}=A\,e^{K_2\sigma'\sigma}$ and solve for $K$ & $A$：

$$
\left.\begin{aligned}Ae^{K_2}&=\cosh(\epsilon h)\\ Ae^{-K_2}&=\sinh(\epsilon h)\end{aligned}\right\}
\ \Rightarrow\
\begin{cases}A=\sqrt{\cosh(\epsilon h)\sinh(\epsilon h)}=\sqrt{\tfrac12\sinh(2\epsilon h)}\\[2pt] K_2=\tfrac12\ln\coth(\epsilon h)\end{cases}
$$

Then

$$
\langle \{\sigma_i'\}|e^{-\epsilon H_1}e^{-\epsilon H_0}|\{\sigma_i\}\rangle
=A^N\exp\Big[K_2\sum_{i=1}^N\sigma_i'\sigma_i+K_1\sum_{\langle ij\rangle}\sigma_i\sigma_j\Big],\qquad K_1=\epsilon J,
$$

其中 $K_2$ 项：equal-space，different-time（$\tau+\epsilon$ & $\tau$）；$K_1$ 项：equal-time，different-space（nearest neighbor）。

**Trotter decomposition：**$\epsilon=\beta/M$，$\epsilon M=\beta$；integer $l=0,1,2,\dots,M-1$，$\tau=0,\epsilon,\dots,\beta-\epsilon$（$\tau_l=l\epsilon$）。

$$
\begin{aligned}
Z&=\Big[\prod_{l=0}^{M-1}\sum_{\{\sigma_i(l)\}}\Big]\prod_{l=0}^{M-1}\langle \{\sigma_i((l+1)\epsilon)\}|e^{-\epsilon H_0}e^{-\epsilon H_1}|\{\sigma_i(l\epsilon)\}\rangle\\
&=\prod_{l=0}^{M-1}\sum_{\{\sigma_i(\tau_l)\}}\prod_{l=0}^{M-1}\langle \{\sigma_i(\tau_l+\epsilon)\}|e^{-\epsilon H_0}e^{-\epsilon H_1}|\{\sigma_i(\tau_l)\}\rangle,\\
\langle \{\sigma_i'\}|e^{-\epsilon H_0}e^{-\epsilon H_1}|\{\sigma_i\}\rangle
&=A^N\exp\Big[K_2\sum_i\sigma_i'\sigma_i+K_1\sum_{\langle ij\rangle}\sigma_i\sigma_j\Big]
=A^N\Big(\prod_{i=1}^Ne^{K_2\sigma_i'\sigma_i}\Big)e^{K_1\sum_{\langle ij\rangle}\sigma_i\sigma_j}.
\end{aligned}
$$

> **【$d+1$ 维经典 Ising 模型】**
> 
> $$\begin{aligned} Z=A^{MN}\Big[\prod_{l=0}^{M-1}\sum_{\{\sigma_i(l)\}}\Big]\prod_{l=0}^{M-1} \exp\Big[&K_2\sum_i\underbrace{\sigma_i(\tau_l)\sigma_i(\tau_l+\epsilon)}_{\text{same site, diff.\ }\tau}\\ &+K_1\sum_{\langle ij\rangle}\underbrace{\sigma_i(\tau_l)\sigma_j(\tau_l)}_{\text{same }\tau\text{, diff.\ site}}\Big] \end{aligned}$$
>
> 所有 $\sigma$ 都是 classical c-number。多了 imaginary time 的一维，$K_2$ 看成 $\tau$ 维度上的耦合强度。
>

![图 9](/posts/many-body-note-4/fig_9.png)

Then $Z$ of $d$-dimensional TFIM is a classical Ising model of $d+1$ dimension。

> **【Summary】**
>
> $d$ dimensional TFIM $\longleftrightarrow$ $d+1$ dimensional Classical Ising

- 但有各向异性。

- If the anisotropy does not crucially alter the behavior of the classical Ising Model，both Classical & Quantum models can be understood by the same theory. $\Rightarrow$ PHY 70s

- One can **always** reformulate the quantum statistical mechanics of a $d$-dimensional model as some classical statistical mechanics problem in $d+1$ dimension **(Quantum Monte Carlo)**。

## 6　Coherent States

**相干态**（coherent states）：required for the path integral representation of 2nd-quantized operators $(a^\dagger,a)$。 Choose a set of suitable eigenstates that will absorb as much as possible the accumulated phase：

$$
{}|\psi\rangle=\sum_{n_1,n_2,\dots}C_{n_1n_2\cdots}|n_1n_2\cdots\rangle,\qquad |n_1n_2\cdots\rangle=\frac{(a_1^\dagger)^{n_1}\cdots}{\sqrt{n_1!}\cdots}|0\rangle .
$$

> **【Coherent state】**
>
> $|\varphi\rangle$ is called a coherent state iff $a_i|\varphi\rangle=\varphi_i|\varphi\rangle$。

## 6.1　Bosons first

$\varphi=\{\varphi_i\}$ are the set of complex numbers，$|\varphi\rangle\equiv e^{\sum_i\varphi_ia_i^\dagger}|0\rangle$。

Some Properties：$\langle \varphi|a_i^\dagger=\langle \varphi|\varphi_i^*$，$\langle \varphi|=\langle 0| e^{\sum_i\varphi_i^*a_i}$。

How does $a_i^\dagger$ affect $|\varphi\rangle$? $a_i^\dagger|\varphi\rangle=a_i^\dagger e^{\sum_j\varphi_ja_j^\dagger}|0\rangle=\frac{\partial}{\partial\varphi_i}e^{\sum_j\varphi_ja_j^\dagger}|0\rangle=\frac{\partial}{\partial\varphi_i}|\varphi\rangle$。 Similarly $\langle \varphi|a_i=\frac{\partial}{\partial\varphi_i^*}\langle \varphi|$。

Overlap of 2 states? $\langle \varphi|\varphi'\rangle=\langle \{\varphi_i\}|\{\varphi_i'\}\rangle$。Work with one label：

$$
{}|\varphi_i\rangle=e^{\varphi_ia_i^\dagger}|0\rangle=\sum_{n_i}\frac{\varphi_i^{n_i}}{n_i!}(a_i^\dagger)^{n_i}|0\rangle=\sum_{n_i}\frac{\varphi_i^{n_i}}{\sqrt{n_i!}}\cdot\frac{(a_i^\dagger)^{n_i}}{\sqrt{n_i!}}|0\rangle=\sum_{n_i}\frac{\varphi_i^{n_i}}{\sqrt{n_i!}}|n_i\rangle,
$$

$$
\Rightarrow\ \langle \varphi_i|\varphi_j\rangle=\sum_{n_i}\sum_{n_j}\frac{(\varphi_i^*)^{n_i}}{\sqrt{n_i!}}\langle n_i|\frac{(\varphi_j)^{n_j}}{\sqrt{n_j!}}|n_j\rangle=\sum_n\frac{(\varphi_i^*\varphi_j)^n}{n!}=e^{\varphi_i^*\varphi_j},
$$

$$
\Rightarrow\ \text{generalize to }\{\varphi_i\},\{\varphi_j\}:\ \langle \varphi|\varphi'\rangle=e^{\sum_i\varphi_i^*\varphi_i'} .
$$

Finally，the coherent states form an **overcomplete set** of states in Fock space：

> **【Boson completeness】**
> 
> $$\int\prod_i\frac{d\varphi_i^*d\varphi_i}{2\pi i}\,e^{-\sum_i\varphi_i^*\varphi_i}|\varphi\rangle\langle \varphi|=\mathbb 1_{\text{Fock}}=\mathbb 1 .$$
>

测度： $\dfrac{d\varphi_i^*d\varphi_i}{2\pi i}=\dfrac{d(\mathrm{Re}\,\varphi_i)\,d(\mathrm{Im}\,\varphi_i)}{\pi}$。

**例 1** A general state $|\psi\rangle$　 $\displaystyle|\psi\rangle=\int\prod_i\frac{d\varphi_i^*d\varphi_i}{2\pi i}e^{-\sum_i\varphi_i^*\varphi_i}\,\underbrace{\psi(\varphi^*)}_{\langle \varphi|\psi\rangle}|\varphi\rangle$。

## 6.2　Fermionic Coherent State

$a_i|\eta\rangle=\eta_i|\eta\rangle$：

$$
\begin{aligned}
&a_\alpha a_\beta|\eta\rangle=a_\alpha\eta_\beta|\eta\rangle=(\pm)\eta_\beta\eta_\alpha|\eta\rangle;\\
&\text{anti-commutator }\{a_i,a_j\}=0\ \Rightarrow\ a_\alpha a_\beta|\eta\rangle=-a_\beta a_\alpha|\eta\rangle=(\mp)\eta_\alpha\eta_\beta|\eta\rangle.
\end{aligned}
$$

In order to define coherent state $\to$ eigenstates to be anti-commute： **Grassmann number** $\to$ new algebra $\mathcal A$，specified by generators $\eta_\alpha$（$\alpha=1,2,\dots$ some index）： $c_0+c_1\eta_1+\cdots\in\mathcal A$。

- Associativity of product：$(\eta_i\eta_j)\eta_k=\eta_i(\eta_j\eta_k)$。

- We need an algebra with conjugate operators；we need $n=2p$ (generators) to define the conjugation：

$$
(\eta_\alpha)^*\equiv\eta_\alpha^*,\quad(\eta_\alpha^*)^*=\eta_\alpha\quad\overset{\text{same}}{\Longleftrightarrow}\quad\overline{(\eta_\alpha)}=\bar\eta_\alpha,\quad\overline{(\bar\eta_\alpha)}=\eta_\alpha;\qquad (c\eta_\alpha)^*=c^*\eta_\alpha^* .
$$

- Restrict this to 2 generators：$\eta,\eta^*$ or $\eta,\bar\eta$，基 $(1,\eta,\eta^*,\eta\eta^*)$。Then

$$
A=c_0+c_1\eta+c_2\eta^*+c_3\eta^*\eta\in\mathcal A,
$$

$$
\text{{or written as} }A=c_0+c_1\eta+c_2\bar\eta+c_3\bar\eta\eta\in\mathcal A\quad(\bar\eta=\eta^*).
$$

Define $\left\{\begin{array}{l}\text{the function of Grassmann numbers}\\ \text{the elements of a calculus}\end{array}\right.$

## 6.3　Calculus of Grassmann number

**Differentiation：** $\dfrac{\partial\eta}{\partial\eta}=1$，$\dfrac{\partial1}{\partial\eta}=0$，$\dfrac{\partial\eta_i}{\partial\eta_j}=\delta_{ij}$； consistent with the anti-commutator：$\dfrac{\partial}{\partial\eta}(\bar\eta\eta)=-\dfrac{\partial}{\partial\eta}(\eta\bar\eta)=-\bar\eta$。 Then

$$
\frac{\partial A}{\partial\eta}=c_1\frac{\partial\eta}{\partial\eta}+c_3\frac{\partial}{\partial\eta}(\bar\eta\eta)=c_1-c_3\bar\eta,\qquad
\frac{\partial A}{\partial\bar\eta}=c_2+c_3\eta,
$$

$$
\frac{\partial}{\partial\bar\eta}\frac{\partial}{\partial\eta}A=-c_3,\qquad \frac{\partial}{\partial\eta}\frac{\partial}{\partial\bar\eta}A=c_3
\qquad\Rightarrow\qquad\text{{从而} }\Big\{\frac{\partial}{\partial\eta},\frac{\partial}{\partial\bar\eta}\Big\}=0 .
$$

**Integration：**

$$
\int d\eta\,\eta=1,\quad\int d\bar\eta\,\bar\eta=1\quad\&\quad\int d\eta\,1=0,\quad\int d\bar\eta\,1=0;
$$

$$
f(\eta)=f_0+f_1\eta\ \Rightarrow\ \int d\eta\,f(\eta)=f_1,\quad \frac{\partial}{\partial\eta}f(\eta)=f_1 .
$$

integration $=$ differentiation。Then

$$
\int d\eta\,A=c_1-c_3\bar\eta,\qquad \int d\bar\eta\,A=c_2+c_3\eta,\qquad \int d\bar\eta\int d\eta\,A=-\int d\eta\int d\bar\eta\,A=-c_3 .
$$

## 6.4　The fermion coherent state

$a_i|\eta\rangle=\eta_i|\eta\rangle$。Change the algebra for 2nd Quantization：$\{\eta_i,a_i\}=0$。

$$
\begin{aligned}
a_ie^{-\eta_ia_i^\dagger}|0\rangle&=a_i\big(1-\eta_ia_i^\dagger+\cdots\big)|0\rangle\\
&=\big(a_i-a_i\eta_ia_i^\dagger\big)|0\rangle=\eta_ia_ia_i^\dagger|0\rangle=\eta_i\big(1-a_i^\dagger a_i\big)|0\rangle\\
&=\eta_i|0\rangle=\eta_i\big(1-\eta_ia_i^\dagger\big)|0\rangle=\eta_ie^{-\eta_ia_i^\dagger}|0\rangle\qquad(\eta^2=0).
\end{aligned}
$$

> **【Fermionic coherent state】**
> 
> $$|\eta\rangle=e^{-\sum_i\eta_ia_i^\dagger}|0\rangle,\qquad \langle \eta|=\langle 0|e^{-\sum_ia_i\bar\eta_i}=\langle 0|e^{\sum_i\bar\eta_ia_i}.$$
>

The Grassmann Gaussian integral is different：

$$
\int d\bar\eta\,d\eta\,e^{-\bar\eta\eta}=\int d\bar\eta\,d\eta\,(1-\bar\eta\eta)=1 .
$$

So the **completeness relation** does not have a $\pi$ in the denominator：

> **【Completeness（boson / fermion 统一写法）】**
>
> $\psi=\varphi$（boson）或 $\eta$（fermion）：
> 
> $$\int d(\bar\psi,\psi)\,e^{-\sum_i\bar\psi_i\psi_i}|\psi\rangle\langle \psi|=\mathbb 1_F,\qquad d(\bar\psi,\psi)=\prod_i\frac{d\bar\psi_id\psi_i}{\pi^{(1+\rho)/2}},\qquad \begin{cases}\rho=-1 & \text{fermion}\\ \rho=1 & \text{boson}\end{cases}$$
>

Overlap for fermionic coherent states：

$$
\langle \eta|\eta'\rangle=\prod_i\langle 0|(1-a_i\bar\eta_i)(1-\eta_i'a_i^\dagger)|0\rangle=\prod_i\big[\langle 0|0\rangle+\langle 0|a_i\bar\eta_i\eta_i'a_i^\dagger|0\rangle\big]
$$

$$
=\prod_i\big[1+\langle 0|\bar\eta_i\eta_i'a_ia_i^\dagger|0\rangle\big]=\prod_i(1+\bar\eta_i\eta_i')=e^{\sum_i\bar\eta_i\eta_i'} .
$$

## 7　Coherent state path integral

> **【Basic properties of coherent states（$\psi$：boson $\varphi$ or fermion $\eta$）】**
> 
> $$\begin{aligned} &\text{Definition：}\ |\psi\rangle=e^{\rho\sum_i\psi_ia_i^\dagger}|0\rangle,\\ &a_i|\psi\rangle=\psi_i|\psi\rangle,\qquad \langle \psi|a_i=\frac{\partial}{\partial\bar\psi_i}\langle \psi|,\qquad a_i^\dagger|\psi\rangle=\rho\frac{\partial}{\partial\psi_i}|\psi\rangle,\qquad \langle \psi|a_i^\dagger=\langle \psi|\bar\psi_i,\\ &\text{Overlap：}\ \langle \psi|\psi'\rangle=\exp\Big(\sum_i\bar\psi_i\psi_i'\Big),\qquad\text{completeness（见上）}. \end{aligned}$$
>

注意 $\langle \psi|a_i$ 是对 $\bar\psi_i$ 求导。Goal：start with Hamiltonian in 2nd quantized form，e.g. $H_0=\sum_k\frac{\hbar^2k^2}{2m}a_k^\dagger a_k$， $H_{\text{int}}=\sum_{ij}h_{ij}a_i^\dagger a_j+\sum_{ijkl}V_{ijkl}a_i^\dagger a_j^\dagger a_ka_l$。

<strong></strong>Partition Functions<strong></strong>：$Z=\operatorname{Tr}e^{-\beta(\hat H-\mu\hat N)}=\sum_{\{n\}}\langle n|e^{-\beta(\hat H-\mu\hat N)}|n\rangle$。

$$
\begin{aligned}
&\text{Bosons：}\ \langle n|\psi\rangle\langle \psi|n\rangle=\langle \psi|n\rangle\langle n|\psi\rangle;\\
&\text{Fermions：}\ \langle n|\psi\rangle\langle \psi|n\rangle=\langle -\psi|n\rangle\langle n|\psi\rangle\quad\Big(\langle -\psi|=\langle 0|e^{-\sum_i\bar\psi_ia_i}\Big)
\end{aligned}
$$

$$
\Rightarrow\quad \langle n|\psi\rangle\langle \psi|n\rangle=\langle \rho\psi|n\rangle\langle n|\psi\rangle.
$$

插入 $\mathbb 1_F$：

$$
\begin{aligned}
Z&=\sum_n\langle n|e^{-\beta(\hat H-\mu\hat N)}|n\rangle\\
&=\int d(\bar\psi,\psi)\,e^{-\sum_i\bar\psi_i\psi_i}\sum_n\langle n|\psi\rangle\langle \psi|e^{-\beta(H-\mu N)}|n\rangle\\
&=\int d(\bar\psi,\psi)\,e^{-\sum_i\bar\psi_i\psi_i}\sum_n\langle \rho\psi|e^{-\beta(H-\mu N)}|n\rangle\langle n|\psi\rangle\\
&=\int d(\bar\psi,\psi)\,e^{-\sum_i\bar\psi_i\psi_i}\langle \rho\psi|e^{-\beta\tilde H}|\psi\rangle,\qquad\tilde H\equiv H-\mu N .
\end{aligned}
$$

$\operatorname{Tr}e^{-\beta\tilde H}=\operatorname{Tr}\big(e^{-\Delta\tau\tilde H}e^{-\Delta\tau\tilde H}e^{-\Delta\tau\tilde H}\cdots e^{-\Delta\tau\tilde H}\big)$，在每两个因子之间插入 $\mathbb 1$：

$$
Z=\prod_\tau\int d\big(\bar\psi(\tau),\psi(\tau)\big)\,e^{-\sum_\tau\sum_i\bar\psi_i(\tau)\psi_i(\tau)}\times
$$

$$
\langle \psi(\beta)|e^{-\Delta\tau\tilde H}|\psi(\beta-\Delta\tau)\rangle\cdots\langle \psi(\Delta\tau)|e^{-\Delta\tau\tilde H}|\psi(0)\rangle,
\qquad \psi(\beta)=\rho\psi(0),
$$

$\rho=1$：Bosonic Field，PBC；$\rho=-1$：Fermionic Field，APBC。

$\Delta\tau\to0$：

$$
\langle \psi'|e^{-\Delta\tau\tilde H}|\psi\rangle=\langle \psi'|(1-\Delta\tau\hat{\tilde H})|\psi\rangle
=e^{-\Delta\tau\tilde H(\bar\psi',\psi)}\langle \psi'|\psi\rangle
$$

$$
=e^{-\Delta\tau\tilde H(\bar\psi',\psi)}e^{\bar\psi'\psi}
\qquad\text{（}\tilde H\text{ 包含各格点的和）}
$$

从而配分函数可写为

$$
\begin{aligned}
Z=\int\limits_{\psi(\beta)=\rho\psi(0)}\mathcal D[\bar\psi,\psi]\;&e^{-\sum_\tau\sum_i\bar\psi_i(\tau)\psi_i(\tau)}\\
\times\,&e^{\sum_\tau\left\{\left[\sum_i\bar\psi_i(\tau)\psi_i(\tau-\Delta\tau)\right]-\Delta\tau\tilde H(\bar\psi(\tau),\psi(\tau-\Delta\tau))\right\}},
\end{aligned}
$$

$$
\prod_\tau\int d\big(\bar\psi(\tau),\psi(\tau)\big)=\int\limits_{\psi(\beta)=\rho\psi(0)}\mathcal D(\bar\psi,\psi),
$$

$\psi(\beta)=\rho\psi(0)$：Boundary Condition。

$$
\begin{aligned}
Z=\int\limits_{\psi(\beta)=\rho\psi(0)}\mathcal D[\bar\psi,\psi]&\exp\Big[-\sum_\tau\sum_i\Big(\bar\psi_i(\tau)\big[\psi_i(\tau)-\psi_i(\tau-\Delta\tau)\big]\Big)\Big]\\
&\times\exp\Big[-\sum_\tau\Delta\tau\,\hat H\big(\bar\psi(\tau),\psi(\tau-\Delta\tau)\big)\Big].
\end{aligned}
$$

$\Delta\tau\to0$：$\sum_\tau\Delta\tau\to\int_0^\beta d\tau$， $\bar\psi_i(\tau)\frac{\psi_i(\tau)-\psi_i(\tau-\Delta\tau)}{\Delta\tau}\to\bar\psi_i(\tau)\frac{\partial}{\partial\tau}\psi_i(\tau)$，$\sum_i\bar\psi_i\psi_i\to\bar\psi\psi$。

> **【Coherent-state path integral】**
> 
> $$Z=\int\limits_{\psi(\beta)=\rho\psi(0)}\mathcal D[\bar\psi,\psi]\,\exp\Big[-\int_0^\beta d\tau\,\big(\bar\psi\partial_\tau\psi+\tilde H(\bar\psi,\psi)\big)\Big] =\int\mathcal D[\bar\psi,\psi]\,e^{-S[\bar\psi,\psi]} .$$
>
> **Boson：PBC；Fermion：APBC** $\Rightarrow$ FT： $\psi(\tau)=\frac1{\sqrt\beta}\sum_{\omega_n}\psi_ne^{-i\omega_n\tau}$，$\bar\psi(\tau)=\frac1{\sqrt\beta}\sum_{\omega_n}\bar\psi_ne^{i\omega_n\tau}$ $\Rightarrow$ Matsubara Mode：
> 
> $$\text{Bosons：}\ \omega_n=\frac{2n\pi}{\beta}\ \ (e^{i\omega_n\beta}=1),\qquad \text{Fermions：}\ \omega_n=\frac{(2n+1)\pi}{\beta}\ \ (e^{i\omega_n\beta}=-1).$$
>

**Q：What are these Path Integral good for?**

- set up perturbation theory：$S=S_0+S_I$ = non-interacting + interacting；e.g. $\phi^4$ theories。

- calculate correlation functions $\langle O_i(t)O_j(t')\rangle$，$\langle \cdots\rangle=\frac1Z\operatorname{Tr}\big(\cdots e^{-\beta(H-\mu N)}\big)$ $\Rightarrow$ physical response function。

**Relation between response-functions & correlation function：**

- e.g. Spin coupled to a magnetic field：$\langle \vec\sigma(x_1,t_1)\vec\sigma(x_2,t_2)\rangle\xrightarrow{\text{F.T.}}\chi(\vec p,\omega)$。

- e.g. Transport coeff.：**Dissipation of Transport $\to$ specified by matrix element of the thermodynamics fluctuation of an operator** —— Fluctuation–Dissipation Theorem。

- e.g. Scattering Expr.（e.g. inelastic scattering）：**structure factor，spectral density function** $A(\vec q,\omega)$。

## 7.1　Path Integral 内蕴 time-ordering

Start from the single-particle path integral：

$$
U(x',t';x,t)=\int\mathcal Dp(t'')\,\mathcal Dx(t'')\,e^{\frac i\hbar\int_t^{t'}[p(t'')\dot x(t'')-\mathcal H(p(t''),x(t''))]dt''}.
$$

**考虑 2 个 Operators** $\hat O(x,t_1)$，$\hat O(x,t_2)$（acts on $t_1/t_2$），$t_1\ge t_2$：

$$
\begin{aligned}
&\langle x'|T_t\,\hat O(x,t_1)\hat O(x,t_2)\,e^{-\frac i\hbar\int_t^{t'}Hdt''}|x\rangle\\
&\overset{\text{time order}}{=}\langle x'|e^{-\frac i\hbar\int_{t_1}^{t'}Hdt}\,\hat O(x,t_1)\,e^{-\frac i\hbar\int_{t_2}^{t_1}Hdt}\,\hat O(x,t_2)\,e^{-\frac i\hbar\int_t^{t_2}Hdt}|x\rangle\\
&=\lim\int\prod_{k=1}^{N-1}dx_k\,\langle x'|e^{-\frac{i\epsilon}{\hbar}H}\cdots|x_m\rangle\langle x_m|\hat O(x,t_1)e^{-\frac{i\epsilon}{\hbar}H}|x_{m-1}\rangle\langle x_{m-1}|\cdots\\
&\qquad\cdots|x_n\rangle\langle x_n|\hat O(x,t_2)e^{-\frac{i\epsilon}{\hbar}H}|x_{n-1}\rangle\langle x_{n-1}|\cdots|x\rangle\\
&=\int\mathcal D[p(t'')]\,\mathcal D[x(t'')]\;\underbrace{O(x(t_1))\,O(x(t_2))}_{\text{c-numbers}}\;e^{\frac i\hbar\int_t^{t'}dt\,(p\dot x-H)} .
\end{aligned}
$$

It’s implicit in the construction of the functional integral that each operator acts on $\int dx(t)|x(t)\rangle\langle x(t)|$ introduced at the corresponding time $\Rightarrow$ time-ordered product $\Rightarrow$ physical response functions should be evaluated in terms of them。

## 7.2　$\hat O$ 为 field operator 时：Thermal GF

$$
\mathcal G(\vec r,\vec r';\tau,\tau')=-\langle T_\tau\psi(\vec r,\tau)\psi^\dagger(\vec r',\tau')\rangle=
\begin{cases}-\langle \psi(\vec r,\tau)\psi^\dagger(\vec r',\tau')\rangle, & \tau>\tau'\\ -\langle \psi^\dagger(\vec r',\tau')\psi(\vec r,\tau)\rangle, & \tau<\tau'\end{cases}
$$

用 P.I. 写出：

$$
\mathcal G=-\frac1Z\int\mathcal D\bar\psi\,\mathcal D\psi\;T_\tau\,\psi(\vec r,\tau)\bar\psi(\vec r',\tau')\,e^{-S(\bar\psi,\psi)} .
$$

Non-interacting Boson：$\tilde H(\bar\psi,\psi)=(E-\mu)\bar\psi(\vec r,\tau)\psi(\vec r,\tau)$。**Fourier conjugate form**（$\omega_n$：Matsubara Freq.）： $\psi(\tau)=\frac1{\sqrt\beta}\sum_{\omega_n}\psi_ne^{-i\omega_n\tau}$，$\bar\psi(\tau)=\frac1{\sqrt\beta}\sum_{\omega_n}\bar\psi_ne^{i\omega_n\tau}$。

**F.T. the action**：

$$
S[\bar\psi,\psi]=\int_0^\beta d\tau\big[\bar\psi\partial_\tau\psi+\tilde H_0(\bar\psi,\psi)\big],\qquad
S=\sum_{\omega_n}\bar\psi_n\big[-i\omega_n+(E-\mu)\big]\psi_n ,
$$

$$
\mathcal G(\tau',\tau)=-\frac1\beta\sum_{\omega_{n'}}\sum_{\omega_n}\frac1Z\underbrace{\int\mathcal D[\{\bar\psi_n\},\{\psi_n\}]\,\psi_n\bar\psi_{n'}\,e^{-S[\{\bar\psi_n\},\{\psi_n\}]}}_{\text{{Gaussian Integral}}}\,e^{+i\omega_{n'}\tau'}e^{-i\omega_n\tau}.
$$

> **【Wick’s Theorem（Gaussian integral）】**
> 
> $$\langle x_{i_1}x_{i_2}\rangle=\frac{\int\prod_idx_i\,x_{i_1}x_{i_2}\,e^{-\frac12x^TAx}}{\int\prod_idx_i\,e^{-\frac12x^TAx}}=(A^{-1})_{i_1i_2}$$
>

得（only $\omega_n=\omega_{n'}$ contributes）：

$$
\mathcal G(\tau',\tau)=\frac1\beta\sum_{\omega_n}\big(i\omega_n-(E-\mu)\big)^{-1}e^{-i\omega_n(\tau-\tau')} .
$$

## 8　Spin Coherent State & Spin Path Integral

Define any arbitrary rotations in spin space，**using Euler angles $\chi,\theta,\phi$**： $\hat R_j(\alpha)=e^{-i\hat S_j\alpha}$，arbitrary rotation

$$
\hat R(\chi,\theta,\phi)=e^{-i\phi\hat S_z}e^{-i\theta\hat S_y}e^{-i\chi\hat S_z}.
$$

$(i\neq j)$：$e^{-i\phi\hat S_i}\hat S_je^{i\phi\hat S_i}=S_j\cos\phi+\epsilon_{ijk}S_k\sin\phi$ （$e^{\hat X}\hat Ye^{-\hat X}=\hat Y+[\hat X,\hat Y]+\frac1{2!}[\hat X,[\hat X,\hat Y]]+\cdots$）

$$
\Rightarrow\ \hat R(\chi,\theta,\phi)\hat S_z\hat R^\dagger(\chi,\theta,\phi)=\vec S\cdot\vec\Omega\qquad(\vec\Omega:\ \text{unit vector of final rotated spin}).
$$

$$
\begin{aligned}
\hat R\hat S_z\hat R^\dagger&=e^{-i\phi S_z}e^{-i\theta S_y}e^{-i\chi S_z}S_ze^{i\chi S_z}e^{i\theta S_y}e^{i\phi S_z}
=e^{-i\phi S_z}e^{-i\theta S_y}S_ze^{i\theta S_y}e^{i\phi S_z}\\
&=e^{-i\phi S_z}\big[S_z\cos\theta+S_x\sin\theta\big]e^{i\phi S_z}
=S_z\cos\theta+S_x\sin\theta\cos\phi+S_y\sin\theta\sin\phi=\vec S\cdot\vec\Omega,\\
\vec\Omega&=(\sin\theta\cos\phi,\ \sin\theta\sin\phi,\ \cos\theta).
\end{aligned}
$$

> **【Spin coherent state】**
> 
> $$|g\rangle=|g(\chi,\theta,\phi)\rangle=\hat R(\chi,\theta,\phi)|S,+S\rangle=\hat R|S,\uparrow\rangle,$$
>
> then $(\vec S\cdot\vec\Omega)|g\rangle=\hat R\hat S_z\hat R^\dagger|g\rangle=\hat R\hat S_z\hat R^\dagger(\hat R|\uparrow\rangle)=S\hat R|\uparrow\rangle=S|g\rangle$。
>

与之前的 coherent state 不同（**不再给出不同的连续本征值**）。 **$|g\rangle$ is the state with the maximum spin projection in the $\vec\Omega$ axis.** (Now imagine $\vec\Omega(\tau)$ as the continuous path in the PI)

Note：$\chi$ does not enter $\vec\Omega$ $\Rightarrow$ **overall phase / gauge factor**：

$$
\langle g(\chi',\theta',\phi')|g(\chi,\theta,\phi)\rangle=e^{-i(\chi-\chi')S}\langle S,+S|e^{i\theta'S_y}e^{i(\phi'-\phi)S_z}e^{-i\theta S_y}|S,+S\rangle.
$$

But at least for $g=g'$ we got $\langle g'|g\rangle=1$. We need the completeness relation：

> **【Spin completeness】**
> 
> $$\frac{2S+1}{4\pi}\int_0^\pi\sin\theta\,d\theta\int_0^{2\pi}d\phi\,|g(\chi,\theta,\phi)\rangle\langle g(\chi,\theta,\phi)| =\frac{2S+1}{4\pi}\int d\Omega\,|g\rangle\langle g|=\mathbb 1 .$$
>
> “Haar” measure of $SU(2)$ Lie group。
>

## 8.1　Path Integral

$$
Z=\operatorname{Tr}e^{-\beta H}=\operatorname{Tr}\,e^{-\Delta\tau H}\,\overset{\mathbb 1}{\uparrow}\,e^{-\Delta\tau H}\,\overset{\mathbb 1}{\uparrow}\cdots\overset{\mathbb 1}{\uparrow}\,e^{-\Delta\tau H},
$$

**then we need matrix element of** $\langle g(\tau+\Delta\tau)|e^{-\Delta\tau H}|g(\tau)\rangle$。 e.g. sample Hamiltonian $H=\vec B\cdot\vec S$ or $H=\vec S_i\cdot\vec S_j$：

$$
\begin{aligned}
\langle g(\tau+\Delta\tau)|e^{-\Delta\tau H}|g(\tau)\rangle&\simeq\langle g(\tau+\Delta\tau)|1-\Delta\tau H|g(\tau)\rangle
=\langle g(\tau+\Delta\tau)|g(\tau)\rangle-\Delta\tau\langle g(\tau+\Delta\tau)|H|g(\tau)\rangle\\
&=\big(1-\langle g(\tau)|g(\tau)\rangle\big)+\langle g(\tau+\Delta\tau)|g(\tau)\rangle-\Delta\tau\langle g(\tau+\Delta\tau)|H|g(\tau)\rangle\\
&\simeq\exp\big[\langle g(\tau+\Delta\tau)|g(\tau)\rangle-\langle g(\tau)|g(\tau)\rangle-\Delta\tau\langle g(\tau+\Delta\tau)|H|g(\tau)\rangle\big],
\end{aligned}
$$

$$
Z=\int\mathcal D(g)\exp\Big[-\Delta\tau\sum_\tau\Big(-\frac{\langle g(\tau+\Delta\tau)|g(\tau)\rangle-\langle g(\tau)|g(\tau)\rangle}{\Delta\tau}+\langle g(\tau+\Delta\tau)|H|g(\tau)\rangle\Big)\Big].
$$

取 $\Delta\tau\to0$：

> **【Spin path integral】**
> 
> $$Z\ \xrightarrow{\Delta\tau\to0}\ \int\mathcal D(g)\,\exp\Big[-\int_0^\beta d\tau\,\big(-\langle \partial_\tau g|g\rangle+\langle g|H|g\rangle\big)\Big],$$
>
> $\mathcal D(g)$：无限个 Haar Measure。
>

Look at the two parts separately。

**1) $\langle g|\hat H|g\rangle$**，e.g. $\hat H=\vec B\cdot\vec S$ or $\vec S\cdot\vec S$。$\langle g|\vec S|g\rangle=\,?$

$$
\langle g|S_z|g\rangle=S\cos\theta,\qquad \langle g|S_x|g\rangle=S\cos\phi\sin\theta,\qquad \langle g|S_y|g\rangle=S\sin\phi\sin\theta
\ \Rightarrow\ \langle g|\vec S|g\rangle=S\vec\Omega.
$$

$\langle g|\hat H|g\rangle=S\vec B\cdot\vec\Omega$；令 $\vec B=B\vec e_z$，$\langle g|H|g\rangle=SB\cos\theta$ **classical**——$d+1$ D path just tracks this $\theta$。

**例 1** Heisenberg Hamiltonian　 $H=J\sum_{\langle ij\rangle}\vec S_i\cdot\vec S_j$： $\langle g|H|g\rangle=JS^2\sum_{\langle ij\rangle}\vec\Omega_i\cdot\vec\Omega_j$ **Classical**。

$\Rightarrow$ Without the $\langle \partial_\tau g|g\rangle$ term，$Z$ is a $d+1$ dimensional classical partition function。

**2) $\langle \partial_\tau g|g\rangle$：“topological” piece.** 写 $|g\rangle=e^{-iS\chi}|\tilde g\rangle$，$|\tilde g\rangle=e^{-i\phi S_z}e^{-i\theta S_y}|S,+S\rangle$：

$$
\begin{aligned}
S_{\text{topo}}[\theta,\phi]&=-\int_0^\beta d\tau\,\langle \partial_\tau g|g\rangle
=-\int_0^\beta d\tau\,\big\langle\partial_\tau\big(e^{-iS\chi}\tilde g\big)\big|e^{-iS\chi}\tilde g\big\rangle\\
&=\int d\tau\Big(-\langle \partial_\tau\tilde g|\tilde g\rangle-iS\frac{\partial\chi}{\partial\tau}\langle \tilde g|\tilde g\rangle\Big).
\end{aligned}
$$

The path is periodic $\Rightarrow\int_0^\beta d\tau\big(\frac{\partial\chi}{\partial\tau}\big)=0$ $\Rightarrow$ the P.I. doesn’t depend on $\chi$ $\Rightarrow$ path lying on a 2-sphere。

$$
S_{\text{topo}}[\theta,\phi]=-\int_0^\beta d\tau\,\langle \partial_\tau\tilde g|\tilde g\rangle,
$$

$$
\begin{aligned}
\langle \partial_\tau\tilde g|&=\Big(\frac{\partial}{\partial\tau}e^{-i\phi S_z}e^{-i\theta S_y}|S,+S\rangle\Big)^\dagger\\
&=\Big(\Big(-i\frac{\partial\phi}{\partial\tau}S_ze^{-i\phi S_z}e^{-i\theta S_y}-i\frac{\partial\theta}{\partial\tau}e^{-i\phi S_z}S_ye^{-i\theta S_y}\Big)|S,+S\rangle\Big)^\dagger .
\end{aligned}
$$

$$
\begin{aligned}
\langle \partial_\tau\tilde g|\tilde g\rangle&=\langle S,+S|\Big(i\frac{\partial\phi}{\partial\tau}e^{i\theta S_y}e^{i\phi S_z}S_z+i\frac{\partial\theta}{\partial\tau}e^{i\theta S_y}S_ye^{i\phi S_z}\Big)\cdot\big(e^{-i\phi S_z}e^{-i\theta S_y}\big)|S,+S\rangle\\
&=\langle S,+S|\,i\frac{\partial\phi}{\partial\tau}e^{i\theta S_y}S_ze^{-i\theta S_y}+i\frac{\partial\theta}{\partial\tau}S_y|S,+S\rangle\\
&=\langle S,+S|\,i\frac{\partial\phi}{\partial\tau}\big(S_z\cos\theta-S_x\sin\theta\big)+i\frac{\partial\theta}{\partial\tau}S_y|S,+S\rangle
=iS\cos\theta\frac{\partial\phi}{\partial\tau}.
\end{aligned}
$$

（$S_x$、$S_y$ 两项在 $|S,+S\rangle$ 中期望值为零，原稿划去。）因此

$$
S_{\text{topo}}[\phi,\theta]=-\int_0^\beta d\tau\,\langle \partial_\tau\tilde g|\tilde g\rangle=-iS\int_0^\beta d\tau\cos\theta\frac{d\phi}{d\tau}
=-iS\int_{\phi_0}^{\phi_0}\cos\theta(\phi)\,d\phi ,
$$

only depends on the trajectory of $\vec\Omega(\tau)$。

![图 10](/posts/many-body-note-4/fig_10.png)

$$
d\omega=\int_0^\theta\sin\theta\,d\theta\,d\phi=(1-\cos\theta)\,d\phi=(1-\cos\theta)\frac{d\phi}{d\tau}d\tau,
$$

$$
\omega=\int_0^\beta(1-\cos\theta)\frac{d\phi}{d\tau}d\tau=-\int_0^\beta\cos\theta\frac{d\phi}{d\tau}d\tau\qquad\Big(\text{}\textstyle\int_{\phi_0}^{\phi_0}d\phi=0\text{}\Big).
$$

> **【Berry phase = 立体角】**
>
> 从而 Berry phase 为 area（trajectory）：$S_{\text{topo}}=iS\omega$，$\omega$ 为**立体角**（solid angle）。

**$\omega$ 可取 N pole / S pole** $\Rightarrow$ $S(4\pi)=2\pi\mathbb Z$ $\Rightarrow$ $S=\frac12\mathbb Z$ Spin Quantization。

Alternatively，rewrite the action：$S_{\text{topo}}=iS\int_0^\beta d\tau\,(1-\cos\theta)\dot\phi$。$(\vec\Omega,\hat\theta,\hat\phi)$：球坐标单位矢量， $\dot{\vec\Omega}=\dot\theta\,\hat\theta+\dot\phi\sin\theta\,\hat\phi$。

> **【Monopole 形式】**
> 
> $$S_{\text{topo}}=iS\int_0^\beta d\tau\,\dot{\vec\Omega}\cdot\vec A,\qquad \vec A=\frac{1-\cos\theta}{\sin\theta}\,\hat\phi\quad(\text{vector potential})$$
>
> action of a “charge” $S$ moving under the influence of a vector potential； $\vec B=\nabla\times\vec A=\vec\Omega$ $\Rightarrow$ 磁单极子：the particle feels the field of a magnetic monopole，$\nabla\cdot\vec B=4\pi\rho_m$。
>

$\vec A$ is singular along the $-\hat z$ axis **(Dirac String)**。

**This is just the simplest example of a special contribution to the spin action from non-trivial topology in the P.I.** $\to$ Physics of FM v.s. AFM。 上述给出最简单的 topological term in Action $S$；还有更复杂的 topological term：

$\theta$-term，Wess–Zumino–Witten term，Chern–Simons term；IQHE，FQHE，Weyl Semimetals。

All affected by the Global Geometry of the P.I.，not Local Structure.

## 8.2　Classical EOM

P.I. 包含 classical action functional of its Hamiltonian / Lagrangian $\to$ **极值路径** $\delta S=S[g+\delta g]-S[g]=0$。

$$
Z=\int\mathcal Dg\,e^{-\int_0^\beta d\tau(-\langle \partial_\tau g|g\rangle+\langle g|\hat H|g\rangle)}=\int\mathcal Dg\,e^{-[S_{\text{topo}}(\theta,\phi)+S_B(\theta,\phi)]};
$$

$$
\text{if } H=\vec B\cdot\vec S\ \Rightarrow\ S_B=S\int_0^\beta d\tau\,\vec B\cdot\vec\Omega.
$$

**Think back to the single particle P.I.**：$S=\int dt\,\mathcal L(\vec r(t),\dot{\vec r}(t);\vec p(t))$。 By analogy for the spin coherent state P.I.：**Lagrangian**

$$
\mathcal L=\mathcal L_{\text{topo}}+\mathcal L_B=iS(1-\cos\theta)\dot\phi+S\vec B\cdot\vec\Omega.
$$

**In $\mathcal L_B$，vary the unit vector to get $\frac{\delta\mathcal L_B}{\delta\theta}$，$\frac{\delta\mathcal L_B}{\delta\phi}$**：

$$
\vec\Omega=(\sin\theta\cos\phi,\sin\theta\sin\phi,\cos\theta),\qquad
\frac{\delta\vec\Omega}{\delta\theta}=(\cos\theta\cos\phi,\cos\theta\sin\phi,-\sin\theta)=\hat\theta,\qquad
\frac{\delta\vec\Omega}{\delta\phi}=\sin\theta\,\hat\phi .
$$

$$
\Rightarrow\ \frac{\delta\mathcal L_{\text{topo}}}{\delta\theta}=iS\sin\theta\,\dot\phi,\qquad
\frac{\delta\mathcal L_{\text{topo}}}{\delta\phi}=\frac{\delta\mathcal L_{\text{topo}}}{\delta\theta}\frac{\delta\theta}{\delta\tau}\frac{\delta\tau}{\delta\phi}=iS\sin\theta\,\dot\theta\,\frac{\dot\phi}{\dot\phi}=iS\sin\theta\,\dot\theta .
$$

2 eqn. from the variation of the action：

$$
\begin{aligned}
&\frac{\delta[S_B+S_{\text{topo}}]}{\delta\theta}=iS\dot\phi\sin\theta+S\hat\theta\cdot\vec B=0,\\
&\frac{\delta[S_B+S_{\text{topo}}]}{\delta\phi}=iS\dot\theta\sin\theta+\sin\theta\,S\hat\phi\cdot\vec B=0\ \Rightarrow\ iS\dot\theta+S\hat\phi\cdot\vec B=0 .
\end{aligned}
$$

![图 11](/posts/many-body-note-4/fig_11.png)

$\dot{\vec\Omega}\cdot\hat\theta=\dot\theta,\qquad \dot{\vec\Omega}\cdot\hat\phi=\sin\theta\,\dot\phi$

$$
\Rightarrow\begin{cases}iS\dot{\vec\Omega}\cdot\hat\phi+S\hat\theta\cdot\vec B=0\\ iS\dot{\vec\Omega}\cdot\hat\theta+S\hat\phi\cdot\vec B=0\end{cases}
\qquad \vec\Omega=\hat\theta\times\hat\phi,\quad \hat\phi=\vec\Omega\times\hat\theta,\quad -\hat\theta=\hat\phi\times\vec\Omega
$$

$$
\Rightarrow\begin{cases}iS\dot{\vec\Omega}\cdot\hat\phi-S\underbrace{(\hat\phi\times\vec\Omega)\cdot\vec B}_{(\vec\Omega\times\vec B)\cdot\hat\phi}=0\\[2pt]
iS\dot{\vec\Omega}\cdot\hat\theta-S\underbrace{(\hat\theta\times\vec\Omega)\cdot\vec B}_{(\vec\Omega\times\vec B)\cdot\hat\theta}=0\end{cases}
\qquad\Rightarrow\qquad \dot{\vec\Omega}=\vec\Omega\times\vec B .
$$

Compare to classical EOM：**$\dfrac{\partial}{\partial t}\vec S=\vec S\times\vec B$**，$\langle \vec S\rangle=S\vec\Omega$。

## 8.3　Towards the many-body coherent state path integral

For many-body spin-coherent state P.I.，typically involves interactions，e.g. “Heisenberg” Model：

$$
\hat H=\frac12\sum_{ij}J_{ij}\,\hat{\vec S}_i\cdot\hat{\vec S}_j .
$$

## 参考文献

1. Roger Melko. PHYS 733 – Quantum Many-Body Physics (Winter 2016). Lecture recordings, Perimeter Institute, PIRSA C15078.
