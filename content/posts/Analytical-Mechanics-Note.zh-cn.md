---
title: "😷分析力学note｜虚功原理与拉格朗日方程、拉格朗日力学与变分法、有心力场与微振动"
date: 2021-03-14T10:34:25+08:00
draft: false
math: true
tags: ["Analytical Mechanics", "Classical Mechanics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 虚功原理与拉格朗日方程

分析力学是这学期学的不算好的一门课，不过前半学期学的差强人意，放一放笔记。

<!--more-->

寒假回家太怠惰了QAQ

**手写原稿 PDF：**[analmech_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/analmech/analmech_handwritten.pdf)

**LaTeX 排版 PDF：**[analmech_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/analmech/analmech_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/356966297>

---

*20200620*

## 1.3　运动的描述：约束 & 广义坐标

通过 Newton 运动定律：

$$
\left.\begin{aligned}&\text{位矢 } \vec r\\ &\text{速度 } \dot{\vec r}\end{aligned}\right\}\ \Rightarrow\ \text{其后任意运动均确定}
$$

$\Rightarrow$ 对任意运动，$\vec r$、$\dot{\vec r}$ 可视为**独立的变量**。

**球坐标的 Basis**

$$
\begin{aligned} \hat r&=\sin\theta\cos\varphi\,\hat x+\sin\theta\sin\varphi\,\hat y+\cos\theta\,\hat z\\ \hat\theta&=\Big(\frac{\partial \hat r}{\partial \theta}\Big)=\cos\theta\cos\varphi\,\hat x+\cos\theta\sin\varphi\,\hat y-\sin\theta\,\hat z\\ \hat\varphi&=\frac{1}{\sin\theta}\Big(\frac{\partial \hat r}{\partial \varphi}\Big)=-\sin\varphi\,\hat x+\cos\varphi\,\hat y \end{aligned}
$$

此时，Basis 随位置发生变化：

![图 1](/posts/analytical-mechanics-note/fig_1.png)

$$
\begin{aligned} \dot{\hat r}&=\dot\theta\,\hat\theta+\sin\theta\,\dot\varphi\,\hat\varphi\\ \dot{\hat\theta}&=-\dot\theta\,\hat r+\cos\theta\,\dot\varphi\,\hat\varphi\\ \dot{\hat\varphi}&=-\sin\theta\,\dot\varphi\,\hat r-\cos\theta\,\dot\varphi\,\hat\theta \end{aligned}
$$

由此可得

$$
\begin{aligned} \vec r&=r\hat r\\ \dot{\vec r}&=\dot r\,\hat r+r\dot\theta\,\hat\theta+r\sin\theta\,\dot\varphi\,\hat\varphi\\ \ddot{\vec r}&=(\ddot r-r\dot\theta^2-r\sin^2\theta\,\dot\varphi^2)\,\hat r\\ &\quad+(2\dot r\dot\theta+r\ddot\theta-r\sin\theta\cos\theta\,\dot\varphi^2)\,\hat\theta\\ &\quad+(2\dot r\dot\varphi\sin\theta+2r\dot\theta\dot\varphi\cos\theta+r\ddot\varphi\sin\theta)\,\hat\varphi \end{aligned}
$$

> **【Def 1.3.1（约束）】**
>
> 系统位形、速度上事先加上的一些几何 or 运动学特性的限制，称为**约束**（constraint）。常可表示为**约束方程**（equation of constraint）
> 
> $$\Phi_k(\vec r_1,\dots,\vec r_N,\dot{\vec r}_1,\dots,\dot{\vec r}_N,t)=0 .$$
>

> **【Def 1.3.2（完整约束）】**
>
> 约束方程可化为与速度无关的形式 $\Phi(\vec r,t)=0$，则称为**完整约束**（holonomic constraint），否则为**非完整约束**（nonholonomic constraint）。

e.g. 单摆：$x^2+y^2+z^2=l^2$，完整。

e.g. 平面上的轮子：

$$
\frac{\dot x}{\cos\theta}-\frac{\dot y}{\sin\theta}=0,\qquad \dot x^2+\dot y^2=R^2\dot\varphi^2 .
$$

![图 2](/posts/analytical-mechanics-note/fig_2.png)

e.g. $x\dot x+y\dot y+z\dot z=0$：可通过积分变为完整约束（也是完整，或是非完整）。

非完整约束不可积 $\Leftrightarrow$ 不能找到**坐标之间**的有限方程使之与约束方程等价。

e.g. $\dot x^2+\dot y^2+\dot z^2=1$：找不到位形空间的一个曲面 $\Phi(x,y,z)=0$，s.t. 所有满足约束方程的所有轨迹均在该曲面内。

**Q：判断包含速度约束是否完整？**

线性约束：

$$
A(x,y,t)\dot x+B(x,y,t)\dot y+C(x,y,t)=0
$$

$$
\Rightarrow\quad A(x,y,t)\,dx+B\,dy+C\,dt=0\qquad\text{（微分形式）}
$$

若可积，则上式为一个全微分

$$
\underset{\text{1-微分形式}}{\omega}=A(x,y,t)\,dx+B(x,y,t)\,dy+C(x,y,t)\,dt
$$

> **【Thm 1.3.1（$\omega=0$ 可积的充要条件）】**
> 
> $$\omega\wedge d\omega=0$$
>

**\# “$d$” 外微分**

$$
\begin{aligned} &df(x,y,t)=\frac{\partial f}{\partial x} dx+\frac{\partial f}{\partial y} dy+\frac{\partial f}{\partial t} dt\\ &d(g\,df)=dg\wedge df,\qquad dd=0\\ &d(\omega_1\wedge\omega_2)=d\omega_1\wedge\omega_2+(-1)^r\omega_1\wedge d\omega_2\qquad(\omega_1\ \text{为 } r\text{-形式}) \end{aligned}
$$

$n$ 维空间 $p$-形式

$$
\omega=\sum_{1\le i_1<\cdots< i_p\le n}a_{i_1\cdots i_p}\,dx^{i_1}\wedge\cdots\wedge dx^{i_p}
$$

利用外积和外微分很容易把 1-形式推广到任意 $n$-形式；对于 $n$ 个独立自变量构成系统，最多 $n$ 阶外形式。

对于 1-形式 $\omega=A(x,y,t)\,dx+B(x,y,t)\,dy+C(x,y,t)\,dt$，

![图 41](/posts/analytical-mechanics-note/fig_41.png)

命题充要条件：

$$
A\Big(\frac{\partial C}{\partial y}-\frac{\partial B}{\partial t}\Big)+B\Big(\frac{\partial A}{\partial t}-\frac{\partial C}{\partial x}\Big)+C\Big(\frac{\partial B}{\partial x}-\frac{\partial A}{\partial y}\Big)=0
$$

特别地，若 $\frac{\partial C}{\partial y}=\frac{\partial B}{\partial t}$，$\frac{\partial A}{\partial t}=\frac{\partial C}{\partial x}$，$\frac{\partial A}{\partial y}=\frac{\partial B}{\partial x}$，约束也是可积的。

1-形式 $\omega$ 可积充要条件可推广到任意自由度 $f$ 的情形。若力学系统同时存在多个化为 **1-形式的约束**：

$$
\Omega\wedge d\omega_i=0,\quad i=1,2,\dots,n;\qquad \Omega=\omega_1\wedge\omega_2\wedge\omega_3\wedge\cdots\wedge\omega_n\neq0 .
$$

e.g. 粗糙水平面上滚动的圆球受到约束非完整。约束：

$$
\begin{aligned} &\dot x+a(\dot\varphi\sin\theta\cos\psi-\dot\theta\sin\psi)=0\\ &\dot y+a(\dot\varphi\sin\theta\sin\psi+\dot\theta\cos\psi)=0 \end{aligned}
$$

$$
\begin{aligned} \omega_1&=1\,dx+0\,dy+a\sin\theta\cos\psi\,d\varphi-a\sin\psi\,d\theta+0\,d\psi\\ \omega_2&=0\,dx+1\,dy+a\sin\theta\sin\psi\,d\varphi+a\cos\psi\,d\theta+0\,d\psi\\ d\omega_1&=a\cos\theta\cos\psi\,d\theta\wedge d\varphi-a\sin\theta\sin\psi\,d\psi\wedge d\varphi-a\cos\psi\,d\psi\wedge d\theta\\ d\omega_2&=a\cos\theta\sin\psi\,d\theta\wedge d\varphi+a\sin\theta\cos\psi\,d\psi\wedge d\varphi-a\sin\psi\,d\psi\wedge d\theta \end{aligned}
$$

![图 42](/posts/analytical-mechanics-note/fig_42.png)

完整约束 $\longrightarrow$ 减少独立坐标数。

$$
\text{分类}\ \begin{cases}\text{稳定 / 不稳定}\\[2pt] \text{不可解 / 可解}\end{cases}
$$

**广义坐标**（generalized coordinates） $q_i$，**广义速度**（generalized velocities） $\dot q_i$。

> **【Thm（经典 Lagrange 关系）】**
>
> $1\le i\le N$，$1\le j\le f$：
> 
> $$\frac{\partial \dot{\vec r}_i}{\partial \dot q_j}=\frac{\partial \vec r_i}{\partial q_j},\qquad \frac{d}{dt}\Big(\frac{\partial \vec r_i}{\partial q_j}\Big)=\frac{\partial \dot{\vec r}_i}{\partial q_j}$$
>

加速度 $\sim$ 广义加速度、广义速度：

$$
\vec a_i=\ddot{\vec r}_i=\sum_{j=1}^f\frac{\partial \vec r_i}{\partial q_j}\ddot q_j+\sum_{j=1}^f\sum_{k=1}^f\frac{\partial^2\vec r_i}{\partial q_j\partial q_k}\dot q_j\dot q_k+2\sum_{j=1}^f\frac{\partial^2\vec r_i}{\partial q_j\partial t}\dot q_j+\frac{\partial^2\vec r_i}{\partial t^2}
$$

> **【Thm（经典 Nielsen 关系）】**
>
> $1\le i\le N$，$1\le j\le f$：
> 
> $$\frac{\partial \ddot{\vec r}_i}{\partial \ddot q_j}=\frac{\partial \vec r_i}{\partial q_j},\qquad \frac{\partial \ddot{\vec r}_i}{\partial \dot q_j}=2\frac{\partial \dot{\vec r}_i}{\partial q_j}$$
>

广义坐标有多种选择，自由度为 $f$ 的力学系统两组坐标 $q$、$q'$，则 $\Big|\frac{\partial q}{\partial q'}\Big|\neq0$。

广义坐标间变换 $q=q(q',t)$，$q'=q'(q,t)$。

**Lagrange & Nielsen Relation**

$$
\frac{\partial \dot q_i}{\partial \dot q'_j}=\frac{\partial q_i}{\partial q'_j},\qquad \frac{d}{dt}\Big(\frac{\partial q_i}{\partial q'_j}\Big)=\frac{\partial \dot q_i}{\partial q'_j},\qquad \frac{\partial \ddot q_i}{\partial \ddot q'_j}=\frac{\partial q_i}{\partial q'_j},\qquad \frac{\partial \ddot q_i}{\partial \dot q'_j}=2\frac{\partial \dot q_i}{\partial q'_j}
$$

## 1.4　虚位移

$N$ 质点，$dt$ 时间，真实位移 $d\vec r_i$（$i=1,2,\dots,N$），满足**动力学方程**与**约束方程**。

如受 $n$ 个完整约束的系统 $\Phi_k(\vec r,t)=0$，$k=1,2,\dots,n$，真实位移必满足

$$
\sum_{i=1}^N\frac{\partial \Phi_k}{\partial \vec r_i}\cdot d\vec r_i+\frac{\partial \Phi_k}{\partial t}dt=0,\qquad k=1,2,\dots,n .
$$

真实位移 $\propto$ 时间间隔：$d\vec r_i=\dot{\vec r}_i\,dt$。

> **【Def（虚位移）】**
>
> 对给定时刻 $t$ 下的约束所允许的所有假想无穷小位移，称为**虚位移**（virtual displacement）。

![图 3](/posts/analytical-mechanics-note/fig_3.png)

位矢的虚位移也可用广义坐标的虚位移表示。虚位移不一定等于所有可能位移。

> **【Def（变分）】**
>
> 函数 $\varphi(x)$ 的**变分**（variation）：约束在一定条件下（此处指某时刻 $t$ 的约束）的**函数形式的无限小偏离** $\delta\varphi$，即函数形式的变化。e.g. 从 $\varphi$ 变为 $\varphi_1$，$\delta\varphi=\varphi_1-\varphi$。

变分、导数相互独立 $\Leftarrow$ 不是自变量 $x$ 变化导致：

$$
\delta\Big(\frac{d\varphi}{dx}\Big)=\frac{d}{dx}(\delta\varphi),\qquad \delta d=d\delta .
$$

有时考虑**全变化**：

$$
\Delta\varphi=\delta\varphi+d\varphi=\delta\varphi+\frac{d\varphi}{dx}\Delta x
$$

虚位移即质点位矢（广义坐标）的变分（此处指某时刻 $t$ 的约束），也称为**等时变分**。

质点位矢全变化：$\Delta\vec r_i=\delta\vec r_i+\dot{\vec r}_i\,dt$；广义坐标全变化：$\Delta q_i=\delta q_i+\dot q_i\,\Delta t$。

完整约束 $\Phi_i(\vec r,t)=0$（$i=1,2,3,\dots,n$）加在虚位移上的条件表现为关于**虚位移**的线性方程组

$$
\sum_{j=1}^N\frac{\partial \Phi_i}{\partial \vec r_j}\cdot\delta\vec r_j=0\qquad(i=1,2,\dots,n)
$$

广义坐标数 $=3N-n$，故广义坐标自动满足完整约束。

现在来考虑如下形式的**线性非完整约束**

$$
\sum_{k=1}^fB_{jk}(q,t)\,\dot q_k+B_{j0}(q,t)=0\qquad(j=1,2,\dots,n)
$$

约束化为微分形式

$$
\sum_{k=1}^fB_{jk}(q,t)\,dq_k+B_{j0}(q,t)\,dt=0
$$

由虚位移定义，得线性非完整约束对虚位移限制

$$
\sum_{k=1}^fB_{jk}(q,t)\,\delta q_k=0
$$

> **【Thm（Hertz–Hölder）】**
>
> 变分 $\delta q_k$ 满足条件，可由微分约束方程中去掉 $dt$ 项，并用 $\delta q_k$ 代替 $dq_k$ 得到。完整约束 & 线性非完整约束都适用。

## 1.5　虚功与虚功原理

$\vec F$：作用在质点上的力；$\vec F\cdot d\vec r$：元功；$\vec F\cdot\delta\vec r$：**虚功**（virtual work）。

约束引入的力 $\Rightarrow$ **约束反力**（force of constraint）。

> **【Def（理想约束）】**
>
> 约束反力所做虚功之和为零：
> 
> $$\sum_{i=1}^N\vec R_i\cdot\delta\vec r_i=0 ,$$
>
> $\vec R_i$：作用于第 $i$ 个质点上的约束反力。
>

e.g. 光滑曲面、曲线；质点与刚性**轻杆**联结；刚体用理想铰链连接；两刚体用光滑表面接触 $\longrightarrow$ 理想完整约束。

e.g. 刚体与绝对粗糙表面接触；冰刀在冰面无摩擦滑动（不允许横滑）。

非理想约束 $\longrightarrow$ 将 $\vec f$ 视为主动力。

$N$ 质点系统，受以下形式理想约束：

$$
\underbrace{\sum_{i=1}^{N}\vec B_{ji}(\vec r,\dot{\vec r},t)\cdot\delta\vec r_i=0}_{\text{约束方程}}\qquad(j=1,2,\dots,n)
$$

约束反力满足

$$
\sum_{i=1}^{N}\vec R_i\cdot\delta\vec r_i=0\qquad\text{}\leftarrow\text{ 由约束理想而得}
$$

此式比要求每个约束均为理想约束要宽松。由于虚位移受 $n$ 个相互独立线性方程限制，自由度 $3N-n$。

为消除约束方程 $\to$ 虚位移独立性的限制：**拉格朗日乘子法**。

$$
\sum_{i}\Big(\vec R_i-\sum_{j=1}^n\lambda_j\vec B_{ji}\Big)\cdot\delta\vec r_i=0
$$

引入额外 $n$ 个独立乘子 $\Rightarrow$ 可消去 $3N$ 个虚位移分量间的依赖性。由于 $\delta\vec r_i$ 可任意变化，故

$$
\vec R_i=\sum_{j=1}^n\lambda_j\vec B_{ji} ,
$$

此为约束反力 & 约束方程的关系。

$\vec F_i$：作用于第 $i$ 质点的主动力。若平衡状态且静止：$\vec F_i+\vec R_i=0$

$$
\Rightarrow\quad(\vec F_i+\vec R_i)\cdot\delta\vec r_i=0\quad\overset{\text{理想约束}}{\Longrightarrow}\quad\sum_{i}\vec F_i\cdot\delta\vec r_i=0
$$

> **【Thm（虚功原理）Principle of virtual work】**
>
> 理想约束平衡态的必要条件：
> 
> $$\sum_i\vec F_i\cdot\delta\vec r_i=0\qquad(\delta\vec r_i\ \text{为}\ j=1,2,\dots,n\ \text{约束条件下的虚位移})$$
>
> 主动力在任何约束条件所允许的虚位移下总虚功为 0。若约束**完整**且**定常**，该条件也充分。
>

*证明.* （充分性）反证法。设 $i$ 质点受力不平衡：$\vec F_i+\vec R_i\neq0$。经 $dt$，质点位移 $d\vec r_i$，质点初态静止 $\Rightarrow(\vec F_i+\vec R_i)\cdot d\vec r_i>0$。类似质点有若干个 $\Rightarrow\sum_i(\vec F_i+\vec R_i)\cdot d\vec r_i>0$。

**约束完整 & 定常，实位移 $\subset$ 虚位移**，故 $\exists$ 特定虚位移 $\delta\vec r_i$，s.t. $\sum_i(\vec F_i+\vec R_i)\cdot\delta\vec r_i>0$。 理想约束 $\Rightarrow\sum_i\vec R_i\cdot\delta\vec r_i=0$ $\Rightarrow\sum_i\vec F_i\cdot\delta\vec r_i>0$，与条件 $\sum\vec F_i\cdot\delta\vec r_i=0$ 矛盾。故 $\sum\vec F_i\cdot\delta\vec r_i=0\Rightarrow$ 力平衡态。 $\square$

事实上：约束完整 & 定常 $\not\Leftrightarrow$ 实位移 $\subset$ 虚位移。

广义坐标表示（自由度 $f$）：

$$
Q_k=\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_k},\qquad \text{变为}\quad \sum_{k=1}^fQ_k\,\delta q_k=0 .
$$

若仅受理想、完整约束，则 $\delta q_k$ 相互独立：

$$
\sum_{k=1}^fQ_k\,\delta q_k=0\ \Leftrightarrow\ Q_k=0\quad\forall\,k=1,2,\dots,f
$$

## 1.6　Examples

**e.g. 1.**　求平衡位置。

![图 4](/posts/analytical-mechanics-note/fig_4.png)

二维；约束：3 $\to$ 自由度 1。广义坐标：$\theta$，$\sin\varphi=\dfrac{l}{2r}$。主动力：$\vec G_1$、$\vec G_2$，用 $\sum\vec F_i\cdot\delta\vec r_i=0$。考虑 $y$ 方向：

$$
y_1=r\cos(\theta-\varphi),\quad y_2=r\cos(\theta+\varphi);\qquad \delta y_1=-r\sin(\theta-\varphi)\,\delta\theta,\quad \delta y_2=-r\sin(\theta+\varphi)\,\delta\theta
$$

$$
\begin{aligned} \sum_i\vec F_i\cdot\delta\vec r_i&=m_1g\,\delta y_1+m_2g\,\delta y_2=-gr\big(m_1\sin(\theta-\varphi)+m_2\sin(\theta+\varphi)\big)\delta\theta=0\\ \Rightarrow\ \tan\theta&=\frac{m_1-m_2}{m_1+m_2}\tan\varphi \end{aligned}
$$

Q：如何求约束反力？需把约束力视为主动力，引入**对应虚位移**。

e.g. 质点受轻杆支持力：质点沿杆向虚位移 $\delta l$（杆变化 $\delta l$，$\theta$ 变化 $\delta\theta$，两者独立）。

$$
\begin{aligned} &\text{由 } \sin\varphi=l/2r\ \text{得}\quad \delta\varphi=\frac{\delta l}{2r\cos\varphi}\\ &y_1=r\cos(\theta+\varphi)\ \text{得}\quad \delta y_1=-r\sin(\theta+\varphi)(\delta\theta+\delta\varphi)\\ &\text{同理}\quad \delta y_2=r\sin(\varphi-\theta)(\delta\theta-\delta\varphi) \end{aligned}
$$

其他约束理想 $\Rightarrow$

$$
\begin{aligned} \delta W&=m_1g\,\delta y_1+m_2g\,\delta y_2+T\,\delta l\\ &=-gr\big[m_1\sin(\theta+\varphi)-m_2\sin(\varphi-\theta)\big]\delta\theta\\ &\quad-\Big\{\frac{gr}{\sqrt{4r^2-l^2}}\big[m_1\sin(\theta+\varphi)+m_2\sin(\varphi-\theta)\big]-T\Big\}\delta l=0 \end{aligned}
$$

$\delta\theta$、$\delta l$ 独立 $\Rightarrow$

$$
T=\frac{gr}{\sqrt{4r^2-l^2}}\big[m_1\sin(\theta+\varphi)+m_2\sin(\varphi-\theta)\big]=\frac{m_1m_2gl}{\sqrt{(m_1^2+m_2^2)r^2+(2r^2-l^2)m_1m_2}}
$$

求支持力 $N$ 时，$r_1$ 变动将改变 $\theta$、$\varphi$，重写约束方程，改为极坐标：

$$
x_1=r_1\sin\theta_1,\quad y_1=r_1\cos\theta_1;\qquad x_2=r_2\sin\theta_2,\quad y_2=r_2\cos\theta_2
$$

约束方程：

$$
(x_1-x_2)^2+(y_1-y_2)^2=l^2\qquad\text{或}\qquad r_1^2+r_2^2-2r_1r_2\cos(\theta_2-\theta_1)=l^2
$$

虚位移满足关系：

$$
\begin{aligned} &\delta y_1=\cos\theta_1\,\delta r_1-r_1\sin\theta_1\,\delta\theta_1,\qquad \delta y_2=\cos\theta_2\,\delta r_2-r_2\sin\theta_2\,\delta\theta_2\\ &[r_1-r_2\cos(\theta_2-\theta_1)]\,\delta r_1+[r_2-r_1\cos(\theta_2-\theta_1)]\,\delta r_2+r_1r_2\sin(\theta_2-\theta_1)(\delta\theta_2-\delta\theta_1)=0 \end{aligned}
$$

$$
\begin{aligned} \delta W={}&m_1g\,\delta y_1+m_2g\,\delta y_2-N_1\,\delta r_1-N_2\,\delta r_2\qquad\text{4 个虚位移仅有 3 个独立}\\ ={}&(m_1g\cos\theta_1-N_1)\,\delta r_1+(m_2g\cos\theta_2-N_2)\,\delta r_2-m_1gr_1\sin\theta_1\,\delta\theta_1-m_2gr_2\sin\theta_2\,\delta\theta_2\\ &+\lambda\Big([r_1-r_2\cos(\theta_2-\theta_1)]\,\delta r_1+[r_2-r_1\cos(\theta_2-\theta_1)]\,\delta r_2+r_1r_2\sin(\theta_2-\theta_1)(\delta\theta_2-\delta\theta_1)\Big) \end{aligned}
$$

引入 Lagrange 乘子 $\lambda$（取 $r_1=r_2=r$）：

$$
\begin{aligned} &-\big[m_1gr\sin\theta_1+\lambda r^2\sin(\theta_2-\theta_1)\big]\delta\theta_1-\big[m_2gr\sin\theta_2-\lambda r^2\sin(\theta_2-\theta_1)\big]\delta\theta_2\\ &+\big\{m_1g\cos\theta_1-N_1+\lambda r[1-\cos(\theta_2-\theta_1)]\big\}\delta r_1+\big\{m_2g\cos\theta_2-N_2+\lambda r[1-\cos(\theta_2-\theta_1)]\big\}\delta r_2=0 \end{aligned}
$$

可认为 4 个虚位移独立变化，对应系数均为 0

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

从（四）得

$$
N_1=\frac{m_1^2g+m_1m_2g}{\sqrt{m_1^2+m_2^2+2m_1m_2\cos2\varphi}},\qquad N_2=\frac{m_2^2g+m_1m_2g}{\sqrt{m_1^2+m_2^2+2m_1m_2\cos2\varphi}}
$$

**虚功原理求约束反力**：引入相应**虚位移**。

- 对多余约束方程，为保证虚位移独立性，应引入 Lagrange 乘子；

- 仅求**一小部分**约束反力，虚功原理方便。

e.g. 长为 $2l$ 匀质杆，置于半径 $R$ 半球，求平衡位形。

![图 5](/posts/analytical-mechanics-note/fig_5.png)

$$
y_c=(2R\cos\theta-l)\sin\theta,\qquad \delta y_c=(2R\cos2\theta-l\cos\theta)\,\delta\theta
$$

杆受重力为 $G$，$\delta W=G\,\delta y=0\Rightarrow\cos\theta_0=\dfrac{l+\sqrt{l^2+32R^2}}{8R}$。

验证

$$
\delta^2W=(l\sin\theta_0-4R\sin2\theta_0)(\delta\theta)^2=-\sqrt{l^2+32R^2}\,\sin\theta_0(\delta\theta)^2<0 ,
$$

稳定平衡。

要求有露出：$2l>2R\cos\theta_0\Rightarrow l\ge\sqrt{\tfrac23}\,R$。

$l< R$ 时，可对称置于球内，也为稳定平衡，$y_c'=-\sqrt{R^2-l^2}$。

比较 $y_c$ & $y_c'$，有 $\dfrac lR\ge\dfrac12\sqrt{157-15\sqrt{105}}\approx0.9077$ 时，第一种更稳定。

### 1.6.2　悬链问题

长 $a$、质量 $m$ 的杆 $n$ 个，末端：(1) 水平力 $P$；(2) 竖直光滑；(3) 固定。

![图 6](/posts/analytical-mechanics-note/fig_6.png)

第 $i$ 杆质心：

$$
x_i=a\Big(\sum_{j=1}^{i-1}\sin\theta_j+\frac12\sin\theta_i\Big),\qquad y_i=a\Big(\sum_{j=1}^{i-1}\cos\theta_j+\frac12\cos\theta_i\Big)
$$

重力虚功：

$$
\delta W_G=-mga\sum_{i=1}^n\Big(\sum_{j=1}^{i-1}\sin\theta_j\,\delta\theta_j+\sin\theta_i\frac{\delta\theta_i}{2}\Big)=-mga\sum_{i=1}^n\Big(n+\frac12-i\Big)\sin\theta_i\,\delta\theta_i
$$

(1)：

$$
\begin{aligned} &\delta W_P=P\cdot a\cdot\sum_{i=1}^n\cos\theta_i\,\delta\theta_i\\ \Rightarrow\ &\delta W=a\sum_{i=1}^n\Big(P\cos\theta_i-\Big(n+\frac12-i\Big)mg\sin\theta_i\Big)\delta\theta_i=0\\ \Rightarrow\ &\tan\theta_i=\frac{P}{mg\big(n+\frac12-i\big)} \end{aligned}
$$

(2)：引入理想约束 $a\sum_{i=1}^n\sin\theta_i-X=0$，对虚位移的限制：$\sum_{i=1}^n\cos\theta_i\,\delta\theta_i=0$

$$
\begin{aligned} \Rightarrow\ &\sum_{i=1}^n\Big[\lambda\cos\theta_i-mg\Big(n-i+\frac12\Big)\sin\theta_i\Big]\delta\theta_i=0\\ \Rightarrow\ &\tan\theta_i=\frac{\lambda}{\big(n-i+\frac12\big)mg} \end{aligned}
$$

（$\lambda$ 事实上为竖直杆提供的水平力）。代入约束方程：

$$
a\sum_{i=1}^n\frac{\lambda}{\sqrt{\lambda^2+m^2g^2\big(n-i+\frac12\big)^2}}=X\qquad\text{（可解出 }\lambda\text{）}
$$

$na>X$ 才有解。

\(3\) 新的两个约束：

$$
a\sum_{i=1}^n\sin\theta_i=X,\qquad a\sum_{i=1}^n\cos\theta_i=Y
$$

对虚位移限制：

$$
\sum_{i=1}^n\cos\theta_i\,\delta\theta_i=0,\qquad \sum_{i=1}^n\sin\theta_i\,\delta\theta_i=0
$$

此时引入 2 个 Lagrange 因子

$$
\begin{aligned} &\sum_{i=1}^n\Big\{\lambda_X\cos\theta_i-\Big[\lambda_Y+mg\Big(n-i+\frac12\Big)\Big]\sin\theta_i\Big\}\delta\theta_i=0\\ \Rightarrow\ &\tan\theta_i=\frac{\lambda_X}{\lambda_Y+mg\big(n-i+\frac12\big)} \end{aligned}
$$

$\lambda_X$、$\lambda_Y$ 满足

$$
\sum_{i=1}^n\frac{\lambda_X}{\sqrt{\lambda_X^2+\big(\lambda_Y+mg(n-i+\frac12)\big)^2}}=\frac Xa,\qquad \sum_{i=1}^n\frac{\lambda_Y+mg(n-i+\frac12)}{\sqrt{\lambda_X^2+\big(\lambda_Y+mg(n-i+\frac12)\big)^2}}=\frac Ya
$$

（有解条件 $\sqrt{X^2+Y^2}< na$）

极限情况，无限多短杆 $\longrightarrow$ 悬链问题。

e.g. 悬链线密度 $\rho$，求悬链曲线方程。

绳长不变：$dx^2+dy^2=ds^2$。假设首尾固定在 $(x_1,y_1)$、$(x_2,y_2)$，绳长 $s$。

$$
\text{约束方程}\qquad x_2-x_1=\int_0^s\sqrt{1-\Big(\frac{dy}{ds}\Big)^2}\,ds
$$

对 $y$ 取变分

$$
0=\int_0^s\frac{\big(\frac{dy}{ds}\big)\,\delta\big(\frac{dy}{ds}\big)}{\sqrt{1-\big(\frac{dy}{ds}\big)^2}}\,ds=0
$$

变分、求导相互独立：$\delta\Big(\dfrac{dy}{ds}\Big)=\dfrac{d\,\delta y}{ds}$。分部积分：

$$
\frac{\frac{dy}{ds}\cdot\delta y}{\sqrt{1-\big(\frac{dy}{ds}\big)^2}}\bigg|_0^s-\int_0^s\frac{d}{ds}\bigg\{\Big(\frac{dy}{ds}\Big)\Big/\sqrt{1-\Big(\frac{dy}{ds}\Big)^2}\bigg\}\delta y\,ds=0
$$

悬链首尾固定 $\delta y|_s=\delta y|_0=0$

$$
\Rightarrow\quad \int_0^s\frac{d}{ds}\bigg\{\Big(\frac{dy}{ds}\Big)\Big/\sqrt{1-\Big(\frac{dy}{ds}\Big)^2}\bigg\}\delta y\,ds=0
$$

由于 $\sqrt{1-\big(\frac{dy}{ds}\big)^2}=\dfrac{dx}{ds}$，以及 $\dfrac{d}{ds}=\dfrac{dx}{ds}\dfrac{d}{dx}=\dfrac{1}{\sqrt{1+\big(\frac{dy}{dx}\big)^2}}\dfrac{d}{dx}$，化简：

$$
\int_0^s\frac{1}{\sqrt{1+\big(\frac{dy}{dx}\big)^2}}\frac{d^2y}{dx^2}\,\delta y\,ds=0\qquad\text{}\Leftarrow\text{ 约束方程}
$$

主动力：重力。虚功

$$
\delta W=\int_0^s\rho g\,\delta y\,ds=0
$$

引入 Lagrange 乘子

$$
\Rightarrow\quad \int_0^s\bigg(\rho g-\lambda\frac{\frac{d^2y}{dx^2}}{\sqrt{1+\big(\frac{dy}{dx}\big)^2}}\bigg)ds\,\delta y=0
$$

令 $a=\lambda/\rho g$，则

$$
\frac{d^2y}{dx^2}\Big/\sqrt{1+\Big(\frac{dy}{dx}\Big)^2}=\frac1a
$$

积分

$$
\sinh^{-1}\Big(\frac{dy}{dx}\Big)=\frac xa,\qquad \frac{dy}{dx}=\sinh\Big(\frac xa\Big)\quad\Rightarrow\quad y=a\cosh\Big(\frac xa\Big)
$$

此处改变了原点纵坐标。

## Chapter 2.　Lagrange Equation

### 2.1　d’Alembert–Lagrange Principle

虚功 $\Rightarrow$ 静力学。Q：动力学？

$\vec F_i$、$\vec R_i$：$i$ 质点受主动力、约束力。牛 2：$\vec F_i+\vec R_i=m_i\ddot{\vec r}_i$。引入**惯性力** $\vec I_i=-m_i\ddot{\vec r}_i$：

$$
\vec F_i+\vec R_i+\vec I_i=0\qquad\text{d'Alembert 原理}
$$

现在结合 d’Alembert & Virtual Work。

> **【Thm（d’Alembert–Lagrange Principle）】**
>
> 理想约束（$\sum_i\vec R_i\cdot\delta\vec r_i=0$）下，可能的真实运动满足：主动力、惯性力虚功为 0
> 
> $$\sum_i(\vec F_i+\vec I_i)\cdot\delta\vec r_i=0,\qquad \vec I_i=-m_i\ddot{\vec r}_i$$
>

e.g. (1) 光滑；(2) 球半径 $r$，纯滚。

![图 7](/posts/analytical-mechanics-note/fig_7.png)

广义坐标：$(X,d)$。

$$
x=X-d\cos\theta,\quad y=d\sin\theta;\qquad \delta x=\delta X-\cos\theta\,\delta d,\quad \delta y=\sin\theta\,\delta d
$$

加速度：

$$
\ddot x=\ddot X-\cos\theta\,\ddot d=-a+a'\cos\theta,\qquad \ddot y=\ddot d\sin\theta=-a'\sin\theta
$$

d’Alembert Principle：

$$
\begin{aligned} &-M\ddot X\,\delta X-m\ddot x\,\delta x-m(\ddot y+g)\,\delta y=0\\ \Rightarrow\ &\big[(M+m)a-ma'\cos\theta\big]\delta X+(ma'-ma\cos\theta-mg\sin\theta)\,\delta d=0 \end{aligned}
$$

$\delta X$、$\delta d$ 独立

$$
\Rightarrow\ \begin{cases}(M+m)a=ma'\cos\theta\\ ma'-ma\cos\theta=mg\sin\theta\end{cases}\qquad\Rightarrow\ a'=\frac{(M+m)g\sin\theta}{M+m\sin^2\theta}
$$

换为小球（为表述纯滚约束，引入 $\varphi$ 坐标），新约束 $d=r\varphi$，$\ddot d=r\ddot\varphi$。

再引入惯性力矩 $I_R=-\frac25mr^2\ddot\varphi$：

$$
\begin{aligned} &\delta W_R=I_R\,\delta\varphi=-\frac25m\ddot d\,\delta d=\frac25ma'\,\delta d\\ \Rightarrow\ &a'=\frac{(M+m)g\sin\theta}{M+m\sin^2\theta+\frac25(M+m)} \end{aligned}
$$

求滑块对斜面的正压力：引入法向移动 $s$，$s=X\sin\theta$，$\delta s=\sin\theta\,\delta X$。

![图 8](/posts/analytical-mechanics-note/fig_8.png)

\(1\) 光滑：

$$
\begin{aligned} &\delta W_N=-N\sin\theta\,\delta X\\ &\text{对 } M:\quad \delta W_N+\delta W_I=-N\sin\theta\,\delta X-M\ddot X\,\delta X=0\\ &N=\frac{Ma}{\sin\theta}=\frac{mMg\cos\theta}{M+m\sin^2\theta} \end{aligned}
$$

**(2) 粗糙**　求正压力？$d=r\varphi$，$\ddot d=-a'=r\ddot\varphi$。对 $m$：

$$
\begin{aligned} \delta W_f&=f(\delta d-\cos\theta\,\delta X)\\ \delta W_G&=-mg\sin\theta\,\delta d\\ \delta W_N&=N\cdot\delta X\sin\theta\\ \delta W_I&=m(a-a'\cos\theta)(\delta X-\delta d\cos\theta)+ma'\sin\theta(\delta d\sin\theta)-\frac25mr^2\ddot\varphi\,\delta\varphi\\ &\qquad\Big(-\frac25mr^2\ddot\varphi\,\delta\varphi=\frac25ma'\,\delta d\Big)\\ \delta W_\tau&=-fr\,\delta\varphi\qquad(=-f\,\delta d) \end{aligned}
$$

$$
\begin{aligned} \delta W={}&\big(-f\cos\theta+N\sin\theta+m(a-a'\cos\theta)\big)\delta X\\ &+\Big(-mg\sin\theta-m(a-a'\cos\theta)\cos\theta+ma'\sin^2\theta+\frac25ma'\Big)\delta d \end{aligned}
$$

e.g. $y=f(x)$ 曲线，$x\ge0$，绕 $y$ 以 $\omega$ 转，质点在其上可无摩擦滑动，求动力学方程。

三维坐标：$x=r\cos\omega t$，$y=r\sin\omega t$，$z=f(r)$；自由度 1，广义坐标 $r$。

$$
\text{虚位移}\quad \delta x=\cos\omega t\,\delta r,\quad \delta y=\sin\omega t\,\delta r,\quad \delta z=\frac{df}{dr}\delta r
$$

$$
\text{加速度}\quad \begin{aligned} \ddot x&=-\omega^2r\cos\omega t-2\omega\dot r\sin\omega t+\ddot r\cos\omega t\\ \ddot y&=-\omega^2r\sin\omega t+2\omega\dot r\cos\omega t+\ddot r\sin\omega t\\ \ddot z&=\frac{df}{dr}\ddot r+\frac{d^2f}{dr^2}\dot r^2 \end{aligned}
$$

主动力：**重力**；**约束理想**。

$$
\begin{aligned} \text{d'Alembert}\ \Rightarrow\ \delta W&=\delta W_G+\delta W_I=-m\big(\ddot x\,\delta x+\ddot y\,\delta y+(\ddot z+g)\,\delta z\big)=0\\ \Rightarrow\ &\Big\{\Big(1+\Big(\frac{df}{dr}\Big)^2\Big)\ddot r+\frac{d^2f}{dr^2}\frac{df}{dr}\dot r^2-\omega^2r+g\frac{df}{dr}\Big\}\delta r=0 \end{aligned}
$$

动力学方程：

$$
\Big[1+\Big(\frac{df}{dr}\Big)^2\Big]\ddot r+\frac{d^2f}{dr^2}\frac{df}{dr}\dot r^2-\omega^2r+g\frac{df}{dr}=0
$$

$$
\text{或}\quad \frac12\frac{d}{dr}\Big\{\Big[1+\Big(\frac{df}{dr}\Big)^2\Big]\dot r^2\Big\}-\omega^2r+g\frac{df}{dr}=0
$$

平衡位置满足 $\dfrac{df}{dr}=\dfrac{\omega^2}{g}r$。对 $r$ 积分得（动力学方程）

$$
\frac12\Big[1+\Big(\frac{df}{dr}\Big)^2\Big]\dot r^2-\frac12\omega^2r^2+gf=C ,
$$

$\frac12\big[1+(f'(r))^2\big]\dot r^2-\frac12\omega^2r^2+gf(r)$ 为守恒量。

### 2.2　拉格朗日方程

系统受完整约束，自由度 $<$ 位置坐标数 $\Rightarrow$ 将达朗贝尔–拉格朗日方程变为广义坐标形式：

$$
\delta\vec r_i=\sum_k\frac{\partial \vec r_i}{\partial q_k}\delta q_k\qquad(i=1,2,3,\dots,N)\qquad(*)
$$

Review：d’Alembert —— 完整约束（约束力虚功为 0）下，主动力 + 惯性力虚功为 0（牛二）：

$$
\sum_i(\vec F_i-m_i\ddot{\vec r}_i)\cdot\delta\vec r_i=0
$$

代入 $(*)$ 得

$$
\sum_k\Big(\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_k}-\sum_im_i\ddot{\vec r}_i\cdot\frac{\partial \vec r_i}{\partial q_k}\Big)\delta q_k=0
$$

广义坐标数 = 自由度

$$
\to\quad \underbrace{\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_k}}_{\text{广义力}}-\sum_im_i\ddot{\vec r}_i\cdot\frac{\partial \vec r_i}{\partial q_k}\equiv0\qquad\forall\,k=1,2,\dots,f
$$

$$
Q_k=\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_k}
$$

$k$ 坐标广义力 = 第 $i$ 个力 $\cdot$ 第 $i$ 力位移 / $\Delta q_k$ 微小变化。

分部：

$$
\ddot{\vec r}_i\cdot\frac{\partial \vec r_i}{\partial q_k}=\frac{d}{dt}\Big(\dot{\vec r}_i\cdot\frac{\partial \vec r_i}{\partial q_k}\Big)-\dot{\vec r}_i\cdot\frac{d}{dt}\Big(\frac{\partial \vec r_i}{\partial q_k}\Big)
$$

Review 经典 Lagrange 关系：

$$
\frac{\partial \dot{\vec r}_i}{\partial \dot q_k}=\frac{\partial \vec r_i}{\partial q_k},\qquad \frac{d}{dt}\Big(\frac{\partial \vec r_i}{\partial q_k}\Big)=\frac{\partial \dot{\vec r}_i}{\partial q_k}
$$

![图 43](/posts/analytical-mechanics-note/fig_43.png)

动能 $T=\sum_i\frac12m_i\dot{\vec r}_i^{\,2}$，代回得

$$
Q_k=\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)-\frac{\partial T}{\partial q_k}
$$

> **【Def（第二类 Lagrange Equation）】**
> 
> $$\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)-\frac{\partial T}{\partial q_k}=Q_k$$
>
> Euler 算子 $\hat E_k=\dfrac{d}{dt}\frac{\partial }{\partial \dot q_k}-\frac{\partial }{\partial q_k}$，方程 $\hat E_k(T)=Q_k$。
>

若系统还存在理想、**非完整约束**（$\sum\vec R_i\cdot\delta\vec r_i\neq0$）的线性微分约束：Lagrange 乘子法，把约束反力纳入广义力

$$
\hat E_k(T)=Q_k+\sum_j\lambda_jB_{jk}
$$

动能引入：标量，仅含对坐标、时间一阶导。

### 2.3　动能的结构

经典尼尔森关系

$$
\frac{\partial \ddot q_i}{\partial \ddot q'_j}=\frac{\partial q_i}{\partial q'_j},\qquad \frac{\partial \ddot q_i}{\partial \dot q'_j}=2\frac{\partial \dot q_i}{\partial q'_j}
$$

得尼尔森方程

$$
\frac{\partial \dot T}{\partial \dot q_k}-2\frac{\partial T}{\partial q_k}=Q_k
$$

![图 44](/posts/analytical-mechanics-note/fig_44.png)

$$
\Downarrow
$$

$$
Q_k=\sum_im_i\ddot{\vec r}_i\cdot\frac{\partial \vec r_i}{\partial q_k}=\frac{\partial \dot T}{\partial \dot q_k}-2\frac{\partial T}{\partial q_k}
$$

$$
Q_k=\hat N_k[T],\qquad \hat N_k=\frac{\partial }{\partial \dot q_k}\frac{d}{dt}-2\frac{\partial }{\partial q_k};\qquad \hat E_k=\frac{d}{dt}\frac{\partial }{\partial \dot q_k}-\frac{\partial }{\partial q_k}
$$

$T=\frac12\sum_im_i\dot{\vec r}_i\cdot\dot{\vec r}_i$ 为质点速度齐二次式，但未必为广义速度的齐二次式：

$$
\begin{aligned} \dot{\vec r}_i&=\frac{d}{dt}(\vec r_i),\qquad \vec r_i=\vec r_i(q,t)\ \Rightarrow\ \dot{\vec r}_i=\dot{\vec r}_i(q,\dot q,t)\\ &=\sum_{k=1}^f\frac{\partial \vec r_i}{\partial q_k}\dot q_k+\frac{\partial \vec r_i}{\partial t}(q,t) \end{aligned}
$$

$T=\frac12m\dot{\vec r}_i^{\,2}$

$$
\begin{aligned} \Rightarrow\ T=T(q,\dot q,t)={}&\frac12\sum_im_i\frac{\partial \vec r_i}{\partial t}\cdot\frac{\partial \vec r_i}{\partial t} +\frac12\sum_i\sum_{k=1}^f\sum_{l=1}^fm_i\frac{\partial \vec r_i}{\partial q_k}\cdot\frac{\partial \vec r_i}{\partial q_l}\dot q_k\dot q_l\\ &+\sum_im_i\sum_{k=1}^f\Big(\frac{\partial \vec r_i}{\partial q_k}\cdot\frac{\partial \vec r_i}{\partial t}\Big)\dot q_k \end{aligned}
$$

广义坐标下动能表达式：

$$
\begin{aligned} T&=T_0+T_1+T_2\\ T_0&=\frac12\sum_im_i\frac{\partial \vec r_i}{\partial t}\cdot\frac{\partial \vec r_i}{\partial t}\\ T_1&=\sum_im_i\sum_{k=1}^f\Big(\frac{\partial \vec r_i}{\partial q_k}\cdot\frac{\partial \vec r_i}{\partial t}\Big)\dot q_k\\ T_2&=\frac12\sum_i\sum_{k=1}^f\sum_{l=1}^fm_i\frac{\partial \vec r_i}{\partial q_k}\cdot\frac{\partial \vec r_i}{\partial q_l}\dot q_k\dot q_l \end{aligned}
$$

> **【Def（稳定系统）】**
>
> 若 $T_0=T_1=0$，则系统是**稳定**的（$\vec r_i$ 与 $t$ 无关）；否则不稳定。若不稳定 & $T$ 不明显依赖于时间 $\Rightarrow$ 半不稳定。

易得

$$
\sum_{k=1}^f\dot q_k\frac{\partial T}{\partial \dot q_k}=2T_2+T_1
$$

旁注：

$$
\begin{aligned} \dot q_k\frac{\partial T}{\partial \dot q_k}&=\sum_im\dot{\vec r}_i\cdot\frac{\partial \dot{\vec r}_i}{\partial \dot q_k}\dot q_k =\sum_im_i\sum_l\Big(\frac{\partial \vec r_i}{\partial q_l}\dot q_l+\frac{\partial \vec r_i}{\partial t}\Big)\cdot\Big(\frac{\partial \vec r_i}{\partial q_k}\dot q_k\Big) \end{aligned}
$$

若系统稳定 $T_1=0$，then

$$
\sum_{k=1}^f\dot q_k\frac{\partial T}{\partial \dot q_k}=2T
$$

对于用质点速度 $\dot{\vec r}_i$ 描述的动能

$$
\sum_{i=1}^N\dot{\vec r}_i\cdot\frac{\partial T}{\partial \dot{\vec r}_i}=2T
$$

### 2.4　有势系统的 Lagrange Equation

> **【Def（有势系统）】**
>
> **有势力**（potential force）：$\vec F=-\nabla V$。

理想完整约束 & 主动力为有势力，广义力：

$$
Q_k=\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_k}=-\sum_i\frac{\partial V_i}{\partial \vec r_i}\cdot\frac{\partial \vec r_i}{\partial q_k}=-\sum_i\frac{\partial V_i}{\partial q_k}
$$

$$
V(q,t)\equiv\sum_iV_i(\vec r_i(q,t))\qquad\text{仅与位置 }q\text{ 有关}
$$

then 广义力 $Q_k=-\dfrac{\partial V}{\partial q_k}$。

> **【Def（Lagrangian）】**
> 
> $$L=T-V$$
>

> **【Def（Euler–Lagrange Equation）】**
> 
> $$\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)-\frac{\partial T}{\partial q_k}=Q_k\quad\Longrightarrow\quad \frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)-\frac{\partial L}{\partial q_k}=0,\qquad \hat E_k(L)=0$$
>
> 理想完整约束 & 保守系统。
>

**有些非保守力**：$\hat E_k(L)=Q_{\text{非}k}$。

e.g. RLC 电路：

![图 9](/posts/analytical-mechanics-note/fig_9.png)

$$
V=\frac{Q^2}{2C},\qquad T=\frac{LI^2}{2}=\frac{L\dot Q^2}{2},\qquad \mathcal Q=-R\dot Q+\varepsilon\quad\text{（广义力）}
$$

$$
\begin{aligned} \Rightarrow\ &\text{Lagrangian}=T-V=\frac12L\dot Q^2-\frac12\frac{Q^2}{C}\\ &\hat E(\mathcal L)=\mathcal Q\ \Rightarrow\ \frac{d}{dt}(L\dot Q)+\frac QC=-R\dot Q+\varepsilon\\ \Rightarrow\ &\ddot Q+\frac RL\dot Q+\frac{Q}{LC}=\frac{\varepsilon}{L} \end{aligned}
$$

### 2.5　Lagrange Equation 形式不变性

观察

$$
\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)-\frac{\partial L}{\partial q_k}=Q_k\qquad(k=1,2,\dots,f)
$$

Lagrangian 不唯一：

$$
L'=L+\frac{d}{dt}\Phi(q,t),\qquad \text{$\phi(q,\dot q,t)=\frac{d}{dt}\Phi(q,t)$，$\Phi(q,t)$ 为任意二阶可微函数}
$$

则 $\dfrac{d}{dt}\Big(\frac{\partial L'}{\partial \dot q_k}\Big)-\frac{\partial L'}{\partial q_k}=Q_k$ 同样成立。有

$$
\frac{d}{dt}\frac{\partial \phi}{\partial \dot q_k}-\frac{\partial \phi}{\partial q_k}=0\qquad\forall\,k
$$

由 $\phi=\frac{d}{dt}\Phi(q,t)=\sum_{k=1}^f\frac{\partial \Phi}{\partial q_k}\dot q_k+\frac{\partial \Phi}{\partial t}$ 得 $\phi$ 对 $\dot q_k$ 的依赖**线性**

$$
\Downarrow\qquad \frac{\partial }{\partial \dot q_l}\Big(\frac{\partial \phi}{\partial \dot q_k}\Big)=0\qquad\text{不然 }\frac{\partial \phi}{\partial \dot q_k}\text{ 与广义速度有关}
$$

系统运动 $\overset{\text{决定}}{\Longleftarrow}$ Lagrange 方程。在轨迹未知时，$\ddot q$ 可独立于 $q$、$\dot q$。 故要等式恒成立，$\frac{d}{dt}\frac{\partial \phi}{\partial \dot q_k}-\frac{\partial \phi}{\partial q_k}=0$ 式中不能有 $\ddot q$：

$$
\phi=\sum_{l=1}^f\frac{\partial \Phi}{\partial q_l}\dot q_l+\frac{\partial \Phi}{\partial t},\qquad \phi_k=\frac{\partial \Phi}{\partial q_k},\quad \phi_0=\frac{\partial \Phi}{\partial t}
$$

![图 45](/posts/analytical-mechanics-note/fig_45.png)

则

$$
\frac{\partial^2\Phi}{\partial q_l\partial q_k}=\frac{\partial^2\Phi}{\partial q_k\partial q_l},\qquad \frac{\partial^2\Phi}{\partial t\partial q_k}=\frac{\partial^2\Phi}{\partial q_k\partial t}
$$

$\phi$ 写为 1-形式

$$
\omega=\phi\,dt=\sum_{k=1}^f\phi_k\,dq_k+\phi_0\,dt
$$

若 $\omega$ 为全微分，必有 $\omega\wedge d\omega=0$。而 $\omega=\phi\,dt$ 任意 $\Rightarrow$

$$
d\omega=\frac12\sum_{k=1}^f\sum_{l=1}^f\Big(\frac{\partial \phi_k}{\partial q_l}-\frac{\partial \phi_l}{\partial q_k}\Big)dq_l\wedge dq_k+\sum_{k=1}^f\Big(\frac{\partial \phi_k}{\partial t}-\frac{\partial \phi_0}{\partial q_k}\Big)dt\wedge dq_k
$$

坐标变换 $q'=q'(q,t)$（Jacobi $\big|\frac{\partial q'}{\partial q}\big|\neq0$），**点变换**。

$$
L'(q',\dot q',t)=L\big(q(q',t),\dot q(q',\dot q',t),t\big)\qquad\text{Q：是否满足 Lagrange？}
$$

广义速度变换：

$$
\dot q_k=\sum_{l=1}^f\frac{\partial q_k}{\partial q'_l}\dot q'_l+\frac{\partial q_k}{\partial t},\qquad \dot q'_k=\sum_{l=1}^f\frac{\partial q'_k}{\partial q_l}\dot q_l+\frac{\partial q'_k}{\partial t}
$$

Q：是否满足 $\dfrac{d}{dt}\Big(\frac{\partial L'}{\partial \dot q'_k}\Big)-\frac{\partial L'}{\partial q'_k}=Q'_k$？

![图 46](/posts/analytical-mechanics-note/fig_46.png)

$$
Q'_k=\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q'_k}=\sum_{l=1}^f\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_l}\frac{\partial q_l}{\partial q'_k}=\sum_{l=1}^fQ_l\frac{\partial q_l}{\partial q'_k}
$$

则

$$
\frac{d}{dt}\Big(\frac{\partial L'}{\partial \dot q'_k}\Big)-\frac{\partial L'}{\partial q'_k}=\sum_{l=1}^f\Big(\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_l}\Big)-\frac{\partial L}{\partial q_l}\Big)\frac{\partial q_l}{\partial q'_k}=\sum_{l=1}^fQ_l\frac{\partial q_l}{\partial q'_k}\qquad\text{Q.E.D.}
$$

故**坐标变换** $q'=q'(q,t)$ 后，Lagrangian：

$$
L'(q',\dot q',t)=L\big(q(q',t),\dot q(q',\dot q',t),t\big)
$$

考虑一种特殊变换：

$$
\left.\begin{aligned}&\text{质量}\to\mu\\&\text{时间}\to\tau\\&\text{距离}\to\lambda\end{aligned}\right\}\ \text{倍}\qquad\text{标度变换}
$$

$$
T=\mu\lambda^2\tau^{-2}\,T'\qquad\text{动能}
$$

若势能有齐次结构 $V=\mu^p\lambda^q\tau^r\,V'$，且有

$$
\mu\lambda^2\tau^{-2}=\mu^p\lambda^q\tau^r,\qquad\text{即}\quad \mu^{p-1}\lambda^{q-2}\tau^{r+2}=1 ,
$$

则 $L'=T'-V'$ 形式上仅差一个 $C=\mu\lambda^2\tau^{-2}=\mu^p\lambda^q\tau^r$ 的常数。

为能用 Lagrange Equation，要求：约束理想完整，主动力为有势力；then 两系统 Lagrange 方程形式相同。

标度变换使运动轨道按比例变为另一条轨道。

对于行星绕日运动（太阳质量不变）：$p=1$，$q=-1$，$r=0$

$$
\Rightarrow\ \text{要求}\ \mu^{p-1}\lambda^{q-2}\tau^{r+2}=1,\quad\text{故}\ \tau^2=\lambda^3,\qquad \frac{\text{周期}^2}{\text{尺度}^3}=\text{常数}
$$

对于谐振子体系：$p=0$，$q=2$，$r=0$

$$
\Rightarrow\ \mu=\tau^2,\quad\text{故}\ \frac{\text{质量}}{\text{周期}^2}=\text{常数}
$$

### 2.6　系统的能量

理想完整约束：$T=\frac12\sum_im_i\dot{\vec r}_i^{\,2}$；主动力有势：$V=V(\vec r,t)$。

> **【Def（动量、系统能量）】**
>
> 第 $i$ 质点动量 $\vec p_i=m_i\dot{\vec r}_i=\frac{\partial T}{\partial \dot{\vec r}_i}=\frac{\partial L}{\partial \dot{\vec r}_i}$，有 $\sum_i\dot{\vec r}_i\cdot\vec p_i=\sum_im_i\dot{\vec r}_i^{\,2}=2T$。
>
> 系统能量
> 
> $$E=\sum_i\dot{\vec r}_i\cdot\vec p_i-L=T+V$$
>

易得

![图 47](/posts/analytical-mechanics-note/fig_47.png)

若 $V=V(\vec r)$ 不显含时间，则能量守恒（保守系统）。

此讨论对广义坐标仍成立：

$$
p_k=\frac{\partial L}{\partial \dot q_k}\qquad\text{广义动量}
$$

但用广义坐标 $\{q_k\}$ 表述时，$T$ 不一定为 $\dot q$ 的齐二次式，$V$ 可能还含 $\dot q_k$。

$E$（实际为 Hamilton）也不一定为 $T+V$。

**位力定理**：

$$
\frac{d}{dt}\Big(\sum_i\vec r_i\cdot\vec p_i\Big)=\sum_i\dot{\vec p}_i\cdot\vec r_i+\sum_i\dot{\vec r}_i\cdot\vec p_i=-\sum_i\frac{\partial V}{\partial \vec r_i}\cdot\vec r_i+2T
$$

令

$$
\overline G=\lim_{\tau\to\infty}\frac1\tau\int_0^\tau G(t)\,dt\qquad\text{}G\text{ 的时间平均}
$$

$$
\Rightarrow\quad \overline{\frac{d}{dt}\Big(\sum_i\vec r_i\cdot\vec p_i\Big)}=\lim_{\tau\to\infty}\frac1\tau\sum_i\vec r_i\cdot\vec p_i\Big|_0^\tau
$$

由于 $\vec r_i\cdot\vec p_i$ 有界，故

$$
\overline{\frac{d}{dt}\Big(\sum_i\vec r_i\cdot\vec p_i\Big)}=0
$$

> **【位力定理】**
> 
> $$2\overline T=\overline{\sum_i\frac{\partial V}{\partial \vec r_i}\cdot\vec r_i}$$
>
> 若 $V$ 为 $\vec r_i$ 的齐 $K$ 次式 $V\propto r_i^K$，then $2\overline T=K\overline V$。
>

谐振子 $K=2$；引力势 $K=-1$。

e.g. 太阳平均温度估计：

$$
\underset{\text{动能}}{\overline T}=\frac32Nk_B\underset{\text{开尔文温度}}{\mathcal T}
$$

$$
\Rightarrow\quad \overline T\sim-\frac{\overline V}{2}\sim\frac{GM^2}{3Nk_BR}\sim\frac{GM_{\text{sun}}m_{\text{molecule}}}{3k_BR}\sim10^7\,\mathrm K
$$

### 2.7　广义势函数

我们得到 Euler–Lagrange 方程时，用了 $V$ 仅与 $q$ 有关：$\frac{\partial V}{\partial \dot q_k}=0$。

若广义力与广义速度 $\dot q$ 有关，有可能存在满足

$$
Q_k=\frac{d}{dt}\Big(\frac{\partial V}{\partial \dot q_k}\Big)-\frac{\partial V}{\partial q_k}
$$

的 $V=V(q,\dot q,t)$。这样的势函数称为**广义势函数**（generalized potential），对应广义力为广义有势力。

满足的广义力 $Q_k$ 和 $V$ 仅能为 $\dot q$ 的线性函数，否则 $Q_k$ 与加速度有关：

$$
\underset{k\times1}{\vec Q}\,dt=\underset{k\times(k+1)}{\hat Q}\underset{(k+1)\times1}{\begin{pmatrix}d\vec q\\ dt\end{pmatrix}}
$$

假设

$$
Q_k(q,\dot q,t)=\sum_{l=1}^fQ_{kl}(q,t)\,\dot q_l+Q_{k0}(q,t)
$$

类似地，广义势可表达为

$$
V(q,\dot q,t)=\sum_{l=1}^fV_l(q,t)\,\dot q_l+V_0(q,t)
$$

$$
\begin{aligned} Q_k&=\frac{d}{dt}\Big(\frac{\partial V}{\partial \dot q_k}\Big)-\frac{\partial V}{\partial q_k} =\frac{d}{dt}V_k-\sum_{l=1}^f\frac{\partial V_l}{\partial q_k}\dot q_l-\frac{\partial V_0}{\partial q_k}\\ &=\sum_{l=1}^f\Big(\frac{\partial V_k}{\partial q_l}-\frac{\partial V_l}{\partial q_k}\Big)\dot q_l+\Big(\frac{\partial V_k}{\partial t}-\frac{\partial V_0}{\partial q_k}\Big) \end{aligned}
$$

二者之间关系：

$$
Q_{kl}=\frac{\partial V_k}{\partial q_l}-\frac{\partial V_l}{\partial q_k},\qquad Q_{k0}=\frac{\partial V_k}{\partial t}-\frac{\partial V_0}{\partial q_k}
$$

把 $V$ 改写为 1-形式

$$
\begin{aligned} \omega&=\sum_{k=1}^fV_k\,dq_k+V_0\,dt\\ d\omega&=\frac12\sum_{k=1}^f\sum_{l=1}^f\Big(\frac{\partial V_k}{\partial q_l}-\frac{\partial V_l}{\partial q_k}\Big)dq_l\wedge dq_k+\sum_{k=1}^f\Big(\frac{\partial V_k}{\partial t}-\frac{\partial V_0}{\partial q_k}\Big)dt\wedge dq_k\\ &=\frac12\sum_{k=1}^f\sum_{l=1}^fQ_{kl}\,dq_l\wedge dq_k+\sum_{k=1}^fQ_{k0}\,dt\wedge dq_k \end{aligned}
$$

> **【定理（广义力有势的条件）】**
>
> $\forall\,k,l$ 有
> 
> $$\begin{aligned} &Q_{kl}=-Q_{lk}\qquad\text{或}\qquad \frac{\partial Q_k}{\partial \dot q_l}=-\frac{\partial Q_l}{\partial \dot q_k}\\ &\frac{\partial Q_{k0}}{\partial q_l}-\frac{\partial Q_{l0}}{\partial q_k}=\frac{\partial Q_{kl}}{\partial t}\qquad\text{或}\qquad \frac{\partial Q_k}{\partial q_l}-\frac{\partial Q_l}{\partial q_k}=\frac{d}{dt}\Big(\frac{\partial Q_k}{\partial \dot q_l}\Big) \end{aligned}$$
>

- 广义力分量 $Q_k$ 当中必不含 $\dot q_k$ 的项，即与速度相关的广义力垂直于运动方向；

- 若广义力不显含时间，$\frac{\partial Q_{k0}}{\partial q_l}=\frac{\partial Q_{l0}}{\partial q_k}$；

- 广义势函数表达不唯一，一种表达：

$$
V(q,\dot q,t)=-\sum_{k=1}^fq_k\int_0^1Q_k(\tau q,\tau\dot q,t)\,d\tau
$$

e.g. 某自由度为 2 的系统：$Q_x=\dot y$，$Q_y=1-\dot x$。这组力满足

$$
\begin{pmatrix}Q_x\\ Q_y\end{pmatrix}dt=\begin{pmatrix}0&1&0\\ -1&0&1\end{pmatrix}\begin{pmatrix}dx\\ dy\\ dt\end{pmatrix}
$$

左边 $2\times2$ 部分反对称；且满足 $\frac{\partial Q_{k0}}{\partial q_l}-\frac{\partial Q_{l0}}{\partial q_k}=\frac{\partial Q_{kl}}{\partial t}$。then

$$
V(x,y;\dot x,\dot y;t)=\frac12(\dot xy-x\dot y)-y\qquad\text{或}\qquad V(x,y;\dot x,\dot y;t)=\dot xy+\dot yt
$$

e.g. Lorentz Force：

$$
\vec f=q(\vec E+\vec v\times\vec B)\qquad\text{}Q_{ij}=B_k\varepsilon_{ijk}\text{}
$$

分量

$$
\begin{aligned} f_x&=qE_x+q(B_zv_y-B_yv_z)\\ f_y&=qE_y+q(B_xv_z-B_zv_x)\\ f_z&=qE_z+q(B_yv_x-B_xv_y) \end{aligned} \qquad \begin{pmatrix}f_x\\ f_y\\ f_z\end{pmatrix}dt=q\begin{pmatrix}0&B_z&-B_y&E_x\\ -B_z&0&B_x&E_y\\ B_y&-B_x&0&E_z\end{pmatrix}\begin{pmatrix}dx\\ dy\\ dz\\ dt\end{pmatrix}
$$

（左边 $3\times3$ 部分 Antisymmetric）再利用 $\vec B=\nabla\times\vec A$，$\vec E=-\nabla\phi-\frac{\partial \vec A}{\partial t}$，以及

$$
Q_{kl}=\frac{\partial V_k}{\partial q_l}-\frac{\partial V_l}{\partial q_k},\qquad Q_{k0}=\frac{\partial V_k}{\partial t}-\frac{\partial V_0}{\partial q_k} ,
$$

得

> **【Lorentz 力的广义势】**
> 
> $$V=q\phi-q\vec v\cdot\vec A$$
>

![图 48](/posts/analytical-mechanics-note/fig_48.png)

### 2.8　Gauss 最小约束原理（拘束原理）

$$
\begin{aligned} &\text{牛顿方程}\ \Rightarrow\ \text{指出运动如何发生}\\ &\text{达朗贝尔}\ \Rightarrow\ \text{指出各种可能发生的运动中实际发生的}\ \Rightarrow\ \text{变分原理} \end{aligned}
$$

在广义坐标、广义速度张成的状态空间中，d’Alembert Thm 给出的是**给定状态下状态的改变**。

![图 10](/posts/analytical-mechanics-note/fig_10.png)

引入另一种形式的原理：C. F. Gauss 最小拘束原理。

> **【Def（高斯约束）】**
>
> $N$ 质点系统，若 $i$ 个质点受力 $\vec F_i$，定义
> 
> $$Z=\frac12\sum_i\frac1{m_i}(m_i\ddot{\vec r}_i-\vec F_i)^2$$
>
> 为系统的约束。
>

> **【Thm（Gauss 最小拘束）】**
>
> 对一定时刻的确定运动而言（位形 & 速度信息），**运动状态**实际变化使约束 $Z$ 取极小。

对 $Z$ 变分

$$
\delta Z=\sum_i(m_i\ddot{\vec r}_i-\vec F_i)\cdot\delta\ddot{\vec r}_i+\frac12\sum_im_i(\delta\ddot{\vec r}_i)^2
$$

$\delta\ddot{\vec r}_i$ 为独立的变分，不是由于位矢、速度变化而引起的。极小则 $\Rightarrow m_i\ddot{\vec r}_i-\vec F_i=0$；二阶变分为正 $\Rightarrow$ 极小值。故与牛二等价。

引入约束后便不独立（$\vec F_i$ 为主动力）。

$N$ 质点受 $n$ 约束 $\Phi_j(\vec r,\dot{\vec r},t)=0$（$j=1,2,\dots,n$）：

$$
\text{约束方程}\ \xrightarrow{\ d/dt\ }\ \sum_i\Big(\frac{\partial \Phi_j}{\partial \vec r_i}\cdot\dot{\vec r}_i+\frac{\partial \Phi_j}{\partial \dot{\vec r}_i}\cdot\ddot{\vec r}_i\Big)+\frac{\partial \Phi_j}{\partial t}=0
$$

对于状态空间中确定的状态，质点的 $\vec r$、$\dot{\vec r}$ 确定不变，故上式为对加速度的约束方程。取变分

$$
\sum_i\frac{\partial \Phi_j}{\partial \dot{\vec r}_i}\cdot\delta\ddot{\vec r}_i=0\qquad\text{此为加速度变分满足的方程}
$$

引入 Lagrange 乘子 $\lambda_j$，质点动力学变为

$$
m_i\ddot{\vec r}_i=\vec F_i+\underbrace{\sum_{j=1}^n\lambda_j\frac{\partial \Phi_j}{\partial \dot{\vec r}_i}}_{\text{约束反力}}
$$

若系统受作用**仅源于约束**，则高斯约束变为

$$
Z=\frac12\sum_i\frac1{m_i}\vec I_i^{\,2},\qquad \vec I_i\ \text{为惯性力}\ \vec I_i=-m_i\ddot{\vec r}_i
$$

将位矢与惯性力分量化，$3N$ 个坐标均写为 $q^\sigma$（$\sigma=1,2,\dots,3N$），对应 $x_1,y_1,z_1,x_2,y_2,z_2,\dots$, $x_N,y_N,z_N$；惯性力也写为 $I_\sigma$（$\sigma=1,2,\dots,3N$）。

引入微分距离的定义：

$$
ds^2=\underset{\text{度规张量}}{g_{\sigma\tau}}\,dq^\sigma dq^\tau\qquad\text{Einstein 求和规则},\qquad g_{\sigma\tau}=m_\sigma\delta_{\sigma\tau}
$$

其逆变张量 $g^{\sigma\tau}$ 满足 $g^{\sigma\kappa}g_{\kappa\tau}=\delta^\sigma_\tau$，then $g^{\sigma\tau}=\dfrac1{m_\sigma}\delta_{\sigma\tau}$。

系统动能

$$
T=\frac12g_{\sigma\tau}\dot q^\sigma\dot q^\tau=\frac12\Big(\frac{ds}{dt}\Big)^2=\frac{v^2}{2},\qquad v=\frac{ds}{dt}=\sqrt{g_{\sigma\tau}\dot q^\sigma\dot q^\tau}
$$

为 $N$ 质点系统在位形空间中的运动速率。

系统不受主动力，动能 $T$ 守恒，$v$ 不随时间变化，进而

$$
\dot q^\sigma=v\frac{dq^\sigma}{ds},\qquad \ddot q^\sigma=v^2\frac{d^2q^\sigma}{ds^2}
$$

惯性力可表达为

$$
I_\sigma=-g_{\sigma\tau}v^2\frac{d^2q^\tau}{ds^2}
$$

高斯约束变为

$$
Z=\frac12g^{\sigma\tau}I_\sigma I_\tau=\frac12v^4K^2,\qquad K=\sqrt{g_{\sigma\tau}\frac{d^2q^\sigma}{ds^2}\frac{d^2q^\tau}{ds^2}}\quad\text{为曲线曲率}
$$

> **【Thm（H. R. Hertz 最小曲率原理）】**
>
> 无作用力条件下，力学系统在位形空间各种轨迹中，实际轨道**曲率最小**。

两点间曲率最小的连线，即距离最短的曲线。曲线长度

$$
s=\int_{\xi_1}^{\xi_2}\frac{ds}{d\xi}\,d\xi=\int_{\xi_1}^{\xi_2}\sqrt{g_{\sigma\tau}\frac{dq^\sigma}{d\xi}\frac{dq^\tau}{d\xi}}\,d\xi
$$

$\xi$ 为曲线参数，取变分得

$$
\delta s=\int_{\xi_1}^{\xi_2}\frac12\Big(\frac{ds}{d\xi}\Big)^{-1}\Big(\frac{\partial g_{\sigma\tau}}{\partial q^\nu}\frac{dq^\sigma}{d\xi}\frac{dq^\tau}{d\xi}\delta q^\nu+2g_{\sigma\tau}\frac{d\,\delta q^\sigma}{d\xi}\frac{dq^\tau}{d\xi}\Big)d\xi
$$

适当选参数 $\xi$（如 $s=\xi$），s.t. $\dfrac{ds}{d\xi}$ 为常数。曲线两个端点变分为零，上式分部积分并调整求和符号

$$
\begin{aligned} &\Downarrow\\ &\delta s=-\int_{\xi_1}^{\xi_2}\Big(\frac{ds}{d\xi}\Big)^{-1}\Big(g_{\sigma\tau}\frac{d^2q^\tau}{d\xi^2}+\Gamma_{\sigma\tau\nu}\frac{dq^\tau}{d\xi}\frac{dq^\nu}{d\xi}\Big)\delta q^\sigma\,d\xi\\ &\Gamma_{\sigma\tau\nu}=\frac12\Big(\frac{\partial g_{\sigma\tau}}{\partial q^\nu}+\frac{\partial g_{\sigma\nu}}{\partial q^\tau}-\frac{\partial g_{\tau\nu}}{\partial q^\sigma}\Big) \end{aligned}
$$

$$
\delta s=0\ \Rightarrow\ g_{\sigma\tau}\frac{d^2q^\tau}{d\xi^2}+\Gamma_{\sigma\tau\nu}\frac{dq^\tau}{d\xi}\frac{dq^\nu}{d\xi}=0
$$

令 $\Gamma^\sigma_{\tau\nu}=g^{\sigma\sigma'}\Gamma_{\sigma'\tau\nu}$，以及度规张量性质

> **【测地线方程】**
> 
> $$\frac{d^2q^\sigma}{d\xi^2}+\Gamma^\sigma_{\tau\nu}\frac{dq^\tau}{d\xi}\frac{dq^\nu}{d\xi}=0\qquad\text{短线程满足方程}$$
>

---

## Part.2　拉格朗日力学与变分法

学统力太拖延，学广相太拖延，所以上传笔记来摸🐟

好想早点回学校。

## Chap. 3　Lagrange 方程应用

e.g. 单摆：$T=\frac12ml^2\dot\theta^2$，$V=mgl(1-\cos\theta)$。

Lagrange Equation：$\dfrac{d}{dt}\Big(\frac{\partial L}{\partial \dot\theta}\Big)-\frac{\partial L}{\partial \theta}=0$

$$
\begin{aligned} &\Rightarrow\ \ddot\theta+\omega^2\sin\theta=0,\qquad \omega^2=g/l\\ &\Rightarrow\ \frac12\dot\theta^2-\omega^2\cos\theta=C=-\omega^2\cos\theta_0\\ &\Rightarrow\ \dot\theta^2=4\omega^2\Big(\sin^2\frac{\theta_0}{2}-\sin^2\frac\theta2\Big)\\ &\Rightarrow\ \frac{d\frac\theta2}{\sqrt{\sin^2\frac{\theta_0}{2}-\sin^2\frac\theta2}}=\omega\,dt \end{aligned}
$$

$\Rightarrow$ 令 $u=\dfrac{\sin\theta/2}{\sin\theta_0/2}$，$k=\sin\dfrac{\theta_0}{2}$，

$$
\int_0^u\frac{du'}{\sqrt{(1-u'^2)(1-k^2u'^2)}}=\omega t+\delta
$$

椭圆积分 $x=\displaystyle\int_0^u\frac{du'}{\sqrt{(1-u'^2)(1-k^2u'^2)}}$，定义椭圆正弦函数 $u=\mathrm{sn}(k,x)$。

单摆严格解：$u(t)=\mathrm{sn}(k,\omega t+\delta)$。

周期：

$$
\begin{aligned} &(1-k^2u^2)^{-\frac12}=1+\sum_{n=1}^\infty\frac{(2n-1)!!}{(2n)!!}(ku)^{2n}\\ &\int_0^1\frac{u^{2n}}{\sqrt{1-u^2}}du=\frac{2n-1}{2n}\int_0^1\frac{u^{2(n-1)}}{\sqrt{1-u^2}}du \end{aligned}
$$

因此有

$$
\int_0^1\frac{u^{2n}}{\sqrt{1-u^2}}du=\frac{(2n-1)!!}{(2n)!!}\frac\pi2
$$

$$
\Rightarrow\ T=T_0\Big(1+\sum_{n=1}^\infty\Big[\frac{(2n-1)!!}{(2n)!!}\Big]^2k^{2n}\Big)\qquad\text{圆周摆}
$$

e.g. 旋轮摆。旋轮线方程

$$
\begin{cases}x=b(\theta+\sin\theta)\\ y=b(1-\cos\theta)\end{cases}
$$

$$
\begin{aligned} T&=\frac12m(\dot x^2+\dot y^2)=2mb^2\cos^2\frac\theta2\,\dot\theta^2=8m\dot\xi^2,\qquad \text{令}\ \xi=b\sin\frac\theta2\\ V&=mgy=mgb(1-\cos\theta)=\frac{2mg}{b}\xi^2\\ \Rightarrow\ L&=8m\dot\xi^2-\frac{2mg}{b}\xi^2\\ \Rightarrow\ &\text{动力学方程}\quad \ddot\xi+\omega^2\xi=0,\qquad \omega=\sqrt{\frac{g}{4b}} \end{aligned}
$$

e.g. 惠更斯摆（旋轮线为挡板）。

### 3.1　非完整系统动力学

e.g. **简单冰橇**

![图 11](/posts/analytical-mechanics-note/fig_11.png)

冰橇下固定一冰刀：规定在冰面上的**运动方向**；冰刀上有一支点：可绕过其的**垂直于冰面的轴**转。质心恰在支点上，三坐标 $(x,y,\theta)$。

约束

$$
\frac{dy}{dx}=\tan\theta\qquad\text{或}\qquad \dot x\sin\theta-\dot y\cos\theta=0\qquad\text{非完整}
$$

$$
T=\frac12m(\dot x^2+\dot y^2)+\frac12J\dot\theta^2,\qquad V=C;\qquad \text{可取}\ L=T=\frac12m(\dot x^2+\dot y^2)+\frac12J\dot\theta^2
$$

约束的变分形式：$\sin\theta\,\delta x-\cos\theta\,\delta y=0$。

约束作用可通过引入 **Lagrange 乘子**变为系统受的**非有势力**，因此得到 L.E.

$$
m\ddot x=\lambda\sin\theta,\qquad m\ddot y=-\lambda\cos\theta,\qquad \ddot\theta=0
$$

$\ddot\theta=0$ 说明系统只能匀角速度旋转，$\dot\theta=\omega=\text{const}$；再次积分 $\theta=\omega t+\theta_0$。

由 $x$、$y$ 方向的动力学方程消去乘子 $\lambda$：

$$
\begin{aligned} &\ddot x\cos\theta+\ddot y\sin\theta=0\\ &\frac{d}{dt}(\dot x\cos\theta+\dot y\sin\theta)=\ddot x\cos\theta+\ddot y\sin\theta+(-\dot x\sin\theta+\dot y\cos\theta)\dot\theta \end{aligned}
$$

故 $\dot x\cos\theta+\dot y\sin\theta=v=\text{constant}$，冰橇沿冰刀方向速率不变：

$$
\dot x=v\cos\theta=v\cos(\omega t+\theta_0),\qquad \dot y=v\sin\theta=v\sin(\omega t+\theta_0)
$$

以 $T=2\pi/\omega$ 做匀速圆周运动。

e.g. **直立滚盘**：4 个广义坐标 $\underset{\text{投影}}{x,y}$，$\underset{\text{方向}}{\theta}$，$\underset{\text{转角}}{\varphi}$。

非完整约束：

$$
dx-r\cos\theta\,d\varphi=0,\qquad dy-r\sin\theta\,d\varphi=0
$$

组合得

$$
\sin\theta\,dx-\cos\theta\,dy=0,\qquad \cos\theta\,dx+\sin\theta\,dy-r\,d\varphi=0
$$

$\Rightarrow$ 虚位移满足方程：

$$
\sin\theta\,\delta x-\cos\theta\,\delta y=0,\qquad \cos\theta\,\delta x+\sin\theta\,\delta y-r\,\delta\varphi=0
$$

与广义速度的关系：

$$
\sin\theta\,\dot x-\cos\theta\,\dot y=0,\qquad \cos\theta\,\dot x+\sin\theta\,\dot y-r\dot\varphi=0
$$

系统动能

$$
T=\frac12m(\dot x^2+\dot y^2)+\frac12J_1\dot\theta^2+\frac12J_2\dot\varphi^2,\qquad V\triangleq0,\qquad \text{then}\ L=T
$$

![图 12](/posts/analytical-mechanics-note/fig_12.png)

由两个虚位移受限方程可引入 Lagrange 乘子 $\lambda_1$、$\lambda_2$，得系统动力学方程

$$
\begin{aligned} \delta W={}&(-m\ddot x+\lambda_1\sin\theta+\lambda_2\cos\theta)\,\delta x+(-m\ddot y-\lambda_1\cos\theta+\lambda_2\sin\theta)\,\delta y\\ &+(-J_1\ddot\theta)\,\delta\theta+(-J_2\ddot\varphi-\lambda_2r)\,\delta\varphi=0 \end{aligned}
$$

（主动力为零，惯性力做功为 0，并引入 Lagrange 乘子）

then $\Rightarrow\theta=\Omega t+\theta_0$，匀角速转。

$$
\left.\begin{aligned}m\ddot x&=\lambda_1\sin\theta+\lambda_2\cos\theta\\ m\ddot y&=-\lambda_1\cos\theta+\lambda_2\sin\theta\end{aligned}\right\} \Rightarrow\begin{cases}\lambda_1=-m\ddot y\cos\theta+m\ddot x\sin\theta\\ \lambda_2=m\ddot x\cos\theta+m\ddot y\sin\theta\end{cases}\qquad J_2\ddot\varphi=-\lambda_2r
$$

$$
\begin{aligned} \lambda_1&=m\frac{d}{dt}(\dot x\sin\theta-\dot y\cos\theta)-m(\dot x\cos\theta+\dot y\sin\theta)\dot\theta=0-mr\dot\varphi\dot\theta\\ \lambda_2&=m\frac{d}{dt}(\dot x\cos\theta+\dot y\sin\theta)+m(\dot x\sin\theta-\dot y\cos\theta)\dot\theta=mr\ddot\varphi \end{aligned}
$$

代入

$$
\begin{aligned} &(J_2+mr^2)\ddot\varphi=0\ \Rightarrow\ \ddot\varphi=0,\qquad \varphi=\omega t+\varphi_0\\ &v=\dot x\cos\theta+\dot y\sin\theta=r\omega=\text{Const} \end{aligned}
$$

then

$$
\dot x=v\cos\theta=v\cos(\Omega t+\theta_0),\qquad \dot y=v\sin\theta=v\sin(\Omega t+\theta_0) ,
$$

匀速圆周。

e.g. 斜面上的直立滚盘（盘面 $\perp$ 斜面）。

引入势能 $V=-mgx\sin\alpha$：

$$
L=\frac12m(\dot x^2+\dot y^2)+\frac12J_1\dot\theta^2+\frac12J_2\dot\varphi^2+mgx\sin\alpha
$$

引入 Lagrange 乘子后动力学方程：

$$
\begin{cases} m\ddot x=\lambda_1\sin\theta+\lambda_2\cos\theta+mg\sin\alpha\\ m\ddot y=-\lambda_1\cos\theta+\lambda_2\sin\theta\\ J_1\ddot\theta=0\\ J_2\ddot\varphi=-\lambda_2r \end{cases} \Rightarrow\ \begin{cases} \lambda_1=-m\ddot y\cos\theta+m\ddot x\sin\theta-mg\sin\alpha\sin\theta\\ \lambda_2=m\ddot x\cos\theta-mg\sin\alpha\cos\theta+m\ddot y\sin\theta \end{cases}
$$

![图 49](/posts/analytical-mechanics-note/fig_49.png)

![图 13](/posts/analytical-mechanics-note/fig_13.png)

若初态 $x=y=0$，$\dot\varphi=0$，$\theta_0=0$（沿 $x$ 方向），then

$$
\begin{cases}x=\dfrac{mgr^2}{4\mathcal J_2\Omega^2}\sin\alpha\,(1-\cos2\Omega t)\\[6pt] y=\dfrac{mgr^2}{4\mathcal J_2\Omega^2}\sin\alpha\,(2\Omega t-\sin2\Omega t)\end{cases}
$$

若 $\Omega\to0$，则 $x=\dfrac{mgr^2}{\mathcal J_2}\sin\alpha\dfrac{t^2}{2}$，匀加速。

### 3.2　准坐标下的 L.E.

$f$ 个广义坐标 $\Rightarrow$ 位形。写动能，通常不直接由 $\dot q_k$ 给出，而通过它们有些形如

$$
\omega_s=\sum_{k=1}^fa_{sk}\dot q_k\qquad(\text{}a_{sk}\text{ 由广义坐标给出})
$$

的线性组合给出。$\omega_s$：**准速度**（quasi-velocity）。用准速度反解 $\{\dot q_k\}$：

$$
\dot q_k=\sum_{s=1}^fb_{ks}\omega_s,\qquad (b)=(a)^{-1}
$$

类似定义

$$
\underset{\text{准坐标的微分}}{d\pi_s}=\sum_{k=1}^fa_{sk}\,dq_k\qquad\text{（但一般不可积）}
$$

$\omega_s=\dot\pi_s$。由微分式可得求导关系

$$
\frac{\partial }{\partial \pi_s}=\sum_{k=1}^fb_{ks}\frac{\partial }{\partial q_k}\qquad\text{以及}\qquad \frac{\partial }{\partial q_k}=\sum_{s=1}^fa_{sk}\frac{\partial }{\partial \pi_s}
$$

类似 Lagrange 关系 $\frac{\partial \dot q_k}{\partial \omega_s}=\frac{\partial q_k}{\partial \pi_s}$，用来化简公式。

理想完整约束下的 Lagrange：

$$
\frac{d}{dt}\frac{\partial L}{\partial \dot q_k}-\frac{\partial L}{\partial q_k}=Q_k
$$

$$
\overset{\text{准坐标}}{\Longrightarrow}\quad \sum_{k=1}^f\frac{d}{dt}\frac{\partial L}{\partial \dot q_k}b_{ks}-\sum_{k=1}^f\frac{\partial L}{\partial q_k}b_{ks}=\sum_{k=1}^fQ_kb_{ks}
$$

$$
\{q,\omega_s,t\}\ \longrightarrow\ \{q,\dot q,t\}\ \xrightarrow{\ L\ }\ \text{Lagrangian}\qquad(\text{合起来记为 }L^*)
$$

Lagrangian 会变：

$$
L^*(q,\omega,t)=L\Big(q_k,\sum_{s=1}^fb_{ks}\omega_s,t\Big)\qquad\text{或}\qquad L(q,\dot q,t)=L^*\Big(q_s,\sum_{k=1}^fa_{sk}\dot q_k,t\Big)
$$

![图 50](/posts/analytical-mechanics-note/fig_50.png)

由

$$
\sum_{k=1}^fa_{lk}b_{ks}=\delta_{ls},\qquad \dot a_{lk}=\sum_{r=1}^f\frac{\partial a_{lk}}{\partial q_r}\dot q_r=\sum_{r=1}^f\sum_{m=1}^f\frac{\partial a_{lk}}{\partial q_r}b_{rm}\omega_m\qquad\text{（没有 }\partial_t\text{）}
$$

得

$$
\sum_{k=1}^f\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)b_{ks}=\frac{d}{dt}\frac{\partial L^*}{\partial \omega_s}+\sum_k\sum_l\sum_r\sum_m\frac{\partial L^*}{\partial \omega_l}\frac{\partial a_{lk}}{\partial q_r}b_{rm}b_{ks}\omega_m
$$

同时（$L\sim(q,\dot q,t)$）

![图 51](/posts/analytical-mechanics-note/fig_51.png)

then

$$
\sum_{k=1}^f\frac{\partial L}{\partial q_k}b_{ks}=\sum_{k=1}^f\frac{\partial L^*}{\partial q_k}b_{ks}+\sum_k\sum_l\sum_r\sum_m\frac{\partial L^*}{\partial \omega_l}\frac{\partial a_{lr}}{\partial q_k}b_{rm}b_{ks}\omega_m
$$

then

> **【准坐标下的 Lagrange Equation】**
> 
> $$\frac{d}{dt}\Big(\frac{\partial L^*}{\partial \omega_s}\Big)-\frac{\partial L^*}{\partial \pi_s}+\sum_l\sum_m\gamma^l_{ms}\frac{\partial L^*}{\partial \omega_l}\omega_m=P^*_s$$
> 
> $$\gamma^l_{ms}=\sum_k\sum_r\Big(\frac{\partial a_{lk}}{\partial q_r}-\frac{\partial a_{lr}}{\partial q_k}\Big)b_{rm}b_{ks}\quad\text{Boltzmann 三标记号}$$
> 
> $$P^*_s=\sum_kQ_kb_{ks}\quad\text{为准坐标下的广义力}$$
>

e.g. 准坐标法解**简单冰橇**。线性非完整约束 $\dot x\sin\theta-\dot y\cos\theta=0$。

$$
\text{准速度}\quad \begin{cases} \omega_1=\dot x\sin\theta-\dot y\cos\theta & \text{垂直刀方向}\\ \omega_2=\dot x\cos\theta+\dot y\sin\theta & \text{冰刀方向}\\ (\omega_3=\dot\theta) \end{cases}
$$

$\Rightarrow$ 对应**准坐标微分**：

$$
\begin{cases}d\pi_1=dx\sin\theta-dy\cos\theta\\ d\pi_2=dx\cos\theta+dy\sin\theta\end{cases}
$$

$\theta$ 为第三个准坐标。约束方程变为 $\omega_1=0$ 或 $\delta\pi_1=0$。逆变换

$$
\begin{pmatrix}\dot x\\ \dot y\\ \dot\theta\end{pmatrix}=\begin{pmatrix}\sin\theta&\cos\theta&0\\ -\cos\theta&\sin\theta&0\\ 0&0&1\end{pmatrix}\begin{pmatrix}\omega_1\\ \omega_2\\ \omega_3\end{pmatrix},\qquad \begin{cases}\dot x=\omega_1\sin\theta+\omega_2\cos\theta\\ \dot y=-\omega_1\cos\theta+\omega_2\sin\theta\\ (\dot\theta=\omega_3)\end{cases}
$$

$$
L=\frac12m(\omega_1^2+\omega_2^2)+\frac12J\dot\theta^2
$$

所有 Boltzmann 三标记号 $\gamma^l_{ms}$ 均为 0。动力学方程

$$
\frac{d}{dt}\Big(\frac{\partial L^*}{\partial \omega_s}\Big)-\frac{\partial L^*}{\partial \pi_s}+\sum_l\sum_m\gamma^l_{ms}\frac{\partial L^*}{\partial \omega_l}\omega_m=P^*_s,\qquad P^*_s=\sum_kQ_kb_{ks}
$$

$$
\begin{aligned} &\Downarrow\\ &m\dot\omega_1=\lambda,\qquad m\dot\omega_2=m\frac{d}{dt}(\dot x\cos\theta+\dot y\sin\theta)=0,\qquad J\ddot\theta=0\\ &\Big(\lambda=\sum_k\sum_j\lambda_jB_{jk}b_{k1}=\lambda\big(\sin\theta\cdot\sin\theta+(-\cos\theta)(-\cos\theta)\big)\Big) \end{aligned}
$$

**\# Review**　二类 L.E.：$\hat E_k(T)=Q_k$，$\hat E_k=\frac{d}{dt}\frac{\partial }{\partial \dot q_k}-\frac{\partial }{\partial q_k}$。若体系中还存在理想、非完整的线性微分约束，可用 Lagrange 乘子法把约束反力纳入广义力 $Q_k$ 中：

$$
\hat E_k(T)=Q_k+\sum_j\lambda_jB_{jk},\qquad \text{线性微分约束}\ \sum_kB_{jk}\dot q_k=0\quad(j=1,\dots,n\ \text{约束个数})\ \#
$$

$\Rightarrow\omega_1=0$，第一个方程平凡。约束方程和动力学方程结果与之前相同。引入 $\omega_2$ 保证正交，更加方便。

准坐标 & 准速度不是对时间求导的关系，故

$$
\delta\omega\neq\frac{d}{dt}\delta\pi\qquad\Big(\omega=\frac{d\pi}{dt},\quad \delta\omega=\delta\frac{d\pi}{dt}\Big)
$$

来算区别：

$$
\begin{aligned} {*}1\quad&\delta\pi_s=\sum_ka_{sk}\,\delta q_k\ \Rightarrow\ \frac{d}{dt}\delta\pi_s=\sum_ka_{sk}\,\delta\dot q_k+\sum_k\sum_l\frac{\partial a_{sk}}{\partial q_l}\dot q_l\,\delta q_k\\ {*}2\quad&\delta\omega_s=\sum_ka_{sk}\,\delta\dot q_k+\sum_k\sum_l\frac{\partial a_{sk}}{\partial q_l}\dot q_k\,\delta q_l \end{aligned}
$$

$$
\begin{aligned} \frac{d}{dt}\delta\pi_s-\delta\omega_s&=\sum_k\sum_l\sum_r\sum_m\Big(\frac{\partial a_{sk}}{\partial q_l}-\frac{\partial a_{sl}}{\partial q_k}\Big)b_{lm}b_{kr}\,\omega_m\,\delta\pi_r\\ &=\sum_r\sum_m\gamma^s_{mr}\,\omega_m\,\delta\pi_r \end{aligned}
$$

此处用了准速度、准坐标的逆变换。

### 3.3　运动参考系下的 L.E.

原惯性系（静止系）位矢 $\vec r$；运动系原点在静止系中 $\vec r_0$；运动系中位矢 $\vec r'$：$\vec r=\vec r_0+\vec r'$。

- 静系中对 $t$ 求导；

- 运动系中对 $t$ 求导：$\dfrac{d}{dt}=\dfrac{\tilde d}{dt}+\vec\omega\times$。

$$
\dot{\vec r}=\dot{\vec r}_0+\dot{\vec r}'+\vec\omega\times\vec r'\qquad\text{或}\qquad \vec v=\vec v_0+\vec v'+\vec\omega\times\vec r'
$$

动能

$$
\begin{aligned} T&=\frac12m(\vec v_0+\vec v'+\vec\omega\times\vec r')\cdot(\vec v_0+\vec v'+\vec\omega\times\vec r')\\ &=\frac12m\big(v_0^2+v'^2+(\vec\omega\times\vec r')^2+2\vec v_0\cdot\vec v'+2\vec v_0\cdot(\vec\omega\times\vec r')+2\vec v'\cdot(\vec\omega\times\vec r')\big) \end{aligned}
$$

利用 $(\vec\omega\times\vec r')^2=\omega^2r'^2-(\vec\omega\cdot\vec r')^2$，$\vec v_0\cdot(\vec\omega\times\vec r')=-(\vec\omega\times\vec v_0)\cdot\vec r'$，化简动能

$$
T=\frac12mv_0^2+\frac12mv'^2+\frac12m\big[\omega^2r'^2-(\vec\omega\cdot\vec r')^2\big]+m\vec v_0\cdot\vec v'-m(\vec\omega\times\vec v_0)\cdot\vec r'+m(\vec\omega\times\vec r')\cdot\vec v'
$$

> **【运动系中的二类 Lagrange 方程】**
> 
> $$\frac{\tilde d}{dt}\Big(\frac{\partial T}{\partial \vec v'}\Big)-\frac{\partial T}{\partial \vec r'}=\vec F'$$
>
> 此式在任何系成立（二类 Lagrange），$T=T\big(\vec r(\vec r'),\vec v(\vec r',\vec v'),t\big)$。
>

$$
\begin{aligned} &\Big[m\dot{\vec v}'+m(\vec\omega\times\vec v')+m\frac{d\vec\omega}{dt}\times\vec r'+m\dot{\vec v}_0\Big] -\Big[m\omega^2\vec r'-m(\vec\omega\cdot\vec r')\vec\omega-m(\vec\omega\times\vec v_0)-m(\vec\omega\times\vec v')\Big]=\vec F'\\ &m\dot{\vec v}'=\vec F'-m(\dot{\vec v}_0+\vec\omega\times\vec v_0)+m\big[\omega^2\vec r'-(\vec\omega\cdot\vec r')\vec\omega\big]-2m(\vec\omega\times\vec v')-m\dot{\vec\omega}\times\vec r'\qquad\text{（牛二的变化）} \end{aligned}
$$

动力学方程变为

$$
m\vec a'=\vec F'\underbrace{-m\vec a_0}_{\text{(平动)惯性力}}+\underbrace{m\big[\omega^2\vec r'-(\vec\omega\cdot\vec r')\vec\omega\big]}_{-m\vec\omega\times(\vec\omega\times\vec r')\ \text{惯性离心力}}\underbrace{-2m\vec\omega\times\vec v'}_{\text{科氏力}}\underbrace{-m\dot{\vec\omega}\times\vec r'}_{\text{切向惯性力}}
$$

$\vec a_0=\dot{\vec v}_0+\vec\omega\times\vec v_0$：惯性系原点加速度；$F_{co}=-2m\vec\omega\times\vec v'$：科氏力。

![图 14](/posts/analytical-mechanics-note/fig_14.png)

根据惯性力形式，我们把 $T$ 中对应部分写出，一一对应：

$$
\text{(?)}\quad L=\underbrace{\frac12mv'^2}_{\text{质点动能}}\underbrace{-m\vec a_0\cdot\vec r'}_{\text{平动惯性力势能}}\underbrace{-\frac12m\big[(\vec\omega\cdot\vec r')^2-\omega^2r'^2\big]}_{\text{离心势能}}+\underbrace{m(\vec\omega\times\vec r')\cdot\vec v'}_{\text{科氏力对应的广义势函数}}
$$

$$
\begin{aligned} T={}&\frac12mv_0^2+\frac12mv'^2+\frac12m\big[\omega^2r'^2-(\vec\omega\cdot\vec r')^2\big] +m\vec v_0\cdot\vec v'-m(\vec\omega\times\vec v_0)\cdot\vec r'+m(\vec\omega\times\vec r')\cdot\vec v'\\ &m(\vec v_0\cdot\vec v')=m(\vec v_0\cdot\dot{\vec r}')=m\frac{d}{dt}(\vec v_0\cdot\vec r')-m\dot{\vec v}_0\cdot\vec r'\qquad\Big(\frac{d}{dt}(m\vec v_0\cdot\vec r')=m\dot{\vec v}_0\cdot\vec r'+m\vec v_0\cdot\vec v'\Big) \end{aligned}
$$

? Personally,

$$
\begin{aligned} m\vec v_0\cdot\vec v'-m(\vec\omega\times\vec v_0)\cdot\vec r'\ &\Rightarrow\ \text{平动惯性力的广义势}\\ m(\vec\omega\times\vec r')\cdot\vec v'\ &\Rightarrow\ \text{科氏力 \& 切向惯性力广义势}\\ \frac12m\big[\omega^2r'^2-(\vec\omega\cdot\vec r')^2\big]\ &\Rightarrow\ \text{惯性离心力势能}\\ \frac12mv'^2\ &\Rightarrow\ \text{动能}\\ \frac12mv_0^2\ &\Rightarrow\ \text{仅与 }t\text{ 有关} \end{aligned}
$$

e.g. 科氏力对自由落体影响。

![图 15](/posts/analytical-mechanics-note/fig_15.png)

$$
\dot{\vec v}=\vec g+2\vec v\times\vec\omega\ \Rightarrow\ \begin{cases} \ddot\xi=2\dot\eta\,\omega\sin\varphi\\ \ddot\eta=-2\dot\xi\,\omega\sin\varphi-2\dot\zeta\,\omega\cos\varphi\\ \ddot\zeta=-g+2\dot\eta\,\omega\cos\varphi \end{cases}
$$

$$
\dot\xi(0)=\dot\eta(0)=\dot\zeta(0)=0,\qquad \xi(0)=\eta(0)=0,\qquad \zeta(0)=\zeta_0
$$

由方程 $\Rightarrow$

$$
\dot\xi=2\eta\,\omega\sin\varphi,\qquad \dot\zeta=-gt+2\eta\,\omega\cos\varphi
$$

代入 $\ddot\eta$ 方程：

$$
\begin{aligned} \ddot\eta&=-4\omega^2\sin^2\varphi\,\eta+2g\omega\cos\varphi\,t-4\omega^2\cos^2\varphi\,\eta=-4\omega^2\eta+2g\omega\cos\varphi\,t\\ &\ddot\eta+4\omega^2\eta=2g\omega\cos\varphi\,t\\ \eta&=\frac{g\cos\varphi}{2\omega}\Big[t-\frac{\sin(2\omega t)}{2\omega}\Big]\qquad\text{落体沿纬线东移} \end{aligned}
$$

代回得

$$
\begin{aligned} \xi&=\frac14g\sin2\varphi\Big(t^2-\frac{1-\cos2\omega t}{2\omega^2}\Big)\\ \zeta&=\zeta_0-\frac12gt^2+\frac12g\cos^2\varphi\Big(t^2-\frac{1-\cos2\omega t}{2\omega^2}\Big) \end{aligned}
$$

通常落体运动有 $\omega t\ll1$（$\omega\sim10^{-4}\,\mathrm s^{-1}$，$t\ll10^3\,\mathrm s$），then

$$
\begin{aligned} \xi&=\frac1{12}g\omega^2t^4\sin2\varphi\\ \eta&=\frac13g\omega t^3\cos\varphi\\ \zeta&=\zeta_0-\frac12gt^2\Big[1-\frac13(\omega t)^2\cos^2\varphi\Big] \end{aligned}
$$

$\omega t\ll1$ 不易观测 $\to$ 需要长时间积累才有效果。

e.g. **傅科摆**。摆锤受到约束 $\xi^2+\eta^2+\zeta^2-l^2=0$，微分后得虚位移满足方程

$$
\xi\,\delta\xi+\eta\,\delta\eta+\zeta\,\delta\zeta=0,\qquad \xi\dot\xi+\eta\dot\eta+\zeta\dot\zeta=0\quad\text{线性约束}
$$

为解除约束限制，引入 Lagrange 乘子 $\lambda$，运动方程变为

$$
\begin{aligned} \ddot\xi&=2\dot\eta\,\omega\sin\varphi+\lambda\xi\\ \ddot\eta&=-2\dot\xi\,\omega\sin\varphi-2\dot\zeta\,\omega\cos\varphi+\lambda\eta\\ \ddot\zeta&=-g+2\dot\eta\,\omega\cos\varphi+\lambda\zeta \end{aligned}
$$

此处令悬点为原点，则平衡位置为 $(0,0,-l)$。

摆在平衡位置附近做小振动。$\xi$ 和 $\eta$ 相对 $l$ 一阶小，因此 $l^2-\zeta^2$ 为二阶小，又 $l-\zeta\sim2l$，因此 $l+\zeta$ 为二阶小。这样 $\dot\zeta$ 和 $\ddot\zeta$ 均为二阶小。

第三式得 $\lambda(-l)+(-g)=0\Rightarrow\lambda=-g/l$。

$$
\ddot\xi-2\Omega\dot\eta+\omega_0^2\xi=0,\qquad \ddot\eta+2\Omega\dot\xi+\omega_0^2\eta=0;\qquad \omega_0^2=g/l,\quad \Omega=\omega\sin\varphi
$$

组合为复函数 $z(t)=\xi(t)+i\eta(t)$：

$$
\ddot z+2i\Omega\dot z+\omega_0^2z=0
$$

通解

$$
z(t)=C_1e^{-i(\Omega+\omega')t}+C_2e^{-i(\Omega-\omega')t},\qquad \omega'=\sqrt{\omega_0^2+\Omega^2}
$$

令 $z(0)=Ae^{i\theta}$，$\dot z(0)=0$，then

$$
\begin{aligned} \xi(t)&=A\Big[\cos(\omega't)\cos(\Omega t-\theta)+\frac{\Omega}{\omega'}\sin(\omega't)\sin(\Omega t-\theta)\Big]\\ \eta(t)&=A\Big[-\cos(\omega't)\sin(\Omega t-\theta)+\frac{\Omega}{\omega'}\sin(\omega't)\cos(\Omega t-\theta)\Big] \end{aligned}
$$

### 3.4　耗散函数的 Lagrange Equation

线性粘滞阻力 $\vec f=-k\dot{\vec r}$。$N$ 质点力学体系，引入 **Rayleigh 耗散函数**（Rayleigh dissipation function） $\mathcal F$：

$$
\mathcal F=\frac12\sum_{i=1}^Nk_i\dot{\vec r}_i^{\,2},\qquad \text{显然有}\quad \vec f_i=-\frac{\partial \mathcal F}{\partial \dot{\vec r}_i}
$$

利用经典 Lagrange 关系，可证粘滞阻力广义力：

$$
\underset{\text{广义力}}{Q'_k}=\sum_{i=1}^N\vec f_i\cdot\frac{\partial \vec r_i}{\partial q_k}=-\sum_{i=1}^N\frac{\partial \mathcal F}{\partial \dot{\vec r}_i}\cdot\frac{\partial \dot{\vec r}_i}{\partial \dot q_k}=-\frac{\partial \mathcal F}{\partial \dot q_k}
$$

讨论耗散函数的物理意义。若系统**稳定**，即动能为**广义速度的齐二次式**，可证

$$
\begin{aligned} \sum_{k=1}^f\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)\dot q_k-\sum_{k=1}^f\frac{\partial T}{\partial q_k}\dot q_k &=\frac{d}{dt}\Big(\sum_{k=1}^f\frac{\partial T}{\partial \dot q_k}\dot q_k\Big)-\sum_{k=1}^f\Big(\frac{\partial T}{\partial \dot q_k}\ddot q_k+\frac{\partial T}{\partial q_k}\dot q_k\Big)\\ &=\frac{d}{dt}(2T)-\frac{dT}{dt}=\frac{dT}{dt} \end{aligned}
$$

Review 动能结构

若约束定常，理想、完整，除粘滞力外主动力均为有势力，势能不含时间，有

$$
\sum_k^f\frac{\partial V}{\partial q_k}\dot q_k=\frac{dV}{dt}\qquad\Big(\frac{\partial V}{\partial t}=0\Big)
$$

若系统稳定，Rayleigh 耗散函数也为广义速度的齐二次式，有

$$
\sum_k\frac{\partial \mathcal F}{\partial \dot q_k}\dot q_k=2\mathcal F
$$

若**同时满足两条件**，同时系统 L.E. 为

$$
\begin{aligned} &\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)-\frac{\partial T}{\partial q_k}+\frac{\partial V}{\partial q_k}=-\frac{\partial \mathcal F}{\partial \dot q_k}\\ &\sum_k\dot q_k\Big(\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)-\frac{\partial T}{\partial q_k}+\frac{\partial V}{\partial q_k}\Big)=-\sum_k\frac{\partial \mathcal F}{\partial \dot q_k}\dot q_k\\ &\Downarrow\\ &\frac{dE}{dt}=-2\mathcal F \end{aligned}
$$

故 2 倍耗散函数为单位时间内系统减少的机械能。

e.g. 二自由度力学系统

$$
T=\frac12(\dot q_1^2+\dot q_2^2),\qquad V=\frac12(\omega_{01}^2q_1^2+\omega_{02}^2q_2^2)
$$

来求系统在弱阻尼的运动。耗散函数：

$$
\mathcal F=h_{11}\dot q_1^2+2h_{12}\dot q_1\dot q_2+h_{22}\dot q_2^2
$$

$$
\begin{aligned} \Rightarrow\ &\text{L.E.}\quad \frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)-\frac{\partial L}{\partial q_k}=-\frac{\partial \mathcal F}{\partial \dot q_k}\\ \Rightarrow\ &\begin{cases}\ddot q_1+\omega_{01}^2q_1+2h_{11}\dot q_1+2h_{12}\dot q_2=0\\ \ddot q_2+\omega_{02}^2q_2+2h_{22}\dot q_2+2h_{12}\dot q_1=0\end{cases}\\ \Rightarrow\ &\text{特解}\quad q_i=A_ie^{i\omega t} \end{aligned}
$$

得

$$
\begin{cases}(\omega_{01}^2+2i\omega h_{11}-\omega^2)A_1+2i\omega h_{12}A_2=0\\ 2i\omega h_{12}A_1+(\omega_{02}^2+2i\omega h_{22}-\omega^2)A_2=0\end{cases}
$$

有非零解：

$$
(\omega^2-2i\omega h_{11}-\omega_{01}^2)(\omega^2-2i\omega h_{22}-\omega_{02}^2)+4h_{12}^2\omega^2=0
$$

得 $\omega_1=\omega_{01}+ih_{11}$，$\omega_2=\omega_{02}+ih_{22}$。then

$$
\begin{aligned} q_1(t)&=A(\omega_{01}^2-\omega_{02}^2)e^{-h_{11}t}e^{i\omega_{01}t}+iB\omega_{02}e^{-h_{22}t}e^{i\omega_{02}t}\\ q_2(t)&=B(\omega_{02}^2-\omega_{01}^2)e^{-h_{22}t}e^{i\omega_{02}t}+iA\omega_{01}e^{-h_{11}t}e^{i\omega_{01}t} \end{aligned}
$$

Rayleigh 耗散函数为广义速度的齐二次式。更一般情形：

$$
\vec f_i=-k_i\underbrace{\phi_i(v_i)\frac{\vec v_i}{v_i}}_{\text{与 $\vec v_i$ 相反，与 $|\vec v_i|$ 有关}}
$$

相应广义力

$$
\begin{aligned} Q'_k&=-\sum_ik_i\phi_i(v_i)\frac{\vec v_i}{v_i}\cdot\frac{\partial \vec r_i}{\partial q_k}=-\sum_ik_i\phi_i(v_i)\frac{\vec v_i}{v_i}\cdot\frac{\partial \dot{\vec r}_i}{\partial \dot q_k}\\ &=-\sum_ik_i\phi_i(v_i)\frac{\partial v_i}{\partial \dot q_k}=-\frac{\partial }{\partial \dot q_k}\sum_ik_i\int_0^{v_i}\phi_i(u)\,du \end{aligned}
$$

![图 16](/posts/analytical-mechanics-note/fig_16.png)

路里叶把耗散函数推广为**路里叶耗散函数**：

$$
\Phi=\sum_ik_i\int_0^{v_i}\phi_i(u)\,du,\qquad Q'_k=-\frac{\partial \Phi}{\partial \dot q_k}
$$

$$
\text{势能}\ \xrightarrow{\ \text{对 }q_i\text{ 偏导}\ }\ \text{有势力（广义力）};\qquad \text{耗散函数}\ \xrightarrow{\ \text{对 }\dot q_i\text{ 偏导}\ }\ \text{粘滞力（广义力）}
$$

类似地可证，对于**稳定拉氏量**（$\dot q$ 的二次齐次式）**不含时的力学系统**：

$$
\frac{dE}{dt}=-\sum_k\dot q_k\frac{\partial \Phi}{\partial \dot q_k}
$$

若 $\Phi$ 为广义速度的齐 $m$ 次式，有

$$
\frac{dE}{dt}=-m\Phi;\qquad m=1\ \text{库仑摩擦},\qquad m=2\ \text{线性阻尼}
$$

### 3.5　打击运动的 L.E.

巨大短时外力的作用：位形不变，速度或动量有限改变。

在 L.E. 方程体系下的描述：$\Delta t$ 时间内受巨大广义力 $Q_k$。打击冲量

$$
I_k=\int_t^{t+\Delta t}Q_k\,dt
$$

$$
\begin{aligned} &\text{L.E.}\quad \frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)-\frac{\partial L}{\partial q_k}=Q_k\\ &\int_t^{t+\Delta t}\ \Rightarrow\ \frac{\partial L}{\partial \dot q_k}\Big|_t^{t+\Delta t}-\int_t^{t+\Delta t}\underbrace{\frac{\partial L}{\partial q_k}}_{\text{有限}}dt=\int_t^{t+\Delta t}Q_k\,dt\\ &\Rightarrow\ \Delta p_k=I_k,\qquad p_k=\frac{\partial L}{\partial \dot q_k}\ \text{广义动量} \end{aligned}
$$

**例：双摆受打击**。求打击后状态。

![图 17](/posts/analytical-mechanics-note/fig_17.png)

$$
x_2=l_1\sin\theta_1+l_2\sin\theta_2,\qquad y_2=l_1\cos\theta_1+l_2\cos\theta_2
$$

$$
T=\frac12m_1l_1^2\dot\theta_1^2+\frac12m_2\big[l_1^2\dot\theta_1^2+l_2^2\dot\theta_2^2+2l_1l_2\cos(\theta_1-\theta_2)\dot\theta_1\dot\theta_2\big]
$$

$$
\begin{aligned} p_1&=\frac{\partial T}{\partial \dot\theta_1}=(m_1l_1^2+m_2l_1^2)\dot\theta_1+m_2l_1l_2\cos(\theta_1-\theta_2)\dot\theta_2\\ p_2&=\frac{\partial T}{\partial \dot\theta_2}=m_2l_1l_2\cos(\theta_1-\theta_2)\dot\theta_1+m_2l_2^2\dot\theta_2 \end{aligned}
$$

打击点 $x'=l_1\sin\theta_1+l_2x\sin\theta_2$，

$$
\begin{aligned} I_1&=(-I)\frac{\partial x'}{\partial \theta_1}=-Il_1\cos\theta_1\\ I_2&=(-I)\frac{\partial x'}{\partial \theta_2}=-Il_2x\cos\theta_2 \end{aligned}
$$

then $\Delta p_1=-Il_1\cos\theta_1$，$\Delta p_2=-Il_2x\cos\theta_2$。初态 $\theta_1=\theta_2=0$，$p_1=p_2=0$：

$$
\begin{cases}(m_1+m_2)l_1^2\dot\theta_1+m_2l_1l_2\dot\theta_2=-Il_1=p_1'\\ m_2l_1l_2\dot\theta_1+m_2l_2^2\dot\theta_2=-Il_2x=p_2'\end{cases}
$$

得

$$
\dot\theta_1=-\frac{(1-x)I}{m_1l_1},\qquad \dot\theta_2=\frac{[m_2(1-x)-m_1x]I}{m_1m_2l_2}
$$

### 3.6　Lagrange 力学逆问题

Q：若事先知道动力学方程，是否能反过来确定 Lagrange 量？

自由度 $f$，给出动力学方程

$$
\sum_{k=1}^fA_{sk}(q,\dot q,t)\ddot q_k+B_s(q,\dot q,t)=0,\qquad\text{即}\quad \mathbf A\ddot{\vec q}+\vec B=0
$$

> **【Thm（R. M. Santilli）】**
>
> 具有 $\hat E_k(L)=0$ 的 L.E. 的条件（理想、完整约束下保守系统 L.E.；能找到相应的 Lagrangian）：
> 
> $$\begin{aligned} &A_{sk}=A_{ks},\qquad \frac{\partial A_{sm}}{\partial \dot q_k}=\frac{\partial A_{km}}{\partial \dot q_s}\\ &\frac{\partial B_s}{\partial \dot q_k}+\frac{\partial B_k}{\partial \dot q_s}=2\Big[\frac{\partial }{\partial t}+\sum_{m=1}^f\dot q_m\frac{\partial }{\partial q_m}\Big]A_{sk}\\ &\frac{\partial B_s}{\partial q_k}-\frac{\partial B_k}{\partial q_s}=\frac12\Big[\frac{\partial }{\partial t}+\sum_{m=1}^f\dot q_m\frac{\partial }{\partial q_m}\Big]\Big(\frac{\partial B_s}{\partial \dot q_k}-\frac{\partial B_k}{\partial \dot q_s}\Big) \end{aligned}$$
>

但 $L$ 不唯一，也不一定具有动势的含义。

讨论构造 Lagrangian 的方法。假设已找到一个 Lagrangian $L$：

$$
\sum_{k=1}^f\frac{\partial^2L}{\partial\dot q_s\partial\dot q_k}\ddot q_k+\sum_{k=1}^f\frac{\partial^2L}{\partial\dot q_s\partial q_k}\dot q_k+\frac{\partial^2L}{\partial\dot q_s\partial t}-\frac{\partial L}{\partial q_s}=0\qquad(s=1,2,\dots,f)
$$

（把 $\frac{d}{dt}\big(\frac{\partial L}{\partial \dot q_s}\big)$ 展开）

动力学方程 $\mathbf A\ddot{\vec q}+\vec B=0$，即 $\sum_kA_{sk}\ddot q_k+B_s=0$。已知 $A(q,\dot q,t)$，$B(q,\dot q,t)$，求 $L=K+\vec D\cdot\dot{\vec q}+C$ 中的 $K,D,C$。then

$$
\begin{cases}A_{sk}=\dfrac{\partial^2L}{\partial\dot q_s\partial\dot q_k}\\[2ex] B_s=\displaystyle\sum_k\frac{\partial^2L}{\partial\dot q_s\partial q_k}\dot q_k+\frac{\partial^2L}{\partial\dot q_s\partial t}-\frac{\partial L}{\partial q_s}\end{cases}
$$

来尝试此形式 Lagrangian（注意自变量）：

$$
L(q,\dot q,t)=K(q,\dot q,t)+\sum_{s=1}^fD_s(q,t)\dot q_s+C(q,t)
$$

我们回代，得到

![图 52](/posts/analytical-mechanics-note/fig_52.png)

由第 (1) 式可求出 $K$。为求出 $D_s$ 项，第 (2) 式对 $\dot q_r$ 求导，得

$$
\frac{\partial D_s}{\partial q_r}-\frac{\partial D_r}{\partial q_s}=\frac{\partial B_s}{\partial \dot q_r}-\Big[\frac{\partial }{\partial t}+\sum_{i=1}^f\dot q_i\frac{\partial }{\partial q_i}\Big]\frac{\partial^2K}{\partial\dot q_s\partial\dot q_r}+\frac{\partial^2K}{\partial q_s\partial\dot q_r}-\frac{\partial^2K}{\partial\dot q_s\partial q_r}
$$

$B$ 已知，$K$ 由 $A$ 解；右侧均已知，可解得 $D_s$。利用系数对称性，式子可化简为

$$
\frac{\partial D_s}{\partial q_r}-\frac{\partial D_r}{\partial q_s}=\frac12\Big(\frac{\partial B_s}{\partial \dot q_r}-\frac{\partial B_r}{\partial \dot q_s}\Big)+\Big(\frac{\partial^2K}{\partial q_s\partial\dot q_r}-\frac{\partial^2K}{\partial\dot q_s\partial q_r}\Big)\equiv Z_{sr}
$$

代回原始方程

$$
\frac{\partial C}{\partial q_s}=\frac{\partial D_s}{\partial t}-B_s-\frac{\partial K}{\partial q_s}+\frac{\partial^2K}{\partial\dot q_s\partial t}+\sum_{r=1}^f\Big[\frac{\partial^2K}{\partial q_s\partial\dot q_r}+\frac12\Big(\frac{\partial B_s}{\partial \dot q_r}-\frac{\partial B_r}{\partial \dot q_s}\Big)\Big]\dot q_r\equiv W_s
$$

右边均已知，可求出 $C$。由此可得 $K,D,C$ 的表达式：

$$
K(q,\dot q,t)=\sum_s\sum_r\dot q_s\int_0^1d\tau\Big\{\int_0^1d\tau'\,A_{sr}(q,\tau'\dot q,t)\,\dot q_r\Big\}(q,\tau\dot q,t)
$$

整体为 $(q,\dot q,t)$ 的函数，把 $\dot q$ 部分代 $\tau\dot q$。

$$
\begin{aligned} D_s(q,t)&=\sum_rq_r\int_0^1\tau\,Z_{sr}(\tau q,t)\,d\tau\\ C(q,t)&=\sum_sq_s\int_0^1W_s(\tau q,t)\,d\tau \end{aligned}
$$

**例 3.6.1**　某力学系统运动方程为

$$
\sum_r\underbrace{c_{sr}(t)}_{A_{sr}}\ddot q_r+\underbrace{\sum_r\dot c_{sr}(t)\dot q_r+\sum_ra_{sr}q_r}_{B_s}=0
$$

其中 $a_{sr}=a_{rs}$，$c_{rs}=c_{sr}$，写成 Lagrange 形式。

易得，满足 Lagrangian 存在的条件。由 $\dfrac{\partial^2K}{\partial\dot q_s\partial\dot q_r}=c_{sr}(t)$ 得

$$
K=\sum_s\sum_r\dot q_s\int_0^1d\tau\Big\{\int_0^1d\tau'\,c_{sr}(t)\,\dot q_r\Big\}(\tau\dot q,t)=\frac12\sum_s\sum_rc_{sr}(t)\dot q_s\dot q_r
$$

由 $B_s$ 和 $K$ 易得 $Z_{sr}=0$，故 $D_s=0$。

$$
W_s=-B_s+\frac{\partial^2K}{\partial\dot q_s\partial t}=-\sum_r\dot c_{sr}(t)\dot q_r-\sum_ra_{sr}q_r+\sum_r\dot c_{sr}(t)\dot q_r=-\sum_ra_{sr}q_r
$$

因此

$$
C=\sum_sq_s\int_0^1W_s(\tau q,t)\,d\tau=-\frac12\sum_{s=1}^f\sum_{r=1}^fa_{sr}(t)\,q_sq_r
$$

由此可得

$$
L=K+\vec D\cdot\dot{\vec q}+C=\frac12\sum_s\sum_rc_{sr}(t)\dot q_s\dot q_r-\frac12\sum_s\sum_ra_{sr}\,q_sq_r
$$

e.g. $\ddot q+\gamma\dot q+\omega^2q=0$，$\gamma>0$ 的 Lagrange 形式。

不满足 Lagrangian 存在条件，但可添加因子：

$$
e^{\gamma t}\ddot q+e^{\gamma t}\gamma\dot q+e^{\gamma t}\omega^2q=0
$$

then $A_{sk}=A_{ks}$ ，$\frac{\partial A_{sm}}{\partial \dot q_k}=\frac{\partial A_{km}}{\partial \dot q_s}$ ，

![图 53](/posts/analytical-mechanics-note/fig_53.png)

由 $\dfrac{\partial^2K}{\partial\dot q^2}=e^{\gamma t}$ 得 $K=\frac12e^{\gamma t}\dot q^2$，

$$
\frac{\partial C}{\partial q}-\frac{\partial D}{\partial t}=-B+\frac{\partial^2K}{\partial\dot q\partial t}=-e^{\gamma t}\omega^2q
$$

得 $D=0$，$C=-\frac12e^{\gamma t}q^2$。故

$$
L=\frac12e^{\gamma t}(\dot q^2-\omega^2q^2)
$$

此 Lagrangian 不再具有动势含义。

### 3.7　相对论粒子的 Lagrangian

狭义相对论中：

$$
m\dot{\vec v}=\vec F\ \Rightarrow\ \frac{d}{dt}\Big(\frac{m_0\vec v}{\sqrt{1-(v/c)^2}}\Big)=\vec F
$$

由此来构造 $L$ s.t. $\dfrac{d}{dt}\frac{\partial L}{\partial \vec v}-\frac{\partial L}{\partial \vec r}=\vec F$。对此两方程，可认为 $L$ 不显含 $\vec r$，有

$$
\vec P=\frac{m_0\vec v}{\sqrt{1-v^2/c^2}}=\frac{\partial L}{\partial \vec v}
$$

then

$$
L=\vec v\cdot\int_0^1\frac{m_0\tau\vec v\,d\tau}{\sqrt{1-(\tau v/c)^2}}=-m_0c^2\sqrt{1-(v/c)^2}
$$

此为相对论粒子的 Lagrangian：

$$
L=-m_0c^2\sqrt{1-\frac{v^2}{c^2}}\ \approx\ \frac12m_0v^2-m_0c^2
$$

低速，与动能 $T$ 差常数；高速时，$T=m_0c^2\Big(\dfrac1{\sqrt{1-v^2/c^2}}-1\Big)$。

对自由粒子，能量

$$
E=\vec P\cdot\vec v-L=\frac{m_0c^2}{\sqrt{1-v^2/c^2}}
$$

## Chap. 4　变分原理的积分形式——最小作用量原理

**泛函**（functional） $J[y]$：随函数 $y$ 的形式变化有不同值。泛函：曲线空间 $\to$ 实数集。

泛函定义域为一个无限维空间（曲线空间）：函数 $\to$ 数。$(t_0,t_1)$ 内 $y(t)$ 均独立，一个坐标。

e.g. 两点间路长度。大地视为曲面 $z=z(x,y)$，从 $A$ 到 $B$ 存在不同的 $y=y(x)$。

![图 18](/posts/analytical-mechanics-note/fig_18.png)

路径长度：

$$
J[y]=\int_{x_0}^{x_1}\sqrt{1+\Big(\frac{dy}{dx}\Big)^2+\Big(\frac{\partial z}{\partial x}+\frac{\partial z}{\partial y}\frac{dy}{dx}\Big)^2}\,dx
$$

$$
y\ \text{形式}\ \xrightarrow[\text{映射}]{\ J\ }\ \text{长度值}\qquad\text{函数 }y\Rightarrow\text{ 代表一条路径}
$$

可以问：极值？最值？

### 4.1　泛函极值问题

$$
J[y]=\int_{x_0}^{x_1}\mathcal F(y,y',x)\,dx,\qquad y'=\frac{dy}{dx}
$$

$y$ 也可为向量 $(y_1,\dots,y_k)$。

来令积分下限 $x_0$ 固定，对上限暂不要求。变分：

![图 54](/posts/analytical-mechanics-note/fig_54.png)

求导 & 变分可交换次序。

若 $J$ 在某个特定的函数形式 $\overset{*}{y}(x)$ 处取**极值**，then 有**必要条件** $\delta J=0$。

在不同 $x$ 处，$\delta y$ 为独立的，$\delta J=0$ 要求其在积分限上和积分内各点变分均为零，后者给出

$$
\frac{d}{dx}\frac{\partial \mathcal F}{\partial y_k'}-\frac{\partial \mathcal F}{\partial y_k}=0\qquad\text{L.\ Euler 方程}
$$

**《方法》**　# 变分即泛函的微分

$$
\Phi(\gamma+h)-\Phi(\gamma)=F+R
$$

![图 19](/posts/analytical-mechanics-note/fig_19.png)

- $F$ 线性依赖于 $h$（线性部分）：有限维的线性 $\sum_{i=1}^nA_i h_i$；无限维的线性

$$
\sum_{t_i}A_{t_i}h_{t_i}\ \xrightarrow{\ t_i\ \text{连续}\ }\ \int_{t_0}^{t_1}A(h,\gamma)\cdot h(t)\,dt=F(h,\gamma)
$$

（$A$ 决定 $F$ 的线性性质）

- $R(h,\gamma)=O(h^2)$，即 when $|h|<\varepsilon$，$\big|\frac{dh}{dt}\big|<\varepsilon$ 时，$|R|< C\varepsilon^2$。

这样，泛函 $\Phi$ 可微，$F(h)$ 线性部分称为**微分**或**变分** $\delta\Phi$。

**驻定曲线**（stationary curve） $\gamma$：为使对一切 $h$ 都有 $\delta\Phi=0$ or $F(h,\gamma)=0$ 的曲线（变分为 0）。

> **【Thm（驻定曲线 $\Leftrightarrow$ L. Euler 方程）】**
>
> $\gamma:x=x(t)$ 为 $\Phi(\gamma)=\int_{t_0}^{t_1}L(x,\dot x,t)\,dt$ 在过 $x(t_0)=x_0$，$x(t_1)=x_1$ 两点曲线之间的驻定曲线
> 
> $$\Longleftrightarrow\quad x(t)\ \text{满足}\ \frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x}\Big)-\frac{\partial L}{\partial x}=0\qquad\text{（L.\ Euler 方程）}$$
>

定义泛函 $\Phi(\gamma)=\int_{t_0}^{t_1}L(x(t),\dot x(t),t)\,dt$，它可微。$\gamma=\{(t,x):x=x(t),\ t_0\le t\le t_1\}$ 以 $x(t)$ 为方程的曲线；$L(a,b,c)$ 为三变元可微函数。

$$
\begin{aligned} \Phi(\gamma+h)-\Phi(\gamma)&=\int_{t_0}^{t_1}\big[L(x+h,\dot x+\dot h,t)-L(x,\dot x,t)\big]dt\\ &=\int_{t_0}^{t_1}\Big(\frac{\partial L}{\partial x}h+\frac{\partial L}{\partial \dot x}\dot h\Big)dt+O(h^2)=F(h)+R \end{aligned}
$$

$$
F(h)=\int_{t_0}^{t_1}\Big(\frac{\partial L}{\partial x}h+\frac{\partial L}{\partial \dot x}\dot h\Big)dt\qquad\text{Q：与 }h\text{ 线性相关？}
$$

分部积分

$$
F(h)=\int_{t_0}^{t_1}\frac{\partial L}{\partial x}h\,dt-\int_{t_0}^{t_1}h\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x}\Big)dt+h\frac{\partial L}{\partial \dot x}\Big|_{t_0}^{t_1}
$$

这个也线性：相当于 $\int_{t_0}^{t_1}\big[\delta(t-t_1)-\delta(t-t_0)\big]\frac{\partial L}{\partial \dot x}h\,dt$。

过 $(t_0,x_0)$、$(t_1,x_1)$ 的驻定曲线：

$$
F(h)=\int_{t_0}^{t_1}\Big[\frac{\partial L}{\partial x}-\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x}\Big)\Big]h\,dt+0\qquad(h(t_0)=h(t_1)=0)
$$

$h$ 任意，then $\frac{\partial L}{\partial x}-\frac{d}{dt}\big(\frac{\partial L}{\partial \dot x}\big)=0$。

$L(a,b,c)=\sqrt{1+b^2}$，则 $\Phi(\gamma)$ 为曲线长度。

e.g. 长度的驻定曲线为直线。

$$
L=\sqrt{1+\dot x^2},\qquad \frac{\partial L}{\partial x}=0,\qquad \frac{\partial L}{\partial \dot x}=\frac{\dot x}{\sqrt{1+\dot x^2}}
$$

$$
\begin{aligned} \text{L.\ Euler 方程}\ &\Rightarrow\ \frac{\partial L}{\partial x}-\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x}\Big)=0\ \Rightarrow\ \frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x}\Big)=0\ \Rightarrow\ \frac{\dot x}{\sqrt{1+\dot x^2}}=\mathrm{Const}\\ \dot x&=c_1,\qquad x=c_1t+c_2\quad\text{直线} \end{aligned}
$$

可推广到 $n$ 维空间的参数曲线（$n$ 个“坐标”）：$\gamma=\{(x_1,x_2,\dots,x_n,t),\ x_i=x_i(t),\ t\in[t_0,t_1]\}$。

![图 20](/posts/analytical-mechanics-note/fig_20.png)

泛函变为 $\Phi(\gamma)=\int_{t_0}^{t_1}L(\vec x,\dot{\vec x},t)\,dt$，过 $(t_0,\vec x_0)$、$(t_1,\vec x_1)$ 的驻定曲线满足

$$
\frac{d}{dt}\frac{\partial L}{\partial \dot{\vec x}}-\frac{\partial L}{\partial \vec x}=0
$$

$n$ 个二阶方程：

$$
\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x_1},\frac{\partial L}{\partial \dot x_2},\dots,\frac{\partial L}{\partial \dot x_n}\Big)-\Big(\frac{\partial L}{\partial x_1},\frac{\partial L}{\partial x_2},\dots,\frac{\partial L}{\partial x_n}\Big)=0
$$

（前者含 $\ddot x,\dot x,x,t$；后者含 $\dot x,x,t$。）由 $\vec x(t_0)=\vec x_0$，$\vec x(t_1)=\vec x_1$，$2n$ 个方程确定。

曲线 $\gamma$ 为某个泛函的驻定曲线**与坐标选取无关**。e.g. 笛卡儿系 & 极坐标系中的曲线长度泛函。

**《分析》**　变分：

![图 55](/posts/analytical-mechanics-note/fig_55.png)

$y_k(x_0)$ 已知，$x_0$ 端点确定，$\delta y_k|_{x_0}=0$：

$$
\sum_{k=1}^n\frac{\partial \mathcal F}{\partial y_k'}\delta y_k\Big|_{x_1}+\mathcal F\big|_{x_1}\delta x_1=0
$$

多出了独立变化的 $\delta x_1$，then 要加附加条件确定边界条件。

e.g. 1$x_1$ 处端点确定。

有时，对 $y(x)$ 有限制的前提下求泛函极值（多元函数条件极值 $\to$ 无限元）：**Lagrange 乘子法**。

$$
\text{约束：}\int_{x_0}^{x_1}G(y,x)\,dx=0\qquad(\Psi(\gamma)=0)
$$

$$
\text{变分：}\quad G\big|_{x_1}\delta x_1+\int_{x_0}^{x_1}\sum_{k=1}^n\frac{\partial G}{\partial y_k}\delta y_k\,dx=0\qquad(\times\lambda)
$$

（对变分坐标 $\delta y_k$ 的约束）

$$
\Rightarrow\ \frac{d}{dx}\frac{\partial \mathcal F}{\partial y_k'}-\frac{\partial \mathcal F}{\partial y_k}-\lambda\frac{\partial G}{\partial y_k}=0
$$

（$\delta y_k$ 前的系数，没有 $\delta x_1$）：相应 L. Euler 方程为上式。积分上限给出的边界条件

$$
(\mathcal F+\lambda G)\big|_{x_1}\delta x_1+\sum_{k=1}^n\frac{\partial \mathcal F}{\partial y_k'}\delta y_k\Big|_{x_1}=0
$$

（已利用 $x_0$ 端点固定）

乘子 $\lambda$ 通过 $y(x)$ 代入来解。极大极小还要判断 $\delta^2J$：$\delta^2J>0$ 极小；$\delta^2J<0$ 极大。

e.g. 柱面上 $(R,0,0)$ 和 $(R\cos\theta,R\sin\theta,h)$ 间最短曲线，$x^2+y^2=R^2$。

![图 21](/posts/analytical-mechanics-note/fig_21.png)

曲线参数 $x=R\cos\varphi$，$y=R\sin\varphi$，$z=z(\varphi)$，$0<\varphi<\theta$。长度泛函：

$$
J=\int_0^{\theta}\sqrt{R^2+z'^2}\,d\varphi
$$

Euler 方程

$$
\frac{d}{d\varphi}\frac{z'}{\sqrt{R^2+z'^2}}=0\ \Rightarrow\ z'(\varphi)=\mathrm{Const},\qquad z(\varphi)=\frac{h\varphi}{\theta}
$$

e.g. 平面上有长度为 $l$ 的光滑简单闭合曲线，证所围面积的极值为圆。

曲线参数 $(x(t),y(t))$，$t\in[0,s]$。面积泛函

$$
J=\iint_D dx\,dy=\frac12\oint_C(x\,dy-y\,dx)=\frac12\int_0^s(x\dot y-y\dot x)\,dt
$$

变分

$$
\begin{aligned} &\frac12\int_0^s\Big(\delta x\,\dot y+x\frac{d}{dt}\delta y-\delta y\,\dot x-y\frac{d}{dt}\delta x\Big)dt\\ ={}&\frac12\int_0^s\dot y\,\delta x\,dt-\frac12\int_0^s\dot x\,\delta y\,dt+\underbrace{\frac12x\,\delta y\Big|_0^s}_{=0}-\frac12\int_0^s\dot x\,\delta y\,dt\underbrace{-\frac12y\,\delta x\Big|_0^s}_{=0}+\frac12\int_0^s\dot y\,\delta x\,dt \end{aligned}
$$

$$
\Downarrow\qquad \delta J=\int_0^s\dot y\,\delta x\,dt-\int_0^s\dot x\,\delta y\,dt
$$

不过 $\delta x$、$\delta y$ 并不独立，约束为长度不变：

$$
\int_0^s\sqrt{\dot x^2+\dot y^2}\,dt=l
$$

![图 56](/posts/analytical-mechanics-note/fig_56.png)

引入 Lagrange 乘子，解除 $\delta x$、$\delta y$ 的依赖关系：

$$
\begin{cases}\dot y-\lambda\dfrac{d}{dt}\Big(\dfrac{\dot x}{\sqrt{\dot x^2+\dot y^2}}\Big)=0\\[2ex] \dot x+\lambda\dfrac{d}{dt}\Big(\dfrac{\dot y}{\sqrt{\dot x^2+\dot y^2}}\Big)=0\end{cases}
$$

积分一次 $\Rightarrow$

$$
y-y_0=\lambda\frac{\dot x}{\sqrt{\dot x^2+\dot y^2}}\quad(1),\qquad x-x_0=-\lambda\frac{\dot y}{\sqrt{\dot x^2+\dot y^2}}\quad(2)
$$

$(1)^2+(2)^2\Rightarrow(y-y_0)^2+(x-x_0)^2=\lambda^2$。或坐标平移后

$$
y=\lambda\frac{\dot x}{\sqrt{\dot x^2+\dot y^2}},\quad x=-\lambda\frac{\dot y}{\sqrt{\dot x^2+\dot y^2}}\ \Rightarrow\ x\,dx+y\,dy=0\ \Rightarrow\ x^2+y^2=R^2\qquad\text{曲线为圆}
$$

我们还能在极坐标下求解。极坐标中参数曲线 $\rho=\rho(\theta)$，则

$$
J=\frac12\int_0^{2\pi}\rho^2\,d\theta\ \Rightarrow\ \text{变分}\quad \delta J=\int_0^{2\pi}\rho\,\delta\rho\,d\theta
$$

约束：$\displaystyle\int_0^{2\pi}\sqrt{\rho^2+\rho'^2}\,d\theta=l$ $\Downarrow$ 变分：

$$
\int_0^{2\pi}\Big[\frac{d}{d\theta}\Big(\frac{\rho'}{\sqrt{\rho^2+\rho'^2}}\Big)-\frac{\rho}{\sqrt{\rho^2+\rho'^2}}\Big]\delta\rho\,d\theta=0
$$

引入 Lagrange 乘子 $\lambda$ $\Rightarrow$

$$
\begin{aligned} \rho&=\lambda\Big[\frac{d}{d\theta}\Big(\frac{\rho'}{\sqrt{\rho^2+\rho'^2}}\Big)-\frac{\rho}{\sqrt{\rho^2+\rho'^2}}\Big]\\ \rho\rho'&=\lambda\Big[\frac{d}{d\theta}\Big(\frac{\rho'}{\sqrt{\rho^2+\rho'^2}}\Big)\rho'-\frac{\rho\rho'}{\sqrt{\rho^2+\rho'^2}}\Big]\\ \frac{d}{d\theta}\Big(\frac12\rho^2\Big)&=\lambda\Big[\frac{d}{d\theta}\Big(\frac{\rho'}{\sqrt{\rho^2+\rho'^2}}\Big)\rho'-\frac{\rho\rho'}{\sqrt{\rho^2+\rho'^2}}\Big] \end{aligned}
$$

利用 $\dfrac{d}{d\theta}\Big(-\dfrac{\rho^2}{\sqrt{\rho^2+\rho'^2}}\Big)=\Big[\dfrac{d}{d\theta}\Big(\dfrac{\rho'}{\sqrt{\rho^2+\rho'^2}}\Big)\rho'-\dfrac{\rho\rho'}{\sqrt{\rho^2+\rho'^2}}\Big]$

$$
\Rightarrow\ \frac{d}{d\theta}\Big[\frac{\lambda\rho^2}{\sqrt{\rho^2+\rho'^2}}+\frac{\rho^2}{2}\Big]=0,\qquad\text{得}\quad \frac{\lambda\rho^2}{\sqrt{\rho^2+\rho'^2}}+\frac{\rho^2}{2}=C
$$

平移 s.t. 曲线过极点，then $C=0$ $\Rightarrow\sqrt{\rho'^2+\rho^2}=-2\lambda$。设 $\rho'(0)=0$ 且为极大值点，then

$$
-\frac{d\rho}{\sqrt{4\lambda^2-\rho^2}}=|d\theta|\ \Rightarrow\ \rho(\theta)=(-2\lambda)\cos\theta\qquad\text{曲线为圆}
$$

![图 22](/posts/analytical-mechanics-note/fig_22.png)

e.g. **最速降线**。

![图 23](/posts/analytical-mechanics-note/fig_23.png)

能量：降至 $y$ 处速度为 $v^2=2gy$。下落时间

$$
J=\int_0^a\sqrt{\frac{1+y'^2}{2gy}}\,dx,\qquad \mathcal F=\mathcal F(y(x),y'(x),x)
$$

令 $\mathcal F=\sqrt{\dfrac{1+y'^2}{y}}$，对下落时间取变分。极值条件为

![图 57](/posts/analytical-mechanics-note/fig_57.png)

化简 $\Rightarrow\dfrac{d}{dx}\Big(\frac{\partial \mathcal F}{\partial y'}y'-\mathcal F\Big)=0$，把 $\mathcal F=\sqrt{\frac{1+y'^2}{y}}$ 代入：

$$
\begin{aligned} &\frac{d}{dx}\Big(\frac{y'^2}{\sqrt{(1+y'^2)y}}-\sqrt{\frac{1+y'^2}{y}}\Big)=0 \ \Rightarrow\ \frac{y'^2}{\sqrt{(1+y'^2)y}}-\sqrt{\frac{1+y'^2}{y}}=\mathrm{const}\\ \Rightarrow\ &-\frac{1}{\sqrt{(1+y'^2)y}}=\mathrm{const}\ \Rightarrow\ (1+y'^2)y=2c \end{aligned}
$$

$$
\Rightarrow\ \text{令}\ y'=\cot\frac\theta2,\quad\text{then}\quad y=2c\sin^2\frac\theta2=c(1-\cos\theta)
$$

再由 $dx=\tan\frac\theta2\,dy=2c\sin^2\frac\theta2\,d\theta=c(1-\cos\theta)\,d\theta$，$x(0)=0$，得

$$
x=c(\theta-\sin\theta)\qquad\text{滚轮线}
$$

$$
\begin{aligned} &\text{d'Alembert, Lagrange}&&\Rightarrow\ \text{微分变分原理}\\ &\text{Hamilton}&&\Rightarrow\ \text{积分变分原理} \end{aligned}
$$

### 4.2　Hamilton Principle

理想完整约束系统，Lagrange Eq.

$$
\frac{d}{dt}\frac{\partial L}{\partial \dot q_k}-\frac{\partial L}{\partial q_k}=0\qquad k=1,2,\dots,f
$$

对应的积分变分原理（Hamilton）：

> **【Thm（Hamilton 原理）】**
>
> 理想完整有势系统，对所有符合定界点条件 $(t_0,q_k(t_0))$ 和 $(t_1,q_k(t_1))$ 和符合约束条件的**轨道**，**实际轨道作用量取极值**。
> 
> $$\text{作用量}\quad S[q]=\int_{t_0}^{t_1}L(q(t),\dot q(t),t)\,dt\qquad\text{（轨道 }q=q(t)\text{ 的泛函）}$$
> 
> $$\text{Hamilton：}\quad\delta S=0$$
>

$$
\delta S\ \Longleftrightarrow\ \text{泛函极值条件}\ \Longleftrightarrow\ \text{L.\ Euler 方程}
$$

Hamilton Principle 前提：理想完整有势系统。但可不当作对原理的限制，一般认为：若把一切相互作用各部分都包括到系统中，系统必将保守，约束也成为相互作用的一部分 $\Rightarrow$ Hamilton 原理的普遍性。

若有非有势力，引入虚功 $\delta W$ 到变分中：

$$
\int_{t_0}^{t_1}\big[\delta L(q,\dot q,t)+\delta W\big]dt=0
$$

$*$ 作用量可能极大也可能极小。

### 4.3　循环坐标 & 诺特定理

**循环坐标**（cyclic coordinate）（$\leftarrow$ 循环运动）：$L=L(q,\dot q,t)$ 中不显含的广义坐标。

$$
\frac{\partial L}{\partial q_s}=0\ \Rightarrow\ \frac{d}{dt}\frac{\partial L}{\partial \dot q_s}=0
$$

$q_s$ 对应广义动量 $p_s=\frac{\partial L}{\partial \dot q_s}=\mathrm{Const}$：广义动量积分。

物理意义：对称性 & 守恒律。

$$
\text{与 }q_s\text{ 无关}\ \Rightarrow\ \text{某种对称性};\qquad \text{}p_s\text{ 不变}\ \Rightarrow\ \text{某种守恒律}
$$

平移对称性 $\Rightarrow$ 动量守恒；旋转对称性 $\Rightarrow$ 角动量守恒。

不显含 $t$，$L$ 有时间平移对称性，有

$$
\frac{d}{dt}\Big(\sum_{k=1}^f\frac{\partial L}{\partial \dot q_k}\dot q_k\Big)-\frac{dL}{dt}=0
$$

$\Big(\text{LHS}=\sum_k\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)\dot q_k+\sum_k\frac{\partial L}{\partial \dot q_k}\ddot q_k-\frac{dL}{dt}=\sum_k\frac{\partial L}{\partial q_k}\dot q_k+\frac{\partial L}{\partial \dot q_k}\ddot q_k-\frac{dL}{dt}=-\frac{\partial L}{\partial t}=0\Big)$

有 $\dfrac{d}{dt}\Big(\sum_{k=1}^fp_k\dot q_k-L\Big)=0$，故

$$
\sum_{k=1}^fp_k\dot q_k-L=\mathrm{Const}=h
$$

由于 $T=T_2+T_1+T_0$（$T_2$：$\dot q$ 二次齐次式；$T_1$：$\dot q$ 一次齐次式；$T_0$：与 $\dot q$ 无关），类似的有 $V=V_1+V_0$（$V_1$：$\dot q$ 一次式；$V_0$：与 $\dot q$ 无关），$L=T-V$。then

$$
\sum_{k=1}^fp_k\dot q_k=\sum_{k=1}^f\frac{\partial L}{\partial \dot q_k}\dot q_k=2T_2+T_1-V_1\qquad\text{（根据 }n\text{ 次齐次式得到）}
$$

> **【广义能量积分】**
> 
> $$\sum_{k=1}^fp_k\dot q_k-L=T_2-T_0+V_0=H=\text{常数}\qquad\text{（广义能量）}$$
>

(1) 约束稳定（约束中不显含时间）。此时 $\frac{\partial \vec r_i}{\partial t}=0$，

$$
T_0=\sum_{i=1}^N\frac12m_i\Big(\frac{\partial \vec r_i}{\partial t}\Big)^2=0,\qquad T_1=\sum_{\alpha=1}^f\sum_{i=1}^Nm_i\frac{\partial \vec r_i}{\partial t}\cdot\frac{\partial \vec r_i}{\partial q_\alpha}\dot q_\alpha=0
$$

then $T=T_2$，$T_1=T_0=0$。

(2) 势能与 $\dot q$ 无关：$V=V_0$。

$$
H=T+V=\text{常数}
$$

> **【Noether Thm】**
>
> 系统的一个**可微对称性**（变换不变性）必对应一个运动积分或守恒量。

$f$ 自由度系统：$f$ 个独立广义坐标 $+$ 时间 $t$ $\Rightarrow$ $f+1$ 维空间。来对 $f+1$ 维空间作**坐标变换**：

$$
\begin{aligned} t^*&=U_0(t,q_1,\dots,q_f,a_1,\dots,a_r)=U_0(t,q,a)\\ q_k^*&=U_k(t,q_1,\dots,q_f,a_1,\dots,a_r)=U_k(t,q,a) \end{aligned}
$$

此变换依赖于 $r$ 个独立参数。假设所有 $U_k\in C^2$ 且 Jacobi $J=\Big|\frac{\partial U}{\partial q}\Big|\neq0$，则存在逆变换

$$
t=\bar U_0(t^*,q^*,a),\qquad q_k=\bar U_k(t^*,q^*,a)
$$

假设 $a_s=0$（$s=1,2,\dots,r$）时为**恒等变换**。

无限小变换：

$$
\begin{aligned} t^*&=U_0(t,q,0)+\sum_{s=1}^r\xi_0^s\,\Delta a_s\\ q_k^*&=U_k(t,q,0)+\sum_{s=1}^r\xi_k^s\,\Delta a_s \end{aligned} \qquad\text{其中}\quad \xi_0^s=\frac{\partial U_0(t,q,a)}{\partial a_s}\Big|_{a=0}
$$

变换也可简化为 $t^*=t+\Delta t$，$q_k^*=q_k+\Delta q_k$。

**4.3　循环坐标 & 诺特定理**

诺特 Thm：系统的一个可微对称性（或变换对称性）必对应一个运动积分（或守恒量）。

$f$ 自由度，加入 $t$ 扩充为 $f+1$ 维。$f+1$ 维坐标变换

$$
q_k'=U_k(t,q,a_1,a_2,\dots,a_r),\qquad t'=U_0(t,q,a_1,a_2,\dots,a_r)\qquad\text{（}a_s\text{：可连续变换参数）}
$$

若 $J=\Big|\dfrac{\partial(U_0,U)}{\partial(t,q)}\Big|\neq0$，$U\in C^2$，则有逆变换

$$
t=\bar U_0(t',q',a),\qquad q_k=\bar U_k(t',q',a)
$$

令 $a$ 为零时 $U$ 为恒等变换：$t=U_0(t,q,0)$，$q_k=U_k(t,q,0)$。

无限小变换：

$$
\begin{aligned} t'&=t+\Delta t=U_0(t,q,0)+\sum_{s=1}^r\xi_0^s\,\Delta a_s\\ q_k'&=q_k+\Delta q_k=U_k(t,q,0)+\sum_{s=1}^r\xi_k^s\,\Delta a_s \end{aligned} \qquad \xi_0^s=\frac{\partial U_0(t,q,a)}{\partial a_s}\Big|_{a=0}\ \text{（对 }a_s\text{ 的偏导）}
$$

定义 $[t_0,t_1]$ 作用量

$$
S=\int_{t_0}^{t_1}L(q,\dot q,t)\,dt\qquad\text{（}L\text{：Lagrange 量）}
$$

每条曲线 $\gamma:q_k=q_k(t)$ 对应一个作用量。最小作用量原理（找作用量最小的一条曲线）& Lagrange Eq. 一致（运动方程）。

（无限小）经过变换 $U$ $\to$ $\gamma$ 变为临近曲线 $\gamma':q_k'=q_k'(t')$。保持 Lagrange 函数形式不变：

$$
S[\gamma']=\int_{t_0'}^{t_1'}L(q',\dot q',t')\,dt'
$$

具体变化：

$$
\Delta S=S[\gamma']-S[\gamma]=\int_{t_0'}^{t_1'}L(q',\dot q',t')\,dt'-\int_{t_0}^{t_1}L(q,\dot q,t)\,dt
$$

由 $dt'=\Big(1+\dfrac{d\Delta t}{dt}\Big)dt$，

$$
\Delta S=\int_{t_0}^{t_1}\Big[L(q+\Delta q,\dot q+\Delta\dot q,t+\Delta t)\Big(1+\frac{d\Delta t}{dt}\Big)-L(q,\dot q,t)\Big]dt
$$

$\Delta q$、$\Delta t$ 已得：

$$
\Delta q_k=\underbrace{\delta q_k}_{\text{时间不动的变化}}+\dot q_k\Delta t,\qquad \Delta\dot q_k=\delta\dot q_k+\underbrace{\ddot q_k\Delta t}_{\text{}\Delta t\text{ 变化部分}}
$$

$$
\Rightarrow\ \Delta S=\int_{t_0}^{t_1}\Big[L\frac{d(\Delta t)}{dt}+\Big(\frac{\partial L}{\partial t}+\sum_{k=1}^f\frac{\partial L}{\partial q_k}\dot q_k+\sum_{k=1}^f\frac{\partial L}{\partial \dot q_k}\ddot q_k\Big)\Delta t+\sum\frac{\partial L}{\partial q_k}\delta q_k+\sum\frac{\partial L}{\partial \dot q_k}\delta\dot q_k\Big]dt
$$

由 $\delta\dot q_k=\dfrac{d}{dt}\delta q_k$（变分与求导可交换次序）得

![图 58](/posts/analytical-mechanics-note/fig_58.png)

$$
\tilde\xi_k^s=\xi_k^s-\dot q_k\xi_0^s\qquad\text{（}\delta q_k\text{ 前的系数）}
$$

前面过程中未考虑 Lagrangian 形式变化 $L(q,\dot q,t)\to L'(q,\dot q,t)$：一般变换后 $L$ 的形式会变。确定运动不会随坐标变换而改变，相应作用量也不变？

$$
\int_{t_0}^{t_1}L(q,\dot q,t)\,dt=\int_{t_0'}^{t_1'}L'(q',\dot q',t')
$$

若 Lagrangian 形式不变 $\Rightarrow\int_{t_0}^{t_1}L(q,\dot q,t)\,dt=\int_{t_0'}^{t_1'}L(q',\dot q',t')\,dt$：作用量为变换不变量。

**Def（对称变换）**　若哈密顿作用量为无限小变换的不变量，$\Delta S=0$。

另一形式：$L'(q,\dot q,t)=L(q,\dot q,t)+\dfrac{d}{dt}\lambda(q,t)$（准不变量）。无限小变换下，$\lambda$ 也为一阶小，可用 $\Delta\lambda$ 代替 $\lambda$，且 $\Delta\lambda(q',t')=\Delta\lambda(q,t)$。

**Def（准对称变换）**

$$
\Delta S=-\int_{t_0}^{t_1}\frac{d}{dt}(\Delta\lambda)\,dt
$$

对称变换为准对称变换的特殊形式。取 $\Delta\lambda=\sum_{s=1}^r\lambda^s\Delta a_s$，由作用量不变可得

> **【Thm（诺特定理）】**
>
> 设无限小变换 $t'=t+\sum_{s=1}^r\xi_0^s\Delta a_s$，$q_k'=q_k+\sum_{s=1}^r\xi_k^s\Delta a_s$ 为理想完整保守系统的准对称变换，则系统存在 $r$ 个线性独立的初积分（守恒量），形如
> 
> $$\sum_{k=1}^fp_k\xi_k^s-E\xi_0^s+\lambda^s=C^s$$
>
> $C^s$ 为常数，$\Delta L=\dfrac{d}{dt}\sum_{s=1}^r\lambda^s\Delta a_s$，$E=\sum_{k=1}^fp_k\dot q_k-L$。
>

注意 $\xi_k^s$ 的定义：$t'=t+\sum_{s=1}^r\xi_0^s\Delta a_s$，$q_k'=q_k+\sum_{s=1}^r\xi_k^s\Delta a_s$。

揭示对称性与守恒律。e.g. 时间平移对称性：Lagrangian 不显含时间。则 $t'=t+\Delta t$，$q_k'(t')=q_k(t)$。则 $\Delta t$ 视为参数 $\Delta a_1$，$r=1$：

$$
\begin{cases}t'=t+(1)\Delta a_1\\ q'=q\end{cases}\qquad \xi_0^1=1,\quad \xi_k^1=0
$$

存在 $r=1$ 个守恒量：

$$
\begin{aligned} &L\xi_0^1+\sum_{k=1}^f\frac{\partial L}{\partial \dot q_k}\tilde\xi_k^1+\lambda^s=C^s,\qquad \tilde\xi_k^s=\xi_k^s-\dot q_k\xi_0^s\\ \Rightarrow\ &L+\sum_{k=1}^f\frac{\partial L}{\partial \dot q_k}(-\dot q_k)+\lambda^s=C^s \end{aligned}
$$

$L$ 不变 $\Rightarrow\Delta\lambda=0$，故 $\sum_{k=1}^f\dot q_k\frac{\partial L}{\partial \dot q_k}-L$ 即守恒量，即能量。

*20201012*

**例：椭圆摆**。初始静止，$\theta(t=0)=\theta_0$。

![图 24](/posts/analytical-mechanics-note/fig_24.png)

摆锤位置 $\begin{cases}x'=x+l\sin\theta\\ y'=l\cos\theta\end{cases}$，速度 $\dot x'=\dot x+l\dot\theta\cos\theta$，$\dot y'=-l\sin\theta\,\dot\theta$。

Lagrangian

$$
L=\frac12(M+m)\dot x^2+ml\dot x\dot\theta\cos\theta+\frac12ml^2\dot\theta^2+mgl\cos\theta
$$

$x$ 为循环坐标：$p_x=\frac{\partial L}{\partial \dot x}=(M+m)\dot x+ml\cos\theta\,\dot\theta=p$，守恒 $\Rightarrow$ 得 $\dot x=\dfrac{p-ml\dot\theta\cos\theta}{M+m}$。

系统 Routh 函数

![图 59](/posts/analytical-mechanics-note/fig_59.png)

得 Routh 函数

$$
R=\dot xp_x-L=\frac{p^2-ml\big[(M+m\sin^2\theta)l\dot\theta^2+2p\dot\theta\cos\theta\big]}{2(M+m)}-mgl\cos\theta
$$

小摆幅条件，保留到二阶小：

$$
R\simeq\frac{p^2}{2(M+m)}-\frac{ml}{2(M+m)}\big[Ml\dot\theta^2+2p\dot\theta-(M+m)g\theta^2\big]
$$

Routh 方程

$$
\begin{aligned} &\frac{d}{dt}\Big(\frac{\partial R}{\partial \dot\theta}\Big)-\frac{\partial R}{\partial \theta}=0\\ \Rightarrow\ &\frac{d}{dt}\Big(\frac{mMl^2}{M+m}\dot\theta+\frac{mpl}{M+m}\Big)+mgl\theta=0\\ \Rightarrow\ &\frac{mM}{M+m}l^2\ddot\theta+mgl\theta=0\ \Rightarrow\ \omega=\sqrt{\frac{(M+m)g}{Ml}} \end{aligned}
$$

进而可得

$$
\theta=\theta_0\cos\omega t,\qquad x=-\frac{ml\theta_0\cos\omega t}{M+m}
$$

**例 4.4.2**　两自由度完整力学系统 Lagrangian

$$
L=\frac12\frac{\dot q_1^2}{a+bq_2^2}+\frac12\dot q_2^2-\frac12cq_2^2
$$

$L$ 与 $q_1$ 无关，$q_1$ 为循环坐标：

$$
\frac{\partial L}{\partial \dot q_1}=\frac{\dot q_1}{a+bq_2^2}=\mathrm{Const}=p_1
$$

用 $p_1$ 反解循环坐标的 $\dot q_1$：$\dot q_1=p_1(a+bq_2^2)$。

$$
\begin{aligned} R=\dot q_1p_1-L&=p_1^2(a+bq_2^2)+\frac12cq_2^2-\frac12p_1^2(a+bq_2^2)-\frac12\dot q_2^2\\ &=\frac12p_1^2(a+bq_2^2)+\frac12cq_2^2-\frac12\dot q_2^2 \end{aligned}
$$

Routh 方程

$$
\begin{aligned} &\frac{d}{dt}\Big(\frac{\partial R}{\partial \dot q_2}\Big)-\frac{\partial R}{\partial q_2}=0\\ \Rightarrow\ &-\ddot q_2-(p_1^2b+c)q_2=0\\ \Rightarrow\ &\ddot q_2+(p_1^2b+c)q_2=0,\qquad q_2=A_2\cos\big(\sqrt{p_1^2b+c}\,t+\varphi\big) \end{aligned}
$$

$\dot q_1=(a+bq_2^2)p_1\Rightarrow q_1$。

### 4.5　最小作用量原理

> **【Thm】**
>
> 所有可能运动中，实际运动作用量取极值。

不同具体化：(i) 不同作用量定义，e.g. Hamilton $S\equiv\int L\,dt$；(ii)“所有可能运动”范围，e.g. Hamilton：$t_0$ 在 $q(t_0)$、$t_1$ 在 $q(t_1)$ 的所有 $q(t)$。

Leibniz 的作用量 $S_{\text{Leibniz}}\equiv\int_{t_0}^{t_1}2T\,dt$。理想完整约束下系统稳定保守：$2T=L+E$。 比 Hamilton 的多 $E$ $\to$ 比较 $E$ 相同的不同轨道：$E$ 一样，通过 $q_1$、$q_2$ 时间 $t_1$、$t_2$ 不一定一样。变分时端点固定，过端点时间不固定。

**1. Maupertuis**　若势函数为广义速度 1 次式，$V=V_0+V_1$，则

$$
S_{\text{Mau}}=\int_{t_0}^{t_1}\sum_{k=1}^f\dot q_kp_k\,dt=\sum_{k=1}^f\int_{q(t_0)}^{q(t_1)}p_k\,dq_k
$$

易得 $\sum_{k=1}^f\dot q_kp_k=2T_2+T_1-V_1$；若系统稳定 $T=T_2$：$\Rightarrow\sum_{k=1}^f\dot q_kp_k=2T-V_1$。得 Maupertuis 原理：

> **【Thm（Maupertuis）】**
>
> 理想完整定常约束的保守系统，在符合约束的位形空间给定两点间**能量相同的所有可能轨道**，
> 
> $$S=\int\sum p_k\dot q_k\,dt=\sum\int p_k\,dq_k\quad\text{取极值}.$$
>

*证明.* $S=\sum\int p_k\,dq_k$ 在约束 $E-h=0$ 下变分 $\Rightarrow$ 引入 Lagrange 乘子，辅助函数

$$
F=\sum_{k=1}^f\dot q_kp_k-\lambda(E-h)=2T-\underbrace{V_1}_{\text{可以有广义势}}-\lambda(T+V_0-h)
$$

则 $\delta S=0\Rightarrow\delta\int_{t_0}^{t_1}F\,dt=0$。且能令起始时间固定：$\Delta t_0=dt_0+\delta t_0=0$。终点时刻 $t_1$ 不固定，但终点坐标固定：

$$
\Delta q_k\big|_{t=t_1}=\delta q_k\big|_{t=t_1}+\dot q_k\Delta t_1=0,\qquad\text{即}\quad \delta q_k\big|_{t=t_1}=-\dot q_k\Delta t_1
$$

进一步

![图 60](/posts/analytical-mechanics-note/fig_60.png)

各变分独立，则

$$
\Big(F-\frac{\partial F}{\partial \dot q_k}\dot q_k\Big)\Big|_{t=t_1}=0\ \ \text{（边条件）},\qquad \frac{d}{dt}\Big(\frac{\partial F}{\partial \dot q_k}\Big)-\frac{\partial F}{\partial q_k}=0
$$

注意到

$$
\Rightarrow\ \sum_{k=1}^f\dot q_k\frac{d}{dt}\Big(\frac{\partial F}{\partial \dot q_k}\Big)-\frac{\partial F}{\partial q_k}\dot q_k=\frac{d}{dt}\Big(\sum_{k=1}^f\dot q_k\frac{\partial F}{\partial \dot q_k}-F\Big)=0
$$

由边条件 $\big(F-\frac{\partial F}{\partial \dot q_k}\dot q_k\big)\big|_{t=t_1}=0$，得 $F-\frac{\partial F}{\partial \dot q_k}\dot q_k\equiv0$。

把 $F$ 形式代入方程 $F=2T-V_1-\lambda(T+V_0-h)$，得

$$
\begin{aligned} &2T-V_1-\lambda(T+V_0-h)-(4T-V_1-\lambda2T)\equiv0\\ &-2T-\lambda(-T+V_0-h)\equiv0,\qquad\text{即}\quad 2T+\lambda(-T+V_0-h)\equiv0 \end{aligned}
$$

约束方程消去 $h\Rightarrow(1-\lambda)T=0$，得 $\lambda=1$。$E-h=0$，即 $T+V_0-h=0$。得 $F=L+h$。 $\square$

仅与 Lagrange 函数差一常数，而上述由 $\delta S_{\text{Mau}}=0$ 推得 $\frac{d}{dt}\frac{\partial F}{\partial \dot q_k}-\frac{\partial F}{\partial q_k}=0$，故与 Hamilton 等价。

**Summary**　Maupertuis：$E\,(=T+V_0)$ 一定时，

$$
S=\int\sum p_k\dot q_k\,dt=\sum\Big(\int p_k\,dq_k\Big)\ \text{取极值}.
$$

### 4.6　作用量的 Jacobi 形式——最短路径原理

ICCC：理完定保 System（理想、完整、定常、保守）。动能

$$
T=T_2=\frac12\sum_{k,l=1}^fm_{kl}\dot q_k\dot q_l\qquad(m_{kl}\ \text{为广义坐标函数})
$$

有 $2T=\sum_{k,l=1}^fm_{kl}\dot q_k\dot q_l$；另一方面 $2T=2(E-V_0)$。$V_1=\sum_{k=1}^fG_k\dot q_k$，Maupertuis 作用量

$$
S_{\text{Mau}}=\int\sum p_k\dot q_k\,dt=\int(2T-V_1)\,dt
$$

$$
2T\,dt=\sqrt{2(E-V_0)\sum_{k,l=1}^fm_{kl}\,dq_k\,dq_l}
$$

则

$$
S=\int_{q(t_0)}^{q(t_1)}\Big[\sqrt{2(E-V_0)\sum_{k,l=1}^fm_{kl}\,dq_k\,dq_l}-\sum_{k=1}^fG_k\,dq_k\Big]
$$

若势能与广义速度无关，作用量的 Jacobi 形式：

> **【作用量的 Jacobi 形式】**
> 
> $$S=\int_{q(t_0)}^{q(t_1)}\sqrt{2(E-V_0)\sum_{k,l=1}^fm_{kl}\,dq_k\,dq_l}$$
>
> 与 $t$ 无关，只与空间坐标有关：**纯几何量**。
>

$m_{kl}$：度规（?）。作用量可解释为 $f$ 维弯曲空间始末两点路程长度：**最短路程原理**。

e.g. $\begin{cases}\ddot x+x^3=0\\ x(0)=0,\quad x(1)=2\end{cases}$没有解析解。

哈密顿作用量 $S=\int\big(\frac12\dot x^2-\frac14x^4\big)dt$。

$$
x(t)=\sum_{k=1}^na_kt^k\qquad\text{（取多项式解，}a_k\text{ 为参量）}
$$

代入 $x(1)=2$，得 $\sum_{k=1}^na_k=2$，独立参量数为 $n-1$：$a_n=2-a_1-\dots-a_{n-1}$。代入作用量，对 $a_1,\dots,a_{n-1}$ 偏导为零（量子力学变分法）。

### 4.7　最小作用量原理在物理学其他领域的应用

- e.g. 电路：**最小耗散原理**——电流实际分布使电路耗散功率取极小值。

- e.g. 静电学：导体电荷实际分布使系统静电能取极小值。

- e.g. H. L. Helmholtz 热学系统：

$$
\int_{t_0}^{t_1}\big[\delta(-F+E_k)+\delta A\big]=0
$$

$F$ 为系统自由能，$F=E-TS$；$E_k$ 为系统动能；$A$ 为外界对系统做功。独立坐标：系统位置、体积、温度。

### 4.8　瑞利—里兹方法

利用最小作用量原理得近似解。

### 4.9　经典力学 & 几何光学

质点在三维空间的运动，若质点仅受有势力 $V(\vec r)$，在笛卡尔坐标系下 $ds=\sqrt{dx^2+dy^2+dz^2}$。Jacobi 形式作用量

$$
S_{\text{Jacobi}}=\int_{r_0}^{r_1}\sqrt{2m(E-V)}\,ds
$$

**Thm（费马原理）**　$S=\int_{r_0}^{r_1}n\,ds$。（二者类比）

### 4.10　费马原理到波动光学——路径积分量子化

单缝衍射：

![图 25](/posts/analytical-mechanics-note/fig_25.png)

$P$ 的振幅为从 $S$ 出发各路径光的复振幅的叠加：

$$
A\propto\sum_pe^{i\frac{2\pi}{\lambda}S_p}
$$

$\lambda$：波长；$S_p$：路程 $p$ 的光程；$\sum_p$：对所有可能路径积分。

现在让缝无限大，中间看成有无穷多缝：

![图 26](/posts/analytical-mechanics-note/fig_26.png)

路径连续变化：

$$
A\propto\int e^{i\frac{2\pi}{\lambda}S}\,\mathcal D[\vec r]
$$

（$S$：光程，波动光学中的作用量；$\int\mathcal D[\vec r]$：无穷维积分）

光学系统线度 $\gg$ 波长 $\lambda$ 时，$e^{i\frac{2\pi}{\lambda}S(\vec r)}$ 在光学系统尺度下剧，除非取极值时，不相互抵消。

---

## Part.3　有心力场与微振动

太懒了，太摸鱼了。

这学期选了固体、广相、量子、电动，还有巨硬的英语课，开学三周过去了还没调整回正常的学习状态😅

差不多得了。

极值时，波动光学 $\to$ 几何光学；路径积分 $\to$ 费马原理。

作用量改写为 $\theta=\int_{r_0}^{r_1}\vec k\cdot d\vec r$。微观系统 $\vec p=\hbar\vec k$，则波动力学

$$
S=\frac1\hbar\int_{r_0}^{r_1}\vec p\cdot d\vec r\qquad\Big(\int\sum p_k\,dq_k\Big)
$$

直接用 Maupertuis 作用量 $S=\int_{r_0}^{r_1}\vec p\cdot d\vec r$。路径积分：

$$
A\propto\int e^{\frac i\hbar\int_{r_0}^{r_1}\vec p\cdot d\vec r}\,\mathcal D[\vec r]
$$

不过 Maupertuis 形式初末时间不定，能量固定，不便于计算；通常采用 Hamilton 形式作用量计算路径积分：

$$
K(\vec r_1,t_1;\vec r_0,t_0)\propto\int e^{\frac i\hbar\int_{t_0}^{t_1}L(\vec r,\dot{\vec r},t)\,dt}\,\mathcal D[\vec r]\qquad\text{要求}\ \vec r(t_1)=\vec r_1,\ \vec r(t_0)=\vec r_0
$$

（$t_0$、$\vec r_0$ 出发，到 $t_1$、$\vec r_1$ 的概率幅）

**路径积分量子化**：这与 Schrödinger 方程等价。

**例 4.10.1**　一维自由粒子的传播子。将时间间隔 $t_1-t_0$ $N$ 等分，$\varepsilon=(t_1-t_0)/N$。重写 $t_0\overset{\text{def}}{=}t_0$，$t_N\overset{\text{def}}{=}t_1$，各 $\{t_i\}_{i=1}^N$ 位置为 $x_i$。第 $i$ 段间隔内：位置 $\dfrac{x_{i-1}+x_i}{2}$，速度 $\dfrac{x_i-x_{i-1}}{\varepsilon}$，时间 $\varepsilon$。因此有（$x_0$ 与 $x_N$ 已定）

$$
K(\vec r_N,t_N;\vec r_0,t_0)=\underbrace{C_N}_{\text{某个常数}}\prod_{i=1}^{N-1}\int_{-\infty}^{+\infty}dx_i\times\exp\Big[\frac{im}{2\hbar\varepsilon}\sum_{i=1}^N(x_i-x_{i-1})^2\Big]
$$

（自由粒子 $L=\frac12mv^2$，$S\simeq L\cdot\varepsilon$）具体写出来：

$$
\int_{-\infty}^{+\infty}\!\!\cdots\int_{-\infty}^{+\infty}dx_1\,dx_2\cdots dx_{N-1}\,\exp\frac{im}{2\hbar\varepsilon}\big[(x_1-x_0)^2+(x_2-x_1)^2+\dots+(x_N-x_{N-1})^2\big]
$$

利用

$$
\int_{-\infty}^{+\infty}dx\,\exp\big(\alpha(x-x_1)^2+\beta(x_2-x)^2\big)=\sqrt{\frac{-\pi}{\alpha+\beta}}\exp\Big(\frac{\alpha\beta}{\alpha+\beta}(x_2-x_1)^2\Big)
$$

$\exp\frac{im}{2\hbar\varepsilon}\big[(x_1-x_0)^2+(x_2-x_1)^2+\dots\big]$ 中前两项 $\to(x_0-x_2)^2$，… 不断缩并。令 $C_N=\Big(\dfrac{2\pi i\hbar\varepsilon}{m}\Big)^{-N/2}$，则

$$
K(\vec r_1,t_1;\vec r_0,t_0)=\Big[\frac{m}{2\pi i\hbar(t_1-t_0)}\Big]^{1/2}\exp\Big(\frac{im}{2\hbar}\frac{(x_1-x_0)^2}{t_1-t_0}\Big)
$$

与直接取经典轨道……

**例 4.10.2**　路径积分原理表述 $\Rightarrow$ 微观粒子运动方程。

$$
\psi(\vec r,t)=\int K(\vec r,t;\vec r',t')\,\psi(\vec r',t')\,d^3r'
$$

令 $t=t'+\varepsilon$，$t'=0$，则 $\psi(\vec r,\varepsilon)=\int K(\vec r,\varepsilon;\vec r',0)\,\psi(\vec r',0)\,d^3r'$。由

$$
K(\vec r,\varepsilon;\vec r',0)=\Big(\frac{m}{2\pi i\hbar\varepsilon}\Big)^{3/2}\exp\Big(\frac i\hbar\Big\{\frac1{2\varepsilon}m(\vec r-\vec r')^2-\varepsilon V(\vec r')\Big\}\Big)
$$

则

$$
\psi(\vec r,\varepsilon)=\Big(\frac{m}{2\pi i\hbar\varepsilon}\Big)^{3/2}\int\exp\Big(\frac i\hbar\Big\{\frac1{2\varepsilon}m(\vec r-\vec r')^2-\varepsilon V(\vec r')\Big\}\Big)\psi(\vec r',0)\,d^3r'
$$

$\exp\big(\frac{im}{2\hbar\varepsilon}|\vec r-\vec r'|^2\big)$ 在 $\varepsilon\to0$ 时剧烈振荡，只有 $\vec r'$ 与 $\vec r$ 很靠近时才对积分有贡献。取 $\vec r'=\vec r+\vec\eta$：

$$
\psi(\vec r,\varepsilon)=\int\exp\Big(\frac{im}{2\hbar\varepsilon}\eta^2-\frac{i\varepsilon V(\vec r+\vec\eta)}{\hbar}\Big)\psi(\vec r+\vec\eta,0)\,d^3\eta
$$

在 $\vec r$ 附近，对 $\vec\eta$ 展开：

$$
\exp\Big[-\frac{i\varepsilon V(\vec r+\vec\eta)}{\hbar}\Big]\psi(\vec r+\vec\eta,0)=\Big[1-\frac{i\varepsilon V(\vec r)}{\hbar}+\vec\eta\cdot\nabla+\frac12(\vec\eta\cdot\nabla)^2\Big]\psi(\vec r,0)
$$

$$
\psi(\vec r,\varepsilon)=\Big(\frac{m}{2\pi i\hbar\varepsilon}\Big)^{3/2}\int d^3\eta\,\exp\Big(\underbrace{\frac{im}{2\hbar\varepsilon}}_{-\alpha}\eta^2\Big)\times\Big[1-\frac{i\varepsilon V(\vec r)}{\hbar}+\vec\eta\cdot\nabla+\frac12(\vec\eta\cdot\nabla)^2\Big]\psi(\vec r,0)
$$

公式

$$
\int_{-\infty}^{+\infty}e^{-\alpha\eta^2}d\eta=\sqrt{\frac\pi\alpha},\qquad \int_{-\infty}^{+\infty}\eta^2e^{-\alpha\eta^2}d\eta=-\frac{\partial }{\partial \alpha}\int_{-\infty}^{+\infty}e^{-\alpha\eta^2}d\eta=\frac12\sqrt{\frac{\pi}{\alpha^3}}
$$

得

$$
\psi(\vec r,\varepsilon)-\psi(\vec r,0)=-\frac i\hbar\varepsilon\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big]\psi(\vec r,0)
$$

令 $\varepsilon\to0$ 得

$$
\frac{\partial \psi}{\partial t}=-\frac i\hbar\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big]\psi,\qquad i\hbar\frac{\partial \psi}{\partial t}=\Big(-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big)\psi
$$

即 Schrödinger 方程。

## Chap. 5　有心力场

### 5.1　有心力一般性质

$$
\vec F(\vec r)=-f(r)\frac{\vec r}{r}
$$

二体问题，相互作用仅为有心力，then

$$
L=\frac12m_1\dot{\vec r}_1^{\,2}+\frac12m_2\dot{\vec r}_2^{\,2}-V(|\vec r_2-\vec r_1|)
$$

引入 $\vec R=\dfrac{m_1\vec r_1+m_2\vec r_2}{m_1+m_2}$，$\vec r=\vec r_2-\vec r_1$，则

$$
L=\frac12M\dot R^2+\frac12\mu\dot r^2-V(r),\qquad \mu=\frac{m_1m_2}{m_1+m_2}
$$

来证有心力场下角动量守恒：系统对 $\varphi$ 对称。

Noether：引入无穷小变换

$$
\begin{cases}x'=x-y\,\delta\varphi\\ y'=y+x\,\delta\varphi\\ z'=z\\ t'=t\end{cases}\qquad\text{或}\qquad \begin{cases}x=x'+y'\delta\varphi\\ y=y'-x'\delta\varphi\\ z=z'\\ t=t'\end{cases}
$$

参量为 $\delta\varphi$。得 $-p_xy+p_yx=\mathrm{Const}$，即**角动量 $l_z$ 守恒**。

系统还具有球对称性，$z$ 可任取，故 $\vec l$ 守恒。球坐标

$$
L=\frac12m\big(\dot r^2+r^2\dot\theta^2+r^2\dot\varphi^2\sin^2\theta\big)-V(r)
$$

$\varphi$ 为循环坐标，也可得 $l_z$ 守恒。

$\vec l$ 守恒 $\Rightarrow m$ 作平面运动 $\Rightarrow$ 极坐标系。Lagrangian：$L=\frac12m(\dot r^2+r^2\dot\varphi^2)-V(r)$。$\varphi$ 为循环坐标：

$$
\frac{\partial L}{\partial \dot\varphi}=mr^2\dot\varphi=l\ \text{守恒},\qquad\text{反解}\quad \dot\varphi=\frac{l}{mr^2}
$$

Routh 函数

$$
\begin{aligned} R&=\sum_{k\,\text{循环坐标}}\dot q_kp_k-L=\dot\varphi\cdot l-L=\frac{l^2}{mr^2}-\Big(\frac12m\dot r^2+\frac m2r^2\Big(\frac{l}{mr^2}\Big)^2-V(r)\Big)\\ &=-\frac12m\dot r^2+\underbrace{\frac{l^2}{2mr^2}+V(r)}_{V_{\text{eff}}(r)}\qquad\text{变为一维运动} \end{aligned}
$$

Routh Eq.

$$
m\ddot r=-\frac{dV_{\text{eff}}(r)}{dr}=F(r)+\frac{l^2}{mr^3}
$$

引入 $u=\dfrac1r$，$du=-\dfrac{dr}{r^2}$，

$$
\dot r=-r^2\frac{du}{d\theta}\dot\theta=-\frac lm\frac{du}{d\theta},\qquad \ddot r=-\frac lm\frac{d^2u}{d\theta^2}\dot\theta=-\frac{l^2}{m^2r^2}\frac{d^2u}{d\theta^2}
$$

得

$$
-\frac{l^2}{mr^2}u''=F\Big(\frac1u\Big)+\frac{l^2}{mr^3}
$$

> **【Binet Eq.】**
> 
> $$\frac{l^2u^2}{m}\Big(\frac{d^2u}{d\varphi^2}+u\Big)=-F\Big(\frac1u\Big)$$
>

B. P. M. Binet Eq.

### 5.2　Kepler 问题

平方反比力下 $F(r)=-\dfrac{k}{r^2}$。Binet Eq.

$$
\frac{l^2}{m}u^2\Big(\frac{d^2u}{d\varphi^2}+u\Big)=ku^2\ \Rightarrow\ \frac{d^2u}{d\varphi^2}+u=\frac{mk}{l^2}
$$

令极轴在近日点：$u=A\cos\varphi+\dfrac{mk}{l^2}$。令 $p=\dfrac{l^2}{mk}$，$e=pA$，得

$$
r=\frac{p}{1+e\cos\varphi}\qquad\text{圆锥曲线}
$$

Lagrangian 不显含 $t$ $\Rightarrow E=\sum p_k\dot q_k-L$ 守恒。得

$$
e=\sqrt{\frac{2El^2}{mk^2}+1}
$$

$E<0$，$0\le e<1$，来算周期。半长轴 $a=\dfrac{p}{1-e^2}$，能量 $E=-\dfrac{k}{2a}$。代入得

$$
\begin{aligned} &\frac12m\dot r^2+\frac{l^2}{2mr^2}-\frac kr=E\\ \Rightarrow\ &\dot r=\sqrt{\frac km\Big(\frac2r-\frac1a\Big)-\frac{l^2}{m^2r^2}}\quad(\pm)\\ \Rightarrow\ &dt=\sqrt{\frac mk}\,\frac{r\,dr}{\sqrt{2r-\frac{r^2}{a}-a(1-e^2)}}\quad(\pm) \end{aligned}
$$

引入偏近点角 $\psi$（eccentric anomaly）来解上述积分：$r=a(1-e\cos\psi)$ $\Rightarrow$

$$
\begin{aligned} dt&=\sqrt{\frac mk}\,\frac{ea^2(1-e\cos\psi)\sin\psi\,d\psi}{\sqrt a\sqrt{2(1-e\cos\psi)-(1-e\cos\psi)^2-(1-e^2)}}\\ &=\sqrt{\frac{ma^3}{k}}\,\frac{e(1-e\cos\psi)\sin\psi\,d\psi}{e\sin\psi}=\sqrt{\frac{ma^3}{k}}(1-e\cos\psi)\,d\psi \end{aligned}
$$

周期

$$
\tau=\int_{\psi=0}^{\psi=2\pi}dt=\sqrt{\frac{ma^3}{k}}\int_0^{2\pi}(1-e\cos\psi)\,d\psi=2\pi\sqrt{\frac{ma^3}{k}}
$$

偏近点角 & 近点角：

$$
\sqrt{1-e}\tan\frac\varphi2=\sqrt{1+e}\tan\frac\psi2
$$

![图 27](/posts/analytical-mechanics-note/fig_27.png)

几何含义。

**Kepler 问题的特殊守恒量**　考察运动方程 $\dot{\vec p}=-f(r)\dfrac{\vec r}{r}$（$\vec p$：动量）：

$$
\begin{aligned} \dot{\vec p}\times\vec l&=\dot{\vec p}\times(\vec r\times\vec p)=-\frac{mf(r)}{r}\big(\vec r\times(\vec r\times\dot{\vec r})\big) =-\frac{mf(r)}{r}\big((\vec r\cdot\dot{\vec r})\vec r-r^2\dot{\vec r}\big)\\ &=-mf(r)(\dot r\vec r-r\dot{\vec r})=-mf(r)r^2\Big(\frac{\dot r\vec r}{r^2}-\frac{\dot{\vec r}}{r}\Big)=mf(r)r^2\frac{d}{dt}\Big(\frac{\vec r}{r}\Big) \end{aligned}
$$

由于 $\vec l$ 守恒，$\dot{\vec p}\times\vec l=\dfrac{d}{dt}(\vec p\times\vec l)$

$$
\begin{aligned} \Rightarrow\ &\frac{d}{dt}(\vec p\times\vec l)=mf(r)r^2\frac{d}{dt}(\hat r)\qquad(\text{Kepler}\ f(r)=k/r^2)\\ \Rightarrow\ &\frac{d}{dt}(\vec p\times\vec l-mk\hat r)=0 \end{aligned}
$$

注意我们令 $\vec F(r)=-f(r)\dfrac{\vec r}{r}$。

> **【Laplace–Runge–Lenz 矢量（拉格朗日—龙格—楞次矢量，LRL 矢量）】**
> 
> $$\vec A=\frac{1}{mk}\vec p\times\vec l-\frac{\vec r}{r}$$
>

易得 $\vec A\cdot\vec l=0$：$\vec A$ 在轨道平面内。

$$
\begin{aligned} \vec A\cdot\vec r=Ar\cos\theta&=\frac1{mk}(\vec p\times\vec l)\cdot\vec r-r=\frac1{mk}(\vec r\times\vec p)\cdot\vec l-r=\frac{l^2}{mk}-r \end{aligned}
$$

得

$$
\frac1r=\frac{mk}{l^2}(1+A\cos\theta)
$$

则

$$
{}|\vec A|=e=\Big|\frac1{mk}\vec p\times\vec l-\frac{\vec r}{r}\Big|
$$

**Discussion**　Kepler 问题守恒量：能量 $E$、角动量 $\vec l$、LRL 矢量 $\vec A$，7 个分量。

Lagrangian 为 $(\vec r,\dot{\vec r},t)$ 7 元函数 $\Rightarrow$ 对应 6 个运动积分（$x,y,z$ 的二阶 ODE），其中 1 个为时间常数 $t_0$ $\to$ 5 个（独立）运动积分。需要 2 个关系式消除 2 个自由度：

$$
(1)\ \vec A\cdot\vec l=0,\qquad (2)\ A^2=1+2El^2/(mk^2)
$$

另一方面，Noether：守恒量 $\Leftrightarrow$ 对称性。 LRL 矢量 $\Leftrightarrow$ 无穷小变换（准对称变换）：

$$
x_i'=x_i+\frac1{2mk}\big[2p_ix_j-x_ip_j-(\vec r\cdot\vec p)\delta_{ij}\big]\Delta a_j
$$

下标为 $j$ 的变换给出守恒量 $A_j$。

### 5.3　3 维球对称谐振子

$$
L=\frac12m\dot{\vec r}^{\,2}-\frac12kr^2,\qquad \vec F=-k\vec r\ \Rightarrow\ \text{运动方程}\quad m\ddot{\vec r}=-k\vec r
$$

$\Rightarrow$ 轨道

$$
x=a\cos(\omega t+\phi),\quad y=b\sin(\omega t+\phi)\qquad\text{或}\quad \frac{x^2}{a^2}+\frac{y^2}{b^2}=1
$$

能量 $E=\frac12k(a^2+b^2)$，角动量 $L=m\omega ab$。

与 Kepler 类似，球对称谐振子也存在独立守恒量。

$$
\vec A=\sqrt{\frac{m\omega}{2}}\,\vec r+\frac{i}{\sqrt{2m\omega}}\,\vec p,\qquad \vec A^*=\sqrt{\frac{m\omega}{2}}\,\vec r-\frac{i}{\sqrt{2m\omega}}\,\vec p
$$

并矢

$$
\mathcal N=A^*A=\underbrace{\Big(\frac{m\omega}{2}\vec r\vec r+\frac1{2m\omega}\vec p\vec p\Big)}_{\text{对称：6 分量}}+\underbrace{\frac i2(\vec r\vec p-\vec p\vec r)}_{\text{反对称：3 分量，角动量 }\vec l\text{}}
$$

$\mathcal N$ 可分为对称 & 反对称两部分。迹（对角线和）$\frac{m\omega}{2}r_ir_i+\frac{p_ip_i}{2m\omega}$ 为能量$/\omega$，$(\vec a\vec b)_{ij}=a_ib_j$，即 $E=\omega\cdot\mathrm{Trace}(\mathcal N)$（反对称部分 Trace $=0$）。$\Downarrow$ 其他 5 分量为新的守恒量。

来证 $\mathcal N$ 为守恒量：

$$
\begin{aligned} \frac{d\mathcal N}{dt}&=\dot A^*A+A^*\dot A\\ &=\Big(\sqrt{\frac{m\omega}{2}}\dot{\vec r}-\frac{i}{\sqrt{2m\omega}}\dot{\vec p}\Big)\Big(\sqrt{\frac{m\omega}{2}}\vec r+\frac{i}{\sqrt{2m\omega}}\vec p\Big) +\Big(\sqrt{\frac{m\omega}{2}}\vec r-\frac{i}{\sqrt{2m\omega}}\vec p\Big)\Big(\sqrt{\frac{m\omega}{2}}\dot{\vec r}+\frac{i}{\sqrt{2m\omega}}\dot{\vec p}\Big) \end{aligned}
$$

有 $\dot{\vec r}=\dfrac{\vec p}{m}$，$\dot{\vec p}=-m\omega^2\vec r$ $\Rightarrow\dfrac{d\mathcal N}{dt}=0$：$\mathcal N=A^*A$ 守恒。

球坐标下的 3D 谐振子更复杂。Binet Eq.

$$
\begin{aligned} &\frac{l^2u^2}{m}\Big(\frac{d^2u}{d\varphi^2}+u\Big)=-F\Big(\frac1u\Big)\\ \Rightarrow\ &u^3u''+u^4=\alpha^2\equiv\frac{mk}{l^2}=\frac{m^2\omega^2}{l^2} \end{aligned}
$$

$u$ 为 $\varphi$ 函数，令 $w=u^2$，则有 $w'=2uu'$，$w''=2uu''+2u'^2$。代入 Binet：

$$
\begin{aligned} \Rightarrow\ &2ww''-w'^2=4(\alpha^2-w^2),\qquad 2w''=\frac{d(w'^2)}{dw}\\ \Rightarrow\ &w\frac{d(w'^2)}{dw}-w'^2=4(\alpha^2-w^2)\\ \Rightarrow\ &w'^2=8\beta w-4\alpha^2-4w^2\qquad(\beta\ \text{为积分常数})\\ \Rightarrow\ &w=u^2=\frac1{r^2}=\beta-\sqrt{\beta^2-\alpha^2}\cos2\varphi \end{aligned}
$$

极坐标下椭圆方程

$$
\frac1{r^2}=\frac12\Big(\frac1{a^2}+\frac1{b^2}\Big)-\frac12\Big(\frac1{b^2}-\frac1{a^2}\Big)\cos2\varphi
$$

$$
\alpha=\frac1{ab}=\frac{m\omega}{l},\qquad \beta=\frac12\Big(\frac1{a^2}+\frac1{b^2}\Big)=\frac{mE}{l^2}
$$

### 5.4　有心力质点运动一般情形

守恒量

$$
l=mr^2\dot\varphi,\qquad E=\frac12m(\dot r^2+r^2\dot\varphi^2)+V(r)=\frac12m\dot r^2+\frac{l^2}{2mr^2}+V(r)
$$

$$
\begin{aligned} \Rightarrow\ &dt=\frac{dr}{\sqrt{\frac2m[E-V(r)]-\frac{l^2}{m^2r^2}}}\qquad\text{}\leadsto\text{ 周期}\\ &d\varphi=\frac{l\,dt}{mr^2}=\frac{l\,dr}{r^2\sqrt{2m(E-V(r))-\frac{l^2}{r^2}}}\qquad\text{}\leadsto\text{ 轨道的封闭性} \end{aligned}
$$

### 5.5　Bertrand Thm

Binet Eq. $\dfrac{d^2u}{d\varphi^2}+u=-\dfrac{m}{l^2u^2}F\Big(\dfrac1u\Big)$。令 $J(u)\equiv-\dfrac{m}{l^2u^2}F\Big(\dfrac1u\Big)$，则

$$
\frac{d^2u}{d\varphi^2}+u=J(u)
$$

圆轨运动 $r_0\equiv\dfrac1{u_0}$，则 $r_0$ 为方程 $u_0=J(u_0)$ 的解。

为得到轨道稳定条件，考虑微扰 $\delta u=u-u_0=\xi$：

$$
J(u)=J(u_0)+J'(u_0)\xi+\frac12J''(u_0)\xi^2+\frac16J'''(u_0)\xi^3+O(\xi^4)
$$

代入方程

$$
\frac{d^2\xi}{d\varphi^2}+\beta^2\xi=\frac12J''(u_0)\xi^2+\frac16J'''(u_0)\xi^3+O(\xi^4),\qquad \beta^2\equiv1-J'(u_0)
$$

**只取第一阶**，则有 $\dfrac{d^2\xi}{d\varphi^2}+\beta^2\xi=0$。

稳定条件为 $\beta^2>0$，若轨道同时闭合，则 $\beta$ 为有理数。

$$
\begin{aligned} J(u)&\equiv-\frac{m}{l^2u^2}F\Big(\frac1u\Big)\\ \Rightarrow\ J'(u)&=-\frac{m}{l^2}\Big[-\frac{2F(\frac1u)}{u^3}+\frac1{u^2}\frac{dF(\frac1u)}{du}\Big]=-\frac{2J(u)}{u}+\frac{J(u)}{F(\frac1u)}\frac{dF(\frac1u)}{du} \end{aligned}
$$

$\beta$ 表达式

$$
\beta^2=1-J'(u_0)=1-\Big(-\frac{2J(u_0)}{u_0}+\frac{J(u_0)}{F(\frac1{u_0})}\frac{dF(\frac1u)}{du}\Big|_{u=u_0}\Big)=3-\frac{u_0}{F(\frac1{u_0})}\frac{dF(\frac1u)}{du}\Big|_{u=u_0}
$$

现在考虑对任意 $u_0$ 均成立的情形：

$$
\frac{dF}{dr}=(\beta^2-3)\frac Fr
$$

此即存在**稳定轨道**要求有心力随半径变化需满足的必要条件（对一定轨道 $r=r(\varphi)$ 的 $F(r)$ 的要求）。这意味着有心力为半径 $r$ 的幂函数，形式为

$$
F(r)=-kr^{\beta^2-3}
$$

由于 $\beta^2>0$，故有心力对半径的幂次 $\beta^2-3>-3$。

$$
J(u)=\frac{mk}{l^2}u^{1-\beta^2}
$$

回顾微分方程

$$
\frac{d^2\xi}{d\varphi^2}+\beta^2\xi=\frac12J''(u_0)\xi^2+\frac16J'''(u_0)\xi^3+O(\xi^4)
$$

真实轨道与圆轨道存在差别，要考虑 $J(u)$ 高阶项影响，相应的 $\xi$ 会出现高频项组分：

$$
\xi(\varphi)=\xi_0+\xi_1\cos(\beta\varphi)+\xi_2\cos(2\beta\varphi)+\cdots
$$

代入方程并考虑 $\xi_0$ & $\xi_2$ 为 $\xi_1^2$ 量级（?），$\xi_3$ 为 $\xi_1^3$ 量级：

$$
\begin{aligned} &\beta^2\xi_0-3\beta^2\xi_2\cos(2\beta\varphi)-\sum(n^2-1)\xi_n\cos(n\beta\varphi)\\ ={}&\frac{J''(u_0)}{2}\big(\xi_0+\xi_1\cos(\beta\varphi)+\xi_2\cos(2\beta\varphi)+\cdots\big)^2 +\frac{J'''(u_0)}{6}\big(\xi_0+\xi_1\cos(\beta\varphi)+\xi_2\cos(2\beta\varphi)+\cdots\big)^3 \end{aligned}
$$

（平方出 $\frac12$，解释 $\xi_0$ 为 $\xi_1^2$ 量级）

$$
\begin{aligned} \Rightarrow\ &\xi_0=\xi_1^2\frac{J''(u_0)}{4\beta^2}&&\cos(0\beta\varphi)\ \text{项}\\ &(2\xi_1\xi_0+\xi_1\xi_2)\frac{J''(u_0)}{2}+\xi_1^3\frac{J'''(u_0)}{8}=0&&\cos(1\beta\varphi)\ \text{项}\\ &\xi_2=-\xi_1^2\frac{J''(u_0)}{12\beta^2}&&\cos(2\beta\varphi)\ \text{项} \end{aligned}
$$

由 $J(u)=\dfrac{mk}{l^2}u^{1-\beta^2}$ 得

$$
\begin{aligned} J'(u_0)&=(1-\beta^2)\frac{mk}{l^2}u_0^{-\beta^2}=(1-\beta^2)\frac{J(u_0)}{u_0}=1-\beta^2\\ J''(u_0)&=(-\beta^2)(1-\beta^2)\frac{mk}{l^2}u_0^{-\beta^2-1}=-\frac{\beta^2(1-\beta^2)}{u_0}\\ J'''(u_0)&=\frac{\beta^2(1-\beta^2)(1+\beta^2)}{u_0^2} \end{aligned}
$$

代入 $\xi_0$、$\xi_2$ 表达式得

$$
\xi_0=-\frac{(1-\beta^2)\xi_1^2}{4u_0},\qquad \xi_2=\frac{(1-\beta^2)\xi_1^2}{12u_0}
$$

代入 $\cos(1\beta\varphi)$ 项的系数满足的等式：

$$
\begin{aligned} &\Big[2\xi_1\Big(-\frac{(1-\beta^2)\xi_1^2}{4u_0}\Big)+\xi_1\frac{(1-\beta^2)\xi_1^2}{12u_0}\Big]\frac{-\frac{\beta^2(1-\beta^2)}{u_0}}{2}+\xi_1^3\frac{\frac{\beta^2(1-\beta^2)(1+\beta^2)}{u_0^2}}{8}=0\\ \Rightarrow\ &\Big[-\frac12(1-\beta^2)+\frac1{12}(1-\beta^2)\Big]\Big(-\frac12\Big)\beta^2(1-\beta^2)+\frac{\beta^2(1-\beta^2)(1+\beta^2)}{8}=0\\ &\beta^2(1-\beta^2)\Big[\frac{1+\beta^2}{8}+\frac5{24}(1-\beta^2)\Big]=0 \end{aligned}
$$

得

$$
\beta^2(1-\beta^2)(4-\beta^2)=0\qquad\text{}F(r)\propto r^{\beta^2-3}\text{}
$$

> **【Summary（Bertrand）】**
>
> 质点在有心力作用下仅有 Kepler（$\beta^2=1$）和球谐振子（$\beta^2=4$）两种情形有**稳定闭合轨道**。

Newton：若再添加一**立方反比力**

$$
\Delta F(r)=-\frac{l^2}{mr^3}(1-\alpha^2),\qquad \alpha=m/n\ \text{为有理数}
$$

则质点轨道依然闭合：粒子完成 $m$ 圈公转时间等于原来完成 $n$ 圈公转的时间。

$$
\begin{aligned} u''+u=J(u)&=-\frac{m}{l^2u^2}F\Big(\frac1u\Big)=-\frac{m}{l^2u^2}\Big(-ku^2-\frac{l^2}{m}(1-\alpha^2)u^3\Big)=\frac{mk}{l^2}+(1-\alpha^2)u\\ \Rightarrow\ u''+\alpha^2u&=\frac{mk}{l^2}\qquad\text{进动椭圆} \end{aligned}
$$

线性力加 $\Delta F\sim r^{-3}$ 也能使 $m\tau=n\tau_0$。

### 5.6　由运动周期求势能分布

周期一般 $\leftarrow$ 势能、初条件。一维运动

$$
\tau(E)=\sqrt{2m}\int_{x_1}^{x_2}\frac{dx}{\sqrt{E-V(x)}}\qquad(x_1\ \text{与}\ x_2\ \text{为两端点})
$$

可见 $\tau$ 一般为能量 $E$ 的函数 $\Downarrow$ Q：用周期 $\tau$ 反解能量 $E$。

![图 28](/posts/analytical-mechanics-note/fig_28.png)

改写

$$
\tau(E)=\sqrt{2m}\int_{x_1}^{x_2}\frac{dx}{\sqrt{E-V(x)}},\qquad \tau(E)=\sqrt{2m}\int_0^E\Big(\frac{dx_2}{dV}-\frac{dx_1}{dV}\Big)\frac{dV}{\sqrt{E-V}}
$$

取 $(x_1,x_2)$ 区间中势能最小点为零点。计算如下积分：

$$
\begin{aligned} \int_0^y\frac{\tau(E)\,dE}{\sqrt{y-E}}&=\sqrt{2m}\int_0^ydE\int_0^E\Big(\frac{dx_2}{dV}-\frac{dx_1}{dV}\Big)\frac{dV}{\sqrt{(y-E)(E-V)}}\\ &=\sqrt{2m}\int_0^y\Big(\frac{dx_2}{dV}-\frac{dx_1}{dV}\Big)dV\int_V^y\frac{dE}{\sqrt{(y-E)(E-V)}}\\ &=\sqrt{2m}\int_0^y\Big(\frac{dx_2}{dV}-\frac{dx_1}{dV}\Big)dV\,(\pi) \end{aligned}
$$

（$dV$ 有下限 $x_1$、上限 $x_2$；$x_2|_0^V=x_2$，$x_1|_0^V=x_1$）令 $y=V$ 得

> **【由周期反求势能】**
> 
> $$x_2(V)-x_1(V)=\frac1{\pi\sqrt{2m}}\int_0^V\frac{\tau(E)\,dE}{\sqrt{V-E}}$$
>

如对简谐振动 $\tau=2\pi\sqrt{m/k}$ 与 $E$ 无关，则 $x_2(V)-x_1(V)=2\sqrt{2V/k}$。由势函数对称性 $x=x_2=-x_1$ $\Rightarrow x=\sqrt{2V/k}$，$V=\frac k2x^2$。

用于 Kepler 问题：已知周期 $\tau(E)=2\pi\sqrt{\dfrac{ma^3}{k}}$，$E=-\dfrac{k}{2a}$

$$
\Rightarrow\ \tau(E)=2\pi\sqrt{\frac{m(-\frac{k}{2E})^3}{k}}=2\pi k\sqrt{\frac{-m}{8E^3}}
$$

则

$$
x_2(V)-x_1(V)=\frac1{\pi\sqrt{2m}}\int_0^V\frac{\tau(E)\,dE}{\sqrt{V-E}}\qquad\text{发散？}
$$

![图 29](/posts/analytical-mechanics-note/fig_29.png)

### 5.7　散射问题

要求有心力在 $r\to\infty$ 时趋于 0，即 $\lim_{r\to\infty}F(r)=0$。

**微分散射截面**（cross section）

$$
\sigma(\Omega)\,d\Omega=\frac{\text{单位时间散射到单位立体角 }d\Omega\text{ 内的粒子数}}{\text{粒子入射强度}}
$$

**碰撞参数**（impact parameter） $\rho$：

$$
2\pi\rho\,d\rho=2\pi\sigma(\theta)\sin\theta\,d\theta\ \Rightarrow\ \sigma(\theta)=\frac{\rho}{\sin\theta}\Big|\frac{d\rho}{d\theta}\Big|
$$

$$
\sigma_{\text{tot}}=2\pi\int_0^\pi\sigma(\theta)\sin\theta\,d\theta\qquad\text{（总散射截面）}
$$

![图 30](/posts/analytical-mechanics-note/fig_30.png)

$\psi$：轨道近点角。斥力：$2\psi+\theta=\pi$；引力：$2\psi-\theta=\pi$。由轨道方程

$$
\psi=\int_{r_{\min}}^\infty\frac{dr}{r^2\sqrt{\frac{2m}{l^2}[E-V(r)]-\frac1{r^2}}}
$$

能量 $E$、角动量 $l$ 守恒，可表示碰撞参数 $\sqrt{2mE}\,\rho=l$

$$
\Rightarrow\ \theta(\rho)=\Big|\pi-2\int_0^{u_0}\frac{\rho\,du}{\sqrt{1-\frac VE-\rho^2u^2}}\Big|
$$

e.g. 库仑排斥力，有 $\sigma(\theta)=\dfrac14\Big(\dfrac{k}{2E}\Big)^2\csc^4\dfrac\theta2$E. Rutherford。

e.g. 刚球势 $V(r)=\begin{cases}\infty,&r< a\\0,&r>a\end{cases}$：

$$
\theta(\rho)=\pi-2\arcsin\frac\rho a,\qquad \sigma(\theta)=\frac{a^2}{4},\qquad \sigma_{\text{tot}}=\pi a^2
$$

（总散射截面几何含义）

两刚球碰撞，$a=R_1+R_2$。

![图 31](/posts/analytical-mechanics-note/fig_31.png)

e.g. **碰撞参量很大**，$\rho$ 很大，远离力心：有心力与粒子能量相比为小量，散射角 $\theta$ 很小。

![图 32](/posts/analytical-mechanics-note/fig_32.png)

$$
\begin{aligned} &\sin\theta=\frac{p_y}{mv_\infty},\qquad p_y=\int_{-\infty}^{+\infty}F_y\,dt=-\int_{-\infty}^{+\infty}\frac yr\frac{dV}{dr}\,dt\\ &y\approx\rho,\qquad dt\approx\frac{dx}{v_\infty}=\frac{r\,dr}{v_\infty\sqrt{r^2-\rho^2}}\\ &\sin\theta\approx\theta\approx\frac{p_y}{mv_\infty}=\frac{-\int\frac{\rho\,dr}{v_\infty\sqrt{r^2-\rho^2}}\frac{dV}{dr}}{mv_\infty}=-\frac{\rho}{2E}\cdot2\int_\rho^\infty\frac{dV}{dr}\frac{dr}{\sqrt{r^2-\rho^2}} \end{aligned}
$$

若已知 $V\sim r$ 关系，则可用此式计算 $\rho$ 较大时的散射截面。

### 5.8　实验室系 & 质心系

二体 $\to$ 质心系：上述讨论 $\theta$ 不变，仅轨道尺度发生变化。质心系 $\to$ 实验室系。

![图 33](/posts/analytical-mechanics-note/fig_33.png)

$$
\vec V_c=\frac{m_1\vec v_\infty}{m_1+m_2}=\frac{\mu}{m_2}\vec v_\infty,\qquad \mu=\frac{m_1m_2}{m_1+m_2}
$$

质心系中 $m_1v_1'=m_2v_2'=p$，质心系中总能量 $\dfrac{p^2}{2\mu}$。初始能量（质心系中）

$$
E_0=\frac12m_1v_\infty^2-\frac12(m_1+m_2)V^2=\frac{m_2^2V^2}{2\mu}
$$

弹性散射能量守恒 $E=E_0$，因此有 $v_1'=\dfrac{m_2}{m_1}V$。$\vec v_1=\vec V+\vec v_1'$，写为分量式

$$
\begin{cases}v_1\sin\theta=v_1'\sin\theta'\\ v_1\cos\theta=V+v_1'\cos\theta'\end{cases} \ \Rightarrow\ \tan\theta=\frac{\sin\theta'}{\cos\theta'+m_1/m_2}
$$

此为质心系散射角 $\theta'$ 与实验室系散射角 $\theta$ 的关系。

$2\pi\sin\theta\,d\theta$ 内粒子与 $2\pi\sin\theta'\,d\theta'$ 内粒子对应：

$$
2\pi\sigma(\theta)\sin\theta\,d\theta=2\pi\sigma'(\theta')\sin\theta'\,d\theta'\ \Rightarrow\ \sigma(\theta)=\sigma'(\theta')\frac{\sin\theta'}{\sin\theta}\Big|\frac{d\theta'}{d\theta}\Big|
$$

特殊情况：

$$
m_1\ll m_2:\ \theta=\theta',\quad \sigma(\theta)=\sigma'(\theta);\qquad m_1=m_2:\ \theta=\theta'/2,\quad \sigma(\theta)=4\sigma'(2\theta)\cos\theta
$$

identical particles：两粒子无法区分 $\Rightarrow$ 散射后两粒子对 $\sigma$ 均有贡献。质心系内，散射截面为 $\sigma'(\theta')+\sigma'(\pi-\theta')$；在实验室系有

$$
\sigma(\theta)=4\big[\sigma'(2\theta)+\sigma'(\pi-2\theta)\big]\cos\theta
$$

全同粒子的卢瑟福散射（$\alpha$ 粒子与 He 原子）：

$$
\sigma(\theta)=\Big(\frac{k}{2E}\Big)^2\Big(\frac1{\sin^4\theta}+\frac1{\cos^4\theta}\Big)\cos\theta
$$

## Chap. 6　平衡位形附近的微振动

若广义力有势，$V(q)$ 极小对应平衡位形 $q_i=q_{i0}$，称为**平衡位形**（equilibrium configuration），平衡位形下广义力为 0。由 $V(q)$ 极小得

$$
Q_i=-\frac{\partial V}{\partial q_i}\Big|_{q=q_0}=0
$$

在平衡位形附近 Taylor 展开

$$
V(q)=V(q_0)+\frac12\sum_{i=1}^f\sum_{j=1}^fk_{ij}x_ix_j+\cdots\qquad k_{ij}=\frac{\partial^2V}{\partial q_i\partial q_j}\Big|_{q=q_0}
$$

（一阶项为零）有 $K$ 对称，若 $q_0$ 为极小位形，则 **$K$ 正定**。

稳定约束下动能（仅有 $\dot q$ 齐二次项）

$$
T=\frac12\sum_{i=1}^f\sum_{j=1}^fa_{ij}(q)\dot q_i\dot q_j
$$

在 $q\sim q_0$ 附近，$T$ 仅保留零阶项 $a_{ij}(q_0)$，即

$$
T\big|_{q\approx q_0}=\frac12\sum_{i=1}^f\sum_{j=1}^fm_{ij}\dot q_i\dot q_j,\qquad m_{ij}\equiv a_{ij}(q_0)
$$

略去 $V(q_0)$ 常数项，系统 Lagrangian

$$
L=\frac12\sum_{i,j}^f(m_{ij}\dot q_i\dot q_j-k_{ij}q_iq_j)
$$

Lagrange Eq.

$$
\sum_{j=1}^f(m_{ij}\ddot q_j+k_{ij}q_j)=0\qquad\text{线性方程}
$$

### 6.1　一维微振动

Lagrangian $L=\frac12m\dot x^2-\frac12kx^2$ $\Rightarrow$ Lagrange Eq. $\ddot x+\omega_0^2x=0$，$\omega_0\equiv\sqrt{k/m}$。解为简谐振动（SHO）。

把 $x$ 与 $\dot x$ 视为独立变量 $\Rightarrow$

$$
\frac{d}{dt}\begin{pmatrix}x\\ \dot x\end{pmatrix}=\begin{pmatrix}0&1\\ -\omega_0^2&0\end{pmatrix}\begin{pmatrix}x\\ \dot x\end{pmatrix}\qquad\text{可利用对角化}
$$

$x$–$\dot x$ 轨迹 $\Rightarrow$ 相图。

![图 34](/posts/analytical-mechanics-note/fig_34.png)

系统仅有一个初积分，**能量守恒**（$2f-1=1$，一个为起始时刻）：$x=A\cos(\omega_0t+\varphi)$。

现引入阻尼（线性）：$\ddot x+2\beta\dot x+\omega_0^2x=0$。相图见上（欠、过、临界）。

弱阻尼条件下，$\beta\ll\omega_0$，$\omega=\sqrt{\omega_0^2-\beta^2}\approx\omega_0-\beta^2/2\omega_0$。忽略二阶小时

$$
E(t)=\frac12A^2e^{-2\beta t}\big[k+m\beta\omega\sin2(\omega t+\varphi)+m\beta^2\cos2(\omega t+\varphi)\big]
$$

取一周期内平均值 $E(t)=\frac12kA^2e^{-2\beta t}$。

$$
\text{特征时间：}\ \tau=\frac1{2\beta}\ \ \text{（鸣响时间）};\qquad \text{品质因数：}\ Q=2\pi\frac{\tau}{T}=\omega\tau\ \Rightarrow\ \text{表征有效振荡周期数}
$$

乐器 $Q\sim10^3$，激光器 $\sim10^7$。

若受外力 $F(t)$：

$$
L=\frac12m\dot x^2-\frac12kx^2+xF(t),\qquad \text{运动方程}\quad \ddot x+2\beta\dot x+\omega_0^2x=f(t)\equiv\frac{F(t)}{m}
$$

$\hookrightarrow$ 瞬态解 $\to$ 指数衰减；$\hookrightarrow$ 稳态解（$f(t)=H\cos\omega t$）$\to$

$$
A=\frac{H}{\sqrt{(\omega^2-\omega_0^2)^2+4\omega^2\beta^2}},\qquad \tan\varphi=\frac{2\omega\beta}{\omega_0^2-\omega^2}
$$

仅考虑弱阻尼情形，$\omega\ll\omega_0$ 时 $A\approx\dfrac{H}{\omega_0^2}$：瑞利散射——大气分子（电偶极）受阳光（电磁波）受迫振动。电偶极辐射功率 $P\propto a^2\propto\omega^4$ $\Rightarrow$ 天空为蓝色。

而对空气中颗粒较大粒子，如云雾，$\omega\gg\omega_0$，$A\approx H/\omega^2$，$P\propto a^2\propto(\omega^2A)^2$ 近似与 $\omega$ 无关：米氏散射 $\Rightarrow$ 白云为白色。

$\omega\approx\omega_0$ 时，**共振**，$\Delta\omega_{\text{FWHM}}\approx2\beta$，可用 $\Delta\omega_{\text{FWHM}}$ 求 $\beta$。

![图 35](/posts/analytical-mechanics-note/fig_35.png)

### 6.2　参数共振

系统固有频率不稳定：$\ddot x+\omega^2(t)x=0$。若 $\omega^2(t)$ 周期变化，即 $\omega^2(t+T)=\omega^2(t)$，易得若 $x(t)$ 为方程解，则 $x(t+T)$ 也为方程解。则存在两个线性独立解

$$
x_1(t+T)=\mu_1x_1(t),\qquad x_2(t+T)=\mu_2x_2(t)
$$

可写成

$$
x_1(t)=\mu_1^{t/T}\Pi_1(t),\qquad x_2(t)=\mu_2^{t/T}\Pi_2(t)
$$

$\Pi_{1,2}$ 为周期函数，周期可为 $2T/n$，$n=0,1,2,\dots$（?）。

微分方程 $\begin{cases}\ddot x_1+\omega^2(t)x_1=0\\ \ddot x_2+\omega^2(t)x_2=0\end{cases}$

$$
\Rightarrow\ \ddot x_1x_2-x_1\ddot x_2=\frac{d}{dt}(\dot x_1x_2-x_1\dot x_2)=0
$$

则 $\dot x_1x_2-\dot x_2x_1=\mathrm{const}$，代入 $x_1=\mu_1^{t/T}\Pi_1$，$x_2=\mu_2^{t/T}\Pi_2$：

$$
\begin{aligned} &\Rightarrow\ \mu_1^{t/T}\Big(\frac{\Pi_1}{T}+\Pi_1'\Big)\mu_2^{t/T}\Pi_2-\mu_2^{t/T}\Big(\frac{\Pi_2}{T}+\Pi_2'\Big)\mu_1^{t/T}\Pi_1\\ &=\underbrace{(\mu_1\mu_2)^{t/T}}_{\text{指数变化}}\underbrace{(\Pi_1'\Pi_2-\Pi_2'\Pi_1)}_{\text{周期变化}}=\mathrm{Const} \end{aligned}
$$

则 $\mu_1\mu_2\equiv1$。

方程系数均为实数，$x_1^*$、$x_2^*$ 也为解，$\{\mu_1,\mu_2\}=\{\mu_1^*,\mu_2^*\}$。则或者 $\mu_1,\mu_2$ 均为实数（$\mu_1=\mu_1^*$，$\mu_2=\mu_2^*$），或者 $\mu_1=\mu_2^*$ 为互相共轭的虚数（$\mu_1=\mu_2^*$，$\mu_2=\mu_1^*$）。

总可写为

$$
x_1(t)=e^{\alpha t}\Pi_1(t),\qquad x_2(t)=e^{-\alpha t}\Pi_2(t)\qquad\text{（}\alpha\text{ 可为纯虚数或实数）}
$$

$\alpha$ 为实数时有一解指数增长：参数共振。

讨论：一般 $x_1(t+T)$、$x_2(t+T)$ 也为方程解，应得

$$
\underbrace{\hat T}_{\text{时间平移}}\begin{pmatrix}x_1\\x_2\end{pmatrix}=M\begin{pmatrix}x_1\\x_2\end{pmatrix}
$$

则变为 $M$ 的对角化问题。

e.g. 若 $\omega^2=\omega_0^2[1+4h\cos(2\gamma t)]$，$\gamma=\omega_0+\varepsilon$，$\varepsilon\ll\omega_0$，$0<4h\ll1$。则方程为

$$
\ddot x+\omega_0^2[1+4h\cos(2\gamma t)]x=0
$$

方程有以下形式解 $x(t)=a(t)\cos(\gamma t)+b(t)\sin(\gamma t)$，$a,b$ 缓变：

$$
\begin{aligned} \dot x&=\dot a\cos(\gamma t)-\gamma a\sin\gamma t+\dot b\sin(\gamma t)+\gamma b\cos(\gamma t)\\ \ddot x&\approx-\gamma\dot a\sin(\gamma t)-\gamma^2a\cos\gamma t-\gamma\dot a\sin\gamma t+\gamma\dot b\cos(\gamma t)+\gamma\dot b\cos\gamma t-\gamma^2b\sin\gamma t\\ &=(2\gamma\dot b-\gamma^2a)\cos(\gamma t)-(2\gamma\dot a+\gamma^2b)\sin(\gamma t) \end{aligned}
$$

代入得

$$
(2\gamma\dot b-\gamma^2a)\cos(\gamma t)-(2\gamma\dot a+\gamma^2b)\sin(\gamma t)+\omega_0^2[1+4h\cos(2\gamma t)](a\cos\gamma t+b\sin\gamma t)
$$

由 $2\cos(\gamma t)\cos(2\gamma t)=\cos(\gamma t)+\cos(3\gamma t)$，$2\sin(\gamma t)\cos(2\gamma t)=\sin(3\gamma t)-\sin(\gamma t)$，略去高阶小与 $3\gamma$ 频率项：

$$
\big[2\gamma\dot b-(\gamma^2-\omega_0^2)a+2h\omega_0^2a\big]\cos(\gamma t)-\big[2\gamma\dot a+(\gamma^2-\omega_0^2)b+2\omega_0^2hb\big]\sin(\gamma t)=0
$$

有 $a,b$ 缓变，一个周期 $\frac{2\pi}{\gamma}$ 内，系数不变，则要求

$$
\begin{cases}2\gamma\dot b+[2\omega_0^2h-(\gamma^2-\omega_0^2)]a=0\\ 2\gamma\dot a+[2\omega_0^2h+(\gamma^2-\omega_0^2)]b=0\end{cases}
$$

得 $a(t)$、$b(t)$ 的 ODE 方程组（发现 $\dot a,\dot b$ 确实为小量）。代入 $a=a_0e^{\alpha t}$，$b=b_0e^{\alpha t}$，则

$$
\begin{cases}2\gamma\alpha b_0+[2\omega_0^2h-(\gamma^2-\omega_0^2)]a_0=0\\ 2\gamma\alpha a_0+[2\omega_0^2h+(\gamma^2-\omega_0^2)]b_0=0\end{cases}
$$

系数有非零解 $\Rightarrow$

$$
\begin{vmatrix}2\omega_0^2h-(\gamma^2-\omega_0^2)&2\gamma\alpha\\ 2\gamma\alpha&2\omega_0^2h+(\gamma^2-\omega_0^2)\end{vmatrix}=0\ \Rightarrow\ \alpha^2=\frac1{4\gamma^2}\big[4\omega_0^4h^2-(\gamma^2-\omega_0^2)^2\big]
$$

由 $\gamma=\omega_0+\varepsilon$ 得 $\alpha^2\approx\omega_0^2h^2-\varepsilon^2$。则 $|\varepsilon|<\omega_0h$ 时系统不稳定，即在中心为 $\gamma=\omega_0$，$\Delta\gamma=2\omega_0h$ 范围内会出现参数共振。

- 若 $\gamma=\omega_0/n+\varepsilon$ 也会发生参数共振，但 $\Delta\gamma$ 会变小。上述推导令 $x=a\cos(n\gamma t)+b\sin(n\gamma t)$ 也可得。

- 若有阻尼，则是否发生参数共振由 $e^{(\alpha-\beta)t}$ 决定，要求 $|\varepsilon|\le\sqrt{\omega_0^2h^2-\beta^2}$。

e.g. **悬点振动的单摆**。

![图 36](/posts/analytical-mechanics-note/fig_36.png)

在悬点系中

$$
\begin{aligned} &l\ddot\theta+(g+\omega^2\eta\cos\omega t)\theta=0\\ &\ddot\theta+\omega_0^2\Big(1+4\frac{\omega^2\eta}{4g}\cos\omega t\Big)\theta=0\\ &\ddot\theta+\omega_0^2(1+4h\cos\omega t)\theta=0,\qquad h\equiv\frac{\omega^2\eta}{4g} \end{aligned}
$$

则 $\omega=2\omega_0$ 附近有参数共振，系统不稳定。

我们对 $\omega\gg\omega_0$ 的情形更感兴趣。$\alpha$ 最可能为虚数，摆锤运动可视为 $\omega$ 频率的高频振动（一般非简谐）加上 $\Omega=|\alpha|$ 的低频振动（简谐）。但保留频率最小部分

$$
\theta(t)=A_0\cos\Omega t+A_{1m}\cos(\omega-\Omega)t+A_{1p}\cos(\omega+\Omega)t
$$

$$
\Rightarrow\ \ddot\theta=-\Omega^2A_0\cos\Omega t-A_{1m}(\omega-\Omega)^2\cos(\omega-\Omega)t-A_{1p}(\omega+\Omega)^2\cos(\omega+\Omega)t
$$

$$
\begin{aligned} 2\cos\Omega t\cos\omega t&=\cos(\omega-\Omega)t+\cos(\omega+\Omega)t\\ 2\cos(\omega-\Omega)t\cos\omega t&=\cos\Omega t+\cos(2\omega-\Omega)t\\ 2\cos(\omega+\Omega)t\cos\omega t&=\cos\Omega t+\cos(2\omega+\Omega)t \end{aligned}
$$

代入方程

$$
\begin{aligned} &\big[(\omega_0^2-\Omega^2)A_0+2h\omega_0^2(A_{1m}+A_{1p})\big]\cos\Omega t +\big\{[\omega_0^2-(\omega-\Omega)^2]A_{1m}+2h\omega_0^2A_0\big\}\cos(\omega-\Omega)t\\ &+\big\{[\omega_0^2-(\omega+\Omega)^2]A_{1p}+2h\omega_0^2A_0\big\}\cos(\omega+\Omega)t \end{aligned}
$$

成立条件：系数为零，$A_0,A_{1m},A_{1p}$ 的齐次方程有非零解：

$$
\Delta=\omega^4\omega_0^2+(8h^2-2)\omega^2\omega_0^4+(1-8h^2)\omega_0^6-\big[\omega^4+(3-8h^2)\omega_0^4\big]\Omega^2+(2\omega^2+3\omega_0^2)\Omega^4-\Omega^6
$$

若考虑 $h$ 与 $\omega^2$ 有关：$h=\dfrac{\omega^2\eta}{4g}=\dfrac14\chi\Big(\dfrac{\omega}{\omega_0}\Big)^2$，$\chi\equiv\dfrac{\eta}{l}$。等式改写为

$$
\frac12\chi^2\omega^6+\Big(1-\frac12\chi^2\Big)\omega^4\omega_0^2-2\omega^2\omega_0^4+\omega_0^6-\Big[\Big(1-\frac12\chi^2\Big)\omega^4+3\omega_0^4\Big]\Omega^2+(2\omega^2+3\omega_0^2)\Omega^4-\Omega^6=0
$$

由于 $\omega\gg\omega_0$，$\chi\ll1$，在有 $\omega\gg\Omega$，则

$$
\Omega^2\approx\omega_0^2+\frac{\chi^2\omega^2}{2}
$$

可见 $\Omega>\omega_0$ 且 $\Omega\ll\omega$：前述假设合理。

另外，单摆存在上、下两个平衡位置（轻杆）。一般来说顶部平衡位置不稳定，但悬点高频振动时，单摆可能在上面的平衡位置做微振动。

![图 37](/posts/analytical-mechanics-note/fig_37.png)

将 $\omega_0^2$ 换为 $-\omega_0^2$ 即可，此时有

$$
\Omega^2\approx\frac{\chi^2\omega^2}{2}-\omega_0^2
$$

则 $\chi\omega>\sqrt2\omega_0$ 时，则可在上部平衡位置平衡运动。

### 6.3　快速交变场中质点的运动

在 $V(q)$ 下做一维运动的粒子同时受高频变化力

$$
f(q,t)=h(q)\cos(\omega t+\varphi)
$$

（粒子在 $V(q)$ 下运动，位置在多个周期内无显著变化）运动方程 $m\ddot q=-\dfrac{dV}{dq}+f$。

可想象，粒子在 $V$ 作用下沿光滑曲线运动，同时在此轨道附近做高频微振动。我们把粒子运动写成

$$
q(t)=\underbrace{X(t)}_{\text{一周期内平均值}}+\underbrace{x(t)}_{\text{高频微振动}}
$$

代入运动方程

$$
m\ddot X+m\ddot x=-\frac{dV}{dX}-x\frac{d^2V}{dX^2}+f(X,t)+\underbrace{x\frac{\partial f}{\partial X}}_{\text{二阶小}}
$$

暂略去右边第二项：

$$
m\ddot x=f(X,t)=h(X)\cos(\omega t+\varphi),\qquad\text{则}\quad x(t)=-\frac{f(X,t)}{m\omega^2}
$$

积分常数相关项与高频微振动无关，应包含在 $X$ 中。对微振动在一个周期内取平均 $\bar x=0$，$\overline{f(X,t)}=0$

$$
\Rightarrow\ m\ddot X=-\frac{dV}{dX}-\frac1{m\omega^2}\overline{f\frac{\partial f}{\partial X}}=-\frac{dV_{\text{eff}}}{dX}
$$

虽然 $x\frac{\partial f}{\partial X}$ 对高频振动贡献无关紧要，但其对系统平均运动反而不能忽略！

**Def（有效势函数）**

$$
V_{\text{eff}}(X)=V(X)+\frac1{2m\omega^2}\overline{f^2(X,t)}
$$

高频场对平均运动 $X$ 的作用：在原来势函数基础上再加一项 $\frac1{2m\omega^2}\overline{f^2(X,t)}$。

三维情形：

$$
-\frac1{m\omega^2}\overline{\vec f\cdot\nabla\vec f}=-\frac1{m\omega^2}\Big[\frac12\nabla\overline{f^2}-\overline{\vec f\times(\nabla\times\vec f)}\Big]
$$

若 $\nabla\times\vec f=0$（如 $\vec f$ 有势）则依然存在有效势函数为

$$
V_{\text{eff}}(\vec r)=V(\vec r)+\frac1{2m\omega^2}\overline{f^2(\vec r,t)}
$$

快速交变场理论更易解释单摆悬点快速振动可倒立。单摆在非惯性系中振动的运动方程

$$
\ddot\theta+\omega_0^2(1-4h\cos\omega t)\theta=0
$$

$\omega$ 很大时，高频项等效为

$$
-2h\omega_0^2\theta\cos\omega t=-\chi\omega^2\theta\cos\omega t\ \Rightarrow\ -\chi^2\omega^2\theta/2\qquad\Big(\chi=2h\frac{\omega_0^2}{\omega^2}\Big)
$$

$$
\text{运动方程}\quad \ddot\theta+\Big(\omega_0^2+\frac12\chi^2\omega^2\Big)\theta=0\qquad\text{（等效势 }\frac1{2m\omega^2}\overline{f^2}\text{）}
$$

平均轨道，则 $\Omega^2=\omega_0^2+\frac12\chi^2\omega^2$。若倒立 $\omega_0^2\to-\omega_0^2$，则 $\chi^2\omega^2>2\omega_0^2$ 时，可倒立摆动。

**参变共振**（p38：上文的整理重写）

![图 38](/posts/analytical-mechanics-note/fig_38.png)

$$
a_0(t)=-\omega^2\eta\cos\omega t=-4hg\cos\omega t,\qquad h\equiv\omega^2\eta/(4g)
$$

then $\ddot\theta+\omega_0^2(1+4h\cos\omega t)\theta=0$，$\omega_0=\sqrt{g/l}$。由前述结论 $\omega=2\omega_0$ 附近发生参变共振，系统运动不稳定。

现在考虑 $\omega\gg\omega_0$ 的情形：$\alpha^2=\omega_0^2h^2-\varepsilon^2\Rightarrow\alpha$ 为纯虚数。摆锤运动看作以 $\omega$ 为频率高频振动（通常非简谐）基础上加以频率为 $\Omega=|\alpha|$ 的简谐调制：

$$
\theta(t)=A_0\cos\Omega t+A_{1m}\cos(\omega-\Omega)t+A_{1p}\cos(\omega+\Omega)t\qquad\text{（解有这样的形式）}
$$

利用

$$
\ddot\theta=-\Omega^2A_0\cos\Omega t-(\omega-\Omega)^2A_{1m}\cos(\omega-\Omega)t-A_{1p}(\omega+\Omega)^2\cos(\omega+\Omega)t
$$

以及

$$
\begin{aligned} 2\cos\Omega t\cos\omega t&=\cos(\omega-\Omega)t+\cos(\omega+\Omega)t\\ 2\cos(\omega-\Omega)t\cos\omega t&=\cos\Omega t+\cos(2\omega-\Omega)t\\ 2\cos(\omega+\Omega)t\cos\omega t&=\cos\Omega t+\cos(2\omega+\Omega)t \end{aligned}
$$

$\ddot\theta+\omega_0^2(1+4h\cos\omega t)\theta=0$，代入方程，代入高频项（$\ddot\theta+\omega_0^2\theta$ 与 $4\omega_0^2h\cos\omega t\,\theta$ 两部分）：

$$
\begin{aligned} &\big[(\omega_0^2-\Omega^2)A_0+2h\omega_0^2(A_{1m}+A_{1p})\big]\cos\Omega t +\big\{[\omega_0^2-(\omega-\Omega)^2]A_{1m}+2h\omega_0^2A_0\big\}\cos(\omega-\Omega)t\\ &+\big\{[\omega_0^2-(\omega+\Omega)^2]A_{1p}+2h\omega_0^2A_0\big\}\cos(\omega+\Omega)t=0 \end{aligned}
$$

系数为 0 $\Rightarrow$ 要求 $A_0,A_{1m},A_{1p}$ 有非零解：

$$
\det=0\ \Rightarrow\ \omega^4\omega_0^2+(8h^2-2)\omega^2\omega_0^4+(1-8h^2)\omega_0^6-\big[\omega^4+(3-8h^2)\omega_0^4\big]\Omega^2+(2\omega^2+3\omega_0^2)\Omega^4-\Omega^6=0
$$

令 $h=\dfrac{\omega^2\eta}{4g}=\dfrac14\chi\Big(\dfrac\omega{\omega_0}\Big)^2$，$\chi=\eta/l$，则

$$
\frac12\chi^2\omega^6+\Big(1-\frac12\chi^2\Big)\omega^4\omega_0^2-2\omega^2\omega_0^4+\omega_0^6-\Big[\Big(1-\frac12\chi^2\Big)\omega^4+3\omega_0^4\Big]\Omega^2+(2\omega^2+3\omega_0^2)\Omega^4-\Omega^6=0
$$

$\Rightarrow\omega\gg\omega_0$，$\chi\ll1$，应仅保留 $\omega^6$、$\omega^4$ 项 $\Rightarrow\omega\gg\Omega$

$$
\begin{aligned} \Rightarrow\ &\frac12\chi^2\omega^6+\Big(1-\frac12\chi^2\Big)\omega^4\omega_0^2-\Big(1-\frac12\chi^2\Big)\omega^4\Omega^2+(2\omega^2+3\omega_0^2)\Omega^4-\Omega^6=0\\ \Rightarrow\ &\Omega^2\approx\omega_0^2+\frac{\chi^2}{2}\omega^2\qquad\text{（利用 }\Omega\sim\omega_0\sim\chi\omega\ll\omega\text{）}\\ \Rightarrow\ &\Omega>\omega_0\ \text{同时}\ \Omega\ll\omega \end{aligned}
$$

若是倒置的单摆，有 $\Omega^2\approx\frac{\chi^2}2\omega^2-\omega_0^2$。若 $\chi\omega>\sqrt2\omega_0$，then $\Omega^2>0$，系统可在上述平衡位置附近做微振动。

**6.3　快速交变场中质点的运动**（p38 重写）

在不变场 $V(q)$ 下做一维运动的粒子，同时受高频变化的力 $f(q,t)=h(q)\cos(\omega t+\varphi)$。高频：粒子在 $V(q)$ 中运动，多个周期内未发生显著变化。

$$
m\ddot q=-\frac{dV}{dq}+f
$$

粒子在 $V$ 作用下沿平滑轨迹运动，同时由于 $f$ 的存在，在轨迹附近作高频微振动：

$$
q(t)=\underbrace{X(t)}_{\text{平稳轨迹}}+\underbrace{x(t)}_{\text{高频振动}},\qquad X(t)=\bar q(t)\quad(\text{}x\text{ 为小量})
$$

$$
m(\ddot X+\ddot x)=\underbrace{-\frac{dV}{dX}-x\frac{d^2V}{dX^2}}_{\frac{\partial V}{\partial q}|_X+\frac{\partial^2V}{\partial q^2}|_Xx\ (\text{}V\text{ 的作用变量})}+f(X,t)+x\frac{\partial f}{\partial X}
$$

$x\frac{\partial f}{\partial X}$ 贡献为二阶小，先略去；$-x\frac{d^2V}{dX^2}$ 同。

$$
\Rightarrow\ m\ddot x=f(X,t)=h(X)\cos(\omega t+\varphi),\qquad\text{积分}\ \Rightarrow\ x(t)=-\frac{f(X,t)}{m\omega^2}
$$

其中积分常数相关项与高频微振动无关，应包含在 $X$ 中。对一周期时间取平均：$\bar x=0$ 以及 $\overline{f(X,t)}=0$

$$
m\ddot X=-\frac{dV}{dX}-\frac1{m\omega^2}\overline{f\frac{\partial f}{\partial X}}=-\frac{dV_{\text{eff}}}{dX}\qquad\Big(-\frac1{m\omega^2}f=x\Big)
$$

引入有效势函数

$$
V_{\text{eff}}(X)=V(X)+\frac1{2m\omega^2}\overline{f^2(X,t)}\qquad\text{（用于描述粒子的平均运动）}
$$

对于三维形式：$-\dfrac1{m\omega^2}\overline{\vec f\cdot\nabla\vec f}$（$\Leftarrow$ 交变力提供平均作用）

$$
=-\frac1{m\omega^2}\Big(\frac12\nabla\overline{f^2}-\overline{\vec f\times(\nabla\times\vec f)}\Big)\qquad\text{（比一维多一项）}
$$

若 $\nabla\times\vec f=0$，如 $\vec f$ 有势，则依然有

$$
V_{\text{eff}}(\vec r)=V(\vec r)+\frac1{2m\omega^2}\overline{f^2(\vec r,t)}
$$

**快速交变场理论解释**（悬点快速振动的倒立摆）：

$$
\ddot\theta+\omega_0^2(1-4h\cos\omega t)\theta=0,\qquad h=\eta\omega^2/(4g)=\chi\omega^2/4\omega_0^2,\quad \chi=\eta/l
$$

方程中高频项等效为

$$
\begin{aligned} &f=4\omega_0^2h\theta\cos\omega t,\qquad \frac{\partial f}{\partial \theta}=4\omega_0^2h\cos\omega t\\ &-\frac1{\omega^2}\overline{f\frac{\partial f}{\partial \theta}}=-\frac1{\omega^2}\cdot8\omega_0^4h^2\theta\\ &\ddot\Theta=-\omega_0^2\Theta-8\frac{\omega_0^4h^2}{\omega^2}\Theta=-\omega_0^2\Theta-\frac12\chi^2\omega^2\Theta \end{aligned}
$$

then $\Omega^2=\omega_0^2+\frac12\chi^2\omega^2$。对应倒立时，$\Omega^2=-\omega_0^2+\frac12\chi^2\omega^2$。

$V(x,y)=\frac12m\omega_0^2(x^2-y^2)$：**马鞍面**。高速旋转马鞍面 $\Rightarrow$

$$
V(x,y,t)=\frac12m\omega_0^2\big[(x^2-y^2)\cos2\omega t+2xy\sin2\omega t\big]
$$

相应的力

$$
\vec f=m\omega_0^2\big\{[-x\cos(2\omega t)-y\sin(2\omega t)]\hat x+[y\cos(2\omega t)-x\sin(2\omega t)]\hat y\big\}
$$

then $\overline{f^2}=m^2\omega_0^4(x^2+y^2)$，相应有效势函数

$$
V_{\text{eff}}=\frac{m\omega_0^4}{8\omega^2}(x^2+y^2)+V(X)
$$

（周期频率为 $\frac{\omega_0^2}{2\omega}$；交变场之外无外势场，故有 $V(X)=0$）

静电场中，电荷无稳定平衡位置。可通过旋转电场来束缚电荷：离子阱。

上述交变场理论 $\to$ 解释不完美。Lagrangian（旋转系）：

$$
L=\frac12m(\dot x^2+\dot y^2)+\frac12m\omega^2(x^2+y^2)+m\omega(x\dot y-y\dot x)-\frac12m\omega_0^2(x^2-y^2)
$$

$$
\begin{cases}\ddot x-2\omega\dot y-(\omega^2-\omega_0^2)x=0\\ \ddot y+2\omega\dot x-(\omega^2+\omega_0^2)y=0\end{cases}
$$

令 $x=Ae^{i\Omega t}$，$y=Be^{i\Omega t}$：

$$
\begin{cases}\big((\Omega^2+\omega^2)-\omega_0^2\big)A+2i\omega\Omega B=0\\ -2i\omega\Omega A+\big[(\Omega^2+\omega^2)+\omega_0^2\big]B=0\end{cases}
$$

则 $\Omega^4-2\omega^2\Omega^2+\omega^4-\omega_0^4=0$ $\Rightarrow\Omega_\pm=\sqrt{\omega^2\pm\omega_0^2}$。 当 $\omega^2>\omega_0^2$ 时，小球稳定；不然解中的 $e^{i\Omega_-t}$ 项指数增，不稳定。$\omega>\omega_0$ 时，小球的运动稳定。通解：

$$
x(t)=Ae^{i\Omega_+t}-\frac{\omega Bi}{\Omega_-}e^{i\Omega_-t},\qquad y(t)=Be^{i\Omega_-t}+\frac{\omega Ai}{\Omega_+}e^{i\Omega_+t}
$$

when $\omega\gg\omega_0$，$\Omega_\pm\approx\omega\pm\dfrac{\omega_0^2}{2\omega}$。取 $B=Ai$

$$
\Rightarrow\ x(t)\approx2A\cos\omega t\cos\frac{\omega_0^2}{2\omega}t,\qquad y(t)\approx-2A\sin\omega t\cos\frac{\omega_0^2}{2\omega}t
$$

前面求解时，略去了 $-x\frac{d^2V}{dX^2}$ 这一项，这要求 $\frac{d^2V}{dX^2}$ 为小量。若非小量，$m\omega_0^2=\dfrac{d^2V}{dX^2}$，相应方程：

$$
\begin{aligned} &m(\ddot X+\ddot x)=-\frac{dV}{dX}-x\frac{d^2V}{dX^2}+f(X,t)+x\frac{\partial f}{\partial X}\\ &\qquad\downarrow\\ &m\ddot x=-m\omega_0^2x+f(X,t)\qquad\text{（}X\text{ 在方程中，考虑周期内视为常数）}\\ &\qquad\downarrow\\ &\ddot x+\omega_0^2x=F_X(t)/m=f(X,t)/m \end{aligned}
$$

这是无阻尼强迫振动方程。解为 $x=-\dfrac{f(X,t)}{m(\omega^2-\omega_0^2)}$，有效势：

$$
V_{\text{eff}}=V(X)+\frac1{2m(\omega^2-\omega_0^2)}\overline{f^2(X,t)}
$$

Discussion：$\omega\gg\omega_0$ 时变为原结果，即 $\omega_0^2=\frac{d^2V}{dX^2}$ 为小量。$\omega\sim\omega_0$ 时会发生共振，$x$ 不再为小量，近似失效！$0<\omega\ll\omega_0$ 时，$x$ 依然为小量，近似方法仍可用：$V_{\text{eff}}=V(X)-\dfrac1{2m\omega_0^2}\overline{f^2(X,t)}$。

快速交变场的效果与之前恰好相反。

若用高频电磁波照射自由运动的带电粒子：靠近电磁波束中心、电场强 $\Rightarrow$ $V_{\text{eff}}=\dfrac1{2m\omega^2}\overline{f^2(X,t)}$，把带电粒子驱离波束中心。

而用同样的场照射电中性分子，分子中的电子同时受分子正电核心作用，分子相当于**电偶极子**而非**点电荷**：适当条件下 $0<\omega\ll\omega_0$。此时快速交变场 $V_{\text{eff}}=-\dfrac1{2m\omega_0^2}\overline{f^2(X,t)}$：光镊。

![图 39](/posts/analytical-mechanics-note/fig_39.png)

### 6.4　非谐振动

考虑高阶项：

$$
V(q)=\frac12kx^2+\underbrace{\frac16V'''\big|_{q=q_0}x^3}_{\text{不对称}}+\frac1{24}V''''\big|_{q=q_0}x^4
$$

先写为 $V=\frac12kx^2+\frac14cx^4$，$c=\dfrac16\dfrac{d^4V}{dq^4}\Big|_{q=q_0}$

$$
\Rightarrow\ \ddot x+\omega_0^2x+\varepsilon x^3=0\qquad\text{Duffing Eq.}\quad \varepsilon=c/m
$$

非线性 ODE $\to$ 摄动法：$x=x_0+\varepsilon x_1+\varepsilon^2x_2+\cdots$。

e.g. 微扰法求 $x-1-\varepsilon x^3=0$。$x=x_0+x_1\varepsilon+x_2\varepsilon^2+\cdots$，则

$$
(x_0+x_1\varepsilon+x_2\varepsilon^2+\cdots)-1-\varepsilon(x_0+x_1\varepsilon+x_2\varepsilon^2+\cdots)^3=0
$$

$$
\begin{aligned} &x_0-1=0&&x_0=1\\ &(x_1-x_0^3)\varepsilon=0&&x_1=1\qquad\Rightarrow\ x=1+\varepsilon+3\varepsilon^2\\ &(x_2-3x_0^2x_1)\varepsilon^2=0&&x_2=3\\ &(x_3-3x_1^2x_0-3x_0^2x_2)\varepsilon^3=0&&x_3=3+3\times3=12 \end{aligned}
$$

迭代 $x_{i+1}=1+\varepsilon x_i^3$：

$$
\begin{aligned} x_0&=1&&\leftarrow\ \text{取 0 阶}\\ x_1&=1+\varepsilon x_0^3=1+\varepsilon&&\leftarrow\ \text{取 1 阶}\\ x_2&=1+\varepsilon(1+\varepsilon)^3=1+\varepsilon+3\varepsilon^2&&\leftarrow\ \text{取 2 阶}\\ x_3&=1+\varepsilon(1+\varepsilon+3\varepsilon^2)^3=1+\varepsilon+3\varepsilon^2+12\varepsilon^3 \end{aligned}
$$

**正则微扰**：3 次方程在 $\mathbb C$ 有 3 个解，微扰仅得到一个解，其余解对 $\varepsilon$ 的依赖十分不同：其模随 $\varepsilon$ 减小反而增大，应用**奇异摄动方法**。

对 $x$ 作变换 $x=\xi/\varepsilon^\mu$，$\mu>0$ 为待定参数。代入 $x-1-\varepsilon x^3=0$：

$$
\frac{\xi}{\varepsilon^\mu}-1-\varepsilon\frac{\xi^3}{\varepsilon^{3\mu}}=0\ \Rightarrow\ \varepsilon^{2\mu-1}\xi-\varepsilon^{3\mu-1}-\xi^3=0
$$

$\xi$ 应解除对 $\varepsilon$ 的反常依赖，零阶近似应为不依赖 $\varepsilon$ 的非零值 $\to\varepsilon^{3\mu-1}\ll\varepsilon^{2\mu-1}$，则 $2\mu-1=0$，$\mu=\frac12$

$$
\to\ \xi^3-\xi+\varepsilon^{1/2}=0
$$

零阶近似解：$\xi=0$、$\xi=\pm1$。$\xi=0$ 对应之前已求出的解；$\xi=\pm1$ 对应两个新解（将 $\varepsilon^{1/2}$ 视为小量）。令 $\xi=\xi_0+\xi_1\varepsilon^{1/2}+\xi_2\varepsilon+\cdots$：

$$
\begin{aligned} &(\xi_0^3+3\xi_0^2\xi_1\varepsilon^{1/2}+3\xi_0\xi_1^2\varepsilon+3\xi_0^2\xi_2\varepsilon+\cdots)-(\xi_0+\xi_1\varepsilon^{1/2}+\xi_2\varepsilon+\cdots)+\varepsilon^{1/2}=0\\ &(\xi_0^3-\xi_0)+(3\xi_0^2\xi_1-\xi_1+1)\varepsilon^{1/2}+(3\xi_0\xi_1^2+3\xi_0^2\xi_2-\xi_2)\varepsilon+\cdots=0 \end{aligned}
$$

$$
\xi_0=\pm1\ \to\ \xi=\pm1-\frac12\varepsilon^{1/2}\mp\frac38\varepsilon+\cdots\ \Rightarrow\ x=\pm\varepsilon^{-1/2}-\frac12\mp\frac38\varepsilon^{1/2}+\cdots
$$

用迭代法解这两个解：不能用 $\xi_{i+1}=\xi_i^3+\varepsilon^{1/2}$ or $\xi_{i+1}=\sqrt[3]{\xi_i-\varepsilon^{1/2}}$（收敛太慢），

$$
\xi_{i+1}=\pm1-\frac12\varepsilon^{1/2}-\frac32(\xi_i\mp1)^2-\frac12(\xi_i\mp1)^3
$$

现在用摄动法解非谐振动方程

初条件：$\ddot x+\omega_0^2x+\varepsilon x^3=0$，$x(t)=x_0(t)+x_1(t)\varepsilon+\cdots$

$$
(\ddot x_0+\ddot x_1\varepsilon+\cdots)+\omega_0^2(x_0+x_1\varepsilon+\cdots)+\varepsilon(x_0+x_1\varepsilon+\cdots)^3=0
$$

$$
\ddot x_0+\omega_0^2x_0=0,\qquad \ddot x_1+\omega_0^2x_1+x_0^3=0
$$

把初条件也按 $\varepsilon$ 展开：

$$
x(0)=\underbrace{x_0(0)}_{x_0(t)\text{ 初条件}}+\underbrace{x_1(0)\varepsilon}_{x_1(t)\text{ 初条件}}+\cdots=A,\qquad \dot x(0)=\dot x_0(0)+\dot x_1(0)\varepsilon+\cdots=0
$$

则 $x_0(t)=A\cos\omega_0t$。再由 $\cos^3\theta=\frac14\cos3\theta+\frac34\cos\theta$

$$
\ddot x_1(t)+\omega_0^2x_1(t)=-\frac{A^3}{4}(\cos3\omega_0t+3\cos\omega_0t)
$$

由初条件可解得

$$
x_1(t)=\frac{1}{32\omega_0^2}(\cos3\omega_0t-\cos\omega_0t)-\underbrace{\frac{3}{8\omega_0}t\sin\omega_0t}_{\text{共振（表面原因）}}
$$

则 $x(t)\approx x_0(t)+x_1(t)\varepsilon$。

$t$ 足够大时，$\varepsilon t$ 可能不为小量 $\Rightarrow$ **长期项**。但能量守恒，出现此情况是方法的问题。非谐振动频率与振幅有关，不能认为 $\omega_0$ 不变。

可以假定 $\omega$ 为 $\varepsilon$ 的函数，可按 $\varepsilon$ 展开

$$
\lambda=\omega^2=\lambda_0+\lambda_1\varepsilon+\lambda_2\varepsilon^2+\cdots
$$

令 $\tau=\omega t\ \Rightarrow\ \lambda x''+\omega_0^2x+\varepsilon x^3=0$，初条件 $x(0)=A$，$\omega x'(0)=0$。现在 $x=x(\tau)$，$\tau=\omega t$，$x''$ 多出 $\omega^2=\lambda$。

$$
x(\tau)=x_0(\tau)+x_1(\tau)\varepsilon+x_2(\tau)\varepsilon^2+\cdots
$$

$$
\begin{aligned} \Rightarrow\ &(\lambda_0+\lambda_1\varepsilon+\lambda_2\varepsilon^2+\cdots)(\ddot x_0+\ddot x_1\varepsilon+\ddot x_2\varepsilon^2+\cdots)\\ &+\omega_0^2(x_0+x_1\varepsilon+x_2\varepsilon^2+\cdots)+\varepsilon(x_0+x_1\varepsilon+x_2\varepsilon^2+\cdots)^3=0 \end{aligned}
$$

$$
\begin{cases}\lambda_0\ddot x_0+\omega_0^2x_0=0\\ \lambda_1\ddot x_0+\lambda_0\ddot x_1+\omega_0^2x_1+x_0^3=0\\ \lambda_0\ddot x_2+\lambda_1\ddot x_1+\lambda_2\ddot x_0+\omega_0^2x_2+3x_0^2x_1=0\end{cases}
$$

对初条件也作相应展开：由 $x|_{t=0}=A\Rightarrow x_0(0)=A$，$x_i(0)=0$；由 $\omega\dot x|_{t=0}=0$，

$$
\omega=\sqrt\lambda=\sqrt{\lambda_0}\Big\{1+\frac12\frac{\lambda_1}{\lambda_0}\varepsilon+\frac12\Big[\frac{\lambda_2}{\lambda_0}-\frac14\Big(\frac{\lambda_1}{\lambda_0}\Big)^2\Big]\varepsilon^2+\cdots\Big\}
$$

$$
\omega=\omega_0+\omega_1\varepsilon+\omega_2\varepsilon^2+\cdots
$$

用此有 $\omega x'(0)=0$ 的初条件

$$
(\omega_0+\omega_1\varepsilon+\omega_2\varepsilon^2+\cdots)\big[x_0'(0)+x_1'(0)\varepsilon+x_2'(0)\varepsilon^2+\cdots\big]=0
$$

最终可求得 $x_i'(0)=0$。现在已知 $x_0(0)=A$，$x_0'(0)=0$；$x_1(0)=0$，$x_1'(0)=0$；$x_2(0)=0$，$x_2'(0)=0$。

逐级求定解条件：

$$
\begin{cases}\lambda_0\ddot x_0+\omega_0^2x_0=0\\ \lambda_1\ddot x_0+\lambda_0\ddot x_1+\omega_0^2x_1+x_0^3=0\\ \lambda_0\ddot x_2+\lambda_1\ddot x_1+\lambda_2\ddot x_0+\omega_0^2x_2+3x_0^2x_1=0\end{cases}
$$

$$
x_0(\tau)=A\cos\frac{\omega_0}{\sqrt{\lambda_0}}\tau=A\cos\tau
$$

令 $\lambda_0=\omega_0^2$（此处作选择规定）代入 $x_1$ 方程 $\lambda_0\ddot x_1+\omega_0^2x_1=-\lambda_1\ddot x_0-x_0^3$：

$$
\underbrace{x_1''+x_1}_{\text{齐次解 }\cos\tau}=\underbrace{\Big(\frac{\lambda_1A}{\omega_0^2}-\frac{3A^3}{4\omega_0^2}\Big)\cos\tau}_{\text{发生共振}}-\frac{A^3}{4\omega_0^2}\cos3\tau
$$

$\to$ 发生共振，出现长期项，用此法是为去长期项影响。为消除共振项，令

$$
\boxed{\lambda_1=\frac34A^2}\qquad\text{解出频率第一项}
$$

进而解得 $x_1(\tau)=\dfrac{A^3}{32\omega_0^2}(\cos3\tau-\cos\tau)$。$\tau$ 里已含 $\omega t$ 的随 $\varepsilon$ 变的 $\omega$ 项。

再代入 $x_2$ 的方程 $\lambda_0\ddot x_2+\lambda_1\ddot x_1+\lambda_2\ddot x_0+\omega_0^2x_2+3x_0^2x_1=0$

$$
\Downarrow\quad x_2''+x_2=\Big(\frac{\lambda_2A}{\omega_0^2}+\frac{3A^5}{128\omega_0^4}\Big)\cos\tau+\frac{3A^5}{16\omega_0^4}\cos3\tau-\frac{3A^5}{128\omega_0^4}\cos5\tau
$$

类似的，避免共振项：$\lambda_2=-\dfrac{3A^4}{128\omega_0^2}$，

$$
x_2(\tau)=\frac{A^5}{1024\omega_0^4}(\cos5\tau-24\cos3\tau+23\cos\tau)
$$

则

$$
\omega^2=\omega_0^2\Big(1+\frac{3A^2}{4\omega_0^2}\varepsilon-\frac{3A^4}{128\omega_0^4}\varepsilon^2+\cdots\Big)
$$

$$
\begin{aligned} x(t)=&\Big(1-\frac{A^2}{32\omega_0^2}\varepsilon+\frac{23A^4}{1024\omega_0^4}\varepsilon^2+\cdots\Big)A\cos\underbrace{\omega t}_{\tau} +\varepsilon\Big(\frac{A^2}{32\omega_0^2}-\frac{24A^4}{1024\omega_0^4}\varepsilon+\cdots\Big)A\cos3\omega t\\ &+\varepsilon^2\Big(\frac{A^4}{1024\omega_0^4}+\cdots\Big)A\cos5\omega t+\cdots \end{aligned}
$$

**Summary**：振动频率 $\omega$ 与振幅和 $\varepsilon$ 有关，会出现 $\omega$、$3\omega$、$5\omega$、$\cdots$ 倍频项。用微扰法，应保证级数快速收敛，即 $|\varepsilon A^2/\omega_0^2|<1$。

e.g. **相对论粒子的开普勒运动**。

Lagrangian

$$
L=-mc^2\sqrt{1-\Big(\frac vc\Big)^2}+\frac kr=-mc\sqrt{c^2-\dot r^2-r^2\dot\varphi^2}+\frac kr
$$

$\varphi$ 为循环坐标：

$$
l=\frac{\partial L}{\partial \dot\varphi}=\frac{mcr^2\dot\varphi}{\sqrt{c^2-\dot r^2-r^2\dot\varphi^2}}\quad\text{守恒}\qquad\Rightarrow\ \dot\varphi=\frac{l}{mr^2}\frac{\sqrt{1-\dot r^2/c^2}}{\sqrt{1+\frac{l^2}{m^2c^2r^2}}}
$$

罗斯函数

$$
R=mc^2\sqrt{\Big(1+\frac{l^2}{m^2c^2r^2}\Big)\Big(1-\frac{\dot r^2}{c^2}\Big)}-\frac kr
$$

进一步，来推导运动方程：

$$
\frac{\partial R}{\partial \dot r}=-m\dot r\frac{\sqrt{1+\frac{l^2}{m^2c^2r^2}}}{\sqrt{1-\frac{\dot r^2}{c^2}}}
$$

令 $u=1/r$，$\frac{\partial R}{\partial \dot r}=lu'$，

$$
\begin{aligned} &\frac{d}{dt}\Big(\frac{\partial R}{\partial \dot r}\Big)=\frac{l^2u^2u''}{m}\sqrt{\frac{1-\dot r^2/c^2}{1+\frac{l^2u^2}{m^2c^2}}},\qquad \frac{\partial R}{\partial r}=-\frac{l^2u^2}{m}\sqrt{\frac{1-\dot r^2/c^2}{1+l^2u^2/m^2c^2}}+ku^2\\ \Rightarrow\ &\frac{l^2u^2}{m}(u''+u)\sqrt{\frac{1-\dot r^2/c^2}{1+l^2u^2/m^2c^2}}=ku^2 \end{aligned}
$$

小离心率条件下 $|\dot r/c|\ll1$，根式中相应项可略去，则

$$
u''+u=\frac{mk}{l^2}+\frac{ku^2}{2mc^2}
$$

**Binet 方程的相对论修正**：相当于非相对论情形下多加一项修正 $V(r)=-\dfrac{kl^2}{6m^2c^2r^3}$。

取 $\boxed{p=\dfrac{l^2}{mk}}$，$\boxed{\varepsilon=\dfrac{k}{2mc^2}}$，有

$$
u''+u-\varepsilon u^2=1/p\qquad\text{（带非齐次项的非谐振动方程）}
$$

令 $\tau=\omega\varphi$，$\lambda=\omega^2=\lambda_0+\lambda_1\varepsilon+\lambda_2\varepsilon^2+\cdots$，$u=u_0+\varepsilon u_1+\varepsilon^2u_2$，得

$$
\begin{aligned} &\Big(\frac{d^2u_0}{d\tau^2}+u_0-\frac1p\Big)+\Big(\frac{d^2u_1}{d\tau^2}+u_1-u_0^2+\lambda_1\frac{d^2u_0}{d\tau^2}\Big)\varepsilon\\ &+\Big(\frac{d^2u_2}{d\tau^2}+u_2-2u_0u_1+\lambda_1\frac{d^2u_1}{d\tau^2}+\lambda_2\frac{d^2u_0}{d\tau^2}\Big)\varepsilon^2=0 \end{aligned}
$$

设初态在近日点，有 $u_0(0)=(1+e_0)/p$，$e_0$ 为无微扰时系统的离心率。立即有

$$
\boxed{u_0(\tau)=(1+e_0\cos\tau)/p}\qquad\text{（}e_0\text{ 相当于初态振幅）}
$$

进一步求解 $u_1$，满足

$$
\frac{d^2u_1}{d\tau^2}+u_1=u_0^2-\lambda_1\frac{d^2u_0}{d\tau^2}=\frac{2+e_0^2}{2p^2}+\frac{e_0}{p}\Big(\lambda_1+\frac2p\Big)\cos\tau+\frac{e_0^2}{2p^2}\cos2\tau
$$

$\lambda_1=-\dfrac2p$：消共振。由初条件

$$
u(0)=u_0,\ \ \frac{du}{d\varphi}\Big|_{\varphi=0}=0\ \Rightarrow\ \begin{cases}u(\tau=0)=u_0\\ \omega u'(\tau=0)=0\end{cases}\ \to\ \begin{cases}u_0(0)=u_0,& u_0'(0)=0\\ u_1(0)=0,& u_1'(0)=0\\ \quad\vdots&\quad\vdots\end{cases}
$$

$$
u_1=\frac{2+e_0^2}{2p^2}-\frac{(6+2e_0^2)\cos\tau+e_0^2\cos2\tau}{6p^2}
$$

解得（$u$ 的一阶近似解）

$$
u=\frac1p\Big[1+\frac{l^2(2+e_0^2)}{4m^2c^2p^2}\Big]+\frac1p\Big[e_0-\frac{l^2(3+e_0^2)}{6m^2c^2p^2}\Big]\cos\tau-\underbrace{\frac{l^2e_0^2}{12m^2c^2p^3}\cos2\tau}_{\text{出现倍频项}}
$$

离心率变化：

$$
e=\Big[e_0-\frac{l^2(3+e_0^2)}{6m^2c^2p^2}\Big]\Big/\Big[1+\frac{l^2(2+e_0^2)}{4m^2c^2p^2}\Big]\approx e_0-\frac{k^2}{12c^2l^2}(6+6e_0+2e_0^2+3e_0^3)
$$

由 $\omega\approx\underbrace{1}_{\omega_0}\underbrace{-\frac{k^2}{2c^2l^2}}_{\omega_1\varepsilon}$（$\lambda_1=-\frac2p$）存在进动，进动角 $\Delta\varphi=\pi k^2/c^2l^2$。

**多重尺度法**

带弱阻尼的 Duffing 方程

$$
\begin{cases}\ddot x+2\beta\dot x+\omega_0^2x+\varepsilon x^3=0\\ x(0)=A,\quad\dot x(0)=0\end{cases}
$$

$\beta,\varepsilon$ 均为小量，可统一视为微扰：

$$
\ddot x+\omega_0^2x+\mu(2\beta\dot x+\varepsilon x^3)=0\qquad(\mu=1\ \text{即原方程})
$$

将方程的解展开为 $\mu$ 的幂级数。阻尼影响：方程的解由阻尼衰减、周期振动构成。引入两个尺度：

$$
\begin{cases}\dfrac{d\tau_1}{dt}=\alpha(\tau_2,\mu)=\underbrace{\alpha_1(\tau_2)\mu+\alpha_2(\tau_2)\mu^2+\cdots}_{\text{衰减尺度}}\\[2ex] \dfrac{d\tau_2}{dt}=\omega(\tau_1,\mu)=\underbrace{\omega_0(\tau_1)+\omega_1(\tau_1)\mu+\omega_2(\tau_1)\mu^2+\cdots}_{\text{周期尺度}}\end{cases}
$$

（里面的“常数”可以是 $\tau_2$ 的函数）

多重尺度法：$x$ 视为 $\tau_1,\tau_2$ 的函数，有

$$
\begin{aligned} \frac{dx}{dt}&=\alpha\frac{\partial x}{\partial \tau_1}+\omega\frac{\partial x}{\partial \tau_2}\\ \frac{d^2x}{dt^2}&=\alpha^2\frac{\partial^2x}{\partial\tau_1^2}+2\alpha\omega\frac{\partial^2x}{\partial\tau_1\partial\tau_2}+\omega^2\frac{\partial^2x}{\partial\tau_2^2}+\omega\frac{\partial \alpha}{\partial \tau_2}\frac{\partial x}{\partial \tau_1}+\alpha\frac{\partial \omega}{\partial \tau_1}\frac{\partial x}{\partial \tau_2} \end{aligned}
$$

代入方程 $\ddot x+\omega_0^2x+\mu(2\beta\dot x+\varepsilon x^3)=0$。按微扰论方法，应按 $\mu$ 的幂级数展开：

![图 61](/posts/analytical-mechanics-note/fig_61.png)

对于 $\mu$ 的**零次项**，有

$$
\begin{cases}\omega_0^2\dfrac{\partial^2x_0}{\partial\tau_2^2}+\omega_0^2x_0=0\\[1ex] x_0\big|_{\tau_1=\tau_2=0}=A,\quad \frac{\partial x_0}{\partial \tau_2}\Big|_{\tau_1=\tau_2=0}=0\end{cases}
$$

相应的解为 $x_0=C(\tau_1)\cos\tau_2$，$C(0)=A$。

- $\tau_1$ 类似 $\alpha t$，在 $e^{\alpha t}$ 中。$\alpha=\dfrac{d\tau_1}{dt}$ 为衰减尺度，$\alpha\sim\mu$，因为弱阻尼。

- $\omega=\dfrac{d\tau_2}{dt}$ 为周期尺度，$\omega$ 最低 0 阶 $\mu^0$。$\tau_2$ 类似 $\omega t$，在 $e^{i\omega t}$ 中。

再由 $\mu$ 的一次项得到**一阶近似**（$x_0+x_1\mu+\cdots$ 一阶；$\alpha=\alpha_1\mu+\cdots$ 一阶；$\mu[\cdots]$ 前面直接有 $\mu$）：

![图 62](/posts/analytical-mechanics-note/fig_62.png)

其中

![图 63](/posts/analytical-mechanics-note/fig_63.png)

一阶方程右边两括号中均可能有**共振项**：

$$
-\Big(\omega_0\frac{\partial \alpha_1}{\partial \tau_2}\underbrace{\frac{\partial x_0}{\partial \tau_1}}_{\omega\text{ 频率项}}+\underbrace{2\alpha_1\frac{\partial^2x_0}{\partial\tau_1\partial\tau_2}+2\beta\frac{\partial x_0}{\partial \tau_2}}_{\omega\text{ 频率项}}\Big)-\Big(2\omega_0\omega_1\frac{\partial^2x_0}{\partial\tau_2^2}+\underbrace{\varepsilon x_0^3}_{\cos^3\tau_2\text{ 中也有共振项}}\Big)
$$

第一个括号消共振，第二个括号消共振。

选参数、消除共振：令

$$
\frac{\partial \alpha_1}{\partial \tau_2}=0,\qquad \alpha_1\frac{\partial x_0}{\partial \tau_1}+\beta x_0=0\ \Rightarrow\ \alpha_1=\beta\ \ \text{以及}\ \ C(\tau_1)=Ae^{-\tau_1}
$$

$$
\omega_1=3\varepsilon C^2/8\omega_0=3\varepsilon A^2e^{-2\tau_1}/(8\omega_0)\qquad\Big(\cos^3\theta=\frac34\cos\theta+\frac14\cos3\theta\Big)
$$

最后得到 $x_1$ 满足的定解问题：

$$
\begin{cases}\partial^2x_1/\partial\tau_2^2+x_1=-\dfrac{\varepsilon C^3}{4}\cos3\tau_2\qquad\text{（来自仅有的 }\varepsilon x_0^3\text{）}\\[1ex] x_1\big|_{\tau_1=\tau_2=0}=0,\qquad \frac{\partial x_1}{\partial \tau_2}\Big|_{\tau_1=\tau_2=0}=\beta A/\omega_0\qquad\text{（其余已知）}\end{cases}
$$

得

$$
x_1=\frac{\varepsilon A^3}{32}e^{-3\tau_1}(\cos3\tau_2-\cos\tau_2)+C_1(\tau_1)\sin\tau_2
$$

$C_1(0)=\beta A/\omega_0$，$C_1(\tau_1)$ 具体形式由更高阶方程确定。

### 6.5　强迫非谐振动及其共振

带阻尼 & 强迫力的 Duffing 方程

$$
\ddot x+2\beta\dot x+\omega_0^2x+\varepsilon x^3=H\cos\omega t
$$

稳定振动频率由强迫力决定，故 $\omega$ 与 $\varepsilon$ 无关。当 $\omega$ 偏离共振峰较大时，可用摄动法求解：

$$
x(t)=x_0(t)+x_1(t)\varepsilon+x_2(t)\varepsilon^2+\cdots
$$

但当 $\omega$ 接近共振峰时，不能简单按 $\varepsilon$ 展开

$$
x(t)=\underbrace{x_r(t)}_{\substack{\text{共振项}\\ \text{不能用微扰论法}}}+\underbrace{x_{nr}(t)}_{\substack{\text{非共振项}\\ \text{主要由倍频成组成}}}
$$

（非共振项对于共振项而言是小量）

$$
x_{nr}(t)=x_1(t)\varepsilon+x_2(t)\varepsilon^2+\cdots
$$

$$
\underbrace{(\ddot x_r+2\beta\dot x_r+\omega_0^2x_r+\varepsilon x_r^3-H\cos\omega t)}_{\text{共振部分}}+\underbrace{\big[\ddot x_{nr}+2\beta\dot x_{nr}+\omega_0^2x_{nr}+\varepsilon(3x_r^2x_{nr}+3x_rx_{nr}^2+x_{nr}^3)\big]}_{\text{微扰部分}}=0
$$

先求解共振项

$$
\ddot x_r+2\beta\dot x_r+\omega_0^2x_r+\varepsilon x_r^3=H\cos\omega t\qquad\text{（共振部分）}
$$

参考强迫简谐振动，解形式可写为 $x_r(t)=A_0\cos(\omega t-\varphi)$。由

$$
\varepsilon x_r^3=\frac{\varepsilon A_0^3}{4}\big[3\cos(\omega t-\varphi)+\cos3(\omega t-\varphi)\big]
$$

暂时不考虑 3 倍频项，代入方程（复数形式）

$$
\Big[\Big(\omega_0^2-\omega^2+\frac{3\varepsilon A_0^2}{4}\Big)+2i\omega\beta\Big]A_0e^{i\omega t}=He^{i(\omega t+\varphi)}
$$

$$
\Rightarrow\ A_0=\frac{H}{\sqrt{(\omega_0^2-\omega^2+3\varepsilon A_0^2/4)^2+4\omega^2\beta^2}},\qquad \tan\varphi=\frac{2\omega\beta}{\omega_0^2-\omega^2+3\varepsilon A_0^2/4}
$$

则 $A_0$ 与强迫力之间关系并非像强迫谐振动那么简单，而是满足一个**隐式方程**。这是一个关于 $A_0$ 的 3 次方程 $\to$ 3 个解，且相位也与 $A_0$ 有关。

![图 40](/posts/analytical-mechanics-note/fig_40.png)

共振峰相比谐振子的受迫运动，向右倾斜。一些范围内，一个 $\omega$ 对应三个 $A$。$\omega$ 过转变点后突然下降：滞后效应。

进一步，来写出 **$x_1$ 的方程**（$x_{nr}(t)=x_1(t)\varepsilon+\cdots$）。$x_{nr}$ 中的 3 倍频项也为 $\varepsilon$ 一次项：

$$
\ddot x_1+2\beta\dot x_1+\omega_0^2x_1=-\frac{A_0^3}{4}\cos3(\omega t-\varphi)
$$

令 $x_1=A_1\cos(3\omega t-\varphi_1)$，得类似的受迫振动解

$$
A_1=\frac{A_0^3}{4\sqrt{(\omega_0^2-9\omega^2)^2+36\omega^2\beta^2}},\qquad \tan(\varphi_1-3\varphi)=\frac{6\omega\beta}{\omega_0^2-9\omega^2}
$$

可以继续求更高阶项，若 $\omega\ll\omega_0$ 则某个倍频可能更接近共振峰，不过由于是高阶项，振幅不会很大。

### 6.6　多自由度力学系统的微振动

多自由度：$L=\dfrac12\displaystyle\sum_{i,j=1}^f(m_{ij}\dot x_i\dot x_j-k_{ij}x_ix_j)$。运动方程：

$$
\sum_{j=1}^f(m_{ij}\ddot x_j+k_{ij}x_j)=0\qquad(i=1,2,\dots,f)
$$

试探解 $x_i=A_ie^{i(\omega t+\varphi)}$

$$
\Rightarrow\ \sum_{j=1}^f(k_{ij}-\omega^2m_{ij})A_j=0,\qquad (\mathbf K-\omega^2\mathbf M)\vec A=\vec0
$$

$\vec A$ 非零解 $\Rightarrow\det(\mathbf K-\omega^2\mathbf M)=0$。

$\mathbf K,\mathbf M$ 为**实对称矩阵**。回忆 $k_{ij}=\dfrac{\partial^2V}{\partial q_i\partial q_j}$，$m_{ij}=\dfrac{\partial^2T}{\partial\dot q_i\partial\dot q_j}$（理想系统）。

$n$ 阶实对称矩阵有 $n$ 个实本征值（包括重根）和 $n$ 个独立相互正交的实本征向量。重根本征值 $\to$ Gram–Schmidt 正交化。

对本问题 $(\mathbf K-\omega^2\mathbf M)\vec A=0$，用正交矩阵 $O$ s.t. $\tilde OMO=\mathrm{Diag}[\lambda_1,\dots,\lambda_n]$。令

$$
O'=O\,\mathrm{Diag}\Big[\frac1{\sqrt{\lambda_1}},\dots,\frac1{\sqrt{\lambda_n}}\Big],\qquad K'=\tilde O'KO'
$$

则 $K'$ 仍为对称矩阵。最后方程变为 $K'A'=\omega^2A'$：

$$
(K-\omega^2M)A=0,\qquad (\tilde O'KO')(\tilde O'AO')-\omega^2(\tilde O'MO')(\tilde O'AO')=0
$$

$$
\left.\begin{aligned}A'&=\tilde O'AO'\\ K'&=\tilde O'KO'\\ \tilde O'&=O\Lambda\end{aligned}\right\}\quad \begin{aligned}\tilde O'MO'&=\tilde\Lambda\tilde OMO\Lambda\\&=\tilde\Lambda\,\mathrm{Diag}(\lambda_1,\dots,\lambda_n)\Lambda\\&=I\end{aligned} \qquad \Lambda=\mathrm{diag}\Big(\frac1{\sqrt{\lambda_1}},\dots,\frac1{\sqrt{\lambda_n}}\Big)
$$

then $(K'-\omega^2I)A'=0$：$\omega^2$ 为 $K'$ 的本征值。

$$
K'=\tilde O'KO',\qquad O'=O\Lambda,\qquad \Lambda=\mathrm{diag}(1/\sqrt{\lambda_i}),\qquad \tilde OMO=\mathrm{diag}(\lambda_i)
$$

**20201223**　哈雅方程的分离变量法：

$$
S(q,\beta,t)=W(q)-Et+C,\qquad W(q)=\sum_{k=1}^fW_k(q_k)\qquad\text{（整体完全分离）}
$$

**20201225**　开普勒 + 摄动。

旧广义坐标：；$r$；$\varphi$。

动量：；$p_r$；$p_\varphi$。

新广义坐标：；$-t_0$；$\varphi_0$。

新广义动量：；$E$；$l$。

正则变换，其一：$r=\dfrac{p}{1+e\cos(\varphi-\varphi_0)}$

微扰的 $H'=V'$，then

$$
\bar H'=-\frac h\tau\underbrace{\int_0^\tau\frac{dt}{r^n}}_{\text{一周期内取 ave.}}\qquad\text{利用}\ mr^2\dot\varphi=l,\quad dt=\frac{mr^2d\varphi}{l}
$$

把 $r$ 表达式代入

$$
\bar H'=-\frac{m^{n-1}k^{n-2}h}{l^{2n-3}\tau}\int_0^{2\pi}[1+e\cos(\varphi-\varphi_0)]^{n-2}d\varphi
$$

$$
\tau=\frac{mp^2}{l}\int_0^{2\pi}\frac{d\varphi}{[1+e\cos(\varphi-\varphi_0)]^2}=\frac{2\pi mp^2}{l(1-e^2)^{3/2}}=\frac{2\pi km^2}{(-2mE)^{3/2}}
$$

$\tau$ 仅为 $E$ 的函数。

## 参考文献

1.  沈惠川，李书民. *经典力学*. 合肥：中国科学技术大学出版社，2006. 

2.  朗道（L. D. Landau），栗弗席兹（E. M. Lifshitz）. *力学*（理论物理学教程 第一卷）. 北京：高等教育出版社. 

3.  H. Goldstein, C. Poole and J. Safko. *Classical Mechanics*, 3rd ed. Addison-Wesley, 2002.
