---
title: "😋A First Attempt at Quantum Many-Body Physics | Second Quantization, Mean-Field Approximation, Pictures, Time-Ordered Correlation Functions, Linear Response Theory and the Kubo Formalism"
date: 2021-08-17T20:30:57+08:00
draft: false
math: true
tags: ["Many-Body Physics", "Linear Response", "Kubo Formula", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Coo-coo-coo-coo-coo-coo-coo-coo～ (yes, the pigeon who kept skipping updates is back)

<!--more-->

I was way too lazy over the summer break, and these notes went without an update for far too long.

Sooo sorry(((((((

Finally the summer short term has started and I'm back on campus. Hoping to pull myself together and study physics properly((((

**Handwritten original (PDF):** [manybody_intro_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_intro/manybody_intro_handwritten.pdf)

**LaTeX typeset version (PDF):** [manybody_intro_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_intro/manybody_intro_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/400805743>

---

## 1　First Quantization

- Single-particle Hamiltonian: $\hat H=\dfrac{(\vec p-q\vec A)^2}{2m^*}+U(\vec r)$;

- Schrödinger Eqn.: $i\hbar\,\dfrac{\partial|\psi(t)\rangle}{\partial t}=\hat H|\psi(t)\rangle$.

**Basis in Hilbert Space** $\{|\varphi_\alpha\rangle\}$:

$$
\langle\varphi_\alpha|\varphi_\beta\rangle=\delta_{\alpha\beta},\qquad \sum_\alpha|\varphi_\alpha\rangle\langle \varphi_\alpha|=\mathbb 1,\qquad |\psi(t)\rangle=\sum_\alpha|\varphi_\alpha\rangle\langle\varphi_\alpha|\psi(t)\rangle .
$$

We can use the full spectrum from an operator as a basis.

**Operators**:

$$
\begin{cases}\hat A|\psi\rangle=|\phi\rangle\\ \langle \psi|\hat A^\dagger=\langle \phi|\end{cases}\qquad \begin{cases}A_{\alpha\beta}=\langle \varphi_\alpha|\hat A|\varphi_\beta\rangle\\ A_{\alpha\beta}^{*}=\langle \varphi_\beta|\hat A^\dagger|\varphi_\alpha\rangle\end{cases}
$$

The bottom-right part of the equation above is the relation between complex-conjugate matrix elements.

**Observables** (Hermitian Operator): $\hat A=\hat A^\dagger$, $\hat A|\varphi_a\rangle=a|\varphi_a\rangle$, $a\in\mathbb R$;

$$
\begin{cases}\text{Discrete:}& P_\psi(a)=|\langle\varphi_a|\psi\rangle|^2\\[2pt] \text{Continuous:}& dP_\psi(\vec r)=|\langle\vec r|\psi(t)\rangle|^2\,d^3\vec r\end{cases}
$$

**Position Rep.** $\langle \vec r|$, e.g. $\langle \vec r|\hat p|\psi\rangle=\dfrac\hbar i\dfrac{\partial}{\partial\vec r}\langle\vec r|\psi\rangle$, $[\hat x,\hat p_x]=i\hbar$.

## $N$-particle systems in 1st Quantization

- Hamiltonian: $\hat H=\displaystyle\sum_{i=1}^N\Big(\frac{|\vec p_i|^2}{2m_i}+U(\vec r_i)\Big)+\frac12\sum_{i\ne j}V(\vec r_i,\vec r_j)$;

- Schrödinger Eqn.: $\hat H|\Psi\rangle=i\hbar\,\dfrac{\partial|\Psi\rangle}{\partial t}$;

- Basis set: $\{|\Phi_\alpha\rangle\}=\{|\varphi_{\alpha 1}\rangle\}\otimes\{|\varphi_{\alpha 2}\rangle\}\otimes\{|\varphi_{\alpha 3}\rangle\}\otimes\cdots\otimes\{|\varphi_{\alpha N}\rangle\}$, $\langle\Phi_\alpha|\Phi_\beta\rangle=\delta_{\alpha\beta}$, $\sum_\alpha|\Phi_\alpha\rangle\langle \Phi_\alpha|=\mathbb 1$.

We can use the full spectrum from an $N$-particle operator as a basis.

## System of identical particles

$$
{}|\Psi(\vec r_1\cdots\vec r_i\cdots\vec r_j\cdots\vec r_N)|^2=|\Psi(\vec r_1\cdots\vec r_j\cdots\vec r_i\cdots\vec r_N)|^2
$$

$$
\Rightarrow\quad \begin{aligned} \Psi(\vec r_1\cdots\vec r_i\cdots\vec r_j\cdots\vec r_N)&=e^{i\theta}\,\Psi(\vec r_1\cdots\vec r_j\cdots\vec r_i\cdots\vec r_N)\\ \Psi(\vec r_1\cdots\vec r_i\cdots\vec r_j\cdots\vec r_N)&=e^{2i\theta}\,\Psi(\vec r_1\cdots\vec r_i\cdots\vec r_j\cdots\vec r_N) \end{aligned} \qquad\Rightarrow\quad \theta=\begin{cases}0&\text{boson}\\ \pi&\text{fermion}\end{cases}
$$

**Example 1** 2-HO. Original basis:

$$
\Phi_1(x_1,x_2)=\varphi_0(x_1)\varphi_0(x_2),\quad \Phi_2(x_1,x_2)=\varphi_0(x_1)\varphi_1(x_2),\quad \Phi_3(x_1,x_2)=\varphi_1(x_1)\varphi_0(x_2),\ \dots
$$

Symmetrized and antisymmetrized:

$$
\begin{aligned} \Phi^S_1(x_1,x_2)&=\varphi_0(x_1)\varphi_0(x_2),\\ \Phi^A_1(x_1,x_2)&=\tfrac1{\sqrt2}\big[\varphi_0(x_1)\varphi_1(x_2)-\varphi_1(x_1)\varphi_0(x_2)\big],\\ \Phi^S_2(x_1,x_2)&=\tfrac1{\sqrt2}\big[\varphi_0(x_1)\varphi_1(x_2)+\varphi_1(x_1)\varphi_0(x_2)\big]. \end{aligned}
$$

Set $\xrightarrow{\text{(Anti)Symmetrization}}$ Subset.

> **[(Anti)symmetrized $N$-particle basis]**
>
> $$\Phi^{(S,A)}_\alpha(\vec r_1,\dots,\vec r_N)=A_\alpha\,\hat S_\pm\prod_{j=1}^N\varphi_j(\vec r_j)=\big|\varphi_i(\vec r_j)\big|_\pm,\qquad \begin{cases}\text{“}+\text{”}:&\text{Permanent}\\ \text{“}-\text{”}:&\text{Determinant}\end{cases}$$
>

## 2　Second Quantization

**Occupation-number representation (Number Occupation Representation)**: basis $|n_1,n_2,\cdots,n_N\rangle$, $n_i$ $\to$ number in state $|\varphi_i\rangle$.

## Bosonic creation & destruction operators

$$
\begin{aligned} b_j^\dagger|n_1,\cdots,n_N\rangle&=B_+(n_j)|n_1\cdots n_j+1\cdots n_N\rangle, & B_+(n_j)&=\sqrt{n_j+1},\\ b_j|n_1,\cdots,n_N\rangle&=B_-(n_j)|n_1\cdots n_j-1\cdots n_N\rangle, & B_-(n_j)&=\sqrt{n_j} \end{aligned}
$$

($B_\pm$ comes from normalization.)

> **[Boson commutation relations]**
>
> $$[b_j^\dagger,b_k^\dagger]=0,\qquad [b_j,b_k]=0,\qquad [b_j,b_k^\dagger]=\delta_{jk},\qquad \hat n_k=b_k^\dagger b_k .$$
>

Vacuum: $b_j^\dagger|0\rangle\propto|0\cdots 1\cdots 0\rangle$, $b_jb_j^\dagger|0\rangle\propto|0\rangle$, and the proportionality constant is chosen to be 1.

## Fermionic creation & destruction operators

The **order** of the occupations is important $\to$ as permutation leads to a minus sign:

$$
{}|\cdots n_k\cdots n_j\cdots\rangle=-|\cdots n_j\cdots n_k\cdots\rangle
$$

then $c_k^\dagger c_j^\dagger|0\rangle=-c_j^\dagger c_k^\dagger|0\rangle\Rightarrow\{c_j^\dagger,c_k^\dagger\}=0$, then

> **[Fermion anticommutation relations]**
>
> $$\{c_j,c_k^\dagger\}=\delta_{jk},\qquad \{c_j,c_k\}=0,\qquad \{c_j^\dagger,c_k^\dagger\}=0 .$$
>

## One-body operator

$$
T_{kj}=\langle \varphi_k|\hat T|\varphi_j\rangle\iff \underbrace{\hat T=\sum_{kj}T_{kj}|\varphi_k\rangle\langle \varphi_j|}_{\text{operator acting on states}}
$$

Position Rep.:

$$
T_{kj}=\int d\vec r\int d\vec r'\,\langle\varphi_k|\vec r\rangle\langle \vec r|\hat T|\vec r'\rangle\langle\vec r'|\varphi_j\rangle\text{;}
$$

if $\langle \vec r|\hat T|\vec r'\rangle$ diagonal: $T_{kj}=\int d\vec r\,\varphi_k^*(\vec r)T(\vec r)\varphi_j(\vec r)$.

e.g. Kinetic energy: $K_{kj}=\Big(-\dfrac{\hbar^2}{2m}\Big)\displaystyle\int d\vec r\,\varphi_k^*(\vec r)\nabla_r^2\varphi_j(\vec r)$.

## 2-body operators

2-body operator in 2-particle basis: $|\Phi_\alpha\rangle=S_\pm|\varphi_i\rangle\otimes|\varphi_j\rangle=\text{“}|\varphi_i\rangle|\varphi_j\rangle\text{”}$,

$$
V_{\alpha\beta}=\langle \Phi_\alpha|\hat V|\Phi_\beta\rangle\iff\hat V=\sum_{\alpha\beta}V_{\alpha\beta}|\Phi_\alpha\rangle\langle \Phi_\beta|;
$$

in single-particle basis

$$
\hat V=\sum_{ijkm}V_{ijkm}|\varphi_i\rangle|\varphi_j\rangle\langle \varphi_k|\langle \varphi_m|+\cdots
$$

Position Rep. (inserting $\iint dr_1dr_2\,|r_1\rangle|r_2\rangle\langle r_1|\langle r_2|$):

$$
V_{ijkm}=\int d\vec r_1\int d\vec r_2\int d\vec r_3\int d\vec r_4\,\langle\varphi_i|r_1\rangle\langle\varphi_j|r_2\rangle\,\langle r_1|\langle r_2|\hat V|r_3\rangle|r_4\rangle\,\langle r_3|\varphi_k\rangle\langle r_4|\varphi_m\rangle .
$$

If $V$ diagonal in Position Rep.: $\langle r_1|\langle r_2|\hat V|r_3\rangle|r_4\rangle=V(r_1,r_2)\,\delta(\vec r_1-\vec r_3)\,\delta(\vec r_2-\vec r_4)$, then

$$
V_{ijkm}=\int d\vec r_1d\vec r_2\,\varphi_i^*(r_1)\varphi_j^*(r_2)V(r_1,r_2)\varphi_k(r_1)\varphi_m(r_2).
$$

## $N$-body operators (sum)

$$
\hat T_{\rm tot}=\sum_{n=1}^N\hat T^{(n)},\qquad \hat V_{\rm tot}=\frac12\sum_{n\ne n'}\hat V^{(n,n')}
$$

$\sum_n$: sum of all particles; $\hat T^{(n)}$ acting on $n$-th particle’s state; $\hat V^{(n,n')}$ acting on $(n,n')$-th particles’ state. **Mind the Rep.!**

## Operators in the $N$-body bosonic basis

$$
\hat T_{\rm tot}|n_1n_2\cdots n_k\cdots n_N\rangle=\sum_{kj}T_{kj}\,b_k^\dagger b_j|n_1n_2\cdots n_k\cdots n_j\cdots n_N\rangle,
$$

$$
T_{kj}=\langle \varphi_k|\hat T|\varphi_j\rangle\ \ \text{(single-particle state)}.
$$

**Proof of single-body operator.**

$$
\langle n_1'n_2'\cdots|\hat T_{\rm tot}|n_1n_2\cdots\rangle=\sum_{a=1}^N\langle n_1'n_2'\cdots|\hat T^{(a)}|n_1n_2\cdots\rangle\quad\text{(\# occupation Rep.)},
$$

$$
\hat T^{(a)}|\varphi_1\rangle\cdots|\varphi_a\rangle\cdots|\varphi_N\rangle=|\varphi_1\rangle\cdots\big(\hat T|\varphi_a\rangle\big)\cdots|\varphi_N\rangle\quad\text{(}N\text{-particle basis)}.
$$

As all particles are identical, LHS $=N\langle n_1'n_2'\cdots|\hat T^{(1)}|n_1n_2\cdots\rangle$. Although $\hat T^{(1)}$ only applies on the $|\varphi_1\rangle$ state, $|n_1n_2\cdots\rangle$ has its innate symmetrization, so it’ll act on all of $|n_1\ n_2\ \cdots\rangle$ and the effect is identical as $\hat T^{(1)}$.

The difference between $|n_1n_2\cdots\rangle$ & $\hat T|n_1n_2\cdots\rangle$ could only be $\le$ single-particle state. The non-zero matrix elements would be

$$
\langle n_1n_2\cdots|\hat T_{\rm tot}|n_1n_2\cdots\rangle\quad\text{or}\quad\langle \cdots(n_i+1)\cdots(n_k-1)\cdots|\hat T_{\rm tot}|\cdots n_i\cdots n_k\cdots\rangle.
$$

**① Expectation of $\hat T_{\rm tot}$.**

$$
\langle T_{\rm tot}\rangle=\langle n_1n_2\cdots|\hat T_{\rm tot}|n_1n_2\cdots\rangle=N\langle n_1n_2\cdots|\hat T^{(1)}|n_1n_2\cdots\rangle.
$$

The occupation numbers of the other $(N-1)$ particles would be $(n_1\ n_2\ \cdots\ n_k-1\ \cdots)$ in $|\varphi_1\rangle|\varphi_2\rangle\cdots$, as particle (1) is destined to be in single-particle state $|\varphi_k\rangle$, and $T^{(1)}$ doesn’t apply on the left particles.

The \# of contributing terms:

1.  $T^{(1)}$ from $|\varphi_i\rangle$ to $|\varphi_i\rangle$ $\xrightarrow{\text{useful term}}$ $T_{kk}=\langle \varphi_k(q_1)|\hat T^{(1)}|\varphi_k(q_1)\rangle=\langle \varphi_k|\hat T|\varphi_k\rangle$, expectation of single particle state in $|\varphi_k\rangle$ state;

2.  \# of such terms: $\dfrac{(N-1)!}{n_1!\,n_2!\cdots(n_k-1)!\cdots}$.

Then

$$
\langle T_{\rm tot}\rangle=N\cdot\frac{\prod n_i!}{N!}\sum_k\frac{(N-1)!}{n_1!\cdots(n_k-1)!\cdots}\,T_{kk}=\sum_kn_kT_{kk}.
$$

**② Non-diagonal matrix elements.**

$$
\langle \cdots(n_i-1)\cdots(n_k+1)\cdots|\hat T_{\rm tot}|\cdots n_i\cdots n_k\cdots\rangle =N\langle \cdots(n_i-1)\cdots(n_k+1)\cdots|\hat T^{(1)}|\cdots n_i\cdots n_k\cdots\rangle.
$$

Only terms that transform particle (1) from $|\varphi_i\rangle$ to $|\varphi_k\rangle$ contribute; # of contributing terms: $\dfrac{(N-1)!}{\cdots n_i!\cdots(n_k-1)!\cdots}$. Then

$$
\langle \cdots(n_i-1)\cdots(n_k+1)\cdots|\hat T_{\rm tot}|\cdots n_i\cdots n_k\cdots\rangle
$$

$$
=N\,\frac{\cdots n_i!\cdots(n_k-1)!\cdots}{N!}\sqrt{(n_i+1)n_k}\,\frac{(N-1)!}{\cdots n_i!\cdots(n_k-1)!\cdots}\,f_{ik}=\sqrt{(n_i+1)n_k}\,f_{ik}.
$$

> **[Second quantization of one-body operators]**
>
> $$\hat T_{\rm tot}=\sum_{\alpha\beta}T_{\alpha\beta}\,b_\alpha^\dagger b_\beta .$$
>

**Proof of 2-body operator** $\hat V_{\rm tot}=\sum_{a< b}\hat V^{(a,b)}$.

**① Expectation of $\hat V_{\rm tot}$.**

$$
\langle V_{\rm tot}\rangle=\langle n_1n_2\cdots|\hat V_{\rm tot}|n_1n_2\cdots\rangle=\frac{N(N-1)}2\langle n_1n_2\cdots|\hat V^{(1,2)}|n_1n_2\cdots\rangle.
$$

In state $|n_1n_2\cdots\rangle$, the single-particle states of particle (1) & (2) can be the same or different.

\(i\) (1) & (2) in different single-particle states: one in $\varphi_k$, one in $\varphi_{k'}$; the rest $(N-2)$ particles’ occupation $(\cdots(n_k-1)\cdots(n_{k'}-1)\cdots)$, possible \# of single-particle states: $\dfrac{(N-2)!}{\cdots(n_k-1)!\cdots(n_{k'}-1)!\cdots}$. Contribution to $\langle V_{\rm tot}\rangle$ is

$$
\begin{aligned} &\frac{N(N-1)}2\frac{\prod n_i!}{N!}\sum_{PP'}\Big[\langle \varphi_{k_1}|\cdots\langle \varphi_{k_N}|P^\dagger\Big]\hat V^{(1,2)}\Big[P'|\varphi_{k_1}\rangle\cdots|\varphi_{k_N}\rangle\Big]\\ &=\frac{N(N-1)}2\frac{\prod n_i!}{N!}\sum_{k< k'}\frac{(N-2)!}{n_1!\cdots(n_k-1)!\cdots(n_{k'}-1)!\cdots} \times\begin{vmatrix}|\varphi_k\rangle_1&|\varphi_{k'}\rangle_1\\ |\varphi_k\rangle_2&|\varphi_{k'}\rangle_2\end{vmatrix}_+^{\dagger} \hat V^{(1,2)} \begin{vmatrix}|\varphi_k\rangle_1&|\varphi_{k'}\rangle_1\\ |\varphi_k\rangle_2&|\varphi_{k'}\rangle_2\end{vmatrix}_+\\ &=\sum_{k< k'}n_kn_{k'}\Big\{{}_1\!\langle \varphi_k|{}_2\!\langle \varphi_{k'}|\hat V^{(1,2)}|\varphi_k\rangle_2|\varphi_{k'}\rangle_1 +{}_1\!\langle \varphi_k|{}_2\!\langle \varphi_{k'}|\hat V^{(1,2)}|\varphi_{k'}\rangle_2|\varphi_k\rangle_1\Big\}\\ &=\sum_{k< k'}n_kn_{k'}\big\{\langle kk'|\hat V|k'k\rangle+\langle kk'|\hat V|kk'\rangle\big\}, \end{aligned}
$$

where $\begin{vmatrix}|\varphi_k\rangle_1&|\varphi_{k'}\rangle_1\\ |\varphi_k\rangle_2&|\varphi_{k'}\rangle_2\end{vmatrix}_+=|\varphi_k\rangle_1|\varphi_{k'}\rangle_2+|\varphi_{k'}\rangle_1|\varphi_k\rangle_2=|kk'\rangle+|k'k\rangle$.

\(ii\) If particles (1) (2) are in the same single-particle state, the contribution of this part:

$$
\frac{N(N-1)}2\frac{\prod n_i!}{N!}\sum_k\frac{(N-2)!}{\cdots(n_k-2)!\cdots}\langle kk|\hat V|kk\rangle=\frac12\sum_kn_k(n_k-1)\langle kk|\hat V|kk\rangle.
$$

To sum up,

$$
\langle V_{\rm tot}\rangle=\frac12\sum_{k\ne k'}n_kn_{k'}\big\{\langle kk'|\hat V|kk'\rangle+\langle kk'|\hat V|k'k\rangle\big\}+\frac12\sum_kn_k(n_k-1)\langle kk|\hat V|kk\rangle.
$$

**② Non-diagonal elements.** (i: initial state, f: final state)

$$
\begin{array}{lll} & \text{i.} & \text{f.}\\ \text{(a)} & n_i\ n_j\ n_k\ n_l & n_i-1\ \ n_j-1\ \ n_k+1\ \ n_l+1\\ \text{(b)} & n_i\ n_j\ n_k\ n_l & n_i-1\ \ n_j-1\ \ n_k+2\ \ n_l\\ \text{(c)} & n_i\ n_j\ n_k\ n_l & n_i-2\ \ n_j\ \ n_k+2\ \ n_l \end{array}
$$

> **[Second quantization of two-body operators]**
>
> We can prove
>
> $$\hat V_{\rm tot}=\frac12\sum_{\alpha\beta\alpha'\beta'}V_{\alpha'\beta',\beta\alpha}\,b_{\alpha'}^\dagger b_{\beta'}^\dagger b_\beta b_\alpha,\qquad V_{\alpha'\beta',\beta\alpha}=\langle \alpha'\beta'|\hat V|\beta\alpha\rangle.$$
>
> Above are true for fermions.
>

![Figure 1](/posts/many-body-intro-kubo/fig_1.png)

## 3　Density Operator

$$
\text{Canonical: }\hat\rho=e^{-\beta\hat H_{\rm tot}},\quad\beta=\frac1{k_BT};\qquad \text{Grand-canonical: }\hat\rho_G=e^{-\beta(\hat H_{\rm tot}-\mu\hat N)},\quad\hat N=\sum_{k=1}^N\hat n_k .
$$

- Many-particle spectrum: $\hat H_{\rm tot}|\alpha\rangle=E_\alpha|\alpha\rangle$;

- Partition function: $Z=\sum_\alpha e^{-\beta E_\alpha}=\operatorname{Tr}(\hat\rho)$;

- Thermal Average: $\langle \hat A\rangle=\dfrac1Z\sum_\alpha A_\alpha e^{-\beta E_\alpha}=\dfrac{\operatorname{Tr}(\hat\rho\hat A)}{\operatorname{Tr}(\hat\rho)}$.

## 4　Non-interacting electron gas

The **jellium model**: free $e^-$ in positively charged background $\to$ Fermi gas.

**Free fermion “gas”: single-particle picture**: $\hat h|\varphi_k\rangle=\varepsilon_k|\varphi_k\rangle$, $k=(k_x,k_y,k_z)$.

Schrödinger’s eqn.:

$$
-\frac{\hbar^2}{2m^*}\nabla^2\varphi(\vec r)=\varepsilon\varphi(\vec r)\Rightarrow\nabla^2\varphi(\vec r)=-k^2\varphi(\vec r),
$$

$$
\varphi_k(\vec r)=Ae^{i\vec k\cdot\vec r},\quad|\vec k|^2=\frac{2m^*\varepsilon}{\hbar^2}\ \ \text{(plane-wave solution)}.
$$

Periodic boundary condition:

$$
\varphi_k(\vec r+\vec L)=Ae^{i\vec k\cdot\vec r}e^{i\vec k\cdot\vec L},\qquad \vec k\cdot\vec L=k_xL_x+k_yL_y+k_zL_z=2m\pi,\quad m=n_x+n_y+n_z,\quad k_i=\frac{2n_i\pi}{L_i}
$$

$\to$ energy quantization, $\varphi_k(\vec r)=\dfrac1{\sqrt{L_xL_yL_z}}e^{i\vec k\cdot\vec r}$.

![Figure 2](/posts/many-body-intro-kubo/fig_2.png)

“Volume” of states in $k$-space: $V_k^{\rm 1st}=\prod_i\Big(\dfrac{2\pi}{L_i}\Big)=\dfrac{(2\pi)^3}{V_r}$. \# of states in a given “volume” in $k$-space:

$$
N_{\rm st}=\sum_k=\int\frac{d^3k}{V_k^{\rm 1st}}=V_r\int\frac{d^3k}{(2\pi)^3},\qquad\text{then}\quad\frac1{V_r}\sum_k\to\int\frac{d^3k}{(2\pi)^3}\quad\text{(discrete}\to\text{continuum)}.
$$

## $N$-particle Hamiltonian

- Need to account for spin ($\sigma=\uparrow\downarrow$);

- The single-particle states are then: $\hat h|\varphi_{k,\sigma}\rangle=\varepsilon_k|\varphi_{k,\sigma}\rangle$, $|\varphi_{k,\sigma}\rangle=c_{k,\sigma}^\dagger|0\rangle$.

$N$-body Hamiltonian:

$$
\hat H=\sum_{n=1}^N\hat h^{(n)}=\sum_{k,\sigma=\uparrow\downarrow}\varepsilon_k\hat c_{k,\sigma}^\dagger\hat c_{k,\sigma}=\sum_{k,\sigma=\uparrow\downarrow}\varepsilon_k\hat n_{k,\sigma},\qquad \varepsilon_k=\frac{\hbar^2|k|^2}{2m^*},\quad n_{k,\sigma}=0,1 .
$$

Eigenstates & Eigenenergies:

$$
\hat H|\cdots n_{k,\uparrow},n_{k,\downarrow}\cdots\rangle=\Big[\sum_k\varepsilon_k(n_{k,\uparrow}+n_{k,\downarrow})\Big]|\cdots n_{k,\uparrow},n_{k,\downarrow}\cdots\rangle.
$$

Non-polarized: $\dfrac N2=\sum_kn_{k,\uparrow}=\sum_kn_{k,\downarrow}$. For a given occupation: $E_{n_{0\uparrow},n_{0\downarrow},\dots,n_{k\uparrow},n_{k\downarrow},\dots}=\sum\varepsilon_k(n_{k,\uparrow}+n_{k,\downarrow})$, $\varepsilon_k=\dfrac{\hbar^2|k|^2}{2m^*}$.

**Ground state of the $N$-particle system**:  
$\hat H|GS\rangle=E_{GS}|GS\rangle$, $\langle GS|\hat H|GS\rangle=E_{GS}$, $\langle GS|\hat N|GS\rangle=N$.

$$
E_{GS}=\sum_{|k|<|k_F|}\varepsilon_k(n_{k\uparrow}+n_{k\downarrow})\quad(N\ \text{large}),\qquad N=2\sum_{|k|<|k_F|}\langle GS|\hat n_{k\uparrow}|GS\rangle=2\sum_{|k|< k_F}=2V_r\int\frac{d^3k}{(2\pi)^3}.
$$

$$
k_F=\frac{\sqrt{2m^*\varepsilon_F}}{\hbar}\ \Rightarrow\ \frac N{V_r}=\frac{k_F^3}{3\pi^2},\qquad k_F=(3\pi^2n)^{1/3}.
$$

We can derive $E=\frac35V_rn\varepsilon_F$.

**Density of states**: $\Delta N_{\rm st}^{\Delta\varepsilon}\big|_{\varepsilon\sim\varepsilon+d\varepsilon}=\rho(\varepsilon)\,d\varepsilon$.

## 5　Mean-Field Theories

## Non-interacting systems in 2nd Quantization

One type of identical particle:

![Figure 3](/posts/many-body-intro-kubo/fig_3.png)

2 types of identical particles:

![Figure 4](/posts/many-body-intro-kubo/fig_4.png)

## 6　Eqn. of motion for creation / annihilation operators

$$
\begin{cases}\dfrac{d\hat a_k(t)}{dt}=\dfrac i\hbar\big[\hat H,\hat a_k(t)\big]_-\\[6pt] \hat a_k(t)\equiv e^{+i\hat Ht/\hbar}\,\hat a_k\,e^{-i\hat Ht/\hbar}\end{cases}\qquad\text{Heisenberg Picture}
$$

Commutator / anti-commutator at different times: $[\hat a_k(t_2),\hat a_m^\dagger(t_1)]_\pm=\ ?$

**Special case (diagonal Hamiltonian).**

$$
\hat H=\sum_k\varepsilon_k\hat a_k^\dagger\hat a_k\ \Rightarrow\ \begin{cases}\hat a_k(t)=e^{-i\varepsilon_kt/\hbar}\hat a_k(0)\\ [\hat a_k(t_2),\hat a_m^\dagger(t_1)]=e^{-i\varepsilon_k(t_2-t_1)/\hbar}\delta_{km}\end{cases}
$$

Detailed derivation: $\hat H=\sum_k\varepsilon_k\hat a_k^\dagger\hat a_k$, $\dfrac{d\hat a_k(t)}{dt}=\dfrac i\hbar[\hat H,\hat a_k(t)]_-$,

$$
[\hat H,\hat a_k(t)]_-=\big([\hat H,\hat a_k]\big)_H=e^{i\hat Ht/\hbar}\big(\hat H\hat a_k-\hat a_k\hat H\big)e^{-i\hat Ht/\hbar}.
$$

$$
\begin{aligned} \hat H\hat a_k&=\sum_j\varepsilon_j\hat a_j^\dagger\hat a_j\hat a_k,\\ \hat a_k\hat H&=\sum_j\varepsilon_j\hat a_k\hat a_j^\dagger\hat a_j=\pm\sum_j\varepsilon_ja_j^\dagger a_ka_j+\sum_j\varepsilon_j\delta_{kj}\hat a_j =\varepsilon_k\hat a_k+(\pm)^2\sum_j\varepsilon_ja_j^\dagger a_ja_k=\varepsilon_k\hat a_k+\hat H\hat a_k , \end{aligned}
$$

then $[\hat H,\hat a_k]=-\varepsilon_k\hat a_k$,

$$
\frac{d\hat a_k(t)}{dt}=\frac i\hbar e^{i\hat Ht/\hbar}(-\varepsilon_k\hat a_k)e^{-i\hat Ht/\hbar}=-\frac{i\varepsilon_k}\hbar\hat a_k(t).
$$

Solution: $\hat a_k(t)=e^{-i\varepsilon_kt/\hbar}\hat a_k(0)\Rightarrow[\hat a_k(t_2),\hat a_m^\dagger(t_1)]_{\pm}$.

**Another case: “tight-binding-like”.**

$$
\hat H=\sum_k\varepsilon_ka_k^\dagger a_k-t\sum_{k_1,k_2}\big(\hat a_{k_1}^\dagger\hat a_{k_2}+\hat a_{k_2}^\dagger\hat a_{k_1}\big).
$$

Still solve the eqn. of motion as $\dfrac{d\hat a_k(t)}{dt}=\dfrac i\hbar[\hat H,\hat a_k(t)]_-$, $\dfrac{d\hat a_k^\dagger(t)}{dt}=\dfrac i\hbar[\hat H,\hat a_k^\dagger(t)]_-$.

In the interacting case, however, you can’t do it:

$$
\hat H=\sum_k\varepsilon_ka_k^\dagger a_k+\frac12\sum_{k_1k_2q}a_{k_1+q}^\dagger a_{k_2-q}^\dagger\hat a_{k_2}\hat a_{k_1}.
$$

## 7　Time-dependent correlation functions

(using $[e^{-\beta H},e^{-iHt'}]=0$, $\operatorname{Tr}(ABC)=\operatorname{Tr}(CAB)$)

$$
\langle \hat A(t)\hat B(t')\rangle=\frac1Z\operatorname{Tr}\big(\hat\rho\hat A(t)\hat B(t')\big) =\frac1Z\operatorname{Tr}\Big(e^{-\beta\hat H}e^{i\hat H(t-t')/\hbar}\hat Ae^{-i\hat H(t-t')/\hbar}\hat B\Big)\quad\text{dep.\ on }(t-t')\text{}.
$$

> **[Retarded / Advanced correlation functions]**
>
> $$\begin{cases} \text{“Retarded”}: & C^r_{\hat A\hat B}(t-t')=-i\theta(t-t')\langle \hat A(t)\hat B(t')\rangle, \quad t>t'\\ \text{“Advanced”}: & C^a_{\hat A\hat B}(t-t')=+i\theta(t'-t)\langle \hat A(t)\hat B(t')\rangle, \quad t< t' \end{cases}$$
>

**Fourier transform: retarded case.**

$$
C^r_{\hat A,\hat B}(\omega)=\int_{-\infty}^{+\infty}d(t-t')\,e^{i\omega(t-t')}C^r_{\hat A,\hat B}(t-t'),
$$

as long as $\lim_{t-t'\to\infty}C^r_{\hat A,\hat B}(t-t')=0$ (physically caused by some relaxation mechanism). Or $\omega\to\omega^+=\omega+i\eta$ (take the correlation $\xrightarrow{t\to\infty}0$):

$$
\begin{cases}C^r_{\hat A,\hat B}(\omega^+)=\displaystyle\int_{-\infty}^{+\infty}dt\,e^{i\omega^+t}C^r_{\hat A,\hat B}(t)\\[6pt] C^r_{\hat A,\hat B}(t)=\displaystyle\lim_{\eta\to0}\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\,e^{-i\omega t}C^r_{\hat A\hat B}(\omega^+)\end{cases}
$$

Detailed derivation:

$$
\begin{aligned} C^r_{AB}(t)&=\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\,e^{-i\omega t}C^r_{AB}(\omega^+) =\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\,e^{-i\omega t}\int_{-\infty}^{+\infty}dt'\,e^{+i(\omega+i\eta)t'}C^r_{AB}(t')\\ &=\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\,e^{-i\omega t}\int_{-\infty}^{+\infty}dt'\,e^{i\omega t'}e^{-\eta t'}C^r_{AB}(t') =\int_{-\infty}^{+\infty}dt'\,e^{-\eta t'}\underbrace{\Big(\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}e^{i\omega(t'-t)}\Big)}_{\delta(t-t')}C^r_{AB}(t')\\ &=C^r_{AB}(t)e^{-\eta t}. \end{aligned}
$$

$\eta\to0^+$: $C^r_{AB}(t)e^{-\eta t}\to C^r_{AB}(t)$; $t\to\infty$: $C^r_{AB}(t)e^{-\eta t}\to0$ (relaxation mechanism).

![Figure 5](/posts/many-body-intro-kubo/fig_5.png)

For the advanced case ($t< t'$):

$$
C^a_{AB}(\omega)=\int_{-\infty}^{+\infty}d(t-t')\,e^{i\omega(t-t')}C^a_{AB}(t-t'),\qquad\lim_{t-t'\to-\infty}C^a_{AB}(t-t')=0,
$$

or $\omega\to\omega^-=\omega-i\eta$, then

$$
\begin{cases}C^a_{AB}(\omega^-)=\displaystyle\int_{-\infty}^{+\infty}dt\,e^{i\omega^-t}C^a_{AB}(t)\\[6pt] C^a_{AB}(t)=\displaystyle\lim_{\eta\to0}\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}e^{-i\omega t}C^a_{AB}(\omega^-)\end{cases}
$$

## 8　Green’s functions

## Time-ordered Green’s functions at $T=0$

Time indep. Schrödinger Eqn.: $\begin{cases}(E-\hat H)\psi_E(\vec r)=0\\ (E-\hat H_0)\psi_E^{(0)}(\vec r)=0\end{cases}$, $\hat H=\hat H_0+\hat V$.

Associated GF’s:

$$
\begin{cases}(E-\hat H)G(\vec r,\vec r';E)=\delta(\vec r-\vec r')\\ (E-\hat H_0)G_0(\vec r,\vec r';E)=\delta(\vec r-\vec r')\end{cases}
$$

Formally

$$
\begin{cases}G^{-1}(\vec r;E)=(E-\hat H)\\ (G_0)^{-1}(\vec r;E)=(E-\hat H_0)\end{cases}\Rightarrow \begin{cases}G^{-1}(\vec r;E)\psi_E(\vec r)=0\\ (G_0)^{-1}(\vec r;E)\psi_E^{(0)}(\vec r)=0\end{cases}
$$

where (deemed as matrix)

$$
\int d\vec r''\,G^{-1}(\vec r,\vec r'';E)\,G(\vec r'',\vec r';E)=\delta(\vec r-\vec r').
$$

Let $G^{-1}(\vec r,\vec r'';E)=(E-\hat H)\delta(\vec r-\vec r'')$:

$$
\int d\vec r''\,(E-\hat H)\delta(\vec r-\vec r'')G(\vec r'',\vec r';E)=(E-\hat H)G(\vec r,\vec r';E)=\delta(\vec r-\vec r'),
$$

it satisfies $\int dr''\,G_E^{-1}(r,r'')G_E(r'',r')=\delta(r-r')$.

**Single particle GFs: time-independent** (Lippmann–Schwinger). Integral eqn.:

> **[Lippmann–Schwinger equation]**
>
> $$\begin{aligned} \psi_E(\vec r)&=\psi_E^{(0)}(\vec r)+\int d\vec r'\,G_0(\vec r,\vec r';E)V(\vec r')\psi_E(\vec r'),\\ \text{also}\quad\psi_E(\vec r)&=\psi_E^{(0)}(\vec r)+\int d\vec r'\,G(\vec r,\vec r';E)V(\vec r')\psi_E^{(0)}(\vec r'). \end{aligned}$$
>

## 9　Interacting systems in 2nd quantization

Interacting identical particles:

![Figure 6](/posts/many-body-intro-kubo/fig_6.png)

Interacting non-identical particles:

![Figure 7](/posts/many-body-intro-kubo/fig_7.png)

## Fluctuation over the “average”

Fluctuation over the thermal average: $\hat n_{ij}=\hat c_i^\dagger\hat c_j\Rightarrow\delta\hat n_{ij}=\hat n_{ij}-\langle \hat n_{ij}\rangle$.

- Thermal average ($T\ne0$): $\langle \hat A\rangle=\dfrac{\operatorname{Tr}(\hat\rho\hat A)}{\operatorname{Tr}(\hat\rho)}=\dfrac1Z\sum_\alpha A_\alpha e^{-\beta E_\alpha}$;

- Expectation value of the GS: $\langle \hat A\rangle=\langle \Psi_0|\hat A|\Psi_0\rangle$.

**Mean field**: keep only terms which are **linear** in the fluctuations (two-body $\to$ one-body).

$$
\begin{aligned} \hat V^{A,B}&=\sum_{ijkm}V_{ijkm}a_i^\dagger b_j^\dagger b_ma_k=\sum_{ijkm}V_{ijkm}\underbrace{a_i^\dagger a_k}_{\hat n^A_{ik}}\underbrace{b_j^\dagger b_m}_{\hat n^B_{jm}} =\sum_{ijkm}V_{ijkm}\big(\langle n^A_{ik}\rangle+\delta\hat n^A_{ik}\big)\big(\langle n^B_{jm}\rangle+\delta\hat n^B_{jm}\big)\\ &=\sum_{ijkm}V_{ijkm}\Big(\langle n^A_{ik}\rangle\langle n^B_{jm}\rangle+(\hat n^A_{ik}-\langle n^A_{ik}\rangle)\langle n^B_{jm}\rangle+(\hat n^B_{jm}-\langle n^B_{jm}\rangle)\langle n^A_{ik}\rangle+\underbrace{\delta\hat n^A_{ik}\delta\hat n^B_{jm}}_{\text{m.f.: dropped}}\Big)\\ &=\sum_{ijkm}V_{ijkm}\Big[\langle n^A_{ik}\rangle\langle n^B_{jm}\rangle-2\langle n^A_{ik}\rangle\langle n^B_{jm}\rangle+\hat n^A_{ik}\langle n^B_{jm}\rangle+\hat n^B_{jm}\langle \hat n^A_{ik}\rangle\Big]\\ &=\sum_{ijkm}V_{ijkm}\underbrace{\Big[\hat n^A_{ik}\langle n^B_{jm}\rangle+\hat n^B_{jm}\langle \hat n^A_{ik}\rangle-\langle n^A_{ik}\rangle\langle n^B_{jm}\rangle\Big]}_{\text{one-body potential terms}} . \end{aligned}
$$

![Figure 8](/posts/many-body-intro-kubo/fig_8.png)

**Self-consistent solution.**

$$
\hat H_{MF}=\Big[\sum_k\varepsilon^A_k\hat n^A_k+\sum_{ik}V^A_{ik}\hat n^A_{ik}\Big]+\Big[\sum_m\varepsilon^B_m\hat n^B_m+\sum_{jm}V^B_{jm}\hat n^B_{jm}\Big]
$$

![Figure 9](/posts/many-body-intro-kubo/fig_9.png)

## Case 2. Identical interacting particles

Hamiltonian: $\hat H=\sum_k\varepsilon_k\hat c_k^\dagger\hat c_k+\sum_{ijkm}V_{ijkm}\hat c_i^\dagger\hat c_j^\dagger\hat c_m\hat c_k$. If $\hat V$ diagonal in position Rep.: $V_{ijkm}=\int d^3\vec r_1d^3\vec r_2\,\varphi_i^*(\vec r_1)\varphi_j^*(\vec r_2)V(\vec r_1,\vec r_2)\varphi_k(\vec r_1)\varphi_m(\vec r_2)$. When converting $\hat c_i^\dagger\hat c_j^\dagger\hat c_m\hat c_k$ into a one-body term, the non-zero commutation terms should be considered.

We can prove

$$
\langle c_1^\dagger c_2^\dagger c_3c_4\rangle\overset?=\langle c_1^\dagger c_4\rangle\langle c_2^\dagger c_3\rangle\pm\langle c_1^\dagger c_3\rangle\langle c_2^\dagger c_4\rangle,
$$

assume they are $A,\ B,\ C,\ D\in\mathbb C$ respectively; $T=0$: $\langle \cdots\rangle=\langle \Psi_0|\cdots|\Psi_0\rangle$.

- $\langle \psi |c_1^\dagger=(c_1|\psi\rangle)^\dagger\ne0$, $\langle \psi |c_2^\dagger=(c_2|\psi\rangle)^\dagger\ne0$;

- For example (1st assumption, specific example): $\hat n_1|\psi\rangle=|\psi\rangle\to n_1=1$, $\hat n_2|\psi\rangle=|\psi\rangle\to n_2=1$, $|\psi\rangle=|n_1=1,n_2=1\rangle$;

- 2nd assumption: $\hat c_3=C\hat c_1+B\hat c_2$, $\hat c_4=A\hat c_1+D\hat c_2$.

Then we have

$$
\langle \psi |c_1^\dagger c_3|\psi\rangle=C\langle \psi |c_1^\dagger c_1|\psi\rangle+B\langle \psi |c_1^\dagger c_2|\psi\rangle=C,
$$

$$
\langle \psi |c_2^\dagger c_3|\psi\rangle=B,\quad\langle \psi |c_1^\dagger c_4|\psi\rangle=A,\quad\langle \psi |c_2^\dagger c_4|\psi\rangle=D
$$

($c_1|\psi\rangle\leftrightarrow|n_1=0,n_2=1\rangle$, $c_2|\psi\rangle\leftrightarrow|n_1=1,n_2=0\rangle$, hence $\langle \psi |c_1^\dagger c_2|\psi\rangle=0$).

$$
\langle \psi |c_1^\dagger c_2^\dagger c_3c_4|\psi\rangle=A\langle \psi |c_1^\dagger c_2^\dagger c_3c_1|\psi\rangle+D\langle \psi |c_1^\dagger c_2^\dagger c_3c_2|\psi \rangle
$$

(we want $c_1^\dagger c_1|\psi\rangle=\hat n_1|\psi\rangle$). Notice $c$ is fermion: $c_1^\dagger c_2^\dagger=-c_2^\dagger c_1^\dagger$, then

$$
\begin{aligned} \langle \psi |c_1^\dagger c_2^\dagger c_3c_4|\psi\rangle&=(\pm)^2A\langle \psi |c_2^\dagger c_3\,c_1^\dagger c_1|\psi\rangle+(\pm)D\langle \psi |c_1^\dagger c_3\,c_2^\dagger c_2|\psi\rangle\\ &=A\langle \psi |c_2^\dagger c_3|\psi\rangle\pm D\langle \psi |c_1^\dagger c_3|\psi\rangle=AB\pm CD .\qquad\text{Partly proved!} \end{aligned}
$$

“$+$” boson, “$-$” fermion. Different $(n_1,n_2)$ can be proved like this.

Then we can rewrite our MF Hamiltonian of identical particles. Original Hamiltonian:

$$
\hat H=\sum_k\varepsilon_kc_k^\dagger c_k+\sum_{ijkm}V_{ijkm}c_i^\dagger c_j^\dagger c_mc_k,\qquad V_{ijkm}=\int d\vec r_1d\vec r_2\,\varphi_i^*(\vec r_1)\varphi_j^*(\vec r_2)V(\vec r_1,\vec r_2)\varphi_k(\vec r_1)\varphi_m(\vec r_2).
$$

> **[Hartree–Fock mean field (identical particles)]**
>
> We want to derive
>
> $$\begin{aligned} \hat H_{MF}=\sum_k\varepsilon_k\hat n_k &+\sum_{ijkm}V_{ijkm}\big[\hat n_{ik}\langle \hat n_{jm}\rangle+\hat n_{jm}\langle \hat n_{ik}\rangle-\langle \hat n_{ik}\rangle\langle \hat n_{jm}\rangle\big]&&\text{Hartree “density--density”}\\ &\pm\sum_{ijkm}V_{ijkm}\big[\hat n_{im}\langle \hat n_{jk}\rangle+\hat n_{jk}\langle \hat n_{im}\rangle-\langle \hat n_{im}\rangle\langle \hat n_{jk}\rangle\big]&&\text{Fock “exchange”} \end{aligned}$$
>

As we know

$$
\langle c_i^\dagger c_j^\dagger c_mc_k\rangle=\langle c_i^\dagger c_k\rangle\langle c_j^\dagger c_m\rangle\pm\langle c_i^\dagger c_m\rangle\langle c_j^\dagger c_k\rangle,
$$

$$
\hat V=\sum_{ijkm}V_{ijkm}c_i^\dagger c_j^\dagger c_mc_k\ \xrightarrow{\text{M.F.}}\ \hat V_{MF}=\sum_{ijkm}V_{ijkm}\big(c_i^\dagger c_kc_j^\dagger c_m\pm c_i^\dagger c_mc_j^\dagger c_k\big)
$$

$$
=\sum_{ijkm}V_{ijkm}\big(\hat n_{ik}\hat n_{jm}\pm\hat n_{im}\hat n_{jk}\big),
$$

$\hat n_{ik}=\langle \hat n_{ik}\rangle+\delta n_{ik}$:

$$
\begin{aligned} \hat V_{MF}&=\sum_{ijkm}V_{ijkm}\Big[\big(\langle \hat n_{ik}\rangle+\delta\hat n_{ik}\big)\big(\langle \hat n_{jm}\rangle+\delta\hat n_{jm}\big)\\ &\qquad\pm\big(\langle \hat n_{im}\rangle+\delta\hat n_{im}\big)\big(\langle \hat n_{jk}\rangle+\delta\hat n_{jk}\big)\Big]\\ &=\sum_{ijkm}V_{ijkm}\Big[(\hat n_{ik}-\langle \hat n_{ik}\rangle)\langle \hat n_{jm}\rangle+\langle \hat n_{ik}\rangle(\hat n_{jm}-\langle \hat n_{jm}\rangle)\\ &\qquad+\langle \hat n_{ik}\rangle\langle \hat n_{jm}\rangle+\underbrace{O(\delta^2n)}_{\text{neglect}}\pm\cdots\Big]\\ &=\sum_{ijkm}V_{ijkm}\Big[\underbrace{\big(\hat n_{ik}\langle \hat n_{jm}\rangle+\hat n_{jm}\langle \hat n_{ik}\rangle-\langle \hat n_{ik}\rangle\langle \hat n_{jm}\rangle\big)}_{\text{direct}}\\ &\qquad\pm\underbrace{\big(\hat n_{im}\langle \hat n_{jk}\rangle+\hat n_{jk}\langle \hat n_{im}\rangle-\langle \hat n_{im}\rangle\langle \hat n_{jk}\rangle\big)}_{\text{indirect}}\Big]\quad\text{Q.E.D.} \end{aligned}
$$

## What are we throwing away in M.F.

Correlation between $X$ & $Y$: $C(X,Y)=\langle XY\rangle-\langle X\rangle\langle Y\rangle$; uncorrelated variables: $\langle XY\rangle=\langle X\rangle\langle Y\rangle\Rightarrow C(X,Y)=0$.

In M.F. theory:

$$
\sum_{ijkm}V_{ijkm}a_i^\dagger b_j^\dagger b_ma_k\Rightarrow\sum_{ijkm}V_{ijkm}\big[\langle \hat n^b_{jm}\rangle a_i^\dagger a_k+\langle \hat n^a_{ik}\rangle\hat b_j^\dagger\hat b_m-\langle \hat n^a_{ik}\rangle\langle \hat n^b_{jm}\rangle\big],
$$

$$
\langle a_i^\dagger b_j^\dagger b_ma_k\rangle\Rightarrow\langle b_j^\dagger b_m\rangle\langle a_i^\dagger a_k\rangle,
$$

$$
\langle \hat n^a_{ik}\hat n^b_{jm}\rangle_{MF}\approx\langle \hat n^a_{ik}\rangle_{MF}\langle \hat n^b_{jm}\rangle_{MF}\qquad\text{uncorrelated}.
$$

## 10　Pictures

## ① Time evolution of Schrödinger picture

$$
i\hbar\frac{\partial|\psi_S(t)\rangle}{\partial t}=\hat H|\psi_S(t)\rangle\Rightarrow|\psi_S(t)\rangle=e^{-i\hat Ht/\hbar}|\psi_S(0)\rangle\quad\text{(time dependence in state)}.
$$

Operator in Schrödinger picture: $\hat A_S=\hat A$, time independent.

$$
\underbrace{\langle \hat A\rangle(t)}_{\text{what we can observe}}=\langle \psi_S(t)|\hat A_S|\psi_S(t)\rangle=\langle \psi_S(0)|e^{+i\hat Ht/\hbar}\hat A_Se^{-i\hat Ht/\hbar}|\psi_S(0)\rangle.
$$

## ② Time evolution (Heisenberg picture)

- State: $|\psi_H\rangle=|\psi_S(t=0)\rangle$ (time independent), $|\psi_H\rangle=e^{+i\hat Ht/\hbar}|\psi_S(t)\rangle$;

- Operator: $\hat A_H(t)\equiv e^{+i\hat Ht/\hbar}\hat A_Se^{-i\hat Ht/\hbar}$. Notice that $\hat H_H=\hat H_S=\hat H$ as $[e^{i\hat Ht},\hat H]=0$;

- $\langle \hat A\rangle(t)=\langle \psi_H|\hat A_H(t)|\psi_H\rangle$.

Time evolution of operator:

$$
\frac{d\hat A_H(t)}{dt}=\frac i\hbar[\hat H,\hat A_S]_H(t)=\frac i\hbar[\hat H,\hat A_H(t)]
$$

(here $\hat A_S$ needs to be indep. of $t$).

If the operators have an explicit time dependence $\hat A_t$: $\hat A_{tS}=\hat A_t$, $\hat A_{tH}=e^{+i\hat Ht/\hbar}\hat A_te^{-i\hat Ht/\hbar}$,

$$
\text{Eqn.\ of motion: }\frac{d\hat A_{tH}(t)}{dt}=\frac i\hbar[\hat H,\hat A_{tS}]_H(t)+\Big(\frac{\partial\hat A_{tS}}{\partial t}\Big)_H(t).
$$

## ③ Interaction picture, $\hat H=\hat H_0+\hat V$

$$
\begin{cases}|\psi_I(t)\rangle=e^{+i\hat H_0t/\hbar}|\psi_S(t)\rangle\\ \hat A_I(t)=e^{+i\hat H_0t/\hbar}\hat A_Se^{-i\hat H_0t/\hbar}\end{cases} \quad\text{then eqn.\ of motion}\quad \begin{cases}i\hbar\dfrac{\partial|\psi_I(t)\rangle}{\partial t}=\hat V_I(t)|\psi_I(t)\rangle,\\[4pt] \hat V_I(t)=e^{+i\hat H_0t/\hbar}\hat Ve^{-i\hat H_0t/\hbar}\\[6pt] \dfrac{d\hat A_I(t)}{dt}=\dfrac i\hbar[\hat H_0,\hat A_I(t)]\end{cases}
$$

Generally $[\hat H,\hat H_0]=[\hat V,\hat H_0]\ne0$.

Formal solution (unitary propagator):

$$
\begin{cases}|\psi_I(t)\rangle=\hat U(t,t_0)|\psi_I(t_0)\rangle\\ \hat U(t,t_0)=e^{+i\hat H_0t/\hbar}e^{-i\hat H(t-t_0)/\hbar}e^{-i\hat H_0t_0/\hbar}\end{cases}
$$

**Propagator properties** (the set of propagators $\to$ unitary group):

1.  $\hat U(t_0,t_0)=\mathbb 1$;

2.  $\hat U^\dagger(t,t_0)\hat U(t,t_0)=\hat U(t,t_0)\hat U^\dagger(t,t_0)=\mathbb 1$;

3.  $\hat U(t_0,t)\hat U(t,t_0)=\mathbb 1$;

4.  $\hat U(t_0,t)=\hat U^{-1}(t,t_0)=\hat U^\dagger(t,t_0)$;

5.  $\hat U(t_3,t_2)\hat U(t_2,t_1)=\hat U(t_3,t_1)$.

Integral equation: $\hat U(t,t_0)=\mathbb 1-\dfrac i\hbar\displaystyle\int_{t_0}^t\hat V_I(t')\hat U(t',t_0)\,dt'$.

**Approx. sol.**

$$
\begin{aligned} \text{0-th order}:&\quad\hat U^{(0)}(t,t_0)=\mathbb 1,\\ \text{1st order}:&\quad\hat U^{(1)}(t,t_0)=\mathbb 1-\frac i\hbar\int_{t_0}^t\hat V_I(t')dt',\\ \text{2nd order}:&\quad\hat U^{(2)}(t,t_0)=\mathbb 1-\frac i\hbar\int_{t_0}^t\hat V_I(t')dt'+\Big(\frac i\hbar\Big)^2\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,\hat V_I(t')\hat V_I(t''). \end{aligned}
$$

Notice that

$$
\begin{aligned} \int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,\hat V_I(t')\hat V_I(t'') &=\frac12\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,\hat V_I(t')\hat V_I(t'')+\frac12\int_{t_0}^tdt''\int_{t''}^tdt'\,\hat V_I(t')\hat V_I(t'')\\ &=\frac12\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,\hat V_I(t')\hat V_I(t'')+\frac12\int_{t_0}^tdt'\int_{t'}^tdt''\,\hat V_I(t'')\hat V_I(t')\\ &=\frac12\int_{t_0}^tdt'\int_{t_0}^tdt''\,\mathcal T\big[\hat V_I(t')\hat V_I(t'')\big], \end{aligned}
$$

normally $[\hat V(t_1),\hat V(t_2)]\ne0$, where

$$
\mathcal T\big[\hat A(t_1)\hat B(t_2)\big]=\begin{cases}\hat B(t_2)\hat A(t_1),&t_2>t_1\\ \hat A(t_1)\hat B(t_2),&t_1>t_2\end{cases}
$$

$$
\Rightarrow\quad \mathcal T\big[\hat V_I(t')\hat V_I(t'')\big]=\theta(t'-t'')\hat V_I(t')\hat V_I(t'')+\theta(t''-t')\hat V_I(t'')\hat V_I(t').
$$

![Figure 10](/posts/many-body-intro-kubo/fig_10.png)

> **[General solution (Dyson series)]**
>
> $$\hat U(t,t_0)=\mathbb 1+\sum_{n=1}^\infty\frac1{n!}\Big(\frac{-i}\hbar\Big)^n\int_{t_0}^tdt_1\int_{t_0}^tdt_2\cdots\int_{t_0}^tdt_n\,\mathcal T\big[\hat V_I(t_1)\hat V_I(t_2)\cdots\hat V_I(t_n)\big].$$
>

**Diagrammatic expansion.**

$$
\hat U(t,t_0)=\mathbb 1+\Big(\frac{-i}\hbar\Big)\int_{t_0}^t\hat V_I(t_1)dt_1+\Big(\frac{-i}\hbar\Big)^2\int_{t_0}^tdt_1\int_{t_0}^{t_1}dt_2\,\hat V_I(t_1)\hat V_I(t_2)+\cdots
$$

![Figure 11](/posts/many-body-intro-kubo/fig_11.png)

## 11　Proof of the Lippmann–Schwinger Equation and the Time-Dependent GF

**The proof of this integral eqn.** We know: ① $G_0^{-1}(\vec r;E)=(E-\hat H_0)$, or $G_0^{-1}(r,r';E)=(E-\hat H_0)_r\,\delta(r-r')$ ($E-\hat H_0$ act on $\vec r$; diagonal; eigen’s of $\hat H_0$, $E-\hat H_0$ are eigen’s of $G_0^{-1}$); ② $(G_0^{-1})(\vec r;E)\psi_E^{(0)}(\vec r)=0$.

We’re going to prove whether

$$
\psi_E(\vec r)=\psi_E^{(0)}(\vec r)+\int d\vec r'\,G_0(\vec r,\vec r';E)V(\vec r')\psi_E(\vec r')
$$

satisfies $(E-\hat H)\psi_E(\vec r)=0$:

$$
\begin{aligned} (E-\hat H_0-V)\psi_E(\vec r)&=(G_0^{-1}-V)\Big(\psi_E^{(0)}+\int d\vec r'\,G_0(\vec r,\vec r';E)V(\vec r')\psi_E(\vec r')\Big)\\ &=\underbrace{(G_0^{-1}-V)\psi_E^{(0)}}_{G_0^{-1}\psi_E^{(0)}=0}+\Big[\int d\vec r'\int d\vec r''\,\underbrace{G_0^{-1}(\vec r,\vec r'')G_0(\vec r'',\vec r')}_{\delta(r-r')}V(\vec r')\psi_E(\vec r')\\ &\qquad-V(\vec r)\int d\vec r'\,G_0(\vec r,\vec r';E)V(\vec r')\psi_E(\vec r')\Big]\\ &=-V(\vec r)\psi_E^{(0)}(\vec r)+V(\vec r)\psi_E(\vec r)-V(\vec r)\int d\vec r'\,G_0(\vec r,\vec r';E)V(\vec r')\psi_E(\vec r')\\ &=V(\vec r)\Big[\psi_E(\vec r)-\Big(\psi_E^{(0)}(\vec r)+\int d\vec r'\,G_0(\vec r,\vec r';E)V(\vec r')\psi_E(\vec r')\Big)\Big]\\ &=0 .\qquad\text{Proven!} \end{aligned}
$$

Summary:

$$
\psi_E(\vec r)=\psi_E^{(0)}(\vec r)+\int d\vec r'\,G_0(\vec r,\vec r';E)V(\vec r')\psi_E(\vec r'),
$$

$$
\psi_E(\vec r)=\psi_E^{(0)}(\vec r)+\int d\vec r'\,G(\vec r,\vec r';E)V(\vec r')\psi_E^{(0)}(\vec r').
$$

> **[Integral eqn. for $G$ (if $G_0$ given): Dyson’s Eqn.]**
>
> $$G(\vec r,\vec r';E)=G_0(\vec r,\vec r';E)+\int dr_1\,G_0(r,r_1;E)V(r_1)G(r_1,r';E).$$
>

**“Pictoric view”: diagram.**

$$
\psi_E(\vec r)=\psi_E^{(0)}(\vec r)+\int d\vec r'\,G_0(\vec r,\vec r';E)V(\vec r')\psi_E(\vec r')\ \to\ \psi_E=\psi_E^0+G_0V\psi_E\quad(1)
$$

$$
\psi_E(\vec r)=\psi_E^{(0)}(\vec r)+\int d\vec r'\,G(\vec r,\vec r';E)V(\vec r')\psi_E^{(0)}(\vec r')\ \to\ \psi_E=\psi_E^0+GV\psi_E^0\quad(2)
$$

$$
(E-H)\psi_E=0\to G^{-1}\psi_E=0,\qquad(E-H_0)\psi_E^0=0\to G_0^{-1}\psi_E^{(0)}=0 .
$$

$$
\begin{aligned} G^{-1}\psi_E&=G^{-1}(\psi_E^0+GV\psi_E^0)=G^{-1}\psi_E^0+G^{-1}GV\psi_E^0=(G^{-1}+V)\psi_E^0\\ &=(G_0^{-1}-V+V)\psi_E^0=G_0^{-1}\psi_E^0=0 . \end{aligned}
$$

$$
\begin{aligned} (1)\ \ \psi_E&=\psi_E^0+G_0V(\psi_E^0+G_0V\psi_E)=\psi_E^0+G_0V\psi_E^0+G_0VG_0V\psi_E^0+\cdots\\ &=\psi_E^0+(G_0+G_0VG_0+G_0VG_0VG_0+\cdots)V\psi_E^0=\psi_E^0+GV\psi_E^0\quad(2) \end{aligned}
$$

Then

$$
G=G_0+G_0VG_0+G_0VG_0VG_0+\cdots=G_0+G_0V(G_0+G_0VG_0+G_0VG_0VG_0+\cdots)=G_0+G_0VG,
$$

i.e. $G(\vec r,\vec r';E)=G_0(\vec r,\vec r';E)+\int dr_1\,G_0(r,r_1;E)V(r_1)G(r_1,r';E)$:

![Figure 12](/posts/many-body-intro-kubo/fig_12.png)

## Time-dependent situation

TDSE, $\hat H=\hat H_0+\hat V$: $\begin{cases}(i\hbar\partial_t-\hat H)\psi(\vec r,t)=0\\ (i\hbar\partial_t-\hat H_0)\psi^{(0)}(\vec r,t)=0\end{cases}$ ($0\to$ delta)

$$
\text{Associated GFs: } \begin{cases}(i\hbar\partial_t-\hat H)G(\vec r,t;\vec r',t')=\delta(\vec r-\vec r')\delta(t-t')\\ (i\hbar\partial_t-\hat H_0)G_0(\vec r,t;\vec r',t')=\delta(\vec r-\vec r')\delta(t-t')\end{cases}
$$

Lippmann–Schwinger Eqn.:

$$
\begin{aligned} \psi(\vec r,t)&=\psi^{(0)}(\vec r,t)+\int d\vec r'\int dt'\,G_0(\vec r,t;\vec r',t')V(\vec r')\psi(\vec r',t'),\\ \psi(\vec r,t)&=\psi^{(0)}(\vec r,t)+\int d\vec r'\int dt'\,G(\vec r,t;\vec r',t')V(\vec r')\psi^{(0)}(\vec r',t'). \end{aligned}
$$

**Retarded GF: propagator**. $\psi(\vec r,t)=\int d\vec r'\,G(\vec r,t;\vec r',t')\psi(\vec r',t')$ is a solution to TDSE $\big(i\hbar\frac{\partial}{\partial t}-\hat H\big)\psi(\vec r,t)=0$, where GF is defined by $(i\hbar\partial_t-\hat H)G(\vec r,t;\vec r',t')=\delta(\vec r-\vec r')\delta(t-t')$.

*Proof.* $\hbar\equiv1$. We put RHS $=\int d\vec r'\int dt'\,G(\vec r,t;\vec r',t')\psi(\vec r',t')$ into TDSE ($(i\partial_t-\hat H)$ act on $\vec r$):

$$
\begin{aligned} (i\partial_t-\hat H)\int d\vec r'\,G(\vec r,t;\vec r',t')\psi(\vec r',t') &=\int d\vec r'\,\big[(i\partial_t-\hat H)G\big]\psi(\vec r',t')=\int d\vec r'\,\delta(\vec r-\vec r')\delta(t-t')\psi(\vec r',t')\\ &=\psi(\vec r,t')\delta(t-t')=0\quad\text{if }t\ne t'\quad \begin{cases}t>t'&\text{Retarded}\\ t< t'&\text{Advanced}\end{cases} \end{aligned}
$$

$\square$

> **[“Propagator” (Retarded)]**
>
> $$G^R(\vec r,t;\vec r',t')=\theta(t-t')G(\vec r,t;\vec r',t'),$$
>
> $$\text{also}\quad G^R(\vec r,t;\vec r',t')=-i\theta(t-t')\langle \vec r|e^{-i\hat H(t-t')}|\vec r'\rangle\quad(\hbar\equiv1,\ t>t'),$$
>
> satisfies $(i\hbar\partial_t-\hat H)G^R(\vec r,t;\vec r',t')=\delta(\vec r-\vec r')\delta(t-t')$. In general
>
> $$G^R(n,t;n',t')=-i\theta(t-t')\langle n|e^{-i\hat H(t-t')}|n'\rangle.$$
>

**Many-particle GFs: time-ordered.**

$$
G^R(\vec r,t;\vec r',t')=-i\theta(t-t')\big\langle\big[\hat\psi(\vec r,t),\hat\psi^\dagger(\vec r',t')\big]_\mp\big\rangle\qquad(-:\ \text{boson},\ +:\ \text{fermion}),
$$

$\hat\psi$: **field operator**, $\langle \cdots\rangle\equiv\frac1Z\operatorname{Tr}(\hat\rho\cdots)$.

Other definitions:

$$
\begin{aligned} \text{Advanced}:&\quad G^A(\vec r,t;\vec r',t')=+i\theta(t'-t)\big\langle\big[\hat\psi(\vec r,t),\hat\psi^\dagger(\vec r',t')\big]_\mp\big\rangle,\\ \text{“Greater”}:&\quad G^>(\vec r,t;\vec r',t')=-i\langle \hat\psi(\vec r,t)\hat\psi^\dagger(\vec r',t')\rangle,\\ \text{“Lesser”}:&\quad G^<(\vec r,t;\vec r',t')=-(\pm)i\langle \hat\psi^\dagger(\vec r',t')\hat\psi(\vec r,t)\rangle. \end{aligned}
$$

Change of basis: $\hat a_k^\dagger|0\rangle=|k\rangle$, $\hat\psi^\dagger(\vec r)=\sum_k(\langle\vec r|k\rangle)^*\hat a_k^\dagger$, $\psi(\vec r)=\sum_k\langle\vec r|k\rangle\hat a_k$,

$$
G^R(\vec r,t;\vec r',t')=\sum_{kk'}\langle\vec r|k\rangle\,G^R_{kk'}(t,t')\,(\langle\vec r'|k'\rangle)^*.
$$

---

After the summer break I fell into a total slump. After a month of goofing off, I started randomly leafing through review articles.

Come on, I can't understand any of it [sweat-smile emoji]

With no idea where to start, I just began learning things at random. This time it's a short one: the Kubo Formalism～

---

## Part. 1 Statistical-Mechanical Prerequisite

## 12　Kubo Formalism of Linear Response Theory

## 12.1　Response function and admittance of an isolated system

Assume a system denoted by the Hamiltonian $\mathcal H$; then we exert an external force on it, adding a perturbation term to the Hamiltonian:

$$
\mathcal H'(t)=-AF(t) \qquad(1)
$$

where $F(t)$ is the external force, and $A$ is an *operator* that transforms the force to the Hamiltonian term, such as integral or other possible linear operation.

Now we concentrate on the weak perturbation condition and calculate the linear response term by calculating the change in a certain physical quantity $B$. We are going to derive it in Classical and Quantum Mechanics respectively.

### 1.1　Classical

The motion of the system can be described by

$$
\frac{\partial f}{\partial t}=(\mathcal H,f) \qquad(2)
$$

where $f(p,q)$ is the distribution function in the phase space and $(\dots,\dots)$ is the Poisson bracket:

$$
(A,B)=\sum\Big(\frac{\partial A}{\partial q}\frac{\partial B}{\partial p}-\frac{\partial A}{\partial p}\frac{\partial B}{\partial q}\Big) \qquad(3)
$$

which would be generalized as the commutator in the quantum case.

To get the value of a physical quantity, first we get its relation with general coordinates and momenta, then integrate by weight according to the distribution function $f$:

$$
B(t)=\int f(p,q,t)B(p,q)\,d^{3N}p\,d^{3N}q \qquad(4)
$$

Assume $f$ is given at $t=-\infty$, and the system is in equilibrium without perturbation, i.e.

$$
(\mathcal H,f)=\frac{\partial f}{\partial t}=0 \qquad(5)
$$

Now the perturbation is exerted and the distribution function becomes $f'=f+\Delta f$. As we have

$$
(\mathcal H+\mathcal H',f')=\frac{\partial f'}{\partial t}\iff(\mathcal H,f)+(\mathcal H',f)+(\mathcal H,\Delta f)+(\mathcal H',\Delta f)=\frac{\partial\Delta f}{\partial t}+\frac{\partial f}{\partial t} \qquad(6)
$$

Then as we assumed, the perturbation is rather small and the $(\mathcal H',\Delta f)$ term can be neglected:

$$
\frac{\partial\Delta f}{\partial t}=(\mathcal H',f)+(\mathcal H,\Delta f)=-F(t)(A,f)+(\mathcal H,\Delta f) \qquad(7)
$$

Eqn. (7) is a partial differential eqn. We can adopt the knowledge of PDE and derive the exact solution to 1st order:

$$
\Delta f(t)=-\int_{-\infty}^te^{i(t-t')\mathcal L}(A,f)F(t')\,dt' \qquad(8)
$$

where $\mathcal L$ is defined as $i\mathcal Lg=(\mathcal H,g)$, and the exponential term can always be treated as an infinite polynomial. Keep in mind that $f$ is a constant distribution over the phase space, indep. of time. Thus we get the response

$$
\Delta B(t)=\int\Delta f(t)B(p,q)\,d\Gamma \qquad(9)
$$

$$
\Delta B(t)=-\int d\Gamma\int_{-\infty}^t\Big\{e^{i(t-t')\mathcal L}(A,f)F(t')\Big\}B(p,q) \qquad(10)
$$

$$
\Delta B(t)=-\int d\Gamma\int_{-\infty}^t(A,f)F(t')\mathcal B(t-t') \qquad(11)
$$

Here the operator $e^{i\mathcal Lt}$ is a time-translation operator, operating by the “original motion” or natural motion of the system determined by $\mathcal H$. Between eqn. (10) and eqn. (11), the relation between $B(p,q)$ and $\mathcal B(t-t')$ is like the relation of physical quantities (operators) in Schrödinger picture and Heisenberg picture, and the new $\mathcal B(t)$ follows the “Heisenberg equation”

$$
\frac{d\mathcal B}{dt}=(\mathcal B,\mathcal H) \qquad(12)
$$

Now we define the so-called **response function** as

$$
\phi_{BA}(t)=-\int d\Gamma\,(A,f)\mathcal B(t) \qquad(13)
$$

Then we have

$$
\Delta B(t)=\int_{-\infty}^t\phi_{BA}(t-t')F(t')\,dt' \qquad(14)
$$

The above discussion requires a very sharp initial distribution of $f$; then in the field of classical macro systems, the fluctuation would be very little and the expectation value would be almost exactly the measured value. Therefore, $\Delta B(t)$ would be what we actually observe.

### 1.2　Quantum

The generalization of the discussion above is apparent, where the distribution function would be the density matrix:

$$
f\to\rho \qquad(15)
$$

The calculation of the expectation changes from $f$-weighted integral to $\rho$-weighted trace:

$$
B(t)=\operatorname{Tr}\big(\rho\hat B\big) \qquad(16)
$$

The Poisson bracket becomes the commutator with an additional factor $\frac1{i\hbar}$. In order to define the $\mathcal L$ operator like the classical case, we define

$$
a^\times b=[a,b] \qquad(17)
$$

Then the linear correction term of $\rho$ is

$$
\frac{\partial f'}{\partial t}=(\mathcal H+\mathcal H',f')\ \to\ \frac{d\rho'}{dt}=\frac1{i\hbar}\big(\mathcal H^\times+\mathcal H'^\times\big)\rho'(t) \qquad(18)
$$

$$
\Delta f(t)=-\int_{-\infty}^te^{i(t-t')\mathcal L}(A,f)F(t')\,dt'\ \to\ \Delta\rho(t)=-\frac1{i\hbar}\int_{-\infty}^te^{\frac{t-t'}{i\hbar}\mathcal H^\times}[A,\rho]F(t')\,dt' \qquad(19)
$$

$$
\Delta B(t)=-\int d\Gamma\int_{-\infty}^t(A,f)F(t')\mathcal B(t-t')\ \to\ \Delta B(t)=-\frac1{i\hbar}\operatorname{Tr}\Big\{\int_{-\infty}^t[A,\rho]F(t')\mathcal B(t-t')\Big\} \qquad(20)
$$

$$
\phi_{BA}(t)=-\frac1{i\hbar}\operatorname{Tr}\big\{[A,\rho]\mathcal B(t)\big\} \qquad(21)
$$

$$
\Delta B(t)=\int_{-\infty}^t\phi_{BA}(t-t')F(t')\,dt' \qquad(22)
$$

where $\mathcal B(t)$ is also the Heisenberg representation of the physical quantity $B$, following the equation

$$
\frac{d\mathcal B}{dt}=\frac1{i\hbar}[\mathcal B,\mathcal H] \qquad(23)
$$

Therefore the linear response of an $F_{\rm ext}$-exerted system in both classical and quantum cases is derived!

> **[Kubo: linear response]**
>
> $$\Delta B(t)=\int_{-\infty}^t\phi_{BA}(t-t')F(t')\,dt',$$
>
> $$\phi_{BA}(t)=-\int d\Gamma\,(A,f)\mathcal B(t)\ \ \text{(classical)},\qquad \phi_{BA}(t)=-\frac1{i\hbar}\operatorname{Tr}\big\{[A,\rho]\mathcal B(t)\big\}\ \ \text{(quantum)}.$$
>

### 1.3　Higher-order terms

It’s trivial to generalize this linear method and derive higher terms for further correction:

$$
f'(t)=f+\Delta_1f+\Delta_2f+\dots \qquad(24)
$$

$$
\frac{\partial\Delta_kf}{\partial t}=(\mathcal H,\Delta_kf)-F(t)(A,\Delta_{k-1}f) \qquad(25)
$$

$$
\begin{aligned}f'(t)=f+\sum_{k=1}^\infty(-)^k&\int_{-\infty}^t\int_{-\infty}^{t_1}\int_{-\infty}^{t_2}\cdots\int_{-\infty}^{t_{k-1}}e^{i\mathcal Lt}\big(A(t_1),(A(t_2),(A(t_3),\dots(A(t_k),f)\dots))\big)\\ &\times F(t_1)\dots F(t_k)\,dt_1\dots dt_k\end{aligned} \qquad(26)
$$

where $A(t)=A(p(t),q(t))$, and $p(t)$, $q(t)$ follow the so-called “natural motion”.

### 1.4　Periodic external force case

If the external force has a periodic form:

$$
F(t)=F_0\cos(\omega t) \qquad(27)
$$

Then

$$
\Delta B(t)=\int_{-\infty}^t\phi_{BA}(t-t')F(t')\,dt'=\int_0^\infty\phi_{BA}(t')F(t-t')\,dt'=\mathrm{Re}\Big\{\int_0^\infty\phi_{BA}(t')F_0e^{i\omega(t-t')}dt'\Big\} \qquad(28)
$$

And we can derive

$$
\Delta B(t)=\mathrm{Re}\big\{\chi_{BA}(\omega)F_0e^{i\omega t}\big\} \qquad(29)
$$

where

$$
\chi_{BA}(\omega)=\int_0^\infty\phi_{BA}(t)e^{-i\omega t}dt=\lim_{\epsilon\to0^+}\int_0^\infty\phi_{BA}(t)e^{-i\omega t-\epsilon t}dt \qquad(30)
$$

**References**

R. Kubo, “Statistical-mechanical theory of irreversible processes. I. General theory and simple applications to magnetic and conduction problems,” *Journal of the Physical Society of Japan*, vol. 12, no. 6, pp. 570–586, 1957.

---

## Part. 2 Kubo Formalism and Application in Dielectricity & Conductivity

## 13　Linear Response Theory

Perturbation turned on at $t=t_0$:

$$
\hat H_t=\hat H_0+\theta(t-t_0)\,\delta\hat H_t\quad(\delta\hat H_t\ \text{very weak}),\qquad \begin{array}{c|c}t< t_0&t>t_0\\\hline \hat H_0&\hat H_0+\delta\hat H_t\end{array}
$$

- “Equilibrium” ($t< t_0$): $\langle A\rangle_0=\dfrac1{Z_0}\operatorname{Tr}\big[e^{-\beta\hat H_0}\hat A\big]$;

- “Non-equilibrium” ($t>t_0$): $\langle A\rangle(t)=\langle \hat A\rangle_0+\delta\langle A\rangle(t)$.

**To 1st order (Kubo formula)**:

$$
\langle \hat A\rangle(t)\approx\langle \hat A\rangle_0-i\int_{t_0}^tdt_1\,\big\langle\big[\hat A_I(t),(\delta\hat H_t)_I(t_1)\big]_-\big\rangle_0\qquad\text{relaxation }\leftrightarrow\text{ correlation}
$$

Interaction picture:

$$
\hat A_I(t)\equiv e^{i\hat H_0t}\hat Ae^{-i\hat H_0t},\qquad(\delta\hat H_t)_I(t)\equiv e^{i\hat H_0t}\delta\hat H_te^{-i\hat H_0t}.
$$

Equilibrium: $\langle A\rangle_0=\dfrac1{Z_0}\sum_\alpha e^{-\beta E_\alpha^0}\langle \alpha|\hat A|\alpha\rangle$, $H_0|\alpha\rangle=E_\alpha^0|\alpha\rangle$, $Z_0=\sum_\alpha e^{-\beta E_\alpha^0}$.

Schrödinger: $|\alpha(t=t_0)\rangle_S=e^{-iH_0t_0}|\alpha\rangle=e^{-iE_\alpha^0t_0}|\alpha\rangle$.

Linear in $\delta\hat H_t$:

$$
\langle \hat A\rangle(t)=\frac1{Z_0}\sum_\alpha e^{-\beta E_\alpha^0}\,{}_S\!\langle \alpha(t)|\hat A|\alpha(t)\rangle_S,\qquad|\alpha(t)\rangle_S=e^{-iH(t-t_0)}|\alpha(t_0)\rangle_S .
$$

Written in interaction picture (evolve with $\hat H_0$), $H=H_0+\delta H_t$:

1.  state evolution: $|\alpha(t)\rangle_I=U(t,t_0)|\alpha(t_0)\rangle_I$, $U(t,t_0)\approx\mathbb 1-\frac i\hbar\int_{t_0}^t(\delta\hat H_t)_I(t')dt'$ (evolve according to $\delta H_t$);

2.  relation with Schrödinger picture: $|\alpha(t_0)\rangle_I=e^{iH_0t_0}|\alpha(t_0)\rangle_S$;

3.  operator evolution: $A_I(t)=e^{i\hat H_0t}\hat Ae^{-i\hat H_0t}$ (evolve according to $H_0$; $\hat H$ all considered).

Then

$$
\begin{aligned} \langle \hat A\rangle(t)&=\frac1{Z_0}\sum_\alpha e^{-\beta E_\alpha^0}\,{}_I\!\langle \alpha(t)|e^{+iH_0t}\hat Ae^{-iH_0t}|\alpha(t)\rangle_I =\frac1{Z_0}\sum_\alpha e^{-\beta E_\alpha^0}\,{}_I\!\langle \alpha(t)|\hat A_I|\alpha(t)\rangle_I\\ &=\frac1{Z_0}\sum_\alpha e^{-\beta E_\alpha^0}\,\big({}_I\!\langle \alpha(t_0)|U^\dagger(t,t_0)\big)A_I\big(U(t,t_0)|\alpha(t_0)\rangle_I\big), \end{aligned}
$$

$$
{}|\alpha(t_0)\rangle_I=e^{iH_0t_0}|\alpha(t_0)\rangle_S=e^{iH_0t_0}e^{-iH_0t_0}|\alpha\rangle=|\alpha\rangle\qquad(t=0\ \text{gives}\ |\alpha(t)\rangle_S=|\alpha\rangle).
$$

Use $U(t,t_0)\approx\mathbb 1-i\int dt'\,\delta\hat H(t')$, then

$$
\begin{aligned}\langle \hat A\rangle(t)\simeq{}&\underbrace{\frac1{Z_0}\sum_\alpha e^{-\beta E_\alpha^0}\langle \alpha|\hat A|\alpha\rangle}_{\text{equilibrium value}}\\ &\quad+\frac1{Z_0}\sum_\alpha e^{-\beta E_\alpha^0}\langle \alpha|\Big(-i\int dt'\,A_I(t)\delta H(t')+i\int dt'\,\delta H(t')A_I(t)\Big)|\alpha\rangle+O(\delta H^2).\end{aligned}
$$

> **[Kubo formula (to 1st order, $t>t_0$)]**
>
> $$\langle \hat A\rangle(t)\simeq\langle \hat A\rangle_0+\Big\langle-i\int_{t_0}^tdt'\,\big[A_I(t),\delta H(t')\big]_-\Big\rangle_0 .$$
>
> Alternatively
>
> $$\delta\langle \hat A\rangle(t)\approx\int_{t_0}^\infty dt_1\,C^R_{\hat A,\delta\hat H_t}(t,t_1),\qquad C^R_{\hat A,\delta\hat H_t}(t,t_1)=-i\theta(t-t_1)\big\langle\big[\hat A_I(t),(\delta\hat H_t)_I(t_1)\big]_-\big\rangle_0 ,$$
>
> “R” $\to$ retarded correlation function. If $\delta\hat H_t=\hat Bf(t)$, in frequency domain
>
> $$\delta\langle \hat A\rangle(\omega^+)=C^R_{\hat A,\hat B}(\omega^+)f(\omega^+).$$
>

Special case: $\delta\hat H_t=\hat Af(t)$, then $\langle \hat A\rangle(\omega^+)=\langle \hat A\rangle_0+\chi^R_{\hat A}(\omega)f(\omega^+)$ (“dynamical susceptibility”).

$$
\begin{array}{ll} \hat A & \chi^R_{\hat A}(\omega)\\\hline \text{charge density} & \text{charge susceptibility}\\ \text{spin density} & \text{spin susceptibility}\\ \text{current density} & \text{current--current correlation function} \end{array}
$$

*Proof.* $t_0\to-\infty$; definition: $C^R_{\hat A,\delta\hat H_t}(t,t')=C^R_{\hat A,\hat A}(t-t')f(t')$, $\omega^+=\omega+i\eta$. Fourier transform:

$$
\begin{cases}C^R_{\hat A,\hat A}(\omega)=\displaystyle\int_{-\infty}^{+\infty}d(t-t')\,e^{i\omega^+(t-t')}C^R_{\hat A,\hat A}(t-t')\\[6pt] C^R_{\hat A,\hat A}(t-t')=\displaystyle\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega^+\,e^{-i\omega^+(t-t')}C^R_{\hat A\hat A}(\omega^+)\end{cases}
$$

then

$$
\begin{aligned} \delta\langle \hat A\rangle(\omega)&=\int_{-\infty}^{+\infty}dt\,e^{i\omega^+t}\delta\langle A\rangle(t) =\int_{-\infty}^{+\infty}dt\,e^{i\omega^+t}\int_{-\infty}^{+\infty}dt'\,C^R_{\hat A\hat A}(t,t')f(t')\,e^{-i\omega^+t'}e^{i\omega^+t'}\\ &=\int_{-\infty}^{+\infty}dt'\Big[\underbrace{\int_{-\infty}^{+\infty}dt\,e^{i\omega(t-t')}C^R_{AA}(t,t')}_{t'\ \text{fixed}}\Big]e^{i\omega^+t'}f(t')\\ &=C^R_{AA}(\omega^+)\times\Big[\int_{-\infty}^{+\infty}dt'\,e^{i\omega^+t'}f(t')\Big]=C^R_{AA}(\omega^+)f(\omega^+). \end{aligned}
$$

Then $\delta\langle A\rangle(\omega^+)=C^R_{AA}(\omega^+)f(\omega^+)$ (dynamical susceptibility). $\square$

## Example: Dielectric response

“ind” $\to$ induced.

![Figure 13](/posts/many-body-intro-kubo/fig_13.png)

$$
\rho_{\rm ind}(\vec r)=\rho(\vec r,t>t_0)-\rho_0(\vec r),\qquad\vec E_{\rm tot}=\vec E_{\rm ext}+\vec E_{\rm ind},\qquad \vec E=\vec D/\varepsilon_0-\vec P/\varepsilon_0,\qquad\vec D=\varepsilon_0\vec E+\vec P,
$$

$$
\begin{cases}\rho_{\rm tot}=\rho_{\rm ext}+\rho_{\rm ind}\\ \phi_{\rm tot}=\phi_{\rm ext}+\phi_{\rm ind}\end{cases}\qquad\text{Poisson's law}\quad\nabla^2\phi_{\cdots}=-\rho_{\cdots}/\varepsilon_0 .
$$

Our aim is to derive the **dielectric function**:

$$
\phi_{\rm tot}(\vec r,t)=\int d\vec r_1dt_1\,\varepsilon^{-1}(\vec r,t;\vec r_1,t_1)\,\phi_{\rm ext}(\vec r_1,t_1),
$$

i.e. the relation between $\phi_{\rm tot}$ & $\phi_{\rm ext}$ as response to ext. field $\to$ isotropic, linear case: $\vec D=\dfrac{\varepsilon_0}{\varepsilon^{-1}}\vec E=\varepsilon\varepsilon_0\vec E$ (linear medium).

## Perturbative quantum limit

Ext. potential: $\delta\hat H_t=\int d\vec r\,\underbrace{\hat\rho_e(\vec r)}_{\hat A}\underbrace{\phi_{\rm ext}(\vec r,t)}_{f(t)}$, $\rho_{\rm ind}(\vec r)=\langle \hat\rho_e(\vec r)\rangle(t)-\langle \hat\rho_e(\vec r)\rangle_0$ (equilibrium before perturbation). Charge density operator: $\hat\rho_e(\vec r)=-e\hat\psi^\dagger(\vec r)\hat\psi(\vec r)$.

**What’s the linear response of $\delta\hat H_t$?**

$$
\delta\langle \hat\rho_e(\vec r)\rangle(t)=\int_{t_0}^\infty dt'\,(-i)\theta(t-t')\big\langle\big[(\hat\rho_e(\vec r))_I(t),(\delta\hat H_t)_I(t')\big]_-\big\rangle_0\quad\text{(interaction picture)}
$$

Just employ $\delta\langle \hat A\rangle(t)\approx\int_{t_0}^\infty dt_1\,C^R_{\hat A,\delta\hat H_t}(t,t_1)$:

$$
\delta\langle \hat\rho_e(\vec r)\rangle(t)=\int_{t_0}^\infty dt'\int d\vec r'\,(-i)\theta(t-t')\big\langle\big[(\hat\rho_e(\vec r))_I(t),(\hat\rho_e(\vec r'))_I(t')\big]_-\big\rangle_0\,\phi_{\rm ext}(\vec r',t').
$$

Here ($\phi$ just a scalar field, commutable; linear):

$$
\begin{aligned}(\delta\hat H_t)_I(t')&=\Big(\int d\vec r'\,\hat\rho_e(\vec r')\phi_{\rm ext}(\vec r',t')\Big)_I(t') =e^{i\hat H_0t'}\Big(\int d\vec r'\,\hat\rho_e(\vec r')\phi_{\rm ext}(\vec r',t')\Big)e^{-i\hat H_0t'}\\ &=\int d\vec r'\,\big[e^{i\hat H_0t'}\hat\rho_e(\vec r')e^{-i\hat H_0t'}\big]\phi_{\rm ext}(\vec r',t') =\int d\vec r'\,(\hat\rho_e(\vec r'))_I(t')\,\phi_{\rm ext}(\vec r',t').\end{aligned}
$$

Then

$$
\delta\langle \hat\rho_e(\vec r)\rangle(t)=\int_{t_0}^\infty dt'\int d\vec r'\,\underbrace{(-i)\theta(t-t')\big\langle\big[(\hat\rho_e(\vec r))_I(t),(\hat\rho_e(\vec r'))_I(t')\big]_-\big\rangle_0}_{\chi^R_{\hat\rho_e}(\vec r,t;\vec r',t')}\phi_{\rm ext}(\vec r',t'),
$$

$\rho_e(\vec r,t)=\langle \hat\rho_e(\vec r)\rangle_0+\delta\langle \hat\rho_e(\vec r)\rangle(t)$ (linear response to ext. field).

> **[Density–density correlation function (“polarizability”)]**
>
> $$\rho_{\rm ind}(\vec r,t)=\int_{t_0}^\infty dt'\int d\vec r'\,\chi^R_{\hat\rho_e}(\vec r,t;\vec r',t')\,\phi_{\rm ext}(\vec r',t'),$$
>
> $$\chi^R_{\hat\rho_e}(\vec r,t;\vec r',t')=-i\theta(t-t')\big\langle\big[(\hat\rho_e(\vec r))_I(t),(\hat\rho_e(\vec r'))_I(t')\big]_-\big\rangle_0 .$$
>

Then how to derive the dielectric function (relation between $\phi_{\rm tot/ext}$)?

$$
\nabla^2\phi_{\rm ind}(\vec r)=-\frac{\rho_{\rm ind}(\vec r,t)}{\varepsilon_0}\ \Rightarrow\ \phi_{\rm ind}(\vec r,t)=\int d\vec r_1\,\underbrace{U(\vec r-\vec r_1)}_{\text{Coulomb potential}}\rho_{\rm ind}(\vec r_1,t)
$$

$$
\overset{(1)}{\Downarrow}\qquad \varepsilon^{-1}(\vec r,t;\vec r_1,t_1)=\delta(\vec r-\vec r_1)\delta(t-t_1)+\int d\vec r_2\,U(\vec r-\vec r_2)\chi^R_e(\vec r_2,t;\vec r_1,t_1)
$$

$$
\overset{(2)\ \text{FT (translation invariant system)}}{\Downarrow}\qquad \varepsilon^{-1}(\vec q,\omega)=1+U(\vec q)\chi^R_e(\vec q,\omega),
$$

$$
U(\vec q)=\int d(\vec r-\vec r')\,e^{-i\vec q\cdot(\vec r-\vec r')}U(\vec r-\vec r')=\frac{e^2}{q^2},
$$

$$
\chi^R_e(\vec q,\omega)=\int d(t-t')\int d(\vec r-\vec r')\,e^{-i\vec q\cdot(\vec r-\vec r')}e^{+i\omega^+(t-t')}\chi^R_e(\vec r-\vec r',t-t').
$$

Only in translation-invariant systems $\chi^R_{\hat\rho_e}$ has the form $\chi^R_{\hat\rho_e}(\vec r,t;\vec r',t')=\chi^R_e(\vec r-\vec r',t-t')$.

**Detailed derivation.** Aim: $\phi_{\rm tot}=\int d\vec r_1dt_1\,\varepsilon^{-1}(\vec r,t;\vec r_1,t_1)\phi_{\rm ext}(\vec r_1,t_1)$. We know:

$$
\phi_{\rm tot}=\phi_{\rm ext}+\phi_{\rm ind},\quad \phi_{\rm ind}(\vec r,t)=\int d\vec r_1\,U(\vec r-\vec r_1)\rho_{\rm ind}(\vec r_1,t),
$$

$$
\rho_{\rm ind}(\vec r,t)=\int_{t_0}^\infty dt'\int d\vec r'\,\chi^R_{\hat\rho_e}(\vec r,t;\vec r',t')\phi_{\rm ext}(\vec r',t'),
$$

then

$$
\begin{aligned} \phi_{\rm tot}&=\phi_{\rm ext}+\int d\vec r_2\,U(\vec r-\vec r_2)\int d\vec r_1dt_1\,\chi^R_{\hat\rho_e}(\vec r_2,t;\vec r_1,t_1)\phi_{\rm ext}(\vec r_1,t_1)\\ &=\int d\vec r_1dt_1\underbrace{\Big[\delta(\vec r-\vec r_1)\delta(t-t_1)+\int d\vec r_2\,U(\vec r-\vec r_2)\chi^R_{\hat\rho_e}(\vec r_2,t;\vec r_1,t_1)\Big]}_{\varepsilon^{-1}(\vec r,t;\vec r_1,t_1)}\phi_{\rm ext}(\vec r_1,t_1). \end{aligned}
$$

If the system is translation invariant, then we adopt FT, i.e. $f(\vec r,\vec r')$ has a form of $f(\vec r-\vec r')$:

$$
f(\vec q)\equiv\int f(\vec r-\vec r')e^{-i\vec q\cdot(\vec r-\vec r')}d(\vec r-\vec r'),\qquad f(\vec r-\vec r')=\int\frac{d\vec q}{(2\pi)^3}\,f(\vec q)e^{i\vec q\cdot(\vec r-\vec r')}.
$$

Let $f(\vec r-\vec r_1)=\int d\vec r_2\,U(\vec r-\vec r_2)\chi^R_e(\vec r_2-\vec r_1,t-t_1)$:

$$
\begin{aligned} \int d\vec q\,e^{+i\vec q\cdot(\vec r-\vec r_1)}f(\vec q)&=\int d\vec r_2\,U(\vec r-\vec r_2)\int d\vec q\,e^{+i\vec q\cdot(\vec r_2-\vec r_1)}\chi^R_e(\vec q,t-t_1)\\ &\qquad\big(e^{i\vec q\cdot(\vec r_2-\vec r_1)}=e^{i\vec q\cdot(\vec r_2-\vec r)}e^{i\vec q\cdot(\vec r-\vec r_1)}\big)\\ &=\int d\vec q\,e^{+i\vec q\cdot(\vec r-\vec r_1)}\underbrace{\int d\vec r_2\,U(\vec r-\vec r_2)e^{+i\vec q\cdot(\vec r_2-\vec r)}}_{U(q)}\chi^R_e(\vec q,t-t_1)\\ &=\int d\vec q\,e^{i\vec q\cdot(\vec r-\vec r_1)}\,U(\vec q)\chi^R_e(\vec q,t-t_1). \end{aligned}
$$

Comparison (another FT on $t-t_1$)$\Rightarrow\ \varepsilon^{-1}(\vec q,\omega)=1+U(\vec q)\chi^R_e(\vec q,\omega)$.

> **[Dielectric function]**
>
> $$\varepsilon^{-1}(\vec q,\omega)=1+U(\vec q)\,\chi^R_e(\vec q,\omega),\qquad U(\vec q)=\frac{e^2}{q^2}.$$
>

## 14　Kubo’s formula for conductivity

## Current operator

Hamiltonian in equilibrium $H_0$:

$$
H_0=\frac1{2m}\sum_\sigma\int d\vec r\,\hat\psi_\sigma^\dagger(\vec r)\Big(\frac\hbar i\nabla_r+e\hat A(\vec r)\Big)^2\hat\psi_\sigma(\vec r).
$$

In terms of the current density: $\hat H_0=\hat K+e\vec A\cdot\Big(J^\nabla+\dfrac{J^A}2\Big)$,

$$
\begin{cases}J^\nabla=\dfrac{i\hbar}{2m}\sum_\sigma\big[(\nabla\psi_\sigma^\dagger(\vec r))\psi_\sigma(\vec r)-\psi_\sigma^\dagger(\vec r)(\nabla\psi_\sigma(\vec r))\big]&\text{(\# of particle flux density; paramagnetic)}\\[8pt] J^A=\dfrac em\vec A(\vec r)\sum_\sigma\psi_\sigma^\dagger(\vec r)\psi_\sigma(\vec r)=\dfrac em\vec A(\vec r)\rho(\vec r)&\text{(diamagnetic)}\end{cases}
$$

**Serious derivation.**

$$
\psi^\dagger\Big(\frac\hbar i\nabla+e\vec A\Big)^2\psi=\psi^\dagger(-i\hbar\nabla+e\vec A)\cdot(-i\hbar\nabla+e\vec A)\psi =-\hbar^2\psi^\dagger\nabla^2\psi+\psi^\dagger(-i\hbar)e(\nabla\cdot A+A\cdot\nabla)\psi+e^2A^2\psi^\dagger\psi,
$$

$$
\begin{aligned} -i\hbar e\int d\vec r\,\big(\psi^\dagger\nabla\cdot(\vec A\psi)+\psi^\dagger\vec A\cdot\nabla\psi\big) &=-i\hbar e\int d\vec r\,\big(-(\nabla\psi^\dagger)\cdot\vec A\psi+\vec A\cdot(\psi^\dagger\nabla\psi)\big)\\ &\qquad\Big(\psi^\dagger A\psi\Big|_{-\infty}^{\infty}-\int d\vec r\,\nabla\psi^\dagger\cdot A\psi\Big)\\ &=i\hbar e\int d\vec r\,\vec A\cdot(\psi\nabla\psi^\dagger-\psi^\dagger\nabla\psi), \end{aligned}
$$

$$
H_0=\underbrace{\sum_\sigma\int d\vec r\,\Big(-\frac{\hbar^2}{2m}\Big)\psi^\dagger\nabla^2\psi}_{K} +\underbrace{\sum_\sigma\int d\vec r\,\frac{i\hbar e}{2m}\vec A\cdot\big[(\nabla\psi^\dagger)\psi-\psi^\dagger(\nabla\psi)\big]}_{\vec A\cdot J^\nabla} +\underbrace{\frac{e^2}{2m}A^2\psi^\dagger\psi}_{\frac12A\cdot J_A}.
$$

So we can write the Hamiltonian of equilibrium as $\hat H_0=\hat K+e\vec A\cdot\big(J^\nabla+\frac{J^A}2\big)$.

Now consider a perturbation $\vec A\to\vec A+\delta\vec A$ $\Rightarrow$ $\hat H=\hat H_0+\delta\hat H$:

$$
\delta\hat H=e\int d\vec r\,J_0(\vec r)\cdot\delta\vec A(\vec r),\qquad\underbrace{J_0=J^\nabla+J^A}_{\text{total current}}
$$

After adding $\delta A$ ($A\to A+\delta A$): $J^\nabla$ invariant; $J^A=\frac em\rho A\to J^A+\frac em\rho\,\delta A$.

Perturbation “turned on” at $t_0$; induced $\vec E$: $\delta\vec E(\vec r,t)=-\dfrac{\partial}{\partial t}\delta\vec A(\vec r,t)$.

- Current density: $\vec J(\vec r,t)=\vec J_0(\vec r,t)+\dfrac em\rho(\vec r)\,\delta\vec A$;

- Conductivity tensor: $-e\langle J(\vec r,t)\rangle=\int d\vec r'dt'\,\sigma(\vec r;\vec r',t')\cdot\delta\vec E(\vec r',t')$.

Focus on a **single component**: consider $\delta E$ & $\delta A$ on $x$-coordinate:

$$
\begin{cases}-e\langle J(\vec r,t)\rangle=\int d\vec r'dt'\,\sigma_{xx}(\vec r,\vec r',t')\,\delta E(\vec r',t')\\ J(\vec r,t)=J_0(\vec r,t)+\frac em\rho(\vec r)\,\delta A\\ \delta E(\vec r,t)=-\frac{\partial}{\partial t}\delta A(\vec r,t)\ \overset{\text{FT}}{\Longrightarrow}\ \delta E(\vec r,\omega)=i\omega\,\delta A(\vec r,\omega)\end{cases}
$$

**Kubo formula for the conductivity.** Linear response:

$$
\langle J(\vec r,t)\rangle=\langle J(\vec r,t)\rangle_0-i\int_{t_0}^\infty dt'\,\theta(t-t')\big\langle\big[J(\vec r,t),\delta\hat H(t')\big]_-\big\rangle_0,
$$

$\langle \cdots\rangle_0$: ensemble expectation of equilibrium. Ought to be the $J$ operator of interaction picture, but $[J,H_0]_-=0$ for 1st order (?) (Kubo formula: $\langle \hat A\rangle(t)\simeq\langle \hat A\rangle_0+\langle -i\int_{t_0}^tdt'\,[A_I(t),\delta H(t')]_-\rangle_0$.) Here the perturbation is $\delta\hat H=e\int d\vec r\,J_0(\vec r,t)\,\delta A(\vec r,t)$ with $\langle J_0(\vec r,t)\rangle_0=0$ (equilibrium). Comparison:

$$
\begin{cases}\langle J(\vec r,t)\rangle=\langle J(\vec r,t)\rangle_0-i\int_{t_0}^\infty dt'\,\theta(t-t')\big\langle\big[J(\vec r,t),\delta\hat H(t')\big]_-\big\rangle_0\\ -e\langle J(\vec r,t)\rangle=\int d\vec r'dt'\,\sigma_{xx}(\vec r,\vec r',t')\,\delta E(\vec r',t')\end{cases}
$$

$$
\text{where}\ J(\vec r,t)=J_0(\vec r,t)+\frac em\rho(\vec r)\delta A .
$$

> **[Kubo formula for the conductivity]**
>
> $$\sigma_{xx}(\vec r,\vec r';\omega)=\frac{ie^2}{m\omega}\langle \hat\rho(\vec r)\rangle_0\delta(\vec r-\vec r')+\frac{ie^2}\omega\chi^R_{J_0J_0}(\vec r,\vec r';\omega),$$
>
> $$\chi^R_{J_0J_0}(\vec r,\vec r';\omega)=\langle\!\langle J_0(\vec r):J_0(\vec r')\rangle\!\rangle_\omega\ \ \text{(current--current correlation function)}.$$
>

**Detailed derivation.**

$$
\langle J\rangle=\underbrace{\Big\langle\underbrace{J_0}_{\text{unperturbed}}+\underbrace{\frac em\rho(\vec r)\delta A}_{\text{perturbation}}\Big\rangle_0}_{\text{total current density}} -i\int_{t_0}^\infty dt'\,\theta(t-t')\,e\int d\vec r'\,\big\langle\big[\underbrace{J(\vec r,t)}_{J_0+\frac em\rho\delta A},J_0(\vec r',t')\big]_-\big\rangle\,\delta A(\vec r',t')
$$

$$
\overset{\text{1st order}}{\simeq}\langle J_0\rangle_0+\frac em\langle \hat\rho(\vec r)\rangle_0\delta A+e\int d\vec r'\,\underbrace{(-i)\int_{t_0}^\infty\theta(t-t')\big\langle\big[J_0(\vec r,t),J_0(\vec r',t')\big]_-\big\rangle_0}_{\text{(happily find) }\chi^R_{J_0J_0}(\vec r,t;\vec r',t')}\delta A(\vec r',t')
$$

(only linear term left).

$$
\Rightarrow\ \langle J(\vec r)\rangle(t)=\int d\vec r'\int_{t_0}^\infty dt'\Big(\frac em\langle \hat\rho(\vec r)\rangle_0\delta(\vec r-\vec r')\delta(t-t')+e\chi^R_{J_0J_0}(\vec r,\vec r';t-t')\Big)\delta A(\vec r',t'),
$$

FT (if trans. invariant), $\delta A(\vec r',\omega)=\delta E(\vec r',\omega)/i\omega$:

$$
\Rightarrow\ \langle J(\vec r)\rangle(\omega^+)=\int d\vec r'\Big(\frac{-ie}{m\omega}\langle \hat\rho(\vec r)\rangle_0\delta(\vec r-\vec r')+e\chi^R_{J_0J_0}(\vec r,\vec r';\omega)\frac{\delta E(\vec r',\omega)}{i\omega}\Big).
$$

Then we derive

$$
\langle J(\vec r)\rangle(\omega^+)=\int d\vec r'\,\underbrace{\Big[\frac{-ie}{m\omega}\langle \hat\rho(\vec r)\rangle_0\delta(\vec r-\vec r')+\Big(-\frac{ie}\omega\Big)\chi^R_{J_0J_0}(\vec r,\vec r';\omega)\Big]}_{(-\frac1e)\sigma_{xx}(\vec r,\vec r';\omega)}\delta E(\vec r',\omega),
$$

then we derive the Kubo formula for the **conductivity**:

$$
\sigma_{xx}(\vec r,\vec r';\omega)=\frac{ie^2}{m\omega}\langle \hat\rho(\vec r)\rangle_0\delta(\vec r-\vec r')+\frac{ie^2}\omega\chi^R_{J_0J_0}(\vec r,\vec r';\omega).
$$

## Conductance

![Figure 14](/posts/many-body-intro-kubo/fig_14.png)

$$
\vec j_e(\vec r,t)=-e\vec J(\vec r,t),\qquad I=\int_AdA\,\vec n_\perp\cdot\vec j_e(\vec r\in A,t).
$$

Uniform material: $G=\dfrac IV=\dfrac AL\sigma_{xx}(\omega=0)$ (DC response).

$$
\langle \vec j_e\rangle=\int d\vec r'\int_{t_0}^\infty dt'\,\overleftrightarrow\sigma(\vec r,\vec r';t,t')\cdot\delta\vec E(\vec r',t').
$$

From the general formula, a non-special case is that $\delta\vec E$ at $(\vec r',t')$ does have an effect on (the response of) $\vec j_e$ at $(\vec r,t)$ different from $(\vec r',t')$.

**Non-uniform case** (non-uniform on $x$):

$$
I=\int_Ad\vec A\cdot\vec j_e,\qquad I(x)=\int_0^L\underbrace{G(x,x')}_{\text{Green function}}E_x(x')\,dx'\quad\text{($E$ at $x'$)'s effect on $x$}.
$$

We can derive that $G(x,x')=\lim_{\omega\to0}\mathrm{Re}\,\chi^R_{II}(x,x',\omega)$; here $I$ is only the DC response.

**Detailed derivation.**

$$
I(x)=\int d\vec A\cdot\vec j_e(\vec r\in A_x)=\int dA_x\int d\vec r'\,\sigma_{xx}(\vec r,\vec r',\omega=0)\,\delta E(\vec r'),
$$

$$
\int d\vec r'=\int_{A_{x'}}dA_{x'}\int_0^Ldx'\quad(A_x:\ \text{cross-section at }x),
$$

$$
\sigma(\vec r,\vec r',\omega=0)=\lim_{\omega\to0}\mathrm{Re}\Big[\frac{ie^2}\omega\chi^R_{J_0J_0}(\vec r,\vec r',\omega)\Big],\qquad\chi^R_{J_0J_0}(\vec r,\vec r',\omega)=\langle\!\langle J_0(\vec r):J_0(\vec r')\rangle\!\rangle_\omega,
$$

$$
-e\int_{A_x}dA_x\int_{A_{x'}}dA_{x'}\,\langle\!\langle J_0(\vec r\in A_x,x):J_0(\vec r\in A_{x'},x')\rangle\!\rangle_\omega
$$

$$
=-e\,\langle\!\langle \int dA_xJ_0(x):\int dA_{x'}J_0(x')\rangle\!\rangle_\omega=\langle\!\langle I(x):I(x')\rangle\!\rangle_\omega\quad\text{(current--current corr.\ func.)},
$$

then

$$
I(x)=\int_0^Ldx'\,\underbrace{\lim_{\omega\to0}\mathrm{Re}\Big[\frac e{i\omega}\langle\!\langle I(x):I(x')\rangle\!\rangle_\omega\Big]}_{\text{conductivity}}\delta E(x'),
$$

$$
G(x,x')=\lim_{\omega\to0}\mathrm{Re}\Big[\frac e{i\omega}\underbrace{\langle\!\langle I(x):I(x')\rangle\!\rangle_\omega}_{C^R_{I(x)I(x')}(\omega)\ \text{or}\ \chi^R_{II}(x,x',\omega)}\Big].
$$

> **[Conductance (Green function form)]**
>
> Rewritten as
>
> $$I(x)=\int_0^Ldx'\,G(x,x')E(x'),\qquad G(x,x')\equiv\lim_{\omega\to0}\mathrm{Re}\Big[\frac e{i\omega}\chi^R_{II}(x,x',\omega)\Big].$$
>
