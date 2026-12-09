---
title: "😶Mathematical Physics Equations Note (2) | Separation of Variables, Spherical Functions, Cylindrical Functions"
date: 2021-01-14T23:27:17+08:00
draft: false
math: true
tags: ["Mathematical Physics", "Differential Equations", "Special Functions", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Finally done with Mathematical Physics, and this noob 🐔 gets to start winter break.

<!--more-->

Back home I slipped straight into my comfort zone and can't get out. I mustn't slack off!

Hope I won't let myself down over the break～TAT

**Handwritten original (PDF):** [mathphys_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/mathphys_02/mathphys_02_handwritten.pdf)

**LaTeX typeset version (PDF):** [mathphys_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/mathphys_02/mathphys_02_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/344393525>

---

## Chap. 6　Separation of Variables

## 6.1　Introduction

**First-order linear PDE.** Given a (boundary) curve $\gamma:\ \big(x=x(t),\ y=y(t)\big)$, for a (function) $u=u(x,y)$ we have

$$
\begin{cases} a(x,y,u)\,\dfrac{\partial u}{\partial x}+b(x,y,u)\,\dfrac{\partial u}{\partial y}=c(x,y,u) & \text{(1)}\\[8pt] u\big|_\gamma=u\big(x(t),y(t)\big)=z(t) & \text{(2)} \end{cases}
$$

On the curve $\gamma$, $u$ varies according to $z(t)$.

We want the surface $z=u(x,y)$, with $z$ standing in for $u$.

**Sol.** Let

$$
d\lambda=\frac{dx}{a}=\frac{dy}{b}=\frac{dz}{c},
$$

then

$$
\frac{dx}{d\lambda}\frac{\partial z}{\partial x}+\frac{dy}{d\lambda}\frac{\partial z}{\partial y}=\frac{dz}{d\lambda},
$$

similar to the multivariable chain rule. Thus the curves, parametrized by $\lambda$, that satisfy

$$
d\lambda=\frac{dx}{a}=\frac{dy}{b}=\frac{dz}{c}
$$

are bound to satisfy (1). Then we get the curves

$$
x=x^*(\lambda,C_1,C_2,C_3),\qquad y=y^*(\lambda,C_1,C_2,C_3),\qquad z=z^*(\lambda,C_1,C_2,C_3),
$$

$C_1,C_2,C_3$ are the three undetermined "constants" left after integration.

We want $u|_\gamma=z(t)$ to be one particular branch among this family of $\lambda$ (say, at $\lambda=0$ the curve above is $\gamma$); substituting gives

$$
C_1=C_1(t),\qquad C_2=C_2(t),\qquad C_3=C_3(t),
$$

which becomes

$$
x=x^*\big(\lambda,C_1(t),\cdots,C_3(t)\big),\quad \cdots
$$

![Figure 1](/posts/mathematical-physics-equations-note-2/fig_1.png)

*Labels: 曲线 = curve.*

that is,

$$
\begin{cases} x=X(\lambda,t)\\ y=Y(\lambda,t)\\ z=Z(\lambda,t)\end{cases}
$$

This gives a parametric surface, i.e. the parametric form of the surface $z=u(x,y)$. Then just eliminate $\lambda,t$:

$$
z=Z\big(\Lambda(x,y),T(x,y)\big)=u(x,y).
$$

**Existence & uniqueness:** a regular transformation $(x,y)\leftrightarrow(\lambda,t)$, i.e. the Jacobian determinant

$$
J=\begin{vmatrix}\dfrac{\partial x}{\partial t}&\dfrac{\partial y}{\partial t}\\[8pt]\dfrac{\partial x}{\partial\lambda}&\dfrac{\partial y}{\partial\lambda}\end{vmatrix} =\begin{vmatrix}x'(t)&y'(t)\\ a\big(x(t),\cdots\big)&b\big(x(t),\cdots\big)\end{vmatrix}\neq0 .
$$

**PDEs of order $\geq2$**

$$
\left.\begin{array}{r} \left.\begin{array}{l}\text{PDE}\\ \text{boundary conditions}\end{array}\right\}\ \text{general solution (with superposition coefficients)}\\[10pt] \text{determining conditions (initial conditions)} \end{array}\right\}\ \text{particular solution}
$$

## 6.2　Free Vibration of a String with Fixed Ends

$$
\begin{cases} \dfrac{\partial^2u}{\partial t^2}-a^2\dfrac{\partial^2u}{\partial x^2}=0 & \text{equation}\\[8pt] u|_{x=0}=0,\quad u|_{x=l}=0 & \text{boundary conditions}\\[4pt] u|_{t=0}=\phi(x),\quad \dfrac{\partial u}{\partial t}\Big|_{t=0}=\psi(x) & \text{initial conditions} \end{cases}
$$

We look for particular solutions of separated form

$$
u(x,t)=X(x)T(t).
$$

Substituting gives

$$
\frac{X''(x)}{X(x)}=\frac{1}{a^2}\frac{T''(t)}{T(t)} .
$$

LHS $\Rightarrow$ independent of $t$, RHS $\Rightarrow$ independent of $x$,

$$
\Rightarrow\ \frac{X''(x)}{X(x)}=\frac{1}{a^2}\frac{T''(t)}{T(t)}=-\lambda=\text{const.}.
$$

$\Rightarrow$ boundary conditions

$$
\left.\begin{array}{l}X(0)T(t)=0\\ X(l)T(t)=0\end{array}\right\}\ \overset{\ T(t)\neq0\ }{\Longrightarrow}\ X(0)=X(l)=0 .
$$

**The initial conditions cannot be used for the separation of variables.** From

$$
\begin{cases} X(0)=X(l)=0\\[2pt] \dfrac{X''(x)}{X(x)}=\dfrac{1}{a^2}\dfrac{T''(t)}{T(t)}=-\lambda\end{cases} \qquad\text{we get}\qquad \lambda_n=\Big(\frac{n\pi}{l}\Big)^2 .
$$

Only specific $\lambda$ work; such a set $\{\lambda_n\}$ is called the **eigenvalues**.

> **[Summary: Separation of Variables]**
>
> - Goal: a nonzero solution of separated form $u(x,t)=X(x)T(t)$;
>
> - Result: the ODEs satisfied by $X(x)$, $T(t)$
> 
> $$X''+\lambda X=0,\quad X(0)=X(l)=0;\qquad T''+\lambda a^2T=0 ;$$
> 
> - Condition: the PDE and the boundary conditions are **homogeneous**.

This reduces to solving

$$
X''+\lambda X=0,\qquad X(0)=X(l)=0\ \ \text{(a pair of homogeneous boundary conditions)}.
$$

Solving for the specific $\lambda$ $\Rightarrow$ an ODE boundary-value problem for $X(x)$, i.e. an **eigenvalue problem**.

- $\lambda=0$: only the zero solution $\Rightarrow$ $\lambda=0$ is not an eigenvalue;

- $\lambda\neq0$: general solution $A\sin\sqrt\lambda x+B\cos\sqrt\lambda x$.

Adding the boundary conditions:

$$
\lambda_n=\Big(\frac{n\pi}{l}\Big)^2\ \text{: eigenvalue},\qquad X_n(x)=\sin\frac{n\pi}{l}x\ \text{: eigenfunction}.
$$

Here $X_n$ is called an **eigenfunction**.

**Particular and general solutions.** For each $\lambda_n$, $T''+a^2\lambda_nT=0$, which gives

$$
T_n(t)=C_n\sin\frac{n\pi}{l}at+D_n\cos\frac{n\pi}{l}at\qquad\Big(=\tilde C_n\,e^{i\frac{n\pi a}{l}t}\Big).
$$

The particular solution:

$$
u_n(x,t)=\tilde C_n\,e^{in\omega t}\sin n\omega\frac{x}{a} .
$$

A single particular solution: boundary conditions; initial values (not necessarily satisfied).

Superpose the particular solutions so that the initial conditions are satisfied:

$$
u(x,t)=\sum_{n=1}^{\infty}\Big(C_n\sin\frac{n\pi}{l}at+D_n\cos\frac{n\pi}{l}at\Big)\sin\frac{n\pi}{l}x ,
$$

the general solution (satisfying the boundary conditions). Requiring it to satisfy the initial values:

$$
\sum_{n=1}^\infty D_n\sin\frac{n\pi x}{l}=\phi(x),\qquad \sum_{n=1}^\infty C_n\frac{n\pi a}{l}\sin\frac{n\pi x}{l}=\psi(x).
$$

Fixing the coefficients: orthogonality of the eigenfunctions

$$
\int_0^lX_n(x)X_m(x)\,dx=0,\qquad n\neq m .
$$

then

$$
\int_0^l\phi(x)\sin\frac{m\pi x}{l}\,dx=D_m\int_0^l\sin^2\frac{m\pi x}{l}\,dx=D_m\cdot\frac l2,\qquad \int_0^l\psi(x)\sin\frac{m\pi x}{l}\,dx=C_m\cdot\frac{m\pi a}{2}
$$

$$
\Rightarrow\quad D_n=\frac2l\int_0^l\phi(x)\sin\frac{n\pi x}{l}\,dx,\qquad C_n=\frac{2}{n\pi a}\int_0^l\psi(x)\sin\frac{n\pi x}{l}\,dx .
$$

### 6.2.6　Proof of the Orthogonality of Eigenfunctions

$X''+\lambda X=0$, with more general boundary conditions:

$$
\alpha_1X(0)+\beta_1X'(0)=0,\qquad \alpha_2X(l)+\beta_2X'(l)=0 .
$$

Neither $\alpha_1$ and $\beta_1$ nor $\alpha_2$ and $\beta_2$ vanish simultaneously. Eigenfunctions belonging to different eigenvalues are still orthogonal on $[0,l]$.

Type I boundary condition: $\alpha\neq0$; $\beta=0$.

Type II: $\alpha=0$; $\beta\neq0$.

Type III: $\alpha\neq0$; $\beta\neq0$.

$$
X_nX_m''-X_n''X_m=(\lambda_n-\lambda_m)X_mX_n ,
$$

Integrating:

$$
(\lambda_n-\lambda_m)\int X_mX_n=\int\big(X_nX_m''-X_n''X_m\big) =\int d\big(X_nX_m'-X_n'X_m\big)=X_nX_m'-X_n'X_m\Big|_0^l .
$$

By the homogeneous boundary conditions

$$
\begin{pmatrix}\alpha_1&\beta_1\\ \alpha_2&\beta_2\end{pmatrix}\begin{pmatrix}X_n&X_m\\ X_n'&X_m'\end{pmatrix}\Bigg|_{x=0\text{ or }x=l}=0
$$

$\Rightarrow$ $\alpha_1,\beta_1$ and $\alpha_2,\beta_2$ do not vanish simultaneously

$$
\Rightarrow\quad \begin{vmatrix}X_n&X_m\\ X_n'&X_m'\end{vmatrix}_{x=0\text{ or }x=l}=0 ,
$$

Q.E.D.

> **[Summary]**
>
> $X''+\lambda X=0$: for homogeneous boundary conditions of types I, II and III, $\{X_n\}$ is orthogonal.

The squared norm of an eigenfunction

$$
\|X_n\|^2=\int X_n^2(x)\,dx=\frac l2\qquad\text{(type I boundary conditions)}.
$$

We call $1/\|X_n\|$ the **normalization factor** of the eigenfunction.

**Example 1** Eigenvalue problem

$$
X''+\lambda X=0,\qquad X(0)=0,\quad X(l)-X'(l)=0 .
$$

$$
\begin{aligned} X(0)=0\ &\Rightarrow\ X_\lambda=\sin\sqrt\lambda x,\\ X(l)-X'(l)=0\ &\Rightarrow\ \sin\sqrt\lambda l-\sqrt\lambda\cos\sqrt\lambda l=0\ \Rightarrow\ \sqrt\lambda=\tan l\sqrt\lambda , \end{aligned}
$$

A transcendental equation.

### 6.2.7　Well-Posedness of the Solution

**(1) Existence.** Check existence via energy conservation.

Kinetic energy $\dfrac12\displaystyle\int_0^l\rho\Big(\frac{\partial u}{\partial t}\Big)^2dx$, potential energy $\dfrac12\displaystyle\int_0^lT\Big(\frac{\partial u}{\partial x}\Big)^2dx$,

$$
E(t)=\frac12\int_0^l\Big[\rho\Big(\frac{\partial u}{\partial t}\Big)^2+T\Big(\frac{\partial u}{\partial x}\Big)^2\Big]dx .
$$

Substituting the solution

$$
E(t)=\frac{m\pi^2a^2}{4l^2}\sum_{n=1}^\infty n^2\big[|C_n|^2+|D_n|^2\big],
$$

which is independent of $t$: energy is conserved.

**(2) Uniqueness.** Suppose there are two solutions $u_1$, $u_2$; we show $v=u_1-u_2\equiv0$.

$$
\frac{\partial^2v}{\partial t^2}-a^2\frac{\partial^2v}{\partial x^2}=0,\qquad v|_{x=0}=v|_{x=l}=0,\qquad v|_{t=0}=\frac{\partial v}{\partial t}\Big|_{t=0}=0 .
$$

Since $E(t)$ is independent of $t$, $E(t)\equiv0$, so

$$
\frac{\partial v}{\partial x}=\frac{\partial v}{\partial t}\equiv0 ,
$$

i.e. $v(x,t)=$ const., and $v|_{x=0}=v|_{x=l}=0$ gives $v\equiv0$.

**(3) Stability.** Energy conservation can be used to prove the stability of the solution.

### 6.2.9　Separation of Variables Is in Fact an Expansion of the Solution in Standing Waves

The general solution:

$$
u(x,t)=\sum_{n=1}^\infty\Big(C_n\sin\frac{n\pi}{l}at+D_n\cos\frac{n\pi}{l}at\Big)\sin\frac{n\pi x}{l} .
$$

Product-to-sum formulas:

$$
\begin{aligned} u&=\frac12\sum_{n=1}^\infty\Big[D_n\sin\frac{n\pi}{l}(x-at)+C_n\cos\frac{n\pi}{l}(x-at)\Big]\\ &\quad+\frac12\sum_{n=1}^\infty\Big[D_n\sin\frac{n\pi}{l}(x+at)-C_n\cos\frac{n\pi}{l}(x+at)\Big]\\ &=f(x-at)+g(x+at), \end{aligned}
$$

(a traveling-wave solution; in fact an analytic continuation)

> **[Summary: Method of Separation of Variables]**
> 
> $$\left.\begin{array}{r} \left.\begin{array}{l}\text{PDE}\\ \text{boundary conditions}\end{array}\right\}\xrightarrow{\ \text{(1) separate variables, (2) eigenvalues, (3) superpose}\ }\text{general solution}\\[10pt] \text{determining conditions} \end{array}\right\}\xrightarrow{\ \text{(4) fix coefficients by orthogonality}\ }\text{particular solution}$$
>
> Conditions: (1) the eigenvalue problem has solutions; (2) the eigenfunctions can serve as a basis for expansion; (3) the eigenfunctions are orthogonal.
>

## Telegraph Equation

![Figure 2](/posts/mathematical-physics-equations-note-2/fig_2.png)

Per unit length: resistance; leakage; capacitance; inductance.

$R$；$G$；$C$；$L$。

**Equivalent circuit**

![Figure 3](/posts/mathematical-physics-equations-note-2/fig_3.png)

$$
\begin{aligned} dj&=-Gv\,dx-\frac{\partial}{\partial t}(Cv\,dx),\\ dv&=-Rj\,dx-L\frac{\partial}{\partial t}j\,dx, \end{aligned}
$$

that is,

$$
j_x=-Gv-Cv_t,\qquad v_x=-Rj-Lj_t ,
$$

$$
\frac{\partial}{\partial x}j+\Big(G+C\frac{\partial}{\partial t}\Big)v=0,\qquad \Big(R+L\frac{\partial}{\partial t}\Big)j+\frac{\partial}{\partial x}v=0 ,
$$

$$
\Rightarrow\quad LC\,j_{tt}-j_{xx}+(LG+RC)\,j_t+RG\,j=0\qquad\text{or}\qquad LC\,v_{tt}-v_{xx}+(LG+RC)\,v_t+RG\,v=0 ,
$$

$$
\Rightarrow\quad \big(LC\,D_t^2-D_x^2+(LG+RC)D_t+RG\big)\,j=0 .
$$

A transmission line with very small $R$, $G$: an ideal transmission line,

$$
\big(LC\,D_t^2-D_x^2\big)\,j=0 ,
$$

the wave equation.

## 6.4　Steady-State Problem in a Rectangular Region

**Heat conduction & steady-state problem**

$$
\frac{\partial u}{\partial t}-\kappa\Delta u=0,\qquad \text{in the steady state, }\Delta u=0 ,
$$

i.e. $\partial_{xx}u+\partial_{yy}u=0$. The boundary-value problem:

$$
\begin{cases} u_{xx}+u_{yy}=0\\[2pt] u|_{x=0}=0,\quad \dfrac{\partial u}{\partial x}\Big|_{x=a}=0\\[8pt] u|_{y=0}=f(x),\quad \dfrac{\partial u}{\partial y}\Big|_{y=b}=0 \end{cases}
$$

Separate variables $u(x,y)=X(x)Y(y)$ and substitute:

$$
X''Y+XY''=0\ \Rightarrow\ \frac{X''}{X}=-\frac{Y''}{Y}=-\lambda \ \Rightarrow\ \begin{cases}X''+\lambda X=0\\ Y''-\lambda Y=0\end{cases}
$$

For $\lambda=0$, $X''=0$ and $X=C_1x+C_2$,

$$
u|_{x=0}=C_2Y(y)=0\ \Rightarrow\ C_2=0,\qquad \frac{\partial u}{\partial x}\Big|_{x=a}=C_1Y(y)=0\ \Rightarrow\ C_1=0 .
$$

$\lambda\neq0$: $X=C\sin\sqrt\lambda x+D\cos\sqrt\lambda x$,

$$
\text{boundary conditions}\ \Rightarrow\ X=C\sin\sqrt\lambda x\ \ \text{and}\ \ C\sqrt\lambda\cos\sqrt\lambda a=0 \ \Rightarrow\ \sqrt\lambda a=\Big(n+\frac12\Big)\pi \ \Rightarrow\ \lambda_n=\Big(n+\frac12\Big)^2\frac{\pi^2}{a^2} .
$$

$\Rightarrow$ $Y''-\lambda_nY=0$ gives

$$
Y_n(y)=C_n\sinh\Big(n+\frac12\Big)\frac{\pi}{a}y+D_n\cosh\Big(n+\frac12\Big)\frac{\pi}{a}y .
$$

For each $\lambda_n=(n+\frac12)^2\frac{\pi^2}{a^2}$ there is a particular solution

$$
u_n(x,y)=X_n(x)Y_n(y)=\Big[C_n\sinh\Big(n+\frac12\Big)\frac{\pi y}{a}+D_n\cosh\Big(n+\frac12\Big)\frac{\pi y}{a}\Big]\sin\Big(n+\frac12\Big)\frac{\pi x}{a} .
$$

The general solution:

$$
u(x,y)=\sum_{n=0}^\infty\Big[C_n\sinh\Big(n+\frac12\Big)\frac{\pi y}{a}+D_n\cosh\Big(n+\frac12\Big)\frac{\pi y}{a}\Big]\sin\Big(n+\frac12\Big)\frac{\pi x}{a} .
$$

Boundary conditions $\Rightarrow$ $u|_{y=0}=Y(0)X(x)=f(x)$

$$
\Rightarrow\ \sum_{n=0}^\infty D_n\sin\Big(n+\frac12\Big)\frac{\pi x}{a}=f(x);
$$

$\dfrac{\partial u}{\partial y}\Big|_{y=b}=0$

$$
\Rightarrow\ C_n\cosh\Big(n+\frac12\Big)\frac{\pi b}{a}+D_n\sinh\Big(n+\frac12\Big)\frac{\pi b}{a}=0 .
$$

Use orthogonality to find $\{C_n\}$, $\{D_n\}$:

$$
\int_0^a\sin\Big(n+\frac12\Big)\frac{\pi}{a}x\cdot\sin\Big(m+\frac12\Big)\frac{\pi}{a}x\,dx=\frac a2\delta_{mn}
$$

$\Rightarrow$ we obtain

$$
D_n=\frac2a\int_0^af(x)\sin\Big(n+\frac12\Big)\frac{\pi x}{a}\,dx,\qquad C_n=-D_n\tanh\frac{2n+1}{2a}\pi b .
$$

**Example 2**　$f(x)=1$, $a=b=1$, a square plate. Steady-state temperature distribution.

![Figure 4](/posts/mathematical-physics-equations-note-2/fig_4.png)

## 6.5　Discussion of the Higher-Dimensional Case

Successively separate the $N$ variables $X_1(x_1),\cdots,X_N(x_N)$:

1.  This gives $N$ ordinary differential equations & $N-1$ undetermined constants;

2.  Homogeneous boundary conditions $\Rightarrow$ $(N-1)$ eigenvalue problems;

3.  The general solution is an $N-1$-fold sum.

Fixing the coefficients: orthogonality of the $N-1$ sets of eigenfunctions.

**Example 3**

$$
\begin{cases} u_t-\kappa(u_{xx}+u_{yy})=0, & x\in(0,a),\ y\in(0,b)\\ u|_{x=0}=0,\quad u_x|_{x=a}=0\\ u|_{y=0}=0,\quad u_y|_{y=b}=0\\ u|_{t=0}=\phi(x,y) \end{cases}
$$

Let $u=w(x,y)T(t)$; then

$$
wT'-\kappa(w_{xx}+w_{yy})T=0\ \Rightarrow\ \frac{T'}{T}=\kappa\frac{w_{xx}+w_{yy}}{w}=-\lambda\kappa
$$

$$
\Rightarrow\ \begin{cases}T'+\lambda\kappa T=0 & \text{(1)}\\ \begin{cases}w_{xx}+w_{yy}+\lambda w=0\\ w|_{x=0}=0,\quad w_x|_{x=a}=0\\ w|_{y=0}=0,\quad w_y|_{y=b}=0\end{cases} & \text{(2)} \end{cases}
$$

Separate variables again in (2), $w=XY$

$$
\Rightarrow\ X''Y+XY''+\lambda XY=0 \ \Rightarrow\ \frac{X''}{X}=-\frac{Y''}{Y}-\lambda=-\mu,\qquad \frac{Y''}{Y}=\mu-\lambda=-\nu ,
$$

we get

$$
X''+\mu X=0,\quad Y''+\nu Y=0;\qquad X(0)=0,\ X'(a)=0,\ Y(0)=0,\ Y'(b)=0 .
$$

The eigenvalue problem:

$$
\mu_n=\Big(\frac{2n+1}{2a}\pi\Big)^2,\quad X_n=\sin\frac{2n+1}{2a}\pi x;\qquad \nu_n=\Big(\frac{2n+1}{2b}\pi\Big)^2,\quad Y_n=\sin\frac{2n+1}{2b}\pi y .
$$

then

$$
\lambda_{mn}=\mu_m+\nu_n=\Big(\frac{2m+1}{2a}\pi\Big)^2+\Big(\frac{2n+1}{2b}\pi\Big)^2,\qquad w_{mn}=\sin\frac{2m+1}{2a}\pi x\,\sin\frac{2n+1}{2b}\pi y ,
$$

$$
\Rightarrow\ T'+\kappa\lambda_{mn}T=0\ \Rightarrow\ T_{mn}=C_{mn}e^{-\kappa\lambda_{mn}t} .
$$

Hence the general solution is

$$
u(x,y,t)=\sum_{m=0}^\infty\sum_{n=0}^\infty C_{mn}\,e^{-\kappa\lambda_{mn}t}\sin\sqrt{\mu_m}x\,\sin\sqrt{\nu_n}y .
$$

Fix the coefficients with the initial condition:

$$
C_{mn}=\frac{4}{ab}\int_0^bdy\int_0^adx\,\Big(\phi(x,y)\sin\sqrt{\mu_m}x\,\sin\sqrt{\nu_n}y\Big).
$$

## Chap. 7　Separation of Variables (II)

Review: the method of separation of variables in Chap. 6 requires a homogeneous PDE and homogeneous boundary conditions.

**Q:** What if the PDE & boundary conditions are inhomogeneous?

## 7.1　Forced Vibration of a String with Fixed Ends

$$
\begin{cases} u_{tt}-a^2u_{xx}=f(x,t), & 0< x< l,\ t>0\\ u|_{x=0}=0,\quad u|_{x=l}=0\\ u|_{t=0}=0,\quad \dfrac{\partial u}{\partial t}\Big|_{t=0}=0 \end{cases}
$$

Let $u=v+w$,

$$
v_{tt}-a^2v_{xx}=f(x,t),\qquad w_{tt}-a^2w_{xx}=0 .
$$

Let $w(x,t)$ satisfy the homogeneous equation & homogeneous boundary conditions:

$$
\begin{cases}v_{tt}-a^2v_{xx}=f\\ v|_{x=0}=0,\quad v|_{x=l}=0\end{cases} \qquad \begin{cases}w_{tt}-a^2w_{xx}=0\\ w|_{x=0}=0,\quad w|_{x=l}=0\end{cases}
$$

No initial conditions are imposed on $v$; after solving for $v$, we obtain the initial conditions for $w$

$$
w|_{t=0}=-v|_{t=0},\qquad w_t|_{t=0}=-v_t|_{t=0} .
$$

This method **homogenizes the equation & the boundary conditions simultaneously**. Once $v(x,t)$ is found, solving for $w$ is a homogeneous boundary-value problem, and the coefficients are fixed from the initial conditions obtained via $v$!

The initial conditions need not be homogeneous!

**Example 4** The boundary-value problem

$$
\begin{cases} u_{tt}-a^2u_{xx}=f(x)\\ u|_{x=0}=0,\quad u|_{x=l}=0\\ u|_{t=0}=0,\quad u_t|_{t=0}=0 \end{cases}
$$

The inhomogeneous term does not depend explicitly on $t$ $\Rightarrow$ $u\triangleq v(x)+w(x,t)$

$$
\Rightarrow\ \begin{cases} v''=-\dfrac{1}{a^2}f(x)\\[6pt] v(0)=0\\ v(l)=0\end{cases} \qquad \begin{cases} w_{tt}-a^2w_{xx}=0\\ w|_{x=0}=0,\quad w|_{x=l}=0\\ w|_{t=0}=-v(x),\quad w_t|_{t=0}=0\end{cases}
$$

**Example 5**　$f(x,t)=A_0\sin\omega t$ $\Rightarrow$ $u=v(x,t)+w(x,t)$,

$$
\begin{cases}v_{tt}-a^2v_{xx}=A_0\sin\omega t\\ v|_{x=0}=0,\quad v|_{x=l}=0\end{cases} \qquad \begin{cases}w_{tt}-a^2w_{xx}=0\\ w|_{x=0}=0,\quad w|_{x=l}=0\\ w|_{t=0}=-v|_{t=0}\\ w_t|_{t=0}=-v_t|_{t=0}\end{cases}
$$

We may take $v(x,t)=f(x)\sin\omega t$

$$
\begin{aligned} &\Rightarrow\ -\omega^2f(x)-a^2f''(x)=A_0,\qquad f(0)=f(l)=0\\ &\Rightarrow\ f(x)=-\frac{A_0}{\omega^2}+A\sin\frac{\omega}{a}x+B\cos\frac{\omega x}{a}\\ &\Rightarrow\ f(x)=-\frac{A_0}{\omega^2}\Big(1-\cos\frac{\omega}{a}x\Big)+\frac{A_0}{\omega^2}\tan\frac{\omega l}{2a}\sin\frac{\omega x}{a} =-\frac{A_0}{\omega^2}\Big\{1-\frac{\cos[\omega(x-l/2)/a]}{\cos(\omega l/2a)}\Big\} . \end{aligned}
$$

Solving for $w$: the general solution of $w$ is

$$
w=\sum_n\Big(C_n\sin\frac{n\pi a}{l}t+D_n\cos\frac{n\pi a}{l}t\Big)\sin\frac{n\pi}{l}x .
$$

The initial conditions

$$
w|_{t=0}=-v|_{t=0}=0,\qquad w_t|_{t=0}=-v_t|_{t=0}=-\frac{A_0}{\omega}\Big\{1-\frac{\cos(\omega(x-l/2)/a)}{\cos(\omega l/2a)}\Big\}.
$$

Fixing the coefficients $\Rightarrow$

$$
C_n=\frac{2A_0\omega l^3}{\pi^2a}\,\frac{1-(-1)^n}{n^2}\,\frac{1}{(n\pi a)^2-(\omega l)^2},\qquad D_n=0 .
$$

$\bigstar$ **Resonance**: when $\omega=\dfrac{(2m+1)\pi a}{l}$ the denominator vanishes, and one should take $v(x,t)=f(x)\,t\sin\omega t$ (or solve by taking a limit).

### 7.1.2　Expansion in the Corresponding Eigenfunctions

A general $f(x,t)$ is more complicated.

Idea: find a complete set of eigenfunctions $\{X_n(x)\}$; the solution $u(x,t)$ and the inhomogeneous term $f(x,t)$ can be expanded in it:

$$
u=\sum_nT_n(t)X_n(x),\qquad f=\sum_ng_n(t)X_n(x).
$$

Let $\{X_n(x)\}$ be the eigenfunctions of the corresponding homogeneous equation. If $u$, $f$ are expanded as above, substituting back into the equation gives

$$
\sum_nT_n''(t)X_n(x)-a^2\sum_nT_n(t)X_n''(x)=\sum_ng_n(t)X_n(x).
$$

Then, since $X_n$ satisfies the ODE $X_n''+\lambda_nX_n=0$, we get

$$
\sum_nT_n''X_n+a^2\sum_n\lambda_nT_nX_n=\sum_ng_nX_n .
$$

then (by orthogonality)

$$
T_n''+a^2\lambda_nT_n=g_n\qquad\Big(=\frac{1}{\|X_n\|^2}\int fX_n\Big),
$$

which becomes an inhomogeneous ODE. We also have the initial conditions

$$
u|_{t=0}=\sum_nT_nX_n=\sum_nT_n(0)X_n(x)=0\ \Rightarrow\ T_n\big|_{t=0}=0;\qquad u_t|_{t=0}=0\ \Rightarrow\ T_n'\big|_{t=0}=0 .
$$

The homogeneous general solution vanishes.

**Variation of constants.**

$$
T_n''+a^2\lambda_nT_n=g_n,\qquad \text{the homogeneous fundamental solutions are}\ t_n^1=\sin a\sqrt{\lambda_n}t,\quad t_n^2=\cos a\sqrt{\lambda_n}t .
$$

The solution is $T_n=c_n^1(t)\,t_n^1(t)+c_n^2(t)\,t_n^2(t)$,

$$
\begin{aligned} T_n'&=\underbrace{c_n^{1\prime}t_n^1+c_n^{2\prime}t_n^2}_{\text{set }=0}+c_n^1t_n^{1\prime}+c_n^2t_n^{2\prime},\\ T_n''&=c_n^{1\prime}t_n^{1\prime}+c_n^{2\prime}t_n^{2\prime}+c_n^1t_n^{1\prime\prime}+c_n^2t_n^{2\prime\prime}, \end{aligned}
$$

then

$$
\underbrace{c_n^1t_n^{1\prime\prime}+a^2\lambda_nc_n^1t_n^1+c_n^2t_n^{2\prime\prime}+a^2\lambda_nc_n^2t_n^2}_{=0} +c_n^{1\prime}t_n^{1\prime}+c_n^{2\prime}t_n^{2\prime}=g_n
$$

$$
\Rightarrow\ \begin{cases}c_n^{1\prime}t_n^1+c_n^{2\prime}t_n^2=0\\ c_n^{1\prime}t_n^{1\prime}+c_n^{2\prime}t_n^{2\prime}=g_n\end{cases}
$$

Solve for $c_n^1$, $c_n^2$, integrate, and fix the integration constants with the initial conditions

$$
\Rightarrow\ T_n(t)=\frac{l}{n\pi a}\int_0^tg_n(\tau)\sin\frac{n\pi a}{l}(t-\tau)\,d\tau .
$$

**Example 6** Solve again

$$
\begin{cases} u_{tt}-a^2u_{xx}=A_0\sin\omega t\\ u|_{x=0}=0,\quad u|_{x=l}=0\\ u|_{t=0}=0,\quad u_t|_{t=0}=0 \end{cases}
$$

## 7.2　Inhomogeneous Steady-State Problem

(A further step beyond the eigenfunction-expansion method)

$$
\begin{cases} u_{xx}+u_{yy}=f(x,y)\\ u|_{x=0}=u|_{y=0}=u|_{x=a}=u|_{y=b}=0 \end{cases}
$$

We can expand in $\{X_n\}$ or in $\{Y_n\}$, obtaining respectively

$$
Y_n''-\Big(\frac{n\pi}{a}\Big)^2Y_n=g_n(y)\qquad\text{or}\qquad X_n''-\Big(\frac{n\pi}{b}\Big)^2X_n=h_n(x),
$$

and see which is easier to solve; or use symmetry and orthogonality for a double expansion:

$$
u=\sum_n\sum_mc_{nm}\sin\frac{n\pi x}{a}\sin\frac{m\pi y}{b},\qquad f=\sum_n\sum_md_{nm}\sin\frac{n\pi x}{a}\sin\frac{m\pi y}{b},
$$

$$
d_{nm}\ \overset{\text{by orthogonality}}{=\!=\!=}\ \frac{4}{ab}\int_0^b\!\!\int_0^af\sin\frac{n\pi}{a}x\sin\frac{m\pi}{b}y\,dx\,dy .
$$

For each $n,m$ there is an equation ($c_{nm}\sim d_{nm}$), which gives the solution $u$ (in the form of an expansion in $\{X_n\}\{Y_n\}$).

## 7.3　Inhomogeneous Boundary Conditions

Split $u$ as $u=v+w$, where $v$ is a **particular solution** satisfying the inhomogeneous boundary conditions. $\bigstar$ (We) ignore the equation & initial conditions for the moment, so this particular solution can be chosen freely.

**Example 7**　Boundary conditions $u|_{x=0}=\mu(t)$, $u|_{x=l}=\nu(t)$. Then it suffices to have

$$
v(0,t)=\mu(t),\qquad v(l,t)=\nu(t)
$$

and that is all. We may as well regard $y=v(x,t)$ (viewed as $v_t(x)$) as a curve with $t$ as a parameter, which can be chosen as a straight line, a parabola, ...

**Example 8**

$$
u_t-\kappa u_{xx}=0,\qquad u|_{x=0}=A\sin\omega t,\quad u|_{x=l}=0,\qquad u|_{t=0}=0 .
$$

Let $v(x,t)=A\big(1-\frac xl\big)\sin\omega t$ (linear in $x$) satisfy the boundary conditions; then $u=v+w$, and the problem becomes

$$
\begin{cases} w_t-\kappa w_{xx}=-(v_t-\kappa v_{xx})=-\omega A\big(1-\frac xl\big)\cos\omega t & \text{inhomogeneous equation}\\[4pt] w|_{x=0}=0,\quad w|_{x=l}=0 & \text{homogeneous boundary conditions}\\[2pt] w|_{t=0}=-v|_{t=0}=0 \end{cases}
$$

First solve the homogeneous PDE

$$
w_t-\kappa w_{xx}=0,\qquad w|_{x=0,\,x=l}=0,\qquad w|_{t=0}=0 .
$$

Separate variables $w=XT$,

$$
XT'-\kappa X''T=0\ \Rightarrow\ \frac{X''}{X}=\frac{T'}{\kappa T}=-\lambda \ \Rightarrow\ X''+\lambda X=0\ \Rightarrow\ X=A\cos\sqrt\lambda x+B\sin\sqrt\lambda x .
$$

From the boundary conditions, $X_n=\sin\dfrac{n\pi x}{l}$, $\lambda_n=\Big(\dfrac{n\pi}{l}\Big)^2$. Let

$$
w=\sum_{n=1}^\infty T_n(t)\sin\frac{n\pi x}{l},\qquad -\omega A\Big(1-\frac xl\Big)\cos\omega t=\sum_{n=1}^\infty g_n(t)\sin\frac{n\pi x}{l},
$$

then

$$
\begin{aligned} g_n(t)&=\frac2l\int_0^l-\omega A\Big(1-\frac xl\Big)\cos\omega t\cdot\sin\frac{n\pi x}{l}\,dx =-\frac{2\omega A}{l}\cos\omega t\int_0^l\Big(1-\frac xl\Big)\sin\frac{n\pi x}{l}\,dx\\ &=-2\omega A\cos\omega t\,\frac{n\pi-\sin(n\pi)}{n^2\pi^2}=-\frac{2\omega A\cos\omega t}{n\pi} . \end{aligned}
$$

then

$$
w_t-\kappa w_{xx}=-\omega A\Big(1-\frac xl\Big)\cos\omega t
$$

$$
\Downarrow
$$

$$
\sum_{n=1}^\infty T_n'(t)\sin\frac{n\pi x}{l}+\kappa\sum_{n=1}^\infty T_n(t)\Big(\frac{n\pi}{l}\Big)^2\sin\frac{n\pi x}{l} =\sum_{n=1}^\infty-\frac{2\omega A\cos\omega t}{n\pi}\sin\frac{n\pi x}{l},
$$

we get

$$
T_n'+\kappa\Big(\frac{n\pi}{l}\Big)^2T_n=-\frac{2\omega A}{n\pi}\cos\omega t ,
$$

Solving gives

$$
\begin{aligned} T_n&=e^{-\int\kappa(\frac{n\pi}{l})^2dt}\Big(\int-\frac{2\omega A}{n\pi}\cos\omega t\;e^{\int\kappa(\frac{n\pi}{l})^2dt}+C\Big)\\ &=-\frac{2\omega A}{n\pi}\,\frac{l^2\big(\kappa n^2\pi^2\cos(\omega t)+l^2\omega\sin\omega t\big)}{\kappa^2n^4\pi^4+l^4\omega^2}+C\,e^{-\kappa\frac{n^2\pi^2}{l^2}t} . \end{aligned}
$$

Initial condition $w|_{t=0}=0$

$$
\Rightarrow\ T_n=-\frac{2\omega A}{n\pi}\,\frac{l^2\Big(\kappa n^2\pi^2\big(\cos\omega t-e^{-\kappa\frac{n^2\pi^2}{l^2}t}\big)+l^2\omega\sin\omega t\Big)}{\kappa^2n^4\pi^4+l^4\omega^2} .
$$

Solution

$$
w(x,t)=\sum_{n=1}^\infty T_n(t)\sin\frac{n\pi x}{l} .
$$

**Note:** Different choices of $v(x,t)$ ($v_t(x)$) correspond to different (in)homogeneous equations. To make things easy to solve, choose a suitable $v(x,t)$ s.t. the equation is also homogeneous. For the problem above, one should have $v_{tt}-a^2v_{xx}=0$. This method homogenizes the equation and the boundary conditions simultaneously.

### 7.3.2　Simultaneous Homogenization

**Example 9**

$$
\begin{cases} u_{tt}-a^2u_{xx}=0\\ u|_{x=0}=0,\quad u_x|_{x=l}=A\sin\omega t\\ u|_{t=0}=0,\quad u_t|_{t=0}=0 \end{cases}
$$

Let $u=v+w$, and $v=f(x)\sin\omega t$ so that simultaneous homogenization is possible, i.e. $v_{tt}-a^2v_{xx}=0$,

$$
\Rightarrow\ -\omega^2f-a^2f''=0\ \Rightarrow\ f=A'\sin\frac{\omega}{a}x+B'\cos\frac{\omega}{a}x .
$$

It must also satisfy the boundary conditions:

$$
f(0)=0\ \Rightarrow\ B'=0,\qquad f'(l)\sin\omega t=A\sin\omega t\ \Rightarrow\ A'\frac{\omega}{a}\cos\frac{\omega l}{a}=A
$$

$$
\Rightarrow\ v(x,t)=\frac{Aa\sin\frac{\omega x}{a}}{\omega\cos\frac{\omega l}{a}}\sin\omega t .
$$

$w$ satisfies

$$
\begin{cases} w_{tt}-a^2w_{xx}=0\\ w|_{x=0}=0,\quad w_x|_{x=l}=0\\ w|_{t=0}=-v|_{t=0}=0,\quad w_t|_{t=0}=-v_t|_{t=0}=-\dfrac{Aa\sin\frac{\omega x}{a}}{\cos\frac{\omega l}{a}} \end{cases}
$$

$\Rightarrow$ In general: homogeneous equation + homogeneous boundary conditions $\Longrightarrow$ separation of variables + fixing the coefficients by the initial conditions.

**Example 10**

$$
\begin{cases} u_t-\kappa(u_{xx}+u_{yy})=0, & 0< x< a,\ 0< y< b\\ u|_{x=0}=\mu(y),\quad u|_{x=a}=\nu(y)\\ u_y|_{y=0}=\alpha(x),\quad u_y|_{y=b}=\beta(x)\\ u|_{t=0}=\phi(x,y) \end{cases}
$$

$u=v+w$; let $v$ satisfy the steady-state equation, independent of $t$, i.e. $v_{xx}+v_{yy}=0$; $v$ satisfies the inhomogeneous boundary conditions

$$
v|_{x=0}=\mu,\quad v|_{x=a}=\nu,\qquad v_y|_{y=0}=\alpha,\quad v_y|_{y=b}=\beta .
$$

## 7.4　Summary: Solving in "Rectangular" Regions

![Figure 5](/posts/mathematical-physics-equations-note-2/fig_5.png)

*Labels: 一般 = general; 定解问题 = boundary-value (initial-value) problem; 方程 = equation; 边 = boundary; 初 = initial; 只满足非齐次边条件 = satisfies only the inhomogeneous boundary conditions; 边界不齐次 = inhomogeneous boundary; 解得 = solving gives; 齐次 = homogeneous; 方程不齐次 = inhomogeneous equation; 本征函数展开法 = eigenfunction expansion method; 只满足非齐次方程 = satisfies only the inhomogeneous equation; 齐次边条件的特解 = particular solution with homogeneous boundary conditions; 齐次方程 = homogeneous equation; 齐次边条件 = homogeneous boundary conditions; 再将 = then ...; 与 = and; 叠加 = superpose.*

Q: Non-rectangular regions? Change coordinates to a rectangular region.

**Key point:** the equation is linear + find homogeneous boundary conditions that allow separation of variables.

**Example 11**　Heat conduction on an isosceles right triangle, with the hypotenuse insulated: the heat flow is parallel to the hypotenuse.

![Figure 6](/posts/mathematical-physics-equations-note-2/fig_6.png)

*Labels: 变为 = becomes.*

## Chap. 8　Separation of Variables (III)

## 8.1　The Laplace Operator in Orthogonal Curvilinear Coordinates

For a circular boundary condition $u\big|_{\sqrt{x^2+y^2}=a}=0$, we can switch to plane polar coordinates, $u(r,\phi)\big|_{r=a}=0$. The differential equation should also be transformed into the corresponding orthogonal curvilinear coordinates.

### 8.1.1　The Laplacian in Cylindrical Coordinates

$$
\Delta_2=\partial_{xx}+\partial_{yy},\qquad \text{polar coordinates}\ \begin{cases}x=r\cos\phi\\ y=r\sin\phi\end{cases}
$$

then (we want to express $\partial_x$, $\partial_y$ through $\partial_r$, $\partial_\phi$ and $r,\phi$)

$$
\partial_x=\frac{\partial r}{\partial x}\partial_r+\frac{\partial\phi}{\partial x}\partial_\phi,\qquad \partial_y=\frac{\partial r}{\partial y}\partial_r+\frac{\partial\phi}{\partial y}\partial_\phi ,
$$

The coefficients $\frac{\partial r}{\partial x},\frac{\partial r}{\partial y}$ and $\frac{\partial\phi}{\partial x},\frac{\partial\phi}{\partial y}$ must be expressed in terms of $r,\phi$.

$$
\begin{cases}dx=\cos\phi\,dr-r\sin\phi\,d\phi\\ dy=\sin\phi\,dr+r\cos\phi\,d\phi\end{cases} \ \Rightarrow\ \begin{cases}dr=\cos\phi\,dx+\sin\phi\,dy\\ d\phi=-\dfrac{\sin\phi}{r}dx+\dfrac{\cos\phi}{r}dy\end{cases}
$$

$$
\Rightarrow\ \partial r/\partial x=\cos\phi,\quad \partial r/\partial y=\sin\phi,\qquad \partial\phi/\partial x=-\frac{\sin\phi}{r},\quad \partial\phi/\partial y=\frac{\cos\phi}{r}
$$

$$
\Rightarrow\ \partial_x=\cos\phi\,\partial_r-\frac{\sin\phi}{r}\partial_\phi,\qquad \partial_y=\sin\phi\,\partial_r+\frac{\cos\phi}{r}\partial_\phi
$$

$$
\begin{aligned} \Rightarrow\ \partial_x\partial_x&=\Big(\cos\phi\,\partial_r-\frac{\sin\phi}{r}\partial_\phi\Big)\Big(\cos\phi\,\partial_r-\frac{\sin\phi}{r}\partial_\phi\Big)\\ &=\cos^2\phi\,\partial_{rr}+\frac{\sin^2\phi}{r^2}\partial_{\phi\phi}-\frac{2\sin\phi\cos\phi}{r}\partial_{r\phi} +\frac{\sin^2\phi}{r}\partial_r+\frac{2\sin\phi\cos\phi}{r^2}\partial_\phi ,\\ \partial_y\partial_y&=\sin^2\phi\,\partial_{rr}+\frac{\cos^2\phi}{r^2}\partial_{\phi\phi}+\frac{2\sin\phi\cos\phi}{r}\partial_{r\phi} +\frac{\cos^2\phi}{r}\partial_r-\frac{2\sin\phi\cos\phi}{r^2}\partial_\phi . \end{aligned}
$$

Hence

> **[Laplacian in Polar / Cylindrical Coordinates]**
> 
> $$\Delta_2=\partial_{rr}+\frac1{r^2}\partial_{\phi\phi}+\frac1r\partial_r\qquad\text{or}\qquad \Delta_2\equiv\frac1r\partial_r(r\partial_r)+\frac1{r^2}\partial_{\phi\phi} .$$
>
> 3D?
> 
> $$\Delta_3=\frac1r\partial_r(r\partial_r)+\frac1{r^2}\partial_{\phi\phi}+\partial_{zz} .$$
>

### 8.1.2　The Laplacian in Spherical Coordinates

$$
\begin{cases}x=r\sin\theta\cos\phi\\ y=r\sin\theta\sin\phi\\ z=r\cos\theta\end{cases}
$$

$$
\begin{aligned} \begin{pmatrix}dx\\dy\\dz\end{pmatrix} &=\begin{pmatrix}\sin\theta\cos\phi & r\cos\theta\cos\phi & -r\sin\theta\sin\phi\\ \sin\theta\sin\phi & r\cos\theta\sin\phi & r\sin\theta\cos\phi\\ \cos\theta & -r\sin\theta & 0\end{pmatrix} \begin{pmatrix}dr\\d\theta\\d\phi\end{pmatrix}\\ &=\underbrace{\begin{pmatrix}\sin\theta\cos\phi & \cos\theta\cos\phi & -\sin\phi\\ \sin\theta\sin\phi & \cos\theta\sin\phi & \cos\phi\\ \cos\theta & -\sin\theta & 0\end{pmatrix}}_{\text{orthogonal matrix; its inverse is its transpose}} \begin{pmatrix}dr\\ r\,d\theta\\ r\sin\theta\,d\phi\end{pmatrix} \end{aligned}
$$

$$
\Rightarrow\ \begin{pmatrix}dr\\ r\,d\theta\\ r\sin\theta\,d\phi\end{pmatrix}=Q^T\begin{pmatrix}dx\\dy\\dz\end{pmatrix}
$$

> **[Laplacian in Spherical Coordinates]**
> 
> $$\Delta_3=\frac1{r^2}\partial_r(r^2\partial_r)+\frac{1}{r^2\sin\theta}\partial_\theta(\sin\theta\,\partial_\theta)+\frac{1}{r^2\sin^2\theta}\partial_{\phi\phi} .$$
>

### 8.1.3　Orthogonal Curvilinear Coordinates

**Def** **Orthogonal curvilinear coordinates** $(q^1,q^2,q^3)$ ($(x_1,x_2,x_3)=(x,y,z)$) means that

$$
\vec e_i=\frac1{h_i}\sum_j\frac{\partial x_j}{\partial q^i}\hat x_j
$$

are mutually orthogonal,

$$
h_i=\sqrt{\sum_j\Big(\frac{\partial x_j}{\partial q^i}\Big)^2}\qquad\text{(Lamé coefficient)}.
$$

then

$$
d\vec r=\sum dx_i\,\hat x_i=\sum h_i\,dq^i\,\vec e_i .
$$

- $h_i\,dq^i$ corresponds to the component of the line element along $\vec e_i$;

- $h_ih_j\,dq^idq^j$ corresponds to the area element ($i\neq j$);

- $dx\,dy\,dz=H\,dq^1dq^2dq^3$ is the volume element,

$$
H=\Big|\frac{\partial(x,y,z)}{\partial(q^1,q^2,q^3)}\Big|=h_1h_2h_3 .
$$

The transformation and its inverse

$$
\begin{pmatrix}dx_1\\dx_2\\dx_3\end{pmatrix}=\Big(\frac{\partial x_i}{\partial q^j}\Big)_{ij}\begin{pmatrix}dq^1\\dq^2\\dq^3\end{pmatrix},\qquad \begin{pmatrix}dq^1\\dq^2\\dq^3\end{pmatrix}=\Big(\frac{\partial q^i}{\partial x_j}\Big)_{ij}\begin{pmatrix}dx_1\\dx_2\\dx_3\end{pmatrix}.
$$

then we have

$$
\sum_k\frac{\partial q^i}{\partial x_k}\frac{\partial x_k}{\partial q^j}=\delta_{ij},
$$

i.e. $h_j\vec e_j\cdot\nabla_{xyz}q^i(x,y,z)=\delta_{ij}$ (regarding $q^i$ as functions of $x,y,z$). Hence $\nabla q^i$ is parallel to $\vec e_i$, and

$$
\nabla q^i=\frac1{h_i}\vec e_i,\qquad\text{hence}\quad \vec e_i=h_i\nabla q^i .
$$

Using the chain rule: $f(q^1,q^2,q^3)=f\big[q^1(x,y,z),\cdots\big]$, we have

$$
\nabla f=f_x\vec i+f_y\vec j+f_z\vec k\ \overset{\text{chain rule}}{=\!=\!=}\ \sum_{i=1}^3\frac{\partial f}{\partial q^i}\nabla q^i=\sum_{i=1}^3\frac{\vec e_i}{h_i}\frac{\partial f}{\partial q^i} .
$$

Hence

> **[Nabla]**
> 
> $$\nabla=\sum_{i=1}^3\frac{\vec e_i}{h_i}\frac{\partial}{\partial q^i} .$$
>

Furthermore, for a vector field $\vec A(q^1,q^2,q^3)=\sum_{i=1}^3\vec e_i\,A^i(q^1,q^2,q^3)$.

**Note!** $\dfrac{\partial}{\partial q^i}\vec e_j$ **is not necessarily 0**.

$$
\vec e_i=\varepsilon_{ijk}\,\vec e_j\times\vec e_k=\varepsilon_{ijk}\,h_jh_k\,\nabla q^j\times\nabla q^k=\varepsilon_{ijk}\frac{H}{h_i}\nabla q^j\times\nabla q^k ,
$$

then

$$
\nabla\cdot\vec A=\nabla\cdot\Big(\sum_{i=1}^3\vec e_iA^i\Big)=\nabla\cdot\Big(\frac{HA^i}{h_i}\nabla q^j\times\nabla q^k\,\varepsilon_{ijk}\Big),
$$

using $\nabla\cdot(\phi\vec A)=\phi\nabla\cdot\vec A+\nabla\phi\cdot\vec A$.

It is easy to get

$$
\nabla\cdot(\nabla q^i\times\nabla q^j)=(\nabla\times\nabla q^i)\cdot\nabla q^j-(\nabla\times\nabla q^j)\cdot\nabla q^i=0 ,
$$

hence

> **[Divergence and Laplacian]**
> 
> $$\nabla\cdot\vec A=\frac1H\sum_{i=1}^3\frac{\partial}{\partial q^i}\Big(\frac{HA^i}{h_i}\Big) .$$
>
> Let $\vec A=\nabla f$, $A^i=\dfrac1{h_i}\dfrac{\partial f}{\partial q^i}$, then
> 
> $$\nabla^2f=\frac1H\sum_{i=1}^3\frac{\partial}{\partial q^i}\Big(\frac{H}{h_i^2}\frac{\partial f}{\partial q^i}\Big) .$$
>

The curl can also be given: using $\nabla\times(\phi\vec A)=\nabla\phi\times\vec A+\phi\nabla\times\vec A$,

$$
\begin{aligned} \nabla\times\vec A&=\nabla\times\Big(\sum_i\vec e_iA^i\Big) =\sum_i\nabla(h_iA^i)\times\nabla q^i+\sum_ih_iA^i\,\nabla\times\nabla q^i\\ &=\sum_i\sum_j\Big(\frac{\partial(h_iA^i)}{\partial q^j}\nabla q^j\times\nabla q^i\Big)+0 =\sum_{i,j}\frac{\partial(h_iA^i)}{h_ih_j\,\partial q^j}\,\vec e_j\times\vec e_i\\ &=\frac1H\begin{vmatrix}h_1\vec e_1&h_2\vec e_2&h_3\vec e_3\\[2pt] \dfrac{\partial}{\partial q^1}&\dfrac{\partial}{\partial q^2}&\dfrac{\partial}{\partial q^3}\\[8pt] h_1A^1&h_2A^2&h_3A^3\end{vmatrix} . \end{aligned}
$$

### 8.1.4　Cylindrical Waves & Spherical Waves

Surfaces of constant phase that are planes: **plane waves**, $\phi=kx-\omega t=\vec k\cdot\vec r-\omega t$;

- cylinders: **cylindrical waves**, $\phi=k\rho-\omega t$;

- spheres: **spherical waves**, $\phi=kr-\omega t$.

A plane wave satisfies the one-dimensional wave equation $u_{tt}-a^2u_{xx}=0$; $u_{tt}-a^2\Delta u$ is the general wave operator (three dimensions: $u_{tt}-a^2\Delta u=0$).

Next: cylindrical and spherical waves? Consider **isotropic** cylindrical and spherical waves (the equation should depend only on $r$).

**Spherical.**

$$
u_{tt}-a^2(\Delta u)_{r\text{ part}}=0\ \Rightarrow\ u_{tt}-\frac{a^2}{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)=0 \quad\text{or}\quad u_{tt}-a^2u_{rr}-\frac{2a^2}{r}u_r=0 .
$$

We have $(uv)''=u''v+2u'v'+uv''$; let $v=r$:

$$
(ur)_{tt}=ru_{tt},\qquad (ur)_{rr}=ru_{rr}+2u_r ,
$$

then the equation becomes $(ur)_{tt}-a^2(ur)_{rr}=0$. This gives the traveling-wave solution:

$$
u(r,t)=\frac1r\big[f(r-at)+g(r+at)\big],
$$

Spherical wave: $\frac1r$ is the amplitude decay; $f$ spreads outward and $g$ contracts inward, propagating with spherical symmetry.

**Cylindrical.** Huygens' principle, retarded potentials.

$$
\Delta_{\text{cylindrical}}=\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial}{\partial r}\Big)+\cdots ,
$$

then the cylindrical-wave equation is (symmetric)

$$
u_{tt}-a^2\frac1r\partial_r(r\partial_ru)=0\ \Rightarrow\ u_{tt}-a^2u_{rr}-\frac{a^2}{r}u_r=0 .
$$

$$
(\sqrt r\,u)_{rr}=\sqrt r\,u_{rr}+\frac1{\sqrt r}u_r-\frac{u}{4r\sqrt r}=\sqrt r\Big(u_{rr}+\frac1ru_r-\frac1{4r^2}u\Big) ,
$$

then

$$
(\sqrt r\,u)_{tt}-a^2(\sqrt r\,u)_{rr}-a^2\frac{\sqrt r\,u}{4r^2}=0 .
$$

For large $r$ the term $\frac{\sqrt r\,u}{r^2}$ can be dropped, giving $(\sqrt r\,u)_{tt}-a^2(\sqrt r\,u)_{rr}=0$, so

$$
\sqrt r\,u\approx f(r-at)+g(r+at),\qquad u\approx\frac1{\sqrt r}\big[f(r-at)+g(r+at)\big],
$$

The amplitude decays with power $-\frac12$; $f$ spreads outward and $g$ contracts inward. **Only an approximation as $r\to\infty$!**

## 8.2　Type I Boundary-Value Problem for the Laplace Equation in a Disk

$$
\text{Laplace Eq.}\quad \Delta u=0,\qquad\text{disk boundary}\quad x^2+y^2< a^2,\quad u\big|_{x^2+y^2=a^2}=f .
$$

Convert to polar coordinates

$$
\Rightarrow\ \frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial u}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2u}{\partial\phi^2}=0,\quad 0< r< a;\qquad u|_{r=a}=f(\phi) .
$$

But we find that after separating variables $u=R(r)\Phi(\phi)$, the boundary condition $R(a)\Phi(\phi)=f(\phi)$ is not homogeneous.

$\bigstar$: There is no corresponding boundary condition that, together with the ODEs for $R$ & $\Phi$, forms an eigenvalue problem.

Reason: new boundaries have appeared (introduced by setting up polar coordinates).

![Figure 7](/posts/mathematical-physics-equations-note-2/fig_7.png)

*Labels: 原来的区域 = original region; 换系后 = after changing coordinates.*

$\Downarrow$ **Solution:** introduce new conditions (for the disk $x^2+y^2< a^2$):

- For I: (1) **periodic boundary condition**: $u|_{\phi=0}=u|_{\phi=2\pi}$, $u_\phi|_{\phi=0}=u_\phi|_{\phi=2\pi}$;

- For II: (2) **boundedness condition**: $u|_{r=0}$ is bounded.


**Once the extra conditions are added, it is solvable!**

**1. Separate variables in the equation & homogeneous boundary conditions.** $u(r,\phi)=R(r)\Phi(\phi)$,

$$
\Delta u=0\ \Rightarrow\ \frac1r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)\Phi+\frac1{r^2}\frac{d^2\Phi}{d\phi^2}R=0 \ \Rightarrow\ \frac{r\frac{d}{dr}\big(r\frac{dR}{dr}\big)}{R}=-\frac{\Phi''}{\Phi}=\lambda
$$

$\Rightarrow$ ODEs for $R$ & $\Phi$:

$$
\begin{cases} r\dfrac{d}{dr}\Big(r\dfrac{dR}{dr}\Big)-\lambda R=0\\[8pt] \Phi''+\lambda\Phi=0\end{cases}
$$

Boundary conditions

$$
u|_{\phi=0}=u|_{\phi=2\pi}\ \Rightarrow\ \Phi(0)=\Phi(2\pi),\qquad u_\phi|_{\phi=0}=u_\phi|_{\phi=2\pi}\ \Rightarrow\ \Phi'(0)=\Phi'(2\pi) .
$$

**2. Eigenvalue problem.**

$\lambda=0$: $\Phi_0(\phi)=A_0\phi+B_0\ \overset{\text{boundary conditions}}{\Longrightarrow}$ arbitrary constant; we may take the eigenfunction $\Phi_0(\phi)=1$.

$\lambda\neq0$: $\Phi_\lambda(\phi)=A\sin\sqrt\lambda\phi+B\cos\sqrt\lambda\phi$,

$$
\overset{\text{periodic condition}}{\Longrightarrow}\ \begin{aligned} B&=A\sin\sqrt\lambda\,2\pi+B\cos\sqrt\lambda\,2\pi\\ A&=A\cos\sqrt\lambda\,2\pi-B\sin\sqrt\lambda\,2\pi \end{aligned}
$$

For the homogeneous system to have nonzero solutions:

$$
\begin{vmatrix}\sin\sqrt\lambda2\pi&\cos\sqrt\lambda2\pi-1\\ \cos\sqrt\lambda2\pi-1&-\sin\sqrt\lambda2\pi\end{vmatrix}=0
$$

that is,

$$
\Rightarrow\ -2+2\cos\sqrt\lambda\,2\pi=0\ \Rightarrow\ \lambda_m=m^2 .
$$

Hence for each $\lambda_m=m^2$ there are two eigenfunctions

$$
\Phi_{m1}(\phi)=\sin m\phi,\qquad \Phi_{m2}(\phi)=\cos m\phi .
$$

We can include $m=0$ too; then $\lambda_m=m^2$, $m=0,1,2,\cdots$.

**3. Find particular solutions and superpose the general solution.**

$$
r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)-\lambda R=0,\quad \lambda=m^2,\ m=0,1,2,\cdots\ \Rightarrow\ r^2R''+rR'-m^2R=0 .
$$

This is an **Euler equation**; a particular solution is $R=r^\rho$, giving

$$
\rho(\rho-1)+\rho-m^2=0\ \Rightarrow\ \rho=\pm m,\quad\text{i.e. }R=r^m\text{ or }R=r^{-m} .
$$

For $\lambda_0=0$ there is a repeated root; differentiating with respect to the parameter $m$ gives $\dfrac{\partial}{\partial m}(r^m)\Big|_{m=0}=\ln r$,

$$
R_0(r)=C_0+D_0\ln r .
$$

We obtain all particular solutions that satisfy the homogeneous equation & homogeneous boundary conditions (periodic conditions):

$$
u_0=C_0+D_0\ln r,\qquad u_{m1}=(C_{m1}r^m+D_{m1}r^{-m})\sin m\phi,\qquad u_{m2}=(C_{m2}r^m+D_{m2}r^{-m})\cos m\phi .
$$

Hence the general solution is

$$
u(r,\phi)=C_0+D_0\ln r+\sum_{m=1}^\infty(C_{m1}r^m+D_{m1}r^{-m})\sin m\phi+\sum_{m=1}^\infty(C_{m2}r^m+D_{m2}r^{-m})\cos m\phi .
$$

**4. Boundedness condition.**

$$
u(0,\phi)\ \text{bounded}\ \Rightarrow\ D_0=0,\quad D_{m1}=D_{m2}=0 ,
$$

then

$$
u(r,\phi)=C_0+\sum_{m=1}^\infty r^m(C_{m1}\sin m\phi+C_{m2}\cos m\phi) \ \overset{\text{absorb }C_0\text{ in}}{=\!=\!=}\ \sum_{m=0}^\infty r^m(C_{m1}\sin m\phi+C_{m2}\cos m\phi) .
$$

The boundary condition at $r=a$:

$$
u(a,\phi)=C_0+\sum_{m=1}^\infty a^m(C_{m1}\sin m\phi+C_{m2}\cos m\phi)=f(\phi) .
$$

Fix the coefficients using the orthogonality of the eigenfunctions:

$$
C_0=\frac1{2\pi}\int_0^{2\pi}f(\phi)\,d\phi,\qquad C_{m1}=\frac{1}{a^m\pi}\int_0^{2\pi}\sin m\phi\,f(\phi)\,d\phi,\qquad C_{m2}=\frac{1}{a^m\pi}\int_0^{2\pi}\cos m\phi\,f(\phi)\,d\phi .
$$

**Discussion: degeneracy.** A second-order ordinary differential equation has at most 2-fold degeneracy.

- Type I, II, III boundary conditions $\Rightarrow$ no degeneracy;

- Periodic boundary conditions $\Rightarrow$ degeneracy.

Eigenfunctions with different $\lambda$ are necessarily orthogonal; those with the same $\lambda$ need not be, but an orthogonal basis can be formed from combinations. For example, here for $\lambda_m=m^2$ we can take $\Phi_{\pm m}=e^{\pm im\phi}$, with orthogonality redefined as $\int\Phi_1^*\Phi_2=0$.

Recall that the real and imaginary parts of an analytic function are necessarily solutions of the Laplace Eq.:

$$
\begin{array}{lcccc} \text{particular solutions here} & 1 & \ln r & r^{\pm m}\cos m\phi & r^{\pm m}\sin m\phi\\ & & \Updownarrow & & \\ \text{corresponding analytic functions} & z^0 & \ln z & z^m & z^{-m} \end{array}
$$

- Periodic condition $\Rightarrow$ excludes the root-type functions among the multivalued ones (but not $\ln z$: the real part of $\ln z$ satisfies the periodic boundary condition (?));

- Boundedness condition $\Rightarrow$ excludes $\ln z$ and $z^{-m}$, which are not analytic at 0.

Substituting the integral expressions for the coefficients, the solution is

$$
\begin{aligned} u(r,\phi)&=\frac1{2\pi}\int_0^{2\pi}f(\phi')\,d\phi' +\frac1\pi\sum_{m=1}^\infty\Big(\frac ra\Big)^m\sin m\phi\int_0^{2\pi}f(\phi')\sin m\phi'\,d\phi'\\ &\quad+\frac1\pi\sum_{m=1}^\infty\Big(\frac ra\Big)^m\cos m\phi\int_0^{2\pi}f(\phi')\cos m\phi'\,d\phi'\\ &=\frac1{2\pi}\int_0^{2\pi}f(\phi')\Big[1+2\sum_{m=1}^\infty\Big(\frac ra\Big)^m\cos m(\phi-\phi')\Big]d\phi' . \end{aligned}
$$

$$
\begin{aligned} \sum_{m=1}^\infty\Big(\frac ra\Big)^m\cos m(\phi-\phi') &=\mathrm{Re}\Big(\sum_{m=1}^\infty\Big(\frac ra e^{i(\phi-\phi')}\Big)^m\Big) =\mathrm{Re}\Big(\frac{1}{1-\frac rae^{i(\phi-\phi')}}\cdot\frac rae^{i(\phi-\phi')}\Big)\\ &=\mathrm{Re}\,\frac{\frac rae^{i(\phi-\phi')}\big(1-\frac rae^{-i(\phi-\phi')}\big)}{1+\frac{r^2}{a^2}-2\frac ra\cos(\phi-\phi')} =\frac{-\frac{r^2}{a^2}+\frac ra\cos(\phi-\phi')}{1+\frac{r^2}{a^2}-2\frac ra\cos(\phi-\phi')} , \end{aligned}
$$

then

> **[Poisson Integral Formula]**
> 
> $$u(r,\phi)=\frac{a^2-r^2}{2\pi}\int_0^{2\pi}\frac{f(\phi')\,d\phi'}{r^2+a^2-2ar\cos(\phi-\phi')} .$$
>

Thus the first-kind boundary-value problem for the Laplace Eq. in a disk becomes an integral expression in $f(\phi)$. It can also be obtained from the Cauchy integral formula in complex analysis.

Q: What if the boundary is a sector or an annulus?

![Figure 8](/posts/mathematical-physics-equations-note-2/fig_8.png)

*Labels: 环 = annulus; 无需有界条件 = no boundedness condition needed; 扇 = sector; 无需周期条件 = no periodic condition needed; 已知普通边条件 = ordinary boundary conditions given; 即可） = ... suffices).*

Q: Start from solving for $R(r)$. This works for the annular boundary conditions.

**Example 12** Boundary-value problem in an annulus

$$
r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\lambda R=0,\qquad R(a)=0,\quad R(b)=0 .
$$

$\mu(\mu-1)+\mu+\lambda=0$; $r^2R''+rR'+\lambda R=0$, Euler Eq.

Then the solutions cannot take the forms $r^m$, $r^{-m}$, $1$, $\ln r$; they should be of the form $r^{im}$, $r^{-im}$, $m=\sqrt\lambda$:

$$
R_\lambda(r)=C\,e^{i\sqrt\lambda\ln r}+D\,e^{-i\sqrt\lambda\ln r} \ \overset{\text{or}}{=\!=}\ A\sin\Big(\sqrt\lambda\ln\frac ra\Big)+B\cos\Big(\sqrt\lambda\ln\frac ra\Big) .
$$

Substituting the boundary conditions gives $B=0$, $\sin\big(\sqrt\lambda\ln\frac ba\big)=0$.

$$
\text{eigenvalue}\quad \lambda_n=\Big(\frac{n\pi}{\ln b/a}\Big)^2,\qquad \text{eigenfunction}\quad R_n=\sin\Big(n\pi\frac{\ln r/a}{\ln b/a}\Big) .
$$

The eigenfunctions satisfy the following orthonormality relation:

$$
\int_a^bR_n(r)R_m(r)\,\frac{dr}{r}=\delta_{nm}\frac12\ln\frac ba ,
$$

with an extra **weight function** $\frac1r$. This is determined by the equation of the eigenvalue problem:

$$
\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\lambda\frac1rR=0 .
$$

But if the region is $r< a$ or $r>a$, the boundedness condition at $r=0$ or $r=\infty$ **cannot** impose any restriction on $R_\lambda(r)=A\sin(\sqrt\lambda\ln r)+B\cos(\sqrt\lambda\ln r)$ $\Rightarrow$ the eigenvalues are unrestricted and can be any real number.

In fact, the derivative of $R_\lambda(r)$ is unbounded at $r=0$, from which one can show that such "eigenfunctions" are not mutually "orthogonal". Strictly speaking, such eigenfunctions are orthonormal in the sense of the $\delta$ function.

## 8.3　Separation of Variables for the Helmholtz Equation in Orthogonal Curvilinear Coordinates

**Helmholtz equation**: $\Delta u+k^2u=0$.

### 8.3.1　Cylindrical Coordinates

$$
\Rightarrow\ \frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial u}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2u}{\partial\theta^2}+\frac{\partial^2u}{\partial z^2}+k^2u=0 .
$$

Separate variables successively, $u=v(r,\theta)Z(z)$,

$$
\begin{aligned} &\Rightarrow\ \frac1rv_rZ+v_{rr}Z+\frac1{r^2}v_{\theta\theta}Z+vZ''+k^2vZ=0\\ &\Rightarrow\ \frac{v_r}{vr}+\frac{v_{rr}}{v}+\frac{v_{\theta\theta}}{vr^2}+k^2=-\frac{Z''}{Z}=\lambda \end{aligned}
$$

$$
\Rightarrow\ \begin{cases} Z''+\lambda Z=0\\[2pt] \dfrac1r\dfrac{\partial}{\partial r}\Big(r\dfrac{\partial v}{\partial r}\Big)+\dfrac1{r^2}\dfrac{\partial^2v}{\partial\theta^2}+(k^2-\lambda)v=0\end{cases}
$$

Separate $v(r,\theta)$ again, $v(r,\theta)=R(r)\Theta(\theta)$,

$$
\begin{aligned} &\Rightarrow\ \frac1r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)\Theta+\frac1{r^2}\Theta''R+(k^2-\lambda)R\Theta=0\\ &\Rightarrow\ r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)\frac1R+(k^2-\lambda)r^2=-\frac{\Theta''}{\Theta}=\mu \end{aligned} \qquad \Rightarrow\ \begin{cases}\Theta''+\mu\Theta=0\\[2pt] \dfrac1r\dfrac{d}{dr}\Big(r\dfrac{dR}{dr}\Big)+\Big(k^2-\lambda-\dfrac{\mu}{r^2}\Big)R=0\end{cases}
$$

In summary

$$
\begin{cases} Z''+\lambda Z=0\\ \Theta''+\mu\Theta=0\\ \dfrac1r\dfrac{d}{dr}\Big(r\dfrac{dR}{dr}\Big)+\Big(k^2-\lambda-\dfrac{\mu}{r^2}\Big)R=0 \end{cases}
$$

Let $x=\sqrt{k^2-\lambda}\,r$, $y(x)=R(r)=R\Big(\dfrac{x}{\sqrt{k^2-\lambda}}\Big)$, $\nu^2=\mu$; then

$$
\frac{dy}{dx}=\frac1{\sqrt{k^2-\lambda}}\frac{dR}{dr} .
$$

$\Rightarrow$ the $R$ equation becomes

$$
\frac{\sqrt{k^2-\lambda}}{x}\,\frac{d}{\frac{1}{\sqrt{k^2-\lambda}}dx}\Big(\frac{x}{\sqrt{k^2-\lambda}}\cdot\sqrt{k^2-\lambda}\,\frac{dy}{dx}\Big)+\Big(k^2-\lambda-\frac{(k^2-\lambda)\mu}{x^2}\Big)y=0
$$

$$
\Rightarrow\ \frac1x\frac{d}{dx}\Big(x\frac{dy}{dx}\Big)+\Big(1-\frac{\mu}{x^2}\Big)y=0 \ \Rightarrow\ y''+\frac1xy'+\Big(1-\frac{\nu^2}{x^2}\Big)y=0 ,
$$

the **Bessel equation**.

### 8.3.2　Spherical Coordinates

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)+\frac1{r^2\sin^2\theta}\frac{\partial^2u}{\partial\phi^2}+k^2u=0 .
$$

1.  $u=R(r)S(\theta,\phi)$；

2.  $S(\theta,\phi)=\Theta(\theta)\Phi(\phi)$。

1\.

$$
\Big[\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial R}{\partial r}\Big)S+\big((\hat\Delta_\theta+\hat\Delta_\phi)S\big)R+k^2RS\Big]r^2=0 \ \Rightarrow\ \begin{cases}\dfrac1{r^2}\dfrac{\partial}{\partial r}\Big(r^2\dfrac{\partial R}{\partial r}\Big)+\Big(k^2-\dfrac{\lambda}{r^2}\Big)R=0\\[10pt] r^2(\hat\Delta_\theta+\hat\Delta_\phi)S+\lambda S=0\end{cases}
$$

2.

$$
\begin{aligned} &\big[(r^2\hat\Delta_\theta\Theta)\Phi+(r^2\hat\Delta_\phi\Phi)\Theta+\lambda\Phi\Theta\big]\sin^2\theta=0\\ &\frac{\sin^2\theta\,r^2\hat\Delta_\theta\Theta}{\Theta}+\frac{r^2\sin^2\theta\,\hat\Delta_\phi\Phi}{\Phi}+\lambda\sin^2\theta=0\\ &\sin^2\theta\,\frac{r^2\hat\Delta_\theta\Theta}{\Theta}+\lambda\sin^2\theta=\mu=-\frac{r^2\sin^2\theta\,\hat\Delta_\phi\Phi}{\Phi} \end{aligned}
$$

$$
\Rightarrow\ \begin{cases}\dfrac1{\sin\theta}\dfrac{\partial}{\partial\theta}\Big(\sin\theta\dfrac{\partial\Theta}{\partial\theta}\Big)+\Big(\lambda-\dfrac{\mu}{\sin^2\theta}\Big)\Theta=0\\[10pt] \Phi''+\mu\Phi=0\end{cases}
$$

In summary

$$
\begin{cases} \dfrac1{r^2}\dfrac{\partial}{\partial r}\Big(r^2\dfrac{\partial R}{\partial r}\Big)+\Big(k^2-\dfrac{\lambda}{r^2}\Big)R=0\\[10pt] \dfrac1{\sin\theta}\dfrac{\partial}{\partial\theta}\Big(\sin\theta\dfrac{\partial\Theta}{\partial\theta}\Big)+\Big(\lambda-\dfrac{\mu}{\sin^2\theta}\Big)\Theta=0\\[10pt] \Phi''+\mu\Phi=0 \end{cases}
$$

Simplify the $\Theta$ equation: let $x=\cos\theta\in(-1,1)$, $\lambda=l(l+1)$, $dx=-\sin\theta\,d\theta$, $y(x)=y(\cos\theta)=\Theta(\theta)$,

$$
\frac{d\Theta}{d\theta}=\frac{dy}{dx}\frac{dx}{d\theta}=-\sin\theta\frac{dy}{dx} ,
$$

$$
\Rightarrow\ \frac{d}{-dx}\Big(\frac{1-x^2}{-dx}\cdot dy\Big)+\Big(\lambda-\frac{\mu}{1-x^2}\Big)y=0 .
$$

> **[Legendre Equation and Associated Legendre Equation]**
>
> **Legendre equation**:
> 
> $$\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+l(l+1)y=0 ;$$
>
> **Associated Legendre equation**:
> 
> $$\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+\Big(\lambda-\frac{\mu}{1-x^2}\Big)y=0 .$$
>

## Chapter 9.　Spherical Functions

## 9.1　Legendre Polynomial

Legendre Eq.

$$
\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+\lambda y=0 .
$$

**Determining analyticity:**

$$
w''-\frac{2z}{1-z^2}w'+\frac{\lambda}{1-z^2}w=0 .
$$

$z=\pm1$ are regular singular points, since

$$
(z\mp1)p=\frac{2z}{z\pm1}\Big|_{z=\pm1}=1,\qquad (z\mp1)^2q=\frac{\lambda\cdot(z\mp1)}{z\pm1}=0 .
$$

$z=\infty$:

$$
\frac1tp\Big(\frac1t\Big)=\frac{\frac2t}{\frac1{t^2}-1}\cdot\frac1t=\frac{2}{1-t^2}\Big|_{t=0}=2,\qquad \frac1{t^2}q\Big(\frac1t\Big)=\frac{\lambda}{1-\frac1{t^2}}\cdot\frac1{t^2}=\frac{\lambda}{t^2-1}=-\lambda .
$$

$z=\pm1,\infty$ are all **regular singular points**.

A Taylor series solution can be obtained in $|z|<1$. Let $w=\sum_{n=0}^\infty c_nz^n$, $\lambda=l(l+1)$; we get

$$
(1-z^2)\sum_{n=0}^\infty(n-1)nc_nz^{n-2}-2z\sum_{n=0}^\infty nc_nz^{n-1}+l(l+1)\sum_{n=0}^\infty c_nz^n=0
$$

$$
\begin{aligned} &\Rightarrow\ \big[n(n+1)-l(l+1)\big]c_n=(n+1)(n+2)c_{n+2},\\ &c_{n+2}=\frac{n(n+1)-l(l+1)}{(n+1)(n+2)}c_n=\frac{(n-l)(n+l+1)}{(n+2)(n+1)}c_n . \end{aligned}
$$

then

$$
\begin{aligned} c_{2n}&=\frac{(2n-2-l)(2n-1+l)}{2n(2n-1)}c_{2n-2} =\frac{(2n-2-l)(2n-1+l)}{2n(2n-1)}\cdot\frac{(2n-4-l)(2n-3+l)}{(2n-2)(2n-3)}c_{2n-4}\\ &=\frac{(2n-2-l)(2n-4-l)\cdots(-l)\cdot(2n-1+l)\cdots(l+1)}{(2n)!}c_0\\ &=2^{2n}\,\frac{\big(n-1-\frac l2\big)\big(n-2-\frac l2\big)\cdots\big(-\frac l2\big)\cdot\big(n+\frac{l-1}{2}\big)\cdots\big(1+\frac{l-1}{2}\big)}{(2n)!}c_0\\ &=\frac{2^{2n}c_0}{(2n)!}\,\frac{\Gamma\big(n-\frac l2\big)}{\Gamma\big(-\frac l2\big)}\cdot\frac{\Gamma\big(n+\frac{l+1}{2}\big)}{\Gamma\big(\frac{l+1}{2}\big)} . \end{aligned}
$$

Similarly

$$
c_{2n+1}=\frac{2^{2n}}{(2n+1)!}c_1\,\frac{\Gamma\big(n-\frac{l-1}{2}\big)}{\Gamma\big(-\frac{l-1}{2}\big)}\cdot\frac{\Gamma\big(n+1+\frac l2\big)}{\Gamma\big(1+\frac l2\big)} .
$$

We get two linearly independent solutions:

$$
\begin{aligned} w_1&=\sum_{n=0}^\infty\frac{2^{2n}}{(2n)!}\cdot\frac{\Gamma\big(n-\frac l2\big)}{\Gamma\big(-\frac l2\big)}\cdot\frac{\Gamma\big(n+\frac{l+1}{2}\big)}{\Gamma\big(\frac{l+1}{2}\big)}z^{2n},\\ w_2&=\sum_{n=0}^\infty\frac{2^{2n}}{(2n+1)!}\cdot\frac{\Gamma\big(n-\frac{l-1}{2}\big)}{\Gamma\big(-\frac{l-1}{2}\big)}\cdot\frac{\Gamma\big(n+1+\frac l2\big)}{\Gamma\big(1+\frac l2\big)}z^{2n+1}. \end{aligned}
$$

$\Gamma(z)\sim z^{z-\frac12}\cdot e^{-z}\cdot\sqrt{2\pi}$,

$$
\begin{aligned} \Rightarrow\ c_{2n}&\sim\frac{2^{2n}\big(n-\frac l2\big)^{n-\frac{l+1}{2}}e^{-n+\frac l2}\cdot\big(n+\frac{l+1}{2}\big)^{n+\frac l2}e^{-n-\frac{l+1}{2}}\sqrt{2\pi}}{(2n+1)^{2n+\frac12}e^{-(2n+1)}\,\Gamma\big(\frac{l+1}{2}\big)\Gamma\big(-\frac l2\big)}\\ &=\frac{\sqrt{2\pi}\,e}{\sqrt2}\cdot\frac{\big(n-\frac l2\big)^{n-\frac{l+1}{2}}\big(n+\frac{l+1}{2}\big)^{n+\frac l2}}{\big(n+\frac12\big)^{2n+\frac12}\,\Gamma\big(\frac{l+1}{2}\big)\Gamma\big(-\frac l2\big)} \sim C\cdot\frac{n^{2n-\frac12}}{n^{2n+\frac12}}\sim\frac Cn , \end{aligned}
$$

whereas

$$
\ln\frac1{1-z^2}=\sum_{n=1}^\infty\frac1nz^{2n} ,
$$

So $w_1$ and $\ln\frac1{1-z^2}$ have the same asymptotic behavior near $z=\pm1$: $w_1$ diverges logarithmically at $z=\pm1$, and $z=\pm1$ are branch points; if $w_1$ is analytically continued to the whole plane, it must be multivalued.

Similarly $c_{2n+1}\sim\dfrac{C}{2n+1}$,

$$
\ln\frac{1+z}{1-z}=\sum_{n=0}^\infty\frac{2}{2n+1}z^{2n+1}\qquad\text{same asymptotic behavior}.
$$

$w_2$ diverges logarithmically at $z=\pm1$, and $z=\pm1$ are branch points; if $w_2$ is analytically continued to the whole plane, it must be multivalued.

One can also find series solutions near the regular singular points $z=\pm1$. Then let

$$
w_1(z)=(z-1)^\rho\sum_{n=0}^\infty c_n(z-1)^n ,
$$

Substituting into the equation

$$
\begin{aligned} &\big[-(z-1)^2-2(z-1)\big]\sum_{n=0}^\infty(n+\rho)(n+\rho-1)c_n(z-1)^{n+\rho-2} \\ &\qquad+\big[-2(z-1)-2\big]\sum_{n=0}^\infty(n+\rho)c_n(z-1)^{n+\rho-1}+l(l+1)\sum_{n=0}^\infty c_n(z-1)^{n+\rho}=0\\ \Rightarrow\ &\sum_{n=0}^\infty\big[-(n+\rho)(n+\rho-1)-2(n+\rho)+l(l+1)\big](z-1)^{n+\rho}\\ &\qquad+\sum_{n=0}^\infty\big[-2(n+\rho)(n+\rho-1)-2(n+\rho)\big](z-1)^{n+\rho-1}=0 \end{aligned}
$$

$\Rightarrow$ (the $n=0$ term of the second sum) $\Rightarrow\rho^2=0\Rightarrow\rho_1=\rho_2=0$, so the second solution must contain a logarithmic term.

There are two linearly independent solutions:

$$
w_1=\sum_{k=0}^\infty c_k(z-1)^k,\qquad w_2=g\,w_1(z)\ln(z-1)+\sum_{k=0}^\infty d_k(z-z_0)^k ,
$$

$$
\begin{aligned} \Rightarrow\ P_\nu(x)&=\sum_{n=0}^\infty\frac1{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}\Big(\frac{x-1}{2}\Big)^n,\\ Q_\nu(x)&=\frac12P_\nu(x)\Big[\ln\frac{x+1}{x-1}-2\gamma-2\psi(\nu+1)\Big]\\ &\quad+\sum_{n=0}^\infty\frac1{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}\Big(1+\frac12+\cdots+\frac1n\Big)\Big(\frac{x-1}{2}\Big)^n . \end{aligned}
$$

### 9.1.2　Legendre Polynomials

The axisymmetric boundary-value problem for the Laplace Eq. inside a sphere:

$$
\nabla^2u=0,\qquad u|_\Sigma=f(\Sigma),
$$

$\Sigma$ is a variable point on the sphere ($\to$ spherical coordinates). The boundary condition has rotational symmetry about some axis $\Rightarrow$ taking that axis as the polar axis, $u=u(r,\theta)$.

Solving in spherical coordinates, we introduce new boundary conditions: $u|_{\theta=0}$ is bounded and $u|_{\theta=\pi}$ is bounded. Separate $u(r,\theta)=R(r)\Theta(\theta)$:

$$
\frac{d}{dr}\Big(r^2\frac{dR}{dr}\Big)-\lambda R=0,\qquad \frac1{\sin\theta}\frac{d}{d\theta}\Big(\sin\theta\frac{d\Theta}{d\theta}\Big)+\lambda\Theta=0,\qquad \Theta(\theta=0)\cdots
$$

**Legendre equation**

$$
\frac{d}{dz}\Big[(1-z^2)\frac{dw}{dz}\Big]+\lambda w=0 ,
$$

Three singular points $z=\pm1,\infty$, all regular singular points.

Expand around $z=0$; the solution is $w(z)=\sum_{n=0}^\infty c_nz^n$,

$$
\begin{aligned} &\Rightarrow\ \frac{dw}{dz}=\sum_{n=1}^\infty nc_nz^{n-1},\qquad (1-z^2)\frac{dw}{dz}=\sum_{n=1}^\infty nc_nz^{n-1}-\sum_{n=1}^\infty nc_nz^{n+1}\\ &\Rightarrow\ \sum n(n-1)c_nz^{n-2}-\sum n(n+1)c_nz^n+\sum\lambda c_nz^n=0\\ &\Rightarrow\ (n+1)(n+2)c_{n+2}-\big(n(n+1)-\lambda\big)c_n=0 . \end{aligned}
$$

Let $\lambda\equiv\nu(\nu+1)$; the solution is then

$$
\begin{aligned} w_1(z)&=\sum_{n=0}^\infty\frac{2^{2n}}{(2n)!}\,\frac{\Gamma\big(n-\frac\nu2\big)}{\Gamma\big(-\frac\nu2\big)}\,\frac{\Gamma\big(n+\frac{\nu+1}{2}\big)}{\Gamma\big(\frac{\nu+1}{2}\big)}z^{2n},\\ w_2(z)&=\sum_{n=0}^\infty\frac{2^{2n}}{(2n+1)!}\,\frac{\Gamma\big(n-\frac{\nu-1}{2}\big)}{\Gamma\big(-\frac{\nu-1}{2}\big)}\,\frac{\Gamma\big(n+1+\frac\nu2\big)}{\Gamma\big(1+\frac\nu2\big)}z^{2n+1}. \end{aligned}
$$

$w_1(z)$ and $w_2(z)$ diverge logarithmically near $z=\pm1$:

$$
c_{2n}\sim\text{Const}\times\frac1n\ \sim\ \ln\frac1{1-z^2}=\sum_{n=1}^\infty\frac1nz^{2n},
$$

$$
c_{2n+1}\sim\text{Const}\times\frac1{2n+1}\ \sim\ \ln\frac{1+z}{1-z}=\sum_{n=0}^\infty\frac{2}{2n+1}z^{2n+1},
$$

$z=\pm1$ are branch points.

We can also expand near $z=\pm1$ by letting $w(z)=(z-1)^\rho\sum_{n=0}^\infty c_n(z-1)^n$. At $z=1$ there is an **indicial equation**

$$
\rho(\rho-1)+\rho=0,\qquad \rho_1=\rho_2=0 .
$$

$w_1$ is analytic in $0<|z-1|<2$, while $w_2$ has a logarithmic term with $z=1$ as a branch point. The solutions near $z=1$:

$$
\begin{aligned} P_\nu(z)&=\sum_{n=0}^\infty\frac1{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}\Big(\frac{z-1}{2}\Big)^n,\\ Q_\nu(z)&=\frac12P_\nu(z)\Big[\ln\frac{z+1}{z-1}-2\gamma-2\psi(\nu+1)\Big]+\sum_{n=0}^\infty\frac1{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}\Big(1+\cdots+\frac1n\Big)\Big(\frac{z-1}{2}\Big)^n . \end{aligned}
$$

**Axisymmetric spherical-coordinate Laplace equation** ($u$ independent of $\phi$): $\nabla^2u=0$, $u|_\Sigma=f(\Sigma)$; then

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)=0,
$$

$$
u|_{\theta=0\text{ or }\theta=\pi}\ \text{bounded},\qquad u|_{r=0}\ \text{bounded},\qquad u|_{r=a}=f(\theta) .
$$

Separate variables with $u=R\Theta$:

$$
\frac{d}{dr}\Big(r^2\frac{dR}{dr}\Big)-\lambda R=0,\qquad \frac1{\sin\theta}\frac{d}{d\theta}\Big(\sin\theta\frac{d\Theta}{d\theta}\Big)+\lambda\Theta=0,\qquad \Theta(0)\ \text{bounded},\ \Theta(\pi)\ \text{bounded}.
$$

Making the substitution $x=\cos\theta$, $y(x)=\Theta(\theta)$, this becomes

$$
\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+\nu(\nu+1)y=0,\qquad y(\pm1)\ \text{bounded}\qquad\text{(Legendre)}.
$$

**Method 1.** The solution is $y=c_1y_1(x)+c_2y_2(x)$, with $y_{1,2}$ the series solutions around $x=0$. But requiring $y(\pm1)$ to be bounded forces $\nu$ to take special values.

**Method 2.** Series solution around $x=1$: $y=c_1P_\nu(x)+c_2Q_\nu(x)$.

- $Q_\nu(x)$ diverges at $x=\pm1$ $\Rightarrow$ $c_2=0$;

- $P_\nu(x)$ converges at $x=1$ but diverges at $x=-1$.

Observe

$$
P_\nu(x)=\sum_{n=0}^\infty\frac1{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}\Big(\frac{x-1}{2}\Big)^n,
$$

$$
P_\nu(-1)=\sum_{n=0}^\infty\frac{(-1)^n}{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}=-\frac{\sin\nu\pi}{\pi}\sum_{n=0}^\infty\frac{\Gamma(n+\nu+1)\Gamma(n-\nu)}{(n!)^2} .
$$

By Stirling's approximation,

$$
\frac{\Gamma(n+\nu+1)\Gamma(n-\nu)}{(n!)^2}\sim\frac1n\qquad\text{diverges!}
$$

We also need the denominator to diverge: $\nu-n+1=0,-1,-2,\cdots$, requiring $\nu=-1,0,1,2,3,\cdots$ (using the series solution around $x=0$, this can also be understood as the series terminating), $\lambda=\nu(\nu+1)=0,0,\cdots$.

Then $P_\nu(x)$ is a polynomial of degree $l$, i.e. the degree-$l$ **Legendre polynomial**:

$$
P_l(x)=\sum_{n=0}^l\frac1{(n!)^2}\frac{(l+n)!}{(l-n)!}\Big(\frac{x-1}{2}\Big)^n .
$$

The spherical Laplace eigenvalue problem requires $\nu=0,1,2,\cdots$.

> **[Rodrigues Formula]**
> 
> $$P_l(x)=\frac1{2^l\,l!}\frac{d^l}{dx^l}(x^2-1)^l .$$
>

## 9.2　Properties of Legendre Polynomials

$P_l(x)$ is

$$
\frac{d}{dx}\Big((1-x^2)\frac{dy}{dx}\Big)+l(l+1)y=0,\qquad y(\pm1)\ \text{bounded}
$$

an eigenfunction of this problem; then the Legendre polynomials are **orthogonal**

$$
\int_{-1}^1P_lP_k\,dx=0,\qquad k\neq l .
$$

Eigenfunction property: $-l(l+1)$ is the eigenvalue: $\frac{d}{dx}\big((1-x^2)\frac{dy}{dx}\big)=-l(l+1)y$.

It can also be proved by brute force: consider $\displaystyle\int_{-1}^1x^kP_l(x)\,dx$.

- When $k\pm l$ is odd $\longrightarrow$ it must vanish, since $P_l(x)$ contains only every other power;

- When $k\pm l$ is even: **using Rodrigues**,

$$
\begin{aligned} \int_{-1}^1x^kP_l(x)\,dx&=\frac1{2^l\,l!}\int_{-1}^1x^k\frac{d^l}{dx^l}(x^2-1)^l\,dx\\ &=\frac1{2^l\,l!}\Big[x^k\frac{d^{l-1}}{dx^{l-1}}(x^2-1)^l\Big|_{-1}^1-k\int_{-1}^1x^{k-1}\frac{d^{l-1}}{dx^{l-1}}(x^2-1)^l\,dx\Big], \end{aligned}
$$

The term $\frac{d^{l-1}}{dx^{l-1}}(x^2-1)^l$ in the boundary term takes equal values at $\pm1$.

$$
\Rightarrow\ \int_{-1}^1x^kP_l(x)=\frac1{2^l\,l!}\int_{-1}^1x^k\frac{d^l}{dx^l}(x^2-1)^l\,dx=-\frac1{2^l\,l!}\int_{-1}^1x^k\frac{d^l}{dx^l}(x^2-1)^l\cdots
$$

Integrating by parts $l$ times:

$$
\int_{-1}^1x^kP_l(x)\,dx=\frac{(-1)^l}{2^l\,l!}\int_{-1}^1\frac{d^lx^k}{dx^l}(x^2-1)^l\,dx .
$$

When $k< l$ we have $\displaystyle\int_{-1}^1x^kP_l(x)\,dx=0$, which gives the orthogonality.

Continue with $k=l+2n$, $n=0,1,2,\cdots$:

$$
\int_{-1}^1x^kP_l(x)\,dx=\frac{(-1)^l}{2^l\,l!}\int_{-1}^1\frac{d^lx^k}{dx^l}(x^2-1)^l\,dx .
$$

For $k=l+2n$

$$
\int_{-1}^1x^{l+2n}P_l(x)\,dx=\frac{(-1)^l}{2^l\,l!}\int_{-1}^1\frac{d^lx^{l+2n}}{dx^l}(x^2-1)^l\,dx =\frac1{2^l\,l!}\frac{(l+2n)!}{(2n)!}\int_{-1}^1x^{2n}(1-x^2)^l\,dx .
$$

Substituting $x^2=t$ $\Rightarrow$

$$
\begin{aligned} \int_{-1}^1x^{l+2n}P_l(x)\,dx&=\frac1{2^l\,l!}\frac{(l+2n)!}{(2n)!}\int_0^1t^{n-\frac12}(1-t)^l\,dt \ \overset{\text{Beta function}}{=\!=\!=}\ \frac1{2^l\,l!}\frac{(l+2n)!}{(2n)!}\frac{\Gamma(n+\frac12)\Gamma(l+1)}{\Gamma(n+l+\frac32)}\\ &=\frac1{2^l}\frac{(l+2n)!}{(2n)!}\,\frac{1}{\frac{2n+2l+1}{2}\cdot\frac{2n+2l-1}{2}\cdots\frac{2n+1}{2}} =2\,\frac{(l+2n)!}{(2n)!}\,\frac{1}{\frac{(2n+2l+1)!}{(2n)!\,(2n+2l)\cdots(2n+2)}}\\ &=\frac{2\,(l+2n)!\cdot2^l(n+l)!}{(2n+2l+1)!\,n!}=2^{l+1}\frac{(2n+l)!\,(n+l)!}{(2n+2l+1)!\,n!} . \end{aligned}
$$

For $k=l$, $n=0$ (special!), we have

$$
\begin{aligned} \int_{-1}^1x^lP_l(x)\,dx&=\frac1{2^l\,l!}\frac{(l+2n)!}{(2n)!}\frac{\Gamma(n+\frac12)\Gamma(l+1)}{\Gamma(n+l+\frac32)} =\frac1{2^l}\frac{\Gamma(\frac12)\,l!}{\Gamma(l+\frac32)} =\frac{l!}{2^l}\,\frac{\Gamma(\frac12)}{\frac{2l+1}{2}\cdots\frac12\,\Gamma(\frac12)}\\ &=\frac{l!}{2^l}\,\frac{2^{l+1}2^l\,l!}{(2l+1)!}=2^{l+1}\frac{(l!)^2}{(2l+1)!} . \end{aligned}
$$

From this

$$
\int_{-1}^1P_l(x)P_l(x)\,dx=c_l\times2^{l+1}\frac{(l!)^2}{(2l+1)!}=\frac{2}{2l+1} .
$$

> **[Summary: Orthonormality of Legendre Polynomials]**
> 
> $$\int_{-1}^1P_kP_l\,dx=\frac{2\delta_{kl}}{2l+1},\qquad\text{i.e.}\qquad \int_0^\pi P_k(\cos\theta)P_l(\cos\theta)\sin\theta\,d\theta=\frac{2\delta_{kl}}{2l+1} ,$$
>
> $\Updownarrow$ $P_k(\cos\theta)$, $P_l(\cos\theta)$ are orthogonal on $[0,\pi]$ with weight function $\sin\theta$.
>

The weight function $\sin\theta$ comes from the differential equation $\frac{d}{d\theta}\big[\sin\theta\frac{d\Theta}{d\theta}\big]+\lambda\sin\theta\,\Theta=0$: it is the factor following the eigenvalue $\lambda$, namely $\sin\theta$.

A piecewise function on $[-1,1]$ can be expanded as (**in the sense of convergence in the mean**)

$$
f(x)=\sum_{l=0}^\infty c_lP_l(x),\qquad c_l=\frac{2l+1}{2}\int_{-1}^1f(x)P_l(x)\,dx .
$$

**Def** (**convergence in the mean** of a series)

$$
\lim_{N\to\infty}\int_{-1}^1\Big|f(x)-\sum_{l=0}^Nc_lP_l(x)\Big|^2dx=0 ,
$$

i.e. the variance $\to0$. One can also expand, on $[0,\pi]$, the function $f(\theta)$ (note the weight function $\sin\theta$):

$$
f(\theta)=\sum_{l=0}^\infty c_lP_l(\cos\theta),\qquad c_l=\frac{2l+1}{2}\int_0^\pi f(\theta)P_l(\cos\theta)\sin\theta\,d\theta .
$$

**Example 13** Legendre polynomial expansion of $x^3$

$$
c_l=\frac{2l+1}{2}\int_{-1}^1x^3P_l(x)\,dx .
$$

Nonzero cases: $\int_{-1}^1x^{l+2n}P_l(x)\,dx=2^{l+1}\frac{(2n+l)!\,(n+l)!}{(2n+2l+1)!\,n!}$, $n=0,1,2,\cdots$.

$$
\begin{aligned} c_1&=\frac32\int_{-1}^1x^{1+2\times1}P_1(x)\,dx=\frac32\cdot2^{1+1}\cdot\frac{3!\,2!}{5!\,1!}=\frac{6\times6\times2}{120\times1}=\frac35,\\ c_3&=\frac72\cdot2^4\cdot\frac{3!\,3!}{7!\,0!}=\frac{8\cdot6\cdot6}{6\cdot5\cdot4\cdot3\cdot2\cdot1}=\frac{8\cdot6}{120}=\frac25 , \end{aligned}
$$

then


$$
x^3=\frac35P_1(x)+\frac25P_3(x) .
$$

## Conformal Mapping

$$
\Delta_2u=0\ \Leftrightarrow\ u_{xx}+u_{yy}=0 .
$$

Let $\xi=x+iy$, $\eta=x-iy$; the equation becomes $u_{\xi\eta}=0$. Integrating over $\eta$ first: $u_\xi=f(\xi)$ (an arbitrary function), so $u_\xi$ is independent of $\eta$. Then integrating over $\xi$ gives the general solution:

$$
u(x,y)=\int f(\xi)\,d\xi+f_2(\eta)=f_1(\xi)+f_2(\eta)=f_1(x+iy)+f_2(x-iy) ,
$$

similar to the traveling-wave solution of the wave equation. The physical quantity $u$ is real, so $f_1$ and $f_2$ must be complex conjugates of each other, and then

$$
u=\mathrm{Re}\,f(z)\quad\text{or}\quad u=\mathrm{Im}\,f(z) ,
$$

i.e. $u$ is the real or imaginary part of an arbitrary analytic function.

Use a suitable transformation $\zeta=\zeta(z)$, $z=z(\zeta)$, that is,

$$
\begin{cases}\xi=\xi(x,y)\\ \eta=\eta(x,y)\end{cases}
$$

to change the shape of the domain, requiring $\zeta$ to be analytic. Then $u_{xx}+u_{yy}=f(x,y)$ becomes

$$
u_{\xi\xi}+u_{\eta\eta}=\frac{1}{|\zeta'(z)|^2}f\big[x(\xi,\eta),y(\xi,\eta)\big] ,
$$

so the charge density is multiplied by $1/|\zeta'(z)|^2$.

![Figure 9](/posts/mathematical-physics-equations-note-2/fig_9.png)

$$
\frac{i-1}{i+1}=\frac{\sqrt2\,e^{i\frac{3\pi}{4}}}{\sqrt2\,e^{i\frac{\pi}{4}}}=i,\qquad \frac{-i-1}{-i+1}=\cdots
$$

If

$$
f(x)=\begin{cases}0,& x<0\\ x^3,& x\geq0\end{cases}
$$

then

$$
\begin{aligned} \int_{-1}^1f(x)P_l(x)\,dx&=\int_0^1x^3P_l(x)\,dx=\frac1{2^l\,l!}\int_0^1x^3\frac{d^l}{dx^l}(x^2-1)^l\,dx\\ &=\frac1{2^l\,l!}\Big[x^3\frac{d^{l-1}}{dx^{l-1}}(x^2-1)^l\Big|_0^1-\int_0^13x^2\frac{d^{l-1}}{dx^{l-1}}(x^2-1)^l\,dx\Big]\\ &=\frac1{2^l\,l!}\Big[(-1)^3\,3!\int_0^1\frac{d^{l-3}}{dx^{l-3}}(x^2-1)^l\,dx\Big] =-\frac{3!}{2^l\,l!}\,\frac{d^{l-4}}{dx^{l-4}}(x^2-1)^l\Big|_0^1 , \end{aligned}
$$

$$
c_l=-\frac{2l+1}{2}\,\frac{3!}{2^l\,l!}\,\frac{d^{l-4}}{dx^{l-4}}(x^2-1)^l\Big|_0^1 .
$$

### 9.2.2　Generating Function of the Legendre Polynomials

![Figure 10](/posts/mathematical-physics-equations-note-2/fig_10.png)

The potential at the point $(r,\theta,\phi)$ is proportional to

$$
\frac1{\sqrt{r^2+r'^2-2rr'\cos\theta}}= \begin{cases}\dfrac1r\,\dfrac1{\sqrt{1-2xt+t^2}}, & t=r'/r\\[10pt] \dfrac1{r'}\,\dfrac1{\sqrt{1-2xt+t^2}}, & t=r/r'\end{cases}
$$

With $x=\cos\theta$ and the convention $\dfrac1{\sqrt{1-2xt+t^2}}\Big|_{t=0}=1$ $\Rightarrow$ the function is analytic in a neighborhood of $t=0$. Taylor-expanding around $t=0$:

$$
\frac1{\sqrt{1-2xt+t^2}}=\sum_{l=0}^\infty c_lt^l .
$$

One can prove that

> **[Generating function of the Legendre functions]**
> 
> $$\frac1{\sqrt{1-2xt+t^2}}=\sum_{l=0}^\infty P_l(x)\,t^l .$$
>

that is,

$$
\frac{\partial^l}{\partial t^l}\Big(\frac1{\sqrt{1-2xt+t^2}}\Big)\Big|_{t=0}=l!\,P_l(x) ,
$$

from which many important properties follow.

Setting $x=1$ gives

$$
\frac1{\sqrt{1-2t+t^2}}=\frac1{1-t}=1+t+t^2+\cdots,\qquad P_l(1)=\frac1{l!}\frac{\partial^l}{\partial t^l}\Big(\frac1{1-t}\Big)\Big|_{t=0}=\frac1{l!}\frac{\partial^l(t^l)}{\partial t^l}=1 .
$$

Since

$$
\frac1{\sqrt{1-2xt+t^2}}=\frac1{\sqrt{1-2(-x)(-t)+(-t)^2}} ,
$$

we have

$$
\sum_{l=0}^\infty P_l(x)t^l=\sum_{l=0}^\infty(-1)^lP_l(-x)t^l ,
$$

>
> $$P_l(x)=(-1)^lP_l(-x) .$$
>

Taylor-expanding at $t=0$ (the point $x=0$):

$$
P_l(x)=\sum_{r=0}^{[l/2]}(-1)^r\frac{(2l-2r)!}{2^l\,r!\,(l-r)!\,(l-2r)!}x^{l-2r} ,
$$

which gives the explicit expression for $P_l(x)$.

### 9.2.3　Recurrence Relations of the Legendre Polynomials

$$
\frac1{\sqrt{1-2xt+t^2}}=\sum_{l=0}^\infty P_l(x)t^l ,
$$

differentiating with respect to $t$,

$$
\frac{x-t}{(1-2xt+t^2)^{3/2}}=\sum_{l=1}^\infty lP_l(x)t^{l-1} ,
$$

so

$$
\begin{aligned} &\frac{x-t}{\sqrt{1-2xt+t^2}}=(1-2xt+t^2)\sum_{l=1}^\infty lP_l(x)t^{l-1},\\ &(x-t)\sum_{l=0}^\infty P_l(x)t^l=(1-2xt+t^2)\sum_{l=0}^\infty lP_l(x)t^{l-1},\\ &\sum_{l=0}^\infty\big(xP_l(x)t^l+2xlP_l(x)t^l\big)-\sum_{l=0}^\infty\big(P_l(x)+lP_l(x)\big)t^{l+1}-\sum_{l=0}^\infty lP_l(x)t^{l-1}=0\\ \Rightarrow\ &(2l+1)xP_l(x)-lP_{l-1}(x)-(l+1)P_{l+1}(x)=0 , \end{aligned}
$$

that is,

> **[Recurrence relation]**
> 
> $$(2l+1)xP_l(x)=(l+1)P_{l+1}(x)+lP_{l-1}(x) ,$$
>
> the recurrence relation of $P_l(x)$ ($P_0(x)=1$, $P_1(x)=x$), very useful for numerical computation.
>

$$
\frac1{\sqrt{1-2xt+t^2}}=\sum_{l=0}^\infty P_l(x)t^l ,
$$

differentiating with respect to $x$,

$$
\frac{t}{(1-2xt+t^2)^{3/2}}=\sum_{l=0}^\infty P_l'(x)t^l ,
$$

$$
\begin{aligned} &t\sum_{l=0}^\infty P_l(x)t^l=(1-2xt+t^2)\sum_{l=0}^\infty P_l'(x)t^l\\ \Rightarrow\ &P_l'(x)-2xP_{l-1}'(x)-P_{l-1}(x)+P_{l-2}'(x)=0 \end{aligned}
$$

>
> $$\Rightarrow\ P_l(x)=P_{l+1}'(x)-2xP_l'(x)+P_{l-1}'(x) .$$
>

From the two recurrence relations,

$$
P_{l+1}'(x)=xP_l'(x)+(l+1)P_l(x),\qquad P_{l-1}'(x)=xP_l'(x)-lP_l(x) .
$$

**Example 14** 9.2.2　 $\displaystyle\int_{-1}^1xP_k(x)P_l(x)\,dx$. Use $(2l+1)xP_l(x)=(l+1)P_{l+1}(x)+lP_{l-1}(x)$:

$$
\Rightarrow\ \text{original expression}=\frac1{2l+1}\Big[(l+1)\int P_{l+1}P_k+l\int P_{l-1}P_k\Big] =\frac1{2l+1}\frac{2(l+1)}{2l+3}\delta_{l+1,k}+\frac{l}{2l+1}\frac{2}{2l-1}\delta_{l-1,k} .
$$

**\# Supplement:** **Lagrange expansion formula.** Let $w(z)$ and $\varphi(z)$ be analytic on a contour $C$ and inside $C$, let $z=a$ be a point inside $C$, and suppose that for every point on $C$, denoted $\zeta$, the parameter $t$ satisfies $|t\varphi(\zeta)|<|\zeta-a|$. Then

1.  $z=a+t\varphi(z)$ has exactly one root inside $C$;

2.  $w(z)$ can be expanded as a power series in $t$:

$$
w(z)=w(a)+\sum_{n=1}^\infty\frac{t^n}{n!}\frac{d^{n-1}}{da^{n-1}}\big\{w'(a)[\varphi(a)]^n\big\} .
$$

The Lagrange expansion can be derived from

$$
\frac1{2\pi i}\oint_Cf(z)\frac{\psi'(z)}{\psi(z)}\,dz=\sum n_kf(a_k)-\sum p_jf(b_j)
$$

($a_k$ are the zeros, $b_j$ the poles), by taking $\psi(z)=z-a-t\varphi(z)$ with $f(z)=1$ and $f(z)=w(z)$, together with the Cauchy integral formula and the higher-order derivative formula

$$
\Rightarrow\ \frac1{\zeta-a-t\varphi(\zeta)}=\sum_{n=0}^\infty\frac{[t\varphi(\zeta)]^n}{(\zeta-a)^{n+1}} .
$$

If $\varphi(z)=\dfrac{z^2-1}{2}$ and $z=x+t\varphi(z)$, we get

$$
z=\frac{1-\sqrt{1-2xt+t^2}}{t} .
$$

Taking $w(z)=z$, the Lagrange expansion reads:

$$
\frac{1-\sqrt{1-2xt+t^2}}{t}=x+\sum_{n=1}^\infty\frac{t^n}{n!}\frac{d^{n-1}}{dx^{n-1}}\Big(\frac{x^2-1}{2}\Big)^n .
$$

## 9.4　Applications of the Legendre Polynomials

**A grounded conducting sphere in a uniform electric field.** Let the potential distribution be $u(r,\theta)$.

![Figure 11](/posts/mathematical-physics-equations-note-2/fig_11.png)

*Labels: 极轴 = polar axis.*

$$
u=\underbrace{u_1}_{\text{uniform field}}+\underbrace{u_2}_{\text{field of the induced charge}} .
$$

- Physics: the induced charge is distributed only on the spherical surface $r=a$;

- Mathematics: $u_2$ satisfies the Laplace equation, and the solution is fixed by the boundary conditions.

$$
u_1=-E_0z=-E_0r\cos\theta .
$$

$u_2$ satisfies $\Delta u_2=0$ with the boundary conditions

$$
u_2|_{\theta=0},\ u_2|_{\theta=\pi}\ \text{bounded},\qquad u_2|_{r=a}=E_0a\cos\theta-u_0,\qquad u_2|_{r\to\infty}\to0 .
$$

Separating variables, $u_2=R(r)\Theta(\theta)$,

$$
\Rightarrow\ \begin{cases}\dfrac1{\sin\theta}\dfrac{d}{d\theta}\Big[\sin\theta\dfrac{d\Theta}{d\theta}\Big]+\lambda\Theta=0,\qquad \Theta(0)\ \text{bounded},\ \Theta(\pi)\ \text{bounded}\\[10pt] \dfrac{d}{dr}\Big(r^2\dfrac{dR}{dr}\Big)-\lambda R=0\end{cases}
$$

The eigenvalues of $\Theta$ are $\lambda_l=l(l+1)$, $l=0,1,2,3,\cdots$, with $y_l(x)=P_l(x)$ and $\Theta_l(\theta)=P_l(\cos\theta)$.

**3. Superpose to obtain the general solution.** First solve the ODE:

$$
\frac{d}{dr}\Big[r^2\frac{dR_l(r)}{dr}\Big]-l(l+1)R_l(r)=0\ \Rightarrow\ r^2R_l''(r)+2rR_l'(r)-l(l+1)R_l(r)=0 ,
$$

an Euler equation: $\lambda(\lambda-1)+2\lambda-l(l+1)=0$, $(\lambda-l)(\lambda+l+1)=0$. The solution is

$$
R_l(r)=A_lr^l+B_lr^{-l-1},\qquad\text{so}\quad u_2(r,\theta)=\sum_{l=0}^\infty\big(A_lr^l+B_lr^{-l-1}\big)P_l(\cos\theta) .
$$

Fix the coefficients using the orthogonality of the eigenfunctions: as $r\to\infty$, $u\to0$, so

$$
u_2(r,\theta)=\sum_{l=0}^\infty B_lr^{-l-1}P_l(\cos\theta) .
$$

The boundary condition

$$
u(r=a,\theta)=E_0a\cos\theta-u_0=E_0aP_1(\cos\theta)-u_0P_0(\cos\theta) \ \Rightarrow\ u_2(a,\theta)=\sum_{l=0}^\infty B_la^{-l-1}P_l(\cos\theta) ,
$$

gives $B_0=-u_0a$, $B_1=E_0a^3$, $B_l=0$ ($l\geq2$), hence

$$
u_2(r,\theta)=\underbrace{-u_0\frac ar}_{\text{point-charge field}}+\underbrace{\frac{E_0a^3}{r^2}\cos\theta}_{\text{dipole field}} .
$$

**The Laplace equation in spherical coordinates**

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)+\frac1{r^2\sin^2\theta}\frac{\partial^2u}{\partial\varphi^2}=0 .
$$

Separate variables with $u=S(\theta,\varphi)R(r)$:

$$
S\frac{d}{dr}\Big(r^2\frac{dR}{dr}\Big)+\Big[\frac1{\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial S}{\partial\theta}\Big)+\frac1{\sin^2\theta}\frac{\partial^2S}{\partial\varphi^2}\Big]R=0
$$

$$
\Rightarrow\ \begin{cases}\dfrac{d}{dr}\Big(r^2\dfrac{dR}{dr}\Big)+\lambda R(r)=0 & \text{(radial equation in a spherical domain)}\\[10pt] \dfrac1{\sin\theta}\dfrac{\partial}{\partial\theta}\Big(\sin\theta\dfrac{\partial S}{\partial\theta}\Big)+\dfrac1{\sin^2\theta}\dfrac{\partial^2S}{\partial\varphi^2}-\lambda S=0\end{cases}
$$

**The Laplace equation in cylindrical coordinates**

$$
\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial u}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2u}{\partial\varphi^2}+\frac{\partial^2u}{\partial z^2}=0 .
$$

If independent of $z$: $r\dfrac{\partial}{\partial r}\Big(r\dfrac{\partial u}{\partial r}\Big)+\dfrac{\partial^2u}{\partial\varphi^2}=0$. The radial eigenvalue problem in a cylindrical domain is

$$
r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\lambda R(r)=0 .
$$

For the radial equation in spherical coordinates, make the transformation $R(r)=\dfrac{w(r)}{\sqrt r}$; then

$$
\frac{dR}{dr}=\frac{\frac{dw}{dr}\sqrt r-\frac12\frac1{\sqrt r}w}{r} ,
$$

and substituting gives

$$
\begin{aligned} \frac{d}{dr}\Big(r^2\frac{dR}{dr}\Big)&=\frac32\sqrt r\,w'+r^{\frac32}w''-\frac14\frac1{\sqrt r}w-\frac12\sqrt r\,w' =\frac1{\sqrt r}\Big(r^2w''+rw'-\frac14w\Big), \end{aligned}
$$

$$
\frac{d}{dr}\Big(r^2\frac{dR}{dr}\Big)+\lambda R=0\ \Leftrightarrow\ r^2w''+\cdots \ \Leftrightarrow\ r(rw')'+\Big(\lambda-\frac14\Big)w=0 .
$$

So the spherical and cylindrical radial problems are essentially the same:

Spherical; cylindrical.

Eigenvalue $\lambda$; $\Longleftrightarrow$; eigenvalue $\lambda-\frac14$.

Eigenfunction $R(r)$; eigenfunction $\sqrt r\,R(r)$.

### 9.4.2　Potential of a Uniformly Charged Ring

![Figure 12](/posts/mathematical-physics-equations-note-2/fig_12.png)

$u$ is independent of $\varphi$, so $u=u(r,\theta)$. The Laplace equation:

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)=0,\qquad (r,\theta)\neq(a,\pi/2),
$$

$$
u|_{\theta=0},\ u|_{\theta=\pi}\ \text{bounded};\qquad u|_{r=0}\ \text{bounded},\quad u|_{r\to\infty}\to0 .
$$

This is not a well-posed problem: nothing in it reflects the source of the electrostatic potential.

The charge density is $C\delta(r-a)\delta(\theta-\pi/2)$, and the constant $C$ is fixed by the total charge:

$$
\iiint C\delta(r-a)\delta(\theta-\pi/2)\,r^2\sin\theta\,dr\,d\theta\,d\varphi=Q ,
$$

which gives $2\pi Ca^2=Q$, $C=\frac{Q}{2\pi a^2}$. The equation becomes

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)=-\frac1{\varepsilon_0}\frac{Q}{2\pi a^2}\delta(r-a)\delta\Big(\theta-\frac\pi2\Big),
$$

$$
u|_{\theta=0},\ u|_{\theta=\pi}\ \text{bounded};\qquad u|_{r=0}\ \text{bounded},\quad u|_{r\to\infty}\to0 .
$$

The general solution is

$$
u(r,\theta)=\begin{cases}\displaystyle\sum_{l=0}^\infty A_lr^lP_l(\cos\theta), & r< a\\[10pt] \displaystyle\sum_{l=0}^\infty B_lr^{-l-1}P_l(\cos\theta), & r>a\end{cases}
$$

This uses that the equation is the Laplace equation for $r\neq a$, the periodic boundary condition, boundedness at $r=0$, and, as $r\to\infty$, $u\to0$.

We have not yet used the charge distribution at $r=a$:

- at $r=a$, $u$ is continuous: $u(r,\theta)\big|_{r=a-}^{r=a+}=0$;

- at $r=a$ the radial derivative is discontinuous:

$$
r^2\frac{\partial u}{\partial r}\Big|_{r=a-}^{r=a+}=\int_{a-}^{a+}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)dr=-\frac{Q}{2\pi\varepsilon_0}\delta\Big(\theta-\frac\pi2\Big) .
$$

**Fix the coefficients with the matching conditions.**

$$
u(r,\theta)\Big|_{r=a-}^{r=a+}=0\ \Rightarrow\ \sum A_la^lP_l(\cos\theta)=\sum B_la^{-l-1}P_l(\cos\theta)\ \Rightarrow\ A_la^l=B_la^{-l-1} ;
$$

$$
r^2\frac{\partial u}{\partial r}\Big|_{r=a-}^{r=a+}=-\frac{Q}{2\pi\varepsilon_0}\delta\Big(\theta-\frac\pi2\Big) \ \Rightarrow\ \sum_{l=0}^\infty\big(lA_la^{l+1}+(l+1)B_la^{-l}\big)P_l(\cos\theta)=\frac{Q}{2\pi\varepsilon_0}\delta\Big(\theta-\frac\pi2\Big) .
$$

**Expand $\delta(\theta-\frac\pi2)$ in $P_l(\cos\theta)$:**

$$
\delta\Big(\theta-\frac\pi2\Big)=\sum_{l=0}^\infty c_lP_l(\cos\theta),\qquad\text{using}\ \int_0^\pi P_l(\cos\theta)P_k(\cos\theta)\sin\theta\,d\theta=\frac{2\delta_{lk}}{2l+1},
$$

$$
c_l=\frac{2l+1}{2}\int_0^\pi\delta\Big(\theta-\frac\pi2\Big)P_l(\cos\theta)\sin\theta\,d\theta=\frac{2l+1}{2}P_l(0) .
$$

That is,

$$
\sum_{l=0}^\infty\big(lA_la^{l+1}+(l+1)B_la^{-l}\big)P_l(\cos\theta)=\sum_{l=0}^\infty\frac{Q}{2\pi\varepsilon_0}\frac{2l+1}{2}P_l(0)P_l(\cos\theta)
$$

$$
\Rightarrow\ \begin{cases}A_l\,l\,a^{l+1}+(l+1)B_la^{-l}=\dfrac{Q}{2\pi\varepsilon_0}\dfrac{2l+1}{2}P_l(0)\\[8pt] A_la^l=B_la^{-l-1}\end{cases} \ \Rightarrow\ A_l\,l\,a^{l+1}+(l+1)A_la^{l+1}=\frac{Q}{4\pi\varepsilon_0}(2l+1)P_l(0)
$$

$$
\Rightarrow\ A_l=\frac{Q}{4\pi\varepsilon_0}a^{-l-1}P_l(0),\qquad B_l=\frac{Q}{4\pi\varepsilon_0}a^lP_l(0) .
$$

We obtain

$$
u(r,\theta)=\begin{cases}\displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty\Big(\frac ra\Big)^lP_l(0)P_l(\cos\theta), & r< a\\[12pt] \displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty\Big(\frac ar\Big)^{l+1}P_l(0)P_l(\cos\theta), & r>a\end{cases}
$$

Further, we can substitute the numerical values of $P_l(0)$:

$$
P_l(x)=\sum_{r=0}^{[l/2]}(-1)^r\frac{(2l-2r)!}{2^l\,r!\,(l-r)!\,(l-2r)!}x^{l-2r} ,
$$

For $l$ odd: $P_l(0)=0$; for $l$ even: $P_l(0)=(-1)^{l/2}\dfrac{l!}{2^l(\frac l2)!(\frac l2)!}$. Therefore

$$
P_{2l}(0)=(-1)^l\frac{(2l)!}{2^{2l}(l!)^2} ,
$$

we get

$$
u(r,\theta)=\begin{cases}\displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty(-1)^l\frac{(2l)!}{2^{2l}(l!)^2}\Big(\frac ra\Big)^{2l}P_{2l}(\cos\theta), & r< a\\[12pt] \displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty(-1)^l\frac{(2l)!}{2^{2l}(l!)^2}\Big(\frac ar\Big)^{2l+1}P_{2l}(\cos\theta), & r>a\end{cases}
$$

The solution above does not follow the general procedure. In general one should expand the inhomogeneous term in the eigenfunctions of the homogeneous problem: the homogeneous equation is the Laplace equation, so expand in the $\theta$ eigenfunctions $P_l(\cos\theta)$, i.e.

$$
u(r,\theta)=\sum_{l=0}^\infty R_l(r)P_l(\cos\theta),\qquad -\frac1{\varepsilon_0}\frac{Q}{2\pi a^2}\delta(r-a)\delta\Big(\theta-\frac\pi2\Big)=\sum_{l=0}^\infty g_l(r)P_l(\cos\theta) .
$$

This gives

$$
g_l(r)=\frac{2l+1}{2}\int_0^\pi-\frac{Q}{2\pi\varepsilon_0a^2}\delta(r-a)\delta\Big(\theta-\frac\pi2\Big)P_l(\cos\theta)\sin\theta\,d\theta =-\frac{(2l+1)Q}{4\pi\varepsilon_0a^2}P_l(0)\delta(r-a) .
$$

Then, with the conditions that $R_l(r)|_{r=0}$ is bounded and $R_l(r)|_{r\to\infty}\to0$, substituting the solution into the equation gives

$$
\begin{cases} \dfrac{d}{dr}\Big(r^2\dfrac{dR_l}{dr}\Big)-l(l+1)R_l=-\dfrac{(2l+1)Q}{4\pi\varepsilon_0}P_l(0)\delta(r-a)\\[10pt] R_l(r)|_{r=0}\ \text{bounded},\quad R_l(r)|_{r\to\infty}\to0 \end{cases}
$$

Then $R_l(r)$ can be split into two parts, $0< r< a$ and $r>a$ (similar to solving for a $\delta$ potential), $\Rightarrow$ and the coefficients are fixed by orthogonality.

$\triangle$ This problem contains a **$\delta$ function**, so the solution takes a **special approach** $\to$ homogeneous equations in different regions & matching conditions.

$\triangle$ The superposition coefficients can also be found by a more convenient method:

$$
u(r,\theta)=\begin{cases}\displaystyle\sum_{l=0}^\infty A_lr^lP_l(\cos\theta), & r< a\\[10pt] \displaystyle\sum_{l=0}^\infty B_lr^{-l-1}P_l(\cos\theta), & r>a\end{cases}
$$

Directly evaluate, along a particular $\theta$ direction, the potential $u$, such as $u|_{\theta=0}$ (the axis direction) and $u|_{\theta=\pi}$:

$$
u\big|_{\theta=0\text{ or }\pi}=\frac{Q}{4\pi\varepsilon_0\sqrt{a^2+r^2}}=\sum(\cdots)P_l(\cos\theta_0) ,
$$

The left side is known; $(\cdots)$ is a power series in $r$. It suffices to expand $\dfrac{Q}{4\pi\varepsilon_0\sqrt{a^2+r^2}}$ in $r$. Since $P_l(1)=(-1)^lP_l(-1)=1$,

$$
u(r,\theta)\big|_{\theta=0\text{ or }\pi}=\begin{cases}\displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty(-1)^l\frac{(2l)!}{2^{2l}(l!)^2}\Big(\frac ra\Big)^{2l}, & r< a\\[12pt] \displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty(-1)^l\frac{(2l)!}{2^{2l}(l!)^2}\Big(\frac ar\Big)^{2l+1}, & r>a\end{cases}
$$

where $(-1)^l\frac{(2l)!}{2^{2l}(l!)^2}$ is the expansion coefficient of $\frac1{\sqrt{a^2+r^2}}$.

### 9.4.3　Junction Conditions

**Def** (**junction condition**) When the medium or the source distribution changes abruptly $\Rightarrow$ supplement the information at the point of the jump.

$\triangle$ The solutions take different forms away from the jump point: junction conditions + the conditions defining the problem $\Rightarrow$ a unique solution.

An abrupt change in the source distribution $\Rightarrow$ the junction conditions are used when fixing the coefficients, e.g. $r^2\frac{\partial u}{\partial r}\big|_{a-}^{a+}$ in the example above.

**Example 15**　 Two uniform, flexible strings of different materials, with lengths $l_1$ and $l_2$. The wave equations are

$$
\frac{\partial^2u}{\partial t^2}-a_1^2\frac{\partial^2u}{\partial x^2}=0,\quad x\in(0,l_1);\qquad \frac{\partial^2u}{\partial t^2}-a_2^2\frac{\partial^2u}{\partial x^2}=0,\quad x\in(l_1,l_1+l_2).
$$

The boundary & initial conditions keep the same form:

$$
u|_{x=0}=u|_{x=l_1+l_2}=0,\qquad u|_{t=0}=\phi(x),\quad \frac{\partial u}{\partial t}\Big|_{t=0}=\psi(x) .
$$

Supplement with junction conditions: the motion and the force are the same on both sides of the junction point,

$$
u\Big|_{l_1^-}^{l_1^+}=0,\qquad \frac{\partial u}{\partial x}\Big|_{l_1^-}^{l_1^+}=0 .
$$

Separate variables in both regions simultaneously:

$$
\begin{cases}X_L''+\lambda_1X_L=0\\ T_L''+\lambda_1a_1^2T_L=0\end{cases}\ x\in(0,l_1);\qquad \begin{cases}X_R''+\lambda_2X_R=0\\ T_R''+\lambda_2a_2^2T_R=0\end{cases}\ x\in(l_1,l_1+l_2).
$$

The boundary conditions are separated as well: $X_L(0)=X_R(l_1+l_2)=0$. The junction conditions give

$$
T_L(t)X_L(l_1)=T_R(t)X_R(l_1),\qquad T_L(t)X_L'(l_1)=T_R(t)X_R'(l_1)
$$

$\Downarrow$ $T_L(t)$ and $T_R(t)$ are proportional, so we may take $T_L=T_R$:

$$
\begin{cases}T_L(t)=T_R(t)\\ X_L(l_1)=X_R(l_1)\\ X_L'(l_1)=X_R'(l_1)\end{cases}
$$

Substituting $T_L(t)=T_R(t)=T(t)$ into

$$
\begin{cases}T_L''+\lambda_1a_1^2T_L=0\\ T_R''+\lambda_2a_2^2T_R=0\end{cases} \quad\text{gives}\quad \lambda_1a_1^2=\lambda_2a_2^2=\omega^2,\qquad T''+\omega^2T=0 .
$$

$\Downarrow$ Substituting this relation into the eigenvalue problem (an ODE with junction conditions):

$$
\begin{aligned} &X_L''+\Big(\frac{\omega}{a_1}\Big)^2X_L=0, && X_R''+\Big(\frac{\omega}{a_2}\Big)^2X_R=0,\\ &X_L(0)=0, && X_R(l_1+l_2)=0,\\ &X_L(l_1)=X_R(l_1), && X_L'(l_1)=X_R'(l_1), \end{aligned}
$$

$$
\Rightarrow\ X_L=A\sin\frac{\omega}{a_1}x,\qquad X_R=B\sin\frac{\omega}{a_2}(l_1+l_2-x)
$$

(using the equations & boundary conditions). The junction conditions $\Rightarrow$

$$
\begin{cases}A\sin\Big(\dfrac{\omega l_1}{a_1}\Big)=B\sin\dfrac{\omega l_2}{a_2}\\[10pt] \dfrac{A}{a_1}\cos\Big(\dfrac{\omega l_1}{a_1}\Big)=-\dfrac{B}{a_2}\cos\Big(\dfrac{\omega l_2}{a_2}\Big)\end{cases} \ \Rightarrow\ a_1\tan\Big(\frac{l_1}{a_1}\omega\Big)+a_2\tan\Big(\frac{l_2}{a_2}\omega\Big)=0 ,
$$

a transcendental equation for $\omega$, so $\omega$ takes discrete values. $\omega_n$ is an intersection of $a_1\tan(\frac{l_1}{a_1}\omega)$ and $-a_2\tan(\frac{l_2}{a_2}\omega)$, with the corresponding

$$
X_n(x)=\begin{cases}\sin\dfrac{\omega_n}{a_2}l_2\,\sin\dfrac{\omega_n}{a_1}x, & (0,l_1)\\[10pt] \sin\dfrac{\omega_n}{a_1}l_1\,\sin\dfrac{\omega_n}{a_2}(l_1+l_2-x), & (l_1,l_1+l_2)\end{cases}
$$

The eigenfunctions are **piecewise functions**. For piecewise functions to be orthogonal $\Rightarrow$ introduce the appropriate weight factor (weight function, sitting next to the eigenvalue):

$$
\int_0^{l_1+l_2}X_mX_n\mu(x)\,dx=\int_0^{l_1}X_mX_n\mu_1\,dx+\int_{l_1}^{l_1+l_2}X_mX_n\mu_2\,dx .
$$

Let $\mu_1=\dfrac1{a_1^2}$, $\mu_2=\dfrac1{a_2^2}$.

$$
X_L''+\Big(\frac{\omega}{a_1}\Big)^2X_L=0,\qquad X_R''+\Big(\frac{\omega}{a_2}\Big)^2X_R=0
$$

$\Downarrow$ written as

$$
X''+\omega^2\mu(x)X=0 ,
$$

we get $\mu_1=\dfrac1{a_1^2}$, $\mu_2=\dfrac1{a_2^2}$, consistent.

If we regard $\omega^2$ as the eigenvalue, then part of the equation is $\mu(x)X$: $X''+\omega^2\,\mu(x)X=0$, **an interpretation**.

Solve for the eigenfunctions of $X$ region by region (homogeneous boundary conditions, variables separable) $\Downarrow$ when assembling the new eigenfunctions, introduce a **weight factor** (weight function), because the boundaries between regions only carry junction conditions, the boundary conditions are incomplete, and the eigenfunctions are orthogonal with respect to the weight function.

With $X_n$ and $\mu(x)$ we have the complete **orthogonality information** $\Rightarrow$ the coefficients can be found (?).

New solution method, expanding in the eigenfunctions:

$$
u(x,t)=\sum_{n=1}^\infty X_n(x)\big(C_n\sin\omega_nt+D_n\cos\omega_nt\big) ,
$$

The general solution now satisfies the equations, the homogeneous boundary conditions, and the homogeneous junction conditions simultaneously.

Since the eigenvalue problem contains a transcendental equation, in approximations one can keep a few dominant frequencies.

## 9.5　Associated Legendre Functions

**The Laplace equation symmetric in $\phi$**

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)=0
$$

$\Downarrow$ Separating variables, $u=R\Theta$, gives

$$
\frac{\partial_r(r^2\partial_rR)}{R}=-\frac{\frac1{\sin\theta}\partial_\theta(\sin\theta\,\partial_\theta\Theta)}{\Theta}=\lambda \ \Rightarrow\ \begin{cases}\dfrac{\partial}{\partial r}\Big(r^2\dfrac{\partial}{\partial r}R\Big)-\lambda R=0\\[10pt] \dfrac1{\sin\theta}\dfrac{\partial}{\partial\theta}\Big(\sin\theta\dfrac{\partial\Theta}{\partial\theta}\Big)+\lambda\Theta=0\end{cases}
$$

The substitution $x=\cos\theta$, $y(x)=\Theta(\theta)$ gives the Legendre equation; the eigenvalues are $\lambda_l=l(l+1)$, $l=0,1,2,\cdots$; the eigenfunctions are $P_l(\cos\theta)$.

**The Laplace equation not symmetric in $\phi$**

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)+\frac1{r^2\sin^2\theta}\frac{\partial^2u}{\partial\phi^2}=0
$$

$\Downarrow$ Separating variables, $u=R(r)S(\theta,\phi)$,

$$
\Rightarrow\ \begin{cases}\text{same radial equation:}\ \partial_r(r^2\partial_rR)-\lambda R=0\\[4pt] \dfrac1{\sin\theta}\partial_\theta(\sin\theta\,\partial_\theta S)+\dfrac1{\sin^2\theta}\partial_{\phi\phi}S+\lambda S=0\end{cases}
$$

$\Downarrow$ Separate further, $S(\theta,\phi)=\Theta(\theta)\Phi(\phi)$:

$$
\sin\theta\,\partial_\theta(\sin\theta\,\partial_\theta\Theta)\Phi+\Theta\Phi''+\lambda\sin^2\theta\,\Theta\Phi=0 ,
$$

$\Downarrow$ Divide by $S$:

$$
\frac{\sin\theta\,\partial_\theta(\sin\theta\,\partial_\theta\Theta)}{\Theta}+\lambda\sin^2\theta=-\frac{\Phi''}{\Phi}=\mu .
$$

After separation, the Laplace equation that is not symmetric in $\phi$ becomes

$$
\begin{cases}\dfrac1{\sin\theta}\dfrac{d}{d\theta}\Big(\sin\theta\dfrac{d\Theta}{d\theta}\Big)+\Big(\lambda-\dfrac{\mu}{\sin^2\theta}\Big)\Theta=0\\[10pt] \Phi''=-\mu\Phi\end{cases}
$$

$\Phi$ is easy $\Rightarrow$ with the periodic boundary conditions $\Phi(0)=\Phi(2\pi)$, $\Phi'(0)=\Phi'(2\pi)$ $\Rightarrow$

$$
\mu=m^2,\qquad \Phi_m(\phi)=\begin{cases}\cos m\phi\\ \sin m\phi\end{cases},\quad m=0,1,2,\cdots\qquad\big(\text{or }\Phi_m=e^{im\phi},\ m=0,\pm1,\pm2,\pm3,\cdots\big).
$$

Substituting back into the equation for $\Theta$ gives the eigenvalue problem in $\theta$:

$$
\frac1{\sin\theta}\frac{d}{d\theta}\Big(\sin\theta\frac{d\Theta}{d\theta}\Big)+\Big(\lambda-\frac{m^2}{\sin^2\theta}\Big)\Theta=0,\qquad \Theta|_{\theta=0}\ \text{bounded},\ \Theta|_{\theta=\pi}\ \text{bounded}.
$$

Using the same substitution $x=\cos\theta$, $y(x)=\Theta(\theta)$, $\lambda=\nu(\nu+1)$, it becomes

$$
\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+\Big[\nu(\nu+1)-\frac{m^2}{1-x^2}\Big]y=0,\qquad y(\pm1)\ \text{bounded}.
$$

It has one more term than the Legendre equation: the **associated Legendre equation**.

- Solution 1: the power-series method for ODEs;

- Solution 2: find the relation to the Legendre equation.

The properties of the associated Legendre equation at its singular points are the same as for the Legendre equation: $x=\pm1,\infty$ are all regular singular points.

$$
(1-z^2)w''-2zw'+\Big(\nu(\nu+1)-\frac{m^2}{1-z^2}\Big)w=0 .
$$

Near $z=\pm1$ the solution is

$$
w=(z-1)^\rho\sum_{n=0}^\infty c_n(z-1)^n\equiv\xi^\rho\sum_{n=0}^\infty c_n\xi^n=\sum_{n=0}^\infty c_n\xi^{n+\rho} ,
$$

and the equation becomes

$$
\begin{aligned} &(1-z^2)w''-2zw'+\big[\nu(\nu+1)(1-z^2)-m^2\big]w=0\\ &\big[1-(\xi+1)^2\big]w''-2(\xi+1)\big[1-(\xi+1)^2\big]w'+\big[\nu(\nu+1)\big[1-(\xi+1)^2\big]-m^2\big]w=0\\ &\qquad(-\xi^2-2\xi)\qquad(-2\xi-2)(-\xi^2-2\xi)\qquad\nu(\nu+1)(-\xi^2-2\xi)-m^2\\ &(\xi^2+2\xi)w''+(-2\xi^3-6\xi^2-4\xi)w'+\big[\nu(\nu+1)\xi^2+2\nu(\nu+1)\xi+m^2\big]w=0 \end{aligned}
$$

$\xi^{n+\rho-1}$; $2(n+\rho)(n+\rho-1)$.

$\xi^{n+\rho}$; $(n+\rho)(n+\rho-1)-4(n+\rho)+m^2$.

$\xi^{n+\rho+1}$; $-6(n+\rho)+2\nu(\nu+1)$.

$\xi^{n+\rho+2}$; $-2(n+\rho)+\nu(\nu+1)$.

The **indicial equation** of the associated Legendre equation:

$$
\rho(\rho-1)+\rho-\frac{m^2}{4}=0,\qquad\text{which gives}\quad \rho=\pm m/2 .
$$

> Let $w(z)=(1-z^2)^{m/2}v(z)$, factoring out $(1-z^2)^{m/2}$.

$v(z)$ satisfies the **hyperspherical differential equation**:

$$
(1-z^2)v''-2(m+1)zv'+\big[\lambda-m(m+1)\big]v=0 .
$$

Proof by mathematical induction ($v$ is a solution for $m=0$):

$$
(1-z^2)\big(v^{(k)}\big)''-2(k+1)z\big(v^{(k)}\big)'+\big[\lambda-k(k+1)\big]v^{(k)}=0 ,
$$

so for the order-$m$ associated Legendre equation, the solution $v(x)$ is **the order-0 $v(x)$ differentiated $m$ times**. $m=0$ is the Legendre equation, with solutions $P_\nu(z)$ and $Q_\nu(z)$.

The associated Legendre solution is

$$
w(z)=c_1w_1(z)+c_2w_2(z),\qquad w_1(z)=(1-z^2)^{m/2}P_\nu^{(m)}(z),\qquad w_2(z)=(1-z^2)^{m/2}Q_\nu^{(m)}(z) .
$$

Analyze the behavior of $w_1$ and $w_2$ near $z=\pm1$ (in general $P_\nu$ is an infinite series):

$P_\nu(z)$ diverges logarithmically at $z=-1$; $Q_\nu(z)$ diverges logarithmically at both $z=\pm1$.

$P_\nu^{(m)}(z)$ has, at $z=-1$, a pole of order $m$; $Q_\nu^{(m)}(z)$ has, at both $z=\pm1$, a pole of order $m$.

$w_1(z)$ diverges at $z=-1$; $w_2(z)$ diverges at both $z=\pm1$.

$$
y(1)\ \text{bounded}\ \Rightarrow\ c_2=0,\qquad y(-1)\ \text{bounded}\ \Rightarrow\ \nu-m=\text{a natural number}.
$$

The eigenvalues are $\lambda_l=l(l+1)$, $l=m,m+1,m+2,\cdots$; the eigenfunctions are $y_l(z)=c_1(1-z^2)^{m/2}P_l^{(m)}(z)$. Taking $c_1=(-1)^m$, we write

> **[The associated Legendre function of order $m$ and degree $l$]**
> 
> $$y_l(z)=P_l^m(z)=(-1)^m(1-z^2)^{m/2}P_l^{(m)}(z) ,$$
>
> whose properties can be derived from the Legendre functions.
>

**(1) Orthogonality of the associated Legendre functions.** Associated Legendre functions of the same order and different degrees are orthogonal (same equation):

$$
\int_{-1}^1P_l^m(x)P_k^m(x)\,dx=0,\qquad k\neq l .
$$

Orthogonality can be proved.

**Proof by integration:** It is known that

$$
\int_{-1}^1x^kP_l(x)\,dx=\begin{cases}2^{l+1}\dfrac{(l+2n)!\,(l+n)!}{n!\,(2l+2n+1)!}, & k=l+2n,\ n=0,1,2,\cdots\\[8pt] 0\end{cases}
$$

For $k\neq l$, we may take $k< l$,

$$
\begin{aligned} \int_{-1}^1P_l^m(x)P_k^m(x)\,dx&=\int_{-1}^1(1-x^2)^m\frac{d^mP_l(x)}{dx^m}\frac{d^mP_k(x)}{dx^m}\,dx\\ &=(1-x^2)^m\frac{d^mP_k(x)}{dx^m}\frac{d^{m-1}P_l(x)}{dx^{m-1}}\Big|_{-1}^1\\ &\quad-\int_{-1}^1\frac{d}{dx}\Big[(1-x^2)^m\frac{d^mP_k(x)}{dx^m}\Big]\frac{d^{m-1}P_l(x)}{dx^{m-1}}\,dx . \end{aligned}
$$

Each integration by parts $\Rightarrow$ produces a minus sign; the derivative on $P_l(x)$ is lowered by one order; the derivative on the remaining factor is raised by one order. After $m$ integrations by parts,

$$
\begin{aligned} \int_{-1}^1P_l^m(x)P_k^m(x)\,dx&=\int_{-1}^1(1-x^2)^m\frac{d^mP_k(x)}{dx^m}\frac{d^mP_l(x)}{dx^m}\,dx\\ &=(-1)^m\int_{-1}^1\frac{d^m}{dx^m}\Big[(1-x^2)^m\frac{d^mP_k(x)}{dx^m}\Big]P_l(x)\,dx , \end{aligned}
$$

$(1-x^2)^m$ has degree $2m$, $\frac{d^mP_k}{dx^m}$ has degree $k-m$, and $\dfrac{d^m}{dx^m}[\ \cdots\ ]$ is a **polynomial of degree $k$**, so

$$
\int_{-1}^1P_k^mP_l^m\,dx=0 .
$$

Next we compute the squared norm. It is known that

$$
\int_{-1}^1x^lP_l(x)=2^{l+1}\frac{l!\,l!}{(2l+1)!},\qquad P_l(x)=\frac1{2^l\,l!}\frac{d^l}{dx^l}(x^2-1)^l ,
$$

$$
\begin{aligned} \int_{-1}^1P_l^m(x)P_l^m(x)\,dx&=\int_{-1}^1\frac{d^m}{dx^m}\Big[(x^2-1)^m\frac{d^mP_l(x)}{dx^m}\Big]P_l(x)\,dx\\ &=\frac1{2^l\,l!}\int_{-1}^1\frac{d^m}{dx^m}\Big[(x^2-1)^m\frac{d^{m+l}(x^2-1)^l}{dx^{m+l}}\Big]P_l(x)\,dx , \end{aligned}
$$

inside the square brackets, $(x^2-1)^m$ has degree $2m$ and $\frac{d^{m+l}(x^2-1)^l}{dx^{m+l}}$ has degree $l-m$; after taking the $m$-th derivative the degree is $l$. And for $x^k$ ($k< l$) we have $\int_{-1}^1x^kP_l(x)\,dx=0$, so

$$
\int_{-1}^1P_l^m(x)P_l^m(x)\,dx=\frac1{2^l\,l!}\times(\text{coefficient})\times\int_{-1}^1x^lP_l(x)\,dx ,
$$

with coefficient $=\dfrac{d^m}{dx^m}\Big[(x^2-1)^m\dfrac{d^{m+l}(x^2-1)^l}{dx^{m+l}}\Big]$, taken at its $x^l$ term:

$$
\begin{aligned} &\frac{d^m}{dx^m}\Big[\big(x^{2m}+c_1x^{2m-1}+\cdots\big)\Big(\frac{d^{m+l}x^{2l}}{dx^{m+l}}+d_1\frac{d^{m+l}x^{2l-2}}{dx^{m+l}}\Big)\Big] \\ &=\frac{d^m}{dx^m}\Big[\big(x^{2m}\cdot(2l)(2l-1)\cdots(l-m+1)x^{l-m}+\cdots\big)\Big]\\ &=\frac{d^m}{dx^m}\Big[\frac{(2l)!}{(l-m)!}x^{l+m}\Big] =\frac{(2l)!}{(l-m)!}(l+m)\cdots(l+1)x^l=\frac{(2l)!\,(l+m)!}{(l-m)!\,l!}x^l . \end{aligned}
$$

We get

$$
\int_{-1}^1P_l^m(x)P_l^m(x)\,dx=\frac1{2^l\,l!}\times\Big(\frac{(2l)!\,(l+m)!}{(l-m)!\,l!}\Big)\times2^{l+1}\frac{l!\,l!}{(2l+1)!}=\frac{(l+m)!}{(l-m)!}\frac{2}{2l+1}\delta_{kl} .
$$

> **[Summary: orthonormality of the associated Legendre functions]**
> 
> $$\int_{-1}^1P_k^m(x)P_l^m(x)\,dx=\frac{(l+m)!}{(l-m)!}\frac{2}{2l+1}\delta_{kl},$$
>
> or
> 
> $$\int_0^\pi P_k^m(\cos\theta)P_l^m(\cos\theta)\sin\theta\,d\theta=\frac{(l+m)!}{(l-m)!}\frac{2}{2l+1}\delta_{kl} .$$
>

The weight function is $\sin\theta$, coming from the equation

$$
\frac{d}{d\theta}\Big[\sin\theta\frac{d\Theta}{d\theta}\Big]+\Big(\lambda-\frac{m^2}{\sin^2\theta}\Big)\sin\theta\,\Theta=0 .
$$

The associated Legendre equation is unchanged when $m$ is replaced by $-m$, so one can imagine another solution

$$
P_l^{-m}(x)=(-1)^m\frac{(1-x^2)^{-m/2}}{2^l\,l!}\frac{d^{l-m}}{dx^{l-m}}(x^2-1)^l .
$$

This solution is not independent; we have

>
> $$P_l^{-m}(x)=(-1)^m\frac{(l-m)!}{(l+m)!}P_l^m(x)$$
>

The corresponding orthonormality relation is $\displaystyle\int_{-1}^1P_l^m(x)P_{l'}^{-m}(x)\,dx=(-1)^m\frac{2}{2l+1}\delta_{ll'}$.

Keeping $\nu=l$ fixed and regarding it as an eigenvalue problem in $m$, there **should also be orthogonality**:

$$
\int_{-1}^1P_l^mP_l^{m'}\frac{dx}{1-x^2}=\frac1m\frac{(l+m)!}{(l-m)!}\delta_{mm'},\quad m,m'>0;\qquad \int_{-1}^1P_l^mP_l^{-m'}\frac{dx}{1-x^2}=\frac{(-1)^m}{m}\delta_{mm'} ,
$$

where $\frac1{1-x^2}$ is the weight function.

Different $|m|$ $\to$ different eigenvalues $m^2$, hence orthogonal; $m$ and $-m$ $\to$ not necessarily orthogonal (but one can construct orthogonal combinations, linear combinations of $P_l^m$ and $P_l^{-m}$).

### 9.5.2　Spherical Harmonics

Back to the Laplace equation in spherical coordinates:

$$
\begin{cases}\dfrac{d}{dr}\Big(r^2\dfrac{dR}{dr}\Big)-\lambda R=0\\[10pt] \dfrac1{\sin\theta}\dfrac{\partial}{\partial\theta}\Big(\sin\theta\dfrac{\partial S}{\partial\theta}\Big)+\dfrac1{\sin^2\theta}\dfrac{\partial^2S}{\partial\phi^2}+\lambda S=0\end{cases}
$$

This is the eigenvalue problem for the two-variable function $S(\theta,\phi)$. From the separation of variables in the previous section, the eigenfunctions are

$$
S_{lm}(\theta,\phi)=\begin{cases}P_l^m(\cos\theta)\cos m\phi, & m=0,1,2,\cdots\\ P_l^m(\cos\theta)\sin m\phi, & m=1,2,\cdots\end{cases}\qquad\text{a total of }2l+1\text{ functions},
$$

which can also be written as $P_l^m(\cos\theta)e^{im\phi}$, $m=0,\pm1,\cdots,\pm l$. The eigenvalues are $\lambda_l=l(l+1)$, and each eigenvalue $\lambda_l$ has $(2l+1)$ eigenfunctions.

Eigenfunctions with different eigenvalues are orthogonal, and the $2l+1$ degenerate eigenfunctions for the same eigenvalue are also orthogonal:

$$
\begin{aligned} &\int_0^\pi P_l^m(\cos\theta)P_l^m(\cos\theta)\sin\theta\,d\theta\int_0^{2\pi}\cos m\phi\cos m\phi\,d\phi=\frac{(l+m)!}{(l-m)!}\frac{2\pi}{2l+1}(1+\delta_{m0}),\\ &\int_0^\pi P_l^m(\cos\theta)P_l^m(\cos\theta)\sin\theta\,d\theta\int_0^{2\pi}\sin m\phi\sin m\phi\,d\phi=\frac{(l+m)!}{(l-m)!}\frac{2\pi}{2l+1}. \end{aligned}
$$

**Another formulation of the spherical harmonics**

$$
\lambda_l=l(l+1),\quad l=0,1,2,3,\cdots;\qquad S_{lm}(\theta,\phi)=P_l^{|m|}(\cos\theta)e^{im\phi},\quad m=0,\pm1,\pm2,\cdots,\pm l .
$$

There is a simpler orthonormality relation

$$
\int_0^{2\pi}\!\!\int_0^\pi S_{lm}^*S_{l'm'}\sin\theta\,d\theta\,d\phi=\frac{(l+|m|)!}{(l-|m|)!}\frac{4\pi}{2l+1}\delta_{ll'}\delta_{mm'} .
$$

From this we define the **spherical harmonics**:

>
> $$Y_{l0}(\theta)=\sqrt{\frac{2l+1}{4\pi}}P_l(\cos\theta),$$
> 
> $$Y_l^m(\theta,\phi)=\sqrt{\frac{2l+1}{4\pi}\frac{(l-|m|)!}{(l+|m|)!}}P_l^{|m|}(\cos\theta)e^{im\phi}=\sqrt{\frac{2l+1}{4\pi}\frac{(l-m)!}{(l+m)!}}P_l^m(\cos\theta)e^{im\phi} .$$
>

Changing the direction of the polar axis gives the addition formula (**addition theorem for spherical harmonics**):

$$
\begin{aligned} P_l(\cos\gamma)=\sqrt{\frac{4\pi}{2l+1}}Y_{l0}(\gamma)&=\frac{4\pi}{2l+1}\sum_{m=-l}^lY_{lm}^*(\theta,\phi)Y_{lm}(\theta',\phi')\\ &=\frac{4\pi}{2l+1}\sum_{m=-l}^l(-1)^mY_{l,-m}(\theta,\phi)Y_{lm}(\theta',\phi') . \end{aligned}
$$

In spherical coordinates, two points with angles $(\theta,\phi)$ & $(\theta',\phi')$ subtend an angle $\gamma$:

>
> $$\cos\gamma=\cos\theta\cos\theta'+\sin\theta\sin\theta'\cos(\phi-\phi')$$
>

![Figure 13](/posts/mathematical-physics-equations-note-2/fig_13.png)

*Labels: 原极轴 = original polar axis, 新极轴 = new polar axis, 方位角为 = azimuth is.*

Adjust the direction of the polar axis so that the angles become $(\gamma,\delta)$. **The form of the eigenvalue problem is unchanged** (originally $\Delta u=0$, and the radial equation for $R$ is unchanged too):

$$
\frac1{\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial S}{\partial\theta}\Big)+\frac1{\sin^2\theta}\frac{\partial^2S}{\partial\phi^2}+\lambda S=0 ,
$$

with $S|_{\gamma=0}$ and $S|_{\gamma=\pi}$ still bounded, $S|_{\delta=0}=S|_{\delta=2\pi}$, $S_\delta|_{\delta=0}=S_\delta|_{\delta=2\pi}$. We may take the solutions to be $Y_{lm}(\gamma,\delta)$, and one of them is $Y_{l0}(\gamma)$.

By the completeness of the eigenfunctions, it can be expanded in the original eigenfunctions (in $(\theta,\phi)$), expressing the same solution in the other coordinates:

$$
Y_{l0}\big(\gamma(\theta,\phi)\big)=\sum_{m=-l}^lA_mY_{lm}(\theta,\phi) ,
$$

substitute $Y_{l0}$ into $(\gamma,\delta)$, then substitute $(\theta,\phi)$; $m=0$ is independent of $\delta$.

$$
A_m=(-1)^m\int_0^\pi\!\!\int_0^{2\pi}Y_{l,-m}(\theta,\phi)\,Y_{l0}\big(\gamma(\theta,\phi)\big)\sin\theta\,d\theta\,d\phi .
$$

$Y_{l,-m}(\theta,\phi)$ is also a solution of the eigenvalue problem, so it can be expanded in $Y_{lm}(\gamma,\delta)$ (i.e. $Y_{l,-m}(\theta(\gamma,\delta),\phi(\gamma,\delta))$):

$$
Y_{l,-m}\big(\theta(\gamma,\delta),\phi(\gamma,\delta)\big)=\sum_{m'=-l}^lB_{m'}Y_{lm'}(\gamma,\delta) .
$$

Rotating the polar axis does not change the solid angle, so

$$
A_m=(-1)^m\sum_{m'=-l}^lB_{m'}\int_0^\pi\!\!\int_0^{2\pi}Y_{lm'}(\gamma,\delta)Y_{l0}(\gamma)\sin\gamma\,d\gamma\,d\delta=(-1)^mB_0 \quad(\text{orthogonality}).
$$

Consider $\gamma=0$, $\theta=\theta'$, $\phi=\phi'$:

$$
Y_{l,-m}(\theta',\phi')=\sum_{m'=-l}^lB_{m'}Y_{lm'}(0,\delta) ,
$$

which gives $Y_{lm'}(0,\delta)=0$ ($m'\neq0$) and $Y_{l0}(0)=\sqrt{\frac{2l+1}{4\pi}}$.

Then

$$
B_0=\sqrt{\frac{4\pi}{2l+1}}Y_{l,-m}(\theta',\phi')\ \Rightarrow\ A_m=(-1)^mB_0=(-1)^m\sqrt{\frac{4\pi}{2l+1}}Y_{l,-m}(\theta',\phi')
$$

$$
\Rightarrow\ Y_{l0}(\gamma)=\sum_{m=-l}^l(-1)^m\sqrt{\frac{4\pi}{2l+1}}Y_{l,-m}(\theta',\phi')Y_{lm}(\theta,\phi) .
$$

## Chap. 10　Cylinder Functions

## 10.1　Bessel Functions & Neumann Functions

Separating variables in the Helmholtz equation in cylindrical coordinates:

$$
\Delta_{\text{cyl}}u+k^2u=0 ,
$$

$$
\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial u}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2u}{\partial\theta^2}+\frac{\partial^2u}{\partial z^2}+k^2u=0 .
$$

Separate $u=S(r,\theta)Z(z)$:

$$
\begin{aligned} &\Rightarrow\ Z\Big(\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial S}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2S}{\partial\theta^2}+k^2S\Big)+Z''S=0\\ &\Rightarrow\ \frac{Z''}{Z}=-\frac{\frac1r\frac{\partial}{\partial r}\big(r\frac{\partial S}{\partial r}\big)+\frac1{r^2}\frac{\partial^2S}{\partial\theta^2}+k^2S}{S}=-\lambda \end{aligned}
$$

$$
\begin{cases}Z''+\lambda Z=0,\qquad S=R\Theta\\[4pt] \dfrac1r\dfrac{d}{dr}\Big[r\dfrac{dR(r)}{dr}\Big]\Theta+\dfrac{R}{r^2}\dfrac{d^2\Theta}{d\theta^2}+(k^2-\lambda)R\Theta=0\end{cases}
$$

$$
\begin{aligned} &\Rightarrow\ r\frac{d}{dr}\Big[r\frac{dR}{dr}\Big]\Theta+R\frac{d^2\Theta}{d\theta^2}+r^2(k^2-\lambda)R\Theta=0\\ &\Rightarrow\ \frac{r\frac{d}{dr}\big(r\frac{dR}{dr}\big)+r^2(k^2-\lambda)R}{R}=-\frac{\Theta''}{\Theta}=\mu\\ &\Rightarrow\ \frac1r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\Big(k^2-\lambda-\frac{\mu}{r^2}\Big)R=0 . \end{aligned}
$$

Let $k^2-\lambda\neq0$ and make the transformation $x=\sqrt{k^2-\lambda}\,r$, $y(x)=R(r)$, $\mu=\nu^2$ (periodic boundary condition); we then get the Bessel equation of order $\nu$:

$$
\frac1x\frac{d}{dx}\Big(x\frac{dy}{dx}\Big)+\Big(1-\frac{\nu^2}{x^2}\Big)y(x)=0\qquad\text{or}\qquad x^2\frac{d^2y}{dx^2}+x\frac{dy}{dx}+(x^2-\nu^2)y=0 .
$$

> $\bigstar$ For the Laplace equation in cylindrical coordinates, only $k^2-\lambda$ changes to $-\lambda$; the essence is the same, and it becomes
> 
> $$x^2\frac{d^2y}{dx^2}+x\frac{dy}{dx}-(x^2+\nu^2)y=0 .$$
>

**Def** (**Bessel equation**) $x^2y''+xy'+(x^2-\nu^2)y=0$, or

$$
\frac1z\frac{d}{dz}\Big(z\frac{dw}{dz}\Big)+\Big(1-\frac{\nu^2}{z^2}\Big)w(z)=0 .
$$

Two singular points: $z=0$ is regular and $z=\infty$ is irregular. At $z=0$ the indices are $\rho=\pm\nu$: let $w=\sum c_nz^{n+\rho}$, $zw'=\sum(n+\rho)c_nz^{n+\rho}$, $\frac1z(zw')'=\sum(n+\rho)^2c_nz^{n+\rho-2}$,

$$
\sum\big[(n+\rho)^2-\nu^2\big]c_nz^{n+\rho-2}+\sum c_nz^{n+\rho}=0 ,
$$

and $n=0$ gives $\rho^2-\nu^2=0\Rightarrow\rho=\pm\nu$.

For $\nu\neq$ an integer, the two independent solutions of the Bessel equation are

$$
J_{\pm\nu}(z)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k\pm\nu+1)}\Big(\frac z2\Big)^{2k\pm\nu},\qquad J_{\pm n}=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,(k\pm n)!}\Big(\frac z2\Big)^{2k\pm n} .
$$

One can also take $J_\nu(z)$ as the first solution and, as the second solution, a linear combination of $J_\nu(z)$ and $J_{-\nu}(z)$:

$$
N_\nu(z)=\frac{\cos\nu\pi\,J_\nu(z)-J_{-\nu}(z)}{\sin\nu\pi} .
$$

When $\nu$ is an integer $n$, $J_n$ and $J_{-n}$ are linearly dependent: $J_n=(-1)^nJ_{-n}$. This is where $N_\nu(z)$ comes in handy. Take $N_n(z)=\lim\limits_{\nu\to n}N_\nu(z)$; by L'Hôpital's rule:

$$
\begin{aligned} N_n(z)={}&\frac2\pi J_n(z)\ln\frac z2-\frac1\pi\sum_{k=0}^{n-1}\frac{(n-k-1)!}{k!}\Big(\frac z2\Big)^{2k-n}\\ &-\frac1\pi\sum_{k=0}^\infty\frac{(-1)^k}{k!\,(k+n)!}\big[\psi(n+k+1)+\psi(k+1)\big]\Big(\frac z2\Big)^{2k+n} , \end{aligned}
$$

and for $n=0$ the second term is dropped.

$J_\nu(z)$: the **Bessel function**; $N_\nu(z)$: the **Neumann function**. As multivalued functions, they apply only in the range $|\arg z|<\pi$.

The basic expression of the Bessel function, from which properties such as its recurrence relations can be derived; it can also be used to compute certain integrals.

**Example 16**　 $\displaystyle\int_0^\infty e^{-ax}J_0(bx)\,dx$, $\mathrm{Re}\,a>0$.

$$
\text{original expression}=\int_0^\infty e^{-ax}\sum_{k=0}^\infty\frac{(-1)^k}{(k!)^2}\Big(\frac{bx}2\Big)^{2k}dx
$$

$$
\overset{\text{term by term}}{=\!=}\ \sum_{k=0}^\infty\frac{(-1)^k}{(k!)^2}\Big(\frac b2\Big)^{2k}\int_0^\infty x^{2k}e^{-ax}dx ,
$$

$$
\int_0^\infty x^{2k}e^{-ax}dx=\frac1{a^{2k+1}}\int_0^\infty x^{2k}e^{-x}dx,
$$

$$
\int_0^\infty x^{2k}e^{-x}dx=-x^{2k}e^{-x}\Big|_0^\infty+2k\int_0^\infty x^{2k-1}e^{-x}dx=\cdots=(2k)! .
$$

We get

$$
\begin{aligned} \text{original expression}&=\sum_{k=0}^\infty\frac{(-1)^k(2k)!}{(k!)^2}\Big(\frac b2\Big)^{2k}\frac1{a^{2k+1}} =\frac1a\sum_{k=0}^\infty\frac1{k!}\Big(-\frac12\Big)\Big(-\frac32\Big)\cdots\Big(-\frac{2k-1}2\Big)\Big(\frac ba\Big)^{2k}\\ &=\frac1a\Big(1+\Big(\frac ba\Big)^2\Big)^{-1/2}=\frac1{\sqrt{a^2+b^2}} . \end{aligned}
$$

By analytic continuation, the restriction can be dropped.

### 10.1.2　Recurrence Relations (from the Series Representation of the Bessel Function)

>
> $$\frac{d}{dz}\big(z^\nu J_\nu(z)\big)=z^\nu J_{\nu-1}(z),\qquad \frac{d}{dz}\big(z^{-\nu}J_\nu(z)\big)=-z^{-\nu}J_{\nu+1}(z)$$
>

By the way: $\bigstar$ the **indicial equation**

$$
\rho(\rho-1)+p_0\rho+q_0=0,\qquad \mathrm{Re}\,\rho_1\geq\mathrm{Re}\,\rho_2 .
$$

**Proof of the recurrence relations**

$$
J_\nu(z)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu} ,
$$

then

$$
\begin{aligned} \frac{d}{dz}\big(z^\nu J_\nu(z)\big)&=\frac{d}{dz}\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\frac{z^{2k+2\nu}}{2^{2k+\nu}}\\ &=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k+\nu)}\frac{z^{2k+2\nu-1}}{2^{2k+\nu-1}}=z^\nu J_{\nu-1}(z) . \end{aligned}
$$

Similarly one can prove $\dfrac{d}{dz}\big(z^{-\nu}J_\nu(z)\big)=-z^{-\nu}J_{\nu+1}(z)$. Writing these two recurrence relations as

$$
\begin{aligned} &\frac{d}{dz}\big(z^\nu J_\nu(z)\big)=\nu z^{\nu-1}J_\nu(z)+z^\nu J_\nu'(z)=z^\nu J_{\nu-1}(z),\\ &\frac{d}{dz}\big(z^{-\nu}J_\nu(z)\big)=-\nu z^{-\nu-1}J_\nu(z)+z^{-\nu}J_\nu'(z)=-z^{-\nu}J_{\nu+1}(z). \end{aligned}
$$

and eliminating $J_\nu(z)$ or $J_\nu'(z)$, we get two new recurrence relations:

>
> $$J_{\nu-1}(z)-J_{\nu+1}(z)=2J_\nu'(z),\qquad J_{\nu-1}(z)+J_{\nu+1}(z)=\frac{2\nu}{z}J_\nu(z)$$
>

A Bessel function of any integer order can always be expressed through $J_0$ and $J_1$ by recurrence.

Setting $\nu=0$: $\dfrac{d}{dz}\big(z^{-\nu}J_\nu(z)\big)=J_0'(z)=-J_1(z)$, i.e. $J_0'(z)=-J_1(z)$.

**For the Neumann function**

$$
N_\nu(z)=\frac{\cos\nu\pi\,J_\nu(z)-J_{-\nu}(z)}{\sin\nu\pi} ,
$$

$$
\begin{aligned} \frac{d}{dz}\big[z^\nu N_\nu(z)\big]&=\frac{\cos\nu\pi}{\sin\nu\pi}\frac{d}{dz}\big[z^\nu J_\nu(z)\big]-\frac1{\sin\nu\pi}\frac{d}{dz}\big[z^\nu J_{-\nu}(z)\big]\\ &=\frac{\cos\nu\pi}{\sin\nu\pi}z^\nu J_{\nu-1}(z)+\frac1{\sin\nu\pi}z^\nu J_{-(\nu-1)}(z) =z^\nu\frac{\cos\nu\pi\,J_{\nu-1}(z)+J_{-(\nu-1)}(z)}{\sin\nu\pi}\\ &=z^\nu\frac{\cos(\nu-1)\pi\,J_{\nu-1}(z)-J_{-(\nu-1)}(z)}{\sin(\nu-1)\pi}=z^\nu N_{\nu-1}(z) . \end{aligned}
$$

Similarly, $\dfrac{d}{dz}\big[z^{-\nu}N_\nu(z)\big]=-z^{-\nu}N_{\nu+1}(z)$.

>
> $$\frac{d}{dz}\big[z^\nu N_\nu(z)\big]=z^\nu N_{\nu-1}(z),\qquad \frac{d}{dz}\big[z^{-\nu}N_\nu(z)\big]=-z^{-\nu}N_{\nu+1}(z)$$
>

**Example 17** 10.1.2

$$
\begin{aligned} \int_0^1(1-x^2)J_0(\mu x)\,x\,dx&=\frac1\mu\int_0^1(1-x^2)\frac{d}{dx}\big[xJ_1(\mu x)\big]dx\\ &=\frac1\mu(1-x^2)xJ_1(\mu x)\Big|_0^1+\frac2\mu\int_0^1x^2J_1(\mu x)\,dx\\ &=\frac2{\mu^2}x^2J_2(\mu x)\Big|_0^1=\frac2{\mu^2}J_2(\mu) . \end{aligned}
$$

The recurrence relation $J_{\nu-1}(z)+J_{\nu+1}(z)=\frac{2\nu}{z}J_\nu(z)$ $\Rightarrow J_0(z)+J_2(z)=\frac2zJ_1(z)$ $\Rightarrow J_2(\mu)=\frac2\mu J_1(\mu)-J_0(\mu)$,

$$
\Rightarrow\ \text{original expression}=\frac4{\mu^3}J_1(\mu)-\frac2{\mu^2}J_0(\mu) .
$$

### 10.1.3　Asymptotic Expansions

Two types of asymptotic expansions: $z\to0$ and $z\to\infty$.

> Bessel as $z\to0$: $\displaystyle J_\nu(z)=\frac1{\Gamma(\nu+1)}\Big(\frac z2\Big)^\nu+O(z^{\nu+2})$;
>
> Bessel as $z\to\infty$: $\displaystyle J_\nu(z)\sim\sqrt{\frac2{\pi z}}\cos\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)$, $|\arg z|<\pi$;
>
> Neumann as $z\to0$: $\displaystyle N_\nu(z)\sim-\frac{\Gamma(\nu)}{\pi}\Big(\frac z2\Big)^{-\nu}$; for $\nu=0$, $\displaystyle N_0(x)\sim\frac2\pi\ln\frac x2$.
>
> Whether or not $\nu$ is an integer, $N_\nu(x)$ always diverges at $x=0$.
>
> Neumann as $z\to\infty$: $\displaystyle N_\nu(z)\sim\sqrt{\frac2{\pi z}}\sin\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)$.

## 10.2　Properties of Integer-Order Bessel Functions

The Bessel equation

$$
\frac1x\frac{d}{dx}\Big[x\frac{dy}{dx}\Big]+\Big(1-\frac{\nu^2}{x^2}\Big)y(x)=0 ,
$$

where $\nu^2\equiv\mu$ is usually determined by the following eigenvalue problem:

$$
\Phi''+\mu\Phi=0,\qquad \Phi(0)=\Phi(2\pi),\quad \Phi'(0)=\Phi'(2\pi)\qquad\Rightarrow\ \mu=m^2,\quad m=0,1,2,\cdots\ \Rightarrow\ \text{integer order}.
$$

### 10.2.1　Generating Function of the Bessel Functions

>
> $$\exp\Big[\frac z2\Big(t-\frac1t\Big)\Big]=\sum_{n=-\infty}^{+\infty}J_n(z)t^n,\qquad 0<|t|<\infty$$
>

Let $t=ie^{i\theta}$:

$$
\begin{aligned} \Rightarrow\ \exp\Big[\frac z2\big(ie^{i\theta}+ie^{-i\theta}\big)\Big]&=\exp\big[iz\cos\theta\big]=\sum_{n=-\infty}^{+\infty}J_n(z)\,i^ne^{in\theta}\\ &=J_0(z)+2\sum_{n=1}^\infty i^nJ_n(z)\cos n\theta , \end{aligned}
$$

which is the cosine expansion of $e^{iz\cos\theta}$. Here we used

$$
\begin{aligned} J_{-n}&=\sum_{k=0}^\infty\frac{(-1)^k}{k!}\frac1{\Gamma(-n+k+1)}\Big(\frac z2\Big)^{2k-n} \overset{k\leq n-1\text{ : }\Gamma\text{ diverges}}{=\!=\!=}\sum_{k=n}^\infty\frac{(-1)^k}{k!}\frac1{(k-n)!}\Big(\frac z2\Big)^{2k-n}\\ &=\sum_{k=0}^\infty\frac{(-1)^{k+n}}{(k+n)!}\frac1{k!}\Big(\frac z2\Big)^{2k+n}=(-1)^nJ_n , \end{aligned}
$$

that is, $J_{-m}=(-1)^mJ_m$.

Now let $z=kr$:

$$
e^{ikr\cos\theta}=J_0(kr)+2\sum_{n=1}^\infty i^nJ_n(kr)\cos n\theta ,
$$

a plane wave expanded in cylindrical waves: the left side is a plane wave and the right side consists of cylindrical waves. Take the phase factor to be $e^{-i\omega t}$.

- Surfaces of constant phase of the plane wave: $kr\cos\theta-\omega t=\text{Const}$ (a plane).

- Cylindrical waves: $J_n(kr)$ describes a cylindrical wave, because $J_n(kr)\sim\sqrt{\frac2{\pi kr}}\cos\big(kr-\frac{n\pi}2-\frac\pi4\big)$ (the asymptotic expansion of $J_n$ as $kr\to\infty$), and the surfaces of constant phase are $kr-\frac{n\pi}2-\frac\pi4\mp\omega t=\text{Const}$ (cylinders).

### 10.2.2　Integral Representation of the Bessel Functions

Set $t=e^{i\theta}$ in the generating function:

$$
\begin{aligned} &\exp\Big[\frac z2\Big(t-\frac1t\Big)\Big]=\sum_{n=-\infty}^{+\infty}J_n(z)t^n,\qquad 0<|t|<\infty\\ \Rightarrow\ &\exp\Big[\frac z2\big(e^{i\theta}-e^{-i\theta}\big)\Big]=\sum_{n=-\infty}^{+\infty}J_n(z)e^{in\theta} \ \Rightarrow\ e^{iz\sin\theta}=\sum_{-\infty}^{+\infty}J_n(z)e^{in\theta} , \end{aligned}
$$

which is the Fourier expansion of $e^{iz\sin\theta}$. The coefficients follow from orthogonality:

$$
J_n(z)=\frac1{2\pi}\int_{-\pi}^\pi e^{iz\sin\theta}\big(e^{in\theta}\big)^*d\theta =\frac1{2\pi}\int_{-\pi}^\pi\big[\cos(z\sin\theta-n\theta)+i\sin(z\sin\theta-n\theta)\big]d\theta ,
$$

The imaginary part is an odd function and integrates to 0. Hence

>
> $$J_n(z)=\frac1{2\pi}\int_{-\pi}^\pi\cos(z\sin\theta-n\theta)\,d\theta$$
>

**Example 18**　 Let us look at it again (better than substituting the Bessel series):

$$
\begin{aligned} \int_0^\infty e^{-ax}J_0(bx)\,dx&=\frac1{2\pi}\int_0^\infty e^{-ax}dx\int_{-\pi}^\pi\cos(bx\sin\theta)\,d\theta\\ &=\frac1{2\pi}\int_{-\pi}^\pi d\theta\int_0^\infty e^{-ax}\frac{e^{ibx\sin\theta}+e^{-ibx\sin\theta}}2dx\\ &=\frac1{4\pi}\int_{-\pi}^\pi d\theta\Big(\frac1{a-ib\sin\theta}+\frac1{a+ib\sin\theta}\Big)\\ &=\frac1{2\pi}\int_{-\pi}^\pi d\theta\,\frac{a}{a^2+b^2\sin^2\theta}\quad(\searrow\ \text{residues}\cdots) \end{aligned}
$$

or

$$
=\frac1{2\pi}\mathrm{Re}\Big[\int_{-\pi}^\pi\frac{d\theta}{a-ib\sin\theta}\Big] =\frac1{2\pi i}\oint_{|z|=1}\frac{2\,dz}{-bz^2+2az+b}=\frac1{-bz+a}\Big|_{z=(a-\sqrt{a^2+b^2})/b}=\frac1{\sqrt{a^2+b^2}} .
$$

**Fraunhofer diffraction by a circular aperture**

The amplitude is $A\propto\displaystyle\int_{\Sigma'}e^{-i\vec k\cdot\vec r'}d\Sigma'$ (integrated over the aperture), with the aperture in the $x$-$y$ plane.

![Figure 14](/posts/mathematical-physics-equations-note-2/fig_14.png)

*Labels: 圆孔面 = aperture plane.*

Then

$$
\vec k=\frac{2\pi}\lambda(\sin\theta\cos\psi,\sin\theta\sin\psi,\cos\theta),\qquad \vec r'=(\rho\cos\varphi,\rho\sin\varphi,0) \ \Rightarrow\ \vec k\cdot\vec r'=\frac{2\pi\rho\sin\theta}{\lambda}\cos(\psi-\varphi) ,
$$

so

$$
A\propto\int_0^a\!\!\int_0^{2\pi}e^{-ik\rho\sin\theta\cos(\varphi-\psi)}\rho\,d\rho\,d\varphi \qquad(\text{aperture of radius }a\text{ }).
$$

The integral representation of the Bessel function, $J_n(z)=\dfrac1{2\pi}\displaystyle\int_0^{2\pi}e^{i(z\sin\theta-n\theta)}d\theta$, gives

$$
\int_0^{2\pi}e^{-ik\rho\sin\theta\cos(\varphi-\psi)}d\varphi=2\pi J_0(k\rho\sin\theta) ,
$$

so $A\propto\displaystyle\int_0^aJ_0(k\rho\sin\theta)\rho\,d\rho$. Then, by the recurrence relation $\frac{d}{dz}\big(zJ_1(z)\big)=zJ_0(z)$,

$$
\begin{aligned} \text{original expression}&=\frac1{k^2\sin^2\theta}\int_0^{ka\sin\theta}J_0(z)\,z\,dz=\frac1{k^2\sin^2\theta}\,zJ_1(z)\Big|_0^{ka\sin\theta} =\frac{aJ_1(ka\sin\theta)}{k\sin\theta} , \end{aligned}
$$

$$
A\propto\frac{J_1(x)}{x},\qquad x=ka\sin\theta .
$$

The intensity is

$$
I\propto\Big[\frac{J_1(x)}{x}\Big]^2 ,
$$

and the zeroth-order bright spot (the Airy disk) corresponds to the first zero of $J_1(x)$, $\mu_1^{(1)}=1.220\pi$,

$$
\Rightarrow\ \sin\theta_0\approx1.220\frac\lambda D,\qquad D\equiv2a\ \text{ (diameter)}.
$$

**Addition formula**

$$
\exp\Big[\frac z2\Big(t-\frac1t\Big)\Big]=\sum_{k=-\infty}^{\infty}J_k(z)t^k ,
$$

Let $z=x+y$,

$$
\text{LHS}=\exp\Big[\frac x2\Big(t-\frac1t\Big)\Big]\exp\Big[\frac y2\Big(t-\frac1t\Big)\Big]=\sum_{k=-\infty}^{+\infty}\sum_{l=-\infty}^{+\infty}J_k(x)J_l(y)t^{k+l} ,
$$

>
> $$J_n(x+y)=\sum_{k=-\infty}^{+\infty}J_k(x)J_{n-k}(y)$$
>

## 10.3　Cylinder Functions

### 10.3.1　Definition

A function satisfying

$$
\frac{d}{dz}\big[z^\nu C_\nu(z)\big]=z^\nu C_{\nu-1}(z),\qquad \frac{d}{dz}\big[z^{-\nu}C_\nu(z)\big]=-z^{-\nu}C_{\nu+1}(z) ,
$$

is a **cylinder function** $C_\nu$.

- Bessel $J_\nu(z)$ $\longrightarrow$ first kind;

- Neumann $N_\nu(z)$ $\longrightarrow$ second kind.

The Bessel equation

$$
\frac1x\frac{d}{dx}\Big(x\frac{dy}{dx}\Big)+\Big(1-\frac{\nu^2}{x^2}\Big)y=0 ,
$$

the recurrence relations $\Rightarrow$

$$
J_{\nu-1}(z)-J_{\nu+1}(z)=2J_\nu'(z),\qquad J_{\nu-1}(z)+J_{\nu+1}(z)=\frac{2\nu}{z}J_\nu(z) .
$$

$$
\begin{aligned} zC_\nu'(z)&=\frac z2\big(J_{\nu-1}(z)-J_{\nu+1}(z)\big),\\ \frac1z\big(zC_\nu'\big)'&=\frac1{2z}\big(J_{\nu-1}+zJ_{\nu-1}'-zJ_{\nu+1}'-J_{\nu+1}\big) =\frac12\Big(\frac{J_{\nu-1}}z-\frac{J_{\nu+1}}z+J_{\nu-1}'-J_{\nu+1}'\Big)\\ &=\frac12\Big(\frac1{2(\nu-1)}(J_{\nu-2}+J_\nu)-\frac1{2(\nu+1)}(J_\nu+J_{\nu+2}) +\frac12(J_{\nu-2}-J_\nu)-\frac12(J_\nu-J_{\nu+2})\Big), \end{aligned}
$$

$$
\Big(1-\frac{\nu^2}{x^2}\Big)J_\nu=J_\nu-\frac\nu x\frac{\nu J_\nu}{x}=\cdots
$$

### 10.3.2　Hankel Functions

The asymptotic expansions of $J_\nu$ and $N_\nu$ as $x\to\infty$:

$$
J_\nu\sim\sqrt{\frac2{\pi z}}\cos\Big(z-\frac{\nu\pi}2-\frac\pi4\Big),\qquad N_\nu\sim\sqrt{\frac2{\pi z}}\sin\Big(z-\frac{\nu\pi}2-\frac\pi4\Big) ,
$$

describe cylindrical waves, both divergent (outgoing) and convergent (incoming). If the problem requires an explicit distinction, take linear combinations:

$$
\begin{aligned} H_\nu^{(1)}(z)&\equiv J_\nu(z)+iN_\nu(z)\sim\sqrt{\frac2{\pi z}}\exp\Big(i\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)\Big),\\ H_\nu^{(2)}(z)&\equiv J_\nu(z)-iN_\nu(z)\sim\sqrt{\frac2{\pi z}}\exp\Big(-i\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)\Big). \end{aligned}
$$

Combined with the time factor $e^{-i\omega t}$, $H_\nu^{(1)}$ is divergent (outgoing) and $H_\nu^{(2)}$ is convergent (incoming).

\# Conversely, $J_\nu\sim H_\nu^{(1)}+H_\nu^{(2)}$ and $N_\nu\sim H_\nu^{(1)}-H_\nu^{(2)}$, a superposition of the two.

$H_\nu^{(1)}$: the **Hankel function** of the first kind; $H_\nu^{(2)}$: the Hankel function of the second kind. Together they are called **cylinder functions of the third kind**.

## 10.4　Applications of Cylinder Functions

### 10.4.1　Eigenvalue Problems of the Bessel Equation

**Example 19**　 A circular membrane clamped along its whole edge: the problem of natural frequencies.

**Analysis.** There are no initial conditions and we want the natural frequencies $\to$ we cannot conclude that the displacement is rotationally invariant (the initial conditions may not be rotationally symmetric).

Take polar coordinates; the wave equation is

$$
u_{tt}-c^2\Big(\frac1r\partial_r(r\partial_ru)+\frac1{r^2}u_{\phi\phi}\Big)=0,\qquad u|_{r=0}\ \text{bounded},\quad u|_{r=a}=0,\quad\text{periodic boundary conditions}.
$$

Which $\omega$ allow $u(r,\phi,t)=v(r,\phi)e^{i\omega t}$ to hold? Substituting gives

$$
\Delta_2v+k^2v=0,\qquad k\equiv\omega/c\qquad(\text{Helmholtz Eq.})
$$

Separate variables, $v=R\Phi$:

$$
\Rightarrow\ \begin{cases}\dfrac1r\dfrac{d}{dr}\Big(r\dfrac{dR}{dr}\Big)+\Big(k^2-\dfrac{\mu}{r^2}\Big)R=0\\[8pt] R(0)\ \text{bounded},\quad R(a)=0\end{cases} \qquad \begin{cases}\Phi''+\mu\Phi=0\\ \Phi(0)=\Phi(2\pi)\\ \Phi'(0)=\Phi'(2\pi)\end{cases}
$$

$$
\Downarrow\qquad \mu=m^2,\quad \Phi_m=\begin{cases}\cos m\phi\\ \sin m\phi\end{cases};
$$

$$
\frac1r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\Big(k^2-\frac{m^2}{r^2}\Big)R=0,\quad R(0)<\infty,\ R(a)=0\quad(\text{Bessel equation}).
$$

The boundary conditions on $R$ $\Rightarrow$ only particular values of $k$ are allowed. Let us solve it:

\(1\) $k=0$: it becomes an Euler equation, $R(r)=\begin{cases}A+B\ln r\\ Ar^m+Br^{-m}\end{cases}$, and $R(0)<\infty$ & $R(a)=0\Rightarrow R(r)=0$, which is **discarded**.

\(2\) $k\neq0$: the general solution of the equation is $R(r)=CJ_m(kr)+DN_m(kr)$. $R(0)<\infty\Rightarrow D=0$ ($N_m$ diverges at 0); $R(a)=0\Rightarrow J_m(ka)=0$.

$$
\text{eigenvalues}\quad k_{mi}^2=\Big(\frac{\mu_i^{(m)}}a\Big)^2,\quad i=1,2,3,\cdots;\qquad \text{eigenfunctions}\quad R_{mi}(r)=J_m(k_{mi}r) ,
$$

where $i$ counts the zeros of $J_m$: the $i$-th zero. We get

$$
\omega_{mi}=\frac{\mu_i^{(m)}}{a}c ,
$$

where $\mu_i^{(m)}$ is, for the Bessel function of order $m$, $J_m(x)$, its $i$-th positive zero.

**Discussion**

Q. Are the zeros of the order-$m$ Bessel function $J_m(x)$ all real? Why don't we take the negative zeros of $J_m$?

- if $\nu>-1$ or an integer, $J_\nu(x)$ has infinitely many zeros;

- they are all real;

- they are distributed symmetrically on the real axis.

One can prove that **the eigenvalues must be real numbers greater than 0**.

*Proof.* The Bessel equation

$$
\frac1r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\Big(k^2-\frac{m^2}{r^2}\Big)R=0 ,
$$

$\Downarrow$ multiply by $rR^*$ and integrate $\int\cdots dr$:

$$
\int_0^aR^*\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)dr+k^2\int_0^aR^*R\,r\,dr-m^2\int_0^aRR^*\frac{dr}{r}=0 ,
$$

$\Downarrow$ integrate by parts

$$
k^2\int_0^aR^*R\,r\,dr=m^2\int_0^aR^*R\frac{dr}{r}+\int_0^a\frac{dR}{dr}\frac{dR^*}{dr}\,r\,dr>0 ,
$$

where $R^*R=|R|^2$ and $\frac{dR}{dr}\frac{dR^*}{dr}=\big|\frac{dR}{dr}\big|^2$. Q.E.D. $\square$

**Orthogonality of the Bessel functions**

$J_m(k_{mi}r)$ satisfies

$$
\frac1r\frac{d}{dr}\Big(r\frac{dJ_m(k_{mi}r)}{dr}\Big)+\Big(k_{mi}^2-\frac{m^2}{r^2}\Big)J_m(k_{mi}r)=0,\qquad J_m(0)<\infty,\quad J_m(k_{mi}a)=0 ;
$$

another function $J_m(kr)$ satisfies

$$
\frac1r\frac{d}{dr}\Big(r\frac{dJ_m(kr)}{dr}\Big)+\Big(k^2-\frac{m^2}{r^2}\Big)J_m(kr)=0,\qquad J_m(0)<\infty .
$$

Multiply by $rJ_m(kr)$ and $rJ_m(k_{mi}r)$ respectively:

$$
\begin{aligned} &J_m(kr)\frac{d}{dr}\Big(r\frac{dJ_m(k_{mi}r)}{dr}\Big)+J_m(kr)\Big(k_{mi}^2-\frac{m^2}{r^2}\Big)J_m(k_{mi}r)\,r=0,\\ &J_m(k_{mi}r)\frac{d}{dr}\Big(r\frac{dJ_m(kr)}{dr}\Big)+J_m(k_{mi}r)\Big(k^2-\frac{m^2}{r^2}\Big)J_m(kr)\,r=0, \end{aligned}
$$

$\Downarrow$ subtract:

$$
(k_{mi}^2-k^2)\int_0^aJ_m(k_{mi}r)J_m(kr)\,r\,dr=r\Big(J_m(k_{mi}r)\frac{dJ_m(kr)}{dr}-J_m(kr)\frac{dJ_m(k_{mi}r)}{dr}\Big)\Big|_0^{r=a} .
$$

With the boundary conditions that $J_m(0)$ is bounded and $J_m(k_{mi}a)=0$, and $\dfrac{dJ_m(k_{mi}r)}{dr}=k_{mi}J_m'(k_{mi}r)$, we get

$$
(k_{mi}^2-k^2)\int_0^aJ_m(kr)J_m(k_{mi}r)\,r\,dr=-k_{mi}a\,J_m(ka)J_m'(k_{mi}a) .
$$

Special case: $k=k_{mj}$, $i\neq j$, then

$$
(k_{mi}^2-k_{mj}^2)\big\langle J_m(kr)\big|J_m(k_{mi}r)\big\rangle=-k_{mi}a\,\underbrace{J_m(k_{mj}a)}_{=0}J_m'(k_{mi}a) ,
$$

so $\displaystyle\int_0^aJ_m(k_{mi}r)J_m(k_{mj}r)\,r\,dr=0$ for $k_{mi}\neq k_{mj}$.

Case 2: $k=k_{mi}$

$$
\begin{aligned} \int_0^aJ_m^2(k_{mi}r)\,r\,dr&=-\lim_{k\to k_{mi}}\frac{k_{mi}a}{k_{mi}^2-k^2}J_m(ka)J_m'(k_{mi}a) \overset{\text{L'H\^opital}}{=\!=\!=}-\lim_{k\to k_{mi}}\frac{k_{mi}a^2}{-2k}J_m'(ka)J_m'(k_{mi}a)\\ &=\frac{a^2}2\big[J_m'(k_{mi}a)\big]^2=\frac{a^2}2\big[J_m'(\mu_i^{(m)})\big]^2 . \end{aligned}
$$

**Discussion** The result above depends on the boundary condition; the second- and third-kind boundary conditions are computed separately.

$$
\alpha R'(a)+\beta R(a)=0:\qquad \text{Type I: }\alpha=0;\quad \text{Type II: }\beta=0;\quad \text{Type III: }\alpha\neq0,\ \beta\neq0 .
$$

![Figure 15](/posts/mathematical-physics-equations-note-2/fig_15.png)

*Labels: 类：边缘可沿杆自由滑动 = type: the edge can slide freely along the rod; 类：边缘带弹性回复力 = type: the edge carries an elastic restoring force.*

For the second-kind boundary condition (free edge of the ring), the normalization coefficient is

$$
\int_0^aJ_m^2(k_{mi}r)\,r\,dr=\Big(1-\frac{m^2}{(\mu_i^{(m)})^2}\Big)\frac{a^2J_m^2(\mu_i^{(m)})}2 .
$$

For the third-kind boundary condition (edge with an elastic restoring force), the normalization coefficient is

$$
\frac{a^2}2\Big(J_m'^2(\mu_i^{(m)})+\Big(1-\frac{m^2}{(\mu_i^{(m)})^2}\Big)J_m^2(\mu_i^{(m)})\Big) .
$$

Q: Consider the integral formula

$$
\int_0^x\frac{J_m(x)J_n(x)}{x}dx=\frac{x}{m^2-n^2}\big(J_m'(x)J_n(x)-J_n'(x)J_m(x)\big) .
$$

**The Bessel equation**

$$
\frac1x\frac{d}{dx}\Big[x\frac{dy}{dx}\Big]+\Big[1-\frac{\nu^2}{x^2}\Big]y(x)=0 ,
$$

The solutions at the regular singular point $x=0$ have indices $\rho=\pm\nu$. For $\nu\neq$ an integer,

$$
J_{\pm\nu}(z)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k\pm\nu+1)}\Big(\frac z2\Big)^{2k\pm\nu} ;
$$

for an integer, $J_{\pm\nu}$ are linearly dependent. Then we can take the first solution to be the Bessel function $J_\nu$ and the other to be $N_\nu=\dfrac{\cos\nu\pi\,J_\nu-J_{-\nu}}{\sin\nu\pi}$.

Recurrence relations

$$
\frac{d}{dz}\big[z^\nu J_\nu(z)\big]=z^\nu J_{\nu-1}(z),\qquad \frac{d}{dz}\big[z^{-\nu}J_\nu(z)\big]=-z^{-\nu}J_{\nu+1}(z) ,
$$

and also

$$
J_{\nu-1}-J_{\nu+1}=2J_\nu'(z),\qquad J_{\nu-1}+J_{\nu+1}=\frac{2\nu}zJ_\nu(z) .
$$

The Neumann function has the same properties:

$$
\frac{d}{dz}\big[z^\nu N_\nu(z)\big]=z^\nu N_{\nu-1}(z),\qquad \frac{d}{dz}\big[z^{-\nu}N_\nu(z)\big]=-z^{-\nu}N_{\nu+1}(z) .
$$

Going further, we call functions with the above properties **cylinder functions**.

**Asymptotic expansions of the Bessel functions**

$$
\begin{aligned} &J_\nu(z)\sim\frac1{\Gamma(\nu+1)}\Big(\frac z2\Big)^\nu+O(z^{\nu+2}) && (z\to0)\\ &J_\nu(z)\sim\sqrt{\frac2{\pi z}}\cos\Big(z-\frac{\nu\pi}2-\frac\pi4\Big) && (z\to\infty)\\ &N_\nu(z)\sim-\frac{\Gamma(\nu)}\pi\Big(\frac z2\Big)^{-\nu},\qquad N_0(x)\sim\frac2\pi\ln\frac x2 && (z\to0)\\ &N_\nu(z)\sim\sqrt{\frac2{\pi z}}\sin\Big(z-\frac{\nu\pi}2-\frac\pi4\Big) && (z\to\infty) \end{aligned}
$$

Whether or not $\nu$ is an integer, $N_\nu(x)$ necessarily diverges at $x=0$. The two formulas for $z\to\infty$ have the character of cylindrical waves!

Define the Hankel functions:

$$
\begin{aligned} H_\nu^{(1)}(z)&\equiv J_\nu+iN_\nu\sim\sqrt{\frac2{\pi z}}\exp\Big[i\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)\Big] &&(\text{outgoing wave})\\ H_\nu^{(2)}(z)&\equiv J_\nu-iN_\nu\sim\sqrt{\frac2{\pi z}}\exp\Big[-i\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)\Big] &&(\text{incoming wave}) \end{aligned}
$$

The integer-order Bessel functions are the eigenfunctions of the cylindrical-coordinate Helmholtz equation $\Delta u+k^2u=0$, in its eigenvalue equation along the $R$ direction, with periodic boundary conditions in the $\phi$ direction:

$$
\frac1x\frac{d}{dx}\Big[x\frac{dy}{dx}\Big]+\Big[1-\frac{\nu^2}{x^2}\Big]y(x)=0,\qquad \nu^2\equiv\mu ,
$$

and $\mu$ is determined by the eigenvalue equation for $\Phi$, $\Phi''+\mu\Phi=0$, $\Phi(0)=\Phi(2\pi)$, $\Phi'(0)=\Phi'(2\pi)$, giving $\mu=m^2$, $m=0,1,2,\cdots$.

**10.2.1　Generating Function of the Integer-Order Bessel Functions**

$$
\exp\Big(\frac z2\Big(t-\frac1t\Big)\Big)=\sum_{n=-\infty}^{+\infty}J_n(z)t^n .
$$

Let $t=ie^{i\theta}$; then

$$
\exp(iz\cos\theta)=J_0(z)+2\sum_{n=1}^{+\infty}i^nJ_n(z)\cos(n\theta) ,
$$

the cosine expansion of $\exp(iz\cos\theta)$. Now let $z=kr$:

$$
\exp(ikr\cos\theta)=J_0(kr)+2\sum_{n=1}^{+\infty}i^nJ_n(kr)\cos(n\theta) ,
$$

a plane wave expanded in cylindrical waves.

**Integral representation of the Bessel functions**

Let $t=e^{i\theta}$:

$$
\exp(iz\sin\theta)=\sum_{n=-\infty}^{+\infty}J_n(z)e^{in\theta}\qquad(\text{Fourier expansion}),
$$

$$
\text{coefficients}\quad J_n(z)=\frac1{2\pi}\int_{-\pi}^\pi e^{iz\sin\theta}e^{-in\theta}d\theta =\frac1{2\pi}\int_{-\pi}^\pi\big[\underbrace{\cos(z\sin\theta-n\theta)}_{\text{even function}}+i\underbrace{\sin(z\sin\theta-n\theta)}_{\text{odd function}}\big]d\theta ,
$$

$$
J_n(z)=\frac1\pi\int_0^\pi\cos(z\sin\theta-n\theta)\,d\theta .
$$

$$
\int_0^x\frac{J_m(x)J_n(x)}{x}dx=\frac{x}{m^2-n^2}\big[J_m'(x)J_n(x)-J_n'(x)J_m(x)\big] .
$$

If $f(r)$ is continuous on $[0,a]$ and has only finitely many maxima and minima, it can be expanded in the eigenfunctions $J_m(k_ir)$:

$$
f(r)=\sum_{i=1}^\infty b_iJ_m(k_ir) ,
$$

where $J_m(k_ir)$ are the solutions of the eigenvalue problem

$$
\begin{cases}\dfrac1r\dfrac{d}{dr}\Big(r\dfrac{dR}{dr}\Big)+\Big(k^2-\dfrac{m^2}{r^2}\Big)R=0\\[8pt] R(0)\ \text{bounded},\quad \alpha R'(a)+\beta R(a)=0\end{cases}
$$

and

$$
b_i=\frac{\int_0^af(r)J_m(k_ir)\,r\,dr}{\int_0^aJ_m^2(k_ir)\,r\,dr} .
$$

Orthogonality relations

$$
\begin{aligned} &\int_0^aJ_m(k_{mi}r)J_m(k_{mj}r)\,r\,dr=0,\qquad k_{mi}\neq k_{mj},\\ &\int_0^aJ_m^2(k_{mi}r)\,r\,dr=-\lim_{k\to k_{mi}}\frac{k_{mi}a}{k_{mi}^2-k^2}J_m(ka)J_m'(k_{mi}a)=\frac{a^2}2\big(J_m'(k_{mi}a)\big)^2 . \end{aligned}
$$

**Example 20**　 Expand, on $[0,1]$, the function $1-x^2$ in $J_0(\mu_ix)$, where $\mu_i$ are the positive zeros of $J_0(x)$.

$$
1-x^2=\sum_{i=1}^\infty c_iJ_0(\mu_ix)\ \Rightarrow\ c_i=\frac2{J_1^2(\mu_i)}\int_0^1(1-x^2)J_0(\mu_ix)\,x\,dx ,
$$

then

$$
1-x^2=8\sum_{i=1}^\infty\frac1{\mu_i^3J_1(\mu_i)}J_0(\mu_ix) .
$$

Differentiating $\Rightarrow$

$$
x=4\sum_{i=1}^\infty\frac1{\mu_i^2}\frac{J_1(\mu_ix)}{J_1(\mu_i)}\ \Rightarrow\ \sum_{i=1}^\infty\frac1{\mu_i^2}=\frac14 .
$$

## References

1.  吴崇试.《数学物理方法》（第二版）. 北京：北京大学出版社，2003.
