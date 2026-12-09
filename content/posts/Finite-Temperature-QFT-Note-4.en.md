---
title: "😰Finite-Temperature QFT Note (4) | Dirac Field and Vector Field"
date: 2022-02-14T20:04:55+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Happy Lunar New Year, everyone～ and happy start of the semester～

<!--more-->

This installment finishes the imaginary-time path integral for the Dirac field and the vector field.

The path integral of the Dirac field requires Grassmann numbers, and the periodic boundary conditions of the bosonic-field imaginary-time path integral have to be replaced by antiperiodic ones, which leads to the fermionic Matsubara sum.

The bosonic vector field comes in a massive and a massless version. For the massless electromagnetic field, because of local gauge invariance, the path integral has to take into account the redundancy of fields that are equivalent under gauge transformations. In this note we fix this freedom with the axial gauge and then generalize to arbitrary gauge conditions, which yields the correct spin degeneracy. We can also generalize these results to Non-Abelian Gauge Fields

Here are the notes:

**Handwritten original (PDF):** [ftqft_04_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_04/ftqft_04_handwritten.pdf)

**LaTeX typeset version (PDF):** [ftqft_04_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_04/ftqft_04_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/467414194>

---

## 2.5　Dirac Field

Lagrangian Density:

$$
\mathcal L_0=\bar\psi(i\not\partial-m)\psi,\qquad \bar\psi\equiv\psi^\dagger\gamma^0,\qquad \not\partial\equiv\gamma^\mu\partial_\mu .
$$

Dirac Matrix:

$$
\gamma^0=\begin{pmatrix}I_2&\\&-I_2\end{pmatrix},\qquad \gamma^i=\begin{pmatrix}&\sigma_i\\-\sigma_i&\end{pmatrix}.
$$

The corresponding Euler–Lagrange equation gives the **Dirac Equation**:

$$
\partial_\mu\Big(\frac{\partial\mathcal L_0}{\partial(\partial_\mu\bar\psi)}\Big)=\frac{\partial\mathcal L_0}{\partial\bar\psi}
\ \Rightarrow\ (i\not\partial-m)\psi=0,\qquad
\partial_\mu\Big(\frac{\partial\mathcal L_0}{\partial(\partial_\mu\psi)}\Big)=\frac{\partial\mathcal L_0}{\partial\psi}
\ \Rightarrow\ \bar\psi(i\overleftarrow{\not\partial}+m)=0 .
$$

The corresponding canonically conjugate fields are given by

$$
\Pi\equiv\frac{\partial\mathcal L_0}{\partial\dot\psi}=\bar\psi i\gamma^0=i\psi^\dagger,\qquad
\bar\Pi\equiv\frac{\partial\mathcal L_0}{\partial\dot{\bar\psi}}=0
$$

$\Rightarrow$ $\psi^\dagger$ & $\psi$ should be treat independently in the Hamiltonian Formalism.

Hamiltonian density using Legendre transformation:

$$
\begin{aligned}
\mathcal H_0&=\Pi\dot\psi-\mathcal L_0(\bar\psi\to-i\Pi\gamma^0)\\
&=\Pi\dot\psi+i\Pi\gamma^0(i\gamma^0\partial_t+i\vec\gamma\cdot\nabla-m)\psi\\
&=-\Pi(\vec\alpha\cdot\nabla+im\gamma^0)\psi,\qquad \vec\alpha\equiv\gamma^0\vec\gamma .
\end{aligned}
$$

We can replace $\Pi$ by $\bar\psi$, but we must make sure that $\bar\psi$ and $\psi$ are independent in the Path Integral Formalism. Hence

$$
\mathcal H_0=\bar\psi(-i\vec\gamma\cdot\nabla+m)\psi .
$$

## Symmetry and Conserved Charge

$\mathcal L_0$ also has a global $U(1)$ symmetry, i.e. under the

$$
\psi\to\psi'=e^{i\alpha}\psi,\qquad \bar\psi\to\bar\psi'=\bar\psi e^{-i\alpha}
$$

transformation, $\mathcal L_0$ is invariant. By Noether's Theorem, the corresponding **conserved current** is

$$
J^\mu=\bar\psi\gamma^\mu\psi,
$$

conserved charge $\Rightarrow$ $\mathcal N\equiv J^0=\bar\psi\gamma^0\psi=\psi^\dagger\psi$.

## Partition Function $\mathcal Z$

Introducing the chemical potential, we get

$$
\mathcal Z(T,V,\mu)=\mathrm{Tr}\big(e^{-\beta\hat K}\big)=\mathrm{Tr}\big(e^{-\beta(\hat H-\mu\hat N)}\big),
$$

The corresponding Path Integral Form:

> **[Path integral form of the Dirac-field partition function]**
> 
> $$\begin{aligned} \mathcal Z&=\mathcal R\int\mathcal D\Pi\,\mathcal D\psi\,\exp\Big[\int_X\big(\Pi\dot\psi-\mathcal H_0+\mu\mathcal N\big)\Big]\\ &=\mathcal R'\int\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big[\int_X\big(-\bar\psi\gamma^0\partial_\tau\psi-\mathcal H_0+\mu\mathcal N\big)\Big]\\ &=\mathcal R'\int\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big[\int_X\bar\psi(i\not\partial+\mu\gamma^0-m)\psi\Big], \end{aligned} \qquad \int_X\equiv\int_0^\beta d\tau\int_Vd^3\vec x,\quad \dot\psi=i\partial_\tau\psi .$$
>

## Remarks

1.  Similarly, we can introduce an artificial gauge field $A_\mu=(\mu,\vec 0)$ and define the covariant derivative $D_\mu\equiv\partial_\mu-iA_\mu$; then the exponent can be written as

$$
\int_X\bar\psi(i\not\partial+\mu\gamma^0-m)\psi=\int\bar\psi(i\not D-m)\psi .
$$

2.  We have not yet specified the boundary conditions of the $\psi$ & $\bar\psi$ fields in the Path Integral. They are determined by the Grassmann Algebraic Nature of Dirac Field $\Rightarrow$ **corresponding to anti-PBC**:

$$
\psi(0,\vec x)=-\psi(\beta,\vec x),\qquad \bar\psi(0,\vec x)=-\bar\psi(\beta,\vec x).
$$

## Grassmann Algebra Review

**(i) function of Grassmann variables.** $\eta\in\{\text{real Grassmann number}\}$

$$
\Rightarrow\ \{\eta,\eta\}=0\ \Rightarrow\ \eta^2=0 .
$$

then the general function of Grassmann variable can be expressed as

$$
f(\eta)=a+b\eta\qquad \text{{(Taylor expansion)}},\quad a,\,b:\ \text{classical c-numbers}.
$$

Let $\eta_1,\eta_2,\dots,\eta_N$ be $N$ independent Grassmann numbers, then

$$
\{\eta_i,\eta_j\}=0,\qquad i,j=1,2,\dots,N .
$$

$N$-variable Grassmann-valued function:

$$
f(\eta_1,\dots,\eta_N)=a+\sum_{i=1}^Na_i\eta_i+\sum_{i,j=1}^Na_{ij}\eta_i\eta_j+\cdots+b\,\eta_1\cdots\eta_N .
$$

e.g. 2-variable Grassmann-valued function:

$$
f(\eta_1,\eta_2)=a+a_1\eta_1+a_2\eta_2+b\,\eta_1\eta_2 .
$$

Other functions, e.g. the exponential, can be extended to this Grassmann domain via their Taylor expansion,

$$
\text{e.g.}\quad \exp(\eta_1\eta_2)=1+\eta_1\eta_2 .
$$

**(ii) Differentiation of Grassmann variables.**

$$
\begin{aligned}
\text{left side:}\quad&\frac{\partial^L}{\partial\eta_i}(\eta_1\eta_2)=\frac{\partial^L\eta_1}{\partial\eta_i}\eta_2-\frac{\partial^L\eta_2}{\partial\eta_i}\eta_1=\delta_{1i}\eta_2-\delta_{2i}\eta_1,\\
\text{right side:}\quad&\frac{\partial^R}{\partial\eta_i}(\eta_1\eta_2)=\eta_1\frac{\partial^R\eta_2}{\partial\eta_i}-\eta_2\frac{\partial^R\eta_1}{\partial\eta_i}=-\frac{\partial^L}{\partial\eta_i}(\eta_1\eta_2).
\end{aligned}
$$

We adopt the L definition and drop the "L".

Corollary:

$$
\frac{\partial}{\partial\eta_i}\big[\eta_jf(\{\eta\})\big]=\delta_{ij}f(\{\eta\})-\eta_j\frac{\partial f(\{\eta\})}{\partial\eta_i},
$$

Hence

$$
\Big\{\frac{\partial}{\partial\eta_i},\eta_j\Big\}=\delta_{ij}
\ \Rightarrow\ \Big\{\frac{\partial}{\partial\eta_i},\frac{\partial}{\partial\eta_j}\Big\}=0
\ \Rightarrow\ \Big(\frac{\partial}{\partial\eta_i}\Big)^2=0 .
$$

So the derivative with respect to a Grassmann variable is also a Grassmann number.

**(iii) Integration.** Integration over $\eta$ is not the inverse of differentiation. Otherwise

$$
0=\int d\eta\Big(\frac{\partial}{\partial\eta}\Big)^2f(\eta)=\int d\eta\,\frac{\partial}{\partial\eta}\frac{\partial(a+b\eta)}{\partial\eta}=b .
$$

$\Rightarrow$ we require integration to act in the same way as differentiation:

$$
\frac{\partial f(\eta)}{\partial\eta}=b\qquad\&\qquad\int d\eta\,f(\eta)=b ,
$$

Then

$$
\int d\eta=0,\qquad \int\eta\,d\eta=1 .
$$

For multiple integrals:

$$
\begin{aligned}
\text{inner first:}\quad&\int d\eta_1\int d\eta_2(\eta_2\eta_1)=\int d\eta_1\Big(\int d\eta_2\,\eta_2\eta_1\Big)=+1\qquad\text{{we adopt this convention}}\\
\text{outer first:}\quad&\int d\eta_1\int d\eta_2(\eta_2\eta_1)=\int d\eta_2\Big(\int d\eta_1\,\eta_2\eta_1\Big)=-1
\end{aligned}
$$

**(iv) complex conjugate.**

$$
(\eta_1\eta_2)^*=\eta_2^*\eta_1^*=-\eta_1^*\eta_2^*,
$$

Define

$$
\int d\eta^*d\eta\,(\eta\eta^*)=1 .
$$

For the Gaussian Integral:

$$
\begin{aligned}
\int d\eta^*d\eta\,\exp(-\eta^*b\eta)&=\int d\eta^*d\eta\,(1-\eta^*b\eta)\\
&=\int d\eta^*d\eta\,(1+b\eta\eta^*)\\
&=b .
\end{aligned}
$$

For $N$ complex Grassmann variables:

$$
\int\prod_{i=1}^Nd\eta_i^*d\eta_i\,\exp\Big(-\sum_{i,j=1}^N\eta_i^*M_{ij}\eta_j\Big)\equiv\int d\eta^*d\eta\,\exp(-\eta^\dagger M\eta),\qquad
\text{}M\text{ is a Hermitian Matrix}.
$$

Apply a Unitary Transformation to $\eta$:

$$
\begin{aligned}
\prod_{i=1}^N\eta_i'&=\frac{1}{N!}\varepsilon^{ij\cdots l}\eta_i'\cdots\eta_l'\\
&=\frac{1}{N!}\varepsilon^{ij\cdots l}U_{ii'}\eta_{i'}U_{jj'}\eta_{j'}\cdots U_{ll'}\eta_{l'}\\
&=(\det U)\prod_{i=1}^N\eta_i .
\end{aligned}
$$

For a Unitary transformation, $(\det U)(\det U)^*=1$. Let this transformation diagonalize $M$; then

> **[Grassmann Gaussian integral]**
> 
> $$\begin{aligned} \int\prod_{i=1}^Nd\eta_i^*d\eta_i\,\exp\Big(-\sum_{i,j=1}^N\eta_i^*M_{ij}\eta_j\Big) &=\int\prod_{i=1}^Nd\eta_i'^*d\eta_i'\,\exp\Big(-\sum_{i=1}^N\eta_i'^*\lambda_i\eta_i'\Big)\\ &=\prod_{i=1}^N\int d\eta_i'^*d\eta_i'\,\exp(-\lambda_i\eta_i'^*\eta_i') =\prod_{i=1}^N\lambda_i=\det M . \end{aligned}$$
>

## Grassmann Algebra & Fermi Statistics

The fermion creation and annihilation operators satisfy the anticommutation relations

$$
\{a,a^\dagger\}=1,\qquad \hat a|0\rangle=0,\qquad \hat a^\dagger|0\rangle=|1\rangle
$$

$\Rightarrow$ Matrix Representation:

$$
\hat a=\begin{pmatrix}0&0\\1&0\end{pmatrix},\qquad \hat a^\dagger=\begin{pmatrix}0&1\\0&0\end{pmatrix}.
$$

Let $\eta,\eta^*$ be the generators of a 2-d Grassmann Algebra, and assume $\eta,\eta^*$ anticommute with $a,a^\dagger$. Define the **fermionic coherent state** (coherent fermionic state):

$$
{}|\eta\rangle=e^{-\eta a^\dagger}|0\rangle=(1-\eta\hat a^\dagger)|0\rangle=|0\rangle-\eta|1\rangle,
$$

Hence

$$
a|\eta\rangle=\eta|\eta\rangle=\eta|0\rangle .
$$

$$
\langle\eta|=\langle0|e^{-\hat a\eta^*}=\langle0|-\langle1|\eta^*\qquad\text{this is equivalent to }(\eta\hat a)^\dagger=\hat a^\dagger\eta^*\text{}
$$

$$
\langle\eta|0\rangle=\langle0|\eta\rangle=1,\qquad \langle1|\eta\rangle=\langle\eta|1\rangle^*=-\eta,\qquad
\langle\eta|\eta'\rangle=\exp(\eta^*\eta').
$$

Hence

$$
\begin{aligned}
&\int d\eta^*d\eta\,\exp(-\eta^*\eta)\,|\eta\rangle\langle\eta|=|0\rangle\langle0|+|1\rangle\langle1|=1,\\
&\int d\eta^*d\eta\,\exp(-\eta^*\eta)\,\langle-\eta|\hat A|\eta\rangle=\langle0|\hat A|0\rangle+\langle1|\hat A|1\rangle=\mathrm{Tr}(\hat A).
\end{aligned}
$$

## Path Integral for fermionic field

For a Hamiltonian of the form $\hat H=\omega\hat a^\dagger\hat a$,

$$
\mathcal Z=\mathrm{Tr}\,e^{-\beta\hat H}=\int d\eta^*d\eta\,\exp(-\eta^*\eta)\,\langle-\eta|e^{-\beta\hat H}|\eta\rangle .
$$

In the Bosonic case, we inserted, in $[0,\beta]$, $(n+1)$ intervals; correspondingly, in the Fermionic case, we insert the completeness relation

$$
\int d\eta_i^*d\eta_i\,\exp(-\eta_i^*\eta_i)\,|\eta_i\rangle\langle\eta_i|=1 .
$$

Next we compute terms of the form $\langle\eta_i|e^{-\varepsilon\hat H(\hat a^\dagger,\hat a)}|\eta_{i-1}\rangle$:

$$
\begin{aligned}
\langle\eta_i|e^{-\varepsilon\hat H(\hat a^\dagger,\hat a)}|\eta_{i-1}\rangle
&\simeq\langle\eta_i|1-\varepsilon\hat H(\hat a^\dagger,\hat a)|\eta_{i-1}\rangle\\
&=\exp(\eta_i^*\eta_{i-1})\big[1-\varepsilon H(\eta_i^*,\eta_{i-1})\big]\\
&\simeq\exp\big(\eta_i^*\eta_{i-1}-\varepsilon H(\eta_i^*,\eta_{i-1})\big).
\end{aligned}
$$

The Partition Function is then

$$
\mathcal Z=\int d\eta^*d\eta\prod_{i=1}^nd\eta_i^*d\eta_i\,e^{-S(\eta_i^*,\eta_i)},
$$

$$
\begin{aligned}
S(\eta_i^*,\eta_i)={}&\eta^*(\eta_n+\eta)+\eta_n^*(\eta_n-\eta_{n-1})+\cdots+\eta_1^*(\eta_1-\eta)\\
&+\varepsilon H(-\eta^*,\eta_n)+\varepsilon H(\eta_n^*,\eta_{n-1})+\cdots+\varepsilon H(\eta_1^*,\eta).
\end{aligned}
$$

Introduce the antiperiodic boundary condition $\eta_0=\eta$, $\eta_{n+1}=-\eta$; then

$$
S(\eta_i^*,\eta_i)=\sum_{i=1}^{n+1}\eta_i^*(\eta_i-\eta_{i-1})+\varepsilon\sum_{i=1}^{n+1}H(\eta_i^*,\eta_{i-1}).
$$

Take the continuum limit $n\to\infty$, $\varepsilon\to0$:

> **[Imaginary-time path integral for fermions]**
> 
> $$\mathcal Z=\int_{\text{anti-PBC}}\mathcal D\eta^*\mathcal D\eta\,\exp\Big\{\int_0^\beta d\tau\big[-\eta^*\partial_\tau\eta-H(\eta^*,\eta)\big]\Big\},$$
>
> anti-PBC requires the paths summed over to satisfy $\eta(0)=-\eta(\beta)$, $\eta^*(0)=-\eta^*(\beta)$.
>

## From 0 Dimensions to 3 Dimensions, i.e. QFT's Path Integral

For the Dirac Field, each $\vec x$ index corresponds to one Fermionic mode, so the Dirac Field's partition function is

$$
\mathcal Z_0=\int_{\text{anti-PBC}}\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big\{\int_X\bar\psi(i\not\partial+\mu\gamma^0-m)\psi\Big\},
$$

This functional integral runs over the Grassmann functions $\psi(\tau,\vec x)$ & $\bar\psi(\tau,\vec x)$ with anti-PBC:

$$
\psi(0,\vec x)=-\psi(\beta,\vec x),\qquad \bar\psi(0,\vec x)=-\bar\psi(\beta,\vec x).
$$

## Fermionic Matsubara Mode

For anti-PBC, we can use the corresponding Fourier Transformation

$$
\begin{aligned}
\psi(\tau,\vec x)&=\frac{1}{\sqrt V}\sum_{n=-\infty}^{+\infty}\sum_{\vec k}e^{i\omega_n\tau+i\vec k\cdot\vec x}\,\tilde\psi(\omega_n,\vec k),\\
\bar\psi(\tau,\vec x)&=\frac{1}{\sqrt V}\sum_{n=-\infty}^{+\infty}\sum_{\vec k}e^{-i\omega_n\tau-i\vec k\cdot\vec x}\,\tilde{\bar\psi}(\omega_n,\vec k),
\end{aligned}
\qquad\text{anti-PBC on }\tau\text{-axis shows up in the Matsubara}
$$

The corresponding short notation:

$$
\psi(X)=\frac{1}{\sqrt V}\sum_Ke^{-iK\cdot X}\psi_K,\qquad \bar\psi(X)=\frac{1}{\sqrt V}\sum_Ke^{iK\cdot X}\bar\psi_K .
$$

$1/\sqrt V$ makes $\psi_K,\bar\psi_K$ dimensionless:

$$
[\mathcal L_0]=\mathrm{MeV}^4,\qquad [\bar\psi]=[\psi]=\mathrm{MeV}^{3/2}.
$$

$$
\text{anti-PBC}\ \Rightarrow\ \omega_n=(2n+1)\pi/\beta=(2n+1)\pi T,\quad n\in\mathbb Z\qquad\text{(Fermionic Matsubara Mode)}
$$

## Partition Function of Free Dirac Field

$$
\mathcal Z_0=\int_{\text{anti-PBC}}\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big[\int_X\bar\psi(i\not\partial+\mu\gamma^0-m)\psi\Big].
$$

The exponent:

$$
\begin{aligned}
\int_X\bar\psi(i\not\partial+\mu\gamma^0-m)\psi
&=\frac1V\sum_{K,Q}\bar\psi_K(\not Q+\mu\gamma^0-m)\psi_Q\int_Xe^{i(K-Q)\cdot X}\\
&=\frac1V\sum_{K,Q}\bar\psi_K(\not Q+\mu\gamma^0-m)\psi_Q\,\frac VT\delta^{(4)}_{K,Q}\\
&=-\sum_{K,Q}\bar\psi_KD_{K,Q}\psi_Q ,
\end{aligned}
$$

Here we used the orthonormality and completeness relations of the Fermionic Matsubara freq.; the last step is written as a quadratic form in the frequencies, because we are more familiar with the Grassmann integral with quadratic exponent. Here

$$
D_{K,Q}\equiv\frac{S_0^{-1}(K)}{T}\delta^{(4)}_{K,Q},\qquad S_0^{-1}(K)\equiv m-\not K-\mu\gamma^0 ,
$$

$S_0^{-1}(K)$: inverse of thermal propagator of the free Dirac field in freq. space.

Hence, using the Grassmann Integral

$$
\mathcal Z_0=\int\prod_Kd\bar\psi_Kd\psi_K\,\exp\Big(-\sum_{K,Q}\bar\psi_KD_{K,Q}\psi_Q\Big)
=\det_{K,4\times4}D=\prod_K\det_{4\times4}\Big[\frac{S_0^{-1}(K)}{T}\Big].
$$

Computing the determinant in the internal Dirac space:

$$
\det_{2N\times2N}\begin{pmatrix}A&B\\C&D\end{pmatrix}=\det_{N\times N}(AD-BD^{-1}CD),
$$

Hence

$$
\begin{aligned}
\det_{4\times4}\Big(\frac{S_0^{-1}(K)}{T}\Big)&=\det_{4\times4}\Big(\frac{m-\not K-\mu\gamma^0}{T}\Big)\\
&=\det_{4\times4}\begin{pmatrix}\dfrac{m-k_0-\mu}{T}I_2&\dfrac1T\vec k\cdot\vec\sigma\\[2mm]-\dfrac1T\vec k\cdot\vec\sigma&\dfrac{m+k_0+\mu}{T}I_2\end{pmatrix}
\qquad\text{using the explicit representation of }\gamma_\mu\text{}\\
&=\det_{2\times2}\Big[\frac{m^2-(k_0+\mu)^2}{T^2}I_2+\frac{1}{T^2}(\vec k\cdot\vec\sigma)^2\Big].
\end{aligned}
$$

Using $(\vec k\cdot\vec\sigma)^2=\vec k^2I_2$ we get

$$
\det_{4\times4}\Big[\frac{S_0^{-1}(K)}{T}\Big]=\Big[\frac{m^2-(k_0+\mu)^2+\vec k^2}{T^2}\Big]^2=\Big(\frac{E_{\vec k}^2-(k_0+\mu)^2}{T^2}\Big)^2,
$$

$$
\mathcal Z_0=\prod_K\Big[\frac{E_{\vec k}^2-(k_0+\mu)^2}{T^2}\Big]^2 .
$$

## The Matsubara Sum in $\ln\mathcal Z_0$

First compute the product of the $K$ and $-K$ terms **(rearranged into the (anti-)particle form with $\pm\mu$)**:

$$
\begin{aligned}
&\big[E_{\vec k}^2-(k_0+\mu)^2\big]\big[E_{\vec k}^2-(-k_0+\mu)^2\big]\\
&=\big[E_{\vec k}^2-(k_0+\mu)^2\big]\big[E_{\vec k}^2-(k_0-\mu)^2\big]\\
&=(E_{\vec k}^2-\mu^2-k_0^2)^2-4\mu^2k_0^2\qquad\text{}k_0=i\omega_n\text{}\\
&=(E_{\vec k}^2-\mu^2+\omega_n^2)^2+4\mu^2\omega_n^2\\
&=\omega_n^4+\omega_n^2\big[(E_{\vec k}-\mu)^2+(E_{\vec k}+\mu)^2\big]+(E_{\vec k}-\mu)^2(E_{\vec k}+\mu)^2\\
&=\big[\omega_n^2+(E_{\vec k}-\mu)^2\big]\big[\omega_n^2+(E_{\vec k}+\mu)^2\big].
\end{aligned}
$$

This result is invariant under the transformation $\mu\to-\mu$.

$$
\begin{aligned}
\mathcal Z_0&=\prod_{(K,-K)}\Big[\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big]^2\Big[\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big]^2
=\prod_K\Big[\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big]\Big[\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big],\\
\ln\mathcal Z_0&=\sum_K\Big\{\ln\Big[\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big]+\ln\Big[\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big]\Big\}.
\end{aligned}
$$

This is similar to the Bosonic field, but there are several differences:

1.  **sign (for bosons it is "$-$");**

2.  **additional factor "2" (for bosons it is $\frac12$, while for spin-$\frac12$ it is $2\times\frac12$);**

3.  **in $K$, $k_0=i\omega_n=i(2n+1)\pi T$ takes the Fermion Matsubara freq.**

## Matsubara Sum (the Part That Can Finally Be Simplified Analytically)

$$
\begin{aligned}
\ln\frac{\omega_n^2+(E_{\vec k}\mp\mu)^2}{T^2}&=\ln\Big[(2n+1)^2\pi^2+\Big(\frac{E_{\vec k}\mp\mu}{T}\Big)^2\Big]\\
&=2\int_1^{(E_{\vec k}\mp\mu)/T}dx\,\frac{x}{(2n+1)^2\pi^2+x^2}+\ln\big[(2n+1)^2\pi^2+1\big],
\end{aligned}
$$

The last term, after $\sum_n$, is a thermodynamically irrelevant divergent term; the first term corresponds to the sum

$$
\sum_{n=-\infty}^{+\infty}\frac{1}{(2n+1)^2\pi^2+x^2}.
$$

**Method 1: write down the analytic expression of the sum $\sum$ directly.** From

$$
\sum_{n=1}^{\infty}\frac{1}{(2n-1)^2+x^2}=\frac{\pi}{4x}\tanh\frac{\pi x}{2}
$$

we get

$$
\sum_{n=-\infty}^{+\infty}\frac{1}{(2n+1)^2\pi^2+x^2}=\frac1x\Big(\frac12-\frac{1}{e^x+1}\Big)\qquad\text{fermionic!}
$$

**Method 2: Residue Theorem** (see the lecture notes).

Hence

$$
\begin{aligned}
\sum_n\ln\frac{\omega_n^2+(E_{\vec k}\mp\mu)^2}{T^2}&=\int_1^{(E_{\vec k}\mp\mu)/T}dx\Big(1-\frac{2}{e^x+1}\Big)+C\\
&=\frac{E_{\vec k}\mp\mu}{T}+2\ln\big(1+e^{-(E_{\vec k}\mp\mu)/T}\big)+C'.
\end{aligned}
$$

Hence the grand potential $\Omega_0=-T\ln\mathcal Z_0$:

$$
\Omega_0=-2V\int\frac{d^3\vec k}{(2\pi)^3}\Big[E_{\vec k}+T\ln\big(1+e^{-(E_{\vec k}-\mu)/T}\big)+T\ln\big(1+e^{-(E_{\vec k}+\mu)/T}\big)\Big].
$$

The corresponding net charge density:

$$
n_0=-\frac1V\frac{\partial\Omega_0}{\partial\mu}\Big|_{T,V}=\underbrace{2}_{\text{{spin degeneracy}}}\int\frac{d^3\vec k}{(2\pi)^3}
\Big[\underbrace{\frac{1}{e^{(E_{\vec k}-\mu)/T}+1}}_{\text{particle with }+\mu\text{}}-\underbrace{\frac{1}{e^{(E_{\vec k}+\mu)/T}+1}}_{\text{anti-particle with }-\mu\text{}}\Big].
$$

When $T\ll m$ and $n_0\ll m^3$, we recover the non-relativistic limit $\mu_{\text{NR}}=\mu-m$.

## 2.6　Vector Field (Spin-1)

- massless spin-1 field $\Rightarrow$ EM field;

- massive spin-1 field $\Rightarrow$ electroweak theory ($W$, $Z$ bosons) & phenomenological models of hadrons (vector mesons).

Lagrangian density (the field is the $V^\mu$ field):

$$
\mathcal L_0=\underbrace{-\frac14F_{\mu\nu}F^{\mu\nu}}_{\text{has gauge invariance}}+\underbrace{\frac12m^2V_\mu V^\mu}_{\text{no gauge invariance when massive}},
$$

Field strength tensor $F^{\mu\nu}\equiv\partial^\mu V^\nu-\partial^\nu V^\mu$. Using

$$
\frac{\partial\mathcal L_0}{\partial(\partial_\mu V_\nu)}=-F^{\mu\nu},
$$

the corresponding equation of motion of the field is the Euler–Lagrange Eqn.

$$
\partial_\mu\frac{\partial\mathcal L_0}{\partial(\partial_\mu V_\nu)}=\frac{\partial\mathcal L_0}{\partial V_\nu}
\ \Rightarrow\ \partial_\mu F^{\mu\nu}+m^2V^\nu=0 .
$$

For $m=0$ this becomes Maxwell's equations of electrodynamics. Further expanding with $F^{\mu\nu}=\partial^\mu V^\nu-\partial^\nu V^\mu$, the EOM is

$$
\partial_\mu(\partial^\mu V^\nu-\partial^\nu V^\mu)+m^2V^\nu=0\ \Rightarrow\ (\square+m^2)V^\nu-\partial^\nu(\partial_\mu V^\mu)=0 .
$$

## conjugated field

Define $\dot X\equiv\partial_0X$.

$$
\Pi_\mu\equiv(\Pi_0,\vec\Pi)\equiv\frac{\partial\mathcal L_0}{\partial\dot V^\mu}=-F_{0\mu}=\big(0,\{-\dot V_i+\partial_iV_0\}_{i=1,2,3}\big),
$$

Hence we get

$$
\Pi_0=0,\qquad \vec\Pi=-\nabla V^0-\dot{\vec V}.
$$

$\Pi_0=0$ shows that **$V^0$ is not an independent degree of freedom** (Gauge d.o.f.) $\Rightarrow$ A massive vector field has 3 d.o.f., corresponding to the 3 spin/polarization states $+1,0,-1$, parameterized as $\vec V$ of the 4-vector $V^\mu$.

## The $V^\mu$ Field's $V^0$ Component

From the equation of motion $\partial_\mu F^{\mu\nu}+m^2V^\nu=0$:

$$
\partial_\nu\partial_\mu F^{\mu\nu}+m^2\partial_\nu V^\nu=0,\qquad\text{from }F^{\mu\nu}=-F^{\nu\mu}\text{ we get }m^2\partial_\mu V^\mu=0 .
$$

Although this condition can be used to eliminate $V^0$, $\partial_\mu V^\mu=\partial_tV^0+\nabla\cdot\vec V=0$ still requires an integration over time to obtain $V^0$ $\Rightarrow$ non-local expression.

This can be resolved with the 0 component of the EOM:

$$
m^2V^0=-\partial_\mu F^{\mu0}=-\partial_iF^{i0}=-\partial_iF_{0i}=-\nabla\cdot\vec\Pi,
$$

Hence

$$
V^0=-\frac{1}{m^2}\nabla\cdot\vec\Pi .
$$

In the Hamiltonian formalism, the 3 components of $\vec\Pi$ & the 3 components of $\vec V$ are the independent components. Let $V^0=-\frac{1}{m^2}\nabla\cdot\vec\Pi$, so that $V^0$ is determined by the 3 independent components of $\vec\Pi$; we thereby **obtain a field theory described only by independent field components**.

## Hamiltonian Density

As in electrodynamics, write $-\frac14F^{\mu\nu}F_{\mu\nu}=\frac12(\vec E^2-\vec B^2)$, where

$$
\vec E=-\nabla V^0-\dot{\vec V}\equiv\vec\Pi,\qquad B^i=-\frac12\varepsilon^{ijk}F^{jk}.
$$

Hence (expressed in terms of the available independent components)

$$
\begin{aligned}
\mathcal H_0&=\big(\Pi_\mu\dot V^\mu-\mathcal L_0\big)\Big|_{\dot{\vec V}=-\vec\Pi-\nabla V^0,\ V^0=-\nabla\cdot\vec\Pi/m^2}\\
&=\big(-\vec\Pi\cdot\dot{\vec V}-\mathcal L_0\big)\Big|_{\dot{\vec V}=-\vec\Pi-\nabla V^0,\ V^0=-\nabla\cdot\vec\Pi/m^2}\\
&=\vec\Pi^2-\frac{1}{m^2}\vec\Pi\cdot\nabla(\nabla\cdot\vec\Pi)-\frac12(\vec\Pi^2-\vec B^2)-\frac{m^2}{2}\Big[\frac{1}{m^4}(\nabla\cdot\vec\Pi)^2-\vec V^2\Big].
\end{aligned}
$$

**Rewrite the 2nd term:**

$$
-\frac{1}{m^2}\vec\Pi\cdot\nabla(\nabla\cdot\vec\Pi)=-\frac{1}{m^2}\underbrace{\nabla\cdot(\vec\Pi\,\nabla\cdot\vec\Pi)}_{\text{surface term}}+\frac{1}{m^2}(\nabla\cdot\vec\Pi)^2 ,
$$

The surface term vanishes upon integration, so **drop it**. Hence

$$
\mathcal H_0=\frac12\Big[\vec\Pi^2+\frac{1}{m^2}(\nabla\cdot\vec\Pi)^2+\vec B^2+m^2\vec V^2\Big].
$$

## Imaginary-Time Path Integral

The neutral vector field has no conserved charge, so no chemical potential $\mu$ can be introduced. Compute $\mathcal Z_0=\mathrm{Tr}\,e^{-\beta\hat H_0}$ with the Imaginary-Time Path Integral:

$$
\mathcal Z_0=\mathcal R\int_{\text{PBC}}\mathcal D\vec\Pi\,\mathcal D\vec V\,\exp\Big(\int_X\big(-\vec\Pi\cdot\dot{\vec V}-\mathcal H_0\big)\Big).
$$

Again compute with the Fourier Transform:

$$
\vec V(X)=\frac{1}{\sqrt{TV}}\sum_Ke^{-iK\cdot X}\vec V_K,\qquad \vec\Pi(X)=\sqrt{\frac TV}\sum_Ke^{-iK\cdot X}\vec\Pi_K .
$$

Using

$$
\vec B^2=\frac14\epsilon^{nij}\epsilon^{nlm}F^{ij}F^{lm}=\frac12F^{ij}F^{ij}=(\partial^iV^j-\partial^jV^i)\partial^iV^j
$$

to compute the integral in the exponent:

$$
\begin{aligned}
\int_X\big(-\vec\Pi\cdot\dot{\vec V}-\mathcal H_0\big)=\sum_{K,Q}\Big[&-\frac1V\vec\Pi_K\underbrace{(-iq_0)}_{\text{{from the time derivative}}}\cdot\vec V_Q-\frac{T}{2V}\vec\Pi_K\cdot\vec\Pi_Q
+\frac{T}{2m^2V}\vec\Pi_K\cdot\vec k\vec q\cdot\vec\Pi_Q\\
&-\frac{m^2}{2TV}\vec V_K\cdot\vec V_Q+\frac{1}{2TV}(k^iV_K^j-k^jV_K^i)q^iV_Q^j\Big]\frac VT\delta^{(4)}_{K,-Q}
\end{aligned}
$$

**Written more compactly:**

$$
=-\frac12\sum_K\Big[\vec\Pi_K\cdot\overleftrightarrow M(\vec k)\cdot\vec\Pi_{-K}+2i\frac{k_0}{T}\vec\Pi_K\cdot\vec V_{-K}+\vec V_K\cdot\overleftrightarrow N^{-1}(\vec k)\cdot\vec V_{-K}\Big],
$$

$$
\overleftrightarrow M(\vec k)\equiv I_3+\frac{\vec k\vec k}{m^2},\qquad \overleftrightarrow N^{-1}(\vec k)\equiv\frac{E_{\vec k}^2}{T^2}I_3-\frac{\vec k\vec k}{T^2}
$$

(This works when $m^2\neq0$! i.e. for a massive Vector field)

Shift the $\vec\Pi$ field so that the Gaussian Integral over the $\vec\Pi$ field can be **integrated out first** (completing the square; this gives a thermodynamically irrelevant constant):

$$
\begin{aligned}
\vec\Pi_K\to\vec\Pi_K'&=\vec\Pi_K-i\frac{k_0}{T}\overleftrightarrow M^{-1}(\vec k)\cdot\vec V_K\\
&=\vec\Pi_K-i\frac{k_0}{T}\vec V_K\cdot\overleftrightarrow M^{-1}(\vec k).
\end{aligned}
$$

Hence

$$
\text{exponent}=-\frac12\sum_K\Big\{\vec\Pi_K'\cdot\overleftrightarrow M(\vec k)\cdot\vec\Pi_{-K}'+\vec V_K\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]\cdot\vec V_{-K}\Big\}.
$$

Similarly, change integration variables and turn the integral over the $\mathcal D\vec\Pi\,\mathcal D\vec V$ fields into an integral over independent Fourier modes. Not all Fourier modes are independent: **the Vector field is real $\Rightarrow$** so $\vec\Pi_0$ and $\vec V_0$ are real-valued, and

$$
\mathrm{Re}\,\vec\Pi_K'=\mathrm{Re}\,\vec\Pi_{-K}',\quad \mathrm{Im}\,\vec\Pi_K'=-\mathrm{Im}\,\vec\Pi_{-K}',\qquad
\mathrm{Re}\,\vec V_K'=\mathrm{Re}\,\vec V_{-K}',\quad \mathrm{Im}\,\vec V_K'=-\mathrm{Im}\,\vec V_{-K}',
$$

The "$'$" denotes the shifted fields.

$$
\text{exponent}=-\frac12\sum_K\Big\{\underbrace{\vec\Pi_K'\cdot\overleftrightarrow M(\vec k)\cdot\vec\Pi_{-K}'}+\underbrace{\vec V_K\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]\cdot\vec V_{-K}}\Big\},
$$

both expressed in terms of independent components:

$$
\begin{aligned}
\vec\Pi_K'\cdot\overleftrightarrow M(\vec k)\cdot\vec\Pi_{-K}'&=\mathrm{Re}\,\vec\Pi_K'\cdot\overleftrightarrow M\cdot\mathrm{Re}\,\vec\Pi_K'+\mathrm{Im}\,\vec\Pi_K'\cdot\overleftrightarrow M\cdot\mathrm{Im}\,\vec\Pi_K',\\
\vec V_K\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]\cdot\vec V_{-K}
&=\mathrm{Re}\,\vec V_K\cdot\Big[\overleftrightarrow N^{-1}-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}\Big]\cdot\mathrm{Re}\,\vec V_K\\
&\quad+\mathrm{Im}\,\vec V_K\cdot\Big[\overleftrightarrow N^{-1}-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}\Big]\cdot\mathrm{Im}\,\vec V_K .
\end{aligned}
$$

and the Partition Function is (up to an irrelevant constant)

$$
\begin{aligned}
\mathcal Z_0={}&\int d\vec\Pi_0\,d\vec V_0\,\exp\Big[-\frac12\vec\Pi_0\cdot\overleftrightarrow M(0)\cdot\vec\Pi_0-\frac12\vec V_0\cdot\overleftrightarrow N^{-1}\cdot\vec V_0\Big]\\
&\times\prod_{K>0}\int d\,\mathrm{Re}\,\vec\Pi_K\,\exp\big[-\mathrm{Re}\,\vec\Pi_K\cdot\overleftrightarrow M(\vec k)\cdot\mathrm{Re}\,\vec\Pi_K\big]\\
&\times\prod_{K>0}\int d\,\mathrm{Im}\,\vec\Pi_K\,\exp\big[-\mathrm{Im}\,\vec\Pi_K\cdot\overleftrightarrow M(\vec k)\cdot\mathrm{Im}\,\vec\Pi_K\big]\\
&\times\prod_{K>0}\int d\,\mathrm{Re}\,\vec V_K\,\exp\Big\{-\mathrm{Re}\,\vec V_K\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]\cdot\mathrm{Re}\,\vec V_K\Big\}\\
&\times\prod_{K>0}\int d\,\mathrm{Im}\,\vec V_K\,\exp\Big\{-\mathrm{Im}\,\vec V_K\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]\cdot\mathrm{Im}\,\vec V_K\Big\}.
\end{aligned}
$$

Complete the Gaussian Integral:

$$
\begin{aligned}
\mathcal Z_0&=\Big\{\det_{3\times3}\big[\overleftrightarrow M(0)\cdot\overleftrightarrow N^{-1}(0)\big]\Big\}^{-1/2}
\times\prod_{K>0}\Big\{\det_{3\times3}\Big[\overleftrightarrow M(\vec k)\cdot\Big(\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big)\Big]\Big\}^{-1}\\
&=\prod_K\Big\{\det_{3\times3}\Big[\overleftrightarrow M(\vec k)\cdot\Big(\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big)\Big]\Big\}^{-1/2}
\end{aligned}
$$

**(Using that the $K>0$ and $K<0$ parts give the same integral, we may just write it as 2 times one of them.)**

$$
\begin{aligned}
&\overleftrightarrow M(\vec k)\cdot\Big(\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big),\qquad
\overleftrightarrow M(\vec k)\equiv I_3+\frac{\vec k\vec k}{m^2},\quad \overleftrightarrow N^{-1}(\vec k)\equiv\frac{E_{\vec k}^2}{T^2}I_3-\frac{\vec k\vec k}{T^2}\\
&=\Big[\Big(I_3+\frac{\vec k\vec k}{m^2}\Big)\cdot\Big(\frac{E_{\vec k}^2}{T^2}I_3-\frac{\vec k\vec k}{T^2}\Big)\Big]-\frac{k_0^2}{T^2}\underbrace{I_3}_{\text{}\overleftrightarrow M\cdot\overleftrightarrow M^{-1}\text{}}\\
&=\frac{E_{\vec k}^2}{T^2}I_3+\underbrace{\frac{E_{\vec k}^2}{T^2}\frac{\vec k\vec k}{m^2}-\frac{\vec k\vec k}{m^2}\frac{\vec k^2}{T^2}-\frac{\vec k\vec k}{T^2}}_{\text{}=\frac{\vec k\vec k}{m^2T^2}(E_{\vec k}^2-\vec k^2-m^2)=0\text{}}-\frac{k_0^2}{T^2}I_3
=\frac{E_{\vec k}^2-k_0^2}{T^2}I_3 .
\end{aligned}
$$

Hence

> **[Massive vector field]**
> 
> $$\mathcal Z_0=\prod_K\Big(\frac{\omega_n^2+E_{\vec k}^2}{T^2}\Big)^{-3/2},\qquad \ln\mathcal Z_0=-\frac32\sum_K\ln\frac{\omega_n^2+E_{\vec k}^2}{T^2},$$
> 
> $$p_0=-\underbrace{3}_{\text{spin degeneracy 3}}\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{E_{\vec k}}{2}+T\ln\big(1-e^{-E_{\vec k}/T}\big)\Big].$$
>

**Here $\omega_n=2\pi nT$ is the boson Matsubara freq.; by analogy with the scalar field result, we obtain the pressure $p_0$.**

## Remarks

- This is not simply putting in a spin degeneracy factor 3. Here we find that the integral over the conjugated field does not give an irrelevant constant as for the scalar field before, but the determinant of $\overleftrightarrow M(\vec k)$; **only after combining it with the $V$-field result do we get the correct result.**

- Letting $m\to0$ does not give the photon gas result, because for $m=0$ the system has gauge invariance; one has to redo the calculation carefully, which gives spin degeneracy 2.

- **Another way to compute the massive vector field is to consider** the Stueckelberg Lagrangian:

$$
\mathcal L_0=-\frac14F_{\mu\nu}F^{\mu\nu}+\frac12m^2V_\mu V^\mu-\frac\lambda2(\partial_\mu V^\mu)^2,
$$

same form as the gauge-fixing term in electrodynamics, so all four components of $\Pi_\mu$ and $V^\mu$ carry d.o.f., and the corresponding result is

$$
\ln\mathcal Z_0=-\frac32\sum_K\ln\frac{\omega_n^2+E_{\vec k}^2}{T^2}-\frac12\sum_K\ln\frac{\omega_n^2+E_{\vec k,\lambda}^2}{T^2}, \qquad
    E_{\vec k,\lambda}=\sqrt{\vec k^2+m^2/\lambda},
$$

For $\lambda\to0$, the boson introduced becomes too heavy and its effect can be neglected.

## EM Field

$$
\mathcal L_0=-\frac14F_{\mu\nu}F^{\mu\nu},\qquad F^{\mu\nu}\equiv\partial^\mu A^\nu-\partial^\nu A^\mu ,
$$

Here $A$ is, at $m=0$, just $V$; in electrodynamics it is more customary to use $A$. The corresponding Euler–Lagrange Eqn. of the field is

$$
\partial_\mu\frac{\partial\mathcal L_0}{\partial(\partial_\mu A_\nu)}=\frac{\partial\mathcal L_0}{\partial A_\nu}\ \Rightarrow\ \partial_\mu F^{\mu\nu}=0\qquad\text{{these are Maxwell's equations}}
$$

**canonically conjugated field:**

$$
\Pi_\mu\equiv(\Pi_0,-\vec\Pi)\equiv\frac{\partial\mathcal L_0}{\partial\dot A^\mu}=-F_{0\mu}=(0,-\vec E),
$$

Hence $\Pi_0=0$, $\vec\Pi=\vec E$.

$$
\Pi_0=0\ \Rightarrow\ A^0\text{ is not an independent physical quantity}\ \Rightarrow\ \vec A\text{ must also have one non-independent component}\ \Rightarrow\ \text{2 indep.\ d.o.f.}
$$

These correspond to the 2 independent polarization directions of the electromagnetic field; the longitudinal d.o.f. disappears because of gauge invariance.

**Gauge Invariance:** $\mathcal L_0$ is invariant under a local $U(1)$ transformation:

$$
A^\mu(X)\to A'^\mu(X)=A^\mu(X)+\partial^\mu\Lambda(X),
$$

We can then choose $\Lambda(X)$ s.t. **$A'^3(X)=0$** (the **axial gauge**). **This can always be done. Given $A^3(X)$, find $\partial^3\Lambda(X)=-\partial_3\Lambda(X)=-A^3(X)$:**

$$
\Lambda(t,x,y,z)=\int_{z_0}^zdz'\,A^3(t,x,y,z')+F(t,x,y).
$$

From now on we assume $A^\mu(X)$ already satisfies the Axial Gauge. Canonical conjugate field:

$$
\Pi_i=-\Pi^i=-E^i=\partial_iA_0-\partial_0A_i=\partial_iA^0+\dot A^i,\qquad i=1,2 .
$$

**Hence Maxwell Eqn. $\partial_\mu F^{\mu\nu}=0$ can be used to eliminate the physical degrees of freedom of $A^0$ and $\Pi_3=-E^3$:**

$$
\nu=0\ \Rightarrow\ \partial_\mu F^{\mu0}=\partial_iF^{i0}=\nabla\cdot\vec E=0\qquad\text{(Gauss's Law)}
$$

$$
\partial_3E^3=-\partial_1E^1-\partial_2E^2=\partial_1\Pi_1+\partial_2\Pi_2 .
$$

Hence

$$
\begin{aligned}
E^3(t,x,y,z)&=\int_{z_0}^zdz'\big[\partial_1\Pi_1(t,x,y,z')+\partial_2\Pi_2(t,x,y,z')\big]+C_E(t,x,y)\\
&\equiv E_3[\Pi_1,\Pi_2],
\end{aligned}
$$

So $E^3$ is a functional defined by the $\Pi_1,\Pi_2$ fields.

$$
E^3=\partial^3A^0-\partial^0A^3=-\partial_3A^0-\underbrace{\partial_0A^3}_{\text{Axial Gauge}}=-\partial_3A^0 .
$$

So the $A^0$ field can be determined:

$$
A^0=-\int_{z_0}^zdz'\,E^3(t,x,y,z')+C_A(t,x,y)=(\text{expanding }E^3)\equiv A^0[\Pi_1,\Pi_2]\qquad\text{also a functional of the }\Pi_1,\Pi_2\text{ fields}
$$

**The constants above**

$$
C_E(t,x,y)=E^3(t,x,y,z_0),\qquad C_A(t,x,y)=A^0(t,x,y,z_1)\qquad\text{{so the gauge is completely fixed}}
$$

Now consider the Hamiltonian in this gauge: $\Pi_0=0$, $\dot A^3=0$. Hence

$$
\begin{aligned}
\mathcal H_0&=\Pi_\mu\dot A^\mu-\mathcal L_0
=\sum_{i=1,2}\Pi_i\dot A^i-\mathcal L_0\Big|_{\dot A^i=\Pi_i-\partial_iA^0,\ i=1,2}\\
&=-\sum_{i=1,2}\Pi^i(-\Pi^i-\partial_iA^0)-\frac12(\Pi_1^2+\Pi_2^2+E_3^2-\vec B^2)\\
&=\frac12(\Pi_1^2+\Pi_2^2)-\frac12E_3^2+\frac12\vec B^2+\sum_{i=1,2}\Pi^i\partial_iA^0 .
\end{aligned}
$$

$$
\sum_{i=1,2}\Pi^i\partial_iA^0\ \xrightarrow{\text{integrate by parts and drop the surface term}}\ -A^0\sum_{i=1,2}\partial_i\Pi^i=-A^0\nabla\cdot\vec\Pi+A^0\partial_3E^3=A^0\partial_3E^3
$$

(the last step uses Gauss's Law $\nabla\cdot\vec\Pi=0$)

$$
A^0\partial_3E^3\longrightarrow-E^3\partial_3A^0=E_3^2 .
$$

Hence

$$
\begin{aligned}
\mathcal H_0&=\frac12(\Pi_1^2+\Pi_2^2)-\frac12E_3^2+\frac12\vec B^2+\sum_{i=1,2}\Pi^i\partial_iA^0\\
&=\frac12(\Pi_1^2+\Pi_2^2)-\frac12E_3^2+\frac12\vec B^2+E_3^2\\
&=\frac12(\vec E^2+\vec B^2).
\end{aligned}
$$

$$
\begin{aligned}
\mathcal Z_0={}&\mathcal R\int\underbrace{\prod_{i=1,2}\mathcal D\Pi_i\,\mathcal DA^i}_{\text{in the axial gauge only }\Pi_1\,\Pi_2\,A^1\,A^2\text{ carry physical d.o.f.}}\\
&\times\exp\Big\{\int_X\Big[\sum_{i=1,2}\Pi_i\dot A^i-\frac12\big(\Pi_1^2+\Pi_2^2+\underbrace{E_3^2[\Pi_1,\Pi_2]}_{\text{expressed as a functional of the }\Pi_1,\Pi_2\text{ fields}}+\vec B^2\big)\Big]\Big\}
\end{aligned}
$$

**These are again shifted Gaussian integrals, which can be computed analytically.** But here $E_3$ is a functional of the $\Pi_1\,\Pi_2$ fields and cannot be computed directly, so we introduce an additional functional integral of the form

$$
1=\int\mathcal D\Pi_3\,\delta\big[\Pi_3+E^3[\Pi_1,\Pi_2]\big].
$$

Hence

$$
\mathcal Z_0=\mathcal R\int\prod_{i=1,2,3}\mathcal D\Pi_i\int\prod_{i=1,2}\mathcal DA^i\,\delta\big[\Pi_3+E^3[\Pi_1,\Pi_2]\big]
\times\exp\Big\{\int_X\Big[\sum_{i=1,2}\Pi_i\dot A^i-\frac12(\vec\Pi^2+\vec B^2)\Big]\Big\}.
$$

But the form $E^3[\Pi_1,\Pi_2]$ is still there; using Gauss's law $\nabla\cdot\vec\Pi=\nabla\cdot\vec E=0$, we convert it into a functional delta function of $\nabla\cdot\vec\Pi$:

$$
\delta[\Pi_3+E^3]=\Big|\det\Big[\frac{\delta(\nabla\cdot\vec\Pi(X))}{\delta\Pi_3(Y)}\Big]\Big|\,\delta[\nabla\cdot\vec\Pi],
$$

$$
\det\Big[\frac{\delta(\nabla\cdot\vec\Pi(X))}{\delta\Pi_3(Y)}\Big]=\det\big[-\partial_3\delta^{(4)}(X-Y)\big]\equiv\det M_{XY} .
$$

$M_{XY}\equiv-\partial_3\delta^{(4)}(X-Y)$ is the **Faddeev–Popov determinant** of QFT, which introduces a contribution that depends on the temperature $T$.

Next introduce a functional integral over the $A^3$ field

$$
1=\int\mathcal DA^3\,\delta[A^3],
$$

Hence

$$
\mathcal Z_0=\mathcal R\int\mathcal D\vec\Pi\,\mathcal D\vec A\,\delta[\nabla\cdot\vec\Pi]\,\delta[A^3]\,\det M_{XY}\,
\exp\Big\{\int_X\Big[-\vec\Pi\cdot\dot{\vec A}-\frac12(\vec\Pi^2+\vec B^2)\Big]\Big\}.
$$

Then write $\delta[\nabla\cdot\vec\Pi]$ as a functional integral:

$$
\begin{aligned}
\delta[\nabla\cdot\vec\Pi]&=\mathcal R'\int\mathcal DA^\tau\,\exp\Big(i\int_XA^\tau\nabla\cdot\vec\Pi\Big)\qquad\text{}A^0=iA^\tau\text{}\\
&=\mathcal R''\int\mathcal DA^0\,\exp\Big(\int_XA^0\nabla\cdot\vec\Pi\Big).
\end{aligned}
$$

Integrate by parts ($A^0\nabla\cdot\vec\Pi\to-\vec\Pi\cdot\nabla A^0$):

$$
\mathcal Z_0=\mathcal R\int\mathcal D\vec\Pi\,\mathcal DA\,\delta[A^3]\,\det M_{XY}\,
\exp\Big[\int_X-\vec\Pi\cdot(\nabla A^0+\dot{\vec A})-\frac12(\vec\Pi^2+\vec B^2)\Big],\qquad\text{}\mathcal DA=\mathcal DA^0\mathcal D\vec A\text{}
$$

With the substitution $\vec\Pi'=\vec\Pi+\nabla A^0+\dot{\vec A}$, we can pull out the Gaussian Integral from the integral:

$$
\begin{aligned}
\mathcal Z_0&=\underbrace{\mathcal R\int\mathcal D\vec\Pi'\,\exp\Big(-\frac12\int_X\vec\Pi'^2\Big)}_{\text{absorbed into a constant}}\times\int\mathcal DA\,\delta[A^3]\,\det M_{XY}\,\exp\Big(\int_X\mathcal L_0\Big)\\
&=\mathcal R'\int\mathcal DA\,\delta[A^3]\,\det M_{XY}\,\exp\Big(\int_X\mathcal L_0\Big),\qquad \mathcal L_0[A]=\frac12(\vec E^2-\vec B^2).
\end{aligned}
$$

Now let us compute blackbody radiation. In the axial gauge, the Lagrangian density is

$$
\begin{aligned}
\mathcal L_0\big|_{A^3=0}&=\frac12\Big[(\nabla A^0+\dot{\vec A})^2-(\partial_2A^3-\partial_3A^2)^2-(\partial_1A^3-\partial_3A^1)^2-(\partial_1A^2-\partial_2A^1)^2\Big]\\
&=\frac12\Big[(\nabla A^0)^2+2(\partial_1A^0)\dot A^1+2(\partial_2A^0)\dot A^2+(\dot A^1)^2+(\dot A^2)^2\\
&\qquad\ -(\partial_3A^2)^2-(\partial_3A^1)^2-(\partial_1A^2-\partial_2A^1)^2\Big]
\end{aligned}
$$

$\to$ after integrating by parts it can be written as

$$
\mathcal L_0\big|_{A^3=0}=-\frac12\begin{pmatrix}A^0&A^1&A^2\end{pmatrix}
\begin{pmatrix}\Delta&\partial_0\partial_1&\partial_0\partial_2\\ \partial_0\partial_1&\partial_0^2-\partial_2^2-\partial_3^2&\partial_1\partial_2\\ \partial_0\partial_2&\partial_1\partial_2&\partial_0^2-\partial_1^2-\partial_3^2\end{pmatrix}
\begin{pmatrix}A^0\\A^1\\A^2\end{pmatrix}.
$$

Fourier Transformation:

$$
A^\mu(X)=\frac{1}{\sqrt{TV}}\sum_Ke^{-iK\cdot X}A^\mu_K,\qquad \mu=\tau,1,2;\qquad \text{$A^0=iA^\tau$, $\partial_0=i\partial_\tau$}
$$

Expressing the spatial integral of $\mathcal L_0$ in terms of Fourier modes, we get

$$
\begin{aligned}
\int_X\mathcal L_0&=-\frac{1}{2T^2}\sum_K\begin{pmatrix}A^\tau_K&A^1_K&A^2_K\end{pmatrix}
\begin{pmatrix}\vec k^2&\omega_nk_x&\omega_nk_y\\ \omega_nk_x&\omega_n^2+\vec k^2-k_x^2&-k_xk_y\\ \omega_nk_y&-k_xk_y&\omega_n^2+\vec k^2-k_y^2\end{pmatrix}
\begin{pmatrix}A^\tau_{-K}\\A^1_{-K}\\A^2_{-K}\end{pmatrix}\\
&=-\frac12\sum_K\vec A_K^{T}\cdot\frac{\overleftrightarrow B(K)}{T^2}\cdot\vec A_{-K},
\end{aligned}
$$

$$
\overleftrightarrow B(K)\equiv\begin{pmatrix}\vec k^2&\omega_nk_x&\omega_nk_y\\ \omega_nk_x&\omega_n^2+\vec k^2-k_x^2&-k_xk_y\\ \omega_nk_y&-k_xk_y&\omega_n^2+\vec k^2-k_y^2\end{pmatrix},\qquad
\vec A_K=\begin{pmatrix}A^\tau\\A^1\\A^2\end{pmatrix}.
$$

When summing over all independent modes, the zero mode $A_0$ and the $A_K$ with $\vec k=0$ should be excluded.

Partition Function:

$$
\mathcal Z_0=\det M_{XY}\int\prod_{n,\vec k\neq0}d\,\mathrm{Re}\,\vec A_K\,d\,\mathrm{Im}\,\vec A_K\,\exp\Big(-\frac12\sum_K\vec A_K^{T}\cdot\frac{\overleftrightarrow B(K)}{T^2}\cdot\vec A_{-K}\Big),
$$

Doing the Gaussian integral gives

$$
\mathcal Z_0=\det M_{XY}\prod_{n,\vec k\neq0}\Big[\det_{3\times3}\frac{\overleftrightarrow B(K)}{T^2}\Big]^{-1/2}.
$$

The determinant

$$
T^6\det_{3\times3}\frac{\overleftrightarrow B(K)}{T^2}=(\omega_n^2+\vec k^2)^2k_z^2,
$$

There is an anisotropic term $k_z^2$, which will be cancelled by the Faddeev–Popov determinant.

The Faddeev–Popov determinant can be expressed as an integral over a Grassmann field. In the axial gauge

$$
\begin{aligned}
\det M_{XY}&=\mathcal R\int\mathcal D\bar\eta\,\mathcal D\eta\,\exp\Big[-\int_{X,Y}\bar\eta(X)M_{XY}\eta(Y)\Big]\\
&=\mathcal R\int\mathcal D\bar\eta\,\mathcal D\eta\,\exp\Big[\int_X\bar\eta(X)\partial_3\eta(X)\Big].
\end{aligned}
$$

The $\eta$ field, spin 0, obeys Bose–Einstein statistics, so we use the imaginary-time path integral with PBC:

$$
\eta(X)=\frac{1}{\sqrt V}\sum_Ke^{-iK\cdot X}\eta_K,\qquad \bar\eta(X)=\frac{1}{\sqrt V}\sum_Ke^{iK\cdot X}\bar\eta_K .
$$

Hence

$$
\int_X\bar\eta(X)\partial_3\eta(X)=\sum_K\bar\eta_K\frac{ik_z}{T}\eta_K ,
$$

$$
\det M_{XY}=\det_{\vec k\neq0}\Big[\frac{-ik_z}{T}\delta_{K,K'}\Big]=\mathcal R\prod_{\vec k\neq0}\frac{k_z}{T}.
$$

Hence

$$
\mathcal Z_0=\mathcal R\prod_{n,\vec k\neq0}\frac{k_z}{T}\Big(\frac{(\omega_n^2+\vec k^2)^2k_z^2}{T^6}\Big)^{-1/2}=\mathcal R\prod_{n,\vec k\neq0}\Big(\frac{\omega_n^2+\vec k^2}{T^2}\Big)^{-1},
$$

$$
\ln\mathcal Z_0=-\sum_{n,\vec k\neq0}\ln\frac{\omega_n^2+\vec k^2}{T^2}\qquad\text{{the EM-field partition function without zero mode and with spin degeneracy 2}}
$$

Using the earlier Matsubara sum result, in the thermodynamic limit $\sum$ becomes $\int$, so the $\vec k\neq0$ exclusion condition can be neglected:

$$
p_0=\frac TV\ln\mathcal Z_0=-2\int\frac{d^3\vec k}{(2\pi)^3}\Big[\underbrace{\frac k2}_{\text{vacuum term}}+T\ln\big(1-e^{-k/T}\big)\Big],\qquad k=|\vec k| .
$$

After removing the vacuum term

> **[Blackbody radiation]**
> 
> $$\begin{aligned} p_0&=-2T\int\frac{d^3\vec k}{(2\pi)^3}\ln\big(1-e^{-k/T}\big)=-2\frac{T^4}{2\pi^2}\int_0^\infty dx\,x^2\ln(1-e^{-x})\\ &=2\frac{T^4}{6\pi^2}\int dx\,\frac{x^3}{e^x-1}=\frac{2\pi^2T^4}{90}. \end{aligned}$$
>

This agrees with the Black Body Radiation result!

## Arbitrary Gauge

In the axial gauge

$$
\mathcal Z_0=\mathcal R'\int\mathcal DA\,\det\big[-\partial_3\delta^{(4)}(X-Y)\big]\,\delta[A^3]\,\exp\Big(\int_X\mathcal L_0\Big).
$$

Perform a gauge transformation (denote the gauge transformed $A$ field by $A_\Lambda$):

$$
A^3(X)\to A^3_\Lambda(X)=A^3(X)+\partial^3\Lambda(X),
$$

Hence

$$
\det\big[\partial_3\delta^{(4)}(X-Y)\big]=\det\frac{\delta A^3_\Lambda(X)}{\delta\Lambda(Y)}.
$$

Let the new gauge condition be $G[A]=0$ (**assumed linear in the $A$ field**):

$$
\delta[A^3]=\delta\big[G[A]\big]\,\det\frac{\delta G[A_\Lambda(X)]}{\delta A^3_\Lambda(Y)},
$$

and

$$
\det\frac{\delta G[A_\Lambda(X)]}{\delta A^3_\Lambda(Y)}\,\det\frac{\delta A^3_\Lambda(X)}{\delta\Lambda(Y)}=\det\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)} .
$$

So the expression for $\mathcal Z_0$ can be turned into one with an arbitrary gauge condition:

$$
\mathcal Z_0=\mathcal R''\int\mathcal DA\,\det\Big[\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)}\Big]\,\delta\big[G[A]\big]\,\exp\Big(\int_X\mathcal L_0\Big).
$$

Interpretation: in $\mathcal Z_0=\int\mathcal DA\,\exp\big(\int_X\mathcal L_0\big)$, the $A$ fields that are equivalent under the various gauges are counted only once; this amounts to inserting

$$
1=\int\mathcal D\Lambda\,\delta\big[G[A_\Lambda]\big]\det\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)},\qquad A^\mu_\Lambda(X)\equiv A^\mu(X)+\partial^\mu\Lambda(X).
$$

Hence

$$
\mathcal Z_0=\underbrace{\Big(\mathcal R\int\mathcal D\Lambda\Big)}_{\text{only gives an irrelevant divergent constant}}
\underbrace{\int\mathcal DA\,\det\Big[\frac{\delta G[A(X)]}{\delta\Lambda(Y)}\Big]\,\delta\big[G[A]\big]\,\exp\Big(\int_X\mathcal L_0[A]\Big)}_{\text{{recover the result for arbitrary gauge}}}.
$$

Next consider the covariant gauge $G[A]=\partial_\mu A^\mu-f(X)$; then

$$
\begin{aligned}
G[A_\Lambda(X)]&=\partial_\mu\big(A^\mu(X)+\partial^\mu\Lambda(X)\big)-f(X)\\
&=\partial_\mu A^\mu(X)-f(X)+\partial_\mu\partial^\mu\Lambda(X)\qquad\text{(only this part depends on }\Lambda\text{)}
\end{aligned}
$$

Hence

$$
\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)}=\partial_\mu\partial^\mu\delta^{(4)}(X-Y)=\square\delta^{(4)}(X-Y).
$$

Now

$$
\mathcal Z_0=\int\mathcal DA^\mu\,\det\big[\square\delta^{(4)}(X-Y)\big]\,\delta\big[\partial_\mu A^\mu-f\big]\,\exp\Big(\int_X\mathcal L_0\Big).
$$

$\mathcal Z_0$ does not depend on the specific form of $f(X)$, so we can add $\exp\big(-\frac{1}{2\xi}\int_Xf^2\big)$, giving

> **[Covariant gauge]**
> 
> $$\mathcal Z_0=\int\mathcal DA\,\det\big[\square\delta^{(4)}(X-Y)\big]\,\exp\Big(\int_X\mathcal L_{\text{eff}}\Big),\qquad \mathcal L_{\text{eff}}\equiv\mathcal L_0-\frac{1}{2\xi}f^2\quad\text{(gauge fixing term)}$$
>
> Feynman gauge $\xi=1$; Landau gauge $\xi=0$.
>

From $\mathcal L_0=-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu$, the integral of $\mathcal L_{\text{eff}}$ can be expressed as

$$
\begin{aligned}
\int_X\mathcal L_{\text{eff}}&=\int_X\Big[-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu-\frac{1}{2\xi}(\partial_\mu A^\mu)^2\Big]\\
&=\frac12\int_XA^\mu(X)\Big[\square g_{\mu\nu}-\Big(1-\frac1\xi\Big)\partial_\mu\partial_\nu\Big]A^\nu(X)\qquad\text{(integrating by parts, neglect surface term)}
\end{aligned}
$$

This is now a quadratic form, so it can be turned into a sum over Fourier modes:

$$
A^\mu(X)=\frac{1}{\sqrt{TV}}\sum_Ke^{-iK\cdot X}A^\mu_K ,
$$

$$
\int_X\mathcal L_{\text{eff}}=-\frac12\sum_KA^\mu_K\frac{\Delta^{-1}_{0,\mu\nu}(K)}{T^2}A^\nu_{-K},\qquad
\Delta^{-1}_{0,\mu\nu}(K)=K^2g_{\mu\nu}-\Big(1-\frac1\xi\Big)K_\mu K_\nu .
$$

$\Delta_{0,\mu\nu}(K)$ gives the thermal propagator in $K$-space:

$$
\Delta_0^{\mu\nu}(K)=\frac{1}{K^2}\Big[g^{\mu\nu}-(1-\xi)\frac{K^\mu K^\nu}{K^2}\Big],,
$$

$$
K^\mu=(k_0,\vec k),\qquad k_0=-i\omega_n,\qquad \omega_n=2n\pi T\ \text{(boson Matsubara mode)}
$$

**So $\mathcal Z_0$ can be obtained from the expression above**; the result is the same as in the axial gauge, spin-degeneracy $=2$.

## Non-Abelian Gauge Field

The results for the EM field can be generalized to finite-temperature non-Abelian gauge fields, e.g. the hot gluon gas.

Gauge group $SU(N_c)$, $N_c=2,3,\dots$; generators $T^a$, $a=1,2,\dots,N_c^2-1$. Commutation relations of the generators:

$$
[T^a,T^b]=if^{abc}T^c,\qquad f^{abc}\text{ are the group structure constants}.
$$

Lagrangian:

$$
\mathcal L=-\frac14F^{a\mu\nu}F^a_{\mu\nu},
$$

The field strength tensor is now

$$
F^a_{\mu\nu}\equiv\partial_\mu A^a_\nu-\partial_\nu A^a_\mu+gf^{abc}A^b_\mu A^c_\nu,\qquad g:\ \text{gauge coupling constant}.
$$

Introduce the covariant derivative $D^{ac}_\mu\equiv\partial_\mu\delta^{ac}+gf^{abc}A^b_\mu$; then the field strength tensor

$$
F^a_{\mu\nu}=\partial_\mu A^a_\nu-D^{ac}_\nu A^c_\mu=D^{ac}_\mu A^c_\nu-\partial_\nu A^a_\mu .
$$

Infinitesimal local gauge transformation $\alpha^a(X)$:

$$
A^a_\mu\to A^a_\mu+gf^{abc}A^b_\mu\alpha^c+\partial_\mu\alpha^a=A^a_\mu+D^{ac}_\mu\alpha^c ,
$$

The corresponding gauge transformation of the field strength tensor is

$$
F^a_{\mu\nu}\to F^a_{\mu\nu}+gf^{abc}F^b_{\mu\nu}\alpha^c ,
$$

but $\mathcal L$ is invariant, so there is a local gauge symmetry.

The Lagrangian in terms of $A^a_\mu$:

$$
\begin{aligned}
\mathcal L={}&-\frac12(\partial_\mu A^a_\nu-\partial_\nu A^a_\mu)\partial^\mu A^{a\nu}\\
&-gf^{abc}A^{a\mu}A^{b\nu}\partial_\mu A^c_\nu\\
&-\frac{g^2}{4}f^{abe}f^{cde}A^{a\mu}A^{b\nu}A^c_\mu A^d_\nu
\end{aligned}
$$

**Unlike the Abelian case, there is no non-interacting theory in the non-Abelian case.**

The Partition Function is derived as for the EM field; to remove the unphysical d.o.f. we can insert the identity (taking into account fields that are equivalent under gauge transformations):

$$
1=\int\mathcal D\alpha\,\delta\big[G[A_\alpha]\big]\det\Big[\frac{\delta G[A_\alpha(X)]}{\delta\alpha(Y)}\Big],
$$

$G[A]=0$ is the gauge fixing condition; the gauge $\alpha$ plays the same role as $\Lambda$ in the Abelian case. The Partition Function is

$$
\mathcal Z=\int\mathcal DA\,\det\Big[\frac{\delta G[A_\alpha]}{\delta\alpha}\Big]\,\delta\big[G[A_\alpha]\big]\,\exp\Big(\int_X\mathcal L\Big).
$$

e.g. covariant gauge

$$
G[A^a_\mu]=\partial^\mu A^a_\mu-f^a(X)\qquad\text{($f^{abc}$ and $f^a$ are different)}
$$

Under an infinitesimal gauge transformation

$$
\begin{aligned}
G[A^a_\mu]\to{}&\partial^\mu\big(A^a_\mu+gf^{abc}A^b_\mu\alpha^c+\partial_\mu\alpha^a\big)-f^a\\
={}&\partial^\mu\big(A^a_\mu+D^{ac}_\mu\alpha^c\big)-f^a\equiv G[A_\alpha{}^a_\mu],
\end{aligned}
$$

**Here $A_\alpha$ denotes the field after a gauge transformation with the $\alpha$ field; only the $D^{ac}_\mu\alpha^c$ part depends on the $\alpha$ field.** Faddeev–Popov determinant:

$$
\frac{\delta G[A_\alpha{}^a_\mu(X)]}{\delta\alpha^c(Y)}=\partial^\mu D^{ac}_\mu\delta^{(4)}(X-Y)\equiv M^{ac}_{XY} .
$$

Similarly introduce the Gaussian $\exp\big(-\frac{1}{2\xi}\int_Xf^{a2}\big)$ and do the path integral over $f^a$, which gives

$$
\mathcal Z=\int\mathcal DA\,\det M^{ac}_{XY}\,\exp\Big\{\int_X\Big[\mathcal L-\frac{1}{2\xi}(\partial^\mu A^a_\mu)^2\Big]\Big\}.
$$

Then introduce the **ghost fields** $\bar C_a$, $C_a$:

> **[Effective Lagrangian of the non-Abelian gauge field]**
> 
> $$\mathcal Z=\int\mathcal DA\,\mathcal D\bar C\,\mathcal DC\,\exp\Big\{\int_X\mathcal L_{\text{eff}}\Big\},$$
> 
> $$\mathcal L_{\text{eff}}=\mathcal L-\frac{1}{2\xi}(\partial^\mu A^a_\mu)^2+(\partial^\mu\bar C_a)(\partial_\mu C_a)+gf^{abc}(\partial_\mu\bar C_a)A^\mu_bC_c .$$
>

Unlike the Abelian case, in the non-Abelian case the ghost field couples to the gauge field (the last term).

## 2.7　Schrödinger Field

Low-energy field theory, non-relativistic systems.

## References

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
