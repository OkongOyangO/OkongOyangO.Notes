---
title: "🤠Finite-Temperature QFT Note (9) | Collective Excitations and Spontaneous Symmetry Breaking in Plasmas, BEC and BCS"
date: 2022-05-20T22:22:47+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

I've been slacking off for several weeks. May 20th (Chinese "I love you" day) has nothing to do with me anyway, so I might as well post an update.

<!--more-->

The first half takes the thermal Green's functions computed in earlier chapters, namely the Hot QED one obtained with the Hard Thermal Loop Approximation and the one for a weakly interacting Bose field obtained from perturbation theory, and, using the Matsubara Formalism of the previous section, analytically continues them to Retarded Green's functions. Analyzing the dispersion of their poles then gives the various properties of the collective excitations of these systems. In Hot QED the photon differs from the zero-temperature photon: it acquires an extra longitudinal degree of freedom, i.e. plasmons, and the fermions have the corresponding plasmino excitations. In the BEC system, because the system undergoes global U(1) symmetry breaking, a gapless Goldstone mode with linear dispersion appears, which is also the origin of superfluidity; BCS superconductivity can in turn be viewed as a BEC of Cooper pairs, which are composite bosons.

The second half is the spontaneous symmetry breaking part of the phase-transition theory in the last Section. By separating the nonzero expectation value of the field (which describes the degree of spontaneous symmetry breaking, i.e. the order parameter) from the quantum fluctuations, and then doing the path integral over the quantum-fluctuation part, one obtains an effective potential that depends only on the order parameter (and on the temperature T). By the Laplace Method, in the thermodynamic limit the path integral over the order parameter (by now only a one-dimensional integral) puts the system at the minimum of the effective potential. The derivation of the effective potential is completely rigorous (unless the order parameter is chosen incorrectly), so an exact solution for the effective potential fully determines the phase-transition properties of the system. The familiar Landau Theory in fact expands the effective potential into a function of the order parameter up to 2nd and 4th order, $\mathcal{V}_{eff}(\varphi) \approx V_0 + \frac{1}{2} \alpha (T) \varphi^2 + \frac{1}{4} \beta(T) \varphi^4$, which gives a universality class of mean-field theory; for example, the critical exponent of the models in this class is $\beta \equiv 1/2$. The second subsection introduces another, equivalent way of introducing the effective potential via the generating functional; this method is more general and can analyze systems that form spatially dependent order, e.g. the case $\varphi = \varphi (X)$.

![](/posts/finite-temperature-qft-note-9/intro_2.jpg)

Here are the notes:

**Handwritten original (PDF):** [ftqft_09_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_09/ftqft_09_handwritten.pdf)

**LaTeX typeset version (PDF):** [ftqft_09_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_09/ftqft_09_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/517627086>

---

## 5.4　Collective Excitations in Hot QED

Now we study the collective excitations in hot QED, starting with the photon mode.

$\Delta^{\mu\nu}(Q)$ can be obtained from the generating functional:

$$
Z[J]=\int\!\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,\mathcal D\bar C\,\mathcal DC\;\exp\Big[\int_X(\mathcal L_{\text{eff}}+J_\mu A^\mu)\Big],
$$

$$
\Delta^{\mu\nu}(\tau,\vec x;\tau',\vec x')=\frac{\delta^2W[J]}{\delta J_\mu(\tau,\vec x)\,\delta J_\nu(\tau',\vec x')}\bigg|_{J=0},\qquad
\Delta^{-1}_{\mu\nu}(Q)=\Delta^{-1}_{0,\mu\nu}(Q)+\Pi_{\mu\nu}(Q).
$$

Decompose into the longitudinal / transverse directions: $\Pi^{\mu\nu}(Q)=\Pi_T(Q)P_T^{\mu\nu}+\Pi_L(Q)P_L^{\mu\nu}$,

$$
\Rightarrow\quad\Delta^{\mu\nu}(Q)=\frac{P_T^{\mu\nu}}{Q^2+\Pi_T(Q)}+\frac{P_L^{\mu\nu}}{Q^2+\Pi_L(Q)}+\xi\frac{E^{\mu\nu}}{Q^2}.
$$

**HTL approximation**:

> **[HTL self-energy]**
> 
> $$\begin{cases} \Pi_T(Q)=-\dfrac{m_E^2}{2}\dfrac{q_0}{q}\Big[\Big(1-\dfrac{q_0^2}{q^2}\Big)H\Big(\dfrac{q_0}{q}\Big)+\dfrac{q_0}{q}\Big],\\[10pt] \Pi_L(Q)=-m_E^2\Big(1-\dfrac{q_0^2}{q^2}\Big)\Big[1-\dfrac{q_0}{q}H\Big(\dfrac{q_0}{q}\Big)\Big], \end{cases} \qquad H(x)=\frac12\ln\frac{x+1}{x-1},$$
>
> $q_0=-i\omega_l$, $\omega_l=2l\pi T$, $q=|\vec q|$, $m_E^2=e^2T^2/3$.
>

The above is the **thermal GF**; via $q_0=-i\omega_l\to\omega+i\epsilon$ we get the **retarded GF**.

$$
H(x+i\delta)=\frac12\ln\frac{x+i\delta+1}{x+i\delta-1}=\frac12\ln\Big|\frac{x+1}{x-1}\Big|-i\frac\pi2\theta(1-x^2),
$$

and hence

$$
H\Big(\frac{\omega+i\epsilon}{q}\Big)=\frac12\ln\Big|\frac{\omega+q}{\omega-q}\Big|-i\frac\pi2\theta(q^2-\omega^2).
$$

For $|\omega|< q$, the retarded parts of $\Pi_T(Q)$ and $\Pi_L(Q)$ have an imaginary part $\Rightarrow$ this corresponds to damping of photons propagating in hot QED (**Landau damping**).

**Summary**: photons propagating in hot QED are damped (both the T and L modes).

Next we study the pole structure of the retarded GF $\Rightarrow$ dispersion relations and damping.

### Transverse Excitation

$$
\Delta_T(q_0,q)=-\frac{1}{Q^2+\Pi_T(Q)}=-\frac{1}{q_0^2-q^2+\Pi_T(q_0,q)},
$$

$$
q_0\to\omega+i\epsilon\ \Rightarrow\ \Delta^R_T(\omega,q)=-\frac{1}{\omega^2-q^2+\operatorname{Re}\Pi^R_T(\omega,q)+i\operatorname{Im}\Pi^R_T(\omega,q)} .
$$

Using $H\big(\frac{\omega+i\epsilon}{q}\big)=\frac12\ln\big|\frac{\omega+q}{\omega-q}\big|-i\frac\pi2\theta(q^2-\omega^2)$, we get

$$
\begin{cases}
\operatorname{Re}\Pi^R_T(\omega,q)=-\dfrac{m_E^2}{2}\Big[\dfrac{\omega}{2q}\Big(1-\dfrac{\omega^2}{q^2}\Big)\ln\Big|\dfrac{\omega+q}{\omega-q}\Big|+\dfrac{\omega^2}{q^2}\Big],\\[10pt]
\operatorname{Im}\Pi^R_T(\omega,q)=\dfrac{\pi m_E^2}{8}\,\dfrac{\omega}{q}\Big(1-\dfrac{\omega^2}{q^2}\Big)\theta(q^2-\omega^2).
\end{cases}
$$

Dispersion relation $\Rightarrow$ the real part vanishes:

$$
\omega_T^2(q)-q^2+\operatorname{Re}\Pi^R_T(\omega_T(q),q)=0
\iff x^2-1-\frac{m^2}{q^2}\Big[(1-x^2)\frac x2\ln\Big|\frac{x+1}{x-1}\Big|+x^2\Big]=0,
$$

where $x=\dfrac{\omega_T(q)}{q}$, $m^2=\frac12m_E^2=\frac16e^2T^2$.

- $\omega_T(q)$ and $-\omega_T(q)$ are both solutions $\Rightarrow$ particle-anti-particle symmetry;

- $\forall\,q/m$ there is a solution with $|x|>1$ $\Rightarrow$ this corresponds to an undamped transverse excitation (within the HTL approximation).

Dispersion of the transverse mode at small $q$:

$$
\omega_T^2(q)\simeq\frac23m^2+\frac65q^2=\omega_p^2+\frac65q^2\quad\to\ \text{plasma oscillations},
$$

$$
\omega_p=\sqrt{\tfrac23}\,m=\frac{m_E}{\sqrt3}=\frac13eT\qquad\text{(plasma frequency)}.
$$

Dispersion of the transverse mode at large $q$: $\omega_T^2(q)\simeq q^2+m^2$.

**Spectral density**:

$$
\rho_T(\omega,q)\equiv2\operatorname{Im}\Delta_T(\omega+i\epsilon,q)
=2\pi Z_T(q)\underbrace{\big[\delta(\omega-\omega_T(q))-\delta(\omega+\omega_T(q))\big]}_{\text{discrete spectrum}}+\underbrace{C_T(\omega,q)}_{\text{continuum}} .
$$

Residue:

$$
Z_T(q)=\frac{\omega_T(q)\,[\omega_T^2(q)-q^2]}{3\omega_p^2\omega_T^2(q)-[\omega_T^2(q)-q^2]^2}
=\begin{cases}\dfrac{1}{2\omega_p}\Big(1-\dfrac{4q^2}{5\omega_p^2}\Big), & q\ll m,\\[10pt] \dfrac{1}{2q}, & q\gg m.\end{cases}
$$

For $q\gg m$ it approaches the photon, and then also $\rho_T(\omega,q)\to\rho_0(\omega,q)=\dfrac\pi q\big[\delta(\omega-q)-\delta(\omega+q)\big]$.

### Longitudinal Excitation

In the free theory (pure photon field), the longitudinal photon doesn't propagate: $\Delta_L(q_0,q)=-1/q^2$, and the longitudinal mode is not physical. For hot QED, HTL gives

$$
\Delta_L(q_0,q)=-\frac{1}{q^2+2m^2\big[1-\frac{q_0}{q}H\big(\frac{q_0}{q}\big)\big]},
$$

Setting $q_0=\omega+i\epsilon$:

$$
\Delta^R_L(\omega,q)=-\frac{1}{q^2+2m^2\Big(1-\dfrac{\omega}{2q}\ln\Big|\dfrac{\omega+q}{\omega-q}\Big|\Big)+i\pi m^2\dfrac\omega q\,\theta(q^2-\omega^2)}.
$$

Real part $=0$ gives the dispersion relation:

$$
1+\frac{2m^2}{q^2}\Big(1-\frac x2\ln\Big|\frac{x+1}{x-1}\Big|\Big)=0,\qquad x\equiv\omega_L(q)/q .
$$

$\Rightarrow$ for any $q/m$ there is always a solution with $|x|>1$ ($|\omega_L|>q$) $\Rightarrow$ there is always an undamped longitudinal mode.

Similarly, expanding in the small-$q$ / large-$q$ limits:

$$
\begin{cases}\omega_L^2(q)\simeq\omega_p^2+\frac35q^2, & \text{small }q\text{ limit},\\[4pt] \omega_L(q)\simeq q\Big(1+2\exp\Big(-\dfrac{q^2}{m^2}-2\Big)\Big), & \text{large }q\text{ limit}.\end{cases}
$$

![Figure 1](/posts/finite-temperature-qft-note-9/fig_1.png)

*Labels: 更快接近 = approaches faster.*

In the small-$q$ limit:  
transverse mode $\to$ photons  
longitudinal mode $\to$ **plasmons**

We can also compute the spectral density of the longitudinal mode:

$$
\rho_L(\omega,q)=2\pi Z_L(q)\big[\delta(\omega-\omega_L(q))-\delta(\omega+\omega_L(q))\big]+C_L(\omega,q),
$$

$$
Z_L(q)=\frac{\omega_L(q)\,[\omega_L^2(q)-q^2]}{q^2\,[q^2+2m^2-\omega_L^2(q)]}
=\begin{cases}\dfrac{\omega_p}{2q^2}\Big(1-\dfrac{3q^2}{10\omega_p^2}\Big), & q\ll m,\\[10pt] \dfrac{2q}{m^2}\exp\Big(-\dfrac{q^2}{m^2}-2\Big), & q\gg m.\end{cases}
$$

The large-$q$ line follows by substituting the $\omega_L$ above. **We find that the weight decays exponentially $\to$ the longitudinal mode is then no longer physical.**

**Summary**:

1.  Transverse mode: at $T=0$ only the transverse mode is physical; for $T\neq0$, $q\gg m$ only the transverse mode is physical, but it now has a gauge-invariant mass.

2.  Longitudinal mode: for $T\neq0$, $q\gg m$ the longitudinal mode is decoupled; but for small $q$ ($q\ll m$) it is as important as the transverse mode (plasmons).

3.  QCD has similar results, $m_E^2=\frac13g^2T^2$.

### Fermionic Mode

Next we discuss the fermionic mode:

$$
S(P)=\frac{1}{S_0^{-1}(P)+\Sigma(P)},\qquad S_0^{-1}(P)=M-\not{P},\qquad\Sigma(P)\ \text{is the 1PI self-energy}.
$$

At high temperature $M\to0$; using the HTL approximation:

> **[HTL propagator of the fermion]**
> 
> $$\Sigma(p_0,\vec p)=\frac{m_f^2}{p}\Big\{\gamma_0H\Big(\frac{p_0}{p}\Big)+\vec\gamma\cdot\hat p\Big[1-\frac{p_0}{p}H\Big(\frac{p_0}{p}\Big)\Big]\Big\},\qquad m_f^2=\frac18e^2T^2,$$
> 
> $$S(P)=-\frac{1}{\not{P}-\Sigma(P)}=-\frac{1}{A_0\gamma_0-A_s\vec\gamma\cdot\hat p},$$
> 
> $$A_0(p_0,p)=p_0-\frac{m_f^2}{p}H\Big(\frac{p_0}{p}\Big),\qquad A_s(p_0,p)=p+\frac{m_f^2}{p}\Big[1-\frac{p_0}{p}H\Big(\frac{p_0}{p}\Big)\Big].$$
>

Using the energy projectors:

$$
S(P)=\Delta_+(p_0,p)\,\frac{\gamma_0-\vec\gamma\cdot\hat p}{2}+\Delta_-(p_0,p)\,\frac{\gamma_0+\vec\gamma\cdot\hat p}{2},
$$

$$
\Delta_\pm(p_0,p)=-\frac{1}{A_0(p_0,p)\mp A_s(p_0,p)}=-\frac{1}{p_0\mp p-\frac{m_f^2}{p}\Big[\Big(1\mp\frac{p_0}{p}\Big)H\Big(\frac{p_0}{p}\Big)\pm1\Big]}.
$$

This is the result for the thermal propagator; now do the analytic continuation:

$$
\Delta^R_\pm(\omega,p)=\Delta_\pm(p_0\to\omega+i\epsilon,p)=-\frac{1}{\omega\mp p-\frac{m_f^2}{p}\Big[\Big(1\mp\frac{\omega}{p}\Big)H\Big(\frac{\omega+i\epsilon}{p}\Big)\pm1\Big]}.
$$

Again use $H\big(\frac{\omega+i\epsilon}{q}\big)=\frac12\ln\big|\frac{\omega+q}{\omega-q}\big|-i\frac\pi2\theta(q^2-\omega^2)$. From

$$
\operatorname{Re}\Delta^R_+(\omega,p)=-\operatorname{Re}\Delta^R_-(-\omega,p),\qquad\operatorname{Im}\Delta^R_+(\omega,p)=\operatorname{Im}\Delta^R_-(-\omega,p),
$$

$[\Delta^R_+(\omega,p)]^{-1}=0$ $\Rightarrow$ there are 2 solutions $\omega=\omega_+(p)$, $\omega=-\omega_-(p)$, with $\omega_\pm(p)>0$; by the parity property above, the solutions of $[\Delta^R_-]^{-1}=0$ are $\omega=\omega_-(p)$, $\omega=-\omega_+(p)$.

**The chirality invariance of the massless theory still holds at finite temperature**: $\Sigma(P)$ and $S(P)$ anticommute with $\gamma_5$.

$$
\text{helicity / chirality}:\ \chi=\pm1\ \to\ \omega_\pm(p);\qquad \chi=-1\ \text{solution}\ \Rightarrow\ \begin{cases}\text{antifermion holes}\\ \text{{plasminos}}\end{cases}
$$

**Dispersion laws at small / large $p$ limit**:

$$
\omega_\pm(p)\simeq m_f\pm\tfrac13p\quad(p\ll m_f);\qquad
\begin{cases}\omega_+(p)\simeq p+\dfrac{m_f^2}{p}, & p\gg m_f,\\[8pt] \omega_-(p)\simeq p+2p\exp\Big(-\dfrac{2p^2}{m_f^2}-1\Big), & p\gg m_f,\end{cases}
$$

$\omega_-$ approaches $p$ very quickly.

**Spectral function**:

$$
\rho_\pm(\omega,p)\equiv2\operatorname{Im}\Delta_\pm(\omega+i\epsilon,p)=2\pi\big[Z_\pm(p)\delta(\omega-\omega_\pm(p))+Z_\mp(p)\delta(\omega+\omega_\mp(p))\big]+C_\pm(\omega,p),
$$

$$
Z_\pm(p)=\frac{\omega_\pm^2(p)-p^2}{2m_f^2}:\qquad
p\ll m_f:\ Z_\pm(p)\simeq\frac12\pm\frac{p}{3m_f};
$$

$$
p\gg m_f:\ \begin{cases}Z_+(p)\simeq1+\dfrac{m_f^2}{2p^2}\Big(1-\ln\dfrac{2p^2}{m_f^2}\Big),\\[8pt] Z_-(p)\simeq\dfrac{2p^2}{m_f^2}\exp\Big(-\dfrac{2p^2}{m_f^2}-1\Big).\end{cases}
$$

From the weights $Z_\pm(p)$ of the discrete spectrum we see: for $p\ll m_f$, $\omega_+(p)$ and $\omega_-(p)$ are equally important; for $p\gg m_f$, $\omega_-(p)$ decouples.

**Remarks**:

1.  The collective modes of photons / fermions are similar: transverse photons and $\chi=1$ fermions at hard momentum behave like in vacuum, while longitudinal photons and $\chi=-1$ fermions decouple (also like in vacuum).

2.  In the finite-temperature theory, photons / massless fermions acquire a thermal mass of order $eT$, but the $T=0$ gauge invariance and chiral symmetry are not broken.

## 5.5　Collective Excitations in Superfluids

This section examines the weakly interacting BEC and the strongly interacting BCS. **What they have in common is the breaking of the global $U(1)$ symmetry (global $U(1)$ symmetry breaking, associated with particle-number conservation) $\Rightarrow$ a massless bosonic mode, i.e. the Goldstone mode.**

### Weakly Interacting Bose gas

$$
\mathcal L=\psi^*\Big(i\frac{\partial}{\partial t}+\frac{\nabla^2}{2m}\Big)\psi-\frac g2(\psi^*\psi)^2,
$$

$g>0$ $\Rightarrow$ repulsive 2-body interaction in the s-wave channel; we assume $g$ is only a perturbation.

$$
Z=\int\!\mathcal D\psi^*\mathcal D\psi\;\exp\Big[\int_0^\beta\!d\tau\int\!d^3x\,(\mathcal L+\mu\psi^*\psi)\Big]=\int\!\mathcal D\psi^*\mathcal D\psi\;\exp\{-S[\psi^*,\psi]\},
$$

$$
S=\int_X\Big[\psi^*\Big(\frac{\partial}{\partial\tau}-\frac{\nabla^2}{2m}-\mu\Big)\psi+\frac g2(\psi^*\psi)^2\Big].
$$

At $g=0$ it is the non-interacting BEC, which has a $T_c$; for $g>0$ there should also be a $T_c$, but with a small correction.

The Lagrangian has a global $U(1)$ symmetry $\psi\to e^{i\alpha}\psi$, $\psi^*\to\psi^*e^{-i\alpha}$; but in the BEC state the global $U(1)$ symmetry is spontaneously broken (SSB) $\Rightarrow$ nonzero expectation values

$$
\langle\psi(\tau,\vec x)\rangle_\beta=\psi_0\neq0,\qquad\langle\psi^*(\tau,\vec x)\rangle_\beta=\psi_0^*\neq0 .
$$

For a homogeneous BEC state, $\psi_0$ is independent of $\vec x$.

$$
\begin{cases}\psi(\tau,\vec x)=\psi_0+\phi(\tau,\vec x),\\ \psi^*(\tau,\vec x)=\psi_0^*+\phi^*(\tau,\vec x),\end{cases}\qquad
\phi,\phi^*\ \text{are quantum fluctuations},
$$

$\phi$ and $\phi^*$ have no zero mode and no global $U(1)$ symmetry. Expanding in powers of the quantum fluctuations:

$$
S=S_0+S_1+S_2+S_3+S_4,
$$

$$
\begin{aligned}
S_0&=\beta V\Big(-\mu|\psi_0|^2+\frac g2|\psi_0|^4\Big),\\
S_1&=(-\mu+g|\psi_0|^2)\int_0^\beta\!d\tau\int\!d^3x\,(\psi_0^*\phi+\psi_0\phi^*),\\
S_2&=\int_0^\beta\!d\tau\int\!d^3x\,\Big[\phi^*\Big(\frac{\partial}{\partial\tau}-\frac{\nabla^2}{2m}-\mu\Big)\phi+\frac g2\big(\psi_0^2\phi^{*2}+\psi_0^{*2}\phi^2+4|\psi_0|^2\phi^*\phi\big)\Big],\\
S_3&=\int_0^\beta\!d\tau\int\!d^3x\;g(\psi_0\phi^*+\psi_0^*\phi)|\phi|^2,\\
S_4&=\int_0^\beta\!d\tau\int\!d^3x\;\frac g2(\phi^*\phi)^2 .
\end{aligned}
$$

$\psi_0$: the **order parameter**. To give a rigorous definition of $\psi_0$:

$$
\psi_0=\langle\psi(\tau,\vec x)\rangle_\beta=\lim_{j\to0}\lim_{V\to\infty}\frac{\int\mathcal D\psi^*\mathcal D\psi\;\psi(\tau,\vec x)\,e^{-S[j]}}{\int\mathcal D\psi^*\mathcal D\psi\;e^{-S[j]}},\qquad
S[j]=S-\int_0^\beta\!d\tau\int\!d^3x\,(j\psi+j^*\psi^*),
$$

$j\to0$: perturbation (external source); $V\to\infty$: thermodynamic limit (taken first).

**Fourier transform of the fields**:

$$
\psi(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n,\vec q}e^{i\omega_n\tau+i\vec q\cdot\vec x}\psi(\omega_n,\vec q),\qquad
\psi^*(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n,\vec q}e^{-i\omega_n\tau-i\vec q\cdot\vec x}\psi^*(\omega_n,\vec q).
$$

Under SSB, $\psi_0=\lim_{V\to\infty}\frac{1}{\sqrt V}\psi(0,\vec 0)$; the quantum fluctuations **contain no zero mode**:

$$
\phi(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n\neq0}\sum_{\vec q\neq0}e^{i\omega_n\tau+i\vec q\cdot\vec x}\phi(\omega_n,\vec q),\qquad
\phi^*(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n\neq0}\sum_{\vec q\neq0}e^{-i\omega_n\tau-i\vec q\cdot\vec x}\phi^*(\omega_n,\vec q).
$$

Hence $S_1=0$ (the zero mode is orthogonal to the nonzero modes),

$$
Z=e^{-S_0}\int\!\mathcal D\phi^*\mathcal D\phi\;\exp(-S_2-S_3-S_4).
$$

We have to approximate, since we cannot compute the $S_3$ and $S_4$ parts. At $T=0$ we can use the crudest **mean-field approximation**:

$$
Z\simeq e^{-S_0}\ \Rightarrow\ \frac{\Omega_0}{V}=-\mu|\psi_0|^2+\frac g2|\psi_0|^4 .
$$

Minimizing $\Omega_0$ $\Rightarrow$ $|\psi_0|^2=\mu/g$, $\Omega_0(\mu)/V=-\mu^2/2g$, $n=-\frac1V\frac{\partial\Omega_0}{\partial\mu}=\mu/g$. Setting $g=\frac{4\pi a}{m}$, with $a>0$ the s-wave scattering length, we obtain the Bogoliubov equation of state of the weakly interacting BEC at $T=0$:

> **[Bogoliubov equation of state ($T=0$)]**
> 
> $$\mu=\frac{4\pi an}{m},\qquad p=\mathcal E=\frac{2\pi an^2}{m}.$$
>

But MF gives no information about collective excitations, so now we also include $S_2$ (MF approx.):

$$
Z\simeq e^{-S_0}\int\!\mathcal D\phi^*\mathcal D\phi\;e^{-S_2[\phi^*,\phi]},
$$

with $S_2$ as above. After FT it can be written as

$$
S_2=\frac\beta2\sum_Q\big(\phi^*(Q)\ \ \phi(-Q)\big)\,M(Q)\begin{pmatrix}\phi(Q)\\ \phi^*(-Q)\end{pmatrix},\qquad
M(Q)=\begin{pmatrix}M_{11}(Q)&M_{12}(Q)\\ M_{21}(Q)&M_{22}(Q)\end{pmatrix},
$$

$$
M_{11}(Q)=M_{22}(-Q)=i\omega_n+\epsilon_q-\mu+2g|\psi_0|^2,\qquad M_{12}(Q)=g\psi_0^2,\qquad M_{21}(Q)=g\psi_0^{*2}.
$$

**Thermal propagator**:

$$
D(Q)=\frac{1}{\omega_n^2+E_q^2}\begin{pmatrix}M_{22}(Q)&-M_{12}(Q)\\ -M_{21}(Q)&M_{11}(Q)\end{pmatrix},\qquad
E_q=\sqrt{(\epsilon_q-\mu+2g|\psi_0|^2)^2-g^2|\psi_0|^4}.
$$

**Operator form**:

$$
D(\tau,\vec x;\tau',\vec x')=\Big\langle T_\tau\begin{pmatrix}\hat\phi(\tau,\vec x)\hat\phi^\dagger(\tau',\vec x')&\hat\phi(\tau,\vec x)\hat\phi(\tau',\vec x')\\ \hat\phi^\dagger(\tau,\vec x)\hat\phi^\dagger(\tau',\vec x')&\hat\phi^\dagger(\tau,\vec x)\hat\phi(\tau',\vec x')\end{pmatrix}\Big\rangle .
$$

In the imaginary-time path integral it can be obtained from the generating functional:

$$
Z[j^*,j]=\int\!\mathcal D\psi^*\mathcal D\psi\;e^{-S[j^*,j]},\qquad
D_{11}(\tau,\vec x;\tau',\vec x')=\frac{\delta^2\ln Z[j^*,j]}{\delta j(\tau,\vec x)\,\delta j^*(\tau',\vec x')}\bigg|_{j=0}.
$$

Analytically continuing the thermal propagator, $-i\omega_n\to\omega+i\epsilon$:

$$
D^R(\omega,\vec q)\sim\frac{1}{(\omega+i\epsilon)^2-E_q^2}\begin{pmatrix}M_{22}&-M_{12}\\ -M_{21}&M_{11}\end{pmatrix},
$$

with the corresponding pole $\omega(q)=E_q=\sqrt{(\epsilon_q-\mu+2g|\psi_0|^2)^2-g^2|\psi_0|^4}$, **and it is an undamped mode**.

If $\psi_0$ is fixed at the MF stage, then $g|\psi_0|^2=\mu$ (in fact it should be determined self-consistently from $S_0+S_2$), and we have

> **[Bogoliubov excitation spectrum]**
> 
> $$E_q=\sqrt{(\epsilon_q+\mu)^2-\mu^2}=\sqrt{\epsilon_q(\epsilon_q+2\mu)} .$$
>

Small $|\vec q|$ $\to$ linear dispersion $E_q\simeq\sqrt{\mu/m}\,|\vec q|=c|\vec q|$, $c=\sqrt{\mu/m}$; large $|\vec q|$ $\to$ quadratic dispersion $E_q\simeq\epsilon_q=\frac{q^2}{2m}$.

**Gaussian approximation.** The chemical potential $\mu$ is still undetermined for the quadratic theory. Doing the path integral:

$$
p(\mu)=p_0(\mu)+p_2(\mu),\qquad p_0=\frac{\mu^2}{2g}\ \text{(from the MF part)},\qquad p_2(\mu)=\frac12\int\!\frac{d^3q}{(2\pi)^3}\,(\epsilon_q+\mu-E_q).
$$

$\mu$ is finally fixed by particle-number conservation:

$$
n=\frac{\partial p(\mu)}{\partial\mu}=\frac\mu g+\frac12\int\!\frac{d^3q}{(2\pi)^3}\Big(1-\frac{\epsilon_q}{E_q}\Big).
$$

The UV divergence can be removed by renormalization: there is a renormalization relation between the bare repulsion $g$ and the physical scattering length $a$,

$$
\frac1g=\frac{m}{4\pi a}-\int\!\frac{d^3q}{(2\pi)^3}\,\frac{1}{2\epsilon_q}
\ \Rightarrow\ n=\frac{m\mu}{4\pi a}+\frac12\int\!\frac{d^3q}{(2\pi)^3}\Big[\Big(1-\frac{\epsilon_q+\mu}{E_q}\Big)+\mu\Big(\frac{1}{E_q}-\frac{1}{\epsilon_q}\Big)\Big].
$$

Hence

$$
n=\frac{m\mu}{4\pi a}-\frac{4(m\mu)^{3/2}}{3\pi^2}\qquad\Rightarrow\ \text{expand in powers of }na^3\text{:}
$$

1.  Zeroth-order approximation: $\mu(n)=4\pi an/m$;

2.  First-order approximation: **Lee-Huang-Yang correction**

$$
\mu(n)=\frac{4\pi an}{m}\Big[1+\frac{32}{3\sqrt\pi}(na^3)^{1/2}\Big].
$$

### Superfluid Fermi gas

$$
\mathcal L=\sum_{\sigma=\uparrow,\downarrow}\bar\psi_\sigma\Big(i\frac{\partial}{\partial t}+\frac{\nabla^2}{2m}\Big)\psi_\sigma-g\,\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow .
$$

**Renormalization**: the relation between the bare coupling $g$ and the physical scattering length $a$. **Lippmann–Schwinger equation** (Lippmann-Schwinger Eqn.):

$$
T_{2B}^{-1}(E)=\frac1g-B(E),
$$

where $E=k^2/m$ is the scattering energy in the center-of-mass (C.O.M.) frame. The 2-particle bubble function

$$
B(E)=\int\!\frac{d^3p}{(2\pi)^3}\,\frac{1}{E+i\epsilon-2\epsilon_p}\qquad\text{(UV divergent, from the interaction)}.
$$

Introduce a cutoff:

$$
B(E)=-\frac{m\Lambda}{2\pi^2}+\frac{m}{4\pi}\sqrt{-m(E+i\epsilon)}+O\Big(\frac1\Lambda\Big)
\ \Rightarrow\ \text{}g\text{ must diverge}\ \Rightarrow\ g=g(\Lambda).
$$

Scattering amplitude:

$$
f(k)=\frac{m}{4\pi}\,\frac{1}{\frac1g+\frac{m\Lambda}{2\pi^2}-\frac{m}{4\pi}\sqrt{-m(E+i\epsilon)}}
=\frac{1}{\frac{4\pi}{m}\big(\frac1g+\frac{m\Lambda}{2\pi^2}\big)+ik}.
$$

In the low-energy limit the s-wave scattering amplitude is $f(k)=\dfrac{1}{1/a+ik}$; comparing, we get

$$
\frac{1}{g(\Lambda)}=\frac{m}{4\pi a}-\frac{m\Lambda}{2\pi^2}=\frac{m}{4\pi a}-\int\!\frac{d^3p}{(2\pi)^3}\,\frac{\theta(\Lambda-|\vec p|)}{2\epsilon_p}.
$$

Using this relation, we replace the imaginary coupling constant $g$ by the physical $a$ and remove the divergence.

> **[Renormalization relation]**
> 
> $$\frac1g=\frac{m}{4\pi a}-\int\!\frac{d^3p}{(2\pi)^3}\,\frac{1}{2\epsilon_p}.$$
>

Then we do the imaginary-time path integral:

$$
Z=\int\!\mathcal D\bar\psi_\uparrow\mathcal D\psi_\uparrow\mathcal D\bar\psi_\downarrow\mathcal D\psi_\downarrow\;\exp\{-S[\bar\psi_\sigma,\psi_\sigma]\},
$$

$$
S[\bar\psi_\sigma,\psi_\sigma]=\int_0^\beta\!d\tau\int\!d^3x\,\Big[\sum_{\sigma=\uparrow,\downarrow}\bar\psi_\sigma\Big(\frac{\partial}{\partial\tau}-\frac{\nabla^2}{2m}-\mu\Big)\psi_\sigma+g\,\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\Big].
$$

In BCS it is not the $\psi_\sigma$ field itself that has a nonzero expectation value, but the composite field

$$
\langle\psi_\downarrow\psi_\uparrow\rangle=\langle\bar\psi_\uparrow\bar\psi_\downarrow\rangle^*\neq0
$$

$\Rightarrow$ **condensation of fermion pairs (Cooper pairs)**.

To decompose the 4-body interaction, we can use the **Hubbard–Stratonovich transformation**:

$$
\exp\Big\{-\int\!d^4X\,g\,\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\Big\}
=\int\!\mathcal D\Phi^*\mathcal D\Phi\;\exp\Big\{\int\!d^4X\Big[\frac{|\Phi|^2}{g}\pm\big(\Phi^*\psi_\downarrow\psi_\uparrow+\Phi\bar\psi_\uparrow\bar\psi_\downarrow\big)\Big]\Big\},
$$

Equation of motion: $\Phi(X)=g\,\psi_\downarrow(X)\psi_\uparrow(X)$, $\Phi^*(X)=g\,\bar\psi_\uparrow(X)\bar\psi_\downarrow(X)$.

Using the **Nambu–Gorkov spinor**, the formulas can be written more compactly:

$$
\bar\psi(X)=\big(\bar\psi_\uparrow(X)\ \ \psi_\downarrow(X)\big),\qquad\psi(X)=\begin{pmatrix}\psi_\uparrow(X)\\ \bar\psi_\downarrow(X)\end{pmatrix}.
$$

Then

$$
Z=\int\!\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal D\Phi^*\mathcal D\Phi\;\exp\{-S'[\bar\psi,\psi,\Phi^*,\Phi]\},
$$

$$
S'=\int\!d^4X\Big[-\frac{|\Phi(X)|^2}{g}+\bar\psi(X)G^{-1}(X)\psi(X)\Big],\qquad
G^{-1}(X)=\begin{pmatrix}\partial_\tau-\frac{\nabla^2}{2m}-\mu&\Phi(X)\\ \Phi^*(X)&\partial_\tau+\frac{\nabla^2}{2m}+\mu\end{pmatrix}.
$$

Now the path integral over the $\bar\psi$, $\psi$ fields is quadratic and can be integrated out:

$$
Z=\int\!d\Phi^*d\Phi\;\det[M_F(X,X')]\exp\Big\{\int\!d^4X\,\frac{|\Phi(X)|^2}{g}\Big\},\qquad M_F(X,X')=G^{-1}(X)\,\delta^{(4)}(X-X'),
$$

($A=\exp(\ln A)$, $\det A=\exp(\operatorname{Tr}\ln A)$) and hence

> **[Effective action of the pair field]**
> 
> $$Z=\int\!d\Phi^*d\Phi\;\exp\{-S_{\text{eff}}[\Phi^*,\Phi]\},\qquad S_{\text{eff}}=-\int\!d^4X\,\frac{|\Phi(X)|^2}{g}-\operatorname{Tr}\ln[M_F(X,X')],$$
>
> $\operatorname{Tr}$ is the functional trace, acting on both Nambu–Gorkov space and coordinate space.
>

### Saddle point Approximation / MF Approx.

Everything above holds exactly: fermionic problem $\Rightarrow$ bosonic problem, but this does not solve the problem of finding an exact solution. The simplest approximation is the saddle point effective action:

$$
Z=\int\!\mathcal D\Phi^*\mathcal D\Phi\;\exp\{-S_{\text{eff}}[\Phi^*,\Phi]\}\simeq\exp\{-S_{\text{eff}}[\Delta^*,\Delta]\},
$$

**The saddle points $\Delta$, $\Delta^*$ correspond to the expectation values of the $\Phi$, $\Phi^*$ fields**: $\Delta=\langle\Phi(\tau,\vec x)\rangle_\beta$, $\Delta^*=\langle\Phi^*(\tau,\vec x)\rangle_\beta$.

This is equivalent to integrating over the $\bar\psi\psi$ fields after first replacing the pair field by $\Delta$, $\Delta^*$:

$$
Z=\int\!\mathcal D\bar\psi\,\mathcal D\psi\;\exp\{-S_0\},
$$

$$
\text{MF action}:\quad S_0=\int_0^\beta\!d\tau\int\!d^3x\,\Big[-\frac{|\Delta|^2}{g}+\bar\psi(X)G_0^{-1}(X)\psi(X)\Big],
$$

$$
G_0^{-1}=\begin{pmatrix}\partial_\tau-\frac{\nabla^2}{2m}-\mu&\Delta\\ \Delta^*&\partial_\tau+\frac{\nabla^2}{2m}+\mu\end{pmatrix}.
$$

With the MF action in hand, we can do the path integral. FT:

$$
\psi(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n,\vec k}e^{ik_n\tau+i\vec k\cdot\vec x}\psi_K,\qquad
\bar\psi(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n,\vec k}e^{-ik_n\tau-i\vec k\cdot\vec x}\bar\psi_K,\qquad k_n=(2n+1)\pi T,
$$

$$
S_0=-\beta V\frac{|\Delta|^2}{g}+\sum_{K,K'}\bar\psi_K D_{KK'}\psi_{K'},\qquad
\begin{cases}D_{KK'}=\beta G_0^{-1}(K)\,\delta^{(4)}_{K,K'},\\[2pt] G_0^{-1}(K)=\begin{pmatrix}ik_n+\xi_k&\Delta\\ \Delta^*&ik_n-\xi_k\end{pmatrix},\\[2pt] \xi_k=\epsilon_k-\mu,\end{cases}
$$

$$
\Rightarrow\quad G_0(K)=-\frac{1}{k_n^2+E_k^2}\begin{pmatrix}ik_n-\xi_k&-\Delta\\ -\Delta^*&ik_n+\xi_k\end{pmatrix},\qquad E_k=\sqrt{\xi_k^2+|\Delta|^2}.
$$

The lower-right element above is written out by inverting $G_0^{-1}$. Analytically continuing, $-ik_n\to\omega+i\epsilon$, we get poles at $\omega=\pm E_k$: the fermionic excitation in fermionic superfluidity.

**Result of the path integral** ($T=0$):

$$
\frac{\Omega_0}{V}=-\frac{|\Delta|^2}{g}+\int\!\frac{d^3k}{(2\pi)^3}\,(\xi_k-E_k).
$$

Minimizing with respect to $|\Delta|^2$ and inserting the renormalization relation:

$$
\frac1g=-\int\!\frac{d^3k}{(2\pi)^3}\,\frac{1}{2E_k}
\ \xrightarrow{\ \text{renormalization relation}\ }\ \frac{m}{4\pi a}+\int\!\frac{d^3k}{(2\pi)^3}\Big(\frac{1}{2E_k}-\frac{1}{2\epsilon_k}\Big)=0 ,
$$

The chemical potential is fixed by particle-number conservation:

$$
n=-\frac1V\frac{\partial\Omega_0}{\partial\mu}=\int\!\frac{d^3k}{(2\pi)^3}\Big(1-\frac{\xi_k}{E_k}\Big).
$$

Solving the two equations together $\Rightarrow$ $(\Delta,\mu)$.

### Bosonic Excitation

$$
\Phi=\Delta+\phi(\tau,\vec x),\qquad\Phi^*=\Delta^*+\phi^*(\tau,\vec x),
$$

and hence

$$
S_{\text{eff}}[\Phi,\Phi^*]=\underbrace{S^{(0)}}_{\beta\Omega_0}+\underbrace{S^{(1)}}_{=0}+S^{(2)}+\cdots
\quad\Rightarrow\quad Z\simeq e^{-S^{(0)}}\int\!\mathcal D\phi\,\mathcal D\phi^*\;\exp\{-S^{(2)}[\phi,\phi^*]\}.
$$

To find $S^{(2)}$, Fourier transform $\phi$, $\phi^*$ and plug them into $S_{\text{eff}}$ to pick out the 2nd-order terms:

$$
\phi(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{l\neq0}\sum_{\vec q\neq0}e^{iq_l\tau+i\vec q\cdot\vec x}\phi(Q),\qquad
\phi^*(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{l\neq0}\sum_{\vec q\neq0}e^{-iq_l\tau-i\vec q\cdot\vec x}\phi^*(Q),
$$

$$
S_{\text{eff}}=-\beta V\frac{|\Delta|^2}{g}-\frac1g\sum_Q\phi^*(Q)\phi(Q)-\operatorname{Tr}\ln\big[\beta(G^{-1})_{KK'}\big],
$$

$$
(G^{-1})_{K,K'}=G_0^{-1}(K)\delta_{KK'}-(\Sigma_\phi)_{KK'},\qquad
(\Sigma_\phi)_{K,K'}=-\frac{1}{\sqrt V}\big[\sigma_+\phi(K-K')+\sigma_-\phi^*(K'-K)\big],
$$

$\sigma_\pm=\frac12(\sigma_1\pm i\sigma_2)$ (acting on Nambu–Gorkov space). Using the Taylor expansion:

$$
\operatorname{Tr}\ln[\beta G^{-1}]=\operatorname{Tr}\ln[\beta G_0^{-1}]+\operatorname{Tr}\ln[1-G_0\Sigma_\phi]=\operatorname{Tr}\ln[\beta G_0^{-1}]-\sum_{n=1}^\infty\frac1n\operatorname{Tr}(G_0\Sigma_\phi)^n .
$$

$S^{(2)}$ is the Gaussian term and can be written as

$$
S^{(2)}=\frac\beta2\sum_Q\big(\phi^*(Q)\ \ \phi(-Q)\big)\,M(Q)\begin{pmatrix}\phi(Q)\\ \phi^*(-Q)\end{pmatrix},\qquad
M(Q)=\begin{pmatrix}M_{11}(Q)&M_{12}(Q)\\ M_{21}(Q)&M_{22}(Q)\end{pmatrix},
$$

$$
M_{11}(Q)=M_{22}(-Q)=-\frac1g+\frac{1}{\beta V}\sum_K\big[G^0_{11}(K+Q)G^0_{22}(K)\big],
$$

$$
M_{12}(Q)=M_{21}(Q)=\frac{1}{\beta V}\sum_K\big[G^0_{12}(K+Q)G^0_{12}(K)\big].
$$

After the Matsubara sum,

$$
\begin{aligned}
M_{11}(q_l,\vec q)&=-\frac1g-\frac1V\sum_{\vec k}\Big(\frac{u_+^2u_-^2}{iq_l+E_++E_-}-\frac{v_+^2v_-^2}{iq_l-E_+-E_-}\Big),\\
M_{12}(q_l,\vec q)&=\frac1V\sum_{\vec k}\Big(\frac{u_+v_+u_-v_-}{iq_l-E_+-E_-}-\frac{u_+v_+u_-v_-}{iq_l+E_++E_-}\Big),
\end{aligned}
$$

where the subscripts $\pm$ denote the momenta $\vec k\pm\vec q/2$, $u_k^2=\frac12\big(1+\frac{\xi_k}{E_k}\big)$, $v_k^2=\frac12\big(1-\frac{\xi_k}{E_k}\big)$.

> **[Thermal GF of the pair fluctuations and the Goldstone mode]**
> 
> $$D(Q)=\frac{1}{\det[M(Q)]}\begin{pmatrix}M_{22}(Q)&-M_{12}(Q)\\ -M_{21}(Q)&M_{11}(Q)\end{pmatrix},$$
>
> Poles $\Rightarrow$ excitations: $\det[M^R(\omega(\vec q),\vec q)]=0$.
>
> **If $\Delta$ is fixed at the MF level, then $\det[M^R(0,\vec 0)]=0$ $\Rightarrow$ a gapless Goldstone mode.**

## Chap 6. Thermal Phase Transition

## 6.1　Expectation Value, Zero Mode & Effective Potential

For the $\phi^4$ Lagrangian, a phase transition (**SSB**) occurs when $m^2<0$:

$$
\mathcal L[\phi]=\frac12\partial_\mu\phi\,\partial^\mu\phi-\frac12m^2\phi^2-\lambda\phi^4,\qquad S[\phi]=\int_X\mathcal L[\phi].
$$

Rigorous definition of SSB:

$$
\langle\phi\rangle=\lim_{J\to0}\lim_{V\to\infty}\frac{\int_p\mathcal D\phi\;\phi\,\exp\{S[\phi]+\int_XJ\phi\}}{\int_p\mathcal D\phi\;\exp\{S[\phi]+\int_XJ\phi\}},
$$

First take the thermodynamic limit, then add an infinitesimal external field. The $\mathbb Z_2$ symmetry of the real scalar field is then spontaneously broken.

But the definition above is essentially impossible to compute with, and even if $\lambda$ is small the problem cannot be solved perturbatively $\Rightarrow$ it has to be solved non-perturbatively.

Assume SSB has already occurred:

$$
\phi(X)=v+\sigma(X),\qquad\sigma\ \text{is the quantum fluctuation, with no zero mode}.
$$

Then

$$
\begin{aligned}
\mathcal L[\sigma]&=\frac12\partial_\mu(v+\sigma)\,\partial^\mu(v+\sigma)-\frac12m^2(v+\sigma)^2-\lambda(v+\sigma)^4\\
&=\frac12\partial_\mu\sigma\,\partial^\mu\sigma-\frac12(m^2+12\lambda v^2)\sigma^2-4\lambda v\sigma^3-\lambda\sigma^4\underbrace{-(m^2+4\lambda v^2)v\sigma}_{\text{linear term, vanishes after integration}}-U(v),
\end{aligned}
$$

Tree-level potential: $U(v)=\frac12m^2v^2+\lambda v^4$.

Fourier transform:

$$
\phi(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}\phi_K,\qquad\sigma(X)=\sqrt{\frac\beta V}\sum_{K\neq0}e^{-iK\cdot X}\sigma_K
\quad\Rightarrow\quad\sigma_K=\phi_K,\quad v=\sqrt{\frac\beta V}\,\phi_0 .
$$

$$
\int_p\mathcal D\phi\ \to\ \int_{-\infty}^{+\infty}\!d\phi_0\prod_{K\neq0}\int_{-\infty}^{+\infty}\!d\operatorname{Re}\phi_K\int_{-\infty}^{+\infty}\!d\operatorname{Im}\phi_K ,
$$

$$
Z=\int_{-\infty}^{+\infty}\!d\phi_0\Big(\prod_{K\neq0}\int_{-\infty}^{+\infty}\!d\operatorname{Re}\phi_K\int_{-\infty}^{+\infty}\!d\operatorname{Im}\phi_K\;\exp\{S[\phi]\}\Big)
=\sqrt{VT}\int_{-\infty}^{+\infty}\!d\varphi\;\exp\Big[-\frac VT\mathcal V_{\text{eff}}(\varphi)\Big],
$$

> **[Effective potential]**
> 
> $$\begin{aligned} \exp\Big[-\frac VT\mathcal V_{\text{eff}}(\varphi)\Big]&\equiv\prod_{K\neq0}\int_{-\infty}^{+\infty}\!d\operatorname{Re}\sigma_K\int_{-\infty}^{+\infty}\!d\operatorname{Im}\sigma_K\;\exp\{S[\varphi+\sigma]\},\\ \mathcal V_{\text{eff}}(\varphi)&\equiv-\frac TV\ln\Big[\prod_{K\neq0}\int\!d\operatorname{Re}\sigma_K\int\!d\operatorname{Im}\sigma_K\;\exp\{S[\varphi+\sigma]\}\Big]\equiv-\frac TV\ln\int\!\mathcal D\sigma\;e^{S[\varphi+\sigma]} . \end{aligned}$$
>

$\mathcal V_{\text{eff}}$ is the **effective potential**. Using the **Laplace method**:

if $f(x_0)=\min_{x\in(a,b)}f(x)$ and $f''(x_0)>0$, then

$$
\lim_{n\to\infty}\frac{\int_a^b\exp[-nf(x)]}{\exp[-nf(x_0)]\sqrt{\frac{2\pi}{nf''(x_0)}}}=1,
$$

i.e. as $n\to\infty$ we have $\int_a^b\exp(-nf(x))\simeq\exp(-nf(x_0))\sqrt{2\pi/(nf''(x_0))}$.

![Figure 2](/posts/finite-temperature-qft-note-9/fig_2.png)

For $Z$ ($\mathbb Z_2$ symmetry: $\mathcal V_{\text{eff}}(\varphi)=\mathcal V_{\text{eff}}(-\varphi)$):

$$
Z=\sqrt{VT}\int_{-\infty}^{+\infty}\!d\varphi\;\exp\Big(-\frac VT\mathcal V_{\text{eff}}\Big)=2\sqrt{VT}\int_0^\infty\!d\varphi\;\exp\Big(-\frac VT\mathcal V_{\text{eff}}(\varphi)\Big),
$$

As $V\to\infty$,

$$
Z=\sqrt{\frac{8\pi T^2}{\mathcal V''_{\text{eff}}(\bar\varphi)}}\;\exp\Big[-\frac VT\mathcal V_{\text{eff}}(\bar\varphi)\Big],\qquad\bar\varphi>0\ \text{is the minimum}.
$$

Thermodynamical potential / free energy density:

$$
f(T)\equiv-\lim_{V\to\infty}\frac TV\ln Z=\mathcal V_{\text{eff}}(\bar\varphi)\qquad\text{(the constant term tends to 0 as }V\to\infty\text{)}.
$$

$\bar\varphi$ also depends on $T$ $\Rightarrow$ $\bar\varphi\equiv\bar\varphi(T)$; the form of $\mathcal V_{\text{eff}}$ also depends on $T$ $\Rightarrow$ $\mathcal V_{\text{eff}}(\varphi)\equiv\mathcal V_{\text{eff}}(\varphi;T)$. Hence $f(T)=\mathcal V_{\text{eff}}(\bar\varphi(T);T)$,

$$
\frac{df}{dT}=\underbrace{\frac{\partial\mathcal V_{\text{eff}}(\varphi;T)}{\partial\varphi}\Big|_{\varphi=\bar\varphi}}_{=0\ (\bar\varphi\ \text{is the}\ \mathcal V_{\text{eff}}\ \text{minimum})}\frac{d\bar\varphi(T)}{dT}+\frac{\partial\mathcal V_{\text{eff}}(\varphi;T)}{\partial T}\Big|_{\varphi=\bar\varphi}
\quad\Rightarrow\quad\frac{df}{dT}=\frac{\partial\mathcal V_{\text{eff}}(\varphi;T)}{\partial T}\Big|_{\varphi=\bar\varphi},
$$

$\Rightarrow$ $\mathcal V_{\text{eff}}$ fully reflects the properties of the phase transition. $\mathcal V_{\text{eff}}\equiv-\frac TV\ln\int\mathcal D\sigma\,e^{S[\varphi+\sigma]}$ can be regarded as analytic.

- **1st-order phase transition**: $\frac{df(T)}{dT}$ jumps $\Rightarrow$ $\bar\varphi(T)$ (the order parameter) jumps.

- **2nd-order phase transition**: $\frac{d^2f(T)}{dT^2}$ jumps.

$$
\frac{d^2f(T)}{dT^2}=\frac{\partial^2\mathcal V_{\text{eff}}(\varphi;T)}{\partial T^2}\Big|_{\varphi=\bar\varphi}+\frac{\partial^2\mathcal V_{\text{eff}}(\varphi;T)}{\partial\varphi\,\partial T}\Big|_{\varphi=\bar\varphi}\frac{d\bar\varphi(T)}{dT},
$$

$\Rightarrow$ since $\mathcal V_{\text{eff}}$ is assumed analytic, $\frac{d\bar\varphi(T)}{dT}$ jumps while $\bar\varphi(T)$ is continuous.

**Critical exponents**:

$$
\bar\varphi(T)\sim|T-T_c|^\beta,\quad T\to T_c^-;\qquad\chi(T)=\frac{\partial\bar\varphi(T)}{\partial j}\Big|_{j=0}\sim|T-T_c|^{-\gamma},\quad T\to T_c^- .
$$

In summary, solving for $\mathcal V_{\text{eff}}\equiv-\frac TV\ln\int d\sigma\,e^{S[\varphi+\sigma]}$ completely determines the phase-transition information of the system. Approximate methods available:

1.  **Landau theory**: assume $\mathcal V_{\text{eff}}$ has the form $\mathcal V_{\text{eff}}(\varphi;T)=\mathcal V_0+\frac{r(T)}{2}\varphi^2+\frac u4\varphi^4$, $r(T)\propto T-T_c$, from which one can compute $\beta=\frac12$.

2.  $\mathcal V_{\text{eff}}$ can be expanded order by order in $\lambda$: lowest order $\Rightarrow$ classical potential; higher-order terms $\Rightarrow$ quantum corrections.

### Computing $\mathcal V_{\text{eff}}$

$$
\mathcal L[\sigma;\varphi]=\frac12\partial_\mu\sigma\,\partial^\mu\sigma-\frac12M^2(\varphi)\sigma^2-4\lambda\varphi\sigma^3-\lambda\sigma^4-U(\varphi)=\mathcal L_0+\mathcal L_I-U(\varphi),
$$

$\mathcal L_0$ is the free part and $\mathcal L_I$ the interacting part; $M^2(\varphi)=m^2+12\lambda\varphi^2$, tree-level potential $U(\varphi)=\frac12m^2\varphi^2+\lambda\varphi^4$.

$$
\Rightarrow\quad\mathcal V_{\text{eff}}(\varphi)=U(\varphi)-\frac TV\ln\Big[\int\!\mathcal D\sigma\;e^{S_0[\sigma]+S_I[\sigma]}\Big].
$$

We can expand around $S_0[\sigma]$ as the free theory, but $M^2$ depends on $\lambda$. Expanding in $\lambda$:

$$
\mathcal V_{\text{eff}}(\varphi)=\underbrace{\mathcal V^{(0)}_{\text{eff}}(\varphi)}_{U(\varphi),\ \text{classical potential}}+\underbrace{\mathcal V^{(1)}_{\text{eff}}(\varphi)}_{-\frac TV\ln[\int\mathcal D\sigma\,e^{S_0[\sigma]}],\ \text{one-loop correction}}+\mathcal V^{(2)}_{\text{eff}}(\varphi)+\cdots
$$

$S_0[\sigma]$ is Gaussian and can be solved exactly:

$$
\mathcal V^{(1)}_{\text{eff}}(\varphi)=\frac12\frac TV\ln\det\nolimits_K\Big(\frac{D_0^{-1}}{T^2}\Big)=\frac12\frac TV\sum_K\ln\Big[\frac{D_0^{-1}(K)}{T^2}\Big],\qquad D_0(K)=\frac{1}{\omega_n^2+k^2+M^2(\varphi)} .
$$

Doing the Matsubara sum and replacing $\sum_{\vec k}$ by an integral:

> **[One-loop effective potential]**
> 
> $$\mathcal V^{(1)}_{\text{eff}}(\varphi)=\int\!\frac{d^3k}{(2\pi)^3}\Big[\frac{E_k}{2}+T\ln\big(1-e^{-E_k/T}\big)\Big],\qquad E_k=\sqrt{k^2+M^2(\varphi)} .$$
>

$E_k$ depends on $\varphi$, so the divergent vacuum term $\int\frac{d^3k}{(2\pi)^3}\frac{E_k}{2}$ cannot simply be dropped; **renormalization must be done carefully**.

The higher-order terms:

$$
\sum_{n=2}^\infty\mathcal V^{(n)}_{\text{eff}}(\varphi)=-\frac TV\big\langle e^{S_I}-1\big\rangle_{0,\ \text{connected \& 1PI}}=-\frac TV\sum_{n=1}^\infty\frac{1}{n!}\big\langle S_I^n\big\rangle_{0,\ \text{connected \& 1PI}} .
$$

### $O(N)$ Linear $\sigma$ Model

The real scalar field has only a $\mathbb Z_2$ symmetry. For the **$O(N)$ linear $\sigma$ model** ($O(N)$ linear sigma model):

$$
\boldsymbol\phi^T(X)=(\phi_1(X),\dots,\phi_N(X)),\qquad\mathcal L=\frac12\partial_\mu\boldsymbol\phi^T\partial^\mu\boldsymbol\phi-\frac12m^2\boldsymbol\phi^T\boldsymbol\phi-\lambda(\boldsymbol\phi^T\boldsymbol\phi)^2 .
$$

For any $R_{ij}\in O(N)$, under $\boldsymbol\phi\to R\boldsymbol\phi$ the Lagrangian $\mathcal L$ is invariant, so there is an $O(N)$ symmetry. For $m^2<0$ there is also SSB; by the $O(N)$ symmetry we may take

$$
\boldsymbol v^T=(0,0,\dots,v),\qquad\boldsymbol\phi^T=(\pi_1,\pi_2,\dots,v+\sigma).
$$

Hence $O(N)\to O(N-1)$, and at the same time $n_G$ Goldstone modes appear:

$$
n_G=\#\ \text{of broken generators}=\frac{N(N-1)}{2}-\frac{(N-1)(N-2)}{2}=N-1 .
$$

It can be analyzed in the same way as the real scalar field.

## 6.2　One-Particle-Irreducible Formalism

Besides $\mathcal V_{\text{eff}}(\varphi)\equiv-\frac TV\ln\big[\int\mathcal D\sigma\,e^{S[\varphi+\sigma]}\big]$, the 1PI formalism provides **an equivalent way of introducing the effective potential**.

**Recall the generating functional $Z[J]$**:

$$
Z[J]\equiv\int\!\mathcal D\phi\;\exp\Big\{S[\phi]+\int_XJ(X)\phi(X)\Big\},\qquad
\langle\phi(X_1)\cdots\phi(X_n)\rangle=\frac1Z\frac{\delta^nZ[J]}{\delta J(X_1)\cdots\delta J(X_n)}\bigg|_{J=0}.
$$

Connected generating functional $W[J]\equiv\ln Z[J]$:

$$
\langle\phi(X_1)\cdots\phi(X_n)\rangle_{\text{conn}}=\frac{\delta^nW[J]}{\delta J(X_1)\cdots\delta J(X_n)}\bigg|_{J=0}.
$$

Define $\varphi(X)\equiv\dfrac{\delta W[J]}{\delta J(X)}=\langle\phi(X)\rangle_J$ and perform a **Legendre transformation**:

> **[1PI effective action]**
> 
> $$\Gamma[\varphi]\equiv W[J]-\int_XJ(X)\frac{\delta W[J]}{\delta J(X)}=W[J]-\int_XJ(X)\varphi(X).$$
>

This changes the variable of $W[J]$ from $J$ to $\varphi(X)$, while the original $J$ becomes a functional of $\varphi$, $J=J[\varphi]$, defined concretely by the relation $\varphi=\delta W/\delta J$: given $W[J]$, one can use $\varphi(X)$ to solve for $J(X)$.

$$
\begin{aligned}
\frac{\delta\Gamma[\varphi]}{\delta\varphi(X)}&=\frac{\delta W[J]}{\delta\varphi(X)}-\int_Y\frac{\delta J(Y)}{\delta\varphi(X)}\varphi(Y)-\int_YJ(Y)\frac{\delta\varphi(Y)}{\delta\varphi(X)},\\
\frac{\delta W[J]}{\delta\varphi(X)}&=\int_Y\frac{\delta W[J]}{\delta J(Y)}\frac{\delta J(Y)}{\delta\varphi(X)}=\int_Y\varphi(Y)\frac{\delta J(Y)}{\delta\varphi(X)},\qquad
\frac{\delta\varphi(Y)}{\delta\varphi(X)}=\delta^{(4)}(X-Y),
\end{aligned}
$$

and hence

$$
\frac{\delta\Gamma[\varphi]}{\delta\varphi(X)}=-J(X).
$$

When the external field $J\to0$ we have $\dfrac{\delta\Gamma[\varphi]}{\delta\varphi(X)}=0$ (stable state), so $\Gamma[\varphi]$ is an action associated with the $\varphi$ field: (1) $\varphi(X)=\varphi$ independent of $X$; (2) $\varphi(X)$ dependent on $X$, e.g. a soliton. This differs from 6.1: in 6.1 we directly assumed an $X$-independent zero mode, whereas here $\varphi$ can depend on $X$.

For (1) $\varphi(X)=\varphi$, we can define the effective potential

$$
\Gamma[\varphi]=-\int_X\mathcal V_{\text{eff}}(\varphi)=-\frac VT\mathcal V_{\text{eff}}(\varphi)\qquad\text{(}\delta\Gamma/\delta\varphi=0\text{ is the extremum condition)},
$$

$$
\Gamma[\bar\varphi]=W[0]=\ln Z[0],\qquad\mathcal V_{\text{eff}}(\bar\varphi)=-\frac TV\ln Z[0]\equiv f(T)\quad(J=0).
$$

**From the discussion of $\mathcal V_{\text{eff}}$ in 6.1, this extremum is the global minimum, so this is equivalent to the discussion in 6.1.**

### $\Gamma[\varphi]$ as Generating Functional (the Vertices Generated by $\Gamma[\varphi]$)

$$
\frac{\delta^n\Gamma[\varphi]}{\delta\varphi(X_1)\cdots\delta\varphi(X_n)}\bigg|_{\varphi=\bar\varphi}=\langle\phi(X_1)\cdots\phi(X_n)\rangle_{\text{1PI}} .
$$

Define the **1PI $n$-point vertex functions** (one-particle-irreducible vertices with $n$ legs):

$$
\Gamma^{(n)}(X_1,X_2,\dots,X_n)\equiv\frac{\delta^n\Gamma[\varphi]}{\delta\varphi(X_1)\delta\varphi(X_2)\cdots\delta\varphi(X_n)},
$$

$$
\bar\Gamma^{(n)}(X_1,X_2,\dots,X_n)\equiv\frac{\delta^n\Gamma[\varphi]}{\delta\varphi(X_1)\delta\varphi(X_2)\cdots\delta\varphi(X_n)}\bigg|_{\varphi=\bar\varphi}.
$$

Connected $n$-point GF (connected Green's functions with $n$ points):

$$
G^{(n)}(X_1,X_2,\dots,X_n)\equiv\frac{\delta^nW[J]}{\delta J(X_1)\delta J(X_2)\cdots\delta J(X_n)},
$$

$$
\bar G^{(n)}(X_1,X_2,\dots,X_n)\equiv\frac{\delta^nW[J]}{\delta J(X_1)\delta J(X_2)\cdots\delta J(X_n)}\bigg|_{J=0}.
$$

Using $\Gamma^{(n)}$, the effective action can be expanded in $\varphi(X)$ (around $\varphi=0$):

$$
\Gamma[\varphi]=\sum_{n=1}^\infty\frac{1}{n!}\int_{X_1,\dots,X_n}\Gamma^{(n)}(X_1,\dots,X_n)\,\varphi(X_1)\cdots\varphi(X_n)\qquad\text{(the }n=0\text{ term is an irrelevant constant)}.
$$

We can also expand around $\bar\varphi$; let $\Delta\varphi(X)\equiv\varphi(X)-\bar\varphi$:

$$
\Gamma[\varphi]=\Gamma[\bar\varphi]+\sum_{n=1}^\infty\frac{1}{n!}\int_{X_1\cdots X_n}\bar\Gamma^{(n)}(X_1,\dots,X_n)\,\Delta\varphi(X_1)\cdots\Delta\varphi(X_n).
$$

**Now let us examine the functional derivatives of $\Gamma[\varphi]$ order by order.**

$$
\Gamma^{(1)}(X)=\frac{\delta\Gamma[\varphi]}{\delta\varphi(X)}=-J(X),
$$

$$
\begin{aligned}
\frac{\delta\Gamma^{(1)}(X)}{\delta J(Y)}=-\delta^{(4)}(X-Y)&=\frac{\delta}{\delta J(Y)}\Big(\frac{\delta\Gamma[\varphi]}{\delta\varphi(X)}\Big)
\overset{\text{chain rule}}{=}\int_Z\frac{\delta\varphi(Z)}{\delta J(Y)}\frac{\delta^2\Gamma[\varphi]}{\delta\varphi(Z)\delta\varphi(X)}\\
&=\int_Z\frac{\delta^2W[J]}{\delta J(Y)\delta J(Z)}\frac{\delta^2\Gamma[\varphi]}{\delta\varphi(Z)\delta\varphi(X)}=\int_ZG^{(2)}(Y,Z)\,\Gamma^{(2)}(Z,X),
\end{aligned}
$$

> **[$G^{(2)}$ and $\Gamma^{(2)}$ are mutually inverse]**
> 
> $$\int_ZG^{(2)}(Y,Z)\,\Gamma^{(2)}(Z,X)=-\delta^{(4)}(X-Y).$$
>

At $J=0$, $D(X,Y)=\bar G^{(2)}(X,Y)\equiv G^{(2)}(X,Y)|_{J=0}$, so $\Gamma^{(2)}$ is the inverse of the full propagator (with factor $-1$):

$$
\Gamma^{(2)}(X,Y)\big|_{\varphi=\bar\varphi}\equiv\bar\Gamma^{(2)}(X,Y)=-D^{-1}(X,Y)\qquad\text{(no external field, ground state with }\varphi=\bar\varphi\text{)}.
$$

Moreover, from

$$
\begin{aligned}
D^{-1}(X,Y)&=D_0^{-1}(X,Y)+\Pi(X,Y)=-\bar\Gamma^{(2)}(X,Y)=D_0^{-1}[1+D_0\Pi],\\
\Rightarrow\ D&=[1+D_0\Pi]^{-1}D_0=D_0-D_0\Pi D_0+D_0\Pi D_0\Pi D_0-\cdots,
\end{aligned}
$$

where

$$
\bar\Gamma^{(2)}=\frac{\delta^2\Gamma[\varphi]}{\delta\varphi(X_1)\delta\varphi(X_2)}\bigg|_{\varphi=\bar\varphi}=\langle\phi(X_1)\phi(X_2)\rangle_{\text{1PI}},
$$

![Figure 3](/posts/finite-temperature-qft-note-9/fig_3.png)

$-\bar\Gamma^{(2)}=D_0^{-1}+\Pi$, i.e. after removing $D_0^{-1}(X,Y)$, $\bar\Gamma^{(2)}$ is equivalent to the 1PI self-energy $\Pi$.

From $\int_ZG^{(2)}(Y,Z)\Gamma^{(2)}(Z,X)=-\delta^{(4)}(X-Y)$:

![Figure 4](/posts/finite-temperature-qft-note-9/fig_4.png)

$$
\Downarrow\qquad \int_{Z,X}G^{(2)}(Y,Z)\,\Gamma^{(2)}(Z,X)\,G^{(2)}(X,U)=-G^{(2)}(Y,U)
$$

![Figure 5](/posts/finite-temperature-qft-note-9/fig_5.png)

Hence $\Gamma^{(2)}$ is the connected 2-point correlation function with 2 full propagators removed.

**The case $n=3$**: take the functional derivative of $G^{(2)}$.

$$
G^{(3)}(V,Y,U)=\frac{\delta^3W[J]}{\delta J(V)\delta J(Y)\delta J(U)}=\frac{\delta}{\delta J(V)}G^{(2)}(Y,U),
$$

Chain rule:

$$
\frac{\delta}{\delta J(V)}=\int_W\frac{\delta\varphi(W)}{\delta J(V)}\frac{\delta}{\delta\varphi(W)}=\int_W\frac{\delta^2W[J]}{\delta J(V)\delta J(W)}\frac{\delta}{\delta\varphi(W)}=\int_WG^{(2)}(V,W)\frac{\delta}{\delta\varphi(W)}.
$$

Apply $\frac{\delta}{\delta J(V)}$ to the relation $-\int G^{(2)}\Gamma^{(2)}G^{(2)}=G^{(2)}$ above ($\frac{\delta}{\delta J(V)}$ acts on each of the two $G^{(2)}$, and $\int_WG^{(2)}(V,W)\frac{\delta}{\delta\varphi(W)}$ acts on $\Gamma^{(2)}$):

$$
\begin{aligned}
\frac{\delta}{\delta J(V)}G^{(2)}(Y,U)&=G^{(3)}(V,Y,U)\\
&=\int_WG^{(2)}(V,W)\frac{\delta}{\delta\varphi(W)}\Big[-\int_{Z,X}G^{(2)}(Y,Z)\Gamma^{(2)}(Z,X)G^{(2)}(X,U)\Big]\\
&=-\int_{Z,X}\Big[G^{(3)}(V,Y,Z)\underbrace{\Gamma^{(2)}(Z,X)G^{(2)}(X,U)}_{-\delta(Z-U)}\\
&\hspace{5.4em}+G^{(2)}(Y,Z)\int_WG^{(2)}(V,W)\,\Gamma^{(3)}(W,Z,X)\,G^{(2)}(X,U)\\
&\hspace{5.4em}+\underbrace{G^{(2)}(Y,Z)\Gamma^{(2)}(Z,X)}_{-\delta(Y-X)}G^{(3)}(V,X,U)\Big]\\
&=2G^{(3)}(V,Y,U)\\&\quad-\int_{Z,X}G^{(2)}(Y,Z)\int_WG^{(2)}(V,W)\,\Gamma^{(3)}(W,Z,X)\,G^{(2)}(X,U),
\end{aligned}
$$

> **[$n=3$]**
> 
> $$G^{(3)}(V,Y,U)=\int_{X,W,Z}G^{(2)}(V,W)\,G^{(2)}(Y,Z)\,\Gamma^{(3)}(W,Z,X)\,G^{(2)}(X,U).$$
>

![Figure 6](/posts/finite-temperature-qft-note-9/fig_6.png)

Hence $\bar\Gamma^{(3)}$ is the connected 3-point correlation function with all 3 full propagators removed.

**Diagrams for $n=4$**:

![Figure 7](/posts/finite-temperature-qft-note-9/fig_7.png)

Or keep only $G^{(2)}$ and express $G^{(3)}$ through $\Gamma^{(3)}$ and $G^{(2)}$ (the large dark circles are $\Gamma^{(3)}$, $\Gamma^{(4)}$; the small light circles are full propagators):

![Figure 8](/posts/finite-temperature-qft-note-9/fig_8.png)

We can switch to momentum space by Fourier transforming each external leg:

$$
\Gamma^{(n)}(X_1,\dots,X_n)=\frac TV\sum_{K_1}\cdots\frac TV\sum_{K_n}e^{i(K_1\cdot X_1+\cdots+K_n\cdot X_n)}\,\tilde\Gamma^{(n)}(K_1,\dots,K_n)\times\frac VT\,\delta^{(4)}_{K_1+\cdots+K_n} .
$$

For a uniform field (zero mode only),

$$
\Gamma[\varphi]=\frac VT\sum_{n=1}^\infty\frac{1}{n!}\tilde\Gamma^{(n)}(0,\dots,0)\,\varphi^n .
$$

Since $\Gamma^{(1)}(X)=-J(X)$, for the case without external field, $J=0$, the $n=1$ term can be dropped:

> **[1PI expansion of the effective potential]**
> 
> $$\mathcal V_{\text{eff}}(\varphi)=-\sum_{n=2}^\infty\frac{1}{n!}\tilde\Gamma^{(n)}(0,\dots,0)\,\varphi^n .$$
>

## References

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
