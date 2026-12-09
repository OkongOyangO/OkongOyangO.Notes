---
title: "🤨Finite-Temperature QFT Note (8) | Finite-Temperature Green's Functions and Linear Response Theory"
date: 2022-05-09T21:13:53+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

This section continues [Quantum Many-Body Note (1) | Linear Response and Green's Functions]({{< relref "/posts/Many-Body-Note-1.md" >}}) within finite-temperature quantum field theory: we take the Green's functions and linear response that we previously used in the zero-temperature Operator Formalism, combine them with our finite-temperature QFT from before, and generalize them to finite temperature.

<!--more-->

The key question: how exactly are the quantities we computed with finite-temperature QFT in the previous chapters (the Thermal Propagator, the spectral density, and so on) related to Green's functions?

Answer: the Thermal Propagator we computed earlier in the Imaginary Formalism is in fact the Imaginary-time-ordered Green's function. Analytically continuing it gives the Real-time Retarded Green Function, and only the Real-time Green Function has a concrete physical meaning, describing the propagation of an excitation. Likewise, taking its imaginary part gives the spectral density, whose physical meaning is the density of states that can be measured in spectroscopy experiments.

Linear response theory can also be generalized to field theory. The main idea is to couple the system to a fictitious external field that couples to the physical quantity of interest. The Path Integral of the system with the external field gives the generative functional; taking a functional derivative pulls out the quantity of interest, so that its expectation value can be computed, and taking two functional derivatives gives the correlator. Since the path integral comes with time ordering built in, we directly obtain the time-ordered Green Function. For systems with Spontaneous Symmetry Breaking (SSB), we care about the connected part, i.e. the correlation of the fluctuations with the nonzero expectation value removed; the disconnected part can be removed by taking the logarithm, consistent with the path integral formalism.

Here are the notes:

**Handwritten original (PDF):** [ftqft_08_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_08/ftqft_08_handwritten.pdf)

**LaTeX typeset version (PDF):** [ftqft_08_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_08/ftqft_08_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/511775693>

---

## Chap 5. Green's Functions and Collective Excitations

**Recap of the previous chapters.** We used the imaginary-time path integral to compute several free and perturbative theories: $\phi^4$, QED, QCD. This chapter introduces the **Green's function formalism** (GF formalism) (canonical / path integral formalism), used to study collective excitations / quasiparticles (QP).

- To study excitation propagation $\to$ we need the **real-time Green's function** (real-time GF);

- The earlier imaginary-time path integral $\to$ the **thermal propagator** (GF).

The two are related by analytic continuation (Matsubara formalism / imaginary-time formalism).

## 5.1　Real-time GF: Bosonic Case

Back to the operator formalism, in the Heisenberg picture:

$$
\hat O(t,\vec x)\equiv e^{iHt}\,\hat O(0,\vec x)\,e^{-iHt}.
$$

Correspondingly, and analogously ($\tau=it$),

$$
\hat O(\tau,\vec x)\equiv e^{H\tau}\,\hat O(0,\vec x)\,e^{-H\tau}.
$$

For bosonic operators $\hat\phi_a$, $\hat\phi_b^\dagger$, define the **Wightman functions**:

> **[Wightman Functions]**
> 
> $$\begin{aligned} D^>_{ab}(t,\vec x;t',\vec x')&\equiv\langle\hat\phi_a(t,\vec x)\,\hat\phi_b^\dagger(t',\vec x')\rangle_\beta,\\ D^<_{ab}(t,\vec x;t',\vec x')&\equiv\langle\hat\phi_b^\dagger(t',\vec x')\,\hat\phi_a(t,\vec x)\rangle_\beta, \end{aligned} \qquad \langle\cdots\rangle_\beta=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\cdots\big]=\operatorname{Tr}[\hat\rho\cdots].$$
>

The two correlators are related by the **Kubo–Martin–Schwinger relation** (KMS relation):

> **[KMS Relation]**
> 
> $$D^<_{ab}(t+i\beta,\vec x;t',\vec x')=D^>_{ab}(t,\vec x;t',\vec x').$$
>

*Proof.*

$$
\begin{aligned}
\text{LHS}&=\langle\phi_b^\dagger(t',x')\,\phi_a(t+i\beta,x)\rangle_\beta
=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\phi_b^\dagger(t',x')\,e^{-\beta H}e^{\beta H}\phi_a(t+i\beta,x)\big]\\
&=\frac1Z\operatorname{Tr}\big[\phi_b^\dagger(t',x')\,e^{-\beta H}\,\underbrace{e^{\beta H}\phi_a(t+i\beta,x)e^{-\beta H}}_{\phi_a(t,x)}\big]
=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\phi_a(t,x)\,\phi_b^\dagger(t',x')\big]=\text{RHS}.
\end{aligned}
$$

$\square$

If there is temporal / translational symmetry, we can go to momentum space:

$$
\begin{cases}
D^>_{ab}(\omega,\vec k)\equiv\displaystyle\int_{-\infty}^{+\infty}\!dt\int_{-\infty}^{+\infty}\!d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\,D^>_{ab}(t,\vec x;0,\vec 0),\\[8pt]
D^<_{ab}(\omega,\vec k)\equiv\displaystyle\int_{-\infty}^{+\infty}\!dt\int_{-\infty}^{+\infty}\!d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\,D^<_{ab}(t,\vec x;0,\vec 0).
\end{cases}
$$

**KMS relation in momentum space.** (It comes from the periodicity along the imaginary-time direction.) From $D^<_{ab}(t+i\beta,\vec x;t',\vec x')=D^>_{ab}(t,\vec x;t',\vec x')$,

$$
e^{\omega\beta}\!\int\!dt\,d^3x\;e^{i[\omega(t+i\beta)-\vec k\cdot\vec x]}\,D^<_{ab}(t+i\beta,\vec x;0,\vec 0)=\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\,D^>_{ab}(t,\vec x;0,\vec 0),
$$

> **[KMS Relation in Momentum Space]**
> 
> $$e^{\beta\omega}\,D^<_{ab}(\omega,\vec k)=D^>_{ab}(\omega,\vec k).$$
>

## Spectral Density

(Related to the spectral representation defined in Chap 3.) Expanding the Wightman functions in eigenstates:

$$
\begin{aligned}
D^>_{ab}(\omega,\vec k)&=\frac1Z\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\operatorname{Tr}\big[e^{-\beta H}e^{itH}\phi_a(0,\vec x)e^{-itH}\phi_b^\dagger(0,\vec 0)\big]\\
&=\frac1Z\sum_{m,n}\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\operatorname{Tr}\big[\underbrace{e^{-\beta H}e^{itH}|m\rangle}_{\text{c-number}}\langle m|\phi_a(0,\vec x)\underbrace{e^{-itH}|n\rangle}_{\text{c-number}}\langle n|\phi_b^\dagger(0,\vec 0)\big]\\
&=\frac1Z\sum_{m,n}\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\,e^{-\beta E_m}e^{it(E_m-E_n)}\,\langle m|\hat\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle\\
&=\frac1Z\sum_{m,n}e^{-\beta E_m}\,2\pi\delta(\omega+E_m-E_n)\int\!d^3x\;e^{-i\vec k\cdot\vec x}\,\langle m|\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle .
\end{aligned}
$$

Similarly,

$$
D^<_{ab}(\omega,\vec k)=\frac1Z\sum_{m,n}e^{-\beta E_n}\,2\pi\delta(\omega+E_m-E_n)\int\!d^3x\;e^{-i\vec k\cdot\vec x}\,\langle m|\hat\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle .
$$

Since $\omega=E_n-E_m$, these two expressions reproduce the KMS relation.

Define

$$
\rho_{ab}(t,\vec x;t',\vec x')\equiv\big\langle[\hat\phi_a(t,\vec x),\hat\phi_b^\dagger(t',\vec x')]\big\rangle_\beta,
$$

i.e. the **spectral function**. Likewise, in momentum space,

$$
\rho_{ab}(\omega,\vec k)\equiv\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\,\rho_{ab}(t,\vec x;0,\vec 0).
$$

By the definition of the commutator, $\rho_{ab}=D^>_{ab}-D^<_{ab}$; combined with the KMS relation:

$$
\rho_{ab}(\omega,\vec k)=(e^{\beta\omega}-1)\,D^<_{ab}(\omega,\vec k)=(1-e^{-\beta\omega})\,D^>_{ab}(\omega,\vec k)
$$

> **[Wightman Functions and the Spectral Function]**
> 
> $$D^<_{ab}(\omega,\vec k)=n_B(\omega)\,\rho_{ab}(\omega,\vec k),\qquad D^>_{ab}(\omega,\vec k)=[1+n_B(\omega)]\,\rho_{ab}(\omega,\vec k).$$
>

One can also define the **statistical correlator**

$$
\Delta_{ab}(t,\vec x;t',\vec x')\equiv\big\langle\{\phi_a(t,\vec x),\phi_b^\dagger(t',\vec x')\}\big\rangle_\beta ,
$$

We have $\Delta_{ab}=D^>_{ab}+D^<_{ab}=[1+2n_B(\omega)]\,\rho_{ab}$ (in momentum space). $\Delta_{ab}(\omega,\vec k)$ is an even function of $\omega$, and $\rho_{ab}$ is odd: $[1+2n_B(-\omega)]=-[1+2n_B(\omega)]$.

**Summary**: so far we have defined

$$
D^>_{ab}=\langle\phi_a\phi_b^\dagger\rangle,\qquad D^<_{ab}=\langle\phi_b^\dagger\phi_a\rangle,\qquad
\rho_{ab}=\langle[\phi_a,\phi_b^\dagger]\rangle\ \text{(spectral function)},\qquad \Delta_{ab}=\langle\{\phi_a,\phi_b^\dagger\}\rangle .
$$

## Retarded / Advanced / Time-ordered Correlators

$$
\begin{aligned}
D^R_{ab}(t,\vec x;t',\vec x')&=i\big\langle\theta(t-t')\,[\hat\phi_a(t,\vec x),\hat\phi_b^\dagger(t',\vec x')]\big\rangle_\beta,\\
D^A_{ab}(t,\vec x;t',\vec x')&=-i\big\langle\theta(t'-t)\,[\hat\phi_a(t,\vec x),\hat\phi_b^\dagger(t',\vec x')]\big\rangle_\beta .
\end{aligned}
$$

**Real-time ordered**:

$$
D_{ab}(t,\vec x;t',\vec x')=\theta(t-t')\,D^>_{ab}+\theta(t'-t)\,D^<_{ab}\equiv\langle T\hat\phi_a\hat\phi_b^\dagger\rangle ,
$$

which corresponds to the real-time path integral, since the path integral comes with time ordering built in.

**Imaginary-time ordered**:

$$
D_{ab}(\tau,\vec x;\tau',\vec x')\equiv\langle T_\tau\hat\phi_a\hat\phi_b^\dagger\rangle ,
$$

which corresponds to the result of the imaginary-time path integral. Take

$$
D_{ab}(\tau,\vec x;0,\vec 0)\equiv\langle\phi_a(\tau,\vec x)\,\phi_b^\dagger(0,\vec 0)\rangle_\beta,\qquad \tau\in(0,\beta),
$$

and Fourier transform:

$$
D_{ab}(\omega_n,\vec k)=\int_0^\beta\!d\tau\int\!d^3x\;e^{-i(\omega_n\tau+\vec k\cdot\vec x)}\,D_{ab}(\tau,\vec x;0,\vec 0).
$$

$D_{ab}(\tau,\vec x;0,\vec 0)$-periodicity of $\tau$: here $\tau-\beta<0$,

$$
\begin{aligned}
D_{ab}(\tau-\beta,\vec x;0,\vec 0)&=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\phi_b^\dagger(0,\vec 0)\,\phi_a(\tau-\beta,\vec x)\big]
=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\phi_b^\dagger(0,\vec 0)\,e^{-\beta H}\phi_a(\tau,\vec x)e^{\beta H}\big]\\
&=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\phi_a(\tau,\vec x)\,\phi_b^\dagger(0,\vec 0)\big]=D_{ab}(\tau,\vec x;0,\vec 0).
\end{aligned}
$$

Hence the $\tau$ integration range is $(0,\beta)$, and $\omega_n=2\pi nT$ are the **bosonic Matsubara frequencies**. The inverse Fourier transform is

$$
D_{ab}(\tau,\vec x;0,\vec 0)=\frac1\beta\sum_n\int\!\frac{d^3k}{(2\pi)^3}\;e^{i(\omega_n\tau+\vec k\cdot\vec x)}\,D_{ab}(\omega_n,\vec k).
$$

**Summary**: we have introduced 4 more correlators

$$
\begin{aligned}
D^R_{ab}&=i\theta(t-t')\langle[\phi_a,\phi_b^\dagger]\rangle, &\qquad D_{ab}&=\langle T\phi_a\phi_b^\dagger\rangle,\\
D^A_{ab}&=-i\theta(t'-t)\langle[\phi_a,\phi_b^\dagger]\rangle, &\qquad D_{ab}&=\langle T_\tau\phi_a\phi_b^\dagger\rangle .
\end{aligned}
$$

Next we work out the relations among these correlators.

Using

$$
\theta(t)=i\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\,\frac{e^{-i\omega t}}{\omega+i\epsilon},\qquad\epsilon=0^+,
$$

we can represent the FT of $\theta(t)$. Since both $D^{R/A}_{ab}$ and $\rho_{ab}$ contain the commutator,

> **[Spectral Representation of the Retarded / Advanced Correlators]**
> 
> $$D^R_{ab}(\omega,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega-i\epsilon},\qquad D^A_{ab}(\omega,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega+i\epsilon}.$$
>

The denominators are $\omega'-(\omega+i\epsilon)$ and $\omega'-(\omega-i\epsilon)$, respectively: we can regard $D^R_{ab}$ as defined in the upper half $\omega$-plane, and $D^A_{ab}$ in the lower half $\omega$-plane.

Using $\dfrac{1}{x\pm i\epsilon}=\mathcal P\dfrac1x\mp i\pi\delta(x)$ and the fact that $\rho_{ab}$ is real (?), we can split the above into real and imaginary parts. Hence

$$
\operatorname{Im}D^R_{ab}(\omega,\vec k)=\tfrac12\rho_{ab}(\omega,\vec k),\qquad
\operatorname{Im}D^A_{ab}(\omega,\vec k)=-\tfrac12\rho_{ab}(\omega,\vec k),
$$

and $D^{R}_{ab}$, $D^{A}_{ab}$ have the same real part. Moreover,

$$
\rho_{ab}(\omega,\vec k)=-i\big[D^R_{ab}-D^A_{ab}\big].
$$

**Real-time-ordered correlator** (Feynman correlator $\langle\phi_a\phi_b^\dagger\rangle$):

$$
\begin{aligned}
D_{ab}(\omega,\vec k)&=\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\big[\theta(t)D^>_{ab}(t,\vec x;0,\vec 0)+\theta(-t)D^<_{ab}(t,\vec x;0,\vec 0)\big]\\
&=\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}
\times\Big\{\int\!\frac{d\omega'}{2\pi}\int\!\frac{d^3k'}{(2\pi)^3}\,e^{-i(\omega't-\vec k'\cdot\vec x)}\big[\theta(t)D^>_{ab}(\omega',\vec k')+\theta(-t)D^<_{ab}(\omega',\vec k')\big]\Big\}\\
&=\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\Big\{\int\!\frac{d\omega'}{2\pi}\int\!\frac{d^3k'}{(2\pi)^3}\,e^{-i(\omega't-\vec k'\cdot\vec x)}\big[\theta(t)e^{\beta\omega'}+\theta(-t)\big]n_B(\omega')\rho_{ab}(\omega',\vec k')\Big\}\\
&=\int\!\frac{d\omega'}{2\pi}\int\!\frac{d^3k'}{(2\pi)^3}\int\!d^3x\,\Big\{\int\!dt\;e^{i(\omega-\omega')t}\big[\theta(t)e^{\beta\omega'}+\theta(-t)\big]\Big\}e^{i(\vec k-\vec k')\cdot\vec x}\,n_B(\omega')\rho_{ab}(\omega',\vec k').
\end{aligned}
$$

From $\theta(t)=i\int\frac{d\omega}{2\pi}\frac{e^{-i\omega t}}{\omega+i\epsilon}$:

$$
\begin{aligned}
\int\!dt\;e^{i\omega t}\theta(t)&=i\int\!dt\int\!\frac{d\omega'}{2\pi}\,\frac{e^{i(\omega-\omega')t}}{\omega'+i\epsilon}=i\int\!d\omega'\,\frac{\delta(\omega-\omega')}{\omega'+i\epsilon}=\frac{i}{\omega+i\epsilon},\\
\int\!dt\;e^{i\omega t}\theta(-t)&=i\int\!dt\int\!\frac{d\omega'}{2\pi}\,\frac{e^{i(\omega+\omega')t}}{\omega'+i\epsilon}=i\int\!d\omega'\,\frac{\delta(\omega+\omega')}{\omega'+i\epsilon}=\frac{i}{-\omega+i\epsilon}=-\frac{i}{\omega-i\epsilon}.
\end{aligned}
$$

Hence (with $\int d^3x\,e^{i(\vec k-\vec k')\cdot\vec x}=(2\pi)^3\delta^3(\vec k-\vec k')$)

$$
\begin{aligned}
D_{ab}(\omega,\vec k)&=\int\!\frac{d\omega'}{2\pi}\int\!\frac{d^3k'}{(2\pi)^3}\int\!d^3x\,\Big\{\frac{i\,e^{\beta\omega'}}{\omega-\omega'+i\epsilon}-\frac{i}{\omega-\omega'-i\epsilon}\Big\}e^{i(\vec k-\vec k')\cdot\vec x}\,n_B(\omega')\rho_{ab}(\omega',\vec k')\\
&=i\int\!\frac{d\omega'}{2\pi}\Big\{\frac{e^{\beta\omega'}}{\omega-\omega'+i\epsilon}-\frac{1}{\omega-\omega'-i\epsilon}\Big\}n_B(\omega')\rho_{ab}(\omega',\vec k)\\
&=i\int\!\frac{d\omega'}{2\pi}\Big\{\frac{\rho_{ab}(\omega',\vec k)}{\omega-\omega'+i\epsilon}+\underbrace{\Big(\frac{1}{\omega-\omega'+i\epsilon}-\frac{1}{\omega-\omega'-i\epsilon}\Big)}_{=-2\pi i\,\delta(\omega-\omega')}n_B(\omega')\rho_{ab}(\omega',\vec k)\Big\}\\
&=i\int\!\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega-\omega'+i\epsilon}+n_B(\omega)\rho_{ab}(\omega,\vec k)\\
&=-i\underbrace{\int\!\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega-i\epsilon}}_{D^R_{ab}(\omega,\vec k)}+n_B(\omega)\rho_{ab}(\omega,\vec k)\\
\text{or}\ &=-i\underbrace{\int\!\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega+i\epsilon}}_{D^A_{ab}(\omega,\vec k)}+[1+n_B(\omega)]\rho_{ab}(\omega,\vec k).
\end{aligned}
$$

(The third step uses $e^{\beta\omega'}n_B(\omega')=1+n_B(\omega')$ and $\frac{1}{x\pm i\epsilon}=\mathcal P\frac1x\mp i\pi\delta(x)$.) At $T=0$ this is the Feynman correlator.

> **[Time-ordered Correlator vs. Retarded / Advanced Correlators]**
> 
> $$D_{ab}(\omega,\vec k)=-i\,D^R_{ab}(\omega,\vec k)+D^<_{ab}(\omega,\vec k)=-i\,D^A_{ab}(\omega,\vec k)+D^>_{ab}(\omega,\vec k).$$
>

**Imaginary-time-ordered correlator**:

$$
\begin{aligned}
D_{ab}(\tau,\vec x;0,\vec 0)&\equiv\langle\hat\phi_a(\tau,\vec x)\,\hat\phi_b^\dagger(0,\vec 0)\rangle_\beta
=\frac1Z\sum_m e^{-\beta E_m}\langle m|\hat\phi_a(\tau,\vec x)\hat\phi_b^\dagger(0,\vec 0)|m\rangle\\
&=\frac1Z\sum_{m,n}e^{-\beta E_m}\langle m|e^{\hat H\tau}\hat\phi_a(0,\vec x)e^{-\hat H\tau}|n\rangle\langle n|\hat\phi_b^\dagger(0,\vec 0)|m\rangle\\
&=\frac1Z\sum_{m,n}e^{-\beta E_m}e^{\tau(E_m-E_n)}\langle m|\hat\phi_a(0,\vec x)|n\rangle\langle n|\hat\phi_b^\dagger(0,\vec 0)|m\rangle .
\end{aligned}
$$

Taking the FT:

$$
\begin{aligned}
D_{ab}(\omega_n,\vec k)&\equiv\int_0^\beta\!d\tau\int\!d^3x\;e^{-i(\omega_n\tau+\vec k\cdot\vec x)}D_{ab}(\tau,\vec x;0,\vec 0)\\
&=\frac1Z\sum_{m,n}\Big\{\int_0^\beta\!d\tau\;e^{(-i\omega_n+E_m-E_n)\tau}e^{-\beta E_m}\Big\}
\times\int\!d^3x\,\langle m|\hat\phi_a(0,\vec x)|n\rangle\langle n|\hat\phi_b^\dagger(0,\vec 0)|m\rangle e^{-i\vec k\cdot\vec x}\\
&=\frac1Z\sum_{m,n}\frac{e^{-\beta E_m}-e^{-\beta E_n}}{E_n-E_m+i\omega_n}\int\!d^3x\,\langle m|\hat\phi_a(0,\vec x)|n\rangle\langle n|\hat\phi_b^\dagger(0,\vec 0)|m\rangle e^{-i\vec k\cdot\vec x}.
\end{aligned}
$$

From the earlier results

$$
\begin{aligned}
D^>_{ab}(\omega,\vec k)&=\frac1Z\sum_{m,n}e^{-\beta E_m}\,2\pi\delta(\omega+E_m-E_n)\int\!d^3x\,\langle m|\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle e^{-i\vec k\cdot\vec x},\\
D^<_{ab}(\omega,\vec k)&=\frac1Z\sum_{m,n}e^{-\beta E_n}\,2\pi\delta(\omega+E_m-E_n)\int\!d^3x\,\langle m|\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle e^{-i\vec k\cdot\vec x},\\
\rho_{ab}(\omega,\vec k)&=(e^{\beta\omega}-1)D^<_{ab}(\omega,\vec k)\\
&=\frac1Z\sum_{m,n}\big(e^{-\beta E_m}-e^{-\beta E_n}\big)2\pi\delta(\omega+E_m-E_n)\int\!d^3x\,\langle m|\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle e^{-i\vec k\cdot\vec x},
\end{aligned}
$$

Comparing with the expression for $D_{ab}(\omega_n,\vec k)$ above ($\omega'=E_n-E_m$),

$$
D_{ab}(\omega_n,\vec k)=\int\!\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'+i\omega_n}.
$$

Comparing further with $D^R_{ab}(\omega,\vec k)=\int\frac{d\omega'}{2\pi}\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega-i\epsilon}$ and $D^A_{ab}(\omega,\vec k)=\int\frac{d\omega'}{2\pi}\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega+i\epsilon}$, we find that $D_{ab}(\omega_n,\vec k)$ (the **thermal correlator**) can be analytically continued to $D^{R/A}_{ab}$:

> **[Analytic Continuation]**
> 
> $$\begin{aligned} D^R_{ab}(\omega,\vec k)&=D_{ab}(\omega_n\to i\omega-\epsilon,\vec k)\quad\Longleftrightarrow\quad k_0=-i\omega_n\to\omega+i\epsilon\qquad\text{(retarded)},\\ D^A_{ab}(\omega,\vec k)&=D_{ab}(\omega_n\to i\omega+\epsilon,\vec k)\quad\Longleftrightarrow\quad k_0=-i\omega_n\to\omega-i\epsilon\qquad\text{(advanced)}. \end{aligned}$$
>

![Figure 1](/posts/finite-temperature-qft-note-8/fig_1.png)

The spectral function is given by the discontinuity between the two:

$$
\rho_{ab}(\omega,\vec k)=\frac1i\big[D_{ab}(\omega_n\to i\omega-\epsilon,\vec k)-D_{ab}(\omega_n\to i\omega+\epsilon,\vec k)\big]
\equiv\frac1i\operatorname{Disc}D_{ab}(\omega_n\to i\omega,\vec k).
$$

**Summary**:

$$
\text{imaginary-time-ordered GF}\ \xrightarrow{\ \text{analytic continuation}\ }\ \text{real-time retarded / advanced GF}.
$$

One can first compute $D_{ab}$ and then continue it to get $D^{R/A}_{ab}$, and from that, information such as the dispersion / lifetime of the system's elementary excitations. However, the imaginary-time-ordered GF and the real-time-ordered GF (Feynman GF) do **not correspond directly**.

**Mixed representation of the thermal correlator**:

$$
\begin{cases}
D_{ab}(\omega_n,\vec k)=\displaystyle\int_0^\beta\!d\tau\;e^{-i\omega_n\tau}\,\bar D_{ab}(\tau,\vec k),\\[6pt]
\bar D_{ab}(\tau,\vec k)\equiv\displaystyle\frac1\beta\sum_n e^{i\omega_n\tau}\,D_{ab}(\omega_n,\vec k),
\end{cases}
\qquad D_{ab}(\omega_n,\vec k)=\int\!\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'+i\omega_n}.
$$

Setting $\omega_n=0$:

$$
\underbrace{\int_0^\beta\!d\tau\;\bar D_{ab}(\tau,\vec k)}_{\text{Euclidean correlator}}=\underbrace{\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\,\frac{\rho_{ab}(\omega,\vec k)}{\omega}}_{\text{Minkowski correlator}}.
$$

The thermal propagator (free bosonic field) can be obtained from the imaginary-time path integral:

$$
D(\tau,\vec x;\tau',\vec x')=\frac1Z\int\!\mathcal D\phi\;\big[\phi(\tau,\vec x)\phi(\tau',\vec x')\big]\,e^{\int d\tau\int d^3x\,\mathcal L[\phi]}
=\langle T_\tau\hat\phi(\tau,\vec x)\hat\phi(\tau',\vec x')\rangle_\beta .
$$

For a free bosonic field $D_0(\omega_n,\vec k)=\dfrac{1}{\omega_n^2+E_k^2}$; by the Matsubara formalism,

> **[Retarded / Advanced Propagators of the Free Bosonic Field]**
> 
> $$D^R_0(\omega,\vec k)=\frac{1}{(i\omega-\epsilon)^2+E_k^2}=-\frac{1}{(\omega+i\epsilon)^2-E_k^2},$$
> 
> $$D^A_0(\omega,\vec k)=\frac{1}{(i\omega+\epsilon)^2+E_k^2}=-\frac{1}{(\omega-i\epsilon)^2-E_k^2}.$$
>

Hence the spectral density

$$
\rho_0(\omega,\vec k)=2\operatorname{Im}D^R_0(\omega,\vec k)=-2\operatorname{Im}D^A_0(\omega,\vec k)
=-i\big[D^R_0(\omega,\vec k)-D^A_0(\omega,\vec k)\big]
$$

$$
=\frac{\pi}{E_k}\big[\delta(\omega-E_k)-\delta(\omega+E_k)\big].
$$

**Feynman correlator**:

$$
D_0(\omega,\vec k)=-i\,D^R_0(\omega,\vec k)+D^<_0(\omega,\vec k)=-i\,D^R_0(\omega,\vec k)+n_B(\omega)\rho_0(\omega,\vec k),
$$

where $D^R_0(\omega,\vec k)=-\mathcal P\Big[\dfrac{1}{\omega^2-E_k^2}\Big]+\dfrac i2\rho_0(\omega,\vec k)$. Hence

$$
\begin{aligned}
D_0(\omega,\vec k)&=\mathcal P\Big[\frac{i}{\omega^2-E_k^2}\Big]+\tfrac12\big(1+2n_B(\omega)\big)\rho_0(\omega,\vec k)\\
&=\mathcal P\Big[\frac{i}{\omega^2-E_k^2}\Big]+\frac{\pi}{2E_k}[1+2n_B(\omega)]\times[\delta(\omega-E_k)-\delta(\omega+E_k)]\\
&=\mathcal P\Big[\frac{i}{\omega^2-E_k^2}\Big]+\frac{\pi}{2E_k}[1+2n_B(|\omega|)]\times[\delta(\omega-E_k)+\delta(\omega+E_k)]\\
&=\mathcal P\Big[\frac{i}{\omega^2-E_k^2}\Big]+\pi\delta(\omega^2-E_k^2)\,\big[1+2n_B(|\omega|)\big]\\
&=\frac{i}{\omega^2-E_k^2+i\epsilon}+2\pi n_B(|\omega|)\,\delta(\omega^2-E_k^2).
\end{aligned}
$$

(Last step: $\mathcal P\frac{i}{x}+\pi\delta(x)=\frac{i}{x+i\epsilon}$; in $[1+2n_B]$, the $1$ is absorbed into the first term, and the $2n_B$ part gives $2\pi n_B\delta$.) Setting $k_0=\omega$, $K^\mu=(k_0,\vec k)$, we get

> **[Real-time-ordered Propagator of the Free Bosonic Field]**
> 
> $$D_0(K)=\underbrace{\frac{i}{K^2-m^2+i\epsilon}}_{\text{Feynman propagator}}+2\pi n_B(|k_0|)\,\delta(K^2-m^2).$$
>

At $T=0$ only the first term (the Feynman propagator) survives. This also shows that the analytic continuation of $D_0$ (imaginary-time ordered) is not $D_0$ (real-time ordered).

## Including Interactions

Now we can include the 1PI self-energy correction; $\Pi(\omega_n,\vec k)$ can be obtained by perturbative / non-perturbative methods. The full thermal propagator:

$$
D^{-1}(\omega_n,\vec k)=D_0^{-1}(\omega_n,\vec k)+\Pi(\omega_n,\vec k),\qquad D(\omega_n,\vec k)=\frac{1}{\omega_n^2+E_k^2+\Pi(\omega_n,\vec k)}.
$$

Analytic continuation: $-i\omega_n\to\omega+i\epsilon$ (retarded), $-i\omega_n\to\omega-i\epsilon$ (advanced).

$$
D^R(\omega,\vec k)=-\frac{1}{(\omega+i\epsilon)^2-E_k^2-\Pi^R(\omega,\vec k)},\qquad\text{here }\omega\text{ is the real-time frequency},
$$

$$
\Pi^R(\omega,\vec k)=\Pi(-i\omega_n\to\omega+i\epsilon,\vec k)=\operatorname{Re}\Pi^R(\omega,\vec k)+i\operatorname{Im}\Pi^R(\omega,\vec k).
$$

Since $\operatorname{Im}\Pi^R$ is generally finite once interactions are present, in $\omega+i\epsilon$ the $i\epsilon$ can be dropped:

$$
D^R(\omega,\vec k)=-\frac{1}{\omega^2-E_k^2-\operatorname{Re}\Pi^R(\omega,\vec k)-i\operatorname{Im}\Pi^R(\omega,\vec k)}.
$$

We will show below that the poles of $D^R$ give the properties of collective excitation propagation. Since $D^R$ is analytic in the upper half $\omega$-plane ($\operatorname{Im}\omega>0$), its poles must lie in the lower half-plane ($\operatorname{Im}\omega\le0$). Suppose

$$
\omega_{\text{pole}}=\omega(\vec k)-i\gamma(\vec k),\qquad\gamma>0\ \Rightarrow\ \text{resonance},
$$

$\omega(\vec k)$ is the dispersion relation and $\gamma(\vec k)$ the **damping rate** (there are no exponentially growing terms).

Consider the case where $\operatorname{Im}\Pi^R(\omega,\vec k)$ is small and $\gamma(\vec k)$ is small. The pole condition is then denominator $=0$, where, after expanding $[\omega(\vec k)-i\gamma(\vec k)]^2-E_k^2$:

$$
\begin{aligned}
\text{Re}:&\quad \omega^2(\vec k)-E_k^2-\operatorname{Re}\Pi^R(\omega(\vec k),\vec k)=0,\\
\text{Im}:&\quad -2\omega(\vec k)\gamma(\vec k)-\operatorname{Im}\Pi^R\big(\omega(\vec k)-i\gamma(\vec k),\vec k\big)=0 .
\end{aligned}
$$

Free theory $\Pi=0$ $\Rightarrow$ $\omega(\vec k)=E_k$. Behavior in the vicinity of where the real part $\to0$:

$$
\omega^2-E_k^2-\operatorname{Re}\Pi^R(\omega,\vec k)\simeq Z^{-1}(\vec k)\,[\omega-\omega(\vec k)],
$$

$Z(\vec k)$ is called the **residue / weight of the excitation**.

> **[Damping Rate and Weight]**
> 
> $$\gamma(\vec k)=-Z(\vec k)\operatorname{Im}\Pi^R(\omega(\vec k),\vec k),$$
> 
> $$\begin{aligned}Z^{-1}(\vec k)&=\frac{\partial}{\partial\omega}\big[\omega^2-E_k^2-\operatorname{Re}\Pi^R(\omega,\vec k)\big]\Big|_{\omega=\omega(\vec k)}\\ &=2\omega(\vec k)-\operatorname{Re}\frac{\partial\Pi^R(\omega,\vec k)}{\partial\omega}\Big|_{\omega=\omega(\vec k)} .\end{aligned}$$
>

*Proof.* From the imaginary-part equation, expand $\Pi^R$ around $\omega(\vec k)$ to first order in $\gamma$:

$$
\begin{aligned}
&-2\omega(\vec k)\gamma(\vec k)-\operatorname{Im}\Big[\Pi^R(\omega(\vec k),\vec k)+\frac{\partial\Pi^R(\omega,\vec k)}{\partial\omega}\Big|_{\omega(\vec k)}(-i\gamma(\vec k))\Big]\\
&=-2\omega(\vec k)\gamma(\vec k)-\operatorname{Im}\big[\Pi^R(\omega(\vec k),\vec k)\big]+\operatorname{Re}\frac{\partial\Pi^R}{\partial\omega}\Big|_{\omega(\vec k)}\gamma(\vec k)=0,\\
&-\operatorname{Im}\big[\Pi^R(\omega(\vec k),\vec k)\big]=\Big[2\omega(\vec k)-\operatorname{Re}\frac{\partial\Pi^R}{\partial\omega}\Big|_{\omega(\vec k)}\Big]\gamma(\vec k)=Z^{-1}(\vec k)\,\gamma(\vec k)\\
&\Rightarrow\quad\gamma(\vec k)=-Z(\vec k)\operatorname{Im}\big[\Pi^R(\omega(\vec k),\vec k)\big].
\end{aligned}
$$

$\square$

Hence, near the pole, $D^R(\omega,\vec k)$ behaves as

> **[Retarded Propagator Near the Pole]**
> 
> $$D^R(\omega,\vec k)=-\frac{Z(\vec k)}{\omega-\omega(\vec k)+i\gamma(\vec k)},$$
>
> which gives $\omega(\vec k)$ and its weight $Z(\vec k)$.
>

If there are several excitation modes (one $\vec k$ corresponding to several $\omega_i(\vec k)$):

$$
D^R(\omega,\vec k)\simeq-\sum_i\frac{Z_i(\vec k)}{\omega-\omega_i(\vec k)+i\gamma_i(\vec k)}+\text{regular terms (continuum)}.
$$

## An Attempt at a Real-time Formalism for Finite-Temperature Field Theory

**Recap**: the imaginary-time formalism of FTFT gives

$$
D_0(k_0,\vec k)=\underbrace{\frac{i}{K^2-m^2+i\epsilon}}_{\substack{T=0\ \text{Feynman}\\ \text{(vacuum part)}}}+\underbrace{2\pi n_B(|k_0|)\,\delta(K^2-m^2)}_{\text{finite-temperature part}} .
$$

**Q: Can we go from the 0 K real-time theory $\Rightarrow$ finite temperature?** Make the replacement

$$
D_0(\omega_n,\vec k)\to D_0(k_0,\vec k),\qquad \beta\delta_{n,n'}\to2\pi\delta(k_0-k_0'),
$$

$$
T\sum_n\int\!\frac{d^3k}{(2\pi)^3}\to\int_{-\infty}^{+\infty}\frac{dk_0}{2\pi}\int\!\frac{d^3k}{(2\pi)^3}\equiv\int\!\frac{d^4K}{(2\pi)^4}.
$$

The $\phi^4$-theory self-energy at $O(\lambda)$:

$$
\Pi=12\lambda\int\!\frac{d^4K}{(2\pi)^4}\Big[\frac{i}{K^2-m^2+i\epsilon}+2\pi n_B(|k_0|)\,\delta(K^2-m^2)\Big].
$$

Consider the one-loop self-energy in $\lambda\phi^3$ theory:

![Figure 2](/posts/finite-temperature-qft-note-8/fig_2.png)

$$
\Pi(Q=0)\propto\lambda^2T\sum_n\int\!\frac{d^3k}{(2\pi)^3}\Big(\frac{1}{\omega_n^2+E_k^2}\Big)^2,
$$

which has a logarithmic UV divergence $\Rightarrow$ it can be renormalized. Our "real-time formalism" approach (we just made a replacement):

$$
\Pi(0)\propto\lambda^2T\int\!\frac{d^4K}{(2\pi)^4}\Big[\frac{1}{K^2-m^2+i\epsilon}+2\pi n_B(|k_0|)\,\delta(K^2-m^2)\Big]^2,
$$

**The finite-temperature part contains $\delta^2$, which is ill-defined.** The actual real-time formalism is more complicated: (1) the time-path-ordered approach; (2) the operator-based approach.

## 5.2　Fermionic Case

Some changes of notation. Here we introduce a conserved charge, so the previous $\hat H\to\hat K=\hat H-\mu\hat N$ (we now work in the grand canonical ensemble).

$$
\begin{aligned}
S^>_{ab}(t,\vec x;t',\vec x')&\equiv\langle\hat\psi_a(t,\vec x)\,\hat{\bar\psi}_b(t',\vec x')\rangle_\beta,\\
S^<_{ab}(t,\vec x;t',\vec x')&\equiv-\langle\hat{\bar\psi}_b(t',\vec x')\,\hat\psi_a(t,\vec x)\rangle_\beta,
\end{aligned}
$$

The minus sign is introduced because the operators have been swapped.

> **[Fermionic KMS Relation]**
> 
> $$S^<_{ab}(t+i\beta,\vec x;t',\vec x')=-S^>_{ab}(t,\vec x;t',\vec x')$$
>
> The minus sign comes from the minus sign in the definition $\Rightarrow$ antiperiodic boundary conditions (anti-PBC) along the imaginary-time direction.
>

Correspondingly, we can also define (with the commutator $[\ ]$ and the anticommutator $\{\ \}$ interchanged):

$$
\begin{aligned}
\rho_{ab}(t,\vec x;t',\vec x')&\equiv\big\langle\{\hat\psi_a(t,\vec x),\hat{\bar\psi}_b(t',\vec x')\}\big\rangle_\beta,\\
\Delta_{ab}(t,\vec x;t',\vec x')&\equiv\big\langle[\hat\psi_a(t,\vec x),\hat{\bar\psi}_b(t',\vec x')]\big\rangle_\beta,\\
S^R_{ab}(t,\vec x;t',\vec x')&\equiv i\big\langle\theta(t-t')\{\hat\psi_a(t,\vec x),\hat{\bar\psi}_b(t',\vec x')\}\big\rangle_\beta,\\
S^A_{ab}(t,\vec x;t',\vec x')&\equiv-i\big\langle\theta(t'-t)\{\hat\psi_a(t,\vec x),\hat{\bar\psi}_b(t',\vec x')\}\big\rangle_\beta .
\end{aligned}
$$

Real-time ordered:

$$
S_{ab}(t,\vec x;t',\vec x')=\theta(t-t')\,S^>_{ab}+\theta(t'-t)\,S^<_{ab}\equiv\langle T\hat\psi_a(t,\vec x)\hat{\bar\psi}_b(t',\vec x')\rangle_\beta \quad\text{(}S^<_{ab}\text{ carries a minus sign)},
$$

Imaginary-time ordered:

$$
\mathcal S_{ab}(\tau,\vec x;\tau',\vec x')\equiv\langle T_\tau\hat\psi_a(\tau,\vec x)\hat{\bar\psi}_b(\tau',\vec x')\rangle_\beta=S_{ab}(t\to\tau).
$$

All the correlators above can be Fourier transformed to momentum space, e.g.

$$
\mathcal S_{ab}(\tau,\vec x;0,\vec 0)=\frac1\beta\sum_n\int\!\frac{d^3k}{(2\pi)^3}\;e^{i(\omega_n\tau+\vec k\cdot\vec x)}\,\mathcal S_{ab}(\omega_n,\vec k).
$$

## Relations Among the Fermionic Correlators

By the KMS relation, $S^>_{ab}(\omega,\vec k)=-e^{\beta\omega}S^<_{ab}(\omega,\vec k)$, so

$$
\rho_{ab}(\omega,\vec k)=S^>_{ab}(\omega,\vec k)-S^<_{ab}(\omega,\vec k)=-(e^{\beta\omega}+1)\,S^<_{ab}(\omega,\vec k),
$$

> **[Fermionic Wightman Functions and the Spectral Function]**
> 
> $$S^>_{ab}(\omega,\vec k)=[1-n_F(\omega)]\,\rho_{ab}(\omega,\vec k),\qquad S^<_{ab}(\omega,\vec k)=-n_F(\omega)\,\rho_{ab}(\omega,\vec k).$$
>

The two expressions in the box above follow from $\rho=-(e^{\beta\omega}+1)S^<$.

Using $\theta(t)=i\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\frac{e^{-i\omega t}}{\omega+i0^+}$ $\Rightarrow$

$$
S^R_{ab}(\omega,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-(\omega+i\epsilon)},\qquad
S^A_{ab}(\omega,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-(\omega-i\epsilon)},
$$

> **[Fermionic Time-ordered Correlator]**
> 
> $$\begin{aligned} S_{ab}(\omega,\vec k)&=-i\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega-i\epsilon}-n_F(\omega)\rho_{ab}(\omega,\vec k)=-iS^R_{ab}(\omega,\vec k)+S^<_{ab}(\omega,\vec k)\\ &=-i\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega+i\epsilon}+[1-n_F(\omega)]\rho_{ab}(\omega,\vec k)=-iS^A_{ab}(\omega,\vec k)+S^>_{ab}(\omega,\vec k). \end{aligned}$$
>

Using further $\frac{1}{\omega\pm i\epsilon}=\mathcal P\frac1\omega\mp i\pi\delta(\omega)$ and $\rho_{ab}\in\mathbb R$:

$$
\rho_{ab}(\omega,\vec k)=2\operatorname{Im}S^R_{ab}(\omega,\vec k)=-2\operatorname{Im}S^A_{ab}(\omega,\vec k)=-i\big[S^R_{ab}(\omega,\vec k)-S^A_{ab}(\omega,\vec k)\big].
$$

Thermal propagator:

$$
\mathcal S_{ab}(\omega_n,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'+i\omega_n},
$$

so we again have the analytic-continuation relation:

> **[Analytic Continuation in the Fermionic Case]**
> 
> $$S^R_{ab}(\omega,\vec k)=\mathcal S_{ab}(-i\omega_n\to\omega+i\epsilon,\vec k),\qquad S^A_{ab}(\omega,\vec k)=\mathcal S_{ab}(-i\omega_n\to\omega-i\epsilon,\vec k).$$
>

## Non-relativistic Fermi Gas

Compute the thermal propagator with the imaginary-time path integral:

$$
\mathcal S(\tau,\vec x;\tau',\vec x')=\frac1Z\int\!\mathcal D\psi\,\big[\psi(\tau,\vec x)\bar\psi(\tau',\vec x')\big]e^{S[\psi,\bar\psi]}
=\langle T_\tau\hat\psi(\tau,\vec x)\hat{\bar\psi}(\tau',\vec x')\rangle_\beta .
$$

For free fermions we have already found:

$$
\mathcal S_0(\omega_n,\vec k)=\frac{1}{i\omega_n+\epsilon_k-\mu}=-\frac{1}{-i\omega_n-\xi_k},\qquad \xi_k=\epsilon_k-\mu,\quad\epsilon_k=\frac{k^2}{2m}.
$$

Analytic continuation:

$$
S^R_0(\omega,\vec k)=-\frac{1}{\omega+i\epsilon-\xi_k},\qquad S^A_0(\omega,\vec k)=-\frac{1}{\omega-i\epsilon-\xi_k}
$$

$\Rightarrow$ spectral density $\rho_0(\omega,\vec k)=2\operatorname{Im}S^R_0(\omega,\vec k)=2\pi\delta(\omega-\xi_k)$, and the time-ordered GF

$$
S_0(\omega,\vec k)=-iS^R_0(\omega,\vec k)-n_F(\omega)\rho_0(\omega,\vec k)
=\frac{i}{\omega+i\epsilon-\xi_k}-2\pi n_F(\omega)\delta(\omega-\xi_k)
$$

$$
=i\Big[\frac{1-n_F(\xi_k)}{\omega+i\epsilon-\xi_k}+\frac{n_F(\xi_k)}{\omega-i\epsilon-\xi_k}\Big].
$$

At $T=0$,

$$
S_0(E,\vec k)=i\Big[\frac{\theta(k-k_F)}{E+i\epsilon-\epsilon_k}+\frac{\theta(k_F-k)}{E-i\epsilon-\epsilon_k}\Big],\qquad E=\omega+\mu,
$$

which gives the time-ordered GF (at $T=0$).

**Canonical vs. grand canonical ensemble**: $\hat H\to\hat K=\hat H-\mu\hat N$. If the 2 operators $\hat X_1$, $\hat X_2$ forming the correlator satisfy

$$
[\hat X_1,\hat N]=0,\qquad[\hat X_2,\hat N]=0,
$$

then the 2 formalisms differ only by an energy shift: $\omega\to\omega+\mu$. This holds, e.g., for the Dirac field / the non-relativistic Schrödinger field.

## 5.3　Linear Response Theory (LRT)

**Operator Formalism.** The equilibrium state

$$
\hat\rho_{(H/I)}(t)=\frac1Z e^{-\beta\hat K},\qquad t\le t_0,
$$

does not evolve in the interaction picture, because $H_{\text{int}}=0$ for $t\le t_0$. After $t_0$ we switch on a perturbation (Schrödinger picture):

$$
\hat H^S_{\text{ext}}(t)=\int\!d^3x\;\underbrace{J(t,\vec x)}_{\text{source}}\,\hat Y_S(\vec x),\qquad \hat K'_S=\hat H-\mu\hat N+\hat H^S_{\text{ext}}(t).
$$

Then the density matrix (Schrödinger picture) evolves as

$$
i\frac{d\hat\rho_S(t)}{dt}=\big[\hat K'_S(t),\hat\rho_S(t)\big].
$$

Switching to the interaction picture, $\hat F^I(t)\equiv\hat F(t)=e^{i\hat Kt}\hat F_Se^{-i\hat Kt}$:

$$
i\frac{d\hat\rho(t)}{dt}=\big[\hat H_{\text{ext}}(t),\hat\rho(t)\big],\qquad\text{initial condition }\hat\rho(t_0)=\rho_0=\frac1Z e^{-\beta\hat K}.
$$

Consider a physical quantity $\langle\hat X(t,\vec x)\rangle=\operatorname{Tr}[\hat\rho(t)\hat X(t,\vec x)]$. The first-order solution is

$$
\hat\rho(t)=\hat\rho(t_0)+i\int_{t_0}^t\!dt'\,\big[\hat\rho(t_0),\hat H_{\text{ext}}(t')\big]+\cdots,
$$

so the first-order change of the quantity is

$$
\delta\langle\hat X(t,\vec x)\rangle=\langle\hat X(t,\vec x)\rangle-\langle\hat X(t,\vec x)\rangle_0
=i\int_{t_0}^t\!dt'\,\operatorname{Tr}\big\{\hat X(t,\vec x)\,[\hat\rho_0,\hat H_{\text{ext}}(t')]\big\}.
$$

Using the cyclicity of the trace, $\operatorname{Tr}\{\hat X(t,\vec x)[\hat\rho_0,\hat H_{\text{ext}}(t')]\}=\operatorname{Tr}\{\hat\rho_0[\hat H_{\text{ext}}(t'),\hat X(t,\vec x)]\}$,

$$
\Rightarrow\quad\delta\langle\hat X(t,\vec x)\rangle=i\int_{t_0}^t\!dt'\,\big\langle[\hat H_{\text{ext}}(t'),\hat X(t,\vec x)]\big\rangle_\beta .
$$

If $\hat H_{\text{ext}}(t)=\int d^3x\,J(t,\vec x)\hat Y(t,\vec x)$, and $\hat X$, $\hat Y$ are both bosonic operators, then (setting $t_0\to-\infty$ without loss of generality)

$$
\delta\langle\hat X(t,\vec x)\rangle=-i\int_{-\infty}^t\!dt'\int\!d^3x'\,J(t',\vec x')\,\big\langle[\hat X(t,\vec x),\hat Y(t',\vec x')]\big\rangle_\beta ,
$$

This shows the relation between LRT and correlators / GFs. Using the retarded correlator

$$
D^R(t,\vec x;t',\vec x')\equiv i\theta(t-t')\big\langle[\hat X(t,\vec x),\hat Y(t',\vec x')]\big\rangle_\beta ,
$$

we rewrite this as

> **[Linear Response]**
> 
> $$\underbrace{\delta\langle\hat X(t,\vec x)\rangle}_{\text{output}}=-\int_{-\infty}^{+\infty}\!dt'\int\!d^3x'\;D^R(t,\vec x;t',\vec x')\,\underbrace{J(t',\vec x')}_{\text{source}} .$$
>
> $D^R=i\theta(t-t')\langle[X,Y]\rangle$ describes how an external excitation propagates as a response through the system: $J\xrightarrow{\ \hat Y\ }\hat X$.
>

In momentum space:

$$
D^R(t-t',\vec x-\vec x')=\int\!\frac{d\omega}{2\pi}\int\!\frac{d^3k}{(2\pi)^3}\;e^{-i[\omega(t-t')-\vec k\cdot(\vec x-\vec x')]}\,D^R(\omega,\vec k),
$$

and likewise for $J(t',\vec x')$ and $\delta\langle\hat X(t,\vec x)\rangle$. We get

> **[Susceptibility]**
> 
> $$\delta\langle\hat X(\omega,\vec k)\rangle=-J(\omega,\vec k)\,D^R(\omega,\vec k)+O(J^2) \qquad\text{or}\qquad D^R(\omega,\vec k)=-\frac{\delta\langle\hat X(\omega,\vec k)\rangle}{J(\omega,\vec k)}\bigg|_{J=0},$$
>
> $\Rightarrow$ this gives the **susceptibility**.
>

**Example 1** $\hat X=\hat Y=\hat\phi$, $\hat H_{\text{ext}}(t)=\int d^3x\,J(t,\vec x)\hat\phi(t,\vec x)$, so that

$$
D^R(t,\vec x;t',\vec x')\equiv i\theta(t-t')\big\langle[\hat\phi(t,\vec x),\hat\phi(t',\vec x')]\big\rangle_\beta ,
$$

$$
\delta\langle\hat\phi(t,\vec x)\rangle=-\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\int\!\frac{d^3k}{(2\pi)^3}\;e^{-i(\omega t-\vec k\cdot\vec x)}\,J(\omega,\vec k)\,D^R(\omega,\vec k).
$$

Consider an **impulsive perturbation** $J(t,\vec x)=J_0(\vec k)e^{i\vec k\cdot\vec x}\delta(t)$:

$$
\Rightarrow J(\omega,\vec q)=(2\pi)^3J_0(\vec k)\,\delta^3(\vec q-\vec k)
\quad\Rightarrow\quad\delta\langle\hat\phi(t,\vec x)\rangle=-J_0(\vec k)e^{i\vec k\cdot\vec x}\int\!\frac{d\omega}{2\pi}\,e^{-i\omega t}D^R(\omega,\vec k).
$$

Suppose $D^R(\omega,\vec k)$ has a pole $\omega_{\text{pole}}=\omega(\vec k)-i\gamma(\vec k)$, so that $D^R(\omega,\vec k)\simeq-\dfrac{Z(\vec k)}{\omega-\omega(\vec k)+i\gamma(\vec k)}$. The corresponding response:

$$
\delta\langle\hat\phi(t,\vec x)\rangle=-i\,Z(\vec k)J_0(\vec k)\,e^{i[\vec k\cdot\vec x-\omega(\vec k)t]}\,e^{-\gamma(\vec k)t}\qquad\text{(resonance)}.
$$

**The susceptibility is determined by the equilibrium properties of the system (theory); LRT shows that we can obtain information about the system by applying a perturbation and measuring the response (experiment).**

If $\langle\hat\phi(t,\vec x)\rangle_\beta\neq0$ in equilibrium, then we focus on

$$
\hat X=\hat Y=\hat\phi(t,\vec x)-\langle\hat\phi(t,\vec x)\rangle ,
$$

which corresponds to the connected pieces.

## LRT in the Imaginary-time Path Integral Formalism

Imaginary-time PI $\Rightarrow$ thermal propagator $\Rightarrow$ analytic continuation gives the real-time retarded GF.

In the operator formalism, on the other hand:

$$
\delta\langle\hat X(\omega,\vec k)\rangle=-J(\omega,\vec k)D^R(\omega,\vec k)+O(J^2),\qquad
D^R(\omega,\vec k)=-\frac{\delta\langle\hat X(\omega,\vec k)\rangle}{J(\omega,\vec k)}\bigg|_{J=0}\ \ \text{(the susceptibility)},
$$

which shows that we can perturb the system and obtain the retarded GF from the susceptibility.

Now introduce an external source:

$$
\int_0^\beta\!d\tau\int\!d^3x\;\mathcal L[\phi]\ \longrightarrow\ \int_0^\beta\!d\tau\int\!d^3x\;\big\{\mathcal L[\phi]+j(\tau,\vec x)\phi(\tau,\vec x)\big\}.
$$

Define the **generating functional** (the partition function with the external field)

$$
Z[j]=\int\!\mathcal D\phi\;\exp\Big\{\int_X\mathcal L[\phi]+j(\tau,\vec x)\phi(\tau,\vec x)\Big\},
$$

so that $D(\tau,\vec x;\tau',\vec x')$ can be obtained via functional derivatives:

$$
D(\tau,\vec x;\tau',\vec x')=\frac1Z\int\!\mathcal D\phi\;\phi(\tau,\vec x)\phi(\tau',\vec x')\exp\Big\{\int_X\mathcal L[\phi]\Big\}
=\frac1Z\frac{\delta^2Z}{\delta j(\tau,\vec x)\,\delta j(\tau',\vec x')}\bigg|_{j=0},
$$

$$
\langle\phi(\tau,\vec x)\rangle_\beta=\frac1Z\frac{\delta Z}{\delta j(\tau,\vec x)}\bigg|_{j=0}\qquad\text{(nonzero when there is SSB)}.
$$

**Connected part**:

$$
F=\langle AB\rangle\ \longrightarrow\ F_c=\langle AB\rangle-\langle A\rangle\langle B\rangle=\big\langle(A-\langle A\rangle)(B-\langle B\rangle)\big\rangle\equiv\langle\tilde A\tilde B\rangle .
$$

Taking the logarithm achieves this:

$$
D_c(\tau,\vec x;\tau',\vec x')=\langle T_\tau\hat{\tilde\phi}(\tau,\vec x)\hat{\tilde\phi}(\tau',\vec x')\rangle,\qquad W[j]\equiv\ln Z[j],\quad W[0]=\ln Z=-\beta\Omega,
$$

> **[Connected Correlator]**
> 
> $$\begin{aligned}D_c(\tau,\vec x;\tau',\vec x')&=\frac{\delta^2W[j]}{\delta j(\tau,\vec x)\,\delta j(\tau',\vec x')}\bigg|_{j=0}\\ &=\frac1Z\frac{\delta^2Z}{\delta j(\tau,\vec x)\delta j(\tau',\vec x')}\bigg|_{j=0}-\Big(\frac1Z\frac{\delta Z}{\delta j(\tau,\vec x)}\Big)\Big(\frac1Z\frac{\delta Z}{\delta j(\tau',\vec x')}\Big)\bigg|_{j=0}.\end{aligned}$$
>

The example above holds only for $X=Y=\phi$; next we generalize to more general cases. The retarded correlator to compute is then

$$
D^R(t,\vec x;t',\vec x')=i\theta(t-t')\big\langle[X(t,\vec x),Y(t',\vec x')]\big\rangle_\beta ,
$$

which can be obtained by analytic continuation of the thermal propagator. **Q: What is the general way to compute it in the PI?**

In general $\hat X$, $\hat Y$ are built from field operators, so we can introduce external fields:

$$
S[J]=\int_0^\beta\!d\tau\int\!d^3x\;\big[\mathcal L+J_X(\tau,\vec x)X(\tau,\vec x)+J_Y(\tau,\vec x)Y(\tau,\vec x)\big],\qquad Z[J]=\int\!\mathcal D\phi\;\exp\{S[J]\}.
$$

Then the thermal correlator is

$$
D(\tau,\vec x;\tau',\vec x')=\frac1Z\frac{\delta^2Z[J]}{\delta J_X(\tau,\vec x)\,\delta J_Y(\tau',\vec x')}\bigg|_{J_X=J_Y=0}.
$$

For the connected part, $W[J]\equiv\ln Z$, $D_c=\dfrac{\delta^2W}{\delta J_X\,\delta J_Y}\Big|_{J=0}$.

**Example 2** Dilute interacting non-relativistic bosons / fermions

$$
\mathcal L=\bar\psi\Big(i\frac{\partial}{\partial t}+\frac{\nabla^2}{2m}\Big)\psi-V(\bar\psi\psi),
$$

For bosons $\bar\psi=\psi^*$; for fermions $\psi=(\psi_\uparrow,\psi_\downarrow)^T$. Take the two-body interaction to be $V(\bar\psi\psi)=\frac g2(\bar\psi\psi)^2$.

Since there is a global $U(1)$ symmetry $\psi\to e^{i\alpha}\psi$, $\bar\psi\to e^{-i\alpha}\bar\psi$, there is a corresponding conserved charge $N=\int d^3x\,\bar\psi\psi$ (the total particle number).

Consider the (connected) **density-density correlation function**

$$
D^c_{nn}(\tau,\vec x;\tau',\vec x')\equiv\langle T_\tau\hat{\tilde n}(\tau,\vec x)\hat{\tilde n}(\tau',\vec x')\rangle,\qquad
$$

$$
\hat X=\hat Y=\hat n(\tau,\vec x)\equiv\hat{\bar\psi}(\tau,\vec x)\hat\psi(\tau,\vec x),\quad
\hat{\tilde n}(\tau,\vec x)\equiv\hat n(\tau,\vec x)-\langle\hat n(\tau,\vec x)\rangle_\beta ,
$$

so we introduce an auxiliary external field coupled to $\bar\psi\psi$:

$$
Z[j]\equiv\int\!\mathcal D\bar\psi\mathcal D\psi\;\exp\Big\{\int_X\mathcal L+\mu\bar\psi\psi+j\bar\psi\psi\Big\},\qquad W[j]=\ln Z[j],
$$

$$
D^c_{nn}(\tau,\vec x;\tau',\vec x')=\frac{\delta^2W[j]}{\delta j(\tau,\vec x)\,\delta j(\tau',\vec x')}\bigg|_{j=0}.
$$

It is more convenient to work in momentum space:

$$
\psi(X)=\frac{1}{\sqrt V}\sum_K e^{-iK\cdot X}\psi_K,\qquad\bar\psi(X)=\frac{1}{\sqrt V}\sum_K e^{iK\cdot X}\bar\psi_K,\qquad j(X)=\sum_Q e^{-iQ\cdot X}j_Q .
$$

Since we only need up to the 2nd functional derivative of $W[j]$, we can expand $W[j]$:

$$
W[j]=W^{(0)}+W^{(1)}[j]+W^{(2)}[j]+O(j^3),\qquad W^{(0)}=\ln Z=-\beta\Omega=\beta Vp .
$$

One can show that

$$
W^{(1)}=\beta V j_0n=\beta Vj_0\Big[\frac{1}{\beta V}\sum_K\mathcal S(K)\Big],
$$

$n$ is the total density, $\mathcal S(K)$ is the full propagator, $j_0=j_{Q=0}$ is the zero mode of the external source, and $n=-\dfrac1V\dfrac{\partial\Omega}{\partial\mu}=\dfrac{\partial p}{\partial\mu}$. $W^{(2)}$ can be written as

$$
W^{(2)}=\frac12\int_X\int_{X'}j(X)\,D_{nn}(X,X')\,j(X')=\frac{\beta V}{2}\sum_Q j_{-Q}\,D_{nn}(Q)\,j_Q .
$$

$W^{(2)}$ can be computed with perturbative or non-perturbative (e.g. MF) methods; take the Fermi gas as an example. After the FT,

$$
Z[j]=\int\prod_K d\bar\psi_K\,d\psi_K\;\exp\Big(-\sum_{K,K'}\bar\psi_KM_{K,K'}\psi_{K'}\Big),
$$

$$
M_{K,K'}=\beta\big[\mathcal S_0^{-1}(K)\delta_{K,K'}-j_{K-K'}\big],\qquad \mathcal S_0^{-1}(K)=i\omega_n+\frac{k^2}{2m}-\mu,
$$

$$
M=M_0-M_1\ \ \text{(perturbation }M_1\propto j\text{)}.
$$

Hence $W[j]=\ln Z[j]=2\ln\det M$ (the 2 comes from the spin degree of freedom). Perturbative expansion:

$$
\ln\det M=\operatorname{Tr}\ln M=\operatorname{Tr}\ln(M_0-M_1)=\operatorname{Tr}\ln M_0+\operatorname{Tr}\ln(1-M_0^{-1}M_1)
$$

$$
=\operatorname{Tr}\ln M_0-\sum_{n=1}^\infty\frac1n\operatorname{Tr}(M_0^{-1}M_1)^n .
$$

Up to 2nd order:

$$
\begin{aligned}
\operatorname{Tr}(M_0^{-1}M_1)^2&=\sum_{K,K_1,K_2,K_3}\underbrace{\big(\beta^{-1}\mathcal S_0(K)\delta_{K,K_1}\big)}_{M_0^{-1}}\underbrace{\big(\beta j_{K_1-K_2}\big)}_{M_1}\underbrace{\big(\beta^{-1}\mathcal S_0(K_2)\delta_{K_2,K_3}\big)}_{M_0^{-1}}\underbrace{\big(\beta j_{K_3-K}\big)}_{M_1}\\
&=\sum_{K,K_2}\mathcal S_0(K)j_{K-K_2}\mathcal S_0(K_2)j_{K_2-K}=\sum_{K,Q}\mathcal S_0(K)j_{-Q}\mathcal S_0(K+Q)j_Q\\
&=\sum_Q j_{-Q}\Big(\sum_K\mathcal S_0(K)\mathcal S_0(K+Q)\Big)j_Q .
\end{aligned}
$$

Comparing with $W^{(2)}=\frac{\beta V}{2}\sum_Q j_{-Q}D_{nn}(Q)j_Q$, we get

> **[Density-Density Correlation Function of the Free Fermi Gas]**
> 
> $$D_{nn}(Q)=-\frac{2}{\beta V}\sum_K\mathcal S_0(K)\,\mathcal S_0(K+Q).$$
>

## References

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
