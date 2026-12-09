---
title: "🤧Solid State Physics Note (1) | Crystal Structure and Its Symmetry"
date: 2021-05-13T13:36:00+08:00
draft: false
math: true
tags: ["Solid State Physics", "Condensed Matter", "Band Theory", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Things are slowly getting better,

<!--more-->

knocking out the deadlines one by one feels great,

but I feel my vision is too shallow; I can't see very far.

**Handwritten original (PDF):** [solidstate_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_01/solidstate_01_handwritten.pdf)

**LaTeX typeset version (PDF):** [solidstate_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_01/solidstate_01_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/371963937>

---

## 1　Crystal Structure and Its Symmetry

## 1.1　Crystal Lattice and Its Translational Symmetry

### I. Crystal Structure and Basis

**1. Crystal structure**

**Crystal lattice**: the regular arrangement of atoms in a crystal.  
**Crystal structure**: the specific form in which the atoms of a crystal are arranged.

Common crystal structures:

**① Simple cubic (sc) structure. Coordination number**: the number of nearest-neighbour atoms around each atom. Coordination number: 6. e.g. the $\alpha$ phase of Po (polonium).

**② Body-centred cubic (bcc) crystal structure** One more atom is placed at the centre of the cube. Coordination number: 8.  
e.g. quite a lot of metals: the alkali metals Li, Na, K, Rb, Cs; the refractory metals W, Mo, Nb, Ta.

![Figure 1](/posts/solid-state-physics-note-1/fig_1.png)

*Labels: 体心构成的点阵 = the lattice formed by the body centres, 确实有周期性 = indeed periodic.*

**③ Close-packed crystal structures** If a crystal structure is viewed as a regular packing of atomic spheres, neither sc nor bcc is the densest packing. The densest arrangement within a plane is shown below and is called a **close-packed plane**. Stacking close-packed planes gives a three-dimensional structure: A is the first layer, the second layer can sit at B or C, ……

![Figure 2](/posts/solid-state-physics-note-1/fig_2.png)

The first layer sits at the A sites, the second layer can be at B or C $\longrightarrow$ all kinds of periodic stacking sequences are possible.

Stacking in the order ABCABC$\cdots$ gives the **face-centred cubic** (fcc) crystal structure.

![Figure 3](/posts/solid-state-physics-note-1/fig_3.png)

*Labels: 第一层（粗实线）球心在 = first layer (thick solid lines): sphere centres at, 第二层（虚线）球心在 = second layer (dashed lines): sphere centres at, 第三层（点线）球心在 = third layer (dotted lines): sphere centres at.*

Coordination number 12. e.g. Cu, Ag, Au, Al, Ni.

![Figure 4](/posts/solid-state-physics-note-1/fig_4.png)

*Labels: 相邻的密排面 = adjacent close-packed planes, 一个原子的 = of one atom, 个近邻 = nearest neighbours.*

In the fcc structure the surroundings of every atom have the same form and the same orientation. 

Stacking in the order ABABAB$\cdots$ gives the **hexagonal close-packed** (hcp) crystal structure.

![Figure 5](/posts/solid-state-physics-note-1/fig_5.png)

*Labels: 第一、三层（实线） = first and third layers (solid lines), 第二层（虚线） = second layer (dashed lines).*

![Figure 6](/posts/solid-state-physics-note-1/fig_6.png)

*Labels: 俯视图 = top view.*

![Figure 7](/posts/solid-state-physics-note-1/fig_7.png)

Coordination number: 12, but the atoms on the A and B sites are in different situations (inequivalent): seen from an A-site atom, the B-site atoms of the layers above and below form triangles; seen from a B-site atom, the A-site atoms of the layers above and below form triangles, with orientations differing by $180^\circ$.  
e.g. Be, Mg, Zn, Cd, Ti.

**④ Diamond structure** Besides the face centres and the corners, 4 more atoms sit on the 4 body diagonals: 2 at $\tfrac14$ of the body diagonal and 2 at $\tfrac34$ of the body diagonal.

![Figure 8](/posts/solid-state-physics-note-1/fig_8.png)

![Figure 9](/posts/solid-state-physics-note-1/fig_9.png)

*Labels: 四面体配位 = tetrahedral coordination.*

The atoms at the cube corners and face centres ($\circ$) and the atoms inside the cube ($\bullet$) are two kinds of inequivalent atoms (equal in number): each $\circ$ is bonded to 4 $\bullet$, and each $\bullet$ to 4 $\circ$. The coordination number is 4, but the two kinds of tetrahedra differ in orientation by $90^\circ$.

Besides diamond, the important elemental semiconductor crystals such as Si and Ge also have this crystal structure.

------------------------------------------------------------------------

**Compound crystals**

**⑤ NaCl crystal** Each ion has 6 ions of the other species as nearest neighbours; coordination number 6. Obviously the two kinds of ions are inequivalent.  
e.g. all alkali-halide crystals have the NaCl crystal structure.

**⑥ CsCl crystal** Similar to body-centred, but the body-centre site holds one kind of ion and the corners the other kind. Coordination number 8.  
e.g. CsCl, TlBr, TlI, NH$_4$Cl.

![Figure 10](/posts/solid-state-physics-note-1/fig_10.png)

**⑦ Cubic zinc sulfide (ZnS) structure** In the diamond structure, put one kind of ion on the face-centred-cubic sites and the other kind on the body-diagonal sites (i.e. replace $\circ$, $\bullet$ in the diamond figure above by two kinds of ions). Coordination number 4. e.g. ZnS, CuF, CuCl, AgI, ZnSe.

**⑧ Perovskite (ABO$_3$) structure** e.g. BaTiO$_3$, LiNbO$_3$, PbZrO$_3$.

![Figure 11](/posts/solid-state-physics-note-1/fig_11.png)

*Labels: 灰色大球 = large grey spheres.*

**2. Simple lattices and composite lattices**

**Simple lattice** (Bravais lattice): the lattice of the sc, bcc and fcc structures. Under a translation from one atom to any other atom, the lattice structure is completely restored.

**Composite lattice**: the hcp, diamond, NaCl, CsCl, ZnS and ABO$_3$ structures. Under a translation from one atom (ion) to another, the lattice is not restored; it can be viewed as 2 or more interpenetrating Bravais lattices.

- e.g. diamond lattice: 2 kinds of inequivalent atoms; each kind ($\circ$, $\bullet$) forms a face-centred Bravais lattice, the two shifted by $\tfrac14$ of the length along the body diagonal.

- e.g. NaCl lattice: 2 face-centred Bravais lattices, shifted by $\tfrac12$ of the length along an edge.

- e.g. CsCl: 2 simple-cubic Bravais lattices, shifted by $\tfrac12$ along the body diagonal.

- e.g. ABO$_3$: 5 simple-cubic Bravais lattices.

**3. Basis**

Not only are compound crystals (containing several kinds of atoms) composite lattices; elemental crystals (containing a single kind of atom) can also form composite lattices.

> **[Basis]**
>
> **Basis**: the elementary, identical structural unit.
>
> - Simple lattice: the basis contains only one atom;
>
> - Composite lattice: the basis can contain 2 or more atoms. e.g. diamond, the basis is 2 C atoms; ABO$_3$ structure, the basis is 5 ions.
>
> Also, there are many possible choices of basis.

### II. Lattice Points and Lattices

Ignore the details of how the atoms are distributed within the basis and describe it by a single geometric point $\longrightarrow$ **lattice point**; the crystal lattice is thereby abstracted into a purely geometric structure $\longrightarrow$ **lattice**.

> **[Lattice and crystal structure]**
>
> Arranging the basis according to the lattice gives the crystal structure:
> 
> $$\langle\text{lattice}\rangle+\langle\text{basis}\rangle=\langle\text{crystal structure}\rangle .$$
>

### III. Basis Vectors & Cells

**1. Basis vectors**

> **[Basis vectors]**
>
> To describe a lattice, one can always choose $\vec a_1,\vec a_2,\vec a_3$ as **basis vectors** such that
> 
> $$\vec R_l=l_1\vec a_1+l_2\vec a_2+l_3\vec a_3=\sum_{i=1}^3 l_i\vec a_i\qquad(l_i\in\mathbb Z)$$
>
> covers all the lattice points of the lattice.
>

Mathematically, the lattice can be described by a point-density function:

$$
\rho(\vec r)=\sum_{\vec R_l}\delta(\vec r-\vec R_l),
$$

a sum of $\delta$ functions.

**A specific translational symmetry**: $\rho(\vec r+\vec R_l)=\rho(\vec r)$. This translational symmetry extends to every physical quantity of the crystal, e.g. the electron potential $V(\vec r+\vec R_l)=V(\vec r)$. Compared with arbitrary translational symmetry $\longrightarrow$ the symmetry is broken; this is called **broken translational symmetry**.

The choice of $\vec a_1,\vec a_2,\vec a_3$ is not unique, but for every choice the cell volume $\vec a_1\cdot(\vec a_2\times\vec a_3)$ is the same.

**2. Cells**: primitive cell, conventional cell, W-S cell.

**(1)** A **primitive cell** is a volume of space which, when translated by all $\vec R_l$, fills the whole space without gaps. One can then take the parallelepiped spanned by the basis vectors $\vec a_1,\vec a_2,\vec a_3$ as the primitive cell, with volume

$$
\Omega=\vec a_1\cdot(\vec a_2\times\vec a_3),
$$

which contains only one lattice point.

The choice of basis vectors is not unique; by convention the standard basis vectors & primitive cells are:

![Figure 12](/posts/solid-state-physics-note-1/fig_12.png)

*Labels: 点阵（简单立方） = lattice (simple cubic), 点阵（体心立方） = lattice (body-centred cubic), 点阵（面心立方） = lattice (face-centred cubic).*

$$
\begin{gathered} \begin{pmatrix}\vec a_1\\ \vec a_2\\ \vec a_3\end{pmatrix}=A\begin{pmatrix}\vec i\\ \vec j\\ \vec k\end{pmatrix}:\qquad A_{\rm sc}=a\begin{pmatrix}1&&\\&1&\\&&1\end{pmatrix},\\ A_{\rm bcc}=\frac a2\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix},\qquad A_{\rm fcc}=\frac a2\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix},\\ \det A_{\rm sc}=a^3,\qquad \det A_{\rm bcc}=\tfrac12a^3,\qquad \det A_{\rm fcc}=\tfrac14a^3 \qquad(\text{volume per lattice point}). \end{gathered}
$$

**(2) Conventional cell** To reflect the macroscopic symmetry of the lattice, one often chooses a non-primitive cell, called the **conventional cell**; $\vec a,\vec b,\vec c$ are called the **crystal axes** and are generally taken to be orthogonal. For example, for the sc, bcc and fcc lattices the cube can be taken as the conventional cell:

![Figure 13](/posts/solid-state-physics-note-1/fig_13.png)

**(3)** **W-S cell** (Wigner–Seitz cell): a structural unit of the lattice that fully reflects both the translational symmetry and the macroscopic symmetry of the lattice. To construct the W-S cell of a lattice point: connect it to its neighbouring lattice points and draw the perpendicular bisector planes.

- The W-S cell of bcc is a 14-faced polyhedron: the bisector planes of the $\tfrac12$ body diagonals $+$ the square end faces;

- The W-S cell of fcc: a rhombic dodecahedron.

## 1.2　Crystal Rows and Crystal Planes

### I. Crystal Rows and Their Direction Indices

The lattice points are distributed on a family of mutually parallel straight lines $\longrightarrow$ these lines are **crystal rows**; one family of crystal rows should contain all lattice points.  
The direction of a crystal row $\longrightarrow$ **crystal direction**.

Going from one lattice point along a given crystal direction to the nearest lattice point, the translation vector is $\vec R_l=l_1\vec a_1+l_2\vec a_2+l_3\vec a_3$; the direction can be labelled by $l_1,l_2,l_3$, written $[l_1l_2l_3]$, and these are called the **direction indices**.

- $\vec R_l$ is the shortest translation vector, so $l_1,l_2,l_3$ are coprime integers.

- $l_i$ can be positive or negative; a negative index $-l_i$ can be written $\bar l_i$.

- $\langle l_1l_2l_3\rangle$ is commonly used to denote a set of symmetry-related directions in the lattice. e.g. for an sc crystal, $\langle111\rangle$ stands for $[111]$, $[\bar111]$, $[1\bar11]$, $[11\bar1]$, $[\bar1\bar11]$, $[\bar11\bar1]$, $[1\bar1\bar1]$, $[\bar1\bar1\bar1]$, 8 directions in total.

### II. Crystal Planes and the Law of Rational Indices

The lattice points (besides being viewed as arranged on a family of parallel lines) can also be viewed as lying on parallel planes $\longrightarrow$ **crystal planes**, determined by their normal direction.

Taking a lattice point as the origin, the equation of the crystal plane with normal direction $\vec e_n$ at distance $\mu d$ is

$$
\vec x\cdot\vec e_n=\mu d .
$$

Taking the basis vectors $\vec a_1,\vec a_2,\vec a_3$ as coordinate axes, let the intercepts of this plane with the 3 axes be $r_\mu\vec a_1,\ s_\mu\vec a_2,\ t_\mu\vec a_3$; then

$$
a_1r_\mu\cos(\vec a_1,\vec e_n)=\mu d,\qquad a_2s_\mu\cos(\vec a_2,\vec e_n)=\mu d,\qquad a_3t_\mu\cos(\vec a_3,\vec e_n)=\mu d,
$$

$$
\Longrightarrow\quad \cos(\vec a_1,\vec e_n):\cos(\vec a_2,\vec e_n):\cos(\vec a_3,\vec e_n)=\frac1{a_1r_\mu}:\frac1{a_2s_\mu}:\frac1{a_3t_\mu}.
$$

Thus: the cosines of the angles between the normal $\vec e_n$ and the coordinate axes $\vec a_i$, $\cos(\vec a_i,\vec e_n)$, are in the same ratio as the reciprocals of the intercepts.

> **[Haüy's law of rational indices]**
>
> $r_\mu,\ s_\mu,\ t_\mu$ are all **rational numbers**.

*Proof.* In this family of planes there must be 3 planes passing through the lattice points at the tips of $\vec a_1,\vec a_2,\vec a_3$ (since every lattice point lies on some plane of the family). Let them be the $h_1,h_2,h_3$-th planes, whose intercepts are $a_1,a_2,a_3$; hence

$$
r_\mu=\frac{\mu}{h_1},\qquad s_\mu=\frac{\mu}{h_2},\qquad t_\mu=\frac{\mu}{h_3}.
$$

$\mu$ and $h_i$ are all integers, so $r_\mu,\ s_\mu,\ t_\mu$ are all rational.

Take $\mu=1$; then $\frac{a_i}{h_i}\cos(\vec a_i,\vec e_n)=d$ ($i=1,2,3$), which is the equation of the first plane. Let the position vector of a lattice point on this (first) plane be $\vec R_l=l_1\vec a_1+l_2\vec a_2+l_3\vec a_3$; then

$$
\vec R_l\cdot\vec e_n=d\ \longrightarrow\ a_1l_1\cos(\vec a_1,\vec e_n)+\cdots=d .
$$

Since $\frac{a_i}{h_i}\cos(\vec a_i,\vec e_n)=d$, we get

$$
l_1h_1+l_2h_2+l_3h_3=1 .
$$

If the $h_i$ are not coprime, a common factor can be pulled out: $h_i=mh_i'$, s.t. the $h_i'$ are coprime,

$$
m(l_1h_1'+l_2h_2'+l_3h_3')=1\quad\Longrightarrow\quad \underbrace{l_1h_1'+l_2h_2'+l_3h_3'}_{\text{all integers}}=\frac1m\ \ \text{is a fraction},
$$

a contradiction $\longrightarrow$ hence $h_1,h_2,h_3$ are coprime! $\square$

> **[Plane indices]**
>
> Indexing of crystal planes: $(h_1h_2h_3)$; a set of symmetry-related planes with different orientations is written $\{h_1h_2h_3\}$.

### III. Plane Indices and Miller Indices

**Plane indices** $(h_1h_2h_3)$: with the basis vectors $\vec a_1,\vec a_2,\vec a_3$ as the coordinate system.

**Miller indices** $(hkl)$: with the three edges $\vec a,\vec b,\vec c$ of the conventional cell as the coordinate system.

.

## 1.3　Reciprocal Lattice

### I. Fourier Transform of the Lattice: the Reciprocal Lattice

The direct lattice (defined in the real space of the crystal) can be described by

$$
\rho(\vec r)=\sum_l\delta(\vec r-\vec R_l)
$$

(this is just the particle-number density). Its Fourier transform is the **reciprocal lattice** (defined in momentum space):

$$
\rho(\vec k)=\sum_l\int_{-\infty}^{+\infty}\delta(\vec r-\vec R_l)\,e^{-i\vec k\cdot\vec r}\,d\vec r=\sum_l e^{-i\vec k\cdot\vec R_l}.
$$

To get the explicit form of $\rho(\vec k)$, the three basis vectors of the direct lattice $\vec a_1,\vec a_2,\vec a_3$ (they only need to be linearly independent and have the right dimensions!) can be used to define the momentum-space basis vectors $\vec b_1,\vec b_2,\vec b_3$:

> **[Reciprocal lattice basis vectors]**
> 
> $$\vec b_1=2\pi\,\frac{\vec a_2\times\vec a_3}{\vec a_1\cdot(\vec a_2\times\vec a_3)},\quad\cdots\qquad \vec a_i\cdot\vec b_j=2\pi\delta_{ij}.$$
>
> $\vec b_i$ has dimension $L^{-1}$. The convenience of defining $\vec b_i$ this way is that $\vec a_i\cdot\vec b_j=2\pi\delta_{ij}$.
>

With $\vec R_l=l_1\vec a_1+l_2\vec a_2+l_3\vec a_3$ and $\vec k=k_1\vec b_1+k_2\vec b_2+k_3\vec b_3$, we have $\vec k\cdot\vec R_l=2\pi(k_1l_1+k_2l_2+k_3l_3)$. Substituting:

$$
\begin{aligned} \rho(\vec k)&=\sum_l e^{-i\vec k\cdot\vec R_l}=\sum_{l_1,l_2,l_3}e^{-i2\pi(k_1l_1+k_2l_2+k_3l_3)}\\ &=\sum_{h_1h_2h_3}\delta(k_1-h_1)\,\delta(k_2-h_2)\,\delta(k_3-h_3)=\Omega^*\sum_h\delta(\vec k-\vec K_h), \end{aligned}
$$

where the Poisson summation formula $\sum_l e^{i2\pi lx}=\sum_h\delta(x-h)$ was used, and $\vec K_h=h_1\vec b_1+h_2\vec b_2+h_3\vec b_3$.

So the Fourier transform of $\rho(\vec r)$ is a sum of $\delta$ functions in wave-vector space; the $\vec K_h$ are then the reciprocal lattice points, and $\{\vec b_i\}$ are the reciprocal lattice basis vectors.

Volume of the primitive cell of the reciprocal lattice: $\Omega^*=\vec b_1\cdot(\vec b_2\times\vec b_3)$.

Physical meaning: the change in momentum of an electron in a periodic structure is $\Delta\vec k=\vec K_h$.

### II. Properties of the Reciprocal Lattice

**1. The direct and reciprocal basis vectors are mutually orthogonal**: $\vec a_i\cdot\vec b_j=2\pi\delta_{ij}$. Or, written as

$$
AB^{T}=2\pi I,\qquad B_{ij}=2\pi\,\frac{C_{ij}}{|A|},\qquad A=\begin{pmatrix}\vec a_1\\ \vec a_2\\ \vec a_3\end{pmatrix},\ \ B=\begin{pmatrix}\vec b_1\\ \vec b_2\\ \vec b_3\end{pmatrix},\ \ |A|=\Omega,
$$

$C_{ij}$ is the cofactor, in $A$, of the element $A_{ij}$, i.e. $B^{T}=2\pi A^{-1}$. Hence

$$
\vec K_h\cdot\vec R_l=2\pi(h_1l_1+h_2l_2+h_3l_3)=2\pi n,\qquad n\in\mathbb Z.
$$

> **[Properties 2–3 of the reciprocal lattice]**
>
> 2.  $\Omega^*=(2\pi)^3/\Omega$. 3.  The direct and reciprocal lattices are each other's reciprocal lattice.

**4. Brillouin zone** In solid state physics, the parallelepiped spanned by $\vec b_1,\vec b_2,\vec b_3$ is rarely used as the primitive cell of the reciprocal lattice; instead the W-S primitive cell of the reciprocal lattice is used.

> **[First Brillouin zone]**
>
> The W-S cell of the reciprocal lattice is the **first Brillouin zone**.

**5. The reciprocal lattice retains all the macroscopic symmetry of the direct lattice**

Let $g$ be a point-group operation of the direct lattice. If $\vec R_l$ is a direct lattice vector, then $g\vec R_l$ is also a direct lattice vector; let $g^{-1}$ be the inverse of $g$, then $g^{-1}\vec R_l$ is also a direct lattice vector. For any reciprocal lattice vector $\vec K_h$,

$$
\underbrace{\vec K_h}_{\text{reciprocal lattice vector}}\cdot\underbrace{g^{-1}\vec R_l}_{\text{direct lattice vector}}=2\pi n .
$$

Since point-group operations are orthogonal transformations, i.e. the distance between two points in space is unchanged by the operation:

$$
g(\vec K_h\cdot g^{-1}\vec R_l)=g\vec K_h\cdot gg^{-1}\vec R_l=g\vec K_h\cdot\vec R_l=2\pi n .
$$

Hence if $\vec K_h$ is a reciprocal lattice vector, so is $g\vec K_h$. Thus $g\vec K_h$ and $g^{-1}\vec K_h$ are both reciprocal lattice vectors $\longrightarrow$ the direct and reciprocal lattices have the same symmetry.

**6. A family of planes $(h_1h_2h_3)$ of the direct lattice is perpendicular to a reciprocal lattice vector**

> **[Crystal planes and reciprocal lattice vectors]**
>
> The family of planes $(h_1h_2h_3)$ of the direct lattice is perpendicular to the reciprocal lattice vector $\vec K_h=h_1\vec b_1+h_2\vec b_2+h_3\vec b_3$, and the interplanar spacing is
> 
> $$d_{h_1h_2h_3}=\frac{2\pi}{|\vec K_h|}.$$
>

*Proof.* As shown in 1.2, a set of coprime plane indices $(h_1h_2h_3)$ denotes the plane of the family closest to the origin, which intersects the basis vectors at $\frac1{h_1}\vec a_1,\ \frac1{h_2}\vec a_2,\ \frac1{h_3}\vec a_3$; then $\frac1{h_1}\vec a_1-\frac1{h_2}\vec a_2$ lies in the plane. And

$$
\vec K_h\cdot\Big(\frac1{h_1}\vec a_1-\frac1{h_2}\vec a_2\Big)=(h_1\vec b_1+h_2\vec b_2+h_3\vec b_3)\cdot\Big(\frac1{h_1}\vec a_1-\frac1{h_2}\vec a_2\Big)=\vec b_1\cdot\vec a_1-\vec b_2\cdot\vec a_2=0 .
$$

Hence the reciprocal lattice vector determined by $h_{1,2,3}$, $\vec K_h=h_1\vec b_1+h_2\vec b_2+h_3\vec b_3$, is perpendicular to the in-plane vector $\frac1{h_1}\vec a_1-\frac1{h_2}\vec a_2$, and likewise to $\frac1{h_1}\vec a_1-\frac1{h_3}\vec a_3$ $\longrightarrow$ $\vec K_h$ is perpendicular to the $(h_1h_2h_3)$ planes.

The normal vector is $\vec e_n=\vec K_h/|\vec K_h|$, so the interplanar spacing is

$$
\frac1{h_1}\vec a_1\cdot\vec e_n=\frac{2\pi}{|\vec K_h|}.
$$

$\square$

**7. A periodic function on the direct lattice** (e.g. the potential $V(\vec r)=V(\vec r+\vec R_l)$) can be expanded in a Fourier series in the $\vec K_h$

> **[Fourier series of a periodic function]**
> 
> $$V(\vec r)=\sum_h V(\vec K_h)\,e^{i\vec K_h\cdot\vec r},\qquad V(\vec K_h)=\frac1\Omega\int_\Omega V(\vec r)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r .$$
>

(think of it as a Fourier expansion)

*Proof.* **(Periodicity)**

$$
V(\vec r+\vec R_l)=\sum_h V(\vec K_h)\,e^{i\vec K_h\cdot(\vec r+\vec R_l)},\qquad \text{since } e^{i\vec K_h\cdot\vec R_l}=e^{i2\pi n}=1,
$$

hence $V(\vec r+\vec R_l)=\sum_h V(\vec K_h)e^{i\vec K_h\cdot\vec r}=V(\vec r)$: the periodicity holds!

**(Coefficients)** From $V(\vec r)=\sum_h V(\vec K_h)e^{i\vec K_h\cdot\vec r}$,

$$
\int_\Omega V(\vec r)\,e^{-i\vec K_{h'}\cdot\vec r}\,d\vec r=\sum_h V(\vec K_h)\int_\Omega e^{i(\vec K_h-\vec K_{h'})\cdot\vec r}\,d\vec r,
$$

$$
(\vec K_h-\vec K_{h'})\cdot\vec r=\Big(\sum h_i\vec b_i-\sum h_i'\vec b_i\Big)\cdot\sum x_i\vec a_i=2\pi\sum(h_i-h_i')x_i .
$$

For the integration domain of one primitive cell $\Omega$, in $\vec r=\sum x_i\vec a_i$ we have $x_i\in[0,1]$, so $d^3\vec r=\vec a_1dx_1\cdot(\vec a_2dx_2\times\vec a_3dx_3)=\Omega\,dx_1dx_2dx_3$. Hence

$$
\begin{aligned} \int_\Omega V(\vec r)\,e^{-i\vec K_{h'}\cdot\vec r}\,d\vec r &=\sum_h V(\vec K_h)\int_\Omega e^{i(\vec K_h-\vec K_{h'})\cdot\vec r}\,d\vec r\\ &=\sum_h V(\vec K_h)\int_0^1\!\!\int_0^1\!\!\int_0^1 e^{2\pi i\sum(h_i-h_i')x_i}\,\Omega\,dx_1dx_2dx_3\\ &=\Omega\sum_h V(\vec K_h)\,\delta_{h_1h_1'}\delta_{h_2h_2'}\delta_{h_3h_3'}=\Omega\,V(\vec K_{h'}), \end{aligned}
$$

so that $V(\vec K_h)=\frac1\Omega\int_\Omega V(\vec r)e^{-i\vec K_h\cdot\vec r}d\vec r$. $\square$

## 1.4　Macroscopic Symmetry of Crystals

### I. Describing Macroscopic Symmetry

**1. Symmetry operations**

Point symmetry operations: inversion through a point & rotation about an axis, and their combinations $\longrightarrow$ in essence a geometric transformation

$$
\vec r(x_1,x_2,x_3)\ \longrightarrow\ \vec r\,{}'(x_1',x_2',x_3')=A\,\vec r(x_1,x_2,x_3),
$$

where $A$ is the (linear) transformation matrix.

Properties:

1.  $A^TA=I$: this guarantees the rigidity of the crystal; distances are unchanged;

2.  If the crystal is invariant under an orthogonal transformation, that transformation is a **symmetry operation**;

3.  Describing the macroscopic symmetry $\iff$ listing the symmetry operations;

4.  3D orthogonal transformations $=$ rotations about axes $+$ inversion through a point.

**2. Symmetry elements**

1.  Invariant under rotation by $\frac{2\pi}{n}$ and its multiples about an axis $\longrightarrow$ the axis is an $n$-fold rotation axis, written $n$;

2.  Invariant under inversion through a point $\longrightarrow$ the point is a centre of symmetry, written $i$;

3.  Invariant under rotation by $\frac{2\pi}{n}$ about an axis followed by inversion (through a point on the axis) $\longrightarrow$ the axis is an $n$-fold rotoinversion axis, written $\bar n$.

### II. Restrictions of Translational Symmetry on Macroscopic Symmetry

**1. Symmetry elements a crystal can possibly have**

Suppose there is some rotation symmetry axis with rotation angle $\theta$. Take a crystal plane perpendicular to this axis, and choose the basis vectors $\vec a_1,\vec a_2$ within the plane.

![Figure 14](/posts/solid-state-physics-note-1/fig_14.png)

Symmetry requires lattice points at $A'$ and $B'$, so

$$
\overline{B'A'}=n\,\overline{AB},\quad n\in\mathbb Z\qquad\longrightarrow\qquad n=1-2\cos\theta .
$$

So $n$ can take the values $-1,0,1,2,3$, corresponding to the $\theta$ values $2\pi,\ \frac{2\pi}6,\ \frac{2\pi}4,\ \frac{2\pi}3,\ \frac{2\pi}2$.

> **[Possible rotation axes of a crystal]**
>
> A crystal can only have 1-, 2-, 3-, 4- and 6-fold rotation axes; likewise, a crystal can only have the rotoinversion axes $\bar1,\bar2,\bar3,\bar4,\bar6$.

In particular:

1.  $\bar1$ is just the centre of symmetry $i$ (invariance under inversion through a point);

2.  $\bar2$ is a mirror plane perpendicular to the axis, written $m$: $\bar2=m$;

3.  $\bar3$ is equivalent to a 3-fold axis plus a centre of symmetry: $\bar3=3+i$. So a crystal with the symmetry element $\bar3$ necessarily also has the symmetry elements 3 and $i$.

![Figure 15](/posts/solid-state-physics-note-1/fig_15.png)

*Labels: 先绕轴转 = first rotate about the axis, 再对中心反演 = then invert through the centre.*

1.  $\bar6=3+m$;

2.  $\bar4$ is a special symmetry element: $\bar4$ contains neither 4 nor $i$, but it contains a 2.

> **[The 8 independent symmetry elements]**
>
> In summary, the macroscopic symmetry of crystals has only 8 independent symmetry elements:
> 
> $$1,\ 2,\ 3,\ 4,\ 6,\ \bar1\,(i),\ \bar2,\ \bar4 ,$$
>
> where 1 is equivalent to the identity operation $E$.
>

**2. Rules for combining symmetry elements** The combinations of symmetry elements are also restricted.

- e.g. 1: the angle between two 2-fold axes can only be $30^\circ,45^\circ,60^\circ,90^\circ$;

- e.g. 2: there cannot be more than one 6-fold axis; a 6 and a 4 cannot intersect.

### III. Examples

![Figure 16](/posts/solid-state-physics-note-1/fig_16.png)

*Labels: 次轴 = -fold axis, 正四面体 = regular tetrahedron.*

**1. Symmetry elements and symmetry operations of cubic symmetry (sc, bcc, fcc, etc.)**

Symmetry elements; symmetry operations.

3 4-fold axes; $\langle100\rangle$; rotations by $\frac\pi2,\ \pi,\ \frac{3\pi}2$; 9 in total.

4 3-fold axes; $\langle111\rangle$; rotations by $\frac23\pi,\ \frac43\pi$; 8 in total.

6 2-fold axes; $\langle110\rangle$; rotation by $\pi$; 6 in total.

1 1-fold axis; identity $E$; 1 in total.

; plus inversion $i$; 48 in total.

.

**2. Symmetry elements and symmetry operations of regular-tetrahedral symmetry** (using the cube method here)

Symmetry elements; symmetry operations.

3 $\bar4$ axes; $\langle100\rangle$; rotations by $\frac\pi2,\ \pi,\ \frac{3\pi}2$; 9 in total.

4 3-fold axes; $\langle111\rangle$; rotations by $\frac23\pi,\ \frac43\pi$; 8 in total.

6 $\bar2$ axes; $\langle110\rangle$; rotation by $\pi$; 6 in total.

1 1-fold axis; identity $E$; 1 in total.

; 24 in total.

.

### IV. Macroscopic Symmetry and Macroscopic Physical Properties of Crystals

e.g. the dielectric constant $\varepsilon$ is a rank-2 tensor, with $\vec D=\varepsilon\vec E$.

Let $A$ be a symmetry operation, with $A^{-1}=A^T$. After the operation, $\vec E\,{}'=A\vec E$ and $\vec D\,{}'=A\vec D$. Hence

$$
\vec D\,{}'=A\varepsilon\vec E,\qquad \vec E=A^{-1}\vec E\,{}',
$$

$$
\vec D\,{}'=(A\varepsilon A^{-1})\vec E\,{}'=\varepsilon'\vec E\,{}'\quad\Longrightarrow\quad \varepsilon'=A\varepsilon A^{-1}=A\varepsilon A^T .
$$

> **[Constraints of symmetry on tensors]**
>
> But $A$ is a symmetry operation of the crystal, so we must have
> 
> $$\varepsilon'=A\varepsilon A^T=\varepsilon .$$
>

For a crystal with symmetry $A$, this is the condition the dielectric tensor $\varepsilon$ must satisfy.

e.g. a crystal with cubic symmetry has three 4-fold axes. Let $A$ be the rotation about the $z$ axis by $\theta=\pi$:

$$
A=\begin{pmatrix}-1&&\\&-1&\\&&1\end{pmatrix},\qquad \varepsilon=\begin{pmatrix}\varepsilon_{11}&\varepsilon_{12}&\varepsilon_{13}\\ \varepsilon_{21}&\varepsilon_{22}&\varepsilon_{23}\\ \varepsilon_{31}&\varepsilon_{32}&\varepsilon_{33}\end{pmatrix} =A\varepsilon A^T=\begin{pmatrix}\varepsilon_{11}&\varepsilon_{12}&-\varepsilon_{13}\\ \varepsilon_{21}&\varepsilon_{22}&-\varepsilon_{23}\\ -\varepsilon_{31}&-\varepsilon_{32}&\varepsilon_{33}\end{pmatrix},
$$

Then $\varepsilon_{13}=\varepsilon_{31}=\varepsilon_{23}=\varepsilon_{32}=0$. Likewise, analysing the $x$ axis gives $\varepsilon_{12}=\varepsilon_{21}=0$. Further, a rotation about the $[111]$ direction by $\frac{2\pi}3$ gives $\varepsilon_{\alpha\beta}=\varepsilon_0\delta_{\alpha\beta}$.

> **[Dielectric tensor of cubic crystals]**
>
> For a crystal with cubic symmetry, the dielectric tensor degenerates into a scalar.

In the same way one can show:

- Regular-tetrahedral symmetry $\longrightarrow$ the dielectric tensor is also a scalar;

- Hexagonal symmetry $\longrightarrow$ $\varepsilon=\begin{pmatrix}\varepsilon_\perp&0&0\\0&\varepsilon_\perp&0\\0&0&\varepsilon_\parallel\end{pmatrix}$, where $\varepsilon_\parallel$ refers to the direction along the 6-fold axis and $\varepsilon_\perp$ to the plane perpendicular to the 6-fold axis. Such crystals exhibit **birefringence**.

## 1.5　Classification of Crystal Lattices and Structures

### I. The Concept of a Group

**1. Group**: a set with a specified multiplication satisfying closure, associativity, identity and inverses.

**2. Symmetry-operation groups: point groups and space groups**

Elements of the set; symmetry operations of the crystal.

Multiplication; successive (composite) operations.

Identity; the identity operation $E$.

Inverse; the operation with rotation angle / translation vector equal in magnitude and opposite in direction.

It is easy to verify that the 48 macroscopic operations of cubic symmetry satisfy the definition of a group and the group rules.

Symmetry operations of a crystal $=\{$translational symmetry operations, point-group symmetry operations$\}$. A general symmetry operation can be written as

$$
\vec r\,{}'=g\vec r=\{A\,|\,\vec t\}\,\vec r=A\vec r+\vec t ,
$$

where $A$ corresponds to a point-group symmetry operation and $\vec t$ to a translational symmetry operation.

### II. 7 Crystal Systems & 14 Lattices

Classify crystals by their symmetry groups, ignoring translations for now. Describing a crystal only by its lattice, it can generally be described by the crystal axes $\vec a,\vec b,\vec c$ of the conventional cell, concretely by the lengths $a,b,c$ and the angles $\alpha,\beta,\gamma$.

Group theory $\longrightarrow$ rigorously shows that there are only 7 crystal systems (determined by the relations among $a,b,c,\alpha,\beta,\gamma$).

![Figure 17](/posts/solid-state-physics-note-1/fig_17.png)

*Labels: 结点 = lattice point.*

1.  **Triclinic system**: the only symmetry elements are $E$ (or 1) and $i$ (or $\bar1$). $a,b,c$ all differ, and $\alpha,\beta,\gamma$ all differ. Corresponding point group $C_i$, which contains only the 2 symmetry elements $E$ and $i$.

2.  **Monoclinic system**: suppose there is a 2-fold axis, and take it as the $\vec c$ direction. For $\vec a$ to be sent by a $180^\circ$ rotation to $-\vec a$, we need $\vec a\perp\vec c$; likewise $\vec b\perp\vec c$. $a,b,c$ all differ, $\alpha=\beta=\frac\pi2\neq\gamma$. Corresponding point group $C_{2h}$, with a 2-fold axis and $i$, containing 4 group elements.

3.  **Orthorhombic system**: if there are 2 2-fold axes, take them as crystal axes; a similar argument gives $\alpha=\beta=\gamma=\frac\pi2$, with $a,b,c$ all different. Corresponding point group $D_{2h}$, with 3 2-fold axes and $i$, containing 8 group elements.

4.  **Tetragonal system**: if there is a 4-fold axis, let it lie along $\vec c$. $c$ must first of all be a 2-fold axis, so $\alpha=\beta=\frac\pi2$; since it is a 4-fold axis, $a=b$ and $\gamma=\frac\pi2$. Hence $a=b\neq c$, $\alpha=\beta=\gamma=\frac\pi2$. Corresponding point group $D_{4h}$, with a 4-fold axis, 4 2-fold axes and $i$: 16 group elements.

5.  **Hexagonal system**: if there is a 6-fold axis $\vec c$ $\longrightarrow$ it must be a 2-fold axis $\longrightarrow$ $\alpha=\beta=\frac\pi2$; and $a=b$, $\gamma=\frac{2\pi}3$. Hence $a=b\neq c$, $\alpha=\beta=\frac\pi2$, $\gamma=\frac{2\pi}3$. Corresponding point group $D_{6h}$, with a 6-fold axis, $i$, and 6 2-fold axes perpendicular to the 6-fold axis: 24 group elements.

6.  **Cubic system**: if there are two 4-fold axes, there must be 3 4-fold axes, 4 3-fold axes and 6 2-fold axes, i.e. a cube. $a=b=c$, $\alpha=\beta=\gamma=\frac\pi2$. Corresponding point group $O_h$, with 48 group elements: the point group of highest symmetry for crystals.

7.  **Trigonal system**: there is a 3-fold axis; let it make equal angles with $\vec a,\vec b,\vec c$ (this can always be arranged); then $a=b=c$, $90^\circ\neq\alpha=\beta=\gamma<120^\circ$. Corresponding point group $D_{3d}$, with 1 3-fold axis and 3 2-fold axes perpendicular to the 3-fold axis, containing 12 group elements.

**2. The 14 lattices**

Besides the point-group symmetry operations, translations must also be considered (e.g. sc, bcc and fcc are all cubes, but have different translational symmetry). Considering the full symmetry, there are 14 lattices. They can always be constructed by centring:

1.  No centring: primitive (P);

2.  Body-centred (I): at $\frac{\vec a}2+\frac{\vec b}2+\frac{\vec c}2$;

3.  Face-centred (F): every face centre is added;

4.  Base-centred (A, B, C): usually $\vec c$ is chosen as the principal symmetry axis; centring the $\vec a\vec c$ and $\vec b\vec c$ faces is denoted B and A; the centred lattices so formed are called C, B and A lattices.

If two sets of parallel faces are centred $\longrightarrow$ the basic requirement of a lattice is violated:

![Figure 18](/posts/solid-state-physics-note-1/fig_18.png)

we find that the A centres and the B centres are not equivalent.

> **[The 14 lattices]**
>
> ① triclinic $\to$ P; ② monoclinic $\to$ P, B; ③ orthorhombic $\to$ P, I, F, C; ④ tetragonal $\to$ P, I.
>
> ⑤ cubic $\to$ P, I, F; ⑥ hexagonal $\to$ P; ⑦ trigonal $\to$ P.

### III. The 32 Point Groups & 230 Space Groups of Crystal Structures

1.  32 crystallographic point groups $\longrightarrow$ translations not considered; the point group of the lattice point & the symmetry of the basis are considered.

2.  230 crystallographic space groups $\longrightarrow$ translations considered.

## 1.6　X-ray Diffraction by Crystals

### I. Bragg's Reflection Formula

For crystal planes with spacing $d$, the condition for constructive interference is:

> **[Bragg's formula]**
> 
> $$2d\sin\theta=n\lambda,\qquad n\in\mathbb Z.$$
>

![Figure 19](/posts/solid-state-physics-note-1/fig_19.png)

Note: ① it applies only when $\lambda\sim d$ (e.g. the X-ray range), not when $\lambda\gg d$ (e.g. visible light); ② it says nothing about the distribution of diffraction intensity.

### II. The Laue Equations

**1. The Laue equations**

Crystal X-ray diffraction $\longrightarrow$ mainly the interaction (scattering) between X-rays & the electrons outside the nuclei; the influence of the nuclei can be neglected. Scattering: from the state $|\vec k\rangle$ to the state $|\vec k'\rangle$.

Assume the scattering potential is $V(\vec r)=c\,n(\vec r)$, proportional to the electron density. In the Born approximation of perturbation theory, the transition matrix element is

$$
\langle\vec k'|V(\vec r)|\vec k\rangle\equiv\int\psi_{\vec k'}^*\,c\,n(\vec r)\,\psi_{\vec k}\,d\vec r .
$$

Let the photon plane-wave state be $\psi_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}$; then

$$
\langle\vec k'|V(\vec r)|\vec k\rangle=c\int n(\vec r)\,e^{i(\vec k-\vec k')\cdot\vec r}\,d\vec r .
$$

Scattering amplitude $\propto$ transition probability; the amplitude of the wave scattered in the $\vec k'$ direction is

$$
u_{\vec k\to\vec k'}=c\int\underbrace{n(\vec r)}_{\text{number density}}\ \underbrace{e^{i(\vec k-\vec k')\cdot\vec r}}_{\text{phase factor}}\,d\vec r .
$$

![Figure 20](/posts/solid-state-physics-note-1/fig_20.png)

**Meaning of $c$**: taking $n(\vec r)=\delta(\vec r)$ gives $u_{\vec k\to\vec k'}=c$, so $c$ is the scattering amplitude of a point charge.

If the atoms are distributed on a lattice $\longrightarrow$ $n(\vec r)$ is a periodic function with respect to $\vec R_l$ $\longrightarrow$ $n(\vec r)$ can be expanded in reciprocal lattice vectors:

$$
n(\vec r)=\frac1V\sum_h n(\vec K_h)\,e^{i\vec K_h\cdot\vec r},\qquad n(\vec K_h)\equiv\int_V n(\vec r)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r .
$$

For a sufficiently large crystal volume one can show:

$$
\frac1V\int e^{i(\vec k-\vec k'+\vec K_h)\cdot\vec r}\,d\vec r=\delta_{\vec k'-\vec k,\vec K_h}.
$$

Then (expanding the number density over the reciprocal lattice)

> **[Scattering amplitude]**
> 
> $$u_{\vec k\to\vec k'}=c\sum_h n(\vec K_h)\,\delta_{\vec k'-\vec k,\vec K_h}.$$
>

This shows that the wave-vector difference $\Delta\vec k$ between before and after scattering can only be a $\vec K_h$, and that the amplitude $\propto n(\vec K_h)$ (the amplitude is proportional to the expansion coefficient).

> **[Laue's theorem]**
>
> A set of reciprocal lattice vectors determines the possible X-ray reflections, and the diffraction intensity is
> 
> $$I_{\vec k\to\vec k'}=|u_{\vec k\to\vec k'}|^2=c^2|n(\vec K_h)|^2 .$$
>

If $\vec k$ is fixed ($\iff$ monochromatic parallel light with a fixed direction), a signal is observed only when $\Delta\vec k=\vec k'-\vec k=\vec K_h$.

**2. Deriving the Bragg Eq. from the Laue Eq.**

**Elastic scattering**: $\begin{cases}\vec k'=\vec k+\vec K_h\\ \vec k'^2=\vec k^2\end{cases}$, which gives

$$
\vec k'^2=(\vec k+\vec K_h)^2=\vec k^2+\vec K_h^2+2\vec k\cdot\vec K_h,
$$

so $2\vec k\cdot\vec K_h+\vec K_h^2=0$. As in the figure,

$$
2|\vec k||\vec K_h|\cos\Big(\frac\pi2+\theta\Big)+|\vec K_h|^2=0 \ \longrightarrow\ \frac{2\sin\theta}{|\vec K_h|}=\frac1{|\vec k|}=\frac\lambda{2\pi}.
$$

![Figure 21](/posts/solid-state-physics-note-1/fig_21.png)

Let $\vec K_h'$ be the shortest reciprocal lattice vector in the direction of $\vec K_h$ (the 1st plane); then $\vec K_h=n\vec K_h'$ and $d=\frac{2\pi}{|\vec K_h'|}$, which gives Bragg's formula $2d\sin\theta=n\lambda$.

> **[The Laue equations and Bragg's formula]**
> 
> $$\begin{cases}\vec k'=\vec k+\vec K_h\\ \vec k'^2=\vec k^2\ \ (\text{energy conservation})\end{cases}\text{: all solutions} \quad\iff\quad 2d\sin\theta=n\lambda\ \ \text{for all planes }(n,d).$$
>

So Bragg's formula (which gives the constructive-interference condition) corresponds one-to-one to the Laue diffraction peaks.

$*$ In crystal diffraction, the indices corresponding to $\vec K_h$, $(h_1h_2h_3)$, are called the **diffraction indices**.

### III. Atomic Form Factor & Geometric Structure Factor

Diffraction intensity $\longrightarrow$ the reciprocal-lattice component $n(\vec K_h)=\int_V n(\vec r)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r$.

**1. Point-scattering model** $n(\vec r)=\sum_l\delta(\vec r-\vec R_l)$ (there is an electron at each lattice point $\vec R_l$),

$$
n(\vec K_h)=\sum_l\int\delta(\vec r-\vec R_l)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r=\sum_l e^{-i\vec K_h\cdot\vec R_l}=N\quad(\text{number of cells}),
$$

since $\vec K_h\cdot\vec R_l=2\pi n$.

$$
u_{\vec k\to\vec k'}=\sum_h cN\,\delta_{\vec k'-\vec k,\vec K_h}=\begin{cases}cN,&\vec k'-\vec k=\vec K_h\\0,&\text{otherwise}\end{cases}
$$

When $\vec k'-\vec k=\vec K_h$ the Laue condition is satisfied, and the amplitude of the diffraction peak is $N$ times the electron scattering amplitude ($N$ atoms take part at once and their phases add constructively).

**2. Atomic-scattering model** $n(\vec r)=\sum_l\rho(\vec r-\vec R_l)$, where $\rho(\vec r-\vec R_l)$ is the local electron density at $\vec R_l$.

$$
n(\vec K_h)=\sum_l\int\rho(\vec r-\vec R_l)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r .
$$

Let $\vec\xi=\vec r-\vec R_l$,

$$
n(\vec K_h)=\sum_l e^{-i\vec K_h\cdot\vec R_l}\int\rho(\vec\xi)\,e^{-i\vec K_h\cdot\vec\xi}\,d\vec\xi=Nf(\vec K_h),
$$

$$
f(\vec K_h)=\int\rho(\vec\xi)\,e^{-i\vec K_h\cdot\vec\xi}\,d\vec\xi\ \ (\text{{atomic form factor}}).
$$

Scattering amplitude

$$
u_{\vec k\to\vec k'}=\sum_h cNf(\vec K_h)\,\delta_{\vec k'-\vec k,\vec K_h}=\begin{cases}cNf(\vec K_h),&\vec k'-\vec k=\vec K_h\\0,&\text{otherwise}\end{cases}
$$

This is the result of replacing $\delta(\vec r)$ (point charge) $\to\rho(\vec r)$ (charge distribution). When $\vec k'-\vec k$ equals different $\vec K_h$, $f(\vec K_h)$ may differ.

**Example 1** Hydrogen atom　 $\rho(r)=(\pi a_B^3)^{-1}\exp(-2r/a_B)$,

$$
\begin{aligned} f(\vec K_h)&=\int\rho(\vec r)\exp(-i\vec K_h\cdot\vec r)\,d\vec r =\int_0^\infty\!\!\int_0^\pi\!\!\int_0^{2\pi}(\pi a_B^3)^{-1}\exp\Big(-\frac{2r}{a_B}-iK_hr\cos\theta\Big)\,r^2\sin\theta\,dr\,d\theta\,d\varphi\\ &=\frac{2}{iK_ha_B^3}\int_0^\infty e^{-2r/a_B}\big(e^{iK_hr}-e^{-iK_hr}\big)\,r\,dr =\frac{16}{(4+K_h^2a_B^2)^2}. \end{aligned}
$$

As $a_B\to0$ this reduces to the point-charge result.

Note: when atoms condense into a crystal $\longrightarrow$ the outermost electrons should redistribute:

![Figure 22](/posts/solid-state-physics-note-1/fig_22.png)

*Labels: 分布变化 = change in distribution.*

But experiment agrees rather well with the free-atom electron distribution $\longrightarrow$ X-ray diffraction intensities are insensitive to a slight redistribution of the electrons.

**Review**

$$
\text{Laue equations}\ \begin{cases}u_{\vec k\to\vec k'}=c\sum_h n(\vec K_h)\,\delta_{\vec k'-\vec k,\vec K_h}\\[2pt] \text{a set of reciprocal lattice vectors fixes the diffraction peaks \& their intensities}\\[2pt] I_{\vec k\to\vec k'}=|u_{\vec k\to\vec k'}|^2=c^2|n(\vec K_h)|^2\end{cases}
$$

The intensity $\sim n(\vec K_h)$, and $n(\vec K_h)$ can be obtained from the electron number density: $n(\vec K_h)=\int_V n(\vec r)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r$.

1.  Point-scattering model: $n(\vec r)=\sum_l\delta(\vec r-\vec R_l)$, $u_{\vec k\to\vec k'}=\begin{cases}cN,&\vec k'-\vec k=\vec K_h\\0,&\text{otherwise}\end{cases}$ no dependence on the charge distribution.

2.  Atomic-scattering model (only one atom per basis): $n(\vec r)=\sum_l\rho(\vec r-\vec R_l)$, $u=\begin{cases}cNf(\vec K_h),&\vec k'-\vec k=\vec K_h\\0,&\text{otherwise}\end{cases}$,

$$
f(\vec K_h)=\int\rho(\vec r)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r\quad(\text{atomic form factor}),
$$

i.e. the Fourier transform of the electron distribution of one basis.

3.  **Geometric structure factor** The most general case: a composite lattice, with more than one atom per cell. Then

$$
n(\vec r)=\underbrace{\sum_l}_{\text{sum over the lattice}}\ \underbrace{\sum_i}_{\substack{\text{sum over the electron distribution of the } i \text{-th}\\\text{atom in the basis}}}\rho_i(\vec r-\vec R_l-\vec r_i).
$$

Let $\vec\xi=\vec r-\vec R_l-\vec r_i$ (essentially just to make $n(\vec K_h)$ easy to write down),

$$
\begin{aligned} n(\vec K_h)&=\sum_l\sum_i\int\rho_i(\vec\xi)\,e^{-i\vec K_h\cdot(\vec\xi+\vec R_l+\vec r_i)}\,d\vec\xi =\sum_l\sum_i e^{-i\vec K_h\cdot\vec R_l}e^{-i\vec K_h\cdot\vec r_i}\int\rho_i(\vec\xi)\,e^{-i\vec K_h\cdot\vec\xi}\,d\vec\xi\\ &=N\sum_i f_i(\vec K_h)\,e^{-i\vec K_h\cdot\vec r_i}=NF(\vec K_h). \end{aligned}
$$

> **[Geometric structure factor]**
> 
> $$F(\vec K_h)=\sum_i f_i(\vec K_h)\,e^{-i\vec K_h\cdot\vec r_i},$$
>
> $f_i$ is the atomic form factor of the $i$-th atom in the basis of the cell. This amounts to replacing the single-atom $f$ by the many-atom $F$.
> 
> $$u_{\vec k\to\vec k'}=\sum_h cNF(\vec K_h)\,\delta_{\vec k'-\vec k,\vec K_h}=\begin{cases}cNF(\vec K_h),&\vec k'-\vec k=\vec K_h\\0,&\text{otherwise}\end{cases}\qquad I_{\vec k\to\vec k'}=c^2N^2|F(\vec K_h)|^2 .$$
>
> $F(\vec K_h)$: the ratio to the scattering amplitude of a point charge.
>

In practice, $\vec r_i$ (the relative position within the basis) and $\vec K_h$ (a reciprocal lattice vector) are always expressed in terms of the basis vectors of the direct and reciprocal lattices:

$$
\begin{cases}\vec r_i=x_{i1}\vec a_1+x_{i2}\vec a_2+x_{i3}\vec a_3 & (x_{ij}\ \text{generally fractions})\\ \vec K_h=h_1\vec b_1+h_2\vec b_2+h_3\vec b_3 & (h_j\ \text{necessarily integers})\end{cases} \quad\Longrightarrow
$$

$$
F(\vec K_h)=\sum_i f_i(\vec K_h)\,e^{-2\pi i(h_1x_{i1}+h_2x_{i2}+h_3x_{i3})}.
$$

**4. Extinction conditions**

From the equation $u_{\vec k\to\vec k'}=\sum_h cNF(\vec K_h)\,\delta_{\vec k'-\vec k,\vec K_h}$: if $F(\vec K_h)=0$, there is no diffracted beam even when the Laue equations are satisfied.

**Example 2** CsCl　 composite sc, $\vec r_i$: A $(0,0,0)$, B $(\frac12,\frac12,\frac12)$.

$$
F(\vec K_h)=f_A(\vec K_h)+f_B(\vec K_h)\,e^{-i\pi(h_1+h_2+h_3)}=\begin{cases}f_A+f_B,&h_1+h_2+h_3=\text{even}\\ f_A-f_B,&h_1+h_2+h_3=\text{odd}\end{cases}
$$

In crystallography it is customary to use the conventional cell and the Miller indices $(hkl)$ of the planes (the indices determined by the three edges $\vec a,\vec b,\vec c$ of the conventional cell).

The conventional cell is an enlarged cell. For example, Na crystallizes in the bcc system, while its conventional cell has the same structure as CsCl:

$$
F(\vec K_{hkl})=\begin{cases}2f_{\rm Na}(\vec K_{hkl}),&h+k+l\ \text{even}\\0,&h+k+l\ \text{odd}\end{cases}
$$

Complete extinction can occur.

------------------------------------------------------------------------

Note:

1.  When $\vec a,\vec b,\vec c$ are used instead of $\vec a_1,\vec a_2,\vec a_3$, the direct lattice is enlarged $\longrightarrow$ the reciprocal lattice shrinks $\longrightarrow$ extra reciprocal lattice points appear.

2.  Na crystal: analysed as a b.c.c. lattice $\longrightarrow$ the reciprocal lattice is f.c.c.

![Figure 23](/posts/solid-state-physics-note-1/fig_23.png)

*Labels: 灰粗线所连两点） = two points joined by the thick grey line), 单胞 = conventional cell, 倒格点 = reciprocal lattice point, 灰点：多余倒格点 = grey dots: extra reciprocal lattice points.*

If Miller indices are used to label the planes, and the spacing formula $d_{hkl}=\frac{2\pi}{|\vec K_{hkl}|}$ is used to determine the spacing of this family of planes: when $h,k,l$ satisfy the extinction condition, the result is not the true interplanar spacing, because $\vec K_{hkl}$ is shorter than the true shortest reciprocal lattice vector in that direction $\longrightarrow$ a larger spacing is obtained. This means some planes in real space are missed. For example $\vec K_{100}$: $d=\frac{2\pi}{|\vec K_{100}|}=a$.

![Figure 24](/posts/solid-state-physics-note-1/fig_24.png)

*Labels: 遗漏晶面 = missed crystal plane.*

### IV. Ewald Construction & Three Methods of X-ray Crystallography

Laue equations $\longrightarrow$ a restriction on the diffraction directions: with $\vec k$ fixed, it is hard to make $\vec k'$ exactly equal to $\vec k+\vec K_h$; relaxing the restriction on $\vec k$ $\longrightarrow$ Bragg peaks are easier to see.

![Figure 25](/posts/solid-state-physics-note-1/fig_25.png)

*Labels: 入射方向 = incident direction.*

In $\vec k$ space, let the incident wave vector $\vec k_0$ have its tip $O$ on some reciprocal lattice point, and draw a sphere centred at the tail of $\vec k_0$, the point $C$; then $|\vec k'|=|\vec k_0|$ $\longrightarrow$ $\vec k'$ ends on the sphere. And $\vec k'-\vec k=\vec G$, with $\vec G$ a reciprocal lattice vector $\longrightarrow$ the tip of $\vec k'$, $P$, lies both on the sphere and on the reciprocal lattice.

A diffraction peak can be observed along the extension of $CP$.

Experimental ways to increase the chances of Bragg reflection:

**① Laue method** Non-monochromatic X-rays: $|\vec k|$ varies while the direction stays fixed.

![Figure 26](/posts/solid-state-physics-note-1/fig_26.png)

All reciprocal lattice points between the two spheres (shaded) satisfy the diffraction condition.

**② Rotating-crystal method** Monochromatic X-rays, rotating crystal (equivalent to changing the direction of $\vec k$). With $\vec k$ fixed, rotating the direct lattice also rotates the reciprocal lattice; the Ewald sphere is fixed in $\vec k$ space.

![Figure 27](/posts/solid-state-physics-note-1/fig_27.png)

*Labels: 这些格点 = these lattice points, 在圆周上运动 = move on a circle, 入射方向 = incident direction.*

Measuring the angle $\varphi$ gives the lengths of all reciprocal lattice vectors shorter than $2k$.

**③ Powder method** (**Debye–Scherrer method**) Every powder grain can diffract, but their orientations all differ (they differ in space); unlike the rotation method, here the reciprocal lattice points move on a sphere.

**Note**: this section discussed only the basic geometric theory of X-ray diffraction by crystals ($\hookrightarrow$ the kinematical theory of crystal diffraction).

- The rigid-lattice assumption ignores the thermal vibrations of the lattice: in reality the nearest-neighbour spacing can vary by up to 10% due to thermal motion, and sharp X-ray reflections are still obtained. Debye $\longrightarrow$ **Debye–Waller factor**.

- Elastic scattering is also an approximation.

- When X-rays pass through a thick sample, the diffracted beams from successive atomic planes interact with the incident beam $\longrightarrow$ **primary extinction**, the Pendellösung effect.

- The content of this section also applies to electron and neutron diffraction.

------------------------------------------------------------------------

## 1.7　Quasicrystals

Ideal crystal $\longrightarrow$ obtained by periodically repeating a primitive cell in 3D space $\longrightarrow$ long-range translational symmetry & orientational order; it has a corresponding periodic reciprocal lattice, and so must show sharp diffraction spots.

Q: Can space be filled by stacking more than one kind of cell instead of a single kind?

**Penrose Diagram** Thin rhombus: interior angles $\theta$, $4\theta$; fat rhombus: interior angles $2\theta$, $3\theta$; $\theta=36^\circ$.

1984, D. Shechtman: rapidly quenched Al$_4$Mn alloy $\longrightarrow$ diffraction spots with 5-fold symmetry (incompatible with translational symmetry) $\longrightarrow$ a kind of 3D Penrose Diagram.

Such a structure is then perfectly ordered but has no translational symmetry, and can therefore have a macroscopic symmetry incompatible with translational symmetry.

> **[Quasicrystal]**
>
> **Quasicrystal** $\longrightarrow$ long-range order, but no long-range translational order.

Cutting the rhombi with 5 special straight lines and joining them up gives the **Ammann lattice** $\longrightarrow$ clearly 5-fold symmetric.

![Figure 28](/posts/solid-state-physics-note-1/fig_28.png)

*Labels: 灰线为 = the grey lines are, 线段，示意） = line segments, schematic).*

Moreover, in any family of parallel lines, the long spacing $L$ and the short spacing $S$ follow a Fibonacci arrangement (LSLLSL$\cdots$).

> **[Golden ratio]**
> 
> $$\frac LS=\tau=\frac{1+\sqrt5}2 .$$
>

Q: How do bright diffraction spots arise? If there is a well-defined reciprocal lattice, there must be sharp diffraction spots.

------------------------------------------------------------------------

### I. One-Dimensional Quasiperiodic Lattice

For the set built from $L$ and $S$, define the iteration rule $T$:

$$
TL=LS,\qquad TS=L,\qquad C_n=T^nL .
$$

Then

$$
\begin{aligned} C_0&=L\\ C_1&=LS\\ C_2&=LSL\\ C_3&=LSLLS\\ C_{n+1}&=C_nC_{n-1} \end{aligned}
$$

In terms of length (taking $S=1$):

$$
S\to1\ \longrightarrow\ L\to\tfrac{1+\sqrt5}2,
$$

$$
L\to\tfrac{1+\sqrt5}2\ \longrightarrow\ LS\to\tfrac{3+\sqrt5}2=\Big(\tfrac{1+\sqrt5}2\Big)^2,
$$

i.e. a uniform rescaling.

$\lim_{n\to\infty}C_n$ is the **standard one-dimensional Fibonacci lattice**.

Properties:

1.  Perfectly ordered: the lattice points are completely determined by the iteration rule.

2.  No translational symmetry, but self-similarity (the sequence is unchanged under rescaling): taking $LS\Leftrightarrow S'$, $LLS\Leftrightarrow L'$, the arrangement is still Fibonacci.

3.  In $C_n$, $L$ occurs $|L|_n$ times and $S$ occurs $|S|_n$ times, with $\lim_{n\to\infty}\frac{|L|_n}{|S|_n}=\tau$. Fibonacci sequence $0,1,1,\dots$: $f_0=0$, $f_1=1$, $f_{n+1}=f_{n-1}+f_n$,

$$
\lim_{n\to\infty}\frac{|L|_n}{|S|_n}=\lim_{n\to\infty}\frac{f_{n+1}}{f_n}=1+\cfrac1{1+\cfrac1{1+\cfrac1{1+\cdots}}}=\tau .
$$

------------------------------------------------------------------------

### II. Projection Theory and Its Diffraction Spectrum

The key is to find the reciprocal lattice of the Fibonacci lattice.

1985, Elser: a low-dimensional quasiperiodic lattice can be viewed as the projection of a higher-dimensional periodic lattice onto a lower-dimensional space.

![Figure 29](/posts/solid-state-physics-note-1/fig_29.png)

$\cot\theta=\tau$; then the $\bullet$ (projections of the $\circ$ onto the line) form a Fibonacci lattice:

$$
\triangle:\ (n,\ n\tan\theta),\qquad \circ:\ (n,\ [n\tan\theta])\ \xrightarrow{\ \text{project onto the }\xi\text{ line}\ }\ \xi_n=n\cos\theta+[n\tan\theta]\sin\theta .
$$

Take $\cos\theta=S$, $\cos\theta+\sin\theta=L$; then $\tan\theta=\frac1\tau$ and $\sin\theta=\sin\theta+\cos\theta-\cos\theta=L-S$, so

$$
\xi_n=nS+(L-S)\Big[\frac n\tau\Big],
$$

which one can verify is the standard Fibonacci sequence.

Point density: $\rho(\xi)=\sum_n\delta(\xi-\xi_n)$. Reciprocal lattice:

$$
\rho(q)=\int\rho(\xi)\,e^{-iq\xi}\,d\xi=\sum_n e^{-iq\xi_n},\qquad \xi_n\equiv nS+(L-S)\Big[\frac n\tau\Big].
$$

We want to know whether it is periodic. Write

$$
\Big[\frac n\tau\Big]=\frac n\tau-\underbrace{\Big\{\frac n\tau\Big\}}_{\text{fractional part}},\qquad \Big\{\frac n\tau+1\Big\}=\Big\{\frac n\tau\Big\},
$$

$\{x\}$ is a periodic function with period $T=1$. Thus

$$
\xi_n=nS+(L-S)\frac n\tau-(L-S)\Big\{\frac n\tau\Big\}=np-(L-S)\Big\{\frac n\tau\Big\},\qquad p=S+\frac{L-S}\tau .
$$

Hence the reciprocal lattice is

$$
\rho(q)=\sum_n e^{-iqnp}\ \underbrace{e^{iq(L-S)\{n/\tau\}}}_{\substack{\text{a periodic function of } n/\tau\text{ with period 1,}\\\text{which can be written as a Fourier series}}},
$$

$$
e^{iq(L-S)\{n/\tau\}}=\sum_m C_m(q)\,e^{i2\pi mn/\tau},
$$

$$
C_m(q)=\int_0^1 e^{iq(L-S)x}\,e^{-i2\pi mx}\,dx =e^{i[q(L-S)-2\pi m]/2}\,\frac{\sin\{[q(L-S)-2\pi m]/2\}}{[q(L-S)-2\pi m]/2}.
$$

Then

$$
\rho(q)=\sum_{n,m}C_m(q)\,e^{-in(pq-2\pi m/\tau)}.
$$

By Poisson summation $\sum_n e^{2\pi inx}=\sum_n\delta(x-n)$, we have

$$
\rho(q)=\sum_{n,m}C_m(q)\,\delta\Big(\frac{pq}{2\pi}-\frac m\tau-n\Big) =\sum_{n,m}\underbrace{\frac{2\pi}p\,C_m(q)}_{\text{weight factor}}\ \underbrace{\delta\big[q-2\pi(p\tau)^{-1}(n\tau+m)\big]}_{\delta\text{ function}} .
$$

> **[Diffraction spectrum of the Fibonacci lattice]**
>
> The Fourier transform of the Fibonacci lattice is a sum of weighted $\delta$ functions in reciprocal space, with peaks at
> 
> $$q_{n,m}=2\pi(p\tau)^{-1}(n\tau+m)=2\pi D^{-1}(n\tau+m),\qquad D\equiv\tau p=L+\frac S\tau,$$
>
> where $D$ is the average lattice constant of the Fibonacci lattice.
>

By the Laue equations, there is a diffraction maximum when $|\vec k'-\vec k|=q_{nm}=2\pi D^{-1}(n\tau+m)$.

The diffraction peaks are labelled by $n,m$ precisely because they are the result of projecting a 2D lattice.

Experimentally: thin-film deposition on substrates $\longrightarrow$ superlattice materials.
