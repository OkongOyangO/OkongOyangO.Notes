---
title: "😫Quantum Many-Body Note (5) | Wick's Theorem and Feynman Diagrams in the Canonical and Path-Integral Formalisms of Many-Body Systems"
date: 2022-04-28T18:21:50+08:00
draft: false
math: true
tags: ["Many-Body Physics", "Green's Function", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Wick's theorem and Feynman diagrams are not only useful in quantum field theory; they also apply to many-body systems in condensed matter. Just like the canonical formalism and the path integral formalism of quantum field theory, many-body systems also have these two formalisms, each with its own Wick's theorem and Feynman rules. Because many-body systems have richer forms of interaction and scattering, they also have a richer variety of Feynman diagrams and Feynman rules.

<!--more-->

This time I followed Roger Melko's online course (path integrals) and Chapter 5 of Wolfgang (canonical formalism).

Also linking an answer by the expert [@東雲正樹](https://www.zhihu.com/people/addf05a0e14de70d36baf1223c0a01e6):

[Can anyone explain the propagator to me? What exactly is this concept?](https://www.zhihu.com/question/266435083/answer/2447183807)

**Handwritten original (PDF):** [manybody_05_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_05/manybody_05_handwritten.pdf)

**LaTeX typeset version (PDF):** [manybody_05_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_05/manybody_05_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/506779939>

---

## 1　Perturbation Theory at $T=0$

The earlier GF method used the EOM, the spectral theorem and various approximations to avoid directly evaluating $\langle\cdots\rangle=\frac1Z\operatorname{Tr}\big(e^{-\beta\mathcal H}\cdots\big)$. **Perturbation theory**: starting from the free theory, perform a perturbative expansion and solve it exactly; in particular, use **Feynman diagrams** to simplify the procedure.

For $T=0$: $\langle\cdots\rangle\Rightarrow\langle E_0|\cdots|E_0\rangle$. Here $|E_0\rangle$ is the interacting GS, and we denote by $|\eta_0\rangle$ the free-theory GS.

## How do we handle the interacting GS?

$$
\mathcal H=\mathcal H_0+V,\qquad \mathcal H_0:\ \text{free theory},\quad V:\ \text{interaction}.
$$

$\mathcal H_0$ can usually be solved exactly: $\mathcal H_0|\eta_n\rangle=\eta_n|\eta_n\rangle$. For the interacting $\mathcal H$, we want to find its ground state $|E_0\rangle$.

$$
\langle\eta_0|V|E_0\rangle=\langle\eta_0|\mathcal H-\mathcal H_0|E_0\rangle=(E_0-\eta_0)\langle\eta_0|E_0\rangle
$$

We require $\langle\eta_0|E_0\rangle$ to be nonzero; otherwise the problem is non-perturbative. Thus

> **[Level shift]**
> 
> $$\Delta E_0\equiv E_0-\eta_0=\frac{\langle\eta_0|V|E_0\rangle}{\langle\eta_0|E_0\rangle}.$$
>

Define the **projectors**: $P_0=|\eta_0\rangle\langle\eta_0|$, $Q_0=1-P_0=\sum_{n=1}^\infty|\eta_n\rangle\langle\eta_n|$.

$\forall D$ s.t. $D\neq\eta_n$ ($\forall n$):

$$
(D-\mathcal H_0)|E_0\rangle=(D-\mathcal H+V)|E_0\rangle=(D-E_0+V)|E_0\rangle
\quad\Rightarrow\quad |E_0\rangle=\frac{1}{D-\mathcal H_0}(D-E_0+V)|E_0\rangle .
$$

Also $|E_0\rangle=(P_0+Q_0)|E_0\rangle=|\eta_0\rangle\langle\eta_0|E_0\rangle+Q_0|E_0\rangle$. Define

$$
{}|\tilde E_0\rangle=\frac{|E_0\rangle}{\langle\eta_0|E_0\rangle}=\underbrace{|\eta_0\rangle}_{\text{original GS}}+\underbrace{Q_0|\tilde E_0\rangle}_{\text{correction}},
$$

and substitute the expression for $|E_0\rangle$ above (using $[P_0,\mathcal H_0]_-=0$, $[Q_0,\mathcal H_0]_-=0$), which gives

$$
{}|\tilde E_0\rangle=|\eta_0\rangle+\frac{1}{D-\mathcal H_0}Q_0(D-E_0+V)|\tilde E_0\rangle \qquad\text{(can be iterated)}.
$$

Expanding, we approach $|\tilde E_0\rangle$ order by order:

> **[Expansion of $|\tilde E_0\rangle$ and of the level shift]**
> 
> $$|\tilde E_0\rangle=\sum_{m=0}^\infty\Big\{\frac{1}{D-\mathcal H_0}Q_0(D-E_0+V)\Big\}^m|\eta_0\rangle,$$
> 
> $$\Delta E_0=\langle\eta_0|V|\tilde E_0\rangle=\sum_{m=0}^\infty\langle\eta_0|V\Big\{\frac{1}{D-\mathcal H_0}Q_0(D-E_0+V)\Big\}^m|\eta_0\rangle .$$
>

1.  **Schrödinger’s perturbation theory**: $D=\eta_0$. If $V=\lambda v$, with $\lambda\sim$ coupling constant, then $\Delta E^{(m)}\sim\lambda^{m+1}$. But every term still contains higher-order pieces, which is bad for the summation.

2.  **Brillouin–Wigner perturbation theory**: $D=E_0$,

$$
{}|\tilde E_0\rangle=\sum_{m=0}^\infty\Big\{\frac{1}{E_0-\mathcal H_0}Q_0V\Big\}^m|\eta_0\rangle,\qquad
         \Delta E_0=\sum_{m=0}^\infty\langle\eta_0|V\Big\{\frac{1}{E_0-\mathcal H_0}Q_0V\Big\}^m|\eta_0\rangle .
$$

Same problem.

## 1.1　Adiabatically switch on the interaction

$$
\mathcal H_\alpha=\mathcal H_0+Ve^{-\alpha|t|},\qquad \alpha>0 .
$$

For $\alpha\to0^+$ this is essentially the steady interacting theory.

**Dirac picture.**

$$
V_D(t)e^{-\alpha|t|}=e^{\frac{i}{\hbar}\mathcal H_0t}\,V\,e^{-\frac{i}{\hbar}\mathcal H_0t}\exp(-\alpha|t|)\qquad\text{(}\alpha\text{ is a const, so it commutes)},
$$

$$
U_\alpha^D(t,t_0)=\sum_{n=0}^\infty\frac{1}{n!}\Big(-\frac{i}{\hbar}\Big)^n\int_{t_0}^t\!\!\cdots\!\int_{t_0}^t dt_1\cdots dt_n\,e^{-\alpha(|t_1|+\cdots+|t_n|)}\,
  \mathcal T_D\{V_D(t_1)\cdots V_D(t_n)\},
$$

$$
{}|\psi_\alpha^D(t)\rangle=U_\alpha^D(t,t_0)|\psi_\alpha^D(t_0)\rangle .
$$

$\alpha\to0$ is an adiabatic process, so we should have $|\psi_\alpha^D(-\infty)\rangle=|\eta_0\rangle\ \xrightarrow{\ \alpha\to0^+\ }\ |\psi_\alpha^D(0)\rangle=|E_0\rangle$ (the no-band-crossing assumption).

> **[Gell-Mann–Low theorem]**
> 
> $$\lim_{\alpha\to0}\frac{U_\alpha^D(0,-\infty)|\eta_0\rangle}{\langle\eta_0|U_\alpha^D(0,-\infty)|\eta_0\rangle}=\lim_{\alpha\to0}\frac{|\psi_\alpha^D(0)\rangle}{\langle\eta_0|\psi_\alpha^D(0)\rangle}\quad\text{is an eigenstate of }\mathcal H\text{ }.$$
>

By the assumption above, this eigenstate is $\propto|E_0\rangle$ (the ground state); we write it as

$$
\frac{|\psi_\alpha^D(0)\rangle}{\langle\eta_0|\psi_\alpha^D(0)\rangle}=|\tilde E_0\rangle .
$$

Likewise, we can also use it in the reverse direction and get

$$
{}|\tilde E_0'\rangle\equiv\lim_{\alpha\to0}\frac{U_\alpha^D(0,+\infty)|\eta_0\rangle}{\langle\eta_0|U_\alpha^D(0,+\infty)|\eta_0\rangle}.
$$

Since the phase of $|E_0\rangle$ itself is arbitrary $\Rightarrow$ we may set $|\tilde E_0\rangle=|\tilde E_0'\rangle$. Below we use these expressions for $|\tilde E_0\rangle$ to obtain the various correlations / GFs. Normalization:

$$
{}|E_0\rangle=\frac{|\tilde E_0\rangle}{\langle\tilde E_0|\tilde E_0\rangle^{1/2}}=\frac{|\tilde E_0'\rangle}{\langle\tilde E_0'|\tilde E_0'\rangle^{1/2}} .
$$

**Expectation values.**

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

where we substituted $A^H_\alpha(t)=U^D_\alpha(0,t)A^D_\alpha(t)U^D_\alpha(t,0)$ and $U^D_\alpha(+\infty,0)U^D_\alpha(0,-\infty)=U^D_\alpha(+\infty,-\infty)$. Similarly one can show

$$
\langle E_0|A^H(t)B^H(t')|E_0\rangle=\lim_{\alpha\to0}\frac{\langle\eta_0|U^D_\alpha(\infty,t)A^D(t)U^D_\alpha(t,t')B^D(t')U^D_\alpha(t',-\infty)|\eta_0\rangle}{\langle\eta_0|U^D_\alpha(+\infty,-\infty)|\eta_0\rangle}.
$$

As in QFT, writing $U^D_\alpha$ via the Dyson eqn. and in terms of the time-order operator, we can compute the contractions with Wick’s theorem and also draw Feynman diagrams.

Here we write down the result of the expansion (for the one-particle causal GF (Feynman propagator), $T=0$):

> **[Perturbative expansion of the causal GF]**
> 
> $$\begin{aligned} iG^{c}_{k\sigma}(t,t')=\lim_{\alpha\to0}\frac{1}{\langle\eta_0|S_\alpha|\eta_0\rangle}\sum_{\nu=0}^\infty\frac{1}{\nu!}\Big(-\frac{i}{\hbar}\Big)^\nu &\int_{-\infty}^{+\infty}\!\!\cdots\!\int_{-\infty}^{+\infty}dt_1\cdots dt_\nu\,e^{-\alpha(|t_1|+\cdots+|t_\nu|)}\\ &\times\langle\eta_0|\mathcal T_\varepsilon\{V(t_1)\cdots V(t_\nu)a_{k\sigma}(t)a^\dagger_{k\sigma}(t')\}|\eta_0\rangle . \end{aligned}$$
>

## 1.2　Wick’s theorem

Consider a **2-body interaction**:

$$
V(t)=\frac12\sum_{\substack{kl\\mn}}v(kl;mn)\,a_k^\dagger(t)a_l^\dagger(t)a_m(t)a_n(t),
$$

where $t$ is in the Dirac picture, because the Heisenberg picture cannot be computed exactly.

$$
a_k(t)=\exp\Big(\frac{i}{\hbar}\mathcal H_0t\Big)a_k\exp\Big(-\frac{i}{\hbar}\mathcal H_0t\Big)=\exp\Big(-\frac{i}{\hbar}(\varepsilon(k)-\mu)t\Big)a_k,
$$

$$
a_k^\dagger(t)=\exp\Big(\frac{i}{\hbar}(\varepsilon(k)-\mu)t\Big)a_k^\dagger .
$$

With the expansion of Sec. 5.1, we now need to evaluate expressions of the form

$$
\langle\eta_0|\mathcal T_\varepsilon\{\underbrace{a^\dagger_{k_1}(t_1)a^\dagger_{l_1}(t_1)a_{m_1}(t_1)a_{n_1}(t_1)}_{V_D(t_1)}\cdots
$$

$$
\cdots\underbrace{a^\dagger_{k_n}(t_n)a^\dagger_{l_n}(t_n)a_{m_n}(t_n)a_{n_n}(t_n)}_{V_D(t_n)}\,a_{k\sigma}(t)a^\dagger_{k\sigma}(t')\}|\eta_0\rangle
$$

(these are the quantities we need).

Take the free GS to be the **Fermi sphere**. Let

$$
\gamma^\dagger_{k\sigma}=\begin{cases}a^\dagger_{k\sigma}, & |k|>k_F\\ a_{k\sigma}, & |k|\le k_F\end{cases}\ \ \text{(creates an excitation)},\qquad
\gamma_{k\sigma}=\begin{cases}a_{k\sigma}, & |k|>k_F\\ a^\dagger_{k\sigma}, & |k|\le k_F\end{cases}\ \ \text{(annihilates an excitation)}.
$$

To fix the convention for contractions: excitation creators on the left, excitation annihilators on the right. Then $\forall k,\sigma$: $\gamma_{k\sigma}|\eta_0\rangle=0$, and $|\eta_0\rangle$ is the **Fermi vacuum**. In this way, just as in QFT, we can introduce the normal ordering $\gamma^\dagger\gamma^\dagger\cdots\gamma\gamma$ and Wick’s theorem.

> **[Contraction]**
> 
> $$\underbrace{A(t)B(t')}\equiv\mathcal T_\varepsilon\{A(t)B(t')\}-\mathcal N\{A(t)B(t')\}.$$
>

Hence

$$
\underbrace{\gamma_k(t)\gamma^\dagger_{k'}(t')}=\begin{cases}\gamma_k(t)\gamma^\dagger_{k'}(t')+\gamma^\dagger_{k'}(t')\gamma_k(t), & t>t'\\ 0, & t< t'\end{cases},
$$

$$
\underbrace{\gamma^\dagger_{k'}(t')\gamma_k(t)}=\begin{cases}-\gamma_k(t)\gamma^\dagger_{k'}(t')-\gamma^\dagger_{k'}(t')\gamma_k(t), & t>t'\\ 0, & t< t'\end{cases}.
$$

Since the time dependence of $\gamma$ is trivial, the above contractions vanish for $k\neq k'$. Let us examine the case $k=k'$:

$|k|>k_F$:

$$
\underbrace{a_k(t)a^\dagger_{k'}(t')}=\delta_{kk'}\begin{cases}\exp\big[-\frac{i}{\hbar}(\varepsilon(k)-\mu)(t-t')\big], & t>t'\\ 0, & t< t'\end{cases},
$$

$$
\underbrace{a^\dagger_{k'}(t')a_k(t)}=\delta_{kk'}\begin{cases}-\exp\big[-\frac{i}{\hbar}(\varepsilon(k)-\mu)(t-t')\big], & t>t'\\ 0, & t< t'\end{cases}.
$$

$|k|\le k_F$: note that here the normal ordering is defined in terms of $\gamma,\gamma^\dagger$, so for $|k|\le k_F$ the normal order is $aa^\dagger$.

$$
\underbrace{a_k(t)a^\dagger_{k'}(t')}=\delta_{kk'}\begin{cases}0, & t>t'\\ -\exp\big[-\frac{i}{\hbar}(\varepsilon(k)-\mu)(t-t')\big], & t< t'\end{cases},
$$

$$
\underbrace{a^\dagger_{k'}(t')a_k(t)}=\delta_{kk'}\begin{cases}0, & t>t'\\ \exp\big[-\frac{i}{\hbar}(\varepsilon(k)-\mu)(t-t')\big], & t< t'\end{cases}.
$$

Compare with the free causal GF:

> **[Free causal GF and contractions]**
> 
> $$iG^{0,c}_{k\sigma}(t-t')=\Big\{\theta(t-t')\big(1-\langle n_{k\sigma}\rangle^{(0)}\big)-\theta(t'-t)\langle n_{k\sigma}\rangle^{(0)}\Big\}\exp\Big[-\frac{i}{\hbar}(\varepsilon(k)-\mu)(t-t')\Big],$$
> 
> $$\underbrace{a_k(t)a^\dagger_k(t')}=iG^{0,c}_k(t-t'),\qquad \underbrace{a^\dagger_k(t')a_k(t)}=-iG^{0,c}_k(t-t').$$
>

In the end we still use the $a,a^\dagger$ form to write $\langle\eta_0|\cdots aa^\dagger\cdots|\eta_0\rangle$, but the normal ordering in the contraction is defined by $\gamma\gamma^\dagger$: the normal ordering (excitation creators $\cdots$)(excitation annihilators $\cdots$) with respect to the Fermi vacuum.

Next, the issue of equal times: define the action of $\mathcal T_\varepsilon$ by $t_{\text{annihilation}}-t_{\text{creation}}=0^-$,

$$
\underbrace{a_k(t)a^\dagger_k(t)}=iG^{0,c}_k(0^-),\qquad \underbrace{a^\dagger_k(t)a_k(t)}=-iG^{0,c}_k(0^-)
\qquad\Rightarrow\qquad iG^{0,c}_k(0^-)=-\langle n_k\rangle^{(0)} .
$$

> **[Wick’s theorem]**
> 
> $$\mathcal T_\varepsilon(UVW\cdots XYZ)=\mathcal N\{UVW\cdots XYZ+\text{all possible contractions}\}.$$
>

**Example 1** Take four fields as an example (in the handwritten original this was a pasted image with the contractions marked by brackets; here each contraction is written directly as a propagator $D_F(x_i-x_j)$, and only the uncontracted fields remain inside $\mathcal N\{\cdots\}$):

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

For fermions we must also account for the fermionic anticommutation: only $\underbrace{aa^\dagger}$ gives $iG_0$, while $\underbrace{a^\dagger a}$ needs one anticommutation; all other contractions vanish.

## 1.3　Feynman diagrams

Wick's theorem tells us how to compute each term of the perturbative expansion: find all possible contractions. First let us compute the **vacuum amplitude** $\langle\eta_0|U_\alpha(t,t')|\eta_0\rangle$.

**Perturbation expansion for vacuum amplitude.** The perturbative expansion:

$$
\langle\eta_0|U_\alpha(t,t')|\eta_0\rangle=1+\sum_{n=1}^\infty\langle\eta_0|U^{(n)}_\alpha(t,t')|\eta_0\rangle,
$$

$$
\langle\eta_0|U^{(n)}_\alpha(t,t')|\eta_0\rangle=\frac{1}{n!}\Big(-\frac{i}{\hbar}\Big)^n\int_{t'}^t\!\!\cdots\!\int_{t'}^t dt_1\cdots dt_n\,e^{-\alpha(|t_1|+\cdots+|t_n|)}
\langle\eta_0|\mathcal T_\varepsilon\{V(t_1)\cdots V(t_n)\}|\eta_0\rangle .
$$

Write $V(t)=\frac12\sum_{klmn}v(kl;mn)a_k^\dagger(t)a_l^\dagger(t)a_m(t)a_n(t)$ as

$$
V(t_1)=\frac12\sum_{\substack{kl\\mn}}v(kl;mn)\int_{-\infty}^{+\infty}dt_1'\,\delta(t_1-t_1')\,a_k^\dagger(t_1)a_l^\dagger(t_1')a_m(t_1')a_n(t_1).
$$

**First-order expansion:**

$$
\begin{aligned}\langle\eta_0|U^{(1)}_\alpha(t,t')|\eta_0\rangle=-\frac{i}{2\hbar}&\int_{t'}^t dt_1\,e^{-\alpha|t_1|}\sum_{klmn}\int_{-\infty}^{+\infty}dt_1'\,\delta(t_1-t_1')\\
&\times v(kl;mn)\langle\eta_0|\mathcal T_\varepsilon\{a_k^\dagger(t_1)a_l^\dagger(t_1')a_m(t_1')a_n(t_1)\}|\eta_0\rangle .\end{aligned}
$$

Wick’s theorem gives $\langle\eta_0|\mathcal T_\varepsilon\{\cdots\}|\eta_0\rangle$: there are only two full contractions: (i) $a_k^\dagger(t_1)$ with $a_n(t_1)$, $a_l^\dagger(t_1')$ with $a_m(t_1')$; (ii) $a_k^\dagger(t_1)$ with $a_m(t_1')$, $a_l^\dagger(t_1')$ with $a_n(t_1)$ (crossed, with an extra minus sign):

$$
\begin{aligned}
\langle\eta_0|\mathcal T_\varepsilon\{\cdots\}|\eta_0\rangle
&=\big(\underbrace{-iG^{0,c}_k(0^-)}_{\langle n_k\rangle^{(0)}}\delta_{kn}\big)\big(\underbrace{-iG^{0,c}_l(0^-)}_{\langle n_l\rangle^{(0)}}\delta_{lm}\big)
-\big(-iG^{0,c}_k(t_1'-t_1)\delta_{km}\big)\big(-iG^{0,c}_l(t_1-t_1')\delta_{ln}\big).
\end{aligned}
$$

Substituting back into the first-order term:

$$
\langle\eta_0|U^{(1)}_\alpha(t,t')|\eta_0\rangle=-\frac{i}{2\hbar}\int_{t'}^t dt_1\,e^{-\alpha|t_1|}\sum_{k,l}\langle n_k\rangle^{(0)}\langle n_l\rangle^{(0)}\big(v(kl;lk)-v(kl;kl)\big).
$$

**We want to represent this with Feynman diagrams: ① vertex Feynman rule**

![Figure 1](/posts/many-body-note-5/fig_1.png)

 creation,

![Figure 2](/posts/many-body-note-5/fig_2.png)

 annihilation.

![Figure 3](/posts/many-body-note-5/fig_3.png)

$\Leftarrow$ This is the graph before any contraction (connection by solid lines). The physical picture is clear.  
It carries the coefficient $\delta(t_i-t_i')\times v(kl;mn)$, because the interaction represented by the dashed line is instantaneous and enters only as a coefficient;  it represents the term containing $a_k^\dagger(t_i)a_n(t_i)\,a_l^\dagger(t_i')a_m(t_i')$.

### Now let us fix the Feynman rules for contractions

Always assume a time axis $t$ running from left to right! A solid line connecting vertices represents a contraction.

**① Propagating lines** (look at part of a Feynman diagram)

![Figure 4](/posts/many-body-note-5/fig_4.png)

![Figure 5](/posts/many-body-note-5/fig_5.png)

Both have been brought into this position by various anticommutations; $\delta_{k_in_j}$: as in QFT, this enforces momentum conservation. The thick line in the middle is the contraction arrow drawn along the way, since $\underbrace{aa}$ and $\underbrace{a^\dagger a^\dagger}$ always vanish.

**② Non-propagating lines**

![Figure 6](/posts/many-body-note-5/fig_6.png)

$\Longleftrightarrow\quad \underbrace{a^\dagger_{k_i}(t_i)a_{n_i}(t_i)}=-iG^{0,c}_{k_i}(0^-)\,\delta_{k_in_i}=\langle n_{k_i}\rangle^{(0)}\delta_{k_in_i}$

In fact the arrow on the bubble is redundant. Wolfgang doesn't seem to make clear where $n_i$ comes from in this figure.

![Figure 7](/posts/many-body-note-5/fig_7.png)

$\Longleftrightarrow\quad \underbrace{a^\dagger_{k_i}(t_i)a_{m_i}(t_i')}=-iG^{0,c}_{k_i}(0^-)\,\delta_{k_im_i}=\langle n_{k_i}\rangle^{(0)}\delta_{k_im_i}$

![Figure 8](/posts/many-body-note-5/fig_8.png)

$\Longleftrightarrow\quad \underbrace{a_{n_i}(t_i)a^\dagger_{l_i}(t_i')}=iG^{0,c}_{n_i}(0^-)\,\delta_{n_il_i}=-\langle n_{l_i}\rangle^{(0)}\delta_{l_in_i}$

Always put $t$ before $t'$: $t\to t'\Rightarrow a^\dagger a$; $t'\to t\Rightarrow aa^\dagger$.

The first-order term contains only one interaction (vertex), so the solid-line connections can only be  or , both of which are non-propagating lines.

$$
\langle\eta_0|U^{(1)}_\alpha(t,t')|\eta_0\rangle=-\frac{i}{2\hbar}\int_{t'}^t dt_1\,e^{-\alpha|t_1|}\int_{-\infty}^{+\infty}dt_1'\,\delta(t_1-t_1')\sum_{klmn}\{\,\text{(a)}+\text{(b)}\,\},
$$

![Figure 9](/posts/many-body-note-5/fig_9.png)

They correspond to the two full contractions of $\langle\eta_0|\mathcal T_\varepsilon\{a_k^\dagger(t_1)a_l^\dagger(t_1')a_m(t_1')a_n(t_1)\}|\eta_0\rangle$: (a) $a_l^\dagger(t_1')$–$a_m(t_1')$, $a_k^\dagger(t_1)$–$a_n(t_1)$; (b) $a_k^\dagger(t_1)$–$a_m(t_1')$, $a_l^\dagger(t_1')$–$a_n(t_1)$. Computing term by term:

$$
\begin{aligned}
\sum_{mn}\text{(a)}&=\sum_{mn}\big(-iG^{0,c}_k(0^-)\delta_{nk}\big)\big(-iG^{0,c}_l(0^-)\delta_{ml}\big)v(kl;mn)=\big(-iG^{0,c}_k(0^-)\big)\big(-iG^{0,c}_l(0^-)\big)v(kl;lk),\\
\sum_{mn}\text{(b)}&=\sum_{mn}\big(-iG^{0,c}_k(0^-)\delta_{km}\big)\big(iG^{0,c}_l(0^-)\delta_{ln}\big)v(kl;kl)=\big(-iG^{0,c}_k(0^-)\big)\big(iG^{0,c}_l(0^-)\big)v(kl;kl).
\end{aligned}
$$

Therefore

$$
\Rightarrow\ \langle\eta_0|U^{(1)}_\alpha(t,t')|\eta_0\rangle=-\frac{i}{2\hbar}\int_{t'}^t dt_1\,e^{-\alpha|t_1|}\int_{-\infty}^{+\infty}dt_1'\,\delta(t_1-t_1')\sum_{kl}\{\,\text{(a)}+\text{(b)}\,\},
$$

where, according to the $\delta$'s, the momenta on the lines of (a) and (b) have already been replaced by $k,l$ ((a): upper loop $l$, lower loop $k$; (b): left semicircle $l$, right semicircle $k$).

**Counting for $n$ vertices.**

$$
n\text{ vertices}\ \Rightarrow\ \begin{matrix}2n\ \text{out-going}\\ 2n\ \text{in-going}\end{matrix}
\ \overset{\text{fix one in-out pair}}{\underset{\text{with }2n\text{ choices}}{\Longrightarrow}}\ \begin{matrix}2n-1\ \text{out-going}\\ 2n-1\ \text{in-going}\end{matrix}\ \Rightarrow\cdots
$$

$$
n\text{ vertices}\ \Rightarrow\ (2n)!\ \text{different graphs for the vacuum amplitude}.
$$

But we do not need to draw and compute every one of them: since we will later sum over momenta and integrate over $t$, diagrams that differ only in their time arrangement are in fact the same.

**Example 2** (computing the 2nd-order term)

$$
\begin{aligned}\langle\eta_0|U^{(2)}_\alpha(t,t')|\eta_0\rangle=\frac{1}{2^2\,2!}\Big(-\frac{i}{\hbar}\Big)^2&\int_{t'}^t\!\!\cdots\!\int_{t'}^t dt_1dt_1'dt_2dt_2'\,e^{-\alpha(|t_1|+|t_2|)}\delta(t_1-t_1')\delta(t_2-t_2')\\
&\times\sum_{\substack{k_1l_1\\m_1n_1}}\sum_{\substack{k_2l_2\\m_2n_2}}v(k_1l_1;m_1n_1)\,v(k_2l_2;m_2n_2)\,\langle\eta_0|\mathcal T_\varepsilon\{(2)\}|\eta_0\rangle,\end{aligned}
$$

where $(2)=a^\dagger_{k_1}(t_1)a^\dagger_{l_1}(t_1')a_{m_1}(t_1')a_{n_1}(t_1)\,a^\dagger_{k_2}(t_2)a^\dagger_{l_2}(t_2')a_{m_2}(t_2')a_{n_2}(t_2)$.

**Total pairing of $\langle\eta_0|\mathcal T_\varepsilon\{(2)\}|\eta_0\rangle$.** Every $a^\dagger$ must be contracted with an $a$, giving $4!=24$ full pairings in total. Let $(k_1m_1)$ denote the contraction of $a^\dagger_{k_1}$ with $a_{m_1}$. (In the handwritten original this was a pasted image listing 1)–24) as bracket diagrams; here all pairings are listed instead. 1) and 2) agree with the image; the numbering of the others does not necessarily follow the image.)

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

**Translation in Feynman diagram** (taking 1) and 2) as examples):

![Figure 10](/posts/many-body-note-5/fig_10.png)

## Path-integral formalism

**Many-body coherent state** is just a *product* of single particle coherent states:

$$
{}|g\rangle=\prod_{i=1}^N|g_i\rangle .
$$

Overlap:

$$
\langle g|g'\rangle=\prod_i\Big(\frac{1+\vec\Omega_i\cdot\vec\Omega_i'}{2}\Big)^S e^{-iS\sum_i\psi[\Omega_i,\Omega_i']},
$$

i.d. (resolution of identity):

$$
1=\int\prod_i\Big(\frac{2S+1}{4\pi}d\vec\Omega_i\Big)|g\rangle\langle g| .
$$

## Perturbation theory

$\phi^4$ theory:

$$
\mathcal Z=\int_{\psi(\beta)=\zeta\psi(0)}D(\bar\psi,\psi)\,e^{-S[\bar\psi,\psi]},\qquad
S=-\int_0^\beta d\tau\,\big(\bar\psi\partial_\tau\psi-\hat H(\bar\psi,\psi)\big),
$$

$\hat H$ can have interactions.

**Single particle propagator.**

$$
U(q',t';q,t)=\int Dq\,e^{iS[q]},\qquad S[q]=\int\Big[\frac{m\dot q^2}{2}-V(q)\Big]dt .
$$

Generalization to the many-particle case: $\displaystyle S[\{q\}]=\int dt\Big[\sum_i\frac12m\dot q_i^2-V(q_1,\dots,q_N)\Big]$.

CMT: particle “lives” on a lattice site $i$ $\ \rightarrow\;$ FT in the continuum limit.

**Continuum:** $q\to\phi$, $i\to\vec x$, $q_i(t)\to\phi(\vec x,t)$, $\displaystyle\sum_i\to\frac{1}{\delta^d}\int d^dx$ ($\delta$: lattice constant).

- Kinetic energy: $\displaystyle\sum_i\frac12m_i\dot q_i^2\ \xrightarrow{\ \text{2D}\ }\ \int d^2x\,\frac12\sigma\Big(\frac{\partial\phi}{\partial t}\Big)^2$, $\sigma\equiv\dfrac{m}{\delta^2}$ (areal density).

- Potential energy $\to$ 1-body, 2-body, ...: $\displaystyle V=\sum_{\langle ij\rangle}\frac12h_{ij}q_iq_j+\cdots$, using

$$
-2q_iq_j=\underbrace{(q_i-q_j)^2}_{\to\ \delta^2(\frac{d\phi}{dx})^2}-q_i^2-q_j^2 .
$$

$$
S[q]\xrightarrow{\text{continuum}}S[\phi]\equiv\int dt\int d^2x\,\mathcal L[\phi]=\int dt\int d^2x\Big\{\sigma\Big(\frac{d\phi}{dt}\Big)^2-\rho(\nabla\phi)^2+u\phi^2+\cdots\Big\},
$$

$\rho$ and $u$ are determined by $h_{ij}$ and $\delta$. Let $\rho\equiv\sigma c^2$ and rescale $\phi\equiv\phi/\sqrt\sigma$; then

$$
\mathcal L[\phi]\ \text{contains}\ \Big(\frac{\partial\phi}{\partial t}\Big)^2-c^2(\nabla\phi)^2 .
$$

This is identical to the action for SR; $c$ has the dimension of velocity (phase velocity).

**Lorentz invariance:** $c$ plays the role of the speed of light; L.I. is built into the theory. $c=1$ gives

$$
S=\int d^dx\Big[\frac12(\partial\phi)^2+\frac{u_2}{2!}\phi^2+\frac{u_3}{3!}\phi^3+\frac{u_4}{4!}\phi^4+\cdots\Big],\qquad (\partial\phi)^2=(\partial_t\phi)^2-(\partial_x\phi)^2-\cdots .
$$

Generally, actions are constructed on symmetry grounds, often called “**Landau theories**” $\hookrightarrow$ use symmetry to construct the action.

**Example 3** (invariance under $\phi\to-\phi$)

$$
S[\phi]=\int d^dx\Big[\frac12(\partial\phi)^2+\frac{u_2}{2}\phi^2+\frac{u_4}{4!}\phi^4+\cdots\Big],
$$

$\frac{u_4}{4!}\phi^4$: $\phi^4$ theory; the later terms are irrelevant.

**Q: When are these theories valid?** You can derive it from the microscopic Hamiltonian in this case:

> **[Condition of validity]**
>
> correlation length $\xi\gg$ lattice constant $\delta$ — occurs at phase transition.

**Example 4** Ising model: minority droplets $\gg$ lattice spacing.

We are arriving at a general formalism for calculating the expectation value of fields $\langle\phi(x_i)\phi(x_j)\cdots\rangle$ (to be defined).

## Gaussian integrals and Wick's theorem

$$
I_N[A,\vec J]=\int d^N\vec x\,e^{-\frac12x^TAx+J\cdot x}=(2\pi)^{N/2}(\det A)^{-1/2}e^{\frac12J^TA^{-1}J}.
$$

Expectation values: define the probability distribution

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

Expand $e^{\frac12\vec J^TA^{-1}\vec J}$ in a Taylor series; the exponent is $=\frac12(A^{-1})_{ij}J_iJ_j$. Now define $(A^{-1})_{ij}=G_{ij}$. Now in the Taylor series of $e^{\frac12J^TA^{-1}J}$, only one term survives:

$$
\langle x_{i_1}\cdots\rangle=\frac{1}{(\frac n2)!\,2^{n/2}}\frac{\partial^n}{\partial J_{i_1}\cdots\partial J_{i_n}}G_{k_1k_2}\cdots G_{k_{n-1}k_n}J_{k_1}\cdots J_{k_n},
$$

to get $n$ factors of $J$, expand to $\frac n2$-th order.

Since the $k_1\cdots k_n$ are summed, this term turns into a sum of terms whose pairs of $i$s are matched with pairs of $k$s:

![Figure 11](/posts/many-body-note-5/fig_11.png)

$\Rightarrow$ there are terms in the sum like $G_{i_1i_{n-1}}G_{i_2i_3}G_{i_4i_n}$. But how many are there? Interchanging within pairs $\Rightarrow 2^{n/2}$; permuting pairs $\Rightarrow(\frac n2)!$.

> **[Wick’s theorem (Gaussian integrals)]**
> 
> $$\langle x_{i_1}\cdots x_{i_n}\rangle_A=G_{i_1i_2}\cdots G_{i_{n-1}i_n}+\text{all other possible pairings}=\sum_{\text{pairing}}G_{j_1j_2}\cdots G_{j_{n-1}j_n},$$
>
> each pairing occurs precisely once.
>

![Figure 12](/posts/many-body-note-5/fig_12.png)

*Labels: 点 = point, 在上 = on top, 在下 = at the bottom, 此时为 = in this case it is, 尚无高阶 = no higher order yet.*

**Gaussian functional integration.** $\{x_i\}\to\phi(\vec x)$, $A_{ij}\to A(\vec x,\vec x')$:

$$
\int D[\phi(\vec x)]\exp\Big[-\frac12\int dx\,dx'\,\phi(x)A(x,x')\phi(x')+\int dx\,J(x)\phi(x)\Big]
$$

$$
\propto(\det A)^{-1/2}\exp\Big[\frac12\int dx\,dx'\,J(x)A^{-1}(x,x')J(x')\Big],
$$

$A^{-1}(x,x')\equiv G(x,x')$: the **Green function**.

> **[Green function of a Gaussian theory]**
> 
> $$G(x,x')=\langle\phi(x)\phi(x')\rangle,\qquad \int dx'\,A(x,x')A^{-1}(x',x'')=\delta(x-x'').$$
>

Generalize Wick’s theorem to apply:

$$
\langle\phi(x_1)\cdots\phi(x_n)\rangle=\sum_{\text{pairing }\binom{1\ \cdots\ n}{j_1\cdots j_n}}G(x_{j_1},x_{j_2})\cdots G(x_{j_{n-1}},x_{j_n}).
$$

## GF for the simplest Gaussian (free scalar) field theory

Simplest imaginary-time action:

$$
S[\phi]=\int d^dx\Big[\frac12(\partial\phi)^2+\frac r2\phi^2\Big],\qquad
(\partial\phi)^2=\Big(\frac{\partial\phi}{\partial\tau}\Big)^2+\Big(\frac{\partial\phi}{\partial x}\Big)^2+\cdots\ \text{(Wick rotated)},
$$

$d=D+1=$ space $+$ time, $d^dx=d\tau\,d^Dx$.

> **[Euclidean QFT]**
>
> $\tau$ plays the same role as a spatial coordinate in the theory: invariant under rotations $\Rightarrow$ $d$-dimensional Euclidean space. So imaginary time actions are called Euclidean QFT.

**F.T.** $\displaystyle\phi(x)=\frac{1}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}\phi(p)e^{ipx}dp$.

**Example 5**

$$
\begin{aligned}
\int_{-\infty}^{+\infty}dx\Big(\frac{d\phi}{dx}\Big)^2&=\int_{-\infty}^{+\infty}dx\Big[\frac{d}{dx}\frac{1}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}dp\,\phi(p)e^{ipx}\Big]^2\\
&=\int_{-\infty}^{+\infty}dx\Big[\frac{i}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}dp\,\phi(p)\,p\,e^{ipx}\Big]^2\\
&=\int_{-\infty}^{+\infty}dx\Big(\frac{-1}{2\pi}\Big)\iint dp\,dp'\,\phi(p)\phi(p')\,pp'\,e^{ix(p+p')}\\
&=\int_{-\infty}^{+\infty}-\delta(p+p')\,dp\,dp'\,\phi(p)\phi(p')\,pp'\\
&=\int_{-\infty}^{+\infty}dp\,p^2\phi(p)\phi(-p).
\end{aligned}
$$

Then the F.T. of the action is

$$
S[\phi]=\frac12\int d^dp\,\phi(\vec p)\,[p^2+r]\,\phi(-\vec p).
$$

The 2-point correlation function is $\langle\phi(\vec p)\phi(-\vec p)\rangle_0=G(\vec p;-\vec p)$ (Gaussian). By definition $G$ is the inverse operator:

> **[Free propagator]**
> 
> $$G(\vec p,-\vec p)\equiv G(\vec p)=\frac{1}{p^2+r}.$$
>

FT back to real space:

$$
G(\vec x,0)=G(\Delta\vec x)=\int\frac{d^dp}{(2\pi)^d}\frac{e^{-i\vec p\cdot\Delta\vec x}}{p^2+r},\qquad G(\vec p)=\int d^dx\,G(\Delta x)\,e^{i\vec p\cdot\Delta\vec x}.
$$

1D: the integral is simple: $p^2+r=(p+i\sqrt r)(p-i\sqrt r)$,

$$
G(x)=\int\frac{dp}{2\pi}\frac{e^{-ipx}}{(p+i\sqrt r)(p-i\sqrt r)}=\frac{e^{-\sqrt r|x|}}{2\sqrt r},\qquad \xi=\frac{1}{\sqrt r}\ \text{(correlation length)}.
$$

Parameter $r\to0$ (tune the mass) $\Rightarrow\xi\to\infty\Rightarrow$ phase transition.

**1D.** $G_0(x,0)=G(x)\propto e^{-|x|/\xi}$, $r=\text{mass}\neq0$. For $r=\text{mass}=0$, $G_0(x)$ diverges for $d=1$ or $2$;

$$
G_0(x)=\frac{\Gamma\big(\frac{d-2}{2}\big)}{4\pi^{d/2}}|x|^{2-d},\qquad d>2 .
$$

## Perturbation theory

Gaussian theory $\to$ free theories, which ignore the interactions. Now add a $\phi^4/4!$ term:

$$
S=\int d^dx\Big\{\underbrace{\frac12\big[(\partial\phi)^2+r\phi^2\big]}_{S_0}+\underbrace{\frac{u}{4!}\phi^4}_{S_I}\Big\}.
$$

Consider first the free energy $F=-T\ln\mathcal Z$:

$$
\mathcal Z=\int D[\phi]e^{-S_0-S_I}=\underbrace{\int D[\phi]e^{-S_0}}_{\mathcal Z_0}\cdot\underbrace{\frac{\int D[\phi]e^{-S_0-S_I}}{\int D[\phi]e^{-S_0}}}_{\langle e^{-S_I}\rangle_0}=\mathcal Z_0\langle e^{-S_I}\rangle_0 .
$$

$S_I=\int\frac{u}{4!}\phi^4d^dx$,

$$
\langle e^{-S_I}\rangle_0=\Big\langle1-S_I+\frac12S_I^2+\cdots\Big\rangle_0
=1-\frac{u}{4!}\int_r\langle\phi^4(r)\rangle_0+\frac12\Big(\frac{u}{4!}\Big)^2\int_r\int_{r'}\langle\phi^4(r)\phi^4(r')\rangle_0+\cdots
$$

where each term can be computed with Wick’s theorem.

**Wick’s theorem.**

**Example 6** $\langle\phi^3(r)\phi(r')\rangle\Rightarrow3\times$ $\Rightarrow3G(r-r)G(r'-r)=3G(0)G(r'-r)$.

![Figure 13](/posts/many-body-note-5/fig_13.png)

*Labels: 一个 = one, 有 = there are, 种 = ways.*

![Figure 14](/posts/many-body-note-5/fig_14.png)

![Figure 15](/posts/many-body-note-5/fig_15.png)

![Figure 16](/posts/many-body-note-5/fig_16.png)

*Labels: 各项积分 = integrating each term, 换元 = change of variables, 质心积分给出 = the center-of-mass integral gives.*

**Look at the difference between free energy** $F_0$ (Gaussian case) & $F$ ($\phi^4$):

$$
\begin{aligned}
\delta F=F-F_0&=-T\ln\langle e^{-S_I}\rangle_0=-T\ln\Big(1-\langle S_I\rangle_0+\frac12\langle S_I^2\rangle_0+\cdots\Big),
\end{aligned}
$$

use $\ln(1+\epsilon)=\epsilon-\frac{\epsilon^2}{2}+\frac{\epsilon^3}{3}-\cdots$:

$$
\delta F=-T\Big[-\langle S_I\rangle_0+\frac12\underbrace{\big(\langle S_I^2\rangle_0-\langle S_I\rangle_0^2\big)}_{\equiv\langle S_I^2\rangle_c\ \text{(connected)}}+O(S_I^3)\Big],
$$

Taking the log removes the disconnected pieces (removes the averaged part). $\langle ABC\rangle_c=\langle\hat A\hat B\hat C\rangle$, $\hat A\equiv A-\langle A\rangle$.

> **[Free energy]**
>
> $\delta F=$ “sum of all connected diagrams” — can be proved through a “replica trick” calculation.

Physically, if the disconnected diagrams did not vanish, the free energy would not be proportional to $L^d$ (volume) but to some higher power (unphysical, since $F$ is extensive).

**Correlation functions:** we can also develop a perturbation theory (P.T.):

$$
\langle\mathcal O\rangle=\frac1{\mathcal Z}\int D[\phi]\,\mathcal O\,e^{-S_0}e^{-S_I}=\frac{\mathcal Z_0}{\mathcal Z}\langle\mathcal Oe^{-S_I}\rangle_0=\frac{\langle\mathcal Oe^{-S_I}\rangle_0}{\langle e^{-S_I}\rangle_0},
$$

expansion: $\displaystyle\langle\mathcal O\rangle=\frac{\sum_{k=0}^\infty\frac1{k!}\langle\mathcal O(-S_I)^k\rangle_0}{\sum_{k=0}^\infty\frac1{k!}\langle(-S_I)^k\rangle_0}$; use Wick’s theorem for both the numerator and the denominator.

![Figure 17](/posts/many-body-note-5/fig_17.png)

*Labels: 直连 = directly connected, 处自收缩 = self-contracted at, 所以 = so, 将分母展开 = expanding the denominator, 其中 = where, 与 = and.*

![Figure 18](/posts/many-body-note-5/fig_18.png)

*Labels: 各项 = each term.*

![Figure 19](/posts/many-body-note-5/fig_19.png)

*Labels: 分子 = numerator, 从 = from, 出发 = starting, 直连时 = when directly connected, 各自自收缩 = each self-contracted, 种 = ways, 之间连两条线 = two lines between, 之间连四条线 = four lines between, 其余（外线经过顶点） = the rest (external lines pass through the vertices), 如果有 = if there is, 则一定有对应相同数目的 = then there is necessarily the same number of corresponding, 从而整体从 = so that as a whole, from, 中消去 = cancels out of, 将分母展开 = expanding the denominator.*

A vacuum graph contains an interaction vertex that does not connect to any “external” (e.g. $\phi(r_1)$, $\phi(r_2)$: an $r$ index that is not integrated over) vertex.

> **[Linked cluster theorem]**
>
> In the ratio $\mathcal N/\mathcal D$ of the perturbative expansion of any correlation function, all vacuum graphs cancel up to any order in $u$.

A vertex with 4 connected legs is integrated out by $\int_r$; each such vertex raises the order in $u$ by one. Hence the contribution to the correlation function $\langle\phi(r_1)\cdots\phi(r_n)\rangle$ to $k$-th order is the sum of all graphs excluding vacuum graphs — no need to calculate both $\mathcal N$ & $\mathcal D$.

![Figure 20](/posts/many-body-note-5/fig_20.png)

*Labels: 下图中 = in the figure below, 在上 = on top, 在下 = at the bottom, 之后会被 = will later be, 消掉 = cancelled.*

Let us try to write out a Feynman diagram explicitly:

$24$  $\displaystyle=24\Big(-\frac{u}{4!}\Big)\int d^dr\,G_0(r_1-r)G_0(r_2-r)G_0(r_3-r)G_0(r_4-r)$,

where each line represents a $G_0$ (free propagator).

$\displaystyle G_0(r_1-r_2)\int d^dr\,G_0(r_3-r)G_0(r_4-r)G_0(0)$

## What about doing this in momentum space? — diagrams in momentum space

Back to the 2-point correlation function:

![Figure 21](/posts/many-body-note-5/fig_21.png)

![Figure 22](/posts/many-body-note-5/fig_22.png)

*Labels: 到 = to.*

The action $S_0[\phi]=\int d^dr\,\frac12\big[(\partial\phi)^2+r\phi^2\big]$. F.T. $\displaystyle\phi(r)=\int\frac{d^dp}{(2\pi)^d}\phi(p)e^{i\vec p\cdot\vec r}$. Writing $S_0$ in the $p$ representation:

$$
S_0[\phi]=\int\frac12\frac{d^dp}{(2\pi)^d}\phi(-p)\phi(p)\underbrace{(p^2+r)}_{\text{GF in momentum space}},
$$

> **[Momentum-space propagator]**
> 
> $$G_0(p)=\langle\phi(p)\phi(-p)\rangle_0=\frac{1}{p^2+r}.$$
>

Diagram: $\ \xrightarrow{\text{using the momentum conservation from the }\delta\text{ function}}\;$ . Conservation of momentum comes from $\delta(p_1+p_2)\Rightarrow p_1=-p_2$.

Similarly, the $\phi^4$ part of the action can be written in momentum space:

$$
S_I=\frac{u}{4!}\int d^dr\,\phi^4(r)=\frac{u}{4!}\int d^dr\int\frac{d^dq_1}{(2\pi)^d}\frac{d^dq_2}{(2\pi)^d}\frac{d^dq_3}{(2\pi)^d}\frac{d^dq_4}{(2\pi)^d}\phi(q_1)\phi(q_2)\phi(q_3)\phi(q_4)\,e^{i(q_1+q_2+q_3+q_4)\cdot r},
$$

$$
\int d^dr\,e^{i(q_1+q_2+q_3+q_4)\cdot r}=(2\pi)^d\delta(q_1+q_2+q_3+q_4)\ \Rightarrow\ \text{conservation law for vertices}.
$$

![Figure 23](/posts/many-body-note-5/fig_23.png)

*Labels: 考虑 = consider.*

![Figure 24](/posts/many-body-note-5/fig_24.png)

*Labels: 的 = of, 又 = also, 考虑 = consider.*

> **[Rules for computing momentum space diagrams]**
>
> 1.  assign momentum to a particular direction for each line;
>
> 2.  enforce total momentum into internal vertices;
>
> 3.  integrate over all internal momentum (the integration variables change from points to lines).

The diagrams are the same as the real-space Feynman diagrams.

**Example 7** (2nd order contribution to a 4-point correlation function) External points $r_1,r_2$ (top) and $r_3,r_4$ (bottom), two vertices X$_r$ and X$_{r'}$. Pick one contribution, say . Now use the rules for Feynman diagrams in momentum space:

![Figure 25](/posts/many-body-note-5/fig_25.png)

*Labels: 带箭头的外线 = external line with an arrow, 代表 = represents, 对此 = for this, 对应的 = corresponding, 作 = perform.*

$$
\begin{aligned}
&\propto u^2\,\underbrace{G_0(q_1)G_0(q_2)G_0(q_3)G_0(q_4)}_{\text{rule ①: assign a momentum to each line}}\underbrace{\int\frac{d^dp_2}{(2\pi)^d}\int\frac{d^dp_4}{(2\pi)^d}G_0(p_2)G_0(p_4)}_{\text{rule ②: integrate over each internal line}}\\
&\quad\times\underbrace{(2\pi)^d\delta(q_1+q_3+p_2+p_4)\times(2\pi)^d\delta(q_2+q_4-p_2-p_4)}_{\text{rule ③: momentum conservation at each internal vertex}}\\
&=u^2G_0(q_1)G_0(q_2)G_0(q_3)G_0(q_4)\,\delta(q_1+q_2+q_3+q_4)\int\frac{d^dp_2}{(2\pi)^d}G_0(p_2)G_0(q_2+q_4-p_2).
\end{aligned}
$$

Corresponding diagram:

![Figure 26](/posts/many-body-note-5/fig_26.png)

Momentum conservation can already be taken into account when drawing the diagram.

## Lec 16. Mean field theory

Recall the single particle P.I.:

$$
U(x',t';x,t)=\int D[x(t'')]\,e^{\frac{i}{\hbar}S[\{x\}]},\qquad S[\{x\}]=\int\Big[\frac{m\dot x^2}{2}-V(x)\Big]dt=\int dt\,L(\dot x,x).
$$

$\Downarrow$ No approximation $\Rightarrow$ hard to solve $\Rightarrow$ semi-classical approach.

## Saddle point approximation

Consider first $\displaystyle I=\int_{-\infty}^{+\infty}dx\,e^{-Nf(x)}$, consider the limit $N\to\infty$.

![Figure 27](/posts/many-body-note-5/fig_27.png)

The integral only gets a large contribution near the peak. Focus on the behavior of the function near $f(\bar x)$: $f'(\bar x)=0$, $f''(\bar x)>0$.

> **[Saddle point approximation]**
> 
> $$I=\int_{-\infty}^{+\infty}dx\,e^{-N[f(\bar x)+\frac12f''(\bar x)(x-\bar x)^2+\cdots]}\simeq e^{-Nf(\bar x)}\sqrt{\frac{2\pi}{Nf''(\bar x)}},$$
>
> the quadratic term in the exponent is a Gaussian integral.
>

$e^{-Nf(\bar x)}$: not interesting; $\sqrt{2\pi/(Nf''(\bar x))}$: interesting.

**Back to P.I.** $\displaystyle S=\int\Big[\frac{m\dot x^2}{2}+V(x)\Big]dt$ $\leftarrow$ the variable changes from $x$ to the path $\{x(t'')\}$.

The minimum is found by variation $\delta S=0$ $\Rightarrow$ main contribution path, EOM: $m\ddot x=V'(x)$. Setting $\ddot x=0$ $\Rightarrow$ equilibrium value: $x=\bar x$ (mean value, time-indep.).

## $\phi^4$ theory

Now consider the $\phi^4$ theory:

$$
S[\phi]=\int d^dx\Big\{\frac12\big[(\partial\phi)^2+r\phi^2\big]+\frac{u}{4!}\phi^4\Big\}.
$$

Similarly, we can find $\delta S=0\Rightarrow$ EOM of $\phi$ s.t. the configuration of $\phi$ gives the main contribution $\to$ likewise set $\partial\phi=0$, i.e. $\phi(x)=\phi_0$ is space-time indep., because $(\partial\phi)^2$ increases the action $\Rightarrow$ **mean-field theory**. Thus the Lagrangian density

$$
\mathcal L=\frac r2\phi^2+\frac{u}{4!}\phi^4\qquad\text{(no }\partial\phi\text{ term)}.
$$

> **[Mean-field vacuum]**
>
> The solution to $\delta S=0$ gives the “vacuum” state of the system: $\phi=\bar\phi=v$. Here $\bar\phi$ need not be 0, in which case **spontaneous symmetry breaking** occurs.

Consider fluctuations by considering small perturbation: $\phi\to v+\phi'$ (adding a perturbation on top of the mean field).

![Figure 28](/posts/many-body-note-5/fig_28.png)

## References

1. Wolfgang Nolting. *Fundamentals of Many-body Physics: Principles and Methods*. Berlin: Springer, 2009. Ch. 5 (Perturbation theory, T = 0).
2. Roger Melko. PHYS 733 – Quantum Many-Body Physics (Winter 2016). Lecture recordings, Perimeter Institute, PIRSA C15078.
3. Michael E. Peskin, Daniel V. Schroeder. *An Introduction to Quantum Field Theory*. Addison-Wesley, 1995.
