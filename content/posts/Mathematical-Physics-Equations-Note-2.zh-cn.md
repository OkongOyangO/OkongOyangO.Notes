---
title: "😶数理方程note(2)｜分离变量法、球函数、柱函数"
date: 2021-01-14T23:27:17+08:00
draft: false
math: true
tags: ["Mathematical Physics", "Differential Equations", "Special Functions", "Handwritten Notes"]
categories: ["Physics Notes"]
---

终于考完了数理，本菜🐔也迎来了寒假。

<!--more-->

回家直接进入舒适区不能自拔，不要闲下来啊！

希望寒假能不让自己失望吧～TAT

**手写原稿 PDF：**[mathphys_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/mathphys_02/mathphys_02_handwritten.pdf)

**LaTeX 排版 PDF：**[mathphys_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/mathphys_02/mathphys_02_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/344393525>

---

## Chap. 6　分离变量法

## 6.1　引言

**一阶线性 PDE.** 已知（边界）曲线 $\gamma:\ \big(x=x(t),\ y=y(t)\big)$，对（函数）$u=u(x,y)$ 有

$$
\begin{cases} a(x,y,u)\,\dfrac{\partial u}{\partial x}+b(x,y,u)\,\dfrac{\partial u}{\partial y}=c(x,y,u) & \text{(1)}\\[8pt] u\big|_\gamma=u\big(x(t),y(t)\big)=z(t) & \text{(2)} \end{cases}
$$

在 $\gamma$ 曲线上，$u$ 按 $z(t)$ 规律变化。

想求 $z=u(x,y)$ 曲面，$z$ 代替 $u$。

**Sol.** 令

$$
d\lambda=\frac{dx}{a}=\frac{dy}{b}=\frac{dz}{c},
$$

则

$$
\frac{dx}{d\lambda}\frac{\partial z}{\partial x}+\frac{dy}{d\lambda}\frac{\partial z}{\partial y}=\frac{dz}{d\lambda},
$$

类似多元复合微分。这样，以 $\lambda$ 为参数的、满足

$$
d\lambda=\frac{dx}{a}=\frac{dy}{b}=\frac{dz}{c}
$$

的曲线必满足 (1)。then 得曲线

$$
x=x^*(\lambda,C_1,C_2,C_3),\qquad y=y^*(\lambda,C_1,C_2,C_3),\qquad z=z^*(\lambda,C_1,C_2,C_3),
$$

$C_1,C_2,C_3$ 是积分后三个待定“常数”。

我们希望 $u|_\gamma=z(t)$ 为一系列 $\lambda$ 中特殊的一支（不妨令 $\lambda=0$ 时上述曲线为 $\gamma$），代入可得

$$
C_1=C_1(t),\qquad C_2=C_2(t),\qquad C_3=C_3(t),
$$

变为

$$
x=x^*\big(\lambda,C_1(t),\cdots,C_3(t)\big),\quad \cdots
$$

![图 1](/posts/mathematical-physics-equations-note-2/fig_1.png)

即

$$
\begin{cases} x=X(\lambda,t)\\ y=Y(\lambda,t)\\ z=Z(\lambda,t)\end{cases}
$$

得参数曲面，即 $z=u(x,y)$ 曲面的参数形式。之后消去 $\lambda,t$ 即可：

$$
z=Z\big(\Lambda(x,y),T(x,y)\big)=u(x,y).
$$

**解存在 & 唯一：** 正则变换 $(x,y)\leftrightarrow(\lambda,t)$，then Jacobi 行列式

$$
J=\begin{vmatrix}\dfrac{\partial x}{\partial t}&\dfrac{\partial y}{\partial t}\\[8pt]\dfrac{\partial x}{\partial\lambda}&\dfrac{\partial y}{\partial\lambda}\end{vmatrix} =\begin{vmatrix}x'(t)&y'(t)\\ a\big(x(t),\cdots\big)&b\big(x(t),\cdots\big)\end{vmatrix}\neq0 .
$$

**$\geq2$ 阶 PDE**

$$
\left.\begin{array}{r} \left.\begin{array}{l}\text{PDE}\\ \text{边界条件}\end{array}\right\}\ \text{一般解 (带叠加系数)}\\[10pt] \text{定解条件 (初始条件)} \end{array}\right\}\ \text{定解}
$$

## 6.2　两端固定弦的自由振动

$$
\begin{cases} \dfrac{\partial^2u}{\partial t^2}-a^2\dfrac{\partial^2u}{\partial x^2}=0 & \text{方程}\\[8pt] u|_{x=0}=0,\quad u|_{x=l}=0 & \text{边界条件}\\[4pt] u|_{t=0}=\phi(x),\quad \dfrac{\partial u}{\partial t}\Big|_{t=0}=\psi(x) & \text{初条件} \end{cases}
$$

我们希望特解有分离变量的形式

$$
u(x,t)=X(x)T(t).
$$

代入得

$$
\frac{X''(x)}{X(x)}=\frac{1}{a^2}\frac{T''(t)}{T(t)} .
$$

LHS $\Rightarrow$ 与 $t$ 无关，RHS $\Rightarrow$ 与 $x$ 无关，

$$
\Rightarrow\ \frac{X''(x)}{X(x)}=\frac{1}{a^2}\frac{T''(t)}{T(t)}=-\lambda=\text{常数}.
$$

$\Rightarrow$ 边条件

$$
\left.\begin{array}{l}X(0)T(t)=0\\ X(l)T(t)=0\end{array}\right\}\ \overset{\ T(t)\neq0\ }{\Longrightarrow}\ X(0)=X(l)=0 .
$$

<strong>初始条件不能用于分离变量。</strong>由

$$
\begin{cases} X(0)=X(l)=0\\[2pt] \dfrac{X''(x)}{X(x)}=\dfrac{1}{a^2}\dfrac{T''(t)}{T(t)}=-\lambda\end{cases} \qquad\text{得}\qquad \lambda_n=\Big(\frac{n\pi}{l}\Big)^2 .
$$

特定 $\lambda$ 才满足，这样的 $\{\lambda_n\}$ 称为**本征值**（eigenvalue）。

> **【Summary：分离变量】**
>
> - 目标：分离变量形式的非零解 $u(x,t)=X(x)T(t)$；
>
> - 结果：$X(x)$，$T(t)$ 满足的 ODE
> 
> $$X''+\lambda X=0,\quad X(0)=X(l)=0;\qquad T''+\lambda a^2T=0 ;$$
> 
> - 条件：偏微分方程和边界条件**齐次**。

变为解

$$
X''+\lambda X=0,\qquad X(0)=X(l)=0\ \ \text{(一对齐次边界条件)}.
$$

解特定的 $\lambda$ $\Rightarrow$ $X(x)$ 的 ODE 定解问题，即**本征值问题**（eigenvalue problem）。

- $\lambda=0$：零解 $\Rightarrow$ $\lambda=0$ 不是本征值；

- $\lambda\neq0$：通解 $A\sin\sqrt\lambda x+B\cos\sqrt\lambda x$。

加边界条件：

$$
\lambda_n=\Big(\frac{n\pi}{l}\Big)^2\ \text{：本征值},\qquad X_n(x)=\sin\frac{n\pi}{l}x\ \text{：本征函数}.
$$

其中 $X_n$ 称为**本征函数**（eigenfunction）。

**再求特解 & 一般解.** 对每个 $\lambda_n$，$T''+a^2\lambda_nT=0$，得

$$
T_n(t)=C_n\sin\frac{n\pi}{l}at+D_n\cos\frac{n\pi}{l}at\qquad\Big(=\tilde C_n\,e^{i\frac{n\pi a}{l}t}\Big).
$$

特解：

$$
u_n(x,t)=\tilde C_n\,e^{in\omega t}\sin n\omega\frac{x}{a} .
$$

单独一个特解：边界 ；初值（不一定满足）。

把特解叠加并使满足初值条件：

$$
u(x,t)=\sum_{n=1}^{\infty}\Big(C_n\sin\frac{n\pi}{l}at+D_n\cos\frac{n\pi}{l}at\Big)\sin\frac{n\pi}{l}x ,
$$

一般解（满足边界）。令一般解满足初值：

$$
\sum_{n=1}^\infty D_n\sin\frac{n\pi x}{l}=\phi(x),\qquad \sum_{n=1}^\infty C_n\frac{n\pi a}{l}\sin\frac{n\pi x}{l}=\psi(x).
$$

定系数：本征函数正交性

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

### 6.2.6　本征函数的正交性的证明

$X''+\lambda X=0$，更一般的边界条件：

$$
\alpha_1X(0)+\beta_1X'(0)=0,\qquad \alpha_2X(l)+\beta_2X'(l)=0 .
$$

$\alpha_1$ 和 $\beta_1$、$\alpha_2$ 和 $\beta_2$ 均不同时为 0。对应不同本征值的本征函数仍在 $[0,l]$ 上正交。

I 类边条件；$\alpha\neq0$；$\beta=0$。

II 类；$\alpha=0$；$\beta\neq0$。

III 类；$\alpha\neq0$；$\beta\neq0$。

$$
X_nX_m''-X_n''X_m=(\lambda_n-\lambda_m)X_mX_n ,
$$

积分：

$$
(\lambda_n-\lambda_m)\int X_mX_n=\int\big(X_nX_m''-X_n''X_m\big) =\int d\big(X_nX_m'-X_n'X_m\big)=X_nX_m'-X_n'X_m\Big|_0^l .
$$

由边条件齐次

$$
\begin{pmatrix}\alpha_1&\beta_1\\ \alpha_2&\beta_2\end{pmatrix}\begin{pmatrix}X_n&X_m\\ X_n'&X_m'\end{pmatrix}\Bigg|_{x=0\text{ 或 }x=l}=0
$$

$\Rightarrow$ $\alpha_1,\beta_1$ 与 $\alpha_2,\beta_2$ 不同时为 0

$$
\Rightarrow\quad \begin{vmatrix}X_n&X_m\\ X_n'&X_m'\end{vmatrix}_{x=0\text{ 或 }x=l}=0 ,
$$

得证。

> **【Summary】**
>
> $X''+\lambda X=0$，对齐次一、二、三类边条件，$\{X_n\}$ 有正交性。

本征值模方

$$
\|X_n\|^2=\int X_n^2(x)\,dx=\frac l2\qquad\text{(I 类边界条件)}.
$$

称 $1/\|X_n\|$ 为本征函数**归一因子**（normalization factor）。

**例 1** 本征值问题

$$
X''+\lambda X=0,\qquad X(0)=0,\quad X(l)-X'(l)=0 .
$$

$$
\begin{aligned} X(0)=0\ &\Rightarrow\ X_\lambda=\sin\sqrt\lambda x,\\ X(l)-X'(l)=0\ &\Rightarrow\ \sin\sqrt\lambda l-\sqrt\lambda\cos\sqrt\lambda l=0\ \Rightarrow\ \sqrt\lambda=\tan l\sqrt\lambda , \end{aligned}
$$

超越方程。

### 6.2.7　解的适定性

**(1) 存在性.** 能量守恒来检验存在性。

动能 $\dfrac12\displaystyle\int_0^l\rho\Big(\frac{\partial u}{\partial t}\Big)^2dx$，位能 $\dfrac12\displaystyle\int_0^lT\Big(\frac{\partial u}{\partial x}\Big)^2dx$，

$$
E(t)=\frac12\int_0^l\Big[\rho\Big(\frac{\partial u}{\partial t}\Big)^2+T\Big(\frac{\partial u}{\partial x}\Big)^2\Big]dx .
$$

解代入

$$
E(t)=\frac{m\pi^2a^2}{4l^2}\sum_{n=1}^\infty n^2\big[|C_n|^2+|D_n|^2\big],
$$

与 $t$ 无关，能量守恒。

**(2) 唯一性.** 不妨设有两个解 $u_1$、$u_2$，来证 $v=u_1-u_2\equiv0$。

$$
\frac{\partial^2v}{\partial t^2}-a^2\frac{\partial^2v}{\partial x^2}=0,\qquad v|_{x=0}=v|_{x=l}=0,\qquad v|_{t=0}=\frac{\partial v}{\partial t}\Big|_{t=0}=0 .
$$

由于 $E(t)$ 与 $t$ 无关，then $E(t)\equiv0$，then

$$
\frac{\partial v}{\partial x}=\frac{\partial v}{\partial t}\equiv0 ,
$$

即 $v(x,t)=$ 常数，由 $v|_{x=0}=v|_{x=l}=0$ 得 $v\equiv0$。

**(3) 稳定性.** 利用能量守恒可证解的稳定性。

### 6.2.9　分离变量法事实上是把解按照驻波展开

一般解：

$$
u(x,t)=\sum_{n=1}^\infty\Big(C_n\sin\frac{n\pi}{l}at+D_n\cos\frac{n\pi}{l}at\Big)\sin\frac{n\pi x}{l} .
$$

积化和差：

$$
\begin{aligned} u&=\frac12\sum_{n=1}^\infty\Big[D_n\sin\frac{n\pi}{l}(x-at)+C_n\cos\frac{n\pi}{l}(x-at)\Big]\\ &\quad+\frac12\sum_{n=1}^\infty\Big[D_n\sin\frac{n\pi}{l}(x+at)-C_n\cos\frac{n\pi}{l}(x+at)\Big]\\ &=f(x-at)+g(x+at), \end{aligned}
$$

（行波解）（事实上是解析延拓）

> **【Summary：分离变量法】**
> 
> $$\left.\begin{array}{r} \left.\begin{array}{l}\text{PDE}\\ \text{边条件}\end{array}\right\}\xrightarrow{\ \text{(1)分离变量，(2)本征值，(3)叠加}\ }\text{一般解}\\[10pt] \text{定解条件} \end{array}\right\}\xrightarrow{\ \text{(4)正交性求系数}\ }\text{定解}$$
>
> 条件：(1) 本征值有解；(2) 本征函数可作为基，用于展开；(3) 本征函数的正交性。
>

## 电报方程（telegraph equation）

![图 2](/posts/mathematical-physics-equations-note-2/fig_2.png)

单位长；电阻；电漏；电容；电感。

$R$；$G$；$C$；$L$。

**等效电路**

![图 3](/posts/mathematical-physics-equations-note-2/fig_3.png)

$$
\begin{aligned} dj&=-Gv\,dx-\frac{\partial}{\partial t}(Cv\,dx),\\ dv&=-Rj\,dx-L\frac{\partial}{\partial t}j\,dx, \end{aligned}
$$

即

$$
j_x=-Gv-Cv_t,\qquad v_x=-Rj-Lj_t ,
$$

$$
\frac{\partial}{\partial x}j+\Big(G+C\frac{\partial}{\partial t}\Big)v=0,\qquad \Big(R+L\frac{\partial}{\partial t}\Big)j+\frac{\partial}{\partial x}v=0 ,
$$

$$
\Rightarrow\quad LC\,j_{tt}-j_{xx}+(LG+RC)\,j_t+RG\,j=0\qquad\text{或}\qquad LC\,v_{tt}-v_{xx}+(LG+RC)\,v_t+RG\,v=0 ,
$$

$$
\Rightarrow\quad \big(LC\,D_t^2-D_x^2+(LG+RC)D_t+RG\big)\,j=0 .
$$

$R$、$G$ 很小的传输线：理想传输线，

$$
\big(LC\,D_t^2-D_x^2\big)\,j=0 ,
$$

波动方程。

## 6.4　矩形区域的稳定问题

**热传导 & 稳定问题**

$$
\frac{\partial u}{\partial t}-\kappa\Delta u=0,\qquad \text{稳定时有 }\Delta u=0 ,
$$

即 $\partial_{xx}u+\partial_{yy}u=0$。定解问题

$$
\begin{cases} u_{xx}+u_{yy}=0\\[2pt] u|_{x=0}=0,\quad \dfrac{\partial u}{\partial x}\Big|_{x=a}=0\\[8pt] u|_{y=0}=f(x),\quad \dfrac{\partial u}{\partial y}\Big|_{y=b}=0 \end{cases}
$$

分离变量 $u(x,y)=X(x)Y(y)$，代入

$$
X''Y+XY''=0\ \Rightarrow\ \frac{X''}{X}=-\frac{Y''}{Y}=-\lambda \ \Rightarrow\ \begin{cases}X''+\lambda X=0\\ Y''-\lambda Y=0\end{cases}
$$

$\lambda=0$ 时，$X''=0$，$X=C_1x+C_2$，

$$
u|_{x=0}=C_2Y(y)=0\ \Rightarrow\ C_2=0,\qquad \frac{\partial u}{\partial x}\Big|_{x=a}=C_1Y(y)=0\ \Rightarrow\ C_1=0 .
$$

$\lambda\neq0$：$X=C\sin\sqrt\lambda x+D\cos\sqrt\lambda x$，

$$
\text{边条件}\ \Rightarrow\ X=C\sin\sqrt\lambda x\ \ \text{且}\ \ C\sqrt\lambda\cos\sqrt\lambda a=0 \ \Rightarrow\ \sqrt\lambda a=\Big(n+\frac12\Big)\pi \ \Rightarrow\ \lambda_n=\Big(n+\frac12\Big)^2\frac{\pi^2}{a^2} .
$$

$\Rightarrow$ $Y''-\lambda_nY=0$，得

$$
Y_n(y)=C_n\sinh\Big(n+\frac12\Big)\frac{\pi}{a}y+D_n\cosh\Big(n+\frac12\Big)\frac{\pi}{a}y .
$$

对一个 $\lambda_n=(n+\frac12)^2\frac{\pi^2}{a^2}$ 有特解

$$
u_n(x,y)=X_n(x)Y_n(y)=\Big[C_n\sinh\Big(n+\frac12\Big)\frac{\pi y}{a}+D_n\cosh\Big(n+\frac12\Big)\frac{\pi y}{a}\Big]\sin\Big(n+\frac12\Big)\frac{\pi x}{a} .
$$

一般解：

$$
u(x,y)=\sum_{n=0}^\infty\Big[C_n\sinh\Big(n+\frac12\Big)\frac{\pi y}{a}+D_n\cosh\Big(n+\frac12\Big)\frac{\pi y}{a}\Big]\sin\Big(n+\frac12\Big)\frac{\pi x}{a} .
$$

边条件 $\Rightarrow$ $u|_{y=0}=Y(0)X(x)=f(x)$

$$
\Rightarrow\ \sum_{n=0}^\infty D_n\sin\Big(n+\frac12\Big)\frac{\pi x}{a}=f(x);
$$

$\dfrac{\partial u}{\partial y}\Big|_{y=b}=0$

$$
\Rightarrow\ C_n\cosh\Big(n+\frac12\Big)\frac{\pi b}{a}+D_n\sinh\Big(n+\frac12\Big)\frac{\pi b}{a}=0 .
$$

用正交性求 $\{C_n\}$、$\{D_n\}$：

$$
\int_0^a\sin\Big(n+\frac12\Big)\frac{\pi}{a}x\cdot\sin\Big(m+\frac12\Big)\frac{\pi}{a}x\,dx=\frac a2\delta_{mn}
$$

$\Rightarrow$ 可得

$$
D_n=\frac2a\int_0^af(x)\sin\Big(n+\frac12\Big)\frac{\pi x}{a}\,dx,\qquad C_n=-D_n\tanh\frac{2n+1}{2a}\pi b .
$$

**例 2**　 $f(x)=1$，$a=b=1$，正方形板。稳定时温度分布。

![图 4](/posts/mathematical-physics-equations-note-2/fig_4.png)

## 6.5　高维情形的讨论

逐次分离 $N$ 个变量 $X_1(x_1),\cdots,X_N(x_N)$：

1.  得到 $N$ 个常微分方程 & $N-1$ 个待定常数；

2.  齐次边界条件 $\Rightarrow$ $(N-1)$ 个本征值问题；

3.  一般解为 $N-1$ 重求和。

定系数：$N-1$ 套本征函数的正交性。

**例 3**

$$
\begin{cases} u_t-\kappa(u_{xx}+u_{yy})=0, & x\in(0,a),\ y\in(0,b)\\ u|_{x=0}=0,\quad u_x|_{x=a}=0\\ u|_{y=0}=0,\quad u_y|_{y=b}=0\\ u|_{t=0}=\phi(x,y) \end{cases}
$$

设 $u=w(x,y)T(t)$，then

$$
wT'-\kappa(w_{xx}+w_{yy})T=0\ \Rightarrow\ \frac{T'}{T}=\kappa\frac{w_{xx}+w_{yy}}{w}=-\lambda\kappa
$$

$$
\Rightarrow\ \begin{cases}T'+\lambda\kappa T=0 & \text{(1)}\\ \begin{cases}w_{xx}+w_{yy}+\lambda w=0\\ w|_{x=0}=0,\quad w_x|_{x=a}=0\\ w|_{y=0}=0,\quad w_y|_{y=b}=0\end{cases} & \text{(2)} \end{cases}
$$

对 (2) 再分离变量 $w=XY$

$$
\Rightarrow\ X''Y+XY''+\lambda XY=0 \ \Rightarrow\ \frac{X''}{X}=-\frac{Y''}{Y}-\lambda=-\mu,\qquad \frac{Y''}{Y}=\mu-\lambda=-\nu ,
$$

得

$$
X''+\mu X=0,\quad Y''+\nu Y=0;\qquad X(0)=0,\ X'(a)=0,\ Y(0)=0,\ Y'(b)=0 .
$$

本征值问题：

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

故一般解为

$$
u(x,y,t)=\sum_{m=0}^\infty\sum_{n=0}^\infty C_{mn}\,e^{-\kappa\lambda_{mn}t}\sin\sqrt{\mu_m}x\,\sin\sqrt{\nu_n}y .
$$

用初条件定系数：

$$
C_{mn}=\frac{4}{ab}\int_0^bdy\int_0^adx\,\Big(\phi(x,y)\sin\sqrt{\mu_m}x\,\sin\sqrt{\nu_n}y\Big).
$$

## Chap. 7　分离变量法（二）

Review：Chap. 6 的分离变量法要求齐次 PDE、齐次边条件。

**Q：** PDE & 边条件不齐次？

## 7.1　两端固定弦的受迫振动

$$
\begin{cases} u_{tt}-a^2u_{xx}=f(x,t), & 0< x< l,\ t>0\\ u|_{x=0}=0,\quad u|_{x=l}=0\\ u|_{t=0}=0,\quad \dfrac{\partial u}{\partial t}\Big|_{t=0}=0 \end{cases}
$$

令 $u=v+w$，

$$
v_{tt}-a^2v_{xx}=f(x,t),\qquad w_{tt}-a^2w_{xx}=0 .
$$

令 $w(x,t)$ 满足齐次方程 & 齐次边条件：

$$
\begin{cases}v_{tt}-a^2v_{xx}=f\\ v|_{x=0}=0,\quad v|_{x=l}=0\end{cases} \qquad \begin{cases}w_{tt}-a^2w_{xx}=0\\ w|_{x=0}=0,\quad w|_{x=l}=0\end{cases}
$$

$v$ 不作初条件要求；解出 $v$ 后得 $w$ 的初条件

$$
w|_{t=0}=-v|_{t=0},\qquad w_t|_{t=0}=-v_t|_{t=0} .
$$

此法为**方程 & 边界条件同时齐次化**。求得 $v(x,t)$，则 $w$ 的求解为齐次定解问题，根据用 $v$ 得的初条件定系数即可！

初条件可以不齐次！

**例 4** 定解问题

$$
\begin{cases} u_{tt}-a^2u_{xx}=f(x)\\ u|_{x=0}=0,\quad u|_{x=l}=0\\ u|_{t=0}=0,\quad u_t|_{t=0}=0 \end{cases}
$$

非齐次项不显含 $t$ $\Rightarrow$ $u\triangleq v(x)+w(x,t)$

$$
\Rightarrow\ \begin{cases} v''=-\dfrac{1}{a^2}f(x)\\[6pt] v(0)=0\\ v(l)=0\end{cases} \qquad \begin{cases} w_{tt}-a^2w_{xx}=0\\ w|_{x=0}=0,\quad w|_{x=l}=0\\ w|_{t=0}=-v(x),\quad w_t|_{t=0}=0\end{cases}
$$

**例 5**　 $f(x,t)=A_0\sin\omega t$ $\Rightarrow$ $u=v(x,t)+w(x,t)$，

$$
\begin{cases}v_{tt}-a^2v_{xx}=A_0\sin\omega t\\ v|_{x=0}=0,\quad v|_{x=l}=0\end{cases} \qquad \begin{cases}w_{tt}-a^2w_{xx}=0\\ w|_{x=0}=0,\quad w|_{x=l}=0\\ w|_{t=0}=-v|_{t=0}\\ w_t|_{t=0}=-v_t|_{t=0}\end{cases}
$$

可令 $v(x,t)=f(x)\sin\omega t$

$$
\begin{aligned} &\Rightarrow\ -\omega^2f(x)-a^2f''(x)=A_0,\qquad f(0)=f(l)=0\\ &\Rightarrow\ f(x)=-\frac{A_0}{\omega^2}+A\sin\frac{\omega}{a}x+B\cos\frac{\omega x}{a}\\ &\Rightarrow\ f(x)=-\frac{A_0}{\omega^2}\Big(1-\cos\frac{\omega}{a}x\Big)+\frac{A_0}{\omega^2}\tan\frac{\omega l}{2a}\sin\frac{\omega x}{a} =-\frac{A_0}{\omega^2}\Big\{1-\frac{\cos[\omega(x-l/2)/a]}{\cos(\omega l/2a)}\Big\} . \end{aligned}
$$

对 $w$ 的定解：$w$ 通解为

$$
w=\sum_n\Big(C_n\sin\frac{n\pi a}{l}t+D_n\cos\frac{n\pi a}{l}t\Big)\sin\frac{n\pi}{l}x .
$$

初条件

$$
w|_{t=0}=-v|_{t=0}=0,\qquad w_t|_{t=0}=-v_t|_{t=0}=-\frac{A_0}{\omega}\Big\{1-\frac{\cos(\omega(x-l/2)/a)}{\cos(\omega l/2a)}\Big\}.
$$

定系数 $\Rightarrow$

$$
C_n=\frac{2A_0\omega l^3}{\pi^2a}\,\frac{1-(-1)^n}{n^2}\,\frac{1}{(n\pi a)^2-(\omega l)^2},\qquad D_n=0 .
$$

$\bigstar$ **共振**：$\omega=\dfrac{(2m+1)\pi a}{l}$ 时分母为 0，则应设 $v(x,t)=f(x)\,t\sin\omega t$（或取极限来解）。

### 7.1.2　按相应本征函数展开

一般 $f(x,t)$ 较复杂。

思路：找一组完备的本征函数 $\{X_n(x)\}$，解 $u(x,t)$ 与非齐次项 $f(x,t)$ 可按其展开：

$$
u=\sum_nT_n(t)X_n(x),\qquad f=\sum_ng_n(t)X_n(x).
$$

令 $\{X_n(x)\}$ 为相应齐次方程本征函数。若 $u$、$f$ 如上展开，回代入方程

$$
\sum_nT_n''(t)X_n(x)-a^2\sum_nT_n(t)X_n''(x)=\sum_ng_n(t)X_n(x).
$$

再由 $X_n$ 满足的 ODE $X_n''+\lambda_nX_n=0$ 得

$$
\sum_nT_n''X_n+a^2\sum_n\lambda_nT_nX_n=\sum_ng_nX_n .
$$

then（由正交性）

$$
T_n''+a^2\lambda_nT_n=g_n\qquad\Big(=\frac{1}{\|X_n\|^2}\int fX_n\Big),
$$

变为非齐次 ODE。还有初条件

$$
u|_{t=0}=\sum_nT_nX_n=\sum_nT_n(0)X_n(x)=0\ \Rightarrow\ T_n\big|_{t=0}=0;\qquad u_t|_{t=0}=0\ \Rightarrow\ T_n'\big|_{t=0}=0 .
$$

齐次通解为零。

**常数变易法.**

$$
T_n''+a^2\lambda_nT_n=g_n,\qquad \text{齐次解系为}\ t_n^1=\sin a\sqrt{\lambda_n}t,\quad t_n^2=\cos a\sqrt{\lambda_n}t .
$$

解为 $T_n=c_n^1(t)\,t_n^1(t)+c_n^2(t)\,t_n^2(t)$，

$$
\begin{aligned} T_n'&=\underbrace{c_n^{1\prime}t_n^1+c_n^{2\prime}t_n^2}_{\text{令 }=0}+c_n^1t_n^{1\prime}+c_n^2t_n^{2\prime},\\ T_n''&=c_n^{1\prime}t_n^{1\prime}+c_n^{2\prime}t_n^{2\prime}+c_n^1t_n^{1\prime\prime}+c_n^2t_n^{2\prime\prime}, \end{aligned}
$$

then

$$
\underbrace{c_n^1t_n^{1\prime\prime}+a^2\lambda_nc_n^1t_n^1+c_n^2t_n^{2\prime\prime}+a^2\lambda_nc_n^2t_n^2}_{=0} +c_n^{1\prime}t_n^{1\prime}+c_n^{2\prime}t_n^{2\prime}=g_n
$$

$$
\Rightarrow\ \begin{cases}c_n^{1\prime}t_n^1+c_n^{2\prime}t_n^2=0\\ c_n^{1\prime}t_n^{1\prime}+c_n^{2\prime}t_n^{2\prime}=g_n\end{cases}
$$

解出 $c_n^1$、$c_n^2$，积分，用初条件定积分常数

$$
\Rightarrow\ T_n(t)=\frac{l}{n\pi a}\int_0^tg_n(\tau)\sin\frac{n\pi a}{l}(t-\tau)\,d\tau .
$$

**例 6** 重解

$$
\begin{cases} u_{tt}-a^2u_{xx}=A_0\sin\omega t\\ u|_{x=0}=0,\quad u|_{x=l}=0\\ u|_{t=0}=0,\quad u_t|_{t=0}=0 \end{cases}
$$

## 7.2　非齐次稳定性问题

（对本征函数展开求解的更进一步）

$$
\begin{cases} u_{xx}+u_{yy}=f(x,y)\\ u|_{x=0}=u|_{y=0}=u|_{x=a}=u|_{y=b}=0 \end{cases}
$$

可对 $\{X_n\}$ 或 $\{Y_n\}$ 展开，分别得

$$
Y_n''-\Big(\frac{n\pi}{a}\Big)^2Y_n=g_n(y)\qquad\text{or}\qquad X_n''-\Big(\frac{n\pi}{b}\Big)^2X_n=h_n(x),
$$

看 which 更好解；或利用对称性、正交性二重展开：

$$
u=\sum_n\sum_mc_{nm}\sin\frac{n\pi x}{a}\sin\frac{m\pi y}{b},\qquad f=\sum_n\sum_md_{nm}\sin\frac{n\pi x}{a}\sin\frac{m\pi y}{b},
$$

$$
d_{nm}\ \overset{\text{利用正交性}}{=\!=\!=}\ \frac{4}{ab}\int_0^b\!\!\int_0^af\sin\frac{n\pi}{a}x\sin\frac{m\pi}{b}y\,dx\,dy .
$$

对 $n,m$ 有方程（$c_{nm}\sim d_{nm}$），得到解 $u$（按 $\{X_n\}\{Y_n\}$ 展开的形式）。

## 7.3　非齐次边界条件

$u$ 分为 $u=v+w$，$v$ 为满足非齐次边条件的**特解**。$\bigstar$（我们）暂时 ignore 方程 & 初条件，那么此特解可任取。

**例 7**　 边条件 $u|_{x=0}=\mu(t)$，$u|_{x=l}=\nu(t)$。那么只需

$$
v(0,t)=\mu(t),\qquad v(l,t)=\nu(t)
$$

即可。不如视为 $y=v(x,t)$ （看成 $v_t(x)$）为以 $t$ 为参数的曲线，可以设为直线、抛物线……

**例 8**

$$
u_t-\kappa u_{xx}=0,\qquad u|_{x=0}=A\sin\omega t,\quad u|_{x=l}=0,\qquad u|_{t=0}=0 .
$$

令 $v(x,t)=A\big(1-\frac xl\big)\sin\omega t$ （关于 $x$ 线性）满足边条件，then $u=v+w$，then 变为解

$$
\begin{cases} w_t-\kappa w_{xx}=-(v_t-\kappa v_{xx})=-\omega A\big(1-\frac xl\big)\cos\omega t & \text{非齐次方程}\\[4pt] w|_{x=0}=0,\quad w|_{x=l}=0 & \text{齐次边条件}\\[2pt] w|_{t=0}=-v|_{t=0}=0 \end{cases}
$$

先来解齐次 PDE

$$
w_t-\kappa w_{xx}=0,\qquad w|_{x=0,\,x=l}=0,\qquad w|_{t=0}=0 .
$$

分离变量 $w=XT$，

$$
XT'-\kappa X''T=0\ \Rightarrow\ \frac{X''}{X}=\frac{T'}{\kappa T}=-\lambda \ \Rightarrow\ X''+\lambda X=0\ \Rightarrow\ X=A\cos\sqrt\lambda x+B\sin\sqrt\lambda x .
$$

由边条件 $X_n=\sin\dfrac{n\pi x}{l}$，$\lambda_n=\Big(\dfrac{n\pi}{l}\Big)^2$。设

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

得

$$
T_n'+\kappa\Big(\frac{n\pi}{l}\Big)^2T_n=-\frac{2\omega A}{n\pi}\cos\omega t ,
$$

解得

$$
\begin{aligned} T_n&=e^{-\int\kappa(\frac{n\pi}{l})^2dt}\Big(\int-\frac{2\omega A}{n\pi}\cos\omega t\;e^{\int\kappa(\frac{n\pi}{l})^2dt}+C\Big)\\ &=-\frac{2\omega A}{n\pi}\,\frac{l^2\big(\kappa n^2\pi^2\cos(\omega t)+l^2\omega\sin\omega t\big)}{\kappa^2n^4\pi^4+l^4\omega^2}+C\,e^{-\kappa\frac{n^2\pi^2}{l^2}t} . \end{aligned}
$$

初条件 $w|_{t=0}=0$

$$
\Rightarrow\ T_n=-\frac{2\omega A}{n\pi}\,\frac{l^2\Big(\kappa n^2\pi^2\big(\cos\omega t-e^{-\kappa\frac{n^2\pi^2}{l^2}t}\big)+l^2\omega\sin\omega t\Big)}{\kappa^2n^4\pi^4+l^4\omega^2} .
$$

解

$$
w(x,t)=\sum_{n=1}^\infty T_n(t)\sin\frac{n\pi x}{l} .
$$

**Note：** 不同 $v(x,t)$（$v_t(x)$）取法，对应不同的（非）齐次方程。为了好解，选合适 $v(x,t)$ s.t. 方程也齐次。 对上述问题，应有 $v_{tt}-a^2v_{xx}=0$。此法为方程与边条件的同时齐次化。

### 7.3.2　同时齐次化

**例 9**

$$
\begin{cases} u_{tt}-a^2u_{xx}=0\\ u|_{x=0}=0,\quad u_x|_{x=l}=A\sin\omega t\\ u|_{t=0}=0,\quad u_t|_{t=0}=0 \end{cases}
$$

令 $u=v+w$，$v=f(x)\sin\omega t$ 使能同时齐次化，即 $v_{tt}-a^2v_{xx}=0$，

$$
\Rightarrow\ -\omega^2f-a^2f''=0\ \Rightarrow\ f=A'\sin\frac{\omega}{a}x+B'\cos\frac{\omega}{a}x .
$$

还满足边条件：

$$
f(0)=0\ \Rightarrow\ B'=0,\qquad f'(l)\sin\omega t=A\sin\omega t\ \Rightarrow\ A'\frac{\omega}{a}\cos\frac{\omega l}{a}=A
$$

$$
\Rightarrow\ v(x,t)=\frac{Aa\sin\frac{\omega x}{a}}{\omega\cos\frac{\omega l}{a}}\sin\omega t .
$$

$w$ 满足

$$
\begin{cases} w_{tt}-a^2w_{xx}=0\\ w|_{x=0}=0,\quad w_x|_{x=l}=0\\ w|_{t=0}=-v|_{t=0}=0,\quad w_t|_{t=0}=-v_t|_{t=0}=-\dfrac{Aa\sin\frac{\omega x}{a}}{\cos\frac{\omega l}{a}} \end{cases}
$$

$\Rightarrow$ 一般的：齐次方程 + 齐次边条件 $\Longrightarrow$ 分离变量 + 初条件定系数。

**例 10**

$$
\begin{cases} u_t-\kappa(u_{xx}+u_{yy})=0, & 0< x< a,\ 0< y< b\\ u|_{x=0}=\mu(y),\quad u|_{x=a}=\nu(y)\\ u_y|_{y=0}=\alpha(x),\quad u_y|_{y=b}=\beta(x)\\ u|_{t=0}=\phi(x,y) \end{cases}
$$

$u=v+w$，令 $v$ 满足稳定性方程，与 $t$ 无关，即 $v_{xx}+v_{yy}=0$；$v$ 满足非齐次边条件

$$
v|_{x=0}=\mu,\quad v|_{x=a}=\nu,\qquad v_y|_{y=0}=\alpha,\quad v_y|_{y=b}=\beta .
$$

## 7.4　Summary：“矩形”区域求解

![图 5](/posts/mathematical-physics-equations-note-2/fig_5.png)

Q：非矩形区域？坐标变换为矩形区域。

**重点：** 方程线性 + 寻找可分离变量的齐次边界条件。

**例 11**　 等腰直角三角形上的热传导问题，斜边绝热：热流与斜边平行。

![图 6](/posts/mathematical-physics-equations-note-2/fig_6.png)

## Chap. 8　分离变量法（三）

## 8.1　正交曲面坐标系 Laplace 算符

对于圆形边界条件 $u\big|_{\sqrt{x^2+y^2}=a}=0$，可换到平面极坐标系 $u(r,\phi)\big|_{r=a}=0$。 微分方程也应换到对应正交曲面坐标系下。

### 8.1.1　柱坐标系的 Laplacian

$$
\Delta_2=\partial_{xx}+\partial_{yy},\qquad \text{极坐标系}\ \begin{cases}x=r\cos\phi\\ y=r\sin\phi\end{cases}
$$

then（我们要把 $\partial_x$、$\partial_y$ 变为 $\partial_r$、$\partial_\phi$ 及 $r,\phi$ 表示）

$$
\partial_x=\frac{\partial r}{\partial x}\partial_r+\frac{\partial\phi}{\partial x}\partial_\phi,\qquad \partial_y=\frac{\partial r}{\partial y}\partial_r+\frac{\partial\phi}{\partial y}\partial_\phi ,
$$

系数 $\frac{\partial r}{\partial x},\frac{\partial r}{\partial y}$ 与 $\frac{\partial\phi}{\partial x},\frac{\partial\phi}{\partial y}$ 要化为 $r,\phi$ 表示。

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

故

> **【极坐标 / 柱坐标 Laplacian】**
> 
> $$\Delta_2=\partial_{rr}+\frac1{r^2}\partial_{\phi\phi}+\frac1r\partial_r\qquad\text{或}\qquad \Delta_2\equiv\frac1r\partial_r(r\partial_r)+\frac1{r^2}\partial_{\phi\phi} .$$
>
> 3D？
> 
> $$\Delta_3=\frac1r\partial_r(r\partial_r)+\frac1{r^2}\partial_{\phi\phi}+\partial_{zz} .$$
>

### 8.1.2　球坐标 Laplacian

$$
\begin{cases}x=r\sin\theta\cos\phi\\ y=r\sin\theta\sin\phi\\ z=r\cos\theta\end{cases}
$$

$$
\begin{aligned} \begin{pmatrix}dx\\dy\\dz\end{pmatrix} &=\begin{pmatrix}\sin\theta\cos\phi & r\cos\theta\cos\phi & -r\sin\theta\sin\phi\\ \sin\theta\sin\phi & r\cos\theta\sin\phi & r\sin\theta\cos\phi\\ \cos\theta & -r\sin\theta & 0\end{pmatrix} \begin{pmatrix}dr\\d\theta\\d\phi\end{pmatrix}\\ &=\underbrace{\begin{pmatrix}\sin\theta\cos\phi & \cos\theta\cos\phi & -\sin\phi\\ \sin\theta\sin\phi & \cos\theta\sin\phi & \cos\phi\\ \cos\theta & -\sin\theta & 0\end{pmatrix}}_{\text{正交矩阵，逆为转置}} \begin{pmatrix}dr\\ r\,d\theta\\ r\sin\theta\,d\phi\end{pmatrix} \end{aligned}
$$

$$
\Rightarrow\ \begin{pmatrix}dr\\ r\,d\theta\\ r\sin\theta\,d\phi\end{pmatrix}=Q^T\begin{pmatrix}dx\\dy\\dz\end{pmatrix}
$$

> **【球坐标 Laplacian】**
> 
> $$\Delta_3=\frac1{r^2}\partial_r(r^2\partial_r)+\frac{1}{r^2\sin\theta}\partial_\theta(\sin\theta\,\partial_\theta)+\frac{1}{r^2\sin^2\theta}\partial_{\phi\phi} .$$
>

### 8.1.3　正交曲面坐标系

**Def** **正交曲面坐标系**（orthogonal curvilinear coordinates） $(q^1,q^2,q^3)$（$(x_1,x_2,x_3)=(x,y,z)$）指

$$
\vec e_i=\frac1{h_i}\sum_j\frac{\partial x_j}{\partial q^i}\hat x_j
$$

相互正交，

$$
h_i=\sqrt{\sum_j\Big(\frac{\partial x_j}{\partial q^i}\Big)^2}\qquad\text{{Lamé 系数}（Lamé coefficient）}.
$$

then

$$
d\vec r=\sum dx_i\,\hat x_i=\sum h_i\,dq^i\,\vec e_i .
$$

- $h_i\,dq^i$ 对应线元在 $\vec e_i$ 的分量；

- $h_ih_j\,dq^idq^j$ 对应面元（$i\neq j$）；

- $dx\,dy\,dz=H\,dq^1dq^2dq^3$ 为体积元，

$$
H=\Big|\frac{\partial(x,y,z)}{\partial(q^1,q^2,q^3)}\Big|=h_1h_2h_3 .
$$

变换与逆变换

$$
\begin{pmatrix}dx_1\\dx_2\\dx_3\end{pmatrix}=\Big(\frac{\partial x_i}{\partial q^j}\Big)_{ij}\begin{pmatrix}dq^1\\dq^2\\dq^3\end{pmatrix},\qquad \begin{pmatrix}dq^1\\dq^2\\dq^3\end{pmatrix}=\Big(\frac{\partial q^i}{\partial x_j}\Big)_{ij}\begin{pmatrix}dx_1\\dx_2\\dx_3\end{pmatrix}.
$$

then 有

$$
\sum_k\frac{\partial q^i}{\partial x_k}\frac{\partial x_k}{\partial q^j}=\delta_{ij},
$$

即 $h_j\vec e_j\cdot\nabla_{xyz}q^i(x,y,z)=\delta_{ij}$ （把 $q^i$ 视为 $x,y,z$ 函数）。故 $\nabla q^i$ 与 $\vec e_i$ 平行，且有

$$
\nabla q^i=\frac1{h_i}\vec e_i,\qquad\text{故}\quad \vec e_i=h_i\nabla q^i .
$$

利用复合函数求导：$f(q^1,q^2,q^3)=f\big[q^1(x,y,z),\cdots\big]$，有

$$
\nabla f=f_x\vec i+f_y\vec j+f_z\vec k\ \overset{\text{复合}}{=\!=\!=}\ \sum_{i=1}^3\frac{\partial f}{\partial q^i}\nabla q^i=\sum_{i=1}^3\frac{\vec e_i}{h_i}\frac{\partial f}{\partial q^i} .
$$

故

> **【Nabla】**
> 
> $$\nabla=\sum_{i=1}^3\frac{\vec e_i}{h_i}\frac{\partial}{\partial q^i} .$$
>

进一步，对矢量场 $\vec A(q^1,q^2,q^3)=\sum_{i=1}^3\vec e_i\,A^i(q^1,q^2,q^3)$。

**注意！** $\dfrac{\partial}{\partial q^i}\vec e_j$ **不一定为 0**。

$$
\vec e_i=\varepsilon_{ijk}\,\vec e_j\times\vec e_k=\varepsilon_{ijk}\,h_jh_k\,\nabla q^j\times\nabla q^k=\varepsilon_{ijk}\frac{H}{h_i}\nabla q^j\times\nabla q^k ,
$$

then

$$
\nabla\cdot\vec A=\nabla\cdot\Big(\sum_{i=1}^3\vec e_iA^i\Big)=\nabla\cdot\Big(\frac{HA^i}{h_i}\nabla q^j\times\nabla q^k\,\varepsilon_{ijk}\Big),
$$

利用 $\nabla\cdot(\phi\vec A)=\phi\nabla\cdot\vec A+\nabla\phi\cdot\vec A$。

易得

$$
\nabla\cdot(\nabla q^i\times\nabla q^j)=(\nabla\times\nabla q^i)\cdot\nabla q^j-(\nabla\times\nabla q^j)\cdot\nabla q^i=0 ,
$$

故

> **【散度与 Laplacian】**
> 
> $$\nabla\cdot\vec A=\frac1H\sum_{i=1}^3\frac{\partial}{\partial q^i}\Big(\frac{HA^i}{h_i}\Big) .$$
>
> 令 $\vec A=\nabla f$，$A^i=\dfrac1{h_i}\dfrac{\partial f}{\partial q^i}$，then
> 
> $$\nabla^2f=\frac1H\sum_{i=1}^3\frac{\partial}{\partial q^i}\Big(\frac{H}{h_i^2}\frac{\partial f}{\partial q^i}\Big) .$$
>

也可给出旋度：利用 $\nabla\times(\phi\vec A)=\nabla\phi\times\vec A+\phi\nabla\times\vec A$，

$$
\begin{aligned} \nabla\times\vec A&=\nabla\times\Big(\sum_i\vec e_iA^i\Big) =\sum_i\nabla(h_iA^i)\times\nabla q^i+\sum_ih_iA^i\,\nabla\times\nabla q^i\\ &=\sum_i\sum_j\Big(\frac{\partial(h_iA^i)}{\partial q^j}\nabla q^j\times\nabla q^i\Big)+0 =\sum_{i,j}\frac{\partial(h_iA^i)}{h_ih_j\,\partial q^j}\,\vec e_j\times\vec e_i\\ &=\frac1H\begin{vmatrix}h_1\vec e_1&h_2\vec e_2&h_3\vec e_3\\[2pt] \dfrac{\partial}{\partial q^1}&\dfrac{\partial}{\partial q^2}&\dfrac{\partial}{\partial q^3}\\[8pt] h_1A^1&h_2A^2&h_3A^3\end{vmatrix} . \end{aligned}
$$

### 8.1.4　柱面波 & 球面波

等相位面为平面：**平面波**（plane wave），$\phi=kx-\omega t=\vec k\cdot\vec r-\omega t$；

- 柱面：**柱面波**（cylindrical wave），$\phi=k\rho-\omega t$；

- 球面：**球面波**（spherical wave），$\phi=kr-\omega t$。

平面波满足一维波动方程 $u_{tt}-a^2u_{xx}=0$；$u_{tt}-a^2\Delta u$ 为一般波动方程（三维：$u_{tt}-a^2\Delta u=0$）。

又：柱面、球面波？考虑到**各向同性**的柱面波、球面波（方程应只与 $r$ 有关）。

**球面.**

$$
u_{tt}-a^2(\Delta u)_{r\text{ 部分}}=0\ \Rightarrow\ u_{tt}-\frac{a^2}{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)=0 \quad\text{or}\quad u_{tt}-a^2u_{rr}-\frac{2a^2}{r}u_r=0 .
$$

有 $(uv)''=u''v+2u'v'+uv''$，令 $v=r$：

$$
(ur)_{tt}=ru_{tt},\qquad (ur)_{rr}=ru_{rr}+2u_r ,
$$

then 方程变为 $(ur)_{tt}-a^2(ur)_{rr}=0$。得行波解：

$$
u(r,t)=\frac1r\big[f(r-at)+g(r+at)\big],
$$

球面波：$\frac1r$ 为振幅衰减；$f$ 向外扩、$g$ 向内缩，球对称传播的。

**柱面.** Huygens 原理，推迟势。

$$
\Delta_{\text{柱坐标}}=\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial}{\partial r}\Big)+\cdots ,
$$

then 柱面波方程为（对称）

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

$r$ 很大时可略去 $\frac{\sqrt r\,u}{r^2}$ 项，变为 $(\sqrt r\,u)_{tt}-a^2(\sqrt r\,u)_{rr}=0$，则有

$$
\sqrt r\,u\approx f(r-at)+g(r+at),\qquad u\approx\frac1{\sqrt r}\big[f(r-at)+g(r+at)\big],
$$

振幅 $-\frac12$ 次衰减；$f$ 向外扩、$g$ 向内缩。**仅为 $r\to\infty$ 的近似！**

## 8.2　圆形区域内的 Laplace 方程的 I 类边值问题

$$
\text{Laplace Eq.}\quad \Delta u=0,\qquad\text{圆域边界}\quad x^2+y^2< a^2,\quad u\big|_{x^2+y^2=a^2}=f .
$$

化为极坐标系

$$
\Rightarrow\ \frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial u}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2u}{\partial\phi^2}=0,\quad 0< r< a;\qquad u|_{r=a}=f(\phi) .
$$

但发现分离变量 $u=R(r)\Phi(\phi)$ 之后，边条件 $R(a)\Phi(\phi)=f(\phi)$ 并不齐次。

$\bigstar$：没有相应边条件与 $R$ & $\Phi$ 的 ODE 构成本征值问题。

原因：出现了新边界（因建极坐标系引入的）。

![图 7](/posts/mathematical-physics-equations-note-2/fig_7.png)

$\Downarrow$ **Solution：** 引入新条件（对 $x^2+y^2< a^2$ 的圆域）：

- 对 I：(1) **周期边条件**（periodic boundary condition）：$u|_{\phi=0}=u|_{\phi=2\pi}$，$u_\phi|_{\phi=0}=u_\phi|_{\phi=2\pi}$；

- 对 II：(2) **有界边条件**（boundedness condition）：$u|_{r=0}$ 有界。

**补条件后可解！**

**1. 方程 & 齐次边条件分离变量.** $u(r,\phi)=R(r)\Phi(\phi)$，

$$
\Delta u=0\ \Rightarrow\ \frac1r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)\Phi+\frac1{r^2}\frac{d^2\Phi}{d\phi^2}R=0 \ \Rightarrow\ \frac{r\frac{d}{dr}\big(r\frac{dR}{dr}\big)}{R}=-\frac{\Phi''}{\Phi}=\lambda
$$

$\Rightarrow$ $R$ & $\Phi$ 的 ODE：

$$
\begin{cases} r\dfrac{d}{dr}\Big(r\dfrac{dR}{dr}\Big)-\lambda R=0\\[8pt] \Phi''+\lambda\Phi=0\end{cases}
$$

边条件

$$
u|_{\phi=0}=u|_{\phi=2\pi}\ \Rightarrow\ \Phi(0)=\Phi(2\pi),\qquad u_\phi|_{\phi=0}=u_\phi|_{\phi=2\pi}\ \Rightarrow\ \Phi'(0)=\Phi'(2\pi) .
$$

**2. 本征值问题.**

$\lambda=0$：$\Phi_0(\phi)=A_0\phi+B_0\ \overset{\text{边条件}}{\Longrightarrow}$ 任意常数，不妨取本征函数 $\Phi_0(\phi)=1$。

$\lambda\neq0$：$\Phi_\lambda(\phi)=A\sin\sqrt\lambda\phi+B\cos\sqrt\lambda\phi$，

$$
\overset{\text{周期条件}}{\Longrightarrow}\ \begin{aligned} B&=A\sin\sqrt\lambda\,2\pi+B\cos\sqrt\lambda\,2\pi\\ A&=A\cos\sqrt\lambda\,2\pi-B\sin\sqrt\lambda\,2\pi \end{aligned}
$$

齐次要有非零解：

$$
\begin{vmatrix}\sin\sqrt\lambda2\pi&\cos\sqrt\lambda2\pi-1\\ \cos\sqrt\lambda2\pi-1&-\sin\sqrt\lambda2\pi\end{vmatrix}=0
$$

即

$$
\Rightarrow\ -2+2\cos\sqrt\lambda\,2\pi=0\ \Rightarrow\ \lambda_m=m^2 .
$$

故对任意 $\lambda_m=m^2$ 有两个本征函数

$$
\Phi_{m1}(\phi)=\sin m\phi,\qquad \Phi_{m2}(\phi)=\cos m\phi .
$$

可把 $m=0$ 也包括，then $\lambda_m=m^2$，$m=0,1,2,\cdots$。

**3. 求特解并叠加出一般解.**

$$
r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)-\lambda R=0,\quad \lambda=m^2,\ m=0,1,2,\cdots\ \Rightarrow\ r^2R''+rR'-m^2R=0 .
$$

此为 **Euler 方程**（Euler equation），特解为 $R=r^\rho$，得

$$
\rho(\rho-1)+\rho-m^2=0\ \Rightarrow\ \rho=\pm m,\quad\text{即 }R=r^m\text{ 或 }R=r^{-m} .
$$

$\lambda_0=0$ 时，有重根，对参数 $m$ 求导得 $\dfrac{\partial}{\partial m}(r^m)\Big|_{m=0}=\ln r$，

$$
R_0(r)=C_0+D_0\ln r .
$$

得到所有满足齐次方程 & 齐次边条件（周期条件）的全部特解：

$$
u_0=C_0+D_0\ln r,\qquad u_{m1}=(C_{m1}r^m+D_{m1}r^{-m})\sin m\phi,\qquad u_{m2}=(C_{m2}r^m+D_{m2}r^{-m})\cos m\phi .
$$

故一般解为

$$
u(r,\phi)=C_0+D_0\ln r+\sum_{m=1}^\infty(C_{m1}r^m+D_{m1}r^{-m})\sin m\phi+\sum_{m=1}^\infty(C_{m2}r^m+D_{m2}r^{-m})\cos m\phi .
$$

**4. 有界条件.**

$$
u(0,\phi)\ \text{有界}\ \Rightarrow\ D_0=0,\quad D_{m1}=D_{m2}=0 ,
$$

then

$$
u(r,\phi)=C_0+\sum_{m=1}^\infty r^m(C_{m1}\sin m\phi+C_{m2}\cos m\phi) \ \overset{\text{把 }C_0\text{ 归入}}{=\!=\!=}\ \sum_{m=0}^\infty r^m(C_{m1}\sin m\phi+C_{m2}\cos m\phi) .
$$

$r=a$ 的边条件：

$$
u(a,\phi)=C_0+\sum_{m=1}^\infty a^m(C_{m1}\sin m\phi+C_{m2}\cos m\phi)=f(\phi) .
$$

用本征函数正交性定系数：

$$
C_0=\frac1{2\pi}\int_0^{2\pi}f(\phi)\,d\phi,\qquad C_{m1}=\frac{1}{a^m\pi}\int_0^{2\pi}\sin m\phi\,f(\phi)\,d\phi,\qquad C_{m2}=\frac{1}{a^m\pi}\int_0^{2\pi}\cos m\phi\,f(\phi)\,d\phi .
$$

<strong>Discussion：</strong>简并<strong>（degeneracy）.</strong> 二阶常微分方程最多 2 重简并。

- 一、二、三类边条件 $\Rightarrow$ 无简并；

- 周期条件边条件 $\Rightarrow$ 简并。

不同 $\lambda$ 的本征函数一定正交；相同 $\lambda$ 的本征函数不一定，但可组合出正交基底。 如本例中 $\lambda_m=m^2$ 可取 $\Phi_{\pm m}=e^{\pm im\phi}$，正交定义变为 $\int\Phi_1^*\Phi_2=0$。

回忆解析函数，其实部、虚部一定为 Laplace Eq. 的解：

$$
\begin{array}{lcccc} \text{本例特解} & 1 & \ln r & r^{\pm m}\cos m\phi & r^{\pm m}\sin m\phi\\ & & \Updownarrow & & \\ \text{对应解析函数} & z^0 & \ln z & z^m & z^{-m} \end{array}
$$

- 周期条件 $\Rightarrow$ 排除多值中的根式函数；（但不排除 $\ln z$：$\ln z$ 的实部满足周期边条件(?)）

- 有界条件 $\Rightarrow$ 排除 0 处不解析的 $\ln z$ 和 $z^{-m}$。

把系数积分表达式代入，解为

$$
\begin{aligned} u(r,\phi)&=\frac1{2\pi}\int_0^{2\pi}f(\phi')\,d\phi' +\frac1\pi\sum_{m=1}^\infty\Big(\frac ra\Big)^m\sin m\phi\int_0^{2\pi}f(\phi')\sin m\phi'\,d\phi'\\ &\quad+\frac1\pi\sum_{m=1}^\infty\Big(\frac ra\Big)^m\cos m\phi\int_0^{2\pi}f(\phi')\cos m\phi'\,d\phi'\\ &=\frac1{2\pi}\int_0^{2\pi}f(\phi')\Big[1+2\sum_{m=1}^\infty\Big(\frac ra\Big)^m\cos m(\phi-\phi')\Big]d\phi' . \end{aligned}
$$

$$
\begin{aligned} \sum_{m=1}^\infty\Big(\frac ra\Big)^m\cos m(\phi-\phi') &=\mathrm{Re}\Big(\sum_{m=1}^\infty\Big(\frac ra e^{i(\phi-\phi')}\Big)^m\Big) =\mathrm{Re}\Big(\frac{1}{1-\frac rae^{i(\phi-\phi')}}\cdot\frac rae^{i(\phi-\phi')}\Big)\\ &=\mathrm{Re}\,\frac{\frac rae^{i(\phi-\phi')}\big(1-\frac rae^{-i(\phi-\phi')}\big)}{1+\frac{r^2}{a^2}-2\frac ra\cos(\phi-\phi')} =\frac{-\frac{r^2}{a^2}+\frac ra\cos(\phi-\phi')}{1+\frac{r^2}{a^2}-2\frac ra\cos(\phi-\phi')} , \end{aligned}
$$

then

> **【Poisson 积分公式】**
> 
> $$u(r,\phi)=\frac{a^2-r^2}{2\pi}\int_0^{2\pi}\frac{f(\phi')\,d\phi'}{r^2+a^2-2ar\cos(\phi-\phi')} .$$
>

这样，第一类圆边界 Laplace Eq. 变为 $f(\phi)$ 的积分式。在复变函数中，用 Cauchy 积分公式也可得。

Q：边界为扇形、环域？

![图 8](/posts/mathematical-physics-equations-note-2/fig_8.png)

Q：从 $R(r)$ 出发解。对环域边条件可以。

**例 12** 环域定解问题

$$
r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\lambda R=0,\qquad R(a)=0,\quad R(b)=0 .
$$

$\mu(\mu-1)+\mu+\lambda=0$；$r^2R''+rR'+\lambda R=0$，Euler Eq.

then 解不能形如 $r^m$，$r^{-m}$，$1$，$\ln r$，形式应为 $r^{im}$，$r^{-im}$，$m=\sqrt\lambda$：

$$
R_\lambda(r)=C\,e^{i\sqrt\lambda\ln r}+D\,e^{-i\sqrt\lambda\ln r} \ \overset{\text{或}}{=\!=}\ A\sin\Big(\sqrt\lambda\ln\frac ra\Big)+B\cos\Big(\sqrt\lambda\ln\frac ra\Big) .
$$

边条件代入得 $B=0$，$\sin\big(\sqrt\lambda\ln\frac ba\big)=0$。

$$
\text{本征值}\quad \lambda_n=\Big(\frac{n\pi}{\ln b/a}\Big)^2,\qquad \text{本征函数}\quad R_n=\sin\Big(n\pi\frac{\ln r/a}{\ln b/a}\Big) .
$$

本征函数满足以下正交归一关系：

$$
\int_a^bR_n(r)R_m(r)\,\frac{dr}{r}=\delta_{nm}\frac12\ln\frac ba ,
$$

多了**权重因子**（weight function） $\frac1r$。这是由本征值问题的方程决定的：

$$
\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\lambda\frac1rR=0 .
$$

但若区域为 $r< a$ 或 $r>a$，在 $r=0$ 或 $r=\infty$ 处有界条件**不能**对 $R_\lambda(r)=A\sin(\sqrt\lambda\ln r)+B\cos(\sqrt\lambda\ln r)$ 产生任何限制 $\Rightarrow$ 本征值缺少限制，可为任意实数。

事实上，$R_\lambda(r)$ 的导数在 $r=0$ 无界，由此可证这样的“本征函数”相互“不能正交”。确切来说，这样的本征函数按 $\delta$ 函数正交归一。

## 8.3　正交曲面坐标系下 Helmholtz 方程分离变量

**Helmholtz 方程**（Helmholtz equation）：$\Delta u+k^2u=0$。

### 8.3.1　柱坐标

$$
\Rightarrow\ \frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial u}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2u}{\partial\theta^2}+\frac{\partial^2u}{\partial z^2}+k^2u=0 .
$$

逐次分离变量 $u=v(r,\theta)Z(z)$，

$$
\begin{aligned} &\Rightarrow\ \frac1rv_rZ+v_{rr}Z+\frac1{r^2}v_{\theta\theta}Z+vZ''+k^2vZ=0\\ &\Rightarrow\ \frac{v_r}{vr}+\frac{v_{rr}}{v}+\frac{v_{\theta\theta}}{vr^2}+k^2=-\frac{Z''}{Z}=\lambda \end{aligned}
$$

$$
\Rightarrow\ \begin{cases} Z''+\lambda Z=0\\[2pt] \dfrac1r\dfrac{\partial}{\partial r}\Big(r\dfrac{\partial v}{\partial r}\Big)+\dfrac1{r^2}\dfrac{\partial^2v}{\partial\theta^2}+(k^2-\lambda)v=0\end{cases}
$$

再对 $v(r,\theta)$ 分离，$v(r,\theta)=R(r)\Theta(\theta)$，

$$
\begin{aligned} &\Rightarrow\ \frac1r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)\Theta+\frac1{r^2}\Theta''R+(k^2-\lambda)R\Theta=0\\ &\Rightarrow\ r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)\frac1R+(k^2-\lambda)r^2=-\frac{\Theta''}{\Theta}=\mu \end{aligned} \qquad \Rightarrow\ \begin{cases}\Theta''+\mu\Theta=0\\[2pt] \dfrac1r\dfrac{d}{dr}\Big(r\dfrac{dR}{dr}\Big)+\Big(k^2-\lambda-\dfrac{\mu}{r^2}\Big)R=0\end{cases}
$$

综上

$$
\begin{cases} Z''+\lambda Z=0\\ \Theta''+\mu\Theta=0\\ \dfrac1r\dfrac{d}{dr}\Big(r\dfrac{dR}{dr}\Big)+\Big(k^2-\lambda-\dfrac{\mu}{r^2}\Big)R=0 \end{cases}
$$

令 $x=\sqrt{k^2-\lambda}\,r$，$y(x)=R(r)=R\Big(\dfrac{x}{\sqrt{k^2-\lambda}}\Big)$，$\nu^2=\mu$，then

$$
\frac{dy}{dx}=\frac1{\sqrt{k^2-\lambda}}\frac{dR}{dr} .
$$

$\Rightarrow$ $R$ 方程变为

$$
\frac{\sqrt{k^2-\lambda}}{x}\,\frac{d}{\frac{1}{\sqrt{k^2-\lambda}}dx}\Big(\frac{x}{\sqrt{k^2-\lambda}}\cdot\sqrt{k^2-\lambda}\,\frac{dy}{dx}\Big)+\Big(k^2-\lambda-\frac{(k^2-\lambda)\mu}{x^2}\Big)y=0
$$

$$
\Rightarrow\ \frac1x\frac{d}{dx}\Big(x\frac{dy}{dx}\Big)+\Big(1-\frac{\mu}{x^2}\Big)y=0 \ \Rightarrow\ y''+\frac1xy'+\Big(1-\frac{\nu^2}{x^2}\Big)y=0 ,
$$

**Bessel 方程**（Bessel equation）。

### 8.3.2　球坐标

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

综上

$$
\begin{cases} \dfrac1{r^2}\dfrac{\partial}{\partial r}\Big(r^2\dfrac{\partial R}{\partial r}\Big)+\Big(k^2-\dfrac{\lambda}{r^2}\Big)R=0\\[10pt] \dfrac1{\sin\theta}\dfrac{\partial}{\partial\theta}\Big(\sin\theta\dfrac{\partial\Theta}{\partial\theta}\Big)+\Big(\lambda-\dfrac{\mu}{\sin^2\theta}\Big)\Theta=0\\[10pt] \Phi''+\mu\Phi=0 \end{cases}
$$

化简 $\Theta$ 方程：令 $x=\cos\theta\in(-1,1)$，$\lambda=l(l+1)$，$dx=-\sin\theta\,d\theta$，$y(x)=y(\cos\theta)=\Theta(\theta)$，

$$
\frac{d\Theta}{d\theta}=\frac{dy}{dx}\frac{dx}{d\theta}=-\sin\theta\frac{dy}{dx} ,
$$

$$
\Rightarrow\ \frac{d}{-dx}\Big(\frac{1-x^2}{-dx}\cdot dy\Big)+\Big(\lambda-\frac{\mu}{1-x^2}\Big)y=0 .
$$

> **【Legendre 方程与连带 Legendre 方程】**
>
> **Legendre 方程**（Legendre equation）：
> 
> $$\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+l(l+1)y=0 ;$$
>
> **连带 Legendre 方程**（associated Legendre equation）：
> 
> $$\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+\Big(\lambda-\frac{\mu}{1-x^2}\Big)y=0 .$$
>

## Chapter 9.　球函数

## 9.1　Legendre Polynomial

Legendre Eq.

$$
\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+\lambda y=0 .
$$

**判断解析性：**

$$
w''-\frac{2z}{1-z^2}w'+\frac{\lambda}{1-z^2}w=0 .
$$

$z=\pm1$ 为正则奇点，因为

$$
(z\mp1)p=\frac{2z}{z\pm1}\Big|_{z=\pm1}=1,\qquad (z\mp1)^2q=\frac{\lambda\cdot(z\mp1)}{z\pm1}=0 .
$$

$z=\infty$：

$$
\frac1tp\Big(\frac1t\Big)=\frac{\frac2t}{\frac1{t^2}-1}\cdot\frac1t=\frac{2}{1-t^2}\Big|_{t=0}=2,\qquad \frac1{t^2}q\Big(\frac1t\Big)=\frac{\lambda}{1-\frac1{t^2}}\cdot\frac1{t^2}=\frac{\lambda}{t^2-1}=-\lambda .
$$

$z=\pm1,\infty$ 均为**正则奇点**。

可以在 $|z|<1$ 内得 Taylor 级数解。设 $w=\sum_{n=0}^\infty c_nz^n$，$\lambda=l(l+1)$，得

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

同理

$$
c_{2n+1}=\frac{2^{2n}}{(2n+1)!}c_1\,\frac{\Gamma\big(n-\frac{l-1}{2}\big)}{\Gamma\big(-\frac{l-1}{2}\big)}\cdot\frac{\Gamma\big(n+1+\frac l2\big)}{\Gamma\big(1+\frac l2\big)} .
$$

得两个线性无关解：

$$
\begin{aligned} w_1&=\sum_{n=0}^\infty\frac{2^{2n}}{(2n)!}\cdot\frac{\Gamma\big(n-\frac l2\big)}{\Gamma\big(-\frac l2\big)}\cdot\frac{\Gamma\big(n+\frac{l+1}{2}\big)}{\Gamma\big(\frac{l+1}{2}\big)}z^{2n},\\ w_2&=\sum_{n=0}^\infty\frac{2^{2n}}{(2n+1)!}\cdot\frac{\Gamma\big(n-\frac{l-1}{2}\big)}{\Gamma\big(-\frac{l-1}{2}\big)}\cdot\frac{\Gamma\big(n+1+\frac l2\big)}{\Gamma\big(1+\frac l2\big)}z^{2n+1}. \end{aligned}
$$

$\Gamma(z)\sim z^{z-\frac12}\cdot e^{-z}\cdot\sqrt{2\pi}$，

$$
\begin{aligned} \Rightarrow\ c_{2n}&\sim\frac{2^{2n}\big(n-\frac l2\big)^{n-\frac{l+1}{2}}e^{-n+\frac l2}\cdot\big(n+\frac{l+1}{2}\big)^{n+\frac l2}e^{-n-\frac{l+1}{2}}\sqrt{2\pi}}{(2n+1)^{2n+\frac12}e^{-(2n+1)}\,\Gamma\big(\frac{l+1}{2}\big)\Gamma\big(-\frac l2\big)}\\ &=\frac{\sqrt{2\pi}\,e}{\sqrt2}\cdot\frac{\big(n-\frac l2\big)^{n-\frac{l+1}{2}}\big(n+\frac{l+1}{2}\big)^{n+\frac l2}}{\big(n+\frac12\big)^{2n+\frac12}\,\Gamma\big(\frac{l+1}{2}\big)\Gamma\big(-\frac l2\big)} \sim C\cdot\frac{n^{2n-\frac12}}{n^{2n+\frac12}}\sim\frac Cn , \end{aligned}
$$

而

$$
\ln\frac1{1-z^2}=\sum_{n=1}^\infty\frac1nz^{2n} ,
$$

故 $w_1$ 与 $\ln\frac1{1-z^2}$ 在 $z=\pm1$ 附近渐近行为相同：$w_1$ 在 $z=\pm1$ 对数发散，且 $z=\pm1$ 为支点；若把 $w_1$ 解析延拓到全平面，则必为多值函数。

同理 $c_{2n+1}\sim\dfrac{C}{2n+1}$，

$$
\ln\frac{1+z}{1-z}=\sum_{n=0}^\infty\frac{2}{2n+1}z^{2n+1}\qquad\text{渐近行为相同}.
$$

$w_2$ 在 $z=\pm1$ 对数发散，且 $z=\pm1$ 为支点；若把 $w_2$ 解析延拓到全平面，则必为多值函数。

也可在正则奇点 $z=\pm1$ 附近求级数解。then 设

$$
w_1(z)=(z-1)^\rho\sum_{n=0}^\infty c_n(z-1)^n ,
$$

代入方程

$$
\begin{aligned} &\big[-(z-1)^2-2(z-1)\big]\sum_{n=0}^\infty(n+\rho)(n+\rho-1)c_n(z-1)^{n+\rho-2} \\ &\qquad+\big[-2(z-1)-2\big]\sum_{n=0}^\infty(n+\rho)c_n(z-1)^{n+\rho-1}+l(l+1)\sum_{n=0}^\infty c_n(z-1)^{n+\rho}=0\\ \Rightarrow\ &\sum_{n=0}^\infty\big[-(n+\rho)(n+\rho-1)-2(n+\rho)+l(l+1)\big](z-1)^{n+\rho}\\ &\qquad+\sum_{n=0}^\infty\big[-2(n+\rho)(n+\rho-1)-2(n+\rho)\big](z-1)^{n+\rho-1}=0 \end{aligned}
$$

$\Rightarrow$（第二项 $n=0$）$\Rightarrow\rho^2=0\Rightarrow\rho_1=\rho_2=0$，则第二解一定有对数项。

有两个线性无关解：

$$
w_1=\sum_{k=0}^\infty c_k(z-1)^k,\qquad w_2=g\,w_1(z)\ln(z-1)+\sum_{k=0}^\infty d_k(z-z_0)^k ,
$$

$$
\begin{aligned} \Rightarrow\ P_\nu(x)&=\sum_{n=0}^\infty\frac1{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}\Big(\frac{x-1}{2}\Big)^n,\\ Q_\nu(x)&=\frac12P_\nu(x)\Big[\ln\frac{x+1}{x-1}-2\gamma-2\psi(\nu+1)\Big]\\ &\quad+\sum_{n=0}^\infty\frac1{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}\Big(1+\frac12+\cdots+\frac1n\Big)\Big(\frac{x-1}{2}\Big)^n . \end{aligned}
$$

### 9.1.2　Legendre 多项式

球内区域 Laplace Eq. 的轴对称边值问题：

$$
\nabla^2u=0,\qquad u|_\Sigma=f(\Sigma),
$$

$\Sigma$ 为球面变点（$\to$ 球坐标系）。边条件对某一轴有旋转对称性 $\Rightarrow$ 以此为极轴，则 $u=u(r,\theta)$。

球坐标求解，引入新的边条件：$u|_{\theta=0}$ 有界，$u|_{\theta=\pi}$ 有界。分离 $u(r,\theta)=R(r)\Theta(\theta)$：

$$
\frac{d}{dr}\Big(r^2\frac{dR}{dr}\Big)-\lambda R=0,\qquad \frac1{\sin\theta}\frac{d}{d\theta}\Big(\sin\theta\frac{d\Theta}{d\theta}\Big)+\lambda\Theta=0,\qquad \Theta(\theta=0)\cdots
$$

**Legendre 方程**

$$
\frac{d}{dz}\Big[(1-z^2)\frac{dw}{dz}\Big]+\lambda w=0 ,
$$

3 个奇点 $z=\pm1,\infty$，均为正则奇点。

按 $z=0$ 的邻域展开，解为 $w(z)=\sum_{n=0}^\infty c_nz^n$，

$$
\begin{aligned} &\Rightarrow\ \frac{dw}{dz}=\sum_{n=1}^\infty nc_nz^{n-1},\qquad (1-z^2)\frac{dw}{dz}=\sum_{n=1}^\infty nc_nz^{n-1}-\sum_{n=1}^\infty nc_nz^{n+1}\\ &\Rightarrow\ \sum n(n-1)c_nz^{n-2}-\sum n(n+1)c_nz^n+\sum\lambda c_nz^n=0\\ &\Rightarrow\ (n+1)(n+2)c_{n+2}-\big(n(n+1)-\lambda\big)c_n=0 . \end{aligned}
$$

$\lambda\equiv\nu(\nu+1)$，则解为

$$
\begin{aligned} w_1(z)&=\sum_{n=0}^\infty\frac{2^{2n}}{(2n)!}\,\frac{\Gamma\big(n-\frac\nu2\big)}{\Gamma\big(-\frac\nu2\big)}\,\frac{\Gamma\big(n+\frac{\nu+1}{2}\big)}{\Gamma\big(\frac{\nu+1}{2}\big)}z^{2n},\\ w_2(z)&=\sum_{n=0}^\infty\frac{2^{2n}}{(2n+1)!}\,\frac{\Gamma\big(n-\frac{\nu-1}{2}\big)}{\Gamma\big(-\frac{\nu-1}{2}\big)}\,\frac{\Gamma\big(n+1+\frac\nu2\big)}{\Gamma\big(1+\frac\nu2\big)}z^{2n+1}. \end{aligned}
$$

$w_1(z)$、$w_2(z)$ 在 $z=\pm1$ 附近对数发散：

$$
c_{2n}\sim\text{Const}\times\frac1n\ \sim\ \ln\frac1{1-z^2}=\sum_{n=1}^\infty\frac1nz^{2n},
$$

$$
c_{2n+1}\sim\text{Const}\times\frac1{2n+1}\ \sim\ \ln\frac{1+z}{1-z}=\sum_{n=0}^\infty\frac{2}{2n+1}z^{2n+1},
$$

$z=\pm1$ 为支点。

还可在 $z=\pm1$ 附近展开，令 $w(z)=(z-1)^\rho\sum_{n=0}^\infty c_n(z-1)^n$。$z=1$ 有**指标方程**（indicial equation）

$$
\rho(\rho-1)+\rho=0,\qquad \rho_1=\rho_2=0 .
$$

$w_1$ 在 $0<|z-1|<2$ 内解析，$w_2$ 有以 $z=1$ 为支点的对数项。$z=1$ 附近解：

$$
\begin{aligned} P_\nu(z)&=\sum_{n=0}^\infty\frac1{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}\Big(\frac{z-1}{2}\Big)^n,\\ Q_\nu(z)&=\frac12P_\nu(z)\Big[\ln\frac{z+1}{z-1}-2\gamma-2\psi(\nu+1)\Big]+\sum_{n=0}^\infty\frac1{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}\Big(1+\cdots+\frac1n\Big)\Big(\frac{z-1}{2}\Big)^n . \end{aligned}
$$

**轴对称球坐标 Laplace**（$u$ 与 $\phi$ 无关）：$\nabla^2u=0$，$u|_\Sigma=f(\Sigma)$，则

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)=0,
$$

$$
u|_{\theta=0\text{ 或 }\theta=\pi}\ \text{有界},\qquad u|_{r=0}\ \text{有界},\qquad u|_{r=a}=f(\theta) .
$$

令 $u=R\Theta$ 分离变量：

$$
\frac{d}{dr}\Big(r^2\frac{dR}{dr}\Big)-\lambda R=0,\qquad \frac1{\sin\theta}\frac{d}{d\theta}\Big(\sin\theta\frac{d\Theta}{d\theta}\Big)+\lambda\Theta=0,\qquad \Theta(0)\ \text{有界},\ \Theta(\pi)\ \text{有界}.
$$

作变换 $x=\cos\theta$，$y(x)=\Theta(\theta)$，则变为

$$
\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+\nu(\nu+1)y=0,\qquad y(\pm1)\ \text{有界}\qquad\text{(Legendre)}.
$$

**法 1.** 解为 $y=c_1y_1(x)+c_2y_2(x)$，$y_{1,2}$ 为 $x=0$ 邻域级数解。但要求 $y(\pm1)$ 有界，则 $\nu$ 要取特殊值。

**法 2.** $x=1$ 邻域级数解 $y=c_1P_\nu(x)+c_2Q_\nu(x)$。

- $Q_\nu(x)$ 在 $x=\pm1$ 发散 $\Rightarrow$ $c_2=0$；

- $P_\nu(x)$ 在 $x=1$ 收敛，在 $x=-1$ 会发散。

观察

$$
P_\nu(x)=\sum_{n=0}^\infty\frac1{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}\Big(\frac{x-1}{2}\Big)^n,
$$

$$
P_\nu(-1)=\sum_{n=0}^\infty\frac{(-1)^n}{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}=-\frac{\sin\nu\pi}{\pi}\sum_{n=0}^\infty\frac{\Gamma(n+\nu+1)\Gamma(n-\nu)}{(n!)^2} .
$$

Stirling 近似有

$$
\frac{\Gamma(n+\nu+1)\Gamma(n-\nu)}{(n!)^2}\sim\frac1n\qquad\text{发散！}
$$

还要令分母发散：$\nu-n+1=0,-1,-2,\cdots$，要求 $\nu=-1,0,1,2,3,\cdots$ （用 $x=0$ 处级数解，也可理解为级数中断），$\lambda=\nu(\nu+1)=0,0,\cdots$。

则 $P_\nu(x)$ 为 $l$ 次多项式，即 $l$ 次 **Legendre 多项式**（Legendre polynomial）：

$$
P_l(x)=\sum_{n=0}^l\frac1{(n!)^2}\frac{(l+n)!}{(l-n)!}\Big(\frac{x-1}{2}\Big)^n .
$$

球 Laplace 本征值问题要求 $\nu=0,1,2,\cdots$。

> **【Rodrigues 公式】**
> 
> $$P_l(x)=\frac1{2^l\,l!}\frac{d^l}{dx^l}(x^2-1)^l .$$
>

## 9.2　Legendre 多项式的性质

$P_l(x)$ 为

$$
\frac{d}{dx}\Big((1-x^2)\frac{dy}{dx}\Big)+l(l+1)y=0,\qquad y(\pm1)\ \text{有界}
$$

的本征函数，则 Legendre 多项式有**正交性**

$$
\int_{-1}^1P_lP_k\,dx=0,\qquad k\neq l .
$$

本征函数性质 $-l(l+1)$ 为本征值：$\frac{d}{dx}\big((1-x^2)\frac{dy}{dx}\big)=-l(l+1)y$。

也可以暴力证明：考虑 $\displaystyle\int_{-1}^1x^kP_l(x)\,dx$。

- $k\pm l$ 为奇数时 $\longrightarrow$ 必为零，$P_l(x)$ 中均隔一次；

- $k\pm l$ 为偶数时：**利用 Rodrigues**，

$$
\begin{aligned} \int_{-1}^1x^kP_l(x)\,dx&=\frac1{2^l\,l!}\int_{-1}^1x^k\frac{d^l}{dx^l}(x^2-1)^l\,dx\\ &=\frac1{2^l\,l!}\Big[x^k\frac{d^{l-1}}{dx^{l-1}}(x^2-1)^l\Big|_{-1}^1-k\int_{-1}^1x^{k-1}\frac{d^{l-1}}{dx^{l-1}}(x^2-1)^l\,dx\Big], \end{aligned}
$$

边界项中的 $\frac{d^{l-1}}{dx^{l-1}}(x^2-1)^l$ 在 $\pm1$ 处相等。

$$
\Rightarrow\ \int_{-1}^1x^kP_l(x)=\frac1{2^l\,l!}\int_{-1}^1x^k\frac{d^l}{dx^l}(x^2-1)^l\,dx=-\frac1{2^l\,l!}\int_{-1}^1x^k\frac{d^l}{dx^l}(x^2-1)^l\cdots
$$

分部 $l$ 次：

$$
\int_{-1}^1x^kP_l(x)\,dx=\frac{(-1)^l}{2^l\,l!}\int_{-1}^1\frac{d^lx^k}{dx^l}(x^2-1)^l\,dx .
$$

当 $k< l$ 时有 $\displaystyle\int_{-1}^1x^kP_l(x)\,dx=0$，则有正交性。

继续算 $k=l+2n$，$n=0,1,2,\cdots$：

$$
\int_{-1}^1x^kP_l(x)\,dx=\frac{(-1)^l}{2^l\,l!}\int_{-1}^1\frac{d^lx^k}{dx^l}(x^2-1)^l\,dx .
$$

$k=l+2n$ 时

$$
\int_{-1}^1x^{l+2n}P_l(x)\,dx=\frac{(-1)^l}{2^l\,l!}\int_{-1}^1\frac{d^lx^{l+2n}}{dx^l}(x^2-1)^l\,dx =\frac1{2^l\,l!}\frac{(l+2n)!}{(2n)!}\int_{-1}^1x^{2n}(1-x^2)^l\,dx .
$$

变换 $x^2=t$ $\Rightarrow$

$$
\begin{aligned} \int_{-1}^1x^{l+2n}P_l(x)\,dx&=\frac1{2^l\,l!}\frac{(l+2n)!}{(2n)!}\int_0^1t^{n-\frac12}(1-t)^l\,dt \ \overset{\text{B 函数}}{=\!=\!=}\ \frac1{2^l\,l!}\frac{(l+2n)!}{(2n)!}\frac{\Gamma(n+\frac12)\Gamma(l+1)}{\Gamma(n+l+\frac32)}\\ &=\frac1{2^l}\frac{(l+2n)!}{(2n)!}\,\frac{1}{\frac{2n+2l+1}{2}\cdot\frac{2n+2l-1}{2}\cdots\frac{2n+1}{2}} =2\,\frac{(l+2n)!}{(2n)!}\,\frac{1}{\frac{(2n+2l+1)!}{(2n)!\,(2n+2l)\cdots(2n+2)}}\\ &=\frac{2\,(l+2n)!\cdot2^l(n+l)!}{(2n+2l+1)!\,n!}=2^{l+1}\frac{(2n+l)!\,(n+l)!}{(2n+2l+1)!\,n!} . \end{aligned}
$$

$k=l$，$n=0$ 时（特别！），则

$$
\begin{aligned} \int_{-1}^1x^lP_l(x)\,dx&=\frac1{2^l\,l!}\frac{(l+2n)!}{(2n)!}\frac{\Gamma(n+\frac12)\Gamma(l+1)}{\Gamma(n+l+\frac32)} =\frac1{2^l}\frac{\Gamma(\frac12)\,l!}{\Gamma(l+\frac32)} =\frac{l!}{2^l}\,\frac{\Gamma(\frac12)}{\frac{2l+1}{2}\cdots\frac12\,\Gamma(\frac12)}\\ &=\frac{l!}{2^l}\,\frac{2^{l+1}2^l\,l!}{(2l+1)!}=2^{l+1}\frac{(l!)^2}{(2l+1)!} . \end{aligned}
$$

由此

$$
\int_{-1}^1P_l(x)P_l(x)\,dx=c_l\times2^{l+1}\frac{(l!)^2}{(2l+1)!}=\frac{2}{2l+1} .
$$

> **【Summary：Legendre 多项式的正交归一】**
> 
> $$\int_{-1}^1P_kP_l\,dx=\frac{2\delta_{kl}}{2l+1},\qquad\text{即}\qquad \int_0^\pi P_k(\cos\theta)P_l(\cos\theta)\sin\theta\,d\theta=\frac{2\delta_{kl}}{2l+1} ,$$
>
> $\Updownarrow$ $P_k(\cos\theta)$、$P_l(\cos\theta)$ 在 $[0,\pi]$ 以权函数 $\sin\theta$ 正交。
>

权函数 $\sin\theta$ 来自微分方程 $\frac{d}{d\theta}\big[\sin\theta\frac{d\Theta}{d\theta}\big]+\lambda\sin\theta\,\Theta=0$ 中本征值 $\lambda$ 之后的 $\sin\theta$。

$[-1,1]$ 上分段函数可展开为（**级数平均收敛意义下**）

$$
f(x)=\sum_{l=0}^\infty c_lP_l(x),\qquad c_l=\frac{2l+1}{2}\int_{-1}^1f(x)P_l(x)\,dx .
$$

**Def**（级数的**平均收敛**（convergence in the mean））

$$
\lim_{N\to\infty}\int_{-1}^1\Big|f(x)-\sum_{l=0}^Nc_lP_l(x)\Big|^2dx=0 ,
$$

方差 $\to0$。也可将 $[0,\pi]$ 上的 $f(\theta)$ 展开（注意权函数 $\sin\theta$）：

$$
f(\theta)=\sum_{l=0}^\infty c_lP_l(\cos\theta),\qquad c_l=\frac{2l+1}{2}\int_0^\pi f(\theta)P_l(\cos\theta)\sin\theta\,d\theta .
$$

**例 13** $x^3$ 的 Legendre 多项式展开

$$
c_l=\frac{2l+1}{2}\int_{-1}^1x^3P_l(x)\,dx .
$$

非零情况：$\int_{-1}^1x^{l+2n}P_l(x)\,dx=2^{l+1}\frac{(2n+l)!\,(n+l)!}{(2n+2l+1)!\,n!}$，$n=0,1,2,\cdots$。

$$
\begin{aligned} c_1&=\frac32\int_{-1}^1x^{1+2\times1}P_1(x)\,dx=\frac32\cdot2^{1+1}\cdot\frac{3!\,2!}{5!\,1!}=\frac{6\times6\times2}{120\times1}=\frac35,\\ c_3&=\frac72\cdot2^4\cdot\frac{3!\,3!}{7!\,0!}=\frac{8\cdot6\cdot6}{6\cdot5\cdot4\cdot3\cdot2\cdot1}=\frac{8\cdot6}{120}=\frac25 , \end{aligned}
$$

则

$$
x^3=\frac35P_1(x)+\frac25P_3(x) .
$$

## 保角变换法（conformal mapping）

$$
\Delta_2u=0\ \Leftrightarrow\ u_{xx}+u_{yy}=0 .
$$

令 $\xi=x+iy$，$\eta=x-iy$，方程变为 $u_{\xi\eta}=0$。先对 $\eta$ 积分：$u_\xi=f(\xi)$（任意函数），$u_\xi$ 与 $\eta$ 无关。再对 $\xi$ 积分得通解：

$$
u(x,y)=\int f(\xi)\,d\xi+f_2(\eta)=f_1(\xi)+f_2(\eta)=f_1(x+iy)+f_2(x-iy) ,
$$

类似波动函数行波解。物理量 $u$ 为实数，则 $f_1$、$f_2$ 应为共轭复数，则

$$
u=\mathrm{Re}\,f(z)\quad\text{或}\quad u=\mathrm{Im}\,f(z) ,
$$

$u$ 为任意解析函数的实部或虚部。

用适当变换 $\zeta=\zeta(z)$，$z=z(\zeta)$，即

$$
\begin{cases}\xi=\xi(x,y)\\ \eta=\eta(x,y)\end{cases}
$$

变换空间形状，要求 $\zeta$ 解析。$u_{xx}+u_{yy}=f(x,y)$ 变为

$$
u_{\xi\xi}+u_{\eta\eta}=\frac{1}{|\zeta'(z)|^2}f\big[x(\xi,\eta),y(\xi,\eta)\big] ,
$$

电荷密度变为 $1/|\zeta'(z)|^2$ 倍。

![图 9](/posts/mathematical-physics-equations-note-2/fig_9.png)

$$
\frac{i-1}{i+1}=\frac{\sqrt2\,e^{i\frac{3\pi}{4}}}{\sqrt2\,e^{i\frac{\pi}{4}}}=i,\qquad \frac{-i-1}{-i+1}=\cdots
$$

若

$$
f(x)=\begin{cases}0,& x<0\\ x^3,& x\geq0\end{cases}
$$

则

$$
\begin{aligned} \int_{-1}^1f(x)P_l(x)\,dx&=\int_0^1x^3P_l(x)\,dx=\frac1{2^l\,l!}\int_0^1x^3\frac{d^l}{dx^l}(x^2-1)^l\,dx\\ &=\frac1{2^l\,l!}\Big[x^3\frac{d^{l-1}}{dx^{l-1}}(x^2-1)^l\Big|_0^1-\int_0^13x^2\frac{d^{l-1}}{dx^{l-1}}(x^2-1)^l\,dx\Big]\\ &=\frac1{2^l\,l!}\Big[(-1)^3\,3!\int_0^1\frac{d^{l-3}}{dx^{l-3}}(x^2-1)^l\,dx\Big] =-\frac{3!}{2^l\,l!}\,\frac{d^{l-4}}{dx^{l-4}}(x^2-1)^l\Big|_0^1 , \end{aligned}
$$

$$
c_l=-\frac{2l+1}{2}\,\frac{3!}{2^l\,l!}\,\frac{d^{l-4}}{dx^{l-4}}(x^2-1)^l\Big|_0^1 .
$$

### 9.2.2　Legendre 多项式生成函数

![图 10](/posts/mathematical-physics-equations-note-2/fig_10.png)

在 $(r,\theta,\phi)$ 点电势正比于

$$
\frac1{\sqrt{r^2+r'^2-2rr'\cos\theta}}= \begin{cases}\dfrac1r\,\dfrac1{\sqrt{1-2xt+t^2}}, & t=r'/r\\[10pt] \dfrac1{r'}\,\dfrac1{\sqrt{1-2xt+t^2}}, & t=r/r'\end{cases}
$$

$x=\cos\theta$，规定 $\dfrac1{\sqrt{1-2xt+t^2}}\Big|_{t=0}=1$ $\Rightarrow$ 在 $t=0$ 邻域解析。$t=0$ 邻域 Taylor 展开

$$
\frac1{\sqrt{1-2xt+t^2}}=\sum_{l=0}^\infty c_lt^l .
$$

可证明

> **【Legendre 函数的生成函数】**
> 
> $$\frac1{\sqrt{1-2xt+t^2}}=\sum_{l=0}^\infty P_l(x)\,t^l .$$
>

即

$$
\frac{\partial^l}{\partial t^l}\Big(\frac1{\sqrt{1-2xt+t^2}}\Big)\Big|_{t=0}=l!\,P_l(x) ,
$$

可得许多重要性质。

令 $x=1$ 得

$$
\frac1{\sqrt{1-2t+t^2}}=\frac1{1-t}=1+t+t^2+\cdots,\qquad P_l(1)=\frac1{l!}\frac{\partial^l}{\partial t^l}\Big(\frac1{1-t}\Big)\Big|_{t=0}=\frac1{l!}\frac{\partial^l(t^l)}{\partial t^l}=1 .
$$

由于

$$
\frac1{\sqrt{1-2xt+t^2}}=\frac1{\sqrt{1-2(-x)(-t)+(-t)^2}} ,
$$

则

$$
\sum_{l=0}^\infty P_l(x)t^l=\sum_{l=0}^\infty(-1)^lP_l(-x)t^l ,
$$

>
> $$P_l(x)=(-1)^lP_l(-x) .$$
>

在 $t=0$（$x=0$ 点）Taylor 展开：

$$
P_l(x)=\sum_{r=0}^{[l/2]}(-1)^r\frac{(2l-2r)!}{2^l\,r!\,(l-r)!\,(l-2r)!}x^{l-2r} ,
$$

得 $P_l(x)$ 表达式。

### 9.2.3　Legendre 多项式的递推关系

$$
\frac1{\sqrt{1-2xt+t^2}}=\sum_{l=0}^\infty P_l(x)t^l ,
$$

对 $t$ 微商

$$
\frac{x-t}{(1-2xt+t^2)^{3/2}}=\sum_{l=1}^\infty lP_l(x)t^{l-1} ,
$$

则

$$
\begin{aligned} &\frac{x-t}{\sqrt{1-2xt+t^2}}=(1-2xt+t^2)\sum_{l=1}^\infty lP_l(x)t^{l-1},\\ &(x-t)\sum_{l=0}^\infty P_l(x)t^l=(1-2xt+t^2)\sum_{l=0}^\infty lP_l(x)t^{l-1},\\ &\sum_{l=0}^\infty\big(xP_l(x)t^l+2xlP_l(x)t^l\big)-\sum_{l=0}^\infty\big(P_l(x)+lP_l(x)\big)t^{l+1}-\sum_{l=0}^\infty lP_l(x)t^{l-1}=0\\ \Rightarrow\ &(2l+1)xP_l(x)-lP_{l-1}(x)-(l+1)P_{l+1}(x)=0 , \end{aligned}
$$

即

> **【递推关系】**
> 
> $$(2l+1)xP_l(x)=(l+1)P_{l+1}(x)+lP_{l-1}(x) ,$$
>
> $P_l(x)$ 的递推关系（$P_0(x)=1$，$P_1(x)=x$），数值计算十分有用。
>

$$
\frac1{\sqrt{1-2xt+t^2}}=\sum_{l=0}^\infty P_l(x)t^l ,
$$

对 $x$ 求导

$$
\frac{t}{(1-2xt+t^2)^{3/2}}=\sum_{l=0}^\infty P_l'(x)t^l ,
$$

$$
\begin{aligned} &t\sum_{l=0}^\infty P_l(x)t^l=(1-2xt+t^2)\sum_{l=0}^\infty P_l'(x)t^l\\ \Rightarrow\ &P_l'(x)-2xP_{l-1}'(x)-P_{l-1}(x)+P_{l-2}'(x)=0 \end{aligned}
$$

>
> $$\Rightarrow\ P_l(x)=P_{l+1}'(x)-2xP_l'(x)+P_{l-1}'(x) .$$
>

由两个递推关系有

$$
P_{l+1}'(x)=xP_l'(x)+(l+1)P_l(x),\qquad P_{l-1}'(x)=xP_l'(x)-lP_l(x) .
$$

**例 14** 9.2.2　 $\displaystyle\int_{-1}^1xP_k(x)P_l(x)\,dx$。利用 $(2l+1)xP_l(x)=(l+1)P_{l+1}(x)+lP_{l-1}(x)$

$$
\Rightarrow\ \text{原式}=\frac1{2l+1}\Big[(l+1)\int P_{l+1}P_k+l\int P_{l-1}P_k\Big] =\frac1{2l+1}\frac{2(l+1)}{2l+3}\delta_{l+1,k}+\frac{l}{2l+1}\frac{2}{2l-1}\delta_{l-1,k} .
$$

<strong>\# 补充：</strong>Lagrange 展开公式<strong>（Lagrange expansion formula）.</strong> $w(z)$、$\varphi(z)$ 在周道 $C$ 上以及 $C$ 内解析，$z=a$ 为 $C$ 内一点，对 $C$ 上任意点 $\zeta$ 都有参数 $t$ 满足 $|t\varphi(\zeta)|<|\zeta-a|$，则

1.  $z=a+t\varphi(z)$ 在 $C$ 内仅有一根且只有一根；

2.  $w(z)$ 可按 $t$ 展开为幂级数

$$
w(z)=w(a)+\sum_{n=1}^\infty\frac{t^n}{n!}\frac{d^{n-1}}{da^{n-1}}\big\{w'(a)[\varphi(a)]^n\big\} .
$$

Lagrange 展开可由

$$
\frac1{2\pi i}\oint_Cf(z)\frac{\psi'(z)}{\psi(z)}\,dz=\sum n_kf(a_k)-\sum p_jf(b_j)
$$

（$a_k$ 为零点，$b_j$ 为极点），令 $\psi(z)=z-a-t\varphi(z)$，$f(z)=1$，$f(z)=w(z)$；Cauchy 积分公式 & 高阶导数公式

$$
\Rightarrow\ \frac1{\zeta-a-t\varphi(\zeta)}=\sum_{n=0}^\infty\frac{[t\varphi(\zeta)]^n}{(\zeta-a)^{n+1}} .
$$

若 $\varphi(z)=\dfrac{z^2-1}{2}$，$z=x+t\varphi(z)$，得

$$
z=\frac{1-\sqrt{1-2xt+t^2}}{t} .
$$

令 $w(z)=z$，Lagrange 展开式：

$$
\frac{1-\sqrt{1-2xt+t^2}}{t}=x+\sum_{n=1}^\infty\frac{t^n}{n!}\frac{d^{n-1}}{dx^{n-1}}\Big(\frac{x^2-1}{2}\Big)^n .
$$

## 9.4　Legendre 多项式的应用

**均匀电场中的接地导体球.** 设电势分布为 $u(r,\theta)$。

![图 11](/posts/mathematical-physics-equations-note-2/fig_11.png)

$$
u=\underbrace{u_1}_{\text{均匀电场}}+\underbrace{u_2}_{\text{感生电荷电场}} .
$$

- 物理：感生电荷仅分布在 $r=a$ 球面上；

- 数学：$u_2$ 满足 Laplace，解由边条件确定。

$$
u_1=-E_0z=-E_0r\cos\theta .
$$

$u_2$ 满足 $\Delta u_2=0$，边条件

$$
u_2|_{\theta=0},\ u_2|_{\theta=\pi}\ \text{有界},\qquad u_2|_{r=a}=E_0a\cos\theta-u_0,\qquad u_2|_{r\to\infty}\to0 .
$$

分离变量 $u_2=R(r)\Theta(\theta)$，

$$
\Rightarrow\ \begin{cases}\dfrac1{\sin\theta}\dfrac{d}{d\theta}\Big[\sin\theta\dfrac{d\Theta}{d\theta}\Big]+\lambda\Theta=0,\qquad \Theta(0)\ \text{有界},\ \Theta(\pi)\ \text{有界}\\[10pt] \dfrac{d}{dr}\Big(r^2\dfrac{dR}{dr}\Big)-\lambda R=0\end{cases}
$$

$\Theta$ 本征值为 $\lambda_l=l(l+1)$，$l=0,1,2,3,\cdots$，$y_l(x)=P_l(x)$，$\Theta_l(\theta)=P_l(\cos\theta)$。

**3. 叠加出一般解.** 先解 ODE：

$$
\frac{d}{dr}\Big[r^2\frac{dR_l(r)}{dr}\Big]-l(l+1)R_l(r)=0\ \Rightarrow\ r^2R_l''(r)+2rR_l'(r)-l(l+1)R_l(r)=0 ,
$$

Euler 方程：$\lambda(\lambda-1)+2\lambda-l(l+1)=0$，$(\lambda-l)(\lambda+l+1)=0$。解为

$$
R_l(r)=A_lr^l+B_lr^{-l-1},\qquad\text{则}\quad u_2(r,\theta)=\sum_{l=0}^\infty\big(A_lr^l+B_lr^{-l-1}\big)P_l(\cos\theta) .
$$

用本征函数正交性定系数：$r\to\infty$，$u\to0$，

$$
u_2(r,\theta)=\sum_{l=0}^\infty B_lr^{-l-1}P_l(\cos\theta) .
$$

边条件

$$
u(r=a,\theta)=E_0a\cos\theta-u_0=E_0aP_1(\cos\theta)-u_0P_0(\cos\theta) \ \Rightarrow\ u_2(a,\theta)=\sum_{l=0}^\infty B_la^{-l-1}P_l(\cos\theta) ,
$$

得 $B_0=-u_0a$，$B_1=E_0a^3$，$B_l=0$（$l\geq2$），得

$$
u_2(r,\theta)=\underbrace{-u_0\frac ar}_{\text{点荷场}}+\underbrace{\frac{E_0a^3}{r^2}\cos\theta}_{\text{偶极场}} .
$$

**球坐标下 Laplace**

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)+\frac1{r^2\sin^2\theta}\frac{\partial^2u}{\partial\varphi^2}=0 .
$$

$u=S(\theta,\varphi)R(r)$ 分离变量：

$$
S\frac{d}{dr}\Big(r^2\frac{dR}{dr}\Big)+\Big[\frac1{\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial S}{\partial\theta}\Big)+\frac1{\sin^2\theta}\frac{\partial^2S}{\partial\varphi^2}\Big]R=0
$$

$$
\Rightarrow\ \begin{cases}\dfrac{d}{dr}\Big(r^2\dfrac{dR}{dr}\Big)+\lambda R(r)=0 & \text{（球域径向方程）}\\[10pt] \dfrac1{\sin\theta}\dfrac{\partial}{\partial\theta}\Big(\sin\theta\dfrac{\partial S}{\partial\theta}\Big)+\dfrac1{\sin^2\theta}\dfrac{\partial^2S}{\partial\varphi^2}-\lambda S=0\end{cases}
$$

**柱坐标下 Laplace**

$$
\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial u}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2u}{\partial\varphi^2}+\frac{\partial^2u}{\partial z^2}=0 .
$$

若与 $z$ 无关：$r\dfrac{\partial}{\partial r}\Big(r\dfrac{\partial u}{\partial r}\Big)+\dfrac{\partial^2u}{\partial\varphi^2}=0$。柱域径向本征值问题

$$
r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\lambda R(r)=0 .
$$

对球坐标的径向方程：变换 $R(r)=\dfrac{w(r)}{\sqrt r}$，则

$$
\frac{dR}{dr}=\frac{\frac{dw}{dr}\sqrt r-\frac12\frac1{\sqrt r}w}{r} ,
$$

代入得

$$
\begin{aligned} \frac{d}{dr}\Big(r^2\frac{dR}{dr}\Big)&=\frac32\sqrt r\,w'+r^{\frac32}w''-\frac14\frac1{\sqrt r}w-\frac12\sqrt r\,w' =\frac1{\sqrt r}\Big(r^2w''+rw'-\frac14w\Big), \end{aligned}
$$

$$
\frac{d}{dr}\Big(r^2\frac{dR}{dr}\Big)+\lambda R=0\ \Leftrightarrow\ r^2w''+\cdots \ \Leftrightarrow\ r(rw')'+\Big(\lambda-\frac14\Big)w=0 .
$$

故球、柱径向问题本质一致：

球；柱。

本征值 $\lambda$；$\Longleftrightarrow$；本征值 $\lambda-\frac14$。

本征函数 $R(r)$；本征函数 $\sqrt r\,R(r)$。

### 9.4.2　均匀带电圆环的电势

![图 12](/posts/mathematical-physics-equations-note-2/fig_12.png)

$u$ 与 $\varphi$ 无关，$u=u(r,\theta)$。Laplace Eq.

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)=0,\qquad (r,\theta)\neq(a,\pi/2),
$$

$$
u|_{\theta=0},\ u|_{\theta=\pi}\ \text{有界};\qquad u|_{r=0}\ \text{有界},\quad u|_{r\to\infty}\to0 .
$$

不是适定的定解问题：没有反映静电势的源。

电荷密度为 $C\delta(r-a)\delta(\theta-\pi/2)$，常数 $C$ 由总电荷量：

$$
\iiint C\delta(r-a)\delta(\theta-\pi/2)\,r^2\sin\theta\,dr\,d\theta\,d\varphi=Q ,
$$

得 $2\pi Ca^2=Q$，$C=\frac{Q}{2\pi a^2}$。方程变为

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)=-\frac1{\varepsilon_0}\frac{Q}{2\pi a^2}\delta(r-a)\delta\Big(\theta-\frac\pi2\Big),
$$

$$
u|_{\theta=0},\ u|_{\theta=\pi}\ \text{有界};\qquad u|_{r=0}\ \text{有界},\quad u|_{r\to\infty}\to0 .
$$

一般解为

$$
u(r,\theta)=\begin{cases}\displaystyle\sum_{l=0}^\infty A_lr^lP_l(\cos\theta), & r< a\\[10pt] \displaystyle\sum_{l=0}^\infty B_lr^{-l-1}P_l(\cos\theta), & r>a\end{cases}
$$

利用 $r\neq a$ 时方程为 Laplace Eq.、周期边条件、$r=0$ 有界、$r\to\infty$ 时 $u\to0$。

尚未用到 $r=a$ 的电荷分布：

- $r=a$ 处 $u$ 连续：$u(r,\theta)\big|_{r=a-}^{r=a+}=0$；

- $r=a$ 处径向导数不连续：

$$
r^2\frac{\partial u}{\partial r}\Big|_{r=a-}^{r=a+}=\int_{a-}^{a+}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)dr=-\frac{Q}{2\pi\varepsilon_0}\delta\Big(\theta-\frac\pi2\Big) .
$$

**利用连接条件定系数.**

$$
u(r,\theta)\Big|_{r=a-}^{r=a+}=0\ \Rightarrow\ \sum A_la^lP_l(\cos\theta)=\sum B_la^{-l-1}P_l(\cos\theta)\ \Rightarrow\ A_la^l=B_la^{-l-1} ;
$$

$$
r^2\frac{\partial u}{\partial r}\Big|_{r=a-}^{r=a+}=-\frac{Q}{2\pi\varepsilon_0}\delta\Big(\theta-\frac\pi2\Big) \ \Rightarrow\ \sum_{l=0}^\infty\big(lA_la^{l+1}+(l+1)B_la^{-l}\big)P_l(\cos\theta)=\frac{Q}{2\pi\varepsilon_0}\delta\Big(\theta-\frac\pi2\Big) .
$$

**$\delta(\theta-\frac\pi2)$ 按 $P_l(\cos\theta)$ 展开：**

$$
\delta\Big(\theta-\frac\pi2\Big)=\sum_{l=0}^\infty c_lP_l(\cos\theta),\qquad\text{用}\ \int_0^\pi P_l(\cos\theta)P_k(\cos\theta)\sin\theta\,d\theta=\frac{2\delta_{lk}}{2l+1},
$$

$$
c_l=\frac{2l+1}{2}\int_0^\pi\delta\Big(\theta-\frac\pi2\Big)P_l(\cos\theta)\sin\theta\,d\theta=\frac{2l+1}{2}P_l(0) .
$$

即

$$
\sum_{l=0}^\infty\big(lA_la^{l+1}+(l+1)B_la^{-l}\big)P_l(\cos\theta)=\sum_{l=0}^\infty\frac{Q}{2\pi\varepsilon_0}\frac{2l+1}{2}P_l(0)P_l(\cos\theta)
$$

$$
\Rightarrow\ \begin{cases}A_l\,l\,a^{l+1}+(l+1)B_la^{-l}=\dfrac{Q}{2\pi\varepsilon_0}\dfrac{2l+1}{2}P_l(0)\\[8pt] A_la^l=B_la^{-l-1}\end{cases} \ \Rightarrow\ A_l\,l\,a^{l+1}+(l+1)A_la^{l+1}=\frac{Q}{4\pi\varepsilon_0}(2l+1)P_l(0)
$$

$$
\Rightarrow\ A_l=\frac{Q}{4\pi\varepsilon_0}a^{-l-1}P_l(0),\qquad B_l=\frac{Q}{4\pi\varepsilon_0}a^lP_l(0) .
$$

得

$$
u(r,\theta)=\begin{cases}\displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty\Big(\frac ra\Big)^lP_l(0)P_l(\cos\theta), & r< a\\[12pt] \displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty\Big(\frac ar\Big)^{l+1}P_l(0)P_l(\cos\theta), & r>a\end{cases}
$$

进一步，可代入 $P_l(0)$ 数值：

$$
P_l(x)=\sum_{r=0}^{[l/2]}(-1)^r\frac{(2l-2r)!}{2^l\,r!\,(l-r)!\,(l-2r)!}x^{l-2r} ,
$$

$l$ 为奇数：$P_l(0)=0$；$l$ 为偶数：$P_l(0)=(-1)^{l/2}\dfrac{l!}{2^l(\frac l2)!(\frac l2)!}$。故

$$
P_{2l}(0)=(-1)^l\frac{(2l)!}{2^{2l}(l!)^2} ,
$$

得

$$
u(r,\theta)=\begin{cases}\displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty(-1)^l\frac{(2l)!}{2^{2l}(l!)^2}\Big(\frac ra\Big)^{2l}P_{2l}(\cos\theta), & r< a\\[12pt] \displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty(-1)^l\frac{(2l)!}{2^{2l}(l!)^2}\Big(\frac ar\Big)^{2l+1}P_{2l}(\cos\theta), & r>a\end{cases}
$$

以上解法不符合一般求解步骤。一般应把非齐次项用齐次问题本征函数展开：齐次方程即 Laplace Eq.，用 $\theta$ 的本征函数 $P_l(\cos\theta)$ 展开，即

$$
u(r,\theta)=\sum_{l=0}^\infty R_l(r)P_l(\cos\theta),\qquad -\frac1{\varepsilon_0}\frac{Q}{2\pi a^2}\delta(r-a)\delta\Big(\theta-\frac\pi2\Big)=\sum_{l=0}^\infty g_l(r)P_l(\cos\theta) .
$$

得

$$
g_l(r)=\frac{2l+1}{2}\int_0^\pi-\frac{Q}{2\pi\varepsilon_0a^2}\delta(r-a)\delta\Big(\theta-\frac\pi2\Big)P_l(\cos\theta)\sin\theta\,d\theta =-\frac{(2l+1)Q}{4\pi\varepsilon_0a^2}P_l(0)\delta(r-a) .
$$

再由定解条件 $R_l(r)|_{r=0}$ 有界，$R_l(r)|_{r\to\infty}\to0$，解代入方程，可以得到

$$
\begin{cases} \dfrac{d}{dr}\Big(r^2\dfrac{dR_l}{dr}\Big)-l(l+1)R_l=-\dfrac{(2l+1)Q}{4\pi\varepsilon_0}P_l(0)\delta(r-a)\\[10pt] R_l(r)|_{r=0}\ \text{有界},\quad R_l(r)|_{r\to\infty}\to0 \end{cases}
$$

则 $R_l(r)$ 可分为 $0< r< a$ 和 $r>a$ 两部分（类似 $\delta$ 势求解），$\Rightarrow$ 再用正交性定系数。

$\triangle$ 本题中有<strong>$\delta$ 函数</strong>，相应求解采用**特殊做法** $\to$ 分为不同区域的齐次方程 & 连接条件。

$\triangle$ 叠加系数还可用更方便方法求出：

$$
u(r,\theta)=\begin{cases}\displaystyle\sum_{l=0}^\infty A_lr^lP_l(\cos\theta), & r< a\\[10pt] \displaystyle\sum_{l=0}^\infty B_lr^{-l-1}P_l(\cos\theta), & r>a\end{cases}
$$

直接求出特定 $\theta$ 方向上的 $u$，如 $u|_{\theta=0}$（轴线方向）、$u|_{\theta=\pi}$：

$$
u\big|_{\theta=0\text{ 或 }\pi}=\frac{Q}{4\pi\varepsilon_0\sqrt{a^2+r^2}}=\sum(\cdots)P_l(\cos\theta_0) ,
$$

左边已知；$(\cdots)$ 为与 $r$ 有关的幂级数。$\dfrac{Q}{4\pi\varepsilon_0\sqrt{a^2+r^2}}$ 对 $r$ 展开即可。$P_l(1)=(-1)^lP_l(-1)=1$，则

$$
u(r,\theta)\big|_{\theta=0\text{ 或 }\pi}=\begin{cases}\displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty(-1)^l\frac{(2l)!}{2^{2l}(l!)^2}\Big(\frac ra\Big)^{2l}, & r< a\\[12pt] \displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty(-1)^l\frac{(2l)!}{2^{2l}(l!)^2}\Big(\frac ar\Big)^{2l+1}, & r>a\end{cases}
$$

其中 $(-1)^l\frac{(2l)!}{2^{2l}(l!)^2}$ 为 $\frac1{\sqrt{a^2+r^2}}$ 的展开系数。

### 9.4.3　连接条件

**Def**（**连接条件**（junction condition））介质 or 源分布突变 $\Rightarrow$ 补充突变点信息。

$\triangle$ 突变点以外其他点解形式不同：连接条件 + 定解条件 $\Rightarrow$ 定解。

源分布的突变 $\Rightarrow$ 定系数时将用到连接条件，e.g. 上例中 $r^2\frac{\partial u}{\partial r}\big|_{a-}^{a+}$。

**例 15**　 绳长为 $l_1$、$l_2$，不同材质均匀柔软弦。波动方程

$$
\frac{\partial^2u}{\partial t^2}-a_1^2\frac{\partial^2u}{\partial x^2}=0,\quad x\in(0,l_1);\qquad \frac{\partial^2u}{\partial t^2}-a_2^2\frac{\partial^2u}{\partial x^2}=0,\quad x\in(l_1,l_1+l_2).
$$

边条件 & 初条件形式不变：

$$
u|_{x=0}=u|_{x=l_1+l_2}=0,\qquad u|_{t=0}=\phi(x),\quad \frac{\partial u}{\partial t}\Big|_{t=0}=\psi(x) .
$$

补充连接条件：连接点两端振动和受力一致，

$$
u\Big|_{l_1^-}^{l_1^+}=0,\qquad \frac{\partial u}{\partial x}\Big|_{l_1^-}^{l_1^+}=0 .
$$

同时分离变量：

$$
\begin{cases}X_L''+\lambda_1X_L=0\\ T_L''+\lambda_1a_1^2T_L=0\end{cases}\ x\in(0,l_1);\qquad \begin{cases}X_R''+\lambda_2X_R=0\\ T_R''+\lambda_2a_2^2T_R=0\end{cases}\ x\in(l_1,l_1+l_2).
$$

边条件也分离变量：$X_L(0)=X_R(l_1+l_2)=0$。连接条件得

$$
T_L(t)X_L(l_1)=T_R(t)X_R(l_1),\qquad T_L(t)X_L'(l_1)=T_R(t)X_R'(l_1)
$$

$\Downarrow$ $T_L(t)$ 与 $T_R(t)$ 成比例，不妨令 $T_L=T_R$：

$$
\begin{cases}T_L(t)=T_R(t)\\ X_L(l_1)=X_R(l_1)\\ X_L'(l_1)=X_R'(l_1)\end{cases}
$$

$T_L(t)=T_R(t)=T(t)$ 代入

$$
\begin{cases}T_L''+\lambda_1a_1^2T_L=0\\ T_R''+\lambda_2a_2^2T_R=0\end{cases} \quad\text{则}\quad \lambda_1a_1^2=\lambda_2a_2^2=\omega^2,\qquad T''+\omega^2T=0 .
$$

$\Downarrow$ 此关系代入本征值问题（带连接条件的 ODE）：

$$
\begin{aligned} &X_L''+\Big(\frac{\omega}{a_1}\Big)^2X_L=0, && X_R''+\Big(\frac{\omega}{a_2}\Big)^2X_R=0,\\ &X_L(0)=0, && X_R(l_1+l_2)=0,\\ &X_L(l_1)=X_R(l_1), && X_L'(l_1)=X_R'(l_1), \end{aligned}
$$

$$
\Rightarrow\ X_L=A\sin\frac{\omega}{a_1}x,\qquad X_R=B\sin\frac{\omega}{a_2}(l_1+l_2-x)
$$

（利用了方程 & 边条件）。连接条件 $\Rightarrow$

$$
\begin{cases}A\sin\Big(\dfrac{\omega l_1}{a_1}\Big)=B\sin\dfrac{\omega l_2}{a_2}\\[10pt] \dfrac{A}{a_1}\cos\Big(\dfrac{\omega l_1}{a_1}\Big)=-\dfrac{B}{a_2}\cos\Big(\dfrac{\omega l_2}{a_2}\Big)\end{cases} \ \Rightarrow\ a_1\tan\Big(\frac{l_1}{a_1}\omega\Big)+a_2\tan\Big(\frac{l_2}{a_2}\omega\Big)=0 ,
$$

关于 $\omega$ 的超越方程，$\omega$ 取值分立。$\omega_n$ 为 $a_1\tan(\frac{l_1}{a_1}\omega)$ 与 $-a_2\tan(\frac{l_2}{a_2}\omega)$ 的交点，对应

$$
X_n(x)=\begin{cases}\sin\dfrac{\omega_n}{a_2}l_2\,\sin\dfrac{\omega_n}{a_1}x, & (0,l_1)\\[10pt] \sin\dfrac{\omega_n}{a_1}l_1\,\sin\dfrac{\omega_n}{a_2}(l_1+l_2-x), & (l_1,l_1+l_2)\end{cases}
$$

本征函数为**分段函数**。要分段函数正交 $\Rightarrow$ 引入相应权重因子（权函数，位于本征值旁边）：

$$
\int_0^{l_1+l_2}X_mX_n\mu(x)\,dx=\int_0^{l_1}X_mX_n\mu_1\,dx+\int_{l_1}^{l_1+l_2}X_mX_n\mu_2\,dx .
$$

令 $\mu_1=\dfrac1{a_1^2}$，$\mu_2=\dfrac1{a_2^2}$。

$$
X_L''+\Big(\frac{\omega}{a_1}\Big)^2X_L=0,\qquad X_R''+\Big(\frac{\omega}{a_2}\Big)^2X_R=0
$$

$\Downarrow$ 写成

$$
X''+\omega^2\mu(x)X=0 ,
$$

则 $\mu_1=\dfrac1{a_1^2}$，$\mu_2=\dfrac1{a_2^2}$，一致。

若把 $\omega^2$ 看成本征值，则一部分为 $\mu(x)X$：$X''+\omega^2\,\mu(x)X=0$，**某种解释**。

分区域解出 $X$ 的本征函数（边条件齐次，可分变量） $\Downarrow$ 组成新的本征函数时引入**权重因子**（权函数），因为各区域边界仅为连接条件，边条件不完整，本征函数依权函数正交。

有了 $X_n$ 与 $\mu(x)$，得完整的**正交信息** $\Rightarrow$ 可求系数(?)。

新解法，对本征函数展开：

$$
u(x,t)=\sum_{n=1}^\infty X_n(x)\big(C_n\sin\omega_nt+D_n\cos\omega_nt\big) ,
$$

现在的一般解同时满足方程、齐次边条件、齐次连接条件。

由于本征值问题含有超越方程，近似时可取几个主要频率。

## 9.5　连带 Legendre 函数

**对 $\phi$ 对称的 Laplace Eq.**

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)=0
$$

$\Downarrow$ 分离变量 $u=R\Theta$，得

$$
\frac{\partial_r(r^2\partial_rR)}{R}=-\frac{\frac1{\sin\theta}\partial_\theta(\sin\theta\,\partial_\theta\Theta)}{\Theta}=\lambda \ \Rightarrow\ \begin{cases}\dfrac{\partial}{\partial r}\Big(r^2\dfrac{\partial}{\partial r}R\Big)-\lambda R=0\\[10pt] \dfrac1{\sin\theta}\dfrac{\partial}{\partial\theta}\Big(\sin\theta\dfrac{\partial\Theta}{\partial\theta}\Big)+\lambda\Theta=0\end{cases}
$$

代换 $x=\cos\theta$，$y(x)=\Theta(\theta)$，得 Legendre 方程；本征值 $\lambda_l=l(l+1)$，$l=0,1,2,\cdots$；本征函数 $P_l(\cos\theta)$。

**对 $\phi$ 不对称的 Laplace Eq.**

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)+\frac1{r^2\sin^2\theta}\frac{\partial^2u}{\partial\phi^2}=0
$$

$\Downarrow$ 分离变量 $u=R(r)S(\theta,\phi)$，

$$
\Rightarrow\ \begin{cases}\text{一样的径向方程：}\ \partial_r(r^2\partial_rR)-\lambda R=0\\[4pt] \dfrac1{\sin\theta}\partial_\theta(\sin\theta\,\partial_\theta S)+\dfrac1{\sin^2\theta}\partial_{\phi\phi}S+\lambda S=0\end{cases}
$$

$\Downarrow$ 进一步分离 $S(\theta,\phi)=\Theta(\theta)\Phi(\phi)$：

$$
\sin\theta\,\partial_\theta(\sin\theta\,\partial_\theta\Theta)\Phi+\Theta\Phi''+\lambda\sin^2\theta\,\Theta\Phi=0 ,
$$

$\Downarrow$ 除以 $S$：

$$
\frac{\sin\theta\,\partial_\theta(\sin\theta\,\partial_\theta\Theta)}{\Theta}+\lambda\sin^2\theta=-\frac{\Phi''}{\Phi}=\mu .
$$

不对 $\phi$ 对称的 Laplace 方程，分离后

$$
\begin{cases}\dfrac1{\sin\theta}\dfrac{d}{d\theta}\Big(\sin\theta\dfrac{d\Theta}{d\theta}\Big)+\Big(\lambda-\dfrac{\mu}{\sin^2\theta}\Big)\Theta=0\\[10pt] \Phi''=-\mu\Phi\end{cases}
$$

$\Phi$ easy $\Rightarrow$ 周期边条件 $\Phi(0)=\Phi(2\pi)$，$\Phi'(0)=\Phi'(2\pi)$ $\Rightarrow$

$$
\mu=m^2,\qquad \Phi_m(\phi)=\begin{cases}\cos m\phi\\ \sin m\phi\end{cases},\quad m=0,1,2,\cdots\qquad\big(\text{或 }\Phi_m=e^{im\phi},\ m=0,\pm1,\pm2,\pm3,\cdots\big).
$$

回代入 $\Theta$ 的方程得 $\theta$ 的本征值问题：

$$
\frac1{\sin\theta}\frac{d}{d\theta}\Big(\sin\theta\frac{d\Theta}{d\theta}\Big)+\Big(\lambda-\frac{m^2}{\sin^2\theta}\Big)\Theta=0,\qquad \Theta|_{\theta=0}\ \text{有界},\ \Theta|_{\theta=\pi}\ \text{有界}.
$$

同样用代换 $x=\cos\theta$，$y(x)=\Theta(\theta)$，$\lambda=\nu(\nu+1)$，变为

$$
\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+\Big[\nu(\nu+1)-\frac{m^2}{1-x^2}\Big]y=0,\qquad y(\pm1)\ \text{有界}.
$$

比 Legendre 多一项：**连带 Legendre 方程**（associated Legendre equation）。

- Solution 1：常微分幂级数解法；

- Solution 2：寻找与 Legendre 方程的关系。

Associated Legendre Eq. 奇点处的性质与 Legendre Eq. 一致：$x=\pm1,\infty$ 均为正则奇点。

$$
(1-z^2)w''-2zw'+\Big(\nu(\nu+1)-\frac{m^2}{1-z^2}\Big)w=0 .
$$

在 $z=\pm1$ 附近的解为

$$
w=(z-1)^\rho\sum_{n=0}^\infty c_n(z-1)^n\equiv\xi^\rho\sum_{n=0}^\infty c_n\xi^n=\sum_{n=0}^\infty c_n\xi^{n+\rho} ,
$$

方程变为

$$
\begin{aligned} &(1-z^2)w''-2zw'+\big[\nu(\nu+1)(1-z^2)-m^2\big]w=0\\ &\big[1-(\xi+1)^2\big]w''-2(\xi+1)\big[1-(\xi+1)^2\big]w'+\big[\nu(\nu+1)\big[1-(\xi+1)^2\big]-m^2\big]w=0\\ &\qquad(-\xi^2-2\xi)\qquad(-2\xi-2)(-\xi^2-2\xi)\qquad\nu(\nu+1)(-\xi^2-2\xi)-m^2\\ &(\xi^2+2\xi)w''+(-2\xi^3-6\xi^2-4\xi)w'+\big[\nu(\nu+1)\xi^2+2\nu(\nu+1)\xi+m^2\big]w=0 \end{aligned}
$$

$\xi^{n+\rho-1}$；$2(n+\rho)(n+\rho-1)$。

$\xi^{n+\rho}$；$(n+\rho)(n+\rho-1)-4(n+\rho)+m^2$。

$\xi^{n+\rho+1}$；$-6(n+\rho)+2\nu(\nu+1)$。

$\xi^{n+\rho+2}$；$-2(n+\rho)+\nu(\nu+1)$。

连带 Legendre 的**指标方程**（indicial equation）

$$
\rho(\rho-1)+\rho-\frac{m^2}{4}=0,\qquad\text{得}\quad \rho=\pm m/2 .
$$

> 令 $w(z)=(1-z^2)^{m/2}v(z)$，提出 $(1-z^2)^{m/2}$ 因子。

$v(z)$ 满足**超球微分方程**（hyperspherical differential equation）：

$$
(1-z^2)v''-2(m+1)zv'+\big[\lambda-m(m+1)\big]v=0 .
$$

数学归纳法证明（$v$ 为 $m=0$ 的解）：

$$
(1-z^2)\big(v^{(k)}\big)''-2(k+1)z\big(v^{(k)}\big)'+\big[\lambda-k(k+1)\big]v^{(k)}=0 ,
$$

则 $m$ 次 Associated Legendre 的 $v(x)$ 解为 **0 次 $v(x)$ 的 $m$ 阶导**。$m=0$ 即 Legendre 方程，解为 $P_\nu(z)$、$Q_\nu(z)$。

Associated Legendre 解为

$$
w(z)=c_1w_1(z)+c_2w_2(z),\qquad w_1(z)=(1-z^2)^{m/2}P_\nu^{(m)}(z),\qquad w_2(z)=(1-z^2)^{m/2}Q_\nu^{(m)}(z) .
$$

分析 $w_1$、$w_2$ 在 $z=\pm1$ 附近的行为（一般 $P_\nu$ 为无穷级数）：

$P_\nu(z)$ 在 $z=-1$ 对数发散；$Q_\nu(z)$ 在 $z=\pm1$ 均对数发散。

$P_\nu^{(m)}(z)$ 在 $z=-1$ 为 $m$ 阶极点；$Q_\nu^{(m)}(z)$ 在 $z=\pm1$ 为 $m$ 阶极点。

$w_1(z)$ 在 $z=-1$ 发散；$w_2(z)$ 在 $z=\pm1$ 发散。

$$
y(1)\ \text{有界}\ \Rightarrow\ c_2=0,\qquad y(-1)\ \text{有界}\ \Rightarrow\ \nu-m=\text{自然数}.
$$

本征值 $\lambda_l=l(l+1)$，$l=m,m+1,m+2,\cdots$；本征函数 $y_l(z)=c_1(1-z^2)^{m/2}P_l^{(m)}(z)$。取 $c_1=(-1)^m$，则记为

> **【$m$ 阶 $l$ 次连带 Legendre 函数】**
> 
> $$y_l(z)=P_l^m(z)=(-1)^m(1-z^2)^{m/2}P_l^{(m)}(z) ,$$
>
> 其性质可用 Legendre 函数推得。
>

**(1) 连带 Legendre 函数的正交性.** 同阶不同次连带 Legendre 函数正交（同个方程）：

$$
\int_{-1}^1P_l^m(x)P_k^m(x)\,dx=0,\qquad k\neq l .
$$

正交性用可证。

**积分证明：** 已知

$$
\int_{-1}^1x^kP_l(x)\,dx=\begin{cases}2^{l+1}\dfrac{(l+2n)!\,(l+n)!}{n!\,(2l+2n+1)!}, & k=l+2n,\ n=0,1,2,\cdots\\[8pt] 0\end{cases}
$$

$k\neq l$，不妨令 $k< l$，

$$
\begin{aligned} \int_{-1}^1P_l^m(x)P_k^m(x)\,dx&=\int_{-1}^1(1-x^2)^m\frac{d^mP_l(x)}{dx^m}\frac{d^mP_k(x)}{dx^m}\,dx\\ &=(1-x^2)^m\frac{d^mP_k(x)}{dx^m}\frac{d^{m-1}P_l(x)}{dx^{m-1}}\Big|_{-1}^1\\ &\quad-\int_{-1}^1\frac{d}{dx}\Big[(1-x^2)^m\frac{d^mP_k(x)}{dx^m}\Big]\frac{d^{m-1}P_l(x)}{dx^{m-1}}\,dx . \end{aligned}
$$

每分部积分一次 $\Rightarrow$ 出现一个负号；对 $P_l(x)$ 的微商减少一次；对剩余因子微商增加一次。分部 $m$ 次后

$$
\begin{aligned} \int_{-1}^1P_l^m(x)P_k^m(x)\,dx&=\int_{-1}^1(1-x^2)^m\frac{d^mP_k(x)}{dx^m}\frac{d^mP_l(x)}{dx^m}\,dx\\ &=(-1)^m\int_{-1}^1\frac{d^m}{dx^m}\Big[(1-x^2)^m\frac{d^mP_k(x)}{dx^m}\Big]P_l(x)\,dx , \end{aligned}
$$

$(1-x^2)^m$ 为 $2m$ 次，$\frac{d^mP_k}{dx^m}$ 为 $k-m$ 次，$\dfrac{d^m}{dx^m}[\ \cdots\ ]$ 为 **$k$ 次多项式**，则

$$
\int_{-1}^1P_k^mP_l^m\,dx=0 .
$$

进一步来算模方。已知

$$
\int_{-1}^1x^lP_l(x)=2^{l+1}\frac{l!\,l!}{(2l+1)!},\qquad P_l(x)=\frac1{2^l\,l!}\frac{d^l}{dx^l}(x^2-1)^l ,
$$

$$
\begin{aligned} \int_{-1}^1P_l^m(x)P_l^m(x)\,dx&=\int_{-1}^1\frac{d^m}{dx^m}\Big[(x^2-1)^m\frac{d^mP_l(x)}{dx^m}\Big]P_l(x)\,dx\\ &=\frac1{2^l\,l!}\int_{-1}^1\frac{d^m}{dx^m}\Big[(x^2-1)^m\frac{d^{m+l}(x^2-1)^l}{dx^{m+l}}\Big]P_l(x)\,dx , \end{aligned}
$$

方括号内 $(x^2-1)^m$ 为 $2m$ 次，$\frac{d^{m+l}(x^2-1)^l}{dx^{m+l}}$ 为 $l-m$ 次，求 $m$ 阶导后为 $l$ 次。而对于 $x^k$（$k< l$）有 $\int_{-1}^1x^kP_l(x)\,dx=0$，则

$$
\int_{-1}^1P_l^m(x)P_l^m(x)\,dx=\frac1{2^l\,l!}\times(\text{系数})\times\int_{-1}^1x^lP_l(x)\,dx ,
$$

系数 $=\dfrac{d^m}{dx^m}\Big[(x^2-1)^m\dfrac{d^{m+l}(x^2-1)^l}{dx^{m+l}}\Big]$ 的 $x^l$ 项系数：

$$
\begin{aligned} &\frac{d^m}{dx^m}\Big[\big(x^{2m}+c_1x^{2m-1}+\cdots\big)\Big(\frac{d^{m+l}x^{2l}}{dx^{m+l}}+d_1\frac{d^{m+l}x^{2l-2}}{dx^{m+l}}\Big)\Big] \\ &=\frac{d^m}{dx^m}\Big[\big(x^{2m}\cdot(2l)(2l-1)\cdots(l-m+1)x^{l-m}+\cdots\big)\Big]\\ &=\frac{d^m}{dx^m}\Big[\frac{(2l)!}{(l-m)!}x^{l+m}\Big] =\frac{(2l)!}{(l-m)!}(l+m)\cdots(l+1)x^l=\frac{(2l)!\,(l+m)!}{(l-m)!\,l!}x^l . \end{aligned}
$$

得

$$
\int_{-1}^1P_l^m(x)P_l^m(x)\,dx=\frac1{2^l\,l!}\times\Big(\frac{(2l)!\,(l+m)!}{(l-m)!\,l!}\Big)\times2^{l+1}\frac{l!\,l!}{(2l+1)!}=\frac{(l+m)!}{(l-m)!}\frac{2}{2l+1}\delta_{kl} .
$$

> **【Summary：连带 Legendre 函数的正交归一】**
> 
> $$\int_{-1}^1P_k^m(x)P_l^m(x)\,dx=\frac{(l+m)!}{(l-m)!}\frac{2}{2l+1}\delta_{kl},$$
>
> 或
> 
> $$\int_0^\pi P_k^m(\cos\theta)P_l^m(\cos\theta)\sin\theta\,d\theta=\frac{(l+m)!}{(l-m)!}\frac{2}{2l+1}\delta_{kl} .$$
>

权函数为 $\sin\theta$：来自方程

$$
\frac{d}{d\theta}\Big[\sin\theta\frac{d\Theta}{d\theta}\Big]+\Big(\lambda-\frac{m^2}{\sin^2\theta}\Big)\sin\theta\,\Theta=0 .
$$

Associated Legendre Eq. 中的 $m$ 换为 $-m$ 不变，可想像还有另一解

$$
P_l^{-m}(x)=(-1)^m\frac{(1-x^2)^{-m/2}}{2^l\,l!}\frac{d^{l-m}}{dx^{l-m}}(x^2-1)^l .
$$

此解并不独立，有

>
> $$P_l^{-m}(x)=(-1)^m\frac{(l-m)!}{(l+m)!}P_l^m(x)$$
>

此正交归一关系为 $\displaystyle\int_{-1}^1P_l^m(x)P_{l'}^{-m}(x)\,dx=(-1)^m\frac{2}{2l+1}\delta_{ll'}$。

令 $\nu=l$ 不变，看成关于 $m$ 的本征值问题，**应也有正交性**：

$$
\int_{-1}^1P_l^mP_l^{m'}\frac{dx}{1-x^2}=\frac1m\frac{(l+m)!}{(l-m)!}\delta_{mm'},\quad m,m'>0;\qquad \int_{-1}^1P_l^mP_l^{-m'}\frac{dx}{1-x^2}=\frac{(-1)^m}{m}\delta_{mm'} ,
$$

其中 $\frac1{1-x^2}$ 为权函数。

$|m|$ 不同 $\to$ 本征值 $m^2$ 不同，正交；$m$ 与 $-m$ $\to$ 不一定正交（但可构造，$P_l^m$、$P_l^{-m}$ 线性组合）。

### 9.5.2　球谐函数

回到球坐标系 Laplace：

$$
\begin{cases}\dfrac{d}{dr}\Big(r^2\dfrac{dR}{dr}\Big)-\lambda R=0\\[10pt] \dfrac1{\sin\theta}\dfrac{\partial}{\partial\theta}\Big(\sin\theta\dfrac{\partial S}{\partial\theta}\Big)+\dfrac1{\sin^2\theta}\dfrac{\partial^2S}{\partial\phi^2}+\lambda S=0\end{cases}
$$

此为 $S(\theta,\phi)$ 二元函数本征值问题。由上节分离变量得本征函数

$$
S_{lm}(\theta,\phi)=\begin{cases}P_l^m(\cos\theta)\cos m\phi, & m=0,1,2,\cdots\\ P_l^m(\cos\theta)\sin m\phi, & m=1,2,\cdots\end{cases}\qquad\text{共 }2l+1\text{ 个},
$$

也可写成 $P_l^m(\cos\theta)e^{im\phi}$，$m=0,\pm1,\cdots,\pm l$。本征值 $\lambda_l=l(l+1)$，每个本征值 $\lambda_l$ 有 $(2l+1)$ 个本征函数。

不同本征值的本征函数正交，对应 $2l+1$ 个简并的本征函数也正交：

$$
\begin{aligned} &\int_0^\pi P_l^m(\cos\theta)P_l^m(\cos\theta)\sin\theta\,d\theta\int_0^{2\pi}\cos m\phi\cos m\phi\,d\phi=\frac{(l+m)!}{(l-m)!}\frac{2\pi}{2l+1}(1+\delta_{m0}),\\ &\int_0^\pi P_l^m(\cos\theta)P_l^m(\cos\theta)\sin\theta\,d\theta\int_0^{2\pi}\sin m\phi\sin m\phi\,d\phi=\frac{(l+m)!}{(l-m)!}\frac{2\pi}{2l+1}. \end{aligned}
$$

**另一种球谐函数的表述**

$$
\lambda_l=l(l+1),\quad l=0,1,2,3,\cdots;\qquad S_{lm}(\theta,\phi)=P_l^{|m|}(\cos\theta)e^{im\phi},\quad m=0,\pm1,\pm2,\cdots,\pm l .
$$

有更简单的正交归一关系

$$
\int_0^{2\pi}\!\!\int_0^\pi S_{lm}^*S_{l'm'}\sin\theta\,d\theta\,d\phi=\frac{(l+|m|)!}{(l-|m|)!}\frac{4\pi}{2l+1}\delta_{ll'}\delta_{mm'} .
$$

由此定义**球谐函数**（spherical harmonics）：

>
> $$Y_{l0}(\theta)=\sqrt{\frac{2l+1}{4\pi}}P_l(\cos\theta),$$
> 
> $$Y_l^m(\theta,\phi)=\sqrt{\frac{2l+1}{4\pi}\frac{(l-|m|)!}{(l+|m|)!}}P_l^{|m|}(\cos\theta)e^{im\phi}=\sqrt{\frac{2l+1}{4\pi}\frac{(l-m)!}{(l+m)!}}P_l^m(\cos\theta)e^{im\phi} .$$
>

改变极轴方向，获得加法公式（**球谐函数的加法公式**）：

$$
\begin{aligned} P_l(\cos\gamma)=\sqrt{\frac{4\pi}{2l+1}}Y_{l0}(\gamma)&=\frac{4\pi}{2l+1}\sum_{m=-l}^lY_{lm}^*(\theta,\phi)Y_{lm}(\theta',\phi')\\ &=\frac{4\pi}{2l+1}\sum_{m=-l}^l(-1)^mY_{l,-m}(\theta,\phi)Y_{lm}(\theta',\phi') . \end{aligned}
$$

球坐标下两点方位角 $(\theta,\phi)$ & $(\theta',\phi')$，夹角为 $\gamma$：

>
> $$\cos\gamma=\cos\theta\cos\theta'+\sin\theta\sin\theta'\cos(\phi-\phi')$$
>

![图 13](/posts/mathematical-physics-equations-note-2/fig_13.png)

调整极轴方向，方位角为 $(\gamma,\delta)$。**本征值问题形式不变**（原为 $\Delta u=0$，径向 $R$ 方程也不变）：

$$
\frac1{\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial S}{\partial\theta}\Big)+\frac1{\sin^2\theta}\frac{\partial^2S}{\partial\phi^2}+\lambda S=0 ,
$$

仍为 $S|_{\gamma=0}$、$S|_{\gamma=\pi}$ 有界，$S|_{\delta=0}=S|_{\delta=2\pi}$，$S_\delta|_{\delta=0}=S_\delta|_{\delta=2\pi}$。可取解为 $Y_{lm}(\gamma,\delta)$，其中一个解为 $Y_{l0}(\gamma)$。

本征函数完备性，可用原来的本征函数（$(\theta,\phi)$）展开，同一个解在另一坐标下表述：

$$
Y_{l0}\big(\gamma(\theta,\phi)\big)=\sum_{m=-l}^lA_mY_{lm}(\theta,\phi) ,
$$

$Y_{l0}$ 代入 $(\gamma,\delta)$，再用 $(\theta,\phi)$ 代入；$m=0$ 与 $\delta$ 无关。

$$
A_m=(-1)^m\int_0^\pi\!\!\int_0^{2\pi}Y_{l,-m}(\theta,\phi)\,Y_{l0}\big(\gamma(\theta,\phi)\big)\sin\theta\,d\theta\,d\phi .
$$

$Y_{l,-m}(\theta,\phi)$ 也是本征问题的解，可按 $Y_{lm}(\gamma,\delta)$ 展开（即 $Y_{l,-m}(\theta(\gamma,\delta),\phi(\gamma,\delta))$）：

$$
Y_{l,-m}\big(\theta(\gamma,\delta),\phi(\gamma,\delta)\big)=\sum_{m'=-l}^lB_{m'}Y_{lm'}(\gamma,\delta) .
$$

转动极轴不改变立体角，有

$$
A_m=(-1)^m\sum_{m'=-l}^lB_{m'}\int_0^\pi\!\!\int_0^{2\pi}Y_{lm'}(\gamma,\delta)Y_{l0}(\gamma)\sin\gamma\,d\gamma\,d\delta=(-1)^mB_0 \quad(\text{正交性}).
$$

考虑 $\gamma=0$，$\theta=\theta'$，$\phi=\phi'$：

$$
Y_{l,-m}(\theta',\phi')=\sum_{m'=-l}^lB_{m'}Y_{lm'}(0,\delta) ,
$$

得 $Y_{lm'}(0,\delta)=0$（$m'\neq0$），$Y_{l0}(0)=\sqrt{\frac{2l+1}{4\pi}}$。

则

$$
B_0=\sqrt{\frac{4\pi}{2l+1}}Y_{l,-m}(\theta',\phi')\ \Rightarrow\ A_m=(-1)^mB_0=(-1)^m\sqrt{\frac{4\pi}{2l+1}}Y_{l,-m}(\theta',\phi')
$$

$$
\Rightarrow\ Y_{l0}(\gamma)=\sum_{m=-l}^l(-1)^m\sqrt{\frac{4\pi}{2l+1}}Y_{l,-m}(\theta',\phi')Y_{lm}(\theta,\phi) .
$$

## Chap. 10　柱函数

## 10.1　Bessel 函数 & Neumann 函数

Helmholtz 在柱坐标下分离变量：

$$
\Delta_{\text{柱}}u+k^2u=0 ,
$$

$$
\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial u}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2u}{\partial\theta^2}+\frac{\partial^2u}{\partial z^2}+k^2u=0 .
$$

分离 $u=S(r,\theta)Z(z)$：

$$
\begin{aligned} &\Rightarrow\ Z\Big(\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial S}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2S}{\partial\theta^2}+k^2S\Big)+Z''S=0\\ &\Rightarrow\ \frac{Z''}{Z}=-\frac{\frac1r\frac{\partial}{\partial r}\big(r\frac{\partial S}{\partial r}\big)+\frac1{r^2}\frac{\partial^2S}{\partial\theta^2}+k^2S}{S}=-\lambda \end{aligned}
$$

$$
\begin{cases}Z''+\lambda Z=0,\qquad S=R\Theta\\[4pt] \dfrac1r\dfrac{d}{dr}\Big[r\dfrac{dR(r)}{dr}\Big]\Theta+\dfrac{R}{r^2}\dfrac{d^2\Theta}{d\theta^2}+(k^2-\lambda)R\Theta=0\end{cases}
$$

$$
\begin{aligned} &\Rightarrow\ r\frac{d}{dr}\Big[r\frac{dR}{dr}\Big]\Theta+R\frac{d^2\Theta}{d\theta^2}+r^2(k^2-\lambda)R\Theta=0\\ &\Rightarrow\ \frac{r\frac{d}{dr}\big(r\frac{dR}{dr}\big)+r^2(k^2-\lambda)R}{R}=-\frac{\Theta''}{\Theta}=\mu\\ &\Rightarrow\ \frac1r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\Big(k^2-\lambda-\frac{\mu}{r^2}\Big)R=0 . \end{aligned}
$$

令 $k^2-\lambda\neq0$，作变换 $x=\sqrt{k^2-\lambda}\,r$，$y(x)=R(r)$，$\mu=\nu^2$（周期边条件），则有 $\nu$ 阶 Bessel 方程

$$
\frac1x\frac{d}{dx}\Big(x\frac{dy}{dx}\Big)+\Big(1-\frac{\nu^2}{x^2}\Big)y(x)=0\qquad\text{或}\qquad x^2\frac{d^2y}{dx^2}+x\frac{dy}{dx}+(x^2-\nu^2)y=0 .
$$

> $\bigstar$ 若是柱系下的 Laplace Eq.，则仅将 $k^2-\lambda$ 变为 $-\lambda$，本质一样，变为
> 
> $$x^2\frac{d^2y}{dx^2}+x\frac{dy}{dx}-(x^2+\nu^2)y=0 .$$
>

**Def**（**Bessel 方程**（Bessel equation））$x^2y''+xy'+(x^2-\nu^2)y=0$，或

$$
\frac1z\frac{d}{dz}\Big(z\frac{dw}{dz}\Big)+\Big(1-\frac{\nu^2}{z^2}\Big)w(z)=0 .
$$

两个奇点：$z=0$ 正则，$z=\infty$ 非正则。$z=0$ 处指标 $\rho=\pm\nu$： 令 $w=\sum c_nz^{n+\rho}$，$zw'=\sum(n+\rho)c_nz^{n+\rho}$，$\frac1z(zw')'=\sum(n+\rho)^2c_nz^{n+\rho-2}$，

$$
\sum\big[(n+\rho)^2-\nu^2\big]c_nz^{n+\rho-2}+\sum c_nz^{n+\rho}=0 ,
$$

$n=0$ 时有 $\rho^2-\nu^2=0\Rightarrow\rho=\pm\nu$。

$\nu\neq$ 整数，Bessel 方程两个无关解为

$$
J_{\pm\nu}(z)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k\pm\nu+1)}\Big(\frac z2\Big)^{2k\pm\nu},\qquad J_{\pm n}=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,(k\pm n)!}\Big(\frac z2\Big)^{2k\pm n} .
$$

也可取第一解为 $J_\nu(z)$，第二解为 $J_\nu(z)$ 和 $J_{-\nu}(z)$ 的线性组合

$$
N_\nu(z)=\frac{\cos\nu\pi\,J_\nu(z)-J_{-\nu}(z)}{\sin\nu\pi} .
$$

$\nu$ 为整数 $n$ 时，$J_n$ 与 $J_{-n}$ 线性相关：$J_n=(-1)^nJ_{-n}$。此时 $N_\nu(z)$ 派上用场。取 $N_n(z)=\lim\limits_{\nu\to n}N_\nu(z)$，由 L’Hôpital：

$$
\begin{aligned} N_n(z)={}&\frac2\pi J_n(z)\ln\frac z2-\frac1\pi\sum_{k=0}^{n-1}\frac{(n-k-1)!}{k!}\Big(\frac z2\Big)^{2k-n}\\ &-\frac1\pi\sum_{k=0}^\infty\frac{(-1)^k}{k!\,(k+n)!}\big[\psi(n+k+1)+\psi(k+1)\big]\Big(\frac z2\Big)^{2k+n} , \end{aligned}
$$

$n=0$ 时去掉第二项。

$J_\nu(z)$：**Bessel 函数**（Bessel function）；$N_\nu(z)$：**Neumann 函数**（Neumann function）。作为多值函数，仅适用于 $|\arg z|<\pi$ 的范围。

Bessel 函数的基本表达式，由此可推出 Bessel 函数的递推关系等性质；还可用于算某些积分。

**例 16**　 $\displaystyle\int_0^\infty e^{-ax}J_0(bx)\,dx$，$\mathrm{Re}\,a>0$。

$$
\text{原式}=\int_0^\infty e^{-ax}\sum_{k=0}^\infty\frac{(-1)^k}{(k!)^2}\Big(\frac{bx}2\Big)^{2k}dx
$$

$$
\overset{\text{逐项积分}}{=\!=}\ \sum_{k=0}^\infty\frac{(-1)^k}{(k!)^2}\Big(\frac b2\Big)^{2k}\int_0^\infty x^{2k}e^{-ax}dx ,
$$

$$
\int_0^\infty x^{2k}e^{-ax}dx=\frac1{a^{2k+1}}\int_0^\infty x^{2k}e^{-x}dx,
$$

$$
\int_0^\infty x^{2k}e^{-x}dx=-x^{2k}e^{-x}\Big|_0^\infty+2k\int_0^\infty x^{2k-1}e^{-x}dx=\cdots=(2k)! .
$$

得

$$
\begin{aligned} \text{原式}&=\sum_{k=0}^\infty\frac{(-1)^k(2k)!}{(k!)^2}\Big(\frac b2\Big)^{2k}\frac1{a^{2k+1}} =\frac1a\sum_{k=0}^\infty\frac1{k!}\Big(-\frac12\Big)\Big(-\frac32\Big)\cdots\Big(-\frac{2k-1}2\Big)\Big(\frac ba\Big)^{2k}\\ &=\frac1a\Big(1+\Big(\frac ba\Big)^2\Big)^{-1/2}=\frac1{\sqrt{a^2+b^2}} . \end{aligned}
$$

可解析延拓，可去掉限制条件。

### 10.1.2　递推关系（用 Bessel 的级数表示）

>
> $$\frac{d}{dz}\big(z^\nu J_\nu(z)\big)=z^\nu J_{\nu-1}(z),\qquad \frac{d}{dz}\big(z^{-\nu}J_\nu(z)\big)=-z^{-\nu}J_{\nu+1}(z)$$
>

顺带一提：$\bigstar$ **指标方程**（indicial equation）

$$
\rho(\rho-1)+p_0\rho+q_0=0,\qquad \mathrm{Re}\,\rho_1\geq\mathrm{Re}\,\rho_2 .
$$

**递推关系证明**

$$
J_\nu(z)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu} ,
$$

则

$$
\begin{aligned} \frac{d}{dz}\big(z^\nu J_\nu(z)\big)&=\frac{d}{dz}\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\frac{z^{2k+2\nu}}{2^{2k+\nu}}\\ &=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k+\nu)}\frac{z^{2k+2\nu-1}}{2^{2k+\nu-1}}=z^\nu J_{\nu-1}(z) . \end{aligned}
$$

同理可证 $\dfrac{d}{dz}\big(z^{-\nu}J_\nu(z)\big)=-z^{-\nu}J_{\nu+1}(z)$。将此二递推关系写成

$$
\begin{aligned} &\frac{d}{dz}\big(z^\nu J_\nu(z)\big)=\nu z^{\nu-1}J_\nu(z)+z^\nu J_\nu'(z)=z^\nu J_{\nu-1}(z),\\ &\frac{d}{dz}\big(z^{-\nu}J_\nu(z)\big)=-\nu z^{-\nu-1}J_\nu(z)+z^{-\nu}J_\nu'(z)=-z^{-\nu}J_{\nu+1}(z). \end{aligned}
$$

消去 $J_\nu(z)$ 或 $J_\nu'(z)$，又得两个新的递推关系：

>
> $$J_{\nu-1}(z)-J_{\nu+1}(z)=2J_\nu'(z),\qquad J_{\nu-1}(z)+J_{\nu+1}(z)=\frac{2\nu}{z}J_\nu(z)$$
>

任意整数阶 Bessel 函数，必可以用 $J_0$、$J_1$ 递推表示。

令 $\nu=0$：$\dfrac{d}{dz}\big(z^{-\nu}J_\nu(z)\big)=J_0'(z)=-J_1(z)$，即 $J_0'(z)=-J_1(z)$。

**对于 Neumann 函数**

$$
N_\nu(z)=\frac{\cos\nu\pi\,J_\nu(z)-J_{-\nu}(z)}{\sin\nu\pi} ,
$$

$$
\begin{aligned} \frac{d}{dz}\big[z^\nu N_\nu(z)\big]&=\frac{\cos\nu\pi}{\sin\nu\pi}\frac{d}{dz}\big[z^\nu J_\nu(z)\big]-\frac1{\sin\nu\pi}\frac{d}{dz}\big[z^\nu J_{-\nu}(z)\big]\\ &=\frac{\cos\nu\pi}{\sin\nu\pi}z^\nu J_{\nu-1}(z)+\frac1{\sin\nu\pi}z^\nu J_{-(\nu-1)}(z) =z^\nu\frac{\cos\nu\pi\,J_{\nu-1}(z)+J_{-(\nu-1)}(z)}{\sin\nu\pi}\\ &=z^\nu\frac{\cos(\nu-1)\pi\,J_{\nu-1}(z)-J_{-(\nu-1)}(z)}{\sin(\nu-1)\pi}=z^\nu N_{\nu-1}(z) . \end{aligned}
$$

同理 $\dfrac{d}{dz}\big[z^{-\nu}N_\nu(z)\big]=-z^{-\nu}N_{\nu+1}(z)$。

>
> $$\frac{d}{dz}\big[z^\nu N_\nu(z)\big]=z^\nu N_{\nu-1}(z),\qquad \frac{d}{dz}\big[z^{-\nu}N_\nu(z)\big]=-z^{-\nu}N_{\nu+1}(z)$$
>

**例 17** 10.1.2

$$
\begin{aligned} \int_0^1(1-x^2)J_0(\mu x)\,x\,dx&=\frac1\mu\int_0^1(1-x^2)\frac{d}{dx}\big[xJ_1(\mu x)\big]dx\\ &=\frac1\mu(1-x^2)xJ_1(\mu x)\Big|_0^1+\frac2\mu\int_0^1x^2J_1(\mu x)\,dx\\ &=\frac2{\mu^2}x^2J_2(\mu x)\Big|_0^1=\frac2{\mu^2}J_2(\mu) . \end{aligned}
$$

递推关系 $J_{\nu-1}(z)+J_{\nu+1}(z)=\frac{2\nu}{z}J_\nu(z)$ $\Rightarrow J_0(z)+J_2(z)=\frac2zJ_1(z)$ $\Rightarrow J_2(\mu)=\frac2\mu J_1(\mu)-J_0(\mu)$，

$$
\Rightarrow\ \text{原式}=\frac4{\mu^3}J_1(\mu)-\frac2{\mu^2}J_0(\mu) .
$$

### 10.1.3　渐近展开

两种类型的渐近展开：$z\to0$；$z\to\infty$。

> $z\to0$ 时的 Bessel：$\displaystyle J_\nu(z)=\frac1{\Gamma(\nu+1)}\Big(\frac z2\Big)^\nu+O(z^{\nu+2})$；
>
> $z\to\infty$ 时的 Bessel：$\displaystyle J_\nu(z)\sim\sqrt{\frac2{\pi z}}\cos\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)$，$|\arg z|<\pi$；
>
> $z\to0$ 时的 Neumann：$\displaystyle N_\nu(z)\sim-\frac{\Gamma(\nu)}{\pi}\Big(\frac z2\Big)^{-\nu}$；$\nu=0$ 时 $\displaystyle N_0(x)\sim\frac2\pi\ln\frac x2$。
>
> 无论 $\nu$ 是否为整数，$N_\nu(x)$ 总在 $x=0$ 发散。
>
> $z\to\infty$ 时的 Neumann：$\displaystyle N_\nu(z)\sim\sqrt{\frac2{\pi z}}\sin\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)$。

## 10.2　整数阶 Bessel 函数的性质

Bessel 方程

$$
\frac1x\frac{d}{dx}\Big[x\frac{dy}{dx}\Big]+\Big(1-\frac{\nu^2}{x^2}\Big)y(x)=0 ,
$$

$\nu^2\equiv\mu$ 通常由下面本征值问题确定：

$$
\Phi''+\mu\Phi=0,\qquad \Phi(0)=\Phi(2\pi),\quad \Phi'(0)=\Phi'(2\pi)\qquad\Rightarrow\ \mu=m^2,\quad m=0,1,2,\cdots\ \Rightarrow\ \text{整数阶}.
$$

### 10.2.1　Bessel 生成函数

>
> $$\exp\Big[\frac z2\Big(t-\frac1t\Big)\Big]=\sum_{n=-\infty}^{+\infty}J_n(z)t^n,\qquad 0<|t|<\infty$$
>

令 $t=ie^{i\theta}$：

$$
\begin{aligned} \Rightarrow\ \exp\Big[\frac z2\big(ie^{i\theta}+ie^{-i\theta}\big)\Big]&=\exp\big[iz\cos\theta\big]=\sum_{n=-\infty}^{+\infty}J_n(z)\,i^ne^{in\theta}\\ &=J_0(z)+2\sum_{n=1}^\infty i^nJ_n(z)\cos n\theta , \end{aligned}
$$

此为 $e^{iz\cos\theta}$ 的余弦展开。其中用到

$$
\begin{aligned} J_{-n}&=\sum_{k=0}^\infty\frac{(-1)^k}{k!}\frac1{\Gamma(-n+k+1)}\Big(\frac z2\Big)^{2k-n} \overset{k\leq n-1\text{ 时 }\Gamma\text{ 发散}}{=\!=\!=}\sum_{k=n}^\infty\frac{(-1)^k}{k!}\frac1{(k-n)!}\Big(\frac z2\Big)^{2k-n}\\ &=\sum_{k=0}^\infty\frac{(-1)^{k+n}}{(k+n)!}\frac1{k!}\Big(\frac z2\Big)^{2k+n}=(-1)^nJ_n , \end{aligned}
$$

即 $J_{-m}=(-1)^mJ_m$。

再令 $z=kr$：

$$
e^{ikr\cos\theta}=J_0(kr)+2\sum_{n=1}^\infty i^nJ_n(kr)\cos n\theta ,
$$

平面波按柱面波展开：左边为平面波，右边为柱面波。相位因子取为 $e^{-i\omega t}$。

- 平面波等相位面：$kr\cos\theta-\omega t=\text{Const}$（平面）。

- 柱面波：$J_n(kr)$ 描述柱面波，因为 $J_n(kr)\sim\sqrt{\frac2{\pi kr}}\cos\big(kr-\frac{n\pi}2-\frac\pi4\big)$（$J_n$ 在 $kr\to\infty$ 的渐近展开），等相位面：$kr-\frac{n\pi}2-\frac\pi4\mp\omega t=\text{Const}$（柱面）。

### 10.2.2　Bessel 积分表示

在生成函数中令 $t=e^{i\theta}$：

$$
\begin{aligned} &\exp\Big[\frac z2\Big(t-\frac1t\Big)\Big]=\sum_{n=-\infty}^{+\infty}J_n(z)t^n,\qquad 0<|t|<\infty\\ \Rightarrow\ &\exp\Big[\frac z2\big(e^{i\theta}-e^{-i\theta}\big)\Big]=\sum_{n=-\infty}^{+\infty}J_n(z)e^{in\theta} \ \Rightarrow\ e^{iz\sin\theta}=\sum_{-\infty}^{+\infty}J_n(z)e^{in\theta} , \end{aligned}
$$

此为 $e^{iz\sin\theta}$ 的 Fourier 展开形式。系数可利用正交性得到：

$$
J_n(z)=\frac1{2\pi}\int_{-\pi}^\pi e^{iz\sin\theta}\big(e^{in\theta}\big)^*d\theta =\frac1{2\pi}\int_{-\pi}^\pi\big[\cos(z\sin\theta-n\theta)+i\sin(z\sin\theta-n\theta)\big]d\theta ,
$$

虚部为奇函数，积分为 0。故有

>
> $$J_n(z)=\frac1{2\pi}\int_{-\pi}^\pi\cos(z\sin\theta-n\theta)\,d\theta$$
>

**例 18**　 重新来看（比代入 Bessel 级数好些）：

$$
\begin{aligned} \int_0^\infty e^{-ax}J_0(bx)\,dx&=\frac1{2\pi}\int_0^\infty e^{-ax}dx\int_{-\pi}^\pi\cos(bx\sin\theta)\,d\theta\\ &=\frac1{2\pi}\int_{-\pi}^\pi d\theta\int_0^\infty e^{-ax}\frac{e^{ibx\sin\theta}+e^{-ibx\sin\theta}}2dx\\ &=\frac1{4\pi}\int_{-\pi}^\pi d\theta\Big(\frac1{a-ib\sin\theta}+\frac1{a+ib\sin\theta}\Big)\\ &=\frac1{2\pi}\int_{-\pi}^\pi d\theta\,\frac{a}{a^2+b^2\sin^2\theta}\quad(\searrow\ \text{留数}\cdots) \end{aligned}
$$

或

$$
=\frac1{2\pi}\mathrm{Re}\Big[\int_{-\pi}^\pi\frac{d\theta}{a-ib\sin\theta}\Big] =\frac1{2\pi i}\oint_{|z|=1}\frac{2\,dz}{-bz^2+2az+b}=\frac1{-bz+a}\Big|_{z=(a-\sqrt{a^2+b^2})/b}=\frac1{\sqrt{a^2+b^2}} .
$$

**圆孔 Fraunhofer 衍射**

振幅 $A\propto\displaystyle\int_{\Sigma'}e^{-i\vec k\cdot\vec r'}d\Sigma'$（圆孔面），圆孔在 $x$-$y$ 平面。

![图 14](/posts/mathematical-physics-equations-note-2/fig_14.png)

则

$$
\vec k=\frac{2\pi}\lambda(\sin\theta\cos\psi,\sin\theta\sin\psi,\cos\theta),\qquad \vec r'=(\rho\cos\varphi,\rho\sin\varphi,0) \ \Rightarrow\ \vec k\cdot\vec r'=\frac{2\pi\rho\sin\theta}{\lambda}\cos(\psi-\varphi) ,
$$

则

$$
A\propto\int_0^a\!\!\int_0^{2\pi}e^{-ik\rho\sin\theta\cos(\varphi-\psi)}\rho\,d\rho\,d\varphi \qquad(\text{半径为 }a\text{ 的圆孔}).
$$

Bessel 函数积分表示 $J_n(z)=\dfrac1{2\pi}\displaystyle\int_0^{2\pi}e^{i(z\sin\theta-n\theta)}d\theta$，得

$$
\int_0^{2\pi}e^{-ik\rho\sin\theta\cos(\varphi-\psi)}d\varphi=2\pi J_0(k\rho\sin\theta) ,
$$

有 $A\propto\displaystyle\int_0^aJ_0(k\rho\sin\theta)\rho\,d\rho$。再由递推关系 $\frac{d}{dz}\big(zJ_1(z)\big)=zJ_0(z)$，

$$
\begin{aligned} \text{原式}&=\frac1{k^2\sin^2\theta}\int_0^{ka\sin\theta}J_0(z)\,z\,dz=\frac1{k^2\sin^2\theta}\,zJ_1(z)\Big|_0^{ka\sin\theta} =\frac{aJ_1(ka\sin\theta)}{k\sin\theta} , \end{aligned}
$$

$$
A\propto\frac{J_1(x)}{x},\qquad x=ka\sin\theta .
$$

光强

$$
I\propto\Big[\frac{J_1(x)}{x}\Big]^2 ,
$$

零级亮斑（Airy 斑）对应 $J_1(x)$ 第一个零点 $\mu_1^{(1)}=1.220\pi$

$$
\Rightarrow\ \sin\theta_0\approx1.220\frac\lambda D,\qquad D\equiv2a\ \text{（直径）}.
$$

**加法公式**

$$
\exp\Big[\frac z2\Big(t-\frac1t\Big)\Big]=\sum_{k=-\infty}^{\infty}J_k(z)t^k ,
$$

令 $z=x+y$，

$$
\text{LHS}=\exp\Big[\frac x2\Big(t-\frac1t\Big)\Big]\exp\Big[\frac y2\Big(t-\frac1t\Big)\Big]=\sum_{k=-\infty}^{+\infty}\sum_{l=-\infty}^{+\infty}J_k(x)J_l(y)t^{k+l} ,
$$

>
> $$J_n(x+y)=\sum_{k=-\infty}^{+\infty}J_k(x)J_{n-k}(y)$$
>

## 10.3　柱函数

### 10.3.1　定义

满足

$$
\frac{d}{dz}\big[z^\nu C_\nu(z)\big]=z^\nu C_{\nu-1}(z),\qquad \frac{d}{dz}\big[z^{-\nu}C_\nu(z)\big]=-z^{-\nu}C_{\nu+1}(z) ,
$$

$C_\nu$ 即为**柱函数**（cylinder function）。

- Bessel $J_\nu(z)$ $\longrightarrow$ 第一类；

- Neumann $N_\nu(z)$ $\longrightarrow$ 第二类。

Bessel 方程

$$
\frac1x\frac{d}{dx}\Big(x\frac{dy}{dx}\Big)+\Big(1-\frac{\nu^2}{x^2}\Big)y=0 ,
$$

递推关系 $\Rightarrow$

$$
J_{\nu-1}(z)-J_{\nu+1}(z)=2J_\nu'(z),\qquad J_{\nu-1}(z)+J_{\nu+1}(z)=\frac{2\nu}{z}J_\nu(z) .
$$

$$
\begin{aligned} zC_\nu'(z)&=\frac z2\big(J_{\nu-1}(z)-J_{\nu+1}(z)\big),\\ \frac1z\big(zC_\nu'\big)'&=\frac1{2z}\big(J_{\nu-1}+zJ_{\nu-1}'-zJ_{\nu+1}'-J_{\nu+1}\big) =\frac12\Big(\frac{J_{\nu-1}}z-\frac{J_{\nu+1}}z+J_{\nu-1}'-J_{\nu+1}'\Big)\\ &=\frac12\Big(\frac1{2(\nu-1)}(J_{\nu-2}+J_\nu)-\frac1{2(\nu+1)}(J_\nu+J_{\nu+2}) +\frac12(J_{\nu-2}-J_\nu)-\frac12(J_\nu-J_{\nu+2})\Big), \end{aligned}
$$

$$
\Big(1-\frac{\nu^2}{x^2}\Big)J_\nu=J_\nu-\frac\nu x\frac{\nu J_\nu}{x}=\cdots
$$

### 10.3.2　Hankel 函数

$J_\nu$ 与 $N_\nu$ 在 $x\to\infty$ 的渐近展开：

$$
J_\nu\sim\sqrt{\frac2{\pi z}}\cos\Big(z-\frac{\nu\pi}2-\frac\pi4\Big),\qquad N_\nu\sim\sqrt{\frac2{\pi z}}\sin\Big(z-\frac{\nu\pi}2-\frac\pi4\Big) ,
$$

描写柱面波，既有发散波，又有会聚波。若题目中要明确区分，线性组合：

$$
\begin{aligned} H_\nu^{(1)}(z)&\equiv J_\nu(z)+iN_\nu(z)\sim\sqrt{\frac2{\pi z}}\exp\Big(i\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)\Big),\\ H_\nu^{(2)}(z)&\equiv J_\nu(z)-iN_\nu(z)\sim\sqrt{\frac2{\pi z}}\exp\Big(-i\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)\Big). \end{aligned}
$$

再配合时间因子 $e^{-i\omega t}$，则 $H_\nu^{(1)}$ 发散，$H_\nu^{(2)}$ 会聚。

\# 反过来 $J_\nu\sim H_\nu^{(1)}+H_\nu^{(2)}$，$N_\nu\sim H_\nu^{(1)}-H_\nu^{(2)}$，两者叠加。

$H_\nu^{(1)}$：第一种 **Hankel 函数**（Hankel function），$H_\nu^{(2)}$：第二种 Hankel 函数，统称**第三类柱函数**。

## 10.4　柱函数的应用

### 10.4.1　Bessel 方程本征值问题

**例 19**　 四周固定的圆形薄膜，固有频率问题。

**Analysis.** 无初条件，求固有频率 $\to$ 不能得出位移转动不变的结论（初条件可能不旋转对称）。

取极坐标系，波动方程为

$$
u_{tt}-c^2\Big(\frac1r\partial_r(r\partial_ru)+\frac1{r^2}u_{\phi\phi}\Big)=0,\qquad u|_{r=0}\ \text{有界},\quad u|_{r=a}=0,\quad\text{周期边条件}.
$$

哪些 $\omega$ 能让 $u(r,\phi,t)=v(r,\phi)e^{i\omega t}$ 成立？代入得

$$
\Delta_2v+k^2v=0,\qquad k\equiv\omega/c\qquad(\text{Helmholtz Eq.})
$$

分离变量 $v=R\Phi$：

$$
\Rightarrow\ \begin{cases}\dfrac1r\dfrac{d}{dr}\Big(r\dfrac{dR}{dr}\Big)+\Big(k^2-\dfrac{\mu}{r^2}\Big)R=0\\[8pt] R(0)\ \text{有界},\quad R(a)=0\end{cases} \qquad \begin{cases}\Phi''+\mu\Phi=0\\ \Phi(0)=\Phi(2\pi)\\ \Phi'(0)=\Phi'(2\pi)\end{cases}
$$

$$
\Downarrow\qquad \mu=m^2,\quad \Phi_m=\begin{cases}\cos m\phi\\ \sin m\phi\end{cases};
$$

$$
\frac1r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\Big(k^2-\frac{m^2}{r^2}\Big)R=0,\quad R(0)<\infty,\ R(a)=0\quad(\text{Bessel 方程}).
$$

$R$ 的边条件 $\Rightarrow$ 只能取特定 $k$。来解：

\(1\) $k=0$，变成 Euler Eq.，$R(r)=\begin{cases}A+B\ln r\\ Ar^m+Br^{-m}\end{cases}$， $R(0)<\infty$ & $R(a)=0\Rightarrow R(r)=0$，**舍去**。

\(2\) $k\neq0$，方程通解 $R(r)=CJ_m(kr)+DN_m(kr)$。 $R(0)<\infty\Rightarrow D=0$（$N_m$ 在 0 处发散）；$R(a)=0\Rightarrow J_m(ka)=0$。

$$
\text{本征值}\quad k_{mi}^2=\Big(\frac{\mu_i^{(m)}}a\Big)^2,\quad i=1,2,3,\cdots;\qquad \text{本征函数}\quad R_{mi}(r)=J_m(k_{mi}r) ,
$$

$i$ 代表 $J_m$ 的第 $i$ 个零点。得

$$
\omega_{mi}=\frac{\mu_i^{(m)}}{a}c ,
$$

$\mu_i^{(m)}$ 为 $m$ 阶 Bessel 函数 $J_m(x)$ 的第 $i$ 个正零点。

**Discussion**

Q. $m$ 阶 Bessel $J_m(x)$ 零点都是实数？不取 $J_m$ 的负零点？

- $\nu>-1$ 或为整数，$J_\nu(x)$ 有无穷多零点；

- 全为实数；

- 对称分布在实轴。

可证明**本征值必为大于 0 的实数**。

*证明.* Bessel 方程

$$
\frac1r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\Big(k^2-\frac{m^2}{r^2}\Big)R=0 ,
$$

$\Downarrow$ 乘 $rR^*$ 并积分 $\int\cdots dr$：

$$
\int_0^aR^*\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)dr+k^2\int_0^aR^*R\,r\,dr-m^2\int_0^aRR^*\frac{dr}{r}=0 ,
$$

$\Downarrow$ 分部积分

$$
k^2\int_0^aR^*R\,r\,dr=m^2\int_0^aR^*R\frac{dr}{r}+\int_0^a\frac{dR}{dr}\frac{dR^*}{dr}\,r\,dr>0 ,
$$

其中 $R^*R=|R|^2$，$\frac{dR}{dr}\frac{dR^*}{dr}=\big|\frac{dR}{dr}\big|^2$。Q.E.D. $\square$

**Bessel 函数的正交关系**

$J_m(k_{mi}r)$ 满足

$$
\frac1r\frac{d}{dr}\Big(r\frac{dJ_m(k_{mi}r)}{dr}\Big)+\Big(k_{mi}^2-\frac{m^2}{r^2}\Big)J_m(k_{mi}r)=0,\qquad J_m(0)<\infty,\quad J_m(k_{mi}a)=0 ;
$$

另一函数 $J_m(kr)$ 满足

$$
\frac1r\frac{d}{dr}\Big(r\frac{dJ_m(kr)}{dr}\Big)+\Big(k^2-\frac{m^2}{r^2}\Big)J_m(kr)=0,\qquad J_m(0)<\infty .
$$

分别乘 $rJ_m(kr)$、$rJ_m(k_{mi}r)$：

$$
\begin{aligned} &J_m(kr)\frac{d}{dr}\Big(r\frac{dJ_m(k_{mi}r)}{dr}\Big)+J_m(kr)\Big(k_{mi}^2-\frac{m^2}{r^2}\Big)J_m(k_{mi}r)\,r=0,\\ &J_m(k_{mi}r)\frac{d}{dr}\Big(r\frac{dJ_m(kr)}{dr}\Big)+J_m(k_{mi}r)\Big(k^2-\frac{m^2}{r^2}\Big)J_m(kr)\,r=0, \end{aligned}
$$

$\Downarrow$ 相减

$$
(k_{mi}^2-k^2)\int_0^aJ_m(k_{mi}r)J_m(kr)\,r\,dr=r\Big(J_m(k_{mi}r)\frac{dJ_m(kr)}{dr}-J_m(kr)\frac{dJ_m(k_{mi}r)}{dr}\Big)\Big|_0^{r=a} .
$$

边条件 $J_m(0)$ 有界，$J_m(k_{mi}a)=0$，且 $\dfrac{dJ_m(k_{mi}r)}{dr}=k_{mi}J_m'(k_{mi}r)$，得

$$
(k_{mi}^2-k^2)\int_0^aJ_m(kr)J_m(k_{mi}r)\,r\,dr=-k_{mi}a\,J_m(ka)J_m'(k_{mi}a) .
$$

特殊情形：$k=k_{mj}$，$i\neq j$，则

$$
(k_{mi}^2-k_{mj}^2)\big\langle J_m(kr)\big|J_m(k_{mi}r)\big\rangle=-k_{mi}a\,\underbrace{J_m(k_{mj}a)}_{=0}J_m'(k_{mi}a) ,
$$

故 $\displaystyle\int_0^aJ_m(k_{mi}r)J_m(k_{mj}r)\,r\,dr=0$，$k_{mi}\neq k_{mj}$。

情形 2：$k=k_{mi}$

$$
\begin{aligned} \int_0^aJ_m^2(k_{mi}r)\,r\,dr&=-\lim_{k\to k_{mi}}\frac{k_{mi}a}{k_{mi}^2-k^2}J_m(ka)J_m'(k_{mi}a) \overset{\text{L'H\^opital}}{=\!=\!=}-\lim_{k\to k_{mi}}\frac{k_{mi}a^2}{-2k}J_m'(ka)J_m'(k_{mi}a)\\ &=\frac{a^2}2\big[J_m'(k_{mi}a)\big]^2=\frac{a^2}2\big[J_m'(\mu_i^{(m)})\big]^2 . \end{aligned}
$$

**Discussion** 上述结果与边条件有关，二、三类边条件另行计算。

$$
\alpha R'(a)+\beta R(a)=0:\qquad \text{I 类：}\alpha=0;\quad \text{II 类：}\beta=0;\quad \text{III 类：}\alpha\neq0,\ \beta\neq0 .
$$

![图 15](/posts/mathematical-physics-equations-note-2/fig_15.png)

对于二类边条件（环边缘自由），归一化系数

$$
\int_0^aJ_m^2(k_{mi}r)\,r\,dr=\Big(1-\frac{m^2}{(\mu_i^{(m)})^2}\Big)\frac{a^2J_m^2(\mu_i^{(m)})}2 .
$$

对于三类边条件（边缘带弹性回复力），归一化系数

$$
\frac{a^2}2\Big(J_m'^2(\mu_i^{(m)})+\Big(1-\frac{m^2}{(\mu_i^{(m)})^2}\Big)J_m^2(\mu_i^{(m)})\Big) .
$$

Q：考察积分式

$$
\int_0^x\frac{J_m(x)J_n(x)}{x}dx=\frac{x}{m^2-n^2}\big(J_m'(x)J_n(x)-J_n'(x)J_m(x)\big) .
$$

**Bessel 方程**

$$
\frac1x\frac{d}{dx}\Big[x\frac{dy}{dx}\Big]+\Big[1-\frac{\nu^2}{x^2}\Big]y(x)=0 ,
$$

解在正则奇点 $x=0$ 处 $\rho=\pm\nu$。$\nu\neq$ 整数时

$$
J_{\pm\nu}(z)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k\pm\nu+1)}\Big(\frac z2\Big)^{2k\pm\nu} ;
$$

整数时 $J_{\pm\nu}$ 线性相关。则可令第一解为 Bessel 函数 $J_\nu$，另一解为 $N_\nu=\dfrac{\cos\nu\pi\,J_\nu-J_{-\nu}}{\sin\nu\pi}$。

递推关系

$$
\frac{d}{dz}\big[z^\nu J_\nu(z)\big]=z^\nu J_{\nu-1}(z),\qquad \frac{d}{dz}\big[z^{-\nu}J_\nu(z)\big]=-z^{-\nu}J_{\nu+1}(z) ,
$$

又有

$$
J_{\nu-1}-J_{\nu+1}=2J_\nu'(z),\qquad J_{\nu-1}+J_{\nu+1}=\frac{2\nu}zJ_\nu(z) .
$$

对 Neumann 函数，性质相同：

$$
\frac{d}{dz}\big[z^\nu N_\nu(z)\big]=z^\nu N_{\nu-1}(z),\qquad \frac{d}{dz}\big[z^{-\nu}N_\nu(z)\big]=-z^{-\nu}N_{\nu+1}(z) .
$$

进一步，我们把有以上性质的函数称为**柱函数**。

**Bessel 的渐近展开**

$$
\begin{aligned} &J_\nu(z)\sim\frac1{\Gamma(\nu+1)}\Big(\frac z2\Big)^\nu+O(z^{\nu+2}) && (z\to0)\\ &J_\nu(z)\sim\sqrt{\frac2{\pi z}}\cos\Big(z-\frac{\nu\pi}2-\frac\pi4\Big) && (z\to\infty)\\ &N_\nu(z)\sim-\frac{\Gamma(\nu)}\pi\Big(\frac z2\Big)^{-\nu},\qquad N_0(x)\sim\frac2\pi\ln\frac x2 && (z\to0)\\ &N_\nu(z)\sim\sqrt{\frac2{\pi z}}\sin\Big(z-\frac{\nu\pi}2-\frac\pi4\Big) && (z\to\infty) \end{aligned}
$$

无论 $\nu$ 是否为整数，$N_\nu(x)$ 在 $x=0$ 必然发散。$z\to\infty$ 的两式有柱面波性质！

定义 Hankel 函数：

$$
\begin{aligned} H_\nu^{(1)}(z)&\equiv J_\nu+iN_\nu\sim\sqrt{\frac2{\pi z}}\exp\Big[i\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)\Big] &&(\text{发散波})\\ H_\nu^{(2)}(z)&\equiv J_\nu-iN_\nu\sim\sqrt{\frac2{\pi z}}\exp\Big[-i\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)\Big] &&(\text{会聚波}) \end{aligned}
$$

整数阶 Bessel 函数是柱坐标 Helmholtz 方程 $\Delta u+k^2u=0$ 的 $R$ 方向本征方程的特征函数，$\phi$ 方向满足周期性边条件：

$$
\frac1x\frac{d}{dx}\Big[x\frac{dy}{dx}\Big]+\Big[1-\frac{\nu^2}{x^2}\Big]y(x)=0,\qquad \nu^2\equiv\mu ,
$$

而 $\mu$ 由 $\Phi$ 的本征方程 $\Phi''+\mu\Phi=0$，$\Phi(0)=\Phi(2\pi)$，$\Phi'(0)=\Phi'(2\pi)$ 决定，则 $\mu=m^2$，$m=0,1,2,\cdots$。

**10.2.1　整数阶 Bessel 生成函数**

$$
\exp\Big(\frac z2\Big(t-\frac1t\Big)\Big)=\sum_{n=-\infty}^{+\infty}J_n(z)t^n .
$$

令 $t=ie^{i\theta}$，则

$$
\exp(iz\cos\theta)=J_0(z)+2\sum_{n=1}^{+\infty}i^nJ_n(z)\cos(n\theta) ,
$$

$\exp(iz\cos\theta)$ 的余弦展开。再令 $z=kr$：

$$
\exp(ikr\cos\theta)=J_0(kr)+2\sum_{n=1}^{+\infty}i^nJ_n(kr)\cos(n\theta) ,
$$

平面波按柱面波展开。

**Bessel 函数的积分表示**

令 $t=e^{i\theta}$：

$$
\exp(iz\sin\theta)=\sum_{n=-\infty}^{+\infty}J_n(z)e^{in\theta}\qquad(\text{Fourier 展开}),
$$

$$
\text{系数}\quad J_n(z)=\frac1{2\pi}\int_{-\pi}^\pi e^{iz\sin\theta}e^{-in\theta}d\theta =\frac1{2\pi}\int_{-\pi}^\pi\big[\underbrace{\cos(z\sin\theta-n\theta)}_{\text{偶函数}}+i\underbrace{\sin(z\sin\theta-n\theta)}_{\text{奇函数}}\big]d\theta ,
$$

$$
J_n(z)=\frac1\pi\int_0^\pi\cos(z\sin\theta-n\theta)\,d\theta .
$$

$$
\int_0^x\frac{J_m(x)J_n(x)}{x}dx=\frac{x}{m^2-n^2}\big[J_m'(x)J_n(x)-J_n'(x)J_m(x)\big] .
$$

$f(r)$ 在 $[0,a]$ 连续，且只有有限个极大、极小，可按本征函数 $J_m(k_ir)$ 展开：

$$
f(r)=\sum_{i=1}^\infty b_iJ_m(k_ir) ,
$$

$J_m(k_ir)$ 为本征值问题

$$
\begin{cases}\dfrac1r\dfrac{d}{dr}\Big(r\dfrac{dR}{dr}\Big)+\Big(k^2-\dfrac{m^2}{r^2}\Big)R=0\\[8pt] R(0)\ \text{有界},\quad \alpha R'(a)+\beta R(a)=0\end{cases}
$$

的解，

$$
b_i=\frac{\int_0^af(r)J_m(k_ir)\,r\,dr}{\int_0^aJ_m^2(k_ir)\,r\,dr} .
$$

正交关系

$$
\begin{aligned} &\int_0^aJ_m(k_{mi}r)J_m(k_{mj}r)\,r\,dr=0,\qquad k_{mi}\neq k_{mj},\\ &\int_0^aJ_m^2(k_{mi}r)\,r\,dr=-\lim_{k\to k_{mi}}\frac{k_{mi}a}{k_{mi}^2-k^2}J_m(ka)J_m'(k_{mi}a)=\frac{a^2}2\big(J_m'(k_{mi}a)\big)^2 . \end{aligned}
$$

**例 20**　 将 $[0,1]$ 上的函数 $1-x^2$ 按 $J_0(\mu_ix)$ 展开，$\mu_i$ 为 $J_0(x)$ 的正零点。

$$
1-x^2=\sum_{i=1}^\infty c_iJ_0(\mu_ix)\ \Rightarrow\ c_i=\frac2{J_1^2(\mu_i)}\int_0^1(1-x^2)J_0(\mu_ix)\,x\,dx ,
$$

则

$$
1-x^2=8\sum_{i=1}^\infty\frac1{\mu_i^3J_1(\mu_i)}J_0(\mu_ix) .
$$

微商 $\Rightarrow$

$$
x=4\sum_{i=1}^\infty\frac1{\mu_i^2}\frac{J_1(\mu_ix)}{J_1(\mu_i)}\ \Rightarrow\ \sum_{i=1}^\infty\frac1{\mu_i^2}=\frac14 .
$$

## 参考文献

1.  吴崇试.《数学物理方法》（第二版）. 北京：北京大学出版社，2003.
