---
title: "🤒Basic Topology Note (2) | Algebraic Topology: Homotopy Theory, the van Kampen Theorem, and Fundamental Groups of Closed Surfaces"
date: 2020-12-01T09:06:18+08:00
draft: false
math: true
tags: ["Topology", "Algebraic Topology", "Mathematics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 Homotopy Theory

"Cramming topology the hard way doesn't work."

<!--more-->

He wasn't convinced.

"Hey... kid, you spent two months learning what I learned in one month of topology."

He just couldn't get it.

He said what I do is useless.

I said mine is useful.

"This is about *dissolving* force. Learning topology is all about dissolving force." And then came the usual lines: "**category-language high**", "**natural transformation**".

He insisted on testing me, and I said fine.

Hey... the moment I finished speaking he shot to his feet, so fast! And the first thing out of his mouth was **a "fundamental group" and a "top-end homotopy"**, and I blocked them all!

After blocking, naturally, basic topology is supposed to stop at a light touch, so I tested him with **"pushforward homotopy"**. I let out a roar and got ready to collect the exam papers, because by the "light touch" standard of basic topology he had already lost.

I wasn't throwing punches while I drew back, but he launched a sneak attack and tested me with **"topological groups".**

Ah, **I was careless, I hadn't studied it**. Two minutes later I was in tears, I couldn't solve it, and I said **Tingting**.

**Handwritten original (PDF):** [topology_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_02/topology_02_handwritten.pdf)

**LaTeX typeset version (PDF):** [topology_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_02/topology_02_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/323169271>

---

## Algebraic Topology

### 2　Homotopy

**① Poincaré: proving that $S^2$ and $T^2$ are different.**

![Figure 1](/posts/basic-topology-note-2/fig_1.png)

A rubber band on a sphere $\Longrightarrow$ gives a family of continuously varying paths: the path at time $t$ is $\gamma_t:[0,1]\to X$. $\{\gamma_t\}_{t\in[0,1]}$ gives a continuous deformation from $\gamma_0$ to $\gamma_1$, a **homotopy**.

**②** $\Omega X=\{X\text{: closed loops with }x_0\text{ as start and end point}\}$. $\Omega X$ carries a multiplication

$$
\Omega X\times\Omega X\xrightarrow{\ *\ }\Omega X,\qquad (p,q)\longmapsto p*q=\text{first traverse }p\text{, then traverse }q .
$$

This operation is not associative (the time allocation differs): $(a*b)*c\overset{?}{=}a*(b*c)$, but one can be continuously deformed into the other.

$$
\begin{array}{c|ccc} & a & b & c\\\hline (a*b)*c & \tfrac14 & \tfrac14 & \tfrac12\\[2pt] a*(b*c) & \tfrac12 & \tfrac14 & \tfrac14 \end{array}
$$

![Figure 2](/posts/basic-topology-note-2/fig_2.png)

*Labels: 道路时刻 = path time, 同伦时刻 = homotopy time.*

Although the "$*$" product is not associative, it is associative up to a homotopy (the two sides differ only by a homotopy).

![Figure 3](/posts/basic-topology-note-2/fig_3.png)

*Labels: 同伦 = homotopy; 若 = if; 与 = and; 是拓扑空间 = are topological spaces; 所谓从 ... 到 ... 的一个同伦 = a homotopy from ... to ...; 是指一族 = means a family of; 每个 = each; 且 = and; 连续依赖于 = depends continuously on; 严格地说 = strictly speaking; 连续映射 = continuous map; 记 = denote; 称 = call; 和 = and; 或记 = or write; 或画成 = or draw as.*

$X\times[0,1]$ looks like a cylinder, and mapping it into $Y$ turns it into a twisted cylinder:

![Figure 4](/posts/basic-topology-note-2/fig_4.png)

*Labels: 上底 = top base, 下底 = bottom base, 时刻切片 = time slice.*

Call $h_t(x)=H(x,t)\ \forall x$, i.e. $h_t=H(\cdot,t)$, the **section** of the homotopy $H$ at time $t$. In this way $H\longleftrightarrow$ a family $\{h_t\}_{t\in[0,1]}$ (in the special case $X=[0,1]$, each $h_t$ is a path). $H$ can be described by a family of sections.

Each path $\eta_x:[0,1]\to Y$, $t\mapsto H(x,t)$, is called the **trace** of $H$ at $x$.

**Example 1**　 If $Y$ is a convex subset of $E^n$ ($\forall P,Q\in Y$, the segment $\overline{PQ}\subset Y$), then $\forall$ continuous maps from $X$ to $Y$, the maps $f,g$ have a **straight-line homotopy**

$$
H(x,t)=f(x)+t\big(g(x)-f(x)\big),
$$

which "walks at constant speed" from $f$ to $g$.

**Example 2**　 Let $Y$ be $S^n$, and $f,g\in C(X,S^n)$ and $\forall x\in X$, $f(x)\neq-g(x)$. In $E^{n+1}$ make the straight-line homotopy $f\to g$. No trace passes through the origin, so the line from $f(x)$ to $g(x)$ can be centrally projected onto $S^n$. Let

$$
h_t(x)=\frac{(1-t)f(x)+t\,g(x)}{\big\|(1-t)f(x)+t\,g(x)\big\|}.
$$

Then $h_0=f$ and $h_1=g$.

The point of defining "homotopy" is to **quotient out homotopy**: regard homotopic maps as "equal" (so that "$*$" becomes associative). Quotienting out homotopy means "forgetting" the manner of the homotopy.

**Summary: the category Top.** Objects: $X,Y,Z$; morphisms: continuous maps $f,g,h$.

![Figure 5](/posts/basic-topology-note-2/fig_5.png)

*Labels: 空间 = spaces.*

Not only are there morphisms, there are also homotopies between morphisms. Define "second-level morphisms": **2-morphisms** (morphisms between morphisms). This world is richer than a category, and is called a 2-morphism structure.

**Example 3** The category Vec　 Objects: linear spaces $V,W,U$; morphisms: linear maps. Through matrix similarity (changing the basis in $V$) $\longrightarrow$ there is a "similarity" or "conjugation" between morphisms, such as $f=S^{-1}\circ g\circ S$. This conjugation relation resembles a 2-morphism.

**We want to quotient out homotopy** $\Longrightarrow$ this requires homotopy to really be an equivalence relation.

> **【Thm】**
>
> Homotopy gives an equivalence relation on $C(X,Y)$: ① reflexive; ② symmetric; ③ transitive.

*Proof.*

1.  Let $H(x,t)=f(x)\ \forall t$; this gives a homotopy.

2.  If $f\overset{H}{\simeq}g$, then $\exists\,H':g\simeq f$ s.t. $H'(x,t)=H(x,1-t)$ (reverse the time axis).

3.  If $f\overset{F}{\simeq}g$ and $g\overset{G}{\simeq}h$, then

$$
H(x,t)=\begin{cases}F(x,2t), & t\le\tfrac12\\ G(x,2t-1), & t\ge\tfrac12\end{cases}\qquad\text{(the ``product homotopy'')}.
$$

$\square$

![Figure 6](/posts/basic-topology-note-2/fig_6.png)

*Labels: 同伦可以 = homotopies can be; 叠着来 = stacked; 给出 = give; 挨着来 = placed side by side; 映射复合 = composition of maps; 的同伦 = homotopy of.*

Homotopy, as a 2-morphism, has two directions of multiplicative "composition".

> **【Def (mapping class)】**
>
> Partition $C(X,Y)$ into equivalence classes under the homotopy relation; each equivalence class is called a **mapping class**. The mapping class containing $f$ is denoted $\langle f\rangle$; the set of all mapping classes from $X$ to $Y$ is $[X,Y]$.

![Figure 7](/posts/basic-topology-note-2/fig_7.png)

*Labels: 则 = then.*

The homotopy is $H(x,t)=g_t\big(f_t(x)\big)=G\big(F(x,t),t\big)$. Mapping classes admit a "composition": $\langle f\rangle\circ\langle g\rangle=\langle f\circ g\rangle$, and this definition does not depend on the choice of representatives.

**Example 4** A homotopy of the original space $\longrightarrow$ a homotopy of the quotient space　 How is it induced?

![Figure 8](/posts/basic-topology-note-2/fig_8.png)

*Labels: 原空间 = original space, 商空间 = quotient space, 商映射 = quotient map.*

**Commutative diagram**: each $\longrightarrow$ arrow is a map; the two paths (the gray arrows in the figure) should agree, i.e.

$$
q\circ H=H'\circ(p\times\mathrm{id}) .
$$

We require the homotopy $H$ to be "compatible" with the quotient space. $p$ is a quotient map, so $H'$ is continuous $\iff$ $q\circ H$ is continuous, which proves the claim.

$H'$ can be defined as follows: $\forall\,(x',t)\in X'\times[0,1]$, pick $x\in X$ s.t. $p(x)=x'$, and then $H'(x',t)=q\big(H(x,t)\big)$. This is independent of the choice of $x$, because $H$ is compatible with the quotient map.

What we care about most: paths $p:I\to X$, $p\in C(I,X)$. Apply the definition of homotopy to $C(I,X)$.

> **【Def (free homotopy)】**
>
> Paths $\alpha,\beta:[0,1]\to X$ are called **freely homotopic** if $\alpha,\beta\in C(I,X)$ are homotopic as maps (path time $s$, homotopy time $t$), i.e. there is a continuous map $H:I_s\times I_t\to X$ s.t. (see the figure below). No restriction is placed on the start and end points, hence the name free homotopy.

![Figure 9](/posts/basic-topology-note-2/fig_9.png)

*Labels: 同伦 = homotopy, 道路 = path.*

> **【Def (homotopy rel endpoints)】**
>
> $\alpha,\beta$ are **homotopic rel endpoints**: $\exists\,H:I\times I\to X$ s.t.
> 
> $$H(\cdot,0)=\alpha,\quad H(\cdot,1)=\beta,\qquad\text{and}\quad H(0,t)=\alpha(0)=\beta(0),\quad H(1,t)=\alpha(1)=\beta(1).$$
>

![Figure 10](/posts/basic-topology-note-2/fig_10.png)

*Labels: 同伦 = homotopy, 道路 = path.*

**20201110**　Homology and cohomology:

- de Rham: differential forms (reads off the free part);

- Singular homology (reads off the free and torsion parts);

- Čech cohomology: cohomology of sheaves (in algebraic geometry; in geometry).

### 1　Homotopy

Path homotopy comes in two kinds, free homotopy and homotopy rel endpoints:

- Free homotopy: $\alpha\simeq\beta\iff\exists\,H:I\times I\to X$, $h_0=\alpha$, $h_1=\beta$;

- Homotopy rel endpoints: additionally require $\alpha(0)=\beta(0)$, $\alpha(1)=\beta(1)$, written $\alpha\simeq_p\beta$ ($p$: path).

![Figure 11](/posts/basic-topology-note-2/fig_11.png)

*Labels: 自由同伦 = free homotopy, 定端同伦 = homotopy rel endpoints, 同伦 = homotopy, 道路 = path.*

**With the above in hand, construct the fundamental group.** Let $X$ be a topological space and fix a basepoint $x_0\in X$.

$$
\begin{aligned}\Omega X_{x_0}&=\big\{\text{path }\alpha:[0,1]\to X\ \big|\ \alpha(0)=\alpha(1)=x_0\big\}\\ &=\{\text{closed loops based at }x_0\text{ (basepoint)}\}.\end{aligned}
$$

![Figure 12](/posts/basic-topology-note-2/fig_12.png)

We can define a multiplication; the associativity law holds only up to a homotopy (which we want to quotient out).

Clearly $\simeq_p$ (homotopy rel endpoints) is an **equivalence relation** on $\Omega X$, satisfying ① $\alpha\simeq_p\alpha$; ② $\alpha\simeq_p\beta\iff\beta\simeq_p\alpha$; ③ $\alpha\simeq_p\beta,\ \beta\simeq_p\gamma\Rightarrow\alpha\simeq_p\gamma$.

> **【Fundamental group】**
>
> Quotienting $\Omega X_{x_0}$ by homotopy rel endpoints gives the **fundamental group** of $X$ based at $x_0$
> 
> $$\pi_1(X,x_0)=\Omega X_{x_0}/\simeq_p .$$
>
> The elements of $\pi_1(X,x_0)$ are of the form: equivalence classes of $\simeq_p$, $[\alpha]$: $[\alpha]=\{\beta\mid\beta\simeq_p\alpha\}$, and $[\alpha]=[\beta]\iff\alpha\simeq_p\beta\iff\exists$ a homotopy rel endpoints.
>

![Figure 13](/posts/basic-topology-note-2/fig_13.png)

$\pi_1(X,x_0)$ describes the equivalence classes of loops at $x_0$ under homotopy rel endpoints.

**Example 5** An example where $\pi_1$ is finite　 For a convex subset $X\subset E^n$ (as a subspace), $\pi_1(X,x_0)=$ a one-element set (simply connected). This is because in $X$, $\forall$ paths $\alpha,\beta:I\to X$, $\exists$ a straight-line homotopy

$$
H(s,t)=\alpha(s)+t\big(\beta(s)-\alpha(s)\big)\qquad(s\text{: path time},\ t\text{: homotopy time}).
$$

We can take as representative the point path $e_{x_0}$ (the constant loop), i.e. $\forall\,p\in\Omega X$, $p\simeq_p e_{x_0}$, so $\pi_1(X,x_0)=\{[e_{x_0}]\}$.

Construct a multiplication on $\pi_1$ $\longrightarrow$ a group structure.

**Group**: a set with an identity, inverses, and an associative binary operation.

**Q. Why do we care about groups?** Given a category $\mathcal C$, a morphism $f\in\mathrm{Hom}(X,Y)$ is called an **isomorphism** $\iff$ $\exists$ a morphism $g\in\mathrm{Hom}(Y,X)$ s.t. $f\circ g=\mathrm{id}_Y$, $g\circ f=\mathrm{id}_X$. $\Rightarrow$ It reflects a kind of identification.

What symmetries does an $X\in\mathrm{Obj}(\mathcal C)$ have? That is,

$$
\mathrm{Aut}_{\mathcal C}(X)=\{X\text{ to }X\text{ all isomorphisms}\},
$$

also has a group structure: the "multiplication" $=$ composition of morphisms in $\mathcal C$, and $\forall f,g\in\mathrm{Aut}_{\mathcal C}(X)$ we can define $m(f,g)=g\circ f$.

- Associativity: holds obviously for composition of morphisms;

- Identity: $e=\mathrm{id}_X$;

- Inverse: $f$ has the inverse $f^{-1}$.

$\Downarrow$  $\mathrm{Aut}_{\mathcal C}(X)$ describes the symmetries of $X$ itself.

**Example 6** Set　 In the category of sets, for an $n$-element set $|X|=n$: $\mathrm{Aut}_{\mathrm{Set}}(X)=\{X\text{ to }X\text{ bijections}\}=n$-degree permutation group $S_n$.

**Example 7** Vect　 $X=\mathbb R^n$: $\mathrm{Aut}_{\mathrm{Vect}}(X)\cong\{n\text{-dimensional invertible matrices}\}=GL(n,\mathbb R)$.

**Example 8** Vect$_{\text{inner product}}$　 If the morphisms are linear maps preserving the inner product: $\mathrm{Aut}_{\mathrm{Vect}_{\text{inner product}}}(X)\cong\{n\text{-dimensional orthogonal matrices}\}=O(n)$.

**Example 9** Minkowski　 Equip $\mathbb R^4$ with the Minkowski metric, with inner product $\langle(\vec x,t),(\vec x',t')\rangle=tt'-\vec x\cdot\vec x'$:

$$
\mathrm{Aut}_{\mathrm{Min}}(\mathbb R^4)=\text{Lorentz group}.
$$

**Def (commutative group / Abelian group)**: the "multiplication" commutes.

**Goal**: $\pi_1(X,x_0)$ has a group structure $\longleftarrow$ coming from path multiplication.

> **【Lemma】**
>
> ① If $\alpha_0\simeq_p\alpha_1$ and $\beta_0\simeq_p\beta_1$, then $\alpha_0*\beta_0\simeq_p\alpha_1*\beta_1$.
>
> ② $\alpha_0\simeq_p\alpha_1\Rightarrow(\alpha_0)^{-1}\simeq_p(\alpha_1)^{-1}$.

![Figure 14](/posts/basic-topology-note-2/fig_14.png)

Here we define the "inverse path": $\alpha^{-1}(s)=\alpha(1-s)$.

*Proof.* ① $\alpha_0\simeq_p\alpha_1\iff\exists\,\{\alpha_t\}_{t\in I}$, $\beta_0\simeq_p\beta_1\iff\exists\,\{\beta_t\}_{t\in I}$, which gives $\{\alpha_t*\beta_t\}_{t\in I}$. A homotopy $A:[0,1]\times[0,1]\to X$,

$$
A(\cdot,0)=\alpha_0,\quad A(\cdot,1)=\alpha_1,\qquad\text{endpoints fixed:}\ \begin{cases}A(0,t)=\alpha_0(0)=\alpha_1(0)\\ A(1,t)=\alpha_0(1)=\alpha_1(1)\end{cases}
$$

A homotopy $B:[0,1]\times[0,1]\to X$ is defined likewise, ... Then there is a homotopy $H:\underbrace{[0,1]}_{\text{path time}}\times\underbrace{[0,1]}_{\text{homotopy time}}\to X$; we only need to **double the speed**:

$$
H(s,t)=\begin{cases}A(2s,t), & 0\le s\le\tfrac12\\ B(2s-1,t), & \tfrac12\le s\le1 .\end{cases}
$$

From the viewpoint of sections, $h_t=\alpha_t*\beta_t$ (the product path), where

$$
\alpha*\beta\,(t)=\begin{cases}\alpha(2t), & 0\le t\le\tfrac12\\ \beta(2t-1), & \tfrac12\le t\le1 .\end{cases}
$$

② $\alpha_0\to\alpha_1$ has a homotopy $H$ with corresponding sections $\{\alpha_t\}_{t\in I}$, so $\{\alpha_t^{-1}\}_{t\in I}$ gives a homotopy $\alpha_0^{-1}\to\alpha_1^{-1}$. $\square$

**But the elements of $\pi_1$ are not paths but classes $[p]$, and the multiplication is defined on classes.**

From this, a multiplication and an inverse can be defined on **path classes** (equivalence classes under homotopy rel endpoints) in $\pi_1(X,x_0)$.

$$
\text{define the multiplication}\quad \pi_1(X,x_0)\times\pi_1(X,x_0)\longrightarrow\pi_1(X,x_0),\qquad([\alpha],[\beta])\longmapsto[\alpha*\beta].
$$

The path class of the product of "representatives" $=$ the product of the path classes.

To prove this (that the multiplication is independent of the choice of representatives):

$$
\begin{aligned} [\alpha]*[\beta]&=[\alpha*\beta]\\ [\alpha']*[\beta']&=[\alpha'*\beta'] \end{aligned} \qquad [\alpha]=[\alpha'],\ [\beta]=[\beta']:\quad \alpha\simeq_p\alpha',\ \beta\simeq_p\beta'\ \overset{\text{Lemma (1)}}{\Longrightarrow}\ \alpha\beta\simeq_p\alpha'\beta'.
$$

So the product of paths is compatible with the product of path classes. Likewise, the inverse of paths is compatible with the inverse of path classes: $[\alpha]=[\alpha']\Rightarrow[\alpha^{-1}]=[\alpha'^{-1}]$.

Next, find the identity, namely the point path: $e=[c_{x_0}]$ (the class of the point path).

> **【Thm】**
>
> $\pi_1(X,x_0)$ is a group (associative; identity $\in G$; inverses $\in G$).

*Proof.* ① Associativity: $\big([\alpha]*[\beta]\big)*[c]=[\alpha]*\big([\beta]*[c]\big)$.

$$
\text{LHS}=[\alpha*\beta]*[c]=[(\alpha*\beta)*c]\overset{\triangle}{=}[\alpha*(\beta*c)]=[\alpha]*[\beta*c]=[\alpha]*\big([\beta]*[c]\big)=\text{RHS}.
$$

It suffices to prove $(\alpha*\beta)*c\simeq_p\alpha*(\beta*c)$:

![Figure 15](/posts/basic-topology-note-2/fig_15.png)

*Labels: 道路 = path, 同伦 = homotopy.*

② $[e_{x_0}]$ is the identity: $a*e_{x_0}\simeq_p a\simeq_p e_{x_0}*a$, so $[e_{x_0}]*[a]=[a]=[a]*[e_{x_0}]$. The corresponding homotopy $a*e_{x_0}\to a$:

$$
H(s,t)=h_t(s)=\begin{cases}a\!\left(\dfrac{2s}{1+t}\right), & 0\le s\le\dfrac{1+t}{2}\\[6pt] x_0, & \dfrac{1+t}{2}\le s\le1 .\end{cases}
$$

![Figure 16](/posts/basic-topology-note-2/fig_16.png)


③ Inverses: $a*a^{-1}\simeq_p a^{-1}*a\simeq_p e_{x_0}$. The corresponding homotopy

$$
H(s,t)=h_t(s)=\begin{cases}a(2s), & 0\le s\le\dfrac{1-t}{2}\\[6pt] a(1-t), & \dfrac{1-t}{2}\le s\le\dfrac{1+t}{2}\\[6pt] a(2-2s), & \dfrac{1+t}{2}\le s\le1 .\end{cases}
$$

![Figure 17](/posts/basic-topology-note-2/fig_17.png)

Walk along $a$ "a little way", wait a moment, then walk back; keep "slacking off" more and more. $\square$

**The construction of the homotopies above uses the pasting lemma.**

**In summary**: $\big(\pi_1(X,x_0),\ \text{path-class multiplication }*\big)$ forms a group.

**We need an invariant.**

![Figure 18](/posts/basic-topology-note-2/fig_18.png)

*Labels: 基点 = basepoint, 映射的 = of maps, 照相 = photograph, 群的范畴 = category of groups.*

### 3　A continuous map gives a group homomorphism between $\pi_1$'s

> **【Group homomorphism】**
>
> A **group homomorphism** is a map preserving the multiplication and the identity: for groups $(G,\circ)$ and $(H,*)$, a map $f:G\to H$ is called a group homomorphism if
> 
> $$f(a\circ b)=f(a)*f(b),\qquad f(e_G)=e_H .$$
>

**Note: a group homomorphism also preserves inverses.** That is, $\forall a\in G$, $f(a\circ a^{-1})=f(a)*f(a^{-1})$, and the left side $=f(e_G)=e_H$, so from the "$=$" we get $[f(a)]^{-1}=f(a^{-1})$.

![Figure 19](/posts/basic-topology-note-2/fig_19.png)

*Labels: 从拓扑空间到群的 = from topological spaces to groups; 照相 = photograph; 选 ... 为基点 = choose ... as the basepoint; 连续映射 = continuous map; 群同态 = group homomorphism; 如何选好基点 = how to choose the basepoint well; 的空间） = space).*

A continuous map $f:X\to Y$ induces a homomorphism between the $\pi_1$'s

$$
f_*:\pi_1(X,x_0)\longrightarrow\pi_1\big(Y,f(x_0)\big).
$$

**Group $\leftrightarrow$ Top: homomorphism $\leftrightarrow$ continuous map, isomorphism $\leftrightarrow$ homeomorphism.**

![Figure 20](/posts/basic-topology-note-2/fig_20.png)

Define $f_*([a])=[f\circ a]$; then the continuous map $f$ is "photographed" as the group homomorphism $f_*$.

**(However, $f_*$ has so far only been defined as a map from elements to elements.)** **(Let us verify that $f_*$ is a group homomorphism)**: ① multiplication; ② identity.

$$
\text{(1)}\quad \begin{array}{ccc} f_*([a]*[b]) & \overset{?}{=} & f_*([a])*f_*([b])\\ \| & & \|\\ f_*([a*b]) & \overset{?}{=} & [(f\circ a)*(f\circ b)]\\ \| & & \\ {}[f\circ(a*b)] & & \end{array} \qquad\qquad \text{(2)}\quad \begin{array}{ccc} f_*([e_{x_0}]) & \overset{?}{=} & [e_{f(x_0)}]\\ \| & & \\ {}[f\circ e_{x_0}] & & \end{array}
$$

The remaining steps in both, $[f\circ(a*b)]\overset{?}{=}[(f\circ a)*(f\circ b)]$ and $[f\circ e_{x_0}]\overset{?}{=}[e_{f(x_0)}]$, are trivial.

We want to verify that $\pi_1$ is indeed a **functor**: we already have $\mathrm{Obj}(\mathrm{Top})\to\mathrm{Obj}(\mathrm{Group})$ and $\mathrm{Hom}(\mathrm{Top})\to\mathrm{Hom}(\mathrm{Group})$; we still have to verify that $\pi_1$ preserves ① composition of morphisms; ② identity morphisms.

**Claim ①**

![Figure 21](/posts/basic-topology-note-2/fig_21.png)

*Labels: 诱导 = induces.*

That is, $(g\circ f)_*=g_*\circ f_*$.

**Claim ②**　Group: $\pi_1(X,x_0)\circlearrowleft(\mathrm{id}_X)_*$  $\Uparrow\pi_1$ induces  Top: $(X,x_0)\circlearrowleft\mathrm{id}_X$, i.e. $(\mathrm{id}_X)_*=\mathrm{id}_{\pi_1(X,x_0)}$.

> **【Corollary】**
>
> $\pi_1$ is a **topological invariant**. Specifically: if $f:X\to Y$ is a homeomorphism ($X\cong Y$), then $\forall x_0\in X$,
> 
> $$f_*:\pi_1(X,x_0)\to\pi_1\big(Y,f(x_0)\big)\ \ \text{(induced) is a group isomorphism}.$$
>

**Def** A group homomorphism $f:G\to H$ is called a **group isomorphism** $\iff$ $\exists$ a group homomorphism $g:H\to G$ s.t. $g\circ f=\mathrm{id}_G$, $f\circ g=\mathrm{id}_H$ $\iff$ $f$ is a group homomorphism that is both injective and surjective.

**Proof of the corollary.**

![Figure 22](/posts/basic-topology-note-2/fig_22.png)

*Labels: 函子 = functor.*

Use the fact that a functor preserves composite morphisms and identity morphisms: $\pi_1(f)=f_*$, $\pi_1(g)=g_*$, $\pi_1(\mathrm{id}_X)=(\mathrm{id}_X)_*$, $\pi_1(\mathrm{id}_Y)=(\mathrm{id}_Y)_*$.

$$
\pi_1(f\circ g)=\pi_1(f)\circ\pi_1(g)=f_*\circ g_* \quad=\quad \pi_1(\mathrm{id}_Y)=(\mathrm{id}_Y)_* .
$$

And the converse holds likewise!

**20201117**

### 1　The fundamental group

$\pi_1(X,x_0)=\{x_0\text{ (closed loops)}\}/\text{homotopy rel endpoints}$.

**Q: How does it depend on the basepoint $x_0$?** Any path class from $x_0\to x_1$ gives a group homomorphism (called the change-of-basepoint group isomorphism):

$$
\begin{aligned} \beta_p:\ &\pi_1(X,x_0)\longrightarrow\pi_1(X,x_1),\\ &\beta_p[\alpha]=[(p^{-1}*\alpha)*p]\overset{\text{associativity}}{=}[p^{-1}*\alpha*p]. \end{aligned}
$$

![Figure 23](/posts/basic-topology-note-2/fig_23.png)

**Claim.** ① $\beta_p$ is indeed a group homomorphism; ② if $p\simeq_p q$ (paths), then $\beta_p=\beta_q$; ③ $\beta_q\circ\beta_p=\beta_{p*q}$.

*Proof.* (i) $\beta_p$ preserves multiplication, i.e. $\beta_p([\alpha]*[\beta])\overset{?}{=}\beta_p([\alpha])*\beta_p([\beta])$:

$$
\begin{aligned} \text{LHS}&=\beta_p([\alpha*\beta])=[p^{-1}*\alpha*\beta*p],\\ \text{RHS}&=[p^{-1}*\alpha*\underbrace{p*p^{-1}}_{\simeq_p\,e_{x_0}}*\beta*p]=[p^{-1}*\alpha*\beta*p]. \end{aligned}
$$

($[p]*[p^{-1}]=[e_{x_0}]$.)

\(ii\) It preserves the identity: $\beta_p([e_{x_0}])=[p^{-1}*e_{x_0}*p]=[e_{x_1}]$.

(i)(ii) $\Rightarrow$ $\beta_p$ is a group homomorphism. ②③ are trivial. $\square$

In sum, $\beta_p$ is a group isomorphism (see the corollary below).

**Q: Does $\pi_1(X,x_0)$ depend on the basepoint $x_0$?** Within the same path component it is independent of $x_0$, up to an isomorphism.

> **【Thm (pushforward isomorphism)】**
>
> If $x_0,x_1\in$ the same path component $\Rightarrow$ $\exists$ a path class $\omega:x_0\to x_1$, and
> 
> $$\omega_\#:\pi_1(X,x_0)\longrightarrow\pi_1(X,x_1),\qquad \alpha\ (\text{path class})\longmapsto\omega^{-1}*\alpha*\omega$$
>
> is a group isomorphism.
>

![Figure 24](/posts/basic-topology-note-2/fig_24.png)

**Corollary.** $\beta_p$ is a group isomorphism.

*Proof.* $\beta_p:\pi_1(X,x_0)\to\pi_1(X,x_1)$, $\beta_{p^{-1}}:\pi_1(X,x_1)\to\pi_1(X,x_0)$.

$$
\beta_{p^{-1}}\circ\beta_p\overset{(3)}{=}\beta_{p*p^{-1}}\overset{(2)}{=}\beta_{e_{x_0}}=\mathrm{Id}_{\pi_1(X,x_0)} .
$$

Similarly, $\beta_p\circ\beta_{p^{-1}}=\mathrm{Id}_{\pi_1(X,x_1)}$  $\Rightarrow$  $\pi_1(X,x_0)\cong\pi_1(X,x_1)$. $\square$

So if $x_0$ and $x_1$ are path-connected, $\pi_1(X,x_0)$ and $\pi_1(X,x_1)$ differ only by a **group isomorphism** (the path $p$ induces the pushforward homomorphism $\beta_p:\pi_1(X,x_0)\to\pi_1(X,x_1)$).

Therefore, for basepoints in the same path component, the fundamental group of $X$ computed is **isomorphic** $\Rightarrow$ each path component has its own fundamental group.

![Figure 25](/posts/basic-topology-note-2/fig_25.png)

*Labels: 道路连通分支 = path component.*

$$
\pi_1(X,x_\alpha)=\pi_1(X_\alpha,x_\alpha),\qquad x_\alpha\in X_\alpha,
$$

because loops at $x_\alpha$ live only in $X_\alpha$.

**To avoid the trouble of choosing basepoints: the category —** fundamental groupoid **$\pi_{\le1}X$.**

![Figure 26](/posts/basic-topology-note-2/fig_26.png)

*Labels: 照相 = photograph; 范畴 = category; 的每一个点 = every point of; 态射 = morphism.*

$$
\mathrm{Hom}_{\pi_{\le1}X}(x,y)=\{\text{all paths from }x\text{ to }y\text{ in this space}\}/\text{homotopy rel endpoints}.
$$

Concretely, a morphism from $x$ to $y$ is a **path class** from $x$ to $y$. Composition of morphisms is defined by

$$
[\alpha]:x\to y,\quad[\beta]:y\to z,\qquad [\beta]\circ[\alpha]=[\alpha*\beta].
$$

The identity morphism $\mathrm{Id}_x$ is defined to be $[e_x]$.

How do we read off the information of the fundamental group? **Review.** For a category $\mathcal C$ and $X\in\mathrm{Obj}(\mathcal C)$, $\mathrm{Aut}_{\mathcal C}(X)=\{\mathcal C\text{: the isomorphisms from }X\text{ to }X\text{, all of them}\}$. Then

>
> $$\pi_1(X,x_0)=\mathrm{Aut}_{\pi_{\le1}(X)}(x_0).$$
>

**2.**

$$
\begin{array}{rcl} \text{Topology} & \Big| & \text{Group}\\[2pt] (X,x_0)\ \text{based space} & \rightsquigarrow & \pi_1(X,x_0)\ \text{group}\\ \text{continuous map } f:X\to Y & \rightsquigarrow & \text{group homomorphism } f_*:\pi_1(X,x_0)\to\pi_1\big(Y,f(x_0)\big)\\ \text{homotopy } H:f\simeq g & \rightsquigarrow & ? \end{array}
$$

> **【Thm】**
>
> Let $H:f\simeq g$ with $f:X\to Y$, $g:X\to Y$. Then $\forall x_0\in X$, the relation between the induced homomorphisms of fundamental groups is given by the following (commutative) diagram:
> 

![Figure 27](/posts/basic-topology-note-2/fig_27.png)

$f,g$ differ $\Rightarrow$ $\pi_1(Y,f(x_0))$ and $\pi_1(Y,g(x_0))$ are in general different $\Downarrow$ we may need to change the basepoint, up to an isomorphism.

![Figure 28](/posts/basic-topology-note-2/fig_28.png)

Let $w(t)=H(x_0,t)$. Then $w(t)$ is a path from $f(x_0)$ to $g(x_0)$, and $\beta_w$ gives the pushforward isomorphism, so $g_*=\beta_w\circ f_*$, i.e. the diagram on the right commutes. Let us prove this.

We must show that $\forall\,[\alpha]\in\pi_1(X,x_0)$, $g_*([\alpha])\overset{?}{=}\beta_w\circ f_*([\alpha])$, i.e.

$$
g\circ\alpha\simeq_p w^{-1}*(f\circ\alpha)*w ,
$$

that is, prove that these two loops are homotopic rel endpoints.

![Figure 29](/posts/basic-topology-note-2/fig_29.png)

*Labels: 构造方法 = construction method.*

$[\alpha]\in\pi_1(X,x_0)$, and $\alpha$ is a path in $X$, $\alpha:[0,1]\to X$ ($s$: path time).

![Figure 30](/posts/basic-topology-note-2/fig_30.png)

$$
Q(s,t)=\big(\alpha(s),t\big),
$$

$$
(H\circ Q)\circ a=w=(H\circ Q)\circ d,\qquad (H\circ Q)\circ b=f\circ\alpha,\qquad (H\circ Q)\circ c=g\circ\alpha .
$$

$I\times I$ is convex $\Rightarrow$ $b*d\simeq_p a*c$ (there is a straight-line homotopy). Composing this straight-line homotopy with $(H\circ Q)$ gives a path homotopy in $Y$, i.e.

$$
(H\circ Q)(b*d)\simeq_p(H\circ Q)(a*c),\quad\text{that is}\quad (f\circ\alpha)*w\simeq_p w*(g\circ\alpha),
$$

so $w^{-1}*(f\circ\alpha)*w\simeq_p g\circ\alpha$. This directly uses the homotopy induced from the straight-line homotopy of $I\times I$.

![Figure 31](/posts/basic-topology-note-2/fig_31.png)

*Labels: 则 = then; 交换： = commutes:.*

> **【Definition (topological group)】**
>
> $G$ is called a **topological group** if $G$ is a topological space and $G$ carries a group structure, i.e. a group multiplication $m:G\times G\to G$, an identity $e\in G$, and an inverse $G\xrightarrow{(\cdot)^{-1}}G$; the group structure must be compatible with the topology, i.e. $m:G\times G\to G$ is continuous, and the inversion map $(\cdot)^{-1}:G\to G$ is also continuous.

**Example 10**　 $S^1=\{z\in\mathbb C\mid|z|=1\}$ with complex multiplication $\rightsquigarrow$ the group $S^1$; $S^1$ gets the subspace topology from $\mathbb R^2$. In sum, $S^1$ is a topological group.

> **【Thm: the fundamental group of a topological group is always abelian】**
>
> Let $G$ be a topological group. Then $\pi_1(G,e)$ is abelian.

*Proof.* We must show that $\forall\,[\alpha],[\beta]\in\pi_1(G,e)$, always $[\alpha]*[\beta]=[\beta]*[\alpha]$.

$\alpha:[0,1]\to G$ is a continuous map, $\alpha(0)=\alpha(1)=e$.

Use $\alpha$ to give a homotopy $H:\mathrm{Id}_G\simeq\mathrm{Id}_G$, where the two $\mathrm{Id}_G$ at the ends are "right multiplication by $\alpha(0)$" and "right multiplication by $\alpha(1)$" respectively; then there is the homotopy: right multiplication by $\alpha(t)$.

![Figure 32](/posts/basic-topology-note-2/fig_32.png)

*Labels: 单位元 = identity.*

$H:G\times I\to G$ is $H(g,t)=m\big(g,\alpha(t)\big)=g\cdot\alpha(t)$. Or, formally, $H$ is the composite

$$
G\times I\xrightarrow{\ \mathrm{id}_G\times\alpha\ }G\times G\xrightarrow{\ m\ }G,\qquad (g,t)\mapsto\big(g,\alpha(t)\big)\mapsto g\cdot\alpha(t).
$$

So $H$ is continuous, with $H(\cdot,0)=\mathrm{Id}_G$ and $H(\cdot,1)=\mathrm{Id}_G$. This induces group homomorphisms and a change-of-basepoint isomorphism:

![Figure 33](/posts/basic-topology-note-2/fig_33.png)

$w=H(e,t)=e\cdot\alpha(t)=\alpha(t)$, $\beta_w=\beta_\alpha$. Since the diagram above commutes, $\forall\,[\gamma]\in\pi_1(G,e)$ we have $[\gamma]=[\alpha^{-1}*\gamma*\alpha]$. Multiplying on the left by $\alpha$ $\Rightarrow$ $[\alpha*\gamma]=[\gamma*\alpha]$. Since $\alpha,\gamma$ are arbitrary, $\pi_1(G,e)$ is abelian. $\square$

**Homeomorphism** $X\cong Y$: $\exists$ continuous maps $f:X\to Y$, $g:Y\to X$ s.t. $g\circ f=\mathrm{Id}_X$, $f\circ g=\mathrm{Id}_Y$.

> **【Definition (homotopy equivalence)】**
>
> Topological spaces $X$ and $Y$ are called **homotopy equivalent**, written $X\simeq Y$, if $\exists$ continuous maps $f:X\to Y$, $g:Y\to X$, now written in terms of homotopy: $g\circ f\simeq\mathrm{id}_X$ and $f\circ g\simeq\mathrm{id}_Y$. Such an $f$ is called a homotopy equivalence from $X$ to $Y$, and $g$ is called a **homotopy inverse** of $f$.

**The category Top**: objects are topological spaces $X,Y,\dots$; morphisms are $\mathrm{Hom}_{\mathrm{Top}}(X,Y)=C(X,Y)$.

Recall: $C(X,Y)$ carries an equivalence relation (homotopy $\sim$), and $[X,Y]=C(X,Y)/\!\sim$ is the set of mapping classes.

To prove: composition of maps descends to mapping classes. If $f_0\simeq f_1:X\to Y$ and $g_0\simeq g_1:Y\to Z$ $\Rightarrow$ $g_0\circ f_0\simeq g_1\circ f_1:X\to Z$. From this we can define

$$
[X,Y]\times[Y,Z]\xrightarrow[\text{composition}]{\ \circ\ }[X,Z],\qquad([f],[g])\longmapsto[g\circ f].
$$

We can define the "**homotopy category**" $\mathcal H$ = Homotopy of topological spaces: objects are topological spaces; morphisms are mapping classes $\mathrm{Hom}_{\mathcal H}(X,Y)=[X,Y]$.

What are the isomorphisms in $\mathcal H$? $X,Y\in\mathrm{Obj}(\mathcal H)$ are called isomorphic if $\exists\,f\in\mathrm{Hom}_{\mathcal H}(X,Y)=[X,Y]$ and $g\in\mathrm{Hom}_{\mathcal H}(Y,X)=[Y,X]$ such that

$$
f\circ g=\mathrm{Id}_Y\in\mathrm{Hom}_{\mathcal H}(Y,Y),\qquad g\circ f=\mathrm{Id}_X\in\mathrm{Hom}_{\mathcal H}(X,X).
$$

So an isomorphism in $\mathcal H$ (the homotopy category) is exactly a homotopy equivalence.

> **【Claim: homotopy equivalent topological spaces have isomorphic fundamental groups】**
>
> Let $f:X\to Y$ be a homotopy equivalence. Then $\forall x_0\in X$, $f_*:\pi_1(X,x_0)\to\pi_1\big(Y,f(x_0)\big)$ is a group isomorphism.

*Proof.* Since $X,Y$ are homotopy equivalent, $\exists$ a continuous $g:Y\to X$ s.t.

$$
g\circ f\simeq \mathrm{Id}_X\quad\text{and}\quad f\circ g\simeq \mathrm{Id}_Y .
$$

For convenience, call the earlier

![Figure 34](/posts/basic-topology-note-2/fig_34.png)

"a homotopy gives a **natural transformation**", i.e. the **homotopy invariance theorem for the fundamental group**:

spaces $X$; groupoids $\pi_{\le1}X$.

maps; functors.

homotopies; natural transformations.

$g\circ f\simeq \mathrm{id}_X$:

![Figure 35](/posts/basic-topology-note-2/fig_35.png)

*Labels: 换基点同构 = change-of-basepoint isomorphism.*

Then $\beta_w\circ\big((g\circ f)_*\big)=\mathrm{id}\ \Rightarrow\ (g\circ f)_*=\beta_w^{-1}$ is an isomorphism, i.e.

$$
(g\circ f)_*=g_*\circ f_*\ \text{is an isomorphism}.
$$

**Fact.** Let $\alpha,\beta$ be group homomorphisms. If $\beta\circ\alpha=$ an isomorphism $\gamma$, then $\beta$ is surjective and $\alpha$ is injective. Hence

$$
\begin{aligned} g_*&:\pi_1(Y,f(x_0))\longrightarrow\pi_1(X,g\circ f(x_0)) &&\text{surjective},\\ f_*&:\pi_1(X,x_0)\longrightarrow\pi_1(Y,f(x_0)) &&\text{injective}. \end{aligned}
$$

Now look at $(X,x_0)\xrightarrow{\ f\ }(Y,f(x_0))\xrightarrow{\ g\ }\cdots$:

![Figure 36](/posts/basic-topology-note-2/fig_36.png)

$f\circ g\simeq\mathrm{id}_Y$; use the theorem $\bigstar$:

![Figure 37](/posts/basic-topology-note-2/fig_37.png)

*Labels: 换基点同构 = change-of-basepoint isomorphism.*

Likewise $f_*\circ g_*=$ an isomorphism $\Rightarrow$ $f_*$ is surjective and $g_*$ is injective. The above

$$
\begin{aligned} f_*&:\pi_1(X,gf(x_0))\longrightarrow\pi_1(Y,fgf(x_0)) &&\text{surjective},\\ g_*&:\pi_1(Y,f(x_0))\longrightarrow\pi_1(X,gf(x_0)) &&\text{injective}. \end{aligned}
$$

Combining these $\Rightarrow$ $g_*$ is an isomorphism. Q.E.D. $\square$

---

Too many DDLs, lots going on around me, I'm lost about the future, I'm so bad at this

---

## 1　The fundamental group

*20201201*

$\pi_1(X,x_0)=\{x_0\text{ (closed loops)}\}/\text{homotopy rel endpoints}$ is a topological invariant; in fact it is a homotopy-equivalence invariant.

Homotopy equivalence $\iff$ $\exists\, g:Y\to X$ s.t. $g\circ f\simeq\mathrm{id}_X$, $f\circ g\simeq\mathrm{id}_Y$; then it induces an isomorphism $f_*:\pi_1(X,x_0)\to\pi_1(Y,f(x_0))$.

**Q. A concrete example?**

**Example 11**　 Let $X\subset\mathbb{R}^n$ be a convex subset; any two paths in $X$ have a straight-line homotopy between them $\Downarrow$

$$
\pi_1(X,x_0)=\{[e_{x_0}]\}=\{e\}\quad\text{trivial group}.
$$

**Example 12**　 $S^1=\{z\in\mathbb{C}\mid |z|=1\}$, with basepoint $x_0=1\in\mathbb{C}$.

> **【Thm】**
>
> $\pi_1(S^1,x_0)\cong\mathbb{Z}$. Here $\mathbb{Z}$ denotes the additive group of integers: the group operation $=$ addition, the identity $=0$, and the inverse of $a$ $=-a$.

The "winding number" completely describes the homotopy classes of loops rel endpoints.  
**Q:** How do we define the winding number of a homotopy class of loops rel endpoints?

**Method 1:** Each time the loop passes $x_0$, record the orientation by assigning "$\pm1$", then add up all the assigned values. This requires the notion of "velocity" $\to$ uses differentiation $\to$ (differential topology).

![Figure 38](/posts/basic-topology-note-2/fig_38.png)

*Labels: 裁判 = referee.*

**Method 2:** "Unroll" the racetrack:

![Figure 39](/posts/basic-topology-note-2/fig_39.png)

$\mathbb{R}$ reproduces the local information near each point of $S^1$, so on $\mathbb{R}$ we can reproduce the way a loop in $S^1$, namely $\alpha$, travels, giving, on $\mathbb{R}$, a path $\tilde\alpha$. Define the winding number of $\alpha$ to be

$$
q(\alpha)=\tilde\alpha(1)-\tilde\alpha(0)\qquad\text{(algebraic topology viewpoint)}.
$$

**The relation between the two tracks:** $p:\mathbb{R}\to S^1$, $p(x)=e^{2\pi i x}$.

> **【Def (covering map)】**
>
> $p:E\to B$ is called a **covering map** if $p$ is surjective and $\forall\, b\in B$, $\exists$ an open neighborhood of $b$, $U_b$, s.t. $p^{-1}(U_b)$ is the union of a family of pairwise disjoint open sets $\{V_{b,\lambda}\}_{\lambda\in\Lambda}$, i.e.
> 
> $$p^{-1}(U_b)=\bigsqcup_{\lambda\in\Lambda}V_{b,\lambda},$$
>
> and $\forall\,\lambda\in\Lambda$, $p|_{V_{b,\lambda}}:V_{b,\lambda}\to U_b$ is a homeomorphism.
>

Schematic ($E$: total space, $B$: base space):

![Figure 40](/posts/basic-topology-note-2/fig_40.png)

*Labels: 全空间 = total space, 底空间 = base space.*

Each $p^{-1}(b)$ is called the **fiber** over $b$, denoted $F_b$.

**Example 13**　 $p:\mathbb{R}^1\to S^1$, $p(x)=e^{2\pi ix}$ is a covering map (an infinite-sheeted covering).

**Example 14**　 $p^n:S^1\to S^1$, $p^n(z)=z^n$ ($n\in\mathbb{Z}\setminus\{0\}$) is a covering map (a $|n|$-sheeted covering).

**Example 15**　 $\mathbb{C}-\{0\}\xrightarrow{\ p(z)=z^n\ }\mathbb{C}-\{0\}$, $n\in\mathbb{Z}_+$: an $n$-sheeted covering.

> **【Claim (number of sheets of a covering)】**
>
> Let $p:E\to B$ be a covering map with connected base space; suppose that for some $b_0\in B$ we have $|F_{b_0}|<+\infty$. Then $\forall\,b\in B$ we have $|F_b|=|F_{b_0}|$ (equal cardinality). $|F_{b_0}|$ is called the **number of sheets** of this covering.

*Proof.* Let $A=\{b\in B\mid \#F_b=\#F_{b_0}\}$ (with the convention $\#Y=|Y|$). Clearly $b_0\in A$; to show $A=B$ it suffices to show that $A$ is both open and closed (together with $B$ connected $\Rightarrow A=B$, which completes the proof).

1.  $A$ is open: we only need to show that each point $b\in A$ is an interior point of $A$. By definition, $\exists\,b$'s open neighborhood $V$ s.t. $p^{-1}(V)=\bigsqcup_\alpha U_\alpha$ and $p:U_\alpha\cong V$. Then $\forall\,b'\in V$, since $p:U_\alpha\cong V$,

$$
\#F_{b'}=\#F_b=\#F_{b_0}\qquad(\text{since } b\in A).
$$

So $\exists\, b\in$ open $V\subset A$, and $A$ is open (since $b$ was arbitrary).

2.  $A$ is closed: we only need to show that $A^c$ is open, with a similar proof: $\#F_{b'}=\#F_b\neq\#F_{b_0}$ (since $b\in A^c$).

Combined with $B$ connected, the nonempty set $A$ is both open and closed $\Rightarrow A=B$: $\forall\,x,y\in B$, $\#F_x=\#F_y$. $\square$

From this we can discuss the number of sheets for finite coverings with connected base space. From now on, when talking about covering maps we assume the base space is connected.

Let us discuss "reproducing in $E$ the paths of $B$" (lifting of maps).

> **【Def (lift of a map)】**
>
> A continuous map $\tilde f:X\to E$ is called a **lift** of $f:X\to B$ if $p\circ\tilde f=f$.
> 

![Figure 41](/posts/basic-topology-note-2/fig_41.png)

*Labels: 复迭 = covering.*

Schematic:

![Figure 42](/posts/basic-topology-note-2/fig_42.png)

*Labels: 道路时刻 = path time.*

**Example 16** (multivalued functions in complex analysis)　 $\sqrt{(z-a)(z-b)}$: $f(z)=(z-a)(z-b)$ is well defined.

![Figure 43](/posts/basic-topology-note-2/fig_43.png)

*Labels: 这是一个二重复迭 = this is a double covering.*

Since at $z=0$ $\sqrt{z}$ is single-valued, we may as well consider $\mathbb{C}-\{a,b\}\xrightarrow{f}\mathbb{C}-\{0\}$. $g^2=f\iff p\circ g=f$, i.e. find a lift of $f(z)$ with respect to $p(w)=w^2$.

------------------------------------------------------------------------

"Deciding whether $f$ has a lift $\tilde f$" is important! The definition of "covering map" $\longleftrightarrow$ the lifting problem has solutions locally.

Because: let $e\in p^{-1}(f(x))$, and take a basic neighborhood of $b=f(x)$, $V$, with $p^{-1}(V)=\bigsqcup_\alpha U_\alpha$. Note that $p:U_\alpha\xrightarrow{\ \cong\ }V$; writing $p|_{U_\alpha}:U_\alpha\to V$ for the homeomorphism, there is a local lift

$$
\tilde f=(p|_{U_\alpha})^{-1}\circ f.
$$

![Figure 44](/posts/basic-topology-note-2/fig_44.png)

But we find that the obstruction to lifting comes from the "large scale", from the structure of the fundamental group.

> **【Claim (paths can always be lifted)】**
>
> If $p:E\to B$ is a covering map and $\alpha:[0,1]\to B$ is a path, then $\forall\,e\in F_{\alpha(0)}$ there exists a unique lift of $\alpha$, $\tilde\alpha:I\to E$, s.t. $\tilde\alpha(0)=e$.  
> Once the starting point is fixed, a path in the base space always has a unique lift. This is obvious, so we do not prove it.

![Figure 45](/posts/basic-topology-note-2/fig_45.png)

------------------------------------------------------------------------

**Lifting of homotopies.** $H:X\times I\to B$ is a homotopy in the base space $B$. (If one side of the homotopy has a lift, then the whole homotopy has a lift.)

![Figure 46](/posts/basic-topology-note-2/fig_46.png)

> **【Thm (homotopy lifting theorem)】**
>
> If one side of a homotopy has a lift, then the whole homotopy has a lift.  
> Specifically: let $H:X\times I\to B$ be a homotopy, and suppose one side $f=H(\cdot,0)$ (the starting point of the homotopy) already has a lift $\tilde f:X\to E$. Then $H:X\times I\to B$ has a lift
> 
> $$\tilde H:X\times I\to E\quad\text{s.t.}\quad \tilde H(\cdot,0)=\tilde f$$
>
> (where $X$ is path-connected and locally path-connected).
>

![Figure 47](/posts/basic-topology-note-2/fig_47.png)

Look at each trace $H(x_0,t)=t_{x_0}(t)$: the starting point of each $\tilde H(x_0,t)$ prescribes a lift from $B$ to $E$

$$
H(x_0,0)\xrightarrow{\ \text{unique correspondence}\ }\tilde H(x_0,0);
$$

Using the claim that "paths always have lifts", we get

$$
H(x_0,t)\xrightarrow{\ \text{unique correspondence}\ }\tilde H(x_0,t).
$$

Then gluing together the various $\{\tilde H(x_0,t)\}_{x_0\in X}$ uniquely determines the lift of $H$, $\tilde H$.

Written out explicitly: the path $\alpha_x=H(x,\cdot)$ (the trace, with "$\cdot$" the homotopy time) has a unique lift starting at $\tilde f(x)$, $\tilde\alpha_x:I\to E$, with starting point $\tilde\alpha_x(0)=\tilde f(x)$. For all $x\in X$, define

$$
\tilde H:X\times I\to E,\qquad \tilde H(x,t)=\tilde\alpha_x(t)\qquad\text{(this constructs }\tilde H\text{)}.
$$

Clearly (the conditions are satisfied)

$$
\tilde H(x,0)=\tilde\alpha_x(0)=\tilde f(x),\qquad p\circ\tilde H(x,t)=p(\tilde\alpha_x(t))=\alpha_x(t)=H(x,t).
$$

The relatively hard part: carefully proving that $\tilde H$ is continuous.

**Summary.**

1.  Paths always have lifts; once the starting point of the lift is fixed, the lift is uniquely determined.

2.  If, for a homotopy $H:f\to g$, one side $H(x,0)=f(x)$ has a lift $\tilde f(x)$, then by ① the corresponding $H$ has a lift $\tilde H$.

> **【Thm】**
>
> $\pi_1(S^1,x_0)\cong\mathbb{Z}$ (the additive group of integers).

*Proof.* Define the winding number

$$
q:\pi_1(S^1,x_0)\longrightarrow\mathbb{Z},\qquad q([\alpha])=\tilde\alpha(1)-\tilde\alpha(0),
$$

where $\tilde\alpha$ is a lift of $\alpha$, and the covering used here is $p:\mathbb{R}\to S^1$, $p(x)=e^{2\pi i x}$.

① **Verify that $q$ is well defined, independent of the choices of $\alpha$ and $\tilde\alpha$.**

(1.1) Independence of the lift. Suppose $\tilde\alpha,\hat\alpha$ are both lifts of $\alpha$. Note that $\hat\alpha-\hat\alpha(0)+\tilde\alpha(0)$ (where $\hat\alpha(0),\tilde\alpha(0)\in\mathbb{Z}$) is also a lift of $\alpha$, call it $\gamma$ (because shifting by an integer changes nothing under the covering $p(x)=e^{2\pi ix}$). And $\gamma(0)=\tilde\alpha(0)$, the same starting point. By uniqueness of path lifting $(\gamma=\tilde\alpha)$, we get $\gamma(1)=\tilde\alpha(1)$, i.e.

$$
\hat\alpha(1)-\hat\alpha(0)+\tilde\alpha(0)=\tilde\alpha(1)\ \Longrightarrow\ \hat\alpha(1)-\hat\alpha(0)=\tilde\alpha(1)-\tilde\alpha(0).
$$

The definition of the winding number $q$ does not depend on the choice of lift.

(1.2) $q([\alpha])$ is independent of the choice of $\alpha$ ("path classes" also have lifts). Let $[\alpha]=[\beta]$; we show that using $\alpha$ or $\beta$ to define $q$ gives the same result. For $\alpha$ choose a lift $\tilde\alpha$. Since $\alpha\underset{\text{path}}{\simeq}\beta$, $\exists$ a homotopy rel endpoints $H:\alpha\simeq\beta$. By the homotopy lifting theorem, $H$ can be lifted to $\tilde H$, and then $\tilde\beta=\tilde H(\cdot,1)$ is a lift of $\beta$ (one side $H(\cdot,0)=\alpha$ already has the lift $\tilde\alpha$, so $\tilde H$ is unique).

![Figure 48](/posts/basic-topology-note-2/fig_48.png)

*Labels: 中 = in.*

Since $H$ is a homotopy rel endpoints $\Rightarrow$ the left and right sides of $H$ are constant paths $\Rightarrow$ $\tilde\beta(0)=\tilde\alpha(0)$, $\tilde\beta(1)=\tilde\alpha(1)$ (the lift of a constant path is a constant path). Thus

$$
q([\alpha])=\tilde\alpha(1)-\tilde\alpha(0)=\tilde\beta(1)-\tilde\beta(0).
$$

Hence $q([\alpha])$ is independent of the choice of $\alpha$.

② **$q:\pi_1(S^1,x_0)\to\mathbb{Z}$ is a group homomorphism**, i.e.

$$
q([\alpha]*[\beta])\overset{?}{=}q([\alpha])+q([\beta]).
$$

$\alpha$ has a lift $\tilde\alpha$ and $\beta$ has a lift $\tilde\beta$; $\alpha*\beta$ and $[\alpha]*[\beta]$ are easy to concatenate, but $\tilde\alpha,\tilde\beta$ are not.

![Figure 49](/posts/basic-topology-note-2/fig_49.png)

*Labels: 平移 = translate, 首尾相连 = connected end to end.*

Let

$$
\tilde\gamma=\tilde\alpha*\big(\tilde\beta-\tilde\beta(0)+\tilde\alpha(1)\big),
$$

where $\tilde\beta-\tilde\beta(0)+\tilde\alpha(1)$ is also a lift of $\beta$ (translating by an integer changes nothing under the covering $p(x)=e^{2\pi ix}$). Then $p\circ\tilde\gamma=\alpha*\beta$ $\Rightarrow$

$$
\begin{aligned} q([\alpha*\beta])=q([\alpha]*[\beta])&=\tilde\gamma(1)-\tilde\gamma(0)\qquad\text{(independent of the choice of lift)}\\ &=\big(\tilde\beta-\tilde\beta(0)+\tilde\alpha(1)\big)(1)-\big(\tilde\beta-\tilde\beta(0)+\tilde\alpha(1)\big)(0)\\ &=q([\alpha])+q([\beta]). \end{aligned}
$$

(The identity is preserved as well.)

③ **Is $q$ injective?** If $q([\alpha])=0$, then $[\alpha]=e\in\pi_1(S^1,x_0)$:

$$
0=q([\alpha])=\tilde\alpha(1)-\tilde\alpha(0)\ \Rightarrow\ \tilde\alpha\ \text{has coinciding start and end points}\quad(\tilde\alpha\ \text{is, for}\ \alpha\ \text{, a lift}).
$$

$\mathbb{R}$ is convex $\Rightarrow$ $\tilde\alpha$ and $c_{\tilde\alpha(0)}$ have a straight-line homotopy $\tilde H$, and this homotopy fixes the endpoints (and $\tilde\alpha(0)=\tilde\alpha(0)=\tilde\alpha(1)$)

$$
\Rightarrow\ p\circ\tilde H\ \text{is a homotopy in}\ S^1\ \text{, giving}\ p\circ\tilde\alpha\underset{\text{rel endpoints}}{\simeq}p\circ c_{\tilde\alpha(0)} \ \Rightarrow\ \alpha\underset{\text{path}}{\simeq}\text{constant path}\ \Rightarrow\ [\alpha]=e\in\pi_1(S^1,x_0).
$$

④ **Is $q$ surjective?** (Pick a point in the "image set".) $\forall\,n\in\mathbb{Z}$, take $\alpha_n(t)=e^{2\pi i n t}$, with lift $\tilde\alpha_n(t)=nt$,

$$
q([\alpha_n])=\tilde\alpha_n(1)-\tilde\alpha_n(0)=n .
$$

For $n$ positive the loop is counterclockwise; for $n$ negative, clockwise. $\square$

**Fundamental theorem of algebra.** A polynomial of degree $n$ ($n\ge1$) with complex coefficients always has a root.

------------------------------------------------------------------------

## 1.　$\pi_1(S^1,1)\cong\mathbb{Z}$

*20201208*

$\pi_1(S^1,1)\cong\mathbb{Z}$, the additive group of integers; the covering map is $p:\mathbb{R}\to S^1\subset\mathbb{C}$, $p(x)=e^{2\pi ix}$.

This isomorphism comes from the winding number

$$
q:\pi_1(S^1,1)\xrightarrow{\ \cong\ }\mathbb{Z},\qquad [\alpha]\mapsto\tilde\alpha(1)-\tilde\alpha(0).
$$

Path class representatives: $\alpha_n(t)=e^{2\pi i n t}$.

![Figure 50](/posts/basic-topology-note-2/fig_50.png)

*Labels: 复迭 = covering.*

**Example 17**　 (1920) the Brouwer fixed point Thm.

> **【Brouwer fixed point theorem】**
>
> Every map from the $n$-dimensional ball $D^n=\{(x_1,\dots,x_n)\mid \sum x_i^2\le1\}$ to itself, $f:D^n\to D^n$, must have a fixed point.

*Proof.* By contradiction. Suppose $f(x)\neq x$, $\forall\,x\in D^n$.

Similarly, to describe the difference between $f(x)$ and $x$, define $g:D^n\to\partial D^n=S^{n-1}$, where $g(x)$ is defined as the unique intersection point of the ray $\overrightarrow{f(x)\,x}$ with $\partial D^n$. Since $f(x)$ is continuous, $g(x)$ is continuous (one can write down an analytic expression for $g$), using

$$
\begin{cases} g(x)-f(x)=\lambda\,(x-f(x)),\\ |g(x)|^2=1 .\end{cases}
$$

Review (the one-dimensional case): for continuous $f:[0,1]\to[0,1]$, to see that $\exists\,f(x)=x$, take $g(x)\equiv f(x)-x$, the difference between $f(x)$ and $x$.

![Figure 51](/posts/basic-topology-note-2/fig_51.png)

**Summary.** By the assumption that $f:D^n\to D^n$ has no fixed point $\Rightarrow$ $\forall\,x\in\partial D^n$ we have $g(x)=x$, because when $x$ lies on $\partial D^n$, the intersection point of the ray $\overrightarrow{f(x)\,x}$ with $\partial D^n$ must be $x$. $\square$

> **【Def (retraction)】**
>
> For $A\subset X$, a map $r:X\to A$ is called a **retraction** if $r|_A:A\to A=\mathrm{id}_A$.

Now we show: there is no retraction from $D^n$ to $\partial D^n$ (which completes the proof of the Brouwer Thm).

By contradiction: suppose $\exists$ a retraction $r:D^n\to\partial D^n$,

![Figure 52](/posts/basic-topology-note-2/fig_52.png)

*Labels: 拓扑 = topology, 同构 = isomorphism, 群 = group.*

- For $n=2$: $\pi_1(S^{n-1},1)\cong\mathbb{Z}$, $\pi_1(D^n,1)\cong\{e\}$, which is impossible!

- For $n>2$: $\pi_1(S^{n-1},1)\cong\{e\}$, so this argument fails.

**General $n$**: use the $(n-1)$-th homology group $H_{n-1}(\cdot)$,

![Figure 53](/posts/basic-topology-note-2/fig_53.png)

*Labels: 矛盾 = contradiction.*

The higher-dimensional Brouwer theorem is proved with more advanced functors.

------------------------------------------------------------------------

> **【Fundamental theorem of algebra】**
>
> A one-variable polynomial of nonzero degree with complex coefficients, $p(z)=a_0+a_1z+\dots+a_nz^n$, always has a complex root $z\in\mathbb{C}$. (We may assume it is monic: $z^n+a_{n-1}z^{n-1}+\dots+a_0$.)

*Proof.* By contradiction. Suppose $p(z)\neq0$, $\forall\, z\in\mathbb{C}$.

$$
\hat p:\ \mathbb{C}\xrightarrow{\ p\ }\mathbb{C}\setminus\{0\}\xrightarrow[\ r(w)=w/|w|\ ]{\ \text{retract } r\ }S^1,\qquad \mathbb{C}\setminus\{0\}\cong\text{cylinder}.
$$

![Figure 54](/posts/basic-topology-note-2/fig_54.png)

*Labels: 边界 = boundary, 圆盘 = disk.*

Then $\hat p:\mathbb{C}\to S^1$, and $\hat p|_{C_R}$ maps $C_R$ into $S^1$. It can also be viewed as

![Figure 55](/posts/basic-topology-note-2/fig_55.png)

*Labels: 含入 = inclusion.*

$(\hat p|_{C_R})_*$ is the zero homomorphism.

There is a homotopy $H:C_R\times[0,1]\to S^1$,

$$
H(z,t)=\frac{z^n+t\,(a_{n-1}z^{n-1}+\cdots)}{\big|z^n+t\,(a_{n-1}z^{n-1}+\cdots)\big|}.
$$

To prove the denominator is nonzero (on $C_R$ we have $|z|=R$):

$$
\begin{aligned} \frac{\text{denominator}}{R^n}&=\frac{|z^n|}{R^n}\,\Big|1+t\Big(\frac{a_{n-1}}{z}+\frac{a_{n-2}}{z^2}+\cdots\Big)\Big| =\Big|1+t\Big(\frac{a_{n-1}}{z}+\frac{a_{n-2}}{z^2}+\cdots\Big)\Big|\\ &\ge 1-t\Big(\frac{|a_{n-1}|}{R}+\cdots\Big)\qquad\text{(triangle inequality)}\\ &\ge 1-\Big(\frac{|a_{n-1}|}{R}+\cdots\Big). \end{aligned}
$$

$\exists\,R$ large enough s.t. $1-\big(\frac{|a_{n-1}|}{R}+\cdots\big)>0$, which guarantees the denominator is not $0$, so $H$ is well defined.

$$
H(\cdot,0)\ \text{map:}\ H(z,0)=\frac{z^n}{|z^n|}\equiv q(z),\qquad H(z,1)=\hat p(z).
$$

So $H:q\simeq\hat p$, and by the homotopy invariance theorem:

![Figure 56](/posts/basic-topology-note-2/fig_56.png)

*Labels: 换基点同构 = change-of-basepoint isomorphism.*

$\square$

The most important method for computing $\pi_1$: Van Kampen.

## 2　A Brief Look at the Language of Group Theory

> **【Def (subgroup)】**
>
> Let $G$ be a group. If $H\subset G$ satisfies $e_G\in H$ and the elements of $H$ are closed under the multiplication of $G$ and under taking inverses, then $H$ is called a **subgroup**, written $H< G$.


> **【Def (coset)】**
>
> If $H< G$, use $H$ to give, on $G$, an equivalence relation $\overset{H}{\sim}$:
> 
> $$g_1\overset{H}{\sim}g_2\iff\exists\,h\in H\ \text{s.t.}\ g_2=hg_1 .$$
>

This is indeed an equivalence relation: ① reflexive: $g\overset{H}{\sim}g$, because $e\in H$ and $g=eg$; ② symmetric: if $g_1\overset{H}{\sim}g_2$ then $g_1=hg_2$, and then $g_2=h^{-1}g_1$; ③ transitive: $g_1\overset{H}{\sim}g_2,\ g_2\overset{H}{\sim}g_3\Rightarrow g_1\overset{H}{\sim}g_3$.

Now consider quotienting by $\overset{H}{\sim}$:

$$
[g]=\{hg\mid\forall\,h\in H\}\equiv Hg,
$$

called the **right coset** (represented by $g$) of $H$. The set of all such equivalence classes $\Rightarrow\{[g]\}=G/\overset{H}{\sim}=H\backslash G$.

Similarly, one can define the **left coset**: $[g]_L=\{gh\mid h\in H\}=gH$, called the left coset (given by $g$) of $H$. The set of all such equivalence classes $\Rightarrow\{[g]_L\}=G/\overset{L}{\sim}=G/H$.

> **【Definition (normal subgroup)】**
>
> A subgroup of $G$, namely $H$, is called a **normal subgroup** of $G$ if $\forall\,h\in H$, $g\in G\Rightarrow g^{-1}hg\in H$ ($H$ is closed under conjugation), written $H\lhd G$. Equivalently, $g^{-1}Hg=H$ (in coset notation), or $Hg=gH$.

If $H\lhd G$, then the left and right cosets of $H$ coincide: $\forall\,g$ we have $gH=Hg$. Because $g^{-1}Hg=H$, multiplying on the left by $g$ gives $Hg=gH$.

If $H\lhd G$, then $G/H=H\backslash G$ naturally carries a group structure, defined concretely as follows (taking right cosets as an example): define the coset product

$$
(Hg_1)\cdot(Hg_2)\overset{?}{=}H(g_1g_2).
$$

We show: if $Hg_1=Hg_1'$ and $Hg_2=Hg_2'$, then $(Hg_1')\cdot(Hg_2')=H(g_1'g_2')$, consistent with the above. <u>This needs $H$ to be normal</u>:

$$
g_1'=h_1g_1\ (\exists\,h_1\in H),\quad g_2'=h_2g_2\ (\exists\,h_2\in H)\ \Rightarrow\ g_1'g_2'=h_1g_1h_2g_2 .
$$

From $g_1H=Hg_1$ we get $g_1h_2\in Hg_1\Rightarrow\exists\,h$ with $g_1h_2=hg_1$, so

$$
g_1'g_2'=h_1(g_1h_2)g_2=h_1(hg_1)g_2\ \Rightarrow\ Hg_1'g_2'=Hg_1g_2 .
$$

A group structure can thus be defined on cosets.

> **【Summary (quotient group)】**
>
> For $H\lhd G$, there is a multiplication on $H\backslash G=G/H$ (one can also define the inverse $(Hg)^{-1}=H(g^{-1})$ and the identity $He=H$). That is, $H\backslash G$ is a group, called the **quotient group** of $G$ by the normal subgroup $H$ (denoted $G/H$).

The quotient group $G/H$ "kills every element of $H$", forcibly identifying the elements of $H$ with the identity $e$:

$$
hg=eg=g .
$$

Along with this, $hg$ is identified with $g$, and $gh$ is identified with $g$.

![Figure 57](/posts/basic-topology-note-2/fig_57.png)

*Labels: 正规子群 = normal subgroup, 强行等同 = forcibly identify.*

Going further, let $S\subset G$ be a subset; we want to quotient out the elements in $S$. Define

$$
\langle S\rangle=S\ \text{generated subgroup}=G\ \text{: subgroup containing}\ S\ \text{, the smallest one} =\{s_1^{\pm1}s_2^{\pm1}\cdots s_t^{\pm1}\mid t\ge0,\ s_i\in S\},
$$

It must contain all the elements and their inverses, and the identity ($t=0$): $S\subset\langle S\rangle$, $S^{-1}\subset\langle S\rangle$.

$$
[S]=S\ \text{generated normal subgroup}=G\ \text{: normal subgroup containing}\ S\ \text{, the smallest one}
$$

$$
=\Big\{(g_1^{-1}s_1^{\pm}g_1)(g_2^{-1}s_2^{\pm}g_2)\cdots(g_t^{-1}s_t^{\pm}g_t)\ \Big|\ t\ge0,\ g_1,\dots,g_t\in G,\ s_1,\dots,s_t\in S\Big\},
$$

$S\subset[S]$, $S^{-1}\subset[S]$, $g^{-1}[S]g=[S]\Rightarrow g^{-1}s^{\pm}g\in[S]$.

For a subset $S\subset G$: quotienting out $S$ $\Rightarrow$ quotient out all $g^{-1}s^{\pm}g$ ($\forall\,g\in G$, $\forall\,s\in S$) $\Rightarrow$ quotient out $[S]$. So the statement "quotient out $S$" means $G/[S]$.

$\pi_1(X_1\vee X_2)=\,?$ The fundamental group of a "wedge".

Elements of the form of finite strings made of alternating elements of $\pi_1(X_1)$ and $\pi_1(X_2)$

$$
[\alpha_1][\alpha_2]\cdots[\alpha_k],
$$

where adjacent $[\alpha_i]$'s represent elements of the fundamental groups of $X_1,X_2$ ($[\alpha_1]\in\pi_1(X_1)$, $[\alpha_2]\in\pi_1(X_2)$). (If $[\alpha_i],[\alpha_{i+1}]\in\pi_1(X_1)$, they can be multiplied into a single element.)

In topology, $X_1$ and $X_2$ are glued at the point $x_0$:

![Figure 58](/posts/basic-topology-note-2/fig_58.png)

This is the "wedge sum at a point", written $X_1\vee X_2$, the "joined" space.  
One can take a "walk" in $X_1$, then take a "walk" in $X_2$.

In group theory:

> **【Def (free product of groups)】**
>
> Let $G_1,G_2$ be two groups. Define a new group $G_1*G_2$ as follows:
>
> - **Word**: a finite-length string made of elements of $G_1\cup G_2$ arranged from left to right, of the form $s_1s_2s_3s_4\cdots s_k$, $s_i\in G_1\cup G_2$. (No reduction has been introduced yet, so $s_i,s_{i+1}$ may belong to the same $G_j$.)
>
> - **Reduced word**: ① if $\exists\,s_i,s_{i+1}$ belonging to the same $G_j$, multiply $s_i,s_{i+1}$ (with the multiplication of $G_j$), reducing $s_1s_2\cdots s_is_{i+1}\cdots s_n$ to $s_1s_2\cdots s_*\cdots s_n$; ② if $\exists\,s_i\in G_j$ is the identity, delete it. A word that cannot be reduced any further is called a "reduced word".
>
> Define $G_1*G_2=\{\text{all reduced words}\}$.

How do we show that $G_1*G_2$ carries a group structure? For $w_1,w_2\in G_1*G_2$, define $w_1\circ w_2=w_1w_2$ placed side by side, then use the reduction rules to turn it into a reduced word.

**Thm** (the multiplication above is associative) (not easy). #

Next find the "identity", namely the empty reduced word. Then find the "inverse": for $w=s_1s_2\cdots s_n$, $w^{-1}=s_n^{-1}\cdots s_2^{-1}s_1^{-1}$.

------------------------------------------------------------------------

**Example 18**　 $\mathbb{Z}$ (the additive group of integers) is $\mathbb{Z}=\{0,\pm1,\pm2,\cdots\}$, with group multiplication being addition. And $\mathbb{Z}$ is also isomorphic to $\{a^0,a^{\pm1},a^{\pm2},\cdots\}$, with group multiplication being multiplication. $\mathbb{Z}$ is called the infinite cyclic group; when writing free products, we use the latter notation for $\mathbb{Z}$:

$$
\mathbb{Z}*\mathbb{Z}=\{a_1^x\mid x\in\mathbb{Z}\}*\{a_2^y\mid y\in\mathbb{Z}\} =\{\text{words of the form } a_1^{x_1}a_2^{y_1}a_1^{x_2}a_2^{y_2}\cdots a_1^{x_t}a_2^{y_t}\ \text{, reduced}\},
$$

denoted $F_2$, where $F\to$ "free".

Generalizing to

$$
F_n=\mathbb{Z}*\cdots*\mathbb{Z}=\{a_1^{\square}\}*\{a_2^{\square}\}*\{a_3^{\square}\}*\cdots*\{a_n^{\square}\} =\{\text{powers of } a_1,\dots,a_n \text{ , as reduced words}\}=\langle a_1a_2\cdots a_n\rangle,
$$

called the **free group** generated by $a_1,\dots,a_n$.

We also want to <u>quotient out</u> finitely many reduced words in $F_n$

$$
r_1=a_{i_1}^{x_{i_1}}a_{i_2}^{x_{i_2}}\cdots a_{i_t}^{x_{i_t}},\quad r_2=a_{j_1}^{x_{j_1}}\cdots,\quad r_3=\cdots
$$

> **【Finitely presented group】**
>
> We obtain the quotient group
> 
> $$F_n\big/[\{r_1,\dots,r_q\}]\ \overset{\text{denoted}}{=}\ \langle a_1,\dots,a_n\mid r_1,r_2,\dots,r_q\rangle ,$$
>
> with $a_1,\dots,a_n$ the generators and $r_1,\dots,r_q$ the relations quotiented out; it is called a **finitely presented group**.
>

To "read" $\langle a_1,\dots,a_n\mid r_1,\dots,r_q\rangle=F_n$: forcibly set $r_i=$ identity $=$ take the generators $a_1,\dots,a_n$ and then require them to satisfy the relations / equations given by the $r_i$.

**Example 19**　 $\langle a\mid a^2\rangle=\{a^0,a^1\}=\mathbb{Z}/2\mathbb{Z}$.

**Example 20**　 $\langle a,b\mid aba^{-1}b^{-1}\rangle=\langle a,b\ \text{as generators}\mid\text{adding one constraint } aba^{-1}b^{-1}=e\iff ab=ba\rangle=\mathbb{Z}\times\mathbb{Z}$ (Cartesian product).

------------------------------------------------------------------------

## 1　The Van Kampen Thm

*20201215*

**Q:** If $X$ is glued together from some basic pieces, what is $\pi_1(X)=\,?$

Concretely: $U_1,U_2$ are two open sets with $U_1\cup U_2=X$, the basepoint $x_0\in U_1\cap U_2$, and $U_1\cap U_2$ is path-connected (independent of the choice of $x_0$).

Let us use $\pi_1(U_1)$ and $\pi_1(U_2)$ to express $\pi_1(U_1\cup U_2)$. Write $U_1\cap U_2=V$.

![Figure 59](/posts/basic-topology-note-2/fig_59.png)

Roughly: $U_1\xrightarrow{\text{inclusion } i_1}X\xleftarrow{\text{inclusion } i_2}U_2$, with $i_1|_{U_1\cap U_2}=i_2|_{U_1\cap U_2}$; identify (in $U_1$) $V$ with (in $U_2$) $V$.

![Figure 60](/posts/basic-topology-note-2/fig_60.png)

Guess: $\pi_1(X,x_0)=$ merge $\pi_1(U_1,x_0)$ and $\pi_1(U_2,x_0)$, without distinguishing the one in $\pi_1(U_1,x_0)$, $\pi_1(V)$, from the one in $\pi_1(U_2,x_0)$, $\pi_1(V)$. In the category Group, $G_1*G_2$ is exactly the "merging" of groups.

> **【Thm (Van Kampen)】**
>
> $X=U_1\cup U_2$, where each $U_i$ is open in $X$ ($\forall\,i$) and $U_1\cap U_2$ is path connected. Then
> 
> $$\pi_1(X,x_0)=\pi_1(U_1,x_0)*\pi_1(U_2,x_0)\Big/\ \forall\,[\alpha]\in\pi_1(V,x_0)\ \text{we have}\ (j_1)_*[\alpha]=(j_2)_*[\alpha].$$
>

![Figure 61](/posts/basic-topology-note-2/fig_61.png)

The "legal" way of writing it:

$$
\pi_1(X,x_0)=\pi_1(U_1,x_0)*\pi_1(U_2,x_0)\Big/\big((j_1)_*[\alpha]\big)^{-1}\big((j_2)_*[\alpha]\big),
$$

so

$$
\pi_1(X,x_0)=\pi_1(U_1,x_0)*\pi_1(U_2,x_0)\Big/\Big[\Big\{\big((j_1)_*[\alpha]\big)^{-1}(j_2)_*[\alpha]\ \Big|\ \forall\,[\alpha]\in\pi_1(U_1\cap U_2,x_0)\Big\}\Big],
$$

where $[\,\cdot\,]$ denotes the normal subgroup generated.

------------------------------------------------------------------------

The proof is not direct.

**Grothendieck's proof.** Consider the morphisms

$$
\mathrm{Hom}_{\text{Group}}\big(\pi_1(X,x_0),G\big)=\{X\ \text{: the}\ G\text{-coverings}\}.
$$

For

$$
\mathrm{Hom}_{\text{Group}}\Big(\pi_1(U_1)*\pi_1(U_2)\Big/\big((j_1)_*[\alpha]\big)^{-1}(j_2)_*[\alpha],\ G\Big),
$$

in the <u>category of groups</u> take a $\phi_1:\pi_1(U_1)\to G$ and a $\phi_2:\pi_1(U_2)\to G$ with $\phi_1\big((j_1)_*[\alpha]\big)=\phi_2\big((j_2)_*[\alpha]\big)$, $\forall\,[\alpha]\in\pi_1(U_1\cap U_2)$:

$$
\begin{aligned} &\mathrm{Hom}_{\text{Group}}\Big(\pi_1(U_1)*\pi_1(U_2)\Big/\big((j_1)_*[\alpha]\big)^{-1}(j_2)_*[\alpha],\ G\Big)\\ &\cong\Big\{\mathrm{Hom}_{\text{Group}}\big(\pi_1(U_1),G\big)\times\mathrm{Hom}_{\text{Group}}\big(\pi_1(U_2),G\big)\ \Big|\\ &\qquad\qquad\phi_1\big((j_1)_*[\alpha]\big)=\phi_2\big((j_2)_*[\alpha]\big),\ \forall\,[\alpha]\in\pi_1(U_1\cap U_2)\Big\}\\ &=\{U_1\ \text{: a}\ G\text{-covering}\ Y_1,\ U_2\ \text{: a}\ G\text{-covering}\ Y_2\mid \text{the two}\ G\text{-coverings agree over}\ V\ \text{(identically)}\}. \end{aligned}
$$

------------------------------------------------------------------------

**Example 21**　 $\pi_1(U_1)=\langle a_1,\dots,a_s\mid\text{relations }\alpha_1,\dots,\alpha_t\rangle$ ($a_i$: generators; $\alpha_i$: the relations quotiented out, where each $\alpha_i$ is a word built from $a_1,\dots,a_s$),

$$
\pi_1(U_2)=\langle b_1,\dots,b_p\mid\text{relations }\beta_1,\dots,\beta_q\rangle,\qquad \pi_1(U_1\cap U_2)=\langle c_1,\dots,c_k\mid\text{relations }\gamma_1,\dots,\gamma_l\rangle,
$$

$$
\begin{aligned} \Rightarrow\ &\pi_1(U_1)*\pi_1(U_2)\Big/\Big[\Big\{\big((j_1)_*[w]\big)^{-1}(j_2)_*[w]\ \Big|\ \forall\,[w]\in\pi_1(U_1\cap U_2)\Big\}\Big]\\ &\cong\Big\langle a_1,\dots,a_s,b_1,\dots,b_p\ \Big|\ \alpha_1,\dots,\alpha_t,\ \beta_1,\dots,\beta_q,\ (j_1)_*c_1=(j_2)_*c_1,\ \dots\Big\rangle . \end{aligned}
$$

Quotienting out $\forall\,w\in\pi_1(V)$ makes $(j_1)_*w=(j_2)_*w$. Each $w=c_{i_1}c_{i_2}\cdots c_{i_l}$ tells us to quotient out

$$
(j_1)_*(c_{i_1})\,(j_1)_*(c_{i_2})\cdots(j_1)_*(c_{i_l})=(j_2)_*(c_{i_1})\,(j_2)_*(c_{i_2})\cdots(j_2)_*(c_{i_l}).
$$

The relations to be quotiented out that correspond to complicated words are already contained in the relations corresponding to the generators.

**Conclusion:** we only need to quotient out the relations given by the generators of $\pi_1(V)$.

------------------------------------------------------------------------

**Special cases.**

> **【Definition (simply connected)】**
>
> A space $Y$ is called **simply connected** if $Y$ is path connected and $\forall\,y_0\in Y$ we have $\pi_1(Y,y_0)\cong\{e\}$, the trivial group.

**Special case 1.** If $U_1\cap U_2$ is <u>simply connected</u>, then by Van Kampen

$$
\pi_1(X)\cong\pi_1(U_1)*\pi_1(U_2)\Big/\Big[\Big\{\big((j_1)_*(e)\big)^{-1}\big((j_2)_*(e)\big)\Big\}\Big]=\pi_1(U_1)*\pi_1(U_2).
$$

**Special case 2.** If $U_2$ is <u>simply connected</u>, then $\pi_1(U_2)=\{e\}$:

$$
\begin{aligned} \pi_1(X)&=\pi_1(U_1)*\{e\}\Big/\ \forall\,[\alpha]\in\pi_1(U_1\cap U_2),\ (j_1)_*[\alpha]=(j_2)_*[\alpha]=e\\ &=\pi_1(U_1)\Big/\ (j_1)_*[\alpha],\ \forall\,[\alpha]\in\pi_1(U_1\cap U_2)\qquad\text{(quotient out the fundamental group coming from the intersection)}, \end{aligned}
$$

$$
\pi_1(X)\cong\pi_1(U_1)\Big/\ (j_1)_*:\pi_1(U_1\cap U_2)\to\pi_1(U_1)\ \text{image}.
$$

**Example 22**　 $S^n$ ($n\ge2$) has $\pi_1(S^n)\cong\{e\}$, $\forall\,n\ge2$.

Let $U_1=S^n-\{\text{north pole }N\}$, $U_2=S^n-\{\text{south pole }S\}$ (both open); then $S^n=U_1\cup U_2$.

To use Van Kampen, first prove that $U_1\cap U_2$ is <u>path connected</u>:

$$
U_1\cap U_2\cong S^{n-1}\times(-1,1).
$$

For $n\ge2$, $S^{n-1}$ is path connected and $(-1,1)$ is path connected, so $U_1\cap U_2$ is path connected and Van Kampen applies.

![Figure 62](/posts/basic-topology-note-2/fig_62.png)

And $U_1\cong U_2\cong E^n$ have trivial fundamental groups, so

$$
\pi_1(S^n)=\pi_1(U_1)*\pi_1(U_2)\cong\{e\},
$$

hence $\pi_1(S^n)$ is the trivial group, $\forall\,n\ge2$.

> **【Summary】**
> 
> $$\pi_1(S^k)=\begin{cases}\text{trivial}, & k\neq1,\\ \mathbb Z, & k=1.\end{cases}$$
>

**Example 23** $S^1\vee S^1$　 $X=S^1\vee S^1$. Take

![Figure 63](/posts/basic-topology-note-2/fig_63.png)

Then $U_1,U_2$ are open and $U_1\cap U_2$ is path connected. Using van Kampen, we find $\pi_1(U_1\cap U_2)$ is trivial (a contractible space). And $U_1\simeq S^1$, $U_2\simeq S^1$, so

$$
\pi_1(S^1\vee S^1)=\pi_1(S^1)*\pi_1(S^1)\cong\mathbb Z*\mathbb Z.
$$

$$
\begin{gathered} \pi_1(U_1)=\{[a]^0,[a]^{\pm1},[a]^{\pm2},\cdots\},\quad [a]=[\text{loop once around the left circle}];\\ \pi_1(U_2)=\{[b]^0,[b]^{\pm1},[b]^{\pm2},\cdots\},\quad [b]=[\text{loop once around the right circle}]. \end{gathered}
$$

Then

$$
\pi_1(\infty)=\{\text{alternating }[a]^{\square}[b]^{\square}\text{ words}\}=\langle a,b\rangle=F_2(a,b).
$$
## 2　Deformation Retraction

**Review.**

- **Retraction**: $\Longleftrightarrow\ r\circ i=\mathrm{id}_A$;

- **Deformation retraction**: $\Longleftrightarrow\ r\circ i=\mathrm{id}_A,\quad i\circ r\simeq\mathrm{id}_X$.

Equivalently, there exists a homotopy $H:X\times I\to X$ with

$$
\begin{aligned} H(x,0)&=x, &&\forall x\in X,\\ H(x,1)&=i(r(x))=r(x), &&\forall x\in X,\\ H(a,1)&=r(a)=a, &&\forall a\in A\subset X. \end{aligned}
$$

$x$ moves along $H(x,\cdot)$ from $x$ to $r(x)$.

![Figure 64](/posts/basic-topology-note-2/fig_64.png)

> **[A deformation retraction is a homotopy equivalence]**
>
> A deformation retraction is clearly a homotopy equivalence:
> 
> $$r\text{ is a deformation retraction}\ \Rightarrow\ r\circ i=\mathrm{id}_A\simeq\mathrm{id}_A,\quad i\circ r\simeq\mathrm{id}_X \ \Rightarrow\ r,i\text{ are homotopy inverses of each other}\ \Rightarrow\ r\text{ and }i\text{ are both homotopy equivalences}.$$
>
> Hence for $r$, the induced maps $r_*:\pi_1(X)\to\pi_1(A)$ and $i_*:\pi_1(A)\to\pi_1(X)$ are group isomorphisms.
>

**Review.**

![Figure 65](/posts/basic-topology-note-2/fig_65.png)

*Labels: 不动 = fixed, 收缩到交点 = shrinks to the intersection point.*

$\forall y\in U_1-A$, $y$ walks along the arrow to $x_0$ in unit time.

Look again at the figure above ($x_1,x_2$ move along $H(x_i,\cdot)$ into $A$): if the points of $A$ do not move at all, this is called a **strong deformation retraction**.

**Example 24** $\mathbb R^n\setminus\{0\}$　 (Review: we once cared about $\mathbb C\setminus\{0\}\to S^1$, $z\mapsto z/|z|$, which is a deformation retraction.) Generalization: $\mathbb R^n\setminus\{0\}\to S^{n-1}$ has a deformation retraction $\boldsymbol x\mapsto \boldsymbol x/\|\boldsymbol x\|$. Then $\mathbb R^n\setminus\{0\}\simeq S^{n-1}$,

$$
\pi_1(\mathbb R^n\setminus\{\text{point }x_0\})\cong\pi_1(S^{n-1})\cong \begin{cases}\text{trivial group}, & n=3,\\ \mathbb Z, & n=2,\\ \text{trivial group}, & n=1.\end{cases}
$$

Now consider

$$
\mathbb R^n\setminus\{k\text{ points }x_1,\dots,x_k\}\simeq\underbrace{S^{n-1}\vee S^{n-1}\vee\cdots\vee S^{n-1}}_{k\text{ wedge summands}}.
$$

![Figure 66](/posts/basic-topology-note-2/fig_66.png)

*Labels: 挖去点附近向外推，远处向内收 = push outward near the removed point, pull inward far away from it.*

**Example 25** $\mathbb R^2$ with two points removed　 $\pi_1(\mathbb R^2\setminus\{\text{two points }x_0,x_1\})\cong\pi_1(S^1\vee S^1)=\langle a,b\rangle$, $a$: one loop around $x_0$, $b$: one loop around $x_1$.

![Figure 67](/posts/basic-topology-note-2/fig_67.png)

**Example 26** $\pi_1(\mathbb R^3\setminus\text{standard }S^1)$　

![Figure 68](/posts/basic-topology-note-2/fig_68.png)

*Labels: 门 = door, 扫过区域 = swept region, 挖去孔的 = with the hole removed, 球面 = sphere, 直径 = diameter.*

![Figure 69](/posts/basic-topology-note-2/fig_69.png)

*Labels: 球面 = sphere, 直径 = diameter.*

Therefore

$$
\pi_1(\mathbb R^3\setminus S^1)\cong\pi_1(S^2\vee S^1)\cong\pi_1(S^2)*\pi_1(S^1)/e\cong\mathbb Z.
$$

**Example 27** Surfaces　

> **[Def (2-manifold / surface)]**
>
> A Hausdorff space $X$ is called a **2-manifold** if $\forall x\in X$, some open neighborhood of $x$, denoted $U$, satisfies $U\cong\mathbb R^2$ or $\mathbb R^2_+$. A 2-manifold is called a **surface**.

$$
\begin{aligned} X\setminus\partial X&=\{X\text{'s interior points}\}=\{x\in X\mid x\text{ has in }X\text{ an open neighborhood}\cong\mathbb R^2\},\\ \partial X&=X\setminus\{X\text{'s interior points}\}=X\text{'s boundary}. \end{aligned}
$$

$X=S^2$: $\partial S^2=\varnothing$, because every point has an open neighborhood $\cong\mathbb R^2$. $\partial D=S^1$.

We care about boundaryless, compact 2-manifolds $=$ **closed surfaces**.

> **[Def (connected sum)]**
>
> For $X,Y\in\{\text{closed surfaces}\}$, the **connected sum** $X\#Y$ $\overset{\text{def}}{=}$ first remove from each of $X,Y$ an open disk $D$, then glue the boundaries $\partial D\cong S^1$ by a homeomorphism.

![Figure 70](/posts/basic-topology-note-2/fig_70.png)

![Figure 71](/posts/basic-topology-note-2/fig_71.png)

*Labels: 粘合 = glued.*

> **[Def ($\Sigma_g$)]**
> 
> $$\Sigma_g\overset{\text{def}}{=}\underbrace{T^2\#T^2\#\cdots\#T^2}_{g\text{ copies}}$$
>
> The orientable surface of genus $g$ (**genus**).
>

![Figure 72](/posts/basic-topology-note-2/fig_72.png)

**Q: The fundamental group?** We care about the fundamental group of $\Sigma_2$.

**①** $\pi_1(T^2\setminus D)=\pi_1(\text{torus with one disk removed})$.

![Figure 73](/posts/basic-topology-note-2/fig_73.png)

*Labels: 粘合 = glued.*

Then $T^2\setminus\text{open disk}\cong$ a gluing of a pentagon.

Use **polygon gluing** to represent it. To record orientation: go counterclockwise around the boundary; an edge whose direction agrees with the direction of travel is written $x$, an opposite one $x^{-1}$.

![Figure 74](/posts/basic-topology-note-2/fig_74.png)

**②**

![Figure 75](/posts/basic-topology-note-2/fig_75.png)

*Labels: 粘 = glue.*

Then $\Sigma_2$ comes from the octagon $a_1b_1a_1^{-1}b_1^{-1}a_2b_2a_2^{-1}b_2^{-1}$.

> **[Generalization]**
> 
> $$\Sigma_g=(a_1b_1a_1^{-1}b_1^{-1})\cdots(a_gb_ga_g^{-1}b_g^{-1}).$$
>

**$\mathbb RP^2$.**

$$
\mathbb RP^2=\{\mathbb R^3\text{, lines through }O\text{, taken as a set}\}\cong S^2/\text{quotient by antipodal points}.
$$

![Figure 76](/posts/basic-topology-note-2/fig_76.png)

*Labels: 为对径点， = are antipodal points, 模去对径点 = quotient by antipodal points, 则 = then, 南北半球一致 = the northern and southern hemispheres coincide.*

$$
\begin{aligned} \mathbb RP^2&\cong\text{northern hemisphere}/\text{equatorial antipodal points (glued)}\\ &\cong D^2/\text{antipodal boundary points}\\ &\cong\text{gluing of a bigon}, \end{aligned}
$$

![Figure 77](/posts/basic-topology-note-2/fig_77.png)

$$
\text{recorded as }aa.
$$

> **[Def (repeated connected sum of $\mathbb RP^2$)]**
> 
> $$mP^2\overset{\text{def}}{=}\mathbb RP^2\#\cdots\#\mathbb RP^2 .$$
>
> The non-orientable surface of genus $m$.
>

Now consider $\mathbb RP^2\setminus\text{open }D^2$:

![Figure 78](/posts/basic-topology-note-2/fig_78.png)

*Labels: 开 = open.*

![Figure 79](/posts/basic-topology-note-2/fig_79.png)

*Labels: 记为 = denoted.*

Then

> **[Polygon representation of closed surfaces]**
> 
> $$\begin{aligned} mP^2&\ \text{is written}\ a_1a_1a_2a_2\cdots a_ma_m &&\text{non-orientable},\\ \Sigma_g&\ \text{is written}\ (a_1b_1a_1^{-1}b_1^{-1})\cdots(a_gb_ga_g^{-1}b_g^{-1}) &&\text{orientable}. \end{aligned}$$
>

---

## Part.2　van Kampen Theorem and Fundamental Groups of Closed Surfaces

Topology class is over.

I have half a day to cram for the final of one course, and I'm going to fail. Bad, bad 👎!

2020-12-22

## 1　Classification of Closed Surfaces

**Torus.**

![Figure 80](/posts/basic-topology-note-2/fig_80.png)

Going counterclockwise around the boundary, an edge labeled $x$ is written $x$ if it points counterclockwise, and $x^{-1}$ otherwise. Recording $aba^{-1}b^{-1}$ gives the polygon representation of the torus.

The torus with a hole:

![Figure 81](/posts/basic-topology-note-2/fig_81.png)

*Labels: 可先把 = first, 两侧连接而无影响 = connecting the two sides makes no difference, 使五个顶点粘成一点 = so that the five vertices are glued into one point.*

> **[Connected sum $gT^2$]**
> 
> $$\underbrace{T^2\#T^2\#\cdots\#T^2}_{g\text{ copies}}=gT^2\ \text{or}\ \Sigma_g,$$
>
> the orientable surface of genus $g$.
>

![Figure 82](/posts/basic-topology-note-2/fig_82.png)

$$
\underbrace{a_1^{-1}b_1^{-1}a_1b_1}_{\text{of the form }a_1b_1a_1^{-1}b_1^{-1}}\ \underbrace{b_2a_2b_2^{-1}a_2^{-1}}_{\text{of the form }a_2b_2a_2^{-1}b_2^{-1}}
$$

Then

$$
gT^2=(a_1b_1a_1^{-1}b_1^{-1})\cdots(a_gb_ga_g^{-1}b_g^{-1}),
$$

can always be written in this equivalent form; the orientable surface of genus $g$.

**Non-orientable:**

$$
\mathbb RP^2=\mathbb R^3\text{: lines through }O\text{ (all of them)}=S^2/\text{antipodal points}=D^2/\partial D^2\text{ antipodal} =
$$

![Figure 83](/posts/basic-topology-note-2/fig_83.png)

$$
=aa .
$$

$\mathbb RP^2$ with one hole: $\mathbb RP^2\setminus\mathring D^2=$

![Figure 84](/posts/basic-topology-note-2/fig_84.png)

.

$$
\underbrace{\mathbb RP^2\#\cdots\#\mathbb RP^2}_{m\text{ copies}}=mP^2,\qquad\text{surface of genus }m\text{, non-orientable}.
$$

> **[Thm (Classification of closed surfaces)]**
>
> Every **closed surface** (compact boundaryless 2-manifold) is homeomorphic to exactly one of the following surfaces:
>
> - orientable: $gT^2$ (by convention $S^2\cong 0T^2$);
>
> - non-orientable: $mP^2$ ($m\ge1$), $\mathbb RP^2\cong 1P^2$.

The proof is not easy:

1.  Construct the homeomorphism: any $S$ is homeomorphic to one of $gT^2$ or $mP^2$ (Morse theory). References: Milnor, *Morse Theory*; Donaldson, *Riemann Surfaces*.

2.  Any two of the above surfaces are not homeomorphic to each other: this can be shown by computing the fundamental group $\pi_1$ or the homology groups.

**Let us compute $\pi_1$.** Take $X=gT^2$ as an example (e.g. $g=2$) and use the van Kampen theorem.

![Figure 85](/posts/basic-topology-note-2/fig_85.png)

*Labels: 八边形 = octagon, 按…边指示粘好 = glued as the edge labels indicate, 为开集 = is open, 也为开集 = is also open.*

![Figure 86](/posts/basic-topology-note-2/fig_86.png)

*Labels: 有 = has, 道路连通 = path-connected.*

$U_2$ is simply connected $\to\pi_1(U_2)=\{e\}$, the trivial group. Using the van Kampen theorem:

$$
\pi_1(X)\cong\pi_1(U_1)*\underbrace{\pi_1(U_2)}_{\text{trivial group}}\Big/\big((i_1)_*:\pi_1(V)\to\pi_1(U_1)\text{, its image}\big) =\pi_1(U_1)\big/\mathrm{Im}\big(\pi_1(V)\to\pi_1(U_1)\big).
$$

![Figure 87](/posts/basic-topology-note-2/fig_87.png)

*Labels: 发现 = observe, 能形变收缩到自己的边界： = can deformation retract onto its own boundary:, 有形变收缩 = has a deformation retraction, 为边界） = is the boundary), 是同伦等价 = is a homotopy equivalence.*

$Y=$ the space obtained by gluing the boundary of the octagon

![Figure 88](/posts/basic-topology-note-2/fig_88.png)

$$
=S^1\vee S^1\vee S^1\vee S^1 .
$$

$r$ induces an isomorphism between the $\pi_1$ groups, $r_*:\pi_1(U_1)\to\pi_1(Y)$:

![Figure 89](/posts/basic-topology-note-2/fig_89.png)

Therefore

$$
\pi_1(U_1)/\mathrm{Im}(i_1)_*\cong\pi_1(Y)\big/\mathrm{Im}\big(\pi_1(V)\to\pi_1(U_1)\to\pi_1(Y)\big).
$$

$$
\pi_1(Y)\cong\underset{\text{around }a_1}{\mathbb Z}*\underset{\text{around }b_1}{\mathbb Z}*\underset{\text{around }a_2}{\mathbb Z}*\underset{\text{around }b_2}{\mathbb Z}=\langle a_1,b_1,a_2,b_2\rangle, \qquad a_1:\ \text{around }a_1\text{ once}.
$$

Recall that $V=$ annulus $\cong S^1\times(0,1)$, so

$$
\pi_1(V)\cong\pi_1(S^1)=\mathbb Z=\langle c\rangle,\qquad [c]=\text{around }V\text{'s central circle once}.
$$

$$
\begin{array}{ccccc} \pi_1(V) & \xrightarrow{\ (i_1)_*\ } & \pi_1(U_1) & \xrightarrow{\ r_*\ } & \pi_1(Y)\\[2pt] [c] & \longmapsto & [c] & \longmapsto & [r\circ c] \end{array}
$$

$$
[r\circ c]=\text{one loop around the boundary of the octagon}=a_1*b_1*a_1^{-1}*b_1^{-1}a_2b_2a_2^{-1}b_2^{-1}.
$$

> **[Fundamental groups of closed surfaces]**
>
> Putting the above together,
> 
> $$\pi_1(X)\cong\langle a_1,b_1,a_2,b_2\mid a_1b_1a_1^{-1}b_1^{-1}a_2b_2a_2^{-1}b_2^{-1}\rangle\quad(\text{quotient by this class of words}).$$
> 
> $$\pi_1(gT^2)=\langle a_1,a_2,\dots,a_g,b_1,\dots,b_g\mid a_1b_1a_1^{-1}b_1^{-1}\cdots a_gb_ga_g^{-1}b_g^{-1}\rangle .$$
>
> Similarly
> 
> $$\pi_1(mP^2)=\langle a_1,a_2,\dots,a_m\mid a_1a_1a_2a_2\cdots a_ma_m\rangle .$$
>

**Example 28** $T^2$

$$
\pi_1(T^2)=\langle \underbrace{a_1,b_1}_{\text{words from }a_1,b_1\text{ generated}}\mid \underbrace{a_1b_1a_1^{-1}b_1^{-1}}_{\text{this is quotiented out as the identity}}\rangle =\langle a_1,b_1\mid \underbrace{a_1b_1=b_1a_1}_{\text{commute}}\rangle .
$$

$a_1,b_1$ can always be exchanged, so the alternating words in $a_1,b_1$, such as $a_1^{m_1}b_1^{m_2}a_1^{m_3}b_1^{m_4}\cdots\square^{\square}\square^{\square}$, can always be rearranged into

$$
a_1^{m_1}a_1^{m_3}\cdots\ b_1^{m_2}b_1^{m_4}\cdots=a_1^{s}b_1^{t},
$$

which depends only on the total number of turns made in $a_1,b_1$ together. Then

$$
\pi_1(T^2)\cong\mathbb Z\times\mathbb Z\quad(\text{the additive group of integer lattice points in the plane}).
$$

**Direct product of groups.**

$$
G_1\times G_2=\{(g_1,g_2)\mid g_1\in G_1,\ g_2\in G_2\}\ \leftarrow\text{elements};
$$

the group multiplication acts on each component separately: $(g_1,g_2)\circ(h_1,h_2)=(g_1\circ h_1,\ g_2\circ h_2)$.

> **[Proposition]**
> 
> $$\pi_1(X\times Y)\cong\pi_1(X)\times\pi_1(Y).$$
>

*Proof.* A path in $X\times Y$ is completely determined by its components, so $\alpha:I\to X$ and $\beta:I\to Y$ are paths in $X$ and $Y$ respectively; a homotopy likewise consists of one homotopy in each component space. $\square$

$$
\pi_1(\mathbb RP^2)=\langle a\mid a^2\rangle=\{a^0,a^1\},\qquad a^0=e,\quad a^0\cdot a^1=a^1\cdot a^0=a^1,\quad a^1\cdot a^1=e .
$$

$$
\cdots a^{-2}\,a^{-1}\,a^0\,a^1\,a^2\cdots\big/\text{quotient by }a^2, \qquad \pi_1(\mathbb RP^2)=\mathbb Z/2\mathbb Z=\{[\text{odd}],[\text{even}]\}.
$$

> **[Thm (Borsuk–Ulam)]**
>
> Let $f:S^2\to\mathbb R^2$ be continuous. Then $\exists\,\vec x\in S^2$ s.t. $f(-\vec x)=f(\vec x)$. That is, there is a pair of antipodal points at which $f$ takes the same value (the values of $(x,y)$ coincide exactly).

*Proof.* By contradiction: suppose $\forall\vec x\in S^2$, $f(\vec x)\neq f(-\vec x)$. Define

$$
g(\vec x)=\frac{f(\vec x)-f(-\vec x)}{\|f(\vec x)-f(-\vec x)\|},
$$

which is well defined by the nonvanishing assumption. This gives an odd map $g:S^2\to S^1$, $g(-\vec x)=-g(\vec x)$. We reduce to another version of the Borsuk–Ulam theorem:

> **[Borsuk–Ulam (another version)]**
>
> There is no continuous odd map from $S^2$ to $S^1$.

*Proof.* By contradiction: if $g:S^2\to S^1$ is odd, then $g(x_0)$ and $g(-x_0)$ must be antipodal points.

![Figure 90](/posts/basic-topology-note-2/fig_90.png)

*Labels: 与 = and, 处处对径 = antipodal everywhere.*

Then $g\circ\alpha$ winds around $S^1$ by $\mathbb Z+\tfrac12$ turns, $g\circ\beta$ winds around $S^1$ by $\mathbb Z+\tfrac12$ turns, and

$$
g(\beta(t))=g(-\alpha(t))=-g(\alpha(t)),
$$

so $g\circ\alpha$ and $g\circ\beta$ wind the same number of turns, hence $(g\circ\alpha)*(g\circ\beta)$ winds around $S^1$ by $2\mathbb Z+1$ turns. But $\alpha*\beta\simeq e_{x_0}$, a contradiction.

But $D^2=$ the northern hemisphere:

![Figure 91](/posts/basic-topology-note-2/fig_91.png)

*Labels: 平凡 = trivial, 单位元） = identity), 奇数 = odd number, 奇 = odd.*

$\square$

## 2　Complex Functions

$$
g(z)\overset{?}{=}\sqrt{(z-a_1)(z-a_2)\cdots(z-a_{2n})},\qquad f(z)=(z-a_1)(z-a_2)\cdots(z-a_{2n}),
$$

$g(z)\overset{?}{=}\sqrt{f(z)}$, i.e. $g^2(z)=f(z)$.

We find that $\sqrt0=0$ is single-valued $\Rightarrow$ consider $\mathbb C\setminus f^{-1}(\{0\})$:

![Figure 92](/posts/basic-topology-note-2/fig_92.png)

*Labels: 二重 = double, 寻找 = look for.*

So the question is: does $f$ have a **lift**?

> **[Lifting theorem for maps]**
>
> Let $p:E\to B$ be a **covering map**, $f:X\to B$ continuous, $x_0\in X$. Let $b_0=f(x_0)$, $e_0\in p^{-1}(b_0)$ (i.e. $p(e_0)=b_0$). Suppose $X$ is path-connected and locally path-connected. Then: $\exists$ a continuous $\tilde f$ with $p\circ\tilde f=f$ and $\tilde f(x_0)=e_0$, i.e. the following diagram commutes,
> 

![Figure 93](/posts/basic-topology-note-2/fig_93.png)

>
> $\Longleftrightarrow\ f_*(\pi_1(X,x_0))\subseteq p_*(\pi_1(E,e_0))$.

*Proof.* "$\Rightarrow$": suppose $\exists\tilde f$. Then

![Figure 94](/posts/basic-topology-note-2/fig_94.png)

we get a commutative diagram at the level of fundamental groups, i.e. $f_*=p_*\circ\tilde f_*\ \Rightarrow\ \mathrm{Im}\,f_*\subseteq\mathrm{Im}\,p_*$.

"$\Leftarrow$": suppose $f_*(\pi_1(X,x_0))\subseteq p_*(\pi_1(E,e_0))$; we construct $\tilde f$. $\forall x\in X$: take a path from $x_0$ to $x$, called $\alpha$ $\Rightarrow$ $f(\alpha)$ is a path in $B$,

![Figure 95](/posts/basic-topology-note-2/fig_95.png)

which can be uniquely lifted to the path starting at $e_0$, $\widetilde{f(\alpha)}$, i.e. $p\circ\tilde f=f$.

**Q: Is this construction well defined?** If we choose another path $\beta$, are the endpoints of $\widetilde{f(\alpha)}$ and $\widetilde{f(\beta)}$ the same?

![Figure 96](/posts/basic-topology-note-2/fig_96.png)

Let us look at $[\alpha\beta^{-1}]\in\pi_1(X,x_0)$:

$$
[f(\alpha)*f(\beta^{-1})]=f_*[\alpha\beta^{-1}]\in\mathrm{Im}\,f_*\subseteq\mathrm{Im}\,p_*,
$$

so $\exists\,[\tilde\delta]\in\pi_1(E,e_0)$ s.t. $p_*[\tilde\delta]=[f(\alpha)f(\beta^{-1})]$, i.e. there is $p\circ\tilde\delta\overset{\text{rel endpoints}}{\simeq}f(\alpha)*f(\beta^{-1})$, that is, $\exists$ a homotopy:

![Figure 97](/posts/basic-topology-note-2/fig_97.png)

Note that one end of $H$, namely $p\circ\tilde\delta$, already has the lift $\tilde\delta$, so the whole homotopy can be lifted to a homotopy in $E$, $\tilde H$. The other end of $\tilde H$ is a lift of $f(\alpha)f(\beta^{-1})$: the first half is $\widetilde{f(\alpha)}$ and the second half is $\widetilde{f(\beta^{-1})}$. Then

$$
\widetilde{f(\alpha)}\ \text{end}=\widetilde{f(\beta^{-1})}\ \text{start}=\widetilde{f(\beta)}\ \text{end}.
$$

Finally, one still has to prove that $\tilde f$ is continuous. # $\square$

> **[Summary]**
>
> $f$ has a lift $\Longleftrightarrow\ \mathrm{Im}\,f_*\subseteq\mathrm{Im}\,p_*$.

**Applying this to our problem (complex functions).**

![Figure 98](/posts/basic-topology-note-2/fig_98.png)

$$
\pi_1(X)=\pi_1(\text{plane with }2n\text{ holes removed}) =\pi_1\Big(
$$

![Figure 99](/posts/basic-topology-note-2/fig_99.png)

$$
\Big) =\pi_1(\underbrace{S^1\vee S^1\vee\cdots\vee S^1}_{2n\text{ circles wedged}}),
$$

$$
\pi_1(X)=\langle[\alpha_1],\dots,[\alpha_{2n}]\rangle .
$$

Does a lift exist? We ask about $\mathrm{Im}\,f_*$.

> **[Lemma]**
>
> Let $C\subset\mathbb C$ be a simple closed curve and $f(z)$ a polynomial that is nowhere zero on $C$, and inside $C$ $f$ has $k$ roots in total (counted with multiplicity). Then $C\xrightarrow{f}\mathbb C\setminus\{0\}$ induces
> 
> $$f_*:\underset{\mathbb Z}{\pi_1(C)}\longrightarrow\underset{\mathbb Z}{\pi_1(\mathbb C\setminus\{0\})}$$
>
> which is the homomorphism of multiplication by $k$, i.e. $f_*(1)=k$.
>

Back to our example: $f_*([\alpha_i])=1$,

$$
\mathrm{Im}\,f_*=\mathbb Z,\qquad\text{whereas}\quad\mathrm{Im}\,p_*=2\mathbb Z,
$$

so $\mathrm{Im}\,f_*\not\subseteq\mathrm{Im}\,p_*$, hence no lift can be defined, i.e. $\sqrt{f(z)}$ cannot be defined.

**Introducing branch cuts.**

![Figure 100](/posts/basic-topology-note-2/fig_100.png)

Introduce $n$ **branch cuts**:

$$
Y=\mathbb C\setminus\{\underbrace{l_1,l_2,\dots,l_n}_{\text{remove }n\text{ branch cuts}}\}.
$$

![Figure 101](/posts/basic-topology-note-2/fig_101.png)

The problem becomes:

![Figure 102](/posts/basic-topology-note-2/fig_102.png)

*Labels: 基点 = base point, 光源 = light source.*

With this method,

$$
Y\simeq\underbrace{S^1\vee S^1\vee\cdots\vee S^1}_{n\text{ copies}},\qquad \pi_1(Y)=\langle[\beta_1],\dots,[\beta_n]\rangle,\qquad f_*:\pi_1(Y)\to\pi_1(\mathbb C\setminus\{0\})\ \text{has image}:
$$

$$
\text{(Lemma)}\quad f_*[\beta_i]=\beta_i\text{ contains }f\text{'s roots}=2 \ \Longrightarrow\ \mathrm{Im}\,f_*=2\mathbb Z=\mathrm{Im}\,p_*,
$$

so a lift can exist.

The lemma has not been proved yet; let us prove it.

*Proof.* Suppose inside $C$, $f$ has $k$ roots $z_1,\dots,z_k$, and outside $w_1,\dots,w_l$ outside,

$$
\Rightarrow\ f(z)=\underbrace{(z-z_1)\cdots(z-z_k)}_{P(z)}\underbrace{(z-w_1)\cdots(z-w_l)}_{Q(z)}=P(z)Q(z).
$$

<u>Advantage</u>: $P$ has no roots outside $C$ and $Q$ has no roots inside $C$; we use this to homotope $f$.

**①** Let the interior of $C$ be $D$ (including the boundary). **Claim:** $Q:C\to\mathbb C\setminus0$ is homotopic to a constant.

![Figure 103](/posts/basic-topology-note-2/fig_103.png)

Jordan curve theorem: $D\cong$ a disk. There is a homotopy

$$
C\times[0,1]\to C\times[0,1]/C\times\{1\}\cong D\xrightarrow{\ Q\ }\mathbb C\setminus0,
$$

One side of this homotopy is $Q:C\to\mathbb C\setminus\{0\}$, the other side is the constant $Q:C\to\mathbb C\setminus\{0\}$.

**②** $P:C\to\mathbb C\setminus\{0\}$ is homotopic to the map $z^k$. $P$ has no roots outside $C$.

![Figure 104](/posts/basic-topology-note-2/fig_104.png)

*Labels: 充分大 = sufficiently large.*

Homotopy $C\times[0,1]\cong E\xrightarrow{\ P\ }\mathbb C\setminus\{0\}$ ($\cong$ by the Jordan curve theorem):

- one side: $C\xrightarrow{\ P\ }\mathbb C\setminus\{0\}$;

- the other side: $C\xrightarrow{\ \cong\ }C_R\xrightarrow{\ P\ }\mathbb C\setminus\{0\}$.

![Figure 105](/posts/basic-topology-note-2/fig_105.png)

*Labels: 同构 = isomorphism, 乘 = multiply.*

$\square$

---

## Part.3　Review of the Fundamental Group and Homotopy Theory

When in trouble, slack off: if you can't do the big assignment, start a new series~

$$
\begin{array}{l|l|l|l} & \text{Topology} & \text{Group} & \text{Category theory}\\ \hline \text{Fundamental group} & \text{topological space } X & \text{fundamental group } \pi_1(X,x) & \text{fundamental groupoid } \Pi_{\le 1}(X)\\[2pt] & \text{continuous map } f:X\to Y & \text{group homomorphism } f_*:\pi_1(X,x) & \text{functor } f_*:\Pi_{\le1}(X)\\ & & \qquad\to\pi_1(Y,f(x)) & \qquad\to\Pi_{\le1}(Y)\\[2pt] & \text{homotopy } H:f\simeq g & g_*=[w(x)]^{-1}\cdot f_*\cdot[w(x)] & \text{from } f_* \text{ to } g_* \text{ (a natural transformation)}\\ & & w(x)=H(x,\cdot)\ \text{(trace of one point)} & \\[2pt] & \text{homotopy equivalence } f:X\to Y & \text{isomorphism of fundamental groups} & \text{equivalence of categories}\\ & & f_*:\pi_1(X,x)\to\pi_1(Y,f(x)) & f_*:\Pi_{\le1}X\to\Pi_{\le1}Y \end{array}
$$

> **[Def (homotopy)]**
>
> Let $f,g:X\to Y$ be continuous maps. If $\exists\,H\in C(X\times I,Y)$ such that
> 
> $$H(x,0)=f(x),\qquad H(x,1)=g(x)$$
>
> (the second variable is the **homotopy time**), then $f,g$ are said to be **homotopic**, written $H:f\simeq g$ or $f\overset{H}{\simeq}g$.
>

- **Slice**: $\{H(\cdot,t)\}_{t\in I}$, the maps at each homotopy time;

- **Trace**: $\{H(x,\cdot)\}_{x\in X}$, the motion of each point over homotopy time.

Either the family of slices or the family of traces completely determines the homotopy.

![Figure 106](/posts/basic-topology-note-2/fig_106.png)

**Example 29**　 $f,g\in C(X,\ E^n\text{, convex subsets})$ always admit a **straight-line homotopy**

$$
H(x,t)=f(x)+\big(g(x)-f(x)\big)t .
$$

![Figure 107](/posts/basic-topology-note-2/fig_107.png)

**Example 30**　 $f,g\in C(X,S^n)$, $\forall x\in X$, $f(x)\neq-g(x)$ (no trace passes through the origin). Project the straight-line homotopy in $E^{n+1}$ centrally onto $S^n$.

**Example 31**　 The **antipodal map** $r:S^1\to S^1$, $r(z)=-z$, is homotopic to the identity map $\mathrm{id}_{S^1}$:

$$
H(z,t)=e^{i\pi t}\,r(z),\qquad H(z,0)=r(z),\qquad H(z,1)=-r(z)=z .
$$

> **[Thm (homotopy and composition)]**
>
> If $f\simeq f':X\to Y$ and $g\simeq g':Y\to Z$, then $g\circ f\simeq g'\circ f'$.

*Proof.* Let $F:f\simeq f'$, $G:g\simeq g'$, and take $H(x,t)=G\big(F(x,t),t\big)$, i.e. $g_t\big(f_t(x)\big)$. $\square$

> **[Thm]**
>
> "$\simeq$" is an **equivalence relation** (one can quotient by it):
> 
> $$\begin{aligned} &\text{reflexivity:} && H'(x,t)=f(x),\\ &\text{symmetry:} && H'(x,t)=H(x,1-t),\\ &\text{transitivity:} && H(x,t)=\begin{cases} H_{fg}(x,2t), & 0\le t\le\tfrac12,\\ H_{gh}(x,2t-1), & \tfrac12\le t\le 1.\end{cases} \end{aligned}$$
>

> **[Def (homotopy class)]**
>
> $f$ together with all maps homotopic to it forms the **homotopy class** of $f$, written $[f]$. The set of all homotopy classes is
> 
> $$[X,Y]=\mathrm{Hom}(X,Y)/\simeq .$$
>

$[X,Y]$ is always nonempty: it contains at least the homotopy class of a **constant map**.

By the composition theorem above, homotopy classes can be composed, and the class of a composite = the composite of classes,

$$
[f]\circ[g]=[f\circ g].
$$

**Null-homotopic**: $f\simeq$ a constant map.

> **[Thm (a homotopy of the original space "compatible" with the quotient map $\xrightarrow{\text{induces}}$ a homotopy of the quotient space)]**
> 

![Figure 108](/posts/basic-topology-note-2/fig_108.png)

>
> $p,q$ are both **quotient maps** ($U$ closed $\Leftrightarrow f^{-1}(U)$ closed). Suppose that $\forall\,p(x_1)=p(x_2)$ we have $q\big(H(x_1,t)\big)=q\big(H(x_2,t)\big)$.

A quotient map is essentially **gluing**. $p$ amounts to an equivalence relation, a "packing map".

![Figure 109](/posts/basic-topology-note-2/fig_109.png)

For the map $X'\to Z$ to be naturally induced from $X\to Z$, we need, $\forall\,p(x_1)=p(x_2)$, $F(x_1)=F(x_2)$.

![Figure 110](/posts/basic-topology-note-2/fig_110.png)

*Labels: 最后粘在一起 = glued together in the end, 一致就行 = they only need to agree, 不能一对多 = cannot be one-to-many.*

$$
p(x_1)=p(x_2)\ \Longrightarrow\ q\big(f(x_1)\big)=q\big(f(x_2)\big),
$$

and it holds for every slice:

$$
p(x_1)=p(x_2)\ \Longrightarrow\ q\big(H(x_1,t)\big)=q\big(H(x_2,t)\big).
$$

Can this be read off from the commutative diagram?

![Figure 111](/posts/basic-topology-note-2/fig_111.png)

To prove existence (i.e. that compatibility gives a natural induced map) $\Rightarrow$ use the knowledge about quotient maps:

![Figure 112](/posts/basic-topology-note-2/fig_112.png)

$f$ is compatible with $q$: $f$ is continuous $\Leftrightarrow$ $f'$ is continuous. $q\circ H$ is continuous, and $p\times\mathrm{id}$ is a quotient map $\Leftrightarrow$ $H'$ is continuous.

> **[Def (relative homotopy)]**
>
> Let $A\subset X$, $f,g\in\mathrm{Hom}(X,Y)$. If $H:f\simeq g$ satisfies
> 
> $$H(a,t)=f(a)=g(a)\qquad \forall\,a\in A,\ t\in I,$$
>
> then we write $H:f\simeq g\ (\mathrm{rel}\ A)$, called a **homotopy relative to $A$**. That is, **the region $A$ does not move**.
>

Relative homotopy has properties similar to those of homotopy, but one must pay attention to the region:

![Figure 113](/posts/basic-topology-note-2/fig_113.png)

![Figure 114](/posts/basic-topology-note-2/fig_114.png)

**2.** $f:S^1\to X$ is null-homotopic $\Leftrightarrow$ $\exists\,F:D^2\to X$ s.t. $F|_{S^1}=f$.

- "$\Leftarrow$": $H(z,t)\overset{\text{def}}{=}F\big(z(1-t)\big)$.

- "$\Rightarrow$": $\exists\,H(z,t)$ s.t. $H(z,0)=f(z)$, $H(z,1)=x_0$. Let

$$
F\big(z(1-t)\big)=H(z,t) .
$$

Pay attention to continuity.

![Figure 115](/posts/basic-topology-note-2/fig_115.png)

**Example 32** (Bao's textbook, 4.1.5)　 $f:S^1\to S^1$ not homotopic to $\mathrm{id}:S^1\to S^1$ $\Rightarrow$ $\exists\,x\in S^1$ s.t. $f(x)=x$.

That is: if $\forall\,x\in S^1$, $f(x)\neq x$, show that $f$ is homotopic to $\mathrm{id}$.

![Figure 116](/posts/basic-topology-note-2/fig_116.png)

*Labels: 商映射 = quotient map.*

![Figure 117](/posts/basic-topology-note-2/fig_117.png)

Use: for $f,g\in C(X,S^n)$ with $f(x)\neq-g(x)$ there is always a homotopy. Take

$$
g=-\mathrm{id}_{S^1}.
$$

If $\forall\,x$, $f(x)\neq x$, then $f(x)\neq-g(x)$, straight-line homotopy $\longrightarrow$ projection onto the sphere.

Two kinds of homotopy (those with a straight-line homotopy):

- $C(X,\ E^n\text{ convex subset})$;

- $C(X,S^n)$ with $f(x)\neq-g(x)$: the two endpoints of the path are not antipodal.

Having homotopies of maps, we can better introduce **homotopies of paths**.

> **[Def (homotopy equivalence)]**
>
> Let $X,Y$ be topological spaces. If $\exists\,f:X\to Y$ and $g:Y\to X$ with
> 
> $$f\circ g\simeq\mathrm{id}_Y,\qquad g\circ f\simeq\mathrm{id}_X,$$
>
> then $X$ and $Y$ are **homotopy equivalent**, and $f,g$ are **homotopy inverses** of each other.
>

A homeomorphism is a very special kind of homotopy equivalence.

$$
\begin{array}{lll} \text{homotopy equivalence} & f\circ g\simeq\mathrm{id}_Y & g\circ f\simeq\mathrm{id}_X\\ \text{deformation retraction relation} & i\circ r\simeq\mathrm{id}_X & r\circ i=\mathrm{id}_A \qquad A\subset X,\ \ i:A\hookrightarrow X,\ \ r:X\to A\\ \text{homeomorphism} & f\circ g=\mathrm{id}_Y & g\circ f=\mathrm{id}_X \end{array}
$$

$r:X\to A$: runs from $X$ to the subset $A$.

$$
\underset{r|_A=\mathrm{id}_A}{\text{retraction } r}\ \longrightarrow\ \underset{i\circ r\simeq\mathrm{id}_X}{\text{deformation retraction } r}\ \longrightarrow\ \underset{i\circ r\simeq\mathrm{id}_X\ (\mathrm{rel}\ A)}{\text{strong deformation retraction } r}
$$

- **Retraction**: from $X$ to $A$ instantly, leaving no information along the way; points of $A$ stay fixed at the start and at the end.

- **Deformation retraction**: $\simeq$ means there is a corresponding homotopy $H$, i.e. there are paths; points of $A$ may "slack off" along the way.

- **Strong deformation retraction**: $\mathrm{rel}\ A$, the points of $A$ do not move at all during the homotopy.

![Figure 118](/posts/basic-topology-note-2/fig_118.png)

*Labels: 收缩映射 = retraction, 形变收缩 = deformation retraction, 强形变收缩 = strong deformation retraction.*

Give the "path" of each point $\longrightarrow\{\text{trace}\}_x\longrightarrow H\longrightarrow$ homotopy equivalence.

![Figure 119](/posts/basic-topology-note-2/fig_119.png)

$A\simeq X$, because of the deformation retraction relation

$$
\Uparrow
$$

there is an $H$

$$
\Uparrow
$$

given the traces.

Homotopy equivalence is a kind of equivalence relation between topological spaces:

1.  $X\simeq X$: $f=\mathrm{id}_X=g$;

2.  

3.  composition of homotopies.

> **[Def (contractible)]**
>
> A space that can be deformation retracted to a point is called **contractible**.

**Example 33**　 A convex subset of $E^n$ $\xrightarrow{\ \text{deformation retraction}\ }\{x_0\}$, a point.

![Figure 120](/posts/basic-topology-note-2/fig_120.png)

**Example 34**　 $T^2\setminus\{pt\}\xrightarrow{\ \text{deformation retraction}\ }S^1\vee S^1$ (wedge at a point).

![Figure 121](/posts/basic-topology-note-2/fig_121.png)

The polygon representation can be contracted onto its boundary.

We define homotopy equivalence because:

$$
\underset{\text{homotopy equivalence of topological spaces}}{X\simeq Y}\ \longrightarrow\ \underset{\text{isomorphism of fundamental groups}}{\pi_1(X)\cong\pi_1(Y)} .
$$

## More Examples of Deformation Retractions

**Bing's house**:

![Figure 122](/posts/basic-topology-note-2/fig_122.png)

**Example 35** (4.2.1)

$$
X\xrightarrow{\ f\ }Y\xrightarrow{\ g\ (h)\ }X\xrightarrow{\ f\ }Y\longrightarrow X, \qquad X\xrightarrow{\ \mathrm{id}_X\ }X,\quad Y\longrightarrow Y
$$

$$
\begin{array}{lll} g\circ f\overset{H}{\simeq}\mathrm{id}_X: & H(x,t), & H(x,0)=(g\circ f)(x)\ \Leftrightarrow\ H(x,1)=\mathrm{id}(x)=x,\\[3pt] h\circ f\overset{H'}{\simeq}\mathrm{id}_X: & H'(x,t), & H'(x,0)=(h\circ f)(x)\ \Leftrightarrow\ H'(x,1)=\mathrm{id}(x)=x,\\[3pt] f\circ h\simeq\mathrm{id}_Y. & & \end{array}
$$

$$
f\circ g\simeq\mathrm{id}_Y\simeq f\circ h .
$$

![Figure 123](/posts/basic-topology-note-2/fig_123.png)

- "$\Rightarrow$":

$$
g=\mathrm{id}_X\circ g\simeq(h\circ f)\circ g=h\circ(f\circ g)\simeq h\circ\mathrm{id}_Y=h .
$$

- "$\Leftarrow$":

$$
h\circ f\simeq g\circ f\simeq\mathrm{id}_X,\qquad f\circ h\simeq f\circ g\simeq\mathrm{id}_Y .
$$

**2.** $S^1\vee S^1$ (the figure "8") and the "square frame + diagonal" are not homeomorphic, but they are homotopy equivalent:

![Figure 124](/posts/basic-topology-note-2/fig_124.png)

*Labels: 去切点 = remove the tangent point, 切点 = tangent point, 方框 = square frame, 一点 = a point.*

Construct $E^2\setminus\{pt_1,pt_2\}$, which can be deformation retracted onto each of the two:

![Figure 125](/posts/basic-topology-note-2/fig_125.png)

*Labels: 方框 = square frame, 对角线 = diagonal, 形变 = deformation.*

**3.**

![Figure 126](/posts/basic-topology-note-2/fig_126.png)

**Example 36** (4.2.4)　 $A$ is a deformation retract of $X$, $A\subseteq B\subseteq X$, and $B$ is a retract of $X$.

![Figure 127](/posts/basic-topology-note-2/fig_127.png)

$$
A\subseteq B\ \text{so}\ r|_A=\mathrm{id}_A,\qquad i\circ r\simeq\mathrm{id}_B .
$$

Also: $r=i:A\hookrightarrow B$; $r_A\circ i_B=$

## 4.3　Common Facts about Groups

$$
\begin{aligned} &g\circ f\ \text{injective}\ \Rightarrow\ f\ \text{injective},\\ &g\circ f\ \text{surjective}\ \Rightarrow\ g\ \text{surjective},\\ &g\circ f\ \text{isomorphism}\ \Rightarrow\ g\circ f\ \text{both injective and surjective}\ \Rightarrow\ g\ \text{surjective},\ f\ \text{injective}. \end{aligned}
$$

> **[Def (coset)]**
>
> Let $H\leqslant G$ (subgroup),
> 
> $$aH=\{au\mid u\in H\},\qquad Ha=\{ua\mid u\in H\}.$$
>
> If $\forall\,a\in G$, $aH=Ha$, then $H$ is a **normal subgroup** of $G$.
>

> **[Thm]**
>
> $H\leqslant G$, then $aH=bH\ \Leftrightarrow\ a^{-1}b\in H$.

If $H$ is a normal subgroup $\longrightarrow$ cosets admit a well-defined multiplication:

$$
\left.\begin{aligned} a_1H&=a_2H\\ b_1H&=b_2H\end{aligned}\right\}\ \longrightarrow\ a_1b_1H=a_2b_2H .
$$

*Proof.*

$$
\begin{aligned} a_1H=a_2H\ &\Leftrightarrow\ a_1^{-1}a_2\in H,\\ b_1H=b_2H\ &\Leftrightarrow\ b_1^{-1}b_2\in H,\\ a_1b_1H=a_2b_2H\ &\Leftrightarrow\ (a_1b_1)^{-1}(a_2b_2)\in H . \end{aligned}
$$

And

$$
(a_1b_1)^{-1}(a_2b_2)=b_1^{-1}\,\underline{a_1^{-1}a_2b_2}\ \overset{\exists u}{=\!=}\ \underbrace{b_1^{-1}b_2}_{\in H}\ \underbrace{u}_{\in H}\in H, \qquad a_1^{-1}a_2b_2=b_2u .
$$

$\square$

> **[Quotient group]**
>
> $H$ is a normal subgroup of $G$,
> 
> $$G/H=\{aH\mid a\in G\}$$
>
> is called the **quotient group**.
> 
> $$\pi:G\longrightarrow G/H,\qquad a\longmapsto aH$$
>
> is called the **natural homomorphism**.
>

## Definition of the Fundamental Group

Replace the maps in a homotopy by a special class of maps: **paths**.

> **[Path homotopy]**
>
> Let paths $a,b$ satisfy $a(0)=b(0)=x$, $a(1)=b(1)=y$. If $\exists\,H:I\times I\to X$ is a homotopy from $a$ to $b$, then $a$ and $b$ are **path homotopic**, written $a\underset{p}{\simeq}b$. The set of paths path homotopic to $a$ is denoted $[a]$.

![Figure 128](/posts/basic-topology-note-2/fig_128.png)

A **loop**: $a(0)=a(1)=x_0$, where $x_0$ is the **base point**. The path-homotopy classes of loops are called **loop classes**.

The set of loop classes based at $x_0$ is denoted $\pi_1(X,x_0)$ $\longrightarrow$ define a multiplication to make it a group.

**Product path**:

$$
c(t)=\begin{cases} a(2t), & 0\le t\le\tfrac12,\\ b(2t-1), & \tfrac12\le t\le 1,\end{cases}\qquad c=ab .
$$

$\longrightarrow$ If $a_1\underset{p}{\simeq}a_2$ and $b_1\underset{p}{\simeq}b_2$, then $a_1b_1\underset{p}{\simeq}a_2b_2$:

$$
[a]*[b]=[a*b] .
$$

$$
H(t,s)=\begin{cases} H_a(2t,s), & 0\le t\le\tfrac12,\\ H_b(2t-1,s), & \tfrac12\le t\le 1,\end{cases} \qquad h_t=f_t\,g_t .
$$

$\pi_1(X,x_0)$ has a group structure under this multiplication:

① **Associativity of multiplication**:

$$
\big([a]*[b]\big)*[c]=[a]*\big([b]*[c]\big),
$$

i.e. $(a*b)*c\underset{p}{\simeq}a*(b*c)$.

$$
H(t,s)=\begin{cases} a\!\left(\dfrac{4t}{1+s}\right), & t\le\dfrac{1+s}{4},\\[8pt] b\!\left(4\Big(t-\dfrac{1+s}{4}\Big)\right), & \dfrac{1+s}{4}\le t\le\dfrac{2+s}{4},\\[8pt] c\!\left(\dfrac{4\big(t-\frac{2+s}{4}\big)}{2-s}\right), & \dfrac{2+s}{4}\le t\le 1. \end{cases}
$$

![Figure 129](/posts/basic-topology-note-2/fig_129.png)

*Labels: 道路 = path, 同伦 = homotopy.*

② **Existence of an identity**:

$$
a\,e_{x_0}\underset{p}{\simeq}a\underset{p}{\simeq}e_{x_0}\,a .
$$

![Figure 130](/posts/basic-topology-note-2/fig_130.png)

③ **Inverses**:

$$
a*a^{-1}\underset{p}{\simeq}a^{-1}*a\underset{p}{\simeq}e_{x_0} .
$$

$$
H(s,t)=h_t(s)=\begin{cases} a(2s), & 0\le s\le\dfrac{1-t}{2},\\[6pt] a(1-t), & \dfrac{1-t}{2}\le s\le\dfrac{1+t}{2},\\[6pt] a(2-2s), & \dfrac{1+t}{2}\le s\le 1. \end{cases}
$$

![Figure 131](/posts/basic-topology-note-2/fig_131.png)

*Labels: 不动 = fixed.*

In summary, $\pi_1(X,x_0)$ has a group structure under multiplication of path-homotopy classes.

> **[Def (push-forward isomorphism)]**
>
> For $x_0,x_1$ joined by a path class: $\pi_1(X,x_0)$ and $\pi_1(X,x_1)$ differ by an **isomorphism** (a change of elements). Let $\omega$ be a path class from $x_0$ to $x_1$; it induces the **push-forward isomorphism**
> 
> $$\omega_\#:\pi_1(X,x_0)\longrightarrow\pi_1(X,x_1),\qquad \alpha\longmapsto\omega^{-1}*\alpha*\omega .$$
>

![Figure 132](/posts/basic-topology-note-2/fig_132.png)

*Proof.* ① It preserves multiplication: $\forall\,\alpha,\beta\in\pi_1(X,x_0)$,

$$
\omega_\#(\alpha)*\omega_\#(\beta)=\omega_\#(\alpha*\beta),
$$

i.e. $(\omega^{-1}\alpha\omega)(\omega^{-1}\beta\omega)=\omega^{-1}(\alpha\beta)\omega$  $\checkmark$, so it is a homomorphism.

② Invertible: find the inverse homomorphism. On the other hand

$$
\underbrace{(\omega^{-1})_\#\circ(\omega)_\#}_{=\ \mathrm{id}_{\pi_1(X,x_0)}}:\ \alpha\longmapsto\omega\,(\omega^{-1}\alpha\,\omega)\,\omega^{-1}=\alpha ,
$$

and also $\omega_\#\circ(\omega^{-1})_\#=\mathrm{id}_{\pi_1(X,x_1)}$. Done. $\square$

> **[Thm]**
> 
> $$\pi_1(S^1,x_0)\cong\mathbb Z.$$
>

Let

$$
a_{q,\theta}:[0,1]\to S^1,\qquad t\longmapsto\big(\cos(2\pi qt+\theta),\ \sin(2\pi qt+\theta)\big),
$$

$q$ can be defined as the **winding number** of $\gamma$. Then

$$
\pi_1\big(S^1,(\cos\theta,\sin\theta)\big)=\{[a_{n,\theta}]\mid n\in\mathbb Z\}=\{[a_{1,\theta}]^n\mid n\in\mathbb Z\}.
$$

A rigorous proof is still missing.

> **[Def (simply connected space)]**
>
> If $\pi_1(X,x_0)\cong$ the trivial group, $X$ is called a **simply connected space**.

**Example 37** (4.4.3)　 $X$ has a family of **simply connected** open subspaces $X_1,X_2,\dots$ with $X_i\subseteq X_{i+1}$ and $X=\bigcup_{i=0}^{\infty}X_i$. Then $X$ is simply connected.

*Proof.* $\{X_i\}$ forms an **open cover** of $X$. $\forall\,a:I\to X$, $a(I)$ is closed and compact, so it has a finite subcover $\{X_{n_j}\}_{j=1}^{m}$. $a$ is, inside $X_{\max\{n_j\}}$ (simply connected), homotopic to $e_{x_0}$. Q.E.D. $\square$

**Example 38** (4.4.4)　 In a simply connected space $X$, $a,b$ are path homotopic $\Leftrightarrow$ they have the same start point and end point.

$$
a\simeq a(\bar b\,b)\simeq\ \cdots\ b
$$

$$
\bar b\,b\simeq e_{x_0}\ (\text{used in the first step}),\qquad a\,\bar b\simeq e_{x_0}.
$$

**Example 39** (4.4.5)

$$
\begin{aligned} (\alpha\beta)_\#&=\beta_\#\circ\alpha_\#: && (\alpha\beta)^{-1}\gamma(\alpha\beta)=\beta^{-1}(\alpha^{-1}\gamma\alpha)\beta,\\ \big([e_{x_0}]\big)_\#&=\mathrm{id}_{\pi_1(X,x_0)}: && \overline{e_{x_0}}\,w\,e_{x_0}\simeq w,\ \ \text{so}\ [e_{x_0}]^{-1}\alpha[e_{x_0}]=\alpha . \end{aligned}
$$

---

## Part.4　Review of the van Kampen Theorem

I can't get the big assignment done, so miserable, so miserable ₍₍ (̨̡ ‾᷄ᗣ‾᷅ )̧̢ ₎₎₍₍ (̨̡ ‾᷄ᗣ‾᷅ )̧̢ ₎₎₍₍ (̨̡ ‾᷄ᗣ‾᷅ )̧̢ ₎₎

The topology notes end here T∆T, off to grind through the big assignment

If the above continuous map $f$ is moreover a **homotopy equivalence**, then $f_*$ is an **isomorphism of fundamental groups**.

> **[Thm (homomorphisms induced by homotopic maps)]**
>
> If $f,g:X\to Y$ are homotopic and $H$ is a homotopy from $f$ to $g$, define the path
> 
> $$\gamma:[0,1]\to Y,\qquad t\mapsto H(x_0,t)\quad(\text{from } f(x_0) \text{ to } g(x_0)),$$
>
> obtained from the trace of the homotopy. The fundamental group homomorphisms they induce differ by a **push-forward isomorphism**:
> 
> $$g_*=[\gamma]_\#\circ f_*:\ \pi_1(X,x_0)\to\pi_1(Y,g(x_0)),\qquad f_*:\ \pi_1(X,x_0)\to\pi_1(Y,f(x_0)),$$
>
> $[\gamma]_\#$ pushes $f(x_0)$ forward to $g(x_0)$.
>

![Figure 133](/posts/basic-topology-note-2/fig_133.png)

Then the homotopy $H$ induces some kind of "isomorphism" (a **natural transformation**) from $f_*$ to $g_*$.

*Proof.* $g_*$ has the induced definition

$$
g_*:[a]\longmapsto[g\circ a],\qquad g_*([a])=[g\circ a].
$$

And

$$
\big([\gamma]_\#\circ f_*\big)([a])=[\gamma]_\#\big([f\circ a]\big)=[\gamma]^{-1}[f\circ a][\gamma] .
$$

It suffices to prove

$$
g\circ a\ \underset{p}{\simeq}\ \gamma^{-1}*(f\circ a)*\gamma \qquad(\text{path homotopy})
$$

![Figure 134](/posts/basic-topology-note-2/fig_134.png)

Let

$$
h_t=\underbrace{\gamma}_{0\sim t}*H(a(s),t)*\underbrace{\gamma^{-1}}_{0\sim t},\qquad a_t=h_t\circ a ,
$$

$\square$

This proves that

$$
f\overset{H}{\simeq}g\ \xrightarrow{\ \pi_1\ }\ f_*\ \text{and}\ g_*\ \text{differ by a push-forward isomorphism}:\qquad g_*=[H(x_0,\cdot)]_\#\circ f_* .
$$

> **[Thm (homotopy invariance of the fundamental group)]**
>
> If $f:X\to Y$ is a homotopy equivalence, then $f_*$ is an isomorphism.

*Proof.*

$$
g\circ f\simeq\mathrm{id}_X \ \Longrightarrow\ g_*\circ f_*\ \text{differs from}\ \mathrm{id}_{\pi_1(X)}\ \text{only by an isomorphism} \ \Longrightarrow\ g_*\ \text{surjective},\ f_*\ \text{injective}.
$$

Similarly $f_*$ is surjective and $g_*$ is injective $\Rightarrow$ $f_*$ is an isomorphism. $\square$

- If $X\simeq Y$ and both are **path-connected**, then $\pi_1(X,x_0)\cong\pi_1(Y,y_0)$.

- In particular, for the special homotopy equivalence $\to$ deformation retraction: the inclusion map $i:A\hookrightarrow X$ induces an isomorphism $i_*$.

  - e.g. a contractible space $\simeq\{x_0\}$ $\Rightarrow$ its fundamental group is trivial; and it is path-connected, with trivial fundamental group.

**Example 40**　 The boundary of the Möbius strip is not a retract of it, otherwise the $\pi_1$ would be isomorphic.

More than one generator

$$
\Downarrow
$$

**Word**: $w=c_1^{\varepsilon_1}\cdots c_k^{\varepsilon_k}$, where $k$ is the word length.

If $w$ contains no segment $cc^{-1}$ or $c^{-1}c$, then $w$ is a **reduced word**.

> **[Def (free group)]**
>
> The reduced words over the alphabet $C$ form a group $F(C)$ $\to$ the **free group** generated by $C$; identity: the empty word.  
> Product $\to$ the reduced word of the concatenation;
> 
> $$w=c_1^{\varepsilon_1}\cdots c_k^{\varepsilon_k},\qquad w^{-1}=c_k^{-\varepsilon_k}\cdots c_1^{-\varepsilon_1}.$$
>

If $C$ is a **finite set with $n$ elements** $\to$ $F(C)$ is a finitely generated free group, and $n$ is its **rank** $\to$ $\operatorname{rank}F(C)$.

$C=\varnothing$: $F(C)$ is the trivial group; $C=\{a\}$: $F(C)\cong\mathbb Z$.

In general a group generated by $C$ is not a free group like $F(C)$

$$
\Downarrow
$$

there are also relations (relators).

> **[Thm]**
>
> If $G$ is **generated** by $C$ (not a free group), there exists a **unique homomorphism**
> 
> $$\xi:F(C)\to G$$
>
> s.t. $\forall a\in C$, $\xi$ maps $a$ (as a reduced word of length $1$) to $a$ (as an element of $G$).
>

The first isomorphism theorem for groups 

Some of the **words** are mapped to the identity of $G$ $\to$ and are then quotiented out: these words form $\ker\xi$.

> **[Def (relator)]**
>
> $\ker\xi$ is called the **relators** of $G$.

But $\xi$ is also hard to write down, since one would have to list all the words of $F(C)$ that map to the identity; in general, however, these relators can be generated by reasoning:

> **[Def (presentation)]**
>
> If every element of $R\subseteq F(C)$ is a relator of $G$, and the smallest normal subgroup of $F(C)$ containing $R$ is exactly $\ker\xi$ (the smallest normal subgroup "generated" by $R$, also the generating relations), then $R$ is called a **set of defining relators** of $G$, and the expression $\langle C\mid R\rangle$ is called a **presentation** of $G$, also written $F(C)/\ker\xi$.
> 
> $$\xi(r\in R)=1_G .$$
>

If $C=\{c_1,\dots,c_m\}$ and $R=\{r_1,\dots,r_n\}$ are both finite sets, the presentation is written

$$
\langle c_1,\dots,c_m\mid r_1,\dots,r_n\rangle
$$

$\to$ a **finitely presented group**.

The **smallest normal subgroup** containing $R$ is $[R]$, and one can show:

$$
[R]=\{x_1r_1^{\varepsilon_1}x_1^{-1}\cdots x_nr_n^{\varepsilon_n}x_n^{-1}\mid x_i\in F(C),\ r_i\in R,\ \varepsilon_i=\pm1\}.
$$

$[R]$ is closed under multiplication; and

$$
\begin{aligned} y\,(x_1r_1^{\varepsilon_1}x_1^{-1}\cdots x_nr_n^{\varepsilon_n}x_n^{-1}) &=(yx_1r_1^{\varepsilon_1}x_1^{-1}y^{-1})(yx_2r_2^{\varepsilon_2}x_2^{-1}y^{-1})\cdots(yx_nr_n^{\varepsilon_n}x_n^{-1}y^{-1})\,y, \end{aligned}
$$

so $y[R]\subseteq[R]y$; similarly $y[R]\supseteq[R]y$.

For $\forall$ normal subgroup containing $R$, call it $N$, $xN=Nx$, i.e. $\exists\, r,s\in N$ s.t.

$$
xr=sx\quad(r\in R),\qquad s=xrx^{-1}\in N,
$$

elements of the form $xrx^{-1}$ (and their products) are all $\in N$. Hence $[R]\subseteq N$.

**Example 41**　 A presentation of $F(C)$: $\langle C\mid\varnothing\rangle$.

**Example 42**　 $\mathbb Z_n$: $\langle c\mid c^n\rangle$.

> **[Def (free product of groups)]**
>
> Two groups $G_1=\langle C_1\mid R_1\rangle$, $G_2=\langle C_2\mid R_2\rangle$. Take copies of $C_1$, $C_2$ with empty intersection, $C_1'$, $C_2'$. There are natural homomorphisms $\eta_i:F(C_i)\to F(C_1'\cup C_2')$ that replace every letter by its copy, and $R_i'=\eta_i(R_i)$. Then the group
> 
> $$\langle C_1'\cup C_2'\mid R_1'\cup R_2'\rangle$$
>
> is called the **free product** of $G_1$ and $G_2$, written $G_1*G_2$.
>

Its elements: words $s_1s_2s_3\cdots s_k$, $s_i\in G_1\cup G_2$. Adjacent $s_2$, $s_3$ may both belong to $G_1$ or both to $G_2$.

A reduced word:

- if $s_i,s_{i+1}\in$ the same $G_j$, merge them into $s_i^*$;

- if $s_i\in G_j$ is the identity, delete it.

Then

$$
G_1*G_2=\{\text{all reduced words}\},
$$

i.e. all $s_1s_2\cdots s_n$ that cannot be reduced further.

The free product of groups $G_1$, $G_2$ can be characterized more abstractly, without relying on presentations:

![Figure 135](/posts/basic-topology-note-2/fig_135.png)

**Example 43**　 If $G$ is an **abelian group**, i.e. $\forall a,b\in G$ we have $ab=ba$, then $aba^{-1}b^{-1}=1$ is a relator.

If $G$ has a presentation $\langle C\mid R\rangle$ but is non-abelian, one can add such relations to make it commutative (**abelianization**):

$$
\langle C\mid R\cup\{aba^{-1}b^{-1}\mid a,b\in C\}\rangle .
$$

$$
[a,b]=aba^{-1}b^{-1}\ \longrightarrow\ \text{commutator},\qquad [G,G]=\{aba^{-1}b^{-1}\mid a,b\in G\}.
$$

Thus

$$
G\ \text{has abelianization}\ \cong G/[G,G].
$$

After abelianization the powers of the elements can be combined $\to$ written additively:

$$
c_1^{g_1}\cdots c_n^{g_n}\ \longrightarrow\ \rho(g)=g_1\langle c_1\rangle+\cdots+g_n\langle c_n\rangle .
$$

Each defining relation corresponds to a vector, hence to a matrix $\to$ the abelianized coefficient matrix.

## The van Kampen Theorem

$X$ is glued from basic pieces: $X=U_1\cup U_2$; find $\pi_1(X)$. $U_1,U_2$ are two open sets, $U_1\cup U_2=X$, $x_0\in U_1\cap U_2$, and $U_1\cap U_2$ is **path-connected**.

**The Seifert–van Kampen theorem**:

![Figure 136](/posts/basic-topology-note-2/fig_136.png)

> **[Van Kampen Thm]**
>
> Let $X,Y$ both be open subsets of $Z$, $Z=X\cup Y$, with $X\cap Y$ nonempty and path-connected. Let
> 
> $$i:X\cap Y\hookrightarrow X,\quad j:X\cap Y\hookrightarrow Y,\quad p:X\hookrightarrow X\cup Y,\quad q:Y\hookrightarrow X\cup Y$$
>
> be the corresponding inclusion maps:
> 

![Figure 137](/posts/basic-topology-note-2/fig_137.png)

>
> In $X\cap Y$ fix a base point $x_0$, and suppose $\pi_1(X,x_0)$ has the presentation $\langle C\mid R\rangle$, $\pi_1(Y,x_0)$ has the presentation $\langle D\mid S\rangle$, and the fundamental group of the intersection $\pi_1(X\cap Y,x_0)$ has the presentation $\langle E\mid T\rangle$.
>
> For each generator $e\in E$, fix a word over the alphabet $C$, $e_C$, s.t. in $\pi_1(X,x_0)$ evaluating by $e_C$ gives $i_\pi(e)$; likewise fix a word over $D$, $e_D$, such that in $\pi_1(Y,x_0)$ evaluating by $e_D$ gives $j_\pi(e)$. Then $\pi_1(X\cup Y,x_0)$ has the presentation
> 
> $$\langle C_{p_\pi}\cup D_{q_\pi}\mid R_{p_\pi}\cup S_{q_\pi}\cup\tilde E\rangle,\qquad \tilde E=\{p_\pi(e_C)^{-1}q_\pi(e_D)\mid e\in E\};$$
>
> or
> 
> $$\pi_1(X\cup Y,x_0)\cong\big(\pi_1(X,x_0)*\pi_1(Y,x_0)\big)/N,$$
>
> where $N$ is the **smallest normal subgroup** of the free product containing all words of the form $i_\pi(e)^{-1}j_\pi(e)$ ($e\in\pi_1(X\cap Y,x_0)$).
>

Comparison: $\langle C_{p_\pi}\cup D_{q_\pi}\mid R_{p_\pi}\cup S_{q_\pi}\rangle$ corresponds to the free product $\pi_1(X,x_0)*\pi_1(Y,x_0)$, and $\tilde E$ corresponds to $N$.

The generators of $\pi_1(X\cup Y,x_0)$ are $C_{p_\pi}\cup D_{q_\pi}$

$$
\Downarrow
$$

**A loop class in $X\cup Y$ $\xrightarrow{\ \text{reduces to}\ }$ a product of loop classes in $X$ and $Y$** (expressed by generators such as those of $C$, $D$), e.g. $\gamma\simeq\gamma_1\gamma_2$.

![Figure 138](/posts/basic-topology-note-2/fig_138.png)

The relations of the presentation:

1.  inherited from $X$ and $Y$;

2.  the relations in $\tilde E$: if the word representing a path contains a segment of the form $p_\pi(e_C)$, it may be replaced by $q_\pi(e_D)$.

**Merge** $\pi_1(X)$ and $\pi_1(Y)$ ($\to$ free product $\to$ the elements of $\pi_1(X\cup Y)$ are words in which elements of $\pi_1(X)$ and $\pi_1(Y)$ alternate) without distinguishing them.

① $\forall[\alpha]\in\pi_1(X\cap Y,x_0)$, we have

$$
(i_X^{X\cap Y})_*([\alpha])=(i_Y^{X\cap Y})_*([\alpha]) :
$$

$[\alpha]$ projected into $X$ and into $Y$ may correspond to different generators.

![Figure 139](/posts/basic-topology-note-2/fig_139.png)

![Figure 140](/posts/basic-topology-note-2/fig_140.png)

$$
\langle a,b\rangle*\langle c,d\rangle\ni acbdadbc
$$

![Figure 141](/posts/basic-topology-note-2/fig_141.png)

Reducing only by the free product rules: $a\,(cb)\,dadbc$.

But $b$ and $c$ are essentially the same:

$$
[b]=(i_X^{X\cap Y})_*([\alpha]),\qquad [c]=(i_Y^{X\cap Y})_*([\alpha])
$$

$$
\Downarrow
$$

$$
a\alpha^2dad\alpha^2,\qquad ab^2dadb^2,\qquad a_1a_2^2a_3a_1a_3a_2^2 .
$$

![Figure 142](/posts/basic-topology-note-2/fig_142.png)

![Figure 143](/posts/basic-topology-note-2/fig_143.png)

*Labels: 交集 = intersection, 平凡群 = trivial group.*

$$
\pi_1\big(\text{the space in the figure above}\big)=\langle a\mid\varnothing_X\cup\varnothing_Y\cup\tilde E\rangle=\langle a\mid a^{-1}\rangle \ \text{or}\ \langle a\mid a\rangle=\text{trivial group}.
$$

$b$ in $X$ is $a$, in $Y$ is empty ($e_{x_0}$) $\to$ this tells us that $e_{x_0}$ and $b$ are homotopic in $X\cup Y$; this is not seen by looking inside $X\cup Y$, but is a result of algebraic topology.

$$
\begin{array}{ccccc} b & \xrightarrow{\ i_X^{X\cap Y}\ } & a & \longrightarrow & \cdots\\[2pt] b & \xrightarrow{\ i_Y^{X\cap Y}\ } & e_{x_0} & \longrightarrow & \cdots \end{array} \qquad\text{(the two are the same in } X\cup Y \text{)}
$$

Just write out one presentation $\langle\ \mid\ \rangle$. Then $a^{-1}e_{x_0}$ is the identity.

**Special case: $X$ simply connected.**

$$
\pi_1(X\cup Y)=\langle D_{q_\pi}\mid S_{q_\pi}\cup\tilde E\rangle,\qquad \tilde E=\{q_\pi(e_D)\mid e\in E\}.
$$

**Example 44** The fundamental group of the torus $\pi_1(T^2)$　

![Figure 144](/posts/basic-topology-note-2/fig_144.png)

$$
\begin{aligned} X&=T^2-\{pt\}\simeq S^1\vee S^1 && \text{open},\\ Y&=\mathring D^2\simeq\{pt\} && \text{open},\\ X\cap Y&\simeq S^1 && \text{open \& path-connected}. \end{aligned}
$$

then

$$
\pi_1(T^2)=\langle\underbrace{[a]_{T^2},[b]_{T^2}}_{\text{generators}}\mid\tilde E\rangle,\qquad \tilde E=\{p_\pi(e_C)\mid e\in E\}.
$$

![Figure 145](/posts/basic-topology-note-2/fig_145.png)

*Labels: 一样 = the same.*

$$
\pi_1(T^2)=\big\langle[a]_{T^2},[b]_{T^2}\ \big|\ [a]_{T^2}[b]_{T^2}[a]_{T^2}^{-1}[b]_{T^2}^{-1}\big\rangle .
$$

Is $aba^{-1}b^{-1}$ really the identity? That is not so obvious either.

![Figure 146](/posts/basic-topology-note-2/fig_146.png)

*Labels: 可以取下来 = can be taken off.*

**Example 45**　 $\pi_1(\mathbb R^3\setminus\text{standard }S^1)$:

![Figure 147](/posts/basic-topology-note-2/fig_147.png)

$\simeq S^1$.

**Example 46**　 $\mathbb R^n\setminus\{k\text{ points}\}\simeq\underbrace{S^{n-1}\vee\cdots\vee S^{n-1}}_{k\text{ wedge summands}}$.

![Figure 148](/posts/basic-topology-note-2/fig_148.png)

## Surfaces and Fundamental Groups of Closed Surfaces

**Surface** $\to$ a 2-manifold that is a Hausdorff space:

$$
\forall x\in X,\ \exists\, x \text{'s open neighborhood } U \text{ s.t. } U\cong\underset{x\in X\setminus\partial X}{\mathbb R^2}\ \text{or}\ \underset{x\in\partial X}{\mathbb R^2_+} .
$$

We care about boundaryless, compact 2-manifolds: **closed surfaces**.

> **[Def (connected sum $\#$)]**
>
> Remove an open disk, then **glue** the boundaries $\partial D\cong S^1$ to obtain the **connected sum**.

The orientable surface of **genus** $g$

$$
\Sigma_g=gT^2=\underbrace{T^2\#\cdots\#T^2}_{g\text{ copies}} .
$$

① $\pi_1(T^2-D)=\ ?$

![Figure 149](/posts/basic-topology-note-2/fig_149.png)

② $T^2\#T^2$:

![Figure 150](/posts/basic-topology-note-2/fig_150.png)

*Labels: 与此处方向无关，仅换各边的符号即可 = independent of the direction here, one only needs to change the symbols of the edges.*

$$
\Sigma_2=(a_1b_1a_1^{-1}b_1^{-1})(a_2b_2a_2^{-1}b_2^{-1}),\qquad \Sigma_g=(a_1b_1a_1^{-1}b_1^{-1})\cdots(a_gb_ga_g^{-1}b_g^{-1}).
$$

**Non-orientable surface**:

$$
\mathbb RP^2=\{\mathbb R^3 \text{, lines through } O \text{, as a set}\}\cong D^2\ \text{with antipodal points glued}=aa\quad(\text{polygon representation}).
$$

![Figure 151](/posts/basic-topology-note-2/fig_151.png)

*Labels: 对径点粘合 = antipodal points glued.*

Connected sum:

![Figure 152](/posts/basic-topology-note-2/fig_152.png)

*Labels: 粘合 = glued.*

![Figure 153](/posts/basic-topology-note-2/fig_153.png)

$$
mP^2=\underbrace{\mathbb RP^2\#\cdots\#\mathbb RP^2}_{m}\quad\text{surface of genus } m \text{, non-orientable} \ =(a_1a_1)(a_2a_2)\cdots(a_ma_m)\quad(\text{polygon representation}).
$$

> **[Thm (Classification of closed surfaces)]**
>
> Every closed surface is homeomorphic to exactly one of $gT^2$ ($g\ge0$) or $mP^2$ ($m\ge1$).

The proof is not easy.

Let us compute the fundamental groups:

**Example 47**　 $\pi_1(2T^2)=\ ?$

$$
2T^2=(a_1b_1a_1^{-1}b_1^{-1})(a_2b_2a_2^{-1}b_2^{-1}) .
$$

![Figure 154](/posts/basic-topology-note-2/fig_154.png)

*Labels: 单连通 = simply connected.*

$X$ can be deformation retracted onto its own boundary, so

![Figure 155](/posts/basic-topology-note-2/fig_155.png)

*Labels: 粘合 = glued.*

then

$$
X\simeq S^1\vee S^1\vee S^1\vee S^1 \ \Longrightarrow\ \pi_1(X)\cong\pi_1(S^1\vee S^1\vee S^1\vee S^1)\cong\mathbb Z*\mathbb Z*\mathbb Z*\mathbb Z=\langle[a_1],[a_2],[b_1],[b_2]\rangle .
$$

$$
\pi_1(X\cap Y)=\pi_1\big(\text{annular region}\big)=\pi_1(S^1)\cong\mathbb Z=\langle[c]\rangle .
$$

![Figure 156](/posts/basic-topology-note-2/fig_156.png)

then

$$
\pi_1(2T^2)\cong\langle a_1,b_1,a_2,b_2\mid a_1b_1a_1^{-1}b_1^{-1}a_2b_2a_2^{-1}b_2^{-1}\rangle .
$$

Generalization:

> **[Fundamental groups of closed surfaces]**
> 
> $$\pi_1(gT^2)=\langle a_1,a_2,\dots,a_g,b_1,\dots,b_g\mid(a_1b_1a_1^{-1}b_1^{-1})\cdots(a_gb_ga_g^{-1}b_g^{-1})\rangle \quad(\text{the relation is the polygon representation}),$$
> 
> $$\pi_1(mP^2)=\langle a_1,a_2,\dots,a_m\mid a_1a_1a_2a_2\cdots a_ma_m\rangle .$$
>

The generators $a_i,b_i$ here are path classes. This is because going once around the middle of the polygon $\simeq$ going once around the boundary $\simeq$ the polygon representation.

In particular, $\pi_1(T^2)$ is abelian, $\pi_1(T^2)\cong\mathbb Z\times\mathbb Z$ (the direct product of groups); $\pi_1(\mathbb RP^2)=\langle a\mid a^2\rangle=\mathbb Z/2\mathbb Z$.

> **[Proposition]**
> 
> $$\pi_1(X\times Y)\cong\pi_1(X)\times\pi_1(Y).$$
>

*Proof.* A path in $X\times Y$ is completely determined by its components: $\alpha:I\to X$, $\beta:I\to Y$ are paths in $X$ and $Y$ respectively. A homotopy is also determined by its components in each space. $\square$

When using van Kampen, if $X,Y$ are closed subsets, it also works provided each is a deformation retract of some open neighborhood.
