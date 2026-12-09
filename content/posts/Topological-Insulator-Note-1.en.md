---
title: "😏Topological Insulator Note (1) | From the Dirac Equation to Edge States"
date: 2022-02-18T22:06:02+08:00
draft: false
math: true
tags: ["Topological Insulator", "Topology", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Come on, [@OkongOyangO](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7), how many, how many, how many times have you studied topological insulators by now? Same old wine, same old bottle!

<!--more-->

Others could fairly say: I work in a different field, I don't need to know any of this.

What kind of knowledge is this? You want [@OkongOyangO](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7) to learn it? What level is [@OkongOyangO](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7) at right now? With this tiny stock of solid-state physics and topology, can it learn this? It can't. It doesn't have the ability, you know?

Keep going like this and it won't get it; fail to get it, drop out; drop out, game over; game over, remake.

Voice-over: But then again, [@OkongOyangO](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7) is currently the one with the most potential to learn topological insulators...

Oh, thank heavens! I've said it already: for a topic like this the foundations were never laid properly. Can you guarantee me that at crucial moments like reading papers or job interviews [@OkongOyangO](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7) will actually deliver? Be practical!

My advice to [@OkongOyangO](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7): first get your basics straight, get the very idea of a topological insulator clear. You were doing just fine deriving the formulas along with the book. Tell me, why are you skipping steps?

In the end you still can't get it after reading it again and again, and then you blame the textbook. How do you explain that, then?

Have you no shame at all!

![](/posts/topological-insulator-note-1/intro_2.jpg)

---

Enough clowning around; on to the main text.

**Handwritten original (PDF):** [topoins_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topoins_01/topoins_01_handwritten.pdf)

**LaTeX typeset version (PDF):** [topoins_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topoins_01/topoins_01_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/469284696>

---

## 2 Starting from the Dirac Equation

## 2.1 Dirac Equation

$$
H=c\,\vec p\cdot\vec\alpha+mc^2\beta ,\qquad \alpha_i^2=\beta^2=1,\qquad \{\alpha_i,\alpha_j\}=0\quad(i\neq j;\ i=0\Leftrightarrow\alpha_0=\beta).
$$

$\Rightarrow$ Clifford algebra $\Rightarrow$ matrix form.

1.  1D / 2D: Pauli matrices ($D$ does not include the time dimension).

$$
\{\sigma_i,\sigma_j\}=2\delta_{ij},\qquad
         \sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad
         \sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad
         \sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.
$$

So for 1D and 2D it suffices to pick 2 / 3 of them (all are $2\times2$ matrices):

- e.g. 1D: $\alpha_x=\sigma_x$, $\beta=\sigma_z$;

    - e.g. 2D: $\alpha_x=\sigma_x$, $\alpha_y=\sigma_y$, $\beta=\sigma_z$.

2.  3D: needs at least a $4\times4$ matrix representation:

$$
\alpha_i=\begin{pmatrix}0&\sigma_i\\ \sigma_i&0\end{pmatrix}=\sigma_x\otimes\sigma_i,\qquad
         \beta=\begin{pmatrix}\sigma_0&0\\0&-\sigma_0\end{pmatrix}=\sigma_z\otimes\sigma_0 .
$$

$H_{\text{Dirac}}$ has eigenenergies $E_\pm=\pm\sqrt{m^2c^4+p^2c^2}$. Negative-energy part $\Rightarrow$ anti-particle.

$H_{\text{Dirac}}$ describes a (non-interacting) many-body state with the negative-energy states filled:

- particle $\Rightarrow$ one positive-energy state is occupied;

- hole $\Rightarrow$ one negative-energy state is unoccupied.

**For $m\to-m$, let $\beta\to-\beta$; then the equation is unchanged, and $\alpha_i,\beta$ satisfy all the anticommutation relations** $\Rightarrow$ particles with $\pm$ masses have no topological distinction.

## 2.2 Solutions of Bound States

When $m$ varies in space (changes sign), a bound state may form **$\Rightarrow$ this is the link between the Dirac Eqn. and TIs.**

**Example 1** A 1D example: in $v\vec p\cdot\vec\alpha$ take $p_x=-i\hbar\partial_x$, $\alpha_x=\sigma_x$:

$$
h(x)=-iv\hbar\partial_x\sigma_x+m(x)v^2\sigma_z,\qquad
   m(x)=\begin{cases}-m_1, & x<0\\ +m_2, & x\ge0\end{cases}\qquad(m_{1,2}>0).
$$

Writing out the matrix, the eigenvalue equation is

$$
\begin{pmatrix} m(x)v^2 & -iv\hbar\partial_x\\ -iv\hbar\partial_x & -m(x)v^2\end{pmatrix}
   \begin{pmatrix}\varphi_1(x)\\ \varphi_2(x)\end{pmatrix}=E\begin{pmatrix}\varphi_1(x)\\ \varphi_2(x)\end{pmatrix}.
$$

**Plug in the trial solution** $\begin{pmatrix}\varphi_1\\ \varphi_2\end{pmatrix}=\begin{pmatrix}\varphi_1^+\\ \varphi_2^+\end{pmatrix}e^{-\lambda_+x}$ ($x>0$); then

$$
\det\begin{pmatrix} m_2v^2-E & iv\hbar\lambda_+\\ iv\hbar\lambda_+ & -E-m_2v^2\end{pmatrix}=0
   \quad\Rightarrow\quad \lambda_+=\pm\sqrt{m_2^2v^4-E^2}\,/\,v\hbar .
$$

1.  For $m_2^2v^4< E^2$, $\lambda_+$ is pure imaginary $\Rightarrow$ extended state (bulk state); not of interest here.

2.  For $m_2^2v^4>E^2$, this is a bound state: $\displaystyle \varphi_1^+=-\frac{iv\hbar\lambda_+}{m_2v^2-E}\,\varphi_2^+$.

Similarly, for $x<0$ there is the trial solution $\vec\varphi(x)=\vec\varphi^-e^{+\lambda_-x}$, giving

$$
\lambda_-=\sqrt{m_1^2v^4-E^2}\,/\,v\hbar,\qquad \varphi_1^-=-\frac{iv\hbar\lambda_-}{m_1v^2+E}\,\varphi_2^- .
$$

Continuity of the wave function at $x=0$ $\Rightarrow$ $\vec\varphi^+=\vec\varphi^-$, hence

$$
\frac{-\sqrt{m_2^2v^4-E^2}}{m_2v^2-E}=-\frac{\sqrt{m_1^2v^4-E^2}}{m_1v^2+E}.
$$

This gives the $E=0$ solution

$$
\Psi(x)=\sqrt{\frac{v}{\hbar}\frac{m_1m_2}{m_1+m_2}}\begin{pmatrix}1\\ i\end{pmatrix}e^{-|m(x)vx|/\hbar}.
$$

> **[Zero-energy boundary state]**
>
> If we regard the vacuum as $m\to+\infty$ (the wave function decays rapidly in vacuum), then a material with $m<0$ and OBC has a zero-energy boundary state.

## 2.3 Robustness of zero mode

$$
H\varphi=E\varphi\overset{E=0}{=}0
   \ \Rightarrow\ \big(-iv\hbar\partial_x\sigma_x+m(x)v^2\sigma_z\big)\varphi(x)=0
   \ \overset{\ \sigma_x\times\ }{\Longrightarrow}\ \partial_x\varphi(x)=-\frac{m(x)v}{\hbar}\sigma_y\varphi(x).
$$

Take the eigenstates of $\sigma_y$: $\sigma_y\varphi_\eta(x)=\eta\,\varphi_\eta(x)$, $\varphi_\pm=\frac1{\sqrt2}\begin{pmatrix}1\\ \pm i\end{pmatrix}\varphi(x)$.

$$
\Rightarrow\ \partial_x\varphi(x)=-\eta\frac{m(x)v}{\hbar}\varphi(x),\qquad
   \varphi_\eta(x)\propto\frac1{\sqrt2}\begin{pmatrix}1\\ \eta i\end{pmatrix}\exp\Big[-\int^x\eta\frac{m(x')v}{\hbar}\,dx'\Big].
$$

$x\to\pm\infty$: $\varphi(x)\propto\exp\big(-|m(\pm\infty)vx|/\hbar\big)$. For any profile $m(x)$ a zero mode always exists $\Rightarrow$ Robustness.

## 2.4 2D case

$p_y=\hbar k_y$ is a good quantum number. There are now 2 solutions

$$
\begin{aligned}
\Psi_+(x,k_y)&=\sqrt{\frac{v}{\hbar}\frac{m_1m_2}{m_1+m_2}}\begin{pmatrix}1\\0\\0\\i\end{pmatrix}e^{-|m(x)vx|/\hbar+ik_yy},\\
\Psi_-(x,k_y)&=\sqrt{\frac{v}{\hbar}\frac{m_1m_2}{m_1+m_2}}\begin{pmatrix}0\\1\\i\\0\end{pmatrix}e^{-|m(x)vx|/\hbar+ik_yy},
\end{aligned}
\qquad\text{with energies}\quad
\begin{cases}\epsilon_+=\hbar vk_y\\ \epsilon_-=-\hbar vk_y\end{cases}
$$

The two spinors are orthogonal in the spin / particle-antiparticle degrees of freedom. Taking $\vec\Sigma=\begin{pmatrix}\vec\sigma&\\&\vec\sigma\end{pmatrix}$, $\langle\Psi|\vec\Sigma|\Psi\rangle$ gives the spin direction: $\langle\vec\Sigma\rangle_\pm=\pm\hat z$.

**Check**: split $H$ into 2 parts, $m(x)v^2\beta+vp_x\alpha_x$ and $vp_y\alpha_y$; then

$$
\big(m(x)v^2\beta+vp_x\alpha_x\big)\Psi_\pm=0,\qquad (vp_y\alpha_y)\Psi_\pm=\pm vp_y\Psi_\pm .
$$

The corresponding group velocities are $v_\pm=\dfrac{\partial\epsilon_\pm}{\hbar\,\partial k}=\pm v$. There is a helical state here: since the system has TRS, the group velocity is locked to the spin (2D QSHE).

![Figure 1](/posts/topological-insulator-note-1/fig_1.png)

Going further, the Dirac Eqn. with $p_z=0$ reduces to 2 indep. equations for the two spins:

$$
h(x)=vp_x\sigma_x\pm vp_y\sigma_y+m(x)v^2\sigma_z ,
$$

where $\pm vp_y\sigma_y$ correspond to different velocities.

## 2.5 Why not Dirac Equation?

The purely linear, vacuum-like Dirac Eqn. $\Rightarrow$ explains the boundary states; but because of the symmetry of the Dirac Eqn. (TRS) $\Rightarrow$ there is no topological distinction between $m>0$ and $m<0$. All in all, the linear Dirac Eqn. is not suitable for describing...

## 2.6 Quadratic Correction to the Dirac Equation

$$
H=v\vec p\cdot\vec\alpha+(mv^2-B\vec p^{\,2})\beta .
$$

The quadratic term breaks the symmetry between $m$ and $-m$, which makes it topologically different from the linear Dirac Eqn.

![Figure 2](/posts/topological-insulator-note-1/fig_2.png)

## 2.7 Bound States of Modified Dirac Equation

**1D case.** **$\alpha_x=\sigma_x$, $\beta=\sigma_z$ is enough**:

$$
h(x)=vp_x\sigma_x+(mv^2-Bp_x^2)\sigma_z .
$$

Consider OBC on $x\ge0$ and look for a zero mode:

$$
\sigma_x\times\big(h(x)\varphi(x)=0\big)\ \Rightarrow\
   \partial_x\varphi(x)=-\frac1{v\hbar}\big(mv^2+B\hbar^2\partial_x^2\big)\sigma_y\varphi(x).
$$

Let $\varphi(x)=\chi_\eta\phi(x)$ ($\chi_\eta$ an eigenstate of $\sigma_y$):

$$
\partial_x\phi(x)=-\frac{\eta}{v\hbar}\big(mv^2+B\hbar^2\partial_x^2\big)\phi(x).
$$

Let $\phi(x)\propto e^{-\lambda x}$; then

$$
B\hbar^2\lambda^2-\eta v\hbar\lambda+mv^2=0\quad\Rightarrow\quad
   \lambda_++\lambda_-=\frac{\eta v}{\hbar B},\qquad \lambda_+\lambda_-=\frac{mv^2}{B\hbar^2}.
$$

Combine them to satisfy the boundary conditions. OBC requires $\phi(x=0)=\phi(x=+\infty)=0$:

$$
\varphi_\eta(x)=\frac{C}{\sqrt2}\begin{pmatrix}\mathrm{sgn}(B)\\ i\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big),\qquad
   \xi_\pm^{-1}=\frac{v}{2|B|\hbar}\big(1\pm\sqrt{1-4mB}\big).
$$

> **[Existence condition]**
>
> This solution exists only for $mB>0$! The same holds in the 2D and 3D cases.

The distribution is shown in the figure:

![Figure 3](/posts/topological-insulator-note-1/fig_3.png)

The equivalent 4-component form (used in higher-dimensional systems) is

$$
\Psi_1=\frac{C}{\sqrt2}\begin{pmatrix}\mathrm{sgn}(B)\\0\\0\\i\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big),\qquad
   \Psi_2=\frac{C}{\sqrt2}\begin{pmatrix}0\\ \mathrm{sgn}(B)\\ i\\0\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big).
$$

**2D case: Helical state.** Decompose into 2 branches

$$
h_\pm=vp_x\sigma_x\pm vp_y\sigma_y+(mv^2-Bp^2)\sigma_z .
$$

Each $h_\pm$ alone is not TRS, but the original 4-component $H$ is TRS. **Treat the $y$ part as a perturbation, with $\{\Psi_1,\Psi_2\}$ as the basis**:

$$
\Delta H_{2D}=vp_y\alpha_y-Bp_y^2\beta,\qquad
   H_{\text{eff}}=\big(\langle\Psi_1|,\langle\Psi_2|\big)\,\Delta H_{2D}\begin{pmatrix}|\Psi_1\rangle\\ |\Psi_2\rangle\end{pmatrix}
   =vp_y\,\mathrm{sgn}(B)\,\sigma_z .
$$

The $\mathrm{sgn}(B)$ shows that for $B=0$ the helical state disappears. $\epsilon_{p_y,\pm}=\pm vp_y$ $\to$ 2 group velocities, $+v\hat y$ and $-v\hat y$ $\Rightarrow$ helical states.

Exact solution of edge states:

$$
\epsilon_{p_y,\pm}=\pm vp_y\,\mathrm{sgn}(B),\qquad
   \xi_\pm^{-1}=\frac{v}{2|B|\hbar}\Big(1\pm\sqrt{1-4mB+4B^2p_y^2/v^2}\Big),
$$

$$
\begin{gathered}\Psi_1=\frac{C}{\sqrt2}\begin{pmatrix}\mathrm{sgn}(B)\\0\\0\\i\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big)e^{+ip_yy/\hbar},\\
   \Psi_2=\frac{C}{\sqrt2}\begin{pmatrix}0\\ \mathrm{sgn}(B)\\ i\\0\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big)e^{+ip_yy/\hbar}.\end{gathered}
$$

**Chern number.** For 2D systems, the Chern number / TKNN integer can be used to distinguish topologically trivial / nontrivial states. 2-band $H(p)=\vec d(p)\cdot\vec\sigma$ $\Rightarrow$

$$
n_c=-\frac1{4\pi}\int_{\text{BZ}}d^2p\,\frac{\vec d\cdot(\partial_{p_x}\vec d\times\partial_{p_y}\vec d)}{d^3}.
$$

lattice $\Rightarrow\int_{\text{BZ}}\Rightarrow n_c$ is an integer; continuum $\Rightarrow\int_{\mathbb R^2}\Rightarrow$ fractional.

continuum: $h_\pm=vp_x\sigma_x\pm vp_y\sigma_y+(mv^2-Bp^2)\sigma_z$ $\Rightarrow$

$$
n_\pm=\pm\big(\mathrm{sgn}(m)+\mathrm{sgn}(B)\big)/2 .
$$

**Different spins have different Chern \#**, and the opposite $\sigma_\pm$ cancel the Hall current. **The corresponding Hall conductance** is $\sigma_\pm=n_\pm e^2/h$:

> **[QSHE criterion]**
>
> $mB>0$; $\Rightarrow n_\pm=\pm1$; $\Rightarrow$ topologically nontrivial (QSHE).
>
> $mB<0$; $\Rightarrow n_\pm=0$; $\Rightarrow$ topologically trivial (trivial).

**3D case: Surface state.** Now $p_y,p_z$ are good quantum numbers; we again use the perturbation method:

$$
\Delta H_{3D}=vp_y\alpha_y+vp_z\alpha_z-B(p_y^2+p_z^2)\beta .
$$

Using

$$
\begin{gathered}\Psi_1=\frac{C}{\sqrt2}\begin{pmatrix}\mathrm{sgn}(B)\\0\\0\\i\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big)e^{i(p_yy+p_zz)/\hbar},\\
   \Psi_2=\frac{C}{\sqrt2}\begin{pmatrix}0\\ \mathrm{sgn}(B)\\ i\\0\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big)e^{i(p_yy+p_zz)/\hbar},\end{gathered}
$$

we get

$$
H_{\text{eff}}=\big(\langle\Psi_1|\ \langle\Psi_2|\big)\,\Delta H_{3D}\begin{pmatrix}|\Psi_1\rangle\\ |\Psi_2\rangle\end{pmatrix}=v\,\mathrm{sgn}(B)\,(\vec p\times\vec\sigma)_x \quad\text{({not pretty})}.
$$

Perform the unitary transformation $\begin{pmatrix}\bar\Psi_1\\ \bar\Psi_2\end{pmatrix}=\frac1{\sqrt2}\begin{pmatrix}1&-i\\-i&1\end{pmatrix}\begin{pmatrix}\Psi_1\\ \Psi_2\end{pmatrix}$:

$$
H_{\text{eff}}=v\,\mathrm{sgn}(B)\,(p_y\sigma_y+p_z\sigma_z).
$$

**This gives the dispersion relation** $\epsilon_{p,\pm}=\pm vp$, $p=\sqrt{p_y^2+p_z^2}$ (**conical dispersion**): single Dirac cone for the surface state.

![Figure 4](/posts/topological-insulator-note-1/fig_4.png)

Here $\sigma_i$ is not the real spin. In some systems $|\Psi_1\rangle$, $|\Psi_2\rangle$ are almost polarized along $z$, and then $\sigma_i$ can be regarded as the real spin.

**Exact solution**:

$$
\Psi_\pm=C\,\Psi_\pm^0\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big)\exp\big[+i(p_yy+p_zz)/\hbar\big],\qquad \tan\theta=p_y/p_z,
$$

$$
\Psi_+^0=\begin{pmatrix}\cos\frac\theta2\,\mathrm{sgn}(B)\\ -i\sin\frac\theta2\,\mathrm{sgn}(B)\\ \sin\frac\theta2\\ i\cos\frac\theta2\end{pmatrix},\qquad
   \Psi_-^0=\begin{pmatrix}\sin\frac\theta2\,\mathrm{sgn}(B)\\ i\cos\frac\theta2\,\mathrm{sgn}(B)\\ -\cos\frac\theta2\\ i\sin\frac\theta2\end{pmatrix},
$$

$$
\xi_\pm^{-1}=\frac{v}{2|B|\hbar}\Big(1\pm\sqrt{1-4mB+4B^2p^2/v^2}\Big).
$$

Here $\xi$ depends on $p$.

> **[Summary]**
>
> All the boundary states above exist only for $mB>0$ (i.e. topologically nontrivial). This gives a $\mathbb Z_2$ index that describes a large class of TIs.

The modified Dirac Eqn. above does not come out of thin air: it can be obtained from the bands near the $\Gamma$ point by a $k\cdot p$ expansion.

## 3 Minimal Lattice Model for Topological Insulator

## 3.1 Tight-Binding Model

$$
H=\sum_{i,\sigma=\uparrow\downarrow}\epsilon_0\,c_{i,\sigma}^\dagger c_{i,\sigma}+\sum_{\langle i,j\rangle,\sigma=\uparrow\downarrow}t_{ij}\,c_{i,\sigma}^\dagger c_{j,\sigma}.
$$

Introduce PBC $c_{i,\sigma}=c_{i+N,\sigma}$, set $t_{ij}=t$, and Fourier transform:

$$
c_{i,\sigma}=\frac1{\sqrt N}\sum_{k_n}e^{ik_nR_i}c_{k_n,\sigma},\qquad
   c_{i,\sigma}^\dagger=\frac1{\sqrt N}\sum_{k_n}e^{-ik_nR_i}c_{k_n,\sigma}^\dagger,\qquad
   k_n=\frac{2n\pi}{Na},\quad n=0,1,2,\dots,N-1 .
$$

Hence

$$
H=\sum_{k_n}\epsilon(k_n)\,c_{k_n,\sigma}^\dagger c_{k_n,\sigma},\qquad \epsilon(k_n)=\epsilon_0+2t\cos k_na .
$$

## 3.2 From Continuous to Lattice Model

continuous model $\to$ low-$E$ physics in the long-wavelength limit; lattice model $\to$ finite BZ. Make the substitution

$$
\begin{cases}
k_i\to\dfrac1a\sin k_ia & \text{{($x\approx\sin x$, $|x|\ll1$)}}\\[6pt]
k_i^2\to\dfrac4{a^2}\sin^2\dfrac{k_ia}2=\dfrac2{a^2}(1-\cos k_ia) & \text{{use $\sin^2\frac{k_ia}2$ to avoid the long-distance hopping caused by $\sin^2k_ia$}}
\end{cases}
$$

**Fermion doubling problem in lattice model for massless Dirac particles.** **$k_i\to\frac1a\sin k_ia$ produces an extra zero at $k_ia=\pi$; so for a square lattice there are 4 Dirac cones, at $k=(0,0),\ (0,\frac\pi a),\ (\frac\pi a,0),\ (\frac\pi a,\frac\pi a)$.** The zero is located at $k_i=\frac{\pi}{2a}$.

A large $B$ term can remove the zero at $(\frac\pi a,\frac\pi a)$, because $\frac{4B}{a^2}\sin^2\frac{ka}2\to Bk^2$. The lattice model is equivalent to the continuous model only when $B$ is large; for a smaller $B$ term the gap at the $\Gamma$ point does not necessarily open $\to$ topological transition.

Using the substitution above, we get the topological lattice model:

> **[Topological lattice model]**
> 
> $$H=\frac{\hbar v}{a}\sum_{i=x,y,z}\sin k_ia\,\alpha_i+\Big(mv^2-B\frac{4\hbar^2}{a^2}\sum_{i=x,y,z}\sin^2\frac{k_ia}2\Big)\beta$$
>
> with the dispersion relation
> 
> $$E=\pm\sqrt{\frac{\hbar^2v^2}{a^2}\sum_{i=x,y,z}\sin^2k_ia+\Big(mv^2-B\frac{4\hbar^2}{a^2}\sum_{i=x,y,z}\sin^2\frac{k_ia}2\Big)^2}$$
>

- For $mB<0$, the mass term never changes sign and there is always a gap $\Delta E=2|m|v^2$;

- for $mB=0$ ($B\neq0$), there is gap closing at $k_ia=0$, $E_{0,+}=E_{0,-}$;

- for $mB>0$: there are gapless points at $mv^2=4B\hbar^2/a^2$ (1D 2D 3D), $8B\hbar^2/a^2$ (2D 3D), and $12B\hbar^2/a^2$ (3D).

Turn the $k$-space Bloch Hamiltonian into a lattice-space Hamiltonian to see what this substitution does:

$$
\begin{aligned}
H=&\sum_{i,n,m}\Delta\,c_{i,n}^\dagger\beta_{nm}c_{i,m}-t\sum_{\langle i,j\rangle}c_{j,n}^\dagger\beta_{nm}c_{i,m}\\
&+it'\sum_{i,a,n,m}\Big[c_{i+a,n}^\dagger(\alpha_a)_{nm}c_{i,m}-c_{i,n}^\dagger(\alpha_a)_{nm}c_{i+a,m}\Big],
\end{aligned}
$$

where $i,j$ are site indices, $n,m$ index the dimension of the Dirac matrices, and $a=x,y,z$. Letting $c_i^\dagger\equiv(c_{i,1}^\dagger,\dots,c_{i,D}^\dagger)$, with $D$ the dimension of the Dirac matrices, this can be written more compactly:

$$
H=\sum_i\Delta\,c_i^\dagger\beta c_i-t\sum_{\langle i,j\rangle}c_j^\dagger\beta c_i+it'\sum_{i,a}\big[c_{i+a}^\dagger\alpha_ac_i-c_i^\dagger\alpha_ac_{i+a}\big].
$$

Parameter relations:

$$
t'=\frac{\hbar v}{2a}=\frac v2,\qquad \Delta-2dt=mv^2,\qquad t=-B\hbar^2/a^2=-B .
$$

## 3.3 1D Lattice Model

$$
H=\Delta\sum_{j=1}^Nc_j^\dagger\sigma_zc_j-t\sum_{j=1}^{N-1}\big(c_{j+1}^\dagger\sigma_zc_j+c_j^\dagger\sigma_zc_{j+1}\big)
     +it'\sum_{j=1}^{N-1}\big(c_{j+1}^\dagger\sigma_xc_j-c_j^\dagger\sigma_xc_{j+1}\big),
$$

where $c_j^\dagger=(c_{j,\uparrow}^\dagger,c_{j,\downarrow}^\dagger)$. OBC $\Rightarrow$ find edge state; **only in the lattice basis can OBC & edge states be written down.**

In the basis $(c_1^\dagger,\dots,c_N^\dagger)$ the Hamiltonian can be written as (**$2N\times2N$**)

$$
H=\begin{pmatrix}
\Delta\sigma_z & T & 0 & 0 & \cdots & 0\\
T^\dagger & \Delta\sigma_z & T & 0 & \cdots & 0\\
0 & T^\dagger & \Delta\sigma_z & T & \cdots & 0\\
\vdots & \vdots & \ddots & \ddots & \ddots & \vdots\\
0 & 0 & 0 & T^\dagger & \Delta\sigma_z & T\\
0 & 0 & 0 & 0 & T^\dagger & \Delta\sigma_z
\end{pmatrix},\qquad T=-t\sigma_z-it'\sigma_x .
$$

Let the eigenstate be $\Psi^\dagger=(\Psi_1^\dagger,\dots,\Psi_{2N}^\dagger)$; the eigenequation is then

$$
\Delta\sigma_z\Psi_j+T\Psi_{j+1}+T^\dagger\Psi_{j-1}=E\Psi_j ,
$$

**with $\Psi_0=0$ (semi-infinite)**. Introduce the trial solution $\Psi_{j+1}=\lambda\Psi_j=\lambda^{j+1}\Psi$; then

$$
\big(\Delta\sigma_z+\lambda T+\lambda^{-1}T^\dagger\big)\Psi\equiv P\Psi=E\Psi,\qquad
   P=\vec\gamma\cdot\vec\sigma,\quad
   \begin{cases}\gamma_x=-it'(\lambda-\lambda^{-1})\\ \gamma_y=0\\ \gamma_z=\Delta-\lambda t-t\lambda^{-1}\end{cases}
$$

In general $P$ is non-Hermitian, but $E\in\mathbb R$, which requires

1.  $P$ (i.e. all the $\gamma$ components) to be real $\Rightarrow$ $\lambda=e^{ik}$, which gives the bulk band;

2.  or nonzero complex components that give $E=0$ $\Rightarrow$ the "annihilator condition" (gives the edge state): if $\gamma_z=is\gamma_x$ ($s=\pm1$),

$$
P=\gamma_x(\sigma_x+is\sigma_z),\qquad \Psi=\frac1{\sqrt2}(1,-is)^T,\qquad\text{so that } P\Psi=0 .
$$

Hence

$$
\gamma_z=\Delta-\lambda t-t\lambda^{-1}=is\big(-it'(\lambda-\lambda^{-1})\big)=st'(\lambda-\lambda^{-1}),\qquad
   \lambda_\pm(s)=\frac{\Delta}{2(t+st')}\Big[1\pm\sqrt{1-\frac{4(t^2-t'^2)}{\Delta^2}}\Big].
$$

The boundary condition requires $|\lambda_\pm|<1$ (no divergence as $j\to+\infty$). **Hence $\lambda_+\lambda_-=\dfrac{t-st'}{t+st'}<1$ (either a complex-conjugate modulus squared or a product of 2 real numbers; either way it must be less than 1) $\Rightarrow s=\mathrm{sgn}(t'/t)$** (**the value of $s$ is fixed by the sufficient condition**):

- Case ①: for $4(t^2-t'^2)>\Delta^2$, $\lambda_\pm$ are complex, $|\lambda_\pm|^2=\dfrac{t-st'}{t+st'}=\dfrac{1-|t'/t|}{1+|t'/t|}$;

- Case ②: for $4(t^2-t'^2)<\Delta^2$ the solutions are real, and we require

$$
{}|\lambda_\pm|^2=\frac{\Delta^2}{4(t+st')^2}\Big[2-\frac{4(t^2-t'^2)}{\Delta^2}\pm2\sqrt{1-\frac{4(t^2-t'^2)}{\Delta^2}}\Big]<1,
$$

which requires $4(t^2-t'^2)<\Delta^2<4t^2$.

> **[Existence condition for the 1D edge state]**
>
> ①② $\Rightarrow$ an edge state exists only for $\Delta^2<4t^2$.

The boundary condition on $\Psi_0$ gives the solution $\Psi_j=(\lambda_+^j-\lambda_-^j)\Psi$, which has a non-vanishing term at $j=1$.

**Special case: $t=t'$, $\Delta=0$**, we have (**corresponding to the $E=0$ solution**)

$$
\Psi_L=(\varphi_1,0,0,\dots)^T,\qquad \Psi_R=(0,\dots,\varphi_N)^T,
$$

$$
T^\dagger\varphi_1=0,\quad T\varphi_N=0,\qquad
   \varphi_1=\frac1{\sqrt2}\begin{pmatrix}1\\-i\end{pmatrix},\quad \varphi_N=\frac1{\sqrt2}\begin{pmatrix}1\\ i\end{pmatrix}.
$$

degenerate edge states $\to$ any linear combination is still an $E=0$ edge state.

## 3.4 2D Lattice Model

**Integer Quantum Hall Effect.**

$$
H=\frac{\hbar v}{a}\sum_{i=x,y}\sin k_ia\,\alpha_i+\Big(mv^2-B\frac{4\hbar^2}{a^2}\sum_{i=x,y}\sin^2\frac{k_ia}2\Big)\beta,\qquad
   {\alpha_x=\sigma_x,\ \alpha_y=\sigma_y,\ \beta=\sigma_z}.
$$

The Bloch Hamiltonian can be written in 2-band form $H=\vec d(\vec k)\cdot\vec\sigma$:

$$
d_x=A\sin k_xa,\qquad d_y=A\sin k_ya,\qquad d_z=\Delta-4B\sin^2\frac{k_xa}2-4B\sin^2\frac{k_ya}2 .
$$

**The corresponding eigenvalues are** $E_{k,\pm}=\pm|\vec d(\vec k)|$. zero-points:

$$
{}|\vec d(\vec k)|=0\iff\begin{cases}\sin^2k_xa=\sin^2k_ya=0\\[2pt] \Delta=4B\sin^2\frac{k_xa}2+4B\sin^2\frac{k_ya}2\end{cases}
$$

3 solutions:

1.  $\Delta=0$, $k_xa=k_ya=0$;

2.  $\Delta=4B$, $(k_xa,k_ya)=(\pi,0)$ or $(0,\pi)$;

3.  $\Delta=8B$, $(k_xa,k_ya)=(\pi,\pi)$.

So as $\Delta$ varies, gap closing & reopening occurs at $(0,0)$, $(0,\pi)$, $(\pi,0)$, $(\pi,\pi)$ $\Rightarrow$ topological transition.

**Edge state.** Consider a ribbon geometry: PBC along $x$, OBC along $y$. Fourier transforming only along $x$ gives

$$
H(k_x)=\sum_{j=1}^Nc_{k_x,j}^\dagger h_{j,j}(k_x)c_{k_x,j}+\sum_{j=1}^{N-1}\Big(c_{k_x,j}^\dagger h_{j,j+1}(k_x)c_{k_x,j+1}+c_{k_x,j+1}^\dagger h_{j+1,j}(k_x)c_{k_x,j}\Big),
$$

where (reducing it to a 1D problem)

$$
\begin{aligned}
h_{j,j}(k_x)&=A\sin k_x\,\sigma_x+\Big(\Delta-2B-4B\sin^2\frac{k_xa}2\Big)\sigma_z,\\
h_{j,j+1}(k_x)&=B\sigma_z-\frac i2A\sigma_y,\\
h_{j+1,j}(k_x)&=h_{j,j+1}^\dagger(k_x)=B\sigma_z+\frac i2A\sigma_y .
\end{aligned}
$$

So the method of the previous section can be used to find the edge state (dimensional reduction).

**QSHE.** Under time reversal $\Theta=i\sigma_yK$, $k_i\to-k_i$, $\sigma_i\to-\sigma_i$:

$$
\begin{aligned}
\Theta\,\vec d(-\vec k)\cdot\vec\sigma\,\Theta^{-1}&=-\vec d(-\vec k)\cdot\vec\sigma\\
&=A\sigma_x\sin k_xa+A\sigma_y\sin k_ya-\sigma_z\Big(\Delta-4B\sin^2\frac{k_xa}2-4B\sin^2\frac{k_ya}2\Big).
\end{aligned}
$$

Take $\vec d(\vec k)\cdot\vec\sigma$ as the "spin-up" sector and $-\vec d(-\vec k)\cdot\vec\sigma$ as the "spin-down" sector:

$$
H_{\text{QSHE}}=\begin{pmatrix}\vec d(\vec k)\cdot\vec\sigma & \\ & -\vec d(-\vec k)\cdot\vec\sigma\end{pmatrix}.
$$

## 3.5 3D Lattice Model

$$
H=A\sum_{i=x,y,z}\alpha_i\sin k_ia+\beta\Big(\Delta-4B\sum_{i=x,y,z}\sin^2\frac{k_ia}2\Big).
$$

The corresponding zero-points (where gap closing & reopening may occur):

$$
\sin^2k_xa=\sin^2k_ya=\sin^2k_za=0,\qquad \Delta=4B\sum_{i=x,y,z}\sin^2\frac{k_ia}2 ,
$$

so there are solutions at $\Delta=0,\ 4B,\ 8B,\ 12B$; $0<\Delta<4B$ and $8B<\Delta<12B$ are topologically nontrivial. **The edge state can be found by a similar dimensional reduction.**

## 3.6 Parity at TRIMs

The parity of the eigenstates at the TRIMs changes at a topological phase transition.

**Parity operator**: $\pi^\dagger\vec x\pi=-\vec x$, $\pi^\dagger\vec p\pi=-\vec p$. $\pi$: unitary & Hermitian, $\pi^\dagger=\pi^{-1}=\pi$, $\pi^2=1$, **eigenvalues: $\pm1$**.

In the Dirac equation the full parity operator is $P=\pi\beta$, so that $P\alpha_iP=-\alpha_i$, $P\beta P=\beta$; hence the Dirac equation is invariant under $P$.

**1D lattice model.** The eigenstates of the 2-level system are ($\Theta$ denotes time reversal)

$$
\psi_1=\begin{pmatrix}-\dfrac{A\sin k_xa}{\sqrt{2E_+(E_++\Delta-4B\sin^2\frac{k_xa}2)}}\\ 0\\ 0\\ \dfrac{\Delta-4B\sin^2\frac{k_xa}2+E_+}{\sqrt{2E_+(E_++\Delta-4B\sin^2\frac{k_xa}2)}}\end{pmatrix},\qquad \psi_2=\Theta\psi_1 .
$$

The system has parity symmetry (full parity for the Dirac Eqn.): $PH(k)P=H(-k)$. For the TRIMs, $\Gamma_i=-\Gamma_i$ in the BZ (the same point). For the 1D lattice, $\Gamma_1=0$, $\Gamma_2=\frac12K=\frac\pi a$. We can compute the parity of the eigenstate $|\psi_1\rangle$ (**the state along the $\vec d(k)$ direction, i.e. the $E_+$ state**). Define

$$
\delta\big|_{k=\Gamma_i}\equiv\langle\psi_1|P|\psi_1\rangle=\mathrm{sgn}\Big(-\Delta+4B\sin^2\frac{\Gamma_ia}2\Big),
$$

so that

$$
\delta|_{\Gamma_1}=\mathrm{sgn}(-\Delta),\qquad \delta|_{\Gamma_2}=\mathrm{sgn}(-\Delta+4B).
$$

**The parity changes sign at $\Delta=0$ or $\Delta=4B$.**

> **[1D: $\mathbb Z_2$ index $\nu$]**
> 
> $$(-1)^\nu=\delta|_{\Gamma_1}\,\delta|_{\Gamma_2}=\mathrm{sgn}(\Delta)\,\mathrm{sgn}(\Delta-4B)$$
>
> States with $\nu=1$ correspond to $0<\Delta^2<4B\Delta$ and are topologically nontrivial; $\nu=0$ is a topologically trivial state.
>

**2D (square) lattice.** The eigenstates are now

$$
\psi_1=\begin{pmatrix}-\dfrac{A\sin k_xa}{\sqrt{2E_+(E_++\Delta-4B\sin^2\frac{k_xa}2)}}\\ 0\\ 0\\ \dfrac{\Delta-4B\sin^2\frac{k_xa}2+E_+}{\sqrt{2E_+(E_++\Delta-4B\sin^2\frac{k_xa}2)}}\end{pmatrix},\qquad \psi_2=\Theta\psi_1 .
$$

$$
\delta|_{\Gamma_i}=\langle\psi_1|P|\psi_1\rangle=\mathrm{sgn}\Big(-\Delta+4B\sum_{j=x,y}\sin^2\frac{\Gamma_i^{(j)}a}2\Big).
$$

TRIMs of the 2D square lattice: $\Gamma_1=(0,0)$, $\Gamma_2=\frac1a(0,\pi)$, $\Gamma_3=\frac1a(\pi,0)$, $\Gamma_4=\frac1a(\pi,\pi)$. The corresponding parities of $|\psi_1\rangle$ are

$$
\delta|_{\Gamma_1}=-\mathrm{sgn}\Delta,\qquad \delta|_{\Gamma_2}=\delta|_{\Gamma_3}=-\mathrm{sgn}(\Delta-4B),\qquad \delta|_{\Gamma_4}=-\mathrm{sgn}(\Delta-8B).
$$

> **[2D: $\mathbb Z_2$ index $\nu$]**
> 
> $$(-1)^\nu=\mathrm{sgn}(\Delta)\,[\mathrm{sgn}(\Delta-4B)]^2\,\mathrm{sgn}(\Delta-8B)$$
>
> $\nu=1\Rightarrow0<\Delta^2<8B\Delta\Rightarrow$ topologically nontrivial.
>

**3D cubic lattice** has 8 TRIMs:

$$
\begin{aligned}
&\delta|_{\Gamma_ia=(0,0,0)}=-\mathrm{sgn}(\Delta),\\
&\delta|_{\Gamma_ia=(0,0,\pi)}=\delta|_{\Gamma_ia=(0,\pi,0)}=\delta|_{\Gamma_ia=(\pi,0,0)}=\mathrm{sgn}(-\Delta+4B),\\
&\delta|_{\Gamma_ia=(0,\pi,\pi)}=\delta|_{\Gamma_ia=(\pi,\pi,0)}=\delta|_{\Gamma_ia=(\pi,0,\pi)}=\mathrm{sgn}(-\Delta+8B),\\
&\delta|_{\Gamma_ia=(\pi,\pi,\pi)}=\mathrm{sgn}(-\Delta+12B).
\end{aligned}
$$

$$
\begin{aligned}
&\text{for } k_x=0:\ (-1)^{\nu_1}=\mathrm{sgn}(\Delta)\,\mathrm{sgn}(\Delta-8B),\\
&\text{for } k_y=0:\ (-1)^{\nu_2}=\mathrm{sgn}(\Delta)\,\mathrm{sgn}(\Delta-8B),\\
&\text{for } k_z=0:\ (-1)^{\nu_3}=\mathrm{sgn}(\Delta)\,\mathrm{sgn}(\Delta-8B),\\
&\text{for } k_xa=\pi:\ (-1)^{\nu_1'}=\mathrm{sgn}(\Delta-4B)\,\mathrm{sgn}(\Delta-12B).
\end{aligned}
$$

The $\mathbb Z_2$ index taking all TRIMs into account:

$$
(-1)^{\nu_0}=\prod_i\delta_i=(-1)^{\nu_1+\nu_1'}=\mathrm{sgn}(\Delta)\,\mathrm{sgn}(\Delta-4B)\,\mathrm{sgn}(\Delta-8B)\,\mathrm{sgn}(\Delta-12B).
$$

Hence for $B>0$, the system is topologically nontrivial for $0<\Delta<4B$ and $8B<\Delta<12B$.

> **[Summary: cubic lattice with $B>0$]**
>
> 1.  In one dimension, it is topologically nontrivial for $0<\Delta<4B$.
>
> 2.  In two dimensions, it is topologically nontrivial for $0<\Delta<4B$ and $4B<\Delta<8B$.
>
> 3.  In three dimensions, it is topologically nontrivial for $0<\Delta<4B$ and $8B<\Delta<12B$.

The premise is the continuous lattice Dirac eqn.:

$$
H=\frac{\hbar v}{a}\sum_{i=x,y,z}\sin k_ia\,\alpha_i+\Big(mv^2-B\frac{4\hbar^2}{a^2}\sum_{i=x,y,z}\sin^2\frac{k_ia}2\Big)\beta .
$$

## References

1.  Shun-Qing Shen（沈顺清）. *Topological Insulators: Dirac Equation in Condensed Matter*. Springer.
