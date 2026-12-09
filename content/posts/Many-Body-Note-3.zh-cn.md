---
title: "😖量子多体note(3)｜相互作用体系格林函数的近似方法"
date: 2022-04-14T09:11:16+08:00
draft: false
math: true
tags: ["Many-Body Physics", "Green's Function", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

接着前两节的内容，我们用格林函数计算有相互作用的更加真实的例子。

<!--more-->

[量子多体note(1)｜线性响应与格林函数]({{< relref "/posts/Many-Body-Note-1.md" >}})

[量子多体note(2)｜格林函数求解多体系统]({{< relref "/posts/Many-Body-Note-2.md" >}})

本篇讲述怎么利用一些近似方法求解相互作用体系的格林函数，重点是用近似方法让EOM变得自洽、可解，其中特别关注了Hubbard Model的铁磁/反铁磁性质。

本note主要参考（节选）了Wolfgang多体物理的第四章第一节。

我们发现利用格林函数的EOM和Spectral Theorem可以避开直接计算形如<...>的系综平均，只要巧妙选取关联函数，就能求出我们想要的物理量，之后的微扰论一章中我们将看到怎么用QFT中的Wick定理和Feynman图来暴力展开求解形如<...>的系综平均，敬请期待～

**手写原稿 PDF：**[manybody_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_03/manybody_03_handwritten.pdf)

**LaTeX 排版 PDF：**[manybody_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_03/manybody_03_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/498222996>

---

## Chap. 4　Systems of Interacting Particles

研究更真实的、有 interaction 的多体问题，并找出可解方案。

## 4.1　Electrons in Solids

（考虑 Hubbard Model）采用 Wannier 表象（因为要表示 on-site repulsion）。

> **【Hubbard Model】**
> 
> $$\mathcal H=\sum_{ij\sigma}(T_{ij}-\mu\delta_{ij})\,a_{i\sigma}^\dagger a_{j\sigma}+\frac12U\sum_{i\sigma}n_{i\sigma}n_{i-\sigma}.$$
>

**Wannier GF**（Wannier Green’s function） 与**高阶 GF**（higher-order GF）：

$$
G^\alpha_{ij\sigma}(E)=\langle\!\langle a_{i\sigma};\,a_{j\sigma}^\dagger\rangle\!\rangle^\alpha_E,\qquad
\Gamma^\alpha_{ilm;j\sigma}(E)=\langle\!\langle a_{i{-\sigma}}^\dagger a_{l{-\sigma}}a_{m\sigma};\,a_{j\sigma}^\dagger\rangle\!\rangle^\alpha_E .
$$

EOM of one-$e^-$ GF：

$$
(E+\mu)\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m T_{im}G^\alpha_{mj\sigma}(E)+U\,\Gamma^\alpha_{iii;j\sigma}(E).
$$

为了解 one-$e^-$ GF，还应写出 EOM of higher-order GF（直到截断）：

$$
\begin{aligned}
(E+\mu-U)\,\Gamma^\alpha_{iii;j\sigma}(E)&=\hbar\delta_{ij}\langle n_{i{-\sigma}}\rangle\\
&\quad+\sum_m T_{im}\big\{\Gamma^\alpha_{iim;j\sigma}(E)+\Gamma^\alpha_{imi;j\sigma}(E)-\Gamma^\alpha_{mii;j\sigma}(E)\big\}.
\end{aligned}
$$

可以严格求解！

**例 1** 无限窄带 Hubbard Model（可严格解）

$$
\varepsilon(\vec k)\equiv T_0\iff T_{ij}=T_0\,\delta_{ij}.
$$

得到

$$
(E+\mu-U-T_0)\,\Gamma^\alpha_{iii;j\sigma}(E)=\hbar\delta_{ij}\langle n_{-\sigma}\rangle\qquad\text{（decouple itself!）},
$$

从而

$$
G^{\mathrm{ret}}_{ii\sigma}(E)=\frac{\hbar\big(1-\langle n_{-\sigma}\rangle\big)}{E-(T_0-\mu)+i0^+}+\frac{\hbar\langle n_{-\sigma}\rangle}{E-(T_0+U-\mu)+i0^+}.
$$

发现 $G^{\mathrm{ret}}_{ii\sigma}(E)$ 有 2 个 poles $\Rightarrow$ 对应能级劈裂，正好相差 $U$；且占比与 temperature 有关（从 $\langle n_{-\sigma}\rangle$ 看出）：

$$
E_{1\sigma}=E_{1-\sigma}=T_0-\mu,\qquad E_{2\sigma}=E_{2-\sigma}=T_0-\mu+U .
$$

**谱密度**（spectral density）（反映 DOS）：

$$
S_{ii\sigma}(E)=\hbar\sum_{j=1}^{2}\alpha_{j\sigma}\,\delta(E-E_{j\sigma}),\qquad \alpha_{1\sigma}=1-\langle n_{-\sigma}\rangle,\quad \alpha_{2\sigma}=\langle n_{-\sigma}\rangle .
$$

$\Downarrow$ DOS（共有 $N$ 个 site，与 $\frac1N$ cancel out）：

$$
\rho_\sigma(E)=\frac{1}{N\hbar}\sum_i S_{ii\sigma}(E-\mu)=\frac1\hbar S_{ii\sigma}(E-\mu)
=\big(1-\langle n_{-\sigma}\rangle\big)\,\delta(E-T_0)+\langle n_{-\sigma}\rangle\,\delta\big(E-(T_0+U)\big).
$$

仅在 $T_0$、$T_0+U$ 处有态。

为了完全确定，还要求 expectation value $\langle n_\sigma\rangle$（还是用 spectral theorem）：

$$
\begin{aligned}
\langle n_{-\sigma}\rangle&=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\;S_{ii-\sigma}(E)\big[e^{\beta E}+1\big]^{-1}
=\big(1-\langle n_\sigma\rangle\big)f_-(T_0)+\langle n_\sigma\rangle f_-(T_0+U)\\
&=\frac{f_-(T_0)}{1+f_-(T_0)-f_-(T_0+U)} .
\end{aligned}
$$

> **【窄带极限的完整解】**
> 
> $$\begin{aligned} \rho_\sigma(E)=\rho_{-\sigma}(E)=\frac{1}{1+f_-(T_0)-f_-(T_0+U)}\Big\{&\big(1-f_-(T_0+U)\big)\,\delta(E-T_0)\\ &+f_-(T_0)\,\delta(E-T_0-U)\Big\}. \end{aligned}$$
>
> 与 spin 无关 $\Rightarrow$ $\langle n_\sigma\rangle=\langle n_{-\sigma}\rangle=\frac12 n$，**不会有自发磁化**。
>

## Hartree–Fock Approx. + Hubbard $\Rightarrow$ Stoner model

**Hartree–Fock 近似**（Hartree–Fock approximation, HFA） 的本质是平均场近似、忽略涨落：

$$
AB=\underbrace{(A-\langle A\rangle)(B-\langle B\rangle)}_{\text{涨落部分}}+A\langle B\rangle+\langle A\rangle B-\langle A\rangle\langle B\rangle
\ \simeq\ A\langle B\rangle+\langle A\rangle B-\langle A\rangle\langle B\rangle .
$$

从而高阶 GF $\Gamma^\alpha_{iii;j\sigma}(E)$ 被近似为

$$
a_{i\sigma}n_{i{-\sigma}}\ \xrightarrow{\ \text{HFA}\ }\ a_{i\sigma}\langle n_{-\sigma}\rangle+\langle a_{i\sigma}\rangle n_{i{-\sigma}}-\langle a_{i\sigma}\rangle\langle n_{-\sigma}\rangle
$$

（由平移对称性，$\langle n_{i{-\sigma}}\rangle=\langle n_{-\sigma}\rangle$）：

> **【HFA 截断】**
> 
> $$\Gamma^\alpha_{iii;j\sigma}(E)\ \xrightarrow{\ \text{HFA}\ }\ \langle n_{-\sigma}\rangle\,G^\alpha_{ij\sigma}(E)\qquad\text{（直接截断 chain of EOM）}$$
>

从而 HFA 下的 EOM 为

$$
\big(E+\mu-U\langle n_{-\sigma}\rangle\big)\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m T_{im}G^\alpha_{mj\sigma}(E).
$$

$\Downarrow$ FT 到 $k$-space：

> **【HFA 下的 GF】**
> 
> $$G_{\vec k\sigma}(E)=\frac{\hbar}{E-\big(\varepsilon(\vec k)+U\langle n_{-\sigma}\rangle-\mu\big)}=G^{(0)}_{\vec k\sigma}\big(E-U\langle n_{-\sigma}\rangle\big).$$
>
> $U\langle n_{-\sigma}\rangle$ 充当**自能**（self-energy） $\Sigma_\sigma$。说明形式与 Bloch GF 一样，但加入了 renormalized energy。
>

可利用 magnetization 与 particle density

$$
m=\tfrac12\big(\langle n_\uparrow\rangle-\langle n_\downarrow\rangle\big),\qquad n=\langle n_\uparrow\rangle+\langle n_\downarrow\rangle .
$$

QP energy（用 $n,m$ 重写了）：

$$
E_\sigma(\vec k)=\big(\varepsilon(\vec k)+\tfrac12Un\big)-z_\sigma mU,\qquad z_\uparrow=+1,\ z_\downarrow=-1;\qquad \tfrac12Un-z_\sigma mU=U\langle n_{-\sigma}\rangle .
$$

从 $G_{\vec k\sigma}(E)$ 可得 $S_{\vec k\sigma}(E)=\hbar\,\delta\big(E-\varepsilon(\vec k)-U\langle n_{-\sigma}\rangle+\mu\big)$。用 spectral theorem：

$$
\begin{aligned}
\langle n_{-\sigma}\rangle&=\frac1N\sum_i\langle n_{i{-\sigma}}\rangle=\frac1N\sum_{\vec k}\langle a^\dagger_{\vec k{-\sigma}}a_{\vec k{-\sigma}}\rangle
=\frac1N\sum_{\vec k}\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,f_-(E)\,S_{\vec k{-\sigma}}(E-\mu)\\
&=\frac1N\sum_{\vec k}\frac{1}{1+e^{\beta(\varepsilon(\vec k)+U\langle n_\sigma\rangle-\mu)}},
\end{aligned}
$$

给出 $\langle n_{-\sigma}\rangle$ 与 $\langle n_\sigma\rangle$ 的关系。$\Downarrow$ 改写为 $n,m$ 的自洽方程：

> **【Stoner model 的自洽方程】**
> 
> $$\begin{cases} m=\dfrac12\sinh(\beta Um)\,\dfrac1N\displaystyle\sum_{\vec k}g_{\vec k}(\beta,n,m),\\[2mm] n=\dfrac1N\displaystyle\sum_{\vec k}\Big\{\exp\!\big[-\beta\big(\varepsilon(\vec k)+\tfrac12Un-\mu\big)\big]+\cosh(\beta Um)\Big\}\,g_{\vec k}(\beta,n,m), \end{cases}$$
> 
> $$g_{\vec k}(\beta,n,m)=\Big\{\cosh(\beta Um)+\cosh\big[\beta\big(\varepsilon(\vec k)+\tfrac12Un-\mu\big)\big]\Big\}^{-1}.$$
>

$m=0$ 总是解。为了找到 $m\neq0$ 的解，用 $\rho_0(E)=\frac1N\sum_{\vec k}\delta(E-\varepsilon(\vec k))$ 改写：

$$
\frac1N\sum_{\vec k}g_{\vec k}(\beta,n,m)=\int_{-\infty}^{+\infty}\!dx\,\rho_0(x)\Big\{\cosh(\beta Um)+\cosh\big[\beta\big(x+\tfrac12Un-\mu\big)\big]\Big\}^{-1}.
$$

**高温时是否有自发磁化？** 令 $T\to\infty\iff\beta\to0$，用 $\sinh x\approx x+\frac1{3!}x^3+\cdots$，$\cosh x=1+\frac1{2!}x^2+\cdots$：

$$
\frac1N\sum_{\vec k}g_{\vec k}(\beta,n,m)\ \xrightarrow{\ T\to\infty\ }\ \frac12\int_{-\infty}^{+\infty}\!dx\,\rho_0(x)=\frac12 .
$$

对应地自洽方程变为 $m\to\frac14\beta Um$，仅有 $m=0$ 为解。答：高温极限无自发磁化。

但若 ferromagnetism 仍要存在，则应有一**临界温度**（Curie temperature） $T_c$。$T\xrightarrow{\;<\;}T_c$ 时应有 $m\approx0$（$m\neq0$），则

$$
1\approx\frac12\beta_cU\int_{-\infty}^{+\infty}\!dx\,\frac{\rho_0(x)}{1+\cosh\big(\beta_c(x+\frac12Un-\mu)\big)} .
$$

若有自发磁化存在，又应有 $T_c>0$，临界为 $T_c=0^+$。

利用 $\displaystyle\delta(x)=\lim_{\beta\to\infty}\frac{\beta}{2\big(1+\cosh(\beta x)\big)}$，从而 $T_c=0^+$ 时

$$
1\approx U\rho_0\big(\mu-\tfrac12Un\big).
$$

$T\approx0$ 时 $\mu=E_F$。由 $E_\sigma(\vec k)=\varepsilon(\vec k)+\frac12Un-z_\sigma mU$（$m\approx0$），则 $E_F=\varepsilon_F+\frac12Un$， $\varepsilon_F$ 为自由电子气的 Fermi energy。代入后 $1\approx U\rho_0(\varepsilon_F)$。从而得到

> **【Stoner Criterion】**
> 
> $$1\le U\rho_0(\varepsilon_F)$$
>
> 满足此条件才可能有自发磁化。
>

------------------------------------------------------------------------

现在回到 QP energy $E_\sigma(\vec k)=\big(\varepsilon(\vec k)+\frac12Un\big)-z_\sigma mU$（$z_\uparrow=+1$，$z_\downarrow=-1$，即 $z_\sigma=\pm1$）。 若满足 Stoner criterion，可能存在 $m\neq0$ $\Rightarrow$ temperature-dependent exchange splitting：

$$
\Delta E_{\mathrm{ex}}=2Um .
$$

在目前的理论下与 $\vec k$ 无关（$k$-indep.）。

![图 1](/posts/many-body-note-3/fig_1.png)

想要激发 $(\vec k,\sigma)\Rightarrow(\vec k+\vec q,\sigma')$：

$$
\Delta E_{\sigma\sigma'}(\vec k;\vec q)=\varepsilon(\vec k+\vec q)-\varepsilon(\vec k)+mU(z_\sigma-z_{\sigma'})\qquad\text{（若有 flip，则末项非 0）}.
$$

**(1) 无 flip.** 作 $\varepsilon(\vec k)=\dfrac{\hbar^2k^2}{2m^*}$ 近似，则有

$$
\Delta E_{\max}=\frac{\hbar^2}{2m^*}\big(q^2+2k_F|\vec q|\big),\qquad
\Delta E_{\min}=\begin{cases}\dfrac{\hbar^2}{2m^*}\big(q^2-2k_F|\vec q|\big), & |\vec q|>2k_F,\\[2mm] 0, & \text{otherwise}.\end{cases}
$$

![图 2](/posts/many-body-note-3/fig_2.png)

**(2) 有 flip.**

$$
\Delta E_{\uparrow\downarrow}(\vec k;\vec q)=\varepsilon(\vec k+\vec q)-\varepsilon(\vec k)+2Um .
$$

根据 (i) strong FM（$2Um>\varepsilon_F$）、(ii) weak FM（$2Um<\varepsilon_F$），有不同激发谱：

![图 3](/posts/many-body-note-3/fig_3.png)

## 4.1.3　Electronic Correlation

事实上，对 $\Gamma$ 作 HFA，与直接将 interaction 作 HFA 效果一样 $\Rightarrow$ 直接变为 Stoner model：

$$
\mathcal H\ \xrightarrow{\ \text{HFA}\ }\ \mathcal H_S=\sum_{ij\sigma}\Big(T_{ij}+\big(U\langle n_{-\sigma}\rangle-\mu\big)\delta_{ij}\Big)a^\dagger_{i\sigma}a_{j\sigma}.
$$

**如果更晚对 GF hierarchy 作截断，可能有更多信息。**

**Review.** $G^\alpha_{ij\sigma}(E)=\langle\!\langle a_{i\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$ 的 EOM：

$$
(E+\mu)\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m T_{im}G^\alpha_{mj\sigma}(E)+U\,\Gamma^\alpha_{iii;j\sigma}(E).
$$

2 阶 GF：$\Gamma^\alpha_{ilm;j\sigma}(E)=\langle\!\langle a^\dagger_{i{-\sigma}}a_{l{-\sigma}}a_{m\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$，其 EOM：

$$
(E+\mu-U)\,\Gamma^\alpha_{iii;j\sigma}(E)=\hbar\delta_{ij}\langle n_{i{-\sigma}}\rangle+\sum_m T_{im}\big\{\Gamma^\alpha_{iim;j\sigma}(E)+\Gamma^\alpha_{imi;j\sigma}(E)-\Gamma^\alpha_{mii;j\sigma}(E)\big\}.
$$

**之前的 HFA.** $G^\alpha_{ij\sigma}(E)=\langle\!\langle a_{i\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$ 的 EOM：

$$
(E+\mu)\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m T_{im}G^\alpha_{mj\sigma}(E)+U\,\Gamma^\alpha_{iii;j\sigma}(E).
$$

2 阶 GF：$\Gamma^\alpha_{ilm;j\sigma}(E)=\langle\!\langle a^\dagger_{i{-\sigma}}a_{l{-\sigma}}a_{m\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$ $\Leftarrow$ 作用 HFA： $\Gamma^\alpha_{iii;j\sigma}(E)\to\langle n_{i{-\sigma}}\rangle G^\alpha_{ij\sigma}(E)$，代入 $G$ 的 EOM。其 EOM：

$$
(E+\mu-U)\,\Gamma^\alpha_{iii;j\sigma}(E)=\hbar\delta_{ij}\langle n_{i{-\sigma}}\rangle+\sum_m T_{im}\big\{\Gamma^\alpha_{iim;j\sigma}(E)+\Gamma^\alpha_{imi;j\sigma}(E)-\Gamma^\alpha_{mii;j\sigma}(E)\big\}.
$$

**现在的 HFA.** $G^\alpha_{ij\sigma}(E)=\langle\!\langle a_{i\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$ 的 EOM：

$$
(E+\mu)\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m T_{im}G^\alpha_{mj\sigma}(E)+U\,\Gamma^\alpha_{iii;j\sigma}(E).
$$

2 阶 GF：$\Gamma^\alpha_{ilm;j\sigma}(E)=\langle\!\langle a^\dagger_{i{-\sigma}}a_{l{-\sigma}}a_{m\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$，其 EOM：

$$
(E+\mu-U)\,\Gamma^\alpha_{iii;j\sigma}(E)=\hbar\delta_{ij}\langle n_{i{-\sigma}}\rangle+\sum_m T_{im}\big\{\Gamma^\alpha_{iim;j\sigma}(E)+\Gamma^\alpha_{imi;j\sigma}(E)-\Gamma^\alpha_{mii;j\sigma}(E)\big\},
$$

对右边花括号中的三项（$i\neq m$）作用 Hartree–Fock Approx.：

$$
\begin{aligned}
\Gamma^\alpha_{iim;j\sigma}&\xrightarrow{\ i\neq m\ }\langle n_{i{-\sigma}}\rangle G^\alpha_{mj\sigma}(E),\\
\Gamma^\alpha_{imi;j\sigma}&\xrightarrow{\ i\neq m\ }\langle a^\dagger_{i{-\sigma}}a_{m{-\sigma}}\rangle G^\alpha_{ij\sigma}(E),\\
\Gamma^\alpha_{mii;j\sigma}&\xrightarrow{\ i\neq m\ }\langle a^\dagger_{m{-\sigma}}a_{i{-\sigma}}\rangle G^\alpha_{ij\sigma}(E).
\end{aligned}
$$

此时不但可以还原 $U\to0$ 的 band limit（之前仅可还原此极限），还可以还原 $\varepsilon(\vec k)\to T_0$ 的 atomic limit。 此时解出

> **【Hubbard 解（更晚截断）】**
> 
> $$\Sigma_\sigma(E)=U\langle n_{-\sigma}\rangle\frac{E+\mu-T_0}{E+\mu-U\big(1-\langle n_{-\sigma}\rangle\big)-T_0}\ \in\mathbb R,$$
> 
> $$\text{GF:}\quad G_{\vec k\sigma}(E)=\hbar\big[E-\big(\varepsilon(\vec k)-\mu+\Sigma_\sigma(E)\big)\big]^{-1},\qquad \text{DOS:}\quad \rho_\sigma(E)=\rho_0\big(E-\Sigma_\sigma(E-\mu)\big).$$
>

此时 $E-\Sigma_\sigma(E-\mu)$ 有极点 $\Rightarrow$ band splitting（Chap. 3 末尾提到）。

但此时与 reality 仍有偏离：

- reality：$U/\text{band width}\downarrow$ $\Rightarrow$ overlapping subband；

- theory here：never overlap，since $E-\Sigma_\sigma(E-\mu)$ 一直有极点。

**因为我们在平带 $W\to0$ 极限下计算，故 $U/W\sim1$ 时将失效。**

## 4.1.4　The Interpolation Method（插值法）

观察 single particle 情形：

$$
\mathcal H_0=\sum_{\vec k\sigma}\big(\varepsilon(\vec k)-\mu\big)a^\dagger_{\vec k\sigma}a_{\vec k\sigma}\equiv\sum_{ij\sigma}(T_{ij}-\mu\delta_{ij})\,a^\dagger_{i\sigma}a_{j\sigma}.
$$

- atomic limit：$\mathcal H_{00}=\sum_{i\sigma}(T_0-\mu)\,a^\dagger_{i\sigma}a_{i\sigma}$，对应 single-particle GF 为 centroid GF： $G_{00\sigma}(E)=\hbar\,(E-T_0+\mu)^{-1}$。

- 一般 single particle GF：

$$
G^{(0)}_{\vec k\sigma}(E)=\hbar\big(E-\varepsilon(\vec k)+\mu\big)^{-1}=\hbar\big(\hbar G_{00\sigma}^{-1}(E)+T_0-\varepsilon(\vec k)\big)^{-1}.
$$

$\Downarrow$ 推广：

> **【插值法】**
> 
> $$G_{\vec k\sigma}(E)=\hbar\big[\hbar G_{0\sigma}^{-1}(E)+T_0-\varepsilon(\vec k)\big]^{-1},$$
>
> 其中 $G_{0\sigma}$ 为 atomic limit 的 GF。对应 QP DOS
> 
> $$\rho_\sigma(E)=\rho_0\big[\hbar G_{0\sigma}^{-1}(E-\mu)+T_0\big].$$
>

用到 Hubbard Model 中：

$$
\begin{aligned}
\hbar G_{0\sigma}^{-1}(E)&=(E-T_0+\mu)\left(1-\frac{U\langle n_{-\sigma}\rangle}{E-T_0+\mu-U\big(1-\langle n_{-\sigma}\rangle\big)}\right)=E+\mu-T_0-\Sigma_\sigma(E),\\
G_{\vec k\sigma}(E)&=\hbar\big[E+\mu-\varepsilon(\vec k)-\Sigma_\sigma(E)\big]^{-1}.
\end{aligned}
$$

在 band limit & atomic limit 均成立。

## 4.1.5　Method of Moments

Stoner：too weak；Hubbard solution：too restrictive。

> **【Spectral Moments】**
> 
> $$M^{(n)}_{\vec k\sigma}=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,E^n\,S_{\vec k\sigma}(E),\qquad n=0,1,2,\dots$$
>
> 另一方面有
> 
> $$M^{(n)}_{\vec k\sigma}=\frac1N\sum_{ij}e^{-i\vec k\cdot(\vec R_i-\vec R_j)}\Big\langle\Big[\big[\cdots[a_{i\sigma},\mathcal H]_-,\cdots,\mathcal H\big]_-,\ \big[\mathcal H,\cdots,[\mathcal H,a^\dagger_{j\sigma}]_-\cdots\big]_-\Big]_+\Big\rangle .$$
>

后者可严格计算，但一般仅能算前 $n$ 个（有限）（反映 $S_{\vec k\sigma}(E)$ 的信息？）

假设 $S_{\vec k\sigma}(E)$ 的函数形式（$n$ 个参数）$\Rightarrow$ 自洽方程 $M^{(n)}_{\vec k\sigma}=\frac1\hbar\int_{-\infty}^{+\infty}dE\,E^nS_{\vec k\sigma}(E)$，求解待定参数。

**例 2** Hubbard Model　 采用

$$
S_{\vec k\sigma}(E)=\hbar\sum_{j=1}^{n_0}\alpha_{j\sigma}(\vec k)\,\delta\big(E+\mu-E_{j\sigma}(\vec k)\big)
$$

的函数形式，$n_0$ 为 quasi-particle poles 个数。对于 Hubbard Model，一般分裂为 2 个 band $\Rightarrow$ 待定参数（$n_0=2$）有 $\{\alpha_{j\sigma}(\vec k),E_{j\sigma}(\vec k)\}_{j=1}^{n_0}$，共 $2n_0=4$ 个。 则用上面的对易子表达式求前 4 个 moment，列自洽方程求解即可。

## 4.1.6　Exactly Half-filled System

![图 4](/posts/many-body-note-3/fig_4.png)

**Q：** Half-filled Hubbard Model $\approx$ Heisenberg Model？**（特别是 AFM Ground State）**

在 localized half-filling 基础上作 perturbation（$n=1$，$U/W\gg1$）：

$$
H=H_0+H_1,\qquad H_0=T_0\sum_{i\sigma}n_{i\sigma}+\frac12U\sum_{i\sigma}n_{i\sigma}n_{i-\sigma},\qquad H_1=\sum_{ij\sigma}^{i\neq j}T_{ij}\,a^\dagger_{i\sigma}a_{j\sigma}.
$$

$d$：number of doubly occupied sites $\Rightarrow$ 对应很多（对 $H_0$ 而言）degenerate configuration，用希腊字母 $\alpha,\beta,\gamma$ 标记 $|d\alpha\rangle$：

$$
H_0|d\alpha\rangle^{(0)}=E^{(0)}_d|d\alpha\rangle^{(0)}=(NT_0+dU)\,|d\alpha\rangle^{(0)} .
$$

$n=1$ exactly half-filled $\Rightarrow$ $d=0$，$|0\alpha\rangle^{(0)}$，$2^N$-degeneracy。

**1st order degenerate perturbation theory：**

$$
\det\Big({}^{(0)}\langle0\alpha'|H_1|0\alpha\rangle^{(0)}-E^{(1)}_0\delta_{\alpha\alpha'}\Big)=0 .
$$

$H_1$ 必然发生

![图 5](/posts/many-body-note-3/fig_5.png)

的 hopping，从 $d=0\Rightarrow d=1$，则 1 阶微扰结果为 0。

**2nd order perturbation theory：**

$$
\sum_\alpha c_\alpha\Big\{\sum_{d,\gamma}^{d\neq0}{}^{(0)}\langle0\alpha'|H_1|d\gamma\rangle^{(0)}\,{}^{(0)}\langle d\gamma|H_1|0\alpha\rangle^{(0)}\frac{1}{E^{(0)}_0-E^{(0)}_d}-E^{(2)}_0\delta_{\alpha\alpha'}\Big\}=0,
$$

其中 $c_\alpha$ 给出 perturbed eigenstate coeff. $\Rightarrow$ effective eigenfunction，对应 $H_{\mathrm{eff}}$ matrix element 为

$$
{}^{(0)}\langle0\alpha'|\,H_1\sum_{d,\gamma}^{d\neq0}\frac{|d\gamma\rangle^{(0)}\,{}^{(0)}\langle d\gamma|}{E^{(0)}_0-E^{(0)}_d}\,H_1|0\alpha\rangle^{(0)}=-\frac1U\,{}^{(0)}\langle0\alpha'|H_1^2|0\alpha\rangle^{(0)} .
$$

分母提出：$E^{(0)}_0-E^{(0)}_1=-U$，$U=E^{(0)}_1-E^{(0)}_0$；求和中 $d=0$ 也不贡献。

令 $P_0$ 为 projection to $d=0$ state，$P_0=\sum_\alpha|0\alpha\rangle^{(0)}\,{}^{(0)}\langle0\alpha|$：

$$
H_{\mathrm{eff}}=P_0\Big(-\frac{H_1^2}{U}\Big)P_0 .
$$

将 $H_1$ 代入：

$$
H_{\mathrm{eff}}=-\frac1UP_0\Big(\sum_{ij\sigma}^{i\neq j}\ \sum_{mn\sigma'}^{m\neq n}T_{ij}T_{mn}\,a^\dagger_{i\sigma}a_{j\sigma}a^\dagger_{m\sigma'}a_{n\sigma'}\Big)P_0 .
$$

$a^\dagger_{i\sigma}a_{j\sigma}a^\dagger_{m\sigma'}a_{n\sigma'}$ 作用前后均在 $d=0$ subspace 中，必须有 $i=n$，$j=m$：

$$
\begin{aligned}
\Rightarrow\ H_{\mathrm{eff}}&=-\frac1UP_0\Big(\sum_{ij\sigma\sigma'}^{i\neq j}T_{ij}T_{ji}\,a^\dagger_{i\sigma}a_{j\sigma}a^\dagger_{j\sigma'}a_{i\sigma'}\Big)P_0\\
&=-\frac1UP_0\Big(\sum_{ij\sigma\sigma'}^{i\neq j}|T_{ij}|^2\,a^\dagger_{i\sigma}a_{i\sigma'}\big(\delta_{\sigma\sigma'}-a^\dagger_{j\sigma'}a_{j\sigma}\big)\Big)P_0 &&\text{（对易关系）}\\
&=-\frac1UP_0\Big(\sum_{ij\sigma}^{i\neq j}|T_{ij}|^2\big(n_{i\sigma}-n_{i\sigma}n_{j\sigma}-a^\dagger_{i\sigma}a_{i-\sigma}a^\dagger_{j-\sigma}a_{j\sigma}\big)\Big)P_0 &&\text{（$\sigma=\sigma'$ \& $\sigma=-\sigma'$）}.
\end{aligned}
$$

Spin operator：$S^z_i=\frac12\sum_\sigma z_\sigma n_{i\sigma}$（$z_\uparrow=+1$，$z_\downarrow=-1$），$S^\sigma_i=a^\dagger_{i\sigma}a_{i-\sigma}$。代入定义：

$$
\begin{aligned}
P_0\big(S^z_iS^z_j\big)P_0&=\frac14\sum_{\sigma\sigma'}z_\sigma z_{\sigma'}P_0(n_{i\sigma}n_{j\sigma'})P_0\\
&=\frac14\sum_\sigma\Big\{\underbrace{P_0(n_{i\sigma}n_{j\sigma})P_0}_{\sigma=\sigma'}-\underbrace{P_0(n_{i\sigma}n_{j-\sigma})P_0}_{\sigma=-\sigma'}\Big\}\\
&=\frac14\sum_\sigma\Big\{P_0(n_{i\sigma}n_{j\sigma})P_0-P_0\big[n_{i\sigma}(1-n_{j\sigma})\big]P_0\Big\} &&\text{（在 }d=0\text{ 的 subspace）}\\
&=\frac12P_0\Big\{\sum_\sigma n_{i\sigma}n_{j\sigma}\Big\}P_0-\frac14P_0\Big\{\sum_\sigma n_{i\sigma}\Big\}P_0\\
&=\frac12P_0\Big\{\sum_\sigma n_{i\sigma}n_{j\sigma}\Big\}P_0-\frac14P_0^2 &&\text{（}d=0\Rightarrow\textstyle\sum_\sigma n_{i\sigma}=1\text{）}.
\end{aligned}
$$

$$
\begin{aligned}
\Rightarrow\ &P_0\Big\{\sum_\sigma n_{i\sigma}n_{j\sigma}\Big\}P_0=P_0\Big\{2S^z_iS^z_j+\tfrac12\Big\}P_0,\\
\Rightarrow\ &P_0\Big\{\sum_\sigma a^\dagger_{i\sigma}a_{i-\sigma}a^\dagger_{j-\sigma}a_{j\sigma}\Big\}P_0=P_0\Big\{\sum_\sigma S^\sigma_iS^{-\sigma}_j\Big\}P_0=P_0\big\{2S^x_iS^x_j+2S^y_iS^y_j\big\}P_0,
\end{aligned}
$$

其中 $S^+_i=S^x_i+iS^y_i$，$S^-_j=S^x_j-iS^y_j$。综上，有

> **【半满 Hubbard 模型的有效哈密顿量】**
> 
> $$H_{\mathrm{eff}}=P_0\Big\{\sum_{ij}^{i\neq j}\frac{|T_{ij}|^2}{U}\big(2\vec S_i\cdot\vec S_j-\tfrac12\big)\Big\}P_0 .$$
>
> 令 $J_{ij}=-2\dfrac{|T_{ij}|^2}{U}<0$，则与 Heisenberg Model 等价：
> 
> $$\mathcal H_H=-\sum_{ij}J_{ij}\,\vec S_i\cdot\vec S_j,\qquad \text{一般 } T_{ij}\neq0 \text{ for } \langle ij\rangle .$$
>

- $H_0$：各 site 有 1 个随意朝向的 spin $\Rightarrow$ GS；

- $H_1$：能 virtual hopping in n.n. 能量更低 $\Rightarrow$ **AFM**。

且 $J_{ij}=-2|T_{ij}|^2/U<0$，也给出 AFM 的 Ground State。

## 参考文献

1. Wolfgang Nolting. *Fundamentals of Many-body Physics: Principles and Methods*. Berlin: Springer, 2009. Ch. 4.1 (Electrons in solids).
