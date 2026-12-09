---
title: "😲Quantum Many-Body Note (1) | Linear Response and Green's Functions"
date: 2022-03-08T13:36:18+08:00
draft: false
math: true
tags: ["Many-Body Physics", "Green's Function", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

After going quiet for a long while, I've recently been trying to shore up my physics fundamentals again, which I hadn't done in ages: reviewing (well, pre-viewing) linear response theory and Green's functions. The main reference (read: source I copied from) is Chapter 3 of Wolfgang Nolting's many-body physics book～

<!--more-->

Linear response theory tells us that the linear response of a many-body system near equilibrium can be obtained from equilibrium properties alone. The most important objects are the response functions, which encode the relation between "external field" and "observed physical quantity". Magnetic susceptibility, electrical conductivity and the dielectric function are all, at heart, response functions of linear response theory.

One of the most important formulas in linear response theory is the Kubo formula. It tells us that the key ingredient of a response function is the (retarded) Green's function. This shows how central Green's functions are to linear response theory; one could even say that susceptibility, conductivity, the dielectric function and so on are Green's functions in essence.

In systems with time- or space-translation symmetry, these response functions (or Green's functions) can usually be Fourier transformed into the spectral or k-space representation. The FT typically turns differentiation and integration into algebraic products, which simplifies things.

What we care about most are the poles or singularities of the response functions (or Green's functions) in the spectral representation. These points can be understood as resonances between an external field of a particular frequency and the system, which gives response functions (or Green's functions) an even more important meaning: they reflect the elementary excitations of the system! Examples are the correspondence between magnetic susceptibility and spin-wave excitations, or between the dielectric function and plasmon excitations.

Since Green's functions are so closely tied to elementary excitations, they also acquire experimental, observable meaning. In the book Wolfgang lists a number of single- and two-particle spectroscopies, and introduces quantities such as the intensity and the spectral density to describe the observed intensities and related properties. These quantities, especially the generalized spectral density, are closely related to the three Green's functions introduced afterwards: retarded, advanced and causal.

Now, on to the notes～

**Handwritten original (PDF):** [manybody_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_01/manybody_01_handwritten.pdf)

**LaTeX typeset version (PDF):** [manybody_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_01/manybody_01_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/477550302>

---

## Chap. 3　GFs

**Measurable quantities** (observables) include:

1.  eigenvalues of observables;

2.  expectation values of observables: $\langle\hat A(t)\rangle$, $\langle\hat B(t)\rangle$;

3.  correlation functions between observables: $\langle\hat A(t)\cdot\hat B(t)\rangle$.

## 1　Linear Response Theory

electrical conductivity, magnetic susceptibility, dielectric function $\Rightarrow$ **retarded GFs**.

$$
H=H_0+V_t,\qquad V_t=\underbrace{\hat B}_{\text{observable}}\ \underbrace{F_t}_{\text{field}},
$$

**$\hat A$: the observed physical quantity.**

Before the field is applied, $\langle\hat A\rangle_0=\mathrm{Tr}(\rho_0\hat A)$, where $\rho_0$ is the equilibrium **density matrix**:

$$
\rho_0=\frac{e^{-\beta\mathcal H_0}}{\mathrm{Tr}\big[e^{-\beta\mathcal H_0}\big]},\qquad \mathcal H_0=H_0-\mu\hat N .
$$

After we switch on the field $F_t$, $\rho_0\to\rho_t$, so that $\langle\hat A\rangle_t=\mathrm{Tr}(\rho_t\hat A)$. In the Schrödinger Picture

$$
i\hbar\dot\rho_t=[\mathcal H_0,\rho_t]_-+[V_t,\rho_t]_- .
$$

Assuming the field $F_t$ is switched on at some moment, we have

$$
\lim_{t\to-\infty}\rho_t=\rho_0 .
$$

Now switch to the Interaction Picture (Dirac):

$$
\rho_t^{D}(t)=e^{\frac{i}{\hbar}\mathcal H_0t}\rho_t\,e^{-\frac{i}{\hbar}\mathcal H_0t},
$$

and the EOM (Dirac Picture) becomes

$$
\dot\rho_t^{D}(t)=\frac{i}{\hbar}\big[\rho_t^{D},V_t^{D}\big]_-,\qquad
{V_t^{D}=e^{\frac{i}{\hbar}\mathcal H_0t}V_t\,e^{-\frac{i}{\hbar}\mathcal H_0t}},
$$

with the boundary condition

$$
\lim_{t\to-\infty}\rho_t^{D}(t)=\rho_0 .
$$

Integrating then gives

$$
\rho_t^{D}(t)=\rho_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,\big[V_{t'}^{D}(t'),\rho_{t'}^{D}(t')\big]_- .
$$

**This is an integral equation and can be solved by iteration** (in the original notes the next two formulas were screenshots from the textbook; the formulas are reproduced here as they are):

$$
\rho_t^{D}(t)=\rho_0+\sum_{n=1}^{\infty}\rho_t^{D(n)}(t),
$$

$$
\rho_t^{D(n)}(t)=\Big(-\frac{i}{\hbar}\Big)^{n}\int_{-\infty}^{t}dt_1\int_{-\infty}^{t_1}dt_2\cdots\int_{-\infty}^{t_{n-1}}dt_n\,
\Big[V_{t_1}^{D}(t_1),\Big[V_{t_2}^{D}(t_2),\big[\dots,[V_{t_n}^{D}(t_n),\rho_0]_-\dots\big]_-\Big]_-\Big]_- .
$$

If the perturbation is small, we may keep only the linear term:

$$
\rho_t\approx\rho_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,e^{-\frac{i}{\hbar}\mathcal H_0t}\big[V_{t'}^{D}(t'),\rho_0\big]_-\,e^{\frac{i}{\hbar}\mathcal H_0t}
$$

(here we have switched back to the Schrödinger Picture).

Now we can compute the expectation value:

$$
\begin{aligned}
\langle\hat A\rangle_t
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,\mathrm{Tr}\Big\{e^{-\frac{i}{\hbar}\mathcal H_0t}\big[V_{t'}^{D}(t'),\rho_0\big]_-e^{\frac{i}{\hbar}\mathcal H_0t}\hat A\Big\}\\
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,\mathrm{Tr}\Big\{e^{-\frac{i}{\hbar}\mathcal H_0t}\big[e^{\frac{i}{\hbar}\mathcal H_0t'}V_{t'}\,e^{-\frac{i}{\hbar}\mathcal H_0t'},\rho_0\big]_-e^{\frac{i}{\hbar}\mathcal H_0t}\hat A\Big\}\\
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,\mathrm{Tr}\Big\{e^{-\frac{i}{\hbar}\mathcal H_0t}\big[e^{\frac{i}{\hbar}\mathcal H_0t'}\hat BF_{t'}\,e^{-\frac{i}{\hbar}\mathcal H_0t'},\rho_0\big]_-e^{\frac{i}{\hbar}\mathcal H_0t}\hat A\Big\}\\
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,\mathrm{Tr}\Big\{e^{-\frac{i}{\hbar}\mathcal H_0t}\big[e^{\frac{i}{\hbar}\mathcal H_0t'}\hat BF_{t'}\,e^{-\frac{i}{\hbar}\mathcal H_0t'}\rho_0-\rho_0\,e^{\frac{i}{\hbar}\mathcal H_0t'}\hat BF_{t'}\,e^{-\frac{i}{\hbar}\mathcal H_0t'}\big]e^{\frac{i}{\hbar}\mathcal H_0t}\hat A\Big\}\\
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,F_{t'}\Big[\mathrm{Tr}\big(e^{\frac{i}{\hbar}\mathcal H_0t'}\hat Be^{-\frac{i}{\hbar}\mathcal H_0t'}\rho_0\,e^{\frac{i}{\hbar}\mathcal H_0t}\hat Ae^{-\frac{i}{\hbar}\mathcal H_0t}\big)\\
&\qquad\qquad-\mathrm{Tr}\big(\rho_0\,e^{\frac{i}{\hbar}\mathcal H_0t'}\hat Be^{-\frac{i}{\hbar}\mathcal H_0t'}e^{\frac{i}{\hbar}\mathcal H_0t}\hat Ae^{-\frac{i}{\hbar}\mathcal H_0t}\big)\Big]\\
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,F_{t'}\,\mathrm{Tr}\big[\rho_0(\hat A^{D}\hat B^{D}-\hat B^{D}\hat A^{D})\big].
\end{aligned}
$$

So, compared with the equilibrium expectation value, we get:

$$
\Delta A_t=\langle\hat A\rangle_t-\langle\hat A\rangle_0=-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,F_{t'}\big\langle[\hat A^{D}(t),\hat B^{D}(t')]_-\big\rangle_0 .
$$

$\langle\dots\rangle_0$ denotes the expectation value taken with the equilibrium $\rho_0$; $\hat O^{D}$ indicates an operator in the Dirac Picture, $\hat O^{D}\equiv e^{\frac{i}{\hbar}\mathcal H_0t}\hat O\,e^{-\frac{i}{\hbar}\mathcal H_0t}$ (the same as the Heisenberg Picture without the external field). **The linear response can be derived from the equilibrium information of the system.**

> **[double-time retarded GF]**
> 
> $$G^{\mathrm{ret}}_{AB}(t,t')=\langle\!\langle A(t);B(t')\rangle\!\rangle=-i\,\theta(t-t')\big\langle[A(t),B(t')]_-\big\rangle_0 .$$
>

There are 2 time variables $\to$ the influence of $t'$ on $t$ $\to$ expanding further, there are also 4-time GFs and so on. Here $t$ denotes the Heisenberg Picture, and we no longer write the $D$. **The retarded GF describes the system's reaction to an external field.**

The response of the observable $A$ can now be rewritten as

$$
\begin{aligned}
\Delta A_t&=-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,F_{t'}\big\langle[A(t),B(t')]_-\big\rangle_0\\
&=\frac{1}{\hbar}\int_{-\infty}^{+\infty}dt'\,F_{t'}\Big(-i\theta(t-t')\big\langle[A(t),B(t')]_-\big\rangle_0\Big)\\
&=\frac{1}{\hbar}\int_{-\infty}^{+\infty}dt'\,F_{t'}\,G^{\mathrm{ret}}_{AB}(t,t').
\end{aligned}
$$

We can expand $F_t$ by FT:

$$
F_t=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]F(E).
$$

If $G^{\mathrm{ret}}_{AB}(t,t')=G^{\mathrm{ret}}_{AB}(t-t')$, it can also be written in terms of FT components:

$$
G^{\mathrm{ret}}_{AB}(\Delta t)=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)\Delta t\Big]G^{\mathrm{ret}}_{AB}(E).
$$

Hence

$$
\begin{aligned}
\Delta A_t&=\frac{1}{\hbar}\int_{-\infty}^{+\infty}dt'\,F_{t'}\,G^{\mathrm{ret}}_{AB}(t,t')\\
&=\frac{1}{\hbar}\int_{-\infty}^{+\infty}dt'\Big(\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t'\Big]F(E)\Big)\\
&\qquad\times\Big(\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE'\,\exp\Big[-\frac{i}{\hbar}(E'+i0^+)(t-t')\Big]G^{\mathrm{ret}}_{AB}(E')\Big)\\
&=\frac{1}{2\pi\hbar^2}\int_{-\infty}^{+\infty}dE\int_{-\infty}^{+\infty}dE'\,
\underbrace{\Big(\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dt'\,\exp\Big[-\frac{i}{\hbar}(E-E')t'\Big]\Big)}_{\delta(E-E')}
e^{-\frac{i}{\hbar}(E+i0^+)t}F(E)\,G^{\mathrm{ret}}_{AB}(E').
\end{aligned}
$$

> **[Kubo formula]**
> 
> $$\Delta A_t=\frac{1}{2\pi\hbar^2}\int_{-\infty}^{+\infty}dE\,F(E)\,G^{\mathrm{ret}}_{AB}(E+i0^+)\exp\Big(-\frac{i}{\hbar}(E+i0^+)t\Big)$$
>
> **(linear responses at different frequencies do not interfere with each other)**
>

The **Kubo formula** can be used to derive the electrical conductivity, magnetic susceptibility and dielectric function: **applications of the retarded GF**.

## 2　Magnetic Susceptibility (linear)

**External field: a $\vec B$ field, assumed spatially homogeneous** ($F_t$ in the general discussion):

$$
\vec B_t=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big(-\frac{i}{\hbar}(E+i0^+)t\Big)\vec B(E).
$$

**Observables: $\vec m$, $\vec M$**

$$
\vec m=\sum_i\vec m_i=\frac{g_J\mu_B}{\hbar}\sum_i\vec S_i\quad\text{(total magnetic moment)},\qquad
\vec M=\frac1V\langle\vec m\rangle=\frac{g_J\mu_B}{\hbar V}\sum_i\langle\vec S_i\rangle\quad\text{(magnetization)}.
$$

**The perturbation introduced** (here $\hat A$ and $\hat B$ are the same)

$$
V_t=-\vec m\cdot\vec B_t=-\frac{1}{2\pi\hbar}\sum_{\alpha}^{(x,y,z)}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]m^\alpha B^\alpha(E).
$$

Hence

$$
M_t^\beta-M_0^\beta=-\frac{1}{V\hbar}\sum_\alpha\int_{-\infty}^{+\infty}dt'\,B^\alpha_{t'}\,\langle\!\langle m^\beta(t);m^\alpha(t')\rangle\!\rangle,
\qquad m^\beta\to\sum_iS_i^\beta,\quad m^\alpha\to\sum_jS_j^\alpha .
$$

**$M_0^\beta$: apart from the spontaneous magnetization of a ferromagnet at low temperature, generally $\vec M=0$ in equilibrium.**

> **[magnetic-susceptibility tensor]**
>
> We can define (**retarded GF of individual spins**)
> 
> $$\chi_{ij}^{\beta\alpha}(t,t')=-\frac{\mu_0}{V\hbar}\frac{g_J^2\mu_B^2}{\hbar^2}\langle\!\langle S_i^\beta(t);S_j^\alpha(t')\rangle\!\rangle .$$
>

Using the tensor, the linear response can be rewritten as:

$$
\Delta M_t^\beta=\frac{1}{\mu_0}\sum_{i,j}\sum_\alpha\int_{-\infty}^{+\infty}dt'\,\chi_{ij}^{\beta\alpha}(t,t')B^\alpha_{t'} .
$$

With time-translational symmetry, it can be written in the energy representation:

$$
\Delta M_t^\beta=\frac{1}{2\pi\hbar\mu_0}\sum_{i,j}\sum_\alpha\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]\chi_{ij}^{\beta\alpha}(E)B^\alpha(E).
$$

**We focus on 2 kinds of susceptibility: ① longitudinal; ② transverse.**

## ① Longitudinal susceptibility & para–ferro transition

$$
\chi_{ij}^{zz}(E)=-\frac{\mu_0}{V\hbar}\frac{g_J^2\mu_B^2}{\hbar^2}\langle\!\langle S_i^z;S_j^z\rangle\!\rangle_E
$$

(already converted to the retarded GF in the energy representation). $\chi^{zz}_{ij}$: the response of the $z$ magnetization to a magnetic field along $z$.

**For a system with translational symmetry, we can also FT in space:**

$$
\chi_{\vec q}^{zz}(E)=\frac1N\sum_{i,j}\chi_{ij}^{zz}(E)\,e^{i\vec q\cdot(\vec R_i-\vec R_j)} .
$$

When an infinitesimal external field causes a finite perturbation, there is spontaneous magnetic order:

$$
\Big\{\lim_{(\vec q,E)\to(0,0)}\chi_{\vec q}^{zz}(E)\Big\}^{-1}=0\ \longrightarrow\ \text{para}\Leftrightarrow\text{ferro transition}
$$

(**$E\to0$ stands for a time-independent field**).

## ② Transverse susceptibility

$$
\chi_{ij}^{+-}(E)=-\frac{\mu_0}{V\hbar}\frac{g_J^2\mu_B^2}{\hbar^2}\langle\!\langle S_i^+;S_j^-\rangle\!\rangle_E .
$$

Poles $\Rightarrow$ spin-wave energy (magnons) **, i.e. spin waves**:

$$
\big\{\chi_{\vec q}^{+-}(E)\big\}^{-1}=0\iff E=\hbar\omega(\vec q).
$$

**The GF reflects the dispersion relation of the spin waves.**

## 3　Electrical Conductivity

The external field is now an electric field, still spatially homogeneous:

$$
\vec F_t=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big(-\frac{i}{\hbar}(E+i0^+)t\Big)\vec F(E).
$$

But the operator that couples to the electric field ($\vec F_t$) is now the electric dipole moment $\vec P$:

$$
\vec P=\int d^3r\,\vec r\,\rho(\vec r).
$$

Perturbation:

$$
V_t=-\vec P\cdot\vec F_t=-\frac{1}{2\pi\hbar}\sum_\alpha^{(x,y,z)}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]P^\alpha F^\alpha(E).
$$

The physical quantity of interest is the current density

$$
\vec j=\frac1V\sum_{i=1}^{N}q_i\dot{\vec r}_i=\frac1V\dot{\vec P},\qquad \text{equilibrium:}\ \langle\vec j\rangle_0=0 .
$$

Then, by the Kubo formula,

$$
\langle j^\beta\rangle_t=-\frac1\hbar\sum_\alpha\int_{-\infty}^{+\infty}dt'\,F^\alpha_{t'}\,\langle\!\langle j^\beta(t);P^\alpha(t')\rangle\!\rangle .
$$

In the Energy Representation:

$$
\langle j^\beta\rangle_t=\frac{1}{2\pi\hbar}\sum_\alpha\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]\sigma^{\beta\alpha}(E)F^\alpha(E).
$$

The conductivity tensor is defined as

$$
\sigma^{\beta\alpha}(E)\equiv-\frac1\hbar\langle\!\langle j^\beta;P^\alpha\rangle\!\rangle_E
=-\frac1\hbar\int_{-\infty}^{+\infty}dt\,\langle\!\langle j^\beta(0);P^\alpha(-t)\rangle\!\rangle\,e^{\frac{i}{\hbar}(E+i0^+)t},
$$

the energy representation of the retarded GF (an FT with respect to $t-t'$; **possible thanks to temporal homogeneity**).

Here $\langle\!\langle \hat A(t);\hat B(t')\rangle\!\rangle=-i\theta(t-t')\langle[\hat A(t),\hat B(t')]_-\rangle_0$ (retarded: the action of $B$ on $A$). Hence

$$
\sigma^{\beta\alpha}(E)=\frac{i}{\hbar}\int_0^{+\infty}dt\,\big\langle[j^\beta,P^\alpha(-t)]_-\big\rangle\exp\Big[\frac{i}{\hbar}(E+i0^+)t\Big]
$$

(**$j^\beta$ is taken at $t=0$, so it coincides with the Schrödinger Picture**). Integrating by parts:

$$
\begin{aligned}
\sigma^{\beta\alpha}(E)
&=\frac{\langle[j^\beta,P^\alpha(-t)]_-\rangle}{E+i0^+}\exp\Big[\frac{i}{\hbar}(E+i0^+)t\Big]\bigg|_0^{\infty\ (\to0)}\\
&\qquad-\int_0^\infty dt\,\frac{\exp\big[\frac{i}{\hbar}(E+i0^+)t\big]}{E+i0^+}\frac{d}{dt}\big\langle[j^\beta,P^\alpha(-t)]_-\big\rangle\\
&=-\frac{\langle[j^\beta,P^\alpha]_-\rangle}{E+i0^+}+\int_0^\infty dt\,\big\langle[j^\beta,\dot P^\alpha(-t)]_-\big\rangle\frac{e^{\frac{i}{\hbar}(E+i0^+)t}}{E+i0^+}
\qquad\Big(\vec j=\frac1V\dot{\vec P}\Big)\\
&=-\frac{\langle[j^\beta,P^\alpha]_-\rangle}{E+i0^+}+iV\frac{\langle\!\langle j^\beta;j^\alpha\rangle\!\rangle_E}{E+i0^+}
\end{aligned}
$$

(**the definition of $\langle\!\langle \cdot;\cdot\rangle\!\rangle$ contains an $i$**). Moreover,

$$
[j^\beta,P^\alpha]_-=\frac1V\sum_{i,j}q_iq_j\big[\dot{\hat r}_i^\beta,\hat r_j^\alpha\big]_-=\frac1V\sum_{i,j}q_iq_j\frac{\hbar}{i}\frac{\delta_{ij}\delta_{\alpha\beta}}{m_i}
\qquad\Big(\text{treating $\dot{\hat r}_i^\beta$ as $p_i^\beta/m_i$}\Big).
$$

For identical charge carriers, $q_i=q$ and $m_i=m$, this simplifies to

> **[Electrical conductivity]**
> 
> $$\sigma^{\beta\alpha}(E)=\underbrace{i\hbar\frac{(N/V)q^2}{m(E+i0^+)}\delta_{\alpha\beta}}_{\text{non-interacting part}} +\underbrace{iV\frac{\langle\!\langle j^\beta;j^\alpha\rangle\!\rangle_E}{E+i0^+}}_{\text{particle interaction}}$$
>

non-interacting part $\to$ Drude Theory; **particle interaction $\to$ related to the current-current GF**.

## 4　Dielectric Function

Applying an external $\rho_{\mathrm{ext}}$ to a medium $\to$ produces perturbation charges (screening effect) $\to$ described by $\varepsilon(\vec q,E)$ (the dielectric function).

**First, a classical analysis.** External field: $\rho_{\mathrm{ext}}$

$$
\rho_{\mathrm{ext}}(\vec r,t)=\frac{1}{2\pi\hbar V}\int_{-\infty}^{+\infty}dE\sum_{\vec q}\rho_{\mathrm{ext}}(\vec q,E)\,e^{i\vec q\cdot\vec r}\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big].
$$

Charge distribution inside the medium:

$$
-e\rho(\vec r)=-\frac eV\sum_{\vec q}\rho_{\vec q}\,e^{i\vec q\cdot\vec r}.
$$

Perturbation:

$$
V_t=\frac{-e}{4\pi\varepsilon_0}\iint d^3r\,d^3r'\,\frac{\rho(\vec r)\rho_{\mathrm{ext}}(\vec r',t)}{|\vec r-\vec r'|}.
$$

Using the formula from the Jellium Model, $\displaystyle\int d^3r\,\frac{e^{-i\vec q\cdot\vec r}}{r}e^{-\alpha r}=\frac{4\pi}{q^2+\alpha^2}$, we have

$$
\iint d^3r\,d^3r'\,\frac{\exp[i(\vec q\cdot\vec r+\vec q'\cdot\vec r')]}{|\vec r-\vec r'|}=\delta_{\vec q,-\vec q'}\frac{4\pi V}{q^2}.
$$

**Define** $\displaystyle\bar v(\vec q)=\frac{v_0(\vec q)}{-e}=\frac1V\frac{-e}{\varepsilon_0q^2}$ and **write out the FT forms of $\rho$ and $\rho_{\mathrm{ext}}$**; then we can rewrite

$$
V_t=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,e^{-\frac{i}{\hbar}(E+i0^+)t}\sum_{\vec q}\bar v(\vec q)\,\rho_{-\vec q}\,\rho_{\mathrm{ext}}(\vec q,E).
$$

As in the jellium model, we assume the ions are essentially at rest and only the electrons respond:

$$
\rho_{\mathrm{tot}}(\vec r,t)=\rho_{\mathrm{ext}}(\vec r,t)+\rho_{\mathrm{ind}}(\vec r,t).
$$

Maxwell Eqn. in $k$-space ($\vec F$: electric field):

$$
i\vec q\cdot\vec D(\vec q,E)=\rho_{\mathrm{ext}}(\vec q,E),\qquad
i\vec q\cdot\vec F(\vec q,E)=\frac{1}{\varepsilon_0}\big(\rho_{\mathrm{ext}}(\vec q,E)+\rho_{\mathrm{ind}}(\vec q,E)\big),
$$

$$
\vec D(\vec q,E)=\varepsilon_0\varepsilon(\vec q,E)\vec F(\vec q,E)\ \Rightarrow\
\rho_{\mathrm{ind}}(\vec q,E)=\Big[\frac{1}{\varepsilon(\vec q,E)}-1\Big]\rho_{\mathrm{ext}}(\vec q,E).
$$

**Next, the QM analysis.** Now, in $\rho=\frac1V\sum_{\vec q}\rho_{\vec q}e^{i\vec q\cdot\vec r}$, the $\rho_{\vec q}$ must be promoted to an operator:

$$
\rho_{\vec q}=\sum_{\vec k\sigma}a^\dagger_{\vec k\sigma}a_{\vec k+\vec q\,\sigma},\qquad \rho_{-\vec q}=\rho_{\vec q}^\dagger .
$$

The perturbation can be rewritten as

$$
V_t=\sum_{\vec q}\underbrace{\rho_{\vec q}^\dagger}_{\text{coupled quantity}}\ \underbrace{\tilde F_t(\vec q)}_{\text{external field}},\qquad
\tilde F_t(\vec q)=\frac{\bar v(\vec q)}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]\rho_{\mathrm{ext}}(\vec q,E).
$$

The observed quantity is $\hat\rho_{\vec q}=\hat A$, so the induced density is

$$
\langle\rho_{\mathrm{ind}}(\vec q,t)\rangle=-e\big(\langle\rho_{\vec q}\rangle_t-\langle\rho_{\vec q}\rangle_0\big)\quad\text{(i.e. }\Delta\rho\text{)}.
$$

Using the Kubo formula:

$$
\Delta\langle\rho_{\vec q}\rangle_t=\frac1\hbar\sum_{\vec q'}\int_{-\infty}^{+\infty}dt'\,\tilde F_{t'}(\vec q')\,\langle\!\langle \rho_{\vec q}(t);\rho_{\vec q'}^\dagger(t')\rangle\!\rangle.
$$

translational symmetry $\Rightarrow$ $\langle\!\langle \rho_{\vec q}(t);\rho^\dagger_{\vec q'}(t')\rangle\!\rangle$ is nonzero only for $\vec q=\vec q'$:

$$
\langle\rho_{\mathrm{ind}}(\vec q,t)\rangle=\frac{-e}{\hbar}\int_{-\infty}^{+\infty}dt'\,\tilde F_{t'}(\vec q)\,\langle\!\langle \rho_{\vec q}(t);\rho_{\vec q}^\dagger(t')\rangle\!\rangle
\ \xrightarrow{\ \text{FT}\ }\
\langle\rho_{\mathrm{ind}}(\vec q,E)\rangle=\frac{-e\bar v(\vec q)}{\hbar}\rho_{\mathrm{ext}}(\vec q,E)\langle\!\langle \rho_{\vec q};\rho_{\vec q}^\dagger\rangle\!\rangle_E .
$$

> **[Dielectric function]**
> 
> $$\frac{1}{\varepsilon(\vec q,E)}=1+\frac1\hbar v_0(\vec q)\langle\!\langle \rho_{\vec q};\rho_{\vec q}^\dagger\rangle\!\rangle_E$$
>

Two limits:

- When $\varepsilon\gg1$, $\langle\rho_{\mathrm{ind}}\rangle\simeq-\rho_{\mathrm{ext}}$: the screening is strong;

- When $\varepsilon\to0$, this corresponds to a pole of $\langle\!\langle \rho_{\vec q};\rho_{\vec q}^\dagger\rangle\!\rangle_E$, i.e. a resonance frequency $\to$ **plasmons**. This is analogous to the poles of $\chi$ corresponding to magnon (spin-wave) elementary excitations.

## 5　Spectroscopies, Spectral Density

The connection between GFs and elementary excitations $\Rightarrow$ GFs have observable consequences.

1.  PES & IPE: **single-particle spectroscopy** (Photoemission & Inverse photoemission);

2.  AES & APS: **2-particle spectroscopy**.

**① PES (photoemission).** transition operator $Z_{-1}=a_\alpha$ (removes one electron).

![Figure 1](/posts/many-body-note-1/fig_1.png)

**② IPE (inverse photoemission).** transition operator $Z_{+1}=a_\alpha^\dagger$.

![Figure 2](/posts/many-body-note-1/fig_2.png)

**③ AES (Auger electron spectroscopy).** $Z_{-2}=a_\alpha a_\beta$.

![Figure 3](/posts/many-body-note-1/fig_3.png)

**④ APS (Appearance-Potential Spectroscopy).** $Z_{+2}=a_\beta^\dagger a_\alpha^\dagger$.

![Figure 4](/posts/many-body-note-1/fig_4.png)

**Now let us compute the intensity with which each process occurs.** In the grand canonical ensemble we use $\mathcal H=\hat H-\mu\hat N$ (**the $e^{-\beta\mathcal H}$ below will then take into account the subspaces of all particle numbers**). $\hat H$ commutes with $\hat N$, and $|E_n(N)\rangle$ are their common eigenstates:

$$
\hat H|E_n(N)\rangle=E_n(N)|E_n(N)\rangle,\qquad \hat N|E_n(N)\rangle=N|E_n(N)\rangle,
$$

$$
\Rightarrow\ {\mathcal H|E_n(N)\rangle=(E_n(N)-\mu N)|E_n(N)\rangle}\ \to\ E_n|E_n\rangle
$$

(simplified notation; $E_n$ already includes the specific $N$ and $E_n(N)$).

- The probability of being in the state $|E_n\rangle$ is $\frac1\Xi e^{-\beta E_n}$, with $\Xi=\mathrm{Tr}\big(e^{-\beta\mathcal H}\big)$;

- The probability of a transition from $|E_n\rangle$ to $|E_m\rangle$ is $|\langle E_m|Z_r|E_n\rangle|^2$, with $r=\pm1$ (PES, IPE), $r=\pm2$ (AES, APS).

Altogether, the total probability (**intensity**) for an excitation energy in the range $E\sim E+dE$ ($E_m-E_n$: energy after the transition $-$ energy before the transition) is:

$$
I_r(E)=\frac1\Xi\sum_{m,n}e^{-\beta E_n}|\langle E_m|Z_r|E_n\rangle|^2\,\delta\big(E-(E_m-E_n)\big).
$$

For reversed processes the transition matrices satisfy $Z_r=Z_{-r}^\dagger$, so the intensities of complementary spectroscopies are related as follows:

$$
\begin{aligned}
I_r(E)&=\frac1\Xi\sum_{m,n}e^{-\beta E_n}|\langle E_m|Z_r|E_n\rangle|^2\,\delta\big(E-(E_m-E_n)\big)\\
&=\frac1\Xi\sum_{m,n}e^{\beta E}e^{-\beta E_m}|\langle E_m|Z_r|E_n\rangle|^2\,\delta\big(E-(E_m-E_n)\big)\\
&=\frac1\Xi\sum_{n,m}e^{\beta E}e^{-\beta E_n}|\langle E_n|Z_r|E_m\rangle|^2\,\delta\big(E-(E_n-E_m)\big)\qquad\text{(relabel summation indices)}\\
&=\frac{e^{\beta E}}{\Xi}\sum_{n,m}e^{-\beta E_n}|\langle E_m|Z_{-r}|E_n\rangle|^2\,\delta\big((-E)-(E_m-E_n)\big).
\end{aligned}
$$

Comparing with $I_{-r}(E)=\frac1\Xi\sum_{m,n}e^{-\beta E_n}|\langle E_m|Z_{-r}|E_n\rangle|^2\delta\big(E-(E_m-E_n)\big)$, we get the symmetry relation:

> **[symmetry relation and spectral density]**
> 
> $$I_r(E)=e^{\beta E}I_{-r}(-E),$$
> 
> $$\frac1\hbar S_r^{(\pm)}(E)=I_{-r}(E)\mp I_r(-E)=(e^{\beta E}\mp1)\,I_r(-E),$$
> 
> $$\Rightarrow\quad \hbar I_r(E)=\frac{1}{e^{-\beta E}\mp1}S_r^{(\pm)}(-E),\qquad \hbar I_{-r}(E)=\frac{e^{\beta E}}{e^{\beta E}\mp1}S_r^{(\pm)}(E).$$
>

**The spectral density is directly linked to spectroscopy**: it is an observable effect of sorts.

Transforming back by FT, **we obtain a double-time version of the intensity** (expand, then integrate out the $\delta$ function):

$$
\begin{aligned}
&\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,e^{-\frac{i}{\hbar}E(t-t')}I_{-r}(E)\\
&=\frac{1}{2\pi\hbar\,\Xi}\sum_{m,n}e^{-\beta E_n}e^{-\frac{i}{\hbar}(E_m-E_n)(t-t')}\langle E_m|Z_{-r}|E_n\rangle\langle E_n|Z_{-r}^\dagger|E_m\rangle\\
&=\frac{1}{2\pi\hbar}\frac1\Xi\sum_{m,n}e^{-\beta E_n}\langle E_m|e^{\frac{i}{\hbar}\mathcal Ht'}Z_{-r}e^{-\frac{i}{\hbar}\mathcal Ht'}|E_n\rangle\langle E_n|e^{\frac{i}{\hbar}\mathcal Ht}Z_re^{-\frac{i}{\hbar}\mathcal Ht}|E_m\rangle\\
&=\frac{1}{2\pi\hbar}\frac1\Xi\sum_{m,n}e^{-\beta E_n}\langle E_n|Z_r(t)|E_m\rangle\langle E_m|Z_{-r}(t')|E_n\rangle\\
&=\frac{1}{2\pi\hbar}\frac1\Xi\sum_{n}e^{-\beta E_n}\langle E_n|Z_r(t)Z_r^\dagger(t')|E_n\rangle\\
&=\frac{1}{2\pi\hbar}\langle Z_r(t)Z_r^\dagger(t')\rangle .
\end{aligned}
$$

Similarly,

$$
\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,e^{-\frac{i}{\hbar}E(t-t')}I_r(-E)=\frac{1}{2\pi\hbar}\langle Z_r^\dagger(t')Z_r(t)\rangle .
$$

We can write down the double-time spectral density

$$
S_r^{(\varepsilon)}(t,t')=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,e^{-\frac{i}{\hbar}E(t-t')}S_r^{(\varepsilon)}(E)
=\frac{1}{2\pi}\big\langle[Z_r(t),Z_r^\dagger(t')]_{-\varepsilon}\big\rangle,
$$

**$Z_r$ and $Z_r^\dagger$ are the transition operators of the spectroscopy**, which means the spectral density is of central importance for the intensities of the spectroscopy.

Likewise, this can be generalized to arbitrary operators $\hat A$, $\hat B$:

$$
{S_{AB}^{(\varepsilon)}(t,t')=\frac{1}{2\pi}\big\langle[\hat A(t),\hat B(t')]_{-\varepsilon}\big\rangle},
$$

which is closely related to the retarded GF.

## 6　Double-Time GFs

> **[The three double-time GFs]**
> 
> $$\begin{aligned} \text{retarded:}\quad G^{\mathrm{ret}}_{AB}(t,t')&\equiv\langle\!\langle A(t);B(t')\rangle\!\rangle^{\mathrm{ret}}=-i\theta(t-t')\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle,\\ \text{advanced:}\quad G^{\mathrm{adv}}_{AB}(t,t')&\equiv\langle\!\langle A(t);B(t')\rangle\!\rangle^{\mathrm{adv}}=+i\theta(t'-t)\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle,\\ \text{causal:}\quad G^{c}_{AB}(t,t')&\equiv\langle\!\langle A(t);B(t')\rangle\!\rangle^{c}=-i\big\langle T_\varepsilon\big(A(t)B(t')\big)\big\rangle . \end{aligned}$$
>

$T_\varepsilon$ is **Wick's time-ordering operator**:

$$
T_\varepsilon\big(A(t)B(t')\big)=\theta(t-t')A(t)B(t')+\varepsilon\,\theta(t'-t)B(t')A(t),
$$

where $\varepsilon$ depends on whether the operators are Bosonic or Fermionic.

**Besides the 3 GFs, the spectral density is also important:**

$$
S_{AB}(t,t')=\frac{1}{2\pi}\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle
$$

**($\varepsilon$ is not written out, since it depends on the nature (Fermionic / Bosonic) of $A$ and $B$)**.

One can prove: $\dfrac{\partial\mathcal H}{\partial t}=0\Rightarrow G_{AB}$ and $S_{AB}$ depend only on $(t-t')$: **temporal homogeneity**:

$$
\langle A(t)B(t')\rangle=\langle A(t-t')B(0)\rangle .
$$

## 7　Computing GFs in Practice: EOM of GF

> **[EOM of GF]**
> 
> $$i\hbar\frac{\partial}{\partial t}G^{\alpha}_{AB}(t-t')=\hbar\,\delta(t-t')\big\langle[A,B]_{-\varepsilon}\big\rangle+\langle\!\langle [A,\mathcal H]_-(t);B(t')\rangle\!\rangle^{\alpha},\qquad \alpha=\mathrm{ret},\mathrm{adv},c .$$
>

Boundary conditions:

$$
G^{\mathrm{ret}}_{AB}(t,t')=0\quad(t< t'),\qquad
G^{\mathrm{adv}}_{AB}(t,t')=0\quad(t>t'),
$$

$$
G^{c}_{AB}(t,t')=\begin{cases}-i\langle A(t-t')B(0)\rangle, & t>t'\\ -i\varepsilon\langle B(0)A(t-t')\rangle, & t< t'\end{cases}
$$

But a higher-order GF appears on the EOM's RHS $\Rightarrow$ Hierarchy (Chain of EOM):

$$
\begin{gathered}
i\hbar\frac{\partial}{\partial t}\langle\!\langle [A,\mathcal H]_-(t);B(t')\rangle\!\rangle^{\alpha}=\hbar\,\delta(t-t')\big\langle\big[[A,\mathcal H]_-,B\big]_{-\varepsilon}\big\rangle\\
+\langle\!\langle \big[[A,\mathcal H]_-,\mathcal H\big]_-(t);B(t')\rangle\!\rangle^{\alpha}+\cdots
\end{gathered}
$$

**With temporal homogeneity, GFs can also be written in the Energy representation** (an FT turns the differential equation into an algebraic one):

$$
\delta(E-E')=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}d(t-t')\exp\Big(-\frac{i}{\hbar}(E-E')(t-t')\Big),
$$

$$
\delta(t-t')=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big(\frac{i}{\hbar}E(t-t')\Big).
$$

**Then the EOM of GF can be rewritten as an algebraic equation:**

> **[EOM (energy representation)]**
> 
> $$E\,\langle\!\langle A;B\rangle\!\rangle^{\alpha}_E=\hbar\big\langle[A,B]_{-\varepsilon}\big\rangle+\langle\!\langle [A,\mathcal H]_-;B\rangle\!\rangle^{\alpha}_E$$
>

The equation has become simpler, but there is still the Boundary Condition $\to$ **it turns into analytic behavior in the complex-$E$ plane**.

## 8　Spectral Representation

Here we use the Grand Canonical Hamiltonian and its eigenvectors: $\mathcal H|E_n\rangle=E_n|E_n\rangle$.

First, examine the properties of the correlation functions $\langle A(t)B(t')\rangle$ and $\langle B(t')A(t)\rangle$:

$$
\begin{aligned}
\Xi\langle A(t)B(t')\rangle&=\mathrm{Tr}\big\{e^{-\beta\mathcal H}A(t)B(t')\big\}=\sum_n\langle E_n|e^{-\beta\mathcal H}A(t)B(t')|E_n\rangle\\
&=\sum_{n,m}\langle E_n|A(t)|E_m\rangle\langle E_m|B(t')|E_n\rangle e^{-\beta E_n}\\
&=\sum_{n,m}\langle E_n|A|E_m\rangle\langle E_m|B|E_n\rangle e^{-\beta E_n}e^{\frac{i}{\hbar}(E_n-E_m)(t-t')}\\
&=\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}e^{-\beta(E_m-E_n)}\\
&\qquad\times e^{-\frac{i}{\hbar}(E_n-E_m)(t-t')}\qquad\text{(swap }m\leftrightarrow n\text{)}.
\end{aligned}
$$

Similarly,

$$
\Xi\langle B(t')A(t)\rangle=\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\cdot\exp\Big[-\frac{i}{\hbar}(E_n-E_m)(t-t')\Big].
$$

The **Spectral Density** defined by $\hat A$ and $\hat B$,

$$
S^{(\varepsilon)}_{AB}(t,t')=\frac{1}{2\pi}\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle
$$

can also be brought into the Spectral Representation:

> **[Spectral representation of the spectral density]**
> 
> $$S^{(\varepsilon)}_{AB}(E)=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\big(e^{\beta E}-\varepsilon\big)\,\delta\big[E-(E_n-E_m)\big]$$
>

**$E_n-E_m$: possible excitation energy of the system.**

## 9　Expressing GFs via the Spectral Density

step function:

$$
\theta(t-t')=\frac{i}{2\pi}\int_{-\infty}^{+\infty}dx\,\frac{e^{-ix(t-t')}}{x+i0^+}.
$$

review:

$$
\begin{aligned}
G^{\mathrm{ret}}_{AB}(t,t')&=-i\theta(t-t')\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle=-i\theta(t-t')\,(2\pi S_{AB}),\\
G^{\mathrm{adv}}_{AB}(t,t')&=+i\theta(t'-t)\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle=+i\theta(t'-t)\,(2\pi S_{AB}),\\
G^{c}_{AB}(t,t')&=-i\big\langle T_\varepsilon A(t)B(t')\big\rangle,\\
S_{AB}(t,t')&=\frac{1}{2\pi}\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle .
\end{aligned}
$$

Hence

$$
\begin{aligned}
G^{\mathrm{ret}}_{AB}(E)&=\int_{-\infty}^{+\infty}d(t-t')\,G^{\mathrm{ret}}_{AB}(t-t')\,e^{\frac{i}{\hbar}E(t-t')}\\
&=\int_{-\infty}^{+\infty}d(t-t')\,e^{\frac{i}{\hbar}E(t-t')}\big(-i\theta(t-t')\big)\cdot2\pi\,S_{AB}(t-t')\\
&=\int_{-\infty}^{+\infty}d(t-t')\,e^{\frac{i}{\hbar}E(t-t')}\big(-i\theta(t-t')\big)\cdot2\pi\cdot\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE'\,S_{AB}(E')\,e^{-\frac{i}{\hbar}E'(t-t')}\\
&=\int_{-\infty}^{+\infty}dE'\int_{-\infty}^{+\infty}dx\,\frac{S_{AB}(E')}{x+i0^+}\cdot\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}d(t-t')\,e^{-\frac{i}{\hbar}(\hbar x-E+E')(t-t')}\\
&=\int_{-\infty}^{+\infty}dE'\int_{-\infty}^{+\infty}dx\,\frac{S_{AB}(E')}{x+i0^+}\,\frac1\hbar\,\delta\Big(x-\frac1\hbar(E-E')\Big)
=\int_{-\infty}^{+\infty}dE'\,\frac{S_{AB}(E')}{E-E'+i0^+}.
\end{aligned}
$$

> **[Spectral representation of retarded / advanced GF]**
> 
> $$G^{\mathrm{ret}}_{AB}(E)=\int_{-\infty}^{+\infty}dE'\,\frac{S_{AB}(E')}{E-E'+i0^+},\qquad G^{\mathrm{adv}}_{AB}(E)=\int_{-\infty}^{+\infty}dE'\,\frac{S_{AB}(E')}{E-E'-i0^+}$$
>

$\pm i0^+$: different analytic behavior. $G^{\mathrm{ret}}_{AB}$ can be analytically continued into the upper half-plane, giving $G^{\mathrm{adv}}_{AB}$; whereas $G^{c}_{AB}$ can be continued into neither the upper nor the lower plane. The two formulas above give the relation between $G_{AB}$ and $S_{AB}$ in the Spectral Repre.

Further, from the earlier Spectral Repre. of $S_{AB}$

$$
{S_{AB}(E)=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\cdot\big(e^{\beta E}-\varepsilon\big)\,\delta\big[E-(E_n-E_m)\big]},
$$

substituting gives

$$
G^{\mathrm{ret/adv}}_{AB}(E)=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\frac{e^{\beta(E_n-E_m)}-\varepsilon}{E-(E_n-E_m)\pm i0^+}.
$$

**This shows there are poles at all $E_n-E_m$ ($\forall\,n,m$), reflecting the excitation behavior of the system.**

ret/adv can sometimes be written as a single function:

$$
G_{AB}(E)=\int_{-\infty}^{+\infty}dE'\,\frac{S_{AB}(E')}{E-E'}=\begin{cases}G^{\mathrm{ret}}_{AB}(E), & \mathrm{Im}\,E>0\\ G^{\mathrm{adv}}_{AB}(E), & \mathrm{Im}\,E<0\end{cases}
$$

**In this case the singularities lie on the real axis.**

$\Rightarrow$ **Q: how to express $S_{AB}$ in terms of GFs?** Using

$$
\frac{1}{x-x_0\pm i0^+}=\mathcal P\frac{1}{x-x_0}\mp i\pi\delta(x-x_0),
$$

we get

> **[Spectral density from the GF]**
> 
> $$S_{AB}(E)=\frac{i}{2\pi}\big[G_{AB}(E+i0^+)-G_{AB}(E-i0^+)\big],\qquad G_{AB}(E)\equiv\int_{-\infty}^{+\infty}\frac{S_{AB}(E')}{E-E'}\,dE' .$$
>

**What about the Spectral Repre. of $G^{c}_{AB}$?**

$$
G^{c}_{AB}(E)=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\cdot\bigg[\frac{e^{\beta(E_n-E_m)}}{E-(E_n-E_m)+i0^+}-\frac{\varepsilon}{E-(E_n-E_m)-i0^+}\bigg].
$$

$G^{c}_{AB}(E)$ has poles in both the upper and lower half of the complex $E$ plane. **ret/adv $\to$ easier to handle in calculations; causal $\to$ suited to the Diagram Technique.**

## 10　Spectral Theorem

- Previous section: $G_{AB}$ or $S_{AB}$ give rich **information about the excited states of the system (poles)**;

- This section: $G_{AB}$ can give all the macroscopic thermodynamic information.

Start from the correlation function and consider its relation to the Spectral Density. From

$$
{\Xi\langle B(t')A(t)\rangle=\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}e^{-\frac{i}{\hbar}(E_n-E_m)(t-t')}},
$$

$$
{S^{(\varepsilon)}_{AB}(E)=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\big(e^{\beta E}-\varepsilon\big)\delta\big(E-(E_n-E_m)\big)},
$$

> **[Spectral Theorem]**
> 
> $$\langle B(t')A(t)\rangle=\frac1\hbar\int_{-\infty}^{+\infty}dE\,\frac{S^{(-)}_{AB}(E)}{e^{\beta E}+1}\exp\Big(-\frac{i}{\hbar}E(t-t')\Big)$$
>
> $S^{(-)}_{AB}$ is the anticommutator spectral density. (At $t=t'$ this becomes the expectation value $\langle BA\rangle_t$.)
>

The commutator spectral density, however, is different:

$$
\langle B(t')A(t)\rangle=\frac1\hbar\int_{-\infty}^{+\infty}dE\,\frac{S^{(\varepsilon)}_{AB}(E)}{e^{\beta E}-\varepsilon}e^{-\frac{i}{\hbar}E(t-t')}+\frac12(1+\varepsilon)D,\qquad {D:\ \text{constant}}.
$$

Take $\tilde A=A-\langle A\rangle$, $\tilde B=B-\langle B\rangle$; then

$$
S^{(+)}_{AB}(t-t')=S^{(+)}_{\tilde A\tilde B}(t-t'),\qquad \langle\tilde B(t')\tilde A(t)\rangle=\langle B(t')A(t)\rangle-\langle B\rangle\langle A\rangle .
$$

- But after removing the Average, the correlation function differs by a constant;

- whereas $\displaystyle\frac1\hbar\int_{-\infty}^{+\infty}dE\,\frac{S^{(\varepsilon)}_{AB}(E)}{e^{\beta E}-\varepsilon}e^{-\frac{i}{\hbar}E(t-t')}$ **does not change when the Average is removed**.

$\Rightarrow$ This is what makes it necessary to introduce the constant $D$.

## References

1. Wolfgang Nolting. *Fundamentals of Many-body Physics: Principles and Methods*. Berlin: Springer, 2009. Ch. 3 (Green's functions).
