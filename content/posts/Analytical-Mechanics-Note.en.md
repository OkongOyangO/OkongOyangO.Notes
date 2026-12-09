---
title: "😷Analytical Mechanics Note | The Principle of Virtual Work and Lagrange's Equations, Lagrangian Mechanics and the Calculus of Variations, Central Force Fields and Small Oscillations"
date: 2021-03-14T10:34:25+08:00
draft: false
math: true
tags: ["Analytical Mechanics", "Classical Mechanics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 The Principle of Virtual Work and Lagrange's Equations

Analytical mechanics was one of my weaker courses this semester, but the first half of the term went passably, so here are my notes.

<!--more-->

I was far too lazy at home over the winter break QAQ

**Handwritten original (PDF):** [analmech_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/analmech/analmech_handwritten.pdf)

**LaTeX typeset version (PDF):** [analmech_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/analmech/analmech_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/356966297>

---

*20200620*

## 1.3　Description of Motion: Constraints & Generalized Coordinates

By Newton's laws of motion:

$$
\left.\begin{aligned}&\text{position vector } \vec r\\ &\text{velocity } \dot{\vec r}\end{aligned}\right\}\ \Rightarrow\ \text{all subsequent motion is determined}
$$

$\Rightarrow$ for any motion, $\vec r$ and $\dot{\vec r}$ can be regarded as **independent variables**.

**Basis of spherical coordinates**

$$
\begin{aligned} \hat r&=\sin\theta\cos\varphi\,\hat x+\sin\theta\sin\varphi\,\hat y+\cos\theta\,\hat z\\ \hat\theta&=\Big(\frac{\partial \hat r}{\partial \theta}\Big)=\cos\theta\cos\varphi\,\hat x+\cos\theta\sin\varphi\,\hat y-\sin\theta\,\hat z\\ \hat\varphi&=\frac{1}{\sin\theta}\Big(\frac{\partial \hat r}{\partial \varphi}\Big)=-\sin\varphi\,\hat x+\cos\varphi\,\hat y \end{aligned}
$$

Here the basis vectors change with position:

![Figure 1](/posts/analytical-mechanics-note/fig_1.png)

$$
\begin{aligned} \dot{\hat r}&=\dot\theta\,\hat\theta+\sin\theta\,\dot\varphi\,\hat\varphi\\ \dot{\hat\theta}&=-\dot\theta\,\hat r+\cos\theta\,\dot\varphi\,\hat\varphi\\ \dot{\hat\varphi}&=-\sin\theta\,\dot\varphi\,\hat r-\cos\theta\,\dot\varphi\,\hat\theta \end{aligned}
$$

From this we obtain

$$
\begin{aligned} \vec r&=r\hat r\\ \dot{\vec r}&=\dot r\,\hat r+r\dot\theta\,\hat\theta+r\sin\theta\,\dot\varphi\,\hat\varphi\\ \ddot{\vec r}&=(\ddot r-r\dot\theta^2-r\sin^2\theta\,\dot\varphi^2)\,\hat r\\ &\quad+(2\dot r\dot\theta+r\ddot\theta-r\sin\theta\cos\theta\,\dot\varphi^2)\,\hat\theta\\ &\quad+(2\dot r\dot\varphi\sin\theta+2r\dot\theta\dot\varphi\cos\theta+r\ddot\varphi\sin\theta)\,\hat\varphi \end{aligned}
$$

> **[Def 1.3.1 (Constraint)]**
>
> A restriction of geometric or kinematic character imposed in advance on the configuration or velocities of a system is called a **constraint**. It can often be expressed as an **equation of constraint**
> 
> $$\Phi_k(\vec r_1,\dots,\vec r_N,\dot{\vec r}_1,\dots,\dot{\vec r}_N,t)=0 .$$
>

> **[Def 1.3.2 (Holonomic constraint)]**
>
> If the equation of constraint can be brought into a form independent of the velocities, $\Phi(\vec r,t)=0$, it is called a **holonomic constraint**; otherwise it is a **nonholonomic constraint**.

e.g. Simple pendulum: $x^2+y^2+z^2=l^2$, holonomic.

e.g. A wheel on a plane:

$$
\frac{\dot x}{\cos\theta}-\frac{\dot y}{\sin\theta}=0,\qquad \dot x^2+\dot y^2=R^2\dot\varphi^2 .
$$

![Figure 2](/posts/analytical-mechanics-note/fig_2.png)

e.g. $x\dot x+y\dot y+z\dot z=0$: it can be turned into a holonomic constraint by integration (so it is either holonomic or nonholonomic).

A nonholonomic constraint is non-integrable $\Leftrightarrow$ one cannot find a finite equation **among the coordinates** that is equivalent to the equation of constraint.

e.g. $\dot x^2+\dot y^2+\dot z^2=1$: one cannot find a surface $\Phi(x,y,z)=0$ in configuration space such that all trajectories satisfying the equation of constraint lie on that surface.

**Q: How do we decide whether a constraint involving velocities is holonomic?**

Linear constraint:

$$
A(x,y,t)\dot x+B(x,y,t)\dot y+C(x,y,t)=0
$$

$$
\Rightarrow\quad A(x,y,t)\,dx+B\,dy+C\,dt=0\qquad\text{(differential form)}
$$

If it is integrable, the expression above is a total differential

$$
\underset{\text{1-differential form}}{\omega}=A(x,y,t)\,dx+B(x,y,t)\,dy+C(x,y,t)\,dt
$$

> **[Thm 1.3.1 (Necessary and sufficient condition for $\omega=0$ to be integrable)]**
> 
> $$\omega\wedge d\omega=0$$
>

**\# The exterior derivative "$d$"**

$$
\begin{aligned} &df(x,y,t)=\frac{\partial f}{\partial x} dx+\frac{\partial f}{\partial y} dy+\frac{\partial f}{\partial t} dt\\ &d(g\,df)=dg\wedge df,\qquad dd=0\\ &d(\omega_1\wedge\omega_2)=d\omega_1\wedge\omega_2+(-1)^r\omega_1\wedge d\omega_2\qquad(\omega_1\ \text{is an } r\text{-form}) \end{aligned}
$$

$n$-dimensional space, $p$-forms

$$
\omega=\sum_{1\le i_1<\cdots< i_p\le n}a_{i_1\cdots i_p}\,dx^{i_1}\wedge\cdots\wedge dx^{i_p}
$$

With the exterior product and the exterior derivative, it is easy to generalize 1-forms to arbitrary $n$-forms; for a system built from $n$ independent variables, the exterior forms go up to order $n$ at most.

For the 1-form $\omega=A(x,y,t)\,dx+B(x,y,t)\,dy+C(x,y,t)\,dt$,

![Figure 41](/posts/analytical-mechanics-note/fig_41.png)

the necessary and sufficient condition for the proposition is:

$$
A\Big(\frac{\partial C}{\partial y}-\frac{\partial B}{\partial t}\Big)+B\Big(\frac{\partial A}{\partial t}-\frac{\partial C}{\partial x}\Big)+C\Big(\frac{\partial B}{\partial x}-\frac{\partial A}{\partial y}\Big)=0
$$

In particular, if $\frac{\partial C}{\partial y}=\frac{\partial B}{\partial t}$, $\frac{\partial A}{\partial t}=\frac{\partial C}{\partial x}$, $\frac{\partial A}{\partial y}=\frac{\partial B}{\partial x}$, the constraint is also integrable.

The necessary and sufficient integrability condition for a 1-form $\omega$ extends to systems with an arbitrary number $f$ of degrees of freedom. If a mechanical system has several constraints that reduce to **1-forms** at the same time:

$$
\Omega\wedge d\omega_i=0,\quad i=1,2,\dots,n;\qquad \Omega=\omega_1\wedge\omega_2\wedge\omega_3\wedge\cdots\wedge\omega_n\neq0 .
$$

e.g. A ball rolling on a rough horizontal plane is subject to a nonholonomic constraint. The constraints:

$$
\begin{aligned} &\dot x+a(\dot\varphi\sin\theta\cos\psi-\dot\theta\sin\psi)=0\\ &\dot y+a(\dot\varphi\sin\theta\sin\psi+\dot\theta\cos\psi)=0 \end{aligned}
$$

$$
\begin{aligned} \omega_1&=1\,dx+0\,dy+a\sin\theta\cos\psi\,d\varphi-a\sin\psi\,d\theta+0\,d\psi\\ \omega_2&=0\,dx+1\,dy+a\sin\theta\sin\psi\,d\varphi+a\cos\psi\,d\theta+0\,d\psi\\ d\omega_1&=a\cos\theta\cos\psi\,d\theta\wedge d\varphi-a\sin\theta\sin\psi\,d\psi\wedge d\varphi-a\cos\psi\,d\psi\wedge d\theta\\ d\omega_2&=a\cos\theta\sin\psi\,d\theta\wedge d\varphi+a\sin\theta\cos\psi\,d\psi\wedge d\varphi-a\sin\psi\,d\psi\wedge d\theta \end{aligned}
$$

![Figure 42](/posts/analytical-mechanics-note/fig_42.png)

Holonomic constraints $\longrightarrow$ reduce the number of independent coordinates.

$$
\text{classification}\ \begin{cases}\text{scleronomic / rheonomic}\\[2pt] \text{non-solvable / solvable}\end{cases}
$$

**Generalized coordinates** $q_i$, **generalized velocities** $\dot q_i$.

> **[Thm (Classical Lagrange relations)]**
>
> $1\le i\le N$, $1\le j\le f$:
> 
> $$\frac{\partial \dot{\vec r}_i}{\partial \dot q_j}=\frac{\partial \vec r_i}{\partial q_j},\qquad \frac{d}{dt}\Big(\frac{\partial \vec r_i}{\partial q_j}\Big)=\frac{\partial \dot{\vec r}_i}{\partial q_j}$$
>

Acceleration $\sim$ generalized accelerations and generalized velocities:

$$
\vec a_i=\ddot{\vec r}_i=\sum_{j=1}^f\frac{\partial \vec r_i}{\partial q_j}\ddot q_j+\sum_{j=1}^f\sum_{k=1}^f\frac{\partial^2\vec r_i}{\partial q_j\partial q_k}\dot q_j\dot q_k+2\sum_{j=1}^f\frac{\partial^2\vec r_i}{\partial q_j\partial t}\dot q_j+\frac{\partial^2\vec r_i}{\partial t^2}
$$

> **[Thm (Classical Nielsen relations)]**
>
> $1\le i\le N$, $1\le j\le f$:
> 
> $$\frac{\partial \ddot{\vec r}_i}{\partial \ddot q_j}=\frac{\partial \vec r_i}{\partial q_j},\qquad \frac{\partial \ddot{\vec r}_i}{\partial \dot q_j}=2\frac{\partial \dot{\vec r}_i}{\partial q_j}$$
>

The generalized coordinates can be chosen in many ways. For a mechanical system with $f$ degrees of freedom and two sets of coordinates $q$ and $q'$, $\Big|\frac{\partial q}{\partial q'}\Big|\neq0$.

Transformations between generalized coordinates: $q=q(q',t)$, $q'=q'(q,t)$.

**Lagrange & Nielsen relations**

$$
\frac{\partial \dot q_i}{\partial \dot q'_j}=\frac{\partial q_i}{\partial q'_j},\qquad \frac{d}{dt}\Big(\frac{\partial q_i}{\partial q'_j}\Big)=\frac{\partial \dot q_i}{\partial q'_j},\qquad \frac{\partial \ddot q_i}{\partial \ddot q'_j}=\frac{\partial q_i}{\partial q'_j},\qquad \frac{\partial \ddot q_i}{\partial \dot q'_j}=2\frac{\partial \dot q_i}{\partial q'_j}
$$

## 1.4　Virtual Displacement

Take $N$ particles over a time $dt$ with real displacements $d\vec r_i$ ($i=1,2,\dots,N$), which satisfy the **dynamical equations** and the **equations of constraint**.

For a system subject to $n$ holonomic constraints $\Phi_k(\vec r,t)=0$, $k=1,2,\dots,n$, the real displacements must satisfy

$$
\sum_{i=1}^N\frac{\partial \Phi_k}{\partial \vec r_i}\cdot d\vec r_i+\frac{\partial \Phi_k}{\partial t}dt=0,\qquad k=1,2,\dots,n .
$$

Real displacement $\propto$ time interval: $d\vec r_i=\dot{\vec r}_i\,dt$.

> **[Def (Virtual displacement)]**
>
> All imaginary infinitesimal displacements allowed by the constraints at a given time $t$ are called **virtual displacements**.

![Figure 3](/posts/analytical-mechanics-note/fig_3.png)

*Labels: 虚位移 = virtual displacement, 实位移 = real displacement.*

The virtual displacement of a position vector can also be expressed through virtual displacements of the generalized coordinates. A virtual displacement is not necessarily equal to a possible displacement.

> **[Def (Variation)]**
>
> The **variation** of a function $\varphi(x)$: under certain conditions (here, the constraints at a given time $t$), an **infinitesimal deviation of the functional form** $\delta\varphi$, i.e. a change of the functional form. E.g. when $\varphi$ becomes $\varphi_1$, $\delta\varphi=\varphi_1-\varphi$.

Variation and differentiation are independent of each other $\Leftarrow$ the change is not caused by a change of the independent variable $x$:

$$
\delta\Big(\frac{d\varphi}{dx}\Big)=\frac{d}{dx}(\delta\varphi),\qquad \delta d=d\delta .
$$

Sometimes one considers the **total change**:

$$
\Delta\varphi=\delta\varphi+d\varphi=\delta\varphi+\frac{d\varphi}{dx}\Delta x
$$

A virtual displacement is the variation of the particle position vector (generalized coordinates) (here, under the constraints at a given time $t$), also called an **isochronous variation**.

Total change of the particle position vector: $\Delta\vec r_i=\delta\vec r_i+\dot{\vec r}_i\,dt$; total change of the generalized coordinates: $\Delta q_i=\delta q_i+\dot q_i\,\Delta t$.

The conditions that the holonomic constraints $\Phi_i(\vec r,t)=0$ ($i=1,2,3,\dots,n$) impose on the virtual displacements take the form of a system of linear equations in the **virtual displacements**

$$
\sum_{j=1}^N\frac{\partial \Phi_i}{\partial \vec r_j}\cdot\delta\vec r_j=0\qquad(i=1,2,\dots,n)
$$

The number of generalized coordinates $=3N-n$, so the generalized coordinates automatically satisfy the holonomic constraints.

Now consider **linear nonholonomic constraints** of the following form

$$
\sum_{k=1}^fB_{jk}(q,t)\,\dot q_k+B_{j0}(q,t)=0\qquad(j=1,2,\dots,n)
$$

The constraints in differential form read

$$
\sum_{k=1}^fB_{jk}(q,t)\,dq_k+B_{j0}(q,t)\,dt=0
$$

From the definition of virtual displacement, the restriction that linear nonholonomic constraints place on virtual displacements is

$$
\sum_{k=1}^fB_{jk}(q,t)\,\delta q_k=0
$$

> **[Thm (Hertz-Hölder)]**
>
> The conditions satisfied by the variations $\delta q_k$ can be obtained from the differential constraint equations by dropping the $dt$ terms and using $\delta q_k$ in place of $dq_k$. This holds for both holonomic constraints & linear nonholonomic constraints.

## 1.5　Virtual Work and the Principle of Virtual Work

$\vec F$: the force acting on a particle; $\vec F\cdot d\vec r$: the elementary work; $\vec F\cdot\delta\vec r$: the **virtual work**.

The forces introduced by constraints $\Rightarrow$ **forces of constraint**.

> **[Def (Ideal constraint)]**
>
> The virtual work done by the forces of constraint sums to zero:
> 
> $$\sum_{i=1}^N\vec R_i\cdot\delta\vec r_i=0 ,$$
>
> $\vec R_i$: the force of constraint acting on the $i$-th particle.
>

e.g. Smooth surfaces and curves; a particle attached to a rigid **light rod**; rigid bodies joined by ideal hinges; two rigid bodies in contact through smooth surfaces $\longrightarrow$ ideal holonomic constraints.

e.g. A rigid body in contact with an absolutely rough surface; a skate blade sliding frictionlessly on ice (no sideways slipping allowed).

Non-ideal constraints $\longrightarrow$ treat $\vec f$ as an applied force.

An $N$-particle system subject to ideal constraints of the following form:

$$
\underbrace{\sum_{i=1}^{N}\vec B_{ji}(\vec r,\dot{\vec r},t)\cdot\delta\vec r_i=0}_{\text{equation of constraint}}\qquad(j=1,2,\dots,n)
$$

The forces of constraint satisfy

$$
\sum_{i=1}^{N}\vec R_i\cdot\delta\vec r_i=0\qquad\text{}\leftarrow\text{ follows from the constraints being ideal}
$$

This condition is weaker than requiring every single constraint to be ideal. Since the virtual displacements are restricted by $n$ mutually independent linear equations, the number of degrees of freedom is $3N-n$.

To eliminate the constraint equations $\to$ the restriction on the independence of the virtual displacements: the **method of Lagrange multipliers**.

$$
\sum_{i}\Big(\vec R_i-\sum_{j=1}^n\lambda_j\vec B_{ji}\Big)\cdot\delta\vec r_i=0
$$

Introducing $n$ extra independent multipliers $\Rightarrow$ the dependence among the $3N$ virtual displacement components can be eliminated. Since the $\delta\vec r_i$ can vary arbitrarily,

$$
\vec R_i=\sum_{j=1}^n\lambda_j\vec B_{ji} ,
$$

This is the relation between the forces of constraint & the equations of constraint.

$\vec F_i$: the applied force on the $i$-th particle. In equilibrium and at rest: $\vec F_i+\vec R_i=0$

$$
\Rightarrow\quad(\vec F_i+\vec R_i)\cdot\delta\vec r_i=0\quad\overset{\text{ideal constraints}}{\Longrightarrow}\quad\sum_{i}\vec F_i\cdot\delta\vec r_i=0
$$

> **[Thm (Principle of virtual work)]**
>
> A necessary condition for equilibrium under ideal constraints:
> 
> $$\sum_i\vec F_i\cdot\delta\vec r_i=0\qquad(\delta\vec r_i\ \text{are}\ j=1,2,\dots,n\ \text{virtual displacements under the constraints})$$
>
> Under any virtual displacement allowed by the constraints, the total virtual work of the applied forces is 0. If the constraints are **holonomic** and **scleronomic** (time-independent), this condition is also sufficient.
>

*Proof.* (Sufficiency) By contradiction. Suppose the $i$-th particle is not in force balance: $\vec F_i+\vec R_i\neq0$. After $dt$ the particle is displaced by $d\vec r_i$; since it starts at rest, $\Rightarrow(\vec F_i+\vec R_i)\cdot d\vec r_i>0$. The same holds for several such particles $\Rightarrow\sum_i(\vec F_i+\vec R_i)\cdot d\vec r_i>0$.

**With holonomic & scleronomic constraints, real displacements $\subset$ virtual displacements**, so there $\exists$ a particular virtual displacement $\delta\vec r_i$ s.t. $\sum_i(\vec F_i+\vec R_i)\cdot\delta\vec r_i>0$. Ideal constraints $\Rightarrow\sum_i\vec R_i\cdot\delta\vec r_i=0$ $\Rightarrow\sum_i\vec F_i\cdot\delta\vec r_i>0$, contradicting the condition $\sum\vec F_i\cdot\delta\vec r_i=0$. Hence $\sum\vec F_i\cdot\delta\vec r_i=0\Rightarrow$ a state of force balance. $\square$

In fact: holonomic & scleronomic constraints $\not\Leftrightarrow$ real displacements $\subset$ virtual displacements.

In generalized coordinates ($f$ degrees of freedom):

$$
Q_k=\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_k},\qquad \text{becomes}\quad \sum_{k=1}^fQ_k\,\delta q_k=0 .
$$

If there are only ideal, holonomic constraints, the $\delta q_k$ are mutually independent:

$$
\sum_{k=1}^fQ_k\,\delta q_k=0\ \Leftrightarrow\ Q_k=0\quad\forall\,k=1,2,\dots,f
$$

## 1.6　Examples

**e.g. 1.**　Find the equilibrium position.

![Figure 4](/posts/analytical-mechanics-note/fig_4.png)

Two dimensions; 3 constraints $\to$ 1 degree of freedom. Generalized coordinate: $\theta$, with $\sin\varphi=\dfrac{l}{2r}$. Applied forces: $\vec G_1$, $\vec G_2$; use $\sum\vec F_i\cdot\delta\vec r_i=0$. Consider the $y$ direction:

$$
y_1=r\cos(\theta-\varphi),\quad y_2=r\cos(\theta+\varphi);\qquad \delta y_1=-r\sin(\theta-\varphi)\,\delta\theta,\quad \delta y_2=-r\sin(\theta+\varphi)\,\delta\theta
$$

$$
\begin{aligned} \sum_i\vec F_i\cdot\delta\vec r_i&=m_1g\,\delta y_1+m_2g\,\delta y_2=-gr\big(m_1\sin(\theta-\varphi)+m_2\sin(\theta+\varphi)\big)\delta\theta=0\\ \Rightarrow\ \tan\theta&=\frac{m_1-m_2}{m_1+m_2}\tan\varphi \end{aligned}
$$

Q: How do we find the forces of constraint? Treat the constraint force as an applied force and introduce the **corresponding virtual displacement**.

e.g. The supporting force of a light rod on a particle: give the particle a virtual displacement $\delta l$ along the rod (the rod length changes by $\delta l$ and $\theta$ by $\delta\theta$, and the two are independent).

$$
\begin{aligned} &\text{from } \sin\varphi=l/2r\ \text{gives}\quad \delta\varphi=\frac{\delta l}{2r\cos\varphi}\\ &y_1=r\cos(\theta+\varphi)\ \text{gives}\quad \delta y_1=-r\sin(\theta+\varphi)(\delta\theta+\delta\varphi)\\ &\text{similarly}\quad \delta y_2=r\sin(\varphi-\theta)(\delta\theta-\delta\varphi) \end{aligned}
$$

The other constraints are ideal $\Rightarrow$

$$
\begin{aligned} \delta W&=m_1g\,\delta y_1+m_2g\,\delta y_2+T\,\delta l\\ &=-gr\big[m_1\sin(\theta+\varphi)-m_2\sin(\varphi-\theta)\big]\delta\theta\\ &\quad-\Big\{\frac{gr}{\sqrt{4r^2-l^2}}\big[m_1\sin(\theta+\varphi)+m_2\sin(\varphi-\theta)\big]-T\Big\}\delta l=0 \end{aligned}
$$

$\delta\theta$ and $\delta l$ are independent $\Rightarrow$

$$
T=\frac{gr}{\sqrt{4r^2-l^2}}\big[m_1\sin(\theta+\varphi)+m_2\sin(\varphi-\theta)\big]=\frac{m_1m_2gl}{\sqrt{(m_1^2+m_2^2)r^2+(2r^2-l^2)m_1m_2}}
$$

To find the normal force $N$, a change of $r_1$ will change $\theta$ and $\varphi$, so rewrite the constraint equation in polar coordinates:

$$
x_1=r_1\sin\theta_1,\quad y_1=r_1\cos\theta_1;\qquad x_2=r_2\sin\theta_2,\quad y_2=r_2\cos\theta_2
$$

Equation of constraint:

$$
(x_1-x_2)^2+(y_1-y_2)^2=l^2\qquad\text{or}\qquad r_1^2+r_2^2-2r_1r_2\cos(\theta_2-\theta_1)=l^2
$$

The virtual displacements satisfy:

$$
\begin{aligned} &\delta y_1=\cos\theta_1\,\delta r_1-r_1\sin\theta_1\,\delta\theta_1,\qquad \delta y_2=\cos\theta_2\,\delta r_2-r_2\sin\theta_2\,\delta\theta_2\\ &[r_1-r_2\cos(\theta_2-\theta_1)]\,\delta r_1+[r_2-r_1\cos(\theta_2-\theta_1)]\,\delta r_2+r_1r_2\sin(\theta_2-\theta_1)(\delta\theta_2-\delta\theta_1)=0 \end{aligned}
$$

$$
\begin{aligned} \delta W={}&m_1g\,\delta y_1+m_2g\,\delta y_2-N_1\,\delta r_1-N_2\,\delta r_2\qquad\text{only 3 of the 4 virtual displacements are independent}\\ ={}&(m_1g\cos\theta_1-N_1)\,\delta r_1+(m_2g\cos\theta_2-N_2)\,\delta r_2-m_1gr_1\sin\theta_1\,\delta\theta_1-m_2gr_2\sin\theta_2\,\delta\theta_2\\ &+\lambda\Big([r_1-r_2\cos(\theta_2-\theta_1)]\,\delta r_1+[r_2-r_1\cos(\theta_2-\theta_1)]\,\delta r_2+r_1r_2\sin(\theta_2-\theta_1)(\delta\theta_2-\delta\theta_1)\Big) \end{aligned}
$$

Introduce a Lagrange multiplier $\lambda$ (take $r_1=r_2=r$):

$$
\begin{aligned} &-\big[m_1gr\sin\theta_1+\lambda r^2\sin(\theta_2-\theta_1)\big]\delta\theta_1-\big[m_2gr\sin\theta_2-\lambda r^2\sin(\theta_2-\theta_1)\big]\delta\theta_2\\ &+\big\{m_1g\cos\theta_1-N_1+\lambda r[1-\cos(\theta_2-\theta_1)]\big\}\delta r_1+\big\{m_2g\cos\theta_2-N_2+\lambda r[1-\cos(\theta_2-\theta_1)]\big\}\delta r_2=0 \end{aligned}
$$

The 4 virtual displacements may be regarded as varying independently, so the corresponding coefficients all vanish

$$
\Rightarrow\ \begin{cases} \cos(\theta_2-\theta_1)=\cos2\varphi=1-\dfrac{l^2}{2r^2}\\ m_1g\sin\theta_1=-\lambda r\sin(\theta_2-\theta_1)\\ m_2g\sin\theta_2=\lambda r\sin(\theta_2-\theta_1)\\ N_1=m_1g\cos\theta_1+\lambda r[1-\cos(\theta_2-\theta_1)]\\ N_2=m_2g\cos\theta_2+\lambda r[1-\cos(\theta_2-\theta_1)] \end{cases}
$$

$$
\Rightarrow\ \sin\theta_1=-\frac{\mu}{m_1},\qquad \sin\theta_2=\frac{\mu}{m_2}
$$

$$
\begin{aligned} \Rightarrow\ \sin(\theta_2-\theta_1)&=\frac{\mu}{m_2}\sqrt{1-\Big(\frac{\mu}{m_1}\Big)^2}+\frac{\mu}{m_1}\sqrt{1-\Big(\frac{\mu}{m_2}\Big)^2} =\sin2\varphi=2\cdot\frac{l}{2r}\sqrt{1-\Big(\frac{l}{2r}\Big)^2}\\ \cos(\theta_2-\theta_1)&=1-\frac{l^2}{2r^2}=-\frac{\mu}{m_2}\cdot\frac{\mu}{m_1}+\sqrt{1-\Big(\frac{\mu}{m_1}\Big)^2}\sqrt{1-\Big(\frac{\mu}{m_2}\Big)^2} \end{aligned}
$$

$$
\begin{aligned} &m_1m_2\cos2\varphi=-\mu^2+\sqrt{m_1^2-\mu^2}\sqrt{m_2^2-\mu^2}\\ &m_1^2m_2^2\cos^22\varphi+\mu^4+2m_1m_2\cos2\varphi\cdot\mu^2=m_1^2m_2^2+\mu^4-(m_1^2+m_2^2)\mu^2\\ \Rightarrow\ &(m_1^2+m_2^2+2m_1m_2\cos2\varphi)\,\mu^2=m_1^2m_2^2\sin^22\varphi\\ \Rightarrow\ &\mu=\frac{m_1m_2\sin2\varphi}{\sqrt{m_1^2+m_2^2+2m_1m_2\cos2\varphi}} \end{aligned}
$$

From (4) we get

$$
N_1=\frac{m_1^2g+m_1m_2g}{\sqrt{m_1^2+m_2^2+2m_1m_2\cos2\varphi}},\qquad N_2=\frac{m_2^2g+m_1m_2g}{\sqrt{m_1^2+m_2^2+2m_1m_2\cos2\varphi}}
$$

**Finding forces of constraint with the principle of virtual work**: introduce the corresponding **virtual displacement**.

- For redundant constraint equations, a Lagrange multiplier should be introduced to guarantee the independence of the virtual displacements;

- When only a **small subset** of the forces of constraint is needed, the principle of virtual work is convenient.

e.g. A uniform rod of length $2l$ rests on a hemisphere of radius $R$; find the equilibrium configuration.

![Figure 5](/posts/analytical-mechanics-note/fig_5.png)

$$
y_c=(2R\cos\theta-l)\sin\theta,\qquad \delta y_c=(2R\cos2\theta-l\cos\theta)\,\delta\theta
$$

The rod's weight is $G$, and $\delta W=G\,\delta y=0\Rightarrow\cos\theta_0=\dfrac{l+\sqrt{l^2+32R^2}}{8R}$.

Check

$$
\delta^2W=(l\sin\theta_0-4R\sin2\theta_0)(\delta\theta)^2=-\sqrt{l^2+32R^2}\,\sin\theta_0(\delta\theta)^2<0 ,
$$

Stable equilibrium.

For part of the rod to stick out we need $2l>2R\cos\theta_0\Rightarrow l\ge\sqrt{\tfrac23}\,R$.

When $l< R$, the rod can also rest symmetrically inside the sphere, again in stable equilibrium, with $y_c'=-\sqrt{R^2-l^2}$.

Comparing $y_c$ & $y_c'$: when $\dfrac lR\ge\dfrac12\sqrt{157-15\sqrt{105}}\approx0.9077$, the first configuration is more stable.

### 1.6.2　The Hanging Chain Problem

Rods of length $a$ and mass $m$, $n$ of them, with the end: (1) under a horizontal force $P$; (2) against a smooth vertical wall; (3) fixed.

![Figure 6](/posts/analytical-mechanics-note/fig_6.png)

Center of mass of the $i$-th rod:

$$
x_i=a\Big(\sum_{j=1}^{i-1}\sin\theta_j+\frac12\sin\theta_i\Big),\qquad y_i=a\Big(\sum_{j=1}^{i-1}\cos\theta_j+\frac12\cos\theta_i\Big)
$$

Virtual work of gravity:

$$
\delta W_G=-mga\sum_{i=1}^n\Big(\sum_{j=1}^{i-1}\sin\theta_j\,\delta\theta_j+\sin\theta_i\frac{\delta\theta_i}{2}\Big)=-mga\sum_{i=1}^n\Big(n+\frac12-i\Big)\sin\theta_i\,\delta\theta_i
$$

(1):

$$
\begin{aligned} &\delta W_P=P\cdot a\cdot\sum_{i=1}^n\cos\theta_i\,\delta\theta_i\\ \Rightarrow\ &\delta W=a\sum_{i=1}^n\Big(P\cos\theta_i-\Big(n+\frac12-i\Big)mg\sin\theta_i\Big)\delta\theta_i=0\\ \Rightarrow\ &\tan\theta_i=\frac{P}{mg\big(n+\frac12-i\big)} \end{aligned}
$$

(2): introduce the ideal constraint $a\sum_{i=1}^n\sin\theta_i-X=0$, which restricts the virtual displacements: $\sum_{i=1}^n\cos\theta_i\,\delta\theta_i=0$

$$
\begin{aligned} \Rightarrow\ &\sum_{i=1}^n\Big[\lambda\cos\theta_i-mg\Big(n-i+\frac12\Big)\sin\theta_i\Big]\delta\theta_i=0\\ \Rightarrow\ &\tan\theta_i=\frac{\lambda}{\big(n-i+\frac12\big)mg} \end{aligned}
$$

($\lambda$ is in fact the horizontal force provided by the vertical wall). Substituting into the equation of constraint:

$$
a\sum_{i=1}^n\frac{\lambda}{\sqrt{\lambda^2+m^2g^2\big(n-i+\frac12\big)^2}}=X\qquad\text{(can be solved for }\lambda\text{）}
$$

A solution exists only if $na>X$.

\(3\) Two new constraints:

$$
a\sum_{i=1}^n\sin\theta_i=X,\qquad a\sum_{i=1}^n\cos\theta_i=Y
$$

Restriction on the virtual displacements:

$$
\sum_{i=1}^n\cos\theta_i\,\delta\theta_i=0,\qquad \sum_{i=1}^n\sin\theta_i\,\delta\theta_i=0
$$

Now introduce 2 Lagrange multipliers

$$
\begin{aligned} &\sum_{i=1}^n\Big\{\lambda_X\cos\theta_i-\Big[\lambda_Y+mg\Big(n-i+\frac12\Big)\Big]\sin\theta_i\Big\}\delta\theta_i=0\\ \Rightarrow\ &\tan\theta_i=\frac{\lambda_X}{\lambda_Y+mg\big(n-i+\frac12\big)} \end{aligned}
$$

$\lambda_X$ and $\lambda_Y$ satisfy

$$
\sum_{i=1}^n\frac{\lambda_X}{\sqrt{\lambda_X^2+\big(\lambda_Y+mg(n-i+\frac12)\big)^2}}=\frac Xa,\qquad \sum_{i=1}^n\frac{\lambda_Y+mg(n-i+\frac12)}{\sqrt{\lambda_X^2+\big(\lambda_Y+mg(n-i+\frac12)\big)^2}}=\frac Ya
$$

(solvability condition: $\sqrt{X^2+Y^2}< na$)

In the limit of infinitely many short rods $\longrightarrow$ the hanging chain problem.

e.g. A hanging chain of linear density $\rho$; find the equation of the chain curve.

The rope length is fixed: $dx^2+dy^2=ds^2$. Suppose the two ends are fixed at $(x_1,y_1)$ and $(x_2,y_2)$ and the rope length is $s$.

$$
\text{equation of constraint}\qquad x_2-x_1=\int_0^s\sqrt{1-\Big(\frac{dy}{ds}\Big)^2}\,ds
$$

Vary with respect to $y$

$$
0=\int_0^s\frac{\big(\frac{dy}{ds}\big)\,\delta\big(\frac{dy}{ds}\big)}{\sqrt{1-\big(\frac{dy}{ds}\big)^2}}\,ds=0
$$

Variation and differentiation are independent: $\delta\Big(\dfrac{dy}{ds}\Big)=\dfrac{d\,\delta y}{ds}$. Integrating by parts:

$$
\frac{\frac{dy}{ds}\cdot\delta y}{\sqrt{1-\big(\frac{dy}{ds}\big)^2}}\bigg|_0^s-\int_0^s\frac{d}{ds}\bigg\{\Big(\frac{dy}{ds}\Big)\Big/\sqrt{1-\Big(\frac{dy}{ds}\Big)^2}\bigg\}\delta y\,ds=0
$$

The chain ends are fixed, $\delta y|_s=\delta y|_0=0$

$$
\Rightarrow\quad \int_0^s\frac{d}{ds}\bigg\{\Big(\frac{dy}{ds}\Big)\Big/\sqrt{1-\Big(\frac{dy}{ds}\Big)^2}\bigg\}\delta y\,ds=0
$$

Since $\sqrt{1-\big(\frac{dy}{ds}\big)^2}=\dfrac{dx}{ds}$, and $\dfrac{d}{ds}=\dfrac{dx}{ds}\dfrac{d}{dx}=\dfrac{1}{\sqrt{1+\big(\frac{dy}{dx}\big)^2}}\dfrac{d}{dx}$, simplifying:

$$
\int_0^s\frac{1}{\sqrt{1+\big(\frac{dy}{dx}\big)^2}}\frac{d^2y}{dx^2}\,\delta y\,ds=0\qquad\text{}\Leftarrow\text{ equation of constraint}
$$

Applied force: gravity. The virtual work

$$
\delta W=\int_0^s\rho g\,\delta y\,ds=0
$$

Introduce a Lagrange multiplier

$$
\Rightarrow\quad \int_0^s\bigg(\rho g-\lambda\frac{\frac{d^2y}{dx^2}}{\sqrt{1+\big(\frac{dy}{dx}\big)^2}}\bigg)ds\,\delta y=0
$$

Let $a=\lambda/\rho g$, then

$$
\frac{d^2y}{dx^2}\Big/\sqrt{1+\Big(\frac{dy}{dx}\Big)^2}=\frac1a
$$

Integrating

$$
\sinh^{-1}\Big(\frac{dy}{dx}\Big)=\frac xa,\qquad \frac{dy}{dx}=\sinh\Big(\frac xa\Big)\quad\Rightarrow\quad y=a\cosh\Big(\frac xa\Big)
$$

Here the origin of the vertical coordinate has been shifted.

## Chapter 2.　Lagrange Equation

### 2.1　d'Alembert-Lagrange Principle

Virtual work $\Rightarrow$ statics. Q: What about dynamics?

$\vec F_i$, $\vec R_i$: the applied force and the force of constraint on the $i$-th particle. Newton's second law: $\vec F_i+\vec R_i=m_i\ddot{\vec r}_i$. Introduce the **inertial force** $\vec I_i=-m_i\ddot{\vec r}_i$:

$$
\vec F_i+\vec R_i+\vec I_i=0\qquad\text{d'Alembert's principle}
$$

Now combine d'Alembert & virtual work.

> **[Thm (d'Alembert-Lagrange Principle)]**
>
> Under ideal constraints ($\sum_i\vec R_i\cdot\delta\vec r_i=0$), the possible real motions satisfy: the virtual work of the applied forces and the inertial forces vanishes
> 
> $$\sum_i(\vec F_i+\vec I_i)\cdot\delta\vec r_i=0,\qquad \vec I_i=-m_i\ddot{\vec r}_i$$
>

e.g. (1) smooth; (2) a sphere of radius $r$, rolling without slipping.

![Figure 7](/posts/analytical-mechanics-note/fig_7.png)

Generalized coordinates: $(X,d)$.

$$
x=X-d\cos\theta,\quad y=d\sin\theta;\qquad \delta x=\delta X-\cos\theta\,\delta d,\quad \delta y=\sin\theta\,\delta d
$$

Accelerations:

$$
\ddot x=\ddot X-\cos\theta\,\ddot d=-a+a'\cos\theta,\qquad \ddot y=\ddot d\sin\theta=-a'\sin\theta
$$

d'Alembert's principle:

$$
\begin{aligned} &-M\ddot X\,\delta X-m\ddot x\,\delta x-m(\ddot y+g)\,\delta y=0\\ \Rightarrow\ &\big[(M+m)a-ma'\cos\theta\big]\delta X+(ma'-ma\cos\theta-mg\sin\theta)\,\delta d=0 \end{aligned}
$$

$\delta X$ and $\delta d$ are independent

$$
\Rightarrow\ \begin{cases}(M+m)a=ma'\cos\theta\\ ma'-ma\cos\theta=mg\sin\theta\end{cases}\qquad\Rightarrow\ a'=\frac{(M+m)g\sin\theta}{M+m\sin^2\theta}
$$

Replace it with a small ball (to express the rolling-without-slipping constraint, introduce the coordinate $\varphi$), with the new constraint $d=r\varphi$, $\ddot d=r\ddot\varphi$.

Now introduce the inertial torque $I_R=-\frac25mr^2\ddot\varphi$:

$$
\begin{aligned} &\delta W_R=I_R\,\delta\varphi=-\frac25m\ddot d\,\delta d=\frac25ma'\,\delta d\\ \Rightarrow\ &a'=\frac{(M+m)g\sin\theta}{M+m\sin^2\theta+\frac25(M+m)} \end{aligned}
$$

To find the normal force of the block on the incline: introduce a displacement $s$ along the normal, $s=X\sin\theta$, $\delta s=\sin\theta\,\delta X$.

![Figure 8](/posts/analytical-mechanics-note/fig_8.png)

\(1\) Smooth:

$$
\begin{aligned} &\delta W_N=-N\sin\theta\,\delta X\\ &\text{for } M:\quad \delta W_N+\delta W_I=-N\sin\theta\,\delta X-M\ddot X\,\delta X=0\\ &N=\frac{Ma}{\sin\theta}=\frac{mMg\cos\theta}{M+m\sin^2\theta} \end{aligned}
$$

**(2) Rough**　Find the normal force? $d=r\varphi$, $\ddot d=-a'=r\ddot\varphi$. For $m$:

$$
\begin{aligned} \delta W_f&=f(\delta d-\cos\theta\,\delta X)\\ \delta W_G&=-mg\sin\theta\,\delta d\\ \delta W_N&=N\cdot\delta X\sin\theta\\ \delta W_I&=m(a-a'\cos\theta)(\delta X-\delta d\cos\theta)+ma'\sin\theta(\delta d\sin\theta)-\frac25mr^2\ddot\varphi\,\delta\varphi\\ &\qquad\Big(-\frac25mr^2\ddot\varphi\,\delta\varphi=\frac25ma'\,\delta d\Big)\\ \delta W_\tau&=-fr\,\delta\varphi\qquad(=-f\,\delta d) \end{aligned}
$$

$$
\begin{aligned} \delta W={}&\big(-f\cos\theta+N\sin\theta+m(a-a'\cos\theta)\big)\delta X\\ &+\Big(-mg\sin\theta-m(a-a'\cos\theta)\cos\theta+ma'\sin^2\theta+\frac25ma'\Big)\delta d \end{aligned}
$$

e.g. A curve $y=f(x)$, $x\ge0$, rotates about the $y$ axis with angular velocity $\omega$; a particle slides on it without friction. Find the equation of motion.

Three-dimensional coordinates: $x=r\cos\omega t$, $y=r\sin\omega t$, $z=f(r)$; one degree of freedom, generalized coordinate $r$.

$$
\text{virtual displacement}\quad \delta x=\cos\omega t\,\delta r,\quad \delta y=\sin\omega t\,\delta r,\quad \delta z=\frac{df}{dr}\delta r
$$

$$
\text{acceleration}\quad \begin{aligned} \ddot x&=-\omega^2r\cos\omega t-2\omega\dot r\sin\omega t+\ddot r\cos\omega t\\ \ddot y&=-\omega^2r\sin\omega t+2\omega\dot r\cos\omega t+\ddot r\sin\omega t\\ \ddot z&=\frac{df}{dr}\ddot r+\frac{d^2f}{dr^2}\dot r^2 \end{aligned}
$$

Applied force: **gravity**; the **constraint is ideal**.

$$
\begin{aligned} \text{d'Alembert}\ \Rightarrow\ \delta W&=\delta W_G+\delta W_I=-m\big(\ddot x\,\delta x+\ddot y\,\delta y+(\ddot z+g)\,\delta z\big)=0\\ \Rightarrow\ &\Big\{\Big(1+\Big(\frac{df}{dr}\Big)^2\Big)\ddot r+\frac{d^2f}{dr^2}\frac{df}{dr}\dot r^2-\omega^2r+g\frac{df}{dr}\Big\}\delta r=0 \end{aligned}
$$

Equation of motion:

$$
\Big[1+\Big(\frac{df}{dr}\Big)^2\Big]\ddot r+\frac{d^2f}{dr^2}\frac{df}{dr}\dot r^2-\omega^2r+g\frac{df}{dr}=0
$$

$$
\text{or}\quad \frac12\frac{d}{dr}\Big\{\Big[1+\Big(\frac{df}{dr}\Big)^2\Big]\dot r^2\Big\}-\omega^2r+g\frac{df}{dr}=0
$$

The equilibrium position satisfies $\dfrac{df}{dr}=\dfrac{\omega^2}{g}r$. Integrating over $r$ gives (the equation of motion)

$$
\frac12\Big[1+\Big(\frac{df}{dr}\Big)^2\Big]\dot r^2-\frac12\omega^2r^2+gf=C ,
$$

$\frac12\big[1+(f'(r))^2\big]\dot r^2-\frac12\omega^2r^2+gf(r)$ is a conserved quantity.

### 2.2　Lagrange's Equations

For a system under holonomic constraints with the number of degrees of freedom $<$ the number of position coordinates $\Rightarrow$ turn the d'Alembert-Lagrange equation into generalized-coordinate form:

$$
\delta\vec r_i=\sum_k\frac{\partial \vec r_i}{\partial q_k}\delta q_k\qquad(i=1,2,3,\dots,N)\qquad(*)
$$

Review: d'Alembert's principle says that under holonomic constraints (the virtual work of the forces of constraint is 0), the virtual work of the applied forces + inertial forces is 0 (Newton's second law):

$$
\sum_i(\vec F_i-m_i\ddot{\vec r}_i)\cdot\delta\vec r_i=0
$$

Substituting into $(*)$ gives

$$
\sum_k\Big(\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_k}-\sum_im_i\ddot{\vec r}_i\cdot\frac{\partial \vec r_i}{\partial q_k}\Big)\delta q_k=0
$$

Number of generalized coordinates = number of degrees of freedom

$$
\to\quad \underbrace{\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_k}}_{\text{generalized force}}-\sum_im_i\ddot{\vec r}_i\cdot\frac{\partial \vec r_i}{\partial q_k}\equiv0\qquad\forall\,k=1,2,\dots,f
$$

$$
Q_k=\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_k}
$$

Generalized force of the $k$-th coordinate = the $i$-th force $\cdot$ the displacement of the $i$-th force / the small change of $\Delta q_k$.

Integrating by parts:

$$
\ddot{\vec r}_i\cdot\frac{\partial \vec r_i}{\partial q_k}=\frac{d}{dt}\Big(\dot{\vec r}_i\cdot\frac{\partial \vec r_i}{\partial q_k}\Big)-\dot{\vec r}_i\cdot\frac{d}{dt}\Big(\frac{\partial \vec r_i}{\partial q_k}\Big)
$$

Review of the classical Lagrange relations:

$$
\frac{\partial \dot{\vec r}_i}{\partial \dot q_k}=\frac{\partial \vec r_i}{\partial q_k},\qquad \frac{d}{dt}\Big(\frac{\partial \vec r_i}{\partial q_k}\Big)=\frac{\partial \dot{\vec r}_i}{\partial q_k}
$$

![Figure 43](/posts/analytical-mechanics-note/fig_43.png)

With kinetic energy $T=\sum_i\frac12m_i\dot{\vec r}_i^{\,2}$, substituting back gives

$$
Q_k=\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)-\frac{\partial T}{\partial q_k}
$$

> **[Def (Lagrange equations of the second kind)]**
> 
> $$\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)-\frac{\partial T}{\partial q_k}=Q_k$$
>
> Euler operator $\hat E_k=\dfrac{d}{dt}\frac{\partial }{\partial \dot q_k}-\frac{\partial }{\partial q_k}$; the equation reads $\hat E_k(T)=Q_k$.
>

If the system also has ideal **nonholonomic constraints** ($\sum\vec R_i\cdot\delta\vec r_i\neq0$) in the form of linear differential constraints: use the method of Lagrange multipliers and include the forces of constraint in the generalized forces

$$
\hat E_k(T)=Q_k+\sum_j\lambda_jB_{jk}
$$

The kinetic energy enters as a scalar containing only first derivatives with respect to the coordinates and time.

### 2.3　Structure of the Kinetic Energy

The classical Nielsen relations

$$
\frac{\partial \ddot q_i}{\partial \ddot q'_j}=\frac{\partial q_i}{\partial q'_j},\qquad \frac{\partial \ddot q_i}{\partial \dot q'_j}=2\frac{\partial \dot q_i}{\partial q'_j}
$$

give the Nielsen equation

$$
\frac{\partial \dot T}{\partial \dot q_k}-2\frac{\partial T}{\partial q_k}=Q_k
$$

![Figure 44](/posts/analytical-mechanics-note/fig_44.png)

$$
\Downarrow
$$

$$
Q_k=\sum_im_i\ddot{\vec r}_i\cdot\frac{\partial \vec r_i}{\partial q_k}=\frac{\partial \dot T}{\partial \dot q_k}-2\frac{\partial T}{\partial q_k}
$$

$$
Q_k=\hat N_k[T],\qquad \hat N_k=\frac{\partial }{\partial \dot q_k}\frac{d}{dt}-2\frac{\partial }{\partial q_k};\qquad \hat E_k=\frac{d}{dt}\frac{\partial }{\partial \dot q_k}-\frac{\partial }{\partial q_k}
$$

$T=\frac12\sum_im_i\dot{\vec r}_i\cdot\dot{\vec r}_i$ is a homogeneous quadratic form in the particle velocities, but not necessarily in the generalized velocities:

$$
\begin{aligned} \dot{\vec r}_i&=\frac{d}{dt}(\vec r_i),\qquad \vec r_i=\vec r_i(q,t)\ \Rightarrow\ \dot{\vec r}_i=\dot{\vec r}_i(q,\dot q,t)\\ &=\sum_{k=1}^f\frac{\partial \vec r_i}{\partial q_k}\dot q_k+\frac{\partial \vec r_i}{\partial t}(q,t) \end{aligned}
$$

$T=\frac12m\dot{\vec r}_i^{\,2}$

$$
\begin{aligned} \Rightarrow\ T=T(q,\dot q,t)={}&\frac12\sum_im_i\frac{\partial \vec r_i}{\partial t}\cdot\frac{\partial \vec r_i}{\partial t} +\frac12\sum_i\sum_{k=1}^f\sum_{l=1}^fm_i\frac{\partial \vec r_i}{\partial q_k}\cdot\frac{\partial \vec r_i}{\partial q_l}\dot q_k\dot q_l\\ &+\sum_im_i\sum_{k=1}^f\Big(\frac{\partial \vec r_i}{\partial q_k}\cdot\frac{\partial \vec r_i}{\partial t}\Big)\dot q_k \end{aligned}
$$

Expression of the kinetic energy in generalized coordinates:

$$
\begin{aligned} T&=T_0+T_1+T_2\\ T_0&=\frac12\sum_im_i\frac{\partial \vec r_i}{\partial t}\cdot\frac{\partial \vec r_i}{\partial t}\\ T_1&=\sum_im_i\sum_{k=1}^f\Big(\frac{\partial \vec r_i}{\partial q_k}\cdot\frac{\partial \vec r_i}{\partial t}\Big)\dot q_k\\ T_2&=\frac12\sum_i\sum_{k=1}^f\sum_{l=1}^fm_i\frac{\partial \vec r_i}{\partial q_k}\cdot\frac{\partial \vec r_i}{\partial q_l}\dot q_k\dot q_l \end{aligned}
$$

> **[Def (Scleronomic system)]**
>
> If $T_0=T_1=0$, the system is **scleronomic** ($\vec r_i$ is independent of $t$); otherwise it is rheonomic. If it is rheonomic & $T$ does not depend explicitly on time $\Rightarrow$ semi-rheonomic.

It is easy to obtain

$$
\sum_{k=1}^f\dot q_k\frac{\partial T}{\partial \dot q_k}=2T_2+T_1
$$

Side note:

$$
\begin{aligned} \dot q_k\frac{\partial T}{\partial \dot q_k}&=\sum_im\dot{\vec r}_i\cdot\frac{\partial \dot{\vec r}_i}{\partial \dot q_k}\dot q_k =\sum_im_i\sum_l\Big(\frac{\partial \vec r_i}{\partial q_l}\dot q_l+\frac{\partial \vec r_i}{\partial t}\Big)\cdot\Big(\frac{\partial \vec r_i}{\partial q_k}\dot q_k\Big) \end{aligned}
$$

If the system is scleronomic, $T_1=0$, then

$$
\sum_{k=1}^f\dot q_k\frac{\partial T}{\partial \dot q_k}=2T
$$

For the kinetic energy described by the particle velocities $\dot{\vec r}_i$

$$
\sum_{i=1}^N\dot{\vec r}_i\cdot\frac{\partial T}{\partial \dot{\vec r}_i}=2T
$$

### 2.4　Lagrange's Equations for Potential Systems

> **[Def (Potential system)]**
>
> **Potential force**: $\vec F=-\nabla V$.

For ideal holonomic constraints & applied forces that are potential forces, the generalized force:

$$
Q_k=\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_k}=-\sum_i\frac{\partial V_i}{\partial \vec r_i}\cdot\frac{\partial \vec r_i}{\partial q_k}=-\sum_i\frac{\partial V_i}{\partial q_k}
$$

$$
V(q,t)\equiv\sum_iV_i(\vec r_i(q,t))\qquad\text{depends only on position }q\text{}
$$

then the generalized force is $Q_k=-\dfrac{\partial V}{\partial q_k}$.

> **[Def (Lagrangian)]**
> 
> $$L=T-V$$
>

> **[Def (Euler-Lagrange equation)]**
> 
> $$\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)-\frac{\partial T}{\partial q_k}=Q_k\quad\Longrightarrow\quad \frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)-\frac{\partial L}{\partial q_k}=0,\qquad \hat E_k(L)=0$$
>
> Ideal holonomic constraints & a conservative system.
>

**For some non-conservative forces**: $\hat E_k(L)=Q_{\text{nc}k}$.

e.g. An RLC circuit:

![Figure 9](/posts/analytical-mechanics-note/fig_9.png)

$$
V=\frac{Q^2}{2C},\qquad T=\frac{LI^2}{2}=\frac{L\dot Q^2}{2},\qquad \mathcal Q=-R\dot Q+\varepsilon\quad\text{(generalized force)}
$$

$$
\begin{aligned} \Rightarrow\ &\text{Lagrangian}=T-V=\frac12L\dot Q^2-\frac12\frac{Q^2}{C}\\ &\hat E(\mathcal L)=\mathcal Q\ \Rightarrow\ \frac{d}{dt}(L\dot Q)+\frac QC=-R\dot Q+\varepsilon\\ \Rightarrow\ &\ddot Q+\frac RL\dot Q+\frac{Q}{LC}=\frac{\varepsilon}{L} \end{aligned}
$$

### 2.5　Form Invariance of the Lagrange Equations

Observe

$$
\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)-\frac{\partial L}{\partial q_k}=Q_k\qquad(k=1,2,\dots,f)
$$

The Lagrangian is not unique:

$$
L'=L+\frac{d}{dt}\Phi(q,t),\qquad \text{$\phi(q,\dot q,t)=\frac{d}{dt}\Phi(q,t)$; $\Phi(q,t)$  is an arbitrary twice-differentiable function}
$$

Then $\dfrac{d}{dt}\Big(\frac{\partial L'}{\partial \dot q_k}\Big)-\frac{\partial L'}{\partial q_k}=Q_k$ also holds. We have

$$
\frac{d}{dt}\frac{\partial \phi}{\partial \dot q_k}-\frac{\partial \phi}{\partial q_k}=0\qquad\forall\,k
$$

From $\phi=\frac{d}{dt}\Phi(q,t)=\sum_{k=1}^f\frac{\partial \Phi}{\partial q_k}\dot q_k+\frac{\partial \Phi}{\partial t}$, the dependence of $\phi$ on $\dot q_k$ is **linear**

$$
\Downarrow\qquad \frac{\partial }{\partial \dot q_l}\Big(\frac{\partial \phi}{\partial \dot q_k}\Big)=0\qquad\text{otherwise }\frac{\partial \phi}{\partial \dot q_k}\text{ depends on the generalized velocities}
$$

The motion of the system $\overset{\text{determines}}{\Longleftarrow}$ the Lagrange equations. While the trajectory is unknown, $\ddot q$ can be independent of $q$ and $\dot q$. So for the equality to hold identically, the expression $\frac{d}{dt}\frac{\partial \phi}{\partial \dot q_k}-\frac{\partial \phi}{\partial q_k}=0$ must not contain $\ddot q$:

$$
\phi=\sum_{l=1}^f\frac{\partial \Phi}{\partial q_l}\dot q_l+\frac{\partial \Phi}{\partial t},\qquad \phi_k=\frac{\partial \Phi}{\partial q_k},\quad \phi_0=\frac{\partial \Phi}{\partial t}
$$

![Figure 45](/posts/analytical-mechanics-note/fig_45.png)

Then

$$
\frac{\partial^2\Phi}{\partial q_l\partial q_k}=\frac{\partial^2\Phi}{\partial q_k\partial q_l},\qquad \frac{\partial^2\Phi}{\partial t\partial q_k}=\frac{\partial^2\Phi}{\partial q_k\partial t}
$$

Write $\phi$ as a 1-form

$$
\omega=\phi\,dt=\sum_{k=1}^f\phi_k\,dq_k+\phi_0\,dt
$$

If $\omega$ is a total differential, then $\omega\wedge d\omega=0$ must hold. And since $\omega=\phi\,dt$ is arbitrary $\Rightarrow$

$$
d\omega=\frac12\sum_{k=1}^f\sum_{l=1}^f\Big(\frac{\partial \phi_k}{\partial q_l}-\frac{\partial \phi_l}{\partial q_k}\Big)dq_l\wedge dq_k+\sum_{k=1}^f\Big(\frac{\partial \phi_k}{\partial t}-\frac{\partial \phi_0}{\partial q_k}\Big)dt\wedge dq_k
$$

Coordinate transformation $q'=q'(q,t)$ (Jacobian $\big|\frac{\partial q'}{\partial q}\big|\neq0$), a **point transformation**.

$$
L'(q',\dot q',t)=L\big(q(q',t),\dot q(q',\dot q',t),t\big)\qquad\text{Q: does it satisfy the Lagrange equations?}
$$

Transformation of the generalized velocities:

$$
\dot q_k=\sum_{l=1}^f\frac{\partial q_k}{\partial q'_l}\dot q'_l+\frac{\partial q_k}{\partial t},\qquad \dot q'_k=\sum_{l=1}^f\frac{\partial q'_k}{\partial q_l}\dot q_l+\frac{\partial q'_k}{\partial t}
$$

Q: Is $\dfrac{d}{dt}\Big(\frac{\partial L'}{\partial \dot q'_k}\Big)-\frac{\partial L'}{\partial q'_k}=Q'_k$ satisfied?

![Figure 46](/posts/analytical-mechanics-note/fig_46.png)

$$
Q'_k=\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q'_k}=\sum_{l=1}^f\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_l}\frac{\partial q_l}{\partial q'_k}=\sum_{l=1}^fQ_l\frac{\partial q_l}{\partial q'_k}
$$

Then

$$
\frac{d}{dt}\Big(\frac{\partial L'}{\partial \dot q'_k}\Big)-\frac{\partial L'}{\partial q'_k}=\sum_{l=1}^f\Big(\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_l}\Big)-\frac{\partial L}{\partial q_l}\Big)\frac{\partial q_l}{\partial q'_k}=\sum_{l=1}^fQ_l\frac{\partial q_l}{\partial q'_k}\qquad\text{Q.E.D.}
$$

So after the **coordinate transformation** $q'=q'(q,t)$, the Lagrangian is:

$$
L'(q',\dot q',t)=L\big(q(q',t),\dot q(q',\dot q',t),t\big)
$$

Consider a special transformation:

$$
\left.\begin{aligned}&\text{mass}\to\mu\\&\text{time}\to\tau\\&\text{distance}\to\lambda\end{aligned}\right\}\ \text{times}\qquad\text{scale transformation}
$$

$$
T=\mu\lambda^2\tau^{-2}\,T'\qquad\text{kinetic energy}
$$

If the potential energy has a homogeneous structure $V=\mu^p\lambda^q\tau^r\,V'$, and

$$
\mu\lambda^2\tau^{-2}=\mu^p\lambda^q\tau^r,\qquad\text{i.e.}\quad \mu^{p-1}\lambda^{q-2}\tau^{r+2}=1 ,
$$

then $L'=T'-V'$ differs formally only by a constant $C=\mu\lambda^2\tau^{-2}=\mu^p\lambda^q\tau^r$.

To be able to use the Lagrange equations, we require ideal holonomic constraints and potential applied forces; then the Lagrange equations of the two systems have the same form.

A scale transformation maps one orbit onto another one proportionally.

For planetary motion around the Sun (the Sun's mass fixed): $p=1$, $q=-1$, $r=0$

$$
\Rightarrow\ \text{require}\ \mu^{p-1}\lambda^{q-2}\tau^{r+2}=1,\quad\text{hence}\ \tau^2=\lambda^3,\qquad \frac{\text{period}^2}{\text{scale}^3}=\text{constant}
$$

For a harmonic oscillator system: $p=0$, $q=2$, $r=0$

$$
\Rightarrow\ \mu=\tau^2,\quad\text{hence}\ \frac{\text{mass}}{\text{period}^2}=\text{constant}
$$

### 2.6　Energy of the System

Ideal holonomic constraints: $T=\frac12\sum_im_i\dot{\vec r}_i^{\,2}$; potential applied forces: $V=V(\vec r,t)$.

> **[Def (Momentum, energy of the system)]**
>
> The momentum of the $i$-th particle is $\vec p_i=m_i\dot{\vec r}_i=\frac{\partial T}{\partial \dot{\vec r}_i}=\frac{\partial L}{\partial \dot{\vec r}_i}$, and $\sum_i\dot{\vec r}_i\cdot\vec p_i=\sum_im_i\dot{\vec r}_i^{\,2}=2T$.
>
> The energy of the system
> 
> $$E=\sum_i\dot{\vec r}_i\cdot\vec p_i-L=T+V$$
>

It is easy to obtain

![Figure 47](/posts/analytical-mechanics-note/fig_47.png)

If $V=V(\vec r)$ has no explicit time dependence, the energy is conserved (a conservative system).

This discussion still holds for generalized coordinates:

$$
p_k=\frac{\partial L}{\partial \dot q_k}\qquad\text{generalized momentum}
$$

But when expressed in terms of generalized coordinates $\{q_k\}$, $T$ is not necessarily a homogeneous quadratic form in $\dot q$, and $V$ may also contain $\dot q_k$.

$E$ (really the Hamiltonian) is also not necessarily $T+V$.

**Virial theorem**:

$$
\frac{d}{dt}\Big(\sum_i\vec r_i\cdot\vec p_i\Big)=\sum_i\dot{\vec p}_i\cdot\vec r_i+\sum_i\dot{\vec r}_i\cdot\vec p_i=-\sum_i\frac{\partial V}{\partial \vec r_i}\cdot\vec r_i+2T
$$

Let

$$
\overline G=\lim_{\tau\to\infty}\frac1\tau\int_0^\tau G(t)\,dt\qquad\text{}G\text{ time average}
$$

$$
\Rightarrow\quad \overline{\frac{d}{dt}\Big(\sum_i\vec r_i\cdot\vec p_i\Big)}=\lim_{\tau\to\infty}\frac1\tau\sum_i\vec r_i\cdot\vec p_i\Big|_0^\tau
$$

Since $\vec r_i\cdot\vec p_i$ is bounded,

$$
\overline{\frac{d}{dt}\Big(\sum_i\vec r_i\cdot\vec p_i\Big)}=0
$$

> **[Virial theorem]**
> 
> $$2\overline T=\overline{\sum_i\frac{\partial V}{\partial \vec r_i}\cdot\vec r_i}$$
>
> If $V$ is a homogeneous function of the $\vec r_i$ of degree $K$, $V\propto r_i^K$, then $2\overline T=K\overline V$.
>

Harmonic oscillator: $K=2$; gravitational potential: $K=-1$.

e.g. Estimating the average temperature of the Sun:

$$
\underset{\text{kinetic energy}}{\overline T}=\frac32Nk_B\underset{\text{Kelvin temperature}}{\mathcal T}
$$

$$
\Rightarrow\quad \overline T\sim-\frac{\overline V}{2}\sim\frac{GM^2}{3Nk_BR}\sim\frac{GM_{\text{sun}}m_{\text{molecule}}}{3k_BR}\sim10^7\,\mathrm K
$$

### 2.7　Generalized Potential Functions

When we derived the Euler-Lagrange equations, we used that $V$ depends only on $q$: $\frac{\partial V}{\partial \dot q_k}=0$.

If the generalized force depends on the generalized velocities $\dot q$, there may exist a potential function satisfying

$$
Q_k=\frac{d}{dt}\Big(\frac{\partial V}{\partial \dot q_k}\Big)-\frac{\partial V}{\partial q_k}
$$

with $V=V(q,\dot q,t)$. Such a potential function is called a **generalized potential**, and the corresponding generalized force is a generalized potential force.

The generalized force $Q_k$ and the $V$ that satisfy this can only be linear functions of $\dot q$; otherwise $Q_k$ would depend on the acceleration:

$$
\underset{k\times1}{\vec Q}\,dt=\underset{k\times(k+1)}{\hat Q}\underset{(k+1)\times1}{\begin{pmatrix}d\vec q\\ dt\end{pmatrix}}
$$

Suppose

$$
Q_k(q,\dot q,t)=\sum_{l=1}^fQ_{kl}(q,t)\,\dot q_l+Q_{k0}(q,t)
$$

Similarly, the generalized potential can be expressed as

$$
V(q,\dot q,t)=\sum_{l=1}^fV_l(q,t)\,\dot q_l+V_0(q,t)
$$

$$
\begin{aligned} Q_k&=\frac{d}{dt}\Big(\frac{\partial V}{\partial \dot q_k}\Big)-\frac{\partial V}{\partial q_k} =\frac{d}{dt}V_k-\sum_{l=1}^f\frac{\partial V_l}{\partial q_k}\dot q_l-\frac{\partial V_0}{\partial q_k}\\ &=\sum_{l=1}^f\Big(\frac{\partial V_k}{\partial q_l}-\frac{\partial V_l}{\partial q_k}\Big)\dot q_l+\Big(\frac{\partial V_k}{\partial t}-\frac{\partial V_0}{\partial q_k}\Big) \end{aligned}
$$

The relation between the two:

$$
Q_{kl}=\frac{\partial V_k}{\partial q_l}-\frac{\partial V_l}{\partial q_k},\qquad Q_{k0}=\frac{\partial V_k}{\partial t}-\frac{\partial V_0}{\partial q_k}
$$

Rewrite $V$ as a 1-form

$$
\begin{aligned} \omega&=\sum_{k=1}^fV_k\,dq_k+V_0\,dt\\ d\omega&=\frac12\sum_{k=1}^f\sum_{l=1}^f\Big(\frac{\partial V_k}{\partial q_l}-\frac{\partial V_l}{\partial q_k}\Big)dq_l\wedge dq_k+\sum_{k=1}^f\Big(\frac{\partial V_k}{\partial t}-\frac{\partial V_0}{\partial q_k}\Big)dt\wedge dq_k\\ &=\frac12\sum_{k=1}^f\sum_{l=1}^fQ_{kl}\,dq_l\wedge dq_k+\sum_{k=1}^fQ_{k0}\,dt\wedge dq_k \end{aligned}
$$

> **[Theorem (Condition for a potential generalized force)]**
>
> $\forall\,k,l$ we have
> 
> $$\begin{aligned} &Q_{kl}=-Q_{lk}\qquad\text{or}\qquad \frac{\partial Q_k}{\partial \dot q_l}=-\frac{\partial Q_l}{\partial \dot q_k}\\ &\frac{\partial Q_{k0}}{\partial q_l}-\frac{\partial Q_{l0}}{\partial q_k}=\frac{\partial Q_{kl}}{\partial t}\qquad\text{or}\qquad \frac{\partial Q_k}{\partial q_l}-\frac{\partial Q_l}{\partial q_k}=\frac{d}{dt}\Big(\frac{\partial Q_k}{\partial \dot q_l}\Big) \end{aligned}$$
>

- The generalized force component $Q_k$ must contain no term in $\dot q_k$, i.e. the velocity-dependent generalized force is perpendicular to the direction of motion;

- If the generalized force has no explicit time dependence, $\frac{\partial Q_{k0}}{\partial q_l}=\frac{\partial Q_{l0}}{\partial q_k}$;

- The expression of the generalized potential is not unique; one expression is:

$$
V(q,\dot q,t)=-\sum_{k=1}^fq_k\int_0^1Q_k(\tau q,\tau\dot q,t)\,d\tau
$$

e.g. A system with 2 degrees of freedom: $Q_x=\dot y$, $Q_y=1-\dot x$. This set of forces satisfies

$$
\begin{pmatrix}Q_x\\ Q_y\end{pmatrix}dt=\begin{pmatrix}0&1&0\\ -1&0&1\end{pmatrix}\begin{pmatrix}dx\\ dy\\ dt\end{pmatrix}
$$

The $2\times2$ part on the left is antisymmetric, and $\frac{\partial Q_{k0}}{\partial q_l}-\frac{\partial Q_{l0}}{\partial q_k}=\frac{\partial Q_{kl}}{\partial t}$ holds. Then

$$
V(x,y;\dot x,\dot y;t)=\frac12(\dot xy-x\dot y)-y\qquad\text{or}\qquad V(x,y;\dot x,\dot y;t)=\dot xy+\dot yt
$$

e.g. Lorentz force:

$$
\vec f=q(\vec E+\vec v\times\vec B)\qquad\text{}Q_{ij}=B_k\varepsilon_{ijk}\text{}
$$

Components

$$
\begin{aligned} f_x&=qE_x+q(B_zv_y-B_yv_z)\\ f_y&=qE_y+q(B_xv_z-B_zv_x)\\ f_z&=qE_z+q(B_yv_x-B_xv_y) \end{aligned} \qquad \begin{pmatrix}f_x\\ f_y\\ f_z\end{pmatrix}dt=q\begin{pmatrix}0&B_z&-B_y&E_x\\ -B_z&0&B_x&E_y\\ B_y&-B_x&0&E_z\end{pmatrix}\begin{pmatrix}dx\\ dy\\ dz\\ dt\end{pmatrix}
$$

(the $3\times3$ part on the left is antisymmetric). Then use $\vec B=\nabla\times\vec A$, $\vec E=-\nabla\phi-\frac{\partial \vec A}{\partial t}$, and

$$
Q_{kl}=\frac{\partial V_k}{\partial q_l}-\frac{\partial V_l}{\partial q_k},\qquad Q_{k0}=\frac{\partial V_k}{\partial t}-\frac{\partial V_0}{\partial q_k} ,
$$

to get

> **[Generalized potential of the Lorentz force]**
> 
> $$V=q\phi-q\vec v\cdot\vec A$$
>

![Figure 48](/posts/analytical-mechanics-note/fig_48.png)

### 2.8　Gauss's Principle of Least Constraint

$$
\begin{aligned} &\text{Newton's equation}\ \Rightarrow\ \text{tells how the motion occurs}\\ &\text{d'Alembert}\ \Rightarrow\ \text{tells which of all possible motions actually occurs}\ \Rightarrow\ \text{variational principle} \end{aligned}
$$

In the state space spanned by the generalized coordinates and generalized velocities, the d'Alembert theorem gives the **change of state from a given state**.

![Figure 10](/posts/analytical-mechanics-note/fig_10.png)

*Labels: 给出这个点 = specify this point, 指出之后怎么变 = indicate how it changes afterwards.*

We introduce another form of the principle: C. F. Gauss's principle of least constraint.

> **[Def (Gauss's constraint)]**
>
> For an $N$-particle system in which the $i$-th particle is subject to the force $\vec F_i$, define
> 
> $$Z=\frac12\sum_i\frac1{m_i}(m_i\ddot{\vec r}_i-\vec F_i)^2$$
>
> as the constraint of the system.
>

> **[Thm (Gauss's least constraint)]**
>
> For a definite motion at a given instant (configuration & velocity data), the **state of motion** actually changes so as to make the constraint $Z$ a minimum.

Vary $Z$

$$
\delta Z=\sum_i(m_i\ddot{\vec r}_i-\vec F_i)\cdot\delta\ddot{\vec r}_i+\frac12\sum_im_i(\delta\ddot{\vec r}_i)^2
$$

The $\delta\ddot{\vec r}_i$ are independent variations, not caused by changes of the position vectors or velocities. Minimum $\Rightarrow m_i\ddot{\vec r}_i-\vec F_i=0$; positive second variation $\Rightarrow$ a minimum. So this is equivalent to Newton's second law.

Once constraints are introduced they are no longer independent ($\vec F_i$ is an applied force).

$N$ particles subject to $n$ constraints $\Phi_j(\vec r,\dot{\vec r},t)=0$ ($j=1,2,\dots,n$):

$$
\text{equation of constraint}\ \xrightarrow{\ d/dt\ }\ \sum_i\Big(\frac{\partial \Phi_j}{\partial \vec r_i}\cdot\dot{\vec r}_i+\frac{\partial \Phi_j}{\partial \dot{\vec r}_i}\cdot\ddot{\vec r}_i\Big)+\frac{\partial \Phi_j}{\partial t}=0
$$

For a definite state in state space, $\vec r$ and $\dot{\vec r}$ of the particles are fixed, so the equation above is a constraint equation on the accelerations. Taking the variation

$$
\sum_i\frac{\partial \Phi_j}{\partial \dot{\vec r}_i}\cdot\delta\ddot{\vec r}_i=0\qquad\text{this is the equation satisfied by the acceleration variations}
$$

Introduce Lagrange multipliers $\lambda_j$; the particle dynamics becomes

$$
m_i\ddot{\vec r}_i=\vec F_i+\underbrace{\sum_{j=1}^n\lambda_j\frac{\partial \Phi_j}{\partial \dot{\vec r}_i}}_{\text{force of constraint}}
$$

If the system is acted on **only through constraints**, the Gauss constraint becomes

$$
Z=\frac12\sum_i\frac1{m_i}\vec I_i^{\,2},\qquad \vec I_i\ \text{is the inertial force}\ \vec I_i=-m_i\ddot{\vec r}_i
$$

Write the position vectors and inertial forces in components, with all $3N$ coordinates denoted $q^\sigma$ ($\sigma=1,2,\dots,3N$), corresponding to $x_1,y_1,z_1,x_2,y_2,z_2,\dots$, $x_N,y_N,z_N$; the inertial forces are likewise written $I_\sigma$ ($\sigma=1,2,\dots,3N$).

Introduce the definition of the differential distance:

$$
ds^2=\underset{\text{metric tensor}}{g_{\sigma\tau}}\,dq^\sigma dq^\tau\qquad\text{Einstein summation convention},\qquad g_{\sigma\tau}=m_\sigma\delta_{\sigma\tau}
$$

Its contravariant tensor $g^{\sigma\tau}$ satisfies $g^{\sigma\kappa}g_{\kappa\tau}=\delta^\sigma_\tau$, then $g^{\sigma\tau}=\dfrac1{m_\sigma}\delta_{\sigma\tau}$.

The kinetic energy of the system

$$
T=\frac12g_{\sigma\tau}\dot q^\sigma\dot q^\tau=\frac12\Big(\frac{ds}{dt}\Big)^2=\frac{v^2}{2},\qquad v=\frac{ds}{dt}=\sqrt{g_{\sigma\tau}\dot q^\sigma\dot q^\tau}
$$

is the speed of motion of the $N$-particle system in configuration space.

The system is subject to no applied forces, the kinetic energy $T$ is conserved, and $v$ does not change with time, hence

$$
\dot q^\sigma=v\frac{dq^\sigma}{ds},\qquad \ddot q^\sigma=v^2\frac{d^2q^\sigma}{ds^2}
$$

The inertial force can be expressed as

$$
I_\sigma=-g_{\sigma\tau}v^2\frac{d^2q^\tau}{ds^2}
$$

The Gauss constraint becomes

$$
Z=\frac12g^{\sigma\tau}I_\sigma I_\tau=\frac12v^4K^2,\qquad K=\sqrt{g_{\sigma\tau}\frac{d^2q^\sigma}{ds^2}\frac{d^2q^\tau}{ds^2}}\quad\text{is the curvature of the curve}
$$

> **[Thm (H. R. Hertz's principle of least curvature)]**
>
> In the absence of applied forces, among all trajectories in the configuration space of a mechanical system, the actual orbit has the **least curvature**.

The curve connecting two points with the least curvature is the curve of shortest distance. The length of the curve

$$
s=\int_{\xi_1}^{\xi_2}\frac{ds}{d\xi}\,d\xi=\int_{\xi_1}^{\xi_2}\sqrt{g_{\sigma\tau}\frac{dq^\sigma}{d\xi}\frac{dq^\tau}{d\xi}}\,d\xi
$$

$\xi$ is the curve parameter; taking the variation gives

$$
\delta s=\int_{\xi_1}^{\xi_2}\frac12\Big(\frac{ds}{d\xi}\Big)^{-1}\Big(\frac{\partial g_{\sigma\tau}}{\partial q^\nu}\frac{dq^\sigma}{d\xi}\frac{dq^\tau}{d\xi}\delta q^\nu+2g_{\sigma\tau}\frac{d\,\delta q^\sigma}{d\xi}\frac{dq^\tau}{d\xi}\Big)d\xi
$$

Choose the parameter $\xi$ suitably (e.g. $s=\xi$), s.t. $\dfrac{ds}{d\xi}$ is constant. The variations at the two endpoints of the curve vanish; integrating the expression above by parts and rearranging the summation indices

$$
\begin{aligned} &\Downarrow\\ &\delta s=-\int_{\xi_1}^{\xi_2}\Big(\frac{ds}{d\xi}\Big)^{-1}\Big(g_{\sigma\tau}\frac{d^2q^\tau}{d\xi^2}+\Gamma_{\sigma\tau\nu}\frac{dq^\tau}{d\xi}\frac{dq^\nu}{d\xi}\Big)\delta q^\sigma\,d\xi\\ &\Gamma_{\sigma\tau\nu}=\frac12\Big(\frac{\partial g_{\sigma\tau}}{\partial q^\nu}+\frac{\partial g_{\sigma\nu}}{\partial q^\tau}-\frac{\partial g_{\tau\nu}}{\partial q^\sigma}\Big) \end{aligned}
$$

$$
\delta s=0\ \Rightarrow\ g_{\sigma\tau}\frac{d^2q^\tau}{d\xi^2}+\Gamma_{\sigma\tau\nu}\frac{dq^\tau}{d\xi}\frac{dq^\nu}{d\xi}=0
$$

Let $\Gamma^\sigma_{\tau\nu}=g^{\sigma\sigma'}\Gamma_{\sigma'\tau\nu}$, together with the property of the metric tensor

> **[Geodesic equation]**
> 
> $$\frac{d^2q^\sigma}{d\xi^2}+\Gamma^\sigma_{\tau\nu}\frac{dq^\tau}{d\xi}\frac{dq^\nu}{d\xi}=0\qquad\text{the shortest path satisfies the equation}$$
>

---

## Part.2　Lagrangian Mechanics and the Calculus of Variations

I put off studying both analytical mechanics and general relativity for too long, so I'm uploading my notes to slack off a bit 🐟

I really want to get back to school soon.
## Chap. 3　Applications of Lagrange's Equations

e.g. Simple pendulum: $T=\frac12ml^2\dot\theta^2$, $V=mgl(1-\cos\theta)$.

Lagrange Equation: $\dfrac{d}{dt}\Big(\frac{\partial L}{\partial \dot\theta}\Big)-\frac{\partial L}{\partial \theta}=0$

$$
\begin{aligned} &\Rightarrow\ \ddot\theta+\omega^2\sin\theta=0,\qquad \omega^2=g/l\\ &\Rightarrow\ \frac12\dot\theta^2-\omega^2\cos\theta=C=-\omega^2\cos\theta_0\\ &\Rightarrow\ \dot\theta^2=4\omega^2\Big(\sin^2\frac{\theta_0}{2}-\sin^2\frac\theta2\Big)\\ &\Rightarrow\ \frac{d\frac\theta2}{\sqrt{\sin^2\frac{\theta_0}{2}-\sin^2\frac\theta2}}=\omega\,dt \end{aligned}
$$

$\Rightarrow$ Let $u=\dfrac{\sin\theta/2}{\sin\theta_0/2}$, $k=\sin\dfrac{\theta_0}{2}$,

$$
\int_0^u\frac{du'}{\sqrt{(1-u'^2)(1-k^2u'^2)}}=\omega t+\delta
$$

The elliptic integral $x=\displaystyle\int_0^u\frac{du'}{\sqrt{(1-u'^2)(1-k^2u'^2)}}$ defines the Jacobi elliptic sine function $u=\mathrm{sn}(k,x)$.

Exact solution of the pendulum: $u(t)=\mathrm{sn}(k,\omega t+\delta)$.

Period:

$$
\begin{aligned} &(1-k^2u^2)^{-\frac12}=1+\sum_{n=1}^\infty\frac{(2n-1)!!}{(2n)!!}(ku)^{2n}\\ &\int_0^1\frac{u^{2n}}{\sqrt{1-u^2}}du=\frac{2n-1}{2n}\int_0^1\frac{u^{2(n-1)}}{\sqrt{1-u^2}}du \end{aligned}
$$

Hence

$$
\int_0^1\frac{u^{2n}}{\sqrt{1-u^2}}du=\frac{(2n-1)!!}{(2n)!!}\frac\pi2
$$

$$
\Rightarrow\ T=T_0\Big(1+\sum_{n=1}^\infty\Big[\frac{(2n-1)!!}{(2n)!!}\Big]^2k^{2n}\Big)\qquad\text{circular pendulum}
$$

e.g. The cycloidal pendulum. The equation of the cycloid is

$$
\begin{cases}x=b(\theta+\sin\theta)\\ y=b(1-\cos\theta)\end{cases}
$$

$$
\begin{aligned} T&=\frac12m(\dot x^2+\dot y^2)=2mb^2\cos^2\frac\theta2\,\dot\theta^2=8m\dot\xi^2,\qquad \text{let}\ \xi=b\sin\frac\theta2\\ V&=mgy=mgb(1-\cos\theta)=\frac{2mg}{b}\xi^2\\ \Rightarrow\ L&=8m\dot\xi^2-\frac{2mg}{b}\xi^2\\ \Rightarrow\ &\text{equations of motion}\quad \ddot\xi+\omega^2\xi=0,\qquad \omega=\sqrt{\frac{g}{4b}} \end{aligned}
$$

e.g. Huygens' pendulum (with cycloidal cheeks as the guide).

### 3.1　Dynamics of Nonholonomic Systems

e.g. **A simple ice sled**

![Figure 11](/posts/analytical-mechanics-note/fig_11.png)

*Labels: 冰刀 = skate blade, 支点 = pivot point, 速度沿此方向 = velocity along this direction.*

A skate blade is fixed under the sled: it dictates the **direction of motion** on the ice. The blade has a pivot point about which the sled can rotate around an **axis perpendicular to the ice**. The center of mass sits exactly on the pivot, and there are three coordinates $(x,y,\theta)$.

Constraint

$$
\frac{dy}{dx}=\tan\theta\qquad\text{or}\qquad \dot x\sin\theta-\dot y\cos\theta=0\qquad\text{nonholonomic}
$$

$$
T=\frac12m(\dot x^2+\dot y^2)+\frac12J\dot\theta^2,\qquad V=C;\qquad \text{we may take}\ L=T=\frac12m(\dot x^2+\dot y^2)+\frac12J\dot\theta^2
$$

Variational form of the constraint: $\sin\theta\,\delta x-\cos\theta\,\delta y=0$.

The effect of the constraint can be turned into a **non-conservative force** acting on the system by introducing a **Lagrange multiplier**, which gives the L.E.

$$
m\ddot x=\lambda\sin\theta,\qquad m\ddot y=-\lambda\cos\theta,\qquad \ddot\theta=0
$$

$\ddot\theta=0$ says the system can only rotate with constant angular velocity, $\dot\theta=\omega=\text{const}$; integrating again, $\theta=\omega t+\theta_0$.

Using the dynamical equations in the $x$ and $y$ directions, eliminate the multiplier $\lambda$:

$$
\begin{aligned} &\ddot x\cos\theta+\ddot y\sin\theta=0\\ &\frac{d}{dt}(\dot x\cos\theta+\dot y\sin\theta)=\ddot x\cos\theta+\ddot y\sin\theta+(-\dot x\sin\theta+\dot y\cos\theta)\dot\theta \end{aligned}
$$

So $\dot x\cos\theta+\dot y\sin\theta=v=\text{constant}$: the speed of the sled along the blade stays fixed:

$$
\dot x=v\cos\theta=v\cos(\omega t+\theta_0),\qquad \dot y=v\sin\theta=v\sin(\omega t+\theta_0)
$$

It performs uniform circular motion with period $T=2\pi/\omega$.

e.g. **A vertical rolling disk**: 4 generalized coordinates, $\underset{\text{projection}}{x,y}$, $\underset{\text{direction}}{\theta}$, $\underset{\text{angle}}{\varphi}$.

Nonholonomic constraints:

$$
dx-r\cos\theta\,d\varphi=0,\qquad dy-r\sin\theta\,d\varphi=0
$$

Combining them gives

$$
\sin\theta\,dx-\cos\theta\,dy=0,\qquad \cos\theta\,dx+\sin\theta\,dy-r\,d\varphi=0
$$

$\Rightarrow$ The virtual displacements satisfy:

$$
\sin\theta\,\delta x-\cos\theta\,\delta y=0,\qquad \cos\theta\,\delta x+\sin\theta\,\delta y-r\,\delta\varphi=0
$$

Relation to the generalized velocities:

$$
\sin\theta\,\dot x-\cos\theta\,\dot y=0,\qquad \cos\theta\,\dot x+\sin\theta\,\dot y-r\dot\varphi=0
$$

Kinetic energy of the system

$$
T=\frac12m(\dot x^2+\dot y^2)+\frac12J_1\dot\theta^2+\frac12J_2\dot\varphi^2,\qquad V\triangleq0,\qquad \text{then}\ L=T
$$

![Figure 12](/posts/analytical-mechanics-note/fig_12.png)

From the two equations restricting the virtual displacements we can introduce Lagrange multipliers $\lambda_1$, $\lambda_2$, which gives the equations of motion of the system

$$
\begin{aligned} \delta W={}&(-m\ddot x+\lambda_1\sin\theta+\lambda_2\cos\theta)\,\delta x+(-m\ddot y-\lambda_1\cos\theta+\lambda_2\sin\theta)\,\delta y\\ &+(-J_1\ddot\theta)\,\delta\theta+(-J_2\ddot\varphi-\lambda_2r)\,\delta\varphi=0 \end{aligned}
$$

(The applied forces vanish, the inertial forces do no work, and Lagrange multipliers are introduced.)

then $\Rightarrow\theta=\Omega t+\theta_0$: uniform rotation.

$$
\left.\begin{aligned}m\ddot x&=\lambda_1\sin\theta+\lambda_2\cos\theta\\ m\ddot y&=-\lambda_1\cos\theta+\lambda_2\sin\theta\end{aligned}\right\} \Rightarrow\begin{cases}\lambda_1=-m\ddot y\cos\theta+m\ddot x\sin\theta\\ \lambda_2=m\ddot x\cos\theta+m\ddot y\sin\theta\end{cases}\qquad J_2\ddot\varphi=-\lambda_2r
$$

$$
\begin{aligned} \lambda_1&=m\frac{d}{dt}(\dot x\sin\theta-\dot y\cos\theta)-m(\dot x\cos\theta+\dot y\sin\theta)\dot\theta=0-mr\dot\varphi\dot\theta\\ \lambda_2&=m\frac{d}{dt}(\dot x\cos\theta+\dot y\sin\theta)+m(\dot x\sin\theta-\dot y\cos\theta)\dot\theta=mr\ddot\varphi \end{aligned}
$$

Substituting

$$
\begin{aligned} &(J_2+mr^2)\ddot\varphi=0\ \Rightarrow\ \ddot\varphi=0,\qquad \varphi=\omega t+\varphi_0\\ &v=\dot x\cos\theta+\dot y\sin\theta=r\omega=\text{Const} \end{aligned}
$$

then

$$
\dot x=v\cos\theta=v\cos(\Omega t+\theta_0),\qquad \dot y=v\sin\theta=v\sin(\Omega t+\theta_0) ,
$$

Uniform circular motion.

e.g. A vertical rolling disk on an inclined plane (disk plane $\perp$ the incline).

Introduce the potential energy $V=-mgx\sin\alpha$:

$$
L=\frac12m(\dot x^2+\dot y^2)+\frac12J_1\dot\theta^2+\frac12J_2\dot\varphi^2+mgx\sin\alpha
$$

Equations of motion after introducing the Lagrange multipliers:

$$
\begin{cases} m\ddot x=\lambda_1\sin\theta+\lambda_2\cos\theta+mg\sin\alpha\\ m\ddot y=-\lambda_1\cos\theta+\lambda_2\sin\theta\\ J_1\ddot\theta=0\\ J_2\ddot\varphi=-\lambda_2r \end{cases} \Rightarrow\ \begin{cases} \lambda_1=-m\ddot y\cos\theta+m\ddot x\sin\theta-mg\sin\alpha\sin\theta\\ \lambda_2=m\ddot x\cos\theta-mg\sin\alpha\cos\theta+m\ddot y\sin\theta \end{cases}
$$

![Figure 49](/posts/analytical-mechanics-note/fig_49.png)

![Figure 13](/posts/analytical-mechanics-note/fig_13.png)

If the initial state is $x=y=0$, $\dot\varphi=0$, $\theta_0=0$ (along the $x$ direction), then

$$
\begin{cases}x=\dfrac{mgr^2}{4\mathcal J_2\Omega^2}\sin\alpha\,(1-\cos2\Omega t)\\[6pt] y=\dfrac{mgr^2}{4\mathcal J_2\Omega^2}\sin\alpha\,(2\Omega t-\sin2\Omega t)\end{cases}
$$

If $\Omega\to0$, then $x=\dfrac{mgr^2}{\mathcal J_2}\sin\alpha\dfrac{t^2}{2}$: uniform acceleration.

### 3.2　L.E. in Quasi-Coordinates

$f$ generalized coordinates $\Rightarrow$ configuration. When writing the kinetic energy, it is usually not given directly by the $\dot q_k$, but through linear combinations of them of the form

$$
\omega_s=\sum_{k=1}^fa_{sk}\dot q_k\qquad(\text{}a_{sk}\text{ given by the generalized coordinates})
$$

The $\omega_s$ are the **quasi-velocities**. Inverting for $\{\dot q_k\}$ in terms of the quasi-velocities:

$$
\dot q_k=\sum_{s=1}^fb_{ks}\omega_s,\qquad (b)=(a)^{-1}
$$

Define similarly

$$
\underset{\text{differentials of quasi-coordinates}}{d\pi_s}=\sum_{k=1}^fa_{sk}\,dq_k\qquad\text{(but generally not integrable)}
$$

$\omega_s=\dot\pi_s$. From the differential forms we obtain the derivative relations

$$
\frac{\partial }{\partial \pi_s}=\sum_{k=1}^fb_{ks}\frac{\partial }{\partial q_k}\qquad\text{and}\qquad \frac{\partial }{\partial q_k}=\sum_{s=1}^fa_{sk}\frac{\partial }{\partial \pi_s}
$$

These are analogous to the Lagrange relation $\frac{\partial \dot q_k}{\partial \omega_s}=\frac{\partial q_k}{\partial \pi_s}$ and are used to simplify formulas.

Lagrange's equations under ideal holonomic constraints:

$$
\frac{d}{dt}\frac{\partial L}{\partial \dot q_k}-\frac{\partial L}{\partial q_k}=Q_k
$$

$$
\overset{\text{quasi-coordinates}}{\Longrightarrow}\quad \sum_{k=1}^f\frac{d}{dt}\frac{\partial L}{\partial \dot q_k}b_{ks}-\sum_{k=1}^f\frac{\partial L}{\partial q_k}b_{ks}=\sum_{k=1}^fQ_kb_{ks}
$$

$$
\{q,\omega_s,t\}\ \longrightarrow\ \{q,\dot q,t\}\ \xrightarrow{\ L\ }\ \text{Lagrangian}\qquad(\text{together denoted }L^*)
$$

The Lagrangian changes:

$$
L^*(q,\omega,t)=L\Big(q_k,\sum_{s=1}^fb_{ks}\omega_s,t\Big)\qquad\text{or}\qquad L(q,\dot q,t)=L^*\Big(q_s,\sum_{k=1}^fa_{sk}\dot q_k,t\Big)
$$

![Figure 50](/posts/analytical-mechanics-note/fig_50.png)

From

$$
\sum_{k=1}^fa_{lk}b_{ks}=\delta_{ls},\qquad \dot a_{lk}=\sum_{r=1}^f\frac{\partial a_{lk}}{\partial q_r}\dot q_r=\sum_{r=1}^f\sum_{m=1}^f\frac{\partial a_{lk}}{\partial q_r}b_{rm}\omega_m\qquad\text{(no }\partial_t\text{)}
$$

we get

$$
\sum_{k=1}^f\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)b_{ks}=\frac{d}{dt}\frac{\partial L^*}{\partial \omega_s}+\sum_k\sum_l\sum_r\sum_m\frac{\partial L^*}{\partial \omega_l}\frac{\partial a_{lk}}{\partial q_r}b_{rm}b_{ks}\omega_m
$$

At the same time ($L\sim(q,\dot q,t)$)

![Figure 51](/posts/analytical-mechanics-note/fig_51.png)

then

$$
\sum_{k=1}^f\frac{\partial L}{\partial q_k}b_{ks}=\sum_{k=1}^f\frac{\partial L^*}{\partial q_k}b_{ks}+\sum_k\sum_l\sum_r\sum_m\frac{\partial L^*}{\partial \omega_l}\frac{\partial a_{lr}}{\partial q_k}b_{rm}b_{ks}\omega_m
$$

then

> **[Lagrange Equation in quasi-coordinates]**
> 
> $$\frac{d}{dt}\Big(\frac{\partial L^*}{\partial \omega_s}\Big)-\frac{\partial L^*}{\partial \pi_s}+\sum_l\sum_m\gamma^l_{ms}\frac{\partial L^*}{\partial \omega_l}\omega_m=P^*_s$$
> 
> $$\gamma^l_{ms}=\sum_k\sum_r\Big(\frac{\partial a_{lk}}{\partial q_r}-\frac{\partial a_{lr}}{\partial q_k}\Big)b_{rm}b_{ks}\quad\text{Boltzmann three-index symbols}$$
> 
> $$P^*_s=\sum_kQ_kb_{ks}\quad\text{generalized force in quasi-coordinates}$$
>

e.g. Solve the **simple ice sled** with quasi-coordinates. The linear nonholonomic constraint is $\dot x\sin\theta-\dot y\cos\theta=0$.

$$
\text{quasi-velocities}\quad \begin{cases} \omega_1=\dot x\sin\theta-\dot y\cos\theta & \text{perpendicular to the blade}\\ \omega_2=\dot x\cos\theta+\dot y\sin\theta & \text{along the blade}\\ (\omega_3=\dot\theta) \end{cases}
$$

$\Rightarrow$ The corresponding **quasi-coordinate differentials**:

$$
\begin{cases}d\pi_1=dx\sin\theta-dy\cos\theta\\ d\pi_2=dx\cos\theta+dy\sin\theta\end{cases}
$$

$\theta$ is the third quasi-coordinate. The constraint equation becomes $\omega_1=0$ or $\delta\pi_1=0$. The inverse transformation is

$$
\begin{pmatrix}\dot x\\ \dot y\\ \dot\theta\end{pmatrix}=\begin{pmatrix}\sin\theta&\cos\theta&0\\ -\cos\theta&\sin\theta&0\\ 0&0&1\end{pmatrix}\begin{pmatrix}\omega_1\\ \omega_2\\ \omega_3\end{pmatrix},\qquad \begin{cases}\dot x=\omega_1\sin\theta+\omega_2\cos\theta\\ \dot y=-\omega_1\cos\theta+\omega_2\sin\theta\\ (\dot\theta=\omega_3)\end{cases}
$$

$$
L=\frac12m(\omega_1^2+\omega_2^2)+\frac12J\dot\theta^2
$$

All Boltzmann three-index symbols $\gamma^l_{ms}$ vanish. The equations of motion:

$$
\frac{d}{dt}\Big(\frac{\partial L^*}{\partial \omega_s}\Big)-\frac{\partial L^*}{\partial \pi_s}+\sum_l\sum_m\gamma^l_{ms}\frac{\partial L^*}{\partial \omega_l}\omega_m=P^*_s,\qquad P^*_s=\sum_kQ_kb_{ks}
$$

$$
\begin{aligned} &\Downarrow\\ &m\dot\omega_1=\lambda,\qquad m\dot\omega_2=m\frac{d}{dt}(\dot x\cos\theta+\dot y\sin\theta)=0,\qquad J\ddot\theta=0\\ &\Big(\lambda=\sum_k\sum_j\lambda_jB_{jk}b_{k1}=\lambda\big(\sin\theta\cdot\sin\theta+(-\cos\theta)(-\cos\theta)\big)\Big) \end{aligned}
$$

**\# Review**　Lagrange's equations of the second kind: $\hat E_k(T)=Q_k$, $\hat E_k=\frac{d}{dt}\frac{\partial }{\partial \dot q_k}-\frac{\partial }{\partial q_k}$. If the system also has ideal nonholonomic linear differential constraints, the method of Lagrange multipliers lets us put the constraint reaction forces into the generalized forces $Q_k$:

$$
\hat E_k(T)=Q_k+\sum_j\lambda_jB_{jk},\qquad \text{linear differential constraint}\ \sum_kB_{jk}\dot q_k=0\quad(j=1,\dots,n\ \text{number of constraints})\ \#
$$

$\Rightarrow\omega_1=0$, and the first equation is trivial. The constraint equation and the equations of motion come out the same as before. Introducing $\omega_2$ guarantees orthogonality and is more convenient.

Quasi-coordinates and quasi-velocities are not related by a time derivative, so

$$
\delta\omega\neq\frac{d}{dt}\delta\pi\qquad\Big(\omega=\frac{d\pi}{dt},\quad \delta\omega=\delta\frac{d\pi}{dt}\Big)
$$

Let us compute the difference:

$$
\begin{aligned} {*}1\quad&\delta\pi_s=\sum_ka_{sk}\,\delta q_k\ \Rightarrow\ \frac{d}{dt}\delta\pi_s=\sum_ka_{sk}\,\delta\dot q_k+\sum_k\sum_l\frac{\partial a_{sk}}{\partial q_l}\dot q_l\,\delta q_k\\ {*}2\quad&\delta\omega_s=\sum_ka_{sk}\,\delta\dot q_k+\sum_k\sum_l\frac{\partial a_{sk}}{\partial q_l}\dot q_k\,\delta q_l \end{aligned}
$$

$$
\begin{aligned} \frac{d}{dt}\delta\pi_s-\delta\omega_s&=\sum_k\sum_l\sum_r\sum_m\Big(\frac{\partial a_{sk}}{\partial q_l}-\frac{\partial a_{sl}}{\partial q_k}\Big)b_{lm}b_{kr}\,\omega_m\,\delta\pi_r\\ &=\sum_r\sum_m\gamma^s_{mr}\,\omega_m\,\delta\pi_r \end{aligned}
$$

Here we used the inverse transformation between quasi-velocities and quasi-coordinates.

### 3.3　L.E. in a Moving Reference Frame

In the original inertial (rest) frame the position vector is $\vec r$; the origin of the moving frame is at $\vec r_0$ in the rest frame; the position vector in the moving frame is $\vec r'$: $\vec r=\vec r_0+\vec r'$.

- Differentiate with respect to $t$ in the rest frame;

- Differentiate with respect to $t$ in the moving frame: $\dfrac{d}{dt}=\dfrac{\tilde d}{dt}+\vec\omega\times$.

$$
\dot{\vec r}=\dot{\vec r}_0+\dot{\vec r}'+\vec\omega\times\vec r'\qquad\text{or}\qquad \vec v=\vec v_0+\vec v'+\vec\omega\times\vec r'
$$

Kinetic energy

$$
\begin{aligned} T&=\frac12m(\vec v_0+\vec v'+\vec\omega\times\vec r')\cdot(\vec v_0+\vec v'+\vec\omega\times\vec r')\\ &=\frac12m\big(v_0^2+v'^2+(\vec\omega\times\vec r')^2+2\vec v_0\cdot\vec v'+2\vec v_0\cdot(\vec\omega\times\vec r')+2\vec v'\cdot(\vec\omega\times\vec r')\big) \end{aligned}
$$

Using $(\vec\omega\times\vec r')^2=\omega^2r'^2-(\vec\omega\cdot\vec r')^2$ and $\vec v_0\cdot(\vec\omega\times\vec r')=-(\vec\omega\times\vec v_0)\cdot\vec r'$, simplify the kinetic energy:

$$
T=\frac12mv_0^2+\frac12mv'^2+\frac12m\big[\omega^2r'^2-(\vec\omega\cdot\vec r')^2\big]+m\vec v_0\cdot\vec v'-m(\vec\omega\times\vec v_0)\cdot\vec r'+m(\vec\omega\times\vec r')\cdot\vec v'
$$

> **[Lagrange's equations of the second kind in a moving frame]**
> 
> $$\frac{\tilde d}{dt}\Big(\frac{\partial T}{\partial \vec v'}\Big)-\frac{\partial T}{\partial \vec r'}=\vec F'$$
>
> This holds in any frame (Lagrange's equations of the second kind), with $T=T\big(\vec r(\vec r'),\vec v(\vec r',\vec v'),t\big)$.
>

$$
\begin{aligned} &\Big[m\dot{\vec v}'+m(\vec\omega\times\vec v')+m\frac{d\vec\omega}{dt}\times\vec r'+m\dot{\vec v}_0\Big] -\Big[m\omega^2\vec r'-m(\vec\omega\cdot\vec r')\vec\omega-m(\vec\omega\times\vec v_0)-m(\vec\omega\times\vec v')\Big]=\vec F'\\ &m\dot{\vec v}'=\vec F'-m(\dot{\vec v}_0+\vec\omega\times\vec v_0)+m\big[\omega^2\vec r'-(\vec\omega\cdot\vec r')\vec\omega\big]-2m(\vec\omega\times\vec v')-m\dot{\vec\omega}\times\vec r'\qquad\text{(change in Newton's 2nd law)} \end{aligned}
$$

The equations of motion become

$$
m\vec a'=\vec F'\underbrace{-m\vec a_0}_{\text{(translational) inertial force}}+\underbrace{m\big[\omega^2\vec r'-(\vec\omega\cdot\vec r')\vec\omega\big]}_{-m\vec\omega\times(\vec\omega\times\vec r')\ \text{centrifugal force}}\underbrace{-2m\vec\omega\times\vec v'}_{\text{Coriolis force}}\underbrace{-m\dot{\vec\omega}\times\vec r'}_{\text{tangential inertial force}}
$$

$\vec a_0=\dot{\vec v}_0+\vec\omega\times\vec v_0$ is the acceleration of the inertial-frame origin; $F_{co}=-2m\vec\omega\times\vec v'$ is the Coriolis force.

![Figure 14](/posts/analytical-mechanics-note/fig_14.png)

According to the forms of the inertial forces, we write out the corresponding parts of $T$, one to one:

$$
\text{(?)}\quad L=\underbrace{\frac12mv'^2}_{\text{particle kinetic energy}}\underbrace{-m\vec a_0\cdot\vec r'}_{\text{translational inertial-force potential}}\underbrace{-\frac12m\big[(\vec\omega\cdot\vec r')^2-\omega^2r'^2\big]}_{\text{centrifugal potential}}+\underbrace{m(\vec\omega\times\vec r')\cdot\vec v'}_{\text{generalized potential for the Coriolis force}}
$$

$$
\begin{aligned} T={}&\frac12mv_0^2+\frac12mv'^2+\frac12m\big[\omega^2r'^2-(\vec\omega\cdot\vec r')^2\big] +m\vec v_0\cdot\vec v'-m(\vec\omega\times\vec v_0)\cdot\vec r'+m(\vec\omega\times\vec r')\cdot\vec v'\\ &m(\vec v_0\cdot\vec v')=m(\vec v_0\cdot\dot{\vec r}')=m\frac{d}{dt}(\vec v_0\cdot\vec r')-m\dot{\vec v}_0\cdot\vec r'\qquad\Big(\frac{d}{dt}(m\vec v_0\cdot\vec r')=m\dot{\vec v}_0\cdot\vec r'+m\vec v_0\cdot\vec v'\Big) \end{aligned}
$$

? Personally,

$$
\begin{aligned} m\vec v_0\cdot\vec v'-m(\vec\omega\times\vec v_0)\cdot\vec r'\ &\Rightarrow\ \text{generalized potential of the translational inertial force}\\ m(\vec\omega\times\vec r')\cdot\vec v'\ &\Rightarrow\ \text{generalized potential of Coriolis \& tangential inertial forces}\\ \frac12m\big[\omega^2r'^2-(\vec\omega\cdot\vec r')^2\big]\ &\Rightarrow\ \text{centrifugal potential energy}\\ \frac12mv'^2\ &\Rightarrow\ \text{kinetic energy}\\ \frac12mv_0^2\ &\Rightarrow\ \text{depends only on }t\text{} \end{aligned}
$$

e.g. The effect of the Coriolis force on free fall.

![Figure 15](/posts/analytical-mechanics-note/fig_15.png)

$$
\dot{\vec v}=\vec g+2\vec v\times\vec\omega\ \Rightarrow\ \begin{cases} \ddot\xi=2\dot\eta\,\omega\sin\varphi\\ \ddot\eta=-2\dot\xi\,\omega\sin\varphi-2\dot\zeta\,\omega\cos\varphi\\ \ddot\zeta=-g+2\dot\eta\,\omega\cos\varphi \end{cases}
$$

$$
\dot\xi(0)=\dot\eta(0)=\dot\zeta(0)=0,\qquad \xi(0)=\eta(0)=0,\qquad \zeta(0)=\zeta_0
$$

From the equations $\Rightarrow$

$$
\dot\xi=2\eta\,\omega\sin\varphi,\qquad \dot\zeta=-gt+2\eta\,\omega\cos\varphi
$$

Substitute into the $\ddot\eta$ equation:

$$
\begin{aligned} \ddot\eta&=-4\omega^2\sin^2\varphi\,\eta+2g\omega\cos\varphi\,t-4\omega^2\cos^2\varphi\,\eta=-4\omega^2\eta+2g\omega\cos\varphi\,t\\ &\ddot\eta+4\omega^2\eta=2g\omega\cos\varphi\,t\\ \eta&=\frac{g\cos\varphi}{2\omega}\Big[t-\frac{\sin(2\omega t)}{2\omega}\Big]\qquad\text{the falling body drifts east along the latitude circle} \end{aligned}
$$

Substituting back gives

$$
\begin{aligned} \xi&=\frac14g\sin2\varphi\Big(t^2-\frac{1-\cos2\omega t}{2\omega^2}\Big)\\ \zeta&=\zeta_0-\frac12gt^2+\frac12g\cos^2\varphi\Big(t^2-\frac{1-\cos2\omega t}{2\omega^2}\Big) \end{aligned}
$$

For ordinary falling bodies $\omega t\ll1$ ($\omega\sim10^{-4}\,\mathrm s^{-1}$, $t\ll10^3\,\mathrm s$), then

$$
\begin{aligned} \xi&=\frac1{12}g\omega^2t^4\sin2\varphi\\ \eta&=\frac13g\omega t^3\cos\varphi\\ \zeta&=\zeta_0-\frac12gt^2\Big[1-\frac13(\omega t)^2\cos^2\varphi\Big] \end{aligned}
$$

Since $\omega t\ll1$ the effect is hard to observe $\to$ it takes a long accumulation time to become visible.

e.g. **Foucault pendulum**. The bob is subject to the constraint $\xi^2+\eta^2+\zeta^2-l^2=0$; differentiating gives the equation obeyed by the virtual displacements

$$
\xi\,\delta\xi+\eta\,\delta\eta+\zeta\,\delta\zeta=0,\qquad \xi\dot\xi+\eta\dot\eta+\zeta\dot\zeta=0\quad\text{linear constraint}
$$

To remove the constraint, introduce a Lagrange multiplier $\lambda$; the equations of motion become

$$
\begin{aligned} \ddot\xi&=2\dot\eta\,\omega\sin\varphi+\lambda\xi\\ \ddot\eta&=-2\dot\xi\,\omega\sin\varphi-2\dot\zeta\,\omega\cos\varphi+\lambda\eta\\ \ddot\zeta&=-g+2\dot\eta\,\omega\cos\varphi+\lambda\zeta \end{aligned}
$$

Here we take the suspension point as the origin, so the equilibrium position is $(0,0,-l)$.

The pendulum makes small oscillations near equilibrium. $\xi$ and $\eta$ are first-order small relative to $l$, so $l^2-\zeta^2$ is second-order small; also $l-\zeta\sim2l$, so $l+\zeta$ is second-order small. Thus $\dot\zeta$ and $\ddot\zeta$ are both second-order small.

The third equation gives $\lambda(-l)+(-g)=0\Rightarrow\lambda=-g/l$.

$$
\ddot\xi-2\Omega\dot\eta+\omega_0^2\xi=0,\qquad \ddot\eta+2\Omega\dot\xi+\omega_0^2\eta=0;\qquad \omega_0^2=g/l,\quad \Omega=\omega\sin\varphi
$$

Combine them into the complex function $z(t)=\xi(t)+i\eta(t)$:

$$
\ddot z+2i\Omega\dot z+\omega_0^2z=0
$$

General solution

$$
z(t)=C_1e^{-i(\Omega+\omega')t}+C_2e^{-i(\Omega-\omega')t},\qquad \omega'=\sqrt{\omega_0^2+\Omega^2}
$$

Let $z(0)=Ae^{i\theta}$, $\dot z(0)=0$, then

$$
\begin{aligned} \xi(t)&=A\Big[\cos(\omega't)\cos(\Omega t-\theta)+\frac{\Omega}{\omega'}\sin(\omega't)\sin(\Omega t-\theta)\Big]\\ \eta(t)&=A\Big[-\cos(\omega't)\sin(\Omega t-\theta)+\frac{\Omega}{\omega'}\sin(\omega't)\cos(\Omega t-\theta)\Big] \end{aligned}
$$

### 3.4　Lagrange Equation with a Dissipation Function

Linear viscous drag $\vec f=-k\dot{\vec r}$. For a mechanical system of $N$ particles, introduce the **Rayleigh dissipation function** $\mathcal F$:

$$
\mathcal F=\frac12\sum_{i=1}^Nk_i\dot{\vec r}_i^{\,2},\qquad \text{clearly}\quad \vec f_i=-\frac{\partial \mathcal F}{\partial \dot{\vec r}_i}
$$

Using the classical Lagrange relations, one can show that the generalized force of the viscous drag is:

$$
\underset{\text{generalized force}}{Q'_k}=\sum_{i=1}^N\vec f_i\cdot\frac{\partial \vec r_i}{\partial q_k}=-\sum_{i=1}^N\frac{\partial \mathcal F}{\partial \dot{\vec r}_i}\cdot\frac{\partial \dot{\vec r}_i}{\partial \dot q_k}=-\frac{\partial \mathcal F}{\partial \dot q_k}
$$

Let us discuss the physical meaning of the dissipation function. If the system is **stable**, i.e. the kinetic energy is a **homogeneous quadratic form in the generalized velocities**, one can show

$$
\begin{aligned} \sum_{k=1}^f\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)\dot q_k-\sum_{k=1}^f\frac{\partial T}{\partial q_k}\dot q_k &=\frac{d}{dt}\Big(\sum_{k=1}^f\frac{\partial T}{\partial \dot q_k}\dot q_k\Big)-\sum_{k=1}^f\Big(\frac{\partial T}{\partial \dot q_k}\ddot q_k+\frac{\partial T}{\partial q_k}\dot q_k\Big)\\ &=\frac{d}{dt}(2T)-\frac{dT}{dt}=\frac{dT}{dt} \end{aligned}
$$

Review of the kinetic energy structure

If the constraints are stationary, ideal and holonomic, and all applied forces other than the viscous force are conservative with a potential not depending on time, then

$$
\sum_k^f\frac{\partial V}{\partial q_k}\dot q_k=\frac{dV}{dt}\qquad\Big(\frac{\partial V}{\partial t}=0\Big)
$$

If the system is stable, the Rayleigh dissipation function is also a homogeneous quadratic form in the generalized velocities, and

$$
\sum_k\frac{\partial \mathcal F}{\partial \dot q_k}\dot q_k=2\mathcal F
$$

If **both conditions hold**, the L.E. of the system is

$$
\begin{aligned} &\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)-\frac{\partial T}{\partial q_k}+\frac{\partial V}{\partial q_k}=-\frac{\partial \mathcal F}{\partial \dot q_k}\\ &\sum_k\dot q_k\Big(\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)-\frac{\partial T}{\partial q_k}+\frac{\partial V}{\partial q_k}\Big)=-\sum_k\frac{\partial \mathcal F}{\partial \dot q_k}\dot q_k\\ &\Downarrow\\ &\frac{dE}{dt}=-2\mathcal F \end{aligned}
$$

So twice the dissipation function is the rate at which the system loses mechanical energy.

e.g. A mechanical system with two degrees of freedom

$$
T=\frac12(\dot q_1^2+\dot q_2^2),\qquad V=\frac12(\omega_{01}^2q_1^2+\omega_{02}^2q_2^2)
$$

Let us find the motion of the system under weak damping. The dissipation function:

$$
\mathcal F=h_{11}\dot q_1^2+2h_{12}\dot q_1\dot q_2+h_{22}\dot q_2^2
$$

$$
\begin{aligned} \Rightarrow\ &\text{L.E.}\quad \frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)-\frac{\partial L}{\partial q_k}=-\frac{\partial \mathcal F}{\partial \dot q_k}\\ \Rightarrow\ &\begin{cases}\ddot q_1+\omega_{01}^2q_1+2h_{11}\dot q_1+2h_{12}\dot q_2=0\\ \ddot q_2+\omega_{02}^2q_2+2h_{22}\dot q_2+2h_{12}\dot q_1=0\end{cases}\\ \Rightarrow\ &\text{particular solution}\quad q_i=A_ie^{i\omega t} \end{aligned}
$$

gives

$$
\begin{cases}(\omega_{01}^2+2i\omega h_{11}-\omega^2)A_1+2i\omega h_{12}A_2=0\\ 2i\omega h_{12}A_1+(\omega_{02}^2+2i\omega h_{22}-\omega^2)A_2=0\end{cases}
$$

For a nonzero solution:

$$
(\omega^2-2i\omega h_{11}-\omega_{01}^2)(\omega^2-2i\omega h_{22}-\omega_{02}^2)+4h_{12}^2\omega^2=0
$$

we get $\omega_1=\omega_{01}+ih_{11}$, $\omega_2=\omega_{02}+ih_{22}$. then

$$
\begin{aligned} q_1(t)&=A(\omega_{01}^2-\omega_{02}^2)e^{-h_{11}t}e^{i\omega_{01}t}+iB\omega_{02}e^{-h_{22}t}e^{i\omega_{02}t}\\ q_2(t)&=B(\omega_{02}^2-\omega_{01}^2)e^{-h_{22}t}e^{i\omega_{02}t}+iA\omega_{01}e^{-h_{11}t}e^{i\omega_{01}t} \end{aligned}
$$

The Rayleigh dissipation function is a homogeneous quadratic form in the generalized velocities. A more general case:

$$
\vec f_i=-k_i\underbrace{\phi_i(v_i)\frac{\vec v_i}{v_i}}_{\text{opposite to $\vec v_i$, depends on $|\vec v_i|$}}
$$

The corresponding generalized force

$$
\begin{aligned} Q'_k&=-\sum_ik_i\phi_i(v_i)\frac{\vec v_i}{v_i}\cdot\frac{\partial \vec r_i}{\partial q_k}=-\sum_ik_i\phi_i(v_i)\frac{\vec v_i}{v_i}\cdot\frac{\partial \dot{\vec r}_i}{\partial \dot q_k}\\ &=-\sum_ik_i\phi_i(v_i)\frac{\partial v_i}{\partial \dot q_k}=-\frac{\partial }{\partial \dot q_k}\sum_ik_i\int_0^{v_i}\phi_i(u)\,du \end{aligned}
$$

![Figure 16](/posts/analytical-mechanics-note/fig_16.png)

Lur'e generalized the dissipation function to the **Lur'e dissipation function**:

$$
\Phi=\sum_ik_i\int_0^{v_i}\phi_i(u)\,du,\qquad Q'_k=-\frac{\partial \Phi}{\partial \dot q_k}
$$

$$
\text{potential energy}\ \xrightarrow{\ \text{partial derivative w.r.t. }q_i\text{}\ }\ \text{conservative force (generalized force)};\qquad \text{dissipation function}\ \xrightarrow{\ \text{partial derivative w.r.t. }\dot q_i\text{}\ }\ \text{viscous force (generalized force)}
$$

Similarly one can show that for a **mechanical system with a stable Lagrangian** (a homogeneous quadratic form in $\dot q$) **not depending on time**:

$$
\frac{dE}{dt}=-\sum_k\dot q_k\frac{\partial \Phi}{\partial \dot q_k}
$$

If $\Phi$ is a homogeneous form of degree $m$ in the generalized velocities, then

$$
\frac{dE}{dt}=-m\Phi;\qquad m=1\ \text{Coulomb friction},\qquad m=2\ \text{linear damping}
$$

### 3.5　L.E. for Impulsive Motion

The action of a huge, short-lived external force: the configuration does not change, while the velocity or momentum changes by a finite amount.

Description within the L.E. framework: during the time $\Delta t$ the system is subject to a huge generalized force $Q_k$. The impulse of the strike is

$$
I_k=\int_t^{t+\Delta t}Q_k\,dt
$$

$$
\begin{aligned} &\text{L.E.}\quad \frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)-\frac{\partial L}{\partial q_k}=Q_k\\ &\int_t^{t+\Delta t}\ \Rightarrow\ \frac{\partial L}{\partial \dot q_k}\Big|_t^{t+\Delta t}-\int_t^{t+\Delta t}\underbrace{\frac{\partial L}{\partial q_k}}_{\text{finite}}dt=\int_t^{t+\Delta t}Q_k\,dt\\ &\Rightarrow\ \Delta p_k=I_k,\qquad p_k=\frac{\partial L}{\partial \dot q_k}\ \text{generalized momentum} \end{aligned}
$$

**Example: a double pendulum struck.** Find the state after the strike.

![Figure 17](/posts/analytical-mechanics-note/fig_17.png)

$$
x_2=l_1\sin\theta_1+l_2\sin\theta_2,\qquad y_2=l_1\cos\theta_1+l_2\cos\theta_2
$$

$$
T=\frac12m_1l_1^2\dot\theta_1^2+\frac12m_2\big[l_1^2\dot\theta_1^2+l_2^2\dot\theta_2^2+2l_1l_2\cos(\theta_1-\theta_2)\dot\theta_1\dot\theta_2\big]
$$

$$
\begin{aligned} p_1&=\frac{\partial T}{\partial \dot\theta_1}=(m_1l_1^2+m_2l_1^2)\dot\theta_1+m_2l_1l_2\cos(\theta_1-\theta_2)\dot\theta_2\\ p_2&=\frac{\partial T}{\partial \dot\theta_2}=m_2l_1l_2\cos(\theta_1-\theta_2)\dot\theta_1+m_2l_2^2\dot\theta_2 \end{aligned}
$$

The point of impact is $x'=l_1\sin\theta_1+l_2x\sin\theta_2$,

$$
\begin{aligned} I_1&=(-I)\frac{\partial x'}{\partial \theta_1}=-Il_1\cos\theta_1\\ I_2&=(-I)\frac{\partial x'}{\partial \theta_2}=-Il_2x\cos\theta_2 \end{aligned}
$$

then $\Delta p_1=-Il_1\cos\theta_1$, $\Delta p_2=-Il_2x\cos\theta_2$. The initial state is $\theta_1=\theta_2=0$, $p_1=p_2=0$:

$$
\begin{cases}(m_1+m_2)l_1^2\dot\theta_1+m_2l_1l_2\dot\theta_2=-Il_1=p_1'\\ m_2l_1l_2\dot\theta_1+m_2l_2^2\dot\theta_2=-Il_2x=p_2'\end{cases}
$$

which gives

$$
\dot\theta_1=-\frac{(1-x)I}{m_1l_1},\qquad \dot\theta_2=\frac{[m_2(1-x)-m_1x]I}{m_1m_2l_2}
$$

### 3.6　The Inverse Problem of Lagrangian Mechanics

Q: If we know the equations of motion beforehand, can we work backwards to determine the Lagrangian?

With $f$ degrees of freedom, the equations of motion are given as

$$
\sum_{k=1}^fA_{sk}(q,\dot q,t)\ddot q_k+B_s(q,\dot q,t)=0,\qquad\text{i.e.}\quad \mathbf A\ddot{\vec q}+\vec B=0
$$

> **[Thm (R. M. Santilli)]**
>
> Conditions for the equations to take the L.E. form $\hat E_k(L)=0$ (L.E. of a conservative system under ideal holonomic constraints; a corresponding Lagrangian can be found):
> 
> $$\begin{aligned} &A_{sk}=A_{ks},\qquad \frac{\partial A_{sm}}{\partial \dot q_k}=\frac{\partial A_{km}}{\partial \dot q_s}\\ &\frac{\partial B_s}{\partial \dot q_k}+\frac{\partial B_k}{\partial \dot q_s}=2\Big[\frac{\partial }{\partial t}+\sum_{m=1}^f\dot q_m\frac{\partial }{\partial q_m}\Big]A_{sk}\\ &\frac{\partial B_s}{\partial q_k}-\frac{\partial B_k}{\partial q_s}=\frac12\Big[\frac{\partial }{\partial t}+\sum_{m=1}^f\dot q_m\frac{\partial }{\partial q_m}\Big]\Big(\frac{\partial B_s}{\partial \dot q_k}-\frac{\partial B_k}{\partial \dot q_s}\Big) \end{aligned}$$
>

But $L$ is not unique, and need not have the meaning of a kinetic potential.

Let us discuss how to construct a Lagrangian. Suppose we have already found a Lagrangian $L$:

$$
\sum_{k=1}^f\frac{\partial^2L}{\partial\dot q_s\partial\dot q_k}\ddot q_k+\sum_{k=1}^f\frac{\partial^2L}{\partial\dot q_s\partial q_k}\dot q_k+\frac{\partial^2L}{\partial\dot q_s\partial t}-\frac{\partial L}{\partial q_s}=0\qquad(s=1,2,\dots,f)
$$

(expanding $\frac{d}{dt}\big(\frac{\partial L}{\partial \dot q_s}\big)$)

The equations of motion are $\mathbf A\ddot{\vec q}+\vec B=0$, i.e. $\sum_kA_{sk}\ddot q_k+B_s=0$. Given $A(q,\dot q,t)$ and $B(q,\dot q,t)$, find, in $L=K+\vec D\cdot\dot{\vec q}+C$, the three pieces $K,D,C$. then

$$
\begin{cases}A_{sk}=\dfrac{\partial^2L}{\partial\dot q_s\partial\dot q_k}\\[2ex] B_s=\displaystyle\sum_k\frac{\partial^2L}{\partial\dot q_s\partial q_k}\dot q_k+\frac{\partial^2L}{\partial\dot q_s\partial t}-\frac{\partial L}{\partial q_s}\end{cases}
$$

Let us try a Lagrangian of this form (mind the independent variables):

$$
L(q,\dot q,t)=K(q,\dot q,t)+\sum_{s=1}^fD_s(q,t)\dot q_s+C(q,t)
$$

Substituting back, we get

![Figure 52](/posts/analytical-mechanics-note/fig_52.png)

$K$ can be found from Eq. (1). To find the $D_s$ term, differentiate Eq. (2) with respect to $\dot q_r$, which gives

$$
\frac{\partial D_s}{\partial q_r}-\frac{\partial D_r}{\partial q_s}=\frac{\partial B_s}{\partial \dot q_r}-\Big[\frac{\partial }{\partial t}+\sum_{i=1}^f\dot q_i\frac{\partial }{\partial q_i}\Big]\frac{\partial^2K}{\partial\dot q_s\partial\dot q_r}+\frac{\partial^2K}{\partial q_s\partial\dot q_r}-\frac{\partial^2K}{\partial\dot q_s\partial q_r}
$$

$B$ is known and $K$ is solved from $A$; the right-hand side is all known, so $D_s$ can be solved. Using the symmetry of the coefficients, the expression simplifies to

$$
\frac{\partial D_s}{\partial q_r}-\frac{\partial D_r}{\partial q_s}=\frac12\Big(\frac{\partial B_s}{\partial \dot q_r}-\frac{\partial B_r}{\partial \dot q_s}\Big)+\Big(\frac{\partial^2K}{\partial q_s\partial\dot q_r}-\frac{\partial^2K}{\partial\dot q_s\partial q_r}\Big)\equiv Z_{sr}
$$

Substitute back into the original equation

$$
\frac{\partial C}{\partial q_s}=\frac{\partial D_s}{\partial t}-B_s-\frac{\partial K}{\partial q_s}+\frac{\partial^2K}{\partial\dot q_s\partial t}+\sum_{r=1}^f\Big[\frac{\partial^2K}{\partial q_s\partial\dot q_r}+\frac12\Big(\frac{\partial B_s}{\partial \dot q_r}-\frac{\partial B_r}{\partial \dot q_s}\Big)\Big]\dot q_r\equiv W_s
$$

The right-hand side is all known, so $C$ can be found. This gives the expressions for $K,D,C$:

$$
K(q,\dot q,t)=\sum_s\sum_r\dot q_s\int_0^1d\tau\Big\{\int_0^1d\tau'\,A_{sr}(q,\tau'\dot q,t)\,\dot q_r\Big\}(q,\tau\dot q,t)
$$

The whole thing is a function of $(q,\dot q,t)$; replace the $\dot q$ part by $\tau\dot q$.

$$
\begin{aligned} D_s(q,t)&=\sum_rq_r\int_0^1\tau\,Z_{sr}(\tau q,t)\,d\tau\\ C(q,t)&=\sum_sq_s\int_0^1W_s(\tau q,t)\,d\tau \end{aligned}
$$

**Example 3.6.1**　The equations of motion of a mechanical system are

$$
\sum_r\underbrace{c_{sr}(t)}_{A_{sr}}\ddot q_r+\underbrace{\sum_r\dot c_{sr}(t)\dot q_r+\sum_ra_{sr}q_r}_{B_s}=0
$$

with $a_{sr}=a_{rs}$ and $c_{rs}=c_{sr}$. Write them in Lagrange form.

It is easy to see that the conditions for the existence of a Lagrangian are satisfied. From $\dfrac{\partial^2K}{\partial\dot q_s\partial\dot q_r}=c_{sr}(t)$ we get

$$
K=\sum_s\sum_r\dot q_s\int_0^1d\tau\Big\{\int_0^1d\tau'\,c_{sr}(t)\,\dot q_r\Big\}(\tau\dot q,t)=\frac12\sum_s\sum_rc_{sr}(t)\dot q_s\dot q_r
$$

From $B_s$ and $K$ it is easy to get $Z_{sr}=0$, so $D_s=0$.

$$
W_s=-B_s+\frac{\partial^2K}{\partial\dot q_s\partial t}=-\sum_r\dot c_{sr}(t)\dot q_r-\sum_ra_{sr}q_r+\sum_r\dot c_{sr}(t)\dot q_r=-\sum_ra_{sr}q_r
$$

Therefore

$$
C=\sum_sq_s\int_0^1W_s(\tau q,t)\,d\tau=-\frac12\sum_{s=1}^f\sum_{r=1}^fa_{sr}(t)\,q_sq_r
$$

From this we obtain

$$
L=K+\vec D\cdot\dot{\vec q}+C=\frac12\sum_s\sum_rc_{sr}(t)\dot q_s\dot q_r-\frac12\sum_s\sum_ra_{sr}\,q_sq_r
$$

e.g. The Lagrange form of $\ddot q+\gamma\dot q+\omega^2q=0$, $\gamma>0$.

The conditions for the existence of a Lagrangian are not satisfied, but we can add a factor:

$$
e^{\gamma t}\ddot q+e^{\gamma t}\gamma\dot q+e^{\gamma t}\omega^2q=0
$$

then $A_{sk}=A_{ks}$, $\frac{\partial A_{sm}}{\partial \dot q_k}=\frac{\partial A_{km}}{\partial \dot q_s}$,

![Figure 53](/posts/analytical-mechanics-note/fig_53.png)

From $\dfrac{\partial^2K}{\partial\dot q^2}=e^{\gamma t}$ we get $K=\frac12e^{\gamma t}\dot q^2$,

$$
\frac{\partial C}{\partial q}-\frac{\partial D}{\partial t}=-B+\frac{\partial^2K}{\partial\dot q\partial t}=-e^{\gamma t}\omega^2q
$$

which gives $D=0$, $C=-\frac12e^{\gamma t}q^2$. Hence

$$
L=\frac12e^{\gamma t}(\dot q^2-\omega^2q^2)
$$

This Lagrangian no longer has the meaning of a kinetic potential.

### 3.7　The Lagrangian of a Relativistic Particle

In special relativity:

$$
m\dot{\vec v}=\vec F\ \Rightarrow\ \frac{d}{dt}\Big(\frac{m_0\vec v}{\sqrt{1-(v/c)^2}}\Big)=\vec F
$$

From this we construct $L$ s.t. $\dfrac{d}{dt}\frac{\partial L}{\partial \vec v}-\frac{\partial L}{\partial \vec r}=\vec F$. For these two equations we may assume $L$ does not depend explicitly on $\vec r$, so

$$
\vec P=\frac{m_0\vec v}{\sqrt{1-v^2/c^2}}=\frac{\partial L}{\partial \vec v}
$$

then

$$
L=\vec v\cdot\int_0^1\frac{m_0\tau\vec v\,d\tau}{\sqrt{1-(\tau v/c)^2}}=-m_0c^2\sqrt{1-(v/c)^2}
$$

This is the Lagrangian of a relativistic particle:

$$
L=-m_0c^2\sqrt{1-\frac{v^2}{c^2}}\ \approx\ \frac12m_0v^2-m_0c^2
$$

At low speed it differs from the kinetic energy $T$ by a constant; at high speed, $T=m_0c^2\Big(\dfrac1{\sqrt{1-v^2/c^2}}-1\Big)$.

For a free particle, the energy is

$$
E=\vec P\cdot\vec v-L=\frac{m_0c^2}{\sqrt{1-v^2/c^2}}
$$

## Chap. 4　Integral Variational Principles: the Principle of Least Action

A **functional** $J[y]$ takes different values as the form of the function $y$ changes. A functional maps the space of curves $\to$ the real numbers.

The domain of a functional is an infinite-dimensional space (the space of curves): function $\to$ number. Within $(t_0,t_1)$ the values $y(t)$ are all independent, one coordinate each.

e.g. The length of a path between two points. Regard the ground as a surface $z=z(x,y)$; from $A$ to $B$ there are different paths $y=y(x)$.

![Figure 18](/posts/analytical-mechanics-note/fig_18.png)

Path length:

$$
J[y]=\int_{x_0}^{x_1}\sqrt{1+\Big(\frac{dy}{dx}\Big)^2+\Big(\frac{\partial z}{\partial x}+\frac{\partial z}{\partial y}\frac{dy}{dx}\Big)^2}\,dx
$$

$$
y\ \text{form}\ \xrightarrow[\text{maps to}]{\ J\ }\ \text{length value}\qquad\text{function }y\Rightarrow\text{ represents a path}
$$

We can ask: extremum? Maximum or minimum?

### 4.1　The Functional Extremum Problem

$$
J[y]=\int_{x_0}^{x_1}\mathcal F(y,y',x)\,dx,\qquad y'=\frac{dy}{dx}
$$

$y$ may also be a vector $(y_1,\dots,y_k)$.

Let us fix the lower limit $x_0$ of the integral and, for the moment, put no condition on the upper limit. The variation:

![Figure 54](/posts/analytical-mechanics-note/fig_54.png)

Differentiation and variation can be interchanged.

If $J$ attains an **extremum** at some particular function $\overset{*}{y}(x)$, then there is a **necessary condition** $\delta J=0$.

At different $x$ the $\delta y$ are independent, and $\delta J=0$ requires the variation to vanish at the integration limits and at every point inside the integral; the latter gives

$$
\frac{d}{dx}\frac{\partial \mathcal F}{\partial y_k'}-\frac{\partial \mathcal F}{\partial y_k}=0\qquad\text{L.\ Euler equation}
$$

**<Method>**　# The variation is the differential of the functional

$$
\Phi(\gamma+h)-\Phi(\gamma)=F+R
$$

![Figure 19](/posts/analytical-mechanics-note/fig_19.png)

- $F$ depends linearly on $h$ (the linear part): in finite dimensions the linear form is $\sum_{i=1}^nA_i h_i$; in infinite dimensions the linear form is

$$
\sum_{t_i}A_{t_i}h_{t_i}\ \xrightarrow{\ t_i\ \text{continuous}\ }\ \int_{t_0}^{t_1}A(h,\gamma)\cdot h(t)\,dt=F(h,\gamma)
$$

($A$ determines the linear properties of $F$)

- $R(h,\gamma)=O(h^2)$, i.e. when $|h|<\varepsilon$ and $\big|\frac{dh}{dt}\big|<\varepsilon$, we have $|R|< C\varepsilon^2$.

In this way the functional $\Phi$ is differentiable, and the linear part $F(h)$ is called the **differential** or **variation** $\delta\Phi$.

A **stationary curve** $\gamma$ is a curve such that, for all $h$, $\delta\Phi=0$ or $F(h,\gamma)=0$ (the variation is 0).

> **[Thm (stationary curve $\Leftrightarrow$ L. Euler equation)]**
>
> $\gamma:x=x(t)$ is a stationary curve of $\Phi(\gamma)=\int_{t_0}^{t_1}L(x,\dot x,t)\,dt$ among the curves through the two points $x(t_0)=x_0$, $x(t_1)=x_1$
> 
> $$\Longleftrightarrow\quad x(t)\ \text{satisfies}\ \frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x}\Big)-\frac{\partial L}{\partial x}=0\qquad\text{(L.\ Euler equation)}$$
>

Define the functional $\Phi(\gamma)=\int_{t_0}^{t_1}L(x(t),\dot x(t),t)\,dt$, which is differentiable. $\gamma=\{(t,x):x=x(t),\ t_0\le t\le t_1\}$ is the curve with equation $x(t)$; $L(a,b,c)$ is a differentiable function of three variables.

$$
\begin{aligned} \Phi(\gamma+h)-\Phi(\gamma)&=\int_{t_0}^{t_1}\big[L(x+h,\dot x+\dot h,t)-L(x,\dot x,t)\big]dt\\ &=\int_{t_0}^{t_1}\Big(\frac{\partial L}{\partial x}h+\frac{\partial L}{\partial \dot x}\dot h\Big)dt+O(h^2)=F(h)+R \end{aligned}
$$

$$
F(h)=\int_{t_0}^{t_1}\Big(\frac{\partial L}{\partial x}h+\frac{\partial L}{\partial \dot x}\dot h\Big)dt\qquad\text{Q: linearly dependent on }h\text{?}
$$

Integrating by parts

$$
F(h)=\int_{t_0}^{t_1}\frac{\partial L}{\partial x}h\,dt-\int_{t_0}^{t_1}h\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x}\Big)dt+h\frac{\partial L}{\partial \dot x}\Big|_{t_0}^{t_1}
$$

This is also linear: it is equivalent to $\int_{t_0}^{t_1}\big[\delta(t-t_1)-\delta(t-t_0)\big]\frac{\partial L}{\partial \dot x}h\,dt$.

The stationary curve through $(t_0,x_0)$ and $(t_1,x_1)$:

$$
F(h)=\int_{t_0}^{t_1}\Big[\frac{\partial L}{\partial x}-\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x}\Big)\Big]h\,dt+0\qquad(h(t_0)=h(t_1)=0)
$$

$h$ is arbitrary, then $\frac{\partial L}{\partial x}-\frac{d}{dt}\big(\frac{\partial L}{\partial \dot x}\big)=0$.

With $L(a,b,c)=\sqrt{1+b^2}$, $\Phi(\gamma)$ is the length of the curve.

e.g. The stationary curve of the length is a straight line.

$$
L=\sqrt{1+\dot x^2},\qquad \frac{\partial L}{\partial x}=0,\qquad \frac{\partial L}{\partial \dot x}=\frac{\dot x}{\sqrt{1+\dot x^2}}
$$

$$
\begin{aligned} \text{L.\ Euler equation}\ &\Rightarrow\ \frac{\partial L}{\partial x}-\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x}\Big)=0\ \Rightarrow\ \frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x}\Big)=0\ \Rightarrow\ \frac{\dot x}{\sqrt{1+\dot x^2}}=\mathrm{Const}\\ \dot x&=c_1,\qquad x=c_1t+c_2\quad\text{straight line} \end{aligned}
$$

This generalizes to parametric curves in $n$-dimensional space ($n$ "coordinates"): $\gamma=\{(x_1,x_2,\dots,x_n,t),\ x_i=x_i(t),\ t\in[t_0,t_1]\}$.

![Figure 20](/posts/analytical-mechanics-note/fig_20.png)

The functional becomes $\Phi(\gamma)=\int_{t_0}^{t_1}L(\vec x,\dot{\vec x},t)\,dt$, and the stationary curve through $(t_0,\vec x_0)$ and $(t_1,\vec x_1)$ satisfies

$$
\frac{d}{dt}\frac{\partial L}{\partial \dot{\vec x}}-\frac{\partial L}{\partial \vec x}=0
$$

$n$ second-order equations:

$$
\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x_1},\frac{\partial L}{\partial \dot x_2},\dots,\frac{\partial L}{\partial \dot x_n}\Big)-\Big(\frac{\partial L}{\partial x_1},\frac{\partial L}{\partial x_2},\dots,\frac{\partial L}{\partial x_n}\Big)=0
$$

(The former contains $\ddot x,\dot x,x,t$; the latter contains $\dot x,x,t$.) With $\vec x(t_0)=\vec x_0$ and $\vec x(t_1)=\vec x_1$, the $2n$ equations determine the solution.

That a curve $\gamma$ is a stationary curve of some functional is **independent of the choice of coordinates**. e.g. the length functional of a curve in Cartesian and in polar coordinates.

**<Analysis>**　The variation:

![Figure 55](/posts/analytical-mechanics-note/fig_55.png)

$y_k(x_0)$ is known, the endpoint $x_0$ is fixed, $\delta y_k|_{x_0}=0$:

$$
\sum_{k=1}^n\frac{\partial \mathcal F}{\partial y_k'}\delta y_k\Big|_{x_1}+\mathcal F\big|_{x_1}\delta x_1=0
$$

An independently varying $\delta x_1$ appears, so additional conditions must be imposed to fix the boundary conditions.

e.g. 1: the endpoint at $x_1$ is fixed.

Sometimes we seek the extremum of a functional subject to restrictions on $y(x)$ (a constrained extremum of a multivariable function $\to$ infinitely many variables): the **Lagrange multiplier method**.

$$
\text{constraint: }\int_{x_0}^{x_1}G(y,x)\,dx=0\qquad(\Psi(\gamma)=0)
$$

$$
\text{variation: }\quad G\big|_{x_1}\delta x_1+\int_{x_0}^{x_1}\sum_{k=1}^n\frac{\partial G}{\partial y_k}\delta y_k\,dx=0\qquad(\times\lambda)
$$

(a constraint on the variation coordinates $\delta y_k$)

$$
\Rightarrow\ \frac{d}{dx}\frac{\partial \mathcal F}{\partial y_k'}-\frac{\partial \mathcal F}{\partial y_k}-\lambda\frac{\partial G}{\partial y_k}=0
$$

(the coefficient in front of $\delta y_k$, without $\delta x_1$): the corresponding L. Euler equation is the one above. The boundary condition given by the upper limit of integration

$$
(\mathcal F+\lambda G)\big|_{x_1}\delta x_1+\sum_{k=1}^n\frac{\partial \mathcal F}{\partial y_k'}\delta y_k\Big|_{x_1}=0
$$

(already using that the endpoint $x_0$ is fixed)

The multiplier $\lambda$ is solved for by substituting $y(x)$. To decide between maximum and minimum one must also examine $\delta^2J$: $\delta^2J>0$ is a minimum; $\delta^2J<0$ is a maximum.

e.g. The shortest curve on a cylinder between $(R,0,0)$ and $(R\cos\theta,R\sin\theta,h)$, where the cylinder is $x^2+y^2=R^2$.

![Figure 21](/posts/analytical-mechanics-note/fig_21.png)

Parametrize the curve as $x=R\cos\varphi$, $y=R\sin\varphi$, $z=z(\varphi)$, $0<\varphi<\theta$. The length functional:

$$
J=\int_0^{\theta}\sqrt{R^2+z'^2}\,d\varphi
$$

Euler equation

$$
\frac{d}{d\varphi}\frac{z'}{\sqrt{R^2+z'^2}}=0\ \Rightarrow\ z'(\varphi)=\mathrm{Const},\qquad z(\varphi)=\frac{h\varphi}{\theta}
$$

e.g. In the plane, a smooth simple closed curve has length $l$; show that the area it encloses is extremal for a circle.

Parametrize the curve as $(x(t),y(t))$, $t\in[0,s]$. The area functional

$$
J=\iint_D dx\,dy=\frac12\oint_C(x\,dy-y\,dx)=\frac12\int_0^s(x\dot y-y\dot x)\,dt
$$

Variation

$$
\begin{aligned} &\frac12\int_0^s\Big(\delta x\,\dot y+x\frac{d}{dt}\delta y-\delta y\,\dot x-y\frac{d}{dt}\delta x\Big)dt\\ ={}&\frac12\int_0^s\dot y\,\delta x\,dt-\frac12\int_0^s\dot x\,\delta y\,dt+\underbrace{\frac12x\,\delta y\Big|_0^s}_{=0}-\frac12\int_0^s\dot x\,\delta y\,dt\underbrace{-\frac12y\,\delta x\Big|_0^s}_{=0}+\frac12\int_0^s\dot y\,\delta x\,dt \end{aligned}
$$

$$
\Downarrow\qquad \delta J=\int_0^s\dot y\,\delta x\,dt-\int_0^s\dot x\,\delta y\,dt
$$

But $\delta x$ and $\delta y$ are not independent; the constraint is that the length is fixed:

$$
\int_0^s\sqrt{\dot x^2+\dot y^2}\,dt=l
$$

![Figure 56](/posts/analytical-mechanics-note/fig_56.png)

Introduce a Lagrange multiplier to remove the dependence between $\delta x$ and $\delta y$:

$$
\begin{cases}\dot y-\lambda\dfrac{d}{dt}\Big(\dfrac{\dot x}{\sqrt{\dot x^2+\dot y^2}}\Big)=0\\[2ex] \dot x+\lambda\dfrac{d}{dt}\Big(\dfrac{\dot y}{\sqrt{\dot x^2+\dot y^2}}\Big)=0\end{cases}
$$

Integrating once $\Rightarrow$

$$
y-y_0=\lambda\frac{\dot x}{\sqrt{\dot x^2+\dot y^2}}\quad(1),\qquad x-x_0=-\lambda\frac{\dot y}{\sqrt{\dot x^2+\dot y^2}}\quad(2)
$$

$(1)^2+(2)^2\Rightarrow(y-y_0)^2+(x-x_0)^2=\lambda^2$. Or, after a coordinate translation,

$$
y=\lambda\frac{\dot x}{\sqrt{\dot x^2+\dot y^2}},\quad x=-\lambda\frac{\dot y}{\sqrt{\dot x^2+\dot y^2}}\ \Rightarrow\ x\,dx+y\,dy=0\ \Rightarrow\ x^2+y^2=R^2\qquad\text{the curve is a circle}
$$

We can also solve it in polar coordinates. In polar coordinates the parametric curve is $\rho=\rho(\theta)$, so

$$
J=\frac12\int_0^{2\pi}\rho^2\,d\theta\ \Rightarrow\ \text{variation}\quad \delta J=\int_0^{2\pi}\rho\,\delta\rho\,d\theta
$$

Constraint: $\displaystyle\int_0^{2\pi}\sqrt{\rho^2+\rho'^2}\,d\theta=l$ $\Downarrow$ variation:

$$
\int_0^{2\pi}\Big[\frac{d}{d\theta}\Big(\frac{\rho'}{\sqrt{\rho^2+\rho'^2}}\Big)-\frac{\rho}{\sqrt{\rho^2+\rho'^2}}\Big]\delta\rho\,d\theta=0
$$

Introduce a Lagrange multiplier $\lambda$ $\Rightarrow$

$$
\begin{aligned} \rho&=\lambda\Big[\frac{d}{d\theta}\Big(\frac{\rho'}{\sqrt{\rho^2+\rho'^2}}\Big)-\frac{\rho}{\sqrt{\rho^2+\rho'^2}}\Big]\\ \rho\rho'&=\lambda\Big[\frac{d}{d\theta}\Big(\frac{\rho'}{\sqrt{\rho^2+\rho'^2}}\Big)\rho'-\frac{\rho\rho'}{\sqrt{\rho^2+\rho'^2}}\Big]\\ \frac{d}{d\theta}\Big(\frac12\rho^2\Big)&=\lambda\Big[\frac{d}{d\theta}\Big(\frac{\rho'}{\sqrt{\rho^2+\rho'^2}}\Big)\rho'-\frac{\rho\rho'}{\sqrt{\rho^2+\rho'^2}}\Big] \end{aligned}
$$

Use $\dfrac{d}{d\theta}\Big(-\dfrac{\rho^2}{\sqrt{\rho^2+\rho'^2}}\Big)=\Big[\dfrac{d}{d\theta}\Big(\dfrac{\rho'}{\sqrt{\rho^2+\rho'^2}}\Big)\rho'-\dfrac{\rho\rho'}{\sqrt{\rho^2+\rho'^2}}\Big]$

$$
\Rightarrow\ \frac{d}{d\theta}\Big[\frac{\lambda\rho^2}{\sqrt{\rho^2+\rho'^2}}+\frac{\rho^2}{2}\Big]=0,\qquad\text{gives}\quad \frac{\lambda\rho^2}{\sqrt{\rho^2+\rho'^2}}+\frac{\rho^2}{2}=C
$$

Translate s.t. the curve passes through the pole, then $C=0$ $\Rightarrow\sqrt{\rho'^2+\rho^2}=-2\lambda$. Let $\rho'(0)=0$ with a maximum there, then

$$
-\frac{d\rho}{\sqrt{4\lambda^2-\rho^2}}=|d\theta|\ \Rightarrow\ \rho(\theta)=(-2\lambda)\cos\theta\qquad\text{the curve is a circle}
$$

![Figure 22](/posts/analytical-mechanics-note/fig_22.png)

*Labels: 极点 = pole.*

e.g. **The brachistochrone**.

![Figure 23](/posts/analytical-mechanics-note/fig_23.png)

Energy: after descending to $y$ the speed satisfies $v^2=2gy$. The falling time is

$$
J=\int_0^a\sqrt{\frac{1+y'^2}{2gy}}\,dx,\qquad \mathcal F=\mathcal F(y(x),y'(x),x)
$$

Let $\mathcal F=\sqrt{\dfrac{1+y'^2}{y}}$ and take the variation of the falling time. The extremum condition is

![Figure 57](/posts/analytical-mechanics-note/fig_57.png)

Simplifying $\Rightarrow\dfrac{d}{dx}\Big(\frac{\partial \mathcal F}{\partial y'}y'-\mathcal F\Big)=0$; substituting $\mathcal F=\sqrt{\frac{1+y'^2}{y}}$:

$$
\begin{aligned} &\frac{d}{dx}\Big(\frac{y'^2}{\sqrt{(1+y'^2)y}}-\sqrt{\frac{1+y'^2}{y}}\Big)=0 \ \Rightarrow\ \frac{y'^2}{\sqrt{(1+y'^2)y}}-\sqrt{\frac{1+y'^2}{y}}=\mathrm{const}\\ \Rightarrow\ &-\frac{1}{\sqrt{(1+y'^2)y}}=\mathrm{const}\ \Rightarrow\ (1+y'^2)y=2c \end{aligned}
$$

$$
\Rightarrow\ \text{let}\ y'=\cot\frac\theta2,\quad\text{then}\quad y=2c\sin^2\frac\theta2=c(1-\cos\theta)
$$

Then from $dx=\tan\frac\theta2\,dy=2c\sin^2\frac\theta2\,d\theta=c(1-\cos\theta)\,d\theta$ and $x(0)=0$, we get

$$
x=c(\theta-\sin\theta)\qquad\text{cycloid}
$$

$$
\begin{aligned} &\text{d'Alembert, Lagrange}&&\Rightarrow\ \text{differential variational principle}\\ &\text{Hamilton}&&\Rightarrow\ \text{integral variational principle} \end{aligned}
$$

### 4.2　Hamilton's Principle

For a system with ideal holonomic constraints, Lagrange's Eq.

$$
\frac{d}{dt}\frac{\partial L}{\partial \dot q_k}-\frac{\partial L}{\partial q_k}=0\qquad k=1,2,\dots,f
$$

The corresponding integral variational principle (Hamilton):

> **[Thm (Hamilton's principle)]**
>
> For an ideal holonomic conservative system, among all **orbits** that satisfy the fixed-endpoint conditions $(t_0,q_k(t_0))$ and $(t_1,q_k(t_1))$ and the constraints, the **actual orbit makes the action extremal**.
> 
> $$\text{action}\quad S[q]=\int_{t_0}^{t_1}L(q(t),\dot q(t),t)\,dt\qquad\text{(a functional of the orbit }q=q(t)\text{)}$$
> 
> $$\text{Hamilton: }\quad\delta S=0$$
>

$$
\delta S\ \Longleftrightarrow\ \text{functional extremum condition}\ \Longleftrightarrow\ \text{L.\ Euler equation}
$$

The premise of Hamilton's principle is an ideal holonomic conservative system. But this need not be regarded as a restriction on the principle; the general view is that if all interactions between all parts are included in the system, the system must be conservative, and the constraints also become part of the interactions $\Rightarrow$ the universality of Hamilton's principle.

If there are non-conservative forces, introduce the virtual work $\delta W$ into the variation:

$$
\int_{t_0}^{t_1}\big[\delta L(q,\dot q,t)+\delta W\big]dt=0
$$

$*$ The action may be a maximum or a minimum.

### 4.3　Cyclic Coordinates & Noether's Theorem

A **cyclic coordinate** ($\leftarrow$ cyclic motion) is a generalized coordinate that does not appear explicitly in $L=L(q,\dot q,t)$.

$$
\frac{\partial L}{\partial q_s}=0\ \Rightarrow\ \frac{d}{dt}\frac{\partial L}{\partial \dot q_s}=0
$$

The generalized momentum corresponding to $q_s$, $p_s=\frac{\partial L}{\partial \dot q_s}=\mathrm{Const}$: the generalized momentum integral.

Physical meaning: symmetry & conservation laws.

$$
\text{independent of }q_s\text{}\ \Rightarrow\ \text{some symmetry};\qquad \text{}p_s\text{ unchanged}\ \Rightarrow\ \text{some conservation law}
$$

Translation symmetry $\Rightarrow$ momentum conservation; rotation symmetry $\Rightarrow$ angular momentum conservation.

If $t$ does not appear explicitly, $L$ has time-translation symmetry, and

$$
\frac{d}{dt}\Big(\sum_{k=1}^f\frac{\partial L}{\partial \dot q_k}\dot q_k\Big)-\frac{dL}{dt}=0
$$

$\Big(\text{LHS}=\sum_k\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)\dot q_k+\sum_k\frac{\partial L}{\partial \dot q_k}\ddot q_k-\frac{dL}{dt}=\sum_k\frac{\partial L}{\partial q_k}\dot q_k+\frac{\partial L}{\partial \dot q_k}\ddot q_k-\frac{dL}{dt}=-\frac{\partial L}{\partial t}=0\Big)$

so $\dfrac{d}{dt}\Big(\sum_{k=1}^fp_k\dot q_k-L\Big)=0$, hence

$$
\sum_{k=1}^fp_k\dot q_k-L=\mathrm{Const}=h
$$

Since $T=T_2+T_1+T_0$ ($T_2$: homogeneous quadratic form in $\dot q$; $T_1$: homogeneous linear form in $\dot q$; $T_0$: independent of $\dot q$), similarly $V=V_1+V_0$ ($V_1$: linear in $\dot q$; $V_0$: independent of $\dot q$), and $L=T-V$. then

$$
\sum_{k=1}^fp_k\dot q_k=\sum_{k=1}^f\frac{\partial L}{\partial \dot q_k}\dot q_k=2T_2+T_1-V_1\qquad\text{(from the degree-}n\text{ homogeneous form)}
$$

> **[Generalized energy integral]**
> 
> $$\sum_{k=1}^fp_k\dot q_k-L=T_2-T_0+V_0=H=\text{const}\qquad\text{(generalized energy)}$$
>

(1) The constraints are stationary (no explicit time dependence in the constraints). Then $\frac{\partial \vec r_i}{\partial t}=0$,

$$
T_0=\sum_{i=1}^N\frac12m_i\Big(\frac{\partial \vec r_i}{\partial t}\Big)^2=0,\qquad T_1=\sum_{\alpha=1}^f\sum_{i=1}^Nm_i\frac{\partial \vec r_i}{\partial t}\cdot\frac{\partial \vec r_i}{\partial q_\alpha}\dot q_\alpha=0
$$

then $T=T_2$, $T_1=T_0=0$.

(2) The potential energy is independent of $\dot q$: $V=V_0$.

$$
H=T+V=\text{const}
$$

> **[Noether Thm]**
>
> A **differentiable symmetry** (invariance under a transformation) of the system necessarily corresponds to an integral of motion or conserved quantity.

A system with $f$ degrees of freedom: $f$ independent generalized coordinates $+$ time $t$ $\Rightarrow$ an $f+1$-dimensional space. Let us perform a **coordinate transformation** on this $f+1$-dimensional space:

$$
\begin{aligned} t^*&=U_0(t,q_1,\dots,q_f,a_1,\dots,a_r)=U_0(t,q,a)\\ q_k^*&=U_k(t,q_1,\dots,q_f,a_1,\dots,a_r)=U_k(t,q,a) \end{aligned}
$$

This transformation depends on $r$ independent parameters. Assume that all $U_k\in C^2$ and the Jacobian $J=\Big|\frac{\partial U}{\partial q}\Big|\neq0$; then an inverse transformation exists:

$$
t=\bar U_0(t^*,q^*,a),\qquad q_k=\bar U_k(t^*,q^*,a)
$$

Assume that at $a_s=0$ ($s=1,2,\dots,r$) the transformation is the **identity**.

Infinitesimal transformation:

$$
\begin{aligned} t^*&=U_0(t,q,0)+\sum_{s=1}^r\xi_0^s\,\Delta a_s\\ q_k^*&=U_k(t,q,0)+\sum_{s=1}^r\xi_k^s\,\Delta a_s \end{aligned} \qquad\text{where}\quad \xi_0^s=\frac{\partial U_0(t,q,a)}{\partial a_s}\Big|_{a=0}
$$

The transformation can also be simplified to $t^*=t+\Delta t$, $q_k^*=q_k+\Delta q_k$.

**4.3　Cyclic Coordinates & Noether's Theorem**

Noether's Thm: a differentiable symmetry (or transformation symmetry) of the system necessarily corresponds to an integral of motion (or conserved quantity).

With $f$ degrees of freedom, adding $t$ extends the space to $f+1$ dimensions. The $f+1$-dimensional coordinate transformation

$$
q_k'=U_k(t,q,a_1,a_2,\dots,a_r),\qquad t'=U_0(t,q,a_1,a_2,\dots,a_r)\qquad\text{(}a_s\text{: continuous transformation parameter)}
$$

If $J=\Big|\dfrac{\partial(U_0,U)}{\partial(t,q)}\Big|\neq0$ and $U\in C^2$, then there is an inverse transformation

$$
t=\bar U_0(t',q',a),\qquad q_k=\bar U_k(t',q',a)
$$

When $a$ is zero, $U$ is the identity: $t=U_0(t,q,0)$, $q_k=U_k(t,q,0)$.

Infinitesimal transformation:

$$
\begin{aligned} t'&=t+\Delta t=U_0(t,q,0)+\sum_{s=1}^r\xi_0^s\,\Delta a_s\\ q_k'&=q_k+\Delta q_k=U_k(t,q,0)+\sum_{s=1}^r\xi_k^s\,\Delta a_s \end{aligned} \qquad \xi_0^s=\frac{\partial U_0(t,q,a)}{\partial a_s}\Big|_{a=0}\ \text{(partial derivative w.r.t. }a_s\text{)}
$$

Define the action over $[t_0,t_1]$

$$
S=\int_{t_0}^{t_1}L(q,\dot q,t)\,dt\qquad\text{(}L\text{: the Lagrangian)}
$$

Each curve $\gamma:q_k=q_k(t)$ corresponds to one action. The principle of least action (find the curve with the least action) agrees with the Lagrange Eq. (the equations of motion).

(Infinitesimally) after the transformation $U$ $\to$ $\gamma$ becomes a neighboring curve $\gamma':q_k'=q_k'(t')$. Keeping the form of the Lagrange function unchanged:

$$
S[\gamma']=\int_{t_0'}^{t_1'}L(q',\dot q',t')\,dt'
$$

The specific changes:

$$
\Delta S=S[\gamma']-S[\gamma]=\int_{t_0'}^{t_1'}L(q',\dot q',t')\,dt'-\int_{t_0}^{t_1}L(q,\dot q,t)\,dt
$$

From $dt'=\Big(1+\dfrac{d\Delta t}{dt}\Big)dt$,

$$
\Delta S=\int_{t_0}^{t_1}\Big[L(q+\Delta q,\dot q+\Delta\dot q,t+\Delta t)\Big(1+\frac{d\Delta t}{dt}\Big)-L(q,\dot q,t)\Big]dt
$$

$\Delta q$ and $\Delta t$ are already obtained:

$$
\Delta q_k=\underbrace{\delta q_k}_{\text{change at fixed time}}+\dot q_k\Delta t,\qquad \Delta\dot q_k=\delta\dot q_k+\underbrace{\ddot q_k\Delta t}_{\text{}\Delta t\text{ variation part}}
$$

$$
\Rightarrow\ \Delta S=\int_{t_0}^{t_1}\Big[L\frac{d(\Delta t)}{dt}+\Big(\frac{\partial L}{\partial t}+\sum_{k=1}^f\frac{\partial L}{\partial q_k}\dot q_k+\sum_{k=1}^f\frac{\partial L}{\partial \dot q_k}\ddot q_k\Big)\Delta t+\sum\frac{\partial L}{\partial q_k}\delta q_k+\sum\frac{\partial L}{\partial \dot q_k}\delta\dot q_k\Big]dt
$$

From $\delta\dot q_k=\dfrac{d}{dt}\delta q_k$ (variation and differentiation can be interchanged) we get

![Figure 58](/posts/analytical-mechanics-note/fig_58.png)

$$
\tilde\xi_k^s=\xi_k^s-\dot q_k\xi_0^s\qquad\text{(coefficient of }\delta q_k\text{)}
$$

The above process did not consider the change of the form of the Lagrangian $L(q,\dot q,t)\to L'(q,\dot q,t)$: in general the form of $L$ changes after a transformation. The determined motion should not change under a coordinate transformation, so should the corresponding action not change either?

$$
\int_{t_0}^{t_1}L(q,\dot q,t)\,dt=\int_{t_0'}^{t_1'}L'(q',\dot q',t')
$$

If the form of the Lagrangian is unchanged $\Rightarrow\int_{t_0}^{t_1}L(q,\dot q,t)\,dt=\int_{t_0'}^{t_1'}L(q',\dot q',t')\,dt$: the action is invariant under the transformation.

**Def (symmetry transformation)**　The Hamilton action is invariant under the infinitesimal transformation, $\Delta S=0$.

Another form: $L'(q,\dot q,t)=L(q,\dot q,t)+\dfrac{d}{dt}\lambda(q,t)$ (quasi-invariant). Under an infinitesimal transformation, $\lambda$ is also first-order small, so $\Delta\lambda$ can stand in for $\lambda$, and $\Delta\lambda(q',t')=\Delta\lambda(q,t)$.

**Def (quasi-symmetry transformation)**

$$
\Delta S=-\int_{t_0}^{t_1}\frac{d}{dt}(\Delta\lambda)\,dt
$$

A symmetry transformation is a special case of a quasi-symmetry transformation. Take $\Delta\lambda=\sum_{s=1}^r\lambda^s\Delta a_s$; from the invariance of the action we get

> **[Thm (Noether's theorem)]**
>
> Let the infinitesimal transformation $t'=t+\sum_{s=1}^r\xi_0^s\Delta a_s$, $q_k'=q_k+\sum_{s=1}^r\xi_k^s\Delta a_s$ be a quasi-symmetry transformation of an ideal holonomic conservative system. Then the system has $r$ linearly independent first integrals (conserved quantities) of the form
> 
> $$\sum_{k=1}^fp_k\xi_k^s-E\xi_0^s+\lambda^s=C^s$$
>
> $C^s$ are constants, $\Delta L=\dfrac{d}{dt}\sum_{s=1}^r\lambda^s\Delta a_s$, $E=\sum_{k=1}^fp_k\dot q_k-L$.
>

Note the definition of $\xi_k^s$: $t'=t+\sum_{s=1}^r\xi_0^s\Delta a_s$, $q_k'=q_k+\sum_{s=1}^r\xi_k^s\Delta a_s$.

This reveals the link between symmetry and conservation laws. e.g. Time-translation symmetry: the Lagrangian does not depend explicitly on time. Then $t'=t+\Delta t$, $q_k'(t')=q_k(t)$. Take $\Delta t$ as the parameter $\Delta a_1$, with $r=1$:

$$
\begin{cases}t'=t+(1)\Delta a_1\\ q'=q\end{cases}\qquad \xi_0^1=1,\quad \xi_k^1=0
$$

There exist $r=1$ conserved quantities:

$$
\begin{aligned} &L\xi_0^1+\sum_{k=1}^f\frac{\partial L}{\partial \dot q_k}\tilde\xi_k^1+\lambda^s=C^s,\qquad \tilde\xi_k^s=\xi_k^s-\dot q_k\xi_0^s\\ \Rightarrow\ &L+\sum_{k=1}^f\frac{\partial L}{\partial \dot q_k}(-\dot q_k)+\lambda^s=C^s \end{aligned}
$$

$L$ is unchanged $\Rightarrow\Delta\lambda=0$, so $\sum_{k=1}^f\dot q_k\frac{\partial L}{\partial \dot q_k}-L$ is the conserved quantity, namely the energy.

*20201012*

**Example: the elliptical pendulum.** Initially at rest, $\theta(t=0)=\theta_0$.

![Figure 24](/posts/analytical-mechanics-note/fig_24.png)

Position of the bob $\begin{cases}x'=x+l\sin\theta\\ y'=l\cos\theta\end{cases}$, velocity $\dot x'=\dot x+l\dot\theta\cos\theta$, $\dot y'=-l\sin\theta\,\dot\theta$.

Lagrangian

$$
L=\frac12(M+m)\dot x^2+ml\dot x\dot\theta\cos\theta+\frac12ml^2\dot\theta^2+mgl\cos\theta
$$

$x$ is a cyclic coordinate: $p_x=\frac{\partial L}{\partial \dot x}=(M+m)\dot x+ml\cos\theta\,\dot\theta=p$ is conserved $\Rightarrow$ we get $\dot x=\dfrac{p-ml\dot\theta\cos\theta}{M+m}$.

The Routh function of the system

![Figure 59](/posts/analytical-mechanics-note/fig_59.png)

gives the Routh function

$$
R=\dot xp_x-L=\frac{p^2-ml\big[(M+m\sin^2\theta)l\dot\theta^2+2p\dot\theta\cos\theta\big]}{2(M+m)}-mgl\cos\theta
$$

Under the small-amplitude condition, keeping terms up to second order:

$$
R\simeq\frac{p^2}{2(M+m)}-\frac{ml}{2(M+m)}\big[Ml\dot\theta^2+2p\dot\theta-(M+m)g\theta^2\big]
$$

Routh equation

$$
\begin{aligned} &\frac{d}{dt}\Big(\frac{\partial R}{\partial \dot\theta}\Big)-\frac{\partial R}{\partial \theta}=0\\ \Rightarrow\ &\frac{d}{dt}\Big(\frac{mMl^2}{M+m}\dot\theta+\frac{mpl}{M+m}\Big)+mgl\theta=0\\ \Rightarrow\ &\frac{mM}{M+m}l^2\ddot\theta+mgl\theta=0\ \Rightarrow\ \omega=\sqrt{\frac{(M+m)g}{Ml}} \end{aligned}
$$

and further we can get

$$
\theta=\theta_0\cos\omega t,\qquad x=-\frac{ml\theta_0\cos\omega t}{M+m}
$$

**Example 4.4.2**　The Lagrangian of a holonomic mechanical system with two degrees of freedom

$$
L=\frac12\frac{\dot q_1^2}{a+bq_2^2}+\frac12\dot q_2^2-\frac12cq_2^2
$$

$L$ does not depend on $q_1$, so $q_1$ is a cyclic coordinate:

$$
\frac{\partial L}{\partial \dot q_1}=\frac{\dot q_1}{a+bq_2^2}=\mathrm{Const}=p_1
$$

Use $p_1$ to solve for $\dot q_1$ of the cyclic coordinate: $\dot q_1=p_1(a+bq_2^2)$.

$$
\begin{aligned} R=\dot q_1p_1-L&=p_1^2(a+bq_2^2)+\frac12cq_2^2-\frac12p_1^2(a+bq_2^2)-\frac12\dot q_2^2\\ &=\frac12p_1^2(a+bq_2^2)+\frac12cq_2^2-\frac12\dot q_2^2 \end{aligned}
$$

Routh equation

$$
\begin{aligned} &\frac{d}{dt}\Big(\frac{\partial R}{\partial \dot q_2}\Big)-\frac{\partial R}{\partial q_2}=0\\ \Rightarrow\ &-\ddot q_2-(p_1^2b+c)q_2=0\\ \Rightarrow\ &\ddot q_2+(p_1^2b+c)q_2=0,\qquad q_2=A_2\cos\big(\sqrt{p_1^2b+c}\,t+\varphi\big) \end{aligned}
$$

$\dot q_1=(a+bq_2^2)p_1\Rightarrow q_1$.

### 4.5　The Principle of Least Action

> **[Thm]**
>
> Among all possible motions, the actual motion makes the action extremal.

Different specifications: (i) different definitions of the action, e.g. Hamilton's $S\equiv\int L\,dt$; (ii) the range of "all possible motions", e.g. Hamilton: the paths with $t_0$ at $q(t_0)$ and $t_1$ at $q(t_1)$, i.e. all $q(t)$.

Leibniz's action is $S_{\text{Leibniz}}\equiv\int_{t_0}^{t_1}2T\,dt$. For a stable conservative system under ideal holonomic constraints, $2T=L+E$. Compared with Hamilton's it has an extra $E$ $\to$ compare different orbits with the same $E$: with the same $E$, the orbit passes through $q_1$, $q_2$ at times $t_1$, $t_2$ that need not be the same. In the variation the endpoints are fixed, but the time of passing through the endpoints is not fixed.

**1. Maupertuis**　If the potential is a linear form in the generalized velocities, $V=V_0+V_1$, then

$$
S_{\text{Mau}}=\int_{t_0}^{t_1}\sum_{k=1}^f\dot q_kp_k\,dt=\sum_{k=1}^f\int_{q(t_0)}^{q(t_1)}p_k\,dq_k
$$

It is easy to get $\sum_{k=1}^f\dot q_kp_k=2T_2+T_1-V_1$; if the system is stable, $T=T_2$: $\Rightarrow\sum_{k=1}^f\dot q_kp_k=2T-V_1$. This gives the Maupertuis principle:

> **[Thm (Maupertuis)]**
>
> For a conservative system with ideal holonomic stationary constraints, among **all possible orbits of the same energy** between two given points in the configuration space compatible with the constraints,
> 
> $$S=\int\sum p_k\dot q_k\,dt=\sum\int p_k\,dq_k\quad\text{is extremal}.$$
>

*Proof.* Vary $S=\sum\int p_k\,dq_k$ under the constraint $E-h=0$ $\Rightarrow$ introduce a Lagrange multiplier and the auxiliary function

$$
F=\sum_{k=1}^f\dot q_kp_k-\lambda(E-h)=2T-\underbrace{V_1}_{\text{may include a generalized potential}}-\lambda(T+V_0-h)
$$

Then $\delta S=0\Rightarrow\delta\int_{t_0}^{t_1}F\,dt=0$. And we can fix the starting time: $\Delta t_0=dt_0+\delta t_0=0$. The final time $t_1$ is not fixed, but the final coordinates are fixed:

$$
\Delta q_k\big|_{t=t_1}=\delta q_k\big|_{t=t_1}+\dot q_k\Delta t_1=0,\qquad\text{i.e.}\quad \delta q_k\big|_{t=t_1}=-\dot q_k\Delta t_1
$$

Further

![Figure 60](/posts/analytical-mechanics-note/fig_60.png)

The variations are independent, so

$$
\Big(F-\frac{\partial F}{\partial \dot q_k}\dot q_k\Big)\Big|_{t=t_1}=0\ \ \text{(boundary condition)},\qquad \frac{d}{dt}\Big(\frac{\partial F}{\partial \dot q_k}\Big)-\frac{\partial F}{\partial q_k}=0
$$

Note that

$$
\Rightarrow\ \sum_{k=1}^f\dot q_k\frac{d}{dt}\Big(\frac{\partial F}{\partial \dot q_k}\Big)-\frac{\partial F}{\partial q_k}\dot q_k=\frac{d}{dt}\Big(\sum_{k=1}^f\dot q_k\frac{\partial F}{\partial \dot q_k}-F\Big)=0
$$

From the boundary condition $\big(F-\frac{\partial F}{\partial \dot q_k}\dot q_k\big)\big|_{t=t_1}=0$, we get $F-\frac{\partial F}{\partial \dot q_k}\dot q_k\equiv0$.

Substituting the form of $F$ into the equation, $F=2T-V_1-\lambda(T+V_0-h)$, gives

$$
\begin{aligned} &2T-V_1-\lambda(T+V_0-h)-(4T-V_1-\lambda2T)\equiv0\\ &-2T-\lambda(-T+V_0-h)\equiv0,\qquad\text{i.e.}\quad 2T+\lambda(-T+V_0-h)\equiv0 \end{aligned}
$$

Using the constraint equation to eliminate $h\Rightarrow(1-\lambda)T=0$, so $\lambda=1$. $E-h=0$, i.e. $T+V_0-h=0$. We get $F=L+h$. $\square$

It differs from the Lagrange function only by a constant, and since the above shows that $\delta S_{\text{Mau}}=0$ implies $\frac{d}{dt}\frac{\partial F}{\partial \dot q_k}-\frac{\partial F}{\partial q_k}=0$, it is equivalent to Hamilton's principle.

**Summary**　Maupertuis: at fixed $E\,(=T+V_0)$,

$$
S=\int\sum p_k\dot q_k\,dt=\sum\Big(\int p_k\,dq_k\Big)\ \text{is extremal}.
$$

### 4.6　The Jacobi Form of the Action: the Shortest-Path Principle

ICCC: the ideal, holonomic, stationary, conservative system. The kinetic energy

$$
T=T_2=\frac12\sum_{k,l=1}^fm_{kl}\dot q_k\dot q_l\qquad(m_{kl}\ \text{are functions of the generalized coordinates})
$$

We have $2T=\sum_{k,l=1}^fm_{kl}\dot q_k\dot q_l$; on the other hand $2T=2(E-V_0)$. With $V_1=\sum_{k=1}^fG_k\dot q_k$, the Maupertuis action is

$$
S_{\text{Mau}}=\int\sum p_k\dot q_k\,dt=\int(2T-V_1)\,dt
$$

$$
2T\,dt=\sqrt{2(E-V_0)\sum_{k,l=1}^fm_{kl}\,dq_k\,dq_l}
$$

then

$$
S=\int_{q(t_0)}^{q(t_1)}\Big[\sqrt{2(E-V_0)\sum_{k,l=1}^fm_{kl}\,dq_k\,dq_l}-\sum_{k=1}^fG_k\,dq_k\Big]
$$

If the potential energy is independent of the generalized velocities, the Jacobi form of the action:

> **[Jacobi form of the action]**
> 
> $$S=\int_{q(t_0)}^{q(t_1)}\sqrt{2(E-V_0)\sum_{k,l=1}^fm_{kl}\,dq_k\,dq_l}$$
>
> It is independent of $t$ and depends only on the spatial coordinates: a **purely geometric quantity**.
>

$m_{kl}$: the metric (?). The action can be interpreted as the path length between the initial and final points in an $f$-dimensional curved space: the **shortest-path principle**.

e.g. $\begin{cases}\ddot x+x^3=0\\ x(0)=0,\quad x(1)=2\end{cases}$ has no analytic solution.

The Hamilton action is $S=\int\big(\frac12\dot x^2-\frac14x^4\big)dt$.

$$
x(t)=\sum_{k=1}^na_kt^k\qquad\text{(take a polynomial solution, }a_k\text{ are parameters)}
$$

Substituting $x(1)=2$ gives $\sum_{k=1}^na_k=2$, and the number of independent parameters is $n-1$: $a_n=2-a_1-\dots-a_{n-1}$. Substitute into the action and set the partial derivatives with respect to $a_1,\dots,a_{n-1}$ to zero (the variational method of quantum mechanics).

### 4.7　Applications of the Principle of Least Action in Other Areas of Physics

- e.g. Circuits: the **principle of minimum dissipation**: the actual current distribution makes the dissipated power of the circuit a minimum.

- e.g. Electrostatics: the actual charge distribution on conductors makes the electrostatic energy of the system a minimum.

- e.g. H. L. Helmholtz, thermal systems:

$$
\int_{t_0}^{t_1}\big[\delta(-F+E_k)+\delta A\big]=0
$$

$F$ is the free energy of the system, $F=E-TS$; $E_k$ is the kinetic energy of the system; $A$ is the work done on the system by the surroundings. The independent coordinates: position, volume and temperature of the system.

### 4.8　The Rayleigh–Ritz Method

Use the principle of least action to get approximate solutions.

### 4.9　Classical Mechanics & Geometrical Optics

For a particle moving in three-dimensional space and subject only to a conservative force $V(\vec r)$, in Cartesian coordinates $ds=\sqrt{dx^2+dy^2+dz^2}$. The Jacobi form of the action

$$
S_{\text{Jacobi}}=\int_{r_0}^{r_1}\sqrt{2m(E-V)}\,ds
$$

**Thm (Fermat's principle)**　$S=\int_{r_0}^{r_1}n\,ds$. (The two are analogous.)

### 4.10　From Fermat's Principle to Wave Optics: Path-Integral Quantization

Single-slit diffraction:

![Figure 25](/posts/analytical-mechanics-note/fig_25.png)

The amplitude at $P$ is the superposition of the complex amplitudes of light along all paths from $S$:

$$
A\propto\sum_pe^{i\frac{2\pi}{\lambda}S_p}
$$

$\lambda$: wavelength; $S_p$: the optical path length of path $p$; $\sum_p$: integration over all possible paths.

Now let the slit become infinitely wide, regarding it as containing infinitely many slits in between:

![Figure 26](/posts/analytical-mechanics-note/fig_26.png)

The path varies continuously:

$$
A\propto\int e^{i\frac{2\pi}{\lambda}S}\,\mathcal D[\vec r]
$$

($S$: the optical path length, the action in wave optics; $\int\mathcal D[\vec r]$: an infinite-dimensional integral)

When the size of the optical system is $\gg$ the wavelength $\lambda$, $e^{i\frac{2\pi}{\lambda}S(\vec r)}$ oscillates rapidly on the scale of the optical system, and unless the action is extremal the contributions do not cancel one another.

---

## Part.3　Central Force Fields and Small Oscillations

Too lazy, too much slacking off.

This semester I picked solid state, GR, quantum and electrodynamics, plus a monstrously hard English class. Three weeks into the term and I still haven't got back to a normal study rhythm😅

Good enough, I guess.

At the extremum, wave optics $\to$ geometrical optics; the path integral $\to$ Fermat's principle.

Rewrite the action as $\theta=\int_{r_0}^{r_1}\vec k\cdot d\vec r$. For a microscopic system $\vec p=\hbar\vec k$, so wave mechanics gives

$$
S=\frac1\hbar\int_{r_0}^{r_1}\vec p\cdot d\vec r\qquad\Big(\int\sum p_k\,dq_k\Big)
$$

Just use the Maupertuis action $S=\int_{r_0}^{r_1}\vec p\cdot d\vec r$. The path integral:

$$
A\propto\int e^{\frac i\hbar\int_{r_0}^{r_1}\vec p\cdot d\vec r}\,\mathcal D[\vec r]
$$

However, in the Maupertuis form the initial and final times are not fixed while the energy is fixed, which is inconvenient for calculation; the path integral is usually computed with the Hamilton form of the action:

$$
K(\vec r_1,t_1;\vec r_0,t_0)\propto\int e^{\frac i\hbar\int_{t_0}^{t_1}L(\vec r,\dot{\vec r},t)\,dt}\,\mathcal D[\vec r]\qquad\text{requiring}\ \vec r(t_1)=\vec r_1,\ \vec r(t_0)=\vec r_0
$$

(the probability amplitude to go from $t_0$, $\vec r_0$ to $t_1$, $\vec r_1$)

**Path-integral quantization**: this is equivalent to the Schrödinger equation.

**Example 4.10.1**　The propagator of a one-dimensional free particle. Divide the time interval $t_1-t_0$ into $N$ equal parts, $\varepsilon=(t_1-t_0)/N$. Rewrite $t_0\overset{\text{def}}{=}t_0$, $t_N\overset{\text{def}}{=}t_1$, with the position at each $\{t_i\}_{i=1}^N$ being $x_i$. In the $i$-th interval: position $\dfrac{x_{i-1}+x_i}{2}$, velocity $\dfrac{x_i-x_{i-1}}{\varepsilon}$, duration $\varepsilon$. Therefore ($x_0$ and $x_N$ are fixed)

$$
K(\vec r_N,t_N;\vec r_0,t_0)=\underbrace{C_N}_{\text{some constant}}\prod_{i=1}^{N-1}\int_{-\infty}^{+\infty}dx_i\times\exp\Big[\frac{im}{2\hbar\varepsilon}\sum_{i=1}^N(x_i-x_{i-1})^2\Big]
$$

(For a free particle $L=\frac12mv^2$, $S\simeq L\cdot\varepsilon$.) Written out explicitly:

$$
\int_{-\infty}^{+\infty}\!\!\cdots\int_{-\infty}^{+\infty}dx_1\,dx_2\cdots dx_{N-1}\,\exp\frac{im}{2\hbar\varepsilon}\big[(x_1-x_0)^2+(x_2-x_1)^2+\dots+(x_N-x_{N-1})^2\big]
$$

Using

$$
\int_{-\infty}^{+\infty}dx\,\exp\big(\alpha(x-x_1)^2+\beta(x_2-x)^2\big)=\sqrt{\frac{-\pi}{\alpha+\beta}}\exp\Big(\frac{\alpha\beta}{\alpha+\beta}(x_2-x_1)^2\Big)
$$

In $\exp\frac{im}{2\hbar\varepsilon}\big[(x_1-x_0)^2+(x_2-x_1)^2+\dots\big]$ the first two terms $\to(x_0-x_2)^2$, ... and so on, contracting repeatedly. Let $C_N=\Big(\dfrac{2\pi i\hbar\varepsilon}{m}\Big)^{-N/2}$, then

$$
K(\vec r_1,t_1;\vec r_0,t_0)=\Big[\frac{m}{2\pi i\hbar(t_1-t_0)}\Big]^{1/2}\exp\Big(\frac{im}{2\hbar}\frac{(x_1-x_0)^2}{t_1-t_0}\Big)
$$

Compared with directly taking the classical orbit ...

**Example 4.10.2**　The path-integral formulation $\Rightarrow$ the equation of motion of a microscopic particle.

$$
\psi(\vec r,t)=\int K(\vec r,t;\vec r',t')\,\psi(\vec r',t')\,d^3r'
$$

Let $t=t'+\varepsilon$, $t'=0$, then $\psi(\vec r,\varepsilon)=\int K(\vec r,\varepsilon;\vec r',0)\,\psi(\vec r',0)\,d^3r'$. From

$$
K(\vec r,\varepsilon;\vec r',0)=\Big(\frac{m}{2\pi i\hbar\varepsilon}\Big)^{3/2}\exp\Big(\frac i\hbar\Big\{\frac1{2\varepsilon}m(\vec r-\vec r')^2-\varepsilon V(\vec r')\Big\}\Big)
$$

then

$$
\psi(\vec r,\varepsilon)=\Big(\frac{m}{2\pi i\hbar\varepsilon}\Big)^{3/2}\int\exp\Big(\frac i\hbar\Big\{\frac1{2\varepsilon}m(\vec r-\vec r')^2-\varepsilon V(\vec r')\Big\}\Big)\psi(\vec r',0)\,d^3r'
$$

$\exp\big(\frac{im}{2\hbar\varepsilon}|\vec r-\vec r'|^2\big)$ oscillates violently as $\varepsilon\to0$, so only $\vec r'$ very close to $\vec r$ contributes to the integral. Take $\vec r'=\vec r+\vec\eta$:

$$
\psi(\vec r,\varepsilon)=\int\exp\Big(\frac{im}{2\hbar\varepsilon}\eta^2-\frac{i\varepsilon V(\vec r+\vec\eta)}{\hbar}\Big)\psi(\vec r+\vec\eta,0)\,d^3\eta
$$

Near $\vec r$, expand in $\vec\eta$:

$$
\exp\Big[-\frac{i\varepsilon V(\vec r+\vec\eta)}{\hbar}\Big]\psi(\vec r+\vec\eta,0)=\Big[1-\frac{i\varepsilon V(\vec r)}{\hbar}+\vec\eta\cdot\nabla+\frac12(\vec\eta\cdot\nabla)^2\Big]\psi(\vec r,0)
$$

$$
\psi(\vec r,\varepsilon)=\Big(\frac{m}{2\pi i\hbar\varepsilon}\Big)^{3/2}\int d^3\eta\,\exp\Big(\underbrace{\frac{im}{2\hbar\varepsilon}}_{-\alpha}\eta^2\Big)\times\Big[1-\frac{i\varepsilon V(\vec r)}{\hbar}+\vec\eta\cdot\nabla+\frac12(\vec\eta\cdot\nabla)^2\Big]\psi(\vec r,0)
$$

The formula

$$
\int_{-\infty}^{+\infty}e^{-\alpha\eta^2}d\eta=\sqrt{\frac\pi\alpha},\qquad \int_{-\infty}^{+\infty}\eta^2e^{-\alpha\eta^2}d\eta=-\frac{\partial }{\partial \alpha}\int_{-\infty}^{+\infty}e^{-\alpha\eta^2}d\eta=\frac12\sqrt{\frac{\pi}{\alpha^3}}
$$

gives

$$
\psi(\vec r,\varepsilon)-\psi(\vec r,0)=-\frac i\hbar\varepsilon\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big]\psi(\vec r,0)
$$

Letting $\varepsilon\to0$ gives

$$
\frac{\partial \psi}{\partial t}=-\frac i\hbar\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big]\psi,\qquad i\hbar\frac{\partial \psi}{\partial t}=\Big(-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big)\psi
$$

which is the Schrödinger equation.
## Chap. 5　Central Force Fields

### 5.1　General Properties of Central Forces

$$
\vec F(\vec r)=-f(r)\frac{\vec r}{r}
$$

Two-body problem with the interaction given only by a central force, then

$$
L=\frac12m_1\dot{\vec r}_1^{\,2}+\frac12m_2\dot{\vec r}_2^{\,2}-V(|\vec r_2-\vec r_1|)
$$

Introduce $\vec R=\dfrac{m_1\vec r_1+m_2\vec r_2}{m_1+m_2}$, $\vec r=\vec r_2-\vec r_1$, and we get

$$
L=\frac12M\dot R^2+\frac12\mu\dot r^2-V(r),\qquad \mu=\frac{m_1m_2}{m_1+m_2}
$$

To prove conservation of angular momentum in a central force field: the system is symmetric with respect to $\varphi$.

Noether: introduce the infinitesimal transformation

$$
\begin{cases}x'=x-y\,\delta\varphi\\ y'=y+x\,\delta\varphi\\ z'=z\\ t'=t\end{cases}\qquad\text{ or }\qquad \begin{cases}x=x'+y'\delta\varphi\\ y=y'-x'\delta\varphi\\ z=z'\\ t=t'\end{cases}
$$

The parameter is $\delta\varphi$. We get $-p_xy+p_yx=\mathrm{Const}$, i.e. **the angular momentum $l_z$ is conserved**.

The system also has spherical symmetry and $z$ can be chosen arbitrarily, so $\vec l$ is conserved. In spherical coordinates

$$
L=\frac12m\big(\dot r^2+r^2\dot\theta^2+r^2\dot\varphi^2\sin^2\theta\big)-V(r)
$$

$\varphi$ is a cyclic coordinate, which also gives conservation of $l_z$.

$\vec l$ conserved $\Rightarrow m$ moves in a plane $\Rightarrow$ polar coordinates. Lagrangian: $L=\frac12m(\dot r^2+r^2\dot\varphi^2)-V(r)$. $\varphi$ is a cyclic coordinate:

$$
\frac{\partial L}{\partial \dot\varphi}=mr^2\dot\varphi=l\ \text{conserved},\qquad\text{solving back}\quad \dot\varphi=\frac{l}{mr^2}
$$

Routh function

$$
\begin{aligned} R&=\sum_{k\,\text{cyclic coordinates}}\dot q_kp_k-L=\dot\varphi\cdot l-L=\frac{l^2}{mr^2}-\Big(\frac12m\dot r^2+\frac m2r^2\Big(\frac{l}{mr^2}\Big)^2-V(r)\Big)\\ &=-\frac12m\dot r^2+\underbrace{\frac{l^2}{2mr^2}+V(r)}_{V_{\text{eff}}(r)}\qquad\text{reduces to one-dimensional motion} \end{aligned}
$$

Routh Eq.

$$
m\ddot r=-\frac{dV_{\text{eff}}(r)}{dr}=F(r)+\frac{l^2}{mr^3}
$$

Introduce $u=\dfrac1r$, $du=-\dfrac{dr}{r^2}$,

$$
\dot r=-r^2\frac{du}{d\theta}\dot\theta=-\frac lm\frac{du}{d\theta},\qquad \ddot r=-\frac lm\frac{d^2u}{d\theta^2}\dot\theta=-\frac{l^2}{m^2r^2}\frac{d^2u}{d\theta^2}
$$

we get

$$
-\frac{l^2}{mr^2}u''=F\Big(\frac1u\Big)+\frac{l^2}{mr^3}
$$

> **[Binet Eq.]**
> 
> $$\frac{l^2u^2}{m}\Big(\frac{d^2u}{d\varphi^2}+u\Big)=-F\Big(\frac1u\Big)$$
>

B. P. M. Binet Eq.

### 5.2　The Kepler Problem

Under an inverse-square force $F(r)=-\dfrac{k}{r^2}$. Binet Eq.

$$
\frac{l^2}{m}u^2\Big(\frac{d^2u}{d\varphi^2}+u\Big)=ku^2\ \Rightarrow\ \frac{d^2u}{d\varphi^2}+u=\frac{mk}{l^2}
$$

Put the polar axis at perihelion: $u=A\cos\varphi+\dfrac{mk}{l^2}$. Let $p=\dfrac{l^2}{mk}$, $e=pA$, and we get

$$
r=\frac{p}{1+e\cos\varphi}\qquad\text{conic section}
$$

The Lagrangian has no explicit $t$-dependence $\Rightarrow E=\sum p_k\dot q_k-L$ is conserved. This gives

$$
e=\sqrt{\frac{2El^2}{mk^2}+1}
$$

$E<0$, $0\le e<1$; let us compute the period. Semi-major axis $a=\dfrac{p}{1-e^2}$, energy $E=-\dfrac{k}{2a}$. Substituting,

$$
\begin{aligned} &\frac12m\dot r^2+\frac{l^2}{2mr^2}-\frac kr=E\\ \Rightarrow\ &\dot r=\sqrt{\frac km\Big(\frac2r-\frac1a\Big)-\frac{l^2}{m^2r^2}}\quad(\pm)\\ \Rightarrow\ &dt=\sqrt{\frac mk}\,\frac{r\,dr}{\sqrt{2r-\frac{r^2}{a}-a(1-e^2)}}\quad(\pm) \end{aligned}
$$

Introduce the eccentric anomaly $\psi$ to solve the integral above: $r=a(1-e\cos\psi)$ $\Rightarrow$

$$
\begin{aligned} dt&=\sqrt{\frac mk}\,\frac{ea^2(1-e\cos\psi)\sin\psi\,d\psi}{\sqrt a\sqrt{2(1-e\cos\psi)-(1-e\cos\psi)^2-(1-e^2)}}\\ &=\sqrt{\frac{ma^3}{k}}\,\frac{e(1-e\cos\psi)\sin\psi\,d\psi}{e\sin\psi}=\sqrt{\frac{ma^3}{k}}(1-e\cos\psi)\,d\psi \end{aligned}
$$

The period

$$
\tau=\int_{\psi=0}^{\psi=2\pi}dt=\sqrt{\frac{ma^3}{k}}\int_0^{2\pi}(1-e\cos\psi)\,d\psi=2\pi\sqrt{\frac{ma^3}{k}}
$$

Eccentric anomaly & true anomaly:

$$
\sqrt{1-e}\tan\frac\varphi2=\sqrt{1+e}\tan\frac\psi2
$$

![Figure 27](/posts/analytical-mechanics-note/fig_27.png)

Geometric meaning.

**Special conserved quantity of the Kepler problem**: consider the equation of motion $\dot{\vec p}=-f(r)\dfrac{\vec r}{r}$ ($\vec p$: momentum):

$$
\begin{aligned} \dot{\vec p}\times\vec l&=\dot{\vec p}\times(\vec r\times\vec p)=-\frac{mf(r)}{r}\big(\vec r\times(\vec r\times\dot{\vec r})\big) =-\frac{mf(r)}{r}\big((\vec r\cdot\dot{\vec r})\vec r-r^2\dot{\vec r}\big)\\ &=-mf(r)(\dot r\vec r-r\dot{\vec r})=-mf(r)r^2\Big(\frac{\dot r\vec r}{r^2}-\frac{\dot{\vec r}}{r}\Big)=mf(r)r^2\frac{d}{dt}\Big(\frac{\vec r}{r}\Big) \end{aligned}
$$

Since $\vec l$ is conserved, $\dot{\vec p}\times\vec l=\dfrac{d}{dt}(\vec p\times\vec l)$

$$
\begin{aligned} \Rightarrow\ &\frac{d}{dt}(\vec p\times\vec l)=mf(r)r^2\frac{d}{dt}(\hat r)\qquad(\text{Kepler}\ f(r)=k/r^2)\\ \Rightarrow\ &\frac{d}{dt}(\vec p\times\vec l-mk\hat r)=0 \end{aligned}
$$

Note that we set $\vec F(r)=-f(r)\dfrac{\vec r}{r}$.

> **[Laplace–Runge–Lenz vector (LRL vector)]**
> 
> $$\vec A=\frac{1}{mk}\vec p\times\vec l-\frac{\vec r}{r}$$
>

It is easy to get $\vec A\cdot\vec l=0$: $\vec A$ lies in the orbital plane.

$$
\begin{aligned} \vec A\cdot\vec r=Ar\cos\theta&=\frac1{mk}(\vec p\times\vec l)\cdot\vec r-r=\frac1{mk}(\vec r\times\vec p)\cdot\vec l-r=\frac{l^2}{mk}-r \end{aligned}
$$

We get

$$
\frac1r=\frac{mk}{l^2}(1+A\cos\theta)
$$

Then

$$
{}|\vec A|=e=\Big|\frac1{mk}\vec p\times\vec l-\frac{\vec r}{r}\Big|
$$

**Discussion**: the conserved quantities of the Kepler problem are the energy $E$, the angular momentum $\vec l$ and the LRL vector $\vec A$, 7 components in total.

The Lagrangian is a function of 7 variables $(\vec r,\dot{\vec r},t)$ $\Rightarrow$ there are 6 integrals of motion (second-order ODEs in $x,y,z$), one of which is the time constant $t_0$ $\to$ 5 (independent) integrals of motion. Two relations are needed to eliminate 2 degrees of freedom:

$$
(1)\ \vec A\cdot\vec l=0,\qquad (2)\ A^2=1+2El^2/(mk^2)
$$

On the other hand, Noether: conserved quantity $\Leftrightarrow$ symmetry. The LRL vector $\Leftrightarrow$ an infinitesimal transformation (quasi-symmetry transformation):

$$
x_i'=x_i+\frac1{2mk}\big[2p_ix_j-x_ip_j-(\vec r\cdot\vec p)\delta_{ij}\big]\Delta a_j
$$

The transformation with subscript $j$ gives the conserved quantity $A_j$.

### 5.3　The 3D Spherically Symmetric Harmonic Oscillator

$$
L=\frac12m\dot{\vec r}^{\,2}-\frac12kr^2,\qquad \vec F=-k\vec r\ \Rightarrow\ \text{equation of motion}\quad m\ddot{\vec r}=-k\vec r
$$

$\Rightarrow$ orbit

$$
x=a\cos(\omega t+\phi),\quad y=b\sin(\omega t+\phi)\qquad\text{ or }\quad \frac{x^2}{a^2}+\frac{y^2}{b^2}=1
$$

Energy $E=\frac12k(a^2+b^2)$, angular momentum $L=m\omega ab$.

Similarly to the Kepler problem, the spherically symmetric harmonic oscillator also has additional independent conserved quantities.

$$
\vec A=\sqrt{\frac{m\omega}{2}}\,\vec r+\frac{i}{\sqrt{2m\omega}}\,\vec p,\qquad \vec A^*=\sqrt{\frac{m\omega}{2}}\,\vec r-\frac{i}{\sqrt{2m\omega}}\,\vec p
$$

Dyadic

$$
\mathcal N=A^*A=\underbrace{\Big(\frac{m\omega}{2}\vec r\vec r+\frac1{2m\omega}\vec p\vec p\Big)}_{\text{symmetric: 6 components}}+\underbrace{\frac i2(\vec r\vec p-\vec p\vec r)}_{\text{antisymmetric: 3 components, angular momentum }\vec l\text{}}
$$

$\mathcal N$ can be split into a symmetric & an antisymmetric part. The trace (sum of the diagonal) $\frac{m\omega}{2}r_ir_i+\frac{p_ip_i}{2m\omega}$ is the energy$/\omega$, $(\vec a\vec b)_{ij}=a_ib_j$, i.e. $E=\omega\cdot\mathrm{Trace}(\mathcal N)$ (the antisymmetric part has Trace $=0$). $\Downarrow$ The other 5 components are new conserved quantities.

Let us prove that $\mathcal N$ is conserved:

$$
\begin{aligned} \frac{d\mathcal N}{dt}&=\dot A^*A+A^*\dot A\\ &=\Big(\sqrt{\frac{m\omega}{2}}\dot{\vec r}-\frac{i}{\sqrt{2m\omega}}\dot{\vec p}\Big)\Big(\sqrt{\frac{m\omega}{2}}\vec r+\frac{i}{\sqrt{2m\omega}}\vec p\Big) +\Big(\sqrt{\frac{m\omega}{2}}\vec r-\frac{i}{\sqrt{2m\omega}}\vec p\Big)\Big(\sqrt{\frac{m\omega}{2}}\dot{\vec r}+\frac{i}{\sqrt{2m\omega}}\dot{\vec p}\Big) \end{aligned}
$$

With $\dot{\vec r}=\dfrac{\vec p}{m}$, $\dot{\vec p}=-m\omega^2\vec r$ $\Rightarrow\dfrac{d\mathcal N}{dt}=0$: $\mathcal N=A^*A$ is conserved.

The 3D harmonic oscillator in spherical coordinates is more complicated. Binet Eq.

$$
\begin{aligned} &\frac{l^2u^2}{m}\Big(\frac{d^2u}{d\varphi^2}+u\Big)=-F\Big(\frac1u\Big)\\ \Rightarrow\ &u^3u''+u^4=\alpha^2\equiv\frac{mk}{l^2}=\frac{m^2\omega^2}{l^2} \end{aligned}
$$

$u$ is a function of $\varphi$; let $w=u^2$, so $w'=2uu'$, $w''=2uu''+2u'^2$. Substituting into Binet:

$$
\begin{aligned} \Rightarrow\ &2ww''-w'^2=4(\alpha^2-w^2),\qquad 2w''=\frac{d(w'^2)}{dw}\\ \Rightarrow\ &w\frac{d(w'^2)}{dw}-w'^2=4(\alpha^2-w^2)\\ \Rightarrow\ &w'^2=8\beta w-4\alpha^2-4w^2\qquad(\beta\ \text{ is an integration constant})\\ \Rightarrow\ &w=u^2=\frac1{r^2}=\beta-\sqrt{\beta^2-\alpha^2}\cos2\varphi \end{aligned}
$$

The ellipse equation in polar coordinates

$$
\frac1{r^2}=\frac12\Big(\frac1{a^2}+\frac1{b^2}\Big)-\frac12\Big(\frac1{b^2}-\frac1{a^2}\Big)\cos2\varphi
$$

$$
\alpha=\frac1{ab}=\frac{m\omega}{l},\qquad \beta=\frac12\Big(\frac1{a^2}+\frac1{b^2}\Big)=\frac{mE}{l^2}
$$

### 5.4　General Motion of a Particle in a Central Force

Conserved quantities

$$
l=mr^2\dot\varphi,\qquad E=\frac12m(\dot r^2+r^2\dot\varphi^2)+V(r)=\frac12m\dot r^2+\frac{l^2}{2mr^2}+V(r)
$$

$$
\begin{aligned} \Rightarrow\ &dt=\frac{dr}{\sqrt{\frac2m[E-V(r)]-\frac{l^2}{m^2r^2}}}\qquad\text{}\leadsto\text{ period}\\ &d\varphi=\frac{l\,dt}{mr^2}=\frac{l\,dr}{r^2\sqrt{2m(E-V(r))-\frac{l^2}{r^2}}}\qquad\text{}\leadsto\text{ closedness of the orbit} \end{aligned}
$$

### 5.5　Bertrand's Theorem

Binet Eq. $\dfrac{d^2u}{d\varphi^2}+u=-\dfrac{m}{l^2u^2}F\Big(\dfrac1u\Big)$. Let $J(u)\equiv-\dfrac{m}{l^2u^2}F\Big(\dfrac1u\Big)$, then

$$
\frac{d^2u}{d\varphi^2}+u=J(u)
$$

For circular motion $r_0\equiv\dfrac1{u_0}$, $r_0$ is a solution of the equation $u_0=J(u_0)$.

To obtain the stability condition of the orbit, consider a perturbation $\delta u=u-u_0=\xi$:

$$
J(u)=J(u_0)+J'(u_0)\xi+\frac12J''(u_0)\xi^2+\frac16J'''(u_0)\xi^3+O(\xi^4)
$$

Substituting into the equation

$$
\frac{d^2\xi}{d\varphi^2}+\beta^2\xi=\frac12J''(u_0)\xi^2+\frac16J'''(u_0)\xi^3+O(\xi^4),\qquad \beta^2\equiv1-J'(u_0)
$$

**Keeping only the first order**, we have $\dfrac{d^2\xi}{d\varphi^2}+\beta^2\xi=0$.

The stability condition is $\beta^2>0$; if the orbit is also closed, then $\beta$ is a rational number.

$$
\begin{aligned} J(u)&\equiv-\frac{m}{l^2u^2}F\Big(\frac1u\Big)\\ \Rightarrow\ J'(u)&=-\frac{m}{l^2}\Big[-\frac{2F(\frac1u)}{u^3}+\frac1{u^2}\frac{dF(\frac1u)}{du}\Big]=-\frac{2J(u)}{u}+\frac{J(u)}{F(\frac1u)}\frac{dF(\frac1u)}{du} \end{aligned}
$$

Expression for $\beta$

$$
\beta^2=1-J'(u_0)=1-\Big(-\frac{2J(u_0)}{u_0}+\frac{J(u_0)}{F(\frac1{u_0})}\frac{dF(\frac1u)}{du}\Big|_{u=u_0}\Big)=3-\frac{u_0}{F(\frac1{u_0})}\frac{dF(\frac1u)}{du}\Big|_{u=u_0}
$$

Now consider the case where this holds for arbitrary $u_0$:

$$
\frac{dF}{dr}=(\beta^2-3)\frac Fr
$$

This is the necessary condition on how a central force must vary with radius for a **stable orbit** to exist (for a given orbit $r=r(\varphi)$, a requirement on $F(r)$). It means the central force is a power law in the radius $r$, of the form

$$
F(r)=-kr^{\beta^2-3}
$$

Since $\beta^2>0$, the power of the central force in the radius satisfies $\beta^2-3>-3$.

$$
J(u)=\frac{mk}{l^2}u^{1-\beta^2}
$$

Recall the differential equation

$$
\frac{d^2\xi}{d\varphi^2}+\beta^2\xi=\frac12J''(u_0)\xi^2+\frac16J'''(u_0)\xi^3+O(\xi^4)
$$

The real orbit differs from the circular one, so the effect of the higher-order terms of $J(u)$ must be taken into account, and $\xi$ acquires high-frequency components:

$$
\xi(\varphi)=\xi_0+\xi_1\cos(\beta\varphi)+\xi_2\cos(2\beta\varphi)+\cdots
$$

Substituting into the equation, and taking $\xi_0$ & $\xi_2$ to be of order $\xi_1^2$ (?) and $\xi_3$ of order $\xi_1^3$:

$$
\begin{aligned} &\beta^2\xi_0-3\beta^2\xi_2\cos(2\beta\varphi)-\sum(n^2-1)\xi_n\cos(n\beta\varphi)\\ ={}&\frac{J''(u_0)}{2}\big(\xi_0+\xi_1\cos(\beta\varphi)+\xi_2\cos(2\beta\varphi)+\cdots\big)^2 +\frac{J'''(u_0)}{6}\big(\xi_0+\xi_1\cos(\beta\varphi)+\xi_2\cos(2\beta\varphi)+\cdots\big)^3 \end{aligned}
$$

(Squaring brings out a factor $\frac12$, which explains why $\xi_0$ is of order $\xi_1^2$)

$$
\begin{aligned} \Rightarrow\ &\xi_0=\xi_1^2\frac{J''(u_0)}{4\beta^2}&&\cos(0\beta\varphi)\ \text{ term}\\ &(2\xi_1\xi_0+\xi_1\xi_2)\frac{J''(u_0)}{2}+\xi_1^3\frac{J'''(u_0)}{8}=0&&\cos(1\beta\varphi)\ \text{ term}\\ &\xi_2=-\xi_1^2\frac{J''(u_0)}{12\beta^2}&&\cos(2\beta\varphi)\ \text{ term} \end{aligned}
$$

From $J(u)=\dfrac{mk}{l^2}u^{1-\beta^2}$ we get

$$
\begin{aligned} J'(u_0)&=(1-\beta^2)\frac{mk}{l^2}u_0^{-\beta^2}=(1-\beta^2)\frac{J(u_0)}{u_0}=1-\beta^2\\ J''(u_0)&=(-\beta^2)(1-\beta^2)\frac{mk}{l^2}u_0^{-\beta^2-1}=-\frac{\beta^2(1-\beta^2)}{u_0}\\ J'''(u_0)&=\frac{\beta^2(1-\beta^2)(1+\beta^2)}{u_0^2} \end{aligned}
$$

Substituting the expressions for $\xi_0$ and $\xi_2$ we get

$$
\xi_0=-\frac{(1-\beta^2)\xi_1^2}{4u_0},\qquad \xi_2=\frac{(1-\beta^2)\xi_1^2}{12u_0}
$$

The equation satisfied by the coefficient of the $\cos(1\beta\varphi)$ term:

$$
\begin{aligned} &\Big[2\xi_1\Big(-\frac{(1-\beta^2)\xi_1^2}{4u_0}\Big)+\xi_1\frac{(1-\beta^2)\xi_1^2}{12u_0}\Big]\frac{-\frac{\beta^2(1-\beta^2)}{u_0}}{2}+\xi_1^3\frac{\frac{\beta^2(1-\beta^2)(1+\beta^2)}{u_0^2}}{8}=0\\ \Rightarrow\ &\Big[-\frac12(1-\beta^2)+\frac1{12}(1-\beta^2)\Big]\Big(-\frac12\Big)\beta^2(1-\beta^2)+\frac{\beta^2(1-\beta^2)(1+\beta^2)}{8}=0\\ &\beta^2(1-\beta^2)\Big[\frac{1+\beta^2}{8}+\frac5{24}(1-\beta^2)\Big]=0 \end{aligned}
$$

We get

$$
\beta^2(1-\beta^2)(4-\beta^2)=0\qquad\text{}F(r)\propto r^{\beta^2-3}\text{}
$$

> **[Summary (Bertrand)]**
>
> Under a central force, a particle has **stable closed orbits** only in two cases: Kepler ($\beta^2=1$) and the spherical harmonic oscillator ($\beta^2=4$).

Newton: if an additional **inverse-cube force** is added

$$
\Delta F(r)=-\frac{l^2}{mr^3}(1-\alpha^2),\qquad \alpha=m/n\ \text{ is rational}
$$

the orbit of the particle is still closed: the time for the particle to complete $m$ revolutions equals the time it originally took to complete $n$ revolutions.

$$
\begin{aligned} u''+u=J(u)&=-\frac{m}{l^2u^2}F\Big(\frac1u\Big)=-\frac{m}{l^2u^2}\Big(-ku^2-\frac{l^2}{m}(1-\alpha^2)u^3\Big)=\frac{mk}{l^2}+(1-\alpha^2)u\\ \Rightarrow\ u''+\alpha^2u&=\frac{mk}{l^2}\qquad\text{precessing ellipse} \end{aligned}
$$

A linear force plus $\Delta F\sim r^{-3}$ can also give $m\tau=n\tau_0$.

### 5.6　Finding the Potential from the Period of Motion

In general the period $\leftarrow$ potential, initial conditions. One-dimensional motion

$$
\tau(E)=\sqrt{2m}\int_{x_1}^{x_2}\frac{dx}{\sqrt{E-V(x)}}\qquad(x_1\ \text{ and }\ x_2\ \text{ are the two endpoints})
$$

We see that $\tau$ is in general a function of the energy $E$ $\Downarrow$ Q: from the period $\tau$, solve for the energy $E$.

![Figure 28](/posts/analytical-mechanics-note/fig_28.png)

*Labels: 对确定的 = for a given.*

Rewrite

$$
\tau(E)=\sqrt{2m}\int_{x_1}^{x_2}\frac{dx}{\sqrt{E-V(x)}},\qquad \tau(E)=\sqrt{2m}\int_0^E\Big(\frac{dx_2}{dV}-\frac{dx_1}{dV}\Big)\frac{dV}{\sqrt{E-V}}
$$

Take the minimum of the potential in the interval $(x_1,x_2)$ as the zero point. Compute the following integral:

$$
\begin{aligned} \int_0^y\frac{\tau(E)\,dE}{\sqrt{y-E}}&=\sqrt{2m}\int_0^ydE\int_0^E\Big(\frac{dx_2}{dV}-\frac{dx_1}{dV}\Big)\frac{dV}{\sqrt{(y-E)(E-V)}}\\ &=\sqrt{2m}\int_0^y\Big(\frac{dx_2}{dV}-\frac{dx_1}{dV}\Big)dV\int_V^y\frac{dE}{\sqrt{(y-E)(E-V)}}\\ &=\sqrt{2m}\int_0^y\Big(\frac{dx_2}{dV}-\frac{dx_1}{dV}\Big)dV\,(\pi) \end{aligned}
$$

($dV$ has lower limit $x_1$ and upper limit $x_2$; $x_2|_0^V=x_2$, $x_1|_0^V=x_1$) Let $y=V$ to get

> **[Finding the potential from the period]**
> 
> $$x_2(V)-x_1(V)=\frac1{\pi\sqrt{2m}}\int_0^V\frac{\tau(E)\,dE}{\sqrt{V-E}}$$
>

For example, for simple harmonic motion $\tau=2\pi\sqrt{m/k}$ is independent of $E$, so $x_2(V)-x_1(V)=2\sqrt{2V/k}$. By the symmetry of the potential $x=x_2=-x_1$ $\Rightarrow x=\sqrt{2V/k}$, $V=\frac k2x^2$.

Applied to the Kepler problem: the period $\tau(E)=2\pi\sqrt{\dfrac{ma^3}{k}}$ is known, $E=-\dfrac{k}{2a}$

$$
\Rightarrow\ \tau(E)=2\pi\sqrt{\frac{m(-\frac{k}{2E})^3}{k}}=2\pi k\sqrt{\frac{-m}{8E^3}}
$$

Then

$$
x_2(V)-x_1(V)=\frac1{\pi\sqrt{2m}}\int_0^V\frac{\tau(E)\,dE}{\sqrt{V-E}}\qquad\text{divergent?}
$$

![Figure 29](/posts/analytical-mechanics-note/fig_29.png)

### 5.7　Scattering

The central force is required to vanish as $r\to\infty$, i.e. $\lim_{r\to\infty}F(r)=0$.

**Differential scattering cross section**

$$
\sigma(\Omega)\,d\Omega=\frac{\text{scattered per unit time into unit solid angle }d\Omega\text{ number of particles within}}{\text{incident particle intensity}}
$$

**Impact parameter** $\rho$:

$$
2\pi\rho\,d\rho=2\pi\sigma(\theta)\sin\theta\,d\theta\ \Rightarrow\ \sigma(\theta)=\frac{\rho}{\sin\theta}\Big|\frac{d\rho}{d\theta}\Big|
$$

$$
\sigma_{\text{tot}}=2\pi\int_0^\pi\sigma(\theta)\sin\theta\,d\theta\qquad\text{(total scattering cross section)}
$$

![Figure 30](/posts/analytical-mechanics-note/fig_30.png)

*Labels: 斥力 = repulsive force, 引力 = attractive force.*

$\psi$: the true anomaly of the orbit. Repulsive force: $2\psi+\theta=\pi$; attractive force: $2\psi-\theta=\pi$. From the orbit equation

$$
\psi=\int_{r_{\min}}^\infty\frac{dr}{r^2\sqrt{\frac{2m}{l^2}[E-V(r)]-\frac1{r^2}}}
$$

Energy $E$ and angular momentum $l$ are conserved, so the impact parameter can be expressed as $\sqrt{2mE}\,\rho=l$

$$
\Rightarrow\ \theta(\rho)=\Big|\pi-2\int_0^{u_0}\frac{\rho\,du}{\sqrt{1-\frac VE-\rho^2u^2}}\Big|
$$

e.g. Coulomb repulsion gives $\sigma(\theta)=\dfrac14\Big(\dfrac{k}{2E}\Big)^2\csc^4\dfrac\theta2$, E. Rutherford.

e.g. Hard-sphere potential $V(r)=\begin{cases}\infty,&r< a\\0,&r>a\end{cases}$:

$$
\theta(\rho)=\pi-2\arcsin\frac\rho a,\qquad \sigma(\theta)=\frac{a^2}{4},\qquad \sigma_{\text{tot}}=\pi a^2
$$

(Geometric meaning of the total scattering cross section)

Collision of two hard spheres, $a=R_1+R_2$.

![Figure 31](/posts/analytical-mechanics-note/fig_31.png)

e.g. **Very large impact parameter**, $\rho$ very large, far from the force center: the central force is small compared with the particle energy, and the scattering angle $\theta$ is very small.

![Figure 32](/posts/analytical-mechanics-note/fig_32.png)

$$
\begin{aligned} &\sin\theta=\frac{p_y}{mv_\infty},\qquad p_y=\int_{-\infty}^{+\infty}F_y\,dt=-\int_{-\infty}^{+\infty}\frac yr\frac{dV}{dr}\,dt\\ &y\approx\rho,\qquad dt\approx\frac{dx}{v_\infty}=\frac{r\,dr}{v_\infty\sqrt{r^2-\rho^2}}\\ &\sin\theta\approx\theta\approx\frac{p_y}{mv_\infty}=\frac{-\int\frac{\rho\,dr}{v_\infty\sqrt{r^2-\rho^2}}\frac{dV}{dr}}{mv_\infty}=-\frac{\rho}{2E}\cdot2\int_\rho^\infty\frac{dV}{dr}\frac{dr}{\sqrt{r^2-\rho^2}} \end{aligned}
$$

If the $V\sim r$ relation is known, this formula can be used to compute the scattering cross section for larger $\rho$.

### 5.8　Laboratory Frame & Center-of-Mass Frame

Two bodies $\to$ center-of-mass frame: in the discussion above $\theta$ is unchanged, only the scale of the orbit changes. Center-of-mass frame $\to$ laboratory frame.

![Figure 33](/posts/analytical-mechanics-note/fig_33.png)

$$
\vec V_c=\frac{m_1\vec v_\infty}{m_1+m_2}=\frac{\mu}{m_2}\vec v_\infty,\qquad \mu=\frac{m_1m_2}{m_1+m_2}
$$

In the center-of-mass frame $m_1v_1'=m_2v_2'=p$, and the total energy in the center-of-mass frame is $\dfrac{p^2}{2\mu}$. The initial energy (in the center-of-mass frame)

$$
E_0=\frac12m_1v_\infty^2-\frac12(m_1+m_2)V^2=\frac{m_2^2V^2}{2\mu}
$$

Energy is conserved in elastic scattering, $E=E_0$, so $v_1'=\dfrac{m_2}{m_1}V$. $\vec v_1=\vec V+\vec v_1'$, written in components

$$
\begin{cases}v_1\sin\theta=v_1'\sin\theta'\\ v_1\cos\theta=V+v_1'\cos\theta'\end{cases} \ \Rightarrow\ \tan\theta=\frac{\sin\theta'}{\cos\theta'+m_1/m_2}
$$

This is the relation between the scattering angle $\theta'$ in the center-of-mass frame and the scattering angle $\theta$ in the laboratory frame.

Particles within $2\pi\sin\theta\,d\theta$ correspond to particles within $2\pi\sin\theta'\,d\theta'$:

$$
2\pi\sigma(\theta)\sin\theta\,d\theta=2\pi\sigma'(\theta')\sin\theta'\,d\theta'\ \Rightarrow\ \sigma(\theta)=\sigma'(\theta')\frac{\sin\theta'}{\sin\theta}\Big|\frac{d\theta'}{d\theta}\Big|
$$

Special cases:

$$
m_1\ll m_2:\ \theta=\theta',\quad \sigma(\theta)=\sigma'(\theta);\qquad m_1=m_2:\ \theta=\theta'/2,\quad \sigma(\theta)=4\sigma'(2\theta)\cos\theta
$$

Identical particles: the two particles cannot be distinguished $\Rightarrow$ after scattering both particles contribute to $\sigma$. In the center-of-mass frame the scattering cross section is $\sigma'(\theta')+\sigma'(\pi-\theta')$; in the laboratory frame we have

$$
\sigma(\theta)=4\big[\sigma'(2\theta)+\sigma'(\pi-2\theta)\big]\cos\theta
$$

Rutherford scattering of identical particles ($\alpha$ particle and He atom):

$$
\sigma(\theta)=\Big(\frac{k}{2E}\Big)^2\Big(\frac1{\sin^4\theta}+\frac1{\cos^4\theta}\Big)\cos\theta
$$

## Chap. 6　Small Oscillations near an Equilibrium Configuration

If the generalized force is derived from a potential, a minimum of $V(q)$ corresponds to an equilibrium configuration $q_i=q_{i0}$, called the **equilibrium configuration**, where the generalized force is 0. From the minimum of $V(q)$ we get

$$
Q_i=-\frac{\partial V}{\partial q_i}\Big|_{q=q_0}=0
$$

Taylor expansion near the equilibrium configuration

$$
V(q)=V(q_0)+\frac12\sum_{i=1}^f\sum_{j=1}^fk_{ij}x_ix_j+\cdots\qquad k_{ij}=\frac{\partial^2V}{\partial q_i\partial q_j}\Big|_{q=q_0}
$$

(the first-order term vanishes) $K$ is symmetric, and if $q_0$ is a minimum configuration, then **$K$ is positive definite**.

Kinetic energy under stable constraints (only terms homogeneous of degree two in $\dot q$)

$$
T=\frac12\sum_{i=1}^f\sum_{j=1}^fa_{ij}(q)\dot q_i\dot q_j
$$

Near $q\sim q_0$, $T$ keeps only the zeroth-order term $a_{ij}(q_0)$, i.e.

$$
T\big|_{q\approx q_0}=\frac12\sum_{i=1}^f\sum_{j=1}^fm_{ij}\dot q_i\dot q_j,\qquad m_{ij}\equiv a_{ij}(q_0)
$$

Dropping the constant term $V(q_0)$, the Lagrangian of the system

$$
L=\frac12\sum_{i,j}^f(m_{ij}\dot q_i\dot q_j-k_{ij}q_iq_j)
$$

Lagrange Eq.

$$
\sum_{j=1}^f(m_{ij}\ddot q_j+k_{ij}q_j)=0\qquad\text{linear equation}
$$

### 6.1　One-Dimensional Small Oscillations

Lagrangian $L=\frac12m\dot x^2-\frac12kx^2$ $\Rightarrow$ Lagrange Eq. $\ddot x+\omega_0^2x=0$, $\omega_0\equiv\sqrt{k/m}$. The solution is simple harmonic oscillation (SHO).

Treat $x$ and $\dot x$ as independent variables $\Rightarrow$

$$
\frac{d}{dt}\begin{pmatrix}x\\ \dot x\end{pmatrix}=\begin{pmatrix}0&1\\ -\omega_0^2&0\end{pmatrix}\begin{pmatrix}x\\ \dot x\end{pmatrix}\qquad\text{diagonalization can be used}
$$

The $x$–$\dot x$ trajectory $\Rightarrow$ phase diagram.

![Figure 34](/posts/analytical-mechanics-note/fig_34.png)

*Labels: 欠 = under(damped), 过 = over(damped), 临界 = critical.*

The system has only one first integral, **conservation of energy** ($2f-1=1$, one being the starting time): $x=A\cos(\omega_0t+\varphi)$.

Now introduce (linear) damping: $\ddot x+2\beta\dot x+\omega_0^2x=0$. The phase diagram is shown above (underdamped, overdamped, critical).

Under weak damping, $\beta\ll\omega_0$, $\omega=\sqrt{\omega_0^2-\beta^2}\approx\omega_0-\beta^2/2\omega_0$. Neglecting second-order small terms,

$$
E(t)=\frac12A^2e^{-2\beta t}\big[k+m\beta\omega\sin2(\omega t+\varphi)+m\beta^2\cos2(\omega t+\varphi)\big]
$$

Averaging over one period gives $E(t)=\frac12kA^2e^{-2\beta t}$.

$$
\text{characteristic time: }\ \tau=\frac1{2\beta}\ \ \text{(ringing time)};\qquad \text{quality factor: }\ Q=2\pi\frac{\tau}{T}=\omega\tau\ \Rightarrow\ \text{effective number of oscillation periods}
$$

For musical instruments $Q\sim10^3$, for lasers $\sim10^7$.

With an external force $F(t)$:

$$
L=\frac12m\dot x^2-\frac12kx^2+xF(t),\qquad \text{equation of motion}\quad \ddot x+2\beta\dot x+\omega_0^2x=f(t)\equiv\frac{F(t)}{m}
$$

$\hookrightarrow$ transient solution $\to$ exponential decay; $\hookrightarrow$ steady-state solution ($f(t)=H\cos\omega t$) $\to$

$$
A=\frac{H}{\sqrt{(\omega^2-\omega_0^2)^2+4\omega^2\beta^2}},\qquad \tan\varphi=\frac{2\omega\beta}{\omega_0^2-\omega^2}
$$

Considering only weak damping, for $\omega\ll\omega_0$, $A\approx\dfrac{H}{\omega_0^2}$: Rayleigh scattering — atmospheric molecules (electric dipoles) driven by sunlight (an electromagnetic wave). The electric dipole radiation power $P\propto a^2\propto\omega^4$ $\Rightarrow$ the sky is blue.

For larger particles in the air, such as clouds and fog, $\omega\gg\omega_0$, $A\approx H/\omega^2$, and $P\propto a^2\propto(\omega^2A)^2$ is approximately independent of $\omega$: Mie scattering $\Rightarrow$ clouds are white.

At $\omega\approx\omega_0$ there is **resonance**, $\Delta\omega_{\text{FWHM}}\approx2\beta$, and $\Delta\omega_{\text{FWHM}}$ can be used to find $\beta$.

![Figure 35](/posts/analytical-mechanics-note/fig_35.png)

*Labels: 能量） = energy).*

### 6.2　Parametric Resonance

The natural frequency of the system is not constant: $\ddot x+\omega^2(t)x=0$. If $\omega^2(t)$ varies periodically, i.e. $\omega^2(t+T)=\omega^2(t)$, it is easy to see that if $x(t)$ is a solution of the equation, so is $x(t+T)$. Then there are two linearly independent solutions

$$
x_1(t+T)=\mu_1x_1(t),\qquad x_2(t+T)=\mu_2x_2(t)
$$

which can be written as

$$
x_1(t)=\mu_1^{t/T}\Pi_1(t),\qquad x_2(t)=\mu_2^{t/T}\Pi_2(t)
$$

$\Pi_{1,2}$ are periodic functions, whose period can be $2T/n$, $n=0,1,2,\dots$ (?).

Differential equations $\begin{cases}\ddot x_1+\omega^2(t)x_1=0\\ \ddot x_2+\omega^2(t)x_2=0\end{cases}$

$$
\Rightarrow\ \ddot x_1x_2-x_1\ddot x_2=\frac{d}{dt}(\dot x_1x_2-x_1\dot x_2)=0
$$

Then $\dot x_1x_2-\dot x_2x_1=\mathrm{const}$; substituting $x_1=\mu_1^{t/T}\Pi_1$, $x_2=\mu_2^{t/T}\Pi_2$:

$$
\begin{aligned} &\Rightarrow\ \mu_1^{t/T}\Big(\frac{\Pi_1}{T}+\Pi_1'\Big)\mu_2^{t/T}\Pi_2-\mu_2^{t/T}\Big(\frac{\Pi_2}{T}+\Pi_2'\Big)\mu_1^{t/T}\Pi_1\\ &=\underbrace{(\mu_1\mu_2)^{t/T}}_{\text{exponential variation}}\underbrace{(\Pi_1'\Pi_2-\Pi_2'\Pi_1)}_{\text{periodic variation}}=\mathrm{Const} \end{aligned}
$$

Then $\mu_1\mu_2\equiv1$.

The coefficients of the equation are all real, so $x_1^*$ and $x_2^*$ are also solutions, $\{\mu_1,\mu_2\}=\{\mu_1^*,\mu_2^*\}$. So either $\mu_1,\mu_2$ are both real ($\mu_1=\mu_1^*$, $\mu_2=\mu_2^*$), or $\mu_1=\mu_2^*$ are mutually conjugate imaginary numbers ($\mu_1=\mu_2^*$, $\mu_2=\mu_1^*$).

It can always be written as

$$
x_1(t)=e^{\alpha t}\Pi_1(t),\qquad x_2(t)=e^{-\alpha t}\Pi_2(t)\qquad\text{（}\alpha\text{ may be purely imaginary or real)}
$$

When $\alpha$ is real, one solution grows exponentially: parametric resonance.

Discussion: in general $x_1(t+T)$ and $x_2(t+T)$ are also solutions of the equation, so we should get

$$
\underbrace{\hat T}_{\text{time translation}}\begin{pmatrix}x_1\\x_2\end{pmatrix}=M\begin{pmatrix}x_1\\x_2\end{pmatrix}
$$

This becomes a diagonalization problem for $M$.

e.g. If $\omega^2=\omega_0^2[1+4h\cos(2\gamma t)]$, $\gamma=\omega_0+\varepsilon$, $\varepsilon\ll\omega_0$, $0<4h\ll1$. Then the equation is

$$
\ddot x+\omega_0^2[1+4h\cos(2\gamma t)]x=0
$$

The equation has solutions of the form $x(t)=a(t)\cos(\gamma t)+b(t)\sin(\gamma t)$, with $a,b$ slowly varying:

$$
\begin{aligned} \dot x&=\dot a\cos(\gamma t)-\gamma a\sin\gamma t+\dot b\sin(\gamma t)+\gamma b\cos(\gamma t)\\ \ddot x&\approx-\gamma\dot a\sin(\gamma t)-\gamma^2a\cos\gamma t-\gamma\dot a\sin\gamma t+\gamma\dot b\cos(\gamma t)+\gamma\dot b\cos\gamma t-\gamma^2b\sin\gamma t\\ &=(2\gamma\dot b-\gamma^2a)\cos(\gamma t)-(2\gamma\dot a+\gamma^2b)\sin(\gamma t) \end{aligned}
$$

Substituting, we get

$$
(2\gamma\dot b-\gamma^2a)\cos(\gamma t)-(2\gamma\dot a+\gamma^2b)\sin(\gamma t)+\omega_0^2[1+4h\cos(2\gamma t)](a\cos\gamma t+b\sin\gamma t)
$$

From $2\cos(\gamma t)\cos(2\gamma t)=\cos(\gamma t)+\cos(3\gamma t)$, $2\sin(\gamma t)\cos(2\gamma t)=\sin(3\gamma t)-\sin(\gamma t)$, dropping higher-order small terms and the terms of frequency $3\gamma$:

$$
\big[2\gamma\dot b-(\gamma^2-\omega_0^2)a+2h\omega_0^2a\big]\cos(\gamma t)-\big[2\gamma\dot a+(\gamma^2-\omega_0^2)b+2\omega_0^2hb\big]\sin(\gamma t)=0
$$

Since $a,b$ vary slowly and the coefficients do not change within one period $\frac{2\pi}{\gamma}$, we require

$$
\begin{cases}2\gamma\dot b+[2\omega_0^2h-(\gamma^2-\omega_0^2)]a=0\\ 2\gamma\dot a+[2\omega_0^2h+(\gamma^2-\omega_0^2)]b=0\end{cases}
$$

We obtain the system of ODEs for $a(t)$, $b(t)$ (one finds that $\dot a,\dot b$ are indeed small quantities). Substituting $a=a_0e^{\alpha t}$, $b=b_0e^{\alpha t}$, then

$$
\begin{cases}2\gamma\alpha b_0+[2\omega_0^2h-(\gamma^2-\omega_0^2)]a_0=0\\ 2\gamma\alpha a_0+[2\omega_0^2h+(\gamma^2-\omega_0^2)]b_0=0\end{cases}
$$

For the coefficients to have a nonzero solution $\Rightarrow$

$$
\begin{vmatrix}2\omega_0^2h-(\gamma^2-\omega_0^2)&2\gamma\alpha\\ 2\gamma\alpha&2\omega_0^2h+(\gamma^2-\omega_0^2)\end{vmatrix}=0\ \Rightarrow\ \alpha^2=\frac1{4\gamma^2}\big[4\omega_0^4h^2-(\gamma^2-\omega_0^2)^2\big]
$$

From $\gamma=\omega_0+\varepsilon$ we get $\alpha^2\approx\omega_0^2h^2-\varepsilon^2$. Then for $|\varepsilon|<\omega_0h$ the system is unstable, i.e. parametric resonance occurs in the range centered at $\gamma=\omega_0$ with width $\Delta\gamma=2\omega_0h$.

- Parametric resonance also occurs for $\gamma=\omega_0/n+\varepsilon$, but $\Delta\gamma$ becomes smaller. The derivation above with $x=a\cos(n\gamma t)+b\sin(n\gamma t)$ also gives this.

- With damping, whether parametric resonance occurs is decided by $e^{(\alpha-\beta)t}$, which requires $|\varepsilon|\le\sqrt{\omega_0^2h^2-\beta^2}$.

e.g. **A pendulum with a vibrating suspension point**.

![Figure 36](/posts/analytical-mechanics-note/fig_36.png)

In the frame of the suspension point

$$
\begin{aligned} &l\ddot\theta+(g+\omega^2\eta\cos\omega t)\theta=0\\ &\ddot\theta+\omega_0^2\Big(1+4\frac{\omega^2\eta}{4g}\cos\omega t\Big)\theta=0\\ &\ddot\theta+\omega_0^2(1+4h\cos\omega t)\theta=0,\qquad h\equiv\frac{\omega^2\eta}{4g} \end{aligned}
$$

Then parametric resonance occurs near $\omega=2\omega_0$, and the system is unstable.

We are more interested in the case $\omega\gg\omega_0$. $\alpha$ is most likely imaginary, and the motion of the bob can be viewed as a high-frequency oscillation of frequency $\omega$ (generally anharmonic) plus a low-frequency oscillation with $\Omega=|\alpha|$ (harmonic). But keeping only the part with the lowest frequency

$$
\theta(t)=A_0\cos\Omega t+A_{1m}\cos(\omega-\Omega)t+A_{1p}\cos(\omega+\Omega)t
$$

$$
\Rightarrow\ \ddot\theta=-\Omega^2A_0\cos\Omega t-A_{1m}(\omega-\Omega)^2\cos(\omega-\Omega)t-A_{1p}(\omega+\Omega)^2\cos(\omega+\Omega)t
$$

$$
\begin{aligned} 2\cos\Omega t\cos\omega t&=\cos(\omega-\Omega)t+\cos(\omega+\Omega)t\\ 2\cos(\omega-\Omega)t\cos\omega t&=\cos\Omega t+\cos(2\omega-\Omega)t\\ 2\cos(\omega+\Omega)t\cos\omega t&=\cos\Omega t+\cos(2\omega+\Omega)t \end{aligned}
$$

Substituting into the equation

$$
\begin{aligned} &\big[(\omega_0^2-\Omega^2)A_0+2h\omega_0^2(A_{1m}+A_{1p})\big]\cos\Omega t +\big\{[\omega_0^2-(\omega-\Omega)^2]A_{1m}+2h\omega_0^2A_0\big\}\cos(\omega-\Omega)t\\ &+\big\{[\omega_0^2-(\omega+\Omega)^2]A_{1p}+2h\omega_0^2A_0\big\}\cos(\omega+\Omega)t \end{aligned}
$$

Condition for validity: the coefficients vanish, i.e. the homogeneous equations for $A_0,A_{1m},A_{1p}$ have a nonzero solution:

$$
\Delta=\omega^4\omega_0^2+(8h^2-2)\omega^2\omega_0^4+(1-8h^2)\omega_0^6-\big[\omega^4+(3-8h^2)\omega_0^4\big]\Omega^2+(2\omega^2+3\omega_0^2)\Omega^4-\Omega^6
$$

If $h$ is taken to depend on $\omega^2$: $h=\dfrac{\omega^2\eta}{4g}=\dfrac14\chi\Big(\dfrac{\omega}{\omega_0}\Big)^2$, $\chi\equiv\dfrac{\eta}{l}$. The equation is rewritten as

$$
\frac12\chi^2\omega^6+\Big(1-\frac12\chi^2\Big)\omega^4\omega_0^2-2\omega^2\omega_0^4+\omega_0^6-\Big[\Big(1-\frac12\chi^2\Big)\omega^4+3\omega_0^4\Big]\Omega^2+(2\omega^2+3\omega_0^2)\Omega^4-\Omega^6=0
$$

Since $\omega\gg\omega_0$, $\chi\ll1$, and with $\omega\gg\Omega$, then

$$
\Omega^2\approx\omega_0^2+\frac{\chi^2\omega^2}{2}
$$

We see that $\Omega>\omega_0$ and $\Omega\ll\omega$: the assumption above is reasonable.

In addition, the pendulum has two equilibrium positions, upper and lower (light rod). In general the upper equilibrium position is unstable, but when the suspension point vibrates at high frequency, the pendulum may perform small oscillations about the upper equilibrium position.

![Figure 37](/posts/analytical-mechanics-note/fig_37.png)

Just replace $\omega_0^2$ with $-\omega_0^2$, and then we have

$$
\Omega^2\approx\frac{\chi^2\omega^2}{2}-\omega_0^2
$$

Then for $\chi\omega>\sqrt2\omega_0$, the pendulum can stay in balanced motion about the upper equilibrium position.

### 6.3　Motion of a Particle in a Rapidly Oscillating Field

A particle moving in one dimension in $V(q)$ is simultaneously subject to a high-frequency varying force

$$
f(q,t)=h(q)\cos(\omega t+\varphi)
$$

(the particle moves in $V(q)$ and its position does not change appreciably over many periods). Equation of motion $m\ddot q=-\dfrac{dV}{dq}+f$.

One can imagine that the particle moves along a smooth curve under $V$ while performing high-frequency small oscillations about this trajectory. We write the motion of the particle as

$$
q(t)=\underbrace{X(t)}_{\text{average over one period}}+\underbrace{x(t)}_{\text{high-frequency small oscillation}}
$$

Substituting into the equation of motion

$$
m\ddot X+m\ddot x=-\frac{dV}{dX}-x\frac{d^2V}{dX^2}+f(X,t)+\underbrace{x\frac{\partial f}{\partial X}}_{\text{second-order small}}
$$

Temporarily drop the second term on the right:

$$
m\ddot x=f(X,t)=h(X)\cos(\omega t+\varphi),\qquad\text{ then }\quad x(t)=-\frac{f(X,t)}{m\omega^2}
$$

Terms with integration constants are unrelated to the high-frequency small oscillation and should be included in $X$. Averaging the small oscillation over one period, $\bar x=0$, $\overline{f(X,t)}=0$

$$
\Rightarrow\ m\ddot X=-\frac{dV}{dX}-\frac1{m\omega^2}\overline{f\frac{\partial f}{\partial X}}=-\frac{dV_{\text{eff}}}{dX}
$$

Although $x\frac{\partial f}{\partial X}$ is unimportant for the high-frequency oscillation, it cannot be neglected for the average motion of the system!

**Def (effective potential)**

$$
V_{\text{eff}}(X)=V(X)+\frac1{2m\omega^2}\overline{f^2(X,t)}
$$

The effect of the high-frequency field on the average motion $X$: one more term $\frac1{2m\omega^2}\overline{f^2(X,t)}$ is added to the original potential.

Three-dimensional case:

$$
-\frac1{m\omega^2}\overline{\vec f\cdot\nabla\vec f}=-\frac1{m\omega^2}\Big[\frac12\nabla\overline{f^2}-\overline{\vec f\times(\nabla\times\vec f)}\Big]
$$

If $\nabla\times\vec f=0$ (e.g. $\vec f$ is derived from a potential), the effective potential still exists and is

$$
V_{\text{eff}}(\vec r)=V(\vec r)+\frac1{2m\omega^2}\overline{f^2(\vec r,t)}
$$

The theory of rapidly oscillating fields explains more easily why a pendulum with a rapidly vibrating suspension point can stand inverted. The equation of motion of the pendulum in the non-inertial frame

$$
\ddot\theta+\omega_0^2(1-4h\cos\omega t)\theta=0
$$

For large $\omega$, the high-frequency term is equivalent to

$$
-2h\omega_0^2\theta\cos\omega t=-\chi\omega^2\theta\cos\omega t\ \Rightarrow\ -\chi^2\omega^2\theta/2\qquad\Big(\chi=2h\frac{\omega_0^2}{\omega^2}\Big)
$$

$$
\text{equation of motion}\quad \ddot\theta+\Big(\omega_0^2+\frac12\chi^2\omega^2\Big)\theta=0\qquad\text{(effective potential }\frac1{2m\omega^2}\overline{f^2}\text{）}
$$

the average orbit, then $\Omega^2=\omega_0^2+\frac12\chi^2\omega^2$. For the inverted case $\omega_0^2\to-\omega_0^2$, and for $\chi^2\omega^2>2\omega_0^2$ the pendulum can oscillate in the inverted position.

**Parametric resonance** (p38: a tidied-up rewrite of the above)

![Figure 38](/posts/analytical-mechanics-note/fig_38.png)

$$
a_0(t)=-\omega^2\eta\cos\omega t=-4hg\cos\omega t,\qquad h\equiv\omega^2\eta/(4g)
$$

then $\ddot\theta+\omega_0^2(1+4h\cos\omega t)\theta=0$, $\omega_0=\sqrt{g/l}$. By the earlier conclusion, parametric resonance occurs near $\omega=2\omega_0$ and the motion is unstable.

Now consider the case $\omega\gg\omega_0$: $\alpha^2=\omega_0^2h^2-\varepsilon^2\Rightarrow\alpha$ is purely imaginary. The motion of the bob is viewed as a high-frequency oscillation of frequency $\omega$ (usually anharmonic) modulated harmonically at frequency $\Omega=|\alpha|$:

$$
\theta(t)=A_0\cos\Omega t+A_{1m}\cos(\omega-\Omega)t+A_{1p}\cos(\omega+\Omega)t\qquad\text{(the solution has this form)}
$$

Using

$$
\ddot\theta=-\Omega^2A_0\cos\Omega t-(\omega-\Omega)^2A_{1m}\cos(\omega-\Omega)t-A_{1p}(\omega+\Omega)^2\cos(\omega+\Omega)t
$$

and

$$
\begin{aligned} 2\cos\Omega t\cos\omega t&=\cos(\omega-\Omega)t+\cos(\omega+\Omega)t\\ 2\cos(\omega-\Omega)t\cos\omega t&=\cos\Omega t+\cos(2\omega-\Omega)t\\ 2\cos(\omega+\Omega)t\cos\omega t&=\cos\Omega t+\cos(2\omega+\Omega)t \end{aligned}
$$

$\ddot\theta+\omega_0^2(1+4h\cos\omega t)\theta=0$; substituting into the equation, substituting the high-frequency terms (the two parts $\ddot\theta+\omega_0^2\theta$ and $4\omega_0^2h\cos\omega t\,\theta$):

$$
\begin{aligned} &\big[(\omega_0^2-\Omega^2)A_0+2h\omega_0^2(A_{1m}+A_{1p})\big]\cos\Omega t +\big\{[\omega_0^2-(\omega-\Omega)^2]A_{1m}+2h\omega_0^2A_0\big\}\cos(\omega-\Omega)t\\ &+\big\{[\omega_0^2-(\omega+\Omega)^2]A_{1p}+2h\omega_0^2A_0\big\}\cos(\omega+\Omega)t=0 \end{aligned}
$$

Coefficients are 0 $\Rightarrow$ it is required that $A_0,A_{1m},A_{1p}$ have a nonzero solution:

$$
\det=0\ \Rightarrow\ \omega^4\omega_0^2+(8h^2-2)\omega^2\omega_0^4+(1-8h^2)\omega_0^6-\big[\omega^4+(3-8h^2)\omega_0^4\big]\Omega^2+(2\omega^2+3\omega_0^2)\Omega^4-\Omega^6=0
$$

Let $h=\dfrac{\omega^2\eta}{4g}=\dfrac14\chi\Big(\dfrac\omega{\omega_0}\Big)^2$, $\chi=\eta/l$, then

$$
\frac12\chi^2\omega^6+\Big(1-\frac12\chi^2\Big)\omega^4\omega_0^2-2\omega^2\omega_0^4+\omega_0^6-\Big[\Big(1-\frac12\chi^2\Big)\omega^4+3\omega_0^4\Big]\Omega^2+(2\omega^2+3\omega_0^2)\Omega^4-\Omega^6=0
$$

$\Rightarrow\omega\gg\omega_0$, $\chi\ll1$, only the $\omega^6$ and $\omega^4$ terms should be kept $\Rightarrow\omega\gg\Omega$

$$
\begin{aligned} \Rightarrow\ &\frac12\chi^2\omega^6+\Big(1-\frac12\chi^2\Big)\omega^4\omega_0^2-\Big(1-\frac12\chi^2\Big)\omega^4\Omega^2+(2\omega^2+3\omega_0^2)\Omega^4-\Omega^6=0\\ \Rightarrow\ &\Omega^2\approx\omega_0^2+\frac{\chi^2}{2}\omega^2\qquad\text{(using }\Omega\sim\omega_0\sim\chi\omega\ll\omega\text{）}\\ \Rightarrow\ &\Omega>\omega_0\ \text{ and }\ \Omega\ll\omega \end{aligned}
$$

For an inverted pendulum, $\Omega^2\approx\frac{\chi^2}2\omega^2-\omega_0^2$. If $\chi\omega>\sqrt2\omega_0$, then $\Omega^2>0$ and the system can perform small oscillations about the equilibrium position above.

**6.3　Motion of a Particle in a Rapidly Oscillating Field** (p38 rewrite)

A particle moving in one dimension in a static field $V(q)$ is simultaneously subject to a high-frequency varying force $f(q,t)=h(q)\cos(\omega t+\varphi)$. High frequency: the particle moves in $V(q)$ and does not change appreciably over many periods.

$$
m\ddot q=-\frac{dV}{dq}+f
$$

The particle moves along a smooth trajectory under $V$, and because of $f$ it performs high-frequency small oscillations about the trajectory:

$$
q(t)=\underbrace{X(t)}_{\text{smooth trajectory}}+\underbrace{x(t)}_{\text{high-frequency oscillation}},\qquad X(t)=\bar q(t)\quad(\text{}x\text{ is small})
$$

$$
m(\ddot X+\ddot x)=\underbrace{-\frac{dV}{dX}-x\frac{d^2V}{dX^2}}_{\frac{\partial V}{\partial q}|_X+\frac{\partial^2V}{\partial q^2}|_Xx\ (\text{}V\text{ action variable})}+f(X,t)+x\frac{\partial f}{\partial X}
$$

The contribution of $x\frac{\partial f}{\partial X}$ is second-order small and is dropped first; the same for $-x\frac{d^2V}{dX^2}$.

$$
\Rightarrow\ m\ddot x=f(X,t)=h(X)\cos(\omega t+\varphi),\qquad\text{integral}\ \Rightarrow\ x(t)=-\frac{f(X,t)}{m\omega^2}
$$

Terms with integration constants are unrelated to the high-frequency small oscillation and should be included in $X$. Averaging over one period: $\bar x=0$ and $\overline{f(X,t)}=0$

$$
m\ddot X=-\frac{dV}{dX}-\frac1{m\omega^2}\overline{f\frac{\partial f}{\partial X}}=-\frac{dV_{\text{eff}}}{dX}\qquad\Big(-\frac1{m\omega^2}f=x\Big)
$$

Introduce the effective potential

$$
V_{\text{eff}}(X)=V(X)+\frac1{2m\omega^2}\overline{f^2(X,t)}\qquad\text{(used to describe the average motion of the particle)}
$$

For the three-dimensional form: $-\dfrac1{m\omega^2}\overline{\vec f\cdot\nabla\vec f}$ ($\Leftarrow$ the alternating force provides an average action)

$$
=-\frac1{m\omega^2}\Big(\frac12\nabla\overline{f^2}-\overline{\vec f\times(\nabla\times\vec f)}\Big)\qquad\text{(one more term than in 1D)}
$$

If $\nabla\times\vec f=0$, e.g. $\vec f$ is derived from a potential, we still have

$$
V_{\text{eff}}(\vec r)=V(\vec r)+\frac1{2m\omega^2}\overline{f^2(\vec r,t)}
$$

**Explanation by the theory of rapidly oscillating fields** (the inverted pendulum with a rapidly vibrating suspension point):

$$
\ddot\theta+\omega_0^2(1-4h\cos\omega t)\theta=0,\qquad h=\eta\omega^2/(4g)=\chi\omega^2/4\omega_0^2,\quad \chi=\eta/l
$$

The high-frequency term in the equation is equivalent to

$$
\begin{aligned} &f=4\omega_0^2h\theta\cos\omega t,\qquad \frac{\partial f}{\partial \theta}=4\omega_0^2h\cos\omega t\\ &-\frac1{\omega^2}\overline{f\frac{\partial f}{\partial \theta}}=-\frac1{\omega^2}\cdot8\omega_0^4h^2\theta\\ &\ddot\Theta=-\omega_0^2\Theta-8\frac{\omega_0^4h^2}{\omega^2}\Theta=-\omega_0^2\Theta-\frac12\chi^2\omega^2\Theta \end{aligned}
$$

then $\Omega^2=\omega_0^2+\frac12\chi^2\omega^2$. For the inverted case, $\Omega^2=-\omega_0^2+\frac12\chi^2\omega^2$.

$V(x,y)=\frac12m\omega_0^2(x^2-y^2)$: a **saddle surface**. A rapidly rotating saddle surface $\Rightarrow$

$$
V(x,y,t)=\frac12m\omega_0^2\big[(x^2-y^2)\cos2\omega t+2xy\sin2\omega t\big]
$$

The corresponding force

$$
\vec f=m\omega_0^2\big\{[-x\cos(2\omega t)-y\sin(2\omega t)]\hat x+[y\cos(2\omega t)-x\sin(2\omega t)]\hat y\big\}
$$

then $\overline{f^2}=m^2\omega_0^4(x^2+y^2)$, and the corresponding effective potential

$$
V_{\text{eff}}=\frac{m\omega_0^4}{8\omega^2}(x^2+y^2)+V(X)
$$

(the periodic frequency is $\frac{\omega_0^2}{2\omega}$; there is no external potential field apart from the alternating field, so $V(X)=0$)

In an electrostatic field a charge has no stable equilibrium position. A charge can be trapped with a rotating electric field: the ion trap.

The alternating-field theory above $\to$ the explanation is not perfect. Lagrangian (rotating frame):

$$
L=\frac12m(\dot x^2+\dot y^2)+\frac12m\omega^2(x^2+y^2)+m\omega(x\dot y-y\dot x)-\frac12m\omega_0^2(x^2-y^2)
$$

$$
\begin{cases}\ddot x-2\omega\dot y-(\omega^2-\omega_0^2)x=0\\ \ddot y+2\omega\dot x-(\omega^2+\omega_0^2)y=0\end{cases}
$$

Let $x=Ae^{i\Omega t}$, $y=Be^{i\Omega t}$:

$$
\begin{cases}\big((\Omega^2+\omega^2)-\omega_0^2\big)A+2i\omega\Omega B=0\\ -2i\omega\Omega A+\big[(\Omega^2+\omega^2)+\omega_0^2\big]B=0\end{cases}
$$

Then $\Omega^4-2\omega^2\Omega^2+\omega^4-\omega_0^4=0$ $\Rightarrow\Omega_\pm=\sqrt{\omega^2\pm\omega_0^2}$. When $\omega^2>\omega_0^2$ the ball is stable; otherwise the $e^{i\Omega_-t}$ term in the solution grows exponentially and is unstable. For $\omega>\omega_0$ the motion of the ball is stable. The general solution:

$$
x(t)=Ae^{i\Omega_+t}-\frac{\omega Bi}{\Omega_-}e^{i\Omega_-t},\qquad y(t)=Be^{i\Omega_-t}+\frac{\omega Ai}{\Omega_+}e^{i\Omega_+t}
$$

when $\omega\gg\omega_0$, $\Omega_\pm\approx\omega\pm\dfrac{\omega_0^2}{2\omega}$. Take $B=Ai$

$$
\Rightarrow\ x(t)\approx2A\cos\omega t\cos\frac{\omega_0^2}{2\omega}t,\qquad y(t)\approx-2A\sin\omega t\cos\frac{\omega_0^2}{2\omega}t
$$

In the solution above, the term $-x\frac{d^2V}{dX^2}$ was dropped, which requires $\frac{d^2V}{dX^2}$ to be small. If it is not small, $m\omega_0^2=\dfrac{d^2V}{dX^2}$, and the corresponding equation:

$$
\begin{aligned} &m(\ddot X+\ddot x)=-\frac{dV}{dX}-x\frac{d^2V}{dX^2}+f(X,t)+x\frac{\partial f}{\partial X}\\ &\qquad\downarrow\\ &m\ddot x=-m\omega_0^2x+f(X,t)\qquad\text{（}X\text{ in the equation, treated as constant within a period)}\\ &\qquad\downarrow\\ &\ddot x+\omega_0^2x=F_X(t)/m=f(X,t)/m \end{aligned}
$$

This is the equation of undamped forced oscillation. The solution is $x=-\dfrac{f(X,t)}{m(\omega^2-\omega_0^2)}$, with effective potential:

$$
V_{\text{eff}}=V(X)+\frac1{2m(\omega^2-\omega_0^2)}\overline{f^2(X,t)}
$$

Discussion: for $\omega\gg\omega_0$ it reduces to the original result, i.e. $\omega_0^2=\frac{d^2V}{dX^2}$ is small. For $\omega\sim\omega_0$ resonance occurs, $x$ is no longer small, and the approximation fails! For $0<\omega\ll\omega_0$, $x$ is still small and the approximation still works: $V_{\text{eff}}=V(X)-\dfrac1{2m\omega_0^2}\overline{f^2(X,t)}$.

The effect of a rapidly alternating field is exactly the opposite of the previous one.

If a freely moving charged particle is irradiated by a high-frequency electromagnetic wave: near the center of the beam the electric field is strong $\Rightarrow$ $V_{\text{eff}}=\dfrac1{2m\omega^2}\overline{f^2(X,t)}$, which drives the charged particle away from the beam center.

Irradiating an electrically neutral molecule with the same field is different: the electron in the molecule is also acted on by the positive core of the molecule, so the molecule acts as an **electric dipole** rather than a **point charge**: under suitable conditions $0<\omega\ll\omega_0$. The rapidly alternating field then gives $V_{\text{eff}}=-\dfrac1{2m\omega_0^2}\overline{f^2(X,t)}$: optical tweezers.

![Figure 39](/posts/analytical-mechanics-note/fig_39.png)

*Labels: 距离 = distance, 场强（ = field strength (, 中心 = center, 驱离 = driven away.*

### 6.4　Anharmonic Oscillation

Considering higher-order terms:

$$
V(q)=\frac12kx^2+\underbrace{\frac16V'''\big|_{q=q_0}x^3}_{\text{asymmetric}}+\frac1{24}V''''\big|_{q=q_0}x^4
$$

First write $V=\frac12kx^2+\frac14cx^4$, $c=\dfrac16\dfrac{d^4V}{dq^4}\Big|_{q=q_0}$

$$
\Rightarrow\ \ddot x+\omega_0^2x+\varepsilon x^3=0\qquad\text{Duffing Eq.}\quad \varepsilon=c/m
$$

Nonlinear ODE $\to$ perturbation method: $x=x_0+\varepsilon x_1+\varepsilon^2x_2+\cdots$.

e.g. Solve $x-1-\varepsilon x^3=0$ by perturbation. $x=x_0+x_1\varepsilon+x_2\varepsilon^2+\cdots$, then

$$
(x_0+x_1\varepsilon+x_2\varepsilon^2+\cdots)-1-\varepsilon(x_0+x_1\varepsilon+x_2\varepsilon^2+\cdots)^3=0
$$

$$
\begin{aligned} &x_0-1=0&&x_0=1\\ &(x_1-x_0^3)\varepsilon=0&&x_1=1\qquad\Rightarrow\ x=1+\varepsilon+3\varepsilon^2\\ &(x_2-3x_0^2x_1)\varepsilon^2=0&&x_2=3\\ &(x_3-3x_1^2x_0-3x_0^2x_2)\varepsilon^3=0&&x_3=3+3\times3=12 \end{aligned}
$$

Iterate $x_{i+1}=1+\varepsilon x_i^3$:

$$
\begin{aligned} x_0&=1&&\leftarrow\ \text{take order 0}\\ x_1&=1+\varepsilon x_0^3=1+\varepsilon&&\leftarrow\ \text{take order 1}\\ x_2&=1+\varepsilon(1+\varepsilon)^3=1+\varepsilon+3\varepsilon^2&&\leftarrow\ \text{take order 2}\\ x_3&=1+\varepsilon(1+\varepsilon+3\varepsilon^2)^3=1+\varepsilon+3\varepsilon^2+12\varepsilon^3 \end{aligned}
$$

**Regular perturbation**: a cubic equation has 3 solutions in $\mathbb C$, but the perturbation gives only one; the other solutions depend on $\varepsilon$ very differently: their modulus grows as $\varepsilon$ decreases, so the **singular perturbation method** should be used.

Transform $x$ by $x=\xi/\varepsilon^\mu$, where $\mu>0$ is a parameter to be determined. Substituting into $x-1-\varepsilon x^3=0$:

$$
\frac{\xi}{\varepsilon^\mu}-1-\varepsilon\frac{\xi^3}{\varepsilon^{3\mu}}=0\ \Rightarrow\ \varepsilon^{2\mu-1}\xi-\varepsilon^{3\mu-1}-\xi^3=0
$$

$\xi$ should be freed from the anomalous dependence on $\varepsilon$; the zeroth-order approximation should be a nonzero value independent of $\varepsilon$ $\to\varepsilon^{3\mu-1}\ll\varepsilon^{2\mu-1}$, so $2\mu-1=0$, $\mu=\frac12$

$$
\to\ \xi^3-\xi+\varepsilon^{1/2}=0
$$

Zeroth-order approximate solutions: $\xi=0$, $\xi=\pm1$. $\xi=0$ corresponds to the solution found earlier; $\xi=\pm1$ correspond to the two new solutions (treating $\varepsilon^{1/2}$ as small). Let $\xi=\xi_0+\xi_1\varepsilon^{1/2}+\xi_2\varepsilon+\cdots$:

$$
\begin{aligned} &(\xi_0^3+3\xi_0^2\xi_1\varepsilon^{1/2}+3\xi_0\xi_1^2\varepsilon+3\xi_0^2\xi_2\varepsilon+\cdots)-(\xi_0+\xi_1\varepsilon^{1/2}+\xi_2\varepsilon+\cdots)+\varepsilon^{1/2}=0\\ &(\xi_0^3-\xi_0)+(3\xi_0^2\xi_1-\xi_1+1)\varepsilon^{1/2}+(3\xi_0\xi_1^2+3\xi_0^2\xi_2-\xi_2)\varepsilon+\cdots=0 \end{aligned}
$$

$$
\xi_0=\pm1\ \to\ \xi=\pm1-\frac12\varepsilon^{1/2}\mp\frac38\varepsilon+\cdots\ \Rightarrow\ x=\pm\varepsilon^{-1/2}-\frac12\mp\frac38\varepsilon^{1/2}+\cdots
$$

Solving these two solutions by iteration: one cannot use $\xi_{i+1}=\xi_i^3+\varepsilon^{1/2}$ or $\xi_{i+1}=\sqrt[3]{\xi_i-\varepsilon^{1/2}}$ (convergence is too slow),

$$
\xi_{i+1}=\pm1-\frac12\varepsilon^{1/2}-\frac32(\xi_i\mp1)^2-\frac12(\xi_i\mp1)^3
$$

Now solve the anharmonic oscillation equation by the perturbation method

Initial conditions: $\ddot x+\omega_0^2x+\varepsilon x^3=0$, $x(t)=x_0(t)+x_1(t)\varepsilon+\cdots$

$$
(\ddot x_0+\ddot x_1\varepsilon+\cdots)+\omega_0^2(x_0+x_1\varepsilon+\cdots)+\varepsilon(x_0+x_1\varepsilon+\cdots)^3=0
$$

$$
\ddot x_0+\omega_0^2x_0=0,\qquad \ddot x_1+\omega_0^2x_1+x_0^3=0
$$

Expand the initial conditions in $\varepsilon$ as well:

$$
x(0)=\underbrace{x_0(0)}_{x_0(t)\text{ initial conditions}}+\underbrace{x_1(0)\varepsilon}_{x_1(t)\text{ initial conditions}}+\cdots=A,\qquad \dot x(0)=\dot x_0(0)+\dot x_1(0)\varepsilon+\cdots=0
$$

Then $x_0(t)=A\cos\omega_0t$. Then from $\cos^3\theta=\frac14\cos3\theta+\frac34\cos\theta$

$$
\ddot x_1(t)+\omega_0^2x_1(t)=-\frac{A^3}{4}(\cos3\omega_0t+3\cos\omega_0t)
$$

From the initial conditions we can solve

$$
x_1(t)=\frac{1}{32\omega_0^2}(\cos3\omega_0t-\cos\omega_0t)-\underbrace{\frac{3}{8\omega_0}t\sin\omega_0t}_{\text{resonance (apparent cause)}}
$$

Then $x(t)\approx x_0(t)+x_1(t)\varepsilon$.

For sufficiently large $t$, $\varepsilon t$ may not be small $\Rightarrow$ **secular term**. But energy is conserved, so this appearance is a problem of the method. The frequency of an anharmonic oscillation depends on the amplitude, and $\omega_0$ cannot be assumed unchanged.

We can assume $\omega$ is a function of $\varepsilon$ and expand it in $\varepsilon$

$$
\lambda=\omega^2=\lambda_0+\lambda_1\varepsilon+\lambda_2\varepsilon^2+\cdots
$$

Let $\tau=\omega t\ \Rightarrow\ \lambda x''+\omega_0^2x+\varepsilon x^3=0$, initial conditions $x(0)=A$, $\omega x'(0)=0$. Now $x=x(\tau)$, $\tau=\omega t$, and $x''$ acquires an extra factor $\omega^2=\lambda$.

$$
x(\tau)=x_0(\tau)+x_1(\tau)\varepsilon+x_2(\tau)\varepsilon^2+\cdots
$$

$$
\begin{aligned} \Rightarrow\ &(\lambda_0+\lambda_1\varepsilon+\lambda_2\varepsilon^2+\cdots)(\ddot x_0+\ddot x_1\varepsilon+\ddot x_2\varepsilon^2+\cdots)\\ &+\omega_0^2(x_0+x_1\varepsilon+x_2\varepsilon^2+\cdots)+\varepsilon(x_0+x_1\varepsilon+x_2\varepsilon^2+\cdots)^3=0 \end{aligned}
$$

$$
\begin{cases}\lambda_0\ddot x_0+\omega_0^2x_0=0\\ \lambda_1\ddot x_0+\lambda_0\ddot x_1+\omega_0^2x_1+x_0^3=0\\ \lambda_0\ddot x_2+\lambda_1\ddot x_1+\lambda_2\ddot x_0+\omega_0^2x_2+3x_0^2x_1=0\end{cases}
$$

Expand the initial conditions accordingly: from $x|_{t=0}=A\Rightarrow x_0(0)=A$, $x_i(0)=0$; from $\omega\dot x|_{t=0}=0$,

$$
\omega=\sqrt\lambda=\sqrt{\lambda_0}\Big\{1+\frac12\frac{\lambda_1}{\lambda_0}\varepsilon+\frac12\Big[\frac{\lambda_2}{\lambda_0}-\frac14\Big(\frac{\lambda_1}{\lambda_0}\Big)^2\Big]\varepsilon^2+\cdots\Big\}
$$

$$
\omega=\omega_0+\omega_1\varepsilon+\omega_2\varepsilon^2+\cdots
$$

With this, the initial condition $\omega x'(0)=0$ gives

$$
(\omega_0+\omega_1\varepsilon+\omega_2\varepsilon^2+\cdots)\big[x_0'(0)+x_1'(0)\varepsilon+x_2'(0)\varepsilon^2+\cdots\big]=0
$$

Finally we obtain $x_i'(0)=0$. Now we know $x_0(0)=A$, $x_0'(0)=0$; $x_1(0)=0$, $x_1'(0)=0$; $x_2(0)=0$, $x_2'(0)=0$.

Determine the boundary conditions order by order:

$$
\begin{cases}\lambda_0\ddot x_0+\omega_0^2x_0=0\\ \lambda_1\ddot x_0+\lambda_0\ddot x_1+\omega_0^2x_1+x_0^3=0\\ \lambda_0\ddot x_2+\lambda_1\ddot x_1+\lambda_2\ddot x_0+\omega_0^2x_2+3x_0^2x_1=0\end{cases}
$$

$$
x_0(\tau)=A\cos\frac{\omega_0}{\sqrt{\lambda_0}}\tau=A\cos\tau
$$

Let $\lambda_0=\omega_0^2$ (a choice made here) and substitute into the $x_1$ equation $\lambda_0\ddot x_1+\omega_0^2x_1=-\lambda_1\ddot x_0-x_0^3$:

$$
\underbrace{x_1''+x_1}_{\text{homogeneous solution }\cos\tau}=\underbrace{\Big(\frac{\lambda_1A}{\omega_0^2}-\frac{3A^3}{4\omega_0^2}\Big)\cos\tau}_{\text{resonance occurs}}-\frac{A^3}{4\omega_0^2}\cos3\tau
$$

$\to$ resonance occurs and secular terms appear; this method is used to remove the effect of secular terms. To eliminate the resonant term, let

$$
\boxed{\lambda_1=\frac34A^2}\qquad\text{solve for the first frequency term}
$$

Then we solve $x_1(\tau)=\dfrac{A^3}{32\omega_0^2}(\cos3\tau-\cos\tau)$. The $\tau$ already contains $\omega t$, with the $\varepsilon$-dependent correction of $\omega$.

Substituting again into the equation for $x_2$: $\lambda_0\ddot x_2+\lambda_1\ddot x_1+\lambda_2\ddot x_0+\omega_0^2x_2+3x_0^2x_1=0$

$$
\Downarrow\quad x_2''+x_2=\Big(\frac{\lambda_2A}{\omega_0^2}+\frac{3A^5}{128\omega_0^4}\Big)\cos\tau+\frac{3A^5}{16\omega_0^4}\cos3\tau-\frac{3A^5}{128\omega_0^4}\cos5\tau
$$

Similarly, to avoid the resonant term: $\lambda_2=-\dfrac{3A^4}{128\omega_0^2}$,

$$
x_2(\tau)=\frac{A^5}{1024\omega_0^4}(\cos5\tau-24\cos3\tau+23\cos\tau)
$$

Then

$$
\omega^2=\omega_0^2\Big(1+\frac{3A^2}{4\omega_0^2}\varepsilon-\frac{3A^4}{128\omega_0^4}\varepsilon^2+\cdots\Big)
$$

$$
\begin{aligned} x(t)=&\Big(1-\frac{A^2}{32\omega_0^2}\varepsilon+\frac{23A^4}{1024\omega_0^4}\varepsilon^2+\cdots\Big)A\cos\underbrace{\omega t}_{\tau} +\varepsilon\Big(\frac{A^2}{32\omega_0^2}-\frac{24A^4}{1024\omega_0^4}\varepsilon+\cdots\Big)A\cos3\omega t\\ &+\varepsilon^2\Big(\frac{A^4}{1024\omega_0^4}+\cdots\Big)A\cos5\omega t+\cdots \end{aligned}
$$

**Summary**: the oscillation frequency $\omega$ depends on the amplitude and $\varepsilon$, and terms with frequencies $\omega$, $3\omega$, $5\omega$, $\cdots$ appear. When using the perturbation method, the series should converge quickly, i.e. $|\varepsilon A^2/\omega_0^2|<1$.

e.g. **Keplerian motion of a relativistic particle**.

Lagrangian

$$
L=-mc^2\sqrt{1-\Big(\frac vc\Big)^2}+\frac kr=-mc\sqrt{c^2-\dot r^2-r^2\dot\varphi^2}+\frac kr
$$

$\varphi$ is a cyclic coordinate:

$$
l=\frac{\partial L}{\partial \dot\varphi}=\frac{mcr^2\dot\varphi}{\sqrt{c^2-\dot r^2-r^2\dot\varphi^2}}\quad\text{conserved}\qquad\Rightarrow\ \dot\varphi=\frac{l}{mr^2}\frac{\sqrt{1-\dot r^2/c^2}}{\sqrt{1+\frac{l^2}{m^2c^2r^2}}}
$$

Routhian

$$
R=mc^2\sqrt{\Big(1+\frac{l^2}{m^2c^2r^2}\Big)\Big(1-\frac{\dot r^2}{c^2}\Big)}-\frac kr
$$

Further, let us derive the equation of motion:

$$
\frac{\partial R}{\partial \dot r}=-m\dot r\frac{\sqrt{1+\frac{l^2}{m^2c^2r^2}}}{\sqrt{1-\frac{\dot r^2}{c^2}}}
$$

Let $u=1/r$, $\frac{\partial R}{\partial \dot r}=lu'$,

$$
\begin{aligned} &\frac{d}{dt}\Big(\frac{\partial R}{\partial \dot r}\Big)=\frac{l^2u^2u''}{m}\sqrt{\frac{1-\dot r^2/c^2}{1+\frac{l^2u^2}{m^2c^2}}},\qquad \frac{\partial R}{\partial r}=-\frac{l^2u^2}{m}\sqrt{\frac{1-\dot r^2/c^2}{1+l^2u^2/m^2c^2}}+ku^2\\ \Rightarrow\ &\frac{l^2u^2}{m}(u''+u)\sqrt{\frac{1-\dot r^2/c^2}{1+l^2u^2/m^2c^2}}=ku^2 \end{aligned}
$$

Under the condition of small eccentricity $|\dot r/c|\ll1$, the corresponding terms in the square root can be dropped, then

$$
u''+u=\frac{mk}{l^2}+\frac{ku^2}{2mc^2}
$$

**Relativistic correction to the Binet equation**: equivalent to adding a correction term $V(r)=-\dfrac{kl^2}{6m^2c^2r^3}$ to the non-relativistic case.

Take $\boxed{p=\dfrac{l^2}{mk}}$, $\boxed{\varepsilon=\dfrac{k}{2mc^2}}$, and we have

$$
u''+u-\varepsilon u^2=1/p\qquad\text{(anharmonic oscillation equation with an inhomogeneous term)}
$$

Let $\tau=\omega\varphi$, $\lambda=\omega^2=\lambda_0+\lambda_1\varepsilon+\lambda_2\varepsilon^2+\cdots$, $u=u_0+\varepsilon u_1+\varepsilon^2u_2$, and we get

$$
\begin{aligned} &\Big(\frac{d^2u_0}{d\tau^2}+u_0-\frac1p\Big)+\Big(\frac{d^2u_1}{d\tau^2}+u_1-u_0^2+\lambda_1\frac{d^2u_0}{d\tau^2}\Big)\varepsilon\\ &+\Big(\frac{d^2u_2}{d\tau^2}+u_2-2u_0u_1+\lambda_1\frac{d^2u_1}{d\tau^2}+\lambda_2\frac{d^2u_0}{d\tau^2}\Big)\varepsilon^2=0 \end{aligned}
$$

Let the initial state be at perihelion, so $u_0(0)=(1+e_0)/p$, where $e_0$ is the eccentricity of the unperturbed system. We immediately have

$$
\boxed{u_0(\tau)=(1+e_0\cos\tau)/p}\qquad\text{（}e_0\text{ equivalent to the initial amplitude)}
$$

Next solve for $u_1$, which satisfies

$$
\frac{d^2u_1}{d\tau^2}+u_1=u_0^2-\lambda_1\frac{d^2u_0}{d\tau^2}=\frac{2+e_0^2}{2p^2}+\frac{e_0}{p}\Big(\lambda_1+\frac2p\Big)\cos\tau+\frac{e_0^2}{2p^2}\cos2\tau
$$

$\lambda_1=-\dfrac2p$: removing the resonance. From the initial conditions

$$
u(0)=u_0,\ \ \frac{du}{d\varphi}\Big|_{\varphi=0}=0\ \Rightarrow\ \begin{cases}u(\tau=0)=u_0\\ \omega u'(\tau=0)=0\end{cases}\ \to\ \begin{cases}u_0(0)=u_0,& u_0'(0)=0\\ u_1(0)=0,& u_1'(0)=0\\ \quad\vdots&\quad\vdots\end{cases}
$$

$$
u_1=\frac{2+e_0^2}{2p^2}-\frac{(6+2e_0^2)\cos\tau+e_0^2\cos2\tau}{6p^2}
$$

The solution (first-order approximation of $u$) is

$$
u=\frac1p\Big[1+\frac{l^2(2+e_0^2)}{4m^2c^2p^2}\Big]+\frac1p\Big[e_0-\frac{l^2(3+e_0^2)}{6m^2c^2p^2}\Big]\cos\tau-\underbrace{\frac{l^2e_0^2}{12m^2c^2p^3}\cos2\tau}_{\text{harmonic terms appear}}
$$

Change of eccentricity:

$$
e=\Big[e_0-\frac{l^2(3+e_0^2)}{6m^2c^2p^2}\Big]\Big/\Big[1+\frac{l^2(2+e_0^2)}{4m^2c^2p^2}\Big]\approx e_0-\frac{k^2}{12c^2l^2}(6+6e_0+2e_0^2+3e_0^3)
$$

From $\omega\approx\underbrace{1}_{\omega_0}\underbrace{-\frac{k^2}{2c^2l^2}}_{\omega_1\varepsilon}$ ($\lambda_1=-\frac2p$) there is precession, with precession angle $\Delta\varphi=\pi k^2/c^2l^2$.

**Method of multiple scales**

The Duffing equation with weak damping

$$
\begin{cases}\ddot x+2\beta\dot x+\omega_0^2x+\varepsilon x^3=0\\ x(0)=A,\quad\dot x(0)=0\end{cases}
$$

$\beta,\varepsilon$ are both small and can be treated uniformly as perturbations:

$$
\ddot x+\omega_0^2x+\mu(2\beta\dot x+\varepsilon x^3)=0\qquad(\mu=1\ \text{i.e. the original equation})
$$

Expand the solution of the equation as a power series in $\mu$. Effect of damping: the solution consists of damped decay and periodic oscillation. Introduce two scales:

$$
\begin{cases}\dfrac{d\tau_1}{dt}=\alpha(\tau_2,\mu)=\underbrace{\alpha_1(\tau_2)\mu+\alpha_2(\tau_2)\mu^2+\cdots}_{\text{decay scale}}\\[2ex] \dfrac{d\tau_2}{dt}=\omega(\tau_1,\mu)=\underbrace{\omega_0(\tau_1)+\omega_1(\tau_1)\mu+\omega_2(\tau_1)\mu^2+\cdots}_{\text{period scale}}\end{cases}
$$

(the "constants" inside can be functions of $\tau_2$)

Method of multiple scales: treat $x$ as a function of $\tau_1,\tau_2$, and we have

$$
\begin{aligned} \frac{dx}{dt}&=\alpha\frac{\partial x}{\partial \tau_1}+\omega\frac{\partial x}{\partial \tau_2}\\ \frac{d^2x}{dt^2}&=\alpha^2\frac{\partial^2x}{\partial\tau_1^2}+2\alpha\omega\frac{\partial^2x}{\partial\tau_1\partial\tau_2}+\omega^2\frac{\partial^2x}{\partial\tau_2^2}+\omega\frac{\partial \alpha}{\partial \tau_2}\frac{\partial x}{\partial \tau_1}+\alpha\frac{\partial \omega}{\partial \tau_1}\frac{\partial x}{\partial \tau_2} \end{aligned}
$$

Substitute into the equation $\ddot x+\omega_0^2x+\mu(2\beta\dot x+\varepsilon x^3)=0$. By the perturbation method, expand in a power series in $\mu$:

![Figure 61](/posts/analytical-mechanics-note/fig_61.png)

For the **zeroth-order terms** in $\mu$, we have

$$
\begin{cases}\omega_0^2\dfrac{\partial^2x_0}{\partial\tau_2^2}+\omega_0^2x_0=0\\[1ex] x_0\big|_{\tau_1=\tau_2=0}=A,\quad \frac{\partial x_0}{\partial \tau_2}\Big|_{\tau_1=\tau_2=0}=0\end{cases}
$$

The corresponding solution is $x_0=C(\tau_1)\cos\tau_2$, $C(0)=A$.

- $\tau_1$ is like $\alpha t$ in $e^{\alpha t}$. $\alpha=\dfrac{d\tau_1}{dt}$ is the decay scale, $\alpha\sim\mu$, because the damping is weak.

- $\omega=\dfrac{d\tau_2}{dt}$ is the period scale, and $\omega$ is at lowest of order 0, $\mu^0$. $\tau_2$ is like $\omega t$ in $e^{i\omega t}$.

Then the **first-order approximation** is obtained from the first-order terms in $\mu$ ($x_0+x_1\mu+\cdots$ first order; $\alpha=\alpha_1\mu+\cdots$ first order; $\mu[\cdots]$ already carries a factor $\mu$):

![Figure 62](/posts/analytical-mechanics-note/fig_62.png)

*Labels: 初条件的一阶项 = first-order term of the initial conditions.*

where

![Figure 63](/posts/analytical-mechanics-note/fig_63.png)

Both brackets on the right side of the first-order equation may contain **resonant terms**:

$$
-\Big(\omega_0\frac{\partial \alpha_1}{\partial \tau_2}\underbrace{\frac{\partial x_0}{\partial \tau_1}}_{\omega\text{ frequency terms}}+\underbrace{2\alpha_1\frac{\partial^2x_0}{\partial\tau_1\partial\tau_2}+2\beta\frac{\partial x_0}{\partial \tau_2}}_{\omega\text{ frequency terms}}\Big)-\Big(2\omega_0\omega_1\frac{\partial^2x_0}{\partial\tau_2^2}+\underbrace{\varepsilon x_0^3}_{\cos^3\tau_2\text{ also contains resonant terms}}\Big)
$$

The first bracket removes its resonance, and the second bracket removes its resonance.

Choose parameters and eliminate the resonance: let

$$
\frac{\partial \alpha_1}{\partial \tau_2}=0,\qquad \alpha_1\frac{\partial x_0}{\partial \tau_1}+\beta x_0=0\ \Rightarrow\ \alpha_1=\beta\ \ \text{ and }\ \ C(\tau_1)=Ae^{-\tau_1}
$$

$$
\omega_1=3\varepsilon C^2/8\omega_0=3\varepsilon A^2e^{-2\tau_1}/(8\omega_0)\qquad\Big(\cos^3\theta=\frac34\cos\theta+\frac14\cos3\theta\Big)
$$

Finally we obtain the boundary-value problem satisfied by $x_1$:

$$
\begin{cases}\partial^2x_1/\partial\tau_2^2+x_1=-\dfrac{\varepsilon C^3}{4}\cos3\tau_2\qquad\text{(from the only }\varepsilon x_0^3\text{）}\\[1ex] x_1\big|_{\tau_1=\tau_2=0}=0,\qquad \frac{\partial x_1}{\partial \tau_2}\Big|_{\tau_1=\tau_2=0}=\beta A/\omega_0\qquad\text{(the rest is known)}\end{cases}
$$

We get

$$
x_1=\frac{\varepsilon A^3}{32}e^{-3\tau_1}(\cos3\tau_2-\cos\tau_2)+C_1(\tau_1)\sin\tau_2
$$

$C_1(0)=\beta A/\omega_0$; the specific form of $C_1(\tau_1)$ is determined by higher-order equations.

### 6.5　Forced Anharmonic Oscillation and Its Resonance

The Duffing equation with damping & a driving force

$$
\ddot x+2\beta\dot x+\omega_0^2x+\varepsilon x^3=H\cos\omega t
$$

The frequency of the steady oscillation is determined by the driving force, so $\omega$ is independent of $\varepsilon$. When $\omega$ is far from the resonance peak, the perturbation method can be used:

$$
x(t)=x_0(t)+x_1(t)\varepsilon+x_2(t)\varepsilon^2+\cdots
$$

But when $\omega$ is close to the resonance peak, one cannot simply expand in $\varepsilon$

$$
x(t)=\underbrace{x_r(t)}_{\substack{\text{resonant term}\\ \text{perturbation theory cannot be used}}}+\underbrace{x_{nr}(t)}_{\substack{\text{non-resonant term}\\ \text{consists mainly of harmonic components}}}
$$

(non-resonant terms are small compared with resonant terms)

$$
x_{nr}(t)=x_1(t)\varepsilon+x_2(t)\varepsilon^2+\cdots
$$

$$
\underbrace{(\ddot x_r+2\beta\dot x_r+\omega_0^2x_r+\varepsilon x_r^3-H\cos\omega t)}_{\text{resonant part}}+\underbrace{\big[\ddot x_{nr}+2\beta\dot x_{nr}+\omega_0^2x_{nr}+\varepsilon(3x_r^2x_{nr}+3x_rx_{nr}^2+x_{nr}^3)\big]}_{\text{perturbation part}}=0
$$

First solve for the resonant term

$$
\ddot x_r+2\beta\dot x_r+\omega_0^2x_r+\varepsilon x_r^3=H\cos\omega t\qquad\text{(resonant part)}
$$

By analogy with forced harmonic oscillation, the solution can be written as $x_r(t)=A_0\cos(\omega t-\varphi)$. From

$$
\varepsilon x_r^3=\frac{\varepsilon A_0^3}{4}\big[3\cos(\omega t-\varphi)+\cos3(\omega t-\varphi)\big]
$$

Temporarily ignoring the 3rd-harmonic term, substitute into the equation (complex form)

$$
\Big[\Big(\omega_0^2-\omega^2+\frac{3\varepsilon A_0^2}{4}\Big)+2i\omega\beta\Big]A_0e^{i\omega t}=He^{i(\omega t+\varphi)}
$$

$$
\Rightarrow\ A_0=\frac{H}{\sqrt{(\omega_0^2-\omega^2+3\varepsilon A_0^2/4)^2+4\omega^2\beta^2}},\qquad \tan\varphi=\frac{2\omega\beta}{\omega_0^2-\omega^2+3\varepsilon A_0^2/4}
$$

Then the relation between $A_0$ and the driving force is not as simple as in forced harmonic oscillation, but satisfies an **implicit equation**. This is a cubic equation in $A_0$ $\to$ 3 solutions, and the phase also depends on $A_0$.

![Figure 40](/posts/analytical-mechanics-note/fig_40.png)

Compared with the forced motion of a harmonic oscillator, the resonance peak leans to the right. Over some range, one $\omega$ corresponds to three $A$. After $\omega$ passes the turning point, the amplitude suddenly drops: hysteresis.

Next, write out the **equation for $x_1$** ($x_{nr}(t)=x_1(t)\varepsilon+\cdots$). The 3rd-harmonic term in $x_{nr}$ is also first order in $\varepsilon$:

$$
\ddot x_1+2\beta\dot x_1+\omega_0^2x_1=-\frac{A_0^3}{4}\cos3(\omega t-\varphi)
$$

Let $x_1=A_1\cos(3\omega t-\varphi_1)$ to get a similar forced-oscillation solution

$$
A_1=\frac{A_0^3}{4\sqrt{(\omega_0^2-9\omega^2)^2+36\omega^2\beta^2}},\qquad \tan(\varphi_1-3\varphi)=\frac{6\omega\beta}{\omega_0^2-9\omega^2}
$$

One can go on to higher-order terms; if $\omega\ll\omega_0$, some harmonic may be closer to the resonance peak, but since it is a higher-order term, the amplitude will not be large.

### 6.6　Small Oscillations of Mechanical Systems with Many Degrees of Freedom

Many degrees of freedom: $L=\dfrac12\displaystyle\sum_{i,j=1}^f(m_{ij}\dot x_i\dot x_j-k_{ij}x_ix_j)$. Equations of motion:

$$
\sum_{j=1}^f(m_{ij}\ddot x_j+k_{ij}x_j)=0\qquad(i=1,2,\dots,f)
$$

Trial solution $x_i=A_ie^{i(\omega t+\varphi)}$

$$
\Rightarrow\ \sum_{j=1}^f(k_{ij}-\omega^2m_{ij})A_j=0,\qquad (\mathbf K-\omega^2\mathbf M)\vec A=\vec0
$$

For a nonzero solution $\vec A$ $\Rightarrow\det(\mathbf K-\omega^2\mathbf M)=0$.

$\mathbf K,\mathbf M$ are **real symmetric matrices**. Recall $k_{ij}=\dfrac{\partial^2V}{\partial q_i\partial q_j}$, $m_{ij}=\dfrac{\partial^2T}{\partial\dot q_i\partial\dot q_j}$ (ideal system).

A real symmetric matrix of order $n$ has $n$ real eigenvalues (counting multiplicity) and $n$ independent, mutually orthogonal real eigenvectors. For repeated eigenvalues $\to$ Gram–Schmidt orthogonalization.

For this problem $(\mathbf K-\omega^2\mathbf M)\vec A=0$, use an orthogonal matrix $O$ s.t. $\tilde OMO=\mathrm{Diag}[\lambda_1,\dots,\lambda_n]$. Let

$$
O'=O\,\mathrm{Diag}\Big[\frac1{\sqrt{\lambda_1}},\dots,\frac1{\sqrt{\lambda_n}}\Big],\qquad K'=\tilde O'KO'
$$

Then $K'$ is still a symmetric matrix. Finally the equation becomes $K'A'=\omega^2A'$:

$$
(K-\omega^2M)A=0,\qquad (\tilde O'KO')(\tilde O'AO')-\omega^2(\tilde O'MO')(\tilde O'AO')=0
$$

$$
\left.\begin{aligned}A'&=\tilde O'AO'\\ K'&=\tilde O'KO'\\ \tilde O'&=O\Lambda\end{aligned}\right\}\quad \begin{aligned}\tilde O'MO'&=\tilde\Lambda\tilde OMO\Lambda\\&=\tilde\Lambda\,\mathrm{Diag}(\lambda_1,\dots,\lambda_n)\Lambda\\&=I\end{aligned} \qquad \Lambda=\mathrm{diag}\Big(\frac1{\sqrt{\lambda_1}},\dots,\frac1{\sqrt{\lambda_n}}\Big)
$$

then $(K'-\omega^2I)A'=0$: $\omega^2$ is an eigenvalue of $K'$.

$$
K'=\tilde O'KO',\qquad O'=O\Lambda,\qquad \Lambda=\mathrm{diag}(1/\sqrt{\lambda_i}),\qquad \tilde OMO=\mathrm{diag}(\lambda_i)
$$

**20201223**: Separation of variables for the Hamilton–Jacobi equation:

$$
S(q,\beta,t)=W(q)-Et+C,\qquad W(q)=\sum_{k=1}^fW_k(q_k)\qquad\text{(completely separated as a whole)}
$$

**20201225**: Kepler + perturbation.

Old generalized coordinates: ; $r$; $\varphi$.

Momenta: ; $p_r$; $p_\varphi$.

New generalized coordinates: ; $-t_0$; $\varphi_0$.

New generalized momenta: ; $E$; $l$.

Canonical transformation, one of them: $r=\dfrac{p}{1+e\cos(\varphi-\varphi_0)}$

The perturbation $H'=V'$, then

$$
\bar H'=-\frac h\tau\underbrace{\int_0^\tau\frac{dt}{r^n}}_{\text{average over one period}}\qquad\text{using }\ mr^2\dot\varphi=l,\quad dt=\frac{mr^2d\varphi}{l}
$$

Substituting the expression for $r$ into

$$
\bar H'=-\frac{m^{n-1}k^{n-2}h}{l^{2n-3}\tau}\int_0^{2\pi}[1+e\cos(\varphi-\varphi_0)]^{n-2}d\varphi
$$

$$
\tau=\frac{mp^2}{l}\int_0^{2\pi}\frac{d\varphi}{[1+e\cos(\varphi-\varphi_0)]^2}=\frac{2\pi mp^2}{l(1-e^2)^{3/2}}=\frac{2\pi km^2}{(-2mE)^{3/2}}
$$

$\tau$ is a function of $E$ only.

## References

1.  沈惠川，李书民. *经典力学*. 合肥：中国科学技术大学出版社，2006. 

2.  朗道（L. D. Landau），栗弗席兹（E. M. Lifshitz）. *力学*（理论物理学教程 第一卷）. 北京：高等教育出版社. 

3.  H. Goldstein, C. Poole and J. Safko. *Classical Mechanics*, 3rd ed. Addison-Wesley, 2002.
