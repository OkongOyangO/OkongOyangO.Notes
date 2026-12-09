---
title: "😒Topological Insulator Note (2) | Chern Number and the Z2 Topological Invariant"
date: 2022-02-21T22:07:16+08:00
draft: false
math: true
tags: ["Topological Insulator", "Topology", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Ahahahaha! The notes are here!

<!--more-->

Hey, the notes are served, so how come nobody's reading them?

Dammit, why won't you read them! Fine, since you've seen through me, I'll drop the act!

This note is about the Chern Number and the Z2 invariant, codename: topological invariants!

Once I upload it, my mission is accomplished!

Dammit, playing dirty with me, huh (i.e. not hitting like)? Fine, bring it on (i.e. pretty please)

End of the clowning around; on to the notes～

![](/posts/topological-insulator-note-2/intro_2.jpg)

**Handwritten original (PDF):** [topoins_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topoins_02/topoins_02_handwritten.pdf)

**LaTeX typeset version (PDF):** [topoins_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topoins_02/topoins_02_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/470466041>

---

## 4 Topological Invariants

2 kinds of topological invariant:

- $\mathbb Z$: Quantized Hall conductance (2D);

- $\mathbb Z_2$: **odd / even \# of surface states (3D) / helical states (2D)**.

## 4.1 Berry Phase & Berry Curvature

$$
\begin{aligned}
&\text{TISE}\quad H(R(t))\,|u_n(R(t))\rangle=\varepsilon_n(R(t))\,|u_n(R(t))\rangle\qquad\text{(there is a phase uncertainty)}\\
&\text{TDSE}\quad i\hbar\partial_t|\Psi(t)\rangle=H(R(t))\,|\Psi(t)\rangle
\end{aligned}
$$

In the adiabatic approximation

$$
{}|\Psi(t)\rangle=e^{i\gamma_c(t)}\,e^{-\frac i\hbar\int_0^tdt'\,\varepsilon_n(R(t'))}\,|u_n(R(t))\rangle ,
$$

with $\partial_t\gamma_c=i\langle u_n(t)|\partial_t|u_n(t)\rangle$:

$$
\gamma_c(R(t))=i\int dt\,\langle u_n(R(t))|\partial_t|u_n(R(t))\rangle
   =\int_C d\vec R\cdot\big[i\langle u_n(R)|\nabla_R|u_n(R)\rangle\big]
   =\int_C d\vec R\cdot\vec A_n(\vec R).
$$

> **[Berry connection]**
> 
> $$\vec A_n(\vec R)=i\langle u_n(\vec R)|\nabla_R|u_n(\vec R)\rangle\qquad\text{}\Rightarrow\text{ vector potential in parameter space}$$
>
> $A$ is gauge dependent: under $|u_n(R)\rangle\to e^{i\chi}|u_n(R)\rangle$, $A_n(R)\to A_n(R)-\nabla_R\chi$.
>

For a loop $C$, $\gamma_c$ is gauge invariant. For a loop we can use Stokes' Thm:

$$
\gamma_c=\oint_Cd\vec R\cdot\vec A(\vec R)=\int_Sd\vec S\cdot\vec\Omega(\vec R).
$$

> **[Berry curvature]**
> 
> $$\vec\Omega^n(\vec R)=\nabla_R\times\vec A_n(\vec R)\qquad\text{}\Rightarrow\text{ magnetic field in parameter space}$$
> 
> $$\Omega^n_{\mu\nu}=\partial_\mu(A_n)_\nu-\partial_\nu(A_n)_\mu=i\big(\langle\partial_\mu u_n|\partial_\nu u_n\rangle-\langle\partial_\nu u_n|\partial_\mu u_n\rangle\big)$$
>

Using the completeness relation $\sum_n|u_n(R)\rangle\langle u_n(R)|=\mathbb 1$ and

$$
\langle u_m(R)|\nabla_R|u_n(R)\rangle=\frac{\langle u_m(R)|\nabla_RH(R)|u_n(R)\rangle}{E_n-E_m}\qquad(m\neq n),
$$

the Berry curvature has another form

$$
\vec\Omega^n=-\,\mathrm{Im}\sum_{m\neq n}\frac{\langle u_n(R)|\nabla_RH(R)|u_m(R)\rangle\times\langle u_m(R)|\nabla_RH(R)|u_n(R)\rangle}{(E_n-E_m)^2}.
$$

## 4.2 QH & Chern \# (Deriving the QHE from the Anomalous Velocity)

Apply an electric field to the lattice. In general one adds a potential $\phi(\vec r)$ with $\vec E(\vec r)=-\nabla\phi$. But any linear $\phi$ breaks the spatial translation symmetry, the wave vector $k$ is no longer a good quantum number, and Bloch's Thm does not apply. Instead we can introduce a spatially uniform $\vec A=\vec A(t)$, with $\partial_t\vec A(t)=-\vec E$. Hamiltonian

$$
H(t)=\frac1{2m}\big(\vec p+e\vec A(t)\big)^2+V(r),
$$

$$
H(\vec q,t)=H\big(\vec q+\tfrac e\hbar\vec A(t)\big)\quad\text{{(the form of the Bloch Hamiltonian without external field)}}.
$$

Let $\vec k=\vec q+\frac e\hbar\vec A(t)$, denoting the **corresponding wave vector of the electron in the lattice without external field**. $\vec q$ is still a good quantum number:

$$
\frac{d\vec q}{dt}=0\quad\Rightarrow\quad\frac{d\vec k}{dt}=-\frac e\hbar\vec E .
$$

Velocity operator $\vec v=\dfrac{d\vec r}{dt}=\dfrac i\hbar[H,\vec r]$; in momentum space it is

$$
\vec v(\vec q)=e^{-i\vec q\cdot\vec r}\,\frac i\hbar[H,\vec r]\,e^{i\vec q\cdot\vec r}=\frac1\hbar\nabla_qH(\vec q,t).
$$

The presence of $\vec A(t)$ makes the Hamiltonian time dependent: $i\hbar\partial_t|\psi(t)\rangle=H(t)|\psi(t)\rangle$. $|\psi(t)\rangle$ can always be expanded, at time $t$, in the $|u_n(\vec q,t)\rangle$:

$$
{}|\psi(t)\rangle=\sum_ne^{-\frac i\hbar\int_{t_0}^tdt'\,E_n(t')}\,a_n(t)\,|u_n(\vec q,t)\rangle .
$$

Plugging into the TDSE gives

$$
\frac{da_n(t)}{dt}=-\sum_ma_m(t)\,\langle u_n(t)|\partial_tu_m(t)\rangle\exp\Big(-i\int_{t_0}^tdt'\,\omega_{mn}(t')\Big),\qquad
   \omega_{mn}(t)=\big(E_m(t)-E_n(t)\big)/\hbar .
$$

Assume the parameters vary slowly: $\langle u_n(q,t)|\partial_tu_n(q,t)\rangle=\partial_t\vec R\cdot\langle u_n(q,R)|\nabla_R|u_n(q,R)\rangle\ll1$.

- (Zeroth order) for $\partial_tR\approx0$, $\partial_ta_n=0$ $\Rightarrow$ adiabatic theorem.

- (First order) **let $a_m^{(0)}=\delta_{mn}$**:

$$
\frac{da_m^{(1)}(t)}{dt}=-\langle u_m(q,t)|\partial_t|u_n(q,t)\rangle\,e^{-i\int_{t_0}^tdt'\,\omega_{nm}(t')} ,
$$

$$
m=n\ \Rightarrow\ \frac{da_n^{(1)}(t)}{dt}=0\ \ \text{(necessarily orthogonal)};
$$

$$
m\neq n\ \Rightarrow\ a_m^{(1)}(t)=-i\hbar\frac{\langle u_m(q,t)|\partial_tu_n(q,t)\rangle}{E_n-E_m}\,e^{-i\int_{t_0}^tdt'\,\omega_{nm}(t')} .
$$

**Part of the state has evolved into other states**.

Hence

$$
\begin{aligned}
\vec v_n(\vec q)&=\langle u_n(t)|\vec v(\vec q)|u_n(t)\rangle\\
&=\frac1\hbar\nabla_qE_n(\vec q)-i\sum_{m\neq n}\Big(\frac{\langle u_n(\vec q,t)|\nabla_qH|u_m(\vec q,t)\rangle\langle u_m(\vec q,t)|\partial_tu_n(\vec q,t)\rangle}{E_n-E_m}-\text{h.c.}\Big).
\end{aligned}
$$

**Using** $\langle u_n(q,t)|\nabla_qH|u_m(q,t)\rangle=(E_n-E_m)\langle\nabla_qu_n(q,t)|u_m(q,t)\rangle$, we get

$$
\vec v_n(\vec q)=\frac1\hbar\nabla_qE_n(\vec q)-\Omega^n_{\vec q,t},\qquad
   \Omega^n_{\vec q,t}=i\big(\langle\nabla_qu_n|\partial_tu_n\rangle-\langle\partial_tu_n|\nabla_qu_n\rangle\big).
$$

**So in an electric field, the $e^-$ acquires an anomalous transverse velocity $\propto$ Berry curvature:**

$$
\nabla_q=\nabla_k,\qquad \partial_t=\partial_t\vec k\cdot\nabla_k=-\frac e\hbar\vec E\cdot\nabla_k ,
$$

$$
\Rightarrow\ \vec v_n(\vec q)=\frac1\hbar\nabla_kE_n(\vec k)-\frac e\hbar\vec E\times\vec\Omega^n(\vec k),\qquad
   \vec\Omega^n(\vec k)=i\langle\nabla_ku_n|\times|\nabla_ku_n\rangle .
$$

The corresponding current ($f(\vec k)$: FD distribution, assumed filled below the FS)

$$
\vec j=-e\sum_n\int_{\text{BZ}}\frac{d^2\vec k}{(2\pi)^2}\,\vec v_n(\vec k)\,f(\vec k),
$$

where the two terms of $\vec v_n$ are: $\frac1\hbar\nabla_kE_n(\vec k)$, whose integral vanishes for a filled band; and $-\frac e\hbar\vec E\times\vec\Omega^n(\vec k)$, the Hall current.

$$
j_\alpha=\sigma_H\,\varepsilon_{\alpha\beta}E_\beta\quad\text{({longitudinal field $\to$ transverse current})},\qquad
   \sigma_H=\frac{e^2}{h}\frac1{2\pi}\sum_n\int_{\text{BZ}}d^2\vec k\;\Omega^n(\vec k).
$$

Since BZ $\sim$ torus, this gives a Chern \# $\in\mathbb Z$.

> **[Quantized Hall conductance]**
> 
> $$\sigma_H=\nu\,\frac{e^2}{h},\qquad \nu=\frac1{2\pi}\sum_n\int_{\text{BZ}}d^2\vec k\;\Omega^n(\vec k)\in\mathbb Z$$
>

The derivation above can also be done from the Kubo formula, i.e. $\sigma_H\propto\sum_n\int_{\text{BZ}}d^2k\,\Omega^n(k)$.

## 4.3 Electric Polarization in a Cyclic Adiabatic Evolution

$$
\nabla\cdot\vec D=-\rho(t),\qquad \vec D=\varepsilon_0\vec E+\vec P,\qquad \partial_t\rho+\nabla\cdot\vec j=0 .
$$

Without an external field $E$ (or when $E$ is small??): $\nabla\cdot\vec P+\rho=0\ \Rightarrow\ \nabla\cdot(\partial_t\vec P-\vec j)=0$.

In an adiabatic process, up to a divergence-free part,

$$
\Delta P_\alpha=\int_0^Tdt\,j_\alpha\qquad\text{(change of the polarization density)}.
$$

**The polarization difference has a topological meaning $\sim$ Berry phase.** In an adiabatic process

$$
\vec v_n(\vec q)=\frac1\hbar\nabla_qE_n(\vec q)-\Omega^n_{\vec q,t},\qquad
   \vec j=-e\sum_n\int_{\text{BZ}}\frac{d^2k}{(2\pi)^2}\,\vec v_n(\vec k)f(\vec k),
$$

hence

$$
\Delta P_\alpha=e\sum_n\int_0^Tdt\int_{\text{BZ}}\frac{d\vec q}{(2\pi)^d}\,\Omega^n_{q_\alpha,t}\qquad\text{(Berry curvature)}.
$$

When the adiabatic process is described by a parameter $\lambda=\lambda(t)$:

$$
\Delta P_\alpha=e\sum_n\int_{\lambda(0)}^{\lambda(T)}d\lambda\int_{\text{BZ}}\Omega^n_{q_\alpha,\lambda},\qquad
   \Omega^n_{q_\alpha,\lambda}=\partial_{q_\alpha}A^n_\lambda-\partial_\lambda A^n_{q_\alpha}.
$$

In a cyclic evolution, $\lambda(T)$ and $\lambda(0)$ are the same state, so $q_\alpha$–$\lambda$ form a torus $\Rightarrow$ $\Delta P_\alpha$ is quantized. The integral doesn't track the history of $\lambda$, so it does not depend on how many times $\lambda$ winds around.

> **[Polarization change in an adiabatic cycle]**
>
> each cycle $\to$ $\Delta P_\alpha=e\nu a$ ($a$: lattice constant; $\nu$: topological invariant)

Wannier function: $|\vec R,n\rangle=\dfrac1{(2\pi)^d}\displaystyle\int d\vec k\,e^{-i\vec k\cdot(\vec R-\vec r)}|u_{n,\vec k}\rangle$.

King-Smith & Vanderbilt: Polarization can be defined by the sum over all the bands of the center of the Wannier state associated with $\vec R=0$:

$$
\vec P=-e\sum_n\langle\vec R=0,n|\vec r|\vec R=0,n\rangle=-\frac e{2\pi}\oint d\vec k\cdot\vec A(\vec k),\qquad
   \vec A(\vec k)=i\sum_n\langle u_{n,k}|\nabla_k|u_{n,k}\rangle
$$

(**here we used $\vec r=i\nabla_k$**).

**Summary:** the polarization difference produced by a (cyclic) adiabatic process can show topological quantization (no worked example here).

## 4.4 Thouless Pump

Consider the cyclic adiabatic evolution of a 1D insulator, $H(k,t+T)=H(k,t)$: charge pump $\in\mathbb Z$ $\Rightarrow$ topological invariant. The corresponding polarization change is

$$
\Delta P=\frac e{2\pi}\oint\big[A(k,T)-A(k,0)\big]=nea .
$$

**Example 1** Rice-Mele model: **odd & even sites have different potential / hopping**:

$$
H=+h_{st}(t)\sum_i(-1)^ic_i^\dagger c_i+\frac12\sum_{i=1}^N\big[t_0+\delta(t)(-1)^i\big]c_i^\dagger c_{i+1}+\text{h.c.},
$$

$$
\delta(t)=\delta_0\cos\frac{2\pi t}T,\qquad h_{st}(t)=h_0\sin\frac{2\pi t}T ,
$$

where $\delta(t)$ $\to$ displacement of the $i$-th & $(i+1)$-th $e^-$ from their respective equilibrium; $h_{st}(t)$ $\to$ staggered on-site potential.

Consider $2N$ lattice sites with PBC; then we can Fourier transform

$$
a_k=\frac1{\sqrt N}\sum_{j\in2n}c_je^{-ikj},\qquad b_k=\frac1{\sqrt N}\sum_{j\in2n+1}c_je^{-ikj},
$$

so that

$$
H=\sum_k\big(a_k^\dagger\ b_k^\dagger\big)\,\vec d(k,t)\cdot\vec\sigma\begin{pmatrix}a_k\\ b_k\end{pmatrix},\qquad
   \begin{cases}
   d_x=\frac12\big(t_0+\delta(t)\big)+\frac12\big(t_0-\delta(t)\big)\cos k\\[2pt]
   d_y=-\frac12\big(t_0-\delta(t)\big)\sin k\\[2pt]
   d_z=h_{st}(t)
   \end{cases}
$$

The instantaneous dispersion relation is then

$$
\epsilon_\pm(k,t)=\pm|\vec d(k,t)|=\pm\Big[h_0^2\sin^2\frac{2\pi t}T+\delta_0^2\cos^2\frac{2\pi t}T\sin^2\frac k2+t_0^2\cos^2\frac k2\Big]^{1/2}.
$$

Degenerate points $\Rightarrow$ $h_0=0$ or $\delta_0=0$, $t_0=0$; these will be the topological transition points. Gap $\Delta E=\min(2|t_0|,2|h_0|,2|\delta_0|)$. Adiabatic condition: $T\gg\hbar/\min(2|t_0|,2|h_0|,2|\delta_0|)$.

> **[Charge pump]**
> 
> $$n_c=\int_0^Tdt\int_{\text{BZ}}\frac{dk}{2\pi}\,\Omega^n_{k,t} =-\frac1{4\pi}\int dk\int_0^Tdt\,\frac{\vec d(k,t)\cdot\big[\partial_k\vec d(k,t)\times\partial_t\vec d(k,t)\big]}{|\vec d(k,t)|^3} =-\mathrm{sgn}(t_0h_0\delta_0)$$
>
> **The Chern number is $\pm1$ if $t_0h_0\delta_0\neq0$, and a topological transition occurs at $t_0h_0\delta_0=0$.**
>

**Charge pumping can be explained by the edge states of an open chain.** $\delta(t)\neq0$, $h_{st}(t)=0$ $\Rightarrow$ the Rice-Mele model becomes the SSH model (with $h_0\neq0$ here). At $t=0$, say $(\delta(t),h_{st}(t))=(+\delta_0,0)$; the hopping terms are then $t_0-\delta_0,\ t_0+\delta_0,\ t_0-\delta_0,\ t_0+\delta_0,\ \dots$ For $t_0>\delta_0>0$ there are 2 end states (zero modes), degenerate at $h_0=0$.

- At half filling, we can take the left end state as **empty** and the right end state as **occupied**.

- increase $t$: $h_{st}(t)\neq0$, and the zero modes split off into the valence / conduction band.

- At $t=T/2$, $(\delta(t),h_{st}(t))=(-\delta_0,0)$, and the end states have turned into bulk states.

- increase $t$: the end states reappear, but now the left end state goes **empty** $\to$ occupied and the right end state **occupied** $\to$ empty.

- At $t=T$ we are back to the initial state at $t=0$; the Hamiltonian is unchanged, but a charge pump has taken place.

![Figure 1](/posts/topological-insulator-note-2/fig_1.png)

![Figure 2](/posts/topological-insulator-note-2/fig_2.png)

## 4.5 Fu-Kane Spin Pump

Simply generalize the Rice-Mele model from spinless to spin-1/2:

$$
H=h_{st}(t)\sum_{i,\sigma=\pm1}(-1)^ic_{i,\sigma}^\dagger\sigma^z_{\sigma\sigma'}c_{i,\sigma'}+\frac12\sum_{i,\sigma=\pm1}\big[t_0+(-1)^i\delta(t)\big]c_{i,\sigma}^\dagger c_{i+1,\sigma}+\text{h.c.},
$$

$$
\big(\delta(t),h_{st}(t)\big)=\Big(\delta_0\cos\frac{2\pi t}T,\ h_0\sin\frac{2\pi t}T\Big).
$$

The staggered on-site potential now becomes a staggered magnetic field (opposite fields for the two spins).

Let $\phi_{k,\uparrow}^\dagger=(a_{k,\uparrow}^\dagger,b_{k,\uparrow}^\dagger)$, $\phi_{k,\downarrow}^\dagger=(a_{k,\downarrow}^\dagger,b_{k,\downarrow}^\dagger)$; the Hamiltonian can be written as (a sum of $4\times4$ Bloch Hamiltonians)

$$
H=\sum_k\big(\phi_{k,\uparrow}^\dagger\ \phi_{k,\downarrow}^\dagger\big)\begin{pmatrix}\vec d_+\cdot\vec\sigma & \\ & \vec d_-\cdot\vec\sigma\end{pmatrix}\begin{pmatrix}\phi_{k,\uparrow}\\ \phi_{k,\downarrow}\end{pmatrix},\qquad
   \begin{cases}
   (\mathbf d_\pm)_x=\frac12\big(t_0+\delta(t)\big)+\frac12\big(t_0-\delta(t)\big)\cos k\\[2pt]
   (\mathbf d_\pm)_y=-\frac12\big(t_0-\delta(t)\big)\sin k\\[2pt]
   (\mathbf d_\pm)_z=\pm h_{st}(t)
   \end{cases}
$$

Spin-up & spin-down are now decoupled in the model $\to$ spin-up & spin-down can each be assigned a Chern number (what if spin is not conserved?). Since $(\vec d_\pm)_z$ have opposite signs, the Berry curvatures of the two differ by a minus sign:

$$
\Delta P_\uparrow=+ea,\qquad \Delta P_\downarrow=-ea .
$$

> **[Spin pump]**
>
> Taken together, there is no net charge pump, but there is a quantized spin pump.

**Generalization to a case where spin is not conserved (adding SOC, Fu & Kane)**:

$$
V_{so}=\sum_{i,\sigma,\sigma'}i\,\vec e_{so}\cdot\vec\sigma_{\sigma\sigma'}\big(c_{i,\sigma}^\dagger\sigma_{\sigma\sigma'}c_{i+1,\sigma'}-c_{i+1,\sigma}^\dagger\sigma_{\sigma\sigma'}c_{i,\sigma'}\big),
$$

$\vec e_{so}$: an arbitrary vector characterizing the SOC. Then $\sigma^z$ is no longer a good quantum number; in Bloch Hamiltonian form

$$
V_{so}=\sum_{k,\sigma\sigma'}i\,\vec e_{so}\cdot\vec\sigma_{\sigma\sigma'}\big[(1-e^{ik})a_{k,\sigma}^\dagger b_{k,\sigma'}-(1-e^{-ik})b_{k,\sigma}^\dagger a_{k,\sigma'}\big],
$$

i.e. off-diagonal terms are introduced.

But there is still TRS:

$$
H(-t)=\Theta H(t)\Theta^{-1}\qquad\text{($\Theta=i\sigma_yK$ does not act on this $t$? otherwise it would be kind of trivial)}.
$$

For a cyclic adiabatic evolution, $H(t)=H(t+T)$, and there are 2 time-reversal-invariant instants

$$
H(t_i^*)=\Theta H(t_i^*)\Theta^{-1},\qquad t_1^*=0,\quad t_2^*=T/2 .
$$

At $t_1^*$ and $t_2^*$ there is Kramers degeneracy: the 2 states that are each other's TR counterparts have the same energy.

## 4.6 Integer Quantum Hall Effect: Laughlin Argument

cylinder: 2D $e^-$ gas:

![Figure 3](/posts/topological-insulator-note-2/fig_3.png)

$$
J_x=\sigma_{xy}E_y ,
$$

$$
\frac{dQ}{dt}=-\oint_{C_y}dl\,J_x=-\sigma_{xy}\oint_{C_y}dl\,E_y=-\sigma_{xy}\iint_{S_y}d\vec S\cdot\nabla\times\vec E
   =-\sigma_{xy}\iint_{S_y}d\vec S\cdot\Big(-\frac{\partial\vec B}{\partial t}\Big)=\sigma_{xy}\frac{d\Phi}{dt},
$$

$$
\Delta Q=\sigma_{xy}\Delta\Phi
$$

(when $\Delta Q$ and $\Delta\Phi$ each come in quanta, $\sigma_{xy}$ is quantized too). Take $\Delta\Phi$ to be the flux quantum $\Delta\Phi=\phi_0=h/e$ $\Rightarrow$ $\sigma_{xy}=\frac eh\Delta Q$.

**Determining $\Delta Q$.** A change of $\Phi$ $\Leftrightarrow$ gauge transformation of the $\vec A$ field: $\vec p+e\vec A\to\vec p+e(\vec A+\delta\vec A)$. $\delta\vec A=\frac\hbar e\nabla\lambda$ corresponds to the gauge transformation of the wave function $\Psi(r)\to e^{i\lambda(r)}\Psi(r)$. A change of one flux quantum corresponds to

$$
\oint_{C_y}\delta\vec A\cdot d\vec l=\phi_0=\oint\nabla\Big(\frac\hbar e\lambda\Big)\cdot d\vec l=\frac\hbar e\Delta\lambda\Big|_{C_y(0)}^{C_y(2\pi)}=2\pi\frac\hbar e
   \quad\Rightarrow\quad \lambda(\vec r,\Phi=\phi_0)-\lambda(\vec r,\Phi=0)=2\pi .
$$

Then $e^{i\Delta\lambda}=1$ $\to$ no effect on a single particle (the single-particle spectrum is restored), **but the occupancy of electrons can change, so $\Delta Q=ne$.**

![Figure 4](/posts/topological-insulator-note-2/fig_4.png)

> **[Laughlin argument]**
>
> Hence $\sigma_{xy}=n\dfrac{e^2}{h}$.

This can be viewed as the 2D generalization of the adiabatic charge pump.

Likewise, the Fu-Kane argument can be carried over into the Laughlin argument, giving the QSHE:

$$
H(\Phi=0)=\Theta H(\Phi=0)\Theta^{-1},\qquad H(\Phi=\phi_0/2)=\Theta H(\Phi=\phi_0/2)\Theta^{-1},
$$

TRS gives a different topological invariant. **Variation by half a flux quantum $\Rightarrow$ changes the electron parity at the two ends.**

## 4.7 TRS & $\mathbb Z_2$ index (Defining a Topological Invariant from TRS)

TRS means: $[\mathcal H(\vec r),\Theta]=0$ $\Leftrightarrow$ $H(-\vec k)=\Theta H(\vec k)\Theta^{-1}$ (**the equivalent statement in momentum space**).

**TRIMs: $H(\Gamma_i)=\Theta H(\Gamma_i)\Theta^{-1}$ $\to$ doubly degenerate (Kramers degeneracy)**, because with spin $\Theta=i\sigma_yK$.

A TI with spin needs at least 4 bands, because the bands of the two spins have degenerate points. **There are $2N$ bands in total; $(n,\mathrm I)$ and $(n,\mathrm{II})$ label time-reversal counterparts**:

$$
{}|u_n^{\mathrm I}(-k)\rangle=-e^{i\chi_{k,n}}\,\Theta\,|u_n^{\mathrm{II}}(k)\rangle ,
$$

$\chi_{k,n}$ depends on the phase chosen for the eigenstate $|u_n^s(k)\rangle$.

![Figure 5](/posts/topological-insulator-note-2/fig_5.png)

*Labels: 与 = and, 互为 = are mutual (counterparts), 能量相同 = same energy.*

**Example with $N=4$, $2N=8$ bands**

$$
\Theta|u_n^{\mathrm I}(-k)\rangle=-\Theta e^{i\chi_{k,n}}\Theta|u_n^{\mathrm{II}}(k)\rangle=e^{-i\chi_{k,n}}|u_n^{\mathrm{II}}(k)\rangle\qquad\text{(using }\Theta^2=-1\text{ for spin-1/2)},
$$

hence

$$
{}|u_n^{\mathrm{II}}(-k)\rangle=e^{i\chi_{-k,n}}\,\Theta\,|u_n^{\mathrm I}(k)\rangle .
$$

**Partial polarization.**

$$
P^s=\int_{\text{BZ}}\frac{dk}{2\pi}A_k^s,\qquad A_k^s=i\sum_n\langle u_n^s(k)|\nabla_k|u_n^s(k)\rangle ,
$$

$A_k^s$ is the sum of the Berry connections of all bands with index $s$. But this depends on the arbitrary choice of I, II.

$$
P^{\mathrm I}=\int_0^\pi\frac{dk}{2\pi}A_k^{\mathrm I}+\int_{-\pi}^0\frac{dk}{2\pi}A_k^{\mathrm I}
   =\int_0^\pi\frac{dk}{2\pi}A_k^{\mathrm I}+\int_0^\pi\frac{dk}{2\pi}A_{-k}^{\mathrm I}.
$$

TRS $\Rightarrow$ $\langle\Theta u_n^{\mathrm{II}}(k)|\partial_k|\Theta u_n^{\mathrm{II}}(k)\rangle=-\langle u_n^{\mathrm{II}}(k)|\partial_k|u_n^{\mathrm{II}}(k)\rangle$.

$$
A_{-k}^{\mathrm I}=i\sum_n\langle u_n^{\mathrm I}(-k)|\partial_k|u_n^{\mathrm I}(-k)\rangle ,
$$

Substituting $|u_n^{\mathrm I}(-k)\rangle=-e^{i\chi_{k,n}}\Theta|u_n^{\mathrm{II}}(k)\rangle$:

$$
A_{-k}^{\mathrm I}=i\sum_n\big[\langle\Theta u_n^{\mathrm{II}}(k)|\partial_k|\Theta u_n^{\mathrm{II}}(k)\rangle+i\partial_k\chi_{k,n}\big]=A_k^{\mathrm{II}}-\sum_n\partial_k\chi_{k,n} ,
$$

$$
\Rightarrow\ P^{\mathrm I}=\int_0^\pi\frac{dk}{2\pi}A_k-\frac1{2\pi}\sum_n(\chi_{\pi,n}-\chi_{0,n}),
$$

where $A_k=A_k^{\mathrm I}+A_k^{\mathrm{II}}$ (depending on eigenvector phase choice).

Introduce the $U(2N)$ matrix ($m,n$: **band index**)

$$
w_{mn}(k)=\langle u_m(-k)|\Theta|u_n(k)\rangle ,
$$

$\Theta|u_n(k)\rangle$ becomes its TR counterpart. So the only nonzero matrix elements can be

$$
\langle u_n^{\mathrm I}(-k)|\Theta|u_n^{\mathrm{II}}(k)\rangle=-e^{-i\chi_{k,n}},\qquad
   \langle u_n^{\mathrm{II}}(-k)|\Theta|u_n^{\mathrm I}(k)\rangle=e^{-i\chi_{-k,n}} ,
$$

so the matrix $w(k)$ is a direct sum of small $2\times2$ matrices (block diagonal), and the two expressions above are the off-diagonal terms of the small matrices.

> **[$w$ is antisymmetric at the TRIMs]**
>
> At the TRIMs $k=0,\pi$, $w$ is antisymmetric: **because there $\chi_{k,n}$ and $\chi_{-k,n}$ are the same, while the $2\times2$ off-diagonal terms differ by a minus sign.**

Antisymmetric matrix $\to$ characterized by its **Pfaffian**:

$$
\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}=\exp\Big[i\sum_n(\chi_{\pi,n}-\chi_{0,n})\Big],\qquad
   \mathrm{Pf}\begin{pmatrix}0&e^{-i\chi_{0,n}}\\-e^{-i\chi_{0,n}}&0\end{pmatrix}=e^{-i\chi_{0,n}}
$$

(**an intrinsic property of the TRIM points**).

Hence

$$
P^{\mathrm I}=\int_0^\pi\frac{dk}{2\pi}A_k-\frac1{2\pi}\sum_n(\chi_{\pi,n}-\chi_{0,n})
   =\frac1{2\pi}\Big[\int_0^\pi dk\,A_k+i\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big].
$$

$P^{\mathrm{II}}$ has a similar expression:

$$
P^{\mathrm{II}}=\frac1{2\pi}\Big[\int_{-\pi}^0dk\,A_k-i\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big],\qquad
   \text{}P^{\mathrm{II}}=P^{\mathrm I}\text{ modulo an integer}.
$$

> **[Charge / time-reversal polarization]**
>
> charge polarization $P_\rho=P^{\mathrm I}+P^{\mathrm{II}}$; time-reversal polarization $P_\theta=P^{\mathrm I}-P^{\mathrm{II}}$.

$$
\begin{aligned}
P_\theta&=\frac1{2\pi}\Big[\int_0^\pi dk\,A_k-\int_{-\pi}^0dk\,A_k+2i\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big]\\
&=\frac1{2\pi i}\Big[\int_0^\pi dk\,\mathrm{Tr}[w^\dagger\nabla_kw]-2\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big],
\end{aligned}
$$

where

$$
\mathrm{Tr}[w^\dagger\nabla_kw]=\mathrm{Tr}\Big[\begin{pmatrix}0&e^{-i\chi_{-k,n}}\\-e^{i\chi_{k,n}}&0\end{pmatrix}\nabla_k\begin{pmatrix}0&-e^{-i\chi_{k,n}}\\e^{i\chi_{-k,n}}&0\end{pmatrix}\Big]
   =i\nabla_k\chi_{-k,n}-i\nabla_k\chi_{k,n} .
$$

**Using the unitarity of $w$, $w^\dagger=w^{-1}$**:

$$
\mathrm{Tr}[w^\dagger\nabla_kw]=\mathrm{Tr}[w^{-1}\nabla_kw]=\mathrm{Tr}[\nabla_k\ln w(k)]=\nabla_k\ln\det[w(k)] ,
$$

$$
\begin{aligned}
\Rightarrow\ P_\theta&=\frac1{2\pi i}\Big[\int_0^\pi dk\,\mathrm{Tr}[w^\dagger\nabla_kw]-2\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big]
=\frac1{2\pi i}\Big[\int_0^\pi dk\,\nabla_k\big(\ln\det[w(k)]\big)-2\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big]\\
&=\frac1{2\pi i}\Big[\ln\frac{\det(w(\pi))}{\det(w(0))}-2\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big].
\end{aligned}
$$

> **[$\mathbb Z_2$ index $P_\theta$]**
> 
> $$(-1)^{P_\theta}=\frac{\sqrt{\det(w(0))}}{\mathrm{Pf}(w(0))}\,\frac{\sqrt{\det(w(\pi))}}{\mathrm{Pf}(w(\pi))}=\mathrm{sgn}\big[\mathrm{Pf}(w(0))\,\mathrm{Pf}(w(\pi))\big]\qquad\big([\mathrm{Pf}(A)]^2=\det(A)\big)$$
>
> Here we see a gauge-$\chi_{k,n}$-invariant $\mathbb Z_2$-index $P_\theta$: since LHS $=\pm1$ while the right-hand side is a property of the wave-function space, $P_\theta$ modulo 2 is **independent of the choice of gauge**.
>

For a cyclic process $H(t+T)=H(t)$, we have

$$
H(t_1^*=0)=\Theta H(0)\Theta^{-1},\qquad H(t_2^*=T/2)=\Theta H(T/2)\Theta^{-1} .
$$

The change of time reversal polarization $P_\theta$ is gauge invariant:

$$
\nu=\big[P_\theta(T/2)-P_\theta(0)\big]\bmod2\qquad\text{({only meaningful across different gauges after mod 2})}.
$$

The $t_i^*$ of the cyclic process can be put in one-to-one correspondence with the TRIMs $\Gamma_i$, so that

> **[$\mathbb Z_2$ index (TRIM form)]**
> 
> $$(-1)^\nu=\prod_i\frac{\sqrt{\det[w(\Gamma_i)]}}{\mathrm{Pf}[w(\Gamma_i)]}$$
>
> $\nu=0$; $\to$ topologically trivial; $\to$ absence of Kramers degenerate edge state.
> 
> $\nu=1$; $\to$ topologically nontrivial; $\to$ presence of Kramers degenerate edge state.
>
> (bulk-edge correspondence)

edge $\to$ bulk $\to$ edge corresponds to the pump in a finite system (?)

## References

1.  Shun-Qing Shen（沈顺清）. *Topological Insulators: Dirac Equation in Condensed Matter*. Springer.
