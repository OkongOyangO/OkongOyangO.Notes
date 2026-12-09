---
title: "😉Group Theory Note (4) | SU(2), SO(3) and Angular Momentum"
date: 2022-04-18T23:04:42+08:00
draft: false
math: true
tags: ["Group Theory", "Representation Theory", "Mathematical Physics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

This crash course covers SU(2), SO(3) and angular momentum, which you run into all the time in advanced quantum mechanics.

<!--more-->

Angular momentum is a very classic application of group theory in physics, and it also shows up in advanced quantum mechanics. The group representations of SO(3) give the orbital angular momentum, while SU(2) gives all the (half-)integer angular momenta, including both orbital and intrinsic angular momentum. The reduction of direct products of group representations corresponds directly to the coupling of angular momenta and to the CG coefficients familiar from quantum mechanics.

**Handwritten original (PDF):** [grouptheory_04_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_04/grouptheory_04_handwritten.pdf)

**LaTeX typeset version (PDF):** [grouptheory_04_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_04/grouptheory_04_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/500853747>

---

The original manuscript is Chapter 3, "SU(2) & SO(3)"; §1–§6 below correspond to Sections 3.1–3.6 of the manuscript.

## 1 General facts about the rotation group

## 1.1 Orthogonal transformations and $O(3)$

**Orthogonal transformation**: $\vec r\to\vec r\,{}'=\hat A\vec r$, i.e. $x_i\to x_i'=\sum_{j=1}^3A_{ij}x_j$.

> **[Orthogonal transformation]**
>
> Definition: $(A\vec r\,|\,A\vec r)=(\vec r\,|\,\vec r)$, or $\sum_i x_ix_i=\sum_i x_i'x_i'$,
> 
> $$\iff\quad AA^{T}=A^{T}A=E .$$
>

**Properties.** (1) $\det A=\pm1$; (2) $(A\vec r\,|\,A\vec r\,{}')=(\vec r\,|\,\vec r\,{}')$.

**The three-dimensional real orthogonal group.** The set of all orthogonal transformations on $E^3$ $\Rightarrow$ the three-dimensional **real orthogonal group** $O(3)$:

$$
O(3)=\{A\in GL(3,\mathbb R)\mid A^TA=AA^T=E\}\ \leqslant\ GL(3,\mathbb R).
$$

Adding the condition $\det=+1$ gives $SO(3)\subset O(3)$, and $SO(3)$ is an invariant subgroup of $O(3)$. The part with $\det=-1$, $ISO(3)$, is a coset of $SO(3)$, $O(3)=\{SO(3),\,ISO(3)\}$, where **$I$ is spatial inversion, $I=-E$**.

Let $K\equiv\{E,I\}$; then

$$
O(3)=SO(3)\otimes K,\qquad O(3)/K\cong SO(3),\qquad O(3)/SO(3)\cong K .
$$

$K$ has only 2 one-dimensional irreducible representations. By the previous chapter (representations of direct-product groups), to find the irreducible representations of $O(3)$ we only need to find the **irreducible representations of $SO(3)$**.

## 1.2 Parameters and rotation axes of $SO(3)$

A **continuous group** (Lie group) is characterized by independent real parameters that can vary continuously; these parameters are called **group parameters**.

Elements of $SO(3)$: 9 matrix elements $-$ 6 orthogonality equations $=$ 3 parameters. Two parametrizations are common:

1.  Direction angles $(\theta,\varphi,\psi)$: rotate about the axis with direction $(\theta,\varphi)$, i.e. the vector $\vec n$, by the angle $\psi$;

2.  Euler angles $(\alpha,\beta,\gamma)$.

> **[Rotation-axis theorem]**
>
> $\forall\,A\in SO(3)$, in $E^3$ there must exist $\vec n$ such that $A\vec n=\vec n$ ($A$ always has a rotation axis).

*Proof.* $(A-E)\vec n=0$ has a nonzero solution $\iff\operatorname{Det}(A-E)=0$. And

$$
\begin{aligned}
\operatorname{Det}(A-E)&=\operatorname{Det}(A-E)^T=\operatorname{Det}(A^T-E)=\operatorname{Det}(A^{-1}-E)\\
&=\operatorname{Det}A^{-1}\,\operatorname{Det}(-E)\,\operatorname{Det}(A-E)=-\underbrace{\operatorname{Det}(A^T)}_{=1}\operatorname{Det}(A-E)=-\operatorname{Det}(A-E).
\end{aligned}
$$

So $\operatorname{Det}(A-E)=-\operatorname{Det}(A-E)$, i.e. $\operatorname{Det}(A-E)=0$. $\square$

Hence every element of $SO(3)$ can be written as $C_{\vec n}(\psi)$: the direction angles of $\vec n$ are $\theta\in[0,\pi]$, $\varphi\in[0,2\pi)$, and the rotation angle is $\psi\in[0,\pi]$. Using $C_{\vec n}(\psi)$ to describe the elements of $SO(3)$ is not unique: $C_{\vec n}(\pi)=C_{-\vec n}(\pi)$. In terms of fixed coordinate axes:

$$
C_{\vec n}(\psi)=C_k(\varphi)\,C_j(\theta)\,C_k(\psi)\,C_j^{-1}(\theta)\,C_k^{-1}(\varphi).
$$

## 1.3 Classes of the group $SO(3)$

From $\big(gC_{\vec n}(\psi)g^{-1}\big)\,g\vec n=g\vec n$, and

$$
\operatorname{Trace}\big(gC_{\vec n}(\psi)g^{-1}\big)=\operatorname{Trace}\big(C_{\vec n}(\psi)\big)=1+2\cos\psi
$$

(elements of the same class have the same character), elements of the same class have the same rotation angle $\psi$: $gC_{\vec n}(\psi)g^{-1}=C_{g\vec n}(\psi)$. So the rotation angle $\psi$ can be used to label the classes of $SO(3)$.

## 1.4 Describing elements of $SO(3)$ by Euler angles

First rotate about the $\vec k$ axis by $\alpha$, then about the $\vec j\,{}'$ axis by $\beta$, then about the $\vec k\,{}''$ axis by $\gamma$:

$$
g(\alpha\beta\gamma)=C_{k''}(\gamma)\,C_{j'}(\beta)\,C_k(\alpha)\quad\text{(moving-axis form)},\qquad
\alpha\in[0,2\pi),\ \beta\in[0,\pi],\ \gamma\in[0,2\pi).
$$

This is equivalent to the fixed-axis form:

> **[Euler angles (fixed-axis form)]**
> 
> $$g(\alpha\beta\gamma)=C_k(\alpha)\,C_j(\beta)\,C_k(\gamma).$$
>

*Proof.*

$$
\begin{aligned}
C_{j'}(\beta)&=C_{C_k(\alpha)j}(\beta)=C_k(\alpha)\,C_j(\beta)\,C_k(\alpha)^{-1}
\ \Rightarrow\ C_{j'}(\beta)\,C_k(\alpha)=C_k(\alpha)\,C_j(\beta),\\
C_{k''}(\gamma)&=C_{C_k(\alpha)C_j(\beta)k}(\gamma)=C_k(\alpha)\,C_j(\beta)\,C_k(\gamma)\,\big(C_k(\alpha)C_j(\beta)\big)^{-1}.
\end{aligned}
$$

Substituting both into $C_{k''}(\gamma)C_{j'}(\beta)C_k(\alpha)$ gives the result. $\square$

Note: using Euler angles $\alpha,\beta,\gamma$ to describe the elements of $SO(3)$ is not unique either: when $\beta=0$, $k=k'=k''$, and any choice with the same $\alpha+\gamma$ gives the same rotation; when $\beta=\pi$, any choice with the same $\alpha-\gamma$ gives the same rotation.

## 2 The homomorphism between SU(2) and SO(3)

Needed for spin-1/2.

## 2.1 $SU(2)$

The 2-dimensional unitary group over the complex numbers $U(2,\mathbb C)\overset{\text{abbr.}}{=\!=}U(2)\subset GL(2,\mathbb C)$: 8 real parameters $-$ 4 unitarity conditions $=$ 4 real parameters. Adding $\det=+1$:

> **[The two-dimensional special unitary group $SU(2)$]**
> 
> $$SU(2)\equiv\{u\in U(2)\mid\det u=+1\},\qquad u=\begin{pmatrix}a&b\\-b^*&a^*\end{pmatrix},\quad aa^*+bb^*=1,\quad a,b\in\mathbb C.$$
>
> Hence $SU(2)$ is determined by 3 real parameters; $a,b$ are called the **Cayley–Klein parameters**.
>

## 2.2 $SU(2)\sim SO(3)$: finding the correspondence

$SO(3)$ acts on $\vec r=(x,y,z)$, while $SU(2)$ acts on

$$
\vec r=(x,y,z)\ \Longleftrightarrow\ h=\vec r\cdot\vec\sigma=\begin{pmatrix}z&x-iy\\x+iy&-z\end{pmatrix},\qquad \det h=-|\vec r|^2,\quad \operatorname{tr}h=0 .
$$

Applying to $h$ an $SU(2)$ transformation, $uhu^\dagger=\bar h=\vec r\,{}'\cdot\vec\sigma$, we have $\det\bar h=-|\vec r\,{}'|^2$, $\operatorname{tr}\bar h=0$. **Hence every $u\in SU(2)$ induces a three-dimensional coordinate transformation $\vec r\to\vec r\,{}'=R_u\vec r$**:

![Figure 1](/posts/group-theory-note-4/fig_1.png)

From $\det\bar h=-|\vec r\,{}'|^2=\det(uhu^\dagger)=\det h=-|\vec r|^2$, $R_u$ is an orthogonal transformation (it remains to show $\det R_u=+1$, i.e. that it is a rotation).

$\det R_u=f(a,b)$ is a continuous function of $a,b$, while $\det R_u=+1$ or $-1$. For $u\in SU(2)$ we have $|a|^2+|b|^2=1$; plugging in the special values $a=1,b=0$: $R_u=E$, $\det R_u=+1$. By continuity, **$\forall\,u\in SU(2)$, $\det R_u=+1$**.

In summary, every $u\in SU(2)$ induces a three-dimensional rotation $R_u\in SO(3)$. For a homomorphism we still have to show that multiplication is preserved.

$$
\begin{aligned}
u(\vec r\cdot\vec\sigma)u^\dagger&=(R_u\vec r)\cdot\vec\sigma,\qquad v(\vec r\cdot\vec\sigma)v^\dagger=(R_v\vec r)\cdot\vec\sigma,\\
(R_{uv}\vec r)\cdot\vec\sigma&=(uv)(\vec r\cdot\vec\sigma)(uv)^\dagger=u\big[(R_v\vec r)\cdot\vec\sigma\big]u^\dagger=(R_uR_v\vec r)\cdot\vec\sigma .
\end{aligned}
$$

So multiplication is preserved: $R_{uv}=R_uR_v$.

## 2.3 Multiplicity of $SU(2)\sim SO(3)$

Use the homomorphism kernel theorem: look at which elements correspond to $E_{3\times3}$ in $SU(2)$.

First find the explicit correspondence. Since $g(\alpha\beta\gamma)=R_u=C_k(\alpha)\,C_j(\beta)\,C_k(\gamma)$ (denote the three factors by $R_{u_1},R_{u_2},R_{u_3}$ in order), use $u(\vec r\cdot\vec\sigma)u^\dagger=(R_u\vec r)\cdot\vec\sigma$ to match them one by one:

$$
\begin{aligned}
R_{u_1}&=\begin{pmatrix}\cos\alpha&-\sin\alpha&0\\ \sin\alpha&\cos\alpha&0\\0&0&1\end{pmatrix}=C_k(\alpha)
&&\longleftrightarrow\quad u_1(\alpha)=\begin{pmatrix}e^{-\frac i2\alpha}&0\\0&e^{\frac i2\alpha}\end{pmatrix},\\
R_{u_2}&=\begin{pmatrix}\cos\beta&0&\sin\beta\\0&1&0\\-\sin\beta&0&\cos\beta\end{pmatrix}=C_j(\beta)
&&\longleftrightarrow\quad u_2(\beta)=\begin{pmatrix}\cos\frac\beta2&-\sin\frac\beta2\\ \sin\frac\beta2&\cos\frac\beta2\end{pmatrix}.
\end{aligned}
$$

Multiplying them gives

> **[Euler-angle form of $SU(2)$ elements]**
> 
> $$u_1(\alpha)\,u_2(\beta)\,u_1(\gamma)= \begin{pmatrix}\cos\frac\beta2\,e^{-\frac i2(\alpha+\gamma)}&-\sin\frac\beta2\,e^{-\frac i2(\alpha-\gamma)}\\[3pt] \sin\frac\beta2\,e^{\frac i2(\alpha-\gamma)}&\cos\frac\beta2\,e^{\frac i2(\alpha+\gamma)}\end{pmatrix}\equiv u(\alpha\beta\gamma).$$
>

The identity rotation $E_{3\times3}=R_{u_0}$ corresponds to two elements of $SU(2)$:

$$
E_{3\times3}=R_{u_0}\ \longleftarrow\ \begin{cases}u_1(0)=E_{2\times2},\\ u_1(2\pi)=-E_{2\times2}.\end{cases}
$$

> **[$SU(2)\to SO(3)$ is a 2:1 homomorphism]**
>
> $H=\{E_{2\times2},-E_{2\times2}\}$ is the kernel of this homomorphism; the coset $uH=\{u,-u\}$ corresponds to one and the same rotation $R_u\in SO(3)$. Hence $SU(2)\to SO(3)$ is a 2:1 homomorphism, $SU(2)/\{\pm E\}\cong SO(3)$.

**Geometric meaning.** A rotation by $2\pi$ in the 2-dimensional unitary space does not bring things back to themselves; it is an **intrinsic rotation**, as opposed to an orbital (real-space) rotation.

## 3 Irreducible representations of SU(2)

## 3.1 Starting from the two-dimensional representation

$$
u=\begin{pmatrix}a&b\\-b^*&a^*\end{pmatrix},\qquad aa^*+bb^*=1 .
$$

The set of matrices $\{u\mid a,b\in\mathbb C,\ aa^*+bb^*=1\}$ is itself a faithful representation of $SU(2)$, and it is irreducible; the corresponding representation space is the two-dimensional unitary space:

$$
\begin{pmatrix}\bar x_1\\ \bar x_2\end{pmatrix}=\begin{pmatrix}a&b\\-b^*&a^*\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix}.
$$

**Problem.** Find *all* inequivalent irreducible unitary representations of $SU(2)$.

**Idea.** Construct other basis functions carrying representations:

- 3-dimensional representation space $V_3=\{x_1^2,\ x_1x_2,\ x_2^2\}$;

- 4-dimensional representation space $V_4=\{x_1^3,\ x_1^2x_2,\ x_1x_2^2,\ x_2^3\}$;

- …; $m+1$-dimensional representation space $V_{m+1}=\dots$

One can check that $V_i$ is closed under the action of $u$, e.g.

$$
\begin{aligned}
\bar x_1^2&=(ax_1+bx_2)^2=a^2x_1^2+2ab\,x_1x_2+b^2x_2^2,\\
\bar x_1\bar x_2&=(ax_1+bx_2)(-b^*x_1+a^*x_2)=-ab^*x_1^2+(aa^*-bb^*)x_1x_2+a^*b\,x_2^2,\\
\bar x_2^2&=(-b^*x_1+a^*x_2)^2=b^{*2}x_1^2-2a^*b^*x_1x_2+a^{*2}x_2^2,
\end{aligned}
$$

so

$$
u\ \longrightarrow\ \text{3-dim representation}\quad\begin{pmatrix}a^2&2ab&b^2\\-ab^*&aa^*-bb^*&a^*b\\ b^{*2}&-2a^*b^*&a^{*2}\end{pmatrix}.
$$

**Q: Can this be made more formal?** (In fact this already gives all the unitary representations of $SU(2)$.)

## 3.2 The general irreducible representation $A^{(j)}$

To obtain all the irreducible representations of the group $SU(2)$ in one go, consider the following function basis (angular-momentum theory):

$$
f^j(\vec r)\equiv\{f^j_m(x_1,x_2)\mid m=j,j-1,\dots,-j\},\qquad
f^j_m(x_1,x_2)=\frac{x_1^{\,j+m}x_2^{\,j-m}}{\sqrt{(j+m)!\,(j-m)!}},
$$

where $j=0,\tfrac12,1,\tfrac32,\dots$.

Introduce the **function transformation operator** (acting on the function space):

$$
\bar f^j(\vec r)=P(u)f^j(\vec r)=f^j(u\vec r).
$$

$P(u)$ acts on functions by keeping the functional form unchanged and transforming only the argument.

![Figure 2](/posts/group-theory-note-4/fig_2.png)

$$
P(u)f^j_m(\vec r)=f^j_m(u\vec r)=\frac{(ax_1+bx_2)^{j+m}(-b^*x_1+a^*x_2)^{j-m}}{\sqrt{(j+m)!\,(j-m)!}} .
$$

Expanding with the binomial theorem:

$$
P(u)f^j_m(\vec r)=\sum_{k=0}^{j+m}\sum_{k'=0}^{j-m}\frac{(-)^{j-m-k'}\sqrt{(j+m)!\,(j-m)!}}{(j+m-k)!\,k!\,(j-m-k')!\,k'!}\,
a^{j+m-k}b^k\,b^{*\,j-m-k'}a^{*\,k'}\,x_1^{2j-k-k'}x_2^{k+k'} .
$$

Introduce $m'=j-k-k'$:

$$
\begin{aligned}
P(u)f^j_m(\vec r)&=\sum_{m'=-j}^{j}\sum_k\frac{(-)^{k-m+m'}\sqrt{(j+m)!\,(j-m)!\,(j+m')!\,(j-m')!}}{(j+m-k)!\,(j-m'-k)!\,k!\,(k-m+m')!}\,
a^{j+m-k}a^{*\,j-m'-k}\\
&\qquad\times b^k\,b^{*\,k-m+m'}\cdot\frac{x_1^{\,j+m'}x_2^{\,j-m'}}{\sqrt{(j+m')!\,(j-m')!}}\\
&=\sum_{m'}A^{(j)}_{mm'}(u)\,f^j_{m'}(\vec r).
\end{aligned}
$$

> **[Irreducible representations of $SU(2)$]**
> 
> $$\begin{aligned} A^{(j)}_{mm'}(u)=\sum_k&\frac{(-)^{k-m+m'}\sqrt{(j+m)!\,(j-m)!\,(j+m')!\,(j-m')!}}{(j+m-k)!\,(j-m'-k)!\,k!\,(k-m+m')!}\\ &\times a^{j+m-k}\,a^{*\,j-m'-k}\,b^k\,b^{*\,k-m+m'}, \end{aligned}$$
>
> with the summation range $\max(0,m-m')\le k\le\min(j+m,\,j-m')$. **One can prove that $A^{(j)}(u)$ gives all the inequivalent irreducible unitary representations of $SU(2)$.**
>

Basis functions of the representation space and explicit matrices for $j=0,\tfrac12,1$:

$$
\begin{array}{c|l|l}
\hline
 & \text{basis functions} & \text{representation matrix}\\\hline
j=0 & f^0_0=1 & A^{(0)}(u)=1\\\hline
j=\tfrac12 & f^{1/2}_{1/2}=x_1,\quad f^{1/2}_{-1/2}=x_2 & A^{(1/2)}(u)=u=\begin{pmatrix}a&b\\-b^*&a^*\end{pmatrix}\\[8pt]\hline
j=1 & f^{1}_{1}=\dfrac{x_1^2}{\sqrt2},\quad f^{1}_{0}=x_1x_2,\quad f^{1}_{-1}=\dfrac{x_2^2}{\sqrt2} &
A^{(1)}(u)=\begin{pmatrix}a^2&\sqrt2\,ab&b^2\\-\sqrt2\,ab^*&a^*a-b^*b&\sqrt2\,a^*b\\ b^{*2}&-\sqrt2\,a^*b^*&a^{*2}\end{pmatrix}\\[14pt]\hline
\end{array}
$$

## 3.3 Parity

$+u$ and $-u$ are 2 different elements of the group $SU(2)$, and their matrix representations satisfy

$$
A^{(j)}(u)=(-1)^{2j}A^{(j)}(-u).
$$

1.  $j$ an integer $\Rightarrow A^{(j)}(u)=A^{(j)}(-u)$: an **even representation** of the group $SU(2)$;

2.  $j$ a positive half-odd integer $\Rightarrow A^{(j)}(u)=-A^{(j)}(-u)$: then $u$ and $A^{(j)}(u)$ are in one-to-one correspondence, and this is an **odd representation** of the group $SU(2)$.

## 3.4 Characters of the group $SU(2)$

Having obtained all the irreducible representations of $SU(2)$, $A^{(j)}$, $j\in\mathbb N/2$, we now compute the characters of $A^{(j)}$. Any unitary matrix can be diagonalized unitarily: $\forall\,u\in SU(2)$ is equivalent to a diagonal matrix in $SU(2)$,

$$
SuS^\dagger=u_3(\psi)=\begin{pmatrix}e^{-i\psi/2}&0\\0&e^{i\psi/2}\end{pmatrix},\qquad 0\le\psi<4\pi .
$$

Elements of the same class have the same character. Moreover, since

$$
\begin{pmatrix}0&1\\-1&0\end{pmatrix}u_3(\psi)\begin{pmatrix}0&-1\\1&0\end{pmatrix}=u_3(-\psi)=u_3(4\pi-\psi),
$$

$u_3(\psi)$ ($0\le\psi\le2\pi$) can represent all classes of the group $SU(2)$, and $\psi\in[0,2\pi]$ fully partitions all the classes.

In the representation $A^{(j)}$, the matrix corresponding to $u_3(\psi)$ ($a=e^{-i\psi/2}$, $b=0$) is:

$$
A^{(j)}\big(u_3(\psi)\big)=\operatorname{diag}\big(e^{-ij\psi},\ e^{-i(j-1)\psi},\ \dots,\ e^{ij\psi}\big).
$$

Taking the trace gives

> **[Characters of $SU(2)$]**
> 
> $$\begin{aligned} \chi^{(j)}(\psi)\equiv\chi^{(j)}\big(u_3(\psi)\big)&=\sum_{m=-j}^{j}e^{-im\psi}=e^{-ij\psi}\sum_{n=0}^{2j}(e^{i\psi})^n\\ &=e^{-ij\psi}\,\frac{e^{i(2j+1)\psi}-1}{e^{i\psi}-1}=\frac{\sin\frac{(2j+1)\psi}{2}}{\sin\frac{\psi}{2}},\qquad j\in\frac{\mathbb N}{2}. \end{aligned}$$
>

## 3.5 Irreducible representations of the group $SO(3)$

We already have the homomorphism $SU(2)\sim SO(3)$ and the irreducible representations of $SU(2)$ $\Rightarrow$ the irreducible representations of $SO(3)$.

From the homomorphism $SU(2)\sim SO(3)$,

$$
u(\alpha\beta\gamma)=\begin{pmatrix}\cos\frac\beta2\,e^{-\frac i2(\alpha+\gamma)}&-\sin\frac\beta2\,e^{-\frac i2(\alpha-\gamma)}\\[3pt]
\sin\frac\beta2\,e^{\frac i2(\alpha-\gamma)}&\cos\frac\beta2\,e^{\frac i2(\alpha+\gamma)}\end{pmatrix}=\begin{pmatrix}a&b\\-b^*&a^*\end{pmatrix},
$$

so $a=\cos\frac\beta2\,e^{-\frac i2(\alpha+\gamma)}$, $b=-\sin\frac\beta2\,e^{-\frac i2(\alpha-\gamma)}$. Substituting $a(\alpha\beta\gamma)$, $b(\alpha\beta\gamma)$ into the matrix representation $A^{(j)}$ gives the corresponding matrix representation $D^{(j)}(\alpha\beta\gamma)$:

$$
\begin{aligned}
D^{(j)}_{mm'}(\alpha\beta\gamma)=\sum_k&(-)^k\frac{\sqrt{(j+m)!\,(j-m)!\,(j+m')!\,(j-m')!}}{(j+m-k)!\,(j-m'-k)!\,k!\,(k-m+m')!}\\
&\times e^{-im\alpha}\Big(\cos\frac\beta2\Big)^{2j+m-m'-2k}\Big(\sin\frac\beta2\Big)^{2k-m+m'}e^{-im'\gamma}.
\end{aligned}
$$

**The ranges of $j$ and $k$ stay the same, but whether this is a group representation still has to be checked.**

1.  For $j=\tfrac12,\tfrac32,\dots$ (with $SO(3)$ as the orbital angular-momentum group): $\pm u$ correspond to the same $(\alpha\beta\gamma)$ but to $\pm D^{(j)}_{mm'}(\alpha\beta\gamma)$, so this is not a group representation.

![Figure 3](/posts/group-theory-note-4/fig_3.png)

(**It can be generalized to a generalized representation that allows double values.**)

2.  For $j=0,1,2,\dots$ there is no double-valuedness problem:

![Figure 4](/posts/group-theory-note-4/fig_4.png)

One can prove that $D^{(j)}(\alpha\beta\gamma)$, $j=0,1,2,\dots$, are all the inequivalent irreducible representations of the group $SO(3)$.

**Unitarity.** $D^{(j)}$ is a unitary matrix, so

$$
[D^{(j)}(g)]^\dagger=[D^{(j)}(g)]^{-1}=D^{(j)}(g^{-1}),\qquad [D^{(j)}(g)]^\dagger D^{(j)}(g)=D^{(j)}(g)[D^{(j)}(g)]^\dagger=1 .
$$

In component form: $[D^{(j)}(g)^\dagger]_{mm'}=[D^{(j)}(g)]^*_{m'm}=[D^{(j)}(g)^{-1}]_{mm'}=[D^{(j)}(g^{-1})]_{mm'}$,

$$
\sum_l\big(D^{(j)}(g)\big)^*_{lm'}\big(D^{(j)}(g)\big)_{lm}=\delta_{mm'},\qquad
\sum_l\big(D^{(j)}(g)\big)^*_{m'l}\big(D^{(j)}(g)\big)_{ml}=\delta_{mm'} .
$$

It can be factorized further: $[D^{(j)}(\alpha\beta\gamma)]_{mm'}=e^{-im\alpha}\,d^{(j)}_{mm'}(\beta)\,e^{-im'\gamma}$, where $d^{(j)}_{mm'}(\beta)$ is the matrix element of a rotation about the $j$ axis by the angle $\beta$:

> **[Wigner $d$ function]**
> 
> $$\begin{aligned} d^{(j)}_{mm'}(\beta)=\sum_k&(-)^k\frac{\sqrt{(j+m)!\,(j-m)!\,(j+m')!\,(j-m')!}}{(j+m-k)!\,(j-m'-k)!\,k!\,(k-m+m')!}\\ &\times\Big(\cos\frac\beta2\Big)^{2j+m-m'-2k}\Big(\sin\frac\beta2\Big)^{2k-m+m'} . \end{aligned}$$
>
> $d^{(j)}_{mm'}(\beta)$ is the nontrivial part of $D^{(j)}_{mm'}(\alpha\beta\gamma)$.
>

Symmetries of $d^{(j)}_{mm'}(\beta)$:

$$
d^{(j)}_{mm'}(\beta)=(-1)^{m-m'}d^{(j)}_{m'm}(\beta),\qquad d^{(j)}_{mm'}(-\beta)=d^{(j)}_{m'm}(\beta),
$$

$$
d^{(j)}_{mm'}(\beta)=d^{(j)}_{-m',-m}(\beta),\qquad d^{(j)}_{mm'}(\pi-\beta)=(-1)^{j-m'}d^{(j)}_{-m',m}(\beta).
$$

The four identities above have been checked numerically against the $d$ formula above.

## 4 Lie algebras of the groups SU(2) and SO(3)

This section discusses the Lie algebras of $SU(2)$ and $SO(3)$.

## 4.1 Definition

A Lie algebra is defined as follows.

> **[Lie algebra]**
>
> Let $g$ be a linear space over the number field $K$, and for $\forall\,x,y\in g$ define the multiplication $[x,y]=xy-yx$. If this multiplication (the **commutator**, also called the **Lie product**) satisfies
>
> 1.  closure: $x,y\in g\Rightarrow[x,y]\in g$;
>
> 2.  bilinearity: $[x,ay+bz]=a[x,y]+b[x,z]$, $[ax+by,z]=a[x,z]+b[y,z]$;
>
> 3.  antisymmetry: $[x,y]=-[y,x]$;
>
> 4.  the Jacobi identity: $[[x,y],z]+(\text{cyclic})=0$,
>
> then $g$ is called a **Lie algebra**.

## 4.2 Generators and structure constants

A Lie algebra $g$ has a basis $\{X_1,\dots,X_n\}$, and every element of $g$ can be written as a linear combination of this basis:

$$
g=\Big\{\sum_i\alpha_iX_i\ \Big|\ \alpha_i\in K,\ i=1,2,\dots,n\Big\}.
$$

$n$ is called the dimension of $g$, and the $X_i$ are called the **generators** of $g$. Once the commutation relations among the $X_i$ are known, the commutator of any two elements is known as well:

> **[Structure constants]**
> 
> $$[X_i,X_j]=\sum_{k=1}^nC_{ij}^{\,k}X_k ,$$
>
> the $n^3$ constants $C_{ij}^{\,k}$ are called the **structure constants**.
>

They are not $n^3$ independent values; by the properties of a Lie algebra:

$$
\begin{aligned}
\text{antisymmetry}&\ \Rightarrow\ C_{ij}^{\,k}=-C_{ji}^{\,k},\\
\text{Jacobi}&\ \Rightarrow\ \sum_{k=1}^n\big(C_{ij}^{\,k}C_{kq}^{\,p}+C_{jq}^{\,k}C_{ki}^{\,p}+C_{qi}^{\,k}C_{kj}^{\,p}\big)=0 .
\end{aligned}
$$

Lie algebras rest on **Lie's three theorems** $\Rightarrow$ the infinitesimal elements of a Lie group satisfy the Lie algebra above; **the whole Lie group can be characterized by the Lie-algebra properties in a neighborhood of the identity** (generating finite elements from infinitesimal ones). **Number of Lie-algebra generators $=$ number of Lie-group parameters.**

## 4.3 The Lie algebra of $SU(2)$

$$
SU(2)=\{u\in GL(2,\mathbb C)\mid u^\dagger u=uu^\dagger=E,\ \det u=1\}.
$$

Consider, in a neighborhood of $E$, $u=E-iM$, with $|M|\to0$. The unitarity condition

$$
(E-iM)^\dagger(E-iM)=E+i(M^\dagger-M)+O(M^2)=E\ \Rightarrow\ M^\dagger=M ,
$$

so $M$ is a Hermitian matrix. The independent $M$ are $\{E,\vec\sigma\}$ $\Rightarrow$ $M=\delta_0E+\vec\delta\cdot\vec\sigma$. We further require

$$
\det u=\det(E-iM)=\det\begin{pmatrix}1-i\delta_0-i\delta_z&-i\delta_x-\delta_y\\-i\delta_x+\delta_y&1-i\delta_0+i\delta_z\end{pmatrix}
=1-2i\delta_0+O(\delta^2)=1\ \Rightarrow\ \delta_0=0 ,
$$

so $M=\vec\delta\cdot\vec\sigma$, $|\vec\delta|\to0$. Therefore group elements infinitely close to the identity of $SU(2)$ can be written as $E-i\vec\delta\cdot\vec\sigma$. The Lie products of the $\sigma_i$

$$
[\sigma_x,\sigma_y]=2i\sigma_z,\qquad[\sigma_y,\sigma_z]=2i\sigma_x,\qquad[\sigma_z,\sigma_x]=2i\sigma_y
$$

satisfy bilinearity, antisymmetry and the Jacobi identity.

> **[$su(2)$]**
>
> $\{\sigma_i\}$ forms a closed Lie-algebra structure, called the Lie algebra of the group $SU(2)$, denoted $su(2)$. It is defined only in a neighborhood of the identity, but by Lie's three theorems the Lie algebra of the whole $SU(2)$ is completely determined by the commutation relations of the generators.

Every element of $su(2)$ is a linear combination of its 3 generators $\sigma_i$ (the multiplication defined is the commutator):

$$
X=\vec r\cdot\vec\sigma=\begin{pmatrix}z&x-iy\\x+iy&-z\end{pmatrix}\in su(2).
$$

**The link between the generators of $su(2)$ and the elements of the group $SU(2)$**: $e^{-i[su(2)]}=SU(2)$. From $\lim_{n\to\infty}(1+T/n)^n=e^T$,

$$
\begin{aligned}
\lim_{n\to\infty}\Big(E-i\frac Xn\Big)^n&=e^{-iX}=e^{-i\vec r\cdot\vec\sigma}=\sum_{n=0}^\infty\frac{(-i\vec r\cdot\vec\sigma)^n}{n!}\\
&=\begin{pmatrix}\cos r-i\frac zr\sin r&-i\frac xr\sin r-\frac yr\sin r\\[3pt]-i\frac xr\sin r+\frac yr\sin r&\cos r+i\frac zr\sin r\end{pmatrix}\in SU(2).
\end{aligned}
$$

Elements of $SU(2)$ are obtained from elements of $su(2)$ through the **exponential map**.

## 4.4 The Lie algebra of $SO(3)$

Infinitesimal element $E+M$ (here $M$ is a real matrix); the orthogonality condition $\Rightarrow M^T=-M$. The independent $3\times3$ real antisymmetric matrices are

$$
I_x=\begin{pmatrix}0&0&0\\0&0&-1\\0&1&0\end{pmatrix},\qquad I_y=\begin{pmatrix}0&0&1\\0&0&0\\-1&0&0\end{pmatrix},\qquad I_z=\begin{pmatrix}0&-1&0\\1&0&0\\0&0&0\end{pmatrix}.
$$

Then $M=\delta\vec\psi\cdot\vec I=\delta\psi\,\vec n\cdot\vec I$, where $\vec n$ is the unit vector along $\delta\vec\psi$, $(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta)$. We can also write $M$ in Hermitian form: let $J_i=iI_i$ (angular momentum),

$$
E+M=E-i\,\delta\psi\,\vec n\cdot\vec J .
$$

One can show that the Lie products of the $J_i$, $[J_i,J_j]=i\varepsilon_{ijk}J_k$, satisfy the definition of a Lie algebra.

> **[$o(3)$ and the exponential map]**
>
> The $J_i$ span the Lie algebra of $SO(3)$, denoted $o(3)$. The relation between the elements of $SO(3)$ and the $J_i$ is again the exponential map ($Y=\psi\,\vec n\cdot\vec J$):
> 
> $$\begin{aligned} C_{\vec n}(\psi)&=\lim_{m\to\infty}\Big(E-i\frac Ym\Big)^m=e^{-i\psi\vec n\cdot\vec J} =1+\sum_{k=0}^\infty\frac{\psi^{2k+1}}{(2k+1)!}(-i\vec n\cdot\vec J)^{2k+1}+\sum_{k=1}^\infty\frac{\psi^{2k}}{(2k)!}(-i\vec n\cdot\vec J)^{2k}\\ &=\begin{pmatrix} n_x^2(1-\cos\psi)+\cos\psi & n_xn_y(1-\cos\psi)-n_z\sin\psi & n_xn_z(1-\cos\psi)+n_y\sin\psi\\ n_xn_y(1-\cos\psi)+n_z\sin\psi & n_y^2(1-\cos\psi)+\cos\psi & n_yn_z(1-\cos\psi)-n_x\sin\psi\\ n_xn_z(1-\cos\psi)-n_y\sin\psi & n_yn_z(1-\cos\psi)+n_x\sin\psi & n_z^2(1-\cos\psi)+\cos\psi \end{pmatrix}. \end{aligned}$$
>

This agrees with $C_{\vec n}(\psi)=C_{C_k(\varphi)C_j(\theta)k}(\psi)=C_k(\varphi)\,C_j(\theta)\,C_k(\psi)\,C_j(\theta)^{-1}C_k(\varphi)^{-1}$.

## 4.5 The isomorphism between $su(2)$ and $o(3)$

Lie algebras can also be isomorphic (in one-to-one correspondence). Rescale $\vec J\,{}'=\frac12\vec\sigma$ (generators of $su(2)$); then $J'$ and $J$ have the same commutation relations, $su(2)\cong o(3)$.

$$
\begin{array}{c|c|c|c|c}
\hline
\text{Lie algebra} & \text{generators} & & \text{group elements} & \text{Lie group}\\\hline
su(2) & \vec\sigma & \Longrightarrow & e^{-i\vec r\cdot\vec\sigma}=e^{-i\vec r\,{}'\cdot\vec J\,{}'},\ \ |\vec r\,{}'|\in[0,4\pi) & SU(2)\\\hline
o(3) & \vec J & \Longrightarrow & e^{-i\vec r\cdot\vec J},\ \ |\vec r|\in[0,2\pi) & SO(3)\\\hline
\end{array}
$$

**But $SU(2)$ and $SO(3)$ are not isomorphic, because their parameter ranges differ.**

## 4.6 Irreducible representations of $o(3)$

Since $su(2)$ and $o(3)$ are isomorphic, it suffices to find those of $o(3)$. The homomorphic matrix groups (group representations) satisfying the multiplication relations of $o(3)$ are not unique. Find all inequivalent group representations of $o(3)$ $\Rightarrow$ use the exponential map to get the representations of the group; we only need the matrix representations of the generators.

**How to find representations.** (1) Choose a basis of the space being acted on; (2) act with the generators and expand in the basis. Common methods:

1.  Quantum mechanics of angular momentum: $[J^2,J_z]=0$, take $|\phi m\rangle$ as the basis acted on;

2.  Boson method: two boson modes $a_1,a_2$ $\Rightarrow$ $J$, $J_z$;

3.  Differential method.

#### (1) Quantum mechanics of angular momentum.

Take the basis of the representation space to be $|\phi m\rangle$: $J^2|\phi m\rangle=\phi|\phi m\rangle$, $J_0|\phi m\rangle=m|\phi m\rangle$. **Generators in spherical form**:

$$
J_0=J_z,\qquad J_{\pm1}=\mp\frac{1}{\sqrt2}(J_x\pm iJ_y),
$$

which satisfy

$$
[J_0,J_{\pm1}]=\pm J_{\pm1},\qquad [J_{+1},J_{-1}]=-J_0,\qquad J_0^\dagger=J_0,\qquad J_{\pm1}^\dagger=-J_{\mp1}.
$$

From $J_0(J_{\pm1}|\phi m\rangle)=(m\pm1)(J_{\pm1}|\phi m\rangle)$ we get $|\phi(m\pm1)\rangle\propto J_{\pm1}|\phi m\rangle$.

**Now let's find the matrix elements in this space.**

$$
\langle\phi m|J_{+1}|\phi(m-1)\rangle=\langle\phi(m-1)|J_{+1}^\dagger|\phi m\rangle^*=-\langle\phi(m-1)|J_{-1}|\phi m\rangle^* .
$$

Using $[J_{+1},J_{-1}]=-J_0$, and noting that $J_{\pm1}$ only connects neighboring $m$ (only these matrix elements are nonzero):

$$
\begin{aligned}
\langle\phi m|J_{+1}J_{-1}|\phi m\rangle&=\langle\phi m|J_{-1}J_{+1}|\phi m\rangle-m,\\
\langle\phi m|J_{+1}|\phi(m-1)\rangle\langle\phi(m-1)|J_{-1}|\phi m\rangle&=\langle\phi m|J_{-1}|\phi(m+1)\rangle\langle\phi(m+1)|J_{+1}|\phi m\rangle-m .
\end{aligned}
$$

Hence

$$
-|\langle\phi m|J_{+1}|\phi(m-1)\rangle|^2=-|\langle\phi m|J_{-1}|\phi(m+1)\rangle|^2-m ,
$$

which gives the **recursion relation**:

$$
\begin{aligned}
{}|\langle\phi(m-1)|J_{-1}|\phi m\rangle|^2&=|\langle\phi m|J_{-1}|\phi(m+1)\rangle|^2+m,\\
{}|\langle\phi(m+1)|J_{+1}|\phi m\rangle|^2&=|\langle\phi m|J_{+1}|\phi(m-1)\rangle|^2-m .
\end{aligned}
$$

Since the irreducible representation is finite-dimensional, $m$ must have a maximum $\hat m$ and a minimum $\check m$, and $\langle\phi\hat m|J_{-1}|\phi(\hat m+1)\rangle=0$. Using the recursion relation,

$$
{}|\langle\phi(\hat m-1)|J_{-1}|\phi\hat m\rangle|^2=|\langle\phi\hat m|J_{-1}|\phi(\hat m+1)\rangle|^2+\hat m=\hat m,\ \dots
$$

we get

$$
{}|\langle\phi(\hat m-(i+1))|J_{-1}|\phi(\hat m-i)\rangle|^2=(i+1)\Big(\hat m-\frac i2\Big),\qquad i=0,1,2,\dots
$$

Let the minimum of $m$ be $\check m=\hat m-i_0$; then $|\langle\phi(\hat m-(i_0+1))|J_{-1}|\phi(\hat m-i_0)\rangle|^2=(i_0+1)(\hat m-\frac{i_0}2)=0$, which gives $i_0=2\hat m$, $\check m=-\hat m\equiv-j$. Thus

$$
{}|\langle\phi(m-1)|J_{-1}|\phi m\rangle|^2=\frac12(j+m)(j-m+1),\qquad |\langle\phi(m+1)|J_{+1}|\phi m\rangle|^2=\frac12(j-m)(j+m+1),
$$

with the phase factors still undetermined.

> **[Matrix elements in the Condon–Shortley convention]**
>
> One usually adopts the **Condon–Shortley phase convention**, so that
> 
> $$\begin{aligned} \langle\phi(m-1)|J_{-1}|\phi m\rangle&=\sqrt{\tfrac12(j+m)(j-m+1)},\\ \langle\phi(m+1)|J_{+1}|\phi m\rangle&=-\sqrt{\tfrac12(j-m)(j+m+1)}, \end{aligned}$$
>
> and $\langle\phi m|J^2|\phi m\rangle=j(j+1)$. This gives the irreducible representations of $o(3)$ on $|jm\rangle$.
>

![Figure 5](/posts/group-theory-note-4/fig_5.png)

Action of the raising operator $J_{+1}$ and the lowering operator $J_{-1}$ on the basis $|jm\rangle$. Each row represents one irreducible representation $j$;  
the rightmost dot is the highest-weight state $|jj\rangle$ of that representation, and the leftmost dot is the lowest-weight state $|j,-j\rangle$.

#### (2) Boson method.

**Schwinger boson method**: $\vec J=\frac12A^\dagger\vec\sigma A$, $A=\begin{pmatrix}a_1\\a_2\end{pmatrix}$. Then

$$
\begin{aligned}
J_{+1}&=-\tfrac{1}{\sqrt2}J_+=-\tfrac{1}{\sqrt2}a_1^\dagger a_2, & J_0&=\tfrac12(N_1-N_2),\\
J_{-1}&=+\tfrac{1}{\sqrt2}J_-=+\tfrac{1}{\sqrt2}a_2^\dagger a_1, & J^2&=\tfrac14(N_1+N_2)(N_1+N_2+2).
\end{aligned}
$$

Acting on $|n_1n_2\rangle=\dfrac{(a_1^\dagger)^{n_1}(a_2^\dagger)^{n_2}}{\sqrt{n_1!\,n_2!}}|00\rangle$, with $m=\frac12(n_1-n_2)$, $j=\frac12(n_1+n_2)$. **The result here coincides with the one in the Condon–Shortley convention.**

#### (3) Differential method.

$$
a\longleftrightarrow\frac{\partial}{\partial x},\qquad a^\dagger\longleftrightarrow x,\qquad [a,a^\dagger]=1\longleftrightarrow[\partial_x,x]=1 .
$$

So the boson realization of $J$ yields a differential realization:

$$
J_{+1}=-\frac{1}{\sqrt2}x_1\frac{\partial}{\partial x_2},\qquad J_{-1}=+\frac{1}{\sqrt2}x_2\frac{\partial}{\partial x_1},\qquad
J_0=\frac12\Big(x_1\frac{\partial}{\partial x_1}-x_2\frac{\partial}{\partial x_2}\Big),
$$

$$
{}|jm\rangle=\frac{x_1^{\,j+m}x_2^{\,j-m}}{\sqrt{(j+m)!\,(j-m)!}} ,
$$

which is exactly the function basis $f^j_m(x_1,x_2)$ of §3.

## 4.7 Relation between the irreducible representations of $o(3)$ and of $SO(3)$

The space acted on is the same, so the matrix representation can be obtained with $|jm\rangle=f^j_m(x_1,x_2)$ as the basis.

$$
\begin{aligned}
D^{j}_{m'm}(\alpha\beta\gamma)&=\langle jm'|R(\alpha\beta\gamma)|jm\rangle
=\langle jm'|e^{-i\alpha J_z}e^{-i\beta J_y}e^{-i\gamma J_z}|jm\rangle\\
&=e^{-im'\alpha}\langle jm'|e^{-i\beta J_y}|jm\rangle e^{-im\gamma}
=e^{-im'\alpha}\,d^{\,j}_{m'm}(\beta)\,e^{-im\gamma}.
\end{aligned}
$$

These are the irreducible representations of $SO(3)$, $j=0,1,2,\dots$. **From $o(3)\cong su(2)$ we likewise get the irreducible representations of $SU(2)$, $j\in\mathbb N/2$.**

## 5 Direct products of SO(3) representations (angular-momentum coupling)

$D^{(j)}$ is a unitary representation, $D^{(j_1)}\otimes D^{(j_2)}$ is also a unitary representation, and in general it is reducible:

$$
D^{(j_1)}\otimes D^{(j_2)}=\sum_j\oplus\,a_jD^{(j)} .
$$

Character theory lets us compute how many times $D^{(j)}$ appears, $a_j$. From

$$
\chi^{(j)}(\psi)\equiv\operatorname{Tr}D^{(j)}(\psi00)=\sum_{m=-j}^{j}e^{-im\psi}=\frac{\sin\frac{(2j+1)\psi}{2}}{\sin\frac\psi2},
$$

the character of $D^{(j_1)}\otimes D^{(j_2)}$ is

$$
\begin{aligned}
\chi^{(j_1\times j_2)}(\psi)&=\chi^{(j_1)}(\psi)\,\chi^{(j_2)}(\psi)=\sum_{m_1=-j_1}^{j_1}e^{-im_1\psi}\sum_{m_2=-j_2}^{j_2}e^{-im_2\psi}\\
&=\sum_{j=|j_1-j_2|}^{j_1+j_2}\ \sum_{m=-j}^{j}e^{-im\psi}=\sum_{j=|j_1-j_2|}^{j_1+j_2}\chi^{(j)}(\psi),
\end{aligned}
$$

so $j$ takes $2\min(j_1,j_2)+1$ values.

> **[Clebsch–Gordan theorem]**
> 
> $$D^{(j_1)}\otimes D^{(j_2)}=\sum_{j=|j_1-j_2|}^{j_1+j_2}\oplus\,D^{(j)} .$$
>

**Example 1**　 $D^{(2)}\otimes D^{(3)}=D^{(1)}\oplus D^{(2)}\oplus\cdots\oplus D^{(5)}$, dimensions $5\times7=3+5+\cdots+11$.

## 5.1 CG coefficients

$D^{(j_1)}\otimes D^{(j_2)}$ is a unitary representation, so there must exist a unitary matrix $S$ that block-diagonalizes $D^{(j_1)}\otimes D^{(j_2)}$:

$$
S\big(D^{(j_1)}\otimes D^{(j_2)}\big)S^\dagger=\begin{pmatrix}D^{(j_1+j_2)}&&\\&\ddots&\\&&D^{(|j_1-j_2|)}\end{pmatrix}\equiv M .
$$

The rows and columns of $D^{(j_1)}\otimes D^{(j_2)}$ are labeled by $(m_1m_2)$, those of $D^{(j)}$ by $(j,m)$; for $S$ we can label the columns by $m_1m_2$ and the rows by $jm$:

$$
S^{j_1j_2}_{jm,m_1m_2}\equiv S_{jm,m_1m_2},\qquad M_{j'm',jm}=\delta_{j'j}D^{(j)}_{m'm} .
$$

Then in component form

$$
\sum_{m_1'm_2'm_1m_2}S_{j'm',m_1'm_2'}\big(D^{(j_1)}\otimes D^{(j_2)}\big)_{m_1'm_2',m_1m_2}S^*_{jm,m_1m_2}=\delta_{j'j}D^{(j)}_{m'm} ,
$$

**$\Rightarrow$ $S_{jm,m_1m_2}$ are the $SO(3)$ **CG coefficients** (Clebsch–Gordan coefficients).**

From the representation-space viewpoint, $|j_1m_1\rangle\otimes|j_2m_2\rangle$ is a basis of the direct-product representation, and so is $|jm\rangle$ ($j=|j_1-j_2|,\dots,j_1+j_2$):

$$
{}|jm\rangle=\sum_{m_1m_2}S_{jm,m_1m_2}\,|j_1m_1\rangle\otimes|j_2m_2\rangle .
$$

With the Condon–Shortley phase factors one obtains

> **[CG coefficients (Racah formula)]**
> 
> $$\begin{aligned} S_{jm,m_1m_2}=\delta_{m,m_1+m_2}&\sqrt{\frac{(2j+1)(j+j_1-j_2)!\,(j-j_1+j_2)!\,(-j+j_1+j_2)!\,(j+m)!\,(j-m)!}{(j+j_1+j_2+1)!\,(j_1+m_1)!\,(j_1-m_1)!\,(j_2+m_2)!\,(j_2-m_2)!}}\\ &\times\sum_k\frac{(-1)^{j_1-m_1+k}\,(j+j_1-m_2-k)!\,(j_2+m_2+k)!}{k!\,(j-m-k)!\,(j+j_1-j_2-k)!\,(k-j_1+j_2+m)!} . \end{aligned}$$
>

(The formula above has been checked term by term against sympy's CG coefficients for all cases with $j_1,j_2\le2$.)

CG coefficients also go by other names and symbols: Wigner coefficients, $C^{j_1j_2j}_{m_1m_2m}$; closely related is the **3j symbol** $\left(\begin{smallmatrix}j_1&j_2&j\\m_1&m_2&m\end{smallmatrix}\right)$.

**This generalizes to the coupling of $\ge3$ angular momenta**: **Racah coefficients**, or 6j coefficients.

## 6 Irreducible tensor operators

Why introduce **irreducible tensor operators**:

1.  Classifying operators: **when the coordinates change, irreducible tensor operators follow definite transformation rules**;

2.  They simplify the calculation of matrix elements of irreducible tensor operators between angular-momentum eigenstates.

## 6.1 Transformation of operators

In the old coordinates, a function $\varphi(\vec r)$, acted on by an operator $T(\vec r)$, turns into another function $\psi(\vec r)$:

$$
\psi(\vec r)=T(\vec r)\,\varphi(\vec r).
$$

Apply a rotation $g\in SO(3)$ to the old coordinates; in the new coordinates the functions and the operator become, respectively,

$$
\varphi(\vec r)\to\varphi'(\vec r\,{}')=P_g\varphi(\vec r\,{}'),\qquad \psi(\vec r)\to\psi'(\vec r\,{}')=P_g\psi(\vec r\,{}'),\qquad T(\vec r)\to T'(\vec r\,{}'),
$$

where $P_g$ is the function transformation operator associated with $g$, which is unitary: $P_g^\dagger=P_g^{-1}$.

**Although the coordinates change (the coordinate axes are rotated), the value of a function at the same point in space does not, while the functional form in the new coordinates does change**; the form of the equation $\psi'(\vec r\,{}')=T'(\vec r\,{}')\varphi'(\vec r\,{}')$ is unchanged. Hence we should have

$$
P_g\psi(\vec r\,{}')=T'(\vec r\,{}')\,P_g\varphi(\vec r\,{}'),\qquad\text{or}\qquad \psi(\vec r)=P_g^{-1}T'(\vec r)\,P_g\,\varphi(\vec r).
$$

> **[Transformation of operators]**
> 
> $$T'(\vec r)=P_g\,T(\vec r)\,P_g^{-1}=P_g\,T(\vec r)\,P_g^\dagger .$$
>

## References

1. 韩其智，孙洪洲．《群论》．北京：北京大学出版社，1987．
2. 阮东．群论讲义．清华大学物理系．
