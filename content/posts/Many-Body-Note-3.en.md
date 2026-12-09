---
title: "😖Quantum Many-Body Note (3) | Approximation Methods for Green's Functions of Interacting Systems"
date: 2022-04-14T09:11:16+08:00
draft: false
math: true
tags: ["Many-Body Physics", "Green's Function", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Following on from the previous two parts, we now use Green's functions to compute more realistic examples with interactions.

<!--more-->

[Quantum Many-Body Note (1) | Linear Response and Green's Functions]({{< relref "/posts/Many-Body-Note-1.md" >}})

[Quantum Many-Body Note (2) | Solving Many-Body Systems with Green's Functions]({{< relref "/posts/Many-Body-Note-2.md" >}})

This part explains how to use approximation methods to obtain the Green's functions of interacting systems. The key point is to use approximations to make the EOM self-consistent and solvable, with special attention to the ferromagnetic/antiferromagnetic properties of the Hubbard Model.

These notes mainly follow (excerpts of) Chapter 4, Section 1 of Wolfgang Nolting's many-body physics book.

We have seen that the EOM of Green's functions together with the Spectral Theorem lets us avoid computing ensemble averages of the form <...> directly: as long as we choose the correlation functions cleverly, we can get the physical quantities we want. In the later chapter on perturbation theory we will see how to use Wick's theorem and Feynman diagrams from QFT to brute-force expand and evaluate ensemble averages of the form <...>. Stay tuned～

**Handwritten original (PDF):** [manybody_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_03/manybody_03_handwritten.pdf)

**LaTeX typeset version (PDF):** [manybody_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_03/manybody_03_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/498222996>

---

## Chap. 4　Systems of Interacting Particles

We study more realistic many-body problems with interactions and look for ways to solve them.

## 4.1　Electrons in Solids

(Consider the Hubbard Model.) We use the Wannier representation (because we need to express the on-site repulsion).

> **[Hubbard Model]**
> 
> $$\mathcal H=\sum_{ij\sigma}(T_{ij}-\mu\delta_{ij})\,a_{i\sigma}^\dagger a_{j\sigma}+\frac12U\sum_{i\sigma}n_{i\sigma}n_{i-\sigma}.$$
>

**Wannier GF** (Wannier Green’s function) and **higher-order GF**:

$$
G^\alpha_{ij\sigma}(E)=\langle\!\langle a_{i\sigma};\,a_{j\sigma}^\dagger\rangle\!\rangle^\alpha_E,\qquad
\Gamma^\alpha_{ilm;j\sigma}(E)=\langle\!\langle a_{i{-\sigma}}^\dagger a_{l{-\sigma}}a_{m\sigma};\,a_{j\sigma}^\dagger\rangle\!\rangle^\alpha_E .
$$

EOM of one-$e^-$ GF:

$$
(E+\mu)\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m T_{im}G^\alpha_{mj\sigma}(E)+U\,\Gamma^\alpha_{iii;j\sigma}(E).
$$

To solve for the one-$e^-$ GF, we also have to write down the EOM of the higher-order GF (until we truncate):

$$
\begin{aligned}
(E+\mu-U)\,\Gamma^\alpha_{iii;j\sigma}(E)&=\hbar\delta_{ij}\langle n_{i{-\sigma}}\rangle\\
&\quad+\sum_m T_{im}\big\{\Gamma^\alpha_{iim;j\sigma}(E)+\Gamma^\alpha_{imi;j\sigma}(E)-\Gamma^\alpha_{mii;j\sigma}(E)\big\}.
\end{aligned}
$$

It can be solved exactly!

**Example 1** Infinitely narrow band Hubbard Model (exactly solvable)

$$
\varepsilon(\vec k)\equiv T_0\iff T_{ij}=T_0\,\delta_{ij}.
$$

we get

$$
(E+\mu-U-T_0)\,\Gamma^\alpha_{iii;j\sigma}(E)=\hbar\delta_{ij}\langle n_{-\sigma}\rangle\qquad\text{(decouples itself!)},
$$

and hence

$$
G^{\mathrm{ret}}_{ii\sigma}(E)=\frac{\hbar\big(1-\langle n_{-\sigma}\rangle\big)}{E-(T_0-\mu)+i0^+}+\frac{\hbar\langle n_{-\sigma}\rangle}{E-(T_0+U-\mu)+i0^+}.
$$

We find that $G^{\mathrm{ret}}_{ii\sigma}(E)$ has 2 poles $\Rightarrow$ the energy level splits, with the two levels differing by exactly $U$; and their weights depend on temperature (as seen from $\langle n_{-\sigma}\rangle$):

$$
E_{1\sigma}=E_{1-\sigma}=T_0-\mu,\qquad E_{2\sigma}=E_{2-\sigma}=T_0-\mu+U .
$$

**Spectral density** (reflects the DOS):

$$
S_{ii\sigma}(E)=\hbar\sum_{j=1}^{2}\alpha_{j\sigma}\,\delta(E-E_{j\sigma}),\qquad \alpha_{1\sigma}=1-\langle n_{-\sigma}\rangle,\quad \alpha_{2\sigma}=\langle n_{-\sigma}\rangle .
$$

$\Downarrow$ DOS (there are $N$ sites in total, which cancels out the $\frac1N$):

$$
\rho_\sigma(E)=\frac{1}{N\hbar}\sum_i S_{ii\sigma}(E-\mu)=\frac1\hbar S_{ii\sigma}(E-\mu)
=\big(1-\langle n_{-\sigma}\rangle\big)\,\delta(E-T_0)+\langle n_{-\sigma}\rangle\,\delta\big(E-(T_0+U)\big).
$$

There are states only at $T_0$ and $T_0+U$.

To fix everything completely, we still need the expectation value $\langle n_\sigma\rangle$ (again via the spectral theorem):

$$
\begin{aligned}
\langle n_{-\sigma}\rangle&=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\;S_{ii-\sigma}(E)\big[e^{\beta E}+1\big]^{-1}
=\big(1-\langle n_\sigma\rangle\big)f_-(T_0)+\langle n_\sigma\rangle f_-(T_0+U)\\
&=\frac{f_-(T_0)}{1+f_-(T_0)-f_-(T_0+U)} .
\end{aligned}
$$

> **[Complete solution in the narrow-band limit]**
> 
> $$\begin{aligned} \rho_\sigma(E)=\rho_{-\sigma}(E)=\frac{1}{1+f_-(T_0)-f_-(T_0+U)}\Big\{&\big(1-f_-(T_0+U)\big)\,\delta(E-T_0)\\ &+f_-(T_0)\,\delta(E-T_0-U)\Big\}. \end{aligned}$$
>
> Spin-independent $\Rightarrow$ $\langle n_\sigma\rangle=\langle n_{-\sigma}\rangle=\frac12 n$, **no spontaneous magnetization**.
>

## Hartree–Fock Approx. + Hubbard $\Rightarrow$ Stoner model

The essence of the **Hartree–Fock approximation** (HFA) is a mean-field approximation that neglects fluctuations:

$$
AB=\underbrace{(A-\langle A\rangle)(B-\langle B\rangle)}_{\text{fluctuation part}}+A\langle B\rangle+\langle A\rangle B-\langle A\rangle\langle B\rangle
\ \simeq\ A\langle B\rangle+\langle A\rangle B-\langle A\rangle\langle B\rangle .
$$

Thus the higher-order GF $\Gamma^\alpha_{iii;j\sigma}(E)$ is approximated via

$$
a_{i\sigma}n_{i{-\sigma}}\ \xrightarrow{\ \text{HFA}\ }\ a_{i\sigma}\langle n_{-\sigma}\rangle+\langle a_{i\sigma}\rangle n_{i{-\sigma}}-\langle a_{i\sigma}\rangle\langle n_{-\sigma}\rangle
$$

(by translational symmetry, $\langle n_{i{-\sigma}}\rangle=\langle n_{-\sigma}\rangle$):

> **[HFA truncation]**
> 
> $$\Gamma^\alpha_{iii;j\sigma}(E)\ \xrightarrow{\ \text{HFA}\ }\ \langle n_{-\sigma}\rangle\,G^\alpha_{ij\sigma}(E)\qquad\text{(directly truncates the chain of EOM)}$$
>

Hence the EOM under HFA is

$$
\big(E+\mu-U\langle n_{-\sigma}\rangle\big)\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m T_{im}G^\alpha_{mj\sigma}(E).
$$

$\Downarrow$ FT to $k$-space:

> **[GF under HFA]**
> 
> $$G_{\vec k\sigma}(E)=\frac{\hbar}{E-\big(\varepsilon(\vec k)+U\langle n_{-\sigma}\rangle-\mu\big)}=G^{(0)}_{\vec k\sigma}\big(E-U\langle n_{-\sigma}\rangle\big).$$
>
> $U\langle n_{-\sigma}\rangle$ plays the role of the **self-energy** $\Sigma_\sigma$. So the form is the same as the Bloch GF, but with a renormalized energy.
>

Using the magnetization and the particle density

$$
m=\tfrac12\big(\langle n_\uparrow\rangle-\langle n_\downarrow\rangle\big),\qquad n=\langle n_\uparrow\rangle+\langle n_\downarrow\rangle .
$$

QP energy (rewritten in terms of $n,m$):

$$
E_\sigma(\vec k)=\big(\varepsilon(\vec k)+\tfrac12Un\big)-z_\sigma mU,\qquad z_\uparrow=+1,\ z_\downarrow=-1;\qquad \tfrac12Un-z_\sigma mU=U\langle n_{-\sigma}\rangle .
$$

From $G_{\vec k\sigma}(E)$ we get $S_{\vec k\sigma}(E)=\hbar\,\delta\big(E-\varepsilon(\vec k)-U\langle n_{-\sigma}\rangle+\mu\big)$. Using the spectral theorem:

$$
\begin{aligned}
\langle n_{-\sigma}\rangle&=\frac1N\sum_i\langle n_{i{-\sigma}}\rangle=\frac1N\sum_{\vec k}\langle a^\dagger_{\vec k{-\sigma}}a_{\vec k{-\sigma}}\rangle
=\frac1N\sum_{\vec k}\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,f_-(E)\,S_{\vec k{-\sigma}}(E-\mu)\\
&=\frac1N\sum_{\vec k}\frac{1}{1+e^{\beta(\varepsilon(\vec k)+U\langle n_\sigma\rangle-\mu)}},
\end{aligned}
$$

This gives the relation between $\langle n_{-\sigma}\rangle$ and $\langle n_\sigma\rangle$. $\Downarrow$ Rewritten as self-consistent equations for $n,m$:

> **[Self-consistent equations of the Stoner model]**
> 
> $$\begin{cases} m=\dfrac12\sinh(\beta Um)\,\dfrac1N\displaystyle\sum_{\vec k}g_{\vec k}(\beta,n,m),\\[2mm] n=\dfrac1N\displaystyle\sum_{\vec k}\Big\{\exp\!\big[-\beta\big(\varepsilon(\vec k)+\tfrac12Un-\mu\big)\big]+\cosh(\beta Um)\Big\}\,g_{\vec k}(\beta,n,m), \end{cases}$$
> 
> $$g_{\vec k}(\beta,n,m)=\Big\{\cosh(\beta Um)+\cosh\big[\beta\big(\varepsilon(\vec k)+\tfrac12Un-\mu\big)\big]\Big\}^{-1}.$$
>

$m=0$ is always a solution. To find solutions with $m\neq0$, rewrite using $\rho_0(E)=\frac1N\sum_{\vec k}\delta(E-\varepsilon(\vec k))$:

$$
\frac1N\sum_{\vec k}g_{\vec k}(\beta,n,m)=\int_{-\infty}^{+\infty}\!dx\,\rho_0(x)\Big\{\cosh(\beta Um)+\cosh\big[\beta\big(x+\tfrac12Un-\mu\big)\big]\Big\}^{-1}.
$$

**Is there spontaneous magnetization at high temperature?** Let $T\to\infty\iff\beta\to0$ and use $\sinh x\approx x+\frac1{3!}x^3+\cdots$, $\cosh x=1+\frac1{2!}x^2+\cdots$:

$$
\frac1N\sum_{\vec k}g_{\vec k}(\beta,n,m)\ \xrightarrow{\ T\to\infty\ }\ \frac12\int_{-\infty}^{+\infty}\!dx\,\rho_0(x)=\frac12 .
$$

Correspondingly, the self-consistent equation becomes $m\to\frac14\beta Um$, whose only solution is $m=0$. Answer: no spontaneous magnetization in the high-temperature limit.

But if ferromagnetism is to exist at all, there should be a **critical temperature** (Curie temperature) $T_c$. As $T\xrightarrow{\;<\;}T_c$ we should have $m\approx0$ ($m\neq0$), so

$$
1\approx\frac12\beta_cU\int_{-\infty}^{+\infty}\!dx\,\frac{\rho_0(x)}{1+\cosh\big(\beta_c(x+\frac12Un-\mu)\big)} .
$$

If spontaneous magnetization exists, we also need $T_c>0$; the borderline case is $T_c=0^+$.

Using $\displaystyle\delta(x)=\lim_{\beta\to\infty}\frac{\beta}{2\big(1+\cosh(\beta x)\big)}$, at $T_c=0^+$ we get

$$
1\approx U\rho_0\big(\mu-\tfrac12Un\big).
$$

At $T\approx0$, $\mu=E_F$. From $E_\sigma(\vec k)=\varepsilon(\vec k)+\frac12Un-z_\sigma mU$ ($m\approx0$) we have $E_F=\varepsilon_F+\frac12Un$, where $\varepsilon_F$ is the Fermi energy of the free electron gas. Substituting gives $1\approx U\rho_0(\varepsilon_F)$. Hence we obtain

> **[Stoner Criterion]**
> 
> $$1\le U\rho_0(\varepsilon_F)$$
>
> Spontaneous magnetization is possible only if this condition is satisfied.
>

------------------------------------------------------------------------

Now go back to the QP energy $E_\sigma(\vec k)=\big(\varepsilon(\vec k)+\frac12Un\big)-z_\sigma mU$ ($z_\uparrow=+1$, $z_\downarrow=-1$, i.e. $z_\sigma=\pm1$). If the Stoner criterion is satisfied, $m\neq0$ may exist $\Rightarrow$ temperature-dependent exchange splitting:

$$
\Delta E_{\mathrm{ex}}=2Um .
$$

In the present theory it does not depend on $\vec k$ ($k$-indep.).

![Figure 1](/posts/many-body-note-3/fig_1.png)

To excite $(\vec k,\sigma)\Rightarrow(\vec k+\vec q,\sigma')$:

$$
\Delta E_{\sigma\sigma'}(\vec k;\vec q)=\varepsilon(\vec k+\vec q)-\varepsilon(\vec k)+mU(z_\sigma-z_{\sigma'})\qquad\text{(with a flip, the last term is nonzero)}.
$$

**(1) No flip.** Approximate $\varepsilon(\vec k)=\dfrac{\hbar^2k^2}{2m^*}$; then

$$
\Delta E_{\max}=\frac{\hbar^2}{2m^*}\big(q^2+2k_F|\vec q|\big),\qquad
\Delta E_{\min}=\begin{cases}\dfrac{\hbar^2}{2m^*}\big(q^2-2k_F|\vec q|\big), & |\vec q|>2k_F,\\[2mm] 0, & \text{otherwise}.\end{cases}
$$

![Figure 2](/posts/many-body-note-3/fig_2.png)

*Labels: 激发能谱 = excitation spectrum.*

**(2) With flip.**

$$
\Delta E_{\uparrow\downarrow}(\vec k;\vec q)=\varepsilon(\vec k+\vec q)-\varepsilon(\vec k)+2Um .
$$

Depending on whether it is (i) strong FM ($2Um>\varepsilon_F$) or (ii) weak FM ($2Um<\varepsilon_F$), the excitation spectra are different:

![Figure 3](/posts/many-body-note-3/fig_3.png)

## 4.1.3　Electronic Correlation

In fact, applying HFA to $\Gamma$ has the same effect as applying HFA directly to the interaction $\Rightarrow$ it turns directly into the Stoner model:

$$
\mathcal H\ \xrightarrow{\ \text{HFA}\ }\ \mathcal H_S=\sum_{ij\sigma}\Big(T_{ij}+\big(U\langle n_{-\sigma}\rangle-\mu\big)\delta_{ij}\Big)a^\dagger_{i\sigma}a_{j\sigma}.
$$

**Truncating the GF hierarchy at a later stage may give more information.**

**Review.** EOM of $G^\alpha_{ij\sigma}(E)=\langle\!\langle a_{i\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$:

$$
(E+\mu)\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m T_{im}G^\alpha_{mj\sigma}(E)+U\,\Gamma^\alpha_{iii;j\sigma}(E).
$$

2nd-order GF: $\Gamma^\alpha_{ilm;j\sigma}(E)=\langle\!\langle a^\dagger_{i{-\sigma}}a_{l{-\sigma}}a_{m\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$, with EOM:

$$
(E+\mu-U)\,\Gamma^\alpha_{iii;j\sigma}(E)=\hbar\delta_{ij}\langle n_{i{-\sigma}}\rangle+\sum_m T_{im}\big\{\Gamma^\alpha_{iim;j\sigma}(E)+\Gamma^\alpha_{imi;j\sigma}(E)-\Gamma^\alpha_{mii;j\sigma}(E)\big\}.
$$

**Previous HFA.** EOM of $G^\alpha_{ij\sigma}(E)=\langle\!\langle a_{i\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$:

$$
(E+\mu)\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m T_{im}G^\alpha_{mj\sigma}(E)+U\,\Gamma^\alpha_{iii;j\sigma}(E).
$$

2nd-order GF: $\Gamma^\alpha_{ilm;j\sigma}(E)=\langle\!\langle a^\dagger_{i{-\sigma}}a_{l{-\sigma}}a_{m\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$ $\Leftarrow$ apply HFA: $\Gamma^\alpha_{iii;j\sigma}(E)\to\langle n_{i{-\sigma}}\rangle G^\alpha_{ij\sigma}(E)$ and substitute into the EOM of $G$. Its EOM:

$$
(E+\mu-U)\,\Gamma^\alpha_{iii;j\sigma}(E)=\hbar\delta_{ij}\langle n_{i{-\sigma}}\rangle+\sum_m T_{im}\big\{\Gamma^\alpha_{iim;j\sigma}(E)+\Gamma^\alpha_{imi;j\sigma}(E)-\Gamma^\alpha_{mii;j\sigma}(E)\big\}.
$$

**Current HFA.** EOM of $G^\alpha_{ij\sigma}(E)=\langle\!\langle a_{i\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$:

$$
(E+\mu)\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m T_{im}G^\alpha_{mj\sigma}(E)+U\,\Gamma^\alpha_{iii;j\sigma}(E).
$$

2nd-order GF: $\Gamma^\alpha_{ilm;j\sigma}(E)=\langle\!\langle a^\dagger_{i{-\sigma}}a_{l{-\sigma}}a_{m\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$, with EOM:

$$
(E+\mu-U)\,\Gamma^\alpha_{iii;j\sigma}(E)=\hbar\delta_{ij}\langle n_{i{-\sigma}}\rangle+\sum_m T_{im}\big\{\Gamma^\alpha_{iim;j\sigma}(E)+\Gamma^\alpha_{imi;j\sigma}(E)-\Gamma^\alpha_{mii;j\sigma}(E)\big\},
$$

Apply the Hartree–Fock Approx. to the three terms in the curly braces on the right-hand side ($i\neq m$):

$$
\begin{aligned}
\Gamma^\alpha_{iim;j\sigma}&\xrightarrow{\ i\neq m\ }\langle n_{i{-\sigma}}\rangle G^\alpha_{mj\sigma}(E),\\
\Gamma^\alpha_{imi;j\sigma}&\xrightarrow{\ i\neq m\ }\langle a^\dagger_{i{-\sigma}}a_{m{-\sigma}}\rangle G^\alpha_{ij\sigma}(E),\\
\Gamma^\alpha_{mii;j\sigma}&\xrightarrow{\ i\neq m\ }\langle a^\dagger_{m{-\sigma}}a_{i{-\sigma}}\rangle G^\alpha_{ij\sigma}(E).
\end{aligned}
$$

Now we can recover not only the band limit $U\to0$ (the only limit we could recover before), but also the atomic limit $\varepsilon(\vec k)\to T_0$. Solving gives

> **[Hubbard solution (later truncation)]**
> 
> $$\Sigma_\sigma(E)=U\langle n_{-\sigma}\rangle\frac{E+\mu-T_0}{E+\mu-U\big(1-\langle n_{-\sigma}\rangle\big)-T_0}\ \in\mathbb R,$$
> 
> $$\text{GF:}\quad G_{\vec k\sigma}(E)=\hbar\big[E-\big(\varepsilon(\vec k)-\mu+\Sigma_\sigma(E)\big)\big]^{-1},\qquad \text{DOS:}\quad \rho_\sigma(E)=\rho_0\big(E-\Sigma_\sigma(E-\mu)\big).$$
>

Now $E-\Sigma_\sigma(E-\mu)$ has poles $\Rightarrow$ band splitting (mentioned at the end of Chap. 3).

But this still deviates from reality:

- reality: $U/\text{band width}\downarrow$ $\Rightarrow$ overlapping subbands;

- theory here: never overlap, since $E-\Sigma_\sigma(E-\mu)$ always has poles.

**Because we computed in the flat-band limit $W\to0$, the result breaks down when $U/W\sim1$.**

## 4.1.4　The Interpolation Method

Look at the single-particle case:

$$
\mathcal H_0=\sum_{\vec k\sigma}\big(\varepsilon(\vec k)-\mu\big)a^\dagger_{\vec k\sigma}a_{\vec k\sigma}\equiv\sum_{ij\sigma}(T_{ij}-\mu\delta_{ij})\,a^\dagger_{i\sigma}a_{j\sigma}.
$$

- atomic limit: $\mathcal H_{00}=\sum_{i\sigma}(T_0-\mu)\,a^\dagger_{i\sigma}a_{i\sigma}$, whose single-particle GF is the centroid GF: $G_{00\sigma}(E)=\hbar\,(E-T_0+\mu)^{-1}$.

- general single-particle GF:

$$
G^{(0)}_{\vec k\sigma}(E)=\hbar\big(E-\varepsilon(\vec k)+\mu\big)^{-1}=\hbar\big(\hbar G_{00\sigma}^{-1}(E)+T_0-\varepsilon(\vec k)\big)^{-1}.
$$

$\Downarrow$ Generalize:

> **[Interpolation method]**
> 
> $$G_{\vec k\sigma}(E)=\hbar\big[\hbar G_{0\sigma}^{-1}(E)+T_0-\varepsilon(\vec k)\big]^{-1},$$
>
> where $G_{0\sigma}$ is the GF of the atomic limit. The corresponding QP DOS is
> 
> $$\rho_\sigma(E)=\rho_0\big[\hbar G_{0\sigma}^{-1}(E-\mu)+T_0\big].$$
>

Applied to the Hubbard Model:

$$
\begin{aligned}
\hbar G_{0\sigma}^{-1}(E)&=(E-T_0+\mu)\left(1-\frac{U\langle n_{-\sigma}\rangle}{E-T_0+\mu-U\big(1-\langle n_{-\sigma}\rangle\big)}\right)=E+\mu-T_0-\Sigma_\sigma(E),\\
G_{\vec k\sigma}(E)&=\hbar\big[E+\mu-\varepsilon(\vec k)-\Sigma_\sigma(E)\big]^{-1}.
\end{aligned}
$$

This holds in both the band limit & the atomic limit.

## 4.1.5　Method of Moments

Stoner: too weak; Hubbard solution: too restrictive.

> **[Spectral Moments]**
> 
> $$M^{(n)}_{\vec k\sigma}=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,E^n\,S_{\vec k\sigma}(E),\qquad n=0,1,2,\dots$$
>
> On the other hand,
> 
> $$M^{(n)}_{\vec k\sigma}=\frac1N\sum_{ij}e^{-i\vec k\cdot(\vec R_i-\vec R_j)}\Big\langle\Big[\big[\cdots[a_{i\sigma},\mathcal H]_-,\cdots,\mathcal H\big]_-,\ \big[\mathcal H,\cdots,[\mathcal H,a^\dagger_{j\sigma}]_-\cdots\big]_-\Big]_+\Big\rangle .$$
>

The latter can be computed exactly, but in general only the first $n$ (finitely many) can be computed (reflecting information about $S_{\vec k\sigma}(E)$?)

Assume a functional form for $S_{\vec k\sigma}(E)$ (with $n$ parameters) $\Rightarrow$ self-consistent equations $M^{(n)}_{\vec k\sigma}=\frac1\hbar\int_{-\infty}^{+\infty}dE\,E^nS_{\vec k\sigma}(E)$, and solve for the unknown parameters.

**Example 2** Hubbard Model. Take

$$
S_{\vec k\sigma}(E)=\hbar\sum_{j=1}^{n_0}\alpha_{j\sigma}(\vec k)\,\delta\big(E+\mu-E_{j\sigma}(\vec k)\big)
$$

as the functional form, where $n_0$ is the number of quasi-particle poles. For the Hubbard Model the band generally splits into 2 bands $\Rightarrow$ the unknown parameters ($n_0=2$) are $\{\alpha_{j\sigma}(\vec k),E_{j\sigma}(\vec k)\}_{j=1}^{n_0}$, $2n_0=4$ in total. Then compute the first 4 moments from the commutator expression above, set up the self-consistent equations and solve them.

## 4.1.6　Exactly Half-filled System

![Figure 4](/posts/many-body-note-3/fig_4.png)

*Labels: 有 = has (exhibits), 等现象 = and similar phenomena.*

**Q:** Half-filled Hubbard Model $\approx$ Heisenberg Model? **(especially the AFM Ground State)**

Do perturbation theory starting from localized half-filling ($n=1$, $U/W\gg1$):

$$
H=H_0+H_1,\qquad H_0=T_0\sum_{i\sigma}n_{i\sigma}+\frac12U\sum_{i\sigma}n_{i\sigma}n_{i-\sigma},\qquad H_1=\sum_{ij\sigma}^{i\neq j}T_{ij}\,a^\dagger_{i\sigma}a_{j\sigma}.
$$

$d$: number of doubly occupied sites $\Rightarrow$ corresponds to many configurations that are degenerate (with respect to $H_0$); labelled with Greek letters $\alpha,\beta,\gamma$ as $|d\alpha\rangle$:

$$
H_0|d\alpha\rangle^{(0)}=E^{(0)}_d|d\alpha\rangle^{(0)}=(NT_0+dU)\,|d\alpha\rangle^{(0)} .
$$

$n=1$ exactly half-filled $\Rightarrow$ $d=0$, $|0\alpha\rangle^{(0)}$, $2^N$-degeneracy.

**1st order degenerate perturbation theory:**

$$
\det\Big({}^{(0)}\langle0\alpha'|H_1|0\alpha\rangle^{(0)}-E^{(1)}_0\delta_{\alpha\alpha'}\Big)=0 .
$$

$H_1$ necessarily causes a hopping of the type

![Figure 5](/posts/many-body-note-3/fig_5.png)

taking $d=0\Rightarrow d=1$, so the 1st-order perturbation result is 0.

**2nd order perturbation theory:**

$$
\sum_\alpha c_\alpha\Big\{\sum_{d,\gamma}^{d\neq0}{}^{(0)}\langle0\alpha'|H_1|d\gamma\rangle^{(0)}\,{}^{(0)}\langle d\gamma|H_1|0\alpha\rangle^{(0)}\frac{1}{E^{(0)}_0-E^{(0)}_d}-E^{(2)}_0\delta_{\alpha\alpha'}\Big\}=0,
$$

where $c_\alpha$ gives the perturbed eigenstate coeff. $\Rightarrow$ effective eigenfunction; the corresponding $H_{\mathrm{eff}}$ matrix element is

$$
{}^{(0)}\langle0\alpha'|\,H_1\sum_{d,\gamma}^{d\neq0}\frac{|d\gamma\rangle^{(0)}\,{}^{(0)}\langle d\gamma|}{E^{(0)}_0-E^{(0)}_d}\,H_1|0\alpha\rangle^{(0)}=-\frac1U\,{}^{(0)}\langle0\alpha'|H_1^2|0\alpha\rangle^{(0)} .
$$

Pulling out the denominator: $E^{(0)}_0-E^{(0)}_1=-U$, $U=E^{(0)}_1-E^{(0)}_0$; the $d=0$ term in the sum does not contribute either.

Let $P_0$ be the projection onto the $d=0$ states, $P_0=\sum_\alpha|0\alpha\rangle^{(0)}\,{}^{(0)}\langle0\alpha|$:

$$
H_{\mathrm{eff}}=P_0\Big(-\frac{H_1^2}{U}\Big)P_0 .
$$

Substituting $H_1$:

$$
H_{\mathrm{eff}}=-\frac1UP_0\Big(\sum_{ij\sigma}^{i\neq j}\ \sum_{mn\sigma'}^{m\neq n}T_{ij}T_{mn}\,a^\dagger_{i\sigma}a_{j\sigma}a^\dagger_{m\sigma'}a_{n\sigma'}\Big)P_0 .
$$

$a^\dagger_{i\sigma}a_{j\sigma}a^\dagger_{m\sigma'}a_{n\sigma'}$ must stay within the $d=0$ subspace both before and after acting, so we must have $i=n$, $j=m$:

$$
\begin{aligned}
\Rightarrow\ H_{\mathrm{eff}}&=-\frac1UP_0\Big(\sum_{ij\sigma\sigma'}^{i\neq j}T_{ij}T_{ji}\,a^\dagger_{i\sigma}a_{j\sigma}a^\dagger_{j\sigma'}a_{i\sigma'}\Big)P_0\\
&=-\frac1UP_0\Big(\sum_{ij\sigma\sigma'}^{i\neq j}|T_{ij}|^2\,a^\dagger_{i\sigma}a_{i\sigma'}\big(\delta_{\sigma\sigma'}-a^\dagger_{j\sigma'}a_{j\sigma}\big)\Big)P_0 &&\text{(commutation relation)}\\
&=-\frac1UP_0\Big(\sum_{ij\sigma}^{i\neq j}|T_{ij}|^2\big(n_{i\sigma}-n_{i\sigma}n_{j\sigma}-a^\dagger_{i\sigma}a_{i-\sigma}a^\dagger_{j-\sigma}a_{j\sigma}\big)\Big)P_0 &&\text{($\sigma=\sigma'$ \& $\sigma=-\sigma'$)}.
\end{aligned}
$$

Spin operator: $S^z_i=\frac12\sum_\sigma z_\sigma n_{i\sigma}$ ($z_\uparrow=+1$, $z_\downarrow=-1$), $S^\sigma_i=a^\dagger_{i\sigma}a_{i-\sigma}$. Substituting the definitions:

$$
\begin{aligned}
P_0\big(S^z_iS^z_j\big)P_0&=\frac14\sum_{\sigma\sigma'}z_\sigma z_{\sigma'}P_0(n_{i\sigma}n_{j\sigma'})P_0\\
&=\frac14\sum_\sigma\Big\{\underbrace{P_0(n_{i\sigma}n_{j\sigma})P_0}_{\sigma=\sigma'}-\underbrace{P_0(n_{i\sigma}n_{j-\sigma})P_0}_{\sigma=-\sigma'}\Big\}\\
&=\frac14\sum_\sigma\Big\{P_0(n_{i\sigma}n_{j\sigma})P_0-P_0\big[n_{i\sigma}(1-n_{j\sigma})\big]P_0\Big\} &&\text{(in the }d=0\text{ subspace)}\\
&=\frac12P_0\Big\{\sum_\sigma n_{i\sigma}n_{j\sigma}\Big\}P_0-\frac14P_0\Big\{\sum_\sigma n_{i\sigma}\Big\}P_0\\
&=\frac12P_0\Big\{\sum_\sigma n_{i\sigma}n_{j\sigma}\Big\}P_0-\frac14P_0^2 &&\text{(}d=0\Rightarrow\textstyle\sum_\sigma n_{i\sigma}=1\text{)}.
\end{aligned}
$$

$$
\begin{aligned}
\Rightarrow\ &P_0\Big\{\sum_\sigma n_{i\sigma}n_{j\sigma}\Big\}P_0=P_0\Big\{2S^z_iS^z_j+\tfrac12\Big\}P_0,\\
\Rightarrow\ &P_0\Big\{\sum_\sigma a^\dagger_{i\sigma}a_{i-\sigma}a^\dagger_{j-\sigma}a_{j\sigma}\Big\}P_0=P_0\Big\{\sum_\sigma S^\sigma_iS^{-\sigma}_j\Big\}P_0=P_0\big\{2S^x_iS^x_j+2S^y_iS^y_j\big\}P_0,
\end{aligned}
$$

where $S^+_i=S^x_i+iS^y_i$, $S^-_j=S^x_j-iS^y_j$. Altogether we have

> **[Effective Hamiltonian of the half-filled Hubbard model]**
> 
> $$H_{\mathrm{eff}}=P_0\Big\{\sum_{ij}^{i\neq j}\frac{|T_{ij}|^2}{U}\big(2\vec S_i\cdot\vec S_j-\tfrac12\big)\Big\}P_0 .$$
>
> Setting $J_{ij}=-2\dfrac{|T_{ij}|^2}{U}<0$, it is equivalent to the Heisenberg Model:
> 
> $$\mathcal H_H=-\sum_{ij}J_{ij}\,\vec S_i\cdot\vec S_j,\qquad \text{in general } T_{ij}\neq0 \text{ for } \langle ij\rangle .$$
>

- $H_0$: each site has 1 spin pointing in an arbitrary direction $\Rightarrow$ GS;

- $H_1$: virtual hopping between n.n. lowers the energy $\Rightarrow$ **AFM**.

Moreover, $J_{ij}=-2|T_{ij}|^2/U<0$ also gives an AFM Ground State.

## References

1. Wolfgang Nolting. *Fundamentals of Many-body Physics: Principles and Methods*. Berlin: Springer, 2009. Ch. 4.1 (Electrons in solids).
