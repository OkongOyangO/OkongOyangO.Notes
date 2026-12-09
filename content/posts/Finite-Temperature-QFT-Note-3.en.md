---
title: "😥Finite-Temperature QFT Note (3) | Complex Scalar Field"
date: 2022-01-24T10:36:49+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

I've been slacking off the whole time, so progress is super slow...

<!--more-->

This time we continue with the complex scalar field in the imaginary-time path integral. Since the complex scalar field has a Global U(1) Symmetry, the symmetry corresponds to a conserved current and hence a conserved charge, which leads us to introduce a chemical potential. After introducing it, we will also see that different values of the chemical potential can lead to spontaneous symmetry breaking and Bose-Einstein condensation.

This note mainly covers:

+ The conserved current of the complex scalar field

+ Derivation of the effective Lagrangian

+ The partition function of the Noninteracting complex scalar field

+ The cases $\mu = m$ and $\mu < m$, and the BEC state with macroscopic occupation (Macrooccupation)

Here are the notes:

**Handwritten original (PDF):** [ftqft_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_03/ftqft_03_handwritten.pdf)

**LaTeX typeset version (PDF):** [ftqft_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_03/ftqft_03_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/460992931>

---

## 2.4　Complex Scalar Field

## Conserved Charge & Chemical Potential $\mu$

The SHO and the Neutral scalar field considered before have no conserved charge, but with the Complex Scalar Field we will run into one!

The corresponding Lagrangian density:

$$
\mathcal L=\partial_\mu\Phi^*\partial^\mu\Phi-m^2\Phi^*\Phi-V(2\Phi^*\Phi).
$$

We can split the complex field into a real part $\phi_1$ & an imaginary part $\phi_2$:

$$
\Phi=\frac{1}{\sqrt2}(\phi_1+i\phi_2),
$$

$$
\mathcal L=\frac12\big[\partial_\mu\phi_1\partial^\mu\phi_1+\partial_\mu\phi_2\partial^\mu\phi_2-m^2(\phi_1^2+\phi_2^2)\big]-V(\phi_1^2+\phi_2^2).
$$

This Lagrangian has a continuous symmetry! Perform a Global $U(1)$ Transformation

$$
\Phi\longrightarrow\Phi'=e^{i\alpha}\Phi .
$$

By Noether's theorem, this corresponds to a **conserved charge**

$$
Q=\int_Vd^3\vec x\,J^0,
$$

$$
\text{Noether current:}\quad J^\mu=i\big[\Phi^*\partial^\mu\Phi-(\partial^\mu\Phi^*)\Phi\big]=\phi_2\partial^\mu\phi_1-\phi_1\partial^\mu\phi_2 .
$$

With the conserved charge $N=Q$ (**number of particles $-$ number of antiparticles**), we can define a Chemical Potential.

## conjugated field

**(To derive the form of $\mathcal H$)**

$$
\pi_1\equiv\frac{\partial\mathcal L}{\partial\dot\phi_1}=\dot\phi_1,\qquad \pi_2\equiv\frac{\partial\mathcal L}{\partial\dot\phi_2}=\dot\phi_2 .
$$

The conserved quantum number can then be expressed as

$$
N=\int_Vd^3\vec x\,\mathcal N,\qquad \mathcal N=J^0=\phi_2\pi_1-\phi_1\pi_2 .
$$

The corresponding Hamiltonian density:

$$
\mathcal H=\pi_1\dot\phi_1+\pi_2\dot\phi_2-\mathcal L(\phi,\pi)
=\frac12\sum_{i=1,2}\big[\pi_i^2+(\nabla\phi_i)^2+m^2\phi_i^2\big]+V(\phi_1^2+\phi_2^2),
$$

The first part is just 2 real scalar fields.

The corresponding grand partition function $\mathcal Z$ is

$$
\mathcal Z=\mathrm{Tr}\,e^{-\beta\hat K}=\mathrm{Tr}\,e^{-\beta(\hat H-\mu\hat N)} .
$$

Path Integral result:

> \(i\) Carry out a Wick rotation, denoting $\tau\equiv it$.  
> (ii) Introduce $\mathcal L_E=-\mathcal L_M(\tau\equiv it)=\frac m2\big(\frac{dx}{d\tau}\big)^2+V(x)$.  
> (iii) Restrict $\tau$ to the interval $(0,\beta\hbar)$.  
> (iv) Require periodicity of $x(\tau)$, i.e., $x(\beta\hbar)=x(0)$.

$$
\mathcal Z=\mathcal R\int_{\text{PBC}}\mathcal D\pi_1\mathcal D\pi_2\int_{\text{PBC}}\mathcal D\phi_1\mathcal D\phi_2\,
\exp\Big[\int_X\big(\pi_1\dot\phi_1+\pi_2\dot\phi_2-\mathcal H+\mu\mathcal N\big)\Big],
\qquad \dot\phi_K=i\partial_\tau\phi_K ,
$$

$\mathcal R\propto V^{2F}$, because there are 2 real scalar fields.

The exponent:

$$
\begin{aligned}
&\pi_1\dot\phi_1+\pi_2\dot\phi_2-\mathcal H+\mu\mathcal N\\
&=\pi_1\dot\phi_1+\pi_2\dot\phi_2-\frac12(\pi_1^2+\pi_2^2)+\mu(\phi_2\pi_1-\phi_1\pi_2)
-\frac12\sum_i\big[(\nabla\phi_i)^2+m^2\phi_i^2\big]-V(\phi_1^2+\phi_2^2)\\
&=-\frac12\big[\pi_1^2-2\pi_1(\dot\phi_1+\mu\phi_2)\big]-\frac12\big[\pi_2^2-2\pi_2(\dot\phi_2-\mu\phi_1)\big]
-\frac12\sum_i\big[(\nabla\phi_i)^2+m^2\phi_i^2\big]-V(\phi_1^2+\phi_2^2),
\end{aligned}
$$

**Complete the square $\to$ it becomes a Gaussian integral.**

## Completing the Square to Integrate Out the $\pi$ Fields

Here define $\pi_1'\equiv\pi_1-\dot\phi_1-\mu\phi_2$, $\pi_2'\equiv\pi_2-\dot\phi_2+\mu\phi_1$; the corresponding Jacobian is 1, and the integrals over $\pi_i'$ can be done separately. The **leftover terms after completing the square** are then

$$
\begin{aligned}
&\frac12(\dot\phi_1+\mu\phi_2)^2+\frac12(\dot\phi_2-\mu\phi_1)^2-\frac12\sum_{i=1,2}\big[(\nabla\phi_i)^2+m^2\phi_i^2\big]-V\\
&=\frac12\sum_{i=1,2}\big[\dot\phi_i^2-(\nabla\phi_i)^2-(m^2-\mu^2)\phi_i^2\big]-V+\mu(\dot\phi_1\phi_2-\dot\phi_2\phi_1)\\
&=\mathcal L+\mu^2|\Phi|^2+\mu\mathcal N\\
&=\mathcal L(m^2\to m^2-\mu^2)+\mu\mathcal N\equiv\mathcal L_{\text{eff}},
\end{aligned}
$$

**$\mu(\dot\phi_1\phi_2-\dot\phi_2\phi_1)$ is the cross term, and it is also the expression for $\mathcal N(\phi,\dot\phi)$.**

\# The corresponding Lagrangian density (same as above):

$$
\mathcal L=\partial_\mu\Phi^*\partial^\mu\Phi-m^2\Phi^*\Phi-V(2\Phi^*\Phi),\qquad \Phi=\frac{1}{\sqrt2}(\phi_1+i\phi_2),
$$

$$
\mathcal L=\frac12\big[\partial_\mu\phi_1\partial^\mu\phi_1+\partial_\mu\phi_2\partial^\mu\phi_2-m^2(\phi_1^2+\phi_2^2)\big]-V(\phi_1^2+\phi_2^2).
$$

The Partition Function then becomes

> **[Complex scalar field with chemical potential]**
> 
> $$\mathcal Z=C\int\mathcal D\phi_1\mathcal D\phi_2\,\exp\Big(\int_X\mathcal L_{\text{eff}}\Big),\qquad \mathcal L_{\text{eff}}=\mathcal L(m^2\to m^2-\mu^2)+\mu\mathcal N .$$
>

## Remarks

1.  The result is not simply $\mathcal L+\mu\mathcal N$: there is also a $\mu^2|\Phi|^2$ term, because the conserved charge involves $\dot\phi$ or $\pi$.

2.  At finite chemical potential $\mu$, the mass term $\to-(m^2-\mu^2)|\Phi|^2$. Even for the $m^2>0$ case, **SSB (spontaneous symmetry breaking)** can occur under the condition $\mu^2>m^2$ (**cf. Landau Theory: a sign change of the quadratic coefficient $\Rightarrow$ SSB**) $\Rightarrow$ nonzero expectation value of the field $\langle\Phi\rangle\neq0$ $\to$ density / chemical potential induced SSB, similar to BEC / superfluidity.

3.  $\mathcal L_{\text{eff}}$ can be written as

$$
\mathcal L_{\text{eff}}=(\partial_0+i\mu)\Phi^*(\partial_0-i\mu)\Phi-\nabla\Phi^*\cdot\nabla\Phi-m^2\Phi^*\Phi-V .
$$

$\Rightarrow$ introduce an artificial gauge field $A_\mu=(\mu,\vec 0)$ and define the covariant derivative

$$
D_\mu\equiv\partial_\mu-iA_\mu ,
$$

so that it can be written as $\mathcal L_{\text{eff}}=(D_\mu\Phi)^*(D^\mu\Phi)-m^2\Phi^*\Phi-V$.

The partition function is now

$$
\begin{aligned}
\mathcal Z&=\Big(\mathcal R\int_{\text{PBC}}\prod_{i=1,2}\mathcal D\pi_i\,\exp\Big(-\frac12\int_X\sum_{i=1,2}\pi_i'^2\Big)\Big)
\int_{\text{PBC}}\prod_{i=1,2}\mathcal D\phi_i\,\exp\Big(\int_X\mathcal L_{\text{eff}}\Big)\\
&=\mathcal R'\int_{\text{PBC}}\mathcal D\phi_1\mathcal D\phi_2\,\exp\Big(\int_X\mathcal L_{\text{eff}}\Big),
\end{aligned}
$$

From now on we focus only on this part, which is what the Thermodynamics depends on. The discussion above holds for both noninteracting & interacting systems, even for the ($m^2<0$) case **(contained in the information in $V$)**.

## Noninteracting Complex scalar field

Noninteracting $\Rightarrow V=0$, so we can Fourier transform the fields:

$$
\phi_i(X)=\frac{1}{\sqrt{TV}}\sum_Ke^{-iK\cdot X}\phi_{i,K}\qquad\Big(\text{}\sum_K=\beta V\int_K\text{ and the FT coefficients}\Big).
$$

completing the space-time integration ($k_0=-i\omega_n$):

$$
\int_X\mathcal L_{\text{eff}}=-\frac{1}{2T^2}\sum_K\Big[\sum_{i=1,2}(m^2-\mu^2-K^2)\phi_{i,K}\phi_{i,-K}
+2\mu ik_0\big(\phi_{1,K}\phi_{2,-K}-\phi_{2,K}\phi_{1,-K}\big)\Big],
$$

**The first term comes from $\mathcal L(m^2\to m^2-\mu^2)$, the second from $\mu\mathcal N$**; the second term is a mixing term $\to$ remove it by a method similar to matrix diagonalization.

## Changing Variables to Remove the Mixing Term

introduce new modes as

$$
\begin{cases}
\phi_K^+\equiv\dfrac{1}{\sqrt2}(\phi_{1,K}+i\phi_{2,K}), & \phi_K^-\equiv\dfrac{1}{\sqrt2}(\phi_{1,K}-i\phi_{2,K}),\\[3mm]
\phi_{1,K}=\dfrac{1}{\sqrt2}(\phi_K^++\phi_K^-), & \phi_{2,K}=\dfrac{1}{\sqrt2\,i}(\phi_K^+-\phi_K^-),
\end{cases}
$$

so that

$$
\begin{cases}
\phi_{1,K}\phi_{1,-K}+\phi_{2,K}\phi_{2,-K}=\phi_K^-\phi_{-K}^++\phi_K^+\phi_{-K}^-,\\
i\big(\phi_{1,K}\phi_{2,-K}-\phi_{2,K}\phi_{1,-K}\big)=\phi_K^-\phi_{-K}^+-\phi_K^+\phi_{-K}^-,
\end{cases}
$$

Hence (**with $K\to-K$ in the second term**)

$$
\begin{aligned}
\int_X\mathcal L_{\text{eff}}&=-\frac{1}{2T^2}\sum_K\Big[(m^2-\mu^2-K^2+2\mu k_0)\phi_K^-\phi_{-K}^++(m^2-\mu^2-K^2-2\mu k_0)\phi_K^+\phi_{-K}^-\Big]\\
&=-\frac{1}{T^2}\sum_K(m^2-\mu^2-K^2+2\mu k_0)\phi_K^-\phi_{-K}^+ .
\end{aligned}
$$

## Extracting the Independent $\mathrm{Re}\,\phi_K^-$ & $\mathrm{Im}\,\phi_K^-$ for Integration

Fourier modes are not all indep.:

$$
\mathrm{Re}\,\phi_{-K}^+=\frac{1}{\sqrt2}\big(\mathrm{Re}\,\phi_{1,-K}-\mathrm{Im}\,\phi_{2,-K}\big)=\frac{1}{\sqrt2}\big(\mathrm{Re}\,\phi_{1,K}+\mathrm{Im}\,\phi_{2,K}\big)=\mathrm{Re}\,\phi_K^-,
$$

Similarly $\mathrm{Im}\,\phi_{-K}^+=-\mathrm{Im}\,\phi_K^-$. **In fact, from start to finish only $\#(\phi_1,\phi_2)=2$ real scalar fields are independent.** And

$$
\phi_K^-\phi_{-K}^+=(\mathrm{Re}\,\phi_K^-)^2+(\mathrm{Im}\,\phi_K^-)^2,\qquad
\prod_{i=1,2}\mathcal D\phi_i\ \to\ \prod_K d\,\mathrm{Re}\,\phi_K^-\,d\,\mathrm{Im}\,\phi_K^- .
$$

## Remark on $\mu=m$ case

$$
\int_X\mathcal L_{\text{eff}}=-\frac{1}{T^2}\sum_K\underbrace{(m^2-\mu^2-K^2+2\mu k_0)}_{{=\,m^2+\vec k^2+\omega_n^2-\mu^2-2i\mu\omega_n}}\phi_K^-\phi_{-K}^+ .
$$

exception: $\mu=m\to$ zero mode $K=0$ contribution vanishes. **The $\int_X\mathcal L_{\text{eff}}$ above sits in the exponent of the integrand, so the integral over the zero mode $\to\int\phi_{K=0}$ (a constant) diverges.** The zero-mode $\phi_K^-$ are then cyclical variables. $\Rightarrow$ Because BEC occurs at this $\mu=m$, we are not allowed to integrate over this variable: a macroscopic number of particles condenses into the $K=0$ mode, and the integral over the cyclic variable diverges.

## $\mu< m$ case

No BEC occurs here, and the partition function is (dropping thermodynamically irrelevant constants):

$$
\begin{aligned}
\mathcal Z_0&=\int\prod_Kd\,\mathrm{Re}\,\phi_K^-\,d\,\mathrm{Im}\,\phi_K^-\,
\exp\Big\{-\sum_K\frac{m^2-\mu^2-K^2+2\mu k_0}{T^2}\big[(\mathrm{Re}\,\phi_K^-)^2+(\mathrm{Im}\,\phi_K^-)^2\big]\Big\}\\
&=\prod_K\Big(\frac{m^2-\mu^2-K^2+2\mu k_0}{T^2}\Big)^{-1}=\prod_K\Big[\frac{E_{\vec k}^2-(k_0-\mu)^2}{T^2}\Big]^{-1},
\end{aligned}
$$

It is already diagonal, so the Gaussian integral can be done.

To further compute the Matsubara sum in $\ln\mathcal Z_0$, the product of $K$ & $-K$ term is

$$
\begin{aligned}
&\big[E_{\vec k}^2-(k_0+\mu)^2\big]\big[E_{\vec k}^2-(-k_0+\mu)^2\big]=\big[E_{\vec k}^2-(k_0+\mu)^2\big]\big[E_{\vec k}^2-(k_0-\mu)^2\big]\\
&=\big(E_{\vec k}^2-\mu^2-k_0^2\big)^2-4\mu^2k_0^2=\big(E_{\vec k}^2-\mu^2+\omega_n^2\big)^2+4\mu^2\omega_n^2\\
&=\omega_n^4+\omega_n^2\big[(E_{\vec k}-\mu)^2+(E_{\vec k}+\mu)^2\big]+(E_{\vec k}-\mu)^2(E_{\vec k}+\mu)^2\\
&=\big[\omega_n^2+(E_{\vec k}-\mu)^2\big]\big[\omega_n^2+(E_{\vec k}+\mu)^2\big],
\end{aligned}
$$

**Pulling out $\omega_n$ makes the sum over Matsubara modes convenient**; symmetrical under the transformation $\mu\to-\mu$. Hence

$$
\mathcal Z_0=\prod_{(K,-K),\,K\neq0}\Big(\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big)^{-1}\Big(\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big)^{-1}
$$

$$
\times\underbrace{\Big(\frac{m^2-\mu^2}{T^2}\Big)^{-1}}_{K=0}.
$$

Taking $K\to-K$ in the sum is symmetric, since it is a pair sum over $(K,-K)$ to begin with. So we can further write

$$
\mathcal Z_0=\prod_K\Big(\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big)^{-\frac12}\Big(\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big)^{-\frac12},
$$

$$
\ln\mathcal Z_0=-\frac12\sum_K\Big[\ln\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}+\ln\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big].
$$

Compare with the neutral scalar field:

$$
\ln\mathcal Z_0=-\frac12\sum_K\ln\big[\beta^2\mathcal D_0^{-1}(K)\big]=-\frac12\sum_K\ln\frac{\omega_n^2+E_{\vec k}^2}{T^2},
$$

$$
\big(\mathcal D_0^{-1}(K)\equiv m^2-K^2=m^2+\vec k^2+\omega_n^2=\omega_n^2+E_{\vec k}^2\big).
$$

We find that the Complex Scalar Field has 2 contributions: **a particle with chemical potential $+\mu$ & an antiparticle with chemical potential $-\mu$.** The Matsubara sum is computed exactly as for the neutral scalar field; just replace $E_{\vec k}$ by $E_{\vec k}\pm\mu$.

> **[Grand potential of the complex scalar field ($\mu< m$)]**
> 
> $$\begin{aligned} \Omega=-T\ln\mathcal Z_0&=V\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{E_{\vec k}-\mu}{2}+T\ln\big(1-e^{-(E_{\vec k}-\mu)/T}\big)\\ &\qquad+\frac{E_{\vec k}+\mu}{2}+T\ln\big(1-e^{-(E_{\vec k}+\mu)/T}\big)\Big]\\ &=V\int\frac{d^3\vec k}{(2\pi)^3}\Big[E_{\vec k}+T\ln\big(1-e^{-(E_{\vec k}-\mu)/T}\big)+T\ln\big(1-e^{-(E_{\vec k}+\mu)/T}\big)\Big] \end{aligned}$$
>
> $\ln(1-e^{-(E_{\vec k}-\mu)/T})$ diverges at $m=\mu$. **The calculation above applies only to the $\mu< m$ case.**
>

## $\mu=m$ case

The system needs a new degree of freedom to describe the macrooccupation. From the field-theory viewpoint, we must introduce the expectation value of the complex field, so that

$$
\phi_i(X)\equiv\langle\phi_i(X)\rangle+\phi_i'(X),\qquad\text{}\langle\cdots\rangle\text{: thermal average},
$$

$$
\langle F[\phi_1,\phi_2]\rangle\equiv\frac1{\mathcal Z}\int\prod_{i=1,2}\mathcal D\phi_i\,F[\phi_1,\phi_2]\exp\Big(\int_X\mathcal L_{\text{eff}}\Big)
=\frac{\int\prod_{i=1,2}\mathcal D\phi_i\,F[\phi_1,\phi_2]\exp\big(\int_X\mathcal L_{\text{eff}}\big)}{\int\prod_{i=1,2}\mathcal D\phi_i\,\exp\big(\int_X\mathcal L_{\text{eff}}\big)} .
$$

$$
\langle\Phi(X)\rangle=\frac{1}{\sqrt2}\langle\phi_1(X)+i\phi_2(X)\rangle\equiv\zeta e^{i\theta} .
$$

Now substitute $\Phi(X)=\zeta e^{i\theta}+\Phi'(X)$ into $\mathcal L_{\text{eff}}$: we find that, for the quantum fluctuation $\Phi'$, under a $U(1)$ transformation $\mathcal L_{\text{eff}}$ is not $U(1)$ invariant. This is the very spirit of SSB. **$\mathcal L_{\text{eff}}$ is invariant under the symmetry transformation of the original field $\Phi$, but the realized ground state is not.**

Since the original field $\Phi$ has $U(1)$ symmetry, $\theta$ can be chosen freely; we may as well take $\theta=0$, so that

$$
\langle\phi_1(X)\rangle=\sqrt2\,\zeta,\qquad \langle\phi_2(X)\rangle=0 ,
$$

and a nonzero $\zeta\Rightarrow$ macrooccupation. We further require that the Constant in the quantum fluctuation $\phi_i'(X)$, i.e. the zero modes, be absorbed into $\langle\phi_i(X)\rangle$, s.t. the quantum fluctuation $\phi_i'$ has no zero mode in its Fourier expansion, i.e.

$$
\phi_i'(X)=\frac{1}{\sqrt{TV}}\sum_{K\neq0}e^{-iK\cdot X}\phi_{i,K}' .
$$

So the FT of the fields $\phi_1$, $\phi_2$ now reads

$$
\begin{cases}
\phi_1(X)=\sqrt2\,\zeta+\dfrac{1}{\sqrt{TV}}\displaystyle\sum_{K\neq0}e^{-iK\cdot X}\phi_{1,K}',\\[3mm]
\phi_2(X)=\dfrac{1}{\sqrt{TV}}\displaystyle\sum_{K\neq0}e^{-iK\cdot X}\phi_{2,K}' .
\end{cases}
$$

inverse FT:

$$
\phi_{i,K}=\sqrt{\frac{T^3}{V}}\int_Xe^{iK\cdot X}\phi_i(X).
$$

Correspondingly, from the inverse FT we obtain the zero mode:

$$
\phi_{1,K=0}=\sqrt{2TV}\,\zeta,\qquad \phi_{2,K=0}=0,
$$

and the corresponding $\phi_K^\pm$:

$$
\phi_0^+=\phi_0^-=\frac{1}{\sqrt2}\phi_{1,K=0}=\sqrt{TV}\,\zeta .
$$

$$
\int_X\mathcal L_{\text{eff}}=-\frac{1}{T^2}\sum_{K\neq0}(m^2-\mu^2-K^2+2\mu k_0)\phi_K^-\phi_{-K}^+
\underbrace{-\frac VT(m^2-\mu^2)\zeta^2}_{\text{zero-mode contribution pulled out}} .
$$

Hence (the $\zeta^2$ term does not take part in the integration)

$$
\begin{aligned}
\mathcal Z_0&=\prod_{K\neq0}\Big[\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big]^{-\frac12}\Big[\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big]^{-\frac12}
\times\exp\Big\{-\frac VT(m^2-\mu^2)\zeta^2\Big\},\\
\ln\mathcal Z_0&=-\frac12\sum_{K\neq0}\Big[\ln\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}+\ln\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big]-\frac VT(m^2-\mu^2)\zeta^2 .
\end{aligned}
$$

To still be able to compute the Matsubara sum, we can add the zero mode back into $\sum_K$, since its contribution is negligible in the thermodynamic limit: the corresponding term $\sim\frac TV\ln\frac{m^2-\mu^2}{T^2}$ vanishes because, as $V\to\infty$, $T/V\to0$, so it can be dropped.

> **[Grand potential with condensate]**
> 
> $$\frac{\Omega_0}{V}=(m^2-\mu^2)\zeta^2+\int\frac{d^3\vec k}{(2\pi)^3}\Big[E_{\vec k}+T\ln\big(1-e^{-(E_{\vec k}-\mu)/T}\big)+T\ln\big(1-e^{-(E_{\vec k}+\mu)/T}\big)\Big]$$
>

net charge density (net particle number density $\mathcal N$):

$$
n_0\equiv-\frac1V\frac{\partial\Omega_0}{\partial\mu}\Big|_{T,V}=n_c+n_{\text{ex}}(T,\mu),
$$

$n_c$ is the density of the condensate, $n_c=2\zeta^2\mu$ (from the $(m^2-\mu^2)\zeta^2$ term); $n_{\text{ex}}$ is the net charge density of the thermal excitations (from the integral term):

$$
n_{\text{ex}}(T,\mu)=\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{1}{e^{(E_{\vec k}-\mu)/T}-1}-\frac{1}{e^{(E_{\vec k}+\mu)/T}-1}\Big]\qquad\text{{(2 Bose distributions)}}.
$$

**BEC is associated with the particle (not the antiparticle):** at $\mu=m$, particle occupation at $\vec k=0\Rightarrow$ divergent.

## Determining $\zeta$

$\zeta$ is the order parameter, determined by minimizing the effective potential (here $\Omega_0$):

$$
\Rightarrow\quad0=\frac{\partial\Omega_0}{\partial\zeta}\Big|_{T,V,\mu}=2V\zeta(m^2-\mu^2).
$$

For $\mu< m$, $\zeta=0$ is indeed the minimum of $\Omega_0$; whereas for $\mu=m$, $\zeta$ is undetermined.

The reason is that $\mu$ is then no longer a thermodynamic variable, since it stays pinned at $\mu=m$ (analogous to $\mu_{\mathrm{NR}}=\mu-m=0$ in the non-relativistic case). So we can use the total occupation of the excited states to determine $n_c$: from

$$
n_c=2\zeta^2\mu,\qquad n_0=n_c+n_{\text{ex}}(T,\mu=m)
$$

we obtain $\zeta$ (analogous to finding $n_c$ in the NR case):

> **[Condensate order parameter]**
> 
> $$\zeta=\sqrt{\frac{n_0-n_{\text{ex}}(T,\mu=m)}{2m}}$$
>

## Critical Temperature $T_c$

As $T\to0$, $n_{\text{ex}}\to0$, so $n_c=n_0$. There exists a critical temperature $T_c$ s.t.

$$
n_0=n_{\text{ex}}(T=T_c,\mu=m)=\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{1}{e^{(E_{\vec k}-m)/T_c}-1}-\frac{1}{e^{(E_{\vec k}+m)/T_c}-1}\Big].
$$

## Two Tractable Limits (Statistical Mechanics)

**In the ultra-relativistic limit**: $n_0\gg m^3$, $m\ll T_c$ (tiny rest mass). Then $E_{\vec k}\simeq|\vec k|$ (ultra-relativistic dispersion), so

$$
n_{\text{ex}}(T,\mu)=\frac{\mu T^2}{3}+\frac{\mu^3}{6\pi^2},
$$

> **[ultra-relativistic $T_c$]**
> 
> $$T_c=\sqrt{\frac{3n_0}{m}}$$
>

**In the non-relativistic limit**: $n_0\ll m^3$, $T_c\ll m$ (large rest energy, so the anti-particle part can be neglected). Then $E_{\vec k}\simeq m+|\vec k|^2/2m$, and after dropping the anti-particle part

$$
n_{\text{ex}}(T,m)\simeq\int_0^\infty\frac{4\pi k^2dk}{(2\pi)^3}\,\frac{1}{e^{(k^2/2m)/T}-1}=\Big(\frac{mT}{2\pi}\Big)^{3/2}\zeta\Big(\frac32\Big).
$$

This gives the famous result of statistical mechanics:

> **[non-relativistic $T_c$]**
> 
> $$T_c=\frac{2\pi}{m}\Big(\frac{n_0}{\zeta(\frac32)}\Big)^{2/3}$$
>

## References

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
