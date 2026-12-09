---
title: "😭Quantum Field Theory Note (2) | Interacting Systems, Wick's Theorem and Feynman Diagrams"
date: 2022-04-11T21:12:47+08:00
draft: false
math: true
tags: ["Quantum Field Theory", "Feynman Diagrams", "Handwritten Notes"]
categories: ["Physics Notes"]
---

For the n-th time I've crash-coursed my way up to Feynman diagrams. Yay!

<!--more-->

In this section we want to use the free-field Feynman propagator, which we have already solved exactly, to expand the Feynman propagator of an interacting system perturbatively. The perturbative expansion here uses the Dyson equation in the Dirac (interaction) picture. Each term of the expansion can be computed by doing contractions with Wick's theorem, and this contraction process can in turn be represented pictorially by Feynman diagrams. After that, giving the corresponding Feynman rules for each kind of interaction simplifies the expansion～

In Feynman diagrams we also run into divergences such as vacuum loops. Here they are handled with the linked-cluster theorem; the physics of this part (related to the vacuum energy) will be studied further later.

The most typical application of Feynman diagrams is computing the experimental observables of quantum field theory: scattering cross sections and decay rates. The non-relativistic approximation of scattering also gives approximate non-relativistic potentials: the Yukawa potential, the Coulomb potential, and so on.

Wick's theorem and Feynman diagrams are useful far beyond this. When I get the chance I'll post some notes on their use in many-body physics～

**Handwritten original (PDF):** [qft_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qft_02/qft_02_handwritten.pdf)

**LaTeX typeset version (PDF):** [qft_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qft_02/qft_02_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/496822658>

---

## 1　Interacting Field & Feynman Diagram

## Renormalizable Theory

Field theory ignores short-distance, high-energy physics: when doing the $\int d^3p$ integral one should in fact impose a **high-energy cutoff** $\Lambda$ and then take the limit $\Lambda\to\infty$. We hope the physical quantities we compute are independent of $\Lambda$ $\to$ **renormalizable**.

If the coupling constant has negative dimensionality of (mass/$\Lambda$), the theory is non-renormalizable.

The most common interacting theories:

- $\phi^4$ theory: $\displaystyle \mathcal L=\frac12(\partial\phi)^2-\frac12m^2\phi^2-\frac{\lambda}{4!}\phi^4$ (standard electroweak theory)

- QED: ($e^-$ & EM field)

$$
\mathcal L_{\text{QED}}=\mathcal L_{\text{Dirac}}+\mathcal L_{\text{Maxwell}}+\mathcal L_{\text{int}}
       =\bar\psi(i\partial\!\!\!/-m)\psi-\frac14F_{\mu\nu}F^{\mu\nu}-e\underbrace{\bar\psi\gamma^\mu\psi}_{j^\mu}A_\mu
$$

- Yukawa Theory: (nucleon ($\psi$) & pion ($\phi$))

$$
\mathcal L_{\text{Yukawa}}=\mathcal L_{\text{Dirac}}+\mathcal L_{\text{K-G}}+\mathcal L_{\text{int}}=\mathcal L_{\text{Dirac}}+\mathcal L_{\text{K-G}}-g\bar\psi\psi\phi
$$

Weakly coupled theories can be treated with perturbation theory; there are also **strongly coupled field theories**, which show the following exotic phenomena:

- **Charge fractionalization**: elementary excitations in solids can carry fractional charge $1/N$ ($N\in2\mathbb Z+1$), e.g. the fractional quantum Hall effect.

- **Confinement**: the elementary excitations of QCD are quarks, but they never appear alone, only in groups of three (baryons) or together with an antiquark (mesons).

- **Emergent space**: certain four-dimensional field theories at strong coupling become ten-dimensional theories of quantum gravity, whose excitations behave like gravitons moving in a higher dimension (AdS/CFT correspondence).

## Prerequisite 1: Dyson’s Formula

In the **interaction picture**, $H=H_0+H_{\text{int}}$,

$$
{}|\psi(t)\rangle_I=e^{iH_0t}|\psi(t)\rangle_S,\qquad O_I=e^{iH_0t}O_Se^{-iH_0t},\qquad H_I=e^{iH_0t}H_{\text{int}}e^{-iH_0t}.
$$

The EOM in this picture is then

$$
i\frac{d|\psi(t)\rangle_I}{dt}=H_I(t)|\psi(t)\rangle_I .
$$

Introduce the time-evolution operator $|\psi(t)\rangle_I=U_I(t,t_0)|\psi(t_0)\rangle_I$; then

$$
i\frac{d}{dt}U_I(t,t_0)=H_I(t)U_I(t,t_0).
$$

Integrating:

$$
U_I(t,t_0)=U(t_0,t_0)+(-i)\int_{t_0}^tH_I(t')U_I(t',t_0)\,dt' .
$$

Iterate (requiring $H_I$ to be a perturbation): substituting $U_I^{(0)}(t,t_0)=\mathbf 1$ gives

$$
\begin{aligned}
U_I^{(1)}(t,t_0)&=\mathbf 1+(-i)\int_{t_0}^tH_I(t')\,dt',\\
U_I^{(2)}(t,t_0)&=\mathbf 1+(-i)\int_{t_0}^tH_I(t')\,dt'+(-i)^2\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,H_I(t')H_I(t''),\\
&\ \,\vdots\\
U_I(t,t_0)&=\mathbf 1+(-i)\int_{t_0}^tdt'\,H_I(t')+\cdots\\
&\quad+(-i)^n\int_{t_0}^tdt_1\int_{t_0}^{t_1}dt_2\cdots\int_{t_0}^{t_{n-1}}dt_n\,H_I(t_1)H_I(t_2)\cdots H_I(t_n)+\cdots
\end{aligned}
$$

Using **time ordering**:

![Figure 1](/posts/qft-note-2/fig_1.png)

$$
\begin{aligned}
&\mathcal T\,(-i)^2\int_{t_0}^tdt'\int_{t_0}^tdt''\,H_I(t')H_I(t'')\\
&=(-i)^2\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,H_I(t')H_I(t'')+(-i)^2\int_{t_0}^tdt'\int_{t'}^{t}dt''\,H_I(t'')H_I(t')\\
&=(-i)^2\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,H_I(t')H_I(t'')+(-i)^2\int_{t_0}^tdt''\int_{t_0}^{t''}dt'\,H_I(t'')H_I(t')\\
&=2(-i)^2\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,H_I(t')H_I(t'') .
\end{aligned}
$$

The last terms of the second and third lines are the same, differing only in the integration variables (swapping the order of integration). Hence

> **[Dyson’s formula]**
> 
> $$\begin{aligned}U_I(t,t_0)&=1+(-i)\int_{t_0}^tdt_1\,H_I(t_1)+\cdots+\frac{(-i)^n}{n!}\mathcal T\Big\{\int_{t_0}^tdt_1\cdots dt_n\,H_I(t_1)\cdots H_I(t_n)\Big\}+\cdots\\ &=\mathcal T\exp\Big(-i\int_{t_0}^tdt'\,H_I(t')\Big).\end{aligned}$$
>

## Prerequisite 2: interacting ground state

Once the interaction is introduced, the free-theory GS $|0\rangle$ is no longer the overall GS; suppose the interacting GS is $|\Omega\rangle$.  
It is similar in the path integral formalism: the ensemble we average over changes, but in the end we expand perturbatively and solve within the free-theory ensemble (which we know how to compute). Here, too, we convert $|\Omega\rangle$ into a form that can be computed with the free GS $|0\rangle$.

Let us try to compute the **Feynman propagator** of the interacting theory, $\langle\Omega|\mathcal T\phi(x)\phi(y)|\Omega\rangle$.

$$
e^{-iHT}|0\rangle=\sum_ne^{-iE_nT}|n\rangle\langle n|0\rangle
\ \underset{\text{requires }\langle\Omega|0\rangle\neq0}{\overset{\text{under weak interaction}}{=}}\ e^{-iE_0T}|\Omega\rangle\langle\Omega|0\rangle+\sum_{n\neq0}e^{-iE_nT}|n\rangle\langle n|0\rangle
$$

$$
\Rightarrow\quad|\Omega\rangle=\big(e^{-iE_0T}\langle\Omega|0\rangle\big)^{-1}\Big(e^{-iHT}|0\rangle-\sum_{n\neq0}e^{-iE_nT}|n\rangle\langle n|0\rangle\Big).
$$

Let $T\to\infty(1-i\epsilon)$; then the $n\neq0$ contributions decay faster than the $n=0$ one:

$$
\begin{aligned}
{}|\Omega\rangle&=\lim_{T\to\infty(1-i\epsilon)}\big(e^{-iE_0T}\langle\Omega|0\rangle\big)^{-1}e^{-iHT}|0\rangle\\
&=\lim_{T\to\infty(1-i\epsilon)}\big(e^{-iE_0(T+t_0)}\langle\Omega|0\rangle\big)^{-1}e^{-iH(T+t_0)}|0\rangle\\
&=\lim_{T\to\infty(1-i\epsilon)}\big(e^{-iE_0(t_0-(-T))}\langle\Omega|0\rangle\big)^{-1}e^{-iH(t_0-(-T))}e^{-iH_0(-T-t_0)}|0\rangle\\
&=\lim_{T\to\infty(1-i\epsilon)}\big(e^{-iE_0(t_0-(-T))}\langle\Omega|0\rangle\big)^{-1}U_I(t_0,-T)|0\rangle ,
\end{aligned}
$$

where in the third line we inserted $e^{-iH_0(-T-t_0)}$, using $H_0|0\rangle=0$. Likewise,

$$
\langle\Omega|=\lim_{T\to\infty(1-i\epsilon)}\langle0|U_I(T,t_0)\big(e^{-iE_0(T-t_0)}\langle0|\Omega\rangle\big)^{-1}.
$$

Let $x^0>y^0>t_0$; then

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

we get

$$
\langle\Omega|\phi(x)\phi(y)|\Omega\rangle=\lim_{T\to\infty(1-i\epsilon)}\frac{\langle0|U_I(T,x^0)\phi_I(x)U_I(x^0,y^0)\phi_I(y)U_I(y^0,-T)|0\rangle}{\langle0|U_I(T,-T)|0\rangle}.
$$

\[At the bottom of the page this equation is partly covered by a watermark; it has been completed from the text above.\]

Hence the Feynman propagator

> **[Two-point function of an interacting system]**
> 
> $$\begin{aligned}\langle\Omega|\mathcal T\phi(x)\phi(y)|\Omega\rangle&=\lim_{T\to\infty}\frac{\langle0|\mathcal T\phi_I(x)\phi_I(y)\exp\big[-i\int_{-T}^TH_I(t')dt'\big]|0\rangle}{\langle0|\mathcal T\exp\big[-i\int_{-T}^TH_I(t')dt'\big]|0\rangle}\\ &=\frac{\langle0|\mathcal T\phi_I(x)\phi_I(y)\exp\big[-i\int_{-\infty}^{\infty}H_I(t')dt'\big]|0\rangle}{\langle0|\mathcal T\exp\big[-i\int_{-\infty}^{+\infty}H_I(t')dt'\big]|0\rangle}.\end{aligned}$$
>

This has been reduced to a computation in the free GS; afterwards we just expand $U_I$ to whatever order we need!  
After expanding, terms such as $\langle0|\mathcal T\phi(x_1)\cdots\phi(x_n)|0\rangle$ appear, which are computed with Wick’s Theorem.

## Wick’s Theorem

Interaction Picture $\xrightarrow{\ \text{no }H_{\text{int}}\ }$ Heisenberg Picture. Split $\phi(x)$ into 2 parts (creation and annihilation operators):

$$
\phi_I(x)=\phi_I^+(x)+\phi_I^-(x),\qquad \phi_I^\pm(x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_p}}\,a_p^\mp e^{\mp ip\cdot x}.
$$

Considering only the free part is equivalent to the Heisenberg Picture of the free theory.

$$
\phi_I^+|0\rangle=0,\qquad \langle0|\phi_I^-=0 .
$$

Hence, if $x^0>y^0$:

$$
\begin{aligned}
\mathcal T\phi_I(x)\phi_I(y)&=\phi_I(x)\phi_I(y)=\big(\phi_I^+(x)+\phi_I^-(x)\big)\big(\phi_I^+(y)+\phi_I^-(y)\big)\\
&=\underbrace{:\phi_I(x)\phi_I(y):}_{\text{creation operators to the left, annihilation operators to the right}}+\,[\phi_I^+(x),\phi_I^-(y)] .
\end{aligned}
$$

The normal-ordered part must vanish once sandwiched in $\langle0|\cdots|0\rangle$.

If $y^0>x^0$, then

$$
\mathcal T\phi_I(x)\phi_I(y)=\,:\phi_I(y)\phi_I(x):+\,[\phi_I^+(y),\phi_I^-(x)] .
$$

Let us write (this is called a **contraction**)

> **[Contraction and the Feynman propagator]**
> 
> $$\overbrace{\phi_I(x)\phi_I(y)}=\begin{cases}[\phi_I^+(x),\phi_I^-(y)], & x^0>y^0\\ [\phi_I^+(y),\phi_I^-(x)], & y^0>x^0\end{cases}\qquad\text{(both are c-numbers)}.$$
>
> Since $\langle0|:\phi\cdots\phi:|0\rangle=0$, we have
> 
> $$\langle0|\mathcal T\phi(x)\phi(y)|0\rangle=\overbrace{\phi(x)\phi(y)}=D_F(x-y)\qquad\text{(Feynman propagator)}.$$
>

($\phi_I$ is just the $\phi$ of the Heisenberg Picture, so we may write $\phi_I\equiv\phi$.)

The generalized version is Wick’s Theorem:

> **[Wick’s theorem]**
> 
> $$\mathcal T\phi(x_1)\cdots\phi(x_n)=\,:\phi(x_1)\cdots\phi(x_n):+\ \text{all possible contractions}.$$
>

Write $\phi_i\equiv\phi(x_i)$.

**Example 1**

$$
\begin{aligned}\mathcal T\phi_1\phi_2\phi_3\phi_4=\,:\phi_1\phi_2\phi_3\phi_4:&+D_F(x_1-x_2)D_F(x_3-x_4)\\&+D_F(x_1-x_3)D_F(x_2-x_4)+D_F(x_1-x_4)D_F(x_2-x_3),\end{aligned}
$$

hence

$$
\langle0|\mathcal T\phi_1\phi_2\phi_3\phi_4|0\rangle=D_F(x_1-x_2)D_F(x_3-x_4)+D_F(x_1-x_3)D_F(x_2-x_4)+D_F(x_1-x_4)D_F(x_2-x_3).
$$

## Feynman Diagram

We can represent $\langle0|\mathcal T\phi_1\cdots\phi_m|0\rangle$ with Feynman Diagrams.

![Figure 2](/posts/qft-note-2/fig_2.png)

![Figure 3](/posts/qft-note-2/fig_3.png)

![Figure 4](/posts/qft-note-2/fig_4.png)

(The three diagrams correspond to the three pairwise pairings of the four fields $\phi_1$, etc.)

In the perturbative expansion, Feynman Diagrams turn the expressions for the contractions in $\langle0|\mathcal T\phi_i\cdots\phi_j|0\rangle$ into pictures.

**Example 2**

$$
\langle\Omega|\mathcal T\phi(x)\phi(y)|\Omega\rangle=\frac{\langle0|\mathcal T\phi_I(x)\phi_I(y)\exp\big[-i\int_{-\infty}^\infty H_I(t')dt'\big]|0\rangle}{\langle0|\mathcal T\exp\big[-i\int_{-\infty}^\infty H_I(t')dt'\big]|0\rangle}\equiv\frac{\mathcal N}{\mathcal D}.
$$

Expand the numerator to first order in $\phi^4$ theory:

$$
\begin{aligned}
\mathcal N&=\langle0|\mathcal T\Big\{\phi_I(x)\phi_I(y)+\phi_I(x)\phi_I(y)\Big[-i\int dt\,H_I(t)\Big]+\cdots\Big\}|0\rangle\\
&=D_F(x-y)+\langle0|\mathcal T\phi_I(x)\phi_I(y)\Big(-i\frac{\lambda}{4!}\Big)\int dt\int d^3z\,e^{iH_0t}\phi^4(z)e^{-iH_0t}|0\rangle\\
&=D_F(x-y)+\langle0|\mathcal T\phi_I(x)\phi_I(y)\Big(-i\frac{\lambda}{4!}\Big)\int d^4z\,\phi_I^4(z)|0\rangle\\
&=D_F(x-y)+\Big(-i\frac{\lambda}{4!}\Big)\int d^4z\,\underbrace{\langle0|\mathcal T\phi(x)\phi(y)\phi^4(z)|0\rangle}_{\text{computed with Wick's theorem}} .
\end{aligned}
$$

The corresponding Feynman Diagrams:

![Figure 5](/posts/qft-note-2/fig_5.png)

![Figure 6](/posts/qft-note-2/fig_6.png)

*Labels: 种 = ways.*

![Figure 7](/posts/qft-note-2/fig_7.png)

*Labels: 从而 = hence, 恰好可以作为 = can serve exactly as, 引入 = introduce, 若有 = if there are, 应对其作积分 = should be integrated over, 个数 = number of, 对应 = corresponds to.*

For higher orders one can introduce the **symmetry number**. In general, $n$ vertices can be connected in $n!\,(4!)^n$ ways (thus cancelling, in $\frac1{n!}\big(-i\frac{\lambda}{4!}\int dx_i\big)^n$, the factor $\big(\frac1{4!}\big)^n\frac1{n!}$), but when there is a symmetry the number of inequivalent diagrams is reduced to $\dfrac{n!\,(4!)^n}{S}$. $S$: Symmetry number.

![Figure 8](/posts/qft-note-2/fig_8.png)

*Labels: 本应有 = there should be, 种 = ways, 有 = there are, 相当于 = equivalent to, 与 = and, 的结合 = combination of.*

**Example 3** (most general) No symmetry at all (schematic):

![Figure 9](/posts/qft-note-2/fig_9.png)

> **[Number of distinct Feynman diagrams]**
> 
> $$\frac{n!\,(4!)^n}{S}\quad\text{is the number of distinct Feynman diagrams (}S\text{: symmetry number)}.$$
>

![Figure 10](/posts/qft-note-2/fig_10.png)

*Labels: 总结 = summary, 尚未考虑分母，仅考虑 = denominator not yet considered, only considering.*

## Momentum Space Feynman Rule

Feynman Propagator:

$$
D_F(x-y)=\int\frac{d^4p}{(2\pi)^4}\frac{i}{p^2-m^2+i\epsilon}e^{-ip\cdot(x-y)},\qquad \tilde D_F(p)=\frac{i}{p^2-m^2+i\epsilon}.
$$

The propagator is simpler in momentum space.

Connection with position space: F.T. the $x,y$ of the external points, write every $D_F$ as the F.T. of $\tilde D_F$, and finally drop the $p$-integrals corresponding to the external legs.

![Figure 11](/posts/qft-note-2/fig_11.png)

$\ \longrightarrow\ \displaystyle\int d^4z\,e^{-ip_1z}e^{-ip_2z}e^{-ip_3z}e^{ip_4z}=(2\pi)^4\delta^{(4)}(p_1+p_2+p_3-p_4)$

Each vertex corresponds to momentum conservation, so we need to introduce $(2\pi)^4\delta^{(4)}(\sum p_{\text{in}}-\sum p_{\text{out}})$. The arrows can be arbitrary, since $D_F(x-y)=D_F(y-x)$. Finally integrate over all internal legs.

Since we are only adding momenta to the position-space Feynman Diagrams, the diagrams are the same and so are the Symmetry Factors. The corresponding Feynman Rules for Momentum Space:

![Figure 12](/posts/qft-note-2/fig_12.png)

(Note at the $e^{-ip\cdot x}$ of rule 3: the result obtained is in Position Space.)

We can also skip some of these results and go step by step:

![Figure 13](/posts/qft-note-2/fig_13.png)

## Disconnected Piece

These bring in $\infty$ divergences:

![Figure 14](/posts/qft-note-2/fig_14.png)

*Labels: 多余 = redundant.*

$$
\underbrace{\int\frac{d^4p_3}{(2\pi)^4}\tilde D_F(p_3)}_{D_F(0)}\ \underbrace{\int\frac{d^4p_4}{(2\pi)^4}\tilde D_F(p_4)}_{D_F(0)}\ \int\frac{d^4p_1}{(2\pi)^4}\tilde D_F(p_1)\tilde D_F(p_1),\qquad
(2\pi)^4\delta^{(4)}(0)=2T\cdot V .
$$

### Exponentiation of the disconnected diagrams

![Figure 15](/posts/qft-note-2/fig_15.png)

*Labels: 结论 = conclusion.*

And the denominator

$$
\mathcal D=\langle0|\mathcal T\exp\Big[-i\int_{-\infty}^{\infty}H_I(t')dt'\Big]|0\rangle=\exp[\text{disconnected sum}],
$$

so that

![Figure 16](/posts/qft-note-2/fig_16.png)

This can be generalized further:

> **[$n$-point function]**
> 
> $$\langle\Omega|\mathcal T\phi_1\cdots\phi_n|\Omega\rangle=\text{connected sum with }n\text{ external legs}.$$
>

## Disconnected sum, vacuum energy & vacuum bubble

The disconnected sum is related to the **vacuum energy**.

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

The disconnected sum contains the factor $(2\pi)^4\delta^{(4)}(0)=2T\cdot V$, so

> **[Vacuum energy density]**
> 
> $$\frac{E_0}{V}=i\,[\text{disconnected sum}]\big/\big[(2\pi)^4\delta^{(4)}(0)\big].$$
>

## Scattering

Connecting QFT with experiment. The observables are the **cross section** and the **decay rate**; these are what QFT should predict.

Initial state $|i\rangle$, final state $|f\rangle$; the probability amplitude to evolve from $|i\rangle$ to $|f\rangle$ is

$$
\langle f|S|i\rangle=\lim_{T\to\infty}\langle f|U(T,-T)|i\rangle,\qquad
S=\underbrace{\mathbf 1}_{\text{nothing happens}}+\underbrace{iT}_{\text{scattering occurs}} .
$$

$S$ and $T$ must respect 4-momentum conservation, so they should carry $(2\pi)^4\delta^{(4)}(\sum p_i-\sum p_f)$:

> **[Definition of $\mathcal M$]**
> 
> $$\langle p_1p_2\cdots|iT|k_Ak_B\cdots\rangle=(2\pi)^4\delta^{(4)}\Big(\sum k-\sum p\Big)\cdot i\mathcal M(\{k_i\}\to\{p_f\}).$$
>

Here $\mathcal M$ plays the same role as the scattering amplitude in quantum mechanics.

Next we derive the relation of $i\mathcal M$ to the decay rate and the scattering amplitude.

**Wave packet.**

$$
{}|\phi\rangle=\int\frac{d^3k}{(2\pi)^3}\frac{1}{\sqrt{2E_k}}\phi(\vec k)|\vec k\rangle,\qquad |\vec k\rangle=\sqrt{2E_k}\,a_k^\dagger|0\rangle\ \Rightarrow\ \langle\vec p|\vec q\rangle=2E_p(2\pi)^3\delta^{(3)}(\vec p-\vec q),
$$

With this relativistic normalization, the normalization takes a relativistically invariant form:

$$
\text{normalization}\quad\langle\phi|\phi\rangle=1\quad\Longleftrightarrow\quad\int\frac{d^3k}{(2\pi)^3}|\phi(\vec k)|^2=1 .
$$

We want to compute the probability

$$
\mathcal P=|\underbrace{\langle\phi_1\phi_2\cdots|}_{\text{future}}\underbrace{\phi_A\phi_B\rangle}_{\text{past}}|^2 .
$$

Taking into account the spatial separation of the $A$ and $B$ wave packets introduces a phase:

$$
{}|\phi_A\phi_B\rangle_{\text{in}}=\int\frac{d^3k_A}{(2\pi)^3}\int\frac{d^3k_B}{(2\pi)^3}\frac{\phi_A(\vec k_A)\phi_B(\vec k_B)e^{-i\vec b\cdot\vec k_B}}{\sqrt{(2E_A)(2E_B)}}|\vec k_A\vec k_B\rangle_{\text{in}},
$$

and likewise

$$
{}_{\text{out}}\langle\phi_1\phi_2\cdots|=\Big(\prod_f\int\frac{d^3p_f}{(2\pi)^3}\frac{\phi_f(p_f)}{\sqrt{2E_{p_f}}}\Big)\,{}_{\text{out}}\langle p_1p_2\cdots| .
$$

What we now need is ${}_{\text{out}}\langle p_1p_2\cdots|S|\vec k_A\vec k_B\rangle_{\text{in}}$.

The probability of scattering into $d^3p_1\cdots d^3p_n$ is

$$
\mathcal P(AB\to1,2,\dots,n)=\underbrace{\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\big|{}_{\text{out}}\langle p_1\cdots p_n|\phi_A\phi_B\rangle_{\text{in}}\big|^2}_{\text{dropping the integral over }dp_f\text{ gives the expression in a given frame}} .
$$

$\phi_A\phi_B$ depends on $\vec b$; after integration it is Lorentz invariant.

For one $A$ and many $\{B_i\}$, the number of scattering events is

$$
N=\sum_{\substack{\text{all incident}\\ B_i\ \text{packet}}}\mathcal P_{B_i}=\int d^2b\,n_B\,\mathcal P(\vec b)
$$

(we may as well count by $\vec b$; $n_B$: at $\vec b$, the areal density of the corresponding $B_i$.)

**Cross section:**

$$
\sigma=\frac{N}{n_B}=\frac{\int d^2b\,n_B\mathcal P(\vec b)}{n_B}\ \overset{n_B\ \text{const}}{=\!=}\ \int d^2b\,\mathcal P(\vec b).
$$

It is in fact $d\sigma$, since it only contains the outgoing probability into $\prod_fd^3p_f$. Hence (expanding $|\phi_A\phi_B\rangle_{\text{in}}$; $\bar k$ is a dummy variable)

$$
\begin{aligned}
d\sigma&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\int d^2b\,\big|{}_{\text{out}}\langle p_1\cdots p_n|\phi_A\phi_B\rangle_{\text{in}}\big|^2_{(\vec b)}\\
&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\underbrace{\int d^2b\ e^{i\vec b\cdot(\bar k_B-k_B)}}_{(2\pi)^2\delta^{(2)}(k_B^\perp-\bar k_B^\perp)}
\Big(\prod_{i=A,B}\int\frac{d^3k_i}{(2\pi)^3}\frac{\phi_i(k_i)}{\sqrt{2E_i}}\int\frac{d^3\bar k_i}{(2\pi)^3}\frac{\phi_i^*(\bar k_i)}{\sqrt{2\bar E_i}}\Big)\\
&\quad\times\big({}_{\text{out}}\langle\{p_f\}|\{k_i\}\rangle_{\text{in}}\big)\big({}_{\text{out}}\langle\{p_f\}|\{\bar k_i\}\rangle_{\text{in}}\big)^* .
\end{aligned}
$$

Then, from the $S$-matrix and the definition of $i\mathcal M$,

$$
\langle p_1p_2\cdots|iT|k_Ak_B\cdots\rangle=(2\pi)^4\delta^{(4)}\Big(\sum k-\sum p\Big)\cdot i\mathcal M(\{k_i\}\to\{p_f\}),
$$

and ignoring the completely unchanged case (no scattering):

$$
\begin{aligned}
\big({}_{\text{out}}\langle\{p_f\}|\{k_i\}\rangle_{\text{in}}\big)&=i\mathcal M(\{k_i\}\to\{p_f\})(2\pi)^4\delta^{(4)}\Big(\sum k_i-\sum p_f\Big),\\
\big({}_{\text{out}}\langle\{p_f\}|\{\bar k_i\}\rangle_{\text{in}}\big)^*&=-i\mathcal M^*(\{\bar k_i\}\to\{p_f\})(2\pi)^4\delta^{(4)}\Big(\sum\bar k_i-\sum p_f\Big).
\end{aligned}
$$

Next we use the $\delta$-functions to integrate over $\bar{\boldsymbol k}_i$. The $\int\bar k_i^x$ and $\int\bar k_i^y$ integrals are trivial and give $\bar k_A^\perp=k_A^\perp$, $\bar k_B^\perp=k_B^\perp$. Now the $\bar k^z$ integral:

$$
\begin{aligned}
&\int d\bar k_A^z\,d\bar k_B^z\,\delta\Big(\bar k_A^z+\bar k_B^z-\sum p_f^z\Big)\,\delta\Big(\bar E_A+\bar E_B-\sum E_f\Big)\\
&=\int d\bar k_A^z\,\delta\Big(\sqrt{\bar k_A^2+m_A^2}+\sqrt{\bar k_B^2+m_B^2}-\sum E_f\Big)\Big|_{\bar k_B^z=\sum p_f^z-\bar k_A^z}\\
&=\int d\bar k_A^z\,\delta\Big(\sqrt{\bar k_A^2+m_A^2}+\sqrt{\big(\textstyle\sum p_f^z-\bar k_A^z\big)^2+m_B^2}-\sum E_f\Big)\equiv\int d\bar k_A^z\,\delta\big(f(\bar k_A^z)\big)\\
&=\frac{1}{\Big|\frac{df(\bar k_A)}{d\bar k_A}\Big|_{f(\bar k_A)=0}}=\frac{1}{\Big|\frac{\bar k_A^z}{\bar E_A}-\frac{\bar k_B^z}{\bar E_B}\Big|}\equiv\frac{1}{|v_A-v_B|}.
\end{aligned}
$$

$|v_A-v_B|$: the relative velocity of the beams in this frame. Hence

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

(Here $(2\pi)\delta(k_B^x-\bar k_B^x)(2\pi)\delta(k_B^y-\bar k_B^y)$ cancels against $\int d\bar k_B^x$ and $\int d\bar k_B^y$; $\int d\bar k_A^z\,d\bar k_B^z$ together with the last two $\delta$'s gives $\frac{1}{|v_A-v_B|}$ by the calculation above.)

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

Now $\bar k_B^\perp=k_B^\perp$; integrating over $\bar k_A^x,\bar k_A^y$ automatically gives $k_A^\perp=\bar k_A^\perp$. Together with $\bar k_A^z+\bar k_B^z=\sum p_f^z$ and $\bar E_A+\bar E_B=\sum E_f$:

$$
\left\{\begin{aligned}
&k_A^z+k_B^z=\bar k_A^z+\bar k_B^z && \text{①}\\
&E_A+E_B=\bar E_A+\bar E_B && \text{②}\\
&\bar k_A^\perp=k_A^\perp && \text{③④}\\
&\bar k_B^\perp=k_B^\perp && \text{⑤⑥}
\end{aligned}\right.
\qquad 6\ \text{equations}\ \to\ \bar k_A=k_A,\quad \bar k_B=k_B,\qquad\text{i.e. }\bar k_i=k_i .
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

Near the centers of $\phi_A,\phi_B$, i.e. $p_A,p_B$, $\mathcal M$ is essentially constant and can be pulled out of the integral. Putting it all together,

$$
\begin{aligned}
d\sigma&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\frac{|\mathcal M(p_A,p_B\to\{p_f\})|^2}{2E_A2E_B|v_A-v_B|}\\
&\quad\times\int\frac{d^3k_A}{(2\pi)^3}\int\frac{d^3k_B}{(2\pi)^3}\,|\phi_A(k_A)|^2|\phi_B(k_B)|^2(2\pi)^4\delta^{(4)}\Big(k_A+k_B-\sum p_f\Big)\\
&\approx\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\frac{|\mathcal M(p_A,p_B\to\{p_f\})|^2}{2E_A2E_B|v_A-v_B|}(2\pi)^4\delta^{(4)}\Big(p_A+p_B-\sum p_f\Big)\\
&\quad\times\underbrace{\int\frac{d^3k_A}{(2\pi)^3}\int\frac{d^3k_B}{(2\pi)^3}|\phi_A(k_A)|^2|\phi_B(k_B)|^2}_{\text{normalization condition}\ \to\ 1},
\end{aligned}
$$

> **[Differential cross section]**
> 
> $$\begin{aligned}d\sigma&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\frac{|\mathcal M(p_A,p_B\to\{p_f\})|^2}{2E_A2E_B|v_A-v_B|}\\ &\quad\times(2\pi)^4\delta^{(4)}\Big(p_A+p_B-\sum p_f\Big).\end{aligned}$$
>

No longer depends on the wave packets!

$$
\int d\Pi_n=\prod_f\int\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}(2\pi)^4\delta^{(4)}\Big(p_A+p_B-\sum p_f\Big)
$$

is Lorentz invariant, and $\mathcal M$ is also Lorentz invariant. But

$$
\frac{1}{E_AE_B|v_A-v_B|}=\frac{1}{|E_Bp_A^z-E_Ap_B^z|}=\frac{1}{|\epsilon_{\mu xy\nu}p_A^\mu p_B^\nu|}\quad\text{is not; it depends on the frame},
$$

though it is invariant under $z$-boosts (cross-sections in different frames).

## 2-body $\to$ 2-body in center-of-mass frame (CM)

Momentum conservation in the CM frame $\Rightarrow\ \vec p_A=-\vec p_B$, $\vec p_1=-\vec p_2\ \Rightarrow\ p_1=|\vec p_A|=|\vec p_B|=|\vec p_2|$.

$$
\begin{aligned}
\int d\Pi_2&=\int\frac{dp_1\,p_1^2\,d\Omega}{(2\pi)^3\,2E_1\,2E_2}(2\pi)\delta\big(E_{\text{cm}}-E_1(p_1)-E_2(p_1)\big),\qquad E_1=\sqrt{p_1^2+m_1^2},\ E_2=\sqrt{p_1^2+m_2^2}\\
&=\int d\Omega\,\frac{p_1^2}{(2\pi)^3\,2E_1\,2E_2}(2\pi)\frac{1}{\Big|\frac{d}{dp_1}\big(E_{\text{cm}}-E_1(p_1)-E_2(p_1)\big)\Big|_{E_{\text{cm}}-E_1(p_1)-E_2(p_1)=0}}\\
&=\int d\Omega\,\frac{p_1^2}{16\pi^2E_1E_2}\Big(\frac{p_1}{E_1}+\frac{p_1}{E_2}\Big)^{-1}
=\int d\Omega\,\frac{|\vec p_1|}{16\pi^2E_{\text{cm}}} .
\end{aligned}
$$

> **[$2\to2$ cross section in the CM frame]**
> 
> $$\Big(\frac{d\sigma}{d\Omega}\Big)_{\text{CM}}=\frac{1}{2E_A2E_B|v_A-v_B|}\frac{|\vec p_1|}{(2\pi)^2\,4E_{\text{cm}}}|\mathcal M(p_Ap_B\to p_1p_2)|^2 .$$
>
> If $m_A=m_B=m_1=m_2=m$ or $p_i\approx E_i$, then
> 
> $$\Big(\frac{d\sigma}{d\Omega}\Big)_{\text{CM}}\approx\frac{|\mathcal M|^2}{64\pi^2E_{\text{cm}}^2}.$$
>

This gives the cross-section.

## Decay Rate

Integrate over all $p_i$ to get the total decay probability. Now the initial state has only 1 particle $A$, and we work in its rest frame. Hence

$$
\begin{aligned}
\mathcal P(AB\to1,2,\dots,n)&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\big|{}_{\text{out}}\langle p_1\cdots p_n|\phi_A\phi_B\rangle_{\text{in}}\big|^2\\
&=\frac{1}{2m_A}\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\big|\mathcal M(m_A,\vec 0\to\{p_f\})\big|^2(2\pi)^4\delta^{(4)}\Big(p_A-\sum p_f\Big).
\end{aligned}
$$

## 4.6　Computing the $S$-matrix and $\mathcal M$ with Feynman Diagrams

The previous section related the observables (cross section, decay rate, ...) to $\mathcal M$. Here we only state the result:

> **[$i\mathcal M$ and diagrams]**
> 
> $$i\mathcal M\cdot(2\pi)^4\delta^{(4)}(p_A+p_B-\textstyle\sum p_f)=\text{connected, amputated sum}.$$
>

![Figure 17](/posts/qft-note-2/fig_17.png)

*Labels: 最终结果总会带上 = the final result always carries, 因子，则求 = factor, so to compute, 的 = of.*

![Figure 18](/posts/qft-note-2/fig_18.png)

**Amputated:** (remove the self-energy corrections on the external lines)

![Figure 19](/posts/qft-note-2/fig_19.png)

### Formalism (not strict)

![Figure 20](/posts/qft-note-2/fig_20.png)

*Labels: 对应 = corresponds to, 图 = diagram, 故不在考虑范围内 = so it is not considered.*

The first-order term is

$$
\begin{aligned}
&{}_0\langle p_1p_2|\mathcal T\Big(-i\frac{\lambda}{4!}\int d^4x\,\phi_I^4(x)\Big)|p_Ap_B\rangle_0\\
&={}_0\langle p_1p_2|\mathcal N\Big(-i\frac{\lambda}{4!}\int d^4x\,\phi_I^4(x)+\text{contractions}\Big)|p_Ap_B\rangle_0 .
\end{aligned}
$$

Note that now the left and right states are not $|0\rangle$, so we must also consider contractions of $\phi$ with $|p\rangle$:

$$
\begin{aligned}
\phi_I^+(x)|p\rangle_0&=\int\frac{d^3k}{(2\pi)^3}\frac{1}{\sqrt{2E_k}}a_ke^{-ik\cdot x}\big(\sqrt{2E_p}\,a_p^\dagger|0\rangle\big)\\
&=\int\frac{d^3k}{(2\pi)^3}\frac{1}{\sqrt{2E_k}}(2\pi)^3\delta^{(3)}(\vec k-\vec p)\sqrt{2E_p}\,|0\rangle=e^{-ip\cdot x}|0\rangle .
\end{aligned}
$$

So we can set

$$
\overbrace{\phi_I(x)|p\rangle}=e^{-ip\cdot x}|0\rangle,\qquad \overbrace{\langle p|\phi_I(x)}=\langle0|e^{ip\cdot x}.
$$

In the first-order term, only terms of the form $\langle p_1p_2|\phi_I\phi_I\phi_I\phi_I|p_Ap_B\rangle$ (each of the four external states contracted with one $\phi_I$) are connected, corresponding to

![Figure 21](/posts/qft-note-2/fig_21.png)

$\ \displaystyle=(4!)\Big(-i\frac{\lambda}{4!}\Big)\int d^4x\,e^{-ip_Ax}e^{-ip_Bx}e^{ip_1x}e^{ip_2x}=(-i\lambda)(2\pi)^4\delta^{(4)}(p_A+p_B-p_1-p_2)$

> **[Lowest-order result for $\phi^4$]**
> 
> $$\Rightarrow\ \mathcal M=-\lambda,\qquad\text{at first order}\quad\Big(\frac{d\sigma}{d\Omega}\Big)_{\text{CM}}=\frac{\lambda^2}{64\pi^2E_{\text{cm}}^2},$$
> 
> $$\sigma_{\text{total}}=\frac12\int d\Omega\Big(\frac{d\sigma}{d\Omega}\Big)_{\text{cm}}=\frac{\lambda^2}{32\pi E_{\text{cm}}^2}.$$
>

$\Rightarrow$ This can be measured experimentally to determine $\lambda$.

## 4.7　Feynman Rules for Fermions

**Extra rule:** include the $(-1)$ factor from exchange.

Contraction:

$$
\overbrace{\psi(x)\bar\psi(y)}=S_F(x-y),\qquad \overbrace{\psi(x)\psi(y)}=\overbrace{\bar\psi(x)\bar\psi(y)}=0,
$$

$$
\mathcal N(\psi_1\psi_2\bar\psi_3\bar\psi_4)\big|_{\psi_1\text{ contracted with }\bar\psi_3\text{}}=-\overbrace{\psi_1\bar\psi_3}\,\mathcal N(\psi_2\bar\psi_4)=-S_F(x_1-x_3)\mathcal N(\psi_2\bar\psi_4).
$$

Move them to one side (keeping track of the anticommutation signs) and then pull out the contraction.

For fermion external states:

$$
\begin{aligned}
\overbrace{\psi_I(x)|\vec p,s\rangle}&=\int\frac{d^3p'}{(2\pi)^3}\frac{1}{\sqrt{2E_{p'}}}\sum_{s'}a_{p'}^{s'}u^{s'}(p')e^{-ip'\cdot x}\sqrt{2E_p}\,a_p^{s\dagger}|0\rangle\\
&=e^{-ip\cdot x}u^s(p)|0\rangle\qquad\text{}\Rightarrow\text{ generalizes to antifermions.}
\end{aligned}
$$

### Yukawa Theory (Dirac $\sim$ K-G interaction)

$$
H=H_{\text{Dirac}}+H_{\text{KG}}+g\int d^3x\,\bar\psi\psi\phi .
$$

Consider fermion($p$) + fermion($k$) $\to$ fermion($p'$) + fermion($k'$).

Only the 2nd-order terms contribute to this scattering; take one of them as an example:

$$
\langle p',k'|\frac{1}{2!}(-ig)\int d^4x\,\bar\psi\psi\phi\,(-ig)\int d^4y\,\bar\psi\psi\phi\,|p,k\rangle
$$

(Contractions: $\langle p'|$ with $\bar\psi(x)$, $\psi(x)$ with $|p\rangle$, $\langle k'|$ with $\bar\psi(y)$, $\psi(y)$ with $|k\rangle$, $\phi(x)$ with $\phi(y)$.)

$$
\begin{aligned}
&=(-ig)^2\int\frac{d^4q}{(2\pi)^4}\underbrace{\frac{i}{q^2-m_\phi^2}}_{\text{internal }\phi\text{ line}}(2\pi)^4\delta^{(4)}(p'-p+q)\times(2\pi)^4\delta^{(4)}(k'-k-q)\,\bar u(p')u(p)\,\bar u(k')u(k)\\
&=\frac{-ig^2}{q^2-m_\phi^2}\bar u(p')u(p)\,\bar u(k')u(k)\,(2\pi)^4\delta^{(4)}(p'+k'-p-k)=i\mathcal M\,(2\pi)^4\delta^{(4)}(p'+k'-p-k).
\end{aligned}
$$

(The $\frac1{2!}$ cancels against the factor from exchanging $x,y$, which is $2!$.)

![Figure 22](/posts/qft-note-2/fig_22.png)

Therefore

> **[The two 2nd-order contributions to Yukawa scattering]**
> 

![Figure 23](/posts/qft-note-2/fig_23.png)

>
> There is one more 2nd-order contribution:
> 

![Figure 24](/posts/qft-note-2/fig_24.png)

It corresponds to the other contraction in $\langle p',k'|\frac{1}{2!}(-ig)\int d^4x\,\bar\psi\psi\phi\,(-ig)\int d^4y\,\bar\psi\psi\phi\,|p,k\rangle$ ($\langle p'|$ with $\bar\psi(x)$, $\psi(x)$ with $|k\rangle$, $\langle k'|$ with $\bar\psi(y)$, $\psi(y)$ with $|p\rangle$). **But there may be an extra sign between the 2 diagrams!**

![Figure 25](/posts/qft-note-2/fig_25.png)

*Labels: 第二种收缩只需交换 = the second contraction only requires exchanging, 与 = and, 一次 = once.*

![Figure 26](/posts/qft-note-2/fig_26.png)

*Labels: 来自 = comes from, 的交换次数 = the number of exchanges of.*

**For a closed loop of $n$ fermion propagators**:

![Figure 27](/posts/qft-note-2/fig_27.png)

$$
\begin{aligned}
&=\bar\psi\psi\,\bar\psi\psi\,\bar\psi\psi\,\bar\psi\psi\qquad\text{(each $\psi$ contracts with the next $\bar\psi$, and the first $\bar\psi$ with the last $\psi$)}\\
&=\underbrace{(-1)}_{\text{moving }\bar\psi\text{ to the end}}\operatorname{Tr}\big[\overbrace{\psi\bar\psi}\,\overbrace{\psi\bar\psi}\,\overbrace{\psi\bar\psi}\,\overbrace{\psi\bar\psi}\big]
=(-1)\operatorname{Tr}[S_FS_FS_FS_F] .
\end{aligned}
$$

## Yukawa Potential

![Figure 28](/posts/qft-note-2/fig_28.png)

*Labels: 为了与经典的势场比较，来考查 = to compare with the classical potential, we examine, 仅有 = only, 有贡献 = contributes.*

Compute in the **non-relativistic limit**, $m\gg|\vec p|$:

$$
p=(m,\vec p),\quad k=(m,\vec k),\quad p'=(m,\vec p'),\quad k'=(m,\vec k'),\qquad u^s(p)=\sqrt m\begin{pmatrix}\xi^s\\ \xi^s\end{pmatrix}\ \text{etc.},
$$

$$
(p'-p)^2=-|\vec p'-\vec p|^2+\mathcal O(\vec p^4).
$$

Review: normalization of $\xi$, $\xi^{s'\dagger}\xi^s=\delta^{ss'}$,

$$
\bar u^{s'}(p')u^s(p)=2m\,\xi^{s'\dagger}\xi^s=2m\delta^{ss'},\qquad \bar u^{r'}(k')u^r(k)=2m\,\xi^{r'\dagger}\xi^r=2m\delta^{rr'} .
$$

$$
\begin{aligned}
i\mathcal M&=(-ig)^2\Big(\underbrace{\bar u(p')u(p)}_{2m\delta^{ss'}}\ \underbrace{\frac{i}{(p'-p)^2-m_\phi^2}}_{-\frac{i}{|\vec p'-\vec p|^2+m_\phi^2}}\ \underbrace{\bar u(k')u(k)}_{2m\delta^{rr'}}\Big)\\
&=ig^2\frac{1}{|\vec p'-\vec p|^2+m_\phi^2}\,2m\delta^{ss'}\,2m\delta^{rr'} .
\end{aligned}
$$

$\Rightarrow$ The matrix element also contains a momentum-conservation factor.

**Born Approximation of scattering:**

$$
\langle p'|iT|p\rangle=-i\tilde V(\vec q)(2\pi)\delta(E_{p'}-E_p),\qquad \vec q=\vec p'-\vec p .
$$

Comparing, we get

> **[Yukawa potential]**
> 
> $$\tilde V(\vec q)=\frac{-g^2}{|\vec q|^2+m_\phi^2}\quad\Rightarrow\quad V(\vec x)=-\frac{g^2}{4\pi}\frac1re^{-m_\phi r}\qquad\text{(attractive)}.$$
>

$f_1(p)\bar f_2(k)\to f_1(p')\bar f_2(k')$:

$$
\bar v^s(k)v^{s'}(k')\approx m\big(\xi^{s\dagger},\,-\xi^{s\dagger}\big)\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}\xi^{s'}\\-\xi^{s'}\end{pmatrix}=-2m\delta^{ss'} .
$$

![Figure 29](/posts/qft-note-2/fig_29.png)

*Labels: 外线 = external lines, 两者收缩方式不同，给出 = the two are contracted differently, giving, 这与 = this and, 的负号抵消 = cancel the minus sign of, 同理 = similarly, 之间也为 = between is also.*

> **[Conclusion]**
>
> Yukawa potential is universally attractive.

## 4.8　Feynman Rules for QED

![Figure 30](/posts/qft-note-2/fig_30.png)

*Labels: 中的 = in.*

In the **Lorentz gauge** $\partial_\mu A^\mu=0$ $\to$ $p\cdot\epsilon=0$; field equation: $\partial^2A_\mu=0$ ($p^2=0$), each component satisfies the $m=0$ Klein–Gordon Eqn.  
$\downarrow$ momentum-space solution: $\epsilon_\mu(p)e^{-ip\cdot x}$, $p^2=0$, $\epsilon_\mu(p)$: an arbitrary 4-vector.

$$
A_\mu(x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_p}}\sum_{r=0}^3\big(a_p^r\epsilon_\mu^r(p)e^{-ip\cdot x}+a_p^{r\dagger}\epsilon_\mu^{r*}(p)e^{ip\cdot x}\big),
$$

$r=0,1,2,3$ $\Rightarrow$ basis of polarization vectors.

But the photons in the initial/final states are required to be transversely polarized:

$$
\epsilon^\mu=(0,\vec\epsilon),\quad \vec p\cdot\vec\epsilon=0;\qquad \text{left/right polarized}\ \Rightarrow\ \epsilon^\mu=(0,1,\pm i,0)/\sqrt2 .
$$

## Coulomb Potential

![Figure 31](/posts/qft-note-2/fig_31.png)

Non-relativistic limit: $\bar u(p')\gamma^0u(p)=u^\dagger(p')u(p)\approx+2m\xi'^\dagger\xi$, $\bar u(p')\gamma^iu(p)$ is negligible, $g_{00}=+1$:

$$
i\mathcal M=\frac{+ie^2}{-|\vec p'-\vec p|^2}(2m\xi'^\dagger\xi)_p(2m\xi'^\dagger\xi)_kg_{00}=\frac{-ie^2}{|\vec p'-\vec p|^2}(2m\xi'^\dagger\xi)_p(2m\xi'^\dagger\xi)_k .
$$

Compared with the Yukawa case there is an extra $-1$ $\Rightarrow$ repulsive potential.

Particle–antiparticle:

![Figure 32](/posts/qft-note-2/fig_32.png)

## References

1.  M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Addison-Wesley, 1995), Chapter 4.

2.  D. Tong, *Lectures on Quantum Field Theory*, University of Cambridge lecture notes, Chapter 3 (Interacting Fields).
