---
title: "😭量子场论note(2)｜相互作用体系、Wick定理和费曼图"
date: 2022-04-11T21:12:47+08:00
draft: false
math: true
tags: ["Quantum Field Theory", "Feynman Diagrams", "Handwritten Notes"]
categories: ["Physics Notes"]
---

第n次速成到费曼图了，好耶！

<!--more-->

本节中，我们希望利用我们已经严格求解的自由场Feynman Propagator，用微扰的方式展开相互作用体系的Feynman Propagator。这里的微扰展开利用了Dirac (Interaction) Picture下的Dyson Equation，展开后的每一项，可以利用Wick定理进行contraction进行计算，而这一contraction过程又可以图像化地用Feynman Diagram表示。之后对于每一种相互作用，给出对应的Feynman Rule就可以简化展开过程了～

Feynman Diagram中还会遇到vacuum loop等发散情况，这里用linked-cluster-theorem来解决，之后会进一步研究这部分的物理（与真空能有关）。

而Feynman图最典型的应用就是计算量子场论对应的实验观测量：散射截面和衰变速率，还可以由散射的非相对论近似给出近似的非相对论势场：Yukawa势、Coulomb势，等等。

Wick定理以及Feynman Diagram的用途远不止于此。有机会之后放些多体领域相关的笔记～

**手写原稿 PDF：**[qft_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qft_02/qft_02_handwritten.pdf)

**LaTeX 排版 PDF：**[qft_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qft_02/qft_02_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/496822658>

---

## 1　Interacting Field & Feynman Diagram

## Renormalizable Theory

场论忽略短程、高能理论，在作 $\int d^3p$ 积分时，事实上应作 **高能截断**（high-energy cutoff） $\Lambda$，再作 $\Lambda\to\infty$ 极限。 我们期望所求的物理量与 $\Lambda$ 无关 $\to$ **可重整**（renormalizable）。

若 coupling constant 有 negative dimensionality of (mass/$\Lambda$)，则 theory 将不可重整化。

最常见的 interacting theory：

- $\phi^4$ theory：$\displaystyle \mathcal L=\frac12(\partial\phi)^2-\frac12m^2\phi^2-\frac{\lambda}{4!}\phi^4$ （standard electroweak theory）

- QED：（$e^-$ & EM field）

$$
\mathcal L_{\text{QED}}=\mathcal L_{\text{Dirac}}+\mathcal L_{\text{Maxwell}}+\mathcal L_{\text{int}}
       =\bar\psi(i\partial\!\!\!/-m)\psi-\frac14F_{\mu\nu}F^{\mu\nu}-e\underbrace{\bar\psi\gamma^\mu\psi}_{j^\mu}A_\mu
$$

- Yukawa Theory：（nucleon ($\psi$) & pion ($\phi$)）

$$
\mathcal L_{\text{Yukawa}}=\mathcal L_{\text{Dirac}}+\mathcal L_{\text{K-G}}+\mathcal L_{\text{int}}=\mathcal L_{\text{Dirac}}+\mathcal L_{\text{K-G}}-g\bar\psi\psi\phi
$$

Weakly coupled theory 可用微扰论；同时也存在 **强耦合场论**（strongly coupled field theory），有以下奇异现象：

- **Charge fractionalization**：固体中的元激发可以带分数电荷 $1/N$（$N\in2\mathbb Z+1$），例如分数量子 Hall 效应。

- **Confinement**：QCD 的元激发是 quark，但它们从不单独出现，只以三个一组（baryon）或与反夸克一起（meson）出现。

- **Emergent space**：某些四维场论在强耦合下成为十维的量子引力理论，激发表现得像在更高维中运动的 graviton（AdS/CFT correspondence）。

## Prerequisite 1：Dyson’s Formula

在 **相互作用绘景**（interaction picture） 下，$H=H_0+H_{\text{int}}$，

$$
{}|\psi(t)\rangle_I=e^{iH_0t}|\psi(t)\rangle_S,\qquad O_I=e^{iH_0t}O_Se^{-iH_0t},\qquad H_I=e^{iH_0t}H_{\text{int}}e^{-iH_0t}.
$$

则此绘景下的 EOM 为

$$
i\frac{d|\psi(t)\rangle_I}{dt}=H_I(t)|\psi(t)\rangle_I .
$$

引入时间演化算符 $|\psi(t)\rangle_I=U_I(t,t_0)|\psi(t_0)\rangle_I$，则

$$
i\frac{d}{dt}U_I(t,t_0)=H_I(t)U_I(t,t_0).
$$

积分：

$$
U_I(t,t_0)=U(t_0,t_0)+(-i)\int_{t_0}^tH_I(t')U_I(t',t_0)\,dt' .
$$

迭代（要求 $H_I$ 为微扰）：代入 $U_I^{(0)}(t,t_0)=\mathbf 1$ 得

$$
\begin{aligned}
U_I^{(1)}(t,t_0)&=\mathbf 1+(-i)\int_{t_0}^tH_I(t')\,dt',\\
U_I^{(2)}(t,t_0)&=\mathbf 1+(-i)\int_{t_0}^tH_I(t')\,dt'+(-i)^2\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,H_I(t')H_I(t''),\\
&\ \,\vdots\\
U_I(t,t_0)&=\mathbf 1+(-i)\int_{t_0}^tdt'\,H_I(t')+\cdots\\
&\quad+(-i)^n\int_{t_0}^tdt_1\int_{t_0}^{t_1}dt_2\cdots\int_{t_0}^{t_{n-1}}dt_n\,H_I(t_1)H_I(t_2)\cdots H_I(t_n)+\cdots
\end{aligned}
$$

利用 **时序**（time-order）：

![图 1](/posts/qft-note-2/fig_1.png)

$$
\begin{aligned}
&\mathcal T\,(-i)^2\int_{t_0}^tdt'\int_{t_0}^tdt''\,H_I(t')H_I(t'')\\
&=(-i)^2\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,H_I(t')H_I(t'')+(-i)^2\int_{t_0}^tdt'\int_{t'}^{t}dt''\,H_I(t'')H_I(t')\\
&=(-i)^2\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,H_I(t')H_I(t'')+(-i)^2\int_{t_0}^tdt''\int_{t_0}^{t''}dt'\,H_I(t'')H_I(t')\\
&=2(-i)^2\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,H_I(t')H_I(t'') .
\end{aligned}
$$

第二、三行最后一项二者一样，仅差 integral variable（交换积分次序）。从而

> **【Dyson’s formula】**
> 
> $$\begin{aligned}U_I(t,t_0)&=1+(-i)\int_{t_0}^tdt_1\,H_I(t_1)+\cdots+\frac{(-i)^n}{n!}\mathcal T\Big\{\int_{t_0}^tdt_1\cdots dt_n\,H_I(t_1)\cdots H_I(t_n)\Big\}+\cdots\\ &=\mathcal T\exp\Big(-i\int_{t_0}^tdt'\,H_I(t')\Big).\end{aligned}$$
>

## Prerequisite 2：interacting ground state

引入 interaction 后，free theory GS $|0\rangle$ 不再是整体 GS；假定 interacting GS 为 $|\Omega\rangle$。  
在 Path Integral Formalism 中类似，求平均的系综发生变化，但最终用微扰展开，并在 free theory 的系综（会算）下求解。此处也将 $|\Omega\rangle$ 化为能用 free GS $|0\rangle$ 来计算的形式。

尝试计算 interacting theory 的 **Feynman 传播子**（Feynman propagator） $\langle\Omega|\mathcal T\phi(x)\phi(y)|\Omega\rangle$。

$$
e^{-iHT}|0\rangle=\sum_ne^{-iE_nT}|n\rangle\langle n|0\rangle
\ \underset{\text{应有 }\langle\Omega|0\rangle\neq0}{\overset{\text{weak interaction 下}}{=}}\ e^{-iE_0T}|\Omega\rangle\langle\Omega|0\rangle+\sum_{n\neq0}e^{-iE_nT}|n\rangle\langle n|0\rangle
$$

$$
\Rightarrow\quad|\Omega\rangle=\big(e^{-iE_0T}\langle\Omega|0\rangle\big)^{-1}\Big(e^{-iHT}|0\rangle-\sum_{n\neq0}e^{-iE_nT}|n\rangle\langle n|0\rangle\Big).
$$

令 $T\to\infty(1-i\epsilon)$，则 $n\neq0$ 贡献比 $n=0$ decay 更迅速：

$$
\begin{aligned}
{}|\Omega\rangle&=\lim_{T\to\infty(1-i\epsilon)}\big(e^{-iE_0T}\langle\Omega|0\rangle\big)^{-1}e^{-iHT}|0\rangle\\
&=\lim_{T\to\infty(1-i\epsilon)}\big(e^{-iE_0(T+t_0)}\langle\Omega|0\rangle\big)^{-1}e^{-iH(T+t_0)}|0\rangle\\
&=\lim_{T\to\infty(1-i\epsilon)}\big(e^{-iE_0(t_0-(-T))}\langle\Omega|0\rangle\big)^{-1}e^{-iH(t_0-(-T))}e^{-iH_0(-T-t_0)}|0\rangle\\
&=\lim_{T\to\infty(1-i\epsilon)}\big(e^{-iE_0(t_0-(-T))}\langle\Omega|0\rangle\big)^{-1}U_I(t_0,-T)|0\rangle ,
\end{aligned}
$$

第三行插入 $e^{-iH_0(-T-t_0)}$ 利用 $H_0|0\rangle=0$。同理

$$
\langle\Omega|=\lim_{T\to\infty(1-i\epsilon)}\langle0|U_I(T,t_0)\big(e^{-iE_0(T-t_0)}\langle0|\Omega\rangle\big)^{-1}.
$$

令 $x^0>y^0>t_0$，则

$$
\begin{aligned}
\langle\Omega|\phi(x)\phi(y)|\Omega\rangle=\lim_{T\to\infty(1-i\epsilon)}&\big(e^{-iE_0(T-t_0)}\langle0|\Omega\rangle\big)^{-1}\langle0|U_I(T,t_0)\\
&\times\underbrace{[U_I(x^0,t_0)]^\dagger\phi_I(x)U_I(x^0,t_0)}_{\phi(x)}\ \underbrace{[U_I(y^0,t_0)]^\dagger\phi_I(y)U_I(y^0,t_0)}_{\phi(y)}\\
&\times U_I(t_0,-T)|0\rangle\big(e^{-iE_0(t_0-(-T))}\langle\Omega|0\rangle\big)^{-1}\\
=\lim_{T\to\infty(1-i\epsilon)}&\big(|\langle0|\Omega\rangle|^2e^{-iE_0(2T)}\big)^{-1}\\
&\times\langle0|U_I(T,x^0)\phi_I(x)U_I(x^0,y^0)\phi_I(y)U_I(y^0,-T)|0\rangle .
\end{aligned}
$$

Divided by

$$
\begin{aligned}
\langle\Omega|\Omega\rangle=1&=\lim_{T\to\infty(1-i\epsilon)}\big(e^{-iE_0(T-t_0)}\langle0|\Omega\rangle\big)^{-1}\langle0|U_I(T,t_0)\\
&\qquad\times U_I(t_0,-T)|0\rangle\big(e^{-iE_0(t_0-(-T))}\langle\Omega|0\rangle\big)^{-1}\\
&=\lim_{T\to\infty(1-i\epsilon)}\big(|\langle0|\Omega\rangle|^2e^{-iE_0(2T)}\big)^{-1}\langle0|U_I(T,-T)|0\rangle ,
\end{aligned}
$$

得

$$
\langle\Omega|\phi(x)\phi(y)|\Omega\rangle=\lim_{T\to\infty(1-i\epsilon)}\frac{\langle0|U_I(T,x^0)\phi_I(x)U_I(x^0,y^0)\phi_I(y)U_I(y^0,-T)|0\rangle}{\langle0|U_I(T,-T)|0\rangle}.
$$

\[页底此式部分被水印遮挡，按上文补全。\]

从而 Feynman propagator

> **【相互作用体系的两点函数】**
> 
> $$\begin{aligned}\langle\Omega|\mathcal T\phi(x)\phi(y)|\Omega\rangle&=\lim_{T\to\infty}\frac{\langle0|\mathcal T\phi_I(x)\phi_I(y)\exp\big[-i\int_{-T}^TH_I(t')dt'\big]|0\rangle}{\langle0|\mathcal T\exp\big[-i\int_{-T}^TH_I(t')dt'\big]|0\rangle}\\ &=\frac{\langle0|\mathcal T\phi_I(x)\phi_I(y)\exp\big[-i\int_{-\infty}^{\infty}H_I(t')dt'\big]|0\rangle}{\langle0|\mathcal T\exp\big[-i\int_{-\infty}^{+\infty}H_I(t')dt'\big]|0\rangle}.\end{aligned}$$
>

已化为 free GS 下的计算，之后按需求将 $U_I$ 展开到一定阶数即可！  
展开后会出现求 $\langle0|\mathcal T\phi(x_1)\cdots\phi(x_n)|0\rangle$ 等项，利用 Wick’s Theorem 计算。

## Wick’s Theorem

Interaction Picture $\xrightarrow{\ \text{no }H_{\text{int}}\ }$ Heisenberg Picture。 将 $\phi(x)$ 分为 2 部分（产生、湮灭算符）：

$$
\phi_I(x)=\phi_I^+(x)+\phi_I^-(x),\qquad \phi_I^\pm(x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_p}}\,a_p^\mp e^{\mp ip\cdot x}.
$$

仅考虑 free part，相当于 free theory 的 Heisenberg Picture。

$$
\phi_I^+|0\rangle=0,\qquad \langle0|\phi_I^-=0 .
$$

从而若 $x^0>y^0$：

$$
\begin{aligned}
\mathcal T\phi_I(x)\phi_I(y)&=\phi_I(x)\phi_I(y)=\big(\phi_I^+(x)+\phi_I^-(x)\big)\big(\phi_I^+(y)+\phi_I^-(y)\big)\\
&=\underbrace{:\phi_I(x)\phi_I(y):}_{\text{产生算符左移，湮灭算符右移}}+\,[\phi_I^+(x),\phi_I^-(y)] .
\end{aligned}
$$

normal ordering 在 $\langle0|\cdots|0\rangle$ 作用后必为 0。

若 $y^0>x^0$，则

$$
\mathcal T\phi_I(x)\phi_I(y)=\,:\phi_I(y)\phi_I(x):+\,[\phi_I^+(y),\phi_I^-(x)] .
$$

不妨记（称为 **收缩**（contraction））

> **【Contraction 与 Feynman propagator】**
> 
> $$\overbrace{\phi_I(x)\phi_I(y)}=\begin{cases}[\phi_I^+(x),\phi_I^-(y)], & x^0>y^0\\ [\phi_I^+(y),\phi_I^-(x)], & y^0>x^0\end{cases}\qquad\text{（均为 c-number）}.$$
>
> 由于 $\langle0|:\phi\cdots\phi:|0\rangle=0$，则
> 
> $$\langle0|\mathcal T\phi(x)\phi(y)|0\rangle=\overbrace{\phi(x)\phi(y)}=D_F(x-y)\qquad\text{（Feynman propagator）}.$$
>

（$\phi_I$ 说的就是 Heisenberg Picture 的 $\phi$，不妨记 $\phi_I\equiv\phi$。）

推广版本即 Wick’s Theorem：

> **【Wick’s theorem】**
> 
> $$\mathcal T\phi(x_1)\cdots\phi(x_n)=\,:\phi(x_1)\cdots\phi(x_n):+\ \text{all possible contractions}.$$
>

记 $\phi_i\equiv\phi(x_i)$。

**例 1**

$$
\begin{aligned}\mathcal T\phi_1\phi_2\phi_3\phi_4=\,:\phi_1\phi_2\phi_3\phi_4:&+D_F(x_1-x_2)D_F(x_3-x_4)\\&+D_F(x_1-x_3)D_F(x_2-x_4)+D_F(x_1-x_4)D_F(x_2-x_3),\end{aligned}
$$

从而

$$
\langle0|\mathcal T\phi_1\phi_2\phi_3\phi_4|0\rangle=D_F(x_1-x_2)D_F(x_3-x_4)+D_F(x_1-x_3)D_F(x_2-x_4)+D_F(x_1-x_4)D_F(x_2-x_3).
$$

## Feynman Diagram

可以用 Feynman Diagram 表示 $\langle0|\mathcal T\phi_1\cdots\phi_m|0\rangle$。

![图 2](/posts/qft-note-2/fig_2.png)

![图 3](/posts/qft-note-2/fig_3.png)

![图 4](/posts/qft-note-2/fig_4.png)

（三个图分别对应 $\phi_1$ 四个场的三种两两配对。）

在微扰展开中，Feynman Diagram 可将 $\langle0|\mathcal T\phi_i\cdots\phi_j|0\rangle$ 中 contractions 的表达式图像化。

**例 2**

$$
\langle\Omega|\mathcal T\phi(x)\phi(y)|\Omega\rangle=\frac{\langle0|\mathcal T\phi_I(x)\phi_I(y)\exp\big[-i\int_{-\infty}^\infty H_I(t')dt'\big]|0\rangle}{\langle0|\mathcal T\exp\big[-i\int_{-\infty}^\infty H_I(t')dt'\big]|0\rangle}\equiv\frac{\mathcal N}{\mathcal D}.
$$

将分子展开到 $\phi^4$ theory 的 1 阶：

$$
\begin{aligned}
\mathcal N&=\langle0|\mathcal T\Big\{\phi_I(x)\phi_I(y)+\phi_I(x)\phi_I(y)\Big[-i\int dt\,H_I(t)\Big]+\cdots\Big\}|0\rangle\\
&=D_F(x-y)+\langle0|\mathcal T\phi_I(x)\phi_I(y)\Big(-i\frac{\lambda}{4!}\Big)\int dt\int d^3z\,e^{iH_0t}\phi^4(z)e^{-iH_0t}|0\rangle\\
&=D_F(x-y)+\langle0|\mathcal T\phi_I(x)\phi_I(y)\Big(-i\frac{\lambda}{4!}\Big)\int d^4z\,\phi_I^4(z)|0\rangle\\
&=D_F(x-y)+\Big(-i\frac{\lambda}{4!}\Big)\int d^4z\,\underbrace{\langle0|\mathcal T\phi(x)\phi(y)\phi^4(z)|0\rangle}_{\text{用 Wick's theorem 计算}} .
\end{aligned}
$$

对应 Feynman Diagram：

![图 5](/posts/qft-note-2/fig_5.png)

![图 6](/posts/qft-note-2/fig_6.png)

![图 7](/posts/qft-note-2/fig_7.png)

更高阶的情形，可引入 **对称数**（symmetry number）。 一般 $n$ 个 vertex 有 $n!\,(4!)^n$ 种连线方法（从而消去 $\frac1{n!}\big(-i\frac{\lambda}{4!}\int dx_i\big)^n$ 中的 $\big(\frac1{4!}\big)^n\frac1{n!}$）， 但有 symmetry 时会让不等效图数减少，变为 $\dfrac{n!\,(4!)^n}{S}$ 种。$S$：Symmetry number。

![图 8](/posts/qft-note-2/fig_8.png)

**例 3** (most general)　 毫无对称性（示意图）：

![图 9](/posts/qft-note-2/fig_9.png)

> **【不同 Feynman 图数】**
> 
> $$\frac{n!\,(4!)^n}{S}\quad\text{为不同 Feynman 图数（}S\text{：symmetry number）}.$$
>

![图 10](/posts/qft-note-2/fig_10.png)

## Momentum Space Feynman Rule

Feynman Propagator：

$$
D_F(x-y)=\int\frac{d^4p}{(2\pi)^4}\frac{i}{p^2-m^2+i\epsilon}e^{-ip\cdot(x-y)},\qquad \tilde D_F(p)=\frac{i}{p^2-m^2+i\epsilon}.
$$

动量空间的 propagator 形式更简。

与 position-space 联系：将 external point 对应的 $x,y$ 作 F.T. 将所有 $D_F$ 均写成 $\tilde D_F$ 的 F.T. 来求，最终去掉 external leg 对应的 $p$-integral。

![图 11](/posts/qft-note-2/fig_11.png)

$\ \longrightarrow\ \displaystyle\int d^4z\,e^{-ip_1z}e^{-ip_2z}e^{-ip_3z}e^{ip_4z}=(2\pi)^4\delta^{(4)}(p_1+p_2+p_3-p_4)$

每个 vertex 对应动量守恒，需引入 $(2\pi)^4\delta^{(4)}(\sum p_{\text{in}}-\sum p_{\text{out}})$。 arrow 可以 arbitrary，因为 $D_F(x-y)=D_F(y-x)$。 最终积掉所有 internal legs。

由于仅是给 Position space 的 Feynman Diagram 添上动量，故图一样，Symmetry Factor 一样，对应 Feynman Rules for Momentum Space：

![图 12](/posts/qft-note-2/fig_12.png)

（第 3 条的 $e^{-ip\cdot x}$ 处批注：求出结果为 Position Space。）

也可以不用一些结论，一步步来：

![图 13](/posts/qft-note-2/fig_13.png)

## Disconnected Piece

会带来 $\infty$ 发散：

![图 14](/posts/qft-note-2/fig_14.png)

$$
\underbrace{\int\frac{d^4p_3}{(2\pi)^4}\tilde D_F(p_3)}_{D_F(0)}\ \underbrace{\int\frac{d^4p_4}{(2\pi)^4}\tilde D_F(p_4)}_{D_F(0)}\ \int\frac{d^4p_1}{(2\pi)^4}\tilde D_F(p_1)\tilde D_F(p_1),\qquad
(2\pi)^4\delta^{(4)}(0)=2T\cdot V .
$$

### Exponentiation of the disconnected diagrams

![图 15](/posts/qft-note-2/fig_15.png)

而分母

$$
\mathcal D=\langle0|\mathcal T\exp\Big[-i\int_{-\infty}^{\infty}H_I(t')dt'\Big]|0\rangle=\exp[\text{disconnected sum}],
$$

从而有

![图 16](/posts/qft-note-2/fig_16.png)

可以进一步推广：

> **【$n$ 点函数】**
> 
> $$\langle\Omega|\mathcal T\phi_1\cdots\phi_n|\Omega\rangle=\text{connected sum with }n\text{ external legs}.$$
>

## Disconnected sum，vacuum energy & vacuum bubble

Disconnected sum 与 **真空能**（vacuum energy） 有关。

$$
\begin{aligned}
&\lim_{T\to\infty(1-i\epsilon)}\langle0|\mathcal T\phi_I(x)\phi_I(y)\exp\Big[-i\int_{-T}^Tdt\,H_I(t)\Big]|0\rangle\\
&=\langle\Omega|\mathcal T\phi(x)\phi(y)|\Omega\rangle\cdot\lim_{T\to\infty(1-i\epsilon)}\big(|\langle0|\Omega\rangle|^2e^{-iE_0\cdot(2T)}\big)
\end{aligned}
$$

$$
\Downarrow
$$

$$
(\text{connected sum})\times\exp(\text{disconnected sum})=(\text{connected sum})\times|\langle0|\Omega\rangle|^2\exp(-iE_0\cdot(2T)),
$$

$$
\exp(\text{disconnected sum})\propto\exp(-iE_0\cdot(2T)).
$$

disconnected sum 中含有 $(2\pi)^4\delta^{(4)}(0)=2T\cdot V$ 因子，则

> **【真空能密度】**
> 
> $$\frac{E_0}{V}=i\,[\text{disconnected sum}]\big/\big[(2\pi)^4\delta^{(4)}(0)\big].$$
>

## 散射

将 QFT 与实验联系。可观测量为 **散射截面**（cross section） 与 **衰变率**（decay rate），这是 QFT 应该预言的。

初态 $|i\rangle$，末态 $|f\rangle$，从 $|i\rangle$ 演化到 $|f\rangle$ 的概率幅

$$
\langle f|S|i\rangle=\lim_{T\to\infty}\langle f|U(T,-T)|i\rangle,\qquad
S=\underbrace{\mathbf 1}_{\text{不变的情形}}+\underbrace{iT}_{\text{散射发生的情形}} .
$$

$S$ 与 $T$ 应满足 4-momentum conservation，故应带有 $(2\pi)^4\delta^{(4)}(\sum p_i-\sum p_f)$：

> **【$\mathcal M$ 的定义】**
> 
> $$\langle p_1p_2\cdots|iT|k_Ak_B\cdots\rangle=(2\pi)^4\delta^{(4)}\Big(\sum k-\sum p\Big)\cdot i\mathcal M(\{k_i\}\to\{p_f\}).$$
>

此处 $\mathcal M$ 与 quantum mechanics 中的 scattering amplitude 地位相同。

下面来推导 $i\mathcal M$ 与 decay rate、scattering amplitude 的关系。

**Wave packet.**

$$
{}|\phi\rangle=\int\frac{d^3k}{(2\pi)^3}\frac{1}{\sqrt{2E_k}}\phi(\vec k)|\vec k\rangle,\qquad |\vec k\rangle=\sqrt{2E_k}\,a_k^\dagger|0\rangle\ \Rightarrow\ \langle\vec p|\vec q\rangle=2E_p(2\pi)^3\delta^{(3)}(\vec p-\vec q),
$$

在此 relativistic normalization 下，有相对论不变的 normalization 形式：

$$
\text{normalization}\quad\langle\phi|\phi\rangle=1\quad\Longleftrightarrow\quad\int\frac{d^3k}{(2\pi)^3}|\phi(\vec k)|^2=1 .
$$

想计算概率

$$
\mathcal P=|\underbrace{\langle\phi_1\phi_2\cdots|}_{\text{future}}\underbrace{\phi_A\phi_B\rangle}_{\text{past}}|^2 .
$$

考虑到 $A$、$B$ 波包的空间间隔，这将引入相位：

$$
{}|\phi_A\phi_B\rangle_{\text{in}}=\int\frac{d^3k_A}{(2\pi)^3}\int\frac{d^3k_B}{(2\pi)^3}\frac{\phi_A(\vec k_A)\phi_B(\vec k_B)e^{-i\vec b\cdot\vec k_B}}{\sqrt{(2E_A)(2E_B)}}|\vec k_A\vec k_B\rangle_{\text{in}},
$$

同理

$$
{}_{\text{out}}\langle\phi_1\phi_2\cdots|=\Big(\prod_f\int\frac{d^3p_f}{(2\pi)^3}\frac{\phi_f(p_f)}{\sqrt{2E_{p_f}}}\Big)\,{}_{\text{out}}\langle p_1p_2\cdots| .
$$

现在应求：${}_{\text{out}}\langle p_1p_2\cdots|S|\vec k_A\vec k_B\rangle_{\text{in}}$。

散射到 $d^3p_1\cdots d^3p_n$ 的概率为

$$
\mathcal P(AB\to1,2,\dots,n)=\underbrace{\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\big|{}_{\text{out}}\langle p_1\cdots p_n|\phi_A\phi_B\rangle_{\text{in}}\big|^2}_{\text{将对 }dp_f\text{ 的积分取下，得到在某一参考系下的表述}} .
$$

$\phi_A\phi_B$ 与 $\vec b$ 有关；积分后是 Lorentz invariant。

对于 1 个 $A$ 和很多 $\{B_i\}$ 的情形，发生散射次数为

$$
N=\sum_{\substack{\text{all incident}\\ B_i\ \text{packet}}}\mathcal P_{B_i}=\int d^2b\,n_B\,\mathcal P(\vec b)
$$

（不妨用 $\vec b$ 来统计；$n_B$：$\vec b$ 处对应 $B_i$ 面密度。）

**Cross section：**

$$
\sigma=\frac{N}{n_B}=\frac{\int d^2b\,n_B\mathcal P(\vec b)}{n_B}\ \overset{n_B\ \text{常数}}{=\!=}\ \int d^2b\,\mathcal P(\vec b).
$$

事实上为 $d\sigma$，因为仅包含 $\prod_fd^3p_f$ 的出射概率。从而（将 $|\phi_A\phi_B\rangle_{\text{in}}$ 展开；$\bar k$ 为 dummy variable）

$$
\begin{aligned}
d\sigma&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\int d^2b\,\big|{}_{\text{out}}\langle p_1\cdots p_n|\phi_A\phi_B\rangle_{\text{in}}\big|^2_{(\vec b)}\\
&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\underbrace{\int d^2b\ e^{i\vec b\cdot(\bar k_B-k_B)}}_{(2\pi)^2\delta^{(2)}(k_B^\perp-\bar k_B^\perp)}
\Big(\prod_{i=A,B}\int\frac{d^3k_i}{(2\pi)^3}\frac{\phi_i(k_i)}{\sqrt{2E_i}}\int\frac{d^3\bar k_i}{(2\pi)^3}\frac{\phi_i^*(\bar k_i)}{\sqrt{2\bar E_i}}\Big)\\
&\quad\times\big({}_{\text{out}}\langle\{p_f\}|\{k_i\}\rangle_{\text{in}}\big)\big({}_{\text{out}}\langle\{p_f\}|\{\bar k_i\}\rangle_{\text{in}}\big)^* .
\end{aligned}
$$

再由 $S$-matrix 及 $i\mathcal M$ 的定义

$$
\langle p_1p_2\cdots|iT|k_Ak_B\cdots\rangle=(2\pi)^4\delta^{(4)}\Big(\sum k-\sum p\Big)\cdot i\mathcal M(\{k_i\}\to\{p_f\}),
$$

且不考虑完全不变的情形（无散射）：

$$
\begin{aligned}
\big({}_{\text{out}}\langle\{p_f\}|\{k_i\}\rangle_{\text{in}}\big)&=i\mathcal M(\{k_i\}\to\{p_f\})(2\pi)^4\delta^{(4)}\Big(\sum k_i-\sum p_f\Big),\\
\big({}_{\text{out}}\langle\{p_f\}|\{\bar k_i\}\rangle_{\text{in}}\big)^*&=-i\mathcal M^*(\{\bar k_i\}\to\{p_f\})(2\pi)^4\delta^{(4)}\Big(\sum\bar k_i-\sum p_f\Big).
\end{aligned}
$$

下面利用 $\delta$-function 对 $\bar{\boldsymbol k}_i$ 作积分。$\int\bar k_i^x$ 与 $\int\bar k_i^y$ 积分 trivial，使 $\bar k_A^\perp=k_A^\perp$，$\bar k_B^\perp=k_B^\perp$。下面求 $\bar k^z$ 的积分：

$$
\begin{aligned}
&\int d\bar k_A^z\,d\bar k_B^z\,\delta\Big(\bar k_A^z+\bar k_B^z-\sum p_f^z\Big)\,\delta\Big(\bar E_A+\bar E_B-\sum E_f\Big)\\
&=\int d\bar k_A^z\,\delta\Big(\sqrt{\bar k_A^2+m_A^2}+\sqrt{\bar k_B^2+m_B^2}-\sum E_f\Big)\Big|_{\bar k_B^z=\sum p_f^z-\bar k_A^z}\\
&=\int d\bar k_A^z\,\delta\Big(\sqrt{\bar k_A^2+m_A^2}+\sqrt{\big(\textstyle\sum p_f^z-\bar k_A^z\big)^2+m_B^2}-\sum E_f\Big)\equiv\int d\bar k_A^z\,\delta\big(f(\bar k_A^z)\big)\\
&=\frac{1}{\Big|\frac{df(\bar k_A)}{d\bar k_A}\Big|_{f(\bar k_A)=0}}=\frac{1}{\Big|\frac{\bar k_A^z}{\bar E_A}-\frac{\bar k_B^z}{\bar E_B}\Big|}\equiv\frac{1}{|v_A-v_B|}.
\end{aligned}
$$

$|v_A-v_B|$：该参考系中 beams 的相对速度。 从而

$$
\begin{aligned}
d\sigma&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)(2\pi)^2\delta^{(2)}(k_B^\perp-\bar k_B^\perp)\\
&\quad\times\int\frac{d^3k_A}{(2\pi)^3}\frac{\phi_A(k_A)}{\sqrt{2E_A}}\int\frac{d^3\bar k_A}{(2\pi)^3}\frac{\phi_A^*(\bar k_A)}{\sqrt{2\bar E_A}}\\
&\quad\times\int\frac{d^3k_B}{(2\pi)^3}\frac{\phi_B(k_B)}{\sqrt{2E_B}}\int\frac{d^3\bar k_B}{(2\pi)^3}\frac{\phi_B^*(\bar k_B)}{\sqrt{2\bar E_B}}\\
&\quad\times\mathcal M(\{k_i\}\to\{p_f\})\,\mathcal M^*(\{\bar k_i\}\to\{p_f\})\\
&\quad\times(2\pi)^4\delta^{(4)}\Big(\sum k_i-\sum p_f\Big)(2\pi)^4\delta^{(4)}\Big(\sum\bar k_i-\sum p_f\Big)\\[3pt]
&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)(2\pi)\delta(k_B^x-\bar k_B^x)\,(2\pi)\delta(k_B^y-\bar k_B^y)\\
&\quad\times\int\frac{dk_A^x}{2\pi}\frac{\phi_A(k_A)}{\sqrt{2E_A}}\int\frac{d\bar k_A^x}{2\pi}\frac{\phi_A^*(\bar k_A)}{\sqrt{2\bar E_A}}\\
&\quad\times\int\frac{dk_B^x}{2\pi}\frac{\phi_B(k_B)}{\sqrt{2E_B}}\int\frac{d\bar k_B^x}{2\pi}\frac{\phi_B^*(\bar k_B)}{\sqrt{2\bar E_B}}\\
&\quad\times\int\frac{dk_A^y}{2\pi}\int\frac{d\bar k_A^y}{2\pi}\int\frac{dk_B^y}{2\pi}\int\frac{d\bar k_B^y}{2\pi}\\
&\quad\times\int\frac{dk_A^z}{2\pi}\int\frac{d\bar k_A^z}{2\pi}\int\frac{dk_B^z}{2\pi}\int\frac{d\bar k_B^z}{2\pi}\\
&\quad\times\mathcal M(\{k_i\}\to\{p_f\})\,\mathcal M^*(\{\bar k_i\}\to\{p_f\})\\
&\quad\times(2\pi)\delta\Big(k_A^x+k_B^x-\sum p_f^x\Big)(2\pi)\delta\Big(k_A^y+k_B^y-\sum p_f^y\Big)\\
&\quad\times(2\pi)\delta\Big(k_A^z+k_B^z-\sum p_f^z\Big)(2\pi)\delta\Big(E_A+E_B-\sum E_f\Big)\\
&\quad\times(2\pi)\delta\Big(\bar k_A^x+\bar k_B^x-\sum p_f^x\Big)(2\pi)\delta\Big(\bar k_A^y+\bar k_B^y-\sum p_f^y\Big)\\
&\quad\times(2\pi)\delta\Big(\bar k_A^z+\bar k_B^z-\sum p_f^z\Big)(2\pi)\delta\Big(\bar E_A+\bar E_B-\sum E_f\Big).
\end{aligned}
$$

（其中 $(2\pi)\delta(k_B^x-\bar k_B^x)(2\pi)\delta(k_B^y-\bar k_B^y)$ 与 $\int d\bar k_B^x$、$\int d\bar k_B^y$ 相消；$\int d\bar k_A^z\,d\bar k_B^z$ 与最后两个 $\delta$ 一起按上面的计算给出 $\frac{1}{|v_A-v_B|}$。）

$$
\begin{aligned}
&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\frac{1}{|v_A-v_B|}\\
&\quad\times\int\frac{dk_A^x}{2\pi}\frac{\phi_A(k_A)}{\sqrt{2E_A}}\int\frac{d\bar k_A^x}{2\pi}\frac{\phi_A^*(\bar k_A)}{\sqrt{2\bar E_A}}\int\frac{dk_B^x}{2\pi}\frac{\phi_B(k_B)}{\sqrt{2E_B}}\ \frac{\phi_B^*(\bar k_B)}{\sqrt{2\bar E_B}}\\
&\quad\times\int\frac{dk_A^y}{2\pi}\int\frac{d\bar k_A^y}{2\pi}\int\frac{dk_B^y}{2\pi}\int\frac{dk_A^z}{2\pi}\int\frac{dk_B^z}{2\pi}\\
&\quad\times\mathcal M(\{k_i\}\to\{p_f\})\,\mathcal M^*(\{\bar k_i\}\to\{p_f\})\\
&\quad\times(2\pi)\delta\Big(k_A^x+k_B^x-\sum p_f^x\Big)(2\pi)\delta\Big(k_A^y+k_B^y-\sum p_f^y\Big)\\
&\quad\times(2\pi)\delta\Big(k_A^z+k_B^z-\sum p_f^z\Big)(2\pi)\delta\Big(E_A+E_B-\sum E_f\Big)\\
&\quad\times(2\pi)\delta\Big(\bar k_A^x+k_B^x-\sum p_f^x\Big)(2\pi)\delta\Big(\bar k_A^y+k_B^y-\sum p_f^y\Big).
\end{aligned}
$$

此时 $\bar k_B^\perp=k_B^\perp$；对 $\bar k_A^x,\bar k_A^y$ 积分，自动有 $k_A^\perp=\bar k_A^\perp$。连同 $\bar k_A^z+\bar k_B^z=\sum p_f^z$、$\bar E_A+\bar E_B=\sum E_f$：

$$
\left\{\begin{aligned}
&k_A^z+k_B^z=\bar k_A^z+\bar k_B^z && \text{①}\\
&E_A+E_B=\bar E_A+\bar E_B && \text{②}\\
&\bar k_A^\perp=k_A^\perp && \text{③④}\\
&\bar k_B^\perp=k_B^\perp && \text{⑤⑥}
\end{aligned}\right.
\qquad 6\ \text{方程}\ \to\ \bar k_A=k_A,\quad \bar k_B=k_B,\qquad\text{即 }\bar k_i=k_i .
$$

$$
\begin{aligned}
d\sigma&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\frac{1}{|v_A-v_B|}\\
&\quad\times\int\frac{dk_A^x}{2\pi}\int\frac{dk_A^y}{2\pi}\int\frac{dk_A^z}{2\pi}\frac{\phi_A(k_A)}{\sqrt{2E_A}}\frac{\phi_A^*(k_A)}{\sqrt{2E_A}}\\
&\quad\times\int\frac{dk_B^x}{2\pi}\int\frac{dk_B^y}{2\pi}\int\frac{dk_B^z}{2\pi}\frac{\phi_B(k_B)}{\sqrt{2E_B}}\frac{\phi_B^*(k_B)}{\sqrt{2E_B}}\\
&\quad\times\mathcal M(\{k_i\}\to\{p_f\})\,\mathcal M^*(\{k_i\}\to\{p_f\})\\
&\quad\times(2\pi)\delta\Big(k_A^x+k_B^x-\sum p_f^x\Big)(2\pi)\delta\Big(k_A^y+k_B^y-\sum p_f^y\Big)\\
&\quad\times(2\pi)\delta\Big(k_A^z+k_B^z-\sum p_f^z\Big)(2\pi)\delta\Big(E_A+E_B-\sum E_f\Big).
\end{aligned}
$$

在 $\phi_A,\phi_B$ 的 center $p_A,p_B$ 附近 $\mathcal M$ 基本不变，可提出积分。综上

$$
\begin{aligned}
d\sigma&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\frac{|\mathcal M(p_A,p_B\to\{p_f\})|^2}{2E_A2E_B|v_A-v_B|}\\
&\quad\times\int\frac{d^3k_A}{(2\pi)^3}\int\frac{d^3k_B}{(2\pi)^3}\,|\phi_A(k_A)|^2|\phi_B(k_B)|^2(2\pi)^4\delta^{(4)}\Big(k_A+k_B-\sum p_f\Big)\\
&\approx\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\frac{|\mathcal M(p_A,p_B\to\{p_f\})|^2}{2E_A2E_B|v_A-v_B|}(2\pi)^4\delta^{(4)}\Big(p_A+p_B-\sum p_f\Big)\\
&\quad\times\underbrace{\int\frac{d^3k_A}{(2\pi)^3}\int\frac{d^3k_B}{(2\pi)^3}|\phi_A(k_A)|^2|\phi_B(k_B)|^2}_{\text{归一化条件}\ \to\ 1},
\end{aligned}
$$

> **【微分散射截面】**
> 
> $$\begin{aligned}d\sigma&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\frac{|\mathcal M(p_A,p_B\to\{p_f\})|^2}{2E_A2E_B|v_A-v_B|}\\ &\quad\times(2\pi)^4\delta^{(4)}\Big(p_A+p_B-\sum p_f\Big).\end{aligned}$$
>

不再与波包有关！

$$
\int d\Pi_n=\prod_f\int\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}(2\pi)^4\delta^{(4)}\Big(p_A+p_B-\sum p_f\Big)
$$

是 Lorentz invariant，$\mathcal M$ 也是 Lorentz invariant。 但

$$
\frac{1}{E_AE_B|v_A-v_B|}=\frac{1}{|E_Bp_A^z-E_Ap_B^z|}=\frac{1}{|\epsilon_{\mu xy\nu}p_A^\mu p_B^\nu|}\quad\text{不是，与参考系有关},
$$

但在 $z$-boost 下不变（不同参考系下的 cross-section）。

## 2-body $\to$ 2-body in center-of-mass frame (CM)

CM frame 动量守恒 $\Rightarrow\ \vec p_A=-\vec p_B$，$\vec p_1=-\vec p_2\ \Rightarrow\ p_1=|\vec p_A|=|\vec p_B|=|\vec p_2|$。

$$
\begin{aligned}
\int d\Pi_2&=\int\frac{dp_1\,p_1^2\,d\Omega}{(2\pi)^3\,2E_1\,2E_2}(2\pi)\delta\big(E_{\text{cm}}-E_1(p_1)-E_2(p_1)\big),\qquad E_1=\sqrt{p_1^2+m_1^2},\ E_2=\sqrt{p_1^2+m_2^2}\\
&=\int d\Omega\,\frac{p_1^2}{(2\pi)^3\,2E_1\,2E_2}(2\pi)\frac{1}{\Big|\frac{d}{dp_1}\big(E_{\text{cm}}-E_1(p_1)-E_2(p_1)\big)\Big|_{E_{\text{cm}}-E_1(p_1)-E_2(p_1)=0}}\\
&=\int d\Omega\,\frac{p_1^2}{16\pi^2E_1E_2}\Big(\frac{p_1}{E_1}+\frac{p_1}{E_2}\Big)^{-1}
=\int d\Omega\,\frac{|\vec p_1|}{16\pi^2E_{\text{cm}}} .
\end{aligned}
$$

> **【CM 系中的 $2\to2$ 截面】**
> 
> $$\Big(\frac{d\sigma}{d\Omega}\Big)_{\text{CM}}=\frac{1}{2E_A2E_B|v_A-v_B|}\frac{|\vec p_1|}{(2\pi)^2\,4E_{\text{cm}}}|\mathcal M(p_Ap_B\to p_1p_2)|^2 .$$
>
> 若 $m_A=m_B=m_1=m_2=m$ 或 $p_i\approx E_i$，则有
> 
> $$\Big(\frac{d\sigma}{d\Omega}\Big)_{\text{CM}}\approx\frac{|\mathcal M|^2}{64\pi^2E_{\text{cm}}^2}.$$
>

至此，给出了 cross-section。

## Decay Rate

将所有 $p_i$ 积分，从而得到总的衰变概率。此时初态仅有 1 个粒子 $A$，且考虑 rest frame。从而

$$
\begin{aligned}
\mathcal P(AB\to1,2,\dots,n)&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\big|{}_{\text{out}}\langle p_1\cdots p_n|\phi_A\phi_B\rangle_{\text{in}}\big|^2\\
&=\frac{1}{2m_A}\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\big|\mathcal M(m_A,\vec 0\to\{p_f\})\big|^2(2\pi)^4\delta^{(4)}\Big(p_A-\sum p_f\Big).
\end{aligned}
$$

## 4.6　用 Feynman Diagram 计算 $S$-matrix 以及 $\mathcal M$

上一节已将可观测量（cross section，decay rate，…）与 $\mathcal M$ 联系。此处仅给结论：

> **【$i\mathcal M$ 与图】**
> 
> $$i\mathcal M\cdot(2\pi)^4\delta^{(4)}(p_A+p_B-\textstyle\sum p_f)=\text{connected, amputated sum}.$$
>

![图 17](/posts/qft-note-2/fig_17.png)

![图 18](/posts/qft-note-2/fig_18.png)

**Amputated：**（去掉外线上的 self-energy 修正）

![图 19](/posts/qft-note-2/fig_19.png)

### Formalism (not strict)

![图 20](/posts/qft-note-2/fig_20.png)

1 阶项为

$$
\begin{aligned}
&{}_0\langle p_1p_2|\mathcal T\Big(-i\frac{\lambda}{4!}\int d^4x\,\phi_I^4(x)\Big)|p_Ap_B\rangle_0\\
&={}_0\langle p_1p_2|\mathcal N\Big(-i\frac{\lambda}{4!}\int d^4x\,\phi_I^4(x)+\text{contractions}\Big)|p_Ap_B\rangle_0 .
\end{aligned}
$$

注意此时左右非 $|0\rangle$，故应考虑 $\phi$ 与 $|p\rangle$ 的 contraction：

$$
\begin{aligned}
\phi_I^+(x)|p\rangle_0&=\int\frac{d^3k}{(2\pi)^3}\frac{1}{\sqrt{2E_k}}a_ke^{-ik\cdot x}\big(\sqrt{2E_p}\,a_p^\dagger|0\rangle\big)\\
&=\int\frac{d^3k}{(2\pi)^3}\frac{1}{\sqrt{2E_k}}(2\pi)^3\delta^{(3)}(\vec k-\vec p)\sqrt{2E_p}\,|0\rangle=e^{-ip\cdot x}|0\rangle .
\end{aligned}
$$

从而可令

$$
\overbrace{\phi_I(x)|p\rangle}=e^{-ip\cdot x}|0\rangle,\qquad \overbrace{\langle p|\phi_I(x)}=\langle0|e^{ip\cdot x}.
$$

1 阶项中，仅有形如 $\langle p_1p_2|\phi_I\phi_I\phi_I\phi_I|p_Ap_B\rangle$（四个外态各与一个 $\phi_I$ 收缩）的项 connected，对应

![图 21](/posts/qft-note-2/fig_21.png)

$\ \displaystyle=(4!)\Big(-i\frac{\lambda}{4!}\Big)\int d^4x\,e^{-ip_Ax}e^{-ip_Bx}e^{ip_1x}e^{ip_2x}=(-i\lambda)(2\pi)^4\delta^{(4)}(p_A+p_B-p_1-p_2)$

> **【$\phi^4$ 的最低阶结果】**
> 
> $$\Rightarrow\ \mathcal M=-\lambda,\qquad\text{在一阶近似下}\quad\Big(\frac{d\sigma}{d\Omega}\Big)_{\text{CM}}=\frac{\lambda^2}{64\pi^2E_{\text{cm}}^2},$$
> 
> $$\sigma_{\text{total}}=\frac12\int d\Omega\Big(\frac{d\sigma}{d\Omega}\Big)_{\text{cm}}=\frac{\lambda^2}{32\pi E_{\text{cm}}^2}.$$
>

$\Rightarrow$ 可实验测量，确定 $\lambda$。

## 4.7　Feynman Rules for Fermions

**Extra rule** 考虑交换带来的 $(-1)$ 因子。

Contraction：

$$
\overbrace{\psi(x)\bar\psi(y)}=S_F(x-y),\qquad \overbrace{\psi(x)\psi(y)}=\overbrace{\bar\psi(x)\bar\psi(y)}=0,
$$

$$
\mathcal N(\psi_1\psi_2\bar\psi_3\bar\psi_4)\big|_{\psi_1\text{ 与 }\bar\psi_3\text{ 收缩}}=-\overbrace{\psi_1\bar\psi_3}\,\mathcal N(\psi_2\bar\psi_4)=-S_F(x_1-x_3)\mathcal N(\psi_2\bar\psi_4).
$$

移到一边（也考虑反对易号）再提出 contraction。

对 fermion 外态：

$$
\begin{aligned}
\overbrace{\psi_I(x)|\vec p,s\rangle}&=\int\frac{d^3p'}{(2\pi)^3}\frac{1}{\sqrt{2E_{p'}}}\sum_{s'}a_{p'}^{s'}u^{s'}(p')e^{-ip'\cdot x}\sqrt{2E_p}\,a_p^{s\dagger}|0\rangle\\
&=e^{-ip\cdot x}u^s(p)|0\rangle\qquad\text{}\Rightarrow\text{ 可推广到 antifermion。}
\end{aligned}
$$

### Yukawa Theory（Dirac $\sim$ K-G interaction）

$$
H=H_{\text{Dirac}}+H_{\text{KG}}+g\int d^3x\,\bar\psi\psi\phi .
$$

考虑 fermion($p$) + fermion($k$) $\to$ fermion($p'$) + fermion($k'$)。

仅有 2 阶项对此散射有贡献，举出其中一项为例：

$$
\langle p',k'|\frac{1}{2!}(-ig)\int d^4x\,\bar\psi\psi\phi\,(-ig)\int d^4y\,\bar\psi\psi\phi\,|p,k\rangle
$$

（收缩：$\langle p'|$ 与 $\bar\psi(x)$，$\psi(x)$ 与 $|p\rangle$，$\langle k'|$ 与 $\bar\psi(y)$，$\psi(y)$ 与 $|k\rangle$，$\phi(x)$ 与 $\phi(y)$。）

$$
\begin{aligned}
&=(-ig)^2\int\frac{d^4q}{(2\pi)^4}\underbrace{\frac{i}{q^2-m_\phi^2}}_{\text{internal }\phi\text{ line}}(2\pi)^4\delta^{(4)}(p'-p+q)\times(2\pi)^4\delta^{(4)}(k'-k-q)\,\bar u(p')u(p)\,\bar u(k')u(k)\\
&=\frac{-ig^2}{q^2-m_\phi^2}\bar u(p')u(p)\,\bar u(k')u(k)\,(2\pi)^4\delta^{(4)}(p'+k'-p-k)=i\mathcal M\,(2\pi)^4\delta^{(4)}(p'+k'-p-k).
\end{aligned}
$$

（$\frac1{2!}$ 与 $x,y$ 交换的 $2!$ 因子抵消。）

![图 22](/posts/qft-note-2/fig_22.png)

故

> **【Yukawa 散射的两个 2 阶贡献】**
> 

![图 23](/posts/qft-note-2/fig_23.png)

>
> 还有一种 2 阶贡献：
> 

![图 24](/posts/qft-note-2/fig_24.png)

对应 $\langle p',k'|\frac{1}{2!}(-ig)\int d^4x\,\bar\psi\psi\phi\,(-ig)\int d^4y\,\bar\psi\psi\phi\,|p,k\rangle$ 中另一种收缩（$\langle p'|$ 与 $\bar\psi(x)$，$\psi(x)$ 与 $|k\rangle$，$\langle k'|$ 与 $\bar\psi(y)$，$\psi(y)$ 与 $|p\rangle$）。 **但 2 个 diagram 之间可能有 extra sign！**

![图 25](/posts/qft-note-2/fig_25.png)

![图 26](/posts/qft-note-2/fig_26.png)

**对于 a closed loop of $n$ fermion propagators**：

![图 27](/posts/qft-note-2/fig_27.png)

$$
\begin{aligned}
&=\bar\psi\psi\,\bar\psi\psi\,\bar\psi\psi\,\bar\psi\psi\qquad\text{（每个 $\psi$ 与下一个 $\bar\psi$ 收缩，首个 $\bar\psi$ 与末个 $\psi$ 收缩）}\\
&=\underbrace{(-1)}_{\text{将 }\bar\psi\text{ 移到末尾}}\operatorname{Tr}\big[\overbrace{\psi\bar\psi}\,\overbrace{\psi\bar\psi}\,\overbrace{\psi\bar\psi}\,\overbrace{\psi\bar\psi}\big]
=(-1)\operatorname{Tr}[S_FS_FS_FS_F] .
\end{aligned}
$$

## Yukawa Potential

![图 28](/posts/qft-note-2/fig_28.png)

在 **非相对论极限**（non-relativistic limit） 下计算，$m\gg|\vec p|$：

$$
p=(m,\vec p),\quad k=(m,\vec k),\quad p'=(m,\vec p'),\quad k'=(m,\vec k'),\qquad u^s(p)=\sqrt m\begin{pmatrix}\xi^s\\ \xi^s\end{pmatrix}\ \text{etc.},
$$

$$
(p'-p)^2=-|\vec p'-\vec p|^2+\mathcal O(\vec p^4).
$$

Review：normalization of $\xi$，$\xi^{s'\dagger}\xi^s=\delta^{ss'}$，

$$
\bar u^{s'}(p')u^s(p)=2m\,\xi^{s'\dagger}\xi^s=2m\delta^{ss'},\qquad \bar u^{r'}(k')u^r(k)=2m\,\xi^{r'\dagger}\xi^r=2m\delta^{rr'} .
$$

$$
\begin{aligned}
i\mathcal M&=(-ig)^2\Big(\underbrace{\bar u(p')u(p)}_{2m\delta^{ss'}}\ \underbrace{\frac{i}{(p'-p)^2-m_\phi^2}}_{-\frac{i}{|\vec p'-\vec p|^2+m_\phi^2}}\ \underbrace{\bar u(k')u(k)}_{2m\delta^{rr'}}\Big)\\
&=ig^2\frac{1}{|\vec p'-\vec p|^2+m_\phi^2}\,2m\delta^{ss'}\,2m\delta^{rr'} .
\end{aligned}
$$

$\Rightarrow$ 矩阵元中还有动量守恒项。

**Born Approximation of scattering：**

$$
\langle p'|iT|p\rangle=-i\tilde V(\vec q)(2\pi)\delta(E_{p'}-E_p),\qquad \vec q=\vec p'-\vec p .
$$

对比得

> **【Yukawa potential】**
> 
> $$\tilde V(\vec q)=\frac{-g^2}{|\vec q|^2+m_\phi^2}\quad\Rightarrow\quad V(\vec x)=-\frac{g^2}{4\pi}\frac1re^{-m_\phi r}\qquad\text{（attractive）}.$$
>

$f_1(p)\bar f_2(k)\to f_1(p')\bar f_2(k')$：

$$
\bar v^s(k)v^{s'}(k')\approx m\big(\xi^{s\dagger},\,-\xi^{s\dagger}\big)\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}\xi^{s'}\\-\xi^{s'}\end{pmatrix}=-2m\delta^{ss'} .
$$

![图 29](/posts/qft-note-2/fig_29.png)

> **【结论】**
>
> Yukawa potential is universally attractive.

## 4.8　Feynman Rules for QED

![图 30](/posts/qft-note-2/fig_30.png)

In **Lorentz 规范**（Lorentz gauge） $\partial_\mu A^\mu=0$ $\to$ $p\cdot\epsilon=0$； field equation：$\partial^2A_\mu=0$（$p^2=0$），每个分量均满足 $m=0$ 的 Klein–Gordon Eqn.  
$\downarrow$ momentum-space solution：$\epsilon_\mu(p)e^{-ip\cdot x}$，$p^2=0$，$\epsilon_\mu(p)$：任意 4-vector。

$$
A_\mu(x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_p}}\sum_{r=0}^3\big(a_p^r\epsilon_\mu^r(p)e^{-ip\cdot x}+a_p^{r\dagger}\epsilon_\mu^{r*}(p)e^{ip\cdot x}\big),
$$

$r=0,1,2,3$ $\Rightarrow$ basis of polarization vector。

但要求 initial/final state 的 photon transversely polarized：

$$
\epsilon^\mu=(0,\vec\epsilon),\quad \vec p\cdot\vec\epsilon=0;\qquad \text{left/right polarized}\ \Rightarrow\ \epsilon^\mu=(0,1,\pm i,0)/\sqrt2 .
$$

## Coulomb Potential

![图 31](/posts/qft-note-2/fig_31.png)

non-relativistic limit：$\bar u(p')\gamma^0u(p)=u^\dagger(p')u(p)\approx+2m\xi'^\dagger\xi$，$\bar u(p')\gamma^iu(p)$ 可略，$g_{00}=+1$：

$$
i\mathcal M=\frac{+ie^2}{-|\vec p'-\vec p|^2}(2m\xi'^\dagger\xi)_p(2m\xi'^\dagger\xi)_kg_{00}=\frac{-ie^2}{|\vec p'-\vec p|^2}(2m\xi'^\dagger\xi)_p(2m\xi'^\dagger\xi)_k .
$$

与 Yukawa 情形相比多出 extra $-1$ $\Rightarrow$ repulsive potential。

particle–antiparticle：

![图 32](/posts/qft-note-2/fig_32.png)

## 参考文献

1.  M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Addison-Wesley, 1995), Chapter 4.

2.  D. Tong, *Lectures on Quantum Field Theory*, University of Cambridge lecture notes, Chapter 3 (Interacting Fields).
