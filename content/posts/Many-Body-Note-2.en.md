---
title: "😳Quantum Many-Body Note (2) | Solving Many-Body Systems with Green's Functions"
date: 2022-03-10T22:36:51+08:00
draft: false
math: true
tags: ["Many-Body Physics", "Green's Function", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Continuing from the previous note, we now use Green's functions to tackle some concrete examples.

<!--more-->

[Quantum Many-Body Note (1) | Linear Response and Green's Functions]({{< relref "/posts/Many-Body-Note-1.md" >}})

A suitably chosen Green's function contains all the information about the system's equilibrium and excited states. These notes introduce several non-interacting or few-body systems and solve their Green's functions exactly in order to compute various properties of the system.

Concretely: through the EOM (Equation of Motion) of the Green's function, plus the Spectral Theorem to determine the various expectation values, we finally pin down the system's Green's function, whose analytic properties can then be used to analyze the excitations.

Now, on to the notes～

**Handwritten original (PDF):** [manybody_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_02/manybody_02_handwritten.pdf)

**LaTeX typeset version (PDF):** [manybody_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_02/manybody_02_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/479000294>

---

## 1　The Constant $D$ Comes from the Diagonal Terms of the Spectral Density

Decompose $S^{(\varepsilon)}_{AB}(E)$ into diagonal & off-diagonal parts:

$$
S^{(\varepsilon)}_{AB}(E)=\underbrace{\widehat S^{(\varepsilon)}_{AB}(E)}_{\text{off-diagonal}}
+\underbrace{\hbar(1-\varepsilon)D\,\delta(E)}_{\text{diagonal}},
$$

$\delta(E)$ comes from the terms in $\delta\big(E-(E_n-E_m)\big)$ with $E_n=E_m$.

$$
\widehat S^{(\varepsilon)}_{AB}(E)=\frac{\hbar}{\Xi}\sum_{n,m}^{E_n\neq E_m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle\,e^{-\beta E_n}
\big(e^{\beta E}-\varepsilon\big)\,\delta\big[E-(E_n-E_m)\big],
$$

**Notice that for $\varepsilon=+1$, $E=0$ corresponds to $e^{\beta E}-\varepsilon=0$**, so the ($E_n\neq E_m$) condition becomes redundant! Hence $S^{(+)}_{AB}(E)$ has no $\delta(E)$ component.

$$
D=\frac1\Xi\sum_{n,m}^{E_n=E_m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle\,e^{-\beta E_n}.
$$

The correlation function has 2 parts, $E_n=E_m$ and $E_n\neq E_m$:

$$
\langle B(t')A(t)\rangle=\frac1\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle\,e^{-\beta E_n}\,e^{-\frac i\hbar(E_n-E_m)(t-t')}.
$$

Hence the ($\varepsilon=+1$) commutator spectral density cannot fully reconstruct $\langle B(t')A(t)\rangle$, because $D$ does not show up in $S^{(+)}_{AB}$.

$$
\begin{aligned}
\langle B(t')A(t)\rangle&=D+\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,\frac{\widehat S^{(\varepsilon)}_{AB}(E)}{e^{\beta E}-\varepsilon}\exp\Big(-\frac i\hbar E(t-t')\Big),\\
\langle A(t)B(t')\rangle&=D+\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,\frac{\widehat S^{(\varepsilon)}_{AB}(E)\,e^{\beta E}}{e^{\beta E}-\varepsilon}\exp\Big(-\frac i\hbar E(t-t')\Big).
\end{aligned}
$$

**GF.**

$$
G^{(\varepsilon)}_{AB}(E)=\int_{-\infty}^{+\infty}\!dE'\,\frac{S^{(\varepsilon)}_{AB}(E')}{E-E'},
$$

$$
\begin{aligned}
G^{(-)}_{AB}(E)&=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle\,e^{-\beta E_n}\,\frac{e^{\beta(E_n-E_m)}+1}{E-(E_n-E_m)},\\
G^{(+)}_{AB}(E)&=\frac\hbar\Xi\sum_{n,m}^{E_n\neq E_m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle\,e^{-\beta E_n}\,\frac{e^{\beta(E_n-E_m)}-1}{E-(E_n-E_m)}.
\end{aligned}
$$

In $G^{(+)}$, the restriction $E_n\neq E_m$ comes from the numerator $e^{\beta(E_n-E_m)}-1$: it vanishes for $E_n=E_m$.

From this one can derive

> **[$E\to0$ limit]**
> 
> $$\lim_{E\to0}E\,G^{(\varepsilon)}_{AB}(E)=(1-\varepsilon)\hbar D$$
>
> This gives a way to compute $D$.
>

Some properties:

- $G^{(+)}_{AB}(E)$ does not diverge at the origin;

- $G^{(-)}_{AB}(E)$ has a first-order pole at $E=0$ with residue $2\hbar D$ ($D\neq0$).

## 2　Exact Expressions for $G_{AB}$ & $S_{AB}$

## 2.1　High-Energy Behavior of $G_{AB}$?

We have the following relation:

$$
\begin{aligned}
\langle\!\langle A(t);B(t')\rangle\!\rangle^{\mathrm{ret}}&=-i\theta(t-t')\langle [A(t),B(t')]_{-\varepsilon}\rangle\\
&=+i\varepsilon\,\theta(t-t')\langle [B(t'),A(t)]_{-\varepsilon}\rangle\\
&=\varepsilon\,\langle\!\langle B(t');A(t)\rangle\!\rangle^{\mathrm{adv}}.
\end{aligned}
$$

Fourier transforming the double-time GF, in the spectral repre. we get

$$
G^{\mathrm{ret}}_{AB}(E)=\varepsilon\,G^{\mathrm{adv}}_{BA}(-E).
$$

**Since $G^{\mathrm{ret}/\mathrm{adv}}_{AB}(E)$ is only defined on half of the $E$-complex plane, this relation holds only for $E\in\mathbb R$.**

But we know the 2 GFs can be analytically continued into a single $G_{AB}$, so

$$
G_{AB}(E)=\varepsilon\,G_{BA}(-E),
$$

**which holds at every point of the $E$-complex plane.**

![Figure 1](/posts/many-body-note-2/fig_1.png)

There is also the following relation:

$$
\big(G^{\mathrm{ret},\mathrm{adv}}_{AB}(t,t')\big)^*=\varepsilon\,G^{\mathrm{ret},\mathrm{adv}}_{A^\dagger B^\dagger}(t,t'),
$$

and when $\hat A,\hat B$ are Hermitian, $A=A^\dagger$, $B=B^\dagger$.

Using the spectral repre. of the EOM of GF:

$$
E\langle\!\langle A;B\rangle\!\rangle^\alpha_E=\hbar\langle [A,B]_{-\varepsilon}\rangle+\langle\!\langle [A,\mathcal H]_-;B\rangle\!\rangle^\alpha_E
\ \Longrightarrow\
E\langle\!\langle A;B\rangle\!\rangle^\alpha_E-\hbar\langle [A,B]_{-\varepsilon}\rangle=\langle\!\langle [A,\mathcal H]_-;B\rangle\!\rangle^\alpha_E .
$$

Integrating:

$$
\int_{-\infty}^{+\infty}\!dE\,\Big\{E\langle\!\langle A;B\rangle\!\rangle^{\mathrm{ret}}_E-\hbar\langle [A,B]_{-\varepsilon}\rangle\Big\}
=\int_{-\infty}^{+\infty}\!dE\,\langle\!\langle [A,\mathcal H]_-;B\rangle\!\rangle^{\mathrm{ret}}_E \quad\text{(expanding)}.
$$

$$
\begin{aligned}
\text{RHS}&=\int_{-\infty}^{+\infty}\!dE\,(-i)\int_0^\infty\!dt\,\langle [[A,\mathcal H]_-(t),B(0)]_{-\varepsilon}\rangle\,e^{\frac i\hbar Et}\\
&=\hbar\int_0^\infty\!dt\,\langle [\dot A(t),B(0)]_{-\varepsilon}\rangle\int_{-\infty}^{+\infty}\!dE\,e^{\frac i\hbar Et}\\
&=2\pi\hbar^2\int_0^\infty\!dt\,\langle [\dot A(t),B(0)]_{-\varepsilon}\rangle\,\delta(t).
\end{aligned}
$$

Using $\int_0^\infty dx\,f(x)\delta(x)=\tfrac12f(0)$, we get

$$
\int_{-\infty}^{+\infty}\!dE\,\Big\{E\,G^{\mathrm{ret}}_{AB}(E)-\hbar\langle [A,B]_{-\varepsilon}\rangle\Big\}=\pi\hbar^2\langle [\dot A(0),B(0)]_{-\varepsilon}\rangle.
$$

Similarly,

$$
\begin{aligned}
\int_{-\infty}^{+\infty}\!dE\,\Big\{E\,G^{\mathrm{adv}}_{AB}(E)-\hbar\langle [A,B]_{-\varepsilon}\rangle\Big\}&=-\pi\hbar^2\langle [\dot A(0),B(0)]_{-\varepsilon}\rangle,\qquad(3.174)\\
\int_{-\infty}^{+\infty}\!dE\,\Big\{E\,G^{c}_{AB}(E)-\hbar\langle [A,B]_{-\varepsilon}\rangle\Big\}&=\pi\hbar^2\big\{\langle \dot A(0)B(0)\rangle+\varepsilon\langle B(0)\dot A(0)\rangle\big\}.\qquad(3.175)
\end{aligned}
$$

**Why this matters:** the RHS is the expectation value of products of observables, which is finite, so the LHS must converge!

$$
\lim_{E\to\infty}G^\alpha_{AB}(E)\approx\frac\hbar E\langle [A,B]_{-\varepsilon}\rangle,
$$

i.e. at high energies the GF falls off like $\sim\frac1E$.

> **[Summary]**
>
> At high energies ($E\to\infty$), $G^\alpha_{AB}(E)\sim\dfrac1E$.

This can be seen concretely in the forms of the magnetic susceptibility $\chi_{ij}^{\alpha\beta}(E)$, the conductivity $\sigma^{\alpha\beta}(E)$ and the dielectric function $\epsilon(\vec q,E)$.

## 2.2　What about $S_{AB}$? Some Useful Sum Rules

From the definition of $S_{AB}$,

$$
S_{AB}(t,t')=\frac1{2\pi}\langle [A(t),B(t')]_{-\varepsilon}\rangle,
$$

$$
\begin{aligned}
(i\hbar\partial_t)^n\big(2\pi S_{AB}(t,t')\big)&=(i\hbar\partial_t)^n\langle [A(t),B(t')]_{-\varepsilon}\rangle\\
&=\Big(i\hbar\frac{\partial}{\partial t}\Big)^n\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,S_{AB}(E)\,e^{-\frac i\hbar E(t-t')}\\
&=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,S_{AB}(E)\,E^n\,e^{-\frac i\hbar E(t-t')}.
\end{aligned}
$$

The FT form turns differentiation into an algebraic operation. Setting $t=t'$ gives the **spectral moments**:

> **[Spectral moment]**
> 
> $$M^{(n)}_{AB}=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,S_{AB}(E)\,E^n .$$
>
> Using the Heisenberg equation,
> 
> $$M^{(n)}_{AB}=\Big\langle\Big[\underbrace{[\cdots[A,\mathcal H]_-,\mathcal H]_-\cdots,\mathcal H]_-}_{n-p},\ \underbrace{[\mathcal H,\cdots[\mathcal H,B]_-\cdots]_-}_{p}\Big]_{-\varepsilon}\Big\rangle .$$
>

**This expression does not involve $S_{AB}(E)$, so it can be used to determine $S_{AB}(E)$.**

## 2.3　Exact Calculation of the GF

We use $G_{AB}(E)\xrightarrow{E\to\infty}\frac1E$ and the spectral moments $M^{(n)}_{AB}$.

A high-energy expansion gives an explicit expression for the GF (since $G_{AB}(E)\to\frac1E$, **the expansion makes most sense for $E\to\infty$**):

$$
\begin{aligned}
G_{AB}(E)&=\int_{-\infty}^{+\infty}\!dE'\,\frac{S_{AB}(E')}{E-E'}=\frac1E\int_{-\infty}^{+\infty}\!dE'\,\frac{S_{AB}(E')}{1-E'/E}\quad\text{({expanding})}\\
&=\frac1E\sum_{n=0}^\infty\int_{-\infty}^{+\infty}\!dE'\,S_{AB}(E')\Big(\frac{E'}{E}\Big)^n\\
&=\hbar\sum_{n=0}^\infty\frac{M^{(n)}_{AB}}{E^{n+1}} \qquad\text{(relation between $G_{AB}$ and $M_{AB}$)}.
\end{aligned}
$$

To zeroth order for $E\to\infty$, $G_{AB}(E)\approx\frac\hbar E M^{(0)}_{AB}=\frac\hbar E\langle [A,B]_{-\varepsilon}\rangle$, i.e.

$$
\lim_{E\to\infty}G^\alpha_{AB}(E)\approx\frac\hbar E\langle [A,B]_{-\varepsilon}\rangle,
$$

**consistent with the limit derived earlier.**

## 3　Kramers–Kronig Relations

![Figure 2](/posts/many-body-note-2/fig_2.png)

**This shows that the real & imaginary parts of the GF are related!**

Consider

$$
I_c(E)=\oint d\bar E\,\frac{G^{\mathrm{ret}}_{AB}(\bar E)}{E-\bar E-i0^+}.
$$

The integrand has a pole at $\bar E=E-i0^+$ (lower half-plane). **Since $G^{\mathrm{ret}}_{AB}(\bar E)$ is analytic in the upper half of the $\bar E$ plane $\Rightarrow I_c(E)=0$** ($E\in\mathbb R$).

![Figure 3](/posts/many-body-note-2/fig_3.png)

Letting the contour radius $R\to\infty$, we have

$$
\begin{aligned}
0&=\int_{-\infty}^{+\infty}\!d\bar E\,\frac{G^{\mathrm{ret}}_{AB}(\bar E)}{E-\bar E-i0^+}
=\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{G^{\mathrm{ret}}_{AB}(\bar E)}{E-\bar E}+i\pi\,G^{\mathrm{ret}}_{AB}(E).
\end{aligned}
$$

Hence

$$
G^{\mathrm{ret}}_{AB}(E)=\frac{i}{\pi}\,\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{G^{\mathrm{ret}}_{AB}(\bar E)}{E-\bar E},\qquad
\text{and similarly}\quad
G^{\mathrm{adv}}_{AB}(E)=-\frac{i}{\pi}\,\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{G^{\mathrm{adv}}_{AB}(\bar E)}{E-\bar E}.
$$

**This links the real & imaginary parts; taking Im or Re of both sides gives**

> **[Kramers–Kronig relations]**
> 
> $$\mathrm{Re}\,G^{\mathrm{ret}/\mathrm{adv}}_{AB}(E)=\mp\frac1\pi\,\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{\mathrm{Im}\,G^{\mathrm{ret}/\mathrm{adv}}_{AB}(\bar E)}{E-\bar E},$$
> 
> $$\mathrm{Im}\,G^{\mathrm{ret}/\mathrm{adv}}_{AB}(E)=\pm\frac1\pi\,\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{\mathrm{Re}\,G^{\mathrm{ret}/\mathrm{adv}}_{AB}(\bar E)}{E-\bar E}.$$
>

If we take $S_{AB}(E)\in\mathbb R$, then

$$
\mathrm{Re}\,G^{\mathrm{ret}}_{AB}(E)=\mathrm{Re}\,G^{\mathrm{adv}}_{AB}(E)=\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{S_{AB}(\bar E)}{E-\bar E},\qquad
\mathrm{Im}\,G^{\mathrm{ret}}_{AB}(E)=-\mathrm{Im}\,G^{\mathrm{adv}}_{AB}(E)=-\pi S_{AB}(E).
$$

There is also a connection with the causal GF:

$$
\mathrm{Im}\,G^{c}_{AB}(E)=-\pi S_{AB}(E)\,\frac{e^{\beta E}+\varepsilon}{e^{\beta E}-\varepsilon},\qquad
\mathrm{Re}\,G^{c}_{AB}(E)=\mathrm{Re}\,G^{\mathrm{ret},\mathrm{adv}}_{AB}(E).
$$

**This gives a way to convert between the different GFs, each of which has its own advantages:** $G^{\mathrm{ret}/\mathrm{adv}}_{AB}\to$ EoM method; $G^{c}_{AB}\to$ diagram technique.

## 4　First Application

We apply the abstract GF theory to some simple models and compare with traditional methods.

## 4.1　Non-interacting Bloch electrons

Bloch electrons:

$$
\mathcal H_0=H_0-\mu\hat N,\qquad H_0=\sum_{\vec k\sigma}\varepsilon(\vec k)\,a^\dagger_{\vec k\sigma}a_{\vec k\sigma},\qquad
\hat N=\sum_{\vec k\sigma}a^\dagger_{\vec k\sigma}a_{\vec k\sigma}.
$$

The important GF (one-electron GF):

$$
G^\alpha_{\vec k\sigma}(E)=\langle\!\langle a_{\vec k\sigma};a^\dagger_{\vec k\sigma}\rangle\!\rangle^\alpha_E,\qquad \alpha=\mathrm{ret}/\mathrm{adv}/c,\qquad {\varepsilon=-\ \text{for fermions}}.
$$

**EOM of GF:**

$$
E\,G^\alpha_{\vec k\sigma}(E)=\hbar\langle [a_{\vec k\sigma},a^\dagger_{\vec k\sigma}]_+\rangle+\langle\!\langle [a_{\vec k\sigma},\mathcal H_0]_-;a^\dagger_{\vec k\sigma}\rangle\!\rangle^\alpha .
$$

Using the fermionic anticommutation relation $[a_{\vec k\sigma},a^\dagger_{\vec k'\sigma'}]_+=\delta_{\vec k\vec k'}\delta_{\sigma\sigma'}$,

$$
[a_{\vec k\sigma},\mathcal H_0]_-=\sum_{\vec k'\sigma'}\big(\varepsilon(\vec k')-\mu\big)[a_{\vec k\sigma},a^\dagger_{\vec k'\sigma'}a_{\vec k'\sigma'}]_-=\big(\varepsilon(\vec k)-\mu\big)a_{\vec k\sigma},
$$

so

$$
E\,G^\alpha_{\vec k\sigma}(E)=\hbar+\big(\varepsilon(\vec k)-\mu\big)G^\alpha_{\vec k\sigma}(E)\qquad\text{(move to one side)}.
$$

Taking the boundary conditions into account as well, we get

> **[GF of free Bloch electrons]**
> 
> $$G^{\mathrm{ret},\mathrm{adv}}_{\vec k\sigma}(E)=\frac{\hbar}{E-(\varepsilon(\vec k)-\mu)\pm i0^+},\qquad G_{\vec k\sigma}(E)=\frac{\hbar}{E-(\varepsilon(\vec k)-\mu)}\ \ \text{(combined GF)},$$
> 
> $$S_{\vec k\sigma}(E)=\hbar\,\delta\big(E-(\varepsilon(\vec k)-\mu)\big)\quad\text{(one-}e^-\text{ spectral density)}.$$
>

**$\pm i0^+$: switching to $(t-t')$ as the variable, one sees that this agrees with the boundary conditions.**

**We can write down the corresponding time-dependent GF and check the boundary conditions:**

$$
\begin{aligned}
G^{\mathrm{ret}}_{\vec k\sigma}(t-t')&=\frac1{2\pi\hbar}\int_{-\infty}^{+\infty}\!dE\,e^{-\frac i\hbar E(t-t')}\,G^{\mathrm{ret}}_{\vec k\sigma}(E)
=\frac1{2\pi\hbar}\int_{-\infty}^{+\infty}\!dE\,e^{-\frac i\hbar E(t-t')}\,\frac{\hbar}{E-(\varepsilon(\vec k)-\mu)+i0^+}.
\end{aligned}
$$

Substituting $\bar E=E-(\varepsilon(\vec k)-\mu)$:

$$
\begin{aligned}
G^{\mathrm{ret}}_{\vec k\sigma}(t-t')&=e^{-\frac i\hbar(\varepsilon(\vec k)-\mu)(t-t')}\cdot\frac1{2\pi}\int_{-\infty}^{+\infty}\!d\bar E\,\frac{e^{-\frac i\hbar\bar E(t-t')}}{\bar E+i0^+}
=-i\theta(t-t')\,e^{-\frac i\hbar(\varepsilon(\vec k)-\mu)(t-t')}.
\end{aligned}
$$

Likewise,

$$
G^{\mathrm{adv}}_{\vec k\sigma}(t-t')=i\theta(t'-t)\,e^{-\frac i\hbar(\varepsilon(\vec k)-\mu)(t-t')}.
$$

So the time-dependent GF oscillates in time $(t-t')$, with a frequency given by the corresponding excitation energy (which is real, hence no damping). **For an interacting system there may be a damping factor $\Rightarrow$ finite-lifetime QP.**

## 4.2　Causal GF

The boundary conditions of the causal GF are

$$
G^c_{AB}(t,t')=\begin{cases}-i\langle A(t-t')B(0)\rangle, & t>t',\\ -i\varepsilon\langle B(0)A(t-t')\rangle, & t< t'.\end{cases}
$$

Here $A=a_{\vec k\sigma}$, $B=a^\dagger_{\vec k\sigma}$, and the boundary conditions read

$$
G^c_{\vec k\sigma}(t-t'=0^+)=-i\big(1-\langle n_{\vec k\sigma}\rangle\big),\qquad G^c_{\vec k\sigma}(t-t'=-0^+)=i\langle n_{\vec k\sigma}\rangle.
$$

Then, from the EOM of GF in the spectral repre.,

$$
E\,G^\alpha_{\vec k\sigma}(E)=\hbar+\big(\varepsilon(\vec k)-\mu\big)G^\alpha_{\vec k\sigma}(E)\ \Longrightarrow\ c_1+c_2=\hbar,
$$

**the corresponding solution can be written as**

$$
G^c_{\vec k\sigma}(E)=\frac{c_1}{E-(\varepsilon(\vec k)-\mu)+i0^+}+\frac{c_2}{E-(\varepsilon(\vec k)-\mu)-i0^+},
$$

**FT:**

$$
G^c_{\vec k\sigma}(t-t')=\Big[-i\theta(t-t')\frac{c_1}{\hbar}+i\theta(t'-t)\frac{c_2}{\hbar}\Big]e^{-\frac i\hbar(\varepsilon(\vec k)-\mu)(t-t')}.
$$

The boundary conditions give $c_1=\hbar\big(1-\langle n_{\vec k\sigma}\rangle\big)$, $c_2=\hbar\langle n_{\vec k\sigma}\rangle$:

$$
G^c_{\vec k\sigma}(E)=\frac{\hbar\big(1-\langle n_{\vec k\sigma}\rangle\big)}{E-(\varepsilon(\vec k)-\mu)+i0^+}+\frac{\hbar\langle n_{\vec k\sigma}\rangle}{E-(\varepsilon(\vec k)-\mu)-i0^+}.
$$

**This is more complicated than the retarded / advanced case, and $\langle n_{\vec k\sigma}\rangle$ is still undetermined, so the EOM method is more convenient for the ret./adv. GFs.**

Time-dependent spectral density:

$$
S_{\vec k\sigma}(t-t')=\frac1{2\pi}\exp\Big[-\frac i\hbar\big(\varepsilon(\vec k)-\mu\big)(t-t')\Big].
$$

$\langle n_{\vec k\sigma}\rangle=\langle a^\dagger_{\vec k\sigma}a_{\vec k\sigma}\rangle=\langle B(t')A(t)\rangle\big|_{t'=t}$ can be obtained from the **spectral theorem**:

$$
\langle B(t')A(t)\rangle=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,\frac{S^{(\varepsilon)}_{AB}(E)}{e^{\beta E}-\varepsilon}\exp\Big(-\frac i\hbar E(t-t')\Big)+\frac12(1+\varepsilon)D,
$$

Setting $t'=t$ ($S^{(-)}_{AB}(E)=\hbar\,\delta\big(E-(\varepsilon(\vec k)-\mu)\big)$):

$$
\langle n_{\vec k\sigma}\rangle=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,\frac{S^{(-)}_{AB}(E)}{e^{\beta E}+1}=\frac{1}{e^{\beta(\varepsilon(\vec k)-\mu)}+1},
$$

i.e. the Fermi distribution.

Total number of electrons:

$$
N_e=\sum_{\vec k\sigma}\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,S_{\vec k\sigma}(E)\frac{1}{e^{\beta E}+1}=\sum_{\vec k\sigma}\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,f_-(E)\,S_{\vec k\sigma}(E-\mu).
$$

**Density of states:** $\rho_\sigma(E)=\dfrac1{N\hbar}\displaystyle\sum_{\vec k}S_{\vec k\sigma}(E-\mu)$. For Bloch electrons: $\rho_\sigma(E)=\dfrac1N\displaystyle\sum_{\vec k}\delta\big(E-\varepsilon(\vec k)\big)$; for the free electron gas with $\varepsilon(\vec k)=\frac{\hbar^2k^2}{2m}$, $\rho_\sigma(E)\propto\sqrt E$.

For Bloch electrons we directly used $\vec k,\sigma$ as labels and obtained the $\vec k$-dependent GF $G^\alpha_{\vec k\sigma}(E)$. One can also consider the Wannier representation

$$
G^\alpha_{ij\sigma}(E)=\langle\!\langle a_{i\sigma};a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E ,
$$

whose EOM is more complicated than in the $\vec k$-repre.:

$$
E\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m\big(T_{im}-\mu\delta_{im}\big)G^\alpha_{mj\sigma}(E).
$$

It can also be solved with the help of an FT:

$$
G^{\mathrm{ret}/\mathrm{adv}}_{ij\sigma}(E)=\frac1N\sum_{\vec k}\frac{\hbar\,e^{i\vec k\cdot(\vec R_i-\vec R_j)}}{E-(\varepsilon(\vec k)-\mu)\pm i0^+}.
$$

## 4.3　Second Example: Spin Waves

**$\Rightarrow$ non-interacting bosons**:

$$
H_{\mathrm{SW}}=E_0+\sum_{\vec q}\hbar\omega(\vec q)\,a^\dagger_{\vec q}a_{\vec q}.
$$

The relevant GF is the one-magnon GF:

$$
G^\alpha_{\vec q}(t,t')=\langle\!\langle a_{\vec q}(t);a^\dagger_{\vec q}(t')\rangle\!\rangle^\alpha,\qquad {\varepsilon=+\ \text{for boson}}.
$$

The magnon number is not conserved $\Rightarrow\mu=0$, $\mathcal H=H$. Similarly, the EOM needs $[a_{\vec q},H_{\mathrm{SW}}]_-=\hbar\omega(\vec q)a_{\vec q}$:

$$
\Rightarrow\ E\,G^\alpha_{\vec q}(E)=\hbar+\hbar\omega(\vec q)\,G^\alpha_{\vec q}(E)
\ \Rightarrow\ G^{\mathrm{ret}/\mathrm{adv}}_{\vec q}(E)=\frac{\hbar}{E-\hbar\omega(\vec q)\pm i0^+}.
$$

Spectral density: $S_{\vec q}(E)=\hbar\,\delta\big(E-\hbar\omega(\vec q)\big)$. Similarly, the time-dependent GF also oscillates: $G^{\mathrm{ret}}_{\vec q}(t-t')=-i\theta(t-t')\,e^{-i\omega(\vec q)(t-t')}$.

Using the spectral theorem in the same way, the magnon occupation density is

$$
m_{\vec q}=\langle a^\dagger_{\vec q}a_{\vec q}\rangle=\frac{1}{e^{\beta\hbar\omega(\vec q)}-1}+D_{\vec q}.
$$

**In the boson case we still have to fix the constant $D_{\vec q}$**, using $\lim_{E\to0}E\,G^{(\varepsilon)}_{AB}(E)=(1-\varepsilon)\hbar D$. From $G_{AB}(E)=\int_{-\infty}^{+\infty}dE'\,\frac{S_{AB}(E')}{E-E'}$, **we need**

$$
G^{(-)}_{a_{\vec q}a^\dagger_{\vec q}}(E)=\int_{-\infty}^{+\infty}\!dE'\,\frac{S^{(-)}_{a_{\vec q}a^\dagger_{\vec q}}(E')}{E-E'}
=\frac{\hbar\langle [a_{\vec q},a^\dagger_{\vec q}]_+\rangle}{E-\hbar\omega(\vec q)}=\frac{\hbar(1+2m_{\vec q})}{E-\hbar\omega(\vec q)},
$$

$$
\Rightarrow\ 2\hbar D_{\vec q}=\lim_{E\to0}E\,G^{(-)}_{\vec q}(E)=0,
$$

hence

> **[Magnon occupation number]**
> 
> $$m_{\vec q}=\frac{1}{e^{\beta\hbar\omega(\vec q)}-1}.$$
>

## 4.4　Third Example: 2-Spin System

**(a system with interactions that can still be solved exactly)**

Simplified Heisenberg model:

$$
H=\underbrace{-J\big(S_1^+S_2^-+S_1^-S_2^++2S_1^zS_2^z\big)}_{\text{exchange interaction}}
\ \underbrace{-\,b\big(S_1^z+S_2^z\big)}_{\text{homogeneous ext.\ }B\text{ field}},\qquad b=\frac1\hbar g_J\mu_BB_0 .
$$

For spin-$\tfrac12$ we can simplify:

$$
\begin{cases}
S_i^\mp S_i^\pm=\dfrac{\hbar^2}{2}\mp\hbar S_i^z,\\[4pt]
S_i^\pm S_i^z=-S_i^zS_i^\pm=\mp\dfrac\hbar2S_i^\pm,\\[4pt]
(S_i^\pm)^2=0,\qquad (S_i^z)^2=\dfrac{\hbar^2}{4}.
\end{cases}
$$

We also need to compute some commutators beforehand:

$$
\begin{aligned}
[S_1^-,H]_-&=-J[S_1^-,S_1^+]_-S_2^--2J[S_1^-,S_1^z]_-S_2^z-b[S_1^-,S_1^z]_-\\
&=2\hbar J\big(S_1^zS_2^--S_1^-S_2^z\big)-\hbar bS_1^-,\\
[S_2^-,H]_-&=2\hbar J\big(S_1^-S_2^z-S_1^zS_2^-\big)-\hbar bS_2^-,\\
[S_1^z,H]_-&=-J\big([S_1^z,S_1^+]_-S_2^-+[S_1^z,S_1^-]_-S_2^+\big)\\
&=-\hbar J\big(S_1^+S_2^--S_1^-S_2^+\big)=-[S_2^z,H]_-,\\
[S_1^zS_2^-,H]_-&=[S_1^z,H]_-S_2^-+S_1^z[S_2^-,H]_-\\
&=-\hbar J\big(S_1^+S_2^-S_2^--S_1^-S_2^+S_2^-\big)+2\hbar J\big(S_1^zS_1^-S_2^z-(S_1^z)^2S_2^-\big)-\hbar bS_1^zS_2^-\\
&=\hbar J\Big[S_1^-\Big(\frac{\hbar^2}{2}+\hbar S_2^z\Big)\Big]+2\hbar J\Big(-S_1^-S_2^z\frac\hbar2\Big)-2\hbar J\frac{\hbar^2}{4}S_2^--\hbar bS_1^zS_2^-\\
&=\frac12\hbar^3J\big(S_1^--S_2^-\big)-\hbar bS_1^zS_2^-.
\end{aligned}
$$

(In the second line: $(S_2^-)^2=0$; $S_2^+S_2^-=\frac{\hbar^2}2+\hbar S_2^z$; $S_1^zS_1^-=-\frac\hbar2S_1^-$; $(S_1^z)^2=\frac{\hbar^2}4$.)

Swapping the indices $1\leftrightarrow2$:

$$
[S_2^zS_1^-,H]_-=\frac12\hbar^3J\big(S_2^--S_1^-\big)-\hbar bS_2^zS_1^-.
$$

Goal: compute the magnetism, e.g. $\langle S_1^z\rangle=\langle S_2^z\rangle\equiv\langle S^z\rangle$. The corresponding GF is

$$
G^{(+)}_{11}(t,t')=\langle\!\langle S_1^-(t);S_1^+(t')\rangle\!\rangle^{(+)}.
$$

**Its EOM contains higher-order GFs, but we can construct a closed system of eqns.** We also need

$$
\begin{aligned}
G^{(+)}_{21}(t,t')&=\langle\!\langle S_2^-(t);S_1^+(t')\rangle\!\rangle^{(+)},\\
\Gamma^{(+)}_{12}(t,t')&=\langle\!\langle (S_1^zS_2^-)(t);S_1^+(t')\rangle\!\rangle^{(+)},\\
\Gamma^{(+)}_{21}(t,t')&=\langle\!\langle (S_2^zS_1^-)(t);S_1^+(t')\rangle\!\rangle^{(+)}.
\end{aligned}
$$

The EOMs of these GFs $\Rightarrow$ need the commutators computed above. We also need the inhomogeneities:

$$
\langle [S_1^-,S_1^+]_-\rangle=-2\hbar\langle S^z\rangle,\quad
\langle [S_2^-,S_1^+]_-\rangle=0,
$$

$$
\langle [S_1^zS_2^-,S_1^+]_-\rangle=\hbar\langle S_1^+S_2^-\rangle,\quad
\langle [S_2^zS_1^-,S_1^+]_-\rangle=-2\hbar\langle S_2^zS_1^z\rangle.
$$

Define the abbreviations

$$
\rho_{12}=\langle S_1^+S_2^-\rangle+2\langle S_1^zS_2^z\rangle,\qquad R^{(+)}(E)=\Gamma^{(+)}_{12}(E)-\Gamma^{(+)}_{21}(E).
$$

Now derive the EOMs: $E\langle\!\langle A;B\rangle\!\rangle^\alpha_E=\hbar\langle [A,B]_{-\varepsilon}\rangle+\langle\!\langle [A,\mathcal H]_-;B\rangle\!\rangle^\alpha_E$. For $G^{(+)}_{11}(t,t')=\langle\!\langle S_1^-(t);S_1^+(t')\rangle\!\rangle^{(+)}$:

$$
E\,G^{(+)}_{11}(E)=\hbar\langle [S_1^-,S_1^+]_{-\varepsilon}\rangle+\langle\!\langle [S_1^-,H]_-;S_1^+\rangle\!\rangle^\alpha_E,\qquad
[S_1^-,H]_-=2\hbar J\big(S_1^zS_2^--S_1^-S_2^z\big)-\hbar bS_1^-,
$$

$$
\begin{aligned}
(E+\hbar b)\,G^{(+)}_{11}(E)&=-2\hbar^2\langle S^z\rangle+2\hbar J\,R^{(+)}(E), \qquad(1)\\
\text{and similarly the EOMs:}\\
(E+\hbar b)\,G^{(+)}_{21}(E)&=-2\hbar J\,R^{(+)}(E), \qquad(2)\\
(E+\hbar b)\,R^{(+)}(E)&=\hbar^2\rho_{12}+\hbar^3J\big(G^{(+)}_{11}(E)-G^{(+)}_{21}(E)\big). \qquad(3)
\end{aligned}
$$

**Solving:**

$$
\begin{aligned}
(1)+(2):&\quad (E+\hbar b)\big(G^{(+)}_{11}(E)+G^{(+)}_{21}(E)\big)=-2\hbar^2\langle S^z\rangle,\\
\big((1)-(2)\big)\text{ into }(3):&\quad G^{(+)}_{11}(E)-G^{(+)}_{21}(E)=\frac{-2\hbar^2\langle S^z\rangle+4\hbar J R^{(+)}(E)}{E+\hbar b}\\
\Rightarrow&\quad \Big(E+\hbar b-\frac{4\hbar^4J^2}{E+\hbar b}\Big)\big(G^{(+)}_{11}(E)-G^{(+)}_{21}(E)\big)=-2\hbar^2\langle S^z\rangle+4\hbar J\frac{\hbar^2\rho_{12}}{E+\hbar b}.
\end{aligned}
$$

Before solving explicitly, **notice that there are poles at $E_1=-\hbar b$, $E_2=-\hbar b-2J\hbar^2$, $E_3=-\hbar b+2J\hbar^2$.** Rearrange:

$$
\begin{aligned}
G^{(+)}_{11}+G^{(+)}_{21}&=\frac{-2\hbar^2\langle S^z\rangle}{E-E_1},\\
G^{(+)}_{11}-G^{(+)}_{21}&=-\hbar^2\langle S^z\rangle\Big(\frac1{E-E_2}+\frac1{E-E_3}\Big)-\hbar\rho_{12}\Big(\frac1{E-E_2}-\frac1{E-E_3}\Big).
\end{aligned}
$$

So we have solved for $G^{(+)}_{11}$ and $G^{(+)}_{21}$:

> **[$G^{(+)}_{11}$, $G^{(+)}_{21}$]**
> 
> $$\begin{aligned} G^{(+)}_{11}(E)&=-\frac{\hbar^2\langle S^z\rangle}{E-E_1}-\frac\hbar2\frac{\eta_+}{E-E_2}-\frac\hbar2\frac{\eta_-}{E-E_3},\\ G^{(+)}_{21}(E)&=-\frac{\hbar^2\langle S^z\rangle}{E-E_1}+\frac\hbar2\frac{\eta_+}{E-E_2}+\frac\hbar2\frac{\eta_-}{E-E_3}, \end{aligned}$$
>
> where $\eta_\pm\equiv\hbar\langle S^z\rangle\pm\rho_{12}$, $\rho_{12}=\langle S_1^+S_2^-\rangle+2\langle S_1^zS_2^z\rangle$.
>

The remaining higher-order GF $R^{(+)}(E)$ follows from (2):

$$
R^{(+)}(E)=-\frac{E-E_1}{2\hbar J}G^{(+)}_{21}=\frac{\hbar}{2J}\langle S^z\rangle-\frac1{4J}\Big[\eta_+\Big(1-\frac{2J\hbar^2}{E-E_2}\Big)+\eta_-\Big(1+\frac{2J\hbar^2}{E-E_3}\Big)\Big],
$$

$$
\Rightarrow\ R^{(+)}(E)=\frac{\hbar^2}{2}\frac{\eta_+}{E-E_2}-\frac{\hbar^2}{2}\frac{\eta_-}{E-E_3}.
$$

## 4.5　Spontaneous Magnetization of the 2-Spin System

From the previously derived $\lim_{E\to0}E\,G^{(\varepsilon)}_{AB}(E)=(1-\varepsilon)\hbar D$, the commutator GF ($\varepsilon=+$) must have no pole at $E=0$. **To satisfy this condition:**

1.  **with an external field, $B_0\neq0\iff b\neq0\iff E_1=-\hbar b\neq0$, so it obviously holds;**

2.  **without an external field, the coefficient of $\frac1{E-E_1}$ must vanish (since now $E_1=-\hbar b=0$)**, $\Downarrow$ we must have $\langle S^z\rangle=0$ for $B_0=0$.

> **[Conclusion]**
>
> Hence, rigorously, there is no spontaneous magnetization.

This will be confirmed again once we have the explicit expression for $\langle S^z\rangle$!

## 4.6　Expectation Values from the Spectral Theorem

The GFs still contain various undetermined expectation values $\langle \cdots\rangle$, which can be obtained with the spectral theorem. From the relation between $S_{AB}$ and $G_{AB}$,

$$
S_{AB}=\mp\frac1\pi\,\mathrm{Im}\,G^{\mathrm{ret}/\mathrm{adv}}_{AB},\qquad
G_{AB}=\begin{cases}G^{\mathrm{ret}}_{AB}, & \mathrm{Im}\,E>0,\\ G^{\mathrm{adv}}_{AB}, & \mathrm{Im}\,E<0,\end{cases}
$$

the GF expressions give

$$
\begin{aligned}
S^{(+)}_{11}(E)&=-\hbar^2\langle S^z\rangle\delta(E-E_1)-\frac\hbar2\eta_+\delta(E-E_2)-\frac\hbar2\eta_-\delta(E-E_3),\\
S^{(+)}_{21}(E)&=-\hbar^2\langle S^z\rangle\delta(E-E_1)+\frac\hbar2\eta_+\delta(E-E_2)+\frac\hbar2\eta_-\delta(E-E_3),\\
S^{(+)}_{R}(E)&=\frac{\hbar^2}{2}\eta_+\delta(E-E_2)-\frac{\hbar^2}{2}\eta_-\delta(E-E_3).
\end{aligned}
$$

Then, applying the spectral theorem and defining $m_i=\dfrac{1}{e^{\beta E_i}-1}$, $i=1,2,3$, we get

$$
\begin{aligned}
\langle S_1^+S_1^-\rangle&=-\hbar\langle S^z\rangle m_1-\frac12\eta_+m_2-\frac12\eta_-m_3+D_{11},\\
\langle S_1^+S_2^-\rangle&=-\hbar\langle S^z\rangle m_1+\frac12\eta_+m_2+\frac12\eta_-m_3+D_{21},\\
\langle S_1^+S_1^zS_2^-\rangle-\langle S_1^+S_2^zS_1^-\rangle&=\frac\hbar2\eta_+m_2-\frac\hbar2\eta_-m_3+D_R .
\end{aligned}
$$

For explicit expressions, what we need are $\langle S^z\rangle$ and $\eta_\pm$. Then

$$
\begin{cases}
\langle S^z\rangle=-\dfrac\hbar2+\dfrac1\hbar\langle S_1^+S_1^-\rangle,\\[4pt]
\eta_+=-\dfrac2\hbar\big(\langle S_1^+S_1^zS_2^-\rangle-\langle S_1^+S_2^zS_1^-\rangle\big),\\[4pt]
\eta_-=-\eta_++2\hbar\langle S^z\rangle,\\[4pt]
\langle S_1^zS_2^z\rangle=\dfrac14(\eta_+-\eta_-)-\dfrac12\langle S_1^+S_2^-\rangle,
\end{cases}
$$

These are either earlier definitions or follow from the commutation relations. Combined with the three spectral-theorem equations above, only the $D$ constants remain undetermined; once the inhomogeneous terms are fixed, all the $\langle \cdots\rangle$ can be solved for.

**Finding $D$ requires the anticommutator GFs** $G^{(-)}_{11}$, $G^{(-)}_{21}$, $R^{(-)}$, and then their residues at $E=0$ (since the commutator GFs carry no information about $D$).

**To write their EOMs, first compute some anticommutators:**

$$
\langle [S_1^-,S_1^+]_+\rangle=\hbar^2,\quad \langle [S_2^-,S_1^+]_+\rangle=2\langle S_1^+S_2^-\rangle,\quad
\langle [S_1^zS_2^-,S_1^+]_+\rangle=0,\quad \langle [S_2^zS_1^-,S_1^+]_+\rangle=\hbar^2\langle S^z\rangle.
$$

**EOMs:**

$$
\begin{aligned}
(E+\hbar b)\,G^{(-)}_{11}(E)&=\hbar^3+2\hbar J\,R^{(-)}(E),\\
(E+\hbar b)\,G^{(-)}_{21}(E)&=2\hbar\langle S_1^+S_2^-\rangle-2\hbar J\,R^{(-)}(E),\\
(E+\hbar b)\,R^{(-)}(E)&=-\hbar^3\langle S^z\rangle+\hbar^3J\big(G^{(-)}_{11}(E)-G^{(-)}_{21}(E)\big).
\end{aligned}
$$

**Rearranging in the same way:**

$$
\begin{aligned}
G^{(-)}_{11}(E)+G^{(-)}_{21}(E)&=\hbar\,\frac{\hbar^2+2\langle S_1^+S_2^-\rangle}{E-E_1},\\
\Big(E+\hbar b-\frac{4\hbar^4J^2}{E+\hbar b}\Big)\big(G^{(-)}_{11}(E)-G^{(-)}_{21}(E)\big)&=\hbar^3-2\hbar\langle S_1^+S_2^-\rangle-4\hbar^4J\frac{\langle S^z\rangle}{E+\hbar b},\\
G^{(-)}_{11}(E)-G^{(-)}_{21}(E)&=\big(\hbar^3-2\hbar\langle S_1^+S_2^-\rangle\big)\frac12\Big(\frac1{E-E_2}+\frac1{E-E_3}\Big)\\
&\quad+\hbar^2\Big(\frac1{E-E_2}-\frac1{E-E_3}\Big)\langle S^z\rangle.
\end{aligned}
$$

**Combining, we get** $G^{(-)}_{11}$, $G^{(-)}_{21}$, $R^{(-)}$:

$$
\begin{aligned}
G^{(-)}_{11}(E)&=\frac\hbar2\big(\hbar^2+2\langle S_1^+S_2^-\rangle\big)\frac1{E-E_1}
+\frac\hbar2\Big(\frac{\hbar^2}2+\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_2}\\
&\quad+\frac\hbar2\Big(\frac{\hbar^2}2-\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_3},\\
G^{(-)}_{21}(E)&=\frac\hbar2\big(\hbar^2+2\langle S_1^+S_2^-\rangle\big)\frac1{E-E_1}
-\frac\hbar2\Big(\frac{\hbar^2}2+\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_2}\\
&\quad-\frac\hbar2\Big(\frac{\hbar^2}2-\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_3},
\end{aligned}
$$

$$
\begin{aligned}
R^{(-)}(E)&=\frac1{2\hbar J}\Big[\hbar\langle S_1^+S_2^-\rangle-\frac{\hbar^3}2
+\frac\hbar2\Big(\frac{\hbar^2}2+\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\Big(1-\frac{2J\hbar^2}{E-E_2}\Big)\\
&\qquad\qquad+\frac\hbar2\Big(\frac{\hbar^2}2-\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\Big(1+\frac{2J\hbar^2}{E-E_3}\Big)\Big]\\
\Rightarrow\ R^{(-)}(E)&=-\frac{\hbar^2}2\Big(\frac{\hbar^2}2+\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_2}
+\frac{\hbar^2}2\Big(\frac{\hbar^2}2-\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_3}.
\end{aligned}
$$

Using the asymptotic behavior of the GF as $E\to0$, $\lim_{E\to0}E\,G^{(\varepsilon)}_{AB}(E)=(1-\varepsilon)\hbar D$, only the coefficient of the $\frac1{E-E_1}$ term, $\frac\hbar2(\hbar^2+2\langle S_1^+S_2^-\rangle)$, contributes a residue at $b=0$ ($E_1=0$), so

> **[$D$ constants]**
> 
> $$D_{11}=D_{21}=\begin{cases}0, & b\neq0,\\[2pt] \dfrac{\hbar^2}4+\dfrac12\langle S_1^+S_2^-\rangle, & b=0,\end{cases}\qquad D_R\equiv0 .$$
>

Thus all equal-time correlation functions are completely determined.

## 4.7　Magnetization for $b\neq0$

The discussion above yields

$$
\langle S^z\rangle=-\frac\hbar2\Big(1+m_1+m_3\frac{1+2m_2}{1+m_2+m_3}\Big)^{-1},
$$

**and substituting $b$ gives**

> **[Magnetization of the 2-spin system]**
> 
> $$\langle S^z\rangle=\frac\hbar2\,\frac{\exp(\beta\hbar b)-\exp(-\beta\hbar b)}{1+\exp(-2\beta\hbar^2J)+\exp(\beta\hbar b)+\exp(-\beta\hbar b)}.$$
>

For $B_0\to0^+$ we have $\langle S^z\rangle\to0$, **so, in agreement with the earlier analysis, there is no spontaneous magnetization.**

For $J\to0$,

$$
\langle S^z\rangle\longrightarrow\frac\hbar2\tanh\Big(\frac12\beta g_J\mu_BB_0\Big),
$$

which is just the paramagnetism of uncoupled spins. Moreover,

$$
\langle S_1^+S_2^-\rangle\longrightarrow\langle S_1^+\rangle\langle S_2^-\rangle=0,\qquad
\langle S_1^zS_2^z\rangle\longrightarrow\langle S_1^z\rangle\langle S_2^z\rangle=\langle S^z\rangle^2,
$$

so for $J\to0$ the correlations decouple, **which can be verified with the exact expressions**:

$$
\begin{aligned}
\langle S_1^+S_2^-\rangle&=\frac{\hbar^2}2\,\frac{1-\exp(-2\beta\hbar^2J)}{1+\exp(-2\beta\hbar^2J)+\exp(-\beta\hbar b)+\exp(\beta\hbar b)},\\
\langle S_1^zS_2^z\rangle&=\frac{\hbar^2}4\,\frac{\exp(\beta\hbar b)+\exp(-\beta\hbar b)-\exp(-2\beta\hbar^2J)-1}{1+\exp(\beta\hbar b)+\exp(-\beta\hbar b)+\exp(-2\beta\hbar^2J)}.
\end{aligned}
$$

## 4.8　Magnetization for $b=0$

**We cannot simply take the $b\to0^+$ limit! The $D$ constant obtained from the spectral theorem at $b=0$ differs from the one for $b\neq0$ (it is discontinuous).**

In this case

$$
\begin{aligned}
\langle S_1^+S_1^-\rangle_0&=\frac{\hbar^2}2=\frac12\rho_{12}(m_3-m_2)+\frac{\hbar^2}4+\frac12\langle S_1^+S_2^-\rangle_0,\\
\langle S_1^+S_2^-\rangle_0&=2\langle S_1^zS_2^z\rangle_0,\qquad \rho_{12}=2\langle S_1^+S_2^-\rangle_0,
\end{aligned}
$$

$$
\Longrightarrow\quad \frac{\hbar^2}4=\langle S_1^+S_2^-\rangle_0\Big(m_3-m_2+\frac12\Big).
$$

Plugging in $\displaystyle\langle S_1^+S_2^-\rangle_{b\to0^+}=\frac{\hbar^2}2\,\frac{1-\exp(-2\beta\hbar^2J)}{3+\exp(-2\beta\hbar^2J)}$ here also works, but only because we have taken the $D$ constant into account here.

## 4.9　The Importance of the $D$ Constant (Another Approach)

Previously we used $\Gamma^{(+)}_{21}(E)$ to find $\langle S_1^zS_2^z\rangle$; this time we use

$$
P^{(+)}_{21}(E)=\langle\!\langle S_2^z;S_1^z\rangle\!\rangle^{(+)}_E
$$

and the spectral theorem. EOM:

$$
E\,P^{(+)}_{21}(E)=\hbar J\,Q^{(+)}(E),\qquad Q^{(+)}(E)=\langle\!\langle S_1^+S_2^--S_2^+S_1^-;S_1^z\rangle\!\rangle^{(+)}_E .
$$

After a round of calculation, the EOM of $Q^{(+)}(E)$:

$$
E\,Q^{(+)}(E)=-2\hbar^2\langle S_1^+S_2^-\rangle-2J\hbar^3\big\{P^{(+)}_{11}(E)-P^{(+)}_{21}(E)\big\},\qquad P^{(+)}_{11}=\langle\!\langle S_1^z;S_1^z\rangle\!\rangle^{(+)}.
$$

**EOM of $P^{(+)}_{11}$:** $E\,P^{(+)}_{11}(E)=-\hbar J\,Q^{(+)}(E)$, which gives $P^{(+)}_{11}(E)=-P^{(+)}_{21}(E)$. Combining the EOMs of $P_{21}$, $P_{11}$ and $Q$ then gives:

$$
P^{(+)}_{21}=\frac\hbar2\langle S_1^+S_2^-\rangle\Big(\frac1{E+2\hbar^2J}-\frac1{E-2\hbar^2J}\Big).
$$

From the spectral theorem:

$$
\langle S_1^zS_2^z\rangle=-\frac{\hbar^2}4\,\frac{1+e^{-2\beta J\hbar^2}}{1+e^{-2\beta J\hbar^2}+e^{\beta\hbar b}+e^{-\beta\hbar b}}+D_P .
$$

$D_P$ requires the residue of $P^{(-)}_{21}$ as $E\to0$; finding $P^{(-)}_{21}$ in turn requires its EOM together with the EOM of $Q^{(-)}$ and the EOM of $P^{(-)}_{11}$:

$$
\begin{aligned}
E\,P^{(-)}_{21}(E)&=2\hbar\langle S_1^zS_2^z\rangle+\hbar J\,Q^{(-)}(E),\\
E\,Q^{(-)}(E)&=-2J\hbar^3\big\{P^{(-)}_{11}(E)-P^{(-)}_{21}(E)\big\},\\
E\,P^{(-)}_{11}(E)&=\frac{\hbar^3}2-\hbar J\,Q^{(-)}(E).
\end{aligned}
$$

This gives

$$
D_P=\frac1{2\hbar}\lim_{E\to0}E\,P^{(-)}_{21}(E)=\frac12\langle S_1^zS_2^z\rangle+\frac{\hbar^2}8 .
$$

Substituting back gives $\langle S_1^zS_2^z\rangle$ by another route, in agreement with the earlier result.

## 5　Summary

> **[Summary]**
>
> For non-interacting or very simple interacting systems, the chain of EOM can be used to solve exactly for the GF, the spectral density, and so on, and hence to obtain the properties of the system exactly.

But the interacting 2-spin system already shows how complicated the calculation gets, involving the EOMs of higher-order GFs; a general interacting system is thus **essentially impossible to solve exactly.**

Sec. 3.4: interacting systems can be solved approximately with suitable decompositions and truncations.

## References

1. Wolfgang Nolting. *Fundamentals of Many-body Physics: Principles and Methods*. Berlin: Springer, 2009. Ch. 3 (Green's functions).
