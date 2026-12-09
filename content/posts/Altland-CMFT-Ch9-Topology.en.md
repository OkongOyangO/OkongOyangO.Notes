---
title: "🫡Topology in Quantum Field Theory (Altland CMPFT Chap. 9 Reading Report)"
date: 2022-06-19T13:48:19+08:00
draft: false
math: true
tags: ["Quantum Field Theory", "Topology", "Altland-Simons", "Reading Notes"]
categories: ["Physics Notes"]
---

Below are the slides I used for my end-of-term reading presentation in this semester's finite-temperature quantum field theory course～

<!--more-->

**Handwritten original (PDF):** [altland_ch9_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/altland_ch9/altland_ch9_handwritten.pdf)

**LaTeX typeset version (PDF):** [altland_ch9_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/altland_ch9/altland_ch9_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/530870173>

---

**Reading Presentation**  
**Topology in Quantum Field Theory**  
(Altland ‘CMPFT’ Chap. 9)  
Department of Physics, Tsinghua University, June 19, 2022

**Content.**

1.  Intro to Topology

2.  $\theta$-terms & Wess–Zumino terms

3.  Differential Geometry Theory

4.  Chern–Simons terms & FQHE

## 1　Intro to Topology

**Interesting Phenomena.**

![Figure 1](/posts/altland-cmft-ch9-topology/fig_1.png)

Quantum Hall Effect

The alignment chart of topological states of matter; content purist (must have long-range entanglement); content neutral (topological excitations alone are fine); content rebel (anything that uses topology is topological order).

Realization purist (must be quantum many-body); fractional quantum Hall effect; superfluids and the BKT transition; folding and looping of biological macromolecules.

Realization neutral (being condensed matter physics is enough); integer quantum Hall effect; topological insulators; classification of Fermi surfaces.

Realization rebel (other disciplines count too); cosmic strings; Earth's equatorial waves; humans are undoubtedly a topological state of matter ($\times$).

.

Topological Phase

**Homotopy Group.**

- Topological Equivalence

- Continuous Deformation

- Fundamental Group — Loop Paths

- Generalization to maps of $d$-dimension

> **[Homotopy group]**
>
> $\phi: S^d\to T$ is called the **$d$-th homotopy group** (homotopy group of order $d$), $\pi_d(T)$.

![Figure 2](/posts/altland-cmft-ch9-topology/fig_2.png)

![Figure 3](/posts/altland-cmft-ch9-topology/fig_3.png)

## 2　$\theta$-terms & Wess–Zumino terms

## 2.1　$\theta$-terms

**Particle on a ring.**

- Hamiltonian:

$$
\hat H=\frac12(-i\partial_\phi-A)^2,\qquad A=\Phi/\Phi_0 .
$$

- Eigenvalues & Eigenstates: $\psi(0)=\psi(2\pi)$,

$$
\psi_n(\phi)=\frac{1}{\sqrt{2\pi}}\exp(in\phi),\qquad \epsilon_n=\frac12\Big(n-\frac{\Phi}{\Phi_0}\Big)^2,\qquad n\in\mathbb Z .
$$

- Path Integral:

$$
\phi: S_1\to S_1,\quad \tau\mapsto\phi(\tau),\qquad \mathcal Z=\int_{\phi(\beta)-\phi(0)\in2\pi\mathbb Z} D\phi\, e^{-\int d\tau\, L(\phi,\dot\phi)},
$$

$$
\mathcal Z=\sum_W\int_{\phi(\beta)-\phi(0)=2\pi W} D\phi\, e^{-\int d\tau\, L(\phi,\dot\phi)} =\sum_W e^{2\pi iWA}\int_{\phi(\beta)-\phi(0)=2\pi W} D\phi\, e^{-\frac12\int d\tau\,\dot\phi^2}.
$$

![Figure 4](/posts/altland-cmft-ch9-topology/fig_4.png)

**Generalization.**

- **Topological Sectors**:

$$
\mathcal Z=\sum_{W\in G}\int D\phi_W\, e^{-S[\phi]}=\sum_{W\in G}e^{-F(W)}\int D\phi_W\, e^{-S_0[\phi]},\qquad S[\phi]=S_0[\phi]+S_{\mathrm{top}}[\phi].
$$

- Property of $F(W)$: $F(W_1+W_2)=F(W_1)+F(W_2)$. $\pi(M,T)\simeq\mathbb Z$, i.e. $W_i\in\mathbb Z$ are just numbers.

- $\theta$-terms:

> **[$\theta$-term]**
> 
> $$F[W]=i\theta W,\qquad S_{\mathrm{top}}[\phi]\equiv i\theta\int_0^\beta\frac{d\tau}{2\pi}\,\dot\phi=iW\theta .$$
>

![Figure 5](/posts/altland-cmft-ch9-topology/fig_5.png)

**Generalization to $\pi_2(S^2)$.**

- Compactified 2D space:

$$
\mathbf n: S^2\to S^2,\qquad \mathbf x\mapsto\mathbf n(\mathbf x),\qquad |\mathbf n|=1 .
$$

> **[Topological action on $\pi_2(S^2)$]**
> 
> $$S_{\mathrm{top}}[\mathbf n]=\frac{i\theta}{4\pi}\int dx_1\,dx_2\,\mathbf n\cdot(\partial_1\mathbf n\times\partial_2\mathbf n).$$
>

- Robustness:

$$
\delta S_{\mathrm{top}}[\mathbf n]=\frac{3i\theta}{4\pi}\int dx_1\,dx_2\,\epsilon^aR^a\mathbf n\cdot(\partial_1\mathbf n\times\partial_2\mathbf n).
$$

$$
\mathbf n^{(W)}:\ \mathbb R^2\to S^2,\qquad (x_1,x_2)\mapsto\Big(\phi=W\tan^{-1}\Big(\frac{x_2}{x_1}\Big),\ \theta=2\tan^{-1}\Big(\frac{a^2}{x_1^2+x_2^2}\Big)\Big),
$$

i.e. **skyrmions**.

![Figure 6](/posts/altland-cmft-ch9-topology/fig_6.png)

**Physical Consequences.**

- Analogous to an **instanton gas**:

![Figure 7](/posts/altland-cmft-ch9-topology/fig_7.png)

![Figure 8](/posts/altland-cmft-ch9-topology/fig_8.png)

Figure 3.4 Single-instanton configuration.

These phenomena are not limited to the one-dimensional example above. For a general $\pi(M,T)\simeq\mathbb Z$, instantons appear as "particles" ($W>0$) and "antiparticles" ($W<0$), and only the difference between the numbers of particles and antiparticles is a topological quantum number. General steps of an instanton analysis:

1.  Solve the mean-field equations and find the instantons / anti-instantons;

2.  Analyze the dilute instanton phase;

3.  Identify the correlations between instantons and examine when the dilute-gas assumption breaks down;

4.  If possible, understand the physics of the correlated instanton system.

## 2.2　Wess–Zumino terms

**Spin Path Integral.**

- Schur’s Lemma:

$$
\mathrm{id}=C\int dg\,|g\rangle\langle g|,\qquad \hat H=\mathbf B\cdot\hat{\mathbf S},
$$

$$
\mathcal Z=\lim_{N\to\infty}\int_{g_N=g_0}\prod_{i=0}^{N}dg_i\,\exp\Big[-\epsilon\sum_{i=0}^{N-1}\Big(-\frac{\langle g_{i+1}|g_i\rangle-\langle g_i|g_i\rangle}{\epsilon}+\langle g_{i+1}|\mathbf B\cdot\hat{\mathbf S}|g_i\rangle\Big)\Big].
$$

- **Spin Coherent State**:

$$
{}|\widetilde g(\phi,\theta,\psi)\rangle\equiv e^{-i\phi\hat S_3}e^{-i\theta\hat S_2}e^{-i\psi\hat S_3}|{\uparrow}\rangle .
$$

Here we introduce the gauge-independent part $|g\rangle$ of the state vector: $|\widetilde g\rangle\equiv|g\rangle\exp(-iS\psi)$, or equivalently $|g(\phi,\theta)\rangle\equiv e^{-i\phi\hat S_3}e^{-i\theta\hat S_2}|{\uparrow}\rangle$, and then substitute this representation into the path integral.

- Spin Path Integral:

$$
\mathcal Z=\int Dg\,\exp\Big[-\int_0^\beta d\tau\,\big(-\langle\partial_\tau g|g\rangle+\langle g|\mathbf B\cdot\hat{\mathbf S}|g\rangle\big)\Big],
$$

> **[Spin action]**
> 
> $$S[\theta,\phi]=S_B[\phi,\theta]+S_{\mathrm{top}}[\phi,\theta]=S\int_0^\beta d\tau\,\big[B\cos\theta+i(1-\cos\theta)\partial_\tau\phi\big].$$
>

![Figure 9](/posts/altland-cmft-ch9-topology/fig_9.png)

**Topology in Spin Path Integral.**

- Topological Action:

$$
S_{\mathrm{top}}[\phi,\theta]=iS\int_0^\beta d\tau\,\dot{\mathbf n}\cdot\mathbf A=iS\oint_\gamma d\mathbf n\cdot\mathbf A,\qquad \mathbf A=\frac{1-\cos\theta}{\sin\theta}\,\hat{\mathbf e}_\phi .
$$

$$
S_{\mathrm{top}}[\mathbf n]=iS\oint_\gamma d\mathbf n\cdot\mathbf A=iS\int_{A_{\gamma,n}}d\mathbf S\cdot(\nabla\times\mathbf A)=iS\int_{A_{\gamma,n}}d\mathbf S\cdot\mathbf e_r=iS\,A_{\gamma,n}.
$$

- Map: 1D $\to$ 2D (Different from $\theta$-terms).

- Spin Quantization:

$$
iS\int_{A_{\gamma,n}}d\mathbf S\cdot\mathbf B_m+iS\int_{A_{\gamma,s}}d\mathbf S\cdot\mathbf B_m=iS\int_{S^2}d\mathbf S\cdot\mathbf e_r=4\pi iS,
$$

> **[Spin quantization]**
> 
> $$\exp(4\pi iS)=1 .$$
>

![Figure 10](/posts/altland-cmft-ch9-topology/fig_10.png)

**Magnetic Moment Coupled to Fermions.**

- System Action:

$$
S[\psi,\mathbf n]=\int_0^\beta d\tau\,\bar\psi(\partial_\tau+\xi+\gamma\,\mathbf n\cdot\sigma)\psi,
$$

- Integration over fermion:

$$
S[\mathbf n]=-\operatorname{tr}\ln(\partial_\tau+\xi+\gamma\,\mathbf n\cdot\sigma).
$$

- Changing Variable:

$$
\mathbf n\cdot\sigma=(R\mathbf e_3)\cdot\sigma=U\sigma_3U^{-1},\qquad U=e^{-i\frac{\phi}{2}\sigma_3}e^{-i\frac{\theta}{2}\sigma_1}e^{-i\frac{\psi}{2}\sigma_3},
$$

$$
\begin{aligned} S[\mathbf n]\to S[U]&=-\operatorname{tr}\ln(\partial_\tau+\xi+\gamma U\sigma_3U^{-1})=-\operatorname{tr}\ln(U^{-1}\partial_\tau U+\xi+\gamma\sigma_3)\\ &=-\operatorname{tr}\ln(\partial_\tau+\xi+\gamma\sigma_3+U^{-1}\dot U), \end{aligned}
$$

- 1D $\to$ 2D: $|\epsilon\pm\gamma|\gg T$. 

> **[Wess–Zumino action]**
> 
> $$S[U]\big|_{\xi+\gamma\gg0\gg\xi-\gamma}\equiv S_{\mathrm{WZ}}[U]=-\frac12\int_0^\beta d\tau\,\operatorname{tr}(\sigma_3U^{-1}\dot U),$$
> 
> $$S_{\mathrm{WZ}}[\phi,\theta]=-\frac{i}{2}\int d\tau\,(1-\cos\theta)\partial_\tau\phi .$$
>

## 2.3　Summary

> **[$\theta$-terms vs. Wess–Zumino terms]**
>
> - $\theta$-terms:
>
>   - Same Dimensionality: $\dim M=\dim T$;
>
>   - Arbitrary Topological Phase (no constraint on $\theta$);
>
>   - Imaginary (Phase Factor).
>
> - Wess–Zumino terms:
>
>   - Different Dimensionality: $\dim M=\dim T-1$;
>
>   - Quantized Topological Phase (Coupling Constant);
>
>   - Imaginary (Phase Factor).

## 3　Differential Geometry Theory

## 3.1　Differential Geometry

- General Field:

$$
\phi: M\to T,\qquad z\mapsto\phi(z),
$$

- **Chart & Atlas**:

Choose subsets $U_i\subset T$ whose union $\bigcup_iU_i=T$ covers $T$. Then define coordinate maps $z_i: U_i\to V_i\subset\mathbb R^n$, which map each patch $U_i$ into $\mathbb R^n$, onto some open subset $V_i$; $z_i(p)\in\mathbb R^n$ is then the coordinate representation of the point $p\in T$. For this representation to be unique, we require $z_i$ to be invertible, and we require the transition maps

$$
z_i\circ z_j^{-1}:\ z_j(U_i\cap U_j)\to z_i(U_i\cap U_j)
$$

to be diffeomorphisms (invertible and differentiable).

![Figure 11](/posts/altland-cmft-ch9-topology/fig_11.png)

- **Tangent Vector**:

$$
\mathbf v_p^\gamma(f)\equiv d_s\big|_{s=0}f(\gamma(s)).
$$

- **Tangent Space**: All paths, $T_pT$.

- Components and Basis:

$$
\mathbf v^\gamma(f)=d_s\big|_{s=0}f(z^{-1}\circ z\circ\gamma(s))\equiv\sum_{i=1}^n\partial_if\,v_i^\gamma,\qquad v_i=\mathbf v(z^i),\qquad \forall f\in\mathcal C(U):\ \mathbf e_i(f)\equiv\partial_if .
$$

- **Tangent Bundle**: the union of all local tangent spaces, $TT\equiv\bigcup_{p\in T}T_pT$.

- **Vector Field**:

$$
\mathbf v: T\to TT,\qquad p\mapsto(p,\mathbf v_p),
$$

![Figure 12](/posts/altland-cmft-ch9-topology/fig_12.png)

- **Differential Form: 1-form**

$$
\omega_p:\ T_pT\to\mathbb R,\qquad df_p(\mathbf v_p)\equiv\mathbf v_p(f). \qquad\qquad \begin{aligned} \omega:\ TT&\ \to\ \Lambda^0(T),\\ \mathbf v&\ \to\ \omega(\mathbf v), \end{aligned}
$$

![Figure 13](/posts/altland-cmft-ch9-topology/fig_13.png)

- **Components and Basis:** $\omega=f_i\,dz^i,\qquad f_i=\omega(\mathbf e_i)$.

- **$r$-form:**

$$
\omega:\ \underbrace{TT\times\cdots\times TT}_{r}\ \to\ \Lambda^0(T),\qquad (\mathbf v_1,\dots,\mathbf v_r)\ \mapsto\ \omega(\mathbf v_1,\dots,\mathbf v_r).
$$

- **Exterior Derivative:**

$$
d\omega\equiv\partial_j\,\omega_{I_1,\dots,I_p}\,dz^j\wedge dz^{I_1}\wedge\cdots\wedge dz^{I_p},
$$

- **Components and Basis:** coordinate representation

$$
\omega=\frac{1}{p!}\,\omega_{i_1,\dots,i_p}\,dz^{i_1}\wedge\cdots\wedge dz^{i_p},
$$

- **Exterior Product:**

$$
(\omega\wedge\xi)(\mathbf v_1,\dots,\mathbf v_{p+q})\equiv\frac{1}{p!\,q!}\sum_S\operatorname{sgn}(S)\, \omega(\mathbf v_{S(1)},\dots,\mathbf v_{S(p)})\,\xi(\mathbf v_{S(p+1)},\dots,\mathbf v_{S(p+q)}).
$$

- **Volume Element:** top-dimensional form $\omega\in\Lambda^n(T)$.

![Figure 14](/posts/altland-cmft-ch9-topology/fig_14.png)

- **Closed & Exact Form:**

$$
{exact}\ \text{if}\ \omega=d\xi,\qquad\qquad {closed}\ \text{if}\ d\omega=0.
$$

- **Tangent Mapping & PullBack:**

$$
\begin{aligned} \phi_*:\ TM&\ \to\ TT,\\ \mathbf v&\ \to\ \phi_*(\mathbf v). \end{aligned} \qquad\qquad \begin{aligned} \phi^*:\ \Lambda(T)&\ \to\ \Lambda(M),\\ \omega&\ \mapsto\ \phi^*(\omega)\equiv\omega\circ\phi_*. \end{aligned}
$$

![Figure 15](/posts/altland-cmft-ch9-topology/fig_15.png)

- **Integration on Manifold:** $\displaystyle\int_U\omega\equiv\int_V\big(z^{-1}\big)^{*}\omega.$

- **Diffeomorphism:** $\displaystyle\int_{U_2}\omega=\int_{U_1}\phi^*\omega.$ 

## 3.2　Emergent $\theta$-terms

- **Same dimensionality:** base and field manifolds of equal dimensionality $\dim M=\dim T=d$,

> **[Topological ($\theta$-)term]**
> 
> $$S_{\mathrm{top}}[\phi]=i\theta\int_M\phi^*\omega ,$$
>
> $\phi^*\omega$ is a top-dimensional form on $M$.
>

- A trivial field configuration $\phi_0(x\in M)=\text{const.}\ \Longrightarrow\ \phi_0^*\omega=0$.

- $\phi=\phi_1$ is a diffeomorphism

$$
\ \Longrightarrow\
\displaystyle S_{\mathrm{top}}[\phi_1]=i\theta\int_M\phi_1^*\omega\overset{(9.35)}{=}i\theta\int_T\omega=1\times i\theta .
$$

<!-- -->

- **Arbitrary Topological Phase:**

- **Imaginary** (Phase Factor).

## 3.3　Emergent Wess–Zumino terms

- **$\dim M=\dim T-1$:**

  - **Stokes’ Theorem:** $\displaystyle\int_C d\omega=\int_{\partial C}\omega .$

$$
\omega=d\kappa_+\ \ \text{everywhere except for the south pole.}
$$

- **Dimensional Extension:**

$$
\phi:\ M=S^d\ \to\ \Gamma_N\subset S^{d+1}=T,\qquad \tilde\phi:\ S^{d+1}_{\mathrm N}\ \to\ S^{d+1},
$$

$$
S_{\mathrm{WZ}}[\phi]=iC\int_{S^{d+1}_{\mathrm N}}\tilde\phi^*\omega ,
$$

![Figure 16](/posts/altland-cmft-ch9-topology/fig_16.png)

$$
S_{\mathrm{WZ}}[\phi]=iC\int_{S^{d+1}_{\mathrm N}}\tilde\phi^*d\kappa_{\mathrm N} =iC\int_{S^{d+1}_{\mathrm N}}d(\tilde\phi^*\kappa_{\mathrm N}) =iC\int_{M=S^d}\tilde\phi^*\kappa_{\mathrm N} =iC\int_M\phi^*\kappa_{\mathrm N}.
$$

- **Dimensional Extension:**

$$
S'_{\mathrm{WZ}}[\phi]\equiv-iC\int_{S^{d+1}_{\mathrm S}}\tilde\phi^*\omega ,
$$

- **Quantized Coupling Const:**

$$
S_{\mathrm{WZ}}[\phi]-S'_{\mathrm{WZ}}[\phi] =iC\int_{S^{d+1}_{\mathrm S}}\tilde\phi^*\omega+iC\int_{S^{d+1}_{\mathrm N}}\tilde\phi^*\omega =iC\int_{S^{d+1}}\tilde\phi^*\omega=iCW,
$$

> **[Quantized WZ coupling]**
> 
> $$C=2\pi k,\qquad k\in\mathbb Z .$$
>

- **Imaginary** (Phase Factor).

## 4　Chern–Simons terms & FQHE

## 4.1　Effective Field Theory for IQHE

- **Effective Field Theory:**

$$
\begin{aligned} e^{iS_{\mathrm{eff}}[A]} &=\int D[c]\,D[c^\dagger]\;e^{\,i\int dt\left[\sum_{m\alpha}c^\dagger_{m\alpha}(i\partial_t)c_{m\alpha}-H[A]\right]}\\ &=\int D[c]\,D[c^\dagger]\;e^{\,i\int dt\left[\sum_{m\alpha}c^\dagger_{m\alpha}(i\partial_t)c_{m\alpha}-H_0[c,c^\dagger]\right]+\int d^dx\;j\cdot A}\\ &=\operatorname{Det}\Big[(i\partial_t-A_{0m})\,\delta^{\alpha\beta}_{mn}-h^{\alpha\beta}_{mn}e^{iA_{mn}}\Big] \end{aligned}
$$

with the lattice Hamiltonian

$$
H[A]=\sum_{m,n}\Big(c^\dagger_{m\alpha}h^{\alpha\beta}_{mn}e^{iA_{mn}}c_{n\beta}+\text{h.c.}\Big)+\sum_m A_{0m}c^\dagger_{m\alpha}c_{m\alpha}.
$$

$$
j^\mu=\frac{C_1}{2\pi}\,\epsilon^{\mu\nu\tau}\partial_\nu A_\tau \quad\Longrightarrow\quad S_{\mathrm{eff}}=\frac{C_1}{4\pi}\int d^2x\int dt\,A_\mu\epsilon^{\mu\nu\tau}\partial_\nu A_\tau .
$$

- **Chern–Simons terms in 4D:**

$$
S_{\mathrm{eff}}=\frac{C_2}{24\pi^2}\int d^4x\,dt\;\epsilon^{\mu\nu\rho\sigma\tau}A_\mu\partial_\nu A_\rho\partial_\sigma A_\tau \quad\Longrightarrow\quad j_w=\frac{C_2}{4\pi^2}B_zE_z .
$$

## 4.2　Composite Fermions

- **Main Plateau:** $\nu=1/m$, $m$ odd.

![Figure 17](/posts/altland-cmft-ch9-topology/fig_17.png)

- **Construction for Eff. F.T.**

$$
\begin{aligned} \hat H_0&=\int d^2x\,a^\dagger(\mathbf x)\left[\frac{1}{2m}(-i\partial_{\mathbf x}+\mathbf A_{\mathrm{ext}})^2+V(\mathbf x)\right]a(\mathbf x),\\ H_{\mathrm{int}}&=\frac12\int d^2x\,d^2x'\,(\hat\rho(\mathbf x)-\hat\rho_0)\,V(\mathbf x-\mathbf x')\,(\hat\rho(\mathbf x')-\hat\rho_0). \end{aligned}
$$

- **Bare $e^-$ picture:** no good.

- **Winding Phase:**

$$
\Psi(\mathbf x_1,\dots,\mathbf x_N)\to\Psi(\mathbf x_1,\dots,\mathbf x_N)\exp\Big[-2is\sum_{i< j}\arg(\mathbf x_i-\mathbf x_j)\Big],
$$

![Figure 18](/posts/altland-cmft-ch9-topology/fig_18.png)

$$
\mathbf a=-2s\,\partial_{\mathbf x}\sum_i\arg(\mathbf x-\mathbf x_i) =-2s\sum_i\frac{(x_1-x_{i,1})\mathbf e_2-(x_2-x_{i,2})\mathbf e_1}{|\mathbf x-\mathbf x_i|^2},
$$

$$
b=\epsilon^{ij}\partial_{x_i}a_j=-4\pi s\sum_i\delta(\mathbf x-\mathbf x_i).
$$

## 4.3　Construction for Eff. F.T.

- **Gauge Transformation in 2nd Quantization Regime:**

$$
a^\dagger(\mathbf x)\to a^\dagger(\mathbf x)\exp\left[-2is\int d^2x'\,\arg(\mathbf x-\mathbf x')\,\hat\rho(\mathbf x')\right]
$$

$$
\hat H_0\to\int d^2x\,a^\dagger(\mathbf x)\left[\frac{1}{2m}(-i\partial_{\mathbf x}+\hat{\mathbf A})^2+V(\mathbf x)\right]a(\mathbf x), \qquad \hat{\mathbf A}=\mathbf A_{\mathrm{ext}}+\hat{\mathbf a}
$$

- **Add Vector Field Path Integral:** $1=\mathcal N\int D\mathbf a_\perp\prod_{\mathbf x,t}\delta\big(b(\mathbf x,t)+4\pi s\rho(\mathbf x,t)\big)$

$$
\begin{aligned} \mathcal Z&=\mathcal N\int D(\bar\psi,\psi)\,D\mathbf a_\perp\prod_{\mathbf x,t}\delta\big(b(\mathbf x,t)+4\pi s\rho(\mathbf x,t)\big) \exp\big(-S[\bar\psi,\psi,\mathbf a_\perp]\big)\\ &=\mathcal N\int D(\bar\psi,\psi)\,D\mathbf a_\perp\,D\phi\, \exp\left(iS[\bar\psi,\psi,\mathbf a_\perp]-i\int d^2x\,dt\,\phi\left(\frac{b}{4\pi s}+\rho\right)\right)\\ &\equiv\mathcal N\int D(\bar\psi,\psi)\,D\mathbf a_\perp\,D\phi\, \exp\left(iS_{\mathrm{CF}}[\psi,\bar\psi,\mathbf a_\perp,\phi]+i\frac{\theta}{2}S_{\mathrm{CS}}[\mathbf a_\perp,\phi]\right), \end{aligned}
$$

- **Gauge Invariance of Chern–Simons term:**

$$
S_{\mathrm{CF}}[\psi,\bar\psi,a_\perp]=\int d^2x\,dt\,\bar\psi\left(i\partial_t+\mu-\phi+\frac{1}{2m}(-i\partial_{\mathbf x}+\mathbf A)^2-V\right)\psi+S_{\mathrm{int}}[\bar\psi,\psi],
$$

$$
S_{\mathrm{CS}}[a_\perp]=-\int d^2x\,dt\,\phi\,\epsilon_{ij}\partial_ia_{\perp,j}, \quad\Longrightarrow\quad S_{\mathrm{CS}}[a]=-\int d^3x\,\epsilon_{\mu\nu\sigma}a_\mu\partial_\nu a_\sigma .
$$

- **Gauge Invariant Partition Function:**

$$
\mathcal Z=\mathcal N\int D(\bar\psi,\psi)\,Da\,\exp\left(iS_{\mathrm{CF}}[\bar\psi,\psi,a]+i\frac{\theta}{4}S_{\mathrm{CS}}[a]\right),
$$

$$
S_{\mathrm{CF}}[\psi,\bar\psi,a]=\int d^3x\,\bar\psi\left(i\partial_0+\mu-\phi+\frac{1}{2m}(-i\partial_{\mathbf x}+\mathbf A_{\mathrm{ext}}-\mathbf a)^2-V\right)\psi+S_{\mathrm{int}}[\bar\psi,\psi],
$$

> **[Chern–Simons action]**
> 
> $$S_{\mathrm{CS}}[a]=-\int d^3x\;\epsilon_{\mu\nu\sigma}a_\mu\partial_\nu a_\sigma .$$
>

## 4.4　Particle Exchange Statistics

- **Relative Phase of** (i) $x^1\to x^1,\ x^2\to x^2$  and  (ii) $x^1\to x^2,\ x^2\to x^1$:

$$
\kappa(\phi)=\exp(i\psi\phi),
$$

$\psi$: **exchange phase**; $\phi$: **relative configuration angle**.

- **Motivation to Explore Anyon:**

  - Doesn’t exist in 3D

  - Related to High-$T_c$ Superconductor

  - Fractionalized statistics in quasi-1D Systems

<!-- -->

- **Transition Amplitude:** $\langle y^1,y^2|\hat U(t_{\mathrm f},t_{\mathrm i})|y^1,y^2\rangle$

- **Real-time P.I.**

$$
\mathcal Z=\int Da\,D\phi\,\exp\left[iS_0[\phi]+i\int d^3x\,j_\mu a^\mu+\frac{i\theta}{4}S_{\mathrm{CS}}[a]\right],
$$

- **Gauge Fixing:** $\alpha\int d^3x\,(\partial_\mu a_\mu)^2,\qquad \alpha\to\infty$  

- **Integrate out a field:**

$$
\langle a_\mu(q)a_\nu(q')\rangle_a=\frac{2}{\theta}\,\frac{\epsilon_{\mu\nu\sigma}q_\sigma}{q^2}\,\delta_{q+q'}
$$

$$
\begin{aligned} \mathcal Z&=\int D(\mathbf x^1,\mathbf x^2)\,\exp\left[-S_0[\phi]+\frac12\int d^3x\,d^3x'\,j_\mu(x)j_\nu(x')\,\langle a_\mu(x)a_\nu(x')\rangle_a\right]\\ &=\int D(\mathbf x^1,\mathbf x^2)\,\exp\left[-S_0[\phi]+\frac12\sum_{qq'}j_\mu(q)j_\nu(q')\,\langle a_\mu(q)a_\nu(q')\rangle_a\right]\\ &=\int D(\mathbf x^1,\mathbf x^2)\,\exp\left[-S_0[\phi]+\frac{\epsilon_{\mu\nu\sigma}}{\theta}\sum_q j_\mu(q)\frac{q_\sigma}{q^2}j_\nu(-q)\right]. \end{aligned}
$$

- **Redefinition of current:**

$$
\tilde j_\mu\equiv-ij_\mu=\partial_\tau\sum_{a=1,2}x^a_\mu(\tau)\,\delta\big(x_1-x^a_1(\tau)\big)\,\delta\big(x_2-x^a_2(\tau)\big),
$$

- **Magnetic Field of the current** (the "magnetic field" of the current):

$$
b_\mu=-i\epsilon_{\mu\nu\sigma}\frac{q_\nu}{q^2}\,\tilde j_\sigma .
$$

- **Topological Action**:

$$
\begin{aligned} S_{\rm top}[x^1,x^2] &=-\frac{i}{\theta}\sum_{aa'}\int d^3x\,\tilde j^a_\mu(x)\,b^{a'}_\mu(x) =-\frac{i}{\theta}\sum_{aa'}\int d\tau\,\frac{dx^a(\tau)}{d\tau}\cdot b^{a'}(x)\\ &=-\frac{i}{\theta}\sum_{aa'}\oint_{\gamma^a}ds\cdot b^{a'} =-\frac{i}{\theta}\sum_{aa'}\int_{S^a}dS\cdot\operatorname{curl}b^{a'} =-\frac{i}{\theta}\sum_{aa'}\int_{S^a}dS\,\tilde j^{a'}\\ &=-\frac{2i}{\theta}\,I(\gamma^a,\gamma^{a'}) . \end{aligned}
$$

![Figure 19](/posts/altland-cmft-ch9-topology/fig_19.png)

![Figure 20](/posts/altland-cmft-ch9-topology/fig_20.png)

- **Winding number of Worldlines $\Rightarrow$ Topological Phase** (the winding number of the worldlines gives the topological phase)

- **$n$ particles $\Rightarrow$ anyon statistics in FQHE** (generalizing to $n$ particles, i.e. anyon statistics in the FQHE)

The amplitude for one particle to wind $n$ times around the other acquires the phase $\kappa(2\pi n)=e^{2\pi in\psi}$, where $\psi=1/(\pi\theta)$; hence the Chern–Simons action precisely records the exchange phase of the anyons. The two-particle analysis generalizes directly to $N$ particles, or to the full coherent-state field integral. For the Chern–Simons field theory of the FQHE, $\theta=(2\pi s)^{-1}$, i.e. fermions are transformed into (composite) fermions; in general, tuning $\theta$ gives any form of exchange statistics.

## 4.5　FQHE Plateau

- **Hubbard–Stratonovich Transformation**:

$$
e^{-\hat\rho_mV_{mn}\hat\rho_n} =\underbrace{\int D\phi\;e^{-\frac14\phi_mV^{-1}_{mn}\phi_n}}_{1}\;e^{-\hat\rho_mV_{mn}\hat\rho_n},
$$

- **Shift**: $\phi_m\to\phi_m+2i(V\hat\rho)_m$,

$$
\exp\left[-\hat\rho_mV_{mn}\hat\rho_n\right]=\int D\phi\,\exp\left[-\frac14\phi_mV^{-1}_{mn}\phi_n-i\phi_m\hat\rho_m\right],
$$

- **Density Channel**:

$$
e^{iS_{\rm int}[\bar\psi,\psi]}=\int D\sigma\; e^{\frac i2\int d^3x\,d^3x'\,\sigma(x)\left[V^{-1}(\mathbf x-\mathbf x')\delta(x_0-x_0')\right]\sigma(x') +i\int d^3x\,(\hat\rho(x)-\rho_0)\sigma(x)},
$$

![Figure 21](/posts/altland-cmft-ch9-topology/fig_21.png)

- **Integrate out Fermionic Field**:

$$
\begin{aligned} S[a,\sigma]=&-i\,\mathrm{tr}\ln\left[i\partial_0+\mu-\phi-\sigma+\frac1{2m}(-i\nabla+\mathbf A)^2-V\right]-\rho_0\int d^3x\,\sigma(x)\\ &+\frac12\int d^3x\,d^3x'\,\sigma(x)V^{-1}(\mathbf x-\mathbf x')\delta(x_0-x_0')\sigma(x')+\frac\theta4S_{\rm CS}[a]. \end{aligned}
$$

## 4.6　FQHE — Mean Field (0th order) Analysis

- **Mean-Field Configuration**:

$$
\left.\frac{\delta S[a,\sigma]}{\delta a_\mu(x)}\right|_{\bar\sigma,\bar a}=\left.\frac{\delta S[a,\sigma]}{\delta\sigma(x)}\right|_{\bar\sigma,\bar a}=0.
$$

$$
\rho[\bar a,\bar\sigma]=\frac1{4\pi s}\,\bar b,\qquad \sigma(x)=-\int d^2x'\,V(\mathbf x-\mathbf x')\,\bigl(\rho[\bar a,\bar\sigma](x')-\rho_0\bigr)\Big|_{x_0'=x_0},
$$

$$
\rho[a,\sigma](x)=i\left(i\partial_0+\mu-\phi-\sigma+\tfrac1{2m}(-i\nabla+\mathbf A)^2-V\right)^{-1}(x,x)
$$

- **Homogeneous Solution**, where $\hat{\mathbf A}=\mathbf A_{\rm ext}+\hat{\mathbf a}$:

$$
\rho[\bar a,0]=\rho_0=\text{const.},\qquad \sigma=\phi=0,\qquad \bar b=4\pi s\rho_0,\qquad \mathbf a=2s\nu\mathbf A_{\rm ext}.
$$

<!-- -->

- **Effective Magnetic Field**: $B=B_{\rm ext}-b$, where $b=4\pi sNL^{-2}$,

- **Landau Level of CFs**: $\nu_{\rm eff}=p$, i.e. $\Phi_{\rm eff}=2\pi N/p$, where $\Phi_{\rm eff}=BL^2$,

- **FQHE Plateau**:

> **[FQHE plateau]**
> 
> $$\nu=\frac{2\pi N}{B_{\rm ext}L^2}=\frac{p}{2sp+1},$$
>

- **Fractional Charge**:

$$
\mathcal O(x,x')\equiv\bigl\langle\bar\psi(x)\psi(x')\bigr\rangle,\qquad \text{AB Phase}\quad \phi_\gamma\equiv-q_{\rm eff}\oint_\gamma dx_\mu\,A^\mu_{\rm ext},
$$

$$
\mathbf a_{\rm ext}=2s\nu\mathbf A_{\rm ext},\qquad \hat{\mathbf A}=\mathbf A_{\rm ext}+\hat{\mathbf a}.
$$

The propagator at the mean-field level:

$$
\begin{aligned} \mathcal O(x,x')&=\left\langle\langle x|\bigl(i\partial_0+\mu-\phi-\sigma+\tfrac1{2m}(-i\nabla+\mathbf A)^2-V\bigr)^{-1}|x'\rangle\right\rangle_{a,\sigma}\\ &=\bigl\langle\langle\mathbf x|U(t,t')|\mathbf x'\rangle\bigr\rangle_{a,\sigma}\\ &=\left\langle\int_{\substack{x(t)=x\\x(t')=x'}}Dx\,\exp\left[iS_0[x,\sigma]-i\int dt\,(\phi-\mathbf A\cdot\dot{\mathbf x})\right]\right\rangle_{a,\sigma}\\ &\overset{\rm MF}{\approx}\ \text{const.}\times\int_{\substack{x(t)=x\\x(t')=x'}}Dx\,\exp\left[iS_0[x,0]-iq_{\rm eff}\int d\mathbf x\cdot\mathbf A_{\rm ext}\right]. \end{aligned}
$$

> **[Effective charge]**
> 
> $$q_{\rm eff}=1-2s\nu=\frac1{1+2sp},$$
>

## 4.7　FQHE — Fluctuation (Quadratic) Analysis

- Shifting $a\to\bar a+a$ and $\sigma\to\bar\sigma+\sigma$, our goal is to expand the action to second order.

- **Calculating Eff. F.T.**:

$$
S[a,\sigma]=S[a]-\frac\theta2\int d^3x\,\sigma(x)b(x)+\frac12\int d^3x\,d^3x'\,\sigma(x)V^{-1}(\mathbf x-\mathbf x')\delta(x_0-x_0')\sigma(x').
$$

$S_{\rm CS}[a]\to S_{\rm CS}[a]-2\int d^3x\,\sigma b$, so that the total $\sigma$-expansion of the action now reads

$$
S[a,\sigma]\ \xrightarrow{\ \int D\sigma\ }\ S[a]+\frac12\int d^3x\,d^3x'\,b(x)V(\mathbf x-\mathbf x')\delta(x_0-x_0')b(x').
$$

$$
S[a,A']\equiv S_{\rm CF}[\bar a+a+A']+\frac\theta4S_{\rm CS}[\bar a+a],
$$

$$
S_{\rm CF}[a]=-i\,\mathrm{tr}\ln\left(i\partial_0+\mu-a_0-\frac1{2m}(-i\nabla-\mathbf a)^2-V\right)
$$

<!-- -->

- **Expansion with respect to ext. field**:

$$
S[a,A']\equiv\sum_nS^{(n)}[a,A'],\qquad K_{\mu\nu}(x,x')=\left.\frac{\delta^2S_{\rm CF}[a]}{\delta a_\mu(x)\delta a_\nu(x')}\right|_{a=\bar a},
$$

$$
S^{(2)}[a,A']=\frac12\int d^3x\,d^3x'\,(a+A')_\mu(x)K_{\mu\nu}(x,x')(a+A')_\nu(x')+\frac\theta4S_{\rm CS}[a],
$$

- **Expansion with respect to grad. of field**: $S^{(2)}[a,A']=\sum_{l=0}^{\infty}S^{(2,l)}[a,A']$, where $S^{(2,l)}[a,A']$ is of $l$th order in derivatives $(\partial_0,\partial_x)$.

$$
S^{(2,1)}[A']\sim A'_\mu(q)\,\frac{q^\mu q^\nu-q^2}{Dq^2+i\omega}\,A'_\nu(-q),\qquad S^{(2,1)}[a,A']=c\,S_{\rm CS}[a+A']+\frac\theta4S_{\rm CS}[a],
$$

- **Linear Response**:

$$
K_{\mu\nu}(q)=-i2c\,\epsilon_{\mu\sigma\nu}q_\sigma+\mathcal O(q^2),\qquad \sigma^0_{12}=-i\lim_{\omega\to0}\omega^{-1}K_{12}(\omega,\mathbf q).
$$

<!-- -->

- **Final Eff. F.T.**:

$$
\begin{aligned} &c_1S[a+b]+c_2S[a]\ \xrightarrow{\ \int Da\ }\ \left(c_1^{-1}+c_2^{-1}\right)^{-1}S[b]\\ \Longrightarrow\quad &S^{(2,1)}[a,A']\ \xrightarrow{\ \int Da\ }\ S_{\rm eff}[A']\equiv\frac{\sigma_{12}}2S_{\rm CS}[A'], \end{aligned}
$$

$$
\sigma_{12}\equiv\left(\frac1{\sigma^0_{12}}+\frac2\theta\right)^{-1},\qquad \theta=1/2\pi s\ \text{ and }\ \sigma^0_{12}=p/2\pi,
$$

- **Fractional Quantum Hall Conductance**:

> **[Fractional quantum Hall conductance]**
> 
> $$\sigma_{12}=\frac1{2\pi}\,\frac{p}{1+2sp},$$
>

## 4.8　FQHE — Laughlin Wave Function

- $\nu=1$: $H=-\dfrac1{2m}\left(\nabla-iq_e\boldsymbol A\right)^2$, $\boldsymbol A=B/2\,(-y,x)$.

- 1-body w.f. (single-particle wave function):

$$
\Psi_n=\mathrm e^{-|z|^2/4l_B^2}\left(\partial_z-\frac1{2l_B^2}\bar z\right)^nf(z)
$$

- Orbital radius:

$$
r_m=\sqrt{2m}\,l_B,\qquad \psi_m=\sqrt{N_m}\,z^m\mathrm e^{-|z|^2/4l_B^2}
$$

![Figure 22](/posts/altland-cmft-ch9-topology/fig_22.png)

- n-body w.f. ($N$-body wave function, $\nu=1$):

$$
\Psi(z_1,\cdots,z_N)= \begin{vmatrix}1&1&\cdots\\ z_1&z_2&\cdots\\ (z_1)^2&(z_2)^2&\cdots\\ \vdots&\vdots&\vdots\end{vmatrix} \mathrm e^{-|z|^2/4l_B^2}=\prod_{i< j}(z_i-z_j)\,\mathrm e^{-|z|^2/4l_B^2}.
$$

![Figure 23](/posts/altland-cmft-ch9-topology/fig_23.png)

- **Laughlin wave function** (Laughlin w.f.):

> **[Laughlin wave function]**
> 
> $$\Psi_m=\prod_{i< j}(z_i-z_j)^m\,\mathrm e^{-|z|^2/4l_B^2}$$
>

- Highest order of $z_i$: $m(N-1)$,

$$
r_m=\sqrt{2\times m(N-1)}\,l_B=\sqrt m\,r_1,
$$

- Number of Flux Quanta: $m$ times larger $\Rightarrow\nu=1/m$.

- Fractional Charge of Hole Excitation:

$$
\Psi^h\propto\prod_i(\xi-z_i)\,\Psi_m,
$$

- Only $m$ holes $=$ removing 1 $e^-$ at $\xi$.

## References

1. A. Altland, B. D. Simons, *Condensed Matter Field Theory*.

2. D. Tong, *The Quantum Hall Effect*, TIFR Infosys Lectures.

3. Xiao-Gang Wen（文小刚），*Theory of Quantum Many-Body Systems*（《量子多体理论》）.
