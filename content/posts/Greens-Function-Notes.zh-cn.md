---
title: "🤓关于格林函数の一二事"
date: 2021-10-12T17:07:59+08:00
draft: false
math: true
tags: ["Green's Function", "Many-Body Physics", "Renormalization", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Green Function = Propagator

+ 格林函数的物理含义就是传播子！

一个量子态 $|\psi(t)\rangle$ 本身可以由一组正交归一的完备基底线性叠加来表示。例能量本征态基底如 $\{|E_n\rangle\}_{n}$，或者坐标基底（表象）$\{|r\rangle\}$。

<!--more-->

含时格林函数描述的是从 $t$ 到 $t'$ 时刻，基底 $|r\rangle$ 传播到基底 $|r'\rangle$ 的概率幅。所以我们可以把含时格林函数写成：

$$
G(r',t';r,t) = \langle r',t'|r,t\rangle = \langle r'|e^{-iH(t'-t)}|r\rangle
$$

因为很显然

$$
\langle r'|\psi(t')\rangle = \psi(r',t') = \langle r'|e^{-iH(t'-t)}|\psi(t)\rangle = \int d^3r\,\langle r'|e^{-iH(t'-t)}|r\rangle\langle r|\psi(t)\rangle
$$

这只是在 bra(c)ket 里插入一个 $\hat{\mathbf{1}}$ 而已。

+ 也可以用能量本征态展开呀～

插入 $\hat{\mathbf{1}} = \sum_n |n\rangle\langle n|$ 不就可以有：

$$
G(r,t;r',t') = \langle r|e^{-iH(t-t')}|r'\rangle = \sum_n\langle r|e^{-iH(t-t')}|n\rangle\langle n|r'\rangle = \sum_n e^{-iE_n(t-t')}\langle r|n\rangle\langle n|r'\rangle
$$

## Frequency Domain，来愉快的 Fourier 变换吧～

+ Fourier Transformation

发现 GF（Green Function）只和 $t-t'$ 有关，那就 Fourier 吧～

$$
G(r,r';E) = \frac{1}{2\pi}\int G(r,r';t-t')\,e^{iE(t-t')}\,d(t-t')
$$

用能量本征态作为基底展开：

$$
G(r,r';E) = \sum_n \langle r|n\rangle\langle n|r'\rangle\,\delta(E-E_n)
$$

+ Retarded？Advanced？

翻开物理 学 家 用数学公式：

$$
\begin{aligned}
2\pi\delta(E-E_n) &= \int_{-\infty}^{+\infty} dt\, e^{i(E-E_n)t} = \lim_{\eta\to 0^+}\int_{-\infty}^{+\infty} dt\, e^{i(E-E_n)t}e^{-\eta|t|} \\
&= \lim_{\eta\to 0^+}\int_{0}^{+\infty} dt\, e^{i(E-E_n+i\eta)t} + \lim_{\eta\to 0^+}\int_{-\infty}^{0} dt\, e^{i(E-E_n-i\eta)t} \\
&= \lim_{\eta\to 0^+}\int_{-\infty}^{+\infty} dt\,\theta(t)\, e^{i(E-E_n+i\eta)t} + \lim_{\eta\to 0^+}\int_{-\infty}^{+\infty} dt\,\theta(-t)\, e^{i(E-E_n-i\eta)t} \\
&= \lim_{\eta\to 0^+}\frac{i}{E-E_n+i\eta} - \lim_{\eta\to 0^+}\frac{i}{E-E_n-i\eta}
\end{aligned}
$$

可以看出分成了两部分，一个是 $t>0$，一个是 $t<0$，分别对应了 GF 这个传播子在时间轴上的传播方向，来分类：

+ $\frac{i}{E-E_n+i\eta}$ 沿着 $t$ 轴正向传播，符合**先有因，后有果，你的报应就是我**的 causality，那就叫 Retarded GF 吧～

+ $\frac{i}{E-E_n-i\eta}$ 那就叫 Advanced GF 好了～

在二次量子化中还可以写成：

$$
G(r,t;r',t') = \langle \mathcal{T}[\hat{\psi}(r,t)\hat{\psi}^\dagger(r',t')]\rangle = \theta(t-t')\langle\hat{\psi}(r,t)\hat{\psi}^\dagger(r',t')\rangle + \theta(t'-t)\langle\hat{\psi}^\dagger(r',t')\hat{\psi}(r,t)\rangle
$$

反正 $\mathcal{T}$ 会把 $t$，$t'$ 更大的放在左边，最后作用于态。

---

## Handwriting Notes

啃了一篇 GF 的综述，里面还包括了一些 Renormalization 求格点模型的方法，传一传～

看的是 Odashima M M, Prado B G, Vernek E. 的 *Pedagogical introduction to equilibrium Green's functions*。之前的《一二事》也是对这篇的整理，希望看官们多多滋瓷 & 指教：）

**手写原稿 PDF：**[greens_function_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/greens_function/greens_function_handwritten.pdf)

**LaTeX 排版 PDF：**[greens_function_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/greens_function/greens_function_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/420673005>

---

## 1　Quantum GF

TDSE：

$$
i\hbar\frac{\partial}{\partial t}\Psi(\vec r,t)=H\Psi(\vec r,t)
$$

$$
\Downarrow
$$

$$
\Big[i\hbar\frac{\partial}{\partial t}+\frac{\hbar^2}{2m}\nabla^2\Big]\Psi=V\Psi
$$

treat as inhomogeneous term, but RHS depends on $\Psi$; thus a recursion solution is needed $\;\to\;$ **Lippmann–Schwinger 方程**（Lippmann–Schwinger Eqn.）。

free solution：$H_0|\phi\rangle=E|\phi\rangle$；perturbed solution：$(H_0+V)|\psi\rangle=E|\psi\rangle$，

$$
{}|\psi\rangle=|\phi\rangle+\frac{1}{E-H_0}V|\psi\rangle,\qquad \frac{1}{E-H_0}:\ \text{inverse of }(E-H_0)\text{, GF}.
$$

to avoid singularity problem：

$$
{}|\psi^\pm\rangle=|\phi\rangle+\frac{1}{E-H_0\pm i\varepsilon}V|\psi^\pm\rangle.
$$

We can insert a complete set of free particle states $|\phi_\beta\rangle$’s：

$$
{}|\psi^\pm\rangle=|\phi\rangle+\int d\beta\,\frac{|\phi_\beta\rangle}{E-E_\beta\pm i\varepsilon}\langle \phi_\beta|V|\psi^\pm\rangle,
$$

>
> $$|\psi_\alpha^\pm\rangle=|\phi_\alpha\rangle+\int d\beta\,\frac{T^\pm_{\beta\alpha}|\phi_\beta\rangle}{E_\alpha-E_\beta\pm i\varepsilon},\qquad T^\pm_{\beta\alpha}\equiv\langle \phi_\beta|V|\psi_\alpha^\pm\rangle.$$
>

Here, similarly, we introduce the inverse of $(i\hbar\partial_t-\hat H_0)$：

$$
\Big(i\hbar\frac{\partial}{\partial t}+\frac{\hbar^2}{2m}\nabla^2\Big)G(\vec r,t;\vec r',t')=\delta^{(3)}(\vec r-\vec r')\,\delta(t-t'),
$$

then

$$
\Psi(\vec r,t)=\int G(\vec r,t;\vec r',t')\,V(\vec r',t')\Psi(\vec r',t')\,d^3r'.
$$

GF is also known as **传播子**（propagator）.

#### Basic theory of GF

$$
Df(x)=g(x),\qquad DG(x,x')=\delta(x-x')\ \Rightarrow\ f(x)=\int G(x,x')g(x')\,dx'.
$$

#### More insight of GF’s propagating property：

time-evolution operator：$U(t,t')=e^{-\frac i\hbar H(t-t')}$，

$$
\begin{aligned} |\Psi(t)\rangle&=U(t,t')|\Psi(t')\rangle,\\ \Psi(\vec r,t)=\langle\vec r|\Psi(t)\rangle&=\langle \vec r|e^{-\frac i\hbar H(t-t')}|\Psi(t')\rangle\\ \text{(insert identity)}\quad&=\int\langle \vec r|e^{-\frac i\hbar H(t-t')}|\vec r'\rangle\langle\vec r'|\Psi(t')\rangle\,d\vec r' \equiv\int G(\vec r,t;\vec r',t')\,\Psi(\vec r',t')\,d^3r', \end{aligned}
$$

$$
G(\vec r,t;\vec r',t')=\langle \vec r|e^{-\frac i\hbar H(t-t')}|\vec r'\rangle=\langle\vec r,t|\vec r',t'\rangle,\qquad |\vec r,t\rangle\equiv e^{\frac i\hbar Ht}|\vec r\rangle.
$$

Using a complete set (eigenstates of $H$), we insert again a completeness equation $\sum_n|n\rangle\langle n|=1$：

$$
G(\vec r,t;\vec r',t')=\sum_n\langle \vec r|e^{-\frac i\hbar H(t-t')}|n\rangle\langle n|\vec r'\rangle =\sum_n\langle\vec r|n\rangle\langle n|\vec r'\rangle\,e^{-\frac i\hbar E_n(t-t')} =\sum_n\varphi_n(\vec r)\varphi_n^*(\vec r')\,e^{-\frac i\hbar E_n(t-t')}.
$$

FT $\to$ frequency domain$\dfrac1{2\pi}\displaystyle\int e^{ip(x-a)}dp=\delta(x-a)$：

$$
\begin{aligned} G(\vec r,\vec r';E)&=\frac1{2\pi\hbar}\int G(\vec r,\vec r';t-t')\,e^{i\frac E\hbar(t-t')}\,d(t-t')\\ &=\frac1{2\pi\hbar}\int\sum_n\varphi_n(\vec r)\varphi_n^*(\vec r')\,e^{\frac i\hbar(E-E_n)(t-t')}\,d(t-t')\\ &=\sum_n\varphi_n(\vec r)\varphi_n^*(\vec r')\,\delta(E-E_n). \end{aligned}
$$

为保证因果性，$t'< t$，从而 $e^{i\frac E\hbar(t-t')}\to e^{i\frac E\hbar\theta(t-t')(t-t')}$。

$$
\begin{aligned} G(r,t;r',t')&=G(r,r',t-t')=\sum_n\varphi_n(\vec r)\varphi_n^*(\vec r')\,e^{-iE_n(t-t')},\\ G(r,r';E)&=\int_{-\infty}^{+\infty}dt\,G(r,r',t)\,e^{iEt} =\sum_n\varphi_n(\vec r)\varphi_n^*(\vec r')\underbrace{\int_{-\infty}^{+\infty}dt\,e^{i(E-E_n)t}}_{2\pi\delta(E-E_n)}. \end{aligned}
$$

$$
\begin{aligned} &\lim_{\eta\to0^+}\int_{-\infty}^{+\infty}dt\,e^{i(E-E_n)t}e^{-\eta|t|} =\lim_{\eta\to0^+}\Big(\int_{-\infty}^0\cdots+\int_0^{+\infty}\cdots\Big)\\ &=\frac1{i(E-E_n)-\eta}(0-1)+\frac1{i(E-E_n)+\eta}(1-0)\\ &=\lim_{\eta\to0^+}\Big(\underbrace{\frac{i}{E-E_n+i\eta}}_{\text{Retarded}}-\underbrace{\frac{i}{E-E_n-i\eta}}_{\text{Advanced}}\Big), \end{aligned}
$$

thus

$$
\int_0^\infty dt\,e^{i(E-E_n)t}=\lim_{\eta\to0^+}\frac{i}{E-E_n+i\eta}=\frac{i}{E-E_n}.
$$

Feynman introduced GF as propagators into QFT and invented Feynman Diagram for perturbation expansion.

## 2　Second Quantization

**Feynman 传播子**（Feynman Propagator）：

$$
G(\vec r,t;\vec r',t')=\big\langle T[\psi(\vec r,t)\psi^\dagger(\vec r',t')]\big\rangle =\theta(t-t')\langle \psi(\vec r,t)\psi^\dagger(\vec r',t')\rangle-\theta(t'-t)\langle \psi^\dagger(\vec r',t')\psi(\vec r,t)\rangle.
$$

#### Electron GF

“Causal” GF（particle & antiparticle）：

$$
G^c_{ij}(t,t')=-i\big\langle T[c_i(t)c_j^\dagger(t')]\big\rangle,
$$

$c_j^\dagger$ creates $e^-$ at $j$-th site.

$$
T[c_i(t)c_j^\dagger(t')]=\theta(t-t')\,c_i(t)c_j^\dagger(t')-\theta(t'-t)\,c_j^\dagger(t')c_i(t).
$$

The time-ordering operator guarantees causal ordering（later to the left）.

2 more GFs：

>
> $$\begin{aligned} \text{retarded GF}\quad G^r_{ij}(t,t')&=-i\theta(t-t')\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle,\\ \text{advanced GF}\quad G^a_{ij}(t,t')&=+i\theta(t'-t)\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle. \end{aligned}$$
>

$G^r_{ij}$ is non-zero only for $t>t'$（$G^a_{ij}$ for $t'>t$）$\hookrightarrow$ calculate the response after perturbation.

and we have $G^a_{ij}(t,t')=[G^r_{ij}(t,t')]^\dagger$.

the GFs carry info. about system excitations；**since the time evolution is ruled by Hamiltonian.**

## 3　Spectral Representation

GF in time domain $\to$ GF in energy domain； when at equilibrium / $\partial\mathcal H/\partial t=0$ $\to$ $G$ depends only on $t-t'$，即 $G(t,t')=G(t-t')$。

e.g. Free particle hamiltonian（non-interacting system）：$\mathcal H=\sum_m\varepsilon_mc_m^\dagger c_m$.

Heisenberg Picture：

$$
\begin{cases}c_n(t)=e^{-i\varepsilon_nt}c_n\\ c_n^\dagger(t)=e^{i\varepsilon_nt}c_n^\dagger\end{cases}
$$

then according to 2nd Quantization version of GF

$$
\begin{aligned} G^r_{ij}(t,t')&=-i\theta(t-t')\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle &&\text{retarded }t>t'\\ G^a_{ij}(t,t')&=\phantom{-}i\theta(t'-t)\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle &&\text{advanced }t< t' \end{aligned}
$$

then

$$
\begin{aligned} G^r_{nn'}(t-t')&=-i\theta(t-t')\,e^{-i\varepsilon_n(t-t')}\,\delta_{nn'},\\ G^a_{nn'}(t-t')&=\phantom{-}i\theta(t'-t)\,e^{i\varepsilon_n(t'-t)}\,\delta_{nn'}\qquad\text{(diagonal for non-interacting)}. \end{aligned}
$$

Spectral Representation：

$$
\theta(t)=-\frac1{2\pi i}\int_{-\infty}^{\infty}d\omega\,\frac{e^{-i\omega t}}{\omega+i\eta}
$$

$$
\begin{aligned} G^r_{nn}(t-t')&=\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\,\frac{e^{-i(\omega+\varepsilon_n)(t-t')}}{\omega+i\eta} =\frac1{2\pi}\int_{-\infty}^{+\infty}\frac{e^{-i\omega(t-t')}}{\omega-\varepsilon_n+i\eta}\,d\omega\\ &\equiv\frac1{2\pi}\int_{-\infty}^{+\infty}G^r_{nn}(\omega)\,e^{-i\omega(t-t')}\,d\omega \end{aligned}
$$

>
> $$G^r_{nn}(\omega)=\frac1{\omega-\varepsilon_n+i\eta}\ \ (\text{上半平面解析}),\qquad G^a_{nn}(\omega)=\frac1{\omega-\varepsilon_n-i\eta}\ \ (\text{下半平面解析}).$$
>

$$
G^{r/a}_{nn'}(\omega)=\langle n|\sum_m\frac{|m\rangle\langle m|}{\omega-\varepsilon_m\pm i\eta}|n'\rangle.
$$

Site basis：

$$
G^{r/a}_{ij}(\omega)=\sum_n\frac{\langle i|n\rangle\langle n|j\rangle}{\omega-\varepsilon_n\pm i\eta}.
$$

1.  non-interacting system：pole $\leftrightarrow$ eigenenergy；

2.  imaginary part of the diagonal retarded/advanced GF（site base $\{|i\rangle\}$）$\Downarrow$ local Density of States of the system：

$$
\rho_i(\omega)=\mp\frac1\pi\,\mathrm{Im}\{G^{r/a}_{ii}(\omega)\}.
$$

Density Matrix：diagonal $\to$ population；off-diagonal $\to$ covariance.

**Proof**（从定义上解释）：**局域态密度**（Local Density of states） of a discrete spectrum

$$
\rho_i(\omega)=\sum_n|\langle n|i\rangle|^2\,\delta(\omega-\varepsilon_n),
$$

$\rho_i(\omega)$：能量为 $\omega$ 的态在 site $i$ 上能观测到多少个；$|\langle n|i\rangle|^2$：本征态 $|n\rangle$ 中观测到粒子在 site $i$ 的概率（期望数量）；$\delta(\omega-\varepsilon_n)$：能级分立，仅有 $\omega=$ 某一能级 $\varepsilon_n$ 才能看到。

*证明.* $\mathrm{RHS}=\mp\frac1\pi\mathrm{Im}\{G^{r/a}_{ii}(\omega)\}$，以 retarded 为例：

$$
\begin{aligned} \mathrm{Im}\,G^r_{ii}(\omega)&=\big(G^r_{ii}(\omega)-G^{r\dagger}_{ii}(\omega)\big)/(2i) =\sum_n|\langle n|i\rangle|^2\Big(\frac1{\omega-\varepsilon_n+i\eta}-\frac1{\omega-\varepsilon_n-i\eta}\Big)\Big/2i\\ &=\sum_n|\langle n|i\rangle|^2\,(-2\pi i)\,\delta(\omega-\varepsilon_n)/2i\qquad(\leftarrow\text{Cauchy})\\ &=-\pi\sum_n|\langle n|i\rangle|^2\,\delta(\omega-\varepsilon_n), \end{aligned}
$$

从而 LHS $=$ RHS. $\square$

① poles $\leftrightarrow$ eigenenergies. What about interacting system?

#### Retarded GF：

$$
\begin{aligned} G^r_{ij}(t,t')&=-i\theta(t-t')\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle\\ &=-i\theta(t-t')\big\langle\{e^{iH(t-t')}c_i(t')e^{-iH(t-t')},c_j^\dagger(t')\}\big\rangle\quad(\leftarrow\text{Heisenberg Picture})\\ &=-i\theta(t-t')\big\langle\big[e^{iH(t-t')}c_i(t')e^{-iH(t-t')}c_j^\dagger(t')+c_j^\dagger(t')e^{iH(t-t')}c_i(t')e^{-iH(t-t')}\big]\big\rangle, \end{aligned}
$$

$$
\begin{aligned} G^r_{ij}(t,t')&=-i\theta(t-t')\sum_m\big\langle\big[e^{iH(t-t')}c_i(t')e^{-iH(t-t')}|m\rangle\langle m| c_j^\dagger(t')\\ &\hspace{6em}+c_j^\dagger(t')e^{iH(t-t')}|m\rangle\langle m| c_i(t')e^{-iH(t-t')}\big]\big\rangle\\ &=-i\theta(t-t')\sum_m\big\langle\big[e^{-i\varepsilon_m(t-t')}e^{iH(t-t')}c_i(t')|m\rangle\langle m| c_j^\dagger(t')\\ &\hspace{6em}+e^{i\varepsilon_m(t-t')}c_j^\dagger(t')|m\rangle\langle m| c_i(t')e^{-iH(t-t')}\big]\big\rangle. \end{aligned}
$$

**量子统计平均**（Quantum Statistical average）：

$$
\langle A\rangle=Z^{-1}\operatorname{Tr}[e^{-\beta H}A]=Z^{-1}\sum_n\langle n| e^{-\beta H}A|n\rangle=Z^{-1}\sum_ne^{-\beta\varepsilon_n}\langle n|A|n\rangle
$$

$$
\begin{aligned} \Rightarrow G^r_{ij}(t,t')&=-i\frac1Z\theta(t-t')\sum_{nm}e^{-\beta\varepsilon_n}\Big[e^{-i\varepsilon_m(t-t')}\langle n| e^{iH(t-t')}c_i(t')|m\rangle\langle m| c_j^\dagger(t')|n\rangle\\ &\hspace{9em}+e^{i\varepsilon_m(t-t')}\langle n| c_j^\dagger(t')|m\rangle\langle m| c_i(t')e^{-iH(t-t')}|n\rangle\Big]\\ &=-i\frac1Z\theta(t-t')\sum_{nm}e^{-\beta\varepsilon_n}\Big[e^{i(\varepsilon_n-\varepsilon_m)(t-t')}\langle n| c_i(t')|m\rangle\langle m| c_j^\dagger(t')|n\rangle\\ &\hspace{9em}+e^{i(\varepsilon_m-\varepsilon_n)(t-t')}\langle n| c_j^\dagger(t')|m\rangle\langle m| c_i(t')|n\rangle\Big]. \end{aligned}
$$

Diagonal（令 $i=j$）：

$$
\begin{aligned} G^r_{ii}(t,t')&=-i\frac1Z\theta(t-t')\sum_{nm}e^{-\beta\varepsilon_n}\Big[e^{i(\varepsilon_n-\varepsilon_m)(t-t')}\langle n| c_i(t')|m\rangle\langle m| c_i^\dagger(t')|n\rangle\\ &\hspace{9em}+e^{i(\varepsilon_m-\varepsilon_n)(t-t')}\langle n| c_i^\dagger(t')|m\rangle\langle m| c_i(t')|n\rangle\Big]\\ &\overset{\text{index change}}{=}-i\frac1Z\theta(t-t')\sum_{nm}|\langle n| c_i(t')|m\rangle|^2\,e^{-i(\varepsilon_m-\varepsilon_n)(t-t')}\big(e^{-\beta\varepsilon_n}+e^{-\beta\varepsilon_m}\big). \end{aligned}
$$

用 $\theta(t)=-\frac1{2\pi i}\int\frac{e^{-i\omega t}}{\omega+i\eta}d\omega$ 得：

> **【General interacting GF】**
> 
> $$\text{Spectral form}\qquad G^r_{ii}(\omega)=\frac1Z\sum_{nm}\frac{|\langle n| c_i(0)|m\rangle|^2}{\omega-(\varepsilon_m-\varepsilon_n)+i\eta}\big(e^{-\beta\varepsilon_n}+e^{-\beta\varepsilon_m}\big)$$
> 
> $$\text{Local DOS}\qquad \rho_i(\omega)=\frac1Z\sum_{nm}|\langle n| c_i(0)|m\rangle|^2\big(e^{-\beta\varepsilon_n}+e^{-\beta\varepsilon_m}\big)\,\delta[\omega-(\varepsilon_m-\varepsilon_n)]$$
>

$$
\int\rho_i(\omega)\,d\omega=\frac1Z\sum_{nm}|\langle n| c_i(0)|m\rangle|^2\big(e^{-\beta\varepsilon_n}+e^{-\beta\varepsilon_m}\big).
$$

Generalized：

1.  poles $\leftrightarrow$ $\varepsilon_m-\varepsilon_n$（能级差）；

2.  local DOS depends on the $T$.

Though generalized, we only discuss non-interacting terms.

**$*$ Cauchy Relation**

$$
\frac1{\omega-\varepsilon\pm i\eta}=\mathrm{P.V.}\Big(\frac1{\omega-\varepsilon}\Big)\mp i\pi\delta(\omega-\varepsilon),
$$

thus

$$
\frac1{\omega-\varepsilon+i\eta}-\frac1{\omega-\varepsilon-i\eta}=-2\pi i\,\delta(\omega-\varepsilon).
$$

## 4　EOM Technique

$$
\begin{aligned} i\partial_tG^r_{ij}(t,t')&=i(-i)\partial_t\theta(t-t')\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle -i\theta(t-t')\big\langle\{i\dot c_i(t),c_j^\dagger(t')\}\big\rangle\\ &=\delta(t-t')\delta_{ij}-i\theta(t-t')\big\langle\{[c_i,H](t),c_j^\dagger(t')\}\big\rangle\\ &\qquad\text{(Hamiltonian determines its dynamics)}. \end{aligned}
$$

Simplified Notation of retarded GF（Spectral form）：

$$
G^r_{ij}(\omega)=\langle\!\langle c_i;c_j^\dagger\rangle\!\rangle,\qquad \delta(t)=\frac1{2\pi}\int e^{i\omega t}(-1)\,d\omega .
$$

In spectral representation，$\partial_t\to i\omega$，$\delta(t)\to-1$，thus

$$
i(i\omega)G^r_{ij}(\omega)=-\delta_{ij}-\langle\!\langle [c_i,H];c_j^\dagger\rangle\!\rangle,
$$

>
> $$\omega G^r_{ij}(\omega)=\delta_{ij}+\langle\!\langle [c_i,H];c_j^\dagger\rangle\!\rangle\qquad(\text{{coupling with other propagators}})$$
>

## A. non-interacting linear chain

localized energy level（single orbit）$\sim$ s orbits…

$$
\mathcal H=\sum_l\varepsilon_lc_l^\dagger c_l+\sum_l\big(t_{l+1,l}\,c_l^\dagger c_{l+1}+t_{l,l+1}\,c_{l+1}^\dagger c_l\big) =h_{\rm pot}+h_{\rm kin},
$$

$h_{\rm pot}$：local potential，$h_{\rm kin}$：kinetic；hermitean iff. $t_{l+1,l}^*=t_{l,l+1}$. Then

$$
\begin{aligned} [c_i,h_{\rm pot}]&=\sum_l\varepsilon_l[c_i,c_l^\dagger c_l]=\varepsilon_ic_i,\\ [c_i,h_{\rm kin}]&=\sum_l\big\{t_{l+1,l}[c_i,c_l^\dagger c_{l+1}]+t_{l,l+1}[c_i,c_{l+1}^\dagger c_l]\big\} =\big(t_{i+1,i}\,c_{i+1}+t_{i-1,i}\,c_{i-1}\big)=\sum_{j=\pm1}t_{i+j,i}\,c_{i+j}. \end{aligned}
$$

Then EOM becomes

$$
\omega G^r_{ij}(\omega)=\delta_{ij}+\langle\!\langle [c_i,H];c_j^\dagger\rangle\!\rangle=\delta_{ij}+\varepsilon_iG^r_{ij}+\sum_{k=\pm1}t_{i+k,i}\,G^r_{i+k,j}(\omega)
$$

$$
\to\quad(\omega-\varepsilon_i+i\eta)\,G^r_{ij}(\omega)=\delta_{ij}+\sum_{k=\pm1}t_{i+k,i}\,G^r_{i+k,j}(\omega).
$$

此处仅为最简单的例子：n.n. coupling，non-interacting Hamiltonian；动能、势能仅为单体算符。 For interacting systems $\to$ hard to get analytical/numerical solutions.

## B. 2-site chain：H$_2$

**only considering s-orbit**

$$
H=\varepsilon_0(n_1+n_2)+t\,c_2^\dagger c_1+t^*c_1^\dagger c_2,\qquad n_i=c_i^\dagger c_i,
$$

$$
H=\begin{pmatrix}\varepsilon_0&\\&\varepsilon_0\end{pmatrix}+\begin{pmatrix}&t^*\\t&\end{pmatrix} \quad\text{then}\quad\varepsilon=\varepsilon_0\mp|t|.
$$

![图 1](/posts/greens-function-notes/fig_1.png)

#### local GF

$$
G^r_{ij}(t,t')=-i\theta(t-t')\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle
$$

EOM of GF：

$$
\omega G^r_{ij}(\omega)=\delta_{ij}+\langle\!\langle [c_i,H];c_j^\dagger\rangle\!\rangle
$$

$$
\Big\downarrow\ \text{Approx.\ single particle / n.n.\ coupling}
$$

$$
(\omega-\varepsilon_i+i\eta)\,G^r_{ij}(\omega)=\delta_{ij}+\sum_{k=\pm1}t_{i+k,i}\,G^r_{i+k,j}(\omega).
$$

In 2-site case：

$$
\begin{aligned} (\omega-\varepsilon_0+i\eta)\,G^r_{11}(\omega)&=1+t\,G^r_{21}(\omega),\\ (\omega-\varepsilon_0+i\eta)\,G^r_{21}(\omega)&=t^*G^r_{11}(\omega). \end{aligned}
$$

**（把 n.n. coupling 视为微扰，则为 unperturbed）**

Let’s introduce **未缀饰局域格林函数**（undressed local GF） for isolated sites：

>
> $$g^r(\omega)=\frac1{\omega-\varepsilon_0+i\eta}=g^r_1(\omega)=g^r_2(\omega)$$
>

setting $t=0$：耦合强度 $\to0$，即 isolated site model，

$$
g^r=\begin{pmatrix}g^r_1&\\&g^r_2\end{pmatrix},\qquad G^r=\begin{pmatrix}G^r_{11}&G^r_{12}\\G^r_{21}&G^r_{22}\end{pmatrix}.
$$

$(1\leftrightarrow2)$ 对称性 $\to$ $G^r_{11}=G^r_{22}$，$g^r_1=g^r_2=g^r$.

EOM $\to$ Coupling Eqn.：

$$
\begin{cases}(\omega-\varepsilon_0+i\eta)\,G^r_{11}(\omega)=1+t\,G^r_{21}(\omega)\\ (\omega-\varepsilon_0+i\eta)\,G^r_{21}(\omega)=t^*G^r_{11}(\omega)\end{cases}
$$

Here we adapt the condition：

$$
g^r(\omega)=G^r_{11}(\omega)\big|_{t\to0}=\frac1{\omega-\varepsilon_0+i\eta}
$$

改写 $\to$

$$
\begin{cases}G^r_{11}(\omega)=g^r(\omega)+g^r(\omega)\,t\,G^r_{21}(\omega)\\ G^r_{21}(\omega)=g^r(\omega)\,t^*G^r_{11}(\omega)\end{cases}
$$

then

>
> $$G^r=g^r+g^rVG^r,\qquad V=\begin{pmatrix}&t^*\\t&\end{pmatrix}\ \ (\text{it's the perturbation term})$$
> 
> $$G^r=(1-g^rV)^{-1}g^r\qquad(\text{严格解})$$
>

thus we can derive $G^r$ from $g^r$ & $V$（coupling term）.

In 2-site case, solving $G^r_{11}$ $\to$ then get LDOS. Just substitute ② to ①：

$$
\begin{cases}G^r_{11}(\omega)=g^r(\omega)+g^r(\omega)\,t\,G^r_{21}(\omega)\quad(1)\\ G^r_{21}(\omega)=g^r(\omega)\,t^*G^r_{11}(\omega)\quad(2)\end{cases}
$$

$$
G^r_{11}(\omega)=g^r(\omega)+g^r(\omega)\,t\,g^r(\omega)\,t^*G^r_{11}(\omega)
$$

$$
\begin{aligned} \to\ G^r_{11}(\omega)&=\frac{g^r(\omega)}{1-|t|^2\big(g^r(\omega)\big)^2} =\frac{1/(\omega-\varepsilon_0+i\eta)}{1-|t|^2\dfrac{g^r(\omega)}{\omega-\varepsilon_0+i\eta}}\quad(\text{留 1 个 }g^r\text{})\\ &=\frac1{\omega-\varepsilon_0-|t|^2g^r(\omega)+i\eta},\qquad g^r(\omega)=\mathrm{Re}+i\,\mathrm{Im}. \end{aligned}
$$

$$
t=0:\quad G^r_{11}(\omega)=g^r(\omega)=\frac1{\omega-\varepsilon_0+i\eta}
$$

$$
\xrightarrow[\ t\ ]{\ \text{加上 Coupling}\ }\ \frac1{\omega-\big[\varepsilon_0+|t|^2\,\mathrm{Re}\,g^r(\omega)\big]+i\big(\eta-|t|^2\,\mathrm{Im}\,g^r(\omega)\big)}
$$

标注：$\varepsilon_0$：在 $\varepsilon_0$ 达到 resonance；$+i\eta$：$\delta$ 函数到展宽；分母实部：Change of resonance energy；分母虚部：Broadening of the peak.

对于 2-site example，$g^r(\omega)=\dfrac1{\omega-\varepsilon_0+i\eta}$，Imaginary Part $\to$ $\delta$-function like，thus 对的。

$$
G_{11}(\omega)=\frac{1/2}{\omega-(\varepsilon_0-|t|)+i\eta}+\frac{1/2}{\omega-(\varepsilon_0+|t|)+i\eta}.
$$

之前说过：GF 的 pole $\to$ 对应 eigenenergies；GF 的 Imaginary part $\to$ LDOS.

$\omega=\varepsilon_0+|t|$；$\omega=\varepsilon_0-|t|$。

有 $\tfrac12$ 概率在 site 1；有 $\tfrac12$ 概率在 site 1。

**LDOS 为 $\tfrac12$（积分）**；**LDOS 为 $\tfrac12$（积分）**。

## 5　Dyson Eqn.

>
> $$G(\omega)=g(\omega)+g(\omega)\,\Sigma(\omega)\,G(\omega)$$
>

**(Review) $\underset{\text{dressed}}{G^r}=\underset{\text{undressed}}{g^r}+g^rVG^r$**（within the perturbative approach）.

很关键的一项：self-energy $\sim$ self consistence interaction. 带 interaction 则将会更复杂；在 2-site problem，尚无 interaction.

## 6　Semi-infinite linear chain

![图 2](/posts/greens-function-notes/fig_2.png)

semi-infinite $\to$ 无法对角化 $\to$ recursive approach $\to$ good for TB model.

#### Decimation Technique

renormalization $\to$ effective site 2；不用 H$_2$ 模型的 inversion sym.

![图 3](/posts/greens-function-notes/fig_3.png)

then $G^r=g^r+g^rVG^r$：

$$
\begin{aligned} \begin{pmatrix}G^r_{11}\\G^r_{21}\end{pmatrix}&=\begin{pmatrix}g^r_1\\0\end{pmatrix}+\begin{pmatrix}g^r_1&\\&g^r_2\end{pmatrix}\begin{pmatrix}&t^*\\t&\end{pmatrix}\begin{pmatrix}G^r_{11}\\G^r_{21}\end{pmatrix} =\begin{pmatrix}g^r_1\\0\end{pmatrix}+\begin{pmatrix}&g^r_1t^*\\g^r_2t&\end{pmatrix}\begin{pmatrix}G^r_{11}\\G^r_{21}\end{pmatrix}\\ \Rightarrow\begin{pmatrix}G^r_{11}\\G^r_{21}\end{pmatrix}&=\begin{pmatrix}g^r_1+g^r_1t^*G^r_{21}\\ g^r_2\,t\,G^r_{11}\end{pmatrix} \end{aligned}
$$

![图 4](/posts/greens-function-notes/fig_4.png)

此处令 $g^r_2=\tilde G_2$，方程写为

$$
\begin{cases}G_{11}=g_1+g_1\,t\,G_{21}\\ G_{21}=\tilde G_2\,t^*G_{11}\end{cases}
$$

但 $t\to0$ 时，**$\tilde G_2$ 为等效 site $\tilde2$ 与 site 1 孤立时的 GF**，从而 $\tilde G_2=G_{11}$，从而

$$
g_1|t|^2G_{11}^2-G_{11}+g_1=0.
$$

$$
\begin{pmatrix}G^r_{11}&G^r_{12}&G^r_{13}&\cdots\\G^r_{21}&G^r_{22}&G^r_{23}&\cdots\\G^r_{31}&G^r_{32}&G^r_{33}&\cdots\\\vdots&&&\ddots\end{pmatrix}
$$

$t\to0$（在 1、$\tilde2$ 之间）：site 1 孤立，$G^r_{1i}=0$（$i\ne1$）；从而后面 $G^r_{\tilde2\tilde2}$ 变为 semi-infinite 的端点 $\to$ $\tilde G^r_2\to G^r_{11}$（undressed）。

$\to$ 解

$$
G_{11}=\frac1{2g_1|t|^2}\Big(1\pm\sqrt{1-4|t|^2g_1^2}\Big).
$$

代入 $g_1=\dfrac1{\omega-\varepsilon_0+i\eta}$ 得

$$
G_{11}=\frac{\omega-\varepsilon_0+i\eta}{2|t|^2}\Big[1\pm\sqrt{1-\frac{4|t|^2}{(\omega-\varepsilon_0+i\eta)^2}}\Big].
$$

$|\omega|\to\infty$ 应当趋于 0，从而取“$-$”号：

>
> $$G_{11}=\frac{\omega-\varepsilon_0+i\eta}{2|t|^2}\Big[1-\sqrt{1-\frac{4|t|^2}{(\omega-\varepsilon_0+i\eta)^2}}\Big]$$
>

$G_{11}$ is actually **表面格林函数**（surface GF）.

$\mathrm{Im}\,G$ 与 $\mathrm{Re}\,G$ 由 **希尔伯特变换**（Hilbert Transform） 相联系：

$$
g(y)=\frac1\pi\,\mathrm{P.V.}\int_{-\infty}^{+\infty}\frac{f(x)\,dx}{x-y}.
$$

可得 edge DOS：

$$
\rho_1(\omega)=-\frac1\pi\,\mathrm{Im}\,G_{11}(\omega)=\frac1{\pi|t|}\sqrt{1-\Big(\frac{\omega-\varepsilon_0}{2|t|}\Big)^2}\ \theta\big(2|t|-|\omega-\varepsilon_0|\big).
$$

从而

![图 5](/posts/greens-function-notes/fig_5.png)

band-width $4|t|$.

## 7　Infinite linear chain

类似地，infinite chain 可以视为

![图 6](/posts/greens-function-notes/fig_6.png)

then 仍是一般 2-site 的 EOM（Spectral Domain）方程

$$
\begin{pmatrix}G^r_{11}\\G^r_{21}\end{pmatrix}=\begin{pmatrix}g^r_1+g^r_1t^*G^r_{21}\\ g^r_2\,t\,G^r_{11}\end{pmatrix}
$$

$g^r_1,g^r_2$ 为 $t$、$t^*$ turned down 的结果，即

![图 7](/posts/greens-function-notes/fig_7.png)

从而 $g^r_1=g^r_2=G^r_{11}(\text{semi-infinite})\equiv\tilde G_1$，得

$$
G_{11}=\frac{\tilde G_1}{1-\tilde G_1^2|t|^2}.
$$

也可以分为

![图 8](/posts/greens-function-notes/fig_8.png)

用 3-site 一般 EOM 方程来算：

$$
G_0=\frac{g_0}{1-2|t|^2g_0\tilde G_1},\qquad g_0\ \text{即}\ g_1\ \text{单独 isolated}\ \to\frac1{\omega-\varepsilon_0+i\eta}.
$$

**2 者一致，结果 unique.**

从而

$$
G_0=\frac{-i}{2|t|}\,\frac1{\sqrt{1-\Big(\dfrac{\omega-\varepsilon_0+i\eta}{2|t|}\Big)^2}}
$$

求 imaginary part $\to$ LDOS：

![图 9](/posts/greens-function-notes/fig_9.png)

spikes $\to$ low-d periodic-system：**范霍夫奇点**（van-Hove singularity）.

## 8　3-site model & surface-bulk recursive GF method

![图 10](/posts/greens-function-notes/fig_10.png)

now omit “$r$” for simplicity（retarded）.

$$
g_i\,(\text{undressed})=\frac1{\omega-\varepsilon_0+i\eta}.
$$

**Site 1**：

$$
G_{11}=g_1+g_1\,t\,G_{21},
$$

$G_{ij}$：“from $i$ to $j$”：

$$
G_{21}=g_2\,t^*G_{11}+g_2\,t\,G_{31},\qquad G_{31}=g_3\,t^*G_{21}.
$$

![图 11](/posts/greens-function-notes/fig_11.png)

得

$$
G_{11}=\cfrac{g_1}{1-\cfrac{g_1t\,g_2t^*}{1-g_2t\,g_3t^*}}.
$$

**Site 2**：

$$
G_{22}=g_2+g_2\,t^*\underbrace{G_{12}}_{g_1tG_{22}}+g_2\,t\underbrace{G_{32}}_{g_3t^*G_{22}} \qquad(\text{{$2\to2$,\ $2\to2$}})
$$

类似无穷求和：

![图 12](/posts/greens-function-notes/fig_12.png)

但 $G_{12}$、$G_{32}$ 已是 GF，即已把所有 $1\to2$、$3\to2$ 的考虑进去，解得

$$
G_{22}=\frac{g_2}{1-g_2t^*g_1t-g_2t\,g_3t^*}.
$$

**即按照第一步向何处 hop 分类：$2\to2$，$2\to1$，$2\to3$ 构成完备集；不用再考虑 2 次 hopping，否则会重复计算。**

**Site 3**：

$$
G_{33}=g_3+g_3\,t^*G_{23}.
$$

可更换指标，用 site 1 结论：$1\to3$，$3\to1$，$t\to t^*$：

$$
G_{33}=\cfrac{g_3}{1-\cfrac{g_3t^*g_2t}{1-g_2t^*g_1t}}
$$

**从中可看出，类似无穷级数 summation.**

## 9　Recursive GF

## A. surface GF decimation

![图 13](/posts/greens-function-notes/fig_13.png)

$$
\begin{cases}G_{11}=g_1+g_1\,t\,G_{21}\\ G_{21}=g_2\,t\,G_{31}+g_2\,t^*G_{11}\end{cases}
$$

$$
(1-g_1t\,g_2t^*)\,G_{11}=g_1+g_1t\,g_2t\,G_{31}\qquad(\text{消去了 non-diagonal 的 }G_{21}\text{})
$$

![图 14](/posts/greens-function-notes/fig_14.png)

$$
\begin{aligned} G_{21}&=g_2\,t\,G_{31}+g_2\,t^*G_{11},\\ G_{31}&=g_3\,t\,G_{41}+g_3\,t^*G_{21},\\ &\ \,\cdots \end{aligned}
$$

Generally：

$$
\begin{aligned} G_{n-1,1}&=g_{n-1}\,t\,G_{n,1}+g_{n-1}\,t^*G_{n-2,1},\\ G_{n1}&=g_n\,t\,G_{n+1,1}+g_n\,t^*G_{n-1,1},\\ G_{n+1,1}&=g_{n+1}\,t\,G_{n+2,1}+g_{n+1}\,t^*G_{n,1}. \end{aligned}
$$

Recursive Expression：

>
> $$G_{n1}=\frac{g_nt\,g_{n+1}t\,G_{n+2,1}+g_nt^*g_{n-1}t^*G_{n-2,1}}{1-g_nt\,g_{n+1}t^*-g_nt^*g_{n-1}t}$$
>

**得到 $G_{n1}$ non-diagonal term 的递归式**；边条件

$$
G_{11}=\frac{g_1+g_1t\,g_2t\,G_{31}}{1-g_1t\,g_2t^*}.
$$

Rewriting with new variable：

$$
\alpha_1=t\,g\,t,\qquad \beta_1=t^*g\,t^*,\qquad \tilde\varepsilon_1=\varepsilon+t\,g\,t^*,\qquad \varepsilon_1=\tilde\varepsilon_1+t^*g\,t.
$$

recursion relation：

$$
(\omega-\varepsilon_1+i\eta)\,G_{n1}=\alpha_1G_{n+2,1}+\beta_1G_{n-2,1},\qquad \alpha_1=\beta_1^*.
$$

**对比一下原先的 relation：**

$$
\begin{aligned} G_{n1}&=g\,t^*G_{n-1,1}+g\,t\,G_{n+1,1}\\ \to\ (\omega-\varepsilon_0+i\eta)\,G_{n1}&=t^*G_{n-1,1}+t\,G_{n+1,1}. \end{aligned}
$$

令 $\alpha_0=\beta_0^*=t$，则

$$
(\omega-\varepsilon_0+i\eta)\,G_{n1}=\beta_0G_{n-1,1}+\alpha_0G_{n+1,1}.
$$

发现尺度变小为 $\tfrac12$。

relation 参数：$\varepsilon_i$，$\alpha_i$，$\beta_i$，$g_i$（**undressed**）。迭代关系：

>
> $$\begin{aligned} \alpha_x&=\alpha_{x-1}\,g_{x-1}\,\alpha_{x-1},\\ \beta_x&=\beta_{x-1}\,g_{x-1}\,\beta_{x-1},\\ \varepsilon_x^S&=\varepsilon_{x-1}+\alpha_{x-1}\,g_{x-1}\,\beta_{x-1},\\ \varepsilon_x&=\varepsilon_x^S+\beta_{x-1}\,g_{x-1}\,\alpha_{x-1}. \end{aligned}$$
>

一直选择尺度变换 $\to$ Renormalization.

## 参考文献

1. M. M. Odashima, B. G. Prado, E. Vernek. Pedagogical introduction to equilibrium Green's functions: condensed matter examples with numerical implementations. *Rev. Bras. Ensino Fís.* **39**, e1303 (2017).
