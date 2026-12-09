---
title: "😓Finite-Temperature QFT Note (2) | Imaginary-Time Path Integral: Neutral Scalar Field"
date: 2022-01-18T22:04:47+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Back to binge-watching and checking in: FTFT!  (๑•̀ㅂ•́) ✧

<!--more-->

This installment covers lectures 3, 4 and 5 of Prof. Lianyi He's online course

[Finite Temperature Field Theory L03 - bilibili](https://www.bilibili.com/video/BV11Y411x7KW)

Last time we computed the partition function of a single harmonic oscillator (SHO) in two different ways, with the canonical operator formalism and with the imaginary-time path integral formalism. Building on that, this time we compute the partition function of the neutral scalar field in both ways. The main contents are:

+ Generalizing the path integral to fields

+ The dimension problem, and how to handle the path integral on a spacetime lattice

+ Imposing periodic boundary conditions on the path integral of the conjugate field, i.e. the $\pi$ field, and what they mean physically

+ Computing the dimensionless path integral: change of integration variables, the Matsubara sum, and how to deal with the divergent terms

+ Remarks: the seemingly complicated path integral formalism, and the seemingly unnecessary $\pi$-field path integral

Finally, a little preview: the partition functions we have learned so far, for the SHO and for the neutral scalar field, never involve a conserved charge. In the next installment we will deal with the complex scalar field, where we will encounter this physical quantity. To be continued～

Below are my notes. Any corrections from the experts out there are very welcome, thanks a lot (*/ω＼*)

**Handwritten original (PDF):** [ftqft_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_02/ftqft_02_handwritten.pdf)

**LaTeX typeset version (PDF):** [ftqft_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_02/ftqft_02_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/459145961>

---

## Imaginary-Time Path Integral for Fields

Make the following substitutions: (i) $\phi_i=\phi_f=\phi_0$; (ii) $t_f-t_i=-i\beta$. Then $[t_i,t_f]$ becomes the imaginary-time interval $[0,\beta]$. Hence the partition function can be obtained from the imaginary-time path integral, with the corresponding

$$
\hat U(t_f,t_i)=e^{-i\hat H(t_f-t_i)}\ \longrightarrow\ e^{-\beta\hat K},
$$

$\hat U$: time-evolution operator; $e^{-\beta\hat K}$: Gibbs operator.

Compute the partition function in the same way (split into many slices, $N\Delta\tau=\beta$):

$$
\begin{aligned}
\mathcal Z&=\int\prod_{\vec x\in V}d\phi_0(\vec x)\,\langle\phi_0|e^{-\beta\hat H}|\phi_0\rangle\\
&=\int\prod_{\vec x\in V}d\phi_0(\vec x)\,\langle\phi_0|e^{-\Delta\tau\hat H}\cdots e^{-\Delta\tau\hat H}|\phi_0\rangle .
\end{aligned}
$$

Insert in between

$$
\int\prod_{\vec x\in V}d\phi_i(\vec x)\,|\phi_i\rangle\langle\phi_i|=\hat 1,\qquad
\int\prod_{\vec x\in V}\frac{d\pi_i(\vec x)}{2\pi}\,|\pi_i\rangle\langle\pi_i|=\hat 1 .
$$

Hence

$$
\begin{aligned}
\langle\phi_0|e^{-\beta\hat H}|\phi_0\rangle
&=\int\Big[\prod_{i=1}^{N}\prod_{\vec x\in V}\frac{d\pi_i(\vec x)\,d\phi_i(\vec x)}{2\pi}\Big]\langle\phi_0|\phi_N\rangle\\
&\qquad\times\langle\phi_N|e^{-\Delta\tau\hat H}|\pi_N\rangle\langle\pi_N|\phi_{N-1}\rangle\cdots\langle\phi_1|e^{-\Delta\tau\hat H}|\pi_1\rangle\langle\pi_1|\phi_0\rangle ,
\end{aligned}
$$

$$
\begin{aligned}
\langle\phi_j|e^{-\Delta\tau\hat H}|\pi_j\rangle\langle\pi_j|\phi_{j-1}\rangle
&=\langle\phi_j|e^{-\Delta\tau H(\phi_j,\pi_j,\nabla\phi_j)+O(\Delta\tau^2)}|\pi_j\rangle\,e^{-i\int_V d\vec x\,\pi_j(\vec x)\phi_{j-1}(\vec x)}\\
&=\exp\Big\{\Delta\tau\int_V d\vec x\Big[i\pi_j\frac{\phi_j-\phi_{j-1}}{\Delta\tau}-\mathcal H(\phi_j,\pi_j,\nabla\phi_j)+O(\Delta\tau)\Big]\Big\}.
\end{aligned}
$$

Therefore

$$
\begin{aligned}
\mathcal Z=\lim_{N\to\infty}&\int\Big[\prod_{i=1}^{N}\prod_{\vec x\in V}\frac{d\pi_i(\vec x)}{2\pi}\Big]\Big[\prod_{i=0}^{N}\prod_{\vec x\in V}d\phi_i(\vec x)\Big]\delta[\phi_0-\phi_N]\\
&\times\exp\Big\{\sum_{j=1}^{N}\Delta\tau\int_V d\vec x\Big[i\pi_j\frac{\phi_j-\phi_{j-1}}{\Delta\tau}-\mathcal H(\phi_j,\pi_j,\nabla\phi_j)\Big]\Big\},
\end{aligned}
$$

where $\dfrac{\phi_j-\phi_{j-1}}{\Delta\tau}\to\partial_\tau\phi(\vec x,\tau)$. Here we also have the PBC $\phi(\vec x,\beta)=\phi(\vec x,0)$.

Continuum limit:

> **[Imaginary-time path integral for fields]**
> 
> $$\begin{aligned} \mathcal Z&=\int\mathcal D\phi(\vec x,\tau)\,\mathcal D\pi(\vec x,\tau)\;\delta[\phi_0-\phi_N]\\ &=\mathcal R\int\mathcal D\pi(\vec x,\tau)\int_{\text{periodic}}\mathcal D\phi(\vec x,\tau)\; \exp\Big\{\int_0^\beta d\tau\int_V d\vec x\,\big[\pi(\vec x,\tau)\,i\partial_\tau\phi(\vec x,\tau)-\mathcal H(\phi,\pi,\nabla\phi)\big]\Big\} \end{aligned}$$
>
> $\mathcal R$ is the normalization coefficient.
>

$\int\mathcal D\phi$: sum over all $\phi(\vec x,\tau)$ paths (bundles); $\int\mathcal D\pi$: sum over all $\pi(\vec x,\tau)$ paths (bundles); the exponent contains the imaginary-time integral. **$\int_V d\vec x$: add up the phases at each "index" $\vec x$ $\to$ multiply the amplitudes.**

The generalization of a single harmonic oscillator is the harmonic scalar field, with Lagrangian density

$$
\mathcal L_0=\frac12\partial_\mu\phi\,\partial^\mu\phi-\frac12m^2\phi^2 .
$$

## The Dimension Problem

Imaginary-time formalism: $t\to-i\tau$, action $S=\int_0^\beta d\tau\int_V d^3\vec x\,\mathcal L_0\ \to$ dimensionless:

$$
[\tau]=[\vec x]=\mathrm{MeV}^{-1},\quad [\mathcal L_0]=\mathrm{MeV}^4,\quad [m]=[\partial_\mu]=\mathrm{MeV},
$$

$$
[\phi(\vec x,\tau)]=\mathrm{MeV},\quad [\pi]=[\partial\mathcal L_0/\partial\dot\phi]=\mathrm{MeV}^2 .
$$

## Determining the Normalization Coeff. $\mathcal R$

Discretize spacetime:

$$
\frac VT=\frac{L^3}{T}=(Ma)^3N\varepsilon ,
$$

Divide $L$ into $M$ pieces, and the imaginary time $[0,\beta]$ into $N$ pieces.

![Figure 1](/posts/finite-temperature-qft-note-2/fig_1.png)

So a grid point can be labeled by a 4-vector:

$$
(\vec x,\tau)=(\vec n a,\ j\varepsilon),\qquad j=0,1,2,\dots,N,\qquad \vec n=(n_x,n_y,n_z),\quad n_i=0,1,2,\dots,M .
$$

The continuous functions now become functions defined on the lattice sites $(\vec n,j)$ (lattice discretization):

$$
\begin{aligned}
\mathcal Z&=\mathcal R\int\mathcal D\pi(\vec x,\tau)\int_{\text{periodic}}\mathcal D\phi(\vec x,\tau)\,
\exp\Big\{\int_0^\beta d\tau\int_V d\vec x\,\big[\pi(\vec x,\tau)\,i\partial_\tau\phi(\vec x,\tau)-\mathcal H(\phi,\pi,\nabla\phi)\big]\Big\}\\
&=\mathcal R\int\Big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\Big]\Big[\prod_{j=0}^{N}\prod_{\vec n}d\phi_{j,\vec n}\Big]
\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\\
&\qquad\times\exp\Big\{\sum_{l=1}^{N}\varepsilon\sum_{\vec n}a^3\Big[i\pi_{l,\vec n}\frac{\phi_{l,\vec n}-\phi_{l-1,\vec n}}{\varepsilon}-\mathcal H_{l,\vec n}\Big]\Big\}.
\end{aligned}
$$

For the free neutral scalar field:

$$
\mathcal H=\pi\dot\phi-\mathcal L_0=\frac12\pi^2+\frac12(\nabla\phi)^2+\frac{m^2}{2}\phi^2 ,
$$

the corresponding discretized version is

$$
\mathcal H_{l,\vec n}=\frac12\pi_{l,\vec n}^2+\frac12\sum_{i=x,y,z}\Big(\frac{\phi_{l,\vec n}-\phi_{l,\vec n-\vec e_i}}{a}\Big)^2+\frac{m^2}{2}\phi_{l,\vec n}^2 .
$$

For the Gaussian integral over $\pi_{l,\vec n}$, change variables to $\pi'_{l,\vec n}=\pi_{l,\vec n}-i\dfrac{\phi_{l,\vec n}-\phi_{l-1,\vec n}}{\varepsilon}$ (completing the square), which gives

$$
\begin{aligned}
\mathcal Z_0=\mathcal R&\int\Big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi'_{j,\vec n}}{2\pi}\Big]\exp\Big(-\frac{\varepsilon a^3}{2}\sum_{l=1}^{N}\sum_{\vec n}\pi'^2_{l,\vec n}\Big)\\
&\times\int\Big[\prod_{j=0}^{N}\prod_{\vec n}d\phi_{j,\vec n}\Big]\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\exp\Big\{-\frac12\sum_{l=1}^{N}\sum_{\vec n}W_{l,\vec n}\Big\},
\end{aligned}
$$

where the remaining term is

$$
W_{l,\vec n}=\frac{a^3}{\varepsilon}(\phi_{l,\vec n}-\phi_{l-1,\vec n})^2+\varepsilon a\sum_{i=x,y,z}(\phi_{l,\vec n}-\phi_{l,\vec n-\vec e_i})^2+\varepsilon a^3m^2\phi_{l,\vec n}^2 .
$$

The $\pi'$ part is a Gaussian integral, with result $(2\pi\varepsilon a^3)^{-NM^3/2}$.

Split the normalization factor $\mathcal R$ into 2 parts: $\mathcal R=\mathcal R_\pi\mathcal R_\phi$. Let $\mathcal R_\pi=(2\pi\varepsilon a^3)^{NM^3/2}$ (here we see that the finer the grid, the faster $\mathcal R$ diverges); by defining the integration variable $\pi''_{l,\vec n}=(2\pi\varepsilon a^3)^{1/2}\pi'_{l,\vec n}$ we can absorb $\mathcal R_\pi$.

The remaining part ($j$: time point, $\vec n$: space point):

$$
\mathcal Z_0=\mathcal R_\phi\int\Big[\prod_{j=0}^{N}\prod_{\vec n}d\phi_{j,\vec n}\Big]\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\exp\Big\{-\frac12\sum_{l=1}^{N}\sum_{\vec n}W_{l,\vec n}\Big\}.
$$

For the $\phi$ field, $[\phi]=\mathrm{MeV}$; there are several ways of using $a$ and $\varepsilon$ to compensate its dimension: $[\sqrt{a\varepsilon}]=[\sqrt{a^3/\varepsilon}]=\mathrm{MeV}^{-1}$.

We change integration variables by rescaling $\phi$, s.t. the coefficient of the first term of $W$ becomes 1: define $\phi'_{j,\vec n}=\sqrt{\dfrac{a^3}{\varepsilon}}\,\phi_{j,\vec n}$. Then $\mathcal R_\phi$ depends only on the volume $V$ and not on the temperature $T$: now $\ln\mathcal Z=\ln\mathcal R_\phi+\cdots$, and **$\ln\mathcal R_\phi$ is independent of $T$**.

$$
\mathcal Z_0=\mathcal R_\phi\Big(\frac{a^3}{\varepsilon}\Big)^{-NM^3/2}\int\Big[\prod_{j=0}^{N}\prod_{\vec n}d\phi'_{j,\vec n}\Big]\delta^{(M^3)}(\phi'_{0,\vec n}-\phi'_{N,\vec n})\exp\Big\{-\frac12\sum_{l=1}^{N}\sum_{\vec n}W_{l,\vec n}\Big\},
$$

**The change of variables produces $(a^3/\varepsilon)^{-(N+1)M^3/2}$**; changing the argument of the $\delta$ function produces $(a^3/\varepsilon)^{M^3/2}$, **which gives a dimensionless $\delta$ function**.

$$
W_{l,\vec n}=(\phi'_{l,\vec n}-\phi'_{l-1,\vec n})^2+\sum_{i=x,y,z}\Big(\frac\varepsilon a\Big)^2(\phi'_{l,\vec n}-\phi'_{l,\vec n-\vec e_i})^2+\varepsilon^2m^2\phi'^2_{l,\vec n}.
$$

Hence

$$
\mathcal R_\pi=(2\pi\varepsilon a^3)^{NM^3/2},\qquad \mathcal R_\phi=\Big(\frac{a^3}{2\pi\varepsilon}\Big)^{NM^3/2}
$$

(here it is not $(a^3/\varepsilon)^{NM^3/2}$; instead a factor $(2\pi)^{-NM^3/2}$ is included, it's for convenience),

> **[Normalization coefficient]**
> 
> $$\mathcal R=\mathcal R_\pi\mathcal R_\phi=(a^3)^{NM^3}=\Big(\frac{L^3}{M^3}\Big)^{NM^3}=V^{NM^3}M^{-3NM^3},$$
>
> **It is determined to be temperature independent**; $M^{-3NM^3}$ is thermodynamically irrelevant: it only depends on how many pieces we cut space into, and can be neglected. $NM^3$ is the total grid point number. Defining $F=\lim_{N,M\to\infty}NM^3$, we can write $\mathcal R\propto V^F$.
>

We find that the imaginary-time path integral is hard to evaluate for the free field, but it is useful in the interacting case; the remaining free-field part can be computed either with the path integral or in the canonical quantization formalism.

## Integral over the $\pi$ Field

The $\pi$ field (canonically conjugated field) has no PBC constraint. Review of the $\pi$-field integral:

$$
\int\Big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\Big](\cdots)\qquad\text{runs from }j=1\text{ on}.
$$

We can insert the following identity:

$$
1=\int\Big[\prod_{\vec n}d\pi_{0,\vec n}\Big]\delta^{(M^3)}(\pi_{0,\vec n}-\pi_{N,\vec n}),
$$

**Originally there is no constraint on $\pi(\tau=0)$**; we choose the $\pi(\tau=0)$ field to be the same as the $\pi(\tau=\beta)$ field, so that the $\pi$ field also obeys a PBC. Hence

$$
\int\Big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\Big]
=(2\pi)^{M^3}\int\Big[\prod_{j=0}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\Big]\delta^{(M^3)}(\pi_{0,\vec n}-\pi_{N,\vec n})
\equiv\int_{\text{periodic}}\mathcal D[\pi(\vec x,\tau)],
$$

$(2\pi)^{M^3}$: thermodynamically irrelevant. We can now rewrite the imaginary-time path integral form of $\mathcal Z$:

> **[Imaginary-time path integral (both $\phi$ and $\pi$ are periodic fields)]**
> 
> $$\mathcal Z=\mathcal R\int_{\text{PBC}}\mathcal D[\phi(\vec x,\tau)]\int_{\text{PBC}}\mathcal D[\pi(\vec x,\tau)]\times \exp\Big\{\int_0^\beta d\tau\int_V d\vec x\,\big[i\pi\partial_\tau\phi-\mathcal H\big]\Big\}$$
>
> PBC: all periodic fields with $\phi(\vec x,\tau=0)=\phi(\vec x,\tau=\beta)$; all periodic fields with $\pi(\vec x,\tau=0)=\pi(\vec x,\tau=\beta)$.
>

**Why $\pi$-field with PBC?** As said before, $\int\big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\big](\cdots)$ starts from $j=1$. In the continuum limit, this means that $\pi(\vec x,\tau)$ is defined only for $\tau\in(0,\beta]$. Adding a $\pi(\vec x,\tau=0)$ here (and setting it equal to $\pi(\tau=\beta)$, which makes it a PBC) is just for notational convenience; adding any $\pi(\vec x,\tau=0)$ does not affect $\int\big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\big](\cdots)$, **it only affects the concrete result of further rewriting it as $\int\big[\prod_{j=0}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\big](\cdots)$.**

The effective definition of $\pi$ is only on

![Figure 2](/posts/finite-temperature-qft-note-2/fig_2.png)

Through the discrete discussion we have now pushed the measure into the divergent $\mathcal R$ ($\mathcal R\propto V^F$), and since this $\mathcal R$ is irrelevant to the thermodynamics, we will not consider it any further **(mathematically not rigorous)**.

## Back to non-interacting neutral scalar field

Hamiltonian density:

$$
\mathcal H=\mathcal H_0=\frac12\pi^2+\frac12(\nabla\phi)^2+\frac{m^2}{2}\phi^2 .
$$

Shift $\pi'=\pi-i\partial_\tau\phi$ and examine the exponent of the path integral:

$$
\begin{aligned}
i\pi\partial_\tau\phi-\mathcal H_0&=-\frac12\pi'^2+\frac12\big[(i\partial_\tau\phi)^2-(\nabla\phi)^2-m^2\phi^2\big]\\
&=-\frac12\pi'^2-\frac12\big[(\partial_\tau\phi)^2+(\nabla\phi)^2+m^2\phi^2\big],
\end{aligned}
$$

**$-\frac12\pi'^2$ only gives a thermodynamically irrelevant Gaussian integral**; $\frac12[(i\partial_\tau\phi)^2-(\nabla\phi)^2-m^2\phi^2]$ is the actual effective Lagrangian.

The Lagrangian can be written in Euclidean form:

$$
\mathcal L_M=\frac12\big[(\partial_t\phi)^2-(\nabla\phi)^2-m^2\phi^2\big]
\ \xrightarrow{\ \partial_t\to i\partial_\tau,\ \text{and take the negative}\ }\
\mathcal L_E=\frac12\big[(\partial_\tau\phi)^2+(\nabla\phi)^2+m^2\phi^2\big].
$$

> \(i\) Carry out a Wick rotation, denoting $\tau\equiv it$.  
> (ii) Introduce $\mathcal L_E=-\mathcal L_M(\tau\equiv it)=\frac m2\big(\frac{dx}{d\tau}\big)^2+V(x)$.  
> (iii) Restrict $\tau$ to the interval $(0,\beta\hbar)$.  
> (iv) Require periodicity of $x(\tau)$, i.e., $x(\beta\hbar)=x(0)$.

Hence

$$
\mathcal Z=\mathcal R\int_{\text{PBC}}\mathcal D\pi\,e^{-\frac12\int_X\pi^2}\int_{\text{PBC}}\mathcal D\phi\,e^{-\int_X\mathcal L_E},\qquad
\int_X\equiv\int_0^\beta d\tau\int_V d^3\vec x\ \ \text{(denotes the spacetime integral)}.
$$

Both parts are Gaussian integrals and can be computed.

## Computing $\mathcal Z$ for the Free Scalar Field

First Fourier transform the $\phi$ and $\pi$ fields:

$$
\begin{cases}
\phi(\vec x,\tau)=\sqrt{\dfrac\beta V}\displaystyle\sum_{n=-\infty}^{+\infty}\sum_{\vec k}e^{i\omega_n\tau+i\vec k\cdot\vec x}\,\tilde\phi(\omega_n,\vec k),\\[3mm]
\pi(\vec x,\tau)=\sqrt{\dfrac1{\beta V}}\displaystyle\sum_{n=-\infty}^{+\infty}\sum_{\vec k}e^{i\omega_n\tau+i\vec k\cdot\vec x}\,\tilde\pi(\omega_n,\vec k),
\end{cases}
\qquad \omega_n=\frac{2\pi n}{\beta}\ \ \text{(Boson Matsubara mode)}.
$$

$\sum_n$: the FT forced by the PBC on $[0,\beta]$; **$\sum_{\vec k}$: the FT over space; for a finite space it is $\sum_{\vec k}$, for an infinite one $\int d^3k$**. For fermions it becomes $(2n+1)\pi/\beta$, because of the antiperiodic a-PBC.

$\tilde\phi$ and $\tilde\pi$ are both dimensionless, because $\big[\sqrt{\beta/V}\big]=\mathrm{MeV}$ and $\big[\sqrt{1/(\beta V)}\big]=\mathrm{MeV}^2$ (on the lattice these are $\sqrt{N\varepsilon/(M^3a^3)}$ and $\sqrt{1/(N\varepsilon M^3a^3)}$, respectively). Switching to the Fourier-transformed variables then produces a $V^{-F}$ factor, which compensates the $\mathcal R$.

If the system is in a finite box, $V=L^3$, then $\vec k$ is discrete as well:

$$
\vec k=\frac{2\pi\vec n}{L},\quad \vec n=(n_x,n_y,n_z),\qquad \sum_{\vec k}\to V\int\frac{d^3\vec k}{(2\pi)^3}\ \ \text{(becomes an integral in the thermodynamic limit)}.
$$

**Notations.**

$$
K^\mu=(k_0,\vec k),\quad k_0=-i\omega_n;\qquad X^\mu=(x_0,\vec x),\quad x_0\equiv-i\tau;
$$

$$
\omega_n\tau+\vec k\cdot\vec x=-k_0x_0+\vec k\cdot\vec x=-K_\mu X^\mu\equiv-K\cdot X\qquad(\text{Minkowski inner product}).
$$

We further write the sums as:

$$
\sum_{n=-\infty}^{+\infty}\sum_{\vec k}\equiv\sum_K,\qquad \phi(\tau,\vec x)\equiv\phi(X),\qquad \tilde\phi(\omega_n,\vec k)\equiv\phi_K,\qquad \tilde\pi(\omega_n,\vec k)\equiv\pi_K .
$$

So in the notation above, the Fourier transform can be written as

$$
\phi(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}\phi_K,\qquad \pi(X)=\sqrt{\frac1{\beta V}}\sum_Ke^{-iK\cdot X}\pi_K .
$$

The corresponding **orthogonal relation** ($q_0=-i\omega_m$, $\vec q=2\pi\vec m/L$):

$$
\int_Xe^{-i(K+Q)\cdot X}=\int_0^\beta d\tau\,e^{i(\omega_n+\omega_m)\tau}\int_Vd^3\vec x\,e^{i(\vec k+\vec q)\cdot\vec x}
=\beta V\,\delta_{n,-m}\,\delta^{(3)}_{\vec n,-\vec m}=\beta V\,\delta^{(4)}_{K,-Q}.
$$

**Completeness relation.** Using the identity:

$$
\sum_{n=-\infty}^{+\infty}e^{i\omega_n\tau}=\beta\sum_{m=-\infty}^{+\infty}\delta(\tau-m\beta),\qquad
\sum_{\vec k}e^{i\vec k\cdot\vec x}\to V\int\frac{d^3\vec k}{(2\pi)^3}e^{i\vec k\cdot\vec x}=V\delta^{(3)}(\vec x),
$$

Combining the two equations, we obtain

$$
\sum_Ke^{-iK\cdot X}=\beta V\,\delta^{(3)}(\vec x)\sum_{m=-\infty}^{+\infty}\delta(\tau-m\beta).
$$

## Computing the Integral in the Exponent

$$
\mathcal Z=\mathcal R\int_{\text{PBC}}\mathcal D\pi\,e^{-\frac12\int_X\pi^2}\int_{\text{PBC}}\mathcal D\phi\,e^{-\int_X\mathcal L_E}.
$$

Fourier expand $\pi$:

$$
\begin{aligned}
-\frac12\int_X\pi^2(X)&=-\frac{1}{2\beta V}\sum_K\sum_Q\pi_K\pi_Q\int_Xe^{-i(K+Q)\cdot X}
=-\frac{1}{2\beta V}\sum_K\sum_Q\pi_K\pi_Q\,\beta V\,\delta^{(4)}_{K,-Q}\\
&=-\frac12\sum_K\pi_K\pi_{-K},
\end{aligned}
$$

This is the generalization of using Matsubara modes to compute the inner product in the single harmonic oscillator case.

Expand $-\int_X\mathcal L_E$ in the same way, where $\mathcal L_E=\frac12\big[(\partial_\tau\phi)^2+(\nabla\phi)^2+m^2\phi^2\big]$:

$$
\begin{aligned}
-\int_X\mathcal L_E&=-\frac{\beta}{2V}\sum_K\sum_Q(K\cdot Q+m^2)\phi_K\phi_Q\int_Xe^{-i(K+Q)\cdot X}\\
&=-\frac{\beta}{2V}\sum_K\sum_Q(K\cdot Q+m^2)\phi_K\phi_Q\,\beta V\,\delta^{(4)}_{K,-Q}\\
&=-\frac12\sum_K\beta^2(m^2-K^2)\phi_K\phi_{-K}=-\frac12\sum_K\beta^2\mathcal D_0^{-1}(K)|\phi_K|^2 .
\end{aligned}
$$

> **[Euclidean / thermal propagator $\mathcal D_0(K)$]**
> 
> $$\mathcal D_0^{-1}(K)\equiv m^2-K^2=m^2+\vec k^2+\omega_n^2=\omega_n^2+E_k^2$$
>
> In $K$ space it seems we can write it directly as the inverse of a scalar, whereas in $X$ space we cannot.
>

## Change of Integration Variables in $\mathcal Z$

Next use the fact that $\phi(X)$ and $\pi(X)$ are real:

$$
\phi_K^*=\phi_{-K},\quad \pi_K^*=\pi_{-K};
$$

$$
\mathrm{Re}\,\phi_{-K}=\mathrm{Re}\,\phi_K,\ \ \mathrm{Im}\,\phi_{-K}=-\mathrm{Im}\,\phi_K,\qquad
\mathrm{Re}\,\pi_{-K}=\mathrm{Re}\,\pi_K,\ \ \mathrm{Im}\,\pi_{-K}=-\mathrm{Im}\,\pi_K ,
$$

So only half of the Fourier modes are independent:

1.  $\tilde\phi(\omega_n,k_x,k_y,k_z)$ with $n\ge1$;

2.  $\tilde\phi(0,k_x,k_y,k_z)$ with $k_x>0$;

3.  $\tilde\phi(0,0,k_y,k_z)$ with $k_y>0$;

4.  $\tilde\phi(0,0,0,k_z)$ with $k_z>0$.

$\Rightarrow$ define these as $K>0$; then $K<0$ can be defined as well; $K>0$, $K=0$ and $K<0$ together cover the whole $K$ space.

As for the single harmonic oscillator, we now change integration variables:

$$
\mathcal R\,\mathcal D\pi\,\mathcal D\phi=\mathcal R\,\mathcal J\,d\pi_0\,d\phi_0\prod_{K>0}d(\mathrm{Re}\,\pi_K)\,d(\mathrm{Im}\,\pi_K)\,d(\mathrm{Re}\,\phi_K)\,d(\mathrm{Im}\,\phi_K),
$$

$$
\mathcal J=\Big(\sqrt{\frac1{\beta V}}\Big)^F\Big(\sqrt{\frac\beta V}\Big)^F\mathcal J'=\frac{1}{V^F}\mathcal J',\qquad\text{}\mathcal J'\text{: the dimensionless part of the Jacobian}.
$$

Hence $\mathcal R\mathcal J=C\mathcal J'$. Just as for the SHO, this very divergent value cannot be computed directly.

## Computing the $\pi$-Field Part of the Outer Big Integral

$$
\begin{aligned}
&\int d\pi_0\prod_{K>0}d\,\mathrm{Re}\,\pi_K\,d\,\mathrm{Im}\,\pi_K\,e^{-\frac12\sum_K|\pi_K|^2}\\
&=\int d\pi_0\,e^{-\pi_0^2/2}\int\prod_{K>0}d\,\mathrm{Re}\,\pi_K\,d\,\mathrm{Im}\,\pi_K\,e^{-\sum_{K>0}[(\mathrm{Re}\,\pi_K)^2+(\mathrm{Im}\,\pi_K)^2]}
=\sqrt{2\pi}\prod_{K>0}\pi\equiv Q ,
\end{aligned}
$$

$Q$ is very divergent.

## Computing the $\phi$-Field Part of the Outer Big Integral

Using the fact $\mathcal D_0^{-1}(-K)=\mathcal D_0^{-1}(K)$, we can (the $K>0$ part and the $K<0$ part cancel against the $\frac12$ coeff.)

$$
\begin{aligned}
&\int d\phi_0\prod_{K>0}d\,\mathrm{Re}\,\phi_K\,d\,\mathrm{Im}\,\phi_K\,e^{-\frac12\sum_K\beta^2\mathcal D_0^{-1}(K)|\phi_K|^2}\\
&=\int d\phi_0\,e^{-\frac12\beta^2m^2\phi_0^2}\prod_{K>0}\int d\,\mathrm{Re}\,\phi_K\,d\,\mathrm{Im}\,\phi_K\,
e^{-\beta^2\mathcal D_0^{-1}(K)[(\mathrm{Re}\,\phi_K)^2+(\mathrm{Im}\,\phi_K)^2]}\\
&=\frac{\sqrt{2\pi}}{\beta m}\prod_{K>0}\pi\big[\beta^2\mathcal D_0^{-1}(K)\big]^{-1}\qquad\text{(doing the Gaussian integral)}\\
&=Q\prod_{K}\big[\beta^2\mathcal D_0^{-1}(K)\big]^{-1/2}=Q\big[\det\nolimits_K(\beta^2\mathcal D_0^{-1})\big]^{-1/2}.
\end{aligned}
$$

Then, taking the logarithm (we drop terms like $\ln Q$, which are very divergent and thermodynamically irrelevant):

> **[Free scalar field]**
> 
> $$\ln\mathcal Z_0=-\frac12\ln\det\nolimits_K(\beta^2\mathcal D_0^{-1})=-\frac12\mathrm{Tr}_K\ln(\beta^2\mathcal D_0^{-1})=-\frac12\sum_K\ln\big[\beta^2\mathcal D_0^{-1}(K)\big]$$
>

## Computing the Matsubara Sum in $\sum_K$ (1)

$\sum_n$ denotes the sum over all $\omega_n$ $\to$ the Matsubara sum, which can be computed analytically. Since $\omega_n=2\pi n/\beta$,

$$
\frac12\sum_n\ln\big[\beta^2\mathcal D_0^{-1}(K)\big]=\frac12\sum_n\ln\big[\beta^2(\omega_n^2+E_k^2)\big]=\frac12\sum_n\ln\big[(2\pi n)^2+\beta^2E_k^2\big],
$$

$$
\ln\big[(2\pi n)^2+\beta^2E_k^2\big]=2\int_1^{\beta E_k}dx\,\frac{x}{(2\pi n)^2+x^2}+\ln\big[(2\pi n)^2+1\big].
$$

$\sum_n\ln[(2\pi n)^2+1]$ contributes a thermodynamically irrelevant divergent value to $\ln\mathcal Z_0$, so **we focus only on the 1st term in our analytic evaluation of the Matsubara sum**:

$$
\int_1^{\beta E_k}dx\,x\sum_{n=-\infty}^{+\infty}\frac{1}{(2\pi n)^2+x^2}.
$$

Hence (the $n=0$ term and the $\pm n$ terms)

$$
\begin{aligned}
\sum_{n=-\infty}^{+\infty}\frac{1}{(2\pi n)^2+x^2}&=\frac1{x^2}+2\sum_{n=1}^{\infty}\frac{1}{(2\pi n)^2+x^2}
=\frac1{x^2}+\frac{1}{2\pi^2}\sum_{n=1}^{\infty}\frac{1}{n^2+(x/2\pi)^2}\\
&=\frac1{x^2}+\frac{1}{2\pi^2}\Big[\frac{\pi^2}{x}\coth\Big(\frac x2\Big)-\frac{2\pi^2}{x^2}\Big]
=\frac1x\Big(\frac12+\frac{1}{e^x-1}\Big),
\end{aligned}
$$

using the identity $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n^2+x^2}=\frac{\pi}{2x}\coth(\pi x)-\frac{1}{2x^2}$.

## Computing the Matsubara Sum in $\sum_K$ (2): Using the Residue Theorem

$$
\sum_{n=-\infty}^{+\infty}\frac{1}{(2\pi n)^2+x^2}=\frac{1}{\beta^2}\sum_{n=-\infty}^{+\infty}\frac{1}{(xT)^2-k_0^2}\equiv T\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n)\qquad(k_0=-i\omega_n),
$$

$f(k_0)=\dfrac{T}{(xT)^2-k_0^2}$ is a function defined on the complex $k_0$ plane. One can show that:

$$
\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n)=\frac{1}{2\pi i}\oint_Cdk_0\,f(k_0)\,\frac{1}{2T}\coth\frac{k_0}{2T},
$$

The contour $C$ is shown in the figure below:

![Figure 3](/posts/finite-temperature-qft-note-2/fig_3.png)

*Proof.* $\coth\dfrac{k_0}{2T}=\dfrac{e^{k_0/T}+1}{e^{k_0/T}-1}$, so all $k_0=-i\omega_n=-i(2n\pi T)$ are poles, **while $f(k_0)$ is analytic in the neighborhood of each of these poles**. By the residue theorem:

$$
\begin{aligned}
\frac{1}{2\pi i}\oint_Cdk_0\,f(k_0)\frac1{2T}\coth\frac{k_0}{2T}
&=\sum_{\text{poles }k_0}\mathrm{Res}\Big\{f(k_0)\frac1{2T}\coth\frac{k_0}{2T}\Big\}
=\sum_{\text{poles }k_0}\frac{f(k_0)}{\frac{d}{dk}\Big[\big(\frac1{2T}\coth\frac{k}{2T}\big)^{-1}\Big]\Big|_{k_0}}\\
&=\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n)\,\frac{1}{2T}\,\frac{e^{-i\omega_n/T}+1}{\frac1Te^{-i\omega_n/T}}
=\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n).
\end{aligned}
$$

$\square$

What we want is $\sum_nf(k_0=-i\omega_n)$, so we need the contour integral. Since $f(k_0)\frac1{2T}\coth\frac{k_0}{2T}$ is analytic everywhere except at the poles above, we can deform the contour $C$ as:

![Figure 4](/posts/finite-temperature-qft-note-2/fig_4.png)

**This does not change the poles enclosed by $C$, so the value of the contour integral is unchanged.**

Right side $\uparrow$:

$$
\frac12\coth\frac{k_0}{2T}=\frac12\,\frac{e^{k_0/T}+1}{e^{k_0/T}-1}=\frac12+\frac{1}{e^{k_0/T}-1}\qquad\text{(since $\mathrm{Re}(k_0)>0$, the denominator is $>0$)};
$$

Left side $\downarrow$: similarly,

$$
\frac12\coth\frac{k_0}{2T}=-\frac12+\frac{1}{1-e^{-k_0/T}} .
$$

Then (**using the identities above**)

$$
\begin{aligned}
\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n)
&=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}dk_0\,f(k_0)\frac{1}{2T}\coth\frac{k_0}{2T}
+\frac{1}{2\pi i}\int_{i\infty-\delta}^{-i\infty-\delta}dk_0\,f(k_0)\frac{1}{2T}\coth\frac{k_0}{2T}\\
&=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}dk_0\,f(k_0)\frac1T\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)\\
&\quad+\frac{1}{2\pi i}\int_{i\infty-\delta}^{-i\infty-\delta}dk_0\,f(k_0)\frac1T\Big(-\frac12+\frac{1}{1-e^{-k_0/T}}\Big).
\end{aligned}
$$

Change variables $k_0\to-k_0$ in the 2nd term only:

$$
\begin{aligned}
&=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}dk_0\,f(k_0)\frac1T\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)
+\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}dk_0\,f(-k_0)\frac1T\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)\\
&=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}dk_0\,\big[f(k_0)+f(-k_0)\big]\frac1T\Big[\frac12+\frac{1}{e^{k_0/T}-1}\Big]
\qquad\text{(using }f(-k_0)=f(k_0)\text{)}.
\end{aligned}
$$

$f(k_0)$ has poles at $k_0^\pm=\pm xT$; turn $\int_{-i\infty+\delta}^{i\infty+\delta}dk_0$ into a contour integral on the right:

![Figure 5](/posts/finite-temperature-qft-note-2/fig_5.png)

Then

$$
\begin{aligned}
\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n)&=\frac1T\,\frac{1}{2\pi i}\oint_Cdk_0\,2f(k_0)\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)\\
&=-\frac1T\,\mathrm{Res}\Big\{2f(k_0)\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)\Big\}\Big|_{k_0=+xT}\\
&=-\frac1T\lim_{k_0\to+xT}(k_0-xT)\,2f(k_0)\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)=\frac{1}{xT}\Big(\frac12+\frac{1}{e^x-1}\Big),
\end{aligned}
$$

**This follows from the new poles & the residue theorem; the "$-$" comes from the orientation of the contour.**

## Finishing the Remaining Matsubara Sum and $\sum_K=\sum_n\sum_{\vec k}$

Putting the above together, we have obtained the Matsubara sum in $\ln\mathcal Z_0=-\frac12\sum_K\ln[\beta^2\mathcal D_0^{-1}(K)]$, i.e. the part that sums over the Matsubara freq. $\omega_n$:

$$
\frac12\sum_n\ln\big[\beta^2\mathcal D_0^{-1}(K)\big]=\int_1^{\beta E_k}dx\Big(\frac12+\frac{1}{e^x-1}\Big)+\frac12\sum_n\ln\big((2\pi n)^2+1\big),
$$

The latter term: a thermodynamically irrelevant divergent part.

$$
\int_1^{\beta E_k}dx\Big(\frac12+\frac{1}{e^x-1}\Big)=\Big[\frac x2+\ln(1-e^{-x})\Big]_1^{\beta E_k}
=\frac{\beta E_k}{2}+\ln(1-e^{-\beta E_k})-\Big(\frac12+\ln(1-e^{-1})\Big).
$$

Now add the $\sum_{\vec k}$ part to complete $\sum_K$:

$$
\begin{aligned}
\ln\mathcal Z_0&=-\frac12\sum_K\ln\big[\beta^2\mathcal D_0^{-1}(K)\big]\\
&=-\sum_{\vec k}\Big[\frac{\beta E_k}{2}+\ln(1-e^{-\beta E_k})\Big]
\underbrace{-\frac12\sum_{\vec k}\sum_n\ln\big[(2\pi n)^2+1\big]+\sum_{\vec k}\Big[\frac12+\ln(1-e^{-1})\Big]}_{\text{very divergent, thermodynamically irrelevant terms}}.
\end{aligned}
$$

## Comparison with the Canonical Quantization Result

Recall: we have already computed $\mathcal Z_0$ once in the canonical operator formalism (each $\vec k$ corresponds to one harmonic oscillator mode), obtaining

$$
\mathcal Z_0=\prod_{\vec k}\sum_{n_{\vec k}=0}^{\infty}\langle n_{\vec k}|e^{-\beta\hat H_{\vec k}}|n_{\vec k}\rangle=\prod_{\vec k}\frac{e^{-\beta E_k/2}}{1-e^{-\beta E_k}},
$$

which leads to

$$
\ln\mathcal Z_0=-\sum_{\vec k}\Big[\frac{\beta E_k}{2}+\ln\big(1-e^{-\beta E_k}\big)\Big].
$$

while the $\ln\mathcal Z_0$ obtained from the imaginary-time path integral is

$$
\ln\mathcal Z_0=-\sum_{\vec k}\Big[\frac{\beta E_k}{2}+\ln(1-e^{-\beta E_k})\Big]+(\text{very divergent, thermodynamically irrelevant terms}),
$$

They indeed agree! However, the divergent terms still contribute to the grand potential $\Omega=-T\ln\mathcal Z_0$.

## Divergent Terms

Define

$$
\mathcal A=-\frac12\sum_{\vec k}\sum_n\ln\big[(2\pi n)^2+1\big],\qquad \mathcal B=\sum_{\vec k}\Big[\frac12+\ln(1-e^{-1})\Big],
$$

Then the partition function without dropping any divergent term is

$$
\mathcal Z_0=\underbrace{\mathcal R\mathcal JQ^2e^{\mathcal A+\mathcal B}}_{\text{pre-factor}}\prod_{\vec k}\exp\Big\{-\Big[\frac{\beta E_k}{2}+\ln(1-e^{-\beta E_k})\Big]\Big\}.
$$

**Below we prove that this term equals 1** (we call it the pre-factor).

Start from a single harmonic oscillator:

$$
\begin{aligned}
\mathcal Z_{\mathrm{HO}}&=\frac{1}{\beta\omega}\prod_{n=1}^{\infty}\frac{\omega_n^2}{\omega_n^2+\omega^2}
=\frac1\beta\prod_{n=-\infty}^{+\infty}(\omega_n^2+\omega^2)^{-1/2}\prod_{n'=-\infty}^{+\infty}(\omega_{n'}^2)^{1/2}
\qquad\text{($n'$ does not include $n'=0$)}\\
&=\exp\Big\{-\Big[\frac{\beta\omega}{2}+\ln(1-e^{-\beta\omega})\Big]\Big\}.
\end{aligned}
$$

Generalize to the free scalar field: $\omega\leftrightarrow E_{\vec k}=\sqrt{\vec k^2+m^2}$, and each $\vec k$ is one mode:

$$
\mathcal Z_0=\prod_{\vec k}\Big[\frac1\beta\prod_{n=-\infty}^{+\infty}(\omega_n^2+E_{\vec k}^2)^{-1/2}\prod_{n'=-\infty}^{+\infty}(\omega_{n'}^2)^{1/2}\Big]
=\prod_{\vec k}\exp\Big\{-\Big[\frac{\beta E_{\vec k}}{2}+\ln(1-e^{-\beta E_{\vec k}})\Big]\Big\}.
$$

Comparing with the earlier expression, the pre-factor $=1$.

## Pressure & Vacuum Energy of the Free Scalar Field

In the thermodynamic limit, $\sum_{\vec k}$ becomes the integral $V\int\frac{d^3k}{(2\pi)^3}$.

> **[Grand potential and pressure of the free scalar field]**
> 
> $$\text{Grand potential}\quad \Omega_0=-T\ln\mathcal Z_0=V\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{E_{\vec k}}{2}+T\ln\big(1-e^{-E_{\vec k}/T}\big)\Big],$$
> 
> $$\text{From }\Omega_0=-pV,\quad \text{pressure}\quad p=-\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{E_{\vec k}}{2}+T\ln\big(1-e^{-E_{\vec k}/T}\big)\Big].$$
>

The $E_{\vec k}/2$ term: this term is independent of $T$ and divergent, giving a $-\infty$ contribution $\to$ it corresponds to the vacuum energy. **$T\ln(1-e^{-E_{\vec k}/T})$: the $T$-dependent part of the pressure.**

## Remarks

**$\blacktriangle$ The **Seeming** Difficulty of Path Integral Formalism.** For computing the partition function $\mathcal Z_0$ of the non-interacting free scalar field, the path integral formalism is hard and runs into lots of divergences; **canonical operator formalism simple!**

But once interactions are added, $S=S_{\text{non-interacting}}+S_{\text{interaction}}=S_0+S_I$, we can use perturbation theory (treat the interaction action as a perturbation acting on the phase of the path-integral amplitude):

$$
\mathcal Z=\sum_{n=0}^{\infty}\frac1{n!}\int\mathcal D\phi\,\big(S_I[\phi]\big)^ne^{S_0[\phi]}
=\mathcal Z_0\sum_{n=0}^{\infty}\frac1{n!}\,\frac{\int\mathcal D\phi\,(S_I[\phi])^ne^{S_0[\phi]}}{\int\mathcal D\phi\,e^{S_0[\phi]}} .
$$

So $\mathcal Z_0$ is only the 0-th order approximation, and any method of computing it is fine; the higher order perturbation terms we care about are still obtained with the path integral, and we no longer encounter the computation of $\mathcal Z_0$.

**$\blacktriangle$ The **seemingly** irrelevant part of $\pi$-field path integral.** Since the path integral over the $\pi(X)$ field only contributes a constant, we can split $\mathcal Z_0$ into 2 parts:

$$
\mathcal Z_0=\mathcal Z_\pi\mathcal Z_\phi,\qquad \mathcal Z_\phi=\int_{\text{PBC}}\mathcal D\phi\,\exp\Big(-\int_X\mathcal L_E[\phi]\Big),
$$

From then on we can focus only on the $\phi$-field part, since only this part is thermodynamically relevant. If the system has a conserved charge and $N$ depends on $\pi$, then there is a chemical potential $\mu$, which modifies this expression.

## References

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
