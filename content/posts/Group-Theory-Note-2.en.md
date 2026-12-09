---
title: "🙂Group Theory Note (2) | Basics of the Representation Theory of Finite Groups"
date: 2022-03-28T20:51:55+08:00
draft: false
math: true
tags: ["Group Theory", "Representation Theory", "Mathematical Physics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

I've been swamped with a pile of things lately and I'm exhausted, body and mind; copying out lecture notes has even become a way to de-stress...

<!--more-->

---

Anyway, this note covers some basic ideas of the representation theory of finite groups:

+ The definition of group representations.

+ Equivalence, reducibility and unitarity of group representations.

+ Group functions and group representation functions.

A group representation uses matrices, etc. as the objects that correspond homomorphically to the group elements, and thereby reproduces the structure of the group.

The structure of a group is generally finite and can be fully described, whereas group representations come in endless variety. This means that, using the properties of group representations, namely equivalence, reducibility and unitarity, we can pick out the most basic components among all representations and use them to represent the structure and other properties of the group.

Group representation theory is everywhere in physics, especially in quantum physics.

**Handwritten original (PDF):** [grouptheory_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_02/grouptheory_02_handwritten.pdf)

**LaTeX typeset version (PDF):** [grouptheory_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_02/grouptheory_02_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/489186466>

---

From the viewpoint of abstract groups, two isomorphic groups are exactly the same. For a finite group $G$, one can always find a homomorphic (isomorphic) **matrix group** corresponding to it; this matrix group $\Rightarrow$ a **linear representation** of $G$.

**Contents**: definition and classification of group representations, characters, basic theorems, computational techniques.

## 1　Basic Concepts of Group Representation Theory

Let $G=\{\dots,g,\dots\}$ be an abstract group, and $A(G)=\{\dots,A(g),\dots\}$ a matrix group on the linear space $R_n$.

> **[Representation of a Group]**
>
> If $G\sim A(G)$ (homomorphism), then $A(G)$ is called a matrix representation, or linear representation, or simply a **representation** of $G$. Homomorphic map $\Rightarrow$ the multiplication relations are preserved: if $g_1,g_2\in G$, then
> 
> $$A(g_1)A(g_2)=A(g_1g_2).$$
>

- The space acted on by $A(G)$, $R_n$ $\Rightarrow$ the **representation space** of the group $G$;

- The vector basis of $R_n$ $\Rightarrow$ the basis carrying the representation of the group $G$, i.e. the **basis of representation**;

- The dimension of $R_n$ (number of basis vectors) $\Rightarrow$ the **dimension of representation**.

If not only $G\sim A(G)$ but also $G\cong A(G)$, then $A(G)$ is a **faithful representation** of $G$; if only $G\sim A(G)$ holds but not $G\cong A(G)$, it is an **unfaithful representation**, which faithfully represents only the structure of the quotient group $G/H$ ($H$ being the kernel).

## 1.1　Simple Properties of Group Representations

1.  All representation matrices are square matrices;

2.  $A(e)=I$;

3.  Mutually inverse elements $\to$ inverse matrices: $A(g^{-1})=[A(g)]^{-1}$.

## 1.2　Basic Method for Finding Representations

1.  Take the group $G$ acting on a representation space $V$, and let $\{\dots,\varphi_i,\dots\}$ be a basis of $V$. Regard the group elements as some kind of "action" or "transformation".

2.  Act with each $g_\alpha\in G$ on $\{\dots,\varphi_i,\dots\}$ ($g$ acting on $\varphi\in V$). $g_\alpha\varphi_i$ can be expanded in the original basis:

$$
g_\alpha\varphi_i=\sum_j A_{ji}(g_\alpha)\,\varphi_j ,
$$

which gives the correspondence

$$
g_\alpha\longleftrightarrow A(g_\alpha)=\begin{pmatrix} & \vdots & \\ \cdots & A_{ji} & \cdots\\ & \vdots & \end{pmatrix}.
$$

The prerequisite, however, is to find a linear space on which the group can act.

The set of all the matrices so obtained, $A(G)=\{\dots,A(g_\alpha),\dots\}$, forms a representation of the group:

$$
\begin{aligned}
g_\alpha g_\beta\varphi_i&=g_\alpha\sum_j A_{ji}(g_\beta)\varphi_j=\sum_{j,k}A_{ji}(g_\beta)A_{kj}(g_\alpha)\varphi_k ,\\
g_\alpha g_\beta\varphi_i&=\sum_k A_{ki}(g_\alpha g_\beta)\varphi_k
\quad\Longrightarrow\quad A_{ki}(g_\alpha g_\beta)=\sum_j A_{kj}(g_\alpha)A_{ji}(g_\beta),
\end{aligned}
$$

i.e. we have the matrix identity $A(g_\alpha)A(g_\beta)=A(g_\alpha g_\beta)$.

## 1.3　Bases Common in Physical Applications

1.  The Cartesian coordinate system of $E^3$, $\{\vec i,\vec j,\vec k\}$;

2.  Function basis: an orthogonal, complete set of functions $\{\varphi_j(\vec r)\mid j=1,2,\dots,n\}$ spanning a function space. The basis functions are orthogonal, $\int\varphi_i^*(\vec r)\varphi_j(\vec r)\,d\vec r=\delta_{ij}$, and any wavefunction in the function space can be expanded in them: $\Phi(\vec r)=\sum_i c_i\varphi_i(\vec r)$.

## 1.4　From the Coordinate Basis to the Function Basis

The elements of the group $G$ act on $\vec r$: $\vec r\to\vec r\,{}'=g\vec r$, $g\in G$. Now choose the function space $W$ as the representation space, in two steps:

1.  In $V$, choose a vector basis $\{\dots,\vec e_i,\dots\}$, which naturally gives for $G$ a basic representation $A(G)$;

2.  Then consider the action of the group elements on the function basis. Under $g$, both the argument $\vec r$ and the functional form change:

$$
\vec r\to\vec r\,{}'=g\vec r,\qquad \varphi_i(\vec r)\to\varphi_i'(\vec r\,{}')\triangleq(g\circ\varphi_i)(\vec r\,{}').
$$

Not only is the argument changed, $\vec r\to\vec r\,{}'=g\vec r$, but so is the functional form, $\varphi\to\varphi'$.

The new function basis is $\{\dots,\varphi_i'(\vec r\,{}'),\dots\}$. $\varphi_i'(\vec r\,{}')$ cannot yet be expanded directly in the original function basis, because the arguments differ (the transformation $\vec r\to\vec r\,{}'$ may change the domain, or even refer to a different basis).

**Starting point**: the value of the function is unchanged by the transformation,

$$
\varphi'(\vec r\,{}')=\varphi(\vec r)\quad\Longrightarrow\quad\varphi'(g\vec r)=\varphi(\vec r).
$$

For example, a temperature field does not depend on the choice of basis.

**Active viewpoint**: $\varphi_i'(\vec r)=\varphi_i(g^{-1}\vec r)$. That is, $\varphi_i'(\vec r)$ is a new function on the original reference frame, whose value at $\vec r$ is the value of the original function at $g^{-1}\vec r$. Since $\varphi_i(g^{-1}\vec r)\in W$, $\varphi_i'(\vec r)=\varphi_i(g^{-1}\vec r)$ can be expanded in the original function basis:

$$
\varphi_i'(\vec r)=\varphi_i(g^{-1}\vec r)=\sum_j B_{ji}(g)\,\varphi_j(\vec r).
$$

The correspondence is now settled; one should still prove that it meets the requirement of a representation (the multiplication relation).

## 1.5　Examples of Finding Group Representations

**Example 1**　 All elements correspond to the identity matrix $\Rightarrow$ the **identity representation**.

**Example 2**　 Representation of the group of rotations about a fixed spatial axis $\vec k$, $SO(2)=\{C_k(\theta)\}$ (which matrices does it correspond to?). The orthonormal basis is $\{\vec i,\vec j,\vec k\}$. Write down the result of a group element acting on these basis vectors as a linear combination of $\vec i,\vec j,\vec k$ (i.e. expand in $\vec i,\vec j,\vec k$):

$$
\begin{aligned}
\vec i\,{}'&=C_k(\theta)\vec i=\cos\theta\,\vec i+\sin\theta\,\vec j+0\,\vec k,\\
\vec j\,{}'&=C_k(\theta)\vec j=-\sin\theta\,\vec i+\cos\theta\,\vec j+0\,\vec k,\\
\vec k\,{}'&=C_k(\theta)\vec k=0\,\vec i+0\,\vec j+1\,\vec k .
\end{aligned}
$$

Note that the ordering here is $\vec e_i\,{}'=\sum_j A_{ji}\vec e_j$: the expansion coefficients of $\vec e_i\,{}'$ form the $i$-th column of the matrix. Hence the matrix representation is (matrix elements denoted $A_{ij}$)

$$
A(C_k(\theta))=\begin{pmatrix}\cos\theta&-\sin\theta&0\\ \sin\theta&\cos\theta&0\\ 0&0&1\end{pmatrix}.
$$

**Example 3** Representations of the group $D_3$　

1.  Take the representation space to be $E^3$, with orthogonal basis $\{\vec i,\vec j,\vec k\}$ and the origin at the centroid of the triangle. $D_3$ has two generators $a,b$, so it suffices to consider $a,b$.

![Figure 1](/posts/group-theory-note-2/fig_1.png)

For the action of $a$:

$$
\begin{cases}\vec i\,{}'=a\vec i=-\vec i\\ \vec j\,{}'=a\vec j=\vec j\\ \vec k\,{}'=a\vec k=-\vec k\end{cases}
\qquad A(a)=\begin{pmatrix}-1&0&0\\0&1&0\\0&0&-1\end{pmatrix};
$$

and for the action of $b$:

$$
\begin{cases}\vec i\,{}'=b\vec i=\tfrac12\vec i+\tfrac{\sqrt3}{2}\vec j+0\vec k\\[2pt] \vec j\,{}'=b\vec j=\tfrac{\sqrt3}{2}\vec i-\tfrac12\vec j+0\vec k\\[2pt] \vec k\,{}'=b\vec k=0\vec i+0\vec j-1\vec k\end{cases}
\qquad A(b)=\begin{pmatrix}\tfrac12&\tfrac{\sqrt3}{2}&0\\ \tfrac{\sqrt3}{2}&-\tfrac12&0\\ 0&0&-1\end{pmatrix}.
$$

$\Rightarrow$ From these, all elements of the group can be generated:

$$
\begin{aligned}
A(e)&=A(a)^2=A(b)^2=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}, &
A(c)&=A(b)A(a)A(b)=\begin{pmatrix}\tfrac12&-\tfrac{\sqrt3}{2}&0\\ -\tfrac{\sqrt3}{2}&-\tfrac12&0\\ 0&0&-1\end{pmatrix},\\
A(d)&=A(a)A(b)=\begin{pmatrix}-\tfrac12&-\tfrac{\sqrt3}{2}&0\\ \tfrac{\sqrt3}{2}&-\tfrac12&0\\ 0&0&1\end{pmatrix}, &
A(f)&=A(b)A(a)=\begin{pmatrix}-\tfrac12&\tfrac{\sqrt3}{2}&0\\ -\tfrac{\sqrt3}{2}&-\tfrac12&0\\ 0&0&1\end{pmatrix}.
\end{aligned}
$$

1.  Choose a 6-dimensional function space as the representation space, with basis

$$
\{\phi_1(\vec r)=x^2,\ \phi_2(\vec r)=y^2,\ \phi_3(\vec r)=z^2,\ \phi_4(\vec r)=xy,\ \phi_5(\vec r)=yz,\ \phi_6(\vec r)=zx\}.
$$

First consider the action of $a$. From the discussion in 1, $\left(\begin{smallmatrix}x'\\y'\\z'\end{smallmatrix}\right)=\left(\begin{smallmatrix}-1&&\\&1&\\&&-1\end{smallmatrix}\right)\left(\begin{smallmatrix}x\\y\\z\end{smallmatrix}\right)$, and $a=a^{-1}$. Acting on the basis, we have $a\circ\phi_1(\vec r)=\phi_1'(\vec r)=\phi_1(a^{-1}\vec r)=(x')^2=(-x)^2=x^2=1\,\phi_1(\vec r)$. Similarly,

$$
\begin{cases}
a\circ\phi_1(\vec r)=\phi_1(a^{-1}\vec r)=(x')^2=(-x)^2=x^2=1\,\phi_1(\vec r)\\
a\circ\phi_2(\vec r)=\phi_2(a^{-1}\vec r)=(y')^2=y^2=1\,\phi_2(\vec r)\\
a\circ\phi_3(\vec r)=\phi_3(a^{-1}\vec r)=(z')^2=(-z)^2=z^2=1\,\phi_3(\vec r)\\
a\circ\phi_4(\vec r)=\phi_4(a^{-1}\vec r)=x'y'=(-x)y=-xy=-1\,\phi_4(\vec r)\\
a\circ\phi_5(\vec r)=\phi_5(a^{-1}\vec r)=y'z'=y(-z)=-yz=-1\,\phi_5(\vec r)\\
a\circ\phi_6(\vec r)=\phi_6(a^{-1}\vec r)=z'x'=(-z)(-x)=zx=1\,\phi_6(\vec r)
\end{cases}
$$

Writing this in matrix form, $(\phi_1',\dots,\phi_6')=(\phi_1,\dots,\phi_6)\,A(a)$, we get

$$
A(a)=\operatorname{diag}(1,\ 1,\ 1,\ -1,\ -1,\ 1).
$$

Similarly one obtains a group representation by 6-dimensional square matrices. (The higher the dimension, the more likely it is to be isomorphic.)

The group representations above generally require that, in the group $G$, the elements $g$ have a clear physical meaning.

## 2　Equivalence of Representations

Group representation $\Rightarrow$ a set of matrices in some basis; the basis can be chosen arbitrarily $\Rightarrow$ $\infty$ representations.

**Question**: how many "independent" representations does it take to fully capture the essence of a group?

> **[Equivalent Representations]**
>
> If $A(G)=\{\dots,A(g),\dots\}$ is a representation of $G=\{\dots,g,\dots\}$, then (with $X$ nonsingular)
> 
> $$A'(G)=XA(G)X^{-1}=\{\dots,XA(g)X^{-1},\dots\}$$
>
> is also a representation of $G$, and $A'$ and $A$ are said to be **equivalent**. Multiplication relations are unchanged under similarity transformations.
>

Equivalent representations $\Rightarrow$ representations of the same group in different bases. Suppose the representation space $V$ has two different bases $\varphi=\{\dots,\varphi_i,\dots\}$ and $\varphi'=\{\dots,\varphi_i',\dots\}$, related as follows ($S$: transition matrix):

$$
\begin{aligned}
\varphi_i'&=\sum_j S_{ji}\varphi_j,\qquad g_\alpha\varphi_i=\sum_j A_{ji}(g_\alpha)\varphi_j,\\
g_\alpha\varphi_i'&=g_\alpha\sum_j S_{ji}\varphi_j=\sum_{j,k}S_{ji}A_{kj}(g_\alpha)\varphi_k
=\sum_{j,k,l}S_{ji}A_{kj}(g_\alpha)(S^{-1})_{lk}\varphi_l'\\
&=\sum_j\big(S^{-1}AS\big)_{ji}\varphi_j' .
\end{aligned}
$$

Hence $A'(G)=S^{-1}A(G)S$ (i.e. $X=S^{-1}$ in the definition).

## 3　Reducibility of Representations

**Reducibility of representation**: choose a suitable basis so that the representation matrices have a **block structure**:

$$
\left(\begin{array}{c|c}A&B\\\hline 0&C\end{array}\right)\ \Rightarrow\ \text{block structure},\qquad
\left(\begin{array}{c|c}A&0\\\hline 0&C\end{array}\right)\ \Rightarrow\ \text{diagonal block structure}.
$$

## 3.1　Reducible Representations

> **[Reducible Representation]**
>
> If $A(G)$ has an equivalent representation $A'(G)=XA(G)X^{-1}$ ($X$ a nonsingular matrix) with triangular block structure, i.e. $\forall g\in G$
> 
> $$A'(g)=\begin{pmatrix}C(g)&N(g)\\0&B(g)\end{pmatrix},$$
>
> so that all representation matrices have the same block structure, then $A(G)$ is called a **reducible representation**.
>

In $A'(G)$, the 2 diagonal square blocks $C(G)$ and $B(G)$ are both representations of the group:

$$
\begin{aligned}
A'(g_\alpha)A'(g_\beta)&=\begin{pmatrix}C(g_\alpha)&N(g_\alpha)\\0&B(g_\alpha)\end{pmatrix}\begin{pmatrix}C(g_\beta)&N(g_\beta)\\0&B(g_\beta)\end{pmatrix}\\
&=\begin{pmatrix}C(g_\alpha)C(g_\beta)&C(g_\alpha)N(g_\beta)+N(g_\alpha)B(g_\beta)\\0&B(g_\alpha)B(g_\beta)\end{pmatrix},
\end{aligned}
$$

while on the other hand $A'(g_\alpha g_\beta)=\begin{pmatrix}C(g_\alpha g_\beta)&N(g_\alpha g_\beta)\\0&B(g_\alpha g_\beta)\end{pmatrix}$, hence

$$
C(g_\alpha)C(g_\beta)=C(g_\alpha g_\beta),\qquad B(g_\alpha)B(g_\beta)=B(g_\alpha g_\beta).
$$

$\Rightarrow$ This can be used to reduce group representations.

**From the viewpoint of the representation space**, the reducible representation $A'(G)$ has the form $\left(\begin{smallmatrix}C&N\\0&B\end{smallmatrix}\right)$ $\Rightarrow$ the representation space $V$ has a $G$-invariant proper subspace $W$: $\forall g\in G$, $\forall y\in W$, $A(g)y\in W$ (it never leaves this subspace). Hence

$$
V=W\oplus W^\perp=\{\underbrace{e_1,\dots,e_m}_{W},\ \underbrace{e_{m+1},\dots,e_n}_{W^\perp}\}, \qquad
y=\sum_{i=1}^m y_ie_i=\begin{pmatrix}y_i\\0\end{pmatrix}\begin{matrix}\}\ m\text{ rows}\\ \}\ n-m\text{ rows}\end{matrix},
$$

$$
A'(g)=\begin{pmatrix}C&N\\0&B\end{pmatrix}\ \Rightarrow\ A'(g)y=\begin{pmatrix}Cy\\0\end{pmatrix}.
$$

Here $A'$ is the result after a similarity transformation $\Rightarrow$ the original $A$ may not have triangular block structure, but it does have an invariant subspace.

When $N(g)\neq0$, $W^\perp$ is not an invariant subspace, and the representation is called an **indecomposable representation**, or a "reducible but not completely reducible" representation.

## 3.2　Completely Reducible Representations

> **[Completely Reducible Representation]**
>
> If $\exists\,A'(G)=XA(G)X^{-1}=\begin{pmatrix}C(g)&0\\0&B(g)\end{pmatrix}$ ($\forall g\in G$), then $A(G)$ is called a **completely reducible representation**. In this case both $W$ and $W^\perp$ are invariant subspaces.

## 3.3　Irreducible Representations

**Summary**: the reducibility of a group representation is closely tied to whether the representation space has a group-invariant proper subspace; a representation without any group-invariant proper subspace is an **irreducible representation**.

1.  This generalizes to the case of several irreducible subspaces;

2.  Given several irreducible representations of a group, a whole series of group representations can be constructed via matrix direct sums; this brings nothing essentially new.

So the target of our study of group representations narrows further $\to$ **find all inequivalent irreducible representations**.

**Example 1**　 Every one-dimensional representation of any group is irreducible, since matrix $\to$ scalar.

**Example 2**　 $G_2^c=\{a,\ a^2=e\}$ has 2 one-dimensional representations:

$$
A^1(e)\to1,\ A^1(a)\to1;\qquad A^2(e)\to1,\ A^2(a)\to-1.
$$

Constructing a 2-dimensional representation by matrix direct sum: $A(e)\to\left(\begin{smallmatrix}1&\\&1\end{smallmatrix}\right)$, $A(a)\to\left(\begin{smallmatrix}1&\\&-1\end{smallmatrix}\right)$; essentially nothing new.

**Example 3**　 The additive group of real numbers $\tilde{\mathbb R}$. Given a constant $k$, let $A_k(x)=e^{kx}$; then $A_k(x+x')=A_k(x)A_k(x')=e^{k(x+x')}$. $\tilde{\mathbb R}$ has $\infty$ many inequivalent irreducible representations.

**Example 4** A 2-dimensional representation of $\tilde{\mathbb R}$　 $A(x)=\begin{pmatrix}1&0\\x&1\end{pmatrix}$, $A(x_1)A(x_2)=\begin{pmatrix}1&0\\x_1&1\end{pmatrix}\begin{pmatrix}1&0\\x_2&1\end{pmatrix}=\begin{pmatrix}1&0\\x_1+x_2&1\end{pmatrix}$.

This 2-dimensional representation is reducible: there is a $\tilde{\mathbb R}$-invariant subspace $W$, $e_1=\left(\begin{smallmatrix}0\\1\end{smallmatrix}\right)$, $\forall\vec r\in W$, $\vec r=r_1e_1=\left(\begin{smallmatrix}0\\r_1\end{smallmatrix}\right)$, $A(x)\vec r=\left(\begin{smallmatrix}1&0\\x&1\end{smallmatrix}\right)\left(\begin{smallmatrix}0\\r_1\end{smallmatrix}\right)=\left(\begin{smallmatrix}0\\r_1\end{smallmatrix}\right)\in W$. But the complementary space $\overline W$ is not $\tilde{\mathbb R}$-invariant, so this 2-dimensional representation is **reducible but indecomposable**.

**Example 5** $SO(2)=\{C_k(\theta)\}$　 Choose the representation space to be the 3-dimensional unitary space $V$, with orthonormal basis $\{\vec i,\vec j,\vec k\}$. Take

$$
A(C_k(\theta))=\begin{pmatrix}\cos\theta&-\sin\theta&0\\ \sin\theta&\cos\theta&0\\0&0&1\end{pmatrix},\qquad
X=\begin{pmatrix}1&i&0\\ i&1&0\\ 0&0&1\end{pmatrix},\qquad
XA(C_k(\theta))X^{-1}=\begin{pmatrix}e^{i\theta}&&\\&e^{-i\theta}&\\&&1\end{pmatrix}.
$$

$A(C_k(\theta))$ is a completely reducible representation. Correspondingly, the representation space $V$ decomposes into the direct sum of 3 mutually complementary $SO(2)$-invariant subspaces.

**Example 6** Reducing the 3-dimensional representation of $D_3$　 All elements of $A(D_3)$ have diagonal block structure (§1, Example 3):

$$
A(a)=\begin{pmatrix}-1&&\\&1&\\&&-1\end{pmatrix},\quad
A(b)=\begin{pmatrix}\tfrac12&\tfrac{\sqrt3}{2}&0\\ \tfrac{\sqrt3}{2}&-\tfrac12&0\\0&0&-1\end{pmatrix},\quad
A(e),\ A(c),\ A(d),\ A(f)\ \text{as in §1, Example 3}.
$$

**1-dimensional irreducible representation**: $A_1(e,d,f)=1$, $A_1(a,b,c)=-1$.

**2-dimensional irreducible representation**:

$$
\begin{aligned}
\Gamma(e)&=\begin{pmatrix}1&0\\0&1\end{pmatrix}, &
\Gamma(d)&=\begin{pmatrix}-\tfrac12&-\tfrac{\sqrt3}{2}\\ \tfrac{\sqrt3}{2}&-\tfrac12\end{pmatrix}, &
\Gamma(f)&=\begin{pmatrix}-\tfrac12&\tfrac{\sqrt3}{2}\\ -\tfrac{\sqrt3}{2}&-\tfrac12\end{pmatrix},\\
\Gamma(a)&=\begin{pmatrix}-1&0\\0&1\end{pmatrix}, &
\Gamma(b)&=\begin{pmatrix}\tfrac12&\tfrac{\sqrt3}{2}\\ \tfrac{\sqrt3}{2}&-\tfrac12\end{pmatrix}, &
\Gamma(c)&=\begin{pmatrix}\tfrac12&-\tfrac{\sqrt3}{2}\\ -\tfrac{\sqrt3}{2}&-\tfrac12\end{pmatrix}.
\end{aligned}
$$

They are the "building blocks" of group representations: other representations are just their matrix direct sums. $\Gamma$ can neither be diagonalized simultaneously nor be diagonalized by a similarity transformation $\Rightarrow$ $\Gamma$ is irreducible.

The basis of $\Gamma$, $\{\vec i,\vec j\}$, spans a $D_3$-invariant subspace $W$, and $\{\vec k\}$ spans another invariant subspace of $D_3$, $W^\perp$ $\Rightarrow$ $E^3=W\oplus W^\perp$.

## 4　Unitarity of Representations

> **[Unitary Representation]**
>
> If all representation matrices are unitary matrices, the representation is called a **unitary representation**:
> 
> $$A^\dagger(g)=A^{-1}(g)=A(g^{-1}).$$
>

The representation space carrying a unitary representation $\to$ a complex inner product space.

**Example 1**　 The 3-dimensional representation of the group $D_3$ $\to$ unitary.

> **[Theorem]**
>
> Unitary representation is reducible $\Rightarrow$ it is completely reducible.

*Proof.* Let $A(G)$ be a reducible unitary representation of the group $G$, with representation space $V$ a unitary space. Reducibility $\Rightarrow$ $V$ has an invariant proper subspace $W$: $\forall y\in W$, $g\in G$, $A(g)y\in W$. $V$ decomposes into the direct sum of $W$ and its orthogonal complement $W^\perp$,

$$
W^\perp=\{x\in V\mid\langle x|y\rangle=0,\ \forall y\in W\}.
$$

It only remains to show that $W^\perp$ is also an invariant subspace of $G$: $\forall x\in W^\perp$, $y\in W$,

$$
\langle A(g)x|y\rangle=\langle x|A^\dagger(g)y\rangle=\langle x|A(g^{-1})y\rangle=\langle x|y'\rangle=0\qquad(y'=A(g^{-1})y\in W).
$$

Hence $W^\perp$ is also an invariant subspace of $G$. $\square$

**Corollary.** A finite-dimensional unitary representation $\to$ can be decomposed into the direct sum of several irreducible unitary representations.

For a finite group, the task of finding its representations $\to$ **all inequivalent, irreducible, unitary representations**.

**Summary.**

$$
\begin{array}{lll}
\hline
\text{(1) Equivalence} & A'(G)=X^{-1}A(G)X\ \text{and}\ A(G)\ \text{are equivalent} & \text{equivalent}\\\hline
\text{(2) Decomposability (reducibility)} & \begin{pmatrix}C&N\\0&B\end{pmatrix} & \text{indecomposable}\\[10pt]
 & \begin{pmatrix}C&0\\0&B\end{pmatrix} & \text{completely reducible}\\[10pt]
 & \text{cannot be reduced further (essential)} & \text{irreducible}\\\hline
\text{(3) Unitarity} & \text{we will see later that unitarity is of general significance} & \\\hline
\end{array}
$$

Irreducibility is related to symmetry and quantum numbers.

## 5　Theory and Applications

## 5.1　Maschke's Theorem

> **[Maschke's Theorem]**
>
> Any representation of a finite group on an inner product space is equivalent to a unitary representation.

The statement above is usually called the unitarity theorem for representations of finite groups.

*Proof.* Suppose an order-$n$ group $G$ has, on the inner product space $V$, a non-unitary representation $A$: $\exists\,(A(g_i)x|A(g_i)y)\neq(x|y)$. We now prove that there exists on $V$ a nonsingular linear square matrix $X$ such that the representation equivalent to $A$, $X^{-1}AX$, is unitary.

**Define a new inner product**

$$
\langle x|y\rangle=\frac1n\sum_{j=1}^n\big(A(g_j)x\,\big|\,A(g_j)y\big).
$$

By the **rearrangement theorem**,

$$
\begin{aligned}
\langle A(g_i)x|A(g_i)y\rangle&=\frac1n\sum_{j=1}^n\big(A(g_i)A(g_j)x\,\big|\,A(g_i)A(g_j)y\big)
=\frac1n\sum_{k=1}^n\big(A(g_k)x\,\big|\,A(g_k)y\big)=\langle x|y\rangle .
\end{aligned}
$$

**Under the new inner product, $A$ is a unitary representation.**

Let $e=\{e_1,\dots,e_n\}$ be a basis of $V$ under the inner product $(\cdot|\cdot)$, and $f=\{f_1,\dots,f_n\}$ a basis under the new inner product $\langle\cdot|\cdot\rangle$, both orthonormal: $(e_i|e_j)=\delta_{ij}=\langle f_i|f_j\rangle$.

**Question**: how do we relate the $e$-basis and the $f$-basis? Let $f_i=Xe_i$; such a matrix $X$ certainly exists, $(e_j|f_i)=(e_j|X|e_i)$. Hence

$$
\langle Xx|Xy\rangle=\sum_{i,j}\langle x_if_i|y_jf_j\rangle=\sum_{i,j}x_i^*y_j\langle f_i|f_j\rangle=\sum_i x_i^*y_i=(x|y).
$$

Therefore

$$
\big(X^{-1}A(g_i)Xx\,\big|\,X^{-1}A(g_i)Xy\big)
\overset{\text{def. of new inner product}}{=}\langle A(g_i)Xx|A(g_i)Xy\rangle
\overset{\text{rearrangement theorem}}{=}\langle Xx|Xy\rangle=(x|y),
$$

so $X^{-1}AX$ is a unitary representation. $\square$

**Geometric meaning**: given an inner product space $\Rightarrow$ choose an orthonormal basis, and the matrices of unitary transformations are unitary matrices; if a non-orthogonal basis is chosen instead, the corresponding matrices are non-unitary.

$\Rightarrow$ For finite groups, a reducible representation $\to$ is completely reducible (first turn it into a unitary representation, then apply the theorem of §4).

**Central task of the representation theory of finite groups**: **find all inequivalent, irreducible unitary representations** (a non-unitary representation can always be turned into a unitary one).

## 5.2　Schur's Lemmas

(Schur, 1905) Matrix theory $\to$ group representation theory $\to$ the orthogonality theorem satisfied by inequivalent irreducible representations.

> **[Schur's Lemma 1 (complex representations only)]**
>
> If $\exists\,M$ commuting with all representation matrices of an irreducible representation of the group $G$, call it $A$: $[M,A(g)]=0$, $\forall g\in G$, then $M$ must be a constant matrix:
> 
> $$M=\lambda I=\lambda\begin{pmatrix}1&&\\&\ddots&\\&&1\end{pmatrix}.$$
>

Since $[I,A]=0$ always holds, if one finds a solution with $M\neq\lambda I$, the representation is reducible. This provides a criterion for whether a representation is reducible: if $M$ satisfies $[M,A(G)]=0$,

- if $M$ can only be a constant matrix $\Rightarrow$ irreducible;

- if there is a non-constant $M$ $\Rightarrow$ reducible.

**Example 1** For $SO(2)=\{C_k(\theta)\}$: reducibility of the 2-dimensional representation $A=\left(\begin{smallmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{smallmatrix}\right)$　 Let $M=\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)$; substituting into $[M,A]=0$ gives a system of equations in 4 unknowns, whose solution is $a=d$, $b=-c$. $M$ is not a constant matrix $\Rightarrow$ $A$ is a reducible representation (one can further show that it is completely reducible).

**Example 2** All irreducible representations of any Abelian group are 1-dimensional　 If $A(\mathcal R)$ is an irreducible representation of the Abelian group $\mathcal R=\{\dots,a,\dots\}$, preserving the multiplication relations requires

$$
\forall\,a,a'\in\mathcal R:\quad A(a)A(a')=A(a')A(a)\qquad\text{(dimension not yet known)}.
$$

That is, there exists a matrix commuting with all of $A(\mathcal R)$, namely $M=A(a)$, and $a$ can be chosen arbitrarily (Abelian). By Schur's Lemma 1 (irreducible, and there exists $M$ commuting with it) $\Rightarrow$ $\forall a'\in\mathcal R$, $A(a')=M(a')\,I$, where $M(a')$ is a complex number. If $A(\mathcal R)$ is irreducible, it must be 1-dimensional.

**Example 3** Irreducible representations of the 2D rotation group $SO(2)=\{C_k(\theta)\}$　 $SO(2)$ is Abelian, so its irreducible representations must be 1-dimensional: $A(C_k(\theta))=a(\theta)$, where $a(\theta)$ is a complex-valued continuous function, and

$$
a(\theta_1+\theta_2)=a(\theta_1)a(\theta_2)
\ \overset{\ \frac{d}{d\theta_1}\big|_{\theta_1=0}\ }{\Longrightarrow}\ a'(\theta_2)=a'(0)a(\theta_2)
\ \Rightarrow\ a(\theta)=a(0)\,e^{a'(0)\theta}.
$$

Let $a'(0)=im$, $a(0)=1$ $\Rightarrow$ unitary; the periodic boundary condition $a(\theta)=a(\theta+2\pi)$ $\Rightarrow$ $m\in\mathbb Z$. This gives all irreducible unitary representations of $SO(2)$, $a_m(\theta)=e^{im\theta}$. Are they mutually inequivalent? In 1 dimension $Xa(\theta)X^{-1}=a(\theta)$, so representations with different $m$ are mutually inequivalent.

> **[Schur's Lemma 2]**
>
> Let $A$ and $B$ be **inequivalent irreducible representations** of $G$, with dimensions $S_A$ and $S_B$ respectively. If $\exists$ an $S_B\times S_A$ matrix $M$ such that
> 
> $$\underset{(S_B\times S_A)(S_A\times S_A)}{MA(g)}=\underset{(S_B\times S_B)(S_B\times S_A)}{B(g)M},\qquad\forall g\in G,$$
>
> then necessarily $M=0$.
>

**Converse**: a criterion for whether two representations of equal dimension are equivalent: if $S_A=S_B$ and $\exists\,M\neq0$ such that $MA=BM$, then $A$ and $B$ are equivalent.

## 6　Group Functions and Group Representation Functions

To state and understand the orthogonality and completeness theorems more concisely, we introduce the concept of group functions.

> **[Group Function]**
>
> If there is a map from the group $G=\{\dots,g_i,\dots\}$ into $\mathbb C$, $\varphi:\ g_i\mapsto\varphi(g_i)$, with $\varphi(g_i)$ a complex number (mapping into a number field), then $\varphi(g_i)$ is called a **group function** on $G$.

> **[Theorem]**
>
> A finite group of order $n$ has only $n$ linearly independent group functions.

For the order-$n$ group $G=\{\dots,g_i,\dots\}$, the $n$ group functions are $f_i(g_j)=\delta_{ij}$; any $\varphi(g_i)$ can be expanded in $\{f_k(g_i)\}$:

$$
\varphi(g_i)=\sum_{k=1}^n\varphi_kf_k(g_i)\qquad(\varphi_k=\varphi(g_k)).
$$

$\operatorname{Span}\{f_k(g_i)\mid k=1,2,\dots,n\}$ $\to$ the group function space $V_G$.

In $V_G$ one can introduce an inner product (of group functions) $\langle\cdot|\cdot\rangle$:

$$
\langle\varphi_k|\varphi_l\rangle\equiv\frac1n\sum_{i=1}^n\varphi_k^*(g_i)\varphi_l(g_i).
$$

Under this inner product, $\{f_k(g_i)\mid k=1,\dots,n\}$ is orthogonal but not normalized:

$$
\langle f_k|f_l\rangle=\frac1n\sum_{i=1}^nf_k^*(g_i)f_l(g_i)=\frac1n\sum_{i=1}^n\delta_{ik}\delta_{il}=\frac1n\delta_{kl},
$$

so $\{\sqrt n\,f_k(g_i)\mid k=1,2,\dots,n\}$ $\Rightarrow$ an orthonormal basis of $V_G$.

> **[Group Representation Function]**
>
> $A(G)$ is a representation of $G$, and $A(g)$ is a matrix $\Rightarrow$ $A_{ij}(g)$ is a function on $G$. Since it comes from a group representation, it is called a **group representation function**.

- $A(G)$ has dimension $S_A$ $\Rightarrow$ $S_A^2$ group representation functions.

- Conversely, given $g\in G$, the $S_A^2$ group representation functions give the set of $A_{ij}(g)$ $\Rightarrow$ the representation matrix of $g$, $A(g)=\left(\begin{smallmatrix}\square&\square&\cdots&\square\\ \square&\square&\cdots&\square\\ \vdots&\vdots&\ddots&\vdots\\ \square&\square&\cdots&\square\end{smallmatrix}\right)$.

- Independent group functions $\to$ the group function space, which is $n$-dimensional ($n$ being the order of the group).

- Independent group representation functions $\to$ span a linear space (the group representation function space).

## 7　Orthogonality Theorem and Completeness Theorem

The **orthogonality theorem** and the **completeness theorem** give the relations among the matrix elements of inequivalent, irreducible, unitary representations.

> **[Orthogonality Theorem]**
>
> Let a finite group of order $n$ have inequivalent, irreducible unitary representations $A^{(p)}(G)$ and $A^{(r)}(G)$, with dimensions $S_p$ and $S_r$ respectively. Then from $A^{(p)}(G)$ one obtains $S_p^2$ group representation functions $A^{(p)}_{\mu\nu}(g_k)$, and from $A^{(r)}(G)$ one obtains $S_r^2$ group representation functions $A^{(r)}_{\mu'\nu'}(g_k)$; these satisfy
> 
> $$\big\langle A^{(p)}_{\mu\nu}\big|A^{(r)}_{\mu'\nu'}\big\rangle\equiv\frac1n\sum_{k=1}^nA^{(p)*}_{\mu\nu}(g_k)A^{(r)}_{\mu'\nu'}(g_k)=\frac1{S_p}\delta_{pr}\delta_{\mu\mu'}\delta_{\nu\nu'}.$$
>

> **[Completeness Theorem]**
>
> For a finite group $G$, all its inequivalent irreducible unitary representations $A^{(i)}$ ($i=1,2,\dots,q$) generate the set of group representation functions $\{A^{(i)}_{\mu\nu}(g_k)\mid i=1,2,\dots,q;\ \mu,\nu=1,2,\dots,S_i\}$, which forms a complete set in the group representation function space $\iff$ any group function $\psi(g_k)$ can be expanded as a linear combination of $\{A^{(i)}_{\mu\nu}(g_k)\}$:
> 
> $$\psi(g_k)=\sum_{i\mu\nu}C^{(i)}_{\mu\nu}A^{(i)}_{\mu\nu}(g_k).$$
>

$C^{(i)}_{\mu\nu}$ are the expansion coefficients, $C^{(i)}_{\mu\nu}=S_i\big\langle A^{(i)}_{\mu\nu}\big|\psi\big\rangle$.

**Conclusion**: for a finite group $G$, the set of group representation functions generated by the inequivalent irreducible unitary representations $A^{(i)}$ ($i=1,2,\dots,q$) (every matrix element of all the representations)

$$
\{\sqrt{S_i}\,A^{(i)}_{\mu\nu}(g_k)\mid i=1,2,\dots,q;\ \mu,\nu=1,2,\dots,S_i\}
$$

is an orthonormal basis of the group representation function space, whose dimension is $\sum_iS_i^2$. On the other hand, the dimension of the group function space, $n$, $=$ the order of the group, $n$.

> **[Burnside's Theorem]**
>
> The sum of the squared dimensions of all inequivalent irreducible representations of a finite group $=$ the order of the group:
> 
> $$n=\sum_iS_i^2.$$
>

This strongly restricts the number and the dimensions of the inequivalent irreducible representations of a finite group. For example, group order $n<5$ $\Rightarrow$ all irreducible representations are 1-dimensional.

**Geometric picture.** A group representation function $A^{(p)}_{\mu\nu}$ can be viewed as a vector:

- $(p;\mu,\nu)$ $\Rightarrow$ different vectors ($p$: different representations; $\mu,\nu$: indices of the representation matrix);

- $(g_k)$ $\Rightarrow$ different $k$ are the component directions of the vector.

So the group representation function space can simply be understood as a vector space: orthogonality theorem for group representation functions $\Rightarrow$ orthogonality theorem in a vector space (orthonormality). The order of the group $n$ $\Rightarrow$ the total dimension of the vector space.

![Figure 2](/posts/group-theory-note-2/fig_2.png)

$$
\begin{array}{l|c|c}
\hline
 & \text{Group representation function space} & \text{Vector space}\\\hline
\text{Vector} & A^{(p)}_{\mu\nu} & \mathbf r_i\\
\text{Vector components} & A^{(p)}_{\mu\nu}(g_1),\ A^{(p)}_{\mu\nu}(g_2),\ \dots,\ A^{(p)}_{\mu\nu}(g_n) & r_{i1},\ r_{i2},\ r_{i3}\\
\text{Inner product} & \big\langle A^{(p)}_{\mu\nu}\big|A^{(r)}_{\mu'\nu'}\big\rangle=\tfrac1n\textstyle\sum_{k=1}^nA^{(p)*}_{\mu\nu}(g_k)A^{(r)}_{\mu'\nu'}(g_k) & (\mathbf r_i|\mathbf r_j)=\textstyle\sum_{\alpha=1}^3r^*_{i\alpha}r_{j\alpha}\\
\text{Orthonormality} & \big\langle A^{(p)}_{\mu\nu}\big|A^{(r)}_{\mu'\nu'}\big\rangle=\tfrac1{S_p}\delta_{pr}\delta_{\mu\mu'}\delta_{\nu\nu'} & (\mathbf r_i|\mathbf r_j)=\delta_{ij}\\
\text{Orthonormal basis} & \{\dots,\sqrt{S_i}\,A^{(i)}_{\mu\nu}(g_k),\dots\} & \{\dots,\mathbf e_i\equiv\mathbf r_i,\dots\}\\
\text{Completeness} & \psi(g_k)=\textstyle\sum_{i\mu\nu}C^{(i)}_{\mu\nu}A^{(i)}_{\mu\nu}(g_k) & \mathbf r=\textstyle\sum_{i=1}^3r_i\mathbf e_i\\\hline
\end{array}
$$

**Example 1** (Group representation functions of $D_3$)　 The 3-dimensional representation of $D_3$ $\to$ the 1-dimensional $A_1$ and the 2-dimensional $\Gamma$ (§3). By Burnside's theorem

$$
6=1^2+2^2+x^2\ \Rightarrow\ x=1,
$$

so there is one more 1-dimensional representation: the identity representation $S$. The 6 rows of the table below are the 6 group representation functions:

$$
\begin{array}{c|cccccc}
\hline
\text{Vector} & e & d & f & a & b & c\\\hline
S & 1 & 1 & 1 & 1 & 1 & 1\\[2pt]
A_1 & 1 & 1 & 1 & -1 & -1 & -1\\[3pt]
\Gamma_{11} & 1 & -\tfrac12 & -\tfrac12 & -1 & \tfrac12 & \tfrac12\\[3pt]
\Gamma_{12} & 0 & -\tfrac{\sqrt3}{2} & \tfrac{\sqrt3}{2} & 0 & \tfrac{\sqrt3}{2} & -\tfrac{\sqrt3}{2}\\[3pt]
\Gamma_{21} & 0 & \tfrac{\sqrt3}{2} & -\tfrac{\sqrt3}{2} & 0 & \tfrac{\sqrt3}{2} & -\tfrac{\sqrt3}{2}\\[3pt]
\Gamma_{22} & 1 & -\tfrac12 & -\tfrac12 & 1 & -\tfrac12 & -\tfrac12\\\hline
\end{array}
$$

Each row is a basis vector in a 6-dimensional space, orthonormal after multiplication by $\sqrt{S_i}$. The inner product here is defined as

$$
\frac1n\sum_{g\in G}A^{(i)*}_{\mu\nu}(g)A^{(i')}_{\mu'\nu'}(g).
$$

## 8　Character Theory

Even for a given representation space, the representation of a group is not unique: choosing different bases may give different representations, related to each other by similarity transformations. We would like to find intrinsic properties of a representation that do not depend on the basis:

$$
\operatorname{Tr}(A)=\operatorname{Tr}(XAX^{-1})\ \Rightarrow\ \text{character}.
$$

> **[Character]**
>
> Let $A=\{A(g_\alpha)\}$ be a representation of $G=\{g_\alpha\}$. The **character** of the representation $A$ is
> 
> $$\chi^A=\Big\{\dots,\ \chi^A(g_\alpha)=\sum_iA_{ii}(g_\alpha),\ \dots\Big\}\qquad(\text{trace}),$$
>
> and $\chi^A(g_\alpha)$ is called the character of the group element $g_\alpha$.
>

$\chi^A:\ G\to\mathbb C\ (\mathbb R)$ is a group function; when it takes values in $\mathbb C$ it is called a complex character.

**Example 1** Characters of the 3 inequivalent irreducible representations of $D_3$

$$
\begin{array}{c|cccccc}
 & e & d & f & a & b & c\\\hline
\chi^S & 1 & 1 & 1 & 1 & 1 & 1\\
\chi^{A_1} & 1 & 1 & 1 & -1 & -1 & -1\\
\chi^{\Gamma} & 2 & -1 & -1 & 0 & 0 & 0
\end{array}
$$

$\chi^{A_1}$ evaluated on $a,b,c$ gives $-1$: these involve space inversion. Since the identity $e\to I$, $\chi(e)$ reflects the dimension of the representation.

## 8.1　Properties of Characters

1.  For a given representation of the group, the character of the identity $\to$ the dimension.

2.  Equivalent representations (differing only by a similarity transformation) have the same character.

3.  Irreducible unitary representation $\to$ the norm of the character is 1 ($\langle\cdot|\cdot\rangle$ being the inner product of the group representation function space). From the orthogonality theorem for unitary representations, keeping only the diagonal elements:

$$
\frac1n\sum_{k=1}^nA^{(p)*}_{ii}(g_k)A^{(p)}_{i'i'}(g_k)=\frac1{S_p}\delta_{ii'}\quad(\delta_{pp}\delta_{ii'}\delta_{ii'}=\delta_{ii'}),
$$

and summing over $i,i'$, $\sum_i\sum_{i'}$:

$$
\frac1n\sum_{k=1}^n\chi^{(p)*}(g_k)\chi^{(p)}(g_k)=\frac1{S_p}\sum_i\sum_{i'}\delta_{ii'}=\frac1{S_p}S_p=1,
      \qquad\text{i.e.}\ \langle\chi^{(p)}|\chi^{(p)}\rangle=1,
$$

where $\langle\chi^{(p)}|\chi^{(r)}\rangle=\frac1n\sum_{k=1}^n\chi^{(p)*}(g_k)\chi^{(r)}(g_k)$ ($p,r$ label different representations; since the trace has been taken, no dimension indices remain). This property can serve as a criterion for whether a representation is reducible.

4.  The characters of inequivalent irreducible unitary representations are orthogonal: the characters of the $p$-th and $r$-th irreducible representations satisfy $\langle\chi^{(p)}|\chi^{(r)}\rangle=0$. The orthogonality theorem contains $\delta_{pr}$; just trace out the $\delta_{\mu\mu'}\delta_{\nu\nu'}$ part.

> **[First Orthogonality Relation for Characters]**
>
> Combining (3) and (4) $\Rightarrow$ $\langle\chi^{(p)}|\chi^{(r)}\rangle=\delta_{pr}$.

1.  The character of a reducible representation $=$ the sum of the characters of all the irreducible representations it contains.

*Proof.* If $A$ is a reducible representation of $G$, it can be reduced to a matrix direct sum of finitely many inequivalent irreducible representations:

$$
A(g_k)=\bigoplus_{i=1}^q m_iA^{(i)}(g_k),\qquad g_k\in G.
$$

Taking the trace gives $\chi^A(g_k)=\sum_{i=1}^q m_i\chi^{(i)}(g_k)$. $\square$

## References

1. 韩其智，孙洪洲．《群论》．北京：北京大学出版社，1987．
2. 阮东．群论讲义．清华大学物理系．
