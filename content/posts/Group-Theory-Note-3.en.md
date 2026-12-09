---
title: "🙃Group Theory Note (3) | Character Theory, Direct-Product Representations, Generalized Projection Operators"
date: 2022-04-16T18:19:22+08:00
draft: false
math: true
tags: ["Group Theory", "Representation Theory", "Mathematical Physics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Midterms are coming and I still haven't been to a single lecture, so time to cram group theory. And the TOEFL is coming too, wish me luck so I don't flunk it TAT

<!--more-->

This time the topics are character theory, direct-product representations, and generalized projection operators.

Once an inner product is defined on the space of group functions, character theory lets us conveniently decide whether group representations are reducible and whether they are equivalent; with the inner product we can also extract the most basic irreducible "components" of a reducible representation.

Direct-product representations include both representations of direct-product groups and direct products of representations. Using character theory we can separate out the basic constituents of a direct product of representations, i.e. which irreducible representations it is a direct sum of.

The theory of generalized projection operators is a more visual way of understanding group representations in the representation space: the direct sum of the most basic irreducible representation spaces makes up the whole representation space (the space the group elements act on), and the generalized projection operator $P_{ki}^{(p)}$ projects any vector of a representation space onto a particular basis vector of a representation $A^{(p)}$, namely $\psi_i^{(p)}$, and transfers it to the $\psi_k^{(p)}$ direction. It is similar to $|k^{(p)}\rangle \langle i^{(p)}|$ in quantum mechanics, so bra-ket notation gives a fairly intuitive picture.

The notes follow below～

**Handwritten original (PDF):** [grouptheory_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_03/grouptheory_03_handwritten.pdf)

**LaTeX typeset version (PDF):** [grouptheory_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_03/grouptheory_03_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/499715522>

---

## 1 All irreducible representations of $D_3$ (continued from the previous note)

**Example 1** The three-dimensional representation of $D_3$. The $D_3$ representation in three-dimensional space can be reduced to a 1-dimensional representation $A_1$ and a 2-dimensional representation $\Gamma$. From $\sum_i S_i^2=n$:

$$
6=1^2+2^2+x^2\ \Rightarrow\ x=1 ,
$$

so there is one more 1-dimensional representation, namely the **identity representation** $S$.

Regarding every matrix element of every irreducible representation as a function on the group, we get 6 group representation functions:

$$
\begin{array}{c|cccccc}
\hline
 & e & d & f & a & b & c\\ \hline
S & 1 & 1 & 1 & 1 & 1 & 1\\
A_1 & 1 & 1 & 1 & -1 & -1 & -1\\
\Gamma_{11} & 1 & -1/2 & -1/2 & 1 & -1/2 & -1/2\\
\Gamma_{12} & 0 & \sqrt3/2 & -\sqrt3/2 & 0 & \sqrt3/2 & -\sqrt3/2\\
\Gamma_{21} & 0 & -\sqrt3/2 & \sqrt3/2 & 0 & \sqrt3/2 & -\sqrt3/2\\
\Gamma_{22} & 1 & -1/2 & -1/2 & -1 & 1/2 & 1/2\\ \hline
\end{array}
$$

Each row is a vector in a 6-dimensional space (a basis vector of the 6-dimensional space); after multiplying by $\sqrt{S_i}$ they are orthonormal, where the inner product is defined as $\frac1n\sum_{g\in G}A^{(i)*}_{\mu\nu}(g)\,A^{(i')}_{\mu'\nu'}(g)$.

## 2 Character theory

For a given representation space, the representation of a group is not unique either: choosing different bases may give different representations, related to each other by similarity transformations. We want to find intrinsic properties of a representation that do not depend on the basis. Since

$$
\operatorname{Tr}(A)=\operatorname{Tr}(XAX^{-1}) ,
$$

the trace is invariant under similarity transformations $\Rightarrow$ **character**.

> **[Character]**
>
> Let $A=\{A(g_\alpha)\}$ be a representation of $G=\{g_\alpha\}$. The character of the representation $A$ is
> 
> $$\chi^A=\Big\{\dots,\ \chi^A(g_\alpha)=\sum_i A_{ii}(g_\alpha),\ \dots\Big\},$$
>
> i.e. the trace of each representation matrix; $\chi^A(g_\alpha)$ is called the character of the group element $g_\alpha$. $\chi^A:\ G\to\mathbb C$ (or $\mathbb R$) is a **group function**; when it takes values in $\mathbb C$ it is called a complex character.
>

**Example 1** Characters of the 3 inequivalent irreducible representations of $D_3$

$$
\begin{array}{c|cccccc}
 & e & d & f & a & b & c\\ \hline
\chi^S & 1 & 1 & 1 & 1 & 1 & 1\\
\chi^{A_1} & 1 & 1 & 1 & -1 & -1 & -1\\
\chi^{\Gamma} & 2 & -1 & -1 & 0 & 0 & 0
\end{array}
$$

$\chi^{A_1}$ restricted to $a,b,c$ equals $-1$: this involves spatial inversion. First column: since the identity element maps as $e\to I$, its trace gives the dimension of the representation.

## 2.1 Properties of characters

1.  For any representation of a group, **the character of the identity element $=$ the dimension of the representation**.

2.  **Equivalent representations (differing by a similarity transformation) have the same characters**.

3.  **Irreducible unitary representation $\Rightarrow$ the norm of the character is 1**. Here $\langle\cdot|\cdot\rangle$ is the inner product between group representations (group functions).  
By the orthogonality theorem for unitary representations, keeping only the diagonal elements:

$$
\frac1n\sum_{k=1}^n A^{(p)*}_{ii}(g_k)\,A^{(p)}_{i'i'}(g_k)=\frac1{S_p}\,\delta_{ii'}\qquad(\delta_{pp}\,\delta_{ii'}\,\delta_{ii'}=\delta_{ii'}) ,
$$

Summing over $i,i'$ with $\sum_i\sum_{i'}$:

$$
\frac1n\sum_{k=1}^n\chi^{(p)*}(g_k)\,\chi^{(p)}(g_k)=\frac1{S_p}\sum_i\sum_{i'}\delta_{ii'}=\frac1{S_p}\,S_p=1 ,
$$

i.e. $\langle\chi^{(p)}|\chi^{(p)}\rangle=1$, where

$$
\langle\chi^{(p)}|\chi^{(r)}\rangle=\frac1n\sum_{k=1}^n\chi^{(p)*}(g_k)\,\chi^{(r)}(g_k) .
$$

$p,r$ label different representations; the character has already been traced, so it carries no matrix indices (effectively 1-dimensional). This property can serve as a criterion for whether a representation is reducible.

4.  **Characters of inequivalent irreducible unitary representations are orthogonal**: the characters of the $p$-th and $r$-th irreducible representations satisfy $\langle\chi^{(p)}|\chi^{(r)}\rangle=0$. The orthogonality theorem contains $\delta_{pr}$; just take the trace of the $\delta_{\mu\mu'}\delta_{\nu\nu'}$ part.

> **[First orthogonality relation for characters]**
>
> Combining (3) and (4): $\langle\chi^{(p)}|\chi^{(r)}\rangle=\delta_{pr}$.

1.  **The character of a reducible representation $=$ the sum of the characters of all the irreducible representations it contains**.

*Proof.* If $A$ is a reducible representation of $G$, it can be reduced to a matrix direct sum of finitely many inequivalent irreducible representations

$$
A(g_k)=\sum_{i=1}^{q}\oplus\, m_iA^{(i)}(g_k),\qquad g_k\in G ,
$$

where $A^{(i)}$ is the irreducible representation of $G$ labeled $i$, and $m_i$ is the multiplicity with which $A$ contains $A^{(i)}$. Summing the diagonal elements $\Rightarrow$

$$
\chi^A(g_k)=\sum_{i=1}^{q}m_i\,\chi^{(i)}(g_k) .
$$

$\square$

By the first orthogonality relation,

$$
m_i=\langle\chi^{(i)}|\chi^A\rangle=\frac1n\sum_{k=1}^n\chi^{(i)*}(g_k)\,\chi^A(g_k) ,
$$

This formula tells us, for $A$, how many copies of $A^{(i)}$ it contains ($m_i$ of them), which completes the reduction of the representation $A$. The order of the irreducible blocks along the diagonal, however, is not determined.

2.  **Representations with equal characters are equivalent**.

    *Proof.* If the representations $A,A'$ have the same characters, then the values obtained from $m_i=\langle\chi^{(i)}|\chi^A\rangle=\frac1n\sum_k\chi^{(i)*}(g_k)\chi^A(g_k)$, namely $m_i$ and $m_i'$, are the same $\Rightarrow$ they have the same reduction (apart from the order along the diagonal), so $A,A'$ are equivalent. $\square$

> **[Equivalence criterion ((2)+(6))]**
>
> Two representations are equivalent $\iff$ their characters are equal.

1.  **The norm of the character of a reducible representation is greater than 1**. Reducible $\Rightarrow$ there are at least 2 irreducible representations $A^{(p)}$, $A^{(q)}$ on the diagonal: either the two are equivalent, $m_p=2$; or they are inequivalent, $m_p=m_q=1$. Then from $\chi^A(g_k)=\sum_{i=1}^q m_i\chi^{(i)}(g_k)$,

$$
\langle\chi^A|\chi^A\rangle=\sum_{i,j}m_im_j\langle\chi^{(i)}|\chi^{(j)}\rangle=\sum_{i,j}m_im_j\,\delta_{ij}=\sum_i m_i^2>1 .
$$

2.  **Elements of the same class have equal characters**.

*Proof.* $\forall g\in G$, the set of elements in the same class as $g$ is $\{hgh^{-1}\mid h\in G\}$.

$$
\begin{aligned}
      \chi^A(hgh^{-1})&=\sum_i A_{ii}(hgh^{-1})=\sum_{ijk}A_{ij}(h)A_{jk}(g)A_{ki}(h^{-1})\\
      &=\sum_{ijk}A_{ki}(h^{-1})A_{ij}(h)A_{jk}(g)=\sum_{jk}\delta_{kj}A_{jk}(g)=\sum_j A_{jj}(g)=\chi^A(g).
      \end{aligned}
$$

$\square$

Because of property (8), it is convenient to introduce the notion of a **class function** for characters: a group function satisfying $f(K_i)=f(g_i)$, i.e. constant on each class, is called a class function, where $K_i$ is the class of $G$ containing $g_i$, $K_i=\{hg_ih^{-1}\mid h\in G\}$; thus $f(K_i)$ is a function defined on classes.

Using the properties of class functions, the first orthogonality relation for characters can be written as

$$
\frac1n\sum_{i=1}^{q}n_i\,\chi^{(p)*}(K_i)\,\chi^{(r)}(K_i)=\delta_{pr},
$$

where $q$ is the total number of classes and $n_i$ is the number of elements in the class $K_i$.

1.  **Second orthogonality relation for characters**

> **[Second orthogonality relation for characters]**
> 
> $$\frac{n_i}{n}\sum_{p=1}^{q}\chi^{(p)*}(K_i)\,\chi^{(p)}(K_{i'})=\delta_{ii'} .$$
>

## 3 Completeness theorem

> **[Completeness theorem]**
>
> The set of characters $\{\chi^{(i)}(K_j)\}$ of all inequivalent irreducible unitary representations is complete in the space of class functions.

$\{\chi^{(i)}(K_j)\}$ can serve as a complete basis of the space of class functions; any class function can be expanded linearly in this basis:

$$
f(K_j)=\sum_i c_i\,\chi^{(i)}(K_j) .
$$

One irreducible representation $\Rightarrow$ one class function, so

- the number of all inequivalent irreducible representations $=$ the number of basis class functions;

- the number of functions in a complete class-function basis $=$ the number of classes.

> **[Theorem on the number of representations]**
>
> For a finite group: the number of inequivalent irreducible representations $=$ the number of classes.

This settles the question of how many terms appear in the sum in Burnside's theorem: the sum of the squares of the dimensions of all inequivalent irreducible representations of a finite group $=$ the order of the group,

$$
n=\sum_i S_i^2 .
$$

**Vector-space viewpoint.** Suppose the group $G$ has $q$ classes $K_j$ and $q'$ inequivalent irreducible unitary representations $A^{(i)}$. The first and second orthogonality relations for characters give rise to 2 vector spaces:

1.  "$K$ space": the vectors are $\chi^{(i)}$, with the irrep index $i$ distinguishing different vectors, so there are $q'$ independent vectors; the components of $\chi^{(i)}$ are $\chi^{(i)}(K_j)$, and there are $q$ components $\Rightarrow$ $q'\le q$.

2.  "$p$ space": the vectors are $\chi(K_j)$, with $K_j$ distinguishing different vectors, so there are $q$ independent vectors; the components of $\chi(K_j)$ are $\chi^{(i)}(K_j)$ $\Rightarrow$ $q'\ge q$.

Hence $q=q'$.

## 4 What characters are good for

- Property (6): representations with the same characters are equivalent $\iff$ decide whether group representations are equivalent.

- Property (3): irreducible unitary $\Rightarrow$ the norm of the character is 1; property (7): reducible $\Rightarrow$ the norm of the character is $>1$. Together $\Rightarrow$ decide whether a representation is reducible.

- Take the inner product of the characters of the irreducible unitary representations with the representation $A$, $\langle\chi^{(i)}|\chi^A\rangle=m_i$ $\Rightarrow$ use it to reduce representations.

## 5 Character table

To state the orthonormality of characters clearly, we arrange them in a (square) table, called the **character table**:

$$
\begin{array}{c|ccccc}
 & K_1=\{e\} & K_2 & K_3 & \cdots & K_q\\ \hline
\Gamma^{(1)}\equiv S & 1 & 1 & 1 & \cdots & 1\\
\Gamma^{(2)} & S_2 & \chi^{(2)}(K_2) & \chi^{(2)}(K_3) & \cdots & \chi^{(2)}(K_q)\\
\vdots & \vdots & \vdots & \vdots & & \vdots\\
\Gamma^{(q')} & S_q & \chi^{(q')}(K_2) & \chi^{(q')}(K_3) & \cdots & \chi^{(q')}(K_q)
\end{array}
$$

The first column $S_i$ is the dimension of $\Gamma^{(i)}$. By the first and second orthogonality relations for characters, the rows are orthonormal among themselves, and so are the columns (with the appropriate weights).

**Example 1** The character table of $D_3$. $D_3$ has 3 inequivalent irreducible representations: $S$ (identity), $A_1$ (parity), $\Gamma$; and 3 classes $K_1=\{e\}$, $K_2=\{d,f\}$, $K_3=\{a,b,c\}$.

$$
\begin{array}{c|ccc}
 & K_1 & K_2 & K_3\\ \hline
\chi^S & 1 & 1 & 1\\
\chi^{A_1} & 1 & 1 & -1\\
\chi^{\Gamma} & 2 & -1 & 0
\end{array}
\qquad\xrightarrow{\ \times\sqrt{n_i}\ }\qquad
\begin{array}{c}
(1,\ \sqrt2,\ \sqrt3)\\ (1,\ \sqrt2,\ -\sqrt3)\\ (2,\ -\sqrt2,\ 0)
\end{array}
$$

- Rows: orthogonal after multiplying each column by $\sqrt{\text{number of elements in the class}}=\sqrt1,\sqrt2,\sqrt3$.

- Columns: orthogonal as they are, without any processing, but their norms are normalized according to $n_i/n$ (the squared column norms are $6,3,2=n/n_i$ respectively).

**Checking the properties of the character table.** Review: the inner product is defined as

$$
\langle A^{(p)}_{\mu\nu}|A^{(r)}_{\mu'\nu'}\rangle=\frac1n\sum_{k=1}^nA^{(p)*}_{\mu\nu}(g_k)\,A^{(r)}_{\mu'\nu'}(g_k),
$$

which is essentially an inner product on the space of group functions.

Orthonormality of the row vectors:

$$
\begin{aligned}
\langle\chi^{A_1}|\chi^{\Gamma}\rangle&=\frac1n\sum_{i=1}^3n_i\,\chi^{A_1*}(K_i)\,\chi^{\Gamma}(K_i)=\frac16\big(1\times1\times2+2\times1\times(-1)+3\times(-1)\times0\big)=0,\\
\langle\chi^{\Gamma}|\chi^{\Gamma}\rangle&=\frac1n\sum_{i=1}^3n_i\,\chi^{\Gamma*}(K_i)\,\chi^{\Gamma}(K_i)=\frac16\big(1\times2\times2+2\times(-1)\times(-1)+3\times0\times0\big)=1 .
\end{aligned}
$$

Orthonormality of the column vectors (the sum runs over $i=S,A_1,\Gamma$):

$$
\begin{aligned}
\langle K_2|K_3\rangle&=\frac{n_2}{n}\sum_{i}\chi^{(i)*}(K_2)\,\chi^{(i)}(K_3)=\frac26\big(1\times1+1\times(-1)+(-1)\times0\big)=0,\\
\langle K_2|K_2\rangle&=\frac{n_2}{n}\sum_{i}\chi^{(i)*}(K_2)\,\chi^{(i)}(K_2)=\frac26\big(1\times1+1\times1+(-1)\times(-1)\big)=1 .
\end{aligned}
$$

In the last line the three terms in the parentheses add up to 3, and multiplying by $\frac26$ gives 1.

## 6 Finding all inequivalent irreducible representations of a group

**Example 1** Find all inequivalent irreducible representations of the group $D_3$

1.  **Write down the multiplication table** (row element multiplies column element from the left):

$$
\begin{array}{c|cccccc}
       & e & d & f & a & b & c\\ \hline
      e & e & d & f & a & b & c\\
      d & d & f & e & c & a & b\\
      f & f & e & d & b & c & a\\
      a & a & b & c & e & d & f\\
      b & b & c & a & f & e & d\\
      c & c & a & b & d & f & e
      \end{array}
$$

(The original manuscript pastes in the textbook's "Table 1.2 Multiplication table of $D_3$".)

2.  **Find the generators** (simplifies the analysis): $D_3$ has 2 generators $a,b$,

$$
a^2=b^2=(ab)^3=(ba)^3=e,\qquad c=bab,\quad d=ab,\quad f=ba .
$$

The multiplication table in this note is consistent with $d=ab$, $f=ba$, and also with the 2-dimensional representation matrices of §1 (under matrix multiplication).

3.  **Find the classes** (fixes the number of representations): $D_3$ has 3 classes $K_1=\{e\}$, $K_2=\{d,f\}$, $K_3=\{a,b,c\}$, so it has 3 inequivalent irreducible representations.

4.  **Use Burnside's theorem to fix the dimensions of the irreducible representations** (fixes the representation dimensions): $S_1^2+S_2^2+S_3^2=6$, hence $S_1=1$, $S_2=1$, $S_3=2$.

5.  **Use the defining relations to find the representations** (using the generators and relations of step (2)). First find the 1-dimensional irreducible representations, letting $a,b$ stand for numbers (1-dimensional matrices):

$$
a^2=b^2=(ab)^3=1\ \Rightarrow\ ab=1,\quad a,b=\pm1\ \Rightarrow\ \begin{cases}a=1\\ b=1\end{cases}\ \text{or}\ \begin{cases}a=-1\\ b=-1\end{cases},
$$

These are the two 1-dimensional representations. Next the 2-dimensional one: let $e,a,b$ be 2-dimensional square matrices:

$$
e=\begin{pmatrix}1&0\\0&1\end{pmatrix},\quad a=\begin{pmatrix}a_{11}&0\\0&a_{22}\end{pmatrix},\quad b=\begin{pmatrix}b_{11}&b_{12}\\ b_{21}&b_{22}\end{pmatrix},
$$

$$
a^2=b^2=(ab)^3=1\ \Rightarrow\ a=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\quad b=\frac12\begin{pmatrix}-1&\sqrt3\\ \sqrt3&1\end{pmatrix},
$$

and from these generate the representations of the other group elements.

This gives the 3 inequivalent irreducible representations of $D_3$.

**Summary: 3 ways to find group representations.**

1.  For groups "with a concrete operational meaning": choose the space the group elements act on and pick a basis; let the group elements act on the basis to form a new basis; expand the new basis linearly in the original basis $\longrightarrow$ the expansion coefficients are the matrix elements.

2.  For "abstract" groups (only the multiplication table is known): (i) multiplication table $\Rightarrow$ (ii) generators and relations (simplifies the calculation) $\Rightarrow$ (iii) number of classes $\Rightarrow$ number of irreducible unitary representations $\Rightarrow$ (iv) Burnside's theorem $\sum S_i^2=n$ fixes the dimensions $S_i$ $\Rightarrow$ (v) use the relations to solve for the representations of the generators, then recover the remaining elements.  
    This method shows that all inequivalent irreducible representations of a finite group are completely determined by its multiplication table (group structure).

3.  **Regular representation** (self-study).

## 7 Direct product of group representations

> **[Direct product of representations]**
>
> Let $A=\{A(g_i)\}$ and $B=\{B(g_i)\}$ be 2 representations of the group $G=\{g_i\}$. Then their direct product
> 
> $$A\otimes B=\{A(g_i)\otimes B(g_i)\}$$
>
> is also a representation of the group $G$: $g_i\to[A\otimes B](g_i)\equiv A(g_i)\otimes B(g_i)$.
>

It preserves multiplication:

$$
\begin{aligned}
A(g_ig_j)\otimes B(g_ig_j)&=[A(g_i)A(g_j)]\otimes[B(g_i)B(g_j)]\\
&=[A(g_i)\otimes B(g_i)]\cdot[A(g_j)\otimes B(g_j)] .
\end{aligned}
$$

Character: $\chi^{A\otimes B}=\chi^A\chi^B$, because $\operatorname{Tr}[A\otimes B]=(\operatorname{Tr}A)(\operatorname{Tr}B)$.

**Decomposing a direct product of representations.**

> **[Clebsch–Gordan expansion]**
> 
> $$A^{(i)}(g)\otimes A^{(j)}(g)=\sum_k\oplus\, a_{ijk}\,A^{(k)}(g),\qquad g\in G ,$$
>
> $a_{ijk}$ is the number of times $A^{(k)}$ appears in $A^{(i)}\otimes A^{(j)}$, called the **reduction coefficient**.
>

The coefficients can be extracted using characters:

$$
\begin{aligned}
a_{ijk}=\langle\chi^{(k)}|\chi^{(i)\otimes(j)}\rangle
&=\frac1n\sum_{l=1}^n\chi^{(k)*}(g_l)\,\chi^{(i)\otimes(j)}(g_l)
=\frac1n\sum_{l=1}^n\chi^{(k)*}(g_l)\,\chi^{(i)}(g_l)\,\chi^{(j)}(g_l)\\
&=\frac1n\sum_{l=1}^q n_l\,\chi^{(k)*}(K_l)\,\chi^{(i)}(K_l)\,\chi^{(j)}(K_l) \qquad\text{(using classes; $n_l$ is the number of elements in $K_l$)}.
\end{aligned}
$$

## 7.1 Representation-space viewpoint

Let the group elements act on a concrete "physical" space. For the group $G$, let the bases carrying its 2 irreducible representations $A^{(p)}$ and $A^{(r)}$ be $\{\psi_i\mid i=1,2,\dots,S_p\}$ and $\{\varphi_\alpha\mid\alpha=1,2,\dots,S_r\}$ respectively (act with an element on the basis and expand in the original basis to get the coefficients of the representation matrix). Construct

$$
\{\Phi_{i\alpha}\equiv\psi_i\varphi_\alpha\mid i=1,2,\dots,S_p;\ \alpha=1,2,\dots,S_r\},\qquad\text{of dimension }S_p\times S_r .
$$

Act with $g\in G$ on the new basis $\{\Phi_{i\alpha}\}$:

$$
g(\dots,\Phi_{i\alpha},\dots)=(\dots,\Phi_{i\alpha},\dots)\big(A^{(p)}(g)\otimes A^{(r)}(g)\big).
$$

In component form:

$$
\begin{aligned}
g\,\Phi_{i\alpha}&=\sum_{j=1}^{S_p}\sum_{\beta=1}^{S_r}\big[A^{(p)}(g)\otimes A^{(r)}(g)\big]_{j\beta,\,i\alpha}\,\Phi_{j\beta}
=\sum_{j=1}^{S_p}\sum_{\beta=1}^{S_r}\psi_j\big(A^{(p)}(g)\big)_{ji}\ \varphi_\beta\big(A^{(r)}(g)\big)_{\beta\alpha}\\
&=(g\psi_i)(g\varphi_\alpha),
\end{aligned}
$$

i.e. the group element acts simultaneously on the bases of the 2 representation spaces.

**Reducing a direct product of representations.** Starting from $A^{(p)}\otimes A^{(r)}$, we want to reduce out $A^{(k)}$: the basis carrying $A^{(k)}$ is given by linear combinations of $\{\Phi_{i\alpha}\}$,

$$
\psi^{(k),t}_m=\sum_{i\alpha}C^{(k),t}_{m,\,i\alpha}\,\Phi_{i\alpha}=\sum_{i\alpha}C^{(k),t}_{m,\,i\alpha}\,\psi_i\varphi_\alpha ,
$$

where $m=1,2,\dots,S_k$ labels the basis components and $C$ are the linear-combination coefficients; $t=1,\dots,t_k$, where $t_k$ is the number of times $A^{(k)}$ appears in the reduction (i.e. $a_{prk}$). If $A^{(k)}$ appears only once ($a_{prk}=1$), the label $t$ is not needed. Furthermore, if all reduction coefficients are $\le1$, the product is called **simply reducible** (simple reducibility).

Dimension relation:

$$
\sum_k t_kS_k=S_p\times S_r .
$$

**Example 1** $D_3$: direct products of its irreducible representations $S,A_1,\Gamma$

$$
S\otimes A_1=A_1,\qquad S\otimes\Gamma=\Gamma,\qquad A_1\otimes\Gamma=\Gamma,\qquad \Gamma\otimes\Gamma=S\oplus A_1\oplus\Gamma ,
$$

First two equations: the direct product of any representation with the identity representation $=$ that representation. We can take the inner product of each direct product with the characters to find the irreducible representations it contains:

$$
\begin{aligned}
a_{\Gamma\otimes\Gamma,S}=\langle\chi^S|\chi^{\Gamma\otimes\Gamma}\rangle
&=\frac16\sum_{l=1}^3n_l\,\chi^{S*}(K_l)\,\chi^{\Gamma}(K_l)\,\chi^{\Gamma}(K_l)\\
&=\frac16\big(\underbrace{1\times1\times2\times2}_{K_1}+\underbrace{2\times1\times(-1)\times(-1)}_{K_2}+\underbrace{3\times1\times0\times0}_{K_3}\big)=1,
\end{aligned}
$$

$$
a_{\Gamma\otimes\Gamma,A_1}=\langle\chi^{A_1}|\chi^{\Gamma\otimes\Gamma}\rangle=1,\qquad a_{\Gamma\otimes\Gamma,\Gamma}=\langle\chi^{\Gamma}|\chi^{\Gamma\otimes\Gamma}\rangle=1 .
$$

All three coefficients are 1, consistent with $\chi^{\Gamma\otimes\Gamma}=(4,1,0)=\chi^S+\chi^{A_1}+\chi^{\Gamma}$.

**Example 2** The number of times the identity representation appears in $A^{(p)}\otimes A^{(r)*}$. For a finite group of order $n$, take the direct product of an irreducible representation $A^{(p)}$ with the complex conjugate of another irreducible representation $A^{(r)}$, i.e. with $A^{(r)*}$, and find how many times $S$ appears in it. The character of the conjugate representation is $\chi^*$, and $\chi^S(g_k)=1$:

$$
\begin{aligned}
a_{pr^*,S}=\langle\chi^S|\chi^{(p)\otimes(r^*)}\rangle&=\frac1n\sum_{k=1}^n\chi^{S*}(g_k)\,\chi^{(p)}(g_k)\,[\chi^{(r)}(g_k)]^*\\
&=\frac1n\sum_{k=1}^n\chi^{(p)}(g_k)\,[\chi^{(r)}(g_k)]^*=\langle\chi^{(r)}|\chi^{(p)}\rangle=\delta_{rp}.
\end{aligned}
$$

$\Rightarrow$ The identity representation appears only in the direct product of 2 mutually conjugate representations, and then exactly once.

## 8 Representations of direct-product groups

The direct-product group of $G_1=\{g_{1\alpha}\}$ and $G_2=\{g_{2\beta}\}$ is

$$
G=G_1\otimes G_2=\{g_{\alpha\beta}\equiv g_{1\alpha}g_{2\beta}\},
$$

and $G_1,G_2$ are invariant subgroups of $G=G_1\otimes G_2$.

> **[Representations of a direct-product group]**
>
> If $A(G_1)=\{A(g_{1\alpha})\}$ and $B(G_2)=\{B(g_{2\beta})\}$ are representations of $G_1$ and $G_2$ respectively, then the direct product of group representations
> 
> $$C(G)=A(G_1)\otimes B(G_2)=\{A(g_{1\alpha})\otimes B(g_{2\beta})\}\equiv\{C(g_{\alpha\beta})\}$$
>
> is a representation of the group $G$ (it preserves multiplication).
>

*Proof.* Every element of $G$ can be written uniquely as a product of elements of the two direct-product factors: $g_{\alpha\beta}\doteq g_{1\alpha}g_{2\beta}$, $g_{\alpha'\beta'}\doteq g_{1\alpha'}g_{2\beta'}$. Hence the correspondence $g_{\alpha\beta}\to C(g_{\alpha\beta})=A(g_{1\alpha})\otimes B(g_{2\beta})$. To show that it preserves multiplication (using the fact that elements of $G_1$ and $G_2$ commute):

$$
\begin{aligned}
C(g_{\alpha\beta}g_{\alpha'\beta'})&=A(g_{1\alpha}g_{1\alpha'})\otimes B(g_{2\beta}g_{2\beta'})
=[A(g_{1\alpha})\cdot A(g_{1\alpha'})]\otimes[B(g_{2\beta})\cdot B(g_{2\beta'})]\\
&=[A(g_{1\alpha})\otimes B(g_{2\beta})]\cdot[A(g_{1\alpha'})\otimes B(g_{2\beta'})]=C(g_{\alpha\beta})\cdot C(g_{\alpha'\beta'}).
\end{aligned}
$$

$\square$

Character: $\chi^{A\otimes B}(g_{\alpha\beta})=\chi^A(g_{1\alpha})\,\chi^B(g_{2\beta})$.

> **[Conclusions]**
>
> 1.  If the representations of both direct-product factors are irreducible, the representation of the direct-product group is also irreducible; if the representation of one of the factors is reducible, the representation of the direct-product group is reducible.
>
> 2.  The number of classes of the direct-product group $=$ the product of the numbers of classes of the direct-product factors.

\(1\) Proof: compute the norm of the character (irreducible $\iff$ norm 1), $\langle\chi^C|\chi^C\rangle=\langle\chi^A|\chi^A\rangle\,\langle\chi^B|\chi^B\rangle$. In (2), the number of classes $=$ the number of irreducible representations, so the irreducible representations of the direct-product group are completely determined by those of its direct-product factors.

**Converse statements.**

1.  The irreducible representations of a direct-product group $=$ direct products of the irreducible representations of the direct-product factors $\Rightarrow$ just generate the irreducible representations of the direct-product group from those of the factors!

2.  A representation of the direct-product group $=\oplus$ irreducible representations of the direct-product group $=\oplus$ (direct products of irreducible representations of the factors).

## 8.1 Representation-space viewpoint

The bases of $A(G_1)$ and $B(G_2)$ are $\{\varphi_i\mid i=1,2,\dots,S_1\}$ and $\{\psi_j\mid j=1,2,\dots,S_2\}$ respectively $\Rightarrow$ the basis of $C(G)=A(G_1)\otimes B(G_2)$ is

$$
\{\Theta_{ij}\equiv\varphi_i\psi_j\mid i=1,2,\dots,S_1;\ j=1,2,\dots,S_2\}.
$$

$g_{\alpha\beta}\in G$ acting on $\Theta_{ij}$:

$$
\begin{aligned}
g_{\alpha\beta}\Theta_{ij}&=\sum_{k,l}^{S_1,S_2}C_{kl,ij}(g_{\alpha\beta})\,\Theta_{kl}
=\sum_{k,l}^{S_1,S_2}\big[A_{ki}(g_{1\alpha})B_{lj}(g_{2\beta})\big]\varphi_k\psi_l\\
&=\sum_{k,l}^{S_1,S_2}\big(\varphi_kA_{ki}(g_{1\alpha})\big)\big(\psi_lB_{lj}(g_{2\beta})\big)
=(g_{1\alpha}\varphi_i)(g_{2\beta}\psi_j),
\end{aligned}
$$

i.e. $g_{\alpha\beta}$ splits into $g_{1\alpha}$ and $g_{2\beta}$, and the elements of the two direct-product factors act separately on the basis components of their own representation spaces.

**Example 1** Direct product of two groups of order 2. $G_1=\{a,\ a^2=e\}$ and $G_2=\{b,\ b^2=e'\}$ each have 2 one-dimensional irreducible representations: $S_1,S_2$ (identity representations) and $A_1,A_2$ (nontrivial 1-dimensional representations).

$$
\begin{array}{c|cc}
G_1 & e & a\\ \hline
S_1 & 1 & 1\\
A_1 & 1 & -1
\end{array}
\qquad\qquad
\begin{array}{c|cc}
G_2 & e' & b\\ \hline
S_2 & 1 & 1\\
A_2 & 1 & -1
\end{array}
$$

The direct-product group $G=G_1\otimes G_2=\{ee',\ eb,\ ae',\ ab\}$, $4=1^2+1^2+1^2+1^2$, has 4 irreducible representations. Using the irreducible representations of $G_1,G_2$ we can construct the irreducible representations of $G$ (since they are all 1-dimensional, matrix elements $=$ characters):

$$
\begin{array}{c|cccc|c}
G_1\otimes G_2 & ee' & eb & ae' & ab & \\ \hline
S=S_1\otimes S_2 & 1 & 1 & 1 & 1 & \chi^{(S)}\\
A=S_1\otimes A_2 & 1 & -1 & 1 & -1 & \chi^{(A)}\\
A'=A_1\otimes S_2 & 1 & 1 & -1 & -1 & \chi^{(A')}\\
A''=A_1\otimes A_2 & 1 & -1 & -1 & 1 & \chi^{(A'')}
\end{array}
$$

## 9 Generalized projection operators

Reducible representation $\Rightarrow$ direct sum of irreducible representations. From the representation-space viewpoint: the reducible representation space is "split" into a sum of irreducible representation spaces, and the two differ only by a transformation:

![Figure 1](/posts/group-theory-note-3/fig_1.png)

**Q**: How do we extract, from a basis carrying a reducible representation, the bases carrying the irreducible representations? **A**: **Generalized projection operators** (GPO). Projection operator $|i\rangle\langle i|$ $\Rightarrow$ generalized: $|i\rangle\langle j|$.

Let $T_g$ be the transformation on coordinate space induced by $g$, and $\psi^{(p)}_i$ the basis carrying $A^{(p)}$:

$$
T_g\,\psi^{(p)}_i=\sum_jA^{(p)}_{ji}(g)\,\psi^{(p)}_j .
$$

Multiply both sides by $\sum_gA^{(r)*}_{kl}(g)$; by the orthogonality theorem:

$$
\begin{aligned}
\sum_gA^{(r)*}_{kl}(g)\,T_g\,\psi^{(p)}_i&=\sum_{g,j}A^{(r)*}_{kl}(g)\,A^{(p)}_{ji}(g)\,\psi^{(p)}_j
=\sum_j\frac{n}{S_p}\,\delta_{rp}\,\delta_{kj}\,\delta_{li}\,\psi^{(p)}_j\\
&=\frac{n}{S_p}\,\delta_{rp}\,\delta_{li}\,\psi^{(p)}_k .
\end{aligned}
$$

> **[Generalized projection operator]**
>
> Let
> 
> $$P^{(r)}_{kl}\equiv\frac{S_r}{n}\sum_gA^{(r)*}_{kl}(g)\,T_g ,$$
>
> then
> 
> $$P^{(r)}_{kl}\,\psi^{(p)}_i=\delta_{rp}\,\delta_{li}\,\psi^{(p)}_k .$$
>
> $P^{(p)}_{kl}$ is called the generalized projection operator (GPO) associated with $A^{(p)}$, or the **transfer operator**.
>

Compare with $\big(|k\rangle\langle l|\big)|i^{(p)}\rangle$: just think of $P_{kl}$ as $|k\rangle\langle l|$. If the right-hand side $\neq0$, $P^{(r)}_{kl}$ turns the $i$-th basis component $\psi^{(p)}_i$ into another basis component $\psi^{(p)}_k$ of the same representation.

An $S_p$-dimensional irreducible representation $\Rightarrow$ $S_p^2$ generalized projection operators; $n=\sum_pS_p^2$ $\Rightarrow$ a finite group of order $n$ has $n$ GPOs:

$$
\{P^{(i)}_{mn}\mid i=1,2,\dots,q;\ m,n=1,\dots,S_i\},
$$

where $q$ is the number of irreducible representations $=$ the number of classes, and $S_i$ are the dimensions.

## 9.1 Properties

Below we repeatedly use $P^{(r)}_{kl}\psi^{(p)}_i=\delta_{rp}\delta_{li}\psi^{(p)}_k$.

1.  $(P^{(p)}_{kl}\Phi|\Psi)=(\Phi|P^{(p)}_{lk}\Psi)$, $\forall\,\Phi,\Psi\in V$.  
Let $\Phi=\psi^{(r)}_i$, $\Psi=\psi^{(r)}_j$:

$$
\begin{aligned}
      (P^{(p)}_{kl}\psi^{(r)}_i|\psi^{(r)}_j)&=\delta_{pr}\delta_{li}\,(\psi^{(r)}_k|\psi^{(r)}_j)=\delta_{pr}\delta_{li}\delta_{kj}\\
      &=(\psi^{(r)}_i|P^{(p)}_{lk}\psi^{(r)}_j)=(\psi^{(r)}_i|\,\delta_{pr}\delta_{kj}\,\psi^{(r)}_l) .
      \end{aligned}
$$

For arbitrary $\Phi,\Psi\in V$, just take linear superpositions.

Let $P^{(p)}_k\equiv P^{(p)}_{kk}$ (think of it as $|k\rangle\langle k|$); then $(P^{(p)}_k\Phi|\Psi)=(\Phi|P^{(p)}_k\Psi)$, so $P^{(p)}_k$ is Hermitian.

2.  $P^{(p)}_{kl}P^{(r)}_{st}=\delta_{pr}\,\delta_{ls}\,P^{(p)}_{kt}$ (think of it as $|k\rangle\langle l|s\rangle\langle t|$). In particular, $P^{(p)}_kP^{(r)}_s=\delta_{pr}\delta_{ks}P^{(p)}_k$,

$$
\big(P^{(p)}_k\big)^2=P^{(p)}_k ,
$$

i.e. it is an **idempotent operator**, which is the defining property of a projection operator. $P^{(p)}_{kl}$ generalizes $P^{(p)}_k$, hence the name generalized projection operator.

3.  $P^{(p)}_{kl}$ gives 0 when acting on any basis that does not belong to the representation $A^{(p)}$.

4.  Any function in the representation space $V$ can be expanded linearly in the function bases carrying all the irreducible representations:

$$
\Psi=\sum_{i=1}^q\sum_{j=1}^{S_i}c_{ij}\,\psi^{(i)}_j ,
$$

where $c_{ij}$ is the component of $\Psi$, in the representation $A^{(i)}$, along the basis vector $\psi^{(i)}_j$, which can be obtained with the generalized projection operators:

$$
P^{(p)}_{kl}\Psi=c_{p,l}\,\psi^{(p)}_k,\qquad P^{(p)}_k\Psi=c_{p,k}\,\psi^{(p)}_k .
$$

## 9.2 Reducing a representation space

1.  Let the basis of $V$ be $\{\phi_i\mid i=1,2,3,\dots,S\}$ and take $\Psi=\sum_i\phi_i$.

2.  From $\{P^{(p)}_k\mid k=1,2,\dots,S_p\}$ pick $P^{(p)}_1$ and act on $\Psi$. If $P^{(p)}_1\Psi=0$, use another generalized projection operator: $P^{(p)}_{n_0}\Psi=\psi^{(p)}_{n_0}$; if they all give 0, construct a more general $\Psi=\sum_ic_i\phi_i$.

3.  Acting with $P^{(p)}_{n\,n_0}$ ($n\neq n_0$) on $\psi^{(p)}_{n_0}$ gives the other $S_p-1$ basis components.

**Notes.**

1.  Using the $S_p$ GPOs $\{P^{(p)}_k\mid k=1,\dots,S_p\}$, the resulting vectors $\{P^{(p)}_k\Psi\mid k=1,\dots,S_p\}$ are not necessarily normalized, but they are orthogonal; and $\{P^{(p)}_k\Psi\}$ is not necessarily a basis carrying that representation.

2.  $A=\sum_i\oplus\,c_iA^{(i)}$: the reduction is unique only when $c_i\le1$.

## 9.3 Projection operators of the second kind

> **[Projection operator of the second kind]**
> 
> $$P^{(p)}=\sum_kP^{(p)}_k=\frac{S_p}{n}\sum_g\chi^{(p)*}(g)\,T_g ,$$
>
> equivalent to $\sum_k|k^{(p)}\rangle\langle k^{(p)}|$; it uses only the characters and directly separates out the part belonging to the representation $A^{(p)}$.
>

## References

1. 韩其智，孙洪洲．《群论》．北京：北京大学出版社，1987．
2. 阮东．群论讲义．清华大学物理系．
