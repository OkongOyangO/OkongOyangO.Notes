---
title: "😎Group Theory Note (1) | Subgroups, Cosets, Classes, Invariant Subgroups, Quotient Groups, Isomorphism, Homomorphism"
date: 2022-03-19T14:57:09+08:00
draft: false
math: true
tags: ["Group Theory", "Representation Theory", "Mathematical Physics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

No matter how strong you are, if you don't know group theory, it's all fake.

<!--more-->

![](/posts/group-theory-note-1/intro_2.jpg)

Abstract: Starting from the rearrangement theorem, we go through subgroups and generators, cosets and Lagrange's theorem, conjugacy classes, invariant subgroups and quotient groups, isomorphism and homomorphism, and the direct product of groups, with D₃, S₃ and others as examples.

**Handwritten original (PDF):** [grouptheory_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_01/grouptheory_01_handwritten.pdf)

**LaTeX typeset version (PDF):** [grouptheory_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_01/grouptheory_01_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/483721764>

---

## 1　Rearrangement Theorem

> **[Rearrangement Theorem]**
>
> For $\forall\,u\in G$, every element of $G$ can be written uniquely in the form $g_iu$ (or $ug_i$) (with $g_i\in G$), and $g_i\neq g_j \Rightarrow g_iu\neq g_ju$. That is,
> 
> $$uG=G,\qquad Gu=G,$$
>
> multiplying by a group element from the left or from the right only rearranges the group elements.
>

*Proof.*

1.  Existence: $\forall f\in G$, $f=fe=(fu^{-1})u=gu$, where $g=fu^{-1}\in G$.

2.  No repetition: if $g_i\neq g_j$ but $g_iu=g_ju$, right-multiplying by $u^{-1}$ gives $g_i=g_j$, a contradiction.

$\square$

## 2　Multiplication Table

Let $G=\{e,g_1,g_2,\dots,g_n\}$. In the **multiplication table**, row $u$ is $u$ multiplying the column elements from the left, and column $u$ is $u$ multiplying the row elements from the right; by the rearrangement theorem, every row and every column is a rearrangement of $G$.

$$
\begin{array}{c|cccccc}
      & e & g_1 & \cdots & u & \cdots & g_n\\ \hline
  e   & e & g_1 & \cdots & u & \cdots & g_n\\
  g_1 & g_1 & & & g_1u & & \\
  \vdots & & & & \vdots & & \\
  u   & u & ug_1 & \cdots & uu & \cdots & ug_n\\
  \vdots & & & & \vdots & & \\
  g_n & g_n & & & g_nu & &
\end{array}
$$

For an infinite group the multiplication table cannot be written out, but the rearrangement property still holds.

## 3　Examples of Groups

**Example 1** (trivial group)　 Only one element, $e$.

**Example 2** (group of order 2)　 There is only one multiplication structure, denoted $\tilde{\mathbb Z}_2$. Two realizations:

- $\{e,I\}$, where $e$ is the identity and $I$ is space inversion;

- addition modulo 2 on $\{0,1\}$. In general, addition modulo $n$ is defined as $a\oplus b=\begin{cases}a+b,& a+b< n\\ a+b-n,& a+b\ge n\end{cases}$; the set is denoted $\mathbb Z_n$ and the group $\tilde{\mathbb Z}_n$.

$$
\begin{array}{c|cc} & e & I\\\hline e&e&I\\ I&I&e\end{array}
\qquad\qquad
\begin{array}{c|cc} \oplus & 0 & 1\\\hline 0&0&1\\ 1&1&0\end{array}
$$

**Example 3** $(\mathbb Z,+)$　 Denoted $\tilde{\mathbb Z}$; an Abelian discrete group. Let us check the 4 group axioms one by one:

1.  **Closure**: $\forall a,b\in\mathbb Z$, $a+b\in\mathbb Z$;

2.  **Associativity**: $(a+b)+c=a+(b+c)$;

3.  **Identity element**: $0\in\mathbb Z$, $0+a=a+0=a$;

4.  **Inverse**: $\forall a\in\mathbb Z$, $-a\in\mathbb Z$, $(-a)+a=a+(-a)=0$.

Likewise we have $\tilde{\mathbb R}$ and $\tilde{\mathbb C}$.

**Example 4** $(\mathbb R^3,\ \text{vector addition})$　 This generalizes to vector addition in any $n$-dimensional linear space.

**Example 5** General linear group　 Nonsingular complex square matrices of order $n$ form a group under matrix multiplication, denoted $GL(n,\mathbb C)$ (complex matrix group). For $n\ge2$, $GL(n,\mathbb C)$ is a non-Abelian continuous group. All matrices in it with $\det=1$ form $SL(n,\mathbb C)$ (see §4, Example 3).

**Example 6** Permutation group　 Three objects 1, 2, 3 have 6 permutations in total:

$$
P_1=\left(\begin{smallmatrix}1&2&3\\1&2&3\end{smallmatrix}\right),\ P_2=\left(\begin{smallmatrix}1&2&3\\2&1&3\end{smallmatrix}\right),\ P_3=\left(\begin{smallmatrix}1&2&3\\3&2&1\end{smallmatrix}\right),\ P_4=\left(\begin{smallmatrix}1&2&3\\1&3&2\end{smallmatrix}\right),\ P_5=\left(\begin{smallmatrix}1&2&3\\2&3&1\end{smallmatrix}\right),\ P_6=\left(\begin{smallmatrix}1&2&3\\3&1&2\end{smallmatrix}\right) .
$$

**Product of permutations.** In this section we adopt the convention that $P_iP_j$ means "first $P_i$, then $P_j$". For example, first $P_2$ and then $P_3$:

![Figure 1](/posts/group-theory-note-1/fig_1.png)

The full multiplication table (the entry in row $P_i$, column $P_j$ is $P_iP_j$):

$$
\begin{array}{c|cccccc}
 & P_1 & P_2 & P_3 & P_4 & P_5 & P_6\\\hline
P_1 & P_1 & P_2 & P_3 & P_4 & P_5 & P_6\\
P_2 & P_2 & P_1 & P_5 & P_6 & P_3 & P_4\\
P_3 & P_3 & P_6 & P_1 & P_5 & P_4 & P_2\\
P_4 & P_4 & P_5 & P_6 & P_1 & P_2 & P_3\\
P_5 & P_5 & P_4 & P_2 & P_3 & P_6 & P_1\\
P_6 & P_6 & P_3 & P_4 & P_2 & P_1 & P_5
\end{array}
$$

Generalizing to $n$ objects: the $n!$ permutations $P_i=\left(\begin{smallmatrix}1&2&\cdots&n\\ m_1&m_2&\cdots&m_n\end{smallmatrix}\right)$ form the **permutation group** (symmetric group), denoted $S_n$. For $n\ge3$, $S_n$ is non-Abelian.

**Example 7** Cyclic group　 The sequence of powers $C^n=\{a,a^2,\dots,a^n=e\}$ forms a group under multiplication, called the **cyclic group** of order $n$; its structure is the same as that of $\tilde{\mathbb Z}_n$. For example, the group of order 2, $\{e,I\}\cong\tilde{\mathbb Z}_2$, is the cyclic group of order 2. The infinite cyclic group $C^\infty\cong\tilde{\mathbb Z}$.

**Example 8** The dihedral group $D_3$ of order 6　 The symmetry group of the equilateral triangle.

![Figure 2](/posts/group-theory-note-1/fig_2.png)

$e$: no rotation.

$d$: rotation about IV by $2\pi/3$; $f$: rotation about IV by $4\pi/3$.

$a$: rotation about I by $\pi$; $b$: rotation about II by $\pi$; $c$: rotation about III by $\pi$.

$\{e,d,f,a,b,c\}$ form a group of order 6, denoted $D_3$. Axis IV is perpendicular to the page.

**Example 9** $SO(2)$　 The rotations about a fixed axis $\vec k$ in three-dimensional space, $\{R_{\vec k}(\theta)\mid -\pi\le\theta<\pi\}$, form a group:

1.  Closure: $R_k(\theta_1)R_k(\theta_2)=R_k(\theta_1+\theta_2 \bmod 2\pi)$;

2.  Associativity: $\big(R_k(\theta_1)R_k(\theta_2)\big)R_k(\theta_3)=R_k(\theta_1)\big(R_k(\theta_2)R_k(\theta_3)\big)$;

3.  Identity element: $R_k(0)$;

4.  Inverse: $R_k(\theta)^{-1}=R_k(-\theta)$.

It is denoted $SO(2)$, i.e. pure rotations in a two-dimensional plane. $SO(2)$ is labeled by one continuous parameter $\theta$ and is the **simplest Lie group**.

## 4　Subgroups

If $H\subseteq G$ and $H$ forms a group under the multiplication of $G$, then $H$ is called a **subgroup** of $G$, written $H\leqslant G$.

- A subgroup necessarily contains the identity $e$;

- $G$ can have several subgroups, and they have at least one common element, $e$.

> **[Subgroup Criterion]**
>
> A nonempty subset $H\subseteq G$ is a subgroup $\iff$ $\forall\,h_\alpha,h_\beta\in H$, we have $h_\alpha h_\beta^{-1}\in H$.

*Proof.* "$\Leftarrow$" (criterion $\Rightarrow$ subgroup):

1.  Take $h_\beta=h_\alpha$: $h_\alpha h_\alpha^{-1}=e\in H$, the identity;

2.  Take $h_\alpha=e$: $e\,h_\beta^{-1}=h_\beta^{-1}\in H$, the inverse;

3.  $h_\alpha,h_\beta\in H\Rightarrow h_\beta^{-1}\in H\Rightarrow h_\alpha h_\beta=h_\alpha(h_\beta^{-1})^{-1}\in H$, closure;

4.  Associativity is guaranteed by the multiplication of $G$ (inherited).

"$\Rightarrow$": if $H$ is a subgroup, then $h_\beta^{-1}\in H$, and by closure $h_\alpha h_\beta^{-1}\in H$. $\square$

**Intersection and union.** The intersection of subgroups $H_1\cap H_2$ is still a subgroup; the union of subgroups $H_1\cup H_2$ is not necessarily a subgroup.

- Intersection: if $h_\alpha,h_\beta\in H_1\cap H_2$, then in $H_1$ and $H_2$ respectively we have $h_\alpha h_\beta^{-1}\in H_1$ and $h_\alpha h_\beta^{-1}\in H_2$, so $h_\alpha h_\beta^{-1}\in H_1\cap H_2$.

- Counterexample for the union: $\{0,2,4\}$ and $\{0,3\}$ are both subgroups of $\tilde{\mathbb Z}_6$, but $2\oplus3=5\notin\{0,2,3,4\}$.

**Example 1** Trivial subgroups　 $\{e\}$ and $G$ itself are called **trivial subgroups**; all other subgroups are nontrivial subgroups.

**Example 2** A chain of groups　 With $\mathbb Z_e$ the set of all even integers: $\tilde{\mathbb Z}_e\leqslant\tilde{\mathbb Z}\leqslant\tilde{\mathbb R}\leqslant\tilde{\mathbb C}$.

**Example 3** $GL(n,\mathbb R)$　 Nonsingular real matrices of order $n$. Adding the condition $\det=1$: $GL(n,\mathbb C)\to SL(n,\mathbb C)$, $GL(n,\mathbb R)\to SL(n,\mathbb R)$, and

$$
SL(n,\mathbb R)\ \leqslant\ \begin{Bmatrix}SL(n,\mathbb C)\\ GL(n,\mathbb R)\end{Bmatrix}\ \leqslant\ GL(n,\mathbb C).
$$

**Example 4** Subgroups of $D_3$　 $\{e,d,f\}$ (rotations by 0, $2\pi/3$, $4\pi/3$), $\{e,a\}$, $\{e,b\}$, $\{e,c\}$.

**Example 5** Cyclic subgroups　 $\forall g\in G$, $C_g^m=\{g,g^2,\dots,g^m=e\}\leqslant G$.

> **[Order of an Element]**
>
> Given $g^m=e$, the smallest such natural number $m$ is called the **order** of $g$ (order of element / period). Every element has an order.

For a finite group of order $n$, all powers $g^k$ lie in $G$ by closure, so there must be some $m\le n$ with $g^m=e$; otherwise $C_g$ would be larger than $G$ itself.

**Example 6** Center　 $Z(G)=\{a\in G\mid ax=xa,\ \forall x\in G\}$ is an Abelian subgroup of $G$, called the **center** of $G$.

## 5　Generators

Let $S=\{g_1,g_2,\dots\}\subseteq G$ and $G'\leqslant G$. If every element of $G'$ can be written as a product of elements of $S$ (and their inverses), then $S$ is called a **generating set** of $G'$, and the elements of $S$ are generators of $G'$. One may have $G'=G$.

- Generators are not unique; for a finite group, one can consider a generating set with the fewest elements.

- Finite group $\Rightarrow$ finitely many generators; the converse does not hold: finitely many generators can generate an infinite group (e.g. $\tilde{\mathbb Z}=\langle1\rangle$).

**Example 1** One generator　 $C^n=\{a,\dots,a^n=e\}$: $S=\{a\}$; $\tilde{\mathbb Z}$: $S=\{1\}$.

**Example 2** Two generators　 $D_3$: $S=\{a,b\}$, $e=a^2,\ d=ba,\ f=ab,\ a,\ b,\ c=bab$.

**Generated group.** The group generated by $S=\{g_1,\dots,g_s\}$ is

$$
\langle g_1,\dots,g_s\rangle=\{\,g_{k_1}^{i_1}\cdots g_{k_t}^{i_t}\mid t\in\mathbb N;\ i_1,\dots,i_t\in\mathbb Z;\ k_1,\dots,k_t\in\{1,\dots,s\}\,\}.
$$

Constructing subgroups from generators: $\langle g_1\rangle=C^m_{g_1}$ (some cyclic subgroup), $\langle g_1,g_2\rangle\leqslant G$, $\langle g_1,g_2,g_3\rangle\leqslant G$, ...

**Defining relations.** Take a set $W=\{W_i(g_1,\dots,g_s)=e\mid i=1,\dots,m\}$, where $W_i$ is a product (word) made of $g_1,\dots,g_s$; each $W_i=e$ is called a **defining relation**. Defining relations are not superfluous: in general a few relations are enough to define a group.

> **[Defining Relations of $D_3$]**
> 
> $$a^2=e,\qquad b^2=e,\qquad (ab)^3=e .$$
>

From these three relations, all words of length 2 and 3 can be reduced: $aa=bb=e$; $aaa=a$, $bbb=b$, $abb=a$, $baa=b$, $aab=b$, $bba=a$, $aba=bab$. So $D_3$ has only 6 distinct elements.

## 6　Cosets

We study the relation between a subgroup and the whole group, which eventually leads to Lagrange's theorem.

Let $H\leqslant G$, $u\in G$, $u\notin H$. Define

$$
uH=\{uh_\alpha\mid h_\alpha\in H\}\ \text{ (\textbf{left coset})},\qquad Hu=\{h_\alpha u\mid h_\alpha\in H\}\ \text{ (right coset)},
$$

where $u$ is called the **representative** of the coset. Below we use left cosets as the example.

1.  Number of elements in a coset $=$ order of the subgroup $H$ (the order of a group = its number of elements).

2.  $uH\cap H=\varnothing$: if $uh_\alpha=h'\in H$, then $u=h'h_\alpha^{-1}\in H$, a contradiction.

3.  A coset is not a subgroup (it does not contain the identity).

4.  **Coset theorem**: two cosets are either completely identical or completely different (no common element).

    *Proof.* Let $u_1,u_2\notin H$, and suppose $u_1H$ and $u_2H$ have a common element $u_1h_n=u_2h_m$. Then $u_2^{-1}u_1=h_mh_n^{-1}\in H$, and by the rearrangement theorem $u_2^{-1}u_1H=H$, i.e. $u_1H=u_2H$. As soon as there is one common element, the two cosets are completely identical. $\square$

5.  The representative of a coset is not unique: any element of the coset can serve as the representative. If $v\in uH$, then $v=ve\in vH$, so this coset and $uH$ have the common element $v$, and by (4) $vH=uH$; if $v\notin uH$, then $vH$ and $uH$ are completely different.

> **[Lagrange's Theorem]**
>
> The order of a subgroup of a finite group is a divisor of the order of the group: $|G|=j\,|H|$, where $j$ is the **index** of $H$ in $G$.

*Proof.* Take $u_1\notin H$; the left coset $u_1H$ is completely different from $H$. If $H\cup u_1H\neq G$, take $u_2\in G\setminus(H\cup u_1H)$; then $u_2H$ is disjoint from both of the previous two. Continue in this way until $G$ is exhausted. Every coset has $|H|$ elements, so $|G|$ is an integer multiple of $|H|$. $\square$

The converse does not hold: not every divisor of $|G|$ is the order of some subgroup.

**Corollary.** Every group of prime order is cyclic and has only trivial subgroups. The order of the group $\langle g\rangle$ generated by any element divides the prime $p$, so it can only be $\{e\}$ or $G$; hence $G=\langle g\rangle$ is cyclic.

**Supplement.** Once the subgroup is given, the way the cosets partition the group completely is unique: if there were two partitions, one could find identical cosets and remove them one after another, and in the end no differing blocks would be left.

**Example 1** Cosets of $D_3$　 The 4 nontrivial subgroups are $H_1=\{e,d,f\}$, $H_2=\{e,a\}$, $H_3=\{e,b\}$, $H_4=\{e,c\}$.

$$
\begin{array}{cccc c}
\hline
\text{Subgroup} & \text{Left cosets} & \text{Right cosets} & \text{Number of subgroup + distinct cosets} & \text{Elements in subgroup}\\\hline
H_1 & aH_1 & H_1a & 2 & 3\\
H_2 & bH_2,\ cH_2 & H_2b,\ H_2c & 3 & 2\\
H_3 & aH_3,\ cH_3 & H_3a,\ H_3c & 3 & 2\\
H_4 & aH_4,\ bH_4 & H_4a,\ H_4b & 3 & 2\\\hline
\end{array}
$$

For $H_1$ we have $aH_1=H_1a$. Any element of a coset can serve as its representative:

$$
aH_1=\{a,b,c\}=bH_1=cH_1,\qquad bH_2=\{b,\ ba=d\}=dH_2=\{da=b,\ d\}.
$$

## 7　Conjugate Elements and Classes

> **[Conjugation]**
>
> For $f,g\in G$, if $\exists\,h\in G$ such that $hfh^{-1}=g$ (equivalently $hf=gh$; also equivalently $\exists\,h'=h^{-1}$ such that $h'gh'^{-1}=f$), then $f$ and $g$ are said to be **conjugate**, written $f\sim g$. $hfh^{-1}$ is called the **conjugate operation** of $h$ on $f$.

Conjugacy is an equivalence relation:

1.  Reflexivity: $f=e^{-1}fe$, so $f\sim f$;

2.  Symmetry: $f\sim g\Rightarrow g\sim f$;

3.  Transitivity: $f_1\sim g$, $f_2\sim g$ $\Rightarrow$ $f_1\sim f_2$. From $h_1f_1h_1^{-1}=g=h_2f_2h_2^{-1}$ we get $(h_2^{-1}h_1)f_1(h_2^{-1}h_1)^{-1}=f_2$.

> **[Class]**
>
> All mutually conjugate elements form a **class** (conjugacy class). The class containing $g$ is $\{g_igg_i^{-1}\mid g_i\in G\}$.

**Example 1** $D_3$　 $D_3=\{e,d,f,a,b,c\}$ has 3 classes: $\{e\}$, $\{d,f\}$, $\{a,b,c\}$.

**Example 2** Abelian groups　 Every element forms a class by itself: $a_iaa_i^{-1}=aa_ia_i^{-1}=a$, $\forall a_i$.

**Properties of classes.**

1.  The identity $e$ forms a class by itself.

2.  Elements of the same class have the same order.

    *Proof.* Let $g_\beta=Xg_\alpha X^{-1}$, and let the order of $g_\alpha$ be $n$. Then $g_\beta^n=(Xg_\alpha X^{-1})^n=Xg_\alpha^nX^{-1}=XeX^{-1}=e$, so the order of $g_\beta$ is $m\le n$; conversely, in the same way $n\le m$, so $m=n$. $\square$

3.  A group usually contains several classes, and each element belongs to only one class: two different classes have no common element.

> **[Class Theorem]**
>
> In a finite group, the number of elements of every class is a divisor of the order of the group.

*Proof.* Take an element $f$ of the class and consider all elements that commute with $f$:

$$
H^f=\{h\in G\mid hfh^{-1}=f\}=\{h\in G\mid hf=fh\}.
$$

**$H^f$ is a subgroup**: inverse: $h\in H^f\Rightarrow f=h^{-1}fh\Rightarrow fh^{-1}=h^{-1}f$, so $h^{-1}\in H^f$; closure: $h_\alpha,h_\beta\in H^f\Rightarrow h_\alpha h_\beta f h_\beta^{-1}h_\alpha^{-1}=h_\alpha fh_\alpha^{-1}=f$, so $h_\alpha h_\beta\in H^f$.

**Key lemma**: $g_\alpha fg_\alpha^{-1}=g_\beta fg_\beta^{-1}$ (conjugating $f$ by the two elements gives the same element of the class of $f$) $\iff$ $g_\alpha,g_\beta$ belong to the same left coset of $H^f$.

- "$\Rightarrow$": $g_\alpha fg_\alpha^{-1}=g_\beta fg_\beta^{-1}\Rightarrow(g_\alpha^{-1}g_\beta)f(g_\alpha^{-1}g_\beta)^{-1}=f\Rightarrow g_\alpha^{-1}g_\beta\in H^f\Rightarrow g_\beta\in g_\alpha H^f$.

- "$\Leftarrow$": $g_\beta=g_\alpha h$, $h\in H^f$; then $g_\beta fg_\beta^{-1}=g_\alpha hfh^{-1}g_\alpha^{-1}=g_\alpha fg_\alpha^{-1}$.

Therefore, conjugating $f$ by elements of different cosets gives different elements of the class of $f$, and $g fg^{-1}$ (with $g$ running over $G$) exhausts the class of $f$. Hence the number of elements of the class of $f$ $=$ the index of $H^f$ in $G$ (the number of cosets), which by Lagrange's theorem is a divisor of $|G|$. $\square$

You can try to prove this without using $H^f$.

**Classes partition the group completely.** Each element belongs to only one class, so all the classes together form a partition of the group:

![Figure 3](/posts/group-theory-note-1/fig_3.png)

## 8　Invariant Subgroups

> **[Invariant Subgroup]**
>
> If a subgroup $H\leqslant G$ contains, for each $h\in H$, all elements in the same class as $h$, i.e. $\forall\,u\in G,\ \forall\,h\in H:\ uhu^{-1}\in H$, then $H$ is called an **invariant subgroup** (invariant / normal subgroup) of $G$, written $H\trianglelefteq G$. An invariant subgroup is simply a subgroup made up of several complete classes.

**Example 1** $D_3$　 Of the 4 nontrivial subgroups, only $\{e,d,f\}$ is an invariant subgroup.

**Example 2** Abelian groups　 Every subgroup of an Abelian group is an invariant subgroup: each element forms a class by itself, so any subgroup is a disjoint union of classes.

**Classifying groups by invariant subgroups.**

- If $G$ contains no nontrivial invariant subgroup, it is called a **simple group**;

- If $G$ contains no nontrivial Abelian invariant subgroup, it is called a **semi-simple group**.

> **[Theorem]**
>
> Let $H\trianglelefteq G$, $u\in G$, $u\notin H$. As $h$ runs over $H$, $uhu^{-1}$ also runs over all elements of $H$, each appearing exactly once, i.e.
> 
> $$uHu^{-1}=H,\qquad uH=Hu .$$
>
> **The left and right cosets of an invariant subgroup are completely identical.**
>

*Proof.* (Here $h\in H$ is varied while $u$ is fixed.) (1) Every element is reached: $H$ is invariant, so $\forall h\in H$, $u^{-1}hu=h'\in H$, hence $h=uh'u^{-1}$, and every $h$ is reached. (2) Only once: if $h_\alpha\neq h_\beta$ but $uh_\alpha u^{-1}=uh_\beta u^{-1}$, then $h_\alpha=h_\beta$, a contradiction. $\square$

## 9　Quotient Groups

Let $H\trianglelefteq G$, with coset chain $\{H,u_1H,u_2H,\dots,u_{j-1}H\}$. Consider the product of two cosets:

$$
\begin{aligned}
(u_iH)(u_kH)&=(u_iHu_k)H=(u_iu_k)(u_k^{-1}Hu_k)H\\
&=(u_iu_k)\,HH &&\text{($H$ invariant: $u_k^{-1}Hu_k=H$)}\\
&=(u_iu_k)H &&\text{(closure: $HH=H$).}
\end{aligned}
$$

This defines a "multiplication" between cosets.

> **[Quotient Group]**
>
> The cosets of an invariant subgroup $H$ form a group under the above multiplication, called the **quotient group**, written $G/H$. Its elements are sets ($H$ and its cosets, with no distinction between left and right). If $|G|=n$ and $|H|=m$, then $|G/H|=j=n/m$; by Lagrange's theorem, $j$ is also a divisor of $n$.

**Example 1** $D_3/d_3$　 The invariant subgroup of $D_3$ is $d_3=\{e,d,f\}$, with coset chain $d_3,\ ad_3$, so $D_3/d_3=\{d_3,\ ad_3\}\cong\tilde{\mathbb Z}_2$.

## 10　Isomorphism

> **[Isomorphism]**
>
> If between the elements of groups $G$ and $F$ there exists a one-to-one correspondence $g_i\leftrightarrow f_i$ that preserves multiplication, $g_i\leftrightarrow f_i,\ g_j\leftrightarrow f_j\ \Rightarrow\ g_ig_j\leftrightarrow f_if_j$, then $G$ and $F$ are said to be **isomorphic**, written $G\cong F$.

**Properties of isomorphism.**

1.  $G\cong F\Rightarrow F\cong G$ (the elements are in one-to-one correspondence).

2.  Mutually inverse elements correspond to mutually inverse elements: $g_i\leftrightarrow f_i\iff g_i^{-1}\leftrightarrow f_i^{-1}$; the identity corresponds to the identity, $e_G\leftrightarrow e_F$.

3.  Isomorphic groups have the same multiplication table, so within group theory they are said to be "abstractly equal" (their concrete meanings may differ). All abstractly equal groups $\Rightarrow$ one **abstract group**.

For a given (finite) order, there are only finitely many groups with different multiplication structures (mutually non-isomorphic):

$$
\begin{array}{cc|cc}
\hline
\text{Order} & \text{Number of groups} & \text{Order} & \text{Number of groups}\\\hline
1&1&9&2\\ 2&1&10&2\\ 3&1&11&1\\ 4&2&12&5\\ 5&1&13&1\\ 6&2&14&2\\ 7&1&15&1\\ 8&5&16&14\\\hline
\end{array}
$$

**Example 1** Groups of order 2　 The space-inversion group $K=\{E,I\}$ and the multiplicative number group $N_2=\{1,-1\}$: $K\cong N_2$. Groups of order 2 have only one multiplication table: $\begin{array}{c|cc} & e & a\\\hline e&e&a\\ a&a&e\end{array}$.

**Example 2** Groups of order 3　 Any group of order 3 $\cong$ the cyclic group of order 3, $C^3$: groups of order 3 have only one multiplication structure.

**Example 3** Cyclic groups of order 4　 $G=\{e=1,\ a=i,\ b=-1,\ c=-i\}$, $F=\Big\{E=\left(\begin{smallmatrix}1&0\\0&1\end{smallmatrix}\right),\ A=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right),\ B=\left(\begin{smallmatrix}-1&0\\0&-1\end{smallmatrix}\right),\ C=\left(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\right)\Big\}$. Both are cyclic groups, and $G\cong F$.

**Example 4** $D_3\cong S_3$　 Just map the triangle vertices $A,B,C$ to $1,2,3$ (symmetry group of the equilateral triangle $\cong$ permutation group of 3 elements):

$$
e,\ d,\ f,\ a,\ b,\ c\quad\longleftrightarrow\quad P_1,\ P_6,\ P_5,\ P_4,\ P_3,\ P_2 .
$$

> **[Cayley's Theorem]**
>
> Every finite group of order $n$ is isomorphic to some subgroup of the permutation group $S_n$ (of order $n!$).

*Proof.* Arrange the elements of the group of order $n$ in a fixed order, $G=\{g_1,\dots,g_n\}$. For $g_\alpha\in G$, by the rearrangement theorem $g_\alpha G=\{g_{\alpha_1},\dots,g_{\alpha_n}\}$ is a rearrangement of $G$, which gives the correspondence

$$
g_\alpha\longleftrightarrow P(g_\alpha)=\begin{pmatrix}1&2&\cdots&n\\ \alpha_1&\alpha_2&\cdots&\alpha_n\end{pmatrix}.
$$

Next we show that products also correspond: if $g_\beta g_\alpha G=\{g_{\gamma_1},\dots,g_{\gamma_n}\}$, then $g_\gamma=g_\beta g_\alpha\leftrightarrow P(g_\gamma)=P(g_\beta)P(g_\alpha)$. Thus the $n$ distinct permutations $P(g_1),\dots,P(g_n)$ satisfy closure, associativity, identity and inverse, and form a subgroup of $S_n$, namely $S_n'$, with $G\cong S_n'\leqslant S_n$. $\square$

**Automorphism**. An isomorphism from a group to itself. The trivial automorphism is $\varphi_0:g_i\leftrightarrow g_i$. $C^3=\{a,a^2,a^3=e\}$ has the nontrivial automorphism $\varphi_1:\ e\leftrightarrow e,\ a\leftrightarrow a^2$ (reversing the direction of rotation).

## 11　Homomorphism

> **[Homomorphism]**
>
> Relaxing the one-to-one correspondence of an isomorphism to a many-to-one one, $g_i\to f_i,\ g_j\to f_j\ \Rightarrow\ g_ig_j\to f_if_j$, we say that $G$ and $F$ are **homomorphic**, written $G\sim F$.

**Properties of homomorphism.**

1.  $G\sim F$ does not necessarily imply $F\sim G$.

2.  $G\sim F$ maps mutually inverse elements of $G$ to mutually inverse elements of $F$.

3.  $G_1\sim F$ and $G_2\sim F$ do not necessarily imply $G_1\sim G_2$ or $G_2\sim G_1$.

4.  Every group has a trivial homomorphism: map everything to the identity $e$.

**Kernel.** When $G\sim F$, the set of elements of $G$ mapped to $e_F$ is called the **kernel** of the homomorphism.

> **[Kernel Theorem]**
>
> Let $G\sim F$ with kernel $H$. Then (1) $H$ is an invariant subgroup of $G$; (2) the quotient group $G/H\cong F$.

*Proof.* (1) $\forall h\in H$, $h\to e_F$. $\forall g\in G$, let $g\to f$; then $ghg^{-1}\to fe_Ff^{-1}=e_F$, so $ghg^{-1}\in H$. As $g$ runs over $G$, $H$ contains all elements in the same class as $h$, so $H$ is an invariant subgroup.

\(2\) $G/H=\{H,g_1H,\dots,g_{j-1}H\}$; let $g_iH\to f_i$, then $G/H\sim F$. It only remains to show that this is one-to-one: if $g_\alpha H\neq g_\beta H$ but $g_\alpha\to f$ and $g_\beta\to f$, then $g_\alpha^{-1}g_\beta\to f^{-1}f=e_F$, i.e. $g_\alpha^{-1}g_\beta\in H$, hence $g_\beta H=g_\alpha H$, a contradiction. Therefore $G/H\cong F$. $\square$

**Example 1** $D_3\sim K$　 $D_3$ has the invariant subgroup $d_3=\{e,d,f\}$, and $D_3/d_3=\{d_3,ad_3\}$ is a group of order 2. All groups of order 2 are isomorphic, so $D_3/d_3\cong K=\{E,I\}$ (the space-inversion group of order 2). From this we can construct the homomorphism

$$
\{e,d,f\}\to E,\qquad \{a,b,c\}\to I,
$$

and $d_3$ is exactly its kernel.

## 12　Direct Product of Groups

Subgroups, cosets, classes and so on sort the group elements and split a group into smaller groups or sets. Conversely, how can we make a group bigger? Answer: the direct product of groups.

## 12.1　A Group as the Direct Product of Two Subgroups

> **[Direct Product]**
>
> If an order-$n$ group $G$ has two subgroups $G_1,G_2$ such that (1) every element of $G$ can be written uniquely as $g_{\alpha\beta}=g_{1\alpha}g_{2\beta}$ ($g_{1\alpha}\in G_1$, $g_{2\beta}\in G_2$); (2) $g_{1\alpha}g_{2\beta}=g_{2\beta}g_{1\alpha}$, then $G$ is called the **direct product** of $G_1$ and $G_2$, written $G=G_1\otimes G_2$; $G_1,G_2$ are called **direct product factors**, and $n=n_1n_2$. The direct product can be viewed as the inverse operation of taking a quotient group.

**Properties of the direct product.**

- By condition (2), every element of $G_1$ commutes with every element of $G_2$, and $G_1\otimes G_2=G_2\otimes G_1$.

- The identity is the only common element of $G_1$ and $G_2$. A table with the elements of $G_1$ as columns and the elements of $G_2$ as rows gives exactly all elements of $G$.

- $G_1,G_2$ are both invariant subgroups of $G$.  
*Proof.* For $g_{1\gamma}g_{2\beta}\in G$ and any $g_{1\alpha}\in G_1$ (using that the elements of $G_1$ and $G_2$ commute):

$$
(g_{1\gamma}g_{2\beta})\,g_{1\alpha}\,(g_{1\gamma}g_{2\beta})^{-1}=g_{1\gamma}g_{2\beta}g_{1\alpha}g_{2\beta}^{-1}g_{1\gamma}^{-1}=g_{1\gamma}g_{1\alpha}g_{1\gamma}^{-1}\in G_1 .
$$

As $g_{1\gamma}g_{2\beta}$ runs over $G$, the whole class of $g_{1\alpha}$ lies in $G_1$, so $G_1\trianglelefteq G$; the same holds for $G_2$.

- The quotient group of $G$ by one direct product factor is isomorphic to the other direct product factor: $G/G_2\cong G_1$, $G/G_1\cong G_2$.  
  *Proof.* $G_2\trianglelefteq G$; take the elements of $G_1$, $\{g_{11},\dots,g_{1n_1}\}$, to build the coset chain $G_2,\ g_{11}G_2,\dots,g_{1n_1}G_2$; it must exhaust $G$, otherwise condition (1) would be violated ($g_{1\alpha}g_{2\beta}$ exhausts $G$). The coset representatives form exactly $G_1$, which gives the natural isomorphism $g_{1\alpha}G_2\leftrightarrow g_{1\alpha}$.

**Example 1** $C^6$　 $C^6=\{a,\dots,a^6=e\}$ has 2 invariant subgroups, $C^2=\{a^3,a^6=e\}$ and $C^3=\{a^2,a^4,a^6=e\}$, and $C^6/C^2\cong C^3$, $C^6/C^3\cong C^2$, $C^6=C^2\otimes C^3$.

**Example 2** $D_3$　 $D_3$ has only 1 nontrivial invariant subgroup, so it cannot be written as a direct product of invariant subgroups.

## 12.2　Direct Product of Two Subgroups of a Group

Let $G_1,G_2\leqslant G$. If only part of the elements of $G$ satisfy (1) they can be written uniquely as $g_{\alpha\beta}=g_{1\alpha}g_{2\beta}$, and (2) $g_{1\alpha}g_{2\beta}=g_{2\beta}g_{1\alpha}$, then $G_1\otimes G_2$ forms a group of order $n_1n_2$, and in general $G_1\otimes G_2\leqslant G$. §12.1 is the special case $G_1\otimes G_2=G$.

**Example 3** $S_2\otimes S_1\leqslant S_3$　 $S_3\,(\cong D_3)$ has the subgroups $S_2=\left\{\left(\begin{smallmatrix}1&2\\1&2\end{smallmatrix}\right),\left(\begin{smallmatrix}1&2\\2&1\end{smallmatrix}\right)\right\}$ (order 2) and $S_1=\left\{\left(\begin{smallmatrix}3\\3\end{smallmatrix}\right)\right\}$ (order 1):

$$
S_2\otimes S_1=\left\{\left(\begin{smallmatrix}1&2&3\\1&2&3\end{smallmatrix}\right),\ \left(\begin{smallmatrix}1&2&3\\2&1&3\end{smallmatrix}\right)\right\}\leqslant S_3 .
$$

Likewise, $S_m\otimes S_n\leqslant S_{m+n}$.

## 12.3　Direct Product Group of Two Groups

Here we obtain a bigger group from known groups. Let the group $G_a=\{\dots,g_a,\dots\}$ have order $n_a$ and $G_b=\{\dots,g_b,\dots\}$ have order $n_b$. Require (1) $G_a\cap G_b=\{e\}$; (2) $\forall g_a\in G_a,\ g_b\in G_b$, $g_ag_b=g_bg_a$; then we can form the direct product $G=G_a\otimes G_b$. Here $g_ag_b$ only appears as a "pair"; it is not some already existing multiplication. The multiplication is defined as

$$
(g_ag_b)(g_a'g_b')=(g_ag_a')(g_bg_b')=g_a''g_b''\in G\quad\text{ (closure)},
$$

and similarly $G/G_a\cong G_b$, $G/G_b\cong G_a$.

**Example 4** Direct products in physics　 Extending a lower symmetry of a system to a higher symmetry, e.g. $SU(2)\otimes U(1)$ symmetry. When the elements of two groups act on different objects (viewing group elements as some kind of "operation" acting on different degrees of freedom), they necessarily commute, so a direct product can be formed.

## References

1. 韩其智，孙洪洲．《群论》．北京：北京大学出版社，1987．
2. 阮东．群论讲义．清华大学物理系．
