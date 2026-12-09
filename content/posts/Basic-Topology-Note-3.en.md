---
title: "🤕Basic Topology Note (3) | Algebraic Topology: A Crash Course on Homology Groups"
date: 2022-01-20T15:56:22+08:00
draft: false
math: true
tags: ["Topology", "Algebraic Topology", "Mathematics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

When I took topology, my professor was behind schedule, so there was no time to cover homology theory🤡

<!--more-->

So I found a DL to give me a crash course, and I would like to thank [@王锐腾-return](https://www.zhihu.com/people/6050dbcf6e9be9ad809c09cb6435f68d) here. Thank you so much for your great kindness🙏

The goal of the crash course is to understand what a homology group is and to quickly get the hang of computing it. So the notes are divided into the following parts:

+ The intuitive geometric meaning of homology groups

+ Basic concepts needed for homology: simplices, complexes, chains and chain groups

+ The boundary homomorphism

+ Closed chains (cycles) and boundary chains

+ Homology groups

+ Computing homology groups with coefficients other than $\mathbb{Z}$: the universal coefficient theorem

Here are the notes.

**Handwritten original (PDF):** [topology_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_03/topology_03_handwritten.pdf)

**LaTeX typeset version (PDF):** [topology_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_03/topology_03_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/459892456>

---

## 0.　The Geometric Intuition of Homology

> **【Geometric meaning of homology】**
>
> - $H_0(X)$: $k$ connected components, $H_0(X)\cong\underbrace{\mathbb Z\oplus\mathbb Z\oplus\cdots\oplus\mathbb Z}_{k\text{ copies}}$;
>
> - $H_1(X)$: $k$ one-dimensional holes. For example, $H_1(T^2)\cong\mathbb Z\oplus\mathbb Z$.

$$
\text{Homology}\ \Longleftarrow\ \text{Homotopy}\ \Longleftarrow\ \text{Homeomorphism}
$$

Homology studies the properties of holes, and it is easy to compute.

## 1.　Basic Concepts: Simplices, Complexes, Chains and Chain Groups

## Simplex

A **simplex** $\sigma$ is defined by $\langle a_0\cdots a_p\rangle$:

$$
\sigma=\Big\{\vec x\in\mathbb R^n\ \Big|\ \vec x=\sum_{i=0}^{p}\lambda_ia_i,\ \ \sum_{i=0}^{p}\lambda_i=1,\ \ \lambda_i\ge0\Big\}.
$$

![Figure 1](/posts/basic-topology-note-3/fig_1.png)

*Labels: 维单形 = -dimensional simplex.*

## Complex

A **complex** $K=\{\sigma_1,\cdots,\sigma_k\}$ consists of finitely many simplices. It is required that:

1.  $\sigma_i\cap\sigma_j$ is a simplex in $K$ or $\varnothing$;

2.  the faces of $\sigma_i$ (simplices formed by some of $a_0,\cdots,a_n$) $\in K$.

**Example 1**　

![Figure 2](/posts/basic-topology-note-3/fig_2.png)

*Labels: 是 = yes, 否 = no, 添加单形 = add simplices, 可变为单纯复形 = can become a simplicial complex.*

## Chain group

The **chain group** $C_p(K)$ is a group whose elements are **chains**:

$$
c_p:\ \underbrace{S_p(K)}_{K\text{: all }p\text{-dimensional simplices}}\longrightarrow\mathbb Z\qquad\text{(a map)}
$$

$C_p(K)$ is made up of all the chain maps.

![Figure 3](/posts/basic-topology-note-3/fig_3.png)

*Labels: 链映射 = chain map.*

**Addition of chain maps.**

$$
(c_p+d_p)\triangleq e_p,\qquad e_p(\sigma)\triangleq c_p(\sigma)+d_p(\sigma)\ \longrightarrow\ \text{Abel group!}
$$

- Zero element: everything is mapped to $0\in\mathbb Z$;

- Inverse element: $-c_p$.

For each $p$-dimensional simplex $\sigma_i$, we can always find a chain $c_p^{(i)}$ such that $c_p^{(i)}(\sigma_i)=1$ and $c_p^{(i)}(\sigma_j)=0$ ($j\neq i$), that is,

> **【Unit chain】**
> 
> $$c_p^{(i)}(\sigma_j)=\delta_{ij}.$$
>
> From now on we only consider these $\delta$-like chains. All $c_p$ can be built from them by addition $\Rightarrow$ **a finitely generated group!**
>

## 2.　The Boundary Homomorphism

## (1)　$\partial$

$$
\partial:\ \underset{\text{chain group}}{C_p(K)}\ \xrightarrow{\ \text{homomorphism}\ }\ \underset{\text{chain group}}{C_{p-1}(K)}
$$

$\sigma^p=\langle a_0,\cdots,a_p\rangle$ $\Rightarrow$ use $\delta_{ij}$ to assign it a chain $c_p^{(\sigma^p)}$, which is mapped to

> **【Boundary】**
> 
> $$\partial\sigma^p=\tau_0-\tau_1+\tau_2-\tau_3+\cdots+(-1)^p\tau_p,\qquad \tau_i=\langle a_0\cdots a_{i-1}a_{i+1}\cdots a_p\rangle\ \ \text{(all oriented)}.$$
>

For example:

![Figure 4](/posts/basic-topology-note-3/fig_4.png)

**A homomorphism must also preserve addition.** A group homomorphism $f:G\to H$ ($G$, $H$ groups) satisfies $\forall g_1,g_2\in G$, $f(g_1\cdot g_2)=f(g_1)*f(g_2)$. For $\partial$ this means

$$
\partial(\sigma^p+\pi^p)=\partial\sigma^p+\partial\pi^p .
$$

Define it by linear extension: $\forall c_p=\sum k_i\cdot\sigma_i$ (finitely generated; $\sigma_i$ stands for the unit chain determined by the simplex) $\Rightarrow$ define

$$
\partial c_p=\sum k_i\cdot\partial\sigma_i ,\qquad \text{simplex}\ \xrightarrow{\ \text{determines}\ }\ \text{generator}\ \xrightarrow{\ \text{generates}\ }\ \text{chain group}.
$$

## (2)　$\partial^2=0$

$$
\partial^2:\ C_p(K)\longrightarrow C_{p-1}(K)\longrightarrow C_{p-2}(K),\qquad c_p\longmapsto0 .
$$

From this, $B_p\triangleleft Z_p$ $\longrightarrow$ we can form the quotient $Z_p/B_p$.

## 3.　Closed Chains and Boundary Chains

$\partial$ is a homomorphism $\Rightarrow$ it has an $\operatorname{Im}\partial$ (image) and a $\operatorname{Ker}\partial$ (kernel).

In general, let $f:\ \text{group }G\to\text{group }H$ be a homomorphism:

> **【Image and kernel】**
> 
> $$\operatorname{Im}f=\{f(g)\mid g\in G\}\subset H,\qquad \operatorname{Ker}f=\{g\in G\mid f(g)=e_H\}\subset G .$$
>
> $\operatorname{Im}f$ is a subgroup of $H$; $\operatorname{Ker}f$ (the elements that map to the identity) is also a group, and in fact a normal subgroup of $G$.
>

> **【First isomorphism theorem】**
>
> If $f:G\to H$ is a homomorphism, then
> 
> $$G/\operatorname{Ker}f\ \cong\ \operatorname{Im}f,\qquad [g]=g\operatorname{Ker}f .$$
>
> $G/\operatorname{Ker}f$: quotient out by the equivalence classes. Isomorphism = homomorphism + inverse homomorphism.
>

For $\partial:C_p(K)\to C_{p-1}(K)$:

> **【Cycle group and boundary chain group】**
>
> $\operatorname{Ker}\partial=Z_p(K)$: the **cycle group** (closed chains);  
> $\operatorname{Im}\partial=B_{p-1}(K)\triangleleft C_{p-1}(K)$: the **boundary chains** (a normal subgroup).  
> Closed chain: every chain element is mapped to $0$; boundary chain: every element is the boundary of some chain.

$\partial:\ C_{p+1}(K)\longrightarrow B_p(K)$, and we find

$$
B_p(K)=\partial C_{p+1}(K)\ \triangleleft\ Z_p(K)\qquad\text{(because }\partial^2=0\text{)},
$$

so a boundary chain is always a closed chain.

**Example 2**　

![Figure 5](/posts/basic-topology-note-3/fig_5.png)

*Labels: 链 = chain, 边缘链 = boundary chain.*

## 4.　Homology Groups

> **【Homology group】**
> 
> $$H_p(K)\triangleq Z_p(K)/B_p(K) .$$
>
> We can take the quotient because $B_p\triangleleft Z_p$.
>

**Example 3** A 2-dimensional complex　 (the dimension of a complex = the dimension of its highest-dimensional simplex)

![Figure 6](/posts/basic-topology-note-3/fig_6.png)

**$p>2$:** $H_p(K)=0$.

**$p=2$:** $C_2(K)$ is generated by $\sigma=\langle a_0a_1a_2\rangle$, and $\partial\sigma\neq0$.

$$
\forall c_2=k\cdot\sigma\ \Rightarrow\ \partial c_2=k\cdot\partial\sigma\neq0\ (k\neq0).
$$

$c_p$ is a closed chain $\iff$ $\partial c_p=0$. $\partial c_2=0$ if and only if $c_2=0$ $\Rightarrow$ $Z_2(K)=0$, so $B_2(K)\triangleleft Z_2(K)$ must be $0$. Hence

$$
H_2(K)=0\qquad\text{(no 2-dimensional hole)}.
$$

**$p=1$** (computing the one-dimensional holes): $l_1=\langle a_0a_1\rangle$, $l_2=\langle a_1a_2\rangle$, $l_3=\langle a_0a_2\rangle$, $l_4=\langle a_0a_3\rangle$, $l_5=\langle a_2a_3\rangle$.

First find all closed chains $c_1\in Z_1(K)$ ($\partial c_1=0$). Any chain is generated by linear combinations of the $l_i$:

$$
\forall c_1=\sum_ik_il_i\ \Rightarrow\ \partial c_1=0\ \Rightarrow\ \{k_i\}\text{ system of equations},
$$

$$
k_1(a_1-a_0)+k_2(a_2-a_1)+k_3(a_2-a_0)+k_4(a_3-a_0)+k_5(a_3-a_2)=0 ,
$$

that is, $(\cdots)a_0+(\cdots)a_1+\cdots=0$ $\Rightarrow$ 2 degrees of freedom remain, $Z_1(K)\cong\mathbb Z^2$.

Next find all boundary chains $c_1\in B_1(K)$ ($\partial$(some higher-dimensional chain $c_{2}$)$=c_1$): $\forall$ 2-chain $c_2=k\cdot\sigma$ $\Rightarrow$ its boundary chain $\forall b_1=\partial(k\cdot\sigma)=k\cdot\partial\sigma$,

$$
B_1(K)=\{k(l_1+l_2-l_3)\}\cong\mathbb Z\qquad\text{(only one degree of freedom)}.
$$

Therefore

$$
H_1(K)\cong\mathbb Z^2/\mathbb Z\cong\mathbb Z\qquad\text{(there is one one-dimensional hole)}.
$$

**For $p=0$:** $a_0,\ a_1,\ a_2,\ a_3$.

First compute $Z_0(K)$: $c_0=k_0a_0+k_1a_1+k_2a_2+k_3a_3$, $\partial c_0\equiv0$ $\Rightarrow$ $Z_0(K)\cong\mathbb Z^4$ (all 4 d.o.f. are kept).

Then compute $B_0(K)$: $\langle\partial l_1\ \partial l_2\ \partial l_3\ \partial l_4\ \partial l_5\mid\varnothing\rangle$ ($\varnothing$: no constraints),

$$
b_0=\partial c_1=k_1\partial l_1+\cdots+k_5\partial l_5 ,
$$

$$
\begin{array}{c} \\ \partial l_1\\ \partial l_2\\ \partial l_3\\ \partial l_4\\ \partial l_5\end{array} \!\!\begin{array}{c} \begin{array}{cccc} a_0&a_1&a_2&a_3\end{array}\\ \begin{pmatrix} -1&1&&\\ &-1&1&\\ -1&&1&\\ -1&&&1\\ &&-1&1\end{pmatrix}\end{array} \ \longrightarrow\ \operatorname{rank}=3\ \Rightarrow\ B_0(K)\cong\mathbb Z^3 .
$$

Therefore $H_0(K)\cong\mathbb Z^4/\mathbb Z^3\cong\mathbb Z$.

> **【In summary】**
> 
> $$H_p(K)=\begin{cases}\mathbb Z, & p\le1\\ 0, & p\ge2\end{cases}$$
>

**Example 4** $S^2$　 (1 connected component, 1 two-dimensional hole)

$$
H_p(S^2)\cong H_p(\text{tetrahedron})=\begin{cases}\mathbb Z, & p=0,2\\ 0, & \text{otherwise}\end{cases}
$$

**Example 5** $T^2$　 $T^2\simeq$ the triangulation in the figure below (glue opposite edges along the arrows):

![Figure 7](/posts/basic-topology-note-3/fig_7.png)

> **【Conclusion】**
> 
> $$H_p(T^2)\cong\begin{cases}\mathbb Z, & p=0,2\\ \mathbb Z\oplus\mathbb Z, & p=1\\ 0, & \text{otherwise}\end{cases}$$
>

## 5.　Why Map to $\mathbb Z$?

> **【Universal coefficient theorem】**
> 
> $$H_p(K;G)\cong\big(H_p(K)\otimes G\big)\oplus\operatorname{Tor}\big(H_{p-1}(K),G\big)$$
>
> Once the result for $G=\mathbb Z$ is computed, the result for any coefficients $G$ can be computed. $G$ need not be $\mathbb Z$; $\operatorname{Tor}$ is a functor.
>

**Properties of $\operatorname{Tor}$** ($A,B$ are both Abel groups, which is also how it is defined in homology theory):

1.  $\operatorname{Tor}(A,B)\cong\operatorname{Tor}(B,A)$;

2.  $\operatorname{Tor}\big(\bigoplus_{i=1}^nA_i,B\big)\cong\bigoplus_{i=1}^n\operatorname{Tor}(A_i,B)$;

3.  if $A=\mathbb Z^k$, then $\operatorname{Tor}(A,B)=0$;

4.  $\operatorname{Tor}(\mathbb Z_m,\mathbb Z_n)\cong\mathbb Z_{(m,n)}$, where $(m,n)$ is the greatest common divisor of $m,n$.

**Tensor product.**

- Commutativity: $A\otimes B\cong B\otimes A$;

- Distributivity: $\big(\bigoplus_{i=1}^nA_i\big)\otimes G\cong\bigoplus_{i=1}^n(A_i\otimes G)$;

- Associativity: $(A\otimes B)\otimes C\cong A\otimes(B\otimes C)$.

For comparison:

$$
\begin{array}{ll} \mathbb Z\oplus\mathbb Z\ (\mathbb Z\times\mathbb Z) & \text{element }(1,1)\neq(1,2)\neq(2,2)\\[2pt] \mathbb Z\otimes\mathbb Z& \text{element }\ 1\otimes0=0\otimes1,\quad 1\otimes2=2\otimes1 \end{array}
$$

$\mathbb R[x]\otimes\mathbb R[y]\cong\mathbb R[x,y]$ ($\mathbb R[x]$: polynomials in $x$).

## The Universal Coefficient Theorem for Homology

$$
H_p(K;G)\cong\big(H_p(K)\otimes G\big)\oplus\operatorname{Tor}\big(H_{p-1}(K),G\big)
$$

**Example 6** $H_p(T^2;\mathbb Z_2)$

$$
\begin{aligned} H_2(T^2;\mathbb Z_2)&\cong\big(H_2(T^2)\otimes\mathbb Z_2\big)\oplus\operatorname{Tor}\big(H_1(T^2),\mathbb Z_2\big)\\ &\cong(\mathbb Z\otimes\mathbb Z_2)\oplus\operatorname{Tor}\big(\mathbb Z\oplus\mathbb Z,\mathbb Z_2\big) &&\text{distributivity \& }\operatorname{Tor}(\mathbb Z,A)=0\text{}\\ &\cong\mathbb Z\otimes\mathbb Z_2\cong\mathbb Z_2 ,\\[4pt] H_1(T^2;\mathbb Z_2)&\cong\big(H_1(T^2)\otimes\mathbb Z_2\big)\oplus\operatorname{Tor}\big(H_0(T^2),\mathbb Z_2\big)\\ &\cong\big((\mathbb Z\oplus\mathbb Z)\otimes\mathbb Z_2\big)\oplus\operatorname{Tor}(\mathbb Z,\mathbb Z_2) &&\text{distributivity \& }\operatorname{Tor}(\mathbb Z,A)=0\text{}\\ &\cong(\mathbb Z\oplus\mathbb Z)\otimes\mathbb Z_2\cong\mathbb Z_2\oplus\mathbb Z_2 ,\\[4pt] H_0(T^2;\mathbb Z_2)&\cong\mathbb Z_2 \qquad\qquad (H_{-1}(K)\equiv0). \end{aligned}
$$

> **【In summary】**
> 
> $$H_p(T^2;\mathbb Z_2)\cong\begin{cases}\mathbb Z_2, & p=0\text{ or }2\\ \mathbb Z_2\oplus\mathbb Z_2, & p=1\\ 0, & \text{otherwise}\end{cases}$$
>
