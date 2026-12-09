---
title: "🤥Basic Topology Note (1) | Point-Set Topology"
date: 2020-11-13T13:52:32+08:00
draft: false
math: true
tags: ["Topology", "Algebraic Topology", "Mathematics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Shocking🤯, a Hua-Da student has gone this long without uploading any study notes☹️.

<!--more-->

The author of this column is the one and only person who keeps announcing that he will share his notes properly and then keeps flaking out ("gu gu gu", the internet slang for flaking out)🥶. He is heavyset, pale-faced, with a scruffy beard all over his face. Although he attends Hua-Da, he is both bad at the subject and lazy, and seems not to have studied for ten-odd years. Whenever he talks to people, it is always "no way, no way", and the listeners only half understand. Because he is **weak** (cai), **hollow** (xu) and often **drowsy** (kun), people gave him a nickname: **Cai Xu Kun** (which sounds like the name of a certain pop star). Whenever **Cai Xu Kun** showed up at the shop, everyone looked at him and laughed. Some would shout, "**Cai Xu Kun**, you flaked on the notes again!" He would not answer, only say, "I'm uploading, I'm uploading," and export a few pages of notes. They would then deliberately raise their voices, "You must have copied someone else's notes again!" **Cai Xu Kun** would open his eyes wide and say, "How can you smear my good name out of thin air..." "What good name? The day before yesterday I saw with my own eyes that you were slacking off in your dorm." **Cai Xu Kun** would flush, the veins on his forehead bulging, and argue, "Slacking off can't be called flaking... slacking off!... Can the business of a scholar be called slacking off?" After that came a string of incomprehensible things, like "surely nobody really thinks I'm slacking off" and "just relaxing for a bit", which set everyone roaring with laughter: the air inside and outside Zhihu was filled with merriment.

![](/posts/basic-topology-note-1/intro_2.jpg)

*Cai Xu Kun*

**Handwritten original (PDF):** [topology_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_01/topology_01_handwritten.pdf)

**LaTeX typeset version (PDF):** [topology_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_01/topology_01_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/287834705>

---

## 2020-09-15

1.  Textbooks: *An Introduction to Point-Set Topology and Algebraic Topology*, Bao Zhiqiang; *Homology Theory*, Jiang Boju.

2.  Midterm 30% (Week 8, Saturday 2pm-4pm); homework 30% (Web Learning platform).

3.  Tue. 18:00-20:00, Hetian Building 2 office building, Room 218.

## 1. Introduction to Topology

A geometric object $X$ $\xrightarrow[\text{no gluing}]{\text{no tearing}}$ continuously deformed into $Y$: $X\cong Y$ (**homeomorphic**).

① How do we show that it can be deformed into $Y$? Track each point. A bijection $f:X\to Y$:

$$
\begin{aligned} f\ \text{does not tear}&\iff f\ \text{is continuous},\\ f\ \text{does not glue}&\iff f^{-1}\ \text{does not tear}\iff f^{-1}\ \text{is continuous}. \end{aligned}
$$

> **【Homeomorphism】**
>
> $f$ is a **homeomorphism** $\iff$ both $f$ and $f^{-1}$ are continuous.

**Example 1**　 $R=$ rectangle, $D^2=$ disk $=\{(x,y)\mid x^2+y^2\le1\}$.

![Figure 1](/posts/basic-topology-note-1/fig_1.png)

Topology studies topological spaces & continuous maps.

Q: How do we define continuity? How do we show that $X$ cannot be homeomorphic to $Y$? -- Construct a **topological invariant**.

> **【Topological invariant】**
>
> For each geometric object $X$, construct an algebraic quantity $A(X)$, hoping that
> 
> $$X\cong Y\ \Longrightarrow\ A(X)\cong A(Y). \qquad(\circledast)$$
>
> This makes it possible to tell non-homeomorphic geometric objects apart: if $A(X)\ncong A(Y)$, then by ($\circledast$), $X\ncong Y$.
>

Q: How do we guarantee ($\circledast$)?

![Figure 2](/posts/basic-topology-note-1/fig_2.png)

*Labels: 对象是拓扑空间 = objects are topological spaces, 几何世界 = geometric world, 范畴 = category, 不变量 = invariant, 代数世界 = algebraic world.*

We have: geometric objects and maps between geometric objects. E.g. taking a photograph: it gives a three-dimensional object a two-dimensional invariant. We care about homeomorphisms (maps), so $A$ should also act on maps in the geometric world.

What we want:

- a geometric object $X$ $\overset{\text{invariant mechanism }A}{\rightsquigarrow}$ an algebraic object $A(X)$;

- a continuous map $f:X\to Y$ $\rightsquigarrow$ an algebraic homomorphism $A(f):A(X)\to A(Y)$.

> **【Properties the mechanism $A$ satisfies】**
> 
> $$A(g\circ f)=A(g)\circ A(f)\quad\text{(consider }X\cong Y\cong Z\text{)},\qquad A(\mathrm{id}_X)=\mathrm{id}_{A(X)}\quad\text{(consider }X\cong X\text{)}.$$
>

This makes $A$ a topological invariant. Indeed, if $X\cong Y$, there are $f:X\to Y$ and $g=f^{-1}:Y\to X$:

![Figure 3](/posts/basic-topology-note-1/fig_3.png)

*Labels: 几何 = geometry, 代数 = algebra.*

$$
g\circ f=\mathrm{id}_X,\quad f\circ g=\mathrm{id}_Y;\qquad \begin{aligned} A(g)\circ A(f)&=A(g\circ f)=A(\mathrm{id}_X)=\mathrm{id}_{A(X)},\\ A(f)\circ A(g)&=A(f\circ g)=\mathrm{id}_{A(Y)}. \end{aligned}
$$

So $A(g)$ and $A(f)$ are inverses of each other in the algebraic world $\Rightarrow A(X)\cong A(Y)$.

**Algebraic topology**: an algebraic "photograph" of geometric objects.

**Example 2**　 Two big classes of topological invariants.

**Class 1.** ① Count the number of **connected components** of a geometric object $X$, called $\pi_0(X)$.

![Figure 4](/posts/basic-topology-note-1/fig_4.png)

*Labels: 个连通块 = connected components, 个 = (a counter word, "number of").*

② Poincaré: distinguish the sphere $S^2$ from the torus $T^2$. Take a rubber band:

![Figure 5](/posts/basic-topology-note-1/fig_5.png)

*Labels: 球面 = sphere, 可缩成一个点 = can be shrunk to a point, 圆环 = torus, 不能缩成一个点 = cannot be shrunk to a point.*

This shows that $S^2\ncong T^2$. This gives $\pi_1$: the **fundamental group** (Poincaré: in essence it is $\pi_0$).

Q: How do we describe a rubber band shrinking to a point?

![Figure 6](/posts/basic-topology-note-1/fig_6.png)

At each time $t$, the rubber band represents a closed path on $X$.

$\gamma_{[0,1]}$ has one common endpoint $x_0$. So what we care about is

$$
\left\{\begin{array}{c}\text{all closed paths on the geometric object } X \text{ with } x_0\\ \text{as an endpoint}\end{array}\right\}\ \triangleq\ \Omega X \quad\text{(based loop space)}.
$$

![Figure 7](/posts/basic-topology-note-1/fig_7.png)

The shrinking of the rubber band $\Rightarrow$ gives a **path** in $\Omega X$ (a path made up of the points $\gamma_t$, $t\in[0,1]$).

Example ② above says that $\Omega S^2$ is connected in one piece; example ① says that $\Omega T^2$ has more than one connected component (there may be paths that do not make up $\gamma_1=\{x_0\}$).

> **【Fundamental group】**
>
> $\pi_1(X)=\Omega X$: the number of (path-)connected components, called the fundamental group of $X$.

The above are the 0th and 1st **homotopy groups** $\rightsquigarrow$ **homotopy theory**.

**Class 2 of invariants.**

$$
\begin{array}{c|c|c|c} \text{Classification} & 1 & 6,\ 9 & 8\\ \hline & 0\text{ loops} & 1\text{ loop} & 2\text{ loops} \end{array}
$$

![Figure 8](/posts/basic-topology-note-1/fig_8.png)

*Labels: 个一维洞 = one-dimensional holes, 个二维 = two-dimensional, 洞 = holes.*

How do we show that $X,Y,Z,W$ are pairwise non-homeomorphic? The "holes" of $Y$ and $Z$ have a different dimension from the "hole" of $W$. Detection method: detect the boundaries of the "holes".

Guess: we can count the $x$-dimensional holes and get their number $y$ $\rightsquigarrow$ **homology theory**.

Topological spaces and continuous maps; basic topological properties (connectedness, compactness, Hausdorff); the fundamental group; singular homology theory.

**Central problem**: decide homeomorphism; if possible, **classify up to homeomorphism**. In terms of the dimension of the geometric object:

- Dimension 0: made of points;

- Dimension 1: made of circles or lines;

- Dimension 2 (1860, Möbius: can be classified completely);

![Figure 9](/posts/basic-topology-note-1/fig_9.png)

- Dimension 5 and above (1960, Smale: known to be precisely characterized by algebraic invariants);

- Dimension 4 (1982, Freedman: 4D topological spaces can be characterized by algebraic invariants);

- Dimension 3 (2003, Perelman: 3D objects can be characterized).

4-dimensional space: the topological structure $\Downarrow$ lets us define the structure of continuous maps; the differential structure $\Downarrow$ lets us define the structure of **differentiability**. Very little is known about differential structures on $\mathbb E^4$.

**Classification by branches of topology.**

1.  **Point-set topology**: properties of general topological spaces, 1900-1930;

2.  **Algebraic topology**: algebraic invariants (homology theory, homotopy theory), 1930-1970;

3.  **Differential topology**: methods for doing calculus on geometric objects;

4.  **Low-dimensional topology**: 2/3/4-dimensional topological spaces, 1980-, where some of the ideas come from QFT;

5.  2010, homotopy theory: Jacob Lurie's theory of infinity-categories, and the rewriting of algebraic geometry from this point of view.

## 1 Topological Spaces

Q: Define continuous maps. $f$ is continuous: it maps nearby points to nearby points. For this, we need to define "nearby".

In calculus, $\mathbb R^n$ has the Euclidean distance $d(x,y)=\sqrt{\sum_i(x_i-y_i)^2}$.

**Open ball** (neighborhood) $B_r(x_0)=\{x\mid d(x,x_0)< r\}$.

Going further $\Rightarrow$ the union of a family of open balls can also represent a neighborhood of $x_0$.

Q: $X$ has no metric $d$, so how do we define "nearby"? Specify all kinds of "nearby" at every level. We call such a specification a **topology**.

> **【Def (topology)】**
>
> If $X$ is a set, a topology on $X$ means a family $\mathcal T$ of subsets satisfying the following conditions:
>
> 1.  $\varnothing,\ X\in\mathcal T$;
>
> 2.  the intersection of finitely many members of $\mathcal T$ $\in\mathcal T$;
>
> 3.  the union of any number of members of $\mathcal T$ $\in\mathcal T$.
>
> (The above are called the **axioms of topology**.) $(X,\mathcal T)$ is called a **topological space**, and the members of $\mathcal T$ are called the "**open sets**" of this topology.

Summary: giving a topology $=$ specifying all the "open sets".

> **【Def (closed set)】**
>
> $B\subset X$ is a **closed set** of this topology $\iff$ $B^c$ is open.

"Closed sets" also have corresponding axioms of topology. If $\mathcal T$ is clear from the context, the topological space $(X,\mathcal T)$ is also simply called $X$.

## 2020-09-22

1\. To define continuity of maps $\to$ specify **nearness at every level**, which we call giving a topology. That is, specify all the open sets (the family of open sets $\mathcal T$), s.t. ① $\varnothing$ and the whole set $\in\mathcal T$; ② finite intersections and arbitrary unions of open sets $\in\mathcal T$.

**Example 3** (discrete topology)　 $X$, $\mathcal T=\{X\text{'s subsets}\}=2^X$, the largest topology. For this topology, every map from $(X,2^X)\to Y$ is continuous.

**Example 4** (trivial topology)　 $X$, $\mathcal T=\{\varnothing,X\}=\mathcal T_0$. Every map $Y\to(X,\mathcal T_0)$ is continuous. The structure is too simple.

**Example 5** (cofinite topology)　 $X$, $\mathcal T_f=\{U\mid U\text{ is the complement of a finite set, or }U=\varnothing\text{, or }U=X\}$. Often used to construct counterexamples.

**The Zariski topology in algebraic geometry.** In $\mathbb C^n$, $V$ is closed $\iff$ $\exists$ a family of $n$-variable polynomials $F_\alpha(x_1,\dots,x_n)$, $\alpha\in$ an index set $I$, s.t.

$$
V=\{(a_1,\dots,a_n)\mid \forall\alpha\in I\ \text{we have}\ F_\alpha(a_1,\dots,a_n)=0\},
$$

that is, the common zeros of $\{F_\alpha\}_{\alpha\in I}$. Prove that finite unions and arbitrary intersections of such sets are closed. The Zariski topology on $\mathbb C^1$ $=$ the cofinite topology on $\mathbb C^1$.

**Example 6** (cocountable topology)　 $(X,\mathcal T_c)$: $U\in\mathcal T_c\iff U=\varnothing$ or $U^c$ is countable.

**Example 7**　 Suppose $X$ has two topologies $\mathcal T_1$ and $\mathcal T_2$. If $\mathcal T_1\subseteq\mathcal T_2$, we say $\mathcal T_2$ is **larger / finer** than $\mathcal T_1$, and $\mathcal T_1$ is **coarser** than $\mathcal T_2$.

## 2. Metric Topology

Topology $\iff$ specifying "nearby". If $X$ has a metric, and thus a notion of distance, we can use (small distance $\iff$ nearby).

> **【Def (metric)】**
>
> A **metric** on $X$ is $d:X\times X\to\mathbb R_{\ge0}$, s.t.
>
> 1.  Symmetry: $\forall x,y\in X$, $d(x,y)=d(y,x)$;
>
> 2.  Positive definiteness: $\forall x,y\in X$, $d(x,y)\ge0$, and $d(x,y)=0\iff x=y$;
>
> 3.  Triangle inequality: $d(a,b)+d(b,c)\ge d(a,c)$.

> **【Def (metric topology)】**
>
> A metric space $(X,d)$ $\overset{\text{induces}}{\rightsquigarrow}$ a **metric topology**. Define the open ball $B_r(x_0):=\{x\mid d(x,x_0)< r\}$,
> 
> $$\mathcal T_d=\{U\mid U\text{ is a union of some open balls}\},\qquad U=\bigcup_{\alpha\in I}B_{r_\alpha}(x_\alpha),$$
>
> where $I$ may be a very large index set.
>

**Lemma.** $\mathcal T_d$ is a topology.

*Proof.* ① $X$ and $\varnothing$ are both open: easy to prove. ② Arbitrary unions are open: easy to prove. ③ Finite intersections are open: first take two sets

$$
U=\bigcup_\alpha B_{r_\alpha}(x_\alpha),\qquad V=\bigcup_\beta B_{w_\beta}(y_\beta),\qquad U\cap V=\bigcup_{\alpha,\beta}\big(B_{r_\alpha}(x_\alpha)\cap B_{w_\beta}(y_\beta)\big),
$$

and it suffices to prove $B_{r_\alpha}(x_\alpha)\cap B_{w_\beta}(y_\beta)\in\mathcal T_d$.

![Figure 10](/posts/basic-topology-note-1/fig_10.png)

$\forall x\in B_{r_1}(x_1)\cap B_{r_2}(x_2)$, we have $d(x,x_1)< r_1$ and $d(x,x_2)< r_2$. Take a positive number $r(x)< r_1-d(x,x_1)$ and $r(x)< r_2-d(x,x_2)$. Then $\forall\,d(x,y)< r(x)$:

$$
d(x_1,y)\le d(x_1,x)+d(x,y)< r_1,\qquad d(x_2,y)\le d(x_2,x)+d(x,y)< r_2,
$$

so $y\in B_{r(x)}(x)\subset B_{r_1}(x_1)\cap B_{r_2}(x_2)$. Hence

$$
\bigcup_{x\in B_{r_1}(x_1)\cap B_{r_2}(x_2)}B_{r(x)}(x)\ \subset\ B_{r_1}(x_1)\cap B_{r_2}(x_2)\ \subset\ \bigcup_{x\in B_{r_1}(x_1)\cap B_{r_2}(x_2)}B_{r(x)}(x),
$$

(Left: each $B_{r(x)}(x)$ is contained in $B_{r_1}(x_1)\cap B_{r_2}(x_2)$; right: each ball contains at least its center.) Therefore $B_{r_1}(x_1)\cap B_{r_2}(x_2)=\bigcup_x B_{r(x)}(x)\in\mathcal T_d$. This is proved, and finite intersections are open as well. $\square$

Summary: a metric induces a topology.

**Example 8**　 In $\mathbb R^n$ take $d(x,y)=\sqrt{\sum_{i=1}^n(x_i-y_i)^2}$ $\Rightarrow$ it induces a topology on $\mathbb R^n$: the **Euclidean topology** on $\mathbb R^n$. (Unless stated otherwise, $\mathbb R^n$ always carries this topology from now on.)

From now on we also care about topologies in which every point has a neighborhood that looks like Euclidean space: "locally Euclidean" spaces (**topological manifolds**).

## 3. Terminology

> **【Def】**
>
> $B$ is closed $\iff$ $B^c$ is open. We can define a topology using the language of closed sets.

Suppose $(X,\mathcal T_X)$ is already a topology; let us look at $X$'s subset $Y$.

![Figure 11](/posts/basic-topology-note-1/fig_11.png)

$X$ already has a notion of "nearby", so $Y$ can obtain (inherit) the notion of "nearby" from $(X,\mathcal T_X)$ (the subspace topology).

> **【Def (subspace topology)】**
>
> $\forall\,V\subset Y$: $V$ is open in $Y$ $\iff$ $\exists\,U\in\mathcal T_X$ s.t. $V=U\cap Y$. The topology obtained this way is called the **subspace topology** of $Y$.

![Figure 12](/posts/basic-topology-note-1/fig_12.png)

*Labels: 开集 = open set, 的 = (possessive particle, "of").*

Summary: the open sets of a subspace $Y$ are exactly the intersections of open sets of the whole space $X$ with $Y$.

From now on, unless stated otherwise, subsets carry the subspace topology by default.

**Example 9**　 Subsets of $\mathbb E^n$ obtain an induced topology from $\mathbb E^n$. $S^n=\{(x_1,\dots,x_{n+1})\mid \sum x_i^2=1\}$ obtains the subspace topology from $\mathbb R^{n+1}$.

> **【Thm】**
>
> Let $X$ be a topological space.
>
> 1.  If $Y\mathrel{\underset{\text{open}}{\subset}}X$, then $Z\mathrel{\underset{\text{open}}{\subset}}Y$ (subspace topology) $\iff Z\mathrel{\underset{\text{open}}{\subset}}X$;
>
> 2.  If $Y^c\mathrel{\underset{\text{open}}{\subset}}X$, then $Z^c\mathrel{\underset{\text{open}}{\subset}}Y$ (subspace topology, i.e. $Y\setminus Z$) $\iff Z^c\mathrel{\underset{\text{open}}{\subset}}X$ (i.e. $X\setminus Z$).

$Z$ is closed in the subspace topology of $Y$

$$
\begin{aligned} &\iff Y\setminus Z\mathrel{\underset{\text{open}}{\subset}}Y\ \text{(subspace)}\\ &\iff Y\setminus Z=Y\cap(\text{some }X\text{'s open set }U)\\ &\iff Z=Y\cap(X\setminus U),\qquad X\setminus U\ \text{is }X\text{'s closed set}\\ &\iff Z=Y\cap(X\text{'s closed set}). \end{aligned}
$$

Summary: an open (closed) set of a subspace $=$ ($Y\cap X$, where the open (closed) set is taken in the whole space).

Let us prove ① and ②.

*Proof.* ① $Z\mathrel{\underset{\text{open}}{\subset}}Y\iff Z=Y\cap U,\ U\mathrel{\underset{\text{open}}{\subset}}X\ \overset{\ Y\mathrel{\underset{\text{open}}{\subset}}X\ }{\Longrightarrow}\ Z\mathrel{\underset{\text{open}}{\subset}}X$. ② Similar. $\square$

Summary: the open sets of an open subset (in the subspace topology) are open sets of the whole space; the closed sets of a closed subset are closed sets of the whole space. $\Rightarrow$ An open (closed) set of a subspace is **not necessarily** an open (closed) set of the whole space.

> **【Def (interior point, neighborhood)】**
>
> $X$ is a topological space, $A\subset X$, $a\in A$. If $\exists\,a\in U\subset A$, $U\mathrel{\underset{\text{open}}{\subset}}X$, then $a$ is an **interior point** of $A$, and $A$ is called a **neighborhood** of $a$.
> 
> $$\operatorname{Int}(A)=A^\circ=\{x\mid x\text{ is }A\text{'s interior point}\},$$
>
> is called the **interior** of $A$.
>

> **【Thm】**
>
> $A$'s interior $A^\circ$ is the union of all open sets contained in $A$:
> 
> $$A^\circ=\bigcup_{\substack{U\mathrel{\underset{\text{open}}{\subset}}X\\ U\subseteq A}}U\ \overset{\text{denoted}}{=\!=}\ C.$$
>

*Proof.* ① Prove $A^\circ\subset C$: $\forall x\in A^\circ\Rightarrow x$ is an interior point of $A$ $\Rightarrow\exists$ an open set $U$ s.t. $x\in U\subseteq A$; we have $U\subset C$, so $x\in U\subset C$ $\Rightarrow$ hence $A^\circ\subset C$.

② $\forall y\in C\Rightarrow\exists\,U(y)\subset C$ s.t. $y\in U(y)$; we have $U(y)\subseteq A$, so $y\in U(y)\subseteq A$, and $y$ is an interior point of $A$ $\Rightarrow$ hence $C\subset A^\circ$. Q.E.D. $\square$

Explanation:

1.  $A^\circ=\bigcup U\Rightarrow A^\circ$ is itself an open set, $A^\circ\subset A$;

2.  $A^\circ$ is the **largest open subset** of $A$;

3.  Using $A^\circ=\bigcup_{\text{open }U\subseteq A}U$: $A\mathrel{\underset{\text{open}}{\subset}}X\iff A=A^\circ\iff\forall x\in A,\ x\in A^\circ$.

Dually, we can define the **closure**. If $X$ is a topological space, $A\subseteq X$. (Analogy: a sequence of points $\{x_n\}$ has limit $L$.)

![Figure 13](/posts/basic-topology-note-1/fig_13.png)

> **【Def (limit point)】**
>
> $x$ is called a **limit point** of $A$ if: $\forall\,x$'s neighborhood $U$, $U$ always intersects $A$.

We have

![Figure 14](/posts/basic-topology-note-1/fig_14.png)

*Labels: 的例外 = exception of.*

Changed to: $\forall\,x$'s punctured neighborhood $U\setminus\{x\}$, we always have $(A\setminus\{x\})\cap U\neq\varnothing$.

> **【Def (closure)】**
>
> $\overline A$ is the closure of $A$ $\iff$ $\overline A=A\cup\{x\mid x\text{ is }A\text{'s limit point}\}$.

> **【Thm】**
>
> $\overline A$ is the intersection of all closed sets containing $A$:
> 
> $$\overline A=\bigcap_{\substack{B\text{ closed}\\ A\subseteq B}}B\ \overset{\text{denoted}}{=\!=}\ D.$$
>

*Proof.* $x\in\overline A$: (a) $x\in A$; or (b) $x$ is a limit point of $A$.

\(a\) $\Rightarrow x\in A\Rightarrow\forall B_i$ s.t. $x\in B_i$ $\Rightarrow x\in\bigcap B$.

\(b\) $\iff$ $x$ has the property that any **open neighborhood** $U$ of it intersects $A$. (An open neighborhood is a kind of neighborhood; every neighborhood contains an open neighborhood.)

> **【Def (open neighborhood)】**
>
> $U$ is an **open neighborhood** of $x$ $\iff$ $U$ is open, and $U$ is a neighborhood of $x$.

From $\big(\bigcap B\big)^c=\bigcup B^c$, $B^c\subset A^c$:

$$
\begin{aligned} x\in D&\iff \text{for any }A\text{-containing closed set }B\ (=U^c),\ x\in B\\ &\iff \forall\,\text{open set }U\ \text{s.t.}\ U^c\supseteq A,\ \text{we have }x\in U^c\\ &\iff \forall\,\text{open set }U\ \text{s.t.}\ U\cap A=\varnothing,\ \text{we have }x\notin U\\ &\iff \forall\,\text{open set }U\ \text{s.t.}\ x\in U,\ \text{we have }U\cap A\neq\varnothing\qquad\text{(contrapositive)}\\ &\iff \forall\,x\text{'s open neighborhood }U,\ \text{we have }U\cap A\neq\varnothing\\ &\iff x\in\overline A. \end{aligned}
$$

$\square$

Explanation: ① $\overline A=\bigcap_{B\text{ closed}}B\Rightarrow\overline A$ is an intersection of a family of closed sets $\Rightarrow\overline A$ is closed; ② $A\subset\overline A$; from ①② $\Rightarrow$ ③ $\overline A$ is the **smallest closed set** containing $A$.

**Example 10**　 $\mathbb R^1$ with the Euclidean topology. $A=\mathbb Q$, find $\overline A$: $\overline{\mathbb Q}=\mathbb R$.

*Proof.* By contradiction: if $\overline{\mathbb Q}\neq\mathbb R$, then $\mathbb R\setminus\overline{\mathbb Q}=$ a nonempty open set $=$ a union of some open balls $=\bigcup B_{r_\alpha}(x_\alpha)$. Take $B_{r_\alpha}(x_\alpha)\subset\mathbb R\setminus\overline{\mathbb Q}\subset\mathbb R\setminus\mathbb Q$; then the open ball $B_{r_\alpha}(x_\alpha)$ ($\Leftrightarrow$ an open interval $(a,b)$) contains no rational number, a contradiction. $\square$

> **【Def (dense)】**
>
> $A$ is called **dense** $\iff$ $\overline A=X$. For example, $\mathbb Q$ is a dense subset of $\mathbb R$.

Let $f:X\to\mathbb R$ be continuous. Define the **support** of $f$:

$$
\operatorname{Supp}(f)=\overline{\{x\in X\mid f(x)\neq0\}}.
$$

![Figure 15](/posts/basic-topology-note-1/fig_15.png)

$f$ is zero everywhere outside $\operatorname{Supp}(f)$. (We may focus on $\operatorname{Supp}(f)$ only.)

## 2020-09-29

1\. Giving a topology $\iff$ giving nearness at every level $\iff$ giving all the open sets (satisfying the axioms of topology). From this we define whether $f:X\to Y$ is continuous.

Recall continuity of $f:\mathbb R^n\to\mathbb R^m$: $\iff\forall\,B_\varepsilon(f(x))\ \exists\,B_\delta(x)$ s.t. $f(B_\delta(x))\subset B_\varepsilon(f(x))$.

> **【Def (continuity)】**
>
> $(X,\mathcal T_X)$ and $(Y,\mathcal T_Y)$ are topological spaces. $f:X\to Y$ is **continuous** at $x\in X$ $\iff$ $\forall\,f(x)\in V\in\mathcal T_Y$, $\exists\,x\in U\in\mathcal T_X$ s.t. $f(U)\subset V$.

$f\in C(X,Y)\iff f$ is continuous at every point of $X$.

There is another characterization of global continuity.

> **【Thm】**
>
> The following are equivalent: ① $f:X\to Y$ is continuous; ② preimages of open sets are open; ③ preimages of closed sets are closed.

*Proof.* ②$\Rightarrow$①: $x\in f^{-1}(\text{open set})=$ open set, $f(x)\in$ open set. ②$\iff$③. ①$\Rightarrow$②: every point in the preimage is an interior point. $\square$

**Example 11**　 ① A discrete topology $\to Y$; $X\to$ the trivial topology: both are continuous. ② $\mathrm{id}_X:(X,\mathcal T_1)\to(X,\mathcal T_2)$ is continuous $\iff\mathcal T_2\subseteq\mathcal T_1$ $\iff$ $\mathcal T_1$, $\mathcal T_2$ continuous.

**Proposition.** ① The identity map $\mathrm{id}_X:X\to X$ is continuous; ② a composition of continuous maps is continuous.

> **【Def (category)】**
>
> A **category** $\mathcal C$ means the following 5 pieces of data:
>
> - **A set of objects**: $\operatorname{Obj}(\mathcal C)$. The members of $\operatorname{Obj}(\mathcal C)$ are called the **objects** of $\mathcal C$, usually written $X,Y,Z,\dots\in\operatorname{Obj}(\mathcal C)$.
>
> - **Morphisms**: $\forall$ two objects $X,Y\in\operatorname{Obj}(\mathcal C)$, a set $\operatorname{Hom}_{\mathcal C}(X,Y)$ is specified, and its elements are called **morphisms** from $X$ to $Y$, written $f:X\to Y$.
>
> - **A composition law for morphisms**: $\forall X,Y,Z\in\operatorname{Obj}(\mathcal C)$, a "composition law for morphisms" is specified, namely
> 
> $$\operatorname{Hom}_{\mathcal C}(X,Y)\times\operatorname{Hom}_{\mathcal C}(Y,Z)\xrightarrow{\ \circ\ }\operatorname{Hom}_{\mathcal C}(X,Z),\qquad (f,g)\longmapsto g\circ f,$$
>
> written: $f:X\to Y$ and $g:Y\to Z$ compose to $g\circ f:X\to Z$.
> 
> - **Composition of morphisms is associative**: $\forall f:X\to Y$, $g:Y\to Z$, $h:Z\to W$, $h\circ(g\circ f)=(h\circ g)\circ f$.
>
> - **Identity morphisms exist**: $\forall X\in\operatorname{Obj}(\mathcal C)$, there is a morphism $\mathrm{id}_X\in\operatorname{Hom}_{\mathcal C}(X,X)$ such that $\forall f\in\operatorname{Hom}_{\mathcal C}(X,Y)$, $f\circ\mathrm{id}_X=\mathrm{id}_Y\circ f=f$.

**Example 12**　 The category $\mathsf{Set}$ of sets & maps: objects $=$ sets; morphisms $=$ maps between sets; identity morphisms $=$ identity maps.

**Example 13**　 The category $\mathsf{Vect}$ of linear spaces & linear maps: objects $=$ linear spaces; $\operatorname{Hom}_{\mathsf{Vect}}(V,W)=\{$all linear maps from $V$ to $W$$\}$.

**Example 14**　 Matrix $=\mathcal M$:

- $\operatorname{Obj}(\mathcal M)=\mathbb Z_{\ge0}$;

- Morphisms: $\operatorname{Hom}_{\mathcal M}(n,m)=\{\text{all }m\times n\text{ matrices}\}$;

- Composition of morphisms: $\forall A\in\operatorname{Hom}_{\mathcal M}(n,m)$, $B\in\operatorname{Hom}_{\mathcal M}(m,l)$ ($A$ is an $m\times n$ matrix, $B$ is an $l\times m$ matrix), $B\circ A=BA$ (matrix multiplication) $\in\operatorname{Hom}_{\mathcal M}(n,l)$.

Linear algebra tells us that the two categories $\mathsf{Vect}$ and Matrix are equivalent.

**Example 15**　 The category $\mathsf{Top}$ of topological spaces & continuous maps: objects: topological spaces; $\operatorname{Hom}_{\mathsf{Top}}(X,Y)=C(X,Y)$, the continuous maps.

**Building a theory of invariants**: a "photograph" from $\mathsf{Top}$ to another category.

![Figure 16](/posts/basic-topology-note-1/fig_16.png)

*Labels: 范畴 = category, 研究世界） = (the world under study), 对象 = object, 底片 = negative (film), 照相 = take a photograph.*

But $\mathcal C$ contains not only the information of the objects but also the information of $\operatorname{Hom}_{\mathcal C}$.

> **【Def (functor)】**
>
> Let $\mathcal C$ and $\mathcal D$ be two categories. A **functor** from $\mathcal C$ to $\mathcal D$, written $F$, means the following data:
>
> - for each $X\in\operatorname{Obj}(\mathcal C)$, an assignment $F(X)\in\operatorname{Obj}(\mathcal D)$;
>
> - for each $f\in\operatorname{Hom}_{\mathcal C}(X,Y)$, an assignment $F(f)\in\operatorname{Hom}_{\mathcal D}(F(X),F(Y))$,
>
> satisfying
>
> 1.  the "photograph" of a composite morphism $=$ the composite of the "photographs" of the morphisms: $\forall f:X\to Y$, $g:Y\to Z$, we have $F(g\circ f)=F(g)\circ F(f)$;
>
> 2.  identity morphisms are preserved: $\forall X\in\operatorname{Obj}(\mathcal C)$, we have $F(\mathrm{id}_X)=\mathrm{id}_{F(X)}$.

![Figure 17](/posts/basic-topology-note-1/fig_17.png)

*Labels: 范畴 = category, 研究世界） = (the world under study), 对象 = object, 底片 = negative (film), 照相 = take a photograph.*

**Example 16**　 From Matrix to $\mathsf{Vect}_f$ there is a functor $F:\mathcal M\to\mathsf{Vect}_f$. It is defined by:

- the "photograph" at the level of objects: $\forall n\in\mathbb Z_{\ge0}$, define $F(n)=\mathbb R^n$;

- the "photograph" at the level of morphisms: $\forall A\in\operatorname{Hom}_{\mathcal M}(n,m)$ ($A$ is an $m\times n$ matrix), define $F(A)=$ the linear map $f_A:\mathbb R^n\to\mathbb R^m$,

$$
f_A\begin{pmatrix}x_1\\ \vdots\\ x_n\end{pmatrix}=A\begin{pmatrix}x_1\\ \vdots\\ x_n\end{pmatrix}.
$$

Requiring that both ① and ② hold, this defines a functor.

**Example 17**　 We also use another functor $G:\mathsf{Vect}_f\to$ Matrix:

- the "photograph" at the level of objects: $\forall$ linear space $V\in\operatorname{Obj}(\mathsf{Vect}_f)$, define $G(V)=\dim V$;

- the "photograph" at the level of morphisms: $\forall$ linear map $f_A\in\operatorname{Hom}_{\mathsf{Vect}_f}(V,W)$, define $G(f)=$ the "representation matrix" under the bases above. To write down such a $G$, we choose in advance a basis for every object in $\mathsf{Vect}_f$.

Linear algebra uses the functors $F$ and $G$ to show that Matrix and $\mathsf{Vect}_f$ are equivalent.

**The most important kind of functor.** If $\mathcal C$ is a category, **given an object** $X\in\operatorname{Obj}(\mathcal C)$, we get a functor $h_X:\mathcal C\to\mathsf{Set}$ (the category of sets & maps).

![Figure 18](/posts/basic-topology-note-1/fig_18.png)

*Labels: 函子 = functor.*

$h_X$ is defined as follows:

- the "photograph" at the level of objects: $\forall Y\in\operatorname{Obj}(\mathcal C)$, define $h_X(Y)=\operatorname{Hom}_{\mathcal C}(X,Y)$ ($X$ is given);

- the "photograph" at the level of morphisms: $\forall\varphi\in\operatorname{Hom}_{\mathcal C}(Y,Z)$, define $h_X(\varphi)\in\operatorname{Hom}_{\mathsf{Set}}(h_X(Y),h_X(Z))$, that is, $h_X(\varphi):\operatorname{Hom}_{\mathcal C}(X,Y)\to\operatorname{Hom}_{\mathcal C}(X,Z)$ is a map between sets, defined as $g\longmapsto\varphi\circ g$.

$$
\boxed{\ \mathcal C\text{: } X\xrightarrow{\ g\ }Y\xrightarrow{\ \varphi\ }Z\ }\qquad\text{i.e.}\quad h_X(\varphi)(g)=\varphi\circ g.
$$

$h_X(\varphi)$ acts on $g$; $h_X(\varphi)$ is a morphism: from the maps $X\to Y$ to the maps $X\to Z$.

**Comparing "cameras": natural transformations between functors.** Let $\mathcal C$ and $\mathcal D$ be categories (the real space and the "negative" space), and $F,G:\mathcal C\to\mathcal D$ functors from $\mathcal C$ to $\mathcal D$.

Compare: "negative" $\mathcal C\xrightarrow{F}\mathcal D$ $\xrightarrow[\text{weakening the developing process}]{\text{blurring}}$ "negative" $\mathcal C\xrightarrow{G}\mathcal D$.

> **【Def (natural transformation)】**
>
> A **natural transformation** from the functor $F$ to $G$, $h$, means the following data: $\forall\,\mathcal C$'s object $X$, a morphism in $\mathcal D$ is specified
> 
> $$h(X):F(X)\to G(X)\qquad\text{(from the functor $F$ applied to $X$ to the functor $G$ applied to $X$)},$$
>
> such that for any morphism in $\mathcal C$, $\varphi:X\to Y$, the following diagram (commutes):
> 
> $$\begin{array}{ccc} F(X) & \xrightarrow{\ h(X)\ } & G(X)\\ \big\downarrow{\scriptstyle F(\varphi)} & & \big\downarrow{\scriptstyle G(\varphi)}\\ F(Y) & \xrightarrow{\ h(Y)\ } & G(Y) \end{array} \qquad\Longrightarrow\qquad G(\varphi)\circ h(X)=h(Y)\circ F(\varphi)\quad\text{(from $F(X)$ to $G(Y)$)}.$$
>
> A natural transformation from $F$ to $G$ is often written $h:F\Rightarrow G$.
>

![Figure 19](/posts/basic-topology-note-1/fig_19.png)

It is very natural to draw such a diagram, and very natural to require $h$ to satisfy it; it is used to compare the results of the two "photographs" $F$ and $G$.

**Is category theory useful?**

> **【Yoneda lemma】**
>
> Let $\mathcal C$ be a category and $X,Y$ two objects of $\mathcal C$. Then $X,Y$ give two functors $h_X:\mathcal C\to\mathsf{Set}$, $h_Y:\mathcal C\to\mathsf{Set}$, and
> 
> $$T=\{\text{from }h_X\text{ to }h_Y\text{, all natural transformations}\}\ \cong\ \operatorname{Hom}_{\mathcal C}(Y,X).$$
>

The object $X\overset{\text{gives}}{\rightsquigarrow}$ the "camera" $h_X$, the object $Y\rightsquigarrow$ the "camera" $h_Y$; two functors $\xrightarrow{\text{compare}}$ natural transformations. $\cong$: these two sets have the same size, and there is a bijection between them!

Explanation. Let us construct this "natural" bijection: there is a **natural map** (a way of comparing cameras)

$$
\operatorname{Hom}_{\mathcal C}(Y,X)\longrightarrow T.
$$

Concretely: for each $\varphi\in\operatorname{Hom}_{\mathcal C}(Y,X)$, use $\varphi$ to construct, from the functor $h_X$ to $h_Y$, a **natural transformation $H$** (the process of "weakening" one functor into another).

![Figure 20](/posts/basic-topology-note-1/fig_20.png)

$H$ is defined as follows: $\forall\,\mathcal C$'s object $Z$, define the morphism of $\mathsf{Set}$, $H(Z)$. As a diagram:

$$
\begin{array}{ccc} h_X(Z) & \longrightarrow & h_Y(Z)\\ \| & & \|\\ \operatorname{Hom}_{\mathcal C}(X,Z) & & \operatorname{Hom}_{\mathcal C}(Y,Z)\\ \psi & \longmapsto & \psi\circ\varphi \end{array} \qquad\qquad Y\xrightarrow{\ \varphi\ }X\xrightarrow{\ \psi\ }Z
$$

That is, define $H(Z)(\psi)=\psi\circ\varphi$, and the definition is complete. One can verify that $H$ is indeed a natural transformation, which completes the construction of $H$. One can further verify that the map $\operatorname{Hom}_{\mathcal C}(Y,X)\to T$ above is a bijection, which proves the Yoneda lemma.

Using the Yoneda lemma, one can prove: if $h_X$ and $h_Y$ are the "same" functor $\Rightarrow$ $X$ and $Y$ are the "same" object in $\mathcal C$. ("Same" means there is a natural map $\exists\,H:h_X\to h_Y$, and also $\mathcal H:h_Y\to h_X$, the camera transformations.)

![Figure 21](/posts/basic-topology-note-1/fig_21.png)

*Labels: 从 = from, 到 = to, 的所有函子（ = all functors (of).*

Yoneda says: the totality of relations between $h_X$ and $h_Y$ (natural maps) $=$ the totality of morphisms in $\mathcal C$ from $Y$ to $X$, that is,

$$
T=\{\text{from }h_X\text{ to }h_Y\text{, all natural transformations}\}\cong\operatorname{Hom}_{\mathcal C}(Y,X).
$$

**"Corollary"**: the functor $h_X$ determines the object $X$ (Yoneda). To describe or determine an object $X$ (without dissecting or analyzing $X$), we only need to understand the information of the functor $h_X$ (the camera). That information (turning the object of study into): $\forall$ object $Z\longrightarrow h_X(Z)=\operatorname{Hom}_{\mathcal C}(X,Z)$. That is, we only need to figure out:

**which morphisms there are from $X$ to every other object (in $\mathcal C$).**  
$\Downarrow$  
An important shift of viewpoint

$$
\begin{array}{c|c} \text{Set-theoretic viewpoint} & \text{Category-theoretic viewpoint}\\ \hline \text{Describe the object }X & \text{Study }X\text{ and other objects }Z\\ \Downarrow & \text{: which morphisms there are}\\ \text{enumerate }X\text{: which elements it consists of} & \\ \Downarrow & \\ \text{dissect }X & \end{array}
$$

## 2020-10-06

## 1. Continuous Maps

- $f:X\to Y$ is continuous $\iff$ the preimages of open sets under $f$ are open;

- a composition of continuous maps is continuous, and $\mathrm{id}_X$ is continuous $\rightsquigarrow$ topological spaces and continuous maps form the category $\mathsf{Top}$.

From local (data) to global (homology theory will later provide better examples).

> **【Proposition (pasting lemma)】**
>
> If $\{A_i\}$ is a finite closed cover of $X$, then $f:X\to Y$ is continuous $\iff$ $\forall i$, the map $f$ restricted to $A_i$, $f|_{A_i}:A_i\to Y$, is continuous.

![Figure 22](/posts/basic-topology-note-1/fig_22.png)

Definition: $\{A_\alpha\}$ forms a **cover** of $X$ $\iff\bigcup_{\alpha\in I}A_\alpha=X$; further we have finite covers, open covers and closed covers.

\# Introduce the **inclusion map** $i_A:A\to X$ ($A\subseteq X$, with the subspace topology on $A$); then $f|_A=f\circ i_A$. In fact, the subspace topology is the **smallest topology** that makes $i$ continuous.

*Proof.* "$\Rightarrow$": $f$ is continuous, and the inclusion map is continuous (subspace), so $f\circ i$ is continuous.

"$\Leftarrow$": $f|_{A_i}:A_i\to Y$ is continuous, and we want to prove $f$ is continuous. That is, it suffices to prove that $\forall\,Y$'s closed set $B$, $f^{-1}(B)$ is closed in $X$.

Since $f|_{A_i}$ is continuous, $f|_{A_i}^{-1}(B)$ is closed in $A_i$. By the subspace topology, $f|_{A_i}^{-1}(B)=B_i\cap A_i$, where $B_i$ is closed in $X$. Also $f^{-1}(B)\cap A_i=f|_{A_i}^{-1}(B)=B_i\cap A_i$, so

$$
\bigcup_{i\in I}\big(f^{-1}(B)\cap A_i\big)=f^{-1}(B)\cap\Big(\bigcup_{i\in I}A_i\Big)=f^{-1}(B)=\bigcup_{i\in I}(B_i\cap A_i)\quad\text{(a union of finitely many closed sets)}\ =\ \text{closed set}.
$$

This completes the proof. $\square$

The lemma above is often used to construct continuous functions.

**Example 18**　 Construct a homeomorphism from a convex polygon to $D^2=\{(x,y)\mid x^2+y^2\le1\}$.

Sol.

![Figure 23](/posts/basic-topology-note-1/fig_23.png)

For any $\triangle ABC$ and $\triangle DEF$, there is a homeomorphism between them:

![Figure 24](/posts/basic-topology-note-1/fig_24.png)

## 2 Homeomorphism

> **【Def (isomorphism)】**
>
> Let $\mathcal C$ be a category. A morphism of $\mathcal C$, $f:X\to Y$, is called an **isomorphism** if $\exists$ a morphism $g:Y\to X$ satisfying $g\circ f=\mathrm{id}_X$ and $f\circ g=\mathrm{id}_Y$, and $g$ is called the inverse of $f$, written $g=f^{-1}$. Two objects of $\mathcal C$, $X$ and $Y$, are called isomorphic, written $X\cong Y$.

- In the category $\mathsf{Top}$ (topological spaces and continuous maps), an isomorphism is called a **homeomorphism**;

- in the category $\mathsf{Set}$ (sets and maps), an isomorphism is called a **bijection**;

- in the category $\mathsf{Vect}$, an isomorphism is called a **linear isomorphism**.

"Later" we study $\mathsf{Top}$ and produce from it a **homotopy category** $\mathcal H$.

**Example 19**　 ① An open interval $\cong\mathbb R^1\cong(-1,1)$.

## 3. Embeddings

Before: a geometric object $X\longrightarrow$ is regarded as a subset of $\mathbb R^n$, and we care about ① the shape of $X$ itself; ② how $X$ is placed in $\mathbb R^n$ $\rightsquigarrow$ how $X$ is **embedded** in $\mathbb R^n$.

**Example 20**　 $X=S^1=$ circle, placed in $\mathbb R^3$ in different ways:

![Figure 25](/posts/basic-topology-note-1/fig_25.png)

The ways $S^1$ sits in $\mathbb R^3$: **knot theory**.

> **【Def (embedding)】**
>
> $f:X\to Y$ is a continuous injection, with the subspace topology on $f(X)\subseteq Y$. Let $g:X\to g(X)$, $x\mapsto f(x)$. If $g$ is a homeomorphism, then $f$ is called an **embedding** ($f$ makes $X$ homeomorphic to $f(X)$), written $f:X\hookrightarrow Y$.

Interpretation: $g:X\to f(X)$ being a homeomorphism requires

1.  $g:X\to f(X)$ (subspace) is continuous: this follows from $f:X\to Y$ being continuous;

2.  $g^{-1}:f(X)\to X$ is continuous:

$$
\begin{aligned} &\iff g^{-1}\text{: preimages of open sets are open}\\ &\iff \forall\,X\text{'s open set }U,\ (g^{-1})^{-1}(U)=g(U)\text{ is, in }f(X)\text{, an open set}\\ &\iff f(X\text{'s open set})=f(X)\cap(Y\text{'s open set}). \end{aligned}
$$

## 4. More Topological Structures

**① Disjoint union topology.** Disjoint $X,Y$ combine into a larger topological space $X\cup Y$, written $X\sqcup Y$. Define the topology on it

$$
\mathcal T_{X\sqcup Y}=\{U\cup V\mid U\in\mathcal T_X,\ V\in\mathcal T_Y\},\qquad\text{which clearly satisfies the three axioms.}
$$

There are two natural embeddings $i_X:X\to X\sqcup Y$ and $i_Y:Y\to X\sqcup Y$.

**Proposition.** For any topological space $Z$, there is a (bijection)

$$
\operatorname{Hom}_{\mathsf{Top}}(X\sqcup Y,Z)\cong\operatorname{Hom}(X,Z)\times\operatorname{Hom}(Y,Z),
$$

that is, combine $X\to Z$ and $Y\to Z$.

![Figure 26](/posts/basic-topology-note-1/fig_26.png)

**② Product topology.** In the category $\mathsf{Set}$, why introduce the Cartesian product $X\times Y$ (multivariable maps)? In $\mathsf{Set}$, $Z\xrightarrow{f}X\times Y$ is determined by the components $Z\xrightarrow{f_X}X$ and $Z\xrightarrow{f_Y}Y$. The **projection maps**

$$
p_X:X\times Y\to X,\ (x,y)\mapsto x;\qquad p_Y:X\times Y\to Y,\ (x,y)\mapsto y;\qquad f_X=p_X\circ f,\quad f_Y=p_Y\circ f.
$$

![Figure 27](/posts/basic-topology-note-1/fig_27.png)

We want to do the same in the category $\mathsf{Top}$: we need to give $X\times Y$ a topology that makes $p_X$ and $p_Y$ continuous (because $f$, $f_X$, $f_Y$ are continuous), so that

$$
p_X^{-1}(U_X)=U_X\times Y,\qquad p_Y^{-1}(U_Y)=X\times U_Y\quad\text{are open}.
$$

Open sets can be intersected $\Rightarrow U_X\times U_Y$ is open $\Longrightarrow$ arbitrary unions are also allowed.

> **【Def (product topology)】**
>
> The **product topology** on $X\times Y$:
> 
> $$\mathcal T_{X\times Y}=\Big\{\bigcup_{\lambda\in\Lambda}U_{X_\lambda}\times U_{Y_\lambda}\ \Big|\ U_{X_\lambda}\in\mathcal T_X,\ U_{Y_\lambda}\in\mathcal T_Y\Big\}.$$
>

**Example 21**　 $\mathbb E^1\times\mathbb E^1\cong\mathbb E^2$.

**③ Quotient topology.** The "gluing" operation.

Recall: there are similar "quotient" spaces everywhere in mathematics.

![Figure 28](/posts/basic-topology-note-1/fig_28.png)

*Labels: 线代 = linear algebra, 商空间 = quotient space, 数论 = number theory.*

First, we want to stop distinguishing certain elements.

> **【Def (equivalence relation)】**
>
> An equivalence relation $\to$ a set of pairs $R\subset X\times X$:
>
> 1.  Reflexivity: $(x,x)\in R$;
>
> 2.  Symmetry: $(x,y)\in R\Rightarrow(y,x)\in R$;
>
> 3.  Transitivity: $(x,y)\in R$, $(y,z)\in R\Rightarrow(x,z)\in R$.

Going further, we want to stop distinguishing pairs of points.

For an equivalence relation on $X$, namely $R$, write $x\sim y\iff(x,y)\in R$. $\forall x\in X$, write

$$
[x]:=\{y\in X\mid y\sim x\},
$$

called the **equivalence class** of $x$. $[x]$ is a subset of $X$, and $[x]=[y]\iff x\sim y$.

The set of all equivalence classes $\Rightarrow$ the **quotient set** (a family of subsets of $X$), written $X/{\sim}$. For example

$$
\{x_1,x_2,x_3,x_4,x_5\}\longrightarrow\big\{\{x_1\},\{x_2,x_3\},\{x_4,x_5\}\big\}.
$$

There is a natural map $q:X\to X/{\sim}$, $x\mapsto[x]$ (the **quotient map**, a gluing map).

The natural topology on the quotient set $X/{\sim}$ (we require $q$ to be continuous): $q$ is continuous $\iff$ for every open set of $X/{\sim}$, $V$, the preimage $q^{-1}(V)$ is open. The partitions of $X$ are limited $\Rightarrow$ the partitions (topology) of $X/{\sim}$ cannot be too large. The largest topology $\rightarrow$ the quotient topology:

> **【Def (quotient topology)】**
> 
> $$\mathcal T_{X/\sim}=\{V\subset X/{\sim}\mid q^{-1}(V)\text{ is }X\text{'s open set}\}.$$
>

> **【Motivation】**
>
> In the category $\mathsf{Top}$ there are objects $(X,\mathcal T_X)$ and $(X/{\sim},\mathcal T_{X/\sim})$ -- how do we characterize the quotient space? Yoneda: examine the maps from $X/{\sim}$ to other topological spaces.

**Theorem.** When is $f:X/{\sim}\to Y$ continuous?

$$
f:X/{\sim}\to Y\ \text{is continuous}\iff f\circ q:X\to Y\ \text{is continuous}.
$$

*Proof.* "$\Rightarrow$": Let $f$ be continuous; $q$ is continuous (by the definition of $\mathcal T_{X/\sim}$), so $f\circ q$ is continuous.

"$\Leftarrow$": Given that $f\circ q$ is continuous, prove $f$ is continuous. $\forall\,Y$'s open set $V$, we want to prove $f^{-1}(V)\in\mathcal T_{X/\sim}$. Now

$$
f^{-1}(V)\in\mathcal T_{X/\sim}\iff q^{-1}\big(f^{-1}(V)\big)=(f\circ q)^{-1}(V)\in\mathcal T_X,
$$

and the latter holds because $f\circ q$ is continuous. $\square$

## 2020-10-13

## Quotient Topology

$X$ is a topological space, and we do some gluing. To describe the gluing: define an equivalence relation $\sim$, the quotient set $X/{\sim}=\{[x]\mid x\in X\}$, $[x]=[y]\iff x\sim y$.

The map $X\xrightarrow{\ q\ }X/{\sim}$, $x\mapsto[x]$: the gluing map, a special quotient map. The quotient topology is the **largest topology** that makes the gluing map continuous:

$$
\mathcal T_{X/\sim}=\{V\subset X/{\sim}\mid q^{-1}(V)\text{ is }X\text{'s open set}\},\qquad (X/{\sim},\mathcal T_{X/\sim})\text{ is the quotient space}.
$$

Studying spaces $\longrightarrow$ does the "glued" space inherit certain properties of the original space?

$f:X\to Y$ is a surjection, and $\tau_Y$ is the strong topology determined by $f$: $f$ is a quotient map $\iff$ ($U\subseteq Y$ is open $\iff f^{-1}(U)\subseteq X$ is open).

> **【Thm】**
>
> $f:X/{\sim}\to Y$ is continuous $\iff$ $f\circ q:X\to Y$ is continuous.

To construct a continuous map $X/{\sim}\to Y$, we only need to construct a continuous map $X\to Y$ that **sends "equivalent" points of $X$ to the same value**.

![Figure 29](/posts/basic-topology-note-1/fig_29.png)

At the level of sets: $f:X\to Y$ descends to $X/{\sim}$ $\iff\forall x\sim y$ we have $f(x)=f(y)$. Hence (an isomorphism of sets)

$$
\operatorname{Hom}_{\mathsf{Top}}(X/{\sim},Y)\cong\{\tilde f\in\operatorname{Hom}_{\mathsf{Top}}(X,Y)\mid\forall x\sim y\ \text{we have}\ \tilde f(x)=\tilde f(y)\},
$$

$$
\{f\in C(X/{\sim},Y)\}\cong\{\tilde f\in C(X,Y)\mid\forall x\sim y\ \text{we have}\ \tilde f(x)=\tilde f(y)\}.
$$

When the latter condition holds, we say $\tilde f$ is **compatible** with $\sim$.

**Example 22** ("making dumplings")　 $D^2=\{(x,y)\mid x^2+y^2\le1\}$, $\partial D^2=\{(x,y)\mid x^2+y^2=1\}$.

Gluing $\iff$ defining an equivalence relation: pinch $A$ into a point ($A\subset X$), that is, make $A$ a single equivalence class:

$$
x\overset{A}{\sim}y\iff x=y\ \text{or}\ x,y\in A, \qquad\text{then}\quad X/A=X/{\overset{A}{\sim}}.
$$

Prove $S^2\cong D^2/\partial D^2$. We only need to construct a map compatible with $\partial D^2$, $\tilde f:D^2\to S^2$.

![Figure 30](/posts/basic-topology-note-1/fig_30.png)

$$
\tilde f(r\cos\theta,r\sin\theta)=\Big(\sqrt{1-(2r-1)^2}\cos\theta,\ \sqrt{1-(2r-1)^2}\sin\theta,\ 2r-1\Big).
$$

It is easy to see that $\tilde f$ is continuous and compatible with $\partial D^2$. At the level of sets, $f:D^2/\partial D^2\to S^2$ is both injective and surjective ($f$ is a bijection).

Finally, to prove $f$ is a homeomorphism, we can use the theorem: **if $f:X\to Y$ is a continuous bijection, $X$ is compact and $Y$ is Hausdorff, then $f$ is a homeomorphism.**

## 2 Hausdorff Spaces

**Example 23**　 If $X$ is an infinite set with the cofinite topology $\mathcal T_f$, what continuous maps are there to the Euclidean $\mathbb R^1$? A: only constant maps.

![Figure 31](/posts/basic-topology-note-1/fig_31.png)

*Proof.* Otherwise, if there are two image points $a,b$, it is easy to draw two open balls separating $a,b$: $a\in U\mathrel{\underset{\text{open}}{\subset}}\mathbb R$, $b\in V\mathrel{\underset{\text{open}}{\subset}}\mathbb R$, $U\cap V=\varnothing$.

$$
\Rightarrow f^{-1}(U)\cap f^{-1}(V)=\varnothing,\qquad f^{-1}(U)\subset X-f^{-1}(V).
$$

$f^{-1}(U)$ is cofinite, hence infinite; so $X-f^{-1}(V)$ is infinite. But $\mathcal T_f$ requires $X-f^{-1}(\text{open set})$ to be finite, a contradiction. $\square$

Such a topology is "not interesting". We do not care about such topologies: **every open set is too large, and there are too few of them**.

So from now on we put restrictions on the topology and **first study spaces similar to $\mathbb R^n$**. The proof used the fact that in $\mathbb R^n$ any two points $a,b$ can be separated by **open sets** $\hookrightarrow$ separating the two points $a,b$:

- Geometric viewpoint: $\exists$ two disjoint open sets, each containing one of $a,b$;

- Algebraic viewpoint: $\exists$ a continuous map $f:X\to\mathbb R$ with $f(a)\neq f(b)$.

> **【Def (Hausdorff)】**
>
> If $\forall a\neq b\in X$, $\exists$ two disjoint open sets, each containing one of $a,b$, then $X$ is a **Hausdorff space**.

> **【Proposition】**
>
> $X$ is a Hausdorff space $\iff$ the diagonal $\Delta=\{(x,x)\mid x\in X\}$ is a closed subset of the product space $X\times X$.

*Proof.* "$\Leftarrow$": $\forall(x,y)\in X\times X-\Delta$, $x\neq y$.

$$
\begin{aligned} \Delta\text{ is }X\times X\text{'s closed subset}&\iff X\times X-\Delta\text{ is }X\times X\text{'s open set}\\ &\iff\forall x\neq y\in X,\ \exists\,\text{open set }U=\bigcup_\lambda U_\lambda\times V_\lambda\subset X\times X-\Delta,\ (x,y)\in U. \end{aligned}
$$

Then $(x,y)\in$ some $U_\lambda\times V_\lambda\subset X\times X-\Delta$, $x\in U_\lambda$, $y\in V_\lambda$, and $U_\lambda\cap V_\lambda=\varnothing$ (because if $x\in U_\lambda\cap V_\lambda$, then $(x,x)\in U_\lambda\times V_\lambda$ and $(x,x)\in\Delta$).

![Figure 32](/posts/basic-topology-note-1/fig_32.png)

$\square$

**Example 24**　 If $Y$ is a Hausdorff space and $f,g\in C(X,Y)$. We care about the set where $f,g$ coincide: $\{x\mid f(x)=g(x)\}$ is a **closed set** of $X$.

*Proof.* Consider $X\xrightarrow{f\times g}Y\times Y$, $x\mapsto(f(x),g(x))$. Examine the component maps: $f,g$ are continuous componentwise $\iff f\times g$ is continuous. Since $Y$ is Hausdorff, $\Delta$ is closed, so $\{x\mid f(x)=g(x)\}=(f\times g)^{-1}(\Delta)$ is closed. $\square$

Q: Which spaces are Hausdorff? A: all metric spaces are Hausdorff ($T_2$ & $T_4$). $T_4$: any two closed subsets can be separated.

Proof: $\forall X$'s two disjoint closed subsets $A,B$, there exist disjoint open sets $U,V$ separating $A,B$.

Review: for a metric space $(X,d)$, $\forall a\in X$, $d(a,\cdot)$ is a continuous function; $\forall$ closed set $A$, $d_A(x)=\inf\{d(a,x)\mid a\in A\}$ is continuous. Take preimages of open/closed sets in $\mathbb R$ under $d(a,\cdot)$ and $d_A$ to do the construction.

*Proof.* Clearly, a single-point set is closed: $\big(d(a,\cdot)\big)^{-1}(\{0\})=\{a\}$ is closed. Let us construct open sets separating $A,B$:

$$
U=\{x\mid d_A(x)< d_B(x)\}=(d_A-d_B)^{-1}\big((-\infty,0)\big)=\text{open set}\quad(d_A-d_B\text{ is continuous, }(-\infty,0)\text{ is open}),
$$

$$
V=\{x\mid d_A(x)>d_B(x)\}\ \text{open set}.
$$

It is easy to see that $U,V$ separate $A,B$. $\square$

(Defining the above properties)

> **【Def ($T_4$)】**
>
> $\forall$ closed sets $A,B$ s.t. $A\cap B=\varnothing$, there exist open sets $U,V$ such that $A\subseteq U$, $B\subseteq V$, and $U\cap V=\varnothing$.

![Figure 33](/posts/basic-topology-note-1/fig_33.png)

> **【Def ($T_2$, Hausdorff)】**
>
> $\forall x\neq y\in X$, there exist open sets $U,V$ s.t. $x\in U$, $y\in V$, and $U\cap V=\varnothing$.

> **【Urysohn's lemma】**
>
> $X$ is a $T_4$ space (more geometric) $\iff$ $\forall$ disjoint closed sets $A,B$, the two closed sets $A,B$ can be separated (algebraically): $\exists$ a continuous map $f:X\to[0,1]$ s.t. $f|_A=0$, $f|_B=1$.

![Figure 34](/posts/basic-topology-note-1/fig_34.png)

*Labels: 等高线 = contour lines.*

## 3 Compactness

A generalization of something in $\mathbb R^n$: a kind of finiteness.

> **【Def (compact)】**
>
> If any **open cover** of a topological space $X$ admits (denoted $\exists$) a **finite subcover** $\iff$ $X$ is **compact**:
> 
> $$\forall\,X\subseteq\bigcup_{U\in\mathcal U}U,\quad\exists\,\mathcal V\subseteq\mathcal U=\{U_\alpha\mid\alpha\in\text{index set }I\}\ \text{s.t.}\ \bigcup_{i=1}^nU_{\alpha_i}\supseteq X.$$
>

It can also be stated in the language of **closed sets**: $X$ is compact $\iff$ $\forall\,X$'s family of closed sets $\{B_\alpha\mid\alpha\in I\}$, if $\bigcap_{\alpha\in I}B_\alpha=\varnothing$, then $\exists$ finitely many $B_{\alpha_i}$ with $\bigcap_{i=1}^nB_{\alpha_i}=\varnothing$.

(The definition of compactness was settled in the 1930s.)

$$
\begin{array}{l|l} \text{In the category of sets }\mathsf{Set}\text{: } & \mathsf{Top}\\ \hline X\text{ is a finite set} & X\text{ is compact}\\ \iff X\text{'s every cover has a finite subcover} & \iff X\text{'s every open cover has a finite subcover} \end{array}
$$

"Compact" is a kind of "finiteness". In more general categories: $X\in\operatorname{Obj}$ is compact (with a corresponding definition).

**Discussion.**

① $\mathbb E^n$ is not compact. Construction: $\mathcal U=\{B_n(0)\mid n\in\mathbb Z_{\ge0}\}$; any finite subcover $\bigcup_{i=1}^nB_{\alpha_i}(0)=B_{\max\{\alpha_i\}}(0)\subset\mathbb R^n$.

② Compactness of ($X$ an infinite set, $\mathcal T_c$ the cocountable topology): take countably many distinct elements $x_1,x_2,\dots,x_i,\dots$, $i\in\mathbb N$. Define $\{x_k,x_{k+1},\dots\}$ to be the closed set $B_k$ (its complement is cocountable $\Rightarrow$ the complement is open). Then $\bigcap_{i=1}^nB_{\alpha_i}=B_{\max\{\alpha_i\}}\neq\varnothing$: every finite intersection is nonempty.

Q: Subspaces are more common. What about compactness of subspaces?

> **【Def (compact subset)】**
>
> $A$ is a **compact subset** of $X$ $\iff$ $(A,\mathcal T_A\ \text{subspace topology})$ is compact $\iff$ $\forall\,A$'s open cover in $X$ (by open sets of $X$), $\exists\,A$'s finite subcover.

The second $\iff$: "$\Rightarrow$" is trivial, "$\Leftarrow$" can be proved -- because an open set in $A$ is the intersection of $A$ with an open set of $X$. Def (an open cover of $A$ in $X$): use open sets of $X$ to cover $A$.

> **【Proposition】**
>
> If $X$ is compact, then every closed subset of $X$ is compact.

![Figure 35](/posts/basic-topology-note-1/fig_35.png)

*Proof.* $\forall\,X$'s open sets forming an open cover of $A$, call it $\mathcal U$, $\mathcal U\cup\{A^c\}$ ($A^c$ is open) is an open cover of $X$. $X$ is compact $\Rightarrow\mathcal U\cup\{A^c\}$ has a finite subcover of $X$, $\mathcal V\subseteq\mathcal U\cup\{A^c\}$. Then $\mathcal V-\{A^c\}$ is a finite subcover of $X-A^c=A$, with $\mathcal V-\{A^c\}\subseteq\mathcal U$. Hence $A$ is a compact subset of $X$ $\iff A$ is compact as a subspace. $\square$

> **【Proposition】**
>
> Compact subsets of a Hausdorff space are all closed.

*Proof.* If $A$ is a compact subset of a Hausdorff space $X$, prove that every point of $A^c$ is an interior point of $A^c$, that is, $\forall y\in A^c$, $\exists$ an open set $V$ s.t. $y\in V\subseteq A^c$ (we need to separate $A$ from $y$).

![Figure 36](/posts/basic-topology-note-1/fig_36.png)

*Labels: 的有限子覆盖 = finite subcover of.*

By the Hausdorff property (two points can be separated): $\forall a\in A$, $\exists\,U_y^a$, $V_y^a$ separating $a,y$. Then $\bigcup_{a\in A}U_y^a\supseteq A$, which gives an open cover of $A$. Since $A$ is compact, $\exists\{U_y^{a_i}\}_{i=1}^n$ a finite subcover of $A$. Then

$$
\bigcap_{i=1}^nV_y^{a_i}\ \overset{\text{def}}{=\!=}\ V_y\quad\text{(only finite intersections of open sets are open)}.
$$

$V_y\cap U_y^{a_i}=\varnothing$, so $V_y\cap\big(\bigcup_{i=1}^nU_y^{a_i}\big)=\varnothing$, that is, $\exists\,V_y$ s.t. $y\in V_y$, $V_y\cap A=\varnothing$: it separates $y$ from $A$. $\square$

> **【Thm】**
>
> The **image** of a compact space under a continuous map is compact: if $f:X\to Y$ is continuous and $X$ is compact $\Rightarrow f(X)$ is compact (as a subspace of $Y$).

*Proof.* It suffices to prove that $f(X)$ has a finite subcover for any open cover in $Y$, $\mathcal V=\{V_\alpha\}$. Since $f$ is continuous, $f^{-1}(V_\alpha)\mathrel{\underset{\text{open}}{\subset}}X$, and $\{f^{-1}(V_\alpha)\}$ is an open cover of $X$; $\exists\{f^{-1}(V_{\alpha_i})\}_{i=1}^n$ a finite open cover of $X$. Then

$$
f(X)\subseteq\bigcup_{i=1}^nf\big(f^{-1}(V_{\alpha_i})\big)\subseteq\bigcup_{i=1}^nV_{\alpha_i},
$$

and $f(X)$ has a finite open cover. $\square$

> **【$\bigstar$ Thm】**
>
> Let $X$ be compact, $Y$ Hausdorff, and $f:X\to Y$ continuous. Then if $f$ is a bijection $\Rightarrow f$ is a homeomorphism.

*Proof.*

$$
B\ \text{closed}\ \overset{\ X\text{ compact}\ }{\Longrightarrow}\ B\ \text{compact}\ \xRightarrow[\text{image of compact is compact}]{\ f\text{ continuous}\ }\ f(B)\ \text{compact}\ \xRightarrow[T_2\text{ spaces: compact sets are closed}]{\ Y\text{ Hausdorff}\ }\ f(B)\ \text{closed},
$$

that is, $f^{-1}$ is continuous. $\square$

**Example 25**　 ① $X$ compact $\Rightarrow$ $X/{\sim}$ is compact (a quotient of a compact space is compact): because $q:X\to X/{\sim}$ is continuous and $X$ is compact, $q(X)$ is compact. So $D^2/\partial D^2$ is compact.

② A subset of a Hausdorff space is also Hausdorff: because $\exists\,U,V$ separating $a_1,a_2\in A$ $\Rightarrow U\cap A$ and $V\cap A$ are open sets of $A$ (subspace) separating $a_1,a_2$ $\Rightarrow$ the subspace is Hausdorff. So $S^2$ is Hausdorff; using the $\bigstar$ Thm we get $D^2/\partial D^2\cong S^2$.

## 2020-10-20

## 1 Compactness

$X$ is compact $\iff$ every open cover of $X$ has a finite subcover. It provides a bridge from local constructions to global ones.

Constructing an object on $X$, $f$: on each local piece $U_\alpha$ we have already constructed $f_\alpha$; how do we glue the family $\{f_\alpha\}$ together? If $X$ is compact $\Rightarrow\{U_\alpha\}$ has a finite subcover, $X=\bigcup_{i=1}^nU_{\alpha_i}$, and we only need to glue finitely many $\{f_{\alpha_i}\}_{1\le i\le n}$ (an advantage of compact spaces; non-compact spaces are more complicated). **The viewpoint of "covers" has far-reaching influence.**

> **【Thm】**
>
> If $X,Y$ are compact, then $X\times Y$ is also compact.

![Figure 37](/posts/basic-topology-note-1/fig_37.png)

*Labels: 若 = if, 为 = is, 的一个开覆盖 = an open cover of, 乘积空间内开集定义） = (definition of open sets in the product space).*

*Proof.* Take out these $U_{\alpha_i}\times V_{\alpha_i}$ to form a larger open cover $\{U_{\alpha_i}\times V_{\alpha_i}\}_{\alpha\in\Lambda,\,i\in I}=\mathcal U'$. If we prove that $\mathcal U'$ has a finite subcover, then $\mathcal U$ must have a finite subcover.

![Figure 38](/posts/basic-topology-note-1/fig_38.png)

$\forall x\in X$, $\forall y\in Y$, $\exists\,\mathcal U'$'s member, which we may denote $U_y\times V_y\ni(x,y)$. Then $\{V_y\}_{y\in Y}$ forms an open cover of $Y$. Since $Y$ is compact, $\exists$ a finite subcover $\{V_{y_i}\}_{i=1}^n$. Let $U_x=\bigcap_{i=1}^nU_{y_i}$, then

$$
U_x\times Y\subseteq\bigcup_{i=1}^nU_{y_i}\times V_{y_i}.
$$

$U_x$ is open in $X$, and $\{U_x\}_{x\in X}$ forms an open cover of $X$, which has a finite subcover $\{U_{x_k}\}_{k=1}^m$. Then

$$
\bigcup_{k=1}^mU_{x_k}\times Y\supseteq X\times Y,\qquad\text{that is}\quad X\times Y\subseteq\bigcup_{k=1}^m\bigcup_{i=1}^{n_k}U_{y_i^{(k)}}\times V_{y_i^{(k)}},
$$

which has a finite subcover. $\square$

From this we can completely characterize the compact subsets of $\mathbb E^n$:

> **【Thm (Heine-Borel)】**
>
> $K\subset\mathbb R^n$ is compact $\iff$ $K$ is a bounded closed subset of $\mathbb R^n$.

*Proof.* "$\Rightarrow$": $K$ compact $\xrightarrow{\text{compact sets in Hausdorff spaces are closed}}$ $K$ is closed. Consider an open cover of $K$ in $\mathbb R^n$, namely the open cover $\{B_n(0)\mid n\in\mathbb N^*\}$. $K$ compact $\to$ there is a finite subcover $\{B_{n_i}(0)\}_{i=1}^t$, so $K\subseteq B_{\max\{n_i\}}(0)$, and it is bounded.

"$\Leftarrow$": Let $K$ be a bounded closed set of $\mathbb R^n$; we want to prove $K$ is compact. $\exists\,I=[a_1,b_1]\times\dots\times[a_n,b_n]\supset K$. Review: in calculus $[a,b]$ is compact; products of compact spaces are compact $\Rightarrow I$ is compact; closed subsets of compact spaces are compact. Q.E.D. $\square$

**Example 26**　 $S^n=\{(x_1,\dots,x_{n+1})\mid\sum x_i^2=1\}$: $S^n$ is bounded; $S^n=f^{-1}(\{1\})$, $f(\vec x)=d(\vec x,\vec 0)$ $\Rightarrow S^n$ is closed. So $S^n$ is compact.

**Example 27**　 The orthogonal group $O(n)=\{A\in M_{n\times n}(\mathbb R)\mid AA^{\mathsf T}=I\}$. $O(n)$ can be embedded in $\mathbb R^{n\times n}$: $O(n)\subset M_{n\times n}(\mathbb R)\cong\mathbb E^{(n^2)}$, getting its topology from Euclidean space.

1.  $A=(a_{ij})_{1\le i,j\le n}$, $A$ is orthogonal, the row vectors have length 1, that is, $\sum_{j=1}^na_{ij}^2=1$ ($a_{ij}$ corresponds to the projections in $\mathbb E^{n\times n}$).

    Then $\sum_i\sum_ja_{ij}^2=n$: a sphere in $\mathbb E^{n\times n}$, so $O(n)$ is bounded.

2.  $f:M_{n\times n}\to M_{n\times n}$, $f(A)=AA^{\mathsf T}$, $f$ is continuous. $O(n)=f^{-1}(\{I_n\})$ ($\{I_n\}$ is a single-point set), so $O(n)$ is compact.

One can further prove that the unitary group $U(n)$ is also compact.

> **【Corollary (extreme value theorem)】**
>
> A continuous function on a (nonempty) compact space must attain its extreme values.

*Proof.* Let $K$ be compact, $f\in C(K,\mathbb E)$ $\xRightarrow[\text{image is compact}]{\text{compact space}}$ $f(K)$ is a compact set of $\mathbb E$ $\overset{\text{Heine--Borel}}{\Longrightarrow}$ $f(K)$ is a bounded closed set of $\mathbb E$ $\Rightarrow M=\sup f(K)$ exists.

Now prove $M\in f(K)$, by contradiction: if $M\notin f(K)$, since $f(K)$ is closed, $\exists\,B_\delta(M)\subset f(K)^c$, which contradicts $M=\sup f(K)$. $\square$

In all kinds of optimization problems, the extreme value theorem is generally used to prove that an extremum exists.

## 2. Connectedness

Recall: **the most direct topological invariant: the number of connected components**. Let us try to define connectedness:

- ① not separated into several pieces: **connected**;

- ② any two points have a "path" between them: **path-connected**.

> **【Definition ① (connected)】**
>
> $X$ cannot be decomposed into the union of two nonempty disjoint **open sets**.

$$
\begin{aligned} X\ \text{is disconnected}&\iff X\text{ is partitioned into the disjoint union of }U,V\text{, with }U,V\text{ nonempty, and }U,V\text{ forbidden to contain each other's limit points}\\ &\iff X\text{ is partitioned into the disjoint union of }U,V\text{, with }U,V\text{ containing their own limit points}\\ &\iff X=U\cup V,\ U\cap V=\varnothing,\ \text{and }U,V\text{ closed}\\ &\iff X=U\cup V,\ U\cap V=\varnothing,\ \text{and }U,V\text{ open}\qquad\text{(closed complements open)}. \end{aligned}
$$

> **【Thm (mutually equivalent statements)】**
> 
> $$\begin{aligned} X\ \text{is connected}&\iff X\text{ cannot be decomposed into the union of two nonempty disjoint open subsets}\\ &\iff X\text{ cannot be decomposed into the union of two nonempty disjoint closed subsets}\\ &\iff X\text{ has no nonempty proper subset that is both open and closed}\\ &\iff X\text{'s subsets that are both open and closed are only }X\text{ and }\varnothing. \end{aligned}$$
>

Homeomorphic objects have the same connectedness, because **open and closed sets correspond** (and so do compactness and the Hausdorff property): a continuous map does not tear or glue. We can use connectedness to show that spaces are not homeomorphic.

> **【Thm】**
>
> The image of a connected space under a continuous map is connected.

*Proof.* By contradiction. Suppose $f(X)$ is disconnected in the subspace topology; then $\exists\,f(X)=W_1\cup W_2$, $W_1\cap W_2=\varnothing$, with $W_{1,2}\neq\varnothing$ and open. Then $f^{-1}(W_1)\cup f^{-1}(W_2)=X$ is a partition, a contradiction. $\square$

**Corollary.** A quotient space of a connected space is connected: $q:X\to X/{\sim}$ is continuous and surjective, so $X/{\sim}$ is connected.

**Corollary 2.** Homeomorphic spaces have the same connectedness.

**Discussion of connected subsets of $\mathbb E^1$.**

> **【Thm】**
>
> A connected subset (of $\mathbb E^1$) must be an interval $(a,b)$, $(a,b]$, $[a,b)$ or $[a,b]$, $a,b\in\mathbb R\cup\{-\infty,+\infty\}$.

*Proof.* Let $A$ be connected, $a=\inf A$ (or $-\infty$), $b=\sup A$ (or $+\infty$).

① Prove that $\forall c\in(a,b)$, we must have $c\in A$ (so $A$ must be an interval). If $c\notin A$, then $A\cap(-\infty,c)$ and $A\cap(c,+\infty)$ form a partition of $A$. Since $c>\inf A$, $\exists\,x\in(\inf A,c)$, so the partition is nonempty and open, hence $A$ is disconnected, a contradiction. Thus $(a,b)\subset A$. By the definitions of $\inf$ and $\sup$, $A\subset[a,b]$, so it must be an interval (only the endpoints need to be discussed).

② Now prove that $(a,b)$, $(a,b]$, $[a,b)$, $[a,b]$ are all connected.

(2.1) $(a,b)\cong\mathbb E$, so we prove that $\mathbb E$ is connected. If $\mathbb E$ were disconnected, then $\exists\,\mathbb R$'s nonempty proper subset $X$ that is both open and closed, and $\exists\,x_0\notin X$, $x_0\in\mathbb R$. Without loss of generality, let $0\notin X$ and $X\cap\mathbb R_+\neq\varnothing$.

![Figure 39](/posts/basic-topology-note-1/fig_39.png)

Let $a=\inf\{x\in X,\ x>0\}$. Since $X$ is closed, $a\in X\cap\mathbb R_+$ (if $a\in X^c$, then $\exists\,B_r(a)\subset X^c$, and $(a,a+r)$ would also contain an infimum). Hence $a\neq0$, so $a>0$. Also, since $X$ is open, $a$ is an interior point of $X$, $\exists\,B_\delta(a)\subset X\cap\mathbb R_+$, so $\exists$ elements smaller than $a$ in $X\cap\mathbb R_+$, a contradiction. So $\mathbb E$ is connected, and $(a,b)\cong\mathbb E$ is connected.

(2.2) $(a,b]=\operatorname{Im}f$, $f:(a,+\infty)\to\mathbb R$ ($(a,+\infty)$ has been proved connected).

(2.3) $[a,b)\cong(a,b]$.

(2.4) $[a,b]=\operatorname{Im}f$, $f:\mathbb R\to\mathbb R$.

![Figure 40](/posts/basic-topology-note-1/fig_40.png)

$\square$

> **【Proposition (criterion for connectedness)】**
>
> If $X$ has a connected cover $\{U_\alpha\}$, that is, $\bigcup U_\alpha=X$ with each $U_\alpha$ connected; and if there is a connected subset $A$ s.t. $\forall U_\alpha$, $A\cap U_\alpha\neq\varnothing$ (the "trunk"), then $X$ is connected.

![Figure 41](/posts/basic-topology-note-1/fig_41.png)

*Proof.* By contradiction. If $X$ is disconnected, then $X=U\cup V$ with $U\cap V=\varnothing$, and $U,V$ nonempty open sets. $A=(A\cap U)\cup(A\cap V)$, and both are open in $A$. Since $A$ is connected $\Rightarrow A\cap U=\varnothing$ or $A\cap V=\varnothing$ $\Rightarrow$ either $A\subset V$ or $A\subset U$. Similarly, each $U_\alpha\subset U$ or $U_\alpha\subset V$. Also, since $U_\alpha\cap A\neq\varnothing$, we may let $U_\alpha\subset U$ and $A\subset U$, so $U=X$, $V=\varnothing$, a contradiction! $\square$

Summarized as a handy lemma:

> **【Lemma】**
>
> Given a partition of $X$, $X=U\cup V$, $U\cap V=\varnothing$ with $U,V$ open, a connected subset of $X$ must be contained in one of $U$, $V$.

**Def.** A subset of $X$, $Y$, is called dense if $\overline Y=X$. As we proved $\overline{\mathbb Q}=\mathbb R$, $\mathbb Q$ is a dense subset of $\mathbb R$.

> **【Proposition】**
>
> If $X$ contains a connected dense subset, that is, there is a connected subset $A$ s.t. $\overline A=X$, then $X$ is connected.

*Proof.* $\overline A=X$, $A$ is connected. Suppose $X$ is disconnected; then $\exists\,X=U\cup V$, $U\cap V=\varnothing$ & $U,V$ open and nonempty. By the lemma, either $A\subset U$ or $A\subset V$; let $A\subset U$. $V$ is open, so $U$ is closed, so $A\subset U\Rightarrow\overline A\subset\overline U=U$, so $X\subseteq U$, a contradiction. $\square$

**Corollary.** $X,Y$ connected $\Longrightarrow X\times Y$ connected.

![Figure 42](/posts/basic-topology-note-1/fig_42.png)

The connected cover $\mathcal U=\{X\times\{y\}\}_{y\in Y}$, with $\{x\}\times Y$ as the "trunk". Since $\{x\}\times Y\cong Y$ is connected and $X\times\{y\}\cong X$ is connected, this is proved.

**Example 28** (connected but not path-connected)

$$
A=\{(x,\sin\tfrac1x)\mid 0< x\le1\},\qquad B=\{(0,y)\mid-1\le y\le1\},
$$

$A$ is the **topologist's sine curve**. $X=A\cup B=\overline A$. $A$ is connected, and $A$ is a dense subset of $X$ $\Rightarrow X$ is connected.

## 2020-10-27

## 1. Connectedness

$$
X\ \text{is connected}\iff X\text{ cannot be decomposed into a union of disjoint nonempty open sets}\iff X\text{'s subsets that are both open and closed are only }\varnothing\text{ and }X.
$$

(A use of connectedness) We want to prove that for $\forall x\in X$, $P(x)$ holds (a parameter $x$; $P:x\in X\longmapsto$ the statement $P(x)$). A feasible method:

$$
A=\{x\in X\mid P(x)\text{ holds}\}\qquad\text{(the space of parameters where it holds)},
$$

prove that $A$ is both open in $X$ ① and closed in $X$ ②.

![Figure 43](/posts/basic-topology-note-1/fig_43.png)

*Labels: 参数 = parameter, 空间 = space.*

1.  $\iff$ if at $x$, $P(x)$ holds, then $\exists$ an open neighborhood $U\ni x$ s.t. for $\forall y\in U$, $P(y)$ holds;

2.  $\iff$ if at $x$, $P(x)$ does not hold, then $\exists$ an open neighborhood $V\ni x$ s.t. for $\forall z\in V$, $P(z)$ does not hold.

In this way, if $X$ is connected and $P$ holds at one point $x_0\in X$ $\Rightarrow$ $A$ is a nonempty subset of the connected space that is both open and closed.

> **【Proposition (intermediate value theorem)】**
>
> A continuous function on a connected space takes all intermediate values.

*Proof.* If $X$ is connected, $f\in C(X,\mathbb R)$ $\Rightarrow$ the image $f(X)\subset\mathbb R$ is connected $\Rightarrow f(X)$ is one of the four kinds of intervals $\Rightarrow f(X)$ takes all intermediate values of itself. Q.E.D. $\square$

**Example 29**　 ① $\mathbb R^n$ is connected, because $\mathbb R^n=\mathbb R\times\mathbb R\times\dots\times\mathbb R$, and by the theorem: $X,Y$ connected $\Rightarrow X\times Y$ connected.

② $S^n$ is connected.

![Figure 44](/posts/basic-topology-note-1/fig_44.png)

$\mathcal U=\{S^n-\{N\}\cong\mathbb R^n\ \text{(connected)},\ \text{segment }L\text{ through }N\}$, $A=L\setminus\{N\}\cong[0,1)$ is connected. $A$ intersects every member of $\mathcal U$. By the connected cover theorem $\Rightarrow S^n$ is connected.

For the purpose of constructing topological invariants, we construct

$$
\pi_0'(X)=\{X\text{'s connected components}\},\qquad \pi_0(X)=\{X\text{'s path components}\},
$$

that is, the sets of **connected components** and **path components**.

**Method 1**: connected components: **maximal** connected subsets (one needs to show that enlarging stops at some point). Zorn's lemma is needed to prove the existence of maximal connected subsets.

**Method 2**: use an equivalence relation. Define $\sim$ by: $x\sim y\iff\exists$ a connected set $A$ s.t. $x,y\in A$. (Then $X/{\sim}$ becomes the set of distinct connected sets.)

First prove it is an equivalence relation: ① $x\sim x$; ② $x\sim y\iff y\sim x$; ③ (transitivity?) $x\sim y$, $y\sim z\Rightarrow x\sim z$:

$$
x\sim y\iff\exists\ \text{connected }A\supset\{x,y\},\qquad y\sim z\iff\exists\ \text{connected }B\supset\{y,z\}.
$$

![Figure 45](/posts/basic-topology-note-1/fig_45.png)

The members of $\mathcal U=\{A,B\}$ intersect $\{y\}$ $\Downarrow$ $A\cup B$ is connected $\Rightarrow x\sim z$.

> **【Def (connected component)】**
>
> The equivalence classes under this relation are called the **connected components** of $X$, of the form $[x]=\{y\mid y\sim x\}$; $\pi_0'(X)=X/{\sim}$, the set of connected components of $X$.

> **【Proposition】**
>
> Every connected component $A$ is a **maximal connected subset**, that is, $A$ is connected, and there is no connected set $B\supsetneq A$.

*Proof.* ① Prove that $A$ (of the form $[x]$) is connected: $\forall y\in[x]$ ($y\sim x$), by definition $\exists$ a connected set $A_y\supset\{x,y\}$, and clearly $A_y\subset[x]$ $\Rightarrow\{A_y\}_{y\in[x]}$ is a connected cover whose members all intersect the connected set $\{x\}$ $\Rightarrow A=\bigcup_yA_y$ is connected.

② Prove that $A$ is maximal, by contradiction: suppose $A\subsetneq$ a connected $B$; $\forall y\in B\setminus A\Rightarrow x,y\in$ the connected $B\Rightarrow x\sim y$, so $y\in[x]=A$, a contradiction. $\square$

**Example 30**　 $\mathbb Q$ gets its subspace topology from ($\mathbb R$, Euclidean topology). Question: what are the connected components of $\mathbb Q$? They must be single-point sets.

> $\mathbb Q$'s connected component $A$ $\Rightarrow$ $A$ is a connected subset of $\mathbb R$ $\Rightarrow$ $A$ is one of the four kinds of intervals;
>
> $A\subseteq\mathbb Q\Rightarrow A=$ a single-point set. Note that a single-point set $A$ is not an open set of $\mathbb Q$.

**Remark**: connected components are in general not open.

> **【Proposition】**
>
> Connected components are closed sets.

*Proof.* Let $A$ be a connected component and consider the closure of $A$. Then $\overline A$ has a connected dense subset $A$ $\Rightarrow\overline A$ is connected. By the previous proposition, $A$ is a maximal connected subset $\Rightarrow A=\overline A$, so $A$ is closed. $\square$

![Figure 46](/posts/basic-topology-note-1/fig_46.png)

When there are finitely many connected components, each connected component is both open and closed.

## 2 Path-Connectedness

$$
\begin{array}{ll} \text{Connectedness} & \text{-- defined via "disconnected"}\qquad\text{cover viewpoint: sheaf theory (1940)}\\ \text{Path-connectedness} & \text{-- "can be joined together"}\qquad\text{path viewpoint: homotopy theory, algebraic structure (1960s)} \end{array}
$$

> **【Definition (path)】**
>
> A map from the interval $[0,1]$ to a topological space $X$, a continuous map $p:[0,1]\to X$, is called a **path**; $p(0)$ is the starting point and $p(1)$ is the end point. If $p(0)=p(1)$, it is called a **loop**.

> **【Definition (path-connected)】**
>
> If any two points in $X$ can be joined by a path in $X$, that is, $\forall x,y\in X$, $\exists$ a path $p:[0,1]\to X$ s.t. $p(0)=x$, $p(1)=y$, then $X$ is called path-connected.

> **【Proposition】**
>
> The image of a path-connected space under a continuous map is path-connected.

Proof: paths can be "pushed" into the image space: $\exists$ the path $f\circ p$.

![Figure 47](/posts/basic-topology-note-1/fig_47.png)

Summary: $\mathcal P(X)=\{X\text{: the paths in it}\}$, an invariant. Hence $\forall$ continuous map $f:X\to Y$ gives

$$
f_*:\mathcal P(X)\to\mathcal P(Y),\qquad p\longmapsto f\circ p=f_*(p).
$$

> **【Proposition】**
>
> A path-connected space is connected.

*Proof.* Let $X$ be path-connected; we want to prove $X$ is connected. By contradiction, suppose $X$ decomposes as $=U\cup V$. $\forall x\in U$, $y\in V$, since $X$ is path-connected, $\exists\,p:[0,1]\to X$ s.t. $p(0)=x$, $p(1)=y$. Then $p^{-1}(U)$ and $p^{-1}(V)$ are nonempty open sets, and $p^{-1}(U)\cup p^{-1}(V)$ is a decomposition of $[0,1]$, contradicting the connectedness of $[0,1]$!

![Figure 48](/posts/basic-topology-note-1/fig_48.png)

$\square$

**Path-connectedness is stronger than connectedness** (the topologist's sine curve):

$$
X=A\cup B,\qquad A=\{(0,y)\mid-1\le y\le1\},\qquad B=\{(x,\sin\tfrac1x)\mid0< x\le1\}.
$$

Last time, $X=\overline B$, $B\cong(0,1]$, and $B$ is connected. But $X$ is not path-connected.

*Proof.* By contradiction. Suppose $\exists\,x_0\in A$, $x_1\in B$ and a path $p:[0,1]\to X$ between them, $p(0)\in A$, $p(1)\in B$.

![Figure 49](/posts/basic-topology-note-1/fig_49.png)

Note that $B$ is open in $X$ and $A$ is closed in $X$, so $p^{-1}(A)$ is closed in $[0,1]$ and $p^{-1}(B)$ is open in $[0,1]$. Recall: a bounded closed set in $\mathbb R$ has a $\max$ and a $\min$. So let $t_0=\max p^{-1}(A)$; then $p^{-1}(B)$ all lies to the right of $t_0$:

$$
\forall t>t_0,\quad p(t)=\Big(x(t),\ \sin\frac1{x(t)}\Big),\qquad\text{and }p(t_0)\in A,\ x(t_0)=0.
$$

As $t\to t_0^+$, $\lim_{t\to t_0^+}p(t)$ has no limit (homework): take two sequences

$$
\frac1{x(t)}=\Big(2k+\frac12\Big)\pi\ \to\ 1,\qquad \frac1{x(t)}=\Big(2k-\frac12\Big)\pi\ \to\ -1.
$$

$\square$

> **【Proposition】**
>
> $X,Y$ path-connected $\longrightarrow$ $X\times Y$ path-connected: $\mathcal P(X)\times\mathcal P(Y)\to\mathcal P(X\times Y)$, $(\alpha,\beta)\mapsto\alpha\times\beta$.

> **【Proposition (path-connected cover)】**
>
> Let $\mathcal U$ be a path-connected cover of $X$, and $A$ a path-connected subset of $X$ with $\forall U\in\mathcal U$, $A\cap U\neq\varnothing$. Then $X$ is path-connected.

*Proof.* Fix $a\in A$; we prove that $\forall x\in X$ there is a path between $a$ and $x$. $x\in$ some $U_\alpha\in\mathcal U$, $U_\alpha\cap A\neq\varnothing$; take $x_\alpha\in U_\alpha\cap A$. $\exists\,U_\alpha$'s path $x\xrightarrow{p}x_\alpha$, and $\exists\,A$'s path $x_\alpha\xrightarrow{q}a$. $\square$

**There is a binary operation on the space of paths.** Let $p:[0,1]\to X$, $q:[0,1]\to X$, with $p(1)=q(0)$. Then we can define the **product of paths** $p*q:[0,1]\to X$ by

$$
(p*q)(t)=\begin{cases}p(2t), & t\in[0,\frac12],\\[2pt] q(2t-1), & t\in[\frac12,1].\end{cases}
$$

By the pasting lemma $\Rightarrow p*q:[0,1]\to X$ is continuous.

To guarantee that paths can always be multiplied, we restrict to loops at $x_0$:

$$
\Omega X=\{x_0\text{: all loops at it}\}=\{p:[0,1]\to X\text{ continuous, with }p(0)=p(1)=x_0\}.
$$

This gives a binary operation on $\Omega X$, $\Omega X\times\Omega X\xrightarrow{\ *\ }\Omega X$, $(p,q)\mapsto p*q$.

Q: Is it associative? $\alpha,\beta,\gamma\in\Omega X$, the associativity $(\alpha*\beta)*\gamma\overset{?}{=}\alpha*(\beta*\gamma)$.

![Figure 50](/posts/basic-topology-note-1/fig_50.png)

They differ! But only by a different allocation of time.

![Figure 51](/posts/basic-topology-note-1/fig_51.png)

If we quotient out this kind of deformation: $L_0$ can be turned through a family of paths $L_s$ into $L_1$, and we say there is a **homotopy** from $L_0$ to $L_1$.

![Figure 52](/posts/basic-topology-note-1/fig_52.png)

"Repairing" associativity: quotient out homotopies of paths (Poincaré) $\longrightarrow\pi_1(X,x_0)$, the fundamental group.

(1970s) Why quotient out homotopy and thereby lose the information of how $L_0$ is homotopic to $L_1$? -- Don't. The multiplication of paths on $\Omega X$ is called an **$A_\infty$ algebra structure** ($A_\infty$-structure).

![Figure 53](/posts/basic-topology-note-1/fig_53.png)

*Labels: 乘法结构：把两个区间放到区间中 = multiplicative structure: put two intervals into an interval, 乘法结构 = multiplicative structure.*

Similarly, we construct the **path components**.

> **【Definition】**
>
> Define $\overset{\text{path}}{\sim}$ by: $x\overset{\text{path}}{\sim}y\iff\exists$ a path from $x$ to $y$. The path component containing $x$ $=[x]$,
> 
> $$\pi_0(X)=X/{\overset{\text{path}}{\sim}}.$$
>

## 2020-11-03

## 1. Connected vs. Path-Connected

Path-connected $\Rightarrow$ connected. A path component $A\Rightarrow A$ is connected $\Rightarrow A$ is contained in some connected component.

Therefore path components are contained in connected components, and hence **every connected component is equal to a union of several path components**. That is, $\pi_0'(X)$ and $\pi_0(X)$ are in general different ($\pi_0'(X)$ has fewer elements).

**Example 31**　 The topologist's sine curve: $\pi_0'(X)=$ a one-element set $=\{\text{itself}\}$, $\pi_0(X)=$ a two-element set $=\{A,B\}$.

For most of the spaces we are actually interested in, the difference between the two is small.

> **【Def (locally path-connected)】**
>
> A topological space $X$ is called **locally path-connected** if $\forall x\in X$ and its open neighborhood $U$, there is always a path-connected open neighborhood of $x$, $V$, s.t. $V\subset U$.

![Figure 54](/posts/basic-topology-note-1/fig_54.png)

> **【Thm】**
>
> If $X$ is locally path-connected, then $X$ is connected $\iff$ $X$ is path-connected.

*Proof.* "$\Leftarrow$": obvious.

"$\Rightarrow$": Let $X$ be connected; we prove that $X$ is path-connected. $\forall\,X$'s path component $A$ (we may assume $A$ is nonempty), we prove that **$A$ is both open and closed**, so by the connectedness of $X$ we get $A=X$, and then $X$ is path-connected.

$A$ is open: we prove that $\forall a\in A$, $a$ is an interior point of $A$. $a$ has a path-connected neighborhood $U\subset A$ (easy to prove: $\forall y\overset{\text{path}}{\sim}x\in U$, $z\overset{\text{path}}{\sim}x\in A$, then $y\overset{\text{path}}{\sim}z$, so $A\cup U=A$, that is, $U\subset A$), so $a$ is an interior point of $A$.

$A$ is closed: $A^c$ is $\varnothing$ or a union of path-connected sets, all of which are open, so $A$ is closed. $\square$

Summary: under the condition of local path-connectedness, connected $\iff$ path-connected; for them $\pi_0'=\pi_0$.

From now on we care about **topological manifolds**.

> **【Definition ($n$-dimensional topological manifold)】**
>
> $X$ is called an $n$-dimensional (topological) manifold if $X$ is Hausdorff, and $\forall x\in X$, there is an open neighborhood of $x$, $U\cong\mathbb R^n$ or $\mathbb R^n_+$.
> 
> $$\mathbb R^n_+=\{(x_1,\dots,x_n)\in\mathbb R^n\mid x_n\ge0\}\quad\text{(upper half Euclidean space)}.$$
>

1959: distinguishing topological manifolds from differentiable manifolds.

![Figure 55](/posts/basic-topology-note-1/fig_55.png)

*Labels: 由于 = since, 道路连通 = path-connected, 维流形局部道路连通 = -dimensional manifolds are locally path-connected.*

*Proof.* $\forall x\in X$ and its open neighborhood $U$, since $X$ is a manifold, $\exists\,x$'s (open) neighborhood $N$, with a homeomorphism $\varphi:N\cong\mathbb R^n$ or $\varphi:N\cong\mathbb R^n_+$. Suppose the former; then $U\cap N$ is open $\to\varphi(U\cap N)$ is an open set of $\mathbb R^n$, and $\varphi(x)\in\varphi(U\cap N)$.

![Figure 56](/posts/basic-topology-note-1/fig_56.png)

Then $\exists\,B_\delta(\varphi(x))\subset\varphi(U\cap N)$ (an open ball), so $\varphi^{-1}\big(B_\delta(\varphi(x))\big)$ is an open neighborhood in $X$ of $x$. $B_\delta(\varphi(x))\cong\mathbb R^n$, so $\varphi^{-1}\big(B_\delta(\varphi(x))\big)\cong\mathbb R^n$, hence it is path-connected, and so it is locally path-connected. $\square$
