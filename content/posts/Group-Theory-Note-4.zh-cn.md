---
title: "😉群论note(4)｜SU(2)、SO(3)和角动量"
date: 2022-04-18T23:04:42+08:00
draft: false
math: true
tags: ["Group Theory", "Representation Theory", "Mathematical Physics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

本次速成内容包括高量里经常碰到的SU(2)、SO(3)和角动量的知识。

<!--more-->

角动量是非常经典的群论在物理学中的应用，在高量中也有涉及。SO(3)的群表示给出了轨道角动量，而SU(2)则给出了包括轨道角动量和内禀角动量在内的所有半整数角动量信息。而群表示直积的约化则直接对应了角动量的耦合以及量子力学中常见的CG系数。

**手写原稿 PDF：**[grouptheory_04_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_04/grouptheory_04_handwritten.pdf)

**LaTeX 排版 PDF：**[grouptheory_04_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_04/grouptheory_04_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/500853747>

---

原稿为第 3 章“SU(2) & SO(3)”，下面 §1–§6 依次对应原稿 3.1–3.6 节。

## 1　旋转群的一般知识

## 1.1　正交变换与 $O(3)$

**正交变换**（orthogonal transformation）：$\vec r\to\vec r\,{}'=\hat A\vec r$，即 $x_i\to x_i'=\sum_{j=1}^3A_{ij}x_j$。

> **【正交变换】**
>
> 定义：$(A\vec r\,|\,A\vec r)=(\vec r\,|\,\vec r)$，或 $\sum_i x_ix_i=\sum_i x_i'x_i'$，
> 
> $$\iff\quad AA^{T}=A^{T}A=E .$$
>

**性质.** (1) $\det A=\pm1$；(2) $(A\vec r\,|\,A\vec r\,{}')=(\vec r\,|\,\vec r\,{}')$。

**三维实正交群.** $E^3$ 上所有正交变换的集合 $\Rightarrow$ 三维**实正交群**（real orthogonal group） $O(3)$：

$$
O(3)=\{A\in GL(3,\mathbb R)\mid A^TA=AA^T=E\}\ \leqslant\ GL(3,\mathbb R).
$$

加上 $\det=+1$ 的条件得 $SO(3)\subset O(3)$，$SO(3)$ 是 $O(3)$ 的不变子群。 $\det=-1$ 的部分 $ISO(3)$ 是 $SO(3)$ 的陪集，$O(3)=\{SO(3),\,ISO(3)\}$，其中 **$I$ 为空间反演（inversion），$I=-E$**。

令 $K\equiv\{E,I\}$，则

$$
O(3)=SO(3)\otimes K,\qquad O(3)/K\cong SO(3),\qquad O(3)/SO(3)\cong K .
$$

$K$ 仅有 2 个一维不可约表示。由上一章（直积群的表示），求 $O(3)$ 的不可约表示，只需再求 **$SO(3)$ 的不可约表示**。

## 1.2　$SO(3)$ 的参数与转轴

**连续群**（continuous group）（Lie 群）由可连续变化的独立实参数刻画，这些参数称为**群参数**（group parameters）。

$SO(3)$ 群元素：9 个矩阵元 $-$ 6 个正交方程 $=$ 3 个参数。常用两种参数化：

1.  方位角 $(\theta,\varphi,\psi)$：绕方向为 $(\theta,\varphi)$ 的矢量 $\vec n$ 转 $\psi$ 角；

2.  Euler 角 $(\alpha,\beta,\gamma)$。

> **【转轴定理】**
>
> $\forall\,A\in SO(3)$，在 $E^3$ 中必存在 $\vec n$ 使 $A\vec n=\vec n$（$A$ 必存在转轴）。

*证明.* $(A-E)\vec n=0$ 有非零解 $\iff\operatorname{Det}(A-E)=0$。而

$$
\begin{aligned}
\operatorname{Det}(A-E)&=\operatorname{Det}(A-E)^T=\operatorname{Det}(A^T-E)=\operatorname{Det}(A^{-1}-E)\\
&=\operatorname{Det}A^{-1}\,\operatorname{Det}(-E)\,\operatorname{Det}(A-E)=-\underbrace{\operatorname{Det}(A^T)}_{=1}\operatorname{Det}(A-E)=-\operatorname{Det}(A-E).
\end{aligned}
$$

所以 $\operatorname{Det}(A-E)=-\operatorname{Det}(A-E)$，即 $\operatorname{Det}(A-E)=0$。 $\square$

从而 $SO(3)$ 群元素均可写为 $C_{\vec n}(\psi)$：$\vec n$ 的方位角 $\theta\in[0,\pi]$，$\varphi\in[0,2\pi)$，转角 $\psi\in[0,\pi]$。 用 $C_{\vec n}(\psi)$ 描述 $SO(3)$ 群元素不是唯一的：$C_{\vec n}(\pi)=C_{-\vec n}(\pi)$。 用固定坐标轴表述：

$$
C_{\vec n}(\psi)=C_k(\varphi)\,C_j(\theta)\,C_k(\psi)\,C_j^{-1}(\theta)\,C_k^{-1}(\varphi).
$$

## 1.3　$SO(3)$ 群的类

由 $\big(gC_{\vec n}(\psi)g^{-1}\big)\,g\vec n=g\vec n$，以及

$$
\operatorname{Trace}\big(gC_{\vec n}(\psi)g^{-1}\big)=\operatorname{Trace}\big(C_{\vec n}(\psi)\big)=1+2\cos\psi
$$

（同类元素特征标相同），同类元素的转角 $\psi$ 相同：$gC_{\vec n}(\psi)g^{-1}=C_{g\vec n}(\psi)$。故可用转角 $\psi$ 来描述 $SO(3)$ 的类。

## 1.4　用 Euler 角描述 $SO(3)$ 群元素

先绕 $\vec k$ 轴转 $\alpha$，再绕 $\vec j\,{}'$ 轴转 $\beta$，再绕 $\vec k\,{}''$ 轴转 $\gamma$：

$$
g(\alpha\beta\gamma)=C_{k''}(\gamma)\,C_{j'}(\beta)\,C_k(\alpha)\quad\text{（动轴表示）},\qquad
\alpha\in[0,2\pi),\ \beta\in[0,\pi],\ \gamma\in[0,2\pi).
$$

它等价于固定坐标轴表示：

> **【Euler 角（定轴表示）】**
> 
> $$g(\alpha\beta\gamma)=C_k(\alpha)\,C_j(\beta)\,C_k(\gamma).$$
>

*证明.*

$$
\begin{aligned}
C_{j'}(\beta)&=C_{C_k(\alpha)j}(\beta)=C_k(\alpha)\,C_j(\beta)\,C_k(\alpha)^{-1}
\ \Rightarrow\ C_{j'}(\beta)\,C_k(\alpha)=C_k(\alpha)\,C_j(\beta),\\
C_{k''}(\gamma)&=C_{C_k(\alpha)C_j(\beta)k}(\gamma)=C_k(\alpha)\,C_j(\beta)\,C_k(\gamma)\,\big(C_k(\alpha)C_j(\beta)\big)^{-1}.
\end{aligned}
$$

两式代入 $C_{k''}(\gamma)C_{j'}(\beta)C_k(\alpha)$ 即得。 $\square$

注意：用 Euler 角 $\alpha,\beta,\gamma$ 刻画 $SO(3)$ 群元素也不唯一—— $\beta=0$ 时 $k=k'=k''$，$\alpha+\gamma$ 相同即为同一个转动；$\beta=\pi$ 时，$\alpha-\gamma$ 相同即为同一个转动。

## 2　SU(2) 与 SO(3) 的同态关系

spin-1/2 用到。

## 2.1　$SU(2)$

复数域上的 2 维幺正群 $U(2,\mathbb C)\overset{\text{简记}}{=\!=}U(2)\subset GL(2,\mathbb C)$：8 个实参数 $-$ 4 个幺正条件 $=$ 4 个实参数。 加上 $\det=+1$：

> **【二维单模酉群 $SU(2)$】**
> 
> $$SU(2)\equiv\{u\in U(2)\mid\det u=+1\},\qquad u=\begin{pmatrix}a&b\\-b^*&a^*\end{pmatrix},\quad aa^*+bb^*=1,\quad a,b\in\mathbb C.$$
>
> 从而 $SU(2)$ 由 3 个实参数确定；$a,b$ 称为 **Cayley–Klein 参数**（Cayley–Klein parameters）。
>

## 2.2　$SU(2)\sim SO(3)$：找对应关系

$SO(3)$ 的作用对象是 $\vec r=(x,y,z)$，$SU(2)$ 的作用对象是

$$
\vec r=(x,y,z)\ \Longleftrightarrow\ h=\vec r\cdot\vec\sigma=\begin{pmatrix}z&x-iy\\x+iy&-z\end{pmatrix},\qquad \det h=-|\vec r|^2,\quad \operatorname{tr}h=0 .
$$

对 $h$ 作 $SU(2)$ 变换 $uhu^\dagger=\bar h=\vec r\,{}'\cdot\vec\sigma$，有 $\det\bar h=-|\vec r\,{}'|^2$，$\operatorname{tr}\bar h=0$。 **从而每个 $u\in SU(2)$ 诱导一个三维坐标变换 $\vec r\to\vec r\,{}'=R_u\vec r$**：

![图 1](/posts/group-theory-note-4/fig_1.png)

由 $\det\bar h=-|\vec r\,{}'|^2=\det(uhu^\dagger)=\det h=-|\vec r|^2$，$R_u$ 为正交变换（再证 $\det R_u=+1$，即为转动）。

$\det R_u=f(a,b)$ 是 $a,b$ 的连续函数，而 $\det R_u=+1$ 或 $-1$。对于 $u\in SU(2)$ 有 $|a|^2+|b|^2=1$，代入特殊值 $a=1,b=0$：$R_u=E$，$\det R_u=+1$。 由连续性，**$\forall\,u\in SU(2)$，$\det R_u=+1$**。

综上，每个 $u\in SU(2)$ 均诱导一个三维转动操作 $R_u\in SO(3)$。同态还要证：保乘法。

$$
\begin{aligned}
u(\vec r\cdot\vec\sigma)u^\dagger&=(R_u\vec r)\cdot\vec\sigma,\qquad v(\vec r\cdot\vec\sigma)v^\dagger=(R_v\vec r)\cdot\vec\sigma,\\
(R_{uv}\vec r)\cdot\vec\sigma&=(uv)(\vec r\cdot\vec\sigma)(uv)^\dagger=u\big[(R_v\vec r)\cdot\vec\sigma\big]u^\dagger=(R_uR_v\vec r)\cdot\vec\sigma .
\end{aligned}
$$

故保乘法：$R_{uv}=R_uR_v$。

## 2.3　$SU(2)\sim SO(3)$ 的多重性

用同态核定理：讨论 $E_{3\times3}$ 对应的 $SU(2)$ 中的元素。

先求具体对应关系。由于 $g(\alpha\beta\gamma)=R_u=C_k(\alpha)\,C_j(\beta)\,C_k(\gamma)$（三个因子依次记为 $R_{u_1},R_{u_2},R_{u_3}$）， 利用 $u(\vec r\cdot\vec\sigma)u^\dagger=(R_u\vec r)\cdot\vec\sigma$ 逐个对应：

$$
\begin{aligned}
R_{u_1}&=\begin{pmatrix}\cos\alpha&-\sin\alpha&0\\ \sin\alpha&\cos\alpha&0\\0&0&1\end{pmatrix}=C_k(\alpha)
&&\longleftrightarrow\quad u_1(\alpha)=\begin{pmatrix}e^{-\frac i2\alpha}&0\\0&e^{\frac i2\alpha}\end{pmatrix},\\
R_{u_2}&=\begin{pmatrix}\cos\beta&0&\sin\beta\\0&1&0\\-\sin\beta&0&\cos\beta\end{pmatrix}=C_j(\beta)
&&\longleftrightarrow\quad u_2(\beta)=\begin{pmatrix}\cos\frac\beta2&-\sin\frac\beta2\\ \sin\frac\beta2&\cos\frac\beta2\end{pmatrix}.
\end{aligned}
$$

两者相乘得

> **【$SU(2)$ 元素的 Euler 角形式】**
> 
> $$u_1(\alpha)\,u_2(\beta)\,u_1(\gamma)= \begin{pmatrix}\cos\frac\beta2\,e^{-\frac i2(\alpha+\gamma)}&-\sin\frac\beta2\,e^{-\frac i2(\alpha-\gamma)}\\[3pt] \sin\frac\beta2\,e^{\frac i2(\alpha-\gamma)}&\cos\frac\beta2\,e^{\frac i2(\alpha+\gamma)}\end{pmatrix}\equiv u(\alpha\beta\gamma).$$
>

单位转动 $E_{3\times3}=R_{u_0}$ 对应两个 $SU(2)$ 元素：

$$
E_{3\times3}=R_{u_0}\ \longleftarrow\ \begin{cases}u_1(0)=E_{2\times2},\\ u_1(2\pi)=-E_{2\times2}.\end{cases}
$$

> **【$SU(2)\to SO(3)$ 是 2:1 同态】**
>
> $H=\{E_{2\times2},-E_{2\times2}\}$ 是该同态的同态核；陪集 $uH=\{u,-u\}$ 对应同一个转动 $R_u\in SO(3)$。 从而 $SU(2)\to SO(3)$ 为 2:1 的同态映射，$SU(2)/\{\pm E\}\cong SO(3)$。

**几何意义.** 在 2 维酉空间中转 $2\pi$ 不回到本身，是一种**内禀旋转**（intrinsic rotation），与轨道（真实空间）旋转相区别。

## 3　SU(2) 的不可约表示

## 3.1　从二维表示出发

$$
u=\begin{pmatrix}a&b\\-b^*&a^*\end{pmatrix},\qquad aa^*+bb^*=1 .
$$

矩阵集合 $\{u\mid a,b\in\mathbb C,\ aa^*+bb^*=1\}$ 本身就是 $SU(2)$ 的一个忠实表示，且不可约，相应的表示空间为二维酉空间：

$$
\begin{pmatrix}\bar x_1\\ \bar x_2\end{pmatrix}=\begin{pmatrix}a&b\\-b^*&a^*\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix}.
$$

**问题.** 寻找 $SU(2)$ *所有*不等价不可约的酉表示。

**思路.** 构造负载表示的其他基函数：

- 3 维表示空间 $V_3=\{x_1^2,\ x_1x_2,\ x_2^2\}$；

- 4 维表示空间 $V_4=\{x_1^3,\ x_1^2x_2,\ x_1x_2^2,\ x_2^3\}$；

- …；$m+1$ 维表示空间 $V_{m+1}=\dots$

可以验证 $V_i$ 在 $u$ 作用下封闭，例如

$$
\begin{aligned}
\bar x_1^2&=(ax_1+bx_2)^2=a^2x_1^2+2ab\,x_1x_2+b^2x_2^2,\\
\bar x_1\bar x_2&=(ax_1+bx_2)(-b^*x_1+a^*x_2)=-ab^*x_1^2+(aa^*-bb^*)x_1x_2+a^*b\,x_2^2,\\
\bar x_2^2&=(-b^*x_1+a^*x_2)^2=b^{*2}x_1^2-2a^*b^*x_1x_2+a^{*2}x_2^2,
\end{aligned}
$$

于是

$$
u\ \longrightarrow\ \text{3 维表示}\quad\begin{pmatrix}a^2&2ab&b^2\\-ab^*&aa^*-bb^*&a^*b\\ b^{*2}&-2a^*b^*&a^{*2}\end{pmatrix}.
$$

**问：能否更正式一些？**（事实上这已经给出了 $SU(2)$ 的所有幺正表示。）

## 3.2　一般的不可约表示 $A^{(j)}$

为统一给出 $SU(2)$ 群的所有不可约表示，考虑如下函数基（角动量理论）：

$$
f^j(\vec r)\equiv\{f^j_m(x_1,x_2)\mid m=j,j-1,\dots,-j\},\qquad
f^j_m(x_1,x_2)=\frac{x_1^{\,j+m}x_2^{\,j-m}}{\sqrt{(j+m)!\,(j-m)!}},
$$

其中 $j=0,\tfrac12,1,\tfrac32,\dots$。

引入**函数变换算符**（function transformation operator）（作用空间为函数空间）：

$$
\bar f^j(\vec r)=P(u)f^j(\vec r)=f^j(u\vec r).
$$

$P(u)$ 作用到函数上，保持函数形式不变，仅对宗量进行变换。

![图 2](/posts/group-theory-note-4/fig_2.png)

$$
P(u)f^j_m(\vec r)=f^j_m(u\vec r)=\frac{(ax_1+bx_2)^{j+m}(-b^*x_1+a^*x_2)^{j-m}}{\sqrt{(j+m)!\,(j-m)!}} .
$$

由二项式定理展开：

$$
P(u)f^j_m(\vec r)=\sum_{k=0}^{j+m}\sum_{k'=0}^{j-m}\frac{(-)^{j-m-k'}\sqrt{(j+m)!\,(j-m)!}}{(j+m-k)!\,k!\,(j-m-k')!\,k'!}\,
a^{j+m-k}b^k\,b^{*\,j-m-k'}a^{*\,k'}\,x_1^{2j-k-k'}x_2^{k+k'} .
$$

引入 $m'=j-k-k'$：

$$
\begin{aligned}
P(u)f^j_m(\vec r)&=\sum_{m'=-j}^{j}\sum_k\frac{(-)^{k-m+m'}\sqrt{(j+m)!\,(j-m)!\,(j+m')!\,(j-m')!}}{(j+m-k)!\,(j-m'-k)!\,k!\,(k-m+m')!}\,
a^{j+m-k}a^{*\,j-m'-k}\\
&\qquad\times b^k\,b^{*\,k-m+m'}\cdot\frac{x_1^{\,j+m'}x_2^{\,j-m'}}{\sqrt{(j+m')!\,(j-m')!}}\\
&=\sum_{m'}A^{(j)}_{mm'}(u)\,f^j_{m'}(\vec r).
\end{aligned}
$$

> **【$SU(2)$ 的不可约表示】**
> 
> $$\begin{aligned} A^{(j)}_{mm'}(u)=\sum_k&\frac{(-)^{k-m+m'}\sqrt{(j+m)!\,(j-m)!\,(j+m')!\,(j-m')!}}{(j+m-k)!\,(j-m'-k)!\,k!\,(k-m+m')!}\\ &\times a^{j+m-k}\,a^{*\,j-m'-k}\,b^k\,b^{*\,k-m+m'}, \end{aligned}$$
>
> 求和范围 $\max(0,m-m')\le k\le\min(j+m,\,j-m')$。 **可以证明 $A^{(j)}(u)$ 给出了 $SU(2)$ 的全部不等价不可约幺正表示。**
>

$j=0,\tfrac12,1$ 时表示空间的基函数与矩阵显式：

$$
\begin{array}{c|l|l}
\hline
 & \text{基函数} & \text{表示矩阵}\\\hline
j=0 & f^0_0=1 & A^{(0)}(u)=1\\\hline
j=\tfrac12 & f^{1/2}_{1/2}=x_1,\quad f^{1/2}_{-1/2}=x_2 & A^{(1/2)}(u)=u=\begin{pmatrix}a&b\\-b^*&a^*\end{pmatrix}\\[8pt]\hline
j=1 & f^{1}_{1}=\dfrac{x_1^2}{\sqrt2},\quad f^{1}_{0}=x_1x_2,\quad f^{1}_{-1}=\dfrac{x_2^2}{\sqrt2} &
A^{(1)}(u)=\begin{pmatrix}a^2&\sqrt2\,ab&b^2\\-\sqrt2\,ab^*&a^*a-b^*b&\sqrt2\,a^*b\\ b^{*2}&-\sqrt2\,a^*b^*&a^{*2}\end{pmatrix}\\[14pt]\hline
\end{array}
$$

## 3.3　奇偶性

$+u$、$-u$ 是 $SU(2)$ 群的 2 个不同元素，矩阵表示满足

$$
A^{(j)}(u)=(-1)^{2j}A^{(j)}(-u).
$$

1.  $j$ 为整数 $\Rightarrow A^{(j)}(u)=A^{(j)}(-u)$：$SU(2)$ 群的**偶表示**（even representation）；

2.  $j$ 为正半奇数 $\Rightarrow A^{(j)}(u)=-A^{(j)}(-u)$：此时 $u$ 与 $A^{(j)}(u)$ 一一对应，为 $SU(2)$ 群的**奇表示**（odd representation）。

## 3.4　$SU(2)$ 群的特征标

已给出 $SU(2)$ 的所有不可约表示 $A^{(j)}$，$j\in\mathbb N/2$，来求 $A^{(j)}$ 的特征标。 任何酉矩阵均可幺正对角化：$\forall\,u\in SU(2)$ 可与 $SU(2)$ 的一个对角阵等价，

$$
SuS^\dagger=u_3(\psi)=\begin{pmatrix}e^{-i\psi/2}&0\\0&e^{i\psi/2}\end{pmatrix},\qquad 0\le\psi<4\pi .
$$

每个类的元素有相同的特征标。又因

$$
\begin{pmatrix}0&1\\-1&0\end{pmatrix}u_3(\psi)\begin{pmatrix}0&-1\\1&0\end{pmatrix}=u_3(-\psi)=u_3(4\pi-\psi),
$$

所以 $u_3(\psi)$（$0\le\psi\le2\pi$）可代表 $SU(2)$ 群的所有类，$\psi\in[0,2\pi]$ 完全分割所有的类。

$A^{(j)}$ 表示下 $u_3(\psi)$ 对应的矩阵（$a=e^{-i\psi/2}$，$b=0$）：

$$
A^{(j)}\big(u_3(\psi)\big)=\operatorname{diag}\big(e^{-ij\psi},\ e^{-i(j-1)\psi},\ \dots,\ e^{ij\psi}\big).
$$

求迹得

> **【$SU(2)$ 的特征标】**
> 
> $$\begin{aligned} \chi^{(j)}(\psi)\equiv\chi^{(j)}\big(u_3(\psi)\big)&=\sum_{m=-j}^{j}e^{-im\psi}=e^{-ij\psi}\sum_{n=0}^{2j}(e^{i\psi})^n\\ &=e^{-ij\psi}\,\frac{e^{i(2j+1)\psi}-1}{e^{i\psi}-1}=\frac{\sin\frac{(2j+1)\psi}{2}}{\sin\frac{\psi}{2}},\qquad j\in\frac{\mathbb N}{2}. \end{aligned}$$
>

## 3.5　$SO(3)$ 群的不可约表示

已有 $SU(2)\sim SO(3)$ 同态关系以及 $SU(2)$ 的不可约表示 $\Rightarrow$ $SO(3)$ 的不可约表示。

由 $SU(2)\sim SO(3)$ 同态关系，

$$
u(\alpha\beta\gamma)=\begin{pmatrix}\cos\frac\beta2\,e^{-\frac i2(\alpha+\gamma)}&-\sin\frac\beta2\,e^{-\frac i2(\alpha-\gamma)}\\[3pt]
\sin\frac\beta2\,e^{\frac i2(\alpha-\gamma)}&\cos\frac\beta2\,e^{\frac i2(\alpha+\gamma)}\end{pmatrix}=\begin{pmatrix}a&b\\-b^*&a^*\end{pmatrix},
$$

则 $a=\cos\frac\beta2\,e^{-\frac i2(\alpha+\gamma)}$，$b=-\sin\frac\beta2\,e^{-\frac i2(\alpha-\gamma)}$。 将 $a(\alpha\beta\gamma)$、$b(\alpha\beta\gamma)$ 代入 $A^{(j)}$ 的矩阵表示，即得对应的矩阵表示 $D^{(j)}(\alpha\beta\gamma)$：

$$
\begin{aligned}
D^{(j)}_{mm'}(\alpha\beta\gamma)=\sum_k&(-)^k\frac{\sqrt{(j+m)!\,(j-m)!\,(j+m')!\,(j-m')!}}{(j+m-k)!\,(j-m'-k)!\,k!\,(k-m+m')!}\\
&\times e^{-im\alpha}\Big(\cos\frac\beta2\Big)^{2j+m-m'-2k}\Big(\sin\frac\beta2\Big)^{2k-m+m'}e^{-im'\gamma}.
\end{aligned}
$$

**$j$、$k$ 的取值均不变，但是否为群表示还要进一步确定。**

1.  $j=\tfrac12,\tfrac32,\dots$ 时（$SO(3)$ 为轨道角动量群）：$\pm u$ 对应同一个 $(\alpha\beta\gamma)$，但对应 $\pm D^{(j)}_{mm'}(\alpha\beta\gamma)$，故不构成群表示。

![图 3](/posts/group-theory-note-4/fig_3.png)

（**可推广为广义表示，允许双值。**）

2.  $j=0,1,2,\dots$ 时，则不会有双值问题：

![图 4](/posts/group-theory-note-4/fig_4.png)

可证 $D^{(j)}(\alpha\beta\gamma)$，$j=0,1,2,\dots$，即为 $SO(3)$ 群全部不等价不可约表示。

**幺正性.** $D^{(j)}$ 为幺正矩阵，故

$$
[D^{(j)}(g)]^\dagger=[D^{(j)}(g)]^{-1}=D^{(j)}(g^{-1}),\qquad [D^{(j)}(g)]^\dagger D^{(j)}(g)=D^{(j)}(g)[D^{(j)}(g)]^\dagger=1 .
$$

分量形式：$[D^{(j)}(g)^\dagger]_{mm'}=[D^{(j)}(g)]^*_{m'm}=[D^{(j)}(g)^{-1}]_{mm'}=[D^{(j)}(g^{-1})]_{mm'}$，

$$
\sum_l\big(D^{(j)}(g)\big)^*_{lm'}\big(D^{(j)}(g)\big)_{lm}=\delta_{mm'},\qquad
\sum_l\big(D^{(j)}(g)\big)^*_{m'l}\big(D^{(j)}(g)\big)_{ml}=\delta_{mm'} .
$$

还可进一步分解：$[D^{(j)}(\alpha\beta\gamma)]_{mm'}=e^{-im\alpha}\,d^{(j)}_{mm'}(\beta)\,e^{-im'\gamma}$，其中 $d^{(j)}_{mm'}(\beta)$ 是绕 $j$ 轴转 $\beta$ 角的矩阵元：

> **【Wigner $d$ 函数】**
> 
> $$\begin{aligned} d^{(j)}_{mm'}(\beta)=\sum_k&(-)^k\frac{\sqrt{(j+m)!\,(j-m)!\,(j+m')!\,(j-m')!}}{(j+m-k)!\,(j-m'-k)!\,k!\,(k-m+m')!}\\ &\times\Big(\cos\frac\beta2\Big)^{2j+m-m'-2k}\Big(\sin\frac\beta2\Big)^{2k-m+m'} . \end{aligned}$$
>
> $d^{(j)}_{mm'}(\beta)$ 是 $D^{(j)}_{mm'}(\alpha\beta\gamma)$ 中 nontrivial 的部分。
>

$d^{(j)}_{mm'}(\beta)$ 的对称性：

$$
d^{(j)}_{mm'}(\beta)=(-1)^{m-m'}d^{(j)}_{m'm}(\beta),\qquad d^{(j)}_{mm'}(-\beta)=d^{(j)}_{m'm}(\beta),
$$

$$
d^{(j)}_{mm'}(\beta)=d^{(j)}_{-m',-m}(\beta),\qquad d^{(j)}_{mm'}(\pi-\beta)=(-1)^{j-m'}d^{(j)}_{-m',m}(\beta).
$$

以上四式已按上面的 $d$ 公式数值核对。

## 4　SU(2) 与 SO(3) 群的 Lie 代数

本节讨论 $SU(2)$ 与 $SO(3)$ 的李代数。

## 4.1　定义

Lie 代数的定义如下。

> **【Lie 代数】**
>
> 设 $g$ 为数域 $K$ 上的线性空间，$\forall\,x,y\in g$，乘法定义为 $[x,y]=xy-yx$。若该乘法（**对易子**（commutator），或称**李积**（Lie product））满足
>
> 1.  封闭性：$x,y\in g\Rightarrow[x,y]\in g$；
>
> 2.  双线性：$[x,ay+bz]=a[x,y]+b[x,z]$，$[ax+by,z]=a[x,z]+b[y,z]$；
>
> 3.  反对易性：$[x,y]=-[y,x]$；
>
> 4.  Jacobi 恒等式：$[[x,y],z]+(\text{轮换})=0$，
>
> 则称 $g$ 为 **Lie 代数**（Lie algebra）。

## 4.2　生成元与结构常数

李代数 $g$ 存在一组基 $\{X_1,\dots,X_n\}$，$g$ 的任意元素可写成此基的线性组合：

$$
g=\Big\{\sum_i\alpha_iX_i\ \Big|\ \alpha_i\in K,\ i=1,2,\dots,n\Big\}.
$$

$n$ 称为 $g$ 的维数，$X_i$ 称为 $g$ 的**生成元**（generator）。 只要已知 $X_i$ 之间的对易关系，则任意两元素的对易子也已知：

> **【结构常数】**
> 
> $$[X_i,X_j]=\sum_{k=1}^nC_{ij}^{\,k}X_k ,$$
>
> $n^3$ 个常数 $C_{ij}^{\,k}$ 称为**结构常数**（structure constants）。
>

它们并非 $n^3$ 个独立值，由 Lie 代数的性质：

$$
\begin{aligned}
\text{反对易}&\ \Rightarrow\ C_{ij}^{\,k}=-C_{ji}^{\,k},\\
\text{Jacobi}&\ \Rightarrow\ \sum_{k=1}^n\big(C_{ij}^{\,k}C_{kq}^{\,p}+C_{jq}^{\,k}C_{ki}^{\,p}+C_{qi}^{\,k}C_{kj}^{\,p}\big)=0 .
\end{aligned}
$$

李代数以**李氏三定理**（Lie’s three theorems）为基础 $\Rightarrow$ 李群的无穷小群元素满足上述 Lie 代数； **可用单位元邻域的 Lie 代数性质刻画整个李群**（用无穷小生成有限大）。 **李代数生成元个数 $=$ 李群参数个数。**

## 4.3　$SU(2)$ 的 Lie 代数

$$
SU(2)=\{u\in GL(2,\mathbb C)\mid u^\dagger u=uu^\dagger=E,\ \det u=1\}.
$$

考虑 $E$ 邻域的 $u=E-iM$，$|M|\to0$。幺正条件

$$
(E-iM)^\dagger(E-iM)=E+i(M^\dagger-M)+O(M^2)=E\ \Rightarrow\ M^\dagger=M ,
$$

故 $M$ 为厄米矩阵。独立的 $M$ 有 $\{E,\vec\sigma\}$ $\Rightarrow$ $M=\delta_0E+\vec\delta\cdot\vec\sigma$。还要求

$$
\det u=\det(E-iM)=\det\begin{pmatrix}1-i\delta_0-i\delta_z&-i\delta_x-\delta_y\\-i\delta_x+\delta_y&1-i\delta_0+i\delta_z\end{pmatrix}
=1-2i\delta_0+O(\delta^2)=1\ \Rightarrow\ \delta_0=0 ,
$$

故 $M=\vec\delta\cdot\vec\sigma$，$|\vec\delta|\to0$。所以与 $SU(2)$ 单位元无限接近的群元素可表示为 $E-i\vec\delta\cdot\vec\sigma$。 $\sigma_i$ 的李积

$$
[\sigma_x,\sigma_y]=2i\sigma_z,\qquad[\sigma_y,\sigma_z]=2i\sigma_x,\qquad[\sigma_z,\sigma_x]=2i\sigma_y
$$

满足双线性、反对易性与 Jacobi 恒等式。

> **【$su(2)$】**
>
> $\{\sigma_i\}$ 构成封闭的李代数结构，称为 $SU(2)$ 群的李代数 $su(2)$。 它仅在单位元邻域定义，但由李氏三定理，整个 $SU(2)$ 的 Lie 代数由生成元的对易关系完全确定。

$su(2)$ 上的任意元素由它的 3 个生成元 $\sigma_i$ 线性组合而成（定义的乘法是对易子）：

$$
X=\vec r\cdot\vec\sigma=\begin{pmatrix}z&x-iy\\x+iy&-z\end{pmatrix}\in su(2).
$$

**$su(2)$ 的生成元与 $SU(2)$ 群元素之间的联系**：$e^{-i[su(2)]}=SU(2)$。由 $\lim_{n\to\infty}(1+T/n)^n=e^T$，

$$
\begin{aligned}
\lim_{n\to\infty}\Big(E-i\frac Xn\Big)^n&=e^{-iX}=e^{-i\vec r\cdot\vec\sigma}=\sum_{n=0}^\infty\frac{(-i\vec r\cdot\vec\sigma)^n}{n!}\\
&=\begin{pmatrix}\cos r-i\frac zr\sin r&-i\frac xr\sin r-\frac yr\sin r\\[3pt]-i\frac xr\sin r+\frac yr\sin r&\cos r+i\frac zr\sin r\end{pmatrix}\in SU(2).
\end{aligned}
$$

$SU(2)$ 元素由 $su(2)$ 元素通过**指数映射**得到。

## 4.4　$SO(3)$ 的 Lie 代数

无穷小元素 $E+M$（此时 $M$ 为实矩阵），正交条件 $\Rightarrow M^T=-M$。独立的 $3\times3$ 反对称实矩阵

$$
I_x=\begin{pmatrix}0&0&0\\0&0&-1\\0&1&0\end{pmatrix},\qquad I_y=\begin{pmatrix}0&0&1\\0&0&0\\-1&0&0\end{pmatrix},\qquad I_z=\begin{pmatrix}0&-1&0\\1&0&0\\0&0&0\end{pmatrix}.
$$

则 $M=\delta\vec\psi\cdot\vec I=\delta\psi\,\vec n\cdot\vec I$，$\vec n$ 为 $\delta\vec\psi$ 方向的单位矢 $(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta)$。 也可将 $M$ 写为厄米的形式：令 $J_i=iI_i$（角动量），

$$
E+M=E-i\,\delta\psi\,\vec n\cdot\vec J .
$$

可证 $J_i$ 的李积 $[J_i,J_j]=i\varepsilon_{ijk}J_k$ 满足 Lie 代数的定义。

> **【$o(3)$ 与指数映射】**
>
> $J_i$ 张成 $SO(3)$ 的李代数，记为 $o(3)$。$SO(3)$ 元素与 $J_i$ 的关系也是指数映射（$Y=\psi\,\vec n\cdot\vec J$）：
> 
> $$\begin{aligned} C_{\vec n}(\psi)&=\lim_{m\to\infty}\Big(E-i\frac Ym\Big)^m=e^{-i\psi\vec n\cdot\vec J} =1+\sum_{k=0}^\infty\frac{\psi^{2k+1}}{(2k+1)!}(-i\vec n\cdot\vec J)^{2k+1}+\sum_{k=1}^\infty\frac{\psi^{2k}}{(2k)!}(-i\vec n\cdot\vec J)^{2k}\\ &=\begin{pmatrix} n_x^2(1-\cos\psi)+\cos\psi & n_xn_y(1-\cos\psi)-n_z\sin\psi & n_xn_z(1-\cos\psi)+n_y\sin\psi\\ n_xn_y(1-\cos\psi)+n_z\sin\psi & n_y^2(1-\cos\psi)+\cos\psi & n_yn_z(1-\cos\psi)-n_x\sin\psi\\ n_xn_z(1-\cos\psi)-n_y\sin\psi & n_yn_z(1-\cos\psi)+n_x\sin\psi & n_z^2(1-\cos\psi)+\cos\psi \end{pmatrix}. \end{aligned}$$
>

这与 $C_{\vec n}(\psi)=C_{C_k(\varphi)C_j(\theta)k}(\psi)=C_k(\varphi)\,C_j(\theta)\,C_k(\psi)\,C_j(\theta)^{-1}C_k(\varphi)^{-1}$ 一致。

## 4.5　$su(2)$ 与 $o(3)$ 的同构关系

李代数之间也有同构（一一对应）关系。重新标度 $\vec J\,{}'=\frac12\vec\sigma$（$su(2)$ 生成元），则 $J'$ 与 $J$ 有相同的对易关系，$su(2)\cong o(3)$。

$$
\begin{array}{c|c|c|c|c}
\hline
\text{李代数} & \text{生成元} & & \text{群元素} & \text{李群}\\\hline
su(2) & \vec\sigma & \Longrightarrow & e^{-i\vec r\cdot\vec\sigma}=e^{-i\vec r\,{}'\cdot\vec J\,{}'},\ \ |\vec r\,{}'|\in[0,4\pi) & SU(2)\\\hline
o(3) & \vec J & \Longrightarrow & e^{-i\vec r\cdot\vec J},\ \ |\vec r|\in[0,2\pi) & SO(3)\\\hline
\end{array}
$$

**但 $SU(2)$ 与 $SO(3)$ 并不同构，因为参数范围不同。**

## 4.6　$o(3)$ 的不可约表示

由于 $su(2)$ 与 $o(3)$ 同构，可只求 $o(3)$ 的。满足 $o(3)$ 乘法关系的同态矩阵群（群表示）不唯一。 求出 $o(3)$ 所有不等价群表示 $\Rightarrow$ 用指数映射得到群的表示；只需知道生成元的矩阵表示。

**求表示的方法.** (1) 选一组作用空间的基；(2) 将生成元作用上去，再用基展开。常用方法：

1.  角动量量子力学：$[J^2,J_z]=0$，以 $|\phi m\rangle$ 为作用的基；

2.  玻色子方法：$a_1,a_2$ 两个 boson mode $\Rightarrow$ $J$、$J_z$；

3.  微分方法。

#### (1) 角动量量子力学.

取表示空间的基为 $|\phi m\rangle$：$J^2|\phi m\rangle=\phi|\phi m\rangle$，$J_0|\phi m\rangle=m|\phi m\rangle$。 **球谐形式的生成元**：

$$
J_0=J_z,\qquad J_{\pm1}=\mp\frac{1}{\sqrt2}(J_x\pm iJ_y),
$$

有

$$
[J_0,J_{\pm1}]=\pm J_{\pm1},\qquad [J_{+1},J_{-1}]=-J_0,\qquad J_0^\dagger=J_0,\qquad J_{\pm1}^\dagger=-J_{\mp1}.
$$

由 $J_0(J_{\pm1}|\phi m\rangle)=(m\pm1)(J_{\pm1}|\phi m\rangle)$，得 $|\phi(m\pm1)\rangle\propto J_{\pm1}|\phi m\rangle$。

**来求此空间的矩阵元。**

$$
\langle\phi m|J_{+1}|\phi(m-1)\rangle=\langle\phi(m-1)|J_{+1}^\dagger|\phi m\rangle^*=-\langle\phi(m-1)|J_{-1}|\phi m\rangle^* .
$$

利用 $[J_{+1},J_{-1}]=-J_0$，并注意 $J_{\pm1}$ 只连接相邻的 $m$（仅有这些矩阵元非 0）：

$$
\begin{aligned}
\langle\phi m|J_{+1}J_{-1}|\phi m\rangle&=\langle\phi m|J_{-1}J_{+1}|\phi m\rangle-m,\\
\langle\phi m|J_{+1}|\phi(m-1)\rangle\langle\phi(m-1)|J_{-1}|\phi m\rangle&=\langle\phi m|J_{-1}|\phi(m+1)\rangle\langle\phi(m+1)|J_{+1}|\phi m\rangle-m .
\end{aligned}
$$

从而

$$
-|\langle\phi m|J_{+1}|\phi(m-1)\rangle|^2=-|\langle\phi m|J_{-1}|\phi(m+1)\rangle|^2-m ,
$$

得**递推关系**（recursion relation）：

$$
\begin{aligned}
{}|\langle\phi(m-1)|J_{-1}|\phi m\rangle|^2&=|\langle\phi m|J_{-1}|\phi(m+1)\rangle|^2+m,\\
{}|\langle\phi(m+1)|J_{+1}|\phi m\rangle|^2&=|\langle\phi m|J_{+1}|\phi(m-1)\rangle|^2-m .
\end{aligned}
$$

由于是有限维不可约表示，$m$ 必有最大值 $\hat m$、最小值 $\check m$，且 $\langle\phi\hat m|J_{-1}|\phi(\hat m+1)\rangle=0$。利用递推关系，

$$
{}|\langle\phi(\hat m-1)|J_{-1}|\phi\hat m\rangle|^2=|\langle\phi\hat m|J_{-1}|\phi(\hat m+1)\rangle|^2+\hat m=\hat m,\ \dots
$$

得

$$
{}|\langle\phi(\hat m-(i+1))|J_{-1}|\phi(\hat m-i)\rangle|^2=(i+1)\Big(\hat m-\frac i2\Big),\qquad i=0,1,2,\dots
$$

设 $m$ 的最小值为 $\check m=\hat m-i_0$，则 $|\langle\phi(\hat m-(i_0+1))|J_{-1}|\phi(\hat m-i_0)\rangle|^2=(i_0+1)(\hat m-\frac{i_0}2)=0$， 求出 $i_0=2\hat m$，$\check m=-\hat m\equiv-j$。于是

$$
{}|\langle\phi(m-1)|J_{-1}|\phi m\rangle|^2=\frac12(j+m)(j-m+1),\qquad |\langle\phi(m+1)|J_{+1}|\phi m\rangle|^2=\frac12(j-m)(j+m+1),
$$

相因子未确定。

> **【Condon–Shortley 约定下的矩阵元】**
>
> 通常取 **Condon–Shortley 惯例**（Condon–Shortley phase convention），从而
> 
> $$\begin{aligned} \langle\phi(m-1)|J_{-1}|\phi m\rangle&=\sqrt{\tfrac12(j+m)(j-m+1)},\\ \langle\phi(m+1)|J_{+1}|\phi m\rangle&=-\sqrt{\tfrac12(j-m)(j+m+1)}, \end{aligned}$$
>
> 且 $\langle\phi m|J^2|\phi m\rangle=j(j+1)$。由此便得到了 $o(3)$ 在 $|jm\rangle$ 上的不可约表示。
>

![图 5](/posts/group-theory-note-4/fig_5.png)

升算子 $J_{+1}$ 与降算子 $J_{-1}$ 在基 $|jm\rangle$ 上的作用。每一行代表一个不可约表示 $j$，  
最右端的点为该表示的最高权态 $|jj\rangle$，最左端的点为最低权态 $|j,-j\rangle$。

#### (2) 玻色子方法.

**Schwinger 方法**（Schwinger boson method）：$\vec J=\frac12A^\dagger\vec\sigma A$，$A=\begin{pmatrix}a_1\\a_2\end{pmatrix}$。则

$$
\begin{aligned}
J_{+1}&=-\tfrac{1}{\sqrt2}J_+=-\tfrac{1}{\sqrt2}a_1^\dagger a_2, & J_0&=\tfrac12(N_1-N_2),\\
J_{-1}&=+\tfrac{1}{\sqrt2}J_-=+\tfrac{1}{\sqrt2}a_2^\dagger a_1, & J^2&=\tfrac14(N_1+N_2)(N_1+N_2+2).
\end{aligned}
$$

作用在 $|n_1n_2\rangle=\dfrac{(a_1^\dagger)^{n_1}(a_2^\dagger)^{n_2}}{\sqrt{n_1!\,n_2!}}|00\rangle$ 上，$m=\frac12(n_1-n_2)$，$j=\frac12(n_1+n_2)$。 **此时结果与 Condon–Shortley 惯例的结果相同。**

#### (3) 微分方法.

$$
a\longleftrightarrow\frac{\partial}{\partial x},\qquad a^\dagger\longleftrightarrow x,\qquad [a,a^\dagger]=1\longleftrightarrow[\partial_x,x]=1 .
$$

从而由 $J$ 的玻色子实现可得微分实现：

$$
J_{+1}=-\frac{1}{\sqrt2}x_1\frac{\partial}{\partial x_2},\qquad J_{-1}=+\frac{1}{\sqrt2}x_2\frac{\partial}{\partial x_1},\qquad
J_0=\frac12\Big(x_1\frac{\partial}{\partial x_1}-x_2\frac{\partial}{\partial x_2}\Big),
$$

$$
{}|jm\rangle=\frac{x_1^{\,j+m}x_2^{\,j-m}}{\sqrt{(j+m)!\,(j-m)!}} ,
$$

恰是 §3 的函数基 $f^j_m(x_1,x_2)$。

## 4.7　$o(3)$ 不可约表示与 $SO(3)$ 不可约表示的关系

作用空间是一样的，可以用 $|jm\rangle=f^j_m(x_1,x_2)$ 为基得到矩阵表示。

$$
\begin{aligned}
D^{j}_{m'm}(\alpha\beta\gamma)&=\langle jm'|R(\alpha\beta\gamma)|jm\rangle
=\langle jm'|e^{-i\alpha J_z}e^{-i\beta J_y}e^{-i\gamma J_z}|jm\rangle\\
&=e^{-im'\alpha}\langle jm'|e^{-i\beta J_y}|jm\rangle e^{-im\gamma}
=e^{-im'\alpha}\,d^{\,j}_{m'm}(\beta)\,e^{-im\gamma}.
\end{aligned}
$$

此即 $SO(3)$ 的不可约表示，$j=0,1,2,\dots$。 **由 $o(3)\cong su(2)$，同样可得 $SU(2)$ 的不可约表示，$j\in\mathbb N/2$。**

## 5　SO(3) 群表示的直积（角动量耦合）

$D^{(j)}$ 为幺正表示，$D^{(j_1)}\otimes D^{(j_2)}$ 也为幺正表示，且一般可约：

$$
D^{(j_1)}\otimes D^{(j_2)}=\sum_j\oplus\,a_jD^{(j)} .
$$

可用特征标理论计算 $D^{(j)}$ 出现的次数 $a_j$。由

$$
\chi^{(j)}(\psi)\equiv\operatorname{Tr}D^{(j)}(\psi00)=\sum_{m=-j}^{j}e^{-im\psi}=\frac{\sin\frac{(2j+1)\psi}{2}}{\sin\frac\psi2},
$$

$D^{(j_1)}\otimes D^{(j_2)}$ 的特征标为

$$
\begin{aligned}
\chi^{(j_1\times j_2)}(\psi)&=\chi^{(j_1)}(\psi)\,\chi^{(j_2)}(\psi)=\sum_{m_1=-j_1}^{j_1}e^{-im_1\psi}\sum_{m_2=-j_2}^{j_2}e^{-im_2\psi}\\
&=\sum_{j=|j_1-j_2|}^{j_1+j_2}\ \sum_{m=-j}^{j}e^{-im\psi}=\sum_{j=|j_1-j_2|}^{j_1+j_2}\chi^{(j)}(\psi),
\end{aligned}
$$

故 $j$ 将取 $2\min(j_1,j_2)+1$ 个值。

> **【Clebsch–Gordan 定理】**
> 
> $$D^{(j_1)}\otimes D^{(j_2)}=\sum_{j=|j_1-j_2|}^{j_1+j_2}\oplus\,D^{(j)} .$$
>

**例 1**　 $D^{(2)}\otimes D^{(3)}=D^{(1)}\oplus D^{(2)}\oplus\cdots\oplus D^{(5)}$，维数 $5\times7=3+5+\cdots+11$。

## 5.1　CG 系数

$D^{(j_1)}\otimes D^{(j_2)}$ 为幺正表示，必存在一个幺正矩阵 $S$ 使 $D^{(j_1)}\otimes D^{(j_2)}$ 对角化：

$$
S\big(D^{(j_1)}\otimes D^{(j_2)}\big)S^\dagger=\begin{pmatrix}D^{(j_1+j_2)}&&\\&\ddots&\\&&D^{(|j_1-j_2|)}\end{pmatrix}\equiv M .
$$

$D^{(j_1)}\otimes D^{(j_2)}$ 的行列用 $(m_1m_2)$ 标记，$D^{(j)}$ 用 $(j,m)$ 标记；$S$ 可用 $m_1m_2$ 标记列、$jm$ 标记行：

$$
S^{j_1j_2}_{jm,m_1m_2}\equiv S_{jm,m_1m_2},\qquad M_{j'm',jm}=\delta_{j'j}D^{(j)}_{m'm} .
$$

则有分量形式

$$
\sum_{m_1'm_2'm_1m_2}S_{j'm',m_1'm_2'}\big(D^{(j_1)}\otimes D^{(j_2)}\big)_{m_1'm_2',m_1m_2}S^*_{jm,m_1m_2}=\delta_{j'j}D^{(j)}_{m'm} ,
$$

<strong>$\Rightarrow$ $S_{jm,m_1m_2}$ 为 $SO(3)$ 的 </strong>CG 系数<strong>（Clebsch–Gordan coefficients）。</strong>

从表示空间来看，$|j_1m_1\rangle\otimes|j_2m_2\rangle$ 为直积表示的基，$|jm\rangle$（$j=|j_1-j_2|,\dots,j_1+j_2$）也是：

$$
{}|jm\rangle=\sum_{m_1m_2}S_{jm,m_1m_2}\,|j_1m_1\rangle\otimes|j_2m_2\rangle .
$$

用 Condon–Shortley 相因子，可得

> **【CG 系数（Racah 公式）】**
> 
> $$\begin{aligned} S_{jm,m_1m_2}=\delta_{m,m_1+m_2}&\sqrt{\frac{(2j+1)(j+j_1-j_2)!\,(j-j_1+j_2)!\,(-j+j_1+j_2)!\,(j+m)!\,(j-m)!}{(j+j_1+j_2+1)!\,(j_1+m_1)!\,(j_1-m_1)!\,(j_2+m_2)!\,(j_2-m_2)!}}\\ &\times\sum_k\frac{(-1)^{j_1-m_1+k}\,(j+j_1-m_2-k)!\,(j_2+m_2+k)!}{k!\,(j-m-k)!\,(j+j_1-j_2-k)!\,(k-j_1+j_2+m)!} . \end{aligned}$$
>

（上式已对 $j_1,j_2\le2$ 的全部情形与 sympy 的 CG 系数逐项核对。）

CG 系数还有不同的名称与符号：Wigner 系数，$C^{j_1j_2j}_{m_1m_2m}$；与之密切相关的是 **3j 符号**（3j symbol） $\left(\begin{smallmatrix}j_1&j_2&j\\m_1&m_2&m\end{smallmatrix}\right)$。

**可推广到 $\ge3$ 个角动量的耦合**：**Racah 系数**（Racah coefficients），或 6j 系数。

## 6　不可约张量算符

引入**不可约张量算符**（irreducible tensor operator）的原因：

1.  算符分类：**坐标发生变化时，不可约张量算符有确定的变换规则**；

2.  简化不可约张量算符在角动量本征态之间的矩阵计算。

## 6.1　算符变换

在旧坐标下，函数 $\varphi(\vec r)$ 经算符 $T(\vec r)$ 的作用后变成了另一个函数 $\psi(\vec r)$：

$$
\psi(\vec r)=T(\vec r)\,\varphi(\vec r).
$$

对旧坐标作转动操作 $g\in SO(3)$，在新坐标下函数和算符分别变为

$$
\varphi(\vec r)\to\varphi'(\vec r\,{}')=P_g\varphi(\vec r\,{}'),\qquad \psi(\vec r)\to\psi'(\vec r\,{}')=P_g\psi(\vec r\,{}'),\qquad T(\vec r)\to T'(\vec r\,{}'),
$$

$P_g$ 为与 $g$ 相联系的函数变换算符，它是幺正的：$P_g^\dagger=P_g^{-1}$。

**虽然坐标发生变化（坐标轴转动），但空间同一点的函数值不变，新坐标下函数形式发生变化**；等式 $\psi'(\vec r\,{}')=T'(\vec r\,{}')\varphi'(\vec r\,{}')$ 的形式不变。从而应有

$$
P_g\psi(\vec r\,{}')=T'(\vec r\,{}')\,P_g\varphi(\vec r\,{}'),\qquad\text{或}\qquad \psi(\vec r)=P_g^{-1}T'(\vec r)\,P_g\,\varphi(\vec r).
$$

> **【算符的变换】**
> 
> $$T'(\vec r)=P_g\,T(\vec r)\,P_g^{-1}=P_g\,T(\vec r)\,P_g^\dagger .$$
>

## 参考文献

1. 韩其智，孙洪洲．《群论》．北京：北京大学出版社，1987．
2. 阮东．群论讲义．清华大学物理系．
