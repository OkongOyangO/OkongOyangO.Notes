---
title: "😫量子多体note(5)｜多体系统正则形式和路径积分形式的Wick定理以及费曼图"
date: 2022-04-28T18:21:50+08:00
draft: false
math: true
tags: ["Many-Body Physics", "Green's Function", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Wick定理和Feynman图不仅可以用在量子场论中，还能用于凝聚态的多体系统中。类似量子场论的canonical formalism和path integral formalism，多体系统也有这两种formalism及其对应的Wick定理和Feynman rule，由于多体系统中有更丰富的相互作用形式和散射形式，也有更丰富的Feynman Diagram及Feynman rule。

<!--more-->

这次参考了Roger Melko的网课（路径积分）和Wolfgang的第五章（正则形式）

挂一个dl [@東雲正樹](https://www.zhihu.com/people/addf05a0e14de70d36baf1223c0a01e6) 的回答：

[谁能给我解释一下传播子吗？它具体是怎样的一个概念呢？](https://www.zhihu.com/question/266435083/answer/2447183807)

**手写原稿 PDF：**[manybody_05_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_05/manybody_05_handwritten.pdf)

**LaTeX 排版 PDF：**[manybody_05_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_05/manybody_05_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/506779939>

---

## 1　Perturbation Theory at $T=0$

之前的 GF method 利用 EOM、spectral theorem 以及各种近似，避免直接对 $\langle\cdots\rangle=\frac1Z\operatorname{Tr}\big(e^{-\beta\mathcal H}\cdots\big)$ 进行求解。 **微扰论**（perturbation theory）：在 free theory 的基础上，做微扰展开，严格求解；特别是利用 **费曼图**（Feynman diagram） 简化过程。

对于 $T=0$：$\langle\cdots\rangle\Rightarrow\langle E_0|\cdots|E_0\rangle$。此处 $|E_0\rangle$ 为 interacting GS，记 $|\eta_0\rangle$ 为 free theory GS。

## 如何处理 interacting GS？

$$
\mathcal H=\mathcal H_0+V,\qquad \mathcal H_0:\ \text{free theory},\quad V:\ \text{interaction}.
$$

$\mathcal H_0$ 一般可严格求解：$\mathcal H_0|\eta_n\rangle=\eta_n|\eta_n\rangle$。我们想找到 interacting $\mathcal H$ 的基态 $|E_0\rangle$。

$$
\langle\eta_0|V|E_0\rangle=\langle\eta_0|\mathcal H-\mathcal H_0|E_0\rangle=(E_0-\eta_0)\langle\eta_0|E_0\rangle
$$

要求 $\langle\eta_0|E_0\rangle$ 非零，否则非微扰。于是

> **【Level shift】**
> 
> $$\Delta E_0\equiv E_0-\eta_0=\frac{\langle\eta_0|V|E_0\rangle}{\langle\eta_0|E_0\rangle}.$$
>

定义 **投影算符**（projector）：$P_0=|\eta_0\rangle\langle\eta_0|$，$Q_0=1-P_0=\sum_{n=1}^\infty|\eta_n\rangle\langle\eta_n|$。

$\forall D$ s.t. $D\neq\eta_n$（$\forall n$）：

$$
(D-\mathcal H_0)|E_0\rangle=(D-\mathcal H+V)|E_0\rangle=(D-E_0+V)|E_0\rangle
\quad\Rightarrow\quad |E_0\rangle=\frac{1}{D-\mathcal H_0}(D-E_0+V)|E_0\rangle .
$$

又 $|E_0\rangle=(P_0+Q_0)|E_0\rangle=|\eta_0\rangle\langle\eta_0|E_0\rangle+Q_0|E_0\rangle$。定义

$$
{}|\tilde E_0\rangle=\frac{|E_0\rangle}{\langle\eta_0|E_0\rangle}=\underbrace{|\eta_0\rangle}_{\text{原先 GS}}+\underbrace{Q_0|\tilde E_0\rangle}_{\text{变化部分}},
$$

把上面的 $|E_0\rangle$ 表达式代入（有 $[P_0,\mathcal H_0]_-=0$，$[Q_0,\mathcal H_0]_-=0$），从而

$$
{}|\tilde E_0\rangle=|\eta_0\rangle+\frac{1}{D-\mathcal H_0}Q_0(D-E_0+V)|\tilde E_0\rangle \qquad\text{（可迭代）}.
$$

展开，逐级逼近 $|\tilde E_0\rangle$：

> **【$|\tilde E_0\rangle$ 与 level shift 的展开】**
> 
> $$|\tilde E_0\rangle=\sum_{m=0}^\infty\Big\{\frac{1}{D-\mathcal H_0}Q_0(D-E_0+V)\Big\}^m|\eta_0\rangle,$$
> 
> $$\Delta E_0=\langle\eta_0|V|\tilde E_0\rangle=\sum_{m=0}^\infty\langle\eta_0|V\Big\{\frac{1}{D-\mathcal H_0}Q_0(D-E_0+V)\Big\}^m|\eta_0\rangle .$$
>

1.  **Schrödinger’s perturbation theory**：$D=\eta_0$。若 $V=\lambda v$，$\lambda\sim$ coupling constant，则 $\Delta E^{(m)}\sim\lambda^{m+1}$。 但每项均含有更高阶项，这对求和不利。

2.  **Brillouin–Wigner perturbation theory**：$D=E_0$，

$$
{}|\tilde E_0\rangle=\sum_{m=0}^\infty\Big\{\frac{1}{E_0-\mathcal H_0}Q_0V\Big\}^m|\eta_0\rangle,\qquad
         \Delta E_0=\sum_{m=0}^\infty\langle\eta_0|V\Big\{\frac{1}{E_0-\mathcal H_0}Q_0V\Big\}^m|\eta_0\rangle .
$$

一样的问题。

## 1.1　Adiabatically switch on the interaction

$$
\mathcal H_\alpha=\mathcal H_0+Ve^{-\alpha|t|},\qquad \alpha>0 .
$$

$\alpha\to0^+$ 时基本为 steady 的 interaction theory。

**Dirac picture.**

$$
V_D(t)e^{-\alpha|t|}=e^{\frac{i}{\hbar}\mathcal H_0t}\,V\,e^{-\frac{i}{\hbar}\mathcal H_0t}\exp(-\alpha|t|)\qquad\text{（}\alpha\text{ 为 const，可对易）},
$$

$$
U_\alpha^D(t,t_0)=\sum_{n=0}^\infty\frac{1}{n!}\Big(-\frac{i}{\hbar}\Big)^n\int_{t_0}^t\!\!\cdots\!\int_{t_0}^t dt_1\cdots dt_n\,e^{-\alpha(|t_1|+\cdots+|t_n|)}\,
  \mathcal T_D\{V_D(t_1)\cdots V_D(t_n)\},
$$

$$
{}|\psi_\alpha^D(t)\rangle=U_\alpha^D(t,t_0)|\psi_\alpha^D(t_0)\rangle .
$$

$\alpha\to0$ 为绝热过程，应有 $|\psi_\alpha^D(-\infty)\rangle=|\eta_0\rangle\ \xrightarrow{\ \alpha\to0^+\ }\ |\psi_\alpha^D(0)\rangle=|E_0\rangle$ （no band crossing）assumption。

> **【Gell-Mann–Low theorem】**
> 
> $$\lim_{\alpha\to0}\frac{U_\alpha^D(0,-\infty)|\eta_0\rangle}{\langle\eta_0|U_\alpha^D(0,-\infty)|\eta_0\rangle}=\lim_{\alpha\to0}\frac{|\psi_\alpha^D(0)\rangle}{\langle\eta_0|\psi_\alpha^D(0)\rangle}\quad\text{为 }\mathcal H\text{ 的本征态}.$$
>

由上面的 assumption，此本征态 $\propto|E_0\rangle$（基态），记为

$$
\frac{|\psi_\alpha^D(0)\rangle}{\langle\eta_0|\psi_\alpha^D(0)\rangle}=|\tilde E_0\rangle .
$$

同理，也可以反向利用，得

$$
{}|\tilde E_0'\rangle\equiv\lim_{\alpha\to0}\frac{U_\alpha^D(0,+\infty)|\eta_0\rangle}{\langle\eta_0|U_\alpha^D(0,+\infty)|\eta_0\rangle}.
$$

由于 $|E_0\rangle$ 本身 phase arbitrary $\Rightarrow$ 不妨令 $|\tilde E_0\rangle=|\tilde E_0'\rangle$。 下面利用这些 $|\tilde E_0\rangle$ 表达式来给出各种 correlation / GF。归一化：

$$
{}|E_0\rangle=\frac{|\tilde E_0\rangle}{\langle\tilde E_0|\tilde E_0\rangle^{1/2}}=\frac{|\tilde E_0'\rangle}{\langle\tilde E_0'|\tilde E_0'\rangle^{1/2}} .
$$

**期望值.**

$$
\begin{aligned}
A^H_\alpha(t)&=U^S_\alpha(0,t)\,A^S_\alpha\,U^S_\alpha(t,0)
 =U^S_\alpha(0,t)\big(e^{-\frac{i}{\hbar}\mathcal H_0t}A^D_\alpha e^{\frac{i}{\hbar}\mathcal H_0t}\big)U^S_\alpha(t,0)\\
&=U^D_\alpha(0,t)\,A^D_\alpha(t)\,U^D_\alpha(t,0),
\end{aligned}
$$

$$
\begin{aligned}
\langle E_0|A^H(t)|E_0\rangle&=\frac{\langle\tilde E_0|A^H_{\alpha\to0}(t)|\tilde E_0\rangle}{\langle\tilde E_0|\tilde E_0\rangle}
=\frac{\langle\tilde E_0'|A^H_{\alpha\to0}(t)|\tilde E_0\rangle}{\langle\tilde E_0'|\tilde E_0\rangle}\\
&=\lim_{\alpha\to0}\frac{\langle\eta_0|U^D_\alpha(+\infty,0)\,A^H_\alpha(t)\,U^D_\alpha(0,-\infty)|\eta_0\rangle}{\langle\eta_0|U^D_\alpha(+\infty,0)U^D_\alpha(0,-\infty)|\eta_0\rangle}\\
&=\lim_{\alpha\to0}\frac{\langle\eta_0|U^D_\alpha(+\infty,t)\,A^D_\alpha(t)\,U^D_\alpha(t,-\infty)|\eta_0\rangle}{\langle\eta_0|U^D_\alpha(+\infty,-\infty)|\eta_0\rangle},
\end{aligned}
$$

其中代入了 $A^H_\alpha(t)=U^D_\alpha(0,t)A^D_\alpha(t)U^D_\alpha(t,0)$ 与 $U^D_\alpha(+\infty,0)U^D_\alpha(0,-\infty)=U^D_\alpha(+\infty,-\infty)$。类似可证

$$
\langle E_0|A^H(t)B^H(t')|E_0\rangle=\lim_{\alpha\to0}\frac{\langle\eta_0|U^D_\alpha(\infty,t)A^D(t)U^D_\alpha(t,t')B^D(t')U^D_\alpha(t',-\infty)|\eta_0\rangle}{\langle\eta_0|U^D_\alpha(+\infty,-\infty)|\eta_0\rangle}.
$$

与 QFT 中一致，将 $U^D_\alpha$ 用 Dyson eqn. 以及 time order operator 形式写出，则可以用 Wick’s theorem 计算 contraction，也可以画 Feynman diagram。

此处我们写出展开的结果（for one-particle causal GF（Feynman propagator），$T=0$）：

> **【Causal GF 的微扰展开】**
> 
> $$\begin{aligned} iG^{c}_{k\sigma}(t,t')=\lim_{\alpha\to0}\frac{1}{\langle\eta_0|S_\alpha|\eta_0\rangle}\sum_{\nu=0}^\infty\frac{1}{\nu!}\Big(-\frac{i}{\hbar}\Big)^\nu &\int_{-\infty}^{+\infty}\!\!\cdots\!\int_{-\infty}^{+\infty}dt_1\cdots dt_\nu\,e^{-\alpha(|t_1|+\cdots+|t_\nu|)}\\ &\times\langle\eta_0|\mathcal T_\varepsilon\{V(t_1)\cdots V(t_\nu)a_{k\sigma}(t)a^\dagger_{k\sigma}(t')\}|\eta_0\rangle . \end{aligned}$$
>

## 1.2　Wick’s theorem

考虑 **两体相互作用**（2-body interaction）：

$$
V(t)=\frac12\sum_{\substack{kl\\mn}}v(kl;mn)\,a_k^\dagger(t)a_l^\dagger(t)a_m(t)a_n(t),
$$

$t$ 为 Dirac picture，因为 Heisenberg 严格算不了。

$$
a_k(t)=\exp\Big(\frac{i}{\hbar}\mathcal H_0t\Big)a_k\exp\Big(-\frac{i}{\hbar}\mathcal H_0t\Big)=\exp\Big(-\frac{i}{\hbar}(\varepsilon(k)-\mu)t\Big)a_k,
$$

$$
a_k^\dagger(t)=\exp\Big(\frac{i}{\hbar}(\varepsilon(k)-\mu)t\Big)a_k^\dagger .
$$

有了 5.1 节的展开，现需要求形如

$$
\langle\eta_0|\mathcal T_\varepsilon\{\underbrace{a^\dagger_{k_1}(t_1)a^\dagger_{l_1}(t_1)a_{m_1}(t_1)a_{n_1}(t_1)}_{V_D(t_1)}\cdots
$$

$$
\cdots\underbrace{a^\dagger_{k_n}(t_n)a^\dagger_{l_n}(t_n)a_{m_n}(t_n)a_{n_n}(t_n)}_{V_D(t_n)}\,a_{k\sigma}(t)a^\dagger_{k\sigma}(t')\}|\eta_0\rangle
$$

的量。

考虑 free GS 为 **Fermi 球**（Fermi sphere）。令

$$
\gamma^\dagger_{k\sigma}=\begin{cases}a^\dagger_{k\sigma}, & |k|>k_F\\ a_{k\sigma}, & |k|\le k_F\end{cases}\ \ \text{（激发产生）},\qquad
\gamma_{k\sigma}=\begin{cases}a_{k\sigma}, & |k|>k_F\\ a^\dagger_{k\sigma}, & |k|\le k_F\end{cases}\ \ \text{（激发湮灭）}.
$$

为了定义 contraction 的规范：激发产生在左，激发湮灭在右。则有 $\forall k,\sigma$：$\gamma_{k\sigma}|\eta_0\rangle=0$，$|\eta_0\rangle$ 为 **Fermi 真空**（Fermi vacuum）。 这样便可以类似 QFT，引入 normal ordering $\gamma^\dagger\gamma^\dagger\cdots\gamma\gamma$ 以及 Wick’s theorem。

> **【Contraction】**
> 
> $$\underbrace{A(t)B(t')}\equiv\mathcal T_\varepsilon\{A(t)B(t')\}-\mathcal N\{A(t)B(t')\}.$$
>

从而有

$$
\underbrace{\gamma_k(t)\gamma^\dagger_{k'}(t')}=\begin{cases}\gamma_k(t)\gamma^\dagger_{k'}(t')+\gamma^\dagger_{k'}(t')\gamma_k(t), & t>t'\\ 0, & t< t'\end{cases},
$$

$$
\underbrace{\gamma^\dagger_{k'}(t')\gamma_k(t)}=\begin{cases}-\gamma_k(t)\gamma^\dagger_{k'}(t')-\gamma^\dagger_{k'}(t')\gamma_k(t), & t>t'\\ 0, & t< t'\end{cases}.
$$

由于 $\gamma$ 的 time dependence is trivial，上述 contraction 在 $k\neq k'$ 时 vanish。来考查 $k=k'$ 的情形：

$|k|>k_F$：

$$
\underbrace{a_k(t)a^\dagger_{k'}(t')}=\delta_{kk'}\begin{cases}\exp\big[-\frac{i}{\hbar}(\varepsilon(k)-\mu)(t-t')\big], & t>t'\\ 0, & t< t'\end{cases},
$$

$$
\underbrace{a^\dagger_{k'}(t')a_k(t)}=\delta_{kk'}\begin{cases}-\exp\big[-\frac{i}{\hbar}(\varepsilon(k)-\mu)(t-t')\big], & t>t'\\ 0, & t< t'\end{cases}.
$$

$|k|\le k_F$：注意此时 normal ordering 按照 $\gamma,\gamma^\dagger$ 来定义，$|k|\le k_F$ 的 normal order 为 $aa^\dagger$。

$$
\underbrace{a_k(t)a^\dagger_{k'}(t')}=\delta_{kk'}\begin{cases}0, & t>t'\\ -\exp\big[-\frac{i}{\hbar}(\varepsilon(k)-\mu)(t-t')\big], & t< t'\end{cases},
$$

$$
\underbrace{a^\dagger_{k'}(t')a_k(t)}=\delta_{kk'}\begin{cases}0, & t>t'\\ \exp\big[-\frac{i}{\hbar}(\varepsilon(k)-\mu)(t-t')\big], & t< t'\end{cases}.
$$

与 free causal GF 对比：

> **【Free causal GF 与 contraction】**
> 
> $$iG^{0,c}_{k\sigma}(t-t')=\Big\{\theta(t-t')\big(1-\langle n_{k\sigma}\rangle^{(0)}\big)-\theta(t'-t)\langle n_{k\sigma}\rangle^{(0)}\Big\}\exp\Big[-\frac{i}{\hbar}(\varepsilon(k)-\mu)(t-t')\Big],$$
> 
> $$\underbrace{a_k(t)a^\dagger_k(t')}=iG^{0,c}_k(t-t'),\qquad \underbrace{a^\dagger_k(t')a_k(t)}=-iG^{0,c}_k(t-t').$$
>

最终还是用 $a,a^\dagger$ 的形式写 $\langle\eta_0|\cdots aa^\dagger\cdots|\eta_0\rangle$，但 contraction 的 normal ordering 由 $\gamma\gamma^\dagger$ 定义：（激发产生 $\cdots$）（激发湮灭 $\cdots$）的 normal ordering，对于 Fermi vacuum。

再来考虑同时性的问题：定义 $\mathcal T_\varepsilon$ 的作用为 $t_{\text{湮灭}}-t_{\text{产生}}=0^-$，

$$
\underbrace{a_k(t)a^\dagger_k(t)}=iG^{0,c}_k(0^-),\qquad \underbrace{a^\dagger_k(t)a_k(t)}=-iG^{0,c}_k(0^-)
\qquad\Rightarrow\qquad iG^{0,c}_k(0^-)=-\langle n_k\rangle^{(0)} .
$$

> **【Wick’s theorem】**
> 
> $$\mathcal T_\varepsilon(UVW\cdots XYZ)=\mathcal N\{UVW\cdots XYZ+\text{all possible contractions}\}.$$
>

**例 1**　 以四个场为例（原稿此处为贴图，收缩以括线标出；这里把每个收缩直接写成传播子 $D_F(x_i-x_j)$，$\mathcal N\{\cdots\}$ 中只留未收缩的场）：

$$
\begin{aligned}
\mathcal T\{\phi_1\phi_2\phi_3\phi_4\}=\mathcal N\{\phi_1\phi_2\phi_3\phi_4\}
&+D_F(x_1-x_2)\mathcal N\{\phi_3\phi_4\}+D_F(x_1-x_3)\mathcal N\{\phi_2\phi_4\}\\
&+D_F(x_1-x_4)\mathcal N\{\phi_2\phi_3\}+D_F(x_2-x_3)\mathcal N\{\phi_1\phi_4\}\\
&+D_F(x_2-x_4)\mathcal N\{\phi_1\phi_3\}+D_F(x_3-x_4)\mathcal N\{\phi_1\phi_2\}\\
&+D_F(x_1-x_2)D_F(x_3-x_4)+D_F(x_1-x_3)D_F(x_2-x_4)\\
&+D_F(x_1-x_4)D_F(x_2-x_3).
\end{aligned}
$$

对费米子还需考虑 fermionic anticommutation：仅 $\underbrace{aa^\dagger}$ 给出 $iG_0$，$\underbrace{a^\dagger a}$ 用一次反对易；其余 contraction vanish。

## 1.3　Feynman diagrams

Wick theorem 给出微扰展开各项的计算方法——找出所有可能的 contraction。先来求 **真空振幅**（vacuum amplitude） $\langle\eta_0|U_\alpha(t,t')|\eta_0\rangle$。

**Perturbation expansion for vacuum amplitude.** 微扰展开：

$$
\langle\eta_0|U_\alpha(t,t')|\eta_0\rangle=1+\sum_{n=1}^\infty\langle\eta_0|U^{(n)}_\alpha(t,t')|\eta_0\rangle,
$$

$$
\langle\eta_0|U^{(n)}_\alpha(t,t')|\eta_0\rangle=\frac{1}{n!}\Big(-\frac{i}{\hbar}\Big)^n\int_{t'}^t\!\!\cdots\!\int_{t'}^t dt_1\cdots dt_n\,e^{-\alpha(|t_1|+\cdots+|t_n|)}
\langle\eta_0|\mathcal T_\varepsilon\{V(t_1)\cdots V(t_n)\}|\eta_0\rangle .
$$

把 $V(t)=\frac12\sum_{klmn}v(kl;mn)a_k^\dagger(t)a_l^\dagger(t)a_m(t)a_n(t)$ 记为

$$
V(t_1)=\frac12\sum_{\substack{kl\\mn}}v(kl;mn)\int_{-\infty}^{+\infty}dt_1'\,\delta(t_1-t_1')\,a_k^\dagger(t_1)a_l^\dagger(t_1')a_m(t_1')a_n(t_1).
$$

**一阶展开：**

$$
\begin{aligned}\langle\eta_0|U^{(1)}_\alpha(t,t')|\eta_0\rangle=-\frac{i}{2\hbar}&\int_{t'}^t dt_1\,e^{-\alpha|t_1|}\sum_{klmn}\int_{-\infty}^{+\infty}dt_1'\,\delta(t_1-t_1')\\
&\times v(kl;mn)\langle\eta_0|\mathcal T_\varepsilon\{a_k^\dagger(t_1)a_l^\dagger(t_1')a_m(t_1')a_n(t_1)\}|\eta_0\rangle .\end{aligned}
$$

利用 Wick’s theorem 可求 $\langle\eta_0|\mathcal T_\varepsilon\{\cdots\}|\eta_0\rangle$：只有两种完全收缩——(i) $a_k^\dagger(t_1)$ 与 $a_n(t_1)$、$a_l^\dagger(t_1')$ 与 $a_m(t_1')$；(ii) $a_k^\dagger(t_1)$ 与 $a_m(t_1')$、$a_l^\dagger(t_1')$ 与 $a_n(t_1)$（交叉，多一个负号）：

$$
\begin{aligned}
\langle\eta_0|\mathcal T_\varepsilon\{\cdots\}|\eta_0\rangle
&=\big(\underbrace{-iG^{0,c}_k(0^-)}_{\langle n_k\rangle^{(0)}}\delta_{kn}\big)\big(\underbrace{-iG^{0,c}_l(0^-)}_{\langle n_l\rangle^{(0)}}\delta_{lm}\big)
-\big(-iG^{0,c}_k(t_1'-t_1)\delta_{km}\big)\big(-iG^{0,c}_l(t_1-t_1')\delta_{ln}\big).
\end{aligned}
$$

再代入一阶项：

$$
\langle\eta_0|U^{(1)}_\alpha(t,t')|\eta_0\rangle=-\frac{i}{2\hbar}\int_{t'}^t dt_1\,e^{-\alpha|t_1|}\sum_{k,l}\langle n_k\rangle^{(0)}\langle n_l\rangle^{(0)}\big(v(kl;lk)-v(kl;kl)\big).
$$

**想用 Feynman diagram 表示：① vertex Feynman rule**

![图 1](/posts/many-body-note-5/fig_1.png)

 产生，

![图 2](/posts/many-body-note-5/fig_2.png)

 湮灭。

![图 3](/posts/many-body-note-5/fig_3.png)

$\Leftarrow$ 此为未作 contraction（用实线连接）的 graph。物理图像清晰。  
其有系数 $\delta(t_i-t_i')\times v(kl;mn)$，因为虚线代表的相互作用是瞬时的，仅为系数； 代表含 $a_k^\dagger(t_i)a_n(t_i)\,a_l^\dagger(t_i')a_m(t_i')$ 的项。

### 现在规定 contraction 的 Feynman rule

总是假定有从左到右的时间轴 $t$！用实线连接 vertex 代表 contraction。

**① Propagating lines**（来观察部分 Feynman diagram）

![图 4](/posts/many-body-note-5/fig_4.png)

![图 5](/posts/many-body-note-5/fig_5.png)

两者均已通过各种反对易换到此位置；$\delta_{k_in_j}$：类似 QFT，要求动量守恒。中间粗线为顺势画上的 contraction 箭头，因为 $\underbrace{aa}$、$\underbrace{a^\dagger a^\dagger}$ 总是 vanish。

**② Non-propagating lines**

![图 6](/posts/many-body-note-5/fig_6.png)

$\Longleftrightarrow\quad \underbrace{a^\dagger_{k_i}(t_i)a_{n_i}(t_i)}=-iG^{0,c}_{k_i}(0^-)\,\delta_{k_in_i}=\langle n_{k_i}\rangle^{(0)}\delta_{k_in_i}$

事实上 bubble 上的箭头是多余的。这个图 Wolfgang 好像没写清楚 $n_i$ 哪来的。

![图 7](/posts/many-body-note-5/fig_7.png)

$\Longleftrightarrow\quad \underbrace{a^\dagger_{k_i}(t_i)a_{m_i}(t_i')}=-iG^{0,c}_{k_i}(0^-)\,\delta_{k_im_i}=\langle n_{k_i}\rangle^{(0)}\delta_{k_im_i}$

![图 8](/posts/many-body-note-5/fig_8.png)

$\Longleftrightarrow\quad \underbrace{a_{n_i}(t_i)a^\dagger_{l_i}(t_i')}=iG^{0,c}_{n_i}(0^-)\,\delta_{n_il_i}=-\langle n_{l_i}\rangle^{(0)}\delta_{l_in_i}$

总是把 $t$ 放在 $t'$ 前：$t\to t'\Rightarrow a^\dagger a$；$t'\to t\Rightarrow aa^\dagger$。

一阶项仅含一个 相互作用（vertex），从而实线连接只可能是 或 ， 均为 non-propagating line。

$$
\langle\eta_0|U^{(1)}_\alpha(t,t')|\eta_0\rangle=-\frac{i}{2\hbar}\int_{t'}^t dt_1\,e^{-\alpha|t_1|}\int_{-\infty}^{+\infty}dt_1'\,\delta(t_1-t_1')\sum_{klmn}\{\,\text{(a)}+\text{(b)}\,\},
$$

![图 9](/posts/many-body-note-5/fig_9.png)

它们分别对应 $\langle\eta_0|\mathcal T_\varepsilon\{a_k^\dagger(t_1)a_l^\dagger(t_1')a_m(t_1')a_n(t_1)\}|\eta_0\rangle$ 的两种完全收缩： (a) $a_l^\dagger(t_1')$–$a_m(t_1')$、$a_k^\dagger(t_1)$–$a_n(t_1)$；(b) $a_k^\dagger(t_1)$–$a_m(t_1')$、$a_l^\dagger(t_1')$–$a_n(t_1)$。逐项计算：

$$
\begin{aligned}
\sum_{mn}\text{(a)}&=\sum_{mn}\big(-iG^{0,c}_k(0^-)\delta_{nk}\big)\big(-iG^{0,c}_l(0^-)\delta_{ml}\big)v(kl;mn)=\big(-iG^{0,c}_k(0^-)\big)\big(-iG^{0,c}_l(0^-)\big)v(kl;lk),\\
\sum_{mn}\text{(b)}&=\sum_{mn}\big(-iG^{0,c}_k(0^-)\delta_{km}\big)\big(iG^{0,c}_l(0^-)\delta_{ln}\big)v(kl;kl)=\big(-iG^{0,c}_k(0^-)\big)\big(iG^{0,c}_l(0^-)\big)v(kl;kl).
\end{aligned}
$$

因此

$$
\Rightarrow\ \langle\eta_0|U^{(1)}_\alpha(t,t')|\eta_0\rangle=-\frac{i}{2\hbar}\int_{t'}^t dt_1\,e^{-\alpha|t_1|}\int_{-\infty}^{+\infty}dt_1'\,\delta(t_1-t_1')\sum_{kl}\{\,\text{(a)}+\text{(b)}\,\},
$$

其中 (a)、(b) 的线上动量已按 $\delta$ 换成 $k,l$（(a) 上环 $l$、下环 $k$；(b) 左半圆 $l$、右半圆 $k$）。

**$n$ vertices 的计数.**

$$
n\text{ vertices}\ \Rightarrow\ \begin{matrix}2n\ \text{out-going}\\ 2n\ \text{in-going}\end{matrix}
\ \overset{\text{确定一组 in-out}}{\underset{\text{有 }2n\text{ 个选择}}{\Longrightarrow}}\ \begin{matrix}2n-1\ \text{out-going}\\ 2n-1\ \text{in-going}\end{matrix}\ \Rightarrow\cdots
$$

$$
n\text{ vertices}\ \Rightarrow\ (2n)!\ \text{different graphs for the vacuum amplitude}.
$$

但并非需要将每一个均画出并计算：因为之后会对 momenta 求和、对 $t$ 积分，故仅在 time arrangement 上不同的 diagram 事实上相同。

**例 2** （2 阶项的计算）

$$
\begin{aligned}\langle\eta_0|U^{(2)}_\alpha(t,t')|\eta_0\rangle=\frac{1}{2^2\,2!}\Big(-\frac{i}{\hbar}\Big)^2&\int_{t'}^t\!\!\cdots\!\int_{t'}^t dt_1dt_1'dt_2dt_2'\,e^{-\alpha(|t_1|+|t_2|)}\delta(t_1-t_1')\delta(t_2-t_2')\\
&\times\sum_{\substack{k_1l_1\\m_1n_1}}\sum_{\substack{k_2l_2\\m_2n_2}}v(k_1l_1;m_1n_1)\,v(k_2l_2;m_2n_2)\,\langle\eta_0|\mathcal T_\varepsilon\{(2)\}|\eta_0\rangle,\end{aligned}
$$

其中 $(2)=a^\dagger_{k_1}(t_1)a^\dagger_{l_1}(t_1')a_{m_1}(t_1')a_{n_1}(t_1)\,a^\dagger_{k_2}(t_2)a^\dagger_{l_2}(t_2')a_{m_2}(t_2')a_{n_2}(t_2)$。

**Total pairing of $\langle\eta_0|\mathcal T_\varepsilon\{(2)\}|\eta_0\rangle$.** 每个 $a^\dagger$ 必须与一个 $a$ 收缩，共 $4!=24$ 种完全配对。 记 $(k_1m_1)$ 表示 $a^\dagger_{k_1}$ 与 $a_{m_1}$ 收缩： （原稿此处为贴图，以括线图列出 1)–24)；这里改为列出全部配对。1)、2) 与贴图一致，其余编号顺序不一定与贴图相同。）

$$
\begin{array}{lll}
1)\ (k_1m_1)(l_1n_1)(k_2m_2)(l_2n_2) & 2)\ (k_1m_1)(l_1n_1)(k_2n_2)(l_2m_2) & 3)\ (k_1m_1)(l_1m_2)(k_2n_1)(l_2n_2)\\
4)\ (k_1m_1)(l_1m_2)(k_2n_2)(l_2n_1) & 5)\ (k_1m_1)(l_1n_2)(k_2n_1)(l_2m_2) & 6)\ (k_1m_1)(l_1n_2)(k_2m_2)(l_2n_1)\\
7)\ (k_1n_1)(l_1m_1)(k_2m_2)(l_2n_2) & 8)\ (k_1n_1)(l_1m_1)(k_2n_2)(l_2m_2) & 9)\ (k_1n_1)(l_1m_2)(k_2m_1)(l_2n_2)\\
10)\ (k_1n_1)(l_1m_2)(k_2n_2)(l_2m_1) & 11)\ (k_1n_1)(l_1n_2)(k_2m_1)(l_2m_2) & 12)\ (k_1n_1)(l_1n_2)(k_2m_2)(l_2m_1)\\
13)\ (k_1m_2)(l_1m_1)(k_2n_1)(l_2n_2) & 14)\ (k_1m_2)(l_1m_1)(k_2n_2)(l_2n_1) & 15)\ (k_1m_2)(l_1n_1)(k_2m_1)(l_2n_2)\\
16)\ (k_1m_2)(l_1n_1)(k_2n_2)(l_2m_1) & 17)\ (k_1m_2)(l_1n_2)(k_2m_1)(l_2n_1) & 18)\ (k_1m_2)(l_1n_2)(k_2n_1)(l_2m_1)\\
19)\ (k_1n_2)(l_1m_1)(k_2n_1)(l_2m_2) & 20)\ (k_1n_2)(l_1m_1)(k_2m_2)(l_2n_1) & 21)\ (k_1n_2)(l_1n_1)(k_2m_1)(l_2m_2)\\
22)\ (k_1n_2)(l_1n_1)(k_2m_2)(l_2m_1) & 23)\ (k_1n_2)(l_1m_2)(k_2m_1)(l_2n_1) & 24)\ (k_1n_2)(l_1m_2)(k_2n_1)(l_2m_1)
\end{array}
$$

**Translation in Feynman diagram**（以 1)、2) 为例）：

![图 10](/posts/many-body-note-5/fig_10.png)

## 路径积分形式

**Many-body coherent state** is just a *product* of single particle coherent states：

$$
{}|g\rangle=\prod_{i=1}^N|g_i\rangle .
$$

overlap：

$$
\langle g|g'\rangle=\prod_i\Big(\frac{1+\vec\Omega_i\cdot\vec\Omega_i'}{2}\Big)^S e^{-iS\sum_i\psi[\Omega_i,\Omega_i']},
$$

i.d.（resolution of identity）：

$$
1=\int\prod_i\Big(\frac{2S+1}{4\pi}d\vec\Omega_i\Big)|g\rangle\langle g| .
$$

## Perturbation theory

$\phi^4$ theory：

$$
\mathcal Z=\int_{\psi(\beta)=\zeta\psi(0)}D(\bar\psi,\psi)\,e^{-S[\bar\psi,\psi]},\qquad
S=-\int_0^\beta d\tau\,\big(\bar\psi\partial_\tau\psi-\hat H(\bar\psi,\psi)\big),
$$

$\hat H$ can have interactions.

**Single particle propagator.**

$$
U(q',t';q,t)=\int Dq\,e^{iS[q]},\qquad S[q]=\int\Big[\frac{m\dot q^2}{2}-V(q)\Big]dt .
$$

Generalization to many-particle case： $\displaystyle S[\{q\}]=\int dt\Big[\sum_i\frac12m\dot q_i^2-V(q_1,\dots,q_N)\Big]$。

CMT：particle “lives” on a lattice site $i$ $\ \rightarrow\;$ FT in the continuum limit。

**Continuum：** $q\to\phi$，$i\to\vec x$，$q_i(t)\to\phi(\vec x,t)$，$\displaystyle\sum_i\to\frac{1}{\delta^d}\int d^dx$（$\delta$：lattice constant）。

- Kinetic energy：$\displaystyle\sum_i\frac12m_i\dot q_i^2\ \xrightarrow{\ \text{2D}\ }\ \int d^2x\,\frac12\sigma\Big(\frac{\partial\phi}{\partial t}\Big)^2$，$\sigma\equiv\dfrac{m}{\delta^2}$（面密度）。

- Potential energy $\to$ 1-body，2-body，……：$\displaystyle V=\sum_{\langle ij\rangle}\frac12h_{ij}q_iq_j+\cdots$，利用

$$
-2q_iq_j=\underbrace{(q_i-q_j)^2}_{\to\ \delta^2(\frac{d\phi}{dx})^2}-q_i^2-q_j^2 .
$$

$$
S[q]\xrightarrow{\text{continuum}}S[\phi]\equiv\int dt\int d^2x\,\mathcal L[\phi]=\int dt\int d^2x\Big\{\sigma\Big(\frac{d\phi}{dt}\Big)^2-\rho(\nabla\phi)^2+u\phi^2+\cdots\Big\},
$$

$\rho$、$u$ 由 $h_{ij}$、$\delta$ 决定。令 $\rho\equiv\sigma c^2$，rescale $\phi\equiv\phi/\sqrt\sigma$，则

$$
\mathcal L[\phi]\ \text{contains}\ \Big(\frac{\partial\phi}{\partial t}\Big)^2-c^2(\nabla\phi)^2 .
$$

This is identical to the action for SR；$c$ has the dimension of velocity（phase velocity）。

**Lorentz invariance：** $c$ plays the role of the speed of light；L.I. is built into the theory。$c=1$ gives

$$
S=\int d^dx\Big[\frac12(\partial\phi)^2+\frac{u_2}{2!}\phi^2+\frac{u_3}{3!}\phi^3+\frac{u_4}{4!}\phi^4+\cdots\Big],\qquad (\partial\phi)^2=(\partial_t\phi)^2-(\partial_x\phi)^2-\cdots .
$$

Generally, actions are constructed on symmetry grounds, often called “**Landau theories**” $\hookrightarrow$ use symmetry to construct the action。

**例 3** （invariance under $\phi\to-\phi$）

$$
S[\phi]=\int d^dx\Big[\frac12(\partial\phi)^2+\frac{u_2}{2}\phi^2+\frac{u_4}{4!}\phi^4+\cdots\Big],
$$

$\frac{u_4}{4!}\phi^4$：$\phi^4$ theory；后面的项 irrelevant。

**Q：When are these theories valid?** You can derive it from the microscopic Hamiltonian in this case：

> **【适用条件】**
>
> correlation length $\xi\gg$ lattice constant $\delta$ —— occurs at phase transition.

**例 4**　 Ising model：minority droplets $\gg$ lattice spacing。

We are arriving for a general formalism for calculating the expectation value of fields $\langle\phi(x_i)\phi(x_j)\cdots\rangle$（to be defined）。

## Gaussian 积分与 Wick 定理

$$
I_N[A,\vec J]=\int d^N\vec x\,e^{-\frac12x^TAx+J\cdot x}=(2\pi)^{N/2}(\det A)^{-1/2}e^{\frac12J^TA^{-1}J}.
$$

Expectation values：define the probability distribution

$$
P(\vec x)=\frac{e^{-\frac12x^TAx}}{\int d^N\vec x\,e^{-\frac12x^TAx}},
$$

$$
\begin{aligned}
\langle x_{i_1}\cdots x_{i_n}\rangle&=\int d^N\vec x\,x_{i_1}\cdots x_{i_n}P(\vec x)
=\frac{\frac{\partial^n}{\partial J_{i_1}\cdots\partial J_{i_n}}\Big|_{J=0}\int d^N\vec x\,e^{-\frac12\vec x^TA\vec x+\vec J^T\vec x}}{\int d^N\vec x\,e^{-\frac12x^TAx}}\\
&=\Big(\frac{\partial^n}{\partial J_{i_1}\cdots\partial J_{i_n}}I[A,\vec J]\Big)\Big|_{J=0}\Big/I[A,0]
=\Big(\frac{\partial^n}{\partial J_{i_1}\cdots\partial J_{i_n}}e^{\frac12\vec J^TA^{-1}\vec J}\Big)\Big|_{J=0},
\end{aligned}
$$

把 $e^{\frac12\vec J^TA^{-1}\vec J}$ expand in Taylor series，指数中 $=\frac12(A^{-1})_{ij}J_iJ_j$。 Now define $(A^{-1})_{ij}=G_{ij}$。 Now in Taylor series of $e^{\frac12J^TA^{-1}J}$, only one term survives：

$$
\langle x_{i_1}\cdots\rangle=\frac{1}{(\frac n2)!\,2^{n/2}}\frac{\partial^n}{\partial J_{i_1}\cdots\partial J_{i_n}}G_{k_1k_2}\cdots G_{k_{n-1}k_n}J_{k_1}\cdots J_{k_n},
$$

to get $n$ 个 $J$，expand to $\frac n2$-th order。

Since the $k_1\cdots k_n$ are summed, this term turns into a sum of terms whose pairs of $i$s are matched with pairs of $k$s：

![图 11](/posts/many-body-note-5/fig_11.png)

$\Rightarrow$ there are terms in the sum like $G_{i_1i_{n-1}}G_{i_2i_3}G_{i_4i_n}$。But how many are there? Interchanging within pairs $\Rightarrow 2^{n/2}$；permuting pairs $\Rightarrow(\frac n2)!$。

> **【Wick’s theorem（Gaussian 积分）】**
> 
> $$\langle x_{i_1}\cdots x_{i_n}\rangle_A=G_{i_1i_2}\cdots G_{i_{n-1}i_n}+\text{all other possible pairings}=\sum_{\text{pairing}}G_{j_1j_2}\cdots G_{j_{n-1}j_n},$$
>
> each pairing occurs precisely once.
>

![图 12](/posts/many-body-note-5/fig_12.png)

**Gaussian functional integration.** $\{x_i\}\to\phi(\vec x)$，$A_{ij}\to A(\vec x,\vec x')$：

$$
\int D[\phi(\vec x)]\exp\Big[-\frac12\int dx\,dx'\,\phi(x)A(x,x')\phi(x')+\int dx\,J(x)\phi(x)\Big]
$$

$$
\propto(\det A)^{-1/2}\exp\Big[\frac12\int dx\,dx'\,J(x)A^{-1}(x,x')J(x')\Big],
$$

$A^{-1}(x,x')\equiv G(x,x')$：**Green function**（Green function）。

> **【Gaussian theory 的 Green function】**
> 
> $$G(x,x')=\langle\phi(x)\phi(x')\rangle,\qquad \int dx'\,A(x,x')A^{-1}(x',x'')=\delta(x-x'').$$
>

Generalize Wick’s theorem to apply：

$$
\langle\phi(x_1)\cdots\phi(x_n)\rangle=\sum_{\text{pairing }\binom{1\ \cdots\ n}{j_1\cdots j_n}}G(x_{j_1},x_{j_2})\cdots G(x_{j_{n-1}},x_{j_n}).
$$

## GF for the simplest Gaussian (free scalar) field theory

Simplest imaginary-time action：

$$
S[\phi]=\int d^dx\Big[\frac12(\partial\phi)^2+\frac r2\phi^2\Big],\qquad
(\partial\phi)^2=\Big(\frac{\partial\phi}{\partial\tau}\Big)^2+\Big(\frac{\partial\phi}{\partial x}\Big)^2+\cdots\ \text{（Wick rotated）},
$$

$d=D+1=$ space $+$ time，$d^dx=d\tau\,d^Dx$。

> **【Euclidean QFT】**
>
> $\tau$ plays the same role as a spatial coordinate in the theory：invariant under rotations $\Rightarrow$ $d$-dimensional Euclidean space。 So imaginary time actions are called Euclidean QFT.

**F.T.** $\displaystyle\phi(x)=\frac{1}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}\phi(p)e^{ipx}dp$。

**例 5**

$$
\begin{aligned}
\int_{-\infty}^{+\infty}dx\Big(\frac{d\phi}{dx}\Big)^2&=\int_{-\infty}^{+\infty}dx\Big[\frac{d}{dx}\frac{1}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}dp\,\phi(p)e^{ipx}\Big]^2\\
&=\int_{-\infty}^{+\infty}dx\Big[\frac{i}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}dp\,\phi(p)\,p\,e^{ipx}\Big]^2\\
&=\int_{-\infty}^{+\infty}dx\Big(\frac{-1}{2\pi}\Big)\iint dp\,dp'\,\phi(p)\phi(p')\,pp'\,e^{ix(p+p')}\\
&=\int_{-\infty}^{+\infty}-\delta(p+p')\,dp\,dp'\,\phi(p)\phi(p')\,pp'\\
&=\int_{-\infty}^{+\infty}dp\,p^2\phi(p)\phi(-p).
\end{aligned}
$$

则 F.T. of action is

$$
S[\phi]=\frac12\int d^dp\,\phi(\vec p)\,[p^2+r]\,\phi(-\vec p).
$$

2-point correlation function is $\langle\phi(\vec p)\phi(-\vec p)\rangle_0=G(\vec p;-\vec p)$（Gaussian）。 By definition $G$ is the inverse operator：

> **【Free propagator】**
> 
> $$G(\vec p,-\vec p)\equiv G(\vec p)=\frac{1}{p^2+r}.$$
>

FT back to real space：

$$
G(\vec x,0)=G(\Delta\vec x)=\int\frac{d^dp}{(2\pi)^d}\frac{e^{-i\vec p\cdot\Delta\vec x}}{p^2+r},\qquad G(\vec p)=\int d^dx\,G(\Delta x)\,e^{i\vec p\cdot\Delta\vec x}.
$$

1D：the integral is simple：$p^2+r=(p+i\sqrt r)(p-i\sqrt r)$，

$$
G(x)=\int\frac{dp}{2\pi}\frac{e^{-ipx}}{(p+i\sqrt r)(p-i\sqrt r)}=\frac{e^{-\sqrt r|x|}}{2\sqrt r},\qquad \xi=\frac{1}{\sqrt r}\ \text{（correlation length）}.
$$

Parameter $r\to0$（tune the mass）$\Rightarrow\xi\to\infty\Rightarrow$ phase transition。

**1D.** $G_0(x,0)=G(x)\propto e^{-|x|/\xi}$，$r=\text{mass}\neq0$。 $r=\text{mass}=0$ 时，$G_0(x)$ diverged for $d=1$ or $2$；

$$
G_0(x)=\frac{\Gamma\big(\frac{d-2}{2}\big)}{4\pi^{d/2}}|x|^{2-d},\qquad d>2 .
$$

## Perturbation theory

Gaussian theory $\to$ free theories, which ignores the interactions. Now add a $\phi^4/4!$ term：

$$
S=\int d^dx\Big\{\underbrace{\frac12\big[(\partial\phi)^2+r\phi^2\big]}_{S_0}+\underbrace{\frac{u}{4!}\phi^4}_{S_I}\Big\}.
$$

Consider first the free energy $F=-T\ln\mathcal Z$：

$$
\mathcal Z=\int D[\phi]e^{-S_0-S_I}=\underbrace{\int D[\phi]e^{-S_0}}_{\mathcal Z_0}\cdot\underbrace{\frac{\int D[\phi]e^{-S_0-S_I}}{\int D[\phi]e^{-S_0}}}_{\langle e^{-S_I}\rangle_0}=\mathcal Z_0\langle e^{-S_I}\rangle_0 .
$$

$S_I=\int\frac{u}{4!}\phi^4d^dx$，

$$
\langle e^{-S_I}\rangle_0=\Big\langle1-S_I+\frac12S_I^2+\cdots\Big\rangle_0
=1-\frac{u}{4!}\int_r\langle\phi^4(r)\rangle_0+\frac12\Big(\frac{u}{4!}\Big)^2\int_r\int_{r'}\langle\phi^4(r)\phi^4(r')\rangle_0+\cdots
$$

其中各项可用 Wick’s theorem 计算。

**Wick’s theorem.**

**例 6**　 $\langle\phi^3(r)\phi(r')\rangle\Rightarrow3\times$ $\Rightarrow3G(r-r)G(r'-r)=3G(0)G(r'-r)$。

![图 13](/posts/many-body-note-5/fig_13.png)

![图 14](/posts/many-body-note-5/fig_14.png)

![图 15](/posts/many-body-note-5/fig_15.png)

![图 16](/posts/many-body-note-5/fig_16.png)

**Look at the difference between free energy** $F_0$（Gaussian case）& $F$（$\phi^4$）：

$$
\begin{aligned}
\delta F=F-F_0&=-T\ln\langle e^{-S_I}\rangle_0=-T\ln\Big(1-\langle S_I\rangle_0+\frac12\langle S_I^2\rangle_0+\cdots\Big),
\end{aligned}
$$

use $\ln(1+\epsilon)=\epsilon-\frac{\epsilon^2}{2}+\frac{\epsilon^3}{3}-\cdots$：

$$
\delta F=-T\Big[-\langle S_I\rangle_0+\frac12\underbrace{\big(\langle S_I^2\rangle_0-\langle S_I\rangle_0^2\big)}_{\equiv\langle S_I^2\rangle_c\ \text{(connected)}}+O(S_I^3)\Big],
$$

取 log 可去掉 disconnected pieces（去掉平均部分）。$\langle ABC\rangle_c=\langle\hat A\hat B\hat C\rangle$，$\hat A\equiv A-\langle A\rangle$。

> **【Free energy】**
>
> $\delta F=$ “sum of all connected diagrams”——can be proved through “replica trick” calculation.

Physically, if the disconnected diagrams did not vanish, the free energy would not be proportional to $L^d$（volume）but some higher power （unphysical，$F$ 是广延量）。

<strong>Correlation functions：</strong>we can also develop a perturbation theory（P.T.）：

$$
\langle\mathcal O\rangle=\frac1{\mathcal Z}\int D[\phi]\,\mathcal O\,e^{-S_0}e^{-S_I}=\frac{\mathcal Z_0}{\mathcal Z}\langle\mathcal Oe^{-S_I}\rangle_0=\frac{\langle\mathcal Oe^{-S_I}\rangle_0}{\langle e^{-S_I}\rangle_0},
$$

expansion： $\displaystyle\langle\mathcal O\rangle=\frac{\sum_{k=0}^\infty\frac1{k!}\langle\mathcal O(-S_I)^k\rangle_0}{\sum_{k=0}^\infty\frac1{k!}\langle(-S_I)^k\rangle_0}$，分子、分母都用 Wick’s theorem。

![图 17](/posts/many-body-note-5/fig_17.png)

![图 18](/posts/many-body-note-5/fig_18.png)

![图 19](/posts/many-body-note-5/fig_19.png)

A vacuum graph contains an interaction vertex that does not connect to any “external”（e.g. $\phi(r_1)$、$\phi(r_2)$：不参与积分的 $r$ index）vertex.

> **【Linked cluster theorem】**
>
> In the ratio $\mathcal N/\mathcal D$ of the perturbative expansion of any correlation function, all vacuum graphs cancel up to any order in $u$.

4 端连接的 vertex 积掉 $\int_r$；每出现这样一个 vertex，代表在 $u$ 上高一阶。 从而 contribution to the correlation function $\langle\phi(r_1)\cdots\phi(r_n)\rangle$ to $k$-th order is the sum of all graphs excluding vacuum graphs——no need to calculate both $\mathcal N$ & $\mathcal D$。

![图 20](/posts/many-body-note-5/fig_20.png)

尝试写出一个 Feynman diagram 具体形式：

$24$  $\displaystyle=24\Big(-\frac{u}{4!}\Big)\int d^dr\,G_0(r_1-r)G_0(r_2-r)G_0(r_3-r)G_0(r_4-r)$，

每条线代表一个 $G_0$（free propagator）。

$\displaystyle G_0(r_1-r_2)\int d^dr\,G_0(r_3-r)G_0(r_4-r)G_0(0)$

## What about doing this in momentum space? —— diagrams in momentum space

Back to the 2-point correlation function：

![图 21](/posts/many-body-note-5/fig_21.png)

![图 22](/posts/many-body-note-5/fig_22.png)

The action $S_0[\phi]=\int d^dr\,\frac12\big[(\partial\phi)^2+r\phi^2\big]$。F.T. $\displaystyle\phi(r)=\int\frac{d^dp}{(2\pi)^d}\phi(p)e^{i\vec p\cdot\vec r}$。将 $S_0$ 写成 $p$ 表示：

$$
S_0[\phi]=\int\frac12\frac{d^dp}{(2\pi)^d}\phi(-p)\phi(p)\underbrace{(p^2+r)}_{\text{GF in momentum space}},
$$

> **【Momentum-space propagator】**
> 
> $$G_0(p)=\langle\phi(p)\phi(-p)\rangle_0=\frac{1}{p^2+r}.$$
>

Diagram： $\ \xrightarrow{\text{考虑 }\delta\text{ 函数带来的 momentum conservation}}\;$ 。 Conservation of momentum comes from $\delta(p_1+p_2)\Rightarrow p_1=-p_2$。

Similarly, the $\phi^4$ part of the action can be written in momentum space：

$$
S_I=\frac{u}{4!}\int d^dr\,\phi^4(r)=\frac{u}{4!}\int d^dr\int\frac{d^dq_1}{(2\pi)^d}\frac{d^dq_2}{(2\pi)^d}\frac{d^dq_3}{(2\pi)^d}\frac{d^dq_4}{(2\pi)^d}\phi(q_1)\phi(q_2)\phi(q_3)\phi(q_4)\,e^{i(q_1+q_2+q_3+q_4)\cdot r},
$$

$$
\int d^dr\,e^{i(q_1+q_2+q_3+q_4)\cdot r}=(2\pi)^d\delta(q_1+q_2+q_3+q_4)\ \Rightarrow\ \text{conservation law for vertices}.
$$

![图 23](/posts/many-body-note-5/fig_23.png)

![图 24](/posts/many-body-note-5/fig_24.png)

> **【Rules for computing momentum space diagrams】**
>
> 1.  assign momentum to a particular direction for each line；
>
> 2.  enforce total momentum into internal vertices；
>
> 3.  integrate over all internal momentum（积分对象从点变为线）。

Diagram 与 real-space Feynman diagram 相同。

**例 7** （2nd order contribution to a 4-point correlation function）　 外点 $r_1,r_2$（上）、$r_3,r_4$（下），两个顶点 X$_r$、X$_{r'}$。Pick one contribution, say 。 Now use the rules for Feynman diagram in momentum space：

![图 25](/posts/many-body-note-5/fig_25.png)

$$
\begin{aligned}
&\propto u^2\,\underbrace{G_0(q_1)G_0(q_2)G_0(q_3)G_0(q_4)}_{\text{rule ①：给每条线分配一个动量}}\underbrace{\int\frac{d^dp_2}{(2\pi)^d}\int\frac{d^dp_4}{(2\pi)^d}G_0(p_2)G_0(p_4)}_{\text{rule ②：每个 internal line 积分}}\\
&\quad\times\underbrace{(2\pi)^d\delta(q_1+q_3+p_2+p_4)\times(2\pi)^d\delta(q_2+q_4-p_2-p_4)}_{\text{rule ③：每个 internal vertex 都对应一个动量守恒}}\\
&=u^2G_0(q_1)G_0(q_2)G_0(q_3)G_0(q_4)\,\delta(q_1+q_2+q_3+q_4)\int\frac{d^dp_2}{(2\pi)^d}G_0(p_2)G_0(q_2+q_4-p_2).
\end{aligned}
$$

对应 diagram：

![图 26](/posts/many-body-note-5/fig_26.png)

可在画图时就将 momentum conservation 考虑好。

## Lec 16. Mean field theory

Recall the single particle P.I.：

$$
U(x',t';x,t)=\int D[x(t'')]\,e^{\frac{i}{\hbar}S[\{x\}]},\qquad S[\{x\}]=\int\Big[\frac{m\dot x^2}{2}-V(x)\Big]dt=\int dt\,L(\dot x,x).
$$

$\Downarrow$ No approximation $\Rightarrow$ hard to solve $\Rightarrow$ semi-classical approach。

## Saddle point approximation

Consider first $\displaystyle I=\int_{-\infty}^{+\infty}dx\,e^{-Nf(x)}$，consider the limit $N\to\infty$。

![图 27](/posts/many-body-note-5/fig_27.png)

积分仅在 peak 附近有大贡献。关注 $f(\bar x)$ 附近函数的行为：$f'(\bar x)=0$，$f''(\bar x)>0$。

> **【Saddle point approximation】**
> 
> $$I=\int_{-\infty}^{+\infty}dx\,e^{-N[f(\bar x)+\frac12f''(\bar x)(x-\bar x)^2+\cdots]}\simeq e^{-Nf(\bar x)}\sqrt{\frac{2\pi}{Nf''(\bar x)}},$$
>
> 指数中的二次项是 Gaussian 积分。
>

$e^{-Nf(\bar x)}$：不感兴趣；$\sqrt{2\pi/(Nf''(\bar x))}$：interesting。

**Back to P.I.** $\displaystyle S=\int\Big[\frac{m\dot x^2}{2}+V(x)\Big]dt$ $\leftarrow$ 自变量从 $x$ 变为 path $\{x(t'')\}$。

The minimum is found by variation $\delta S=0$ $\Rightarrow$ main contribution path，EOM：$m\ddot x=V'(x)$。 Setting $\ddot x=0$ $\Rightarrow$ equilibrium value：$x=\bar x$（mean value，time-indep.）。

## $\phi^4$ theory

Now consider the $\phi^4$ theory：

$$
S[\phi]=\int d^dx\Big\{\frac12\big[(\partial\phi)^2+r\phi^2\big]+\frac{u}{4!}\phi^4\Big\}.
$$

类似可找到 $\delta S=0\Rightarrow$ EOM of $\phi$ s.t. the configuration of $\phi$ gives the main contribution $\to$ 同理令 $\partial\phi=0$，即 $\phi(x)=\phi_0$ is space-time indep.，因为 $(\partial\phi)^2$ increases the action $\Rightarrow$ **平均场理论**（mean-field theory）。 Thus the Lagrangian density

$$
\mathcal L=\frac r2\phi^2+\frac{u}{4!}\phi^4\qquad\text{（没有 }\partial\phi\text{ term）}.
$$

> **【Mean-field vacuum】**
>
> The solution to $\delta S=0$ gives the “vacuum” state of the system：$\phi=\bar\phi=v$。 此处 $\bar\phi$ 不一定要为 0，此时发生**自发对称性破缺**（spontaneous symmetry breaking）。

Consider fluctuations by considering small perturbation：$\phi\to v+\phi'$。（在 mean-field 上加上微扰）

![图 28](/posts/many-body-note-5/fig_28.png)

## 参考文献

1. Wolfgang Nolting. *Fundamentals of Many-body Physics: Principles and Methods*. Berlin: Springer, 2009. Ch. 5 (Perturbation theory, T = 0).
2. Roger Melko. PHYS 733 – Quantum Many-Body Physics (Winter 2016). Lecture recordings, Perimeter Institute, PIRSA C15078.
3. Michael E. Peskin, Daniel V. Schroeder. *An Introduction to Quantum Field Theory*. Addison-Wesley, 1995.
