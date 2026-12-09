---
title: "😴统计力学笔记｜期末速成版"
date: 2022-01-08T00:09:48+08:00
draft: false
math: true
tags: ["Statistical Mechanics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

今天早上就要去领教Nijun老师的统计力学期末考试，由于时间有限，仅有的两天时间只把PPT的内容推了一遍，过程中也疯狂摸鱼。在此上传此笔记，一来记录大三上期末的cramming，另一方面为需要两天速成统计力学的读者一些思路（？）

<!--more-->

本次笔记主要包括：

+ 非平衡部分（没错它在开头）：Boltzmann方程和H定理

+ 平衡部分：三种系综、近独立子系、三种分布、各种模型、热力学量的涨落

+ 相变：热力学部分、Landau相变模型（一级&二级的平均场模型）、Ising模型

希望今天的统力能过,,Ծ^Ծ,,

**手写原稿 PDF：**[statmech_crash_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/statmech_crash/statmech_crash_handwritten.pdf)

**LaTeX 排版 PDF：**[statmech_crash_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/statmech_crash/statmech_crash_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/454632478>

---

## 1　非平衡部分

## 1.1　Boltzmann $H$ 定理

讨论系统趋于平衡态时，分布函数的性质。

$$
H(t)\equiv\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\ f(\vec{r},\vec{v},t)\ln f(\vec{r},\vec{v},t)
$$

$H$ 函数为分布函数 $f$ 的泛函；被积函数类比 $\hat\rho\ln\hat\rho$。

> **【Boltzmann $H$ 定理】**
>
> 若 $f(\vec{r},\vec{v},t)$ 满足 Boltzmann 输运方程，则
> 
> $$\frac{\mathrm{d}H(t)}{\mathrm{d}t}\le 0,$$
>
> 等号当且仅当达到**细致平衡**（detailed balance）条件 $f'f_1'=ff_1$。
>

## 1.2　Boltzmann 输运方程（分布函数的演化）

$$
f(\vec{r},\vec{v},t)\,\mathrm{d}^3r\,\mathrm{d}^3v=t\ \text{时刻}\ (\vec{r},\vec{v})\ \text{相体元中分子个数}.
$$

（$\mu$ 空间：由粒子广义坐标 $q_i$、广义动量 $p_i$ 张成的空间。） $\lambda_T\ll\delta r$（分子平均间距）时，可有经典的相点描述。

**稀薄气体近似**：分子除碰撞的短时间内，其余时间自由。  
**分子混沌假设**（molecular chaos）：$F=ff_1$。

$$
\frac{\partial f}{\partial t}=\underbrace{\Big(\frac{\partial f}{\partial t}\Big)_d}_{\text{drift}}+\underbrace{\Big(\frac{\partial f}{\partial t}\Big)_c}_{\text{collision}}
$$

drift：自由运动的演化部分；collision：碰撞部分。

**①**

$$
\Big(\frac{\partial f}{\partial t}\Big)_d=-\vec{v}\cdot\nabla_r f-\vec{a}\cdot\nabla_v f
$$

第一项：运动导致从 $\mathrm{d}\vec{r}$ 中逸出；第二项：外场加速使从 $\mathrm{d}\vec{v}$ 中逸出。

**②** （弹性刚球碰撞，分子混沌假设。）

- **原碰撞**（direct collision）：与其他分子碰撞后离开相体元；

- **逆碰撞**（inverse collision）：与其他分子碰撞后进入相体元。

**原碰撞**：$\mathrm{d}t$ 时间内 $\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}$ 中的分子与 $\mathrm{d}\vec{r}_1\,\mathrm{d}\vec{v}_1$ 中的分子碰撞。相体元中分子数减少

$$
\underbrace{f(\vec{r},\vec{v},t)\,\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}}_{\text{分子个数}}\cdot f(\vec{r},\vec{v}_1,t)\,\mathrm{d}\vec{v}_1\,\underbrace{\sigma^2\mathrm{d}\Omega}_{\text{柱底面积}}\ \underbrace{g\,\mathrm{d}t\cos\theta}_{\text{柱高}} =ff_1\Lambda\,\mathrm{d}t\,\mathrm{d}\Omega\,\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,\mathrm{d}\vec{v}_1,
$$

$$
\Lambda=|\vec{v}-\vec{v}_1|\,\sigma^2\cos\theta .
$$

$f_1$ 中代入 $\vec{r}$：均为与附近分子碰撞。$\sigma^2\mathrm{d}\Omega\,g\,\mathrm{d}t\cos\theta$ 即会发生碰撞的 $\mathrm{d}\vec{r}_1$。

![图 1](/posts/statistical-mechanics-crash-notes/fig_1.png)

$\mathrm{d}t$ 时间内 $\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}$ 中减少的分子数：

$$
\mathrm{d}t\,\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\int\mathrm{d}\Omega\int\mathrm{d}\vec{v}_1\,ff_1\Lambda .
$$

**逆碰撞**：$\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}'$ 与 $\mathrm{d}\vec{v}_1'$ 碰撞后进入 $\mathrm{d}\vec{v}$：

$$
f(\vec{r},\vec{v}',t)\,\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}'\cdot f(\vec{r},\vec{v}_1',t)\,\mathrm{d}\vec{v}_1'\ \sigma^2\mathrm{d}\Omega\cdot g'\,\mathrm{d}t\cos\theta .
$$

由原、逆碰撞 $\mathrm{d}\vec{v}\,\mathrm{d}\vec{v}_1=\mathrm{d}\vec{v}'\mathrm{d}\vec{v}_1'$ 等，增加的分子数为

$$
\mathrm{d}t\,\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\int\mathrm{d}\Omega\int\mathrm{d}\vec{v}_1\,f'f_1'\Lambda,
$$

$$
f'\equiv f(\vec{r},\vec{v}',t)=f\big(\vec{r},\vec{v}'(\vec{v},\vec{v}_1,\vec{n}),t\big),\qquad f_1'\equiv f\big(\vec{r},\vec{v}_1'(\vec{v},\vec{v}_1,\vec{n}),t\big).
$$

原、逆碰撞合起来：

$$
\Big(\frac{\partial f}{\partial t}\Big)_c\mathrm{d}t\,\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}=\mathrm{d}t\,\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\iint\mathrm{d}\Omega\,\mathrm{d}\vec{v}_1\,(f'f_1'-ff_1)\Lambda .
$$

$f'f_1'$ 中代入 $\vec{v}',\vec{v}_1'$，$ff_1$ 中代入 $\vec{v},\vec{v}_1$；$\mathrm{d}\Omega$ 对应 $\vec{n}$，$\mathrm{d}\vec{v}_1$ 对应 $\vec{v}_1$。

> **【Boltzmann 输运方程】**
>
> 非线性积分微分方程。
> 
> $$\frac{\partial f}{\partial t}=\Big(\frac{\partial f}{\partial t}\Big)_{\text{drift}}+\Big(\frac{\partial f}{\partial t}\Big)_{\text{collision}} =-(\vec{v}\cdot\nabla_r f+\vec{a}\cdot\nabla_v f)+\iint\mathrm{d}\Omega\,\mathrm{d}\vec{v}_1\,(f'f_1'-ff_1)\Lambda,\qquad \theta\in[0,\tfrac\pi2],$$
> 
> $$\frac{\partial f}{\partial t}+(\vec{v}\cdot\nabla_r+\vec{a}\cdot\nabla_v)f\equiv\frac{\mathrm{d}f}{\mathrm{d}t}=\iint\mathrm{d}\Omega\,\mathrm{d}\vec{v}_1\,(f'f_1'-ff_1)\Lambda .$$
>

**多组分系统.**

$$
\frac{\mathrm{d}f^{(i)}}{\mathrm{d}t}=\sum_j\iint\mathrm{d}\Omega\,\mathrm{d}\vec{v}_1\,\big(f^{(i)\prime}f_1^{(j)\prime}-f^{(i)}f_1^{(j)}\big)\Lambda_{ij},\qquad \frac{\mathrm{d}f^{(i)}}{\mathrm{d}t}=\frac{\partial f^{(i)}}{\partial t}+\big(\vec{v}^{(i)}\cdot\nabla_{r^{(i)}}f^{(i)}+\vec{a}^{(i)}\cdot\nabla_{v^{(i)}}f^{(i)}\big),
$$

$$
\Lambda_{ij}=\sigma_{ij}^2\,|\vec{v}-\vec{v}_1|\cos\theta,\qquad \sigma_{ij}=\tfrac12(\sigma_i+\sigma_j)\quad\text{（分子半径之和）}.
$$

**刚球模型推广至一般碰撞.**

$$
\Lambda=|\vec{v}-\vec{v}_1|\,\frac{\mathrm{d}\Sigma}{\mathrm{d}\Omega}\qquad\text{（{微分散射截面}（differential cross section））}.
$$

<strong>分子混沌假设：2 粒子速度独立分布，无相互关联。</strong>若有关联：

$$
\frac{\mathrm{d}f}{\mathrm{d}t}=\iint\mathrm{d}\Omega\,\mathrm{d}\vec{v}_1\,\big[F(\vec{r},\vec{v}',\vec{v}_1',t)-F(\vec{r},\vec{v},\vec{v}_1,t)\big]\,|\vec{v}-\vec{v}_1|\,\frac{\mathrm{d}\Sigma}{\mathrm{d}\Omega},
$$

$F$ 为 2 粒子关联函数。此时求 $(N-1)$ 粒子关联函数需 $N$ 粒子关联函数——**BBGKY 级列**（BBGKY hierarchy）。

### $H$ 定理的证明

$$
H(t)\equiv\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,f\ln f,
$$

$$
\begin{aligned} \frac{\mathrm{d}H(t)}{\mathrm{d}t}&=\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,(1+\ln f)\frac{\partial f}{\partial t} =\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,(1+\ln f)\Big[\Big(\frac{\partial f}{\partial t}\Big)_d+\Big(\frac{\partial f}{\partial t}\Big)_c\Big]. \end{aligned}
$$

漂移项贡献为 0：

$$
\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,(1+\ln f)\big[-\vec{v}\cdot\nabla_r f-\vec{a}\cdot\nabla_v f\big].
$$

$$
\begin{aligned} \text{第一项}&=-\int\mathrm{d}\vec{v}\,\vec{v}\cdot\int\mathrm{d}\vec{r}\,\nabla_r(f\ln f) =-\int\mathrm{d}\vec{v}\int\mathrm{d}\vec{r}\,\nabla_r\cdot(\vec{v} f\ln f)\qquad\Big(\int\mathrm{d}^3r\,\nabla\cdot\vec{R}=\oint\vec{R}\cdot\mathrm{d}\vec{S}\Big)\\ &=-\int\mathrm{d}\vec{v}\,\vec{v}\cdot\underbrace{\oint\mathrm{d}\vec{S}\,f\ln f}_{\text{边界}}=0 . \end{aligned}
$$

若 $\vec{a}$ 与 $\vec{v}$ 无关，即加速度场与 $\vec{v}$ 无关，类似地

$$
\text{第二项}=-\int\mathrm{d}\vec{r}\int\mathrm{d}\vec{v}\,\nabla_v\cdot(\vec{a} f\ln f)=-\int\mathrm{d}\vec{r}\,\vec{a}\cdot\underbrace{\oint\mathrm{d}\vec{S}_v\,f\ln f}_{v\ \text{边界}}=0 .
$$

仅剩 collision 贡献：

$$
\begin{aligned} &\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,(1+\ln f)\Big(\frac{\partial f}{\partial t}\Big)_c =\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\int\mathrm{d}\Omega\,\mathrm{d}\vec{v}_1\,(1+\ln f)(f'f_1'-ff_1)\Lambda\\ \overset{\vec{v}\leftrightarrow\vec{v}_1}{=\!=}\ &\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}_1\int\mathrm{d}\Omega\,\mathrm{d}\vec{v}\,(1+\ln f_1)(f'f_1'-ff_1)\Lambda =\frac12\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\int\mathrm{d}\Omega\,\mathrm{d}\vec{v}_1\,(2+\ln ff_1)(f'f_1'-ff_1)\Lambda . \end{aligned}
$$

利用原、逆碰撞对称性：

$$
\begin{aligned} &=\frac12\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}'\mathrm{d}\vec{v}_1'\,\mathrm{d}\Omega\,\big[2+\ln f'f_1'\big](ff_1-f'f_1')\Lambda' &&(\Lambda'=\Lambda)\\ &=\frac12\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,\mathrm{d}\vec{v}_1\,\mathrm{d}\Omega\,(2+\ln f'f_1')(ff_1-f'f_1')\Lambda &&(\mathrm{d}\vec{v}'\mathrm{d}\vec{v}_1'=\mathrm{d}\vec{v}\,\mathrm{d}\vec{v}_1). \end{aligned}
$$

从而（取两式平均）

$$
\begin{aligned} \frac{\mathrm{d}H}{\mathrm{d}t}&=\frac14\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,\mathrm{d}\vec{v}_1\,\mathrm{d}\Omega\,(\ln ff_1-\ln f'f_1')(f'f_1'-ff_1)\Lambda\\ &=\frac14\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,\mathrm{d}\vec{v}_1\,\mathrm{d}\Omega\,ff_1\Big(1-\frac{f'f_1'}{ff_1}\Big)\ln\frac{f'f_1'}{ff_1}\,|\vec{v}-\vec{v}_1|\frac{\mathrm{d}\Sigma}{\mathrm{d}\Omega}. \end{aligned}
$$

$(1-x)\ln x\le0$，仅当 $x=1$ 时为 0。 从而

$$
\frac{\mathrm{d}H}{\mathrm{d}t}\le0 .
$$

1.  碰撞使 $f$ 改变，导致 $H$ 减小；$H$ 极小时达平衡态。

2.  熵的定义 $S=-k_BH+\text{Const}$。$H$ 定理 $\cong$ 熵增原理。

    1.  可对任意态定义 $H$，但 $S$ 仅对平衡态有定义。可用 Boltzmann 关系推广 $S$ 的定义。

    2.  熵增原理 $\to$ 任意孤立体系；$H$ 定理 $\to$ 满足 Boltzmann 输运方程的体系，**要求分子混沌假设成立 $F_2=ff_1$**。

    3.  $H$ 定理给出了系统趋于平衡态的速度，但熵增原理不能。

3.  $H$ 定理的**统计特征**：$H$ 本身为 $\ln f(\vec{r},\vec{v},t)$ 按照 $f(\vec{r},\vec{v},t)$ 分布的平均（**$\ln f$ 有统计性质**），即“2 次平均”。

    $H$ 随时间的演化也是统计性质而非力学性质的，且不连续，会因为碰撞而迅速改变。

4.  **微观可逆性与宏观不可逆性.** $H$ 定理是统计性的，平均来说 $H$ 减小的几率最大；$H(t)$ 也有因为碰撞而变大的可能，但几率很小。 即**宏观不可逆性是统计性的**。

5.  **微观运动可复原性问题.** **Poincaré 定理**（Poincaré recurrence theorem）：有限能量、有限范围的系统经过足够长时间，能回到与初态无限接近的态，称为 Poincaré 循环。

    Boltzmann 认为 Poincaré 周期很长，观测时间内无法回到初态。

## 1.3　细致平衡与平衡态分布

**细致平衡** $f'f_1'=ff_1$。此时

$$
\frac{\partial f}{\partial t}=0\ \underset{H\text{定理}}{\Longrightarrow}\ \Big(\frac{\partial f}{\partial t}\Big)_c=0\ \underset{\text{Boltzmann 方程}}{\Longrightarrow}\ \Big(\frac{\partial f}{\partial t}\Big)_d=0 .
$$

前提为分子混沌假设。

### 细致平衡推出平衡态分布

细致平衡

$$
\underbrace{\ln f+\ln f_1=\ln f'+\ln f_1'}_{\text{同一函数在碰撞前后 4 个速度的取值}},
$$

所以 $\ln f$ 为碰撞守恒量：

$$
\ln f=\vec{c}\cdot\vec{p}+c_4E+c_5 \ \Rightarrow\ f=n\Big(\frac{m}{2\pi kT}\Big)^{3/2}\exp\Big(-\frac{m}{2kT}(\vec{v}-\vec{v}_0)^2\Big).
$$

满足约束 $-\big(\frac{\partial f}{\partial t}\big)_d=\vec{v}\cdot\nabla_rf+\vec{a}\cdot\nabla_vf=0$：

$$
\Rightarrow\ \vec{v}\cdot\frac{\nabla_rf}{f}+\vec{a}\cdot\frac{\nabla_vf}{f}=0 \ \Rightarrow\ \vec{v}\cdot\nabla_r\Big(\ln n+\frac32\ln\frac{m}{2\pi kT}-\frac{m}{2kT}(\vec{v}-\vec{v}_0)^2\Big)-\frac{m}{kT}\vec{a}\cdot(\vec{v}-\vec{v}_0)=0 .
$$

**① $\vec{v}_0=0$.**

$$
\vec{v}\cdot\nabla_r\Big(\ln n+\frac32\ln\frac{m}{2\pi kT}-\frac{m}{2kT}v^2\Big)-\frac{m}{kT}\vec{a}\cdot\vec{v}=0 .
$$

$\vec{a}$ 不含 $\vec{v}$ $\Rightarrow$ 对 $v$ 的任意幂次系数为 0：

- $v^3$：$\nabla_rT=0$，各处温度相同；

- $v^1$：$\nabla_r(\ln n)-\dfrac{m}{kT}\vec{a}=0$。

若 $\vec{F}=m\vec{a}=-\nabla_ru(\vec{r})$，则 $\nabla_r\Big(\ln n+\dfrac{u(\vec{r})}{k_BT}\Big)=0$，从而 $n=n_0e^{-u(\vec{r})/kT}$。 最终代入 $f=n\big(\frac{m}{2\pi kT}\big)^{3/2}e^{-m(\vec{v}-\vec{v}_0)^2/2kT}$：

> **【Maxwell 分布】**
> 
> $$f=n_0\Big(\frac{m}{2\pi kT}\Big)^{3/2}e^{-\varepsilon/kT},\qquad \varepsilon=\frac12mv^2+u(\vec{r}).$$
>

**② $\vec{v}_0\neq0$.**

- $v^2$：$\vec{v}\cdot\nabla_r(\vec{v}\cdot\vec{v}_0)=0$，要求整体为刚体（平动或转动）；

- $v^1$：$\nabla_r\Big(\ln n-\dfrac{mv_0^2}{2kT}\Big)-\dfrac{m\vec{a}}{kT}=0$，$m\vec{a}=-\nabla_ru(\vec{r})$ $\Rightarrow\nabla_r\Big(\ln n-\dfrac{mv_0^2}{2kT}+\dfrac{u(\vec{r})}{kT}\Big)=0$，从而

$$
n=n_0\exp\Big(\frac{mv_0^2}{2kT}-\frac{u(\vec{r})}{kT}\Big)\quad\text{（相当于引入 }-\tfrac12mv_0^2(\vec{r})\text{ 的等效势能）};
$$

- $v^0$：$\vec{a}\cdot\vec{v}_0=0$，各处外力 $\perp\vec{v}_0$。

从而

$$
f=n_0\Big(\frac{m}{2\pi kT}\Big)^{3/2}e^{-\frac{m(\vec{v}-\vec{v}_0)^2}{2kT}}\,e^{-\frac1{kT}\left(u-\frac{mv_0^2}{2}\right)} .
$$

![图 2](/posts/statistical-mechanics-crash-notes/fig_2.png)

## 1.4　气体分子碰撞频率

![图 3](/posts/statistical-mechanics-crash-notes/fig_3.png)

$$
\theta_{12}(\vec{r},t)=\frac{\displaystyle\int\pi\sigma_{12}^2|\vec{v}_1-\vec{v}_2|\,f(\vec{r},\vec{v}_1,\vec{v}_2,t)\,\mathrm{d}\vec{v}_1\,\mathrm{d}\vec{v}_2}{\displaystyle\int\mathrm{d}\vec{v}_1\,f_1(\vec{r},\vec{v}_1,t)},\qquad f(\vec{r},\vec{v}_1,\vec{v}_2,t)=f_1(\vec{r},\vec{v}_1,t)\,f_2(\vec{r},\vec{v}_2,t),
$$

**即平均一个 1 分子的碰撞次数。**

$$
\theta_{12}(\vec{v}_1)=\pi\sigma_{12}^2\,\Gamma=\pi\sigma_{12}^2\int\mathrm{d}\vec{v}_2\,|\vec{g}_{21}|\,f_2(\vec{r},\vec{v}_2,t).
$$

**碰壁数.**

$$
\Gamma(\vec{r},t)=\int f(\vec{r},\vec{v},t)\,\mathrm{d}^3v\cdot v_x=\int_0^\infty\mathrm{d}v_x\int_{-\infty}^{+\infty}\mathrm{d}v_y\int_{-\infty}^{+\infty}\mathrm{d}v_z\ v_xf(\vec{r},\vec{v},t).
$$

## 2　平衡部分

## 2.1　正则系综

> **【配分函数】**
> 
> $$Z=\sum_s\exp(-\beta E_s)$$
>

<strong>对 $s$ 求和：各种微观情况汇合 $\to$ 全同性体现。</strong>子系配分函数：

### 正则分布的热力学公式

**内能.**

$$
U=E=\sum_s\rho_sE_s=Z^{-1}\sum_sE_se^{-\beta E_s}=-Z^{-1}\frac{\partial Z}{\partial\beta}=-\frac{\partial}{\partial\beta}\ln Z .
$$

**物态方程.** $\text{đ}Q=\mathrm{d}U-\text{đ}W$（$\text{đ}W$：外界对系统做功），

$$
\mathrm{d}U=\underbrace{\sum_s(\mathrm{d}\rho_s)E_s}_{\text{đ}Q}+\underbrace{\sum_s\rho_s\,\mathrm{d}E_s}_{\text{đ}W}.
$$

绝热时 $\mathrm{d}\rho_s=0$，因为量子态不变。

$$
Y_i=\sum_s\rho_s\frac{\partial E_s}{\partial y_i}=\sum_sZ^{-1}\frac{\partial E_s}{\partial y_i}e^{-\beta E_s}=-\frac1\beta\frac{\partial}{\partial y_i}\ln Z,
$$

$\partial E_s/\partial y_i$：外参量导致能级变化。 外界对系统做功 $\text{đ}W=-p\,\mathrm{d}V$，从而

$$
p=\frac1\beta\frac{\partial}{\partial V}\ln Z .
$$

**熵.**

$$
\begin{aligned} S&=k\ln\Omega_{\{n_i\}}\\ &=k\ln N!+k\sum_i(n_i\ln g_i-n_i\ln n_i+n_i)\\ &=kN(\ln N-1)+k\sum_in_i(\alpha+\beta\varepsilon_i+1)\\ &=kN(\ln Z_{\text{sub}}+\beta\bar E_{\text{sub}})\\ &=k(\ln Z+\beta E)\\ &=k\Big(\ln Z-\beta\frac{\partial}{\partial\beta}\ln Z\Big)\qquad\text{（也可由 }T\mathrm{d}S=\mathrm{d}U+Y\mathrm{d}y\text{ 得出）}, \end{aligned}
$$

$$
\Omega_{\{n_i\}}=\begin{cases} N!\displaystyle\prod_i\frac{g_i^{n_i}}{n_i!} & \text{可分辨}\\[8pt] \displaystyle\prod_i\frac{g_i!}{n_i!(g_i-n_i)!} & \text{FD}\\[8pt] \displaystyle\prod_i\frac{(g_i+n_i-1)!}{n_i!(g_i-1)!} & \text{BE} \end{cases}
$$

$$
\rho_s=Z^{-1}e^{-\beta E_s},\qquad \ln\rho_s=-\ln Z-\beta E_s,\qquad S=-k\,\overline{\ln\rho}.
$$

> **【Helmholtz 自由能】**
> 
> $$F=U-TS=-kT\ln Z$$
>

## 2.2　巨正则系综

$q\equiv e^{-\alpha}$：**易逸度**（fugacity）。

> **【巨配分函数】**
> 
> $$\Xi(\alpha,\beta,y_i)=\sum_Ne^{-\alpha N}\sum_se^{-\beta E_s}=\sum_Nq^NZ_N(\beta,y)$$
>

**量子统计中 $\Xi$ 比 $Z$ 更方便。**

**开放系统热力学方程.**

$$
\begin{aligned} \mathrm{d}U&=T\mathrm{d}S+Y\mathrm{d}y+\mu\mathrm{d}N &&(Y\mathrm{d}y=-p\mathrm{d}V)\\ \mathrm{d}H&=T\mathrm{d}S+V\mathrm{d}p+\mu\mathrm{d}N\\ \mathrm{d}F&=-S\mathrm{d}T-p\mathrm{d}V+\mu\mathrm{d}N\\ \mathrm{d}G&=-S\mathrm{d}T+V\mathrm{d}p+\mu\mathrm{d}N \end{aligned}
$$

$\mu=\Big(\dfrac{\partial F}{\partial N}\Big)_{y,T}=\dfrac{\partial}{\partial N}\Big(-\dfrac1\beta\ln Z\Big)\Big|_{y,\beta}$

**$\bigstar$ $F$ 为广延量**：$F(T,\alpha V,\alpha N)=\alpha F(T,V,N)$，

$$
\begin{aligned} F&=\Big[V\frac{\partial}{\partial(\alpha V)}F(T,\alpha V,\alpha N)+N\frac{\partial}{\partial(\alpha N)}F(T,\alpha V,\alpha N)\Big]_{\alpha=1}=-PV+\mu N, \end{aligned}
$$

$$
E=TS-PV+\mu N\qquad\text{（Gibbs--Duhem relation）},\qquad G=E-TS+PV=\mu N .
$$

### 热力学量

$$
\bar N=\sum_N\sum_s\rho_{Ns}N=-\frac{\partial}{\partial\alpha}\ln\Xi,\qquad \rho_{Ns}=\frac{e^{-\alpha N-\beta E_s}}{\Xi},
$$

$$
U=-\frac{\partial}{\partial\beta}\ln\Xi,\qquad \bar Y=\sum_N\sum_s\rho_{Ns}\frac{\partial E_s}{\partial y}=-\frac1\beta\frac{\partial}{\partial y}\ln\Xi,\qquad p=\frac1\beta\frac{\partial}{\partial V}\ln\Xi,
$$

$$
\begin{aligned} S&=-k\,\overline{\ln\rho}=-k\sum_N\sum_s\rho_{Ns}\ln\rho_{Ns}=k\sum_N\sum_s\rho_{Ns}(\alpha N+\beta E+\ln\Xi)\\ &=k(\alpha\bar N+\beta\bar E)+k\ln\Xi =k\Big(\ln\Xi-\alpha\frac{\partial}{\partial\alpha}\ln\Xi-\beta\frac{\partial}{\partial\beta}\ln\Xi\Big), \end{aligned}
$$

$$
G=\mu\bar N=E+pV-TS,
$$

$$
\ln\Xi=\frac{ST+\mu\bar N-\bar E}{k_BT}=\frac{G-F}{k_BT}=\frac{pV}{k_BT}.
$$

> **【巨热力学势】**
> 
> $$J=-pV=-k_BT\ln\Xi$$
>

$J=F-G=-k_BT\ln\Xi$；$J(T,V,\mu)$ 为特性函数。 $\mathrm{d}F=-p\mathrm{d}V-S\mathrm{d}T+\mu\mathrm{d}N$，$\mathrm{d}G=\mu\mathrm{d}N+N\mathrm{d}\mu$ $\Rightarrow$ $\mathrm{d}J=-p\mathrm{d}V-S\mathrm{d}T-N\mathrm{d}\mu$。

## 2.3　近独立粒子系统的平衡分布

**（巨正则系综，考虑了粒子数涨落。）**

系统处于粒子数 $N$、能量 $E_s$ 的某一态 $s$ 的几率：

$$
\rho_{Ns}=\Xi^{-1}\exp(-\alpha N-\beta E_s).
$$

系统处于粒子数 $N$、能量 $E_s$ 的几率：

$$
\rho_{Na}=\Xi^{-1}\,\Omega_s\exp(-\alpha N-\beta E_s),\qquad \Omega_s:\ E_s\ \text{的简并度}.
$$

$$
\begin{aligned} \rho_{\{a_i\}}&=\Xi^{-1}\,\Omega_{\{a_i\}}\exp\big(-\alpha N_{\{a_i\}}-\beta E_{\{a_i\}}\big) =\Xi^{-1}\prod_i\Omega_{a_i}\exp(-\alpha a_i-\beta a_i\varepsilon_i),\\ \Xi&=\sum_{\{a_i\}}\prod_i\Omega_{a_i}e^{-\alpha a_i-\beta a_i\varepsilon_i} =\prod_i\sum_{a_i}\Omega_{a_i}e^{-\alpha a_i-\beta a_i\varepsilon_i} =\prod_i\Xi_i,\\ \Xi_i&=\sum_{a_i}\big[\Omega_{a_i}\exp(-\alpha a_i-\beta a_i\varepsilon_i)\big]. \end{aligned}
$$

各能级上的平均粒子数：

$$
\begin{aligned} \bar a_i&=\sum_{\{a_i\}}a_i\rho_{\{a_i\}} =\Xi^{-1}\sum_{\{a_i\}}a_i\Omega_{a_i}\exp(-\alpha a_i-\beta a_i\varepsilon_i)\prod_{j\neq i}\big[\Omega_{a_j}\exp(-\alpha a_j-\beta a_j\varepsilon_j)\big]\\ &=\Xi_i^{-1}\sum_{a_i}a_i\Omega_{a_i}\exp(-\alpha a_i-\beta a_i\varepsilon_i) =-\frac{\partial\ln\Xi_i}{\partial\alpha}=-\frac{\partial\ln\Xi_i}{\partial(\beta\varepsilon_i)} . \end{aligned}
$$

### Bose 分布

$$
\begin{aligned} \Omega_{a_i}&=\frac{(g_i+a_i-1)!}{(g_i-1)!\,a_i!},\\ \Xi_i&=\sum_{a_i}\Omega_{a_i}\exp(-\alpha a_i-\beta a_i\varepsilon_i) =\sum_{a_i}\frac{(g_i+a_i-1)!}{(g_i-1)!\,a_i!}\big(\exp(-\alpha-\beta\varepsilon_i)\big)^{a_i} =\big[1-\exp(-\alpha-\beta\varepsilon_i)\big]^{-g_i}. \end{aligned}
$$

**$\bigstar$**

$$
\begin{aligned} (1-x)^{-\omega}&=1+(-\omega)(-x)+\frac1{2!}(-\omega)(-\omega-1)(-x)^2+\cdots =1+\omega x+\frac1{2!}\omega(\omega+1)x^2+\cdots\\ &=\sum_{n=0}^\infty\frac{(\omega+n-1)!}{(\omega-1)!\,n!}x^n . \end{aligned}
$$

<strong>用了此公式，为严格推导。</strong>从而

$$
\ln\Xi_i=-g_i\ln\big(1-e^{-\alpha-\beta\varepsilon_i}\big),\qquad \bar a_i=-\frac{\partial}{\partial\alpha}\ln\Xi_i=\frac{g_ie^{-\alpha-\beta\varepsilon_i}}{1-e^{-\alpha-\beta\varepsilon_i}}=\frac{g_i}{e^{\alpha+\beta\varepsilon_i}-1}.
$$

### Fermi 分布

简并度：

$$
\Omega_{a_i}=\frac{g_i!}{a_i!\,(g_i-a_i)!},\qquad \Xi_i=\big(1+e^{-\alpha-\beta\varepsilon_i}\big)^{g_i},\qquad \ln\Xi_i=g_i\ln\big(1+e^{-\alpha-\beta\varepsilon_i}\big)\quad\text{{（用二项式公式）}},
$$

$$
\bar a_i=-\frac{\partial}{\partial\alpha}\ln\Xi_i=\frac{g_i}{e^{\alpha+\beta\varepsilon_i}+1}.
$$

### 半经典分布

$$
e^\alpha\gg1\ \Longleftrightarrow\ \frac{a_i}{g_i}\ll1\quad\text{（{非简并条件}）},\qquad \bar a_i\sim g_ie^{-(\alpha+\beta\varepsilon_i)} .
$$

**对应热力学几率.** $\bar a_i=\dfrac{g_i}{e^{\alpha+\beta\varepsilon_i}-1}$，$e^{\alpha+\beta\varepsilon_i}=\dfrac{g_i}{a_i}+1$。

Bose 分布：

$$
\begin{aligned} \ln\Omega_B\{a_i\}&=\sum_i\ln\Omega_i=\sum_i\ln\frac{(g_i+a_i-1)!}{(g_i-1)!\,a_i!}\\ &=\sum_i\big[(g_i+a_i-1)\ln(g_i+a_i-1)-(g_i-1)\ln(g_i-1)-a_i\ln a_i\big]\\ &=\sum_ig_i\Big(1+\frac{a_i}{g_i}\Big)\Big(\ln g_i+\ln\Big(1+\frac{a_i}{g_i}\Big)\Big)-g_i\ln g_i-a_i\ln a_i\\ &=\sum_i\Big(a_i\ln\frac{g_i}{a_i}+a_i\Big) =\sum_i\ln g_i^{a_i}-(a_i\ln a_i-a_i)=\sum_i\ln\frac{g_i^{a_i}}{a_i!}. \end{aligned}
$$

此时 $\Omega_{\text{semi}}\{a_i\}=\displaystyle\prod_i\frac{g_i^{a_i}}{a_i!}$，**半经典全同粒子系统**， 对应 Boltzmann 分布 $\bar a_i=-\dfrac{\partial\ln\Xi_i}{\partial\alpha}=g_ie^{-\alpha-\beta\varepsilon_i}$。

而对于定域系统，如固体晶格：$\Omega\{a_i\}=N!\displaystyle\prod_i\frac{g_i^{a_i}}{a_i!}$。

### Boltzmann 分布的热力学量

- 可区分粒子：$Z=z_0^N$，$z_0=\sum_je^{-\beta\varepsilon_j}$ （子系配分函数），**理想固体**；

- 全同粒子的半经典情形（每个粒子有相同的能级选择）：

$$
Z=\sum_se^{-\beta E_s}=\frac1{N!}\sum_{j_1}\cdots\sum_{j_N}\prod_ie^{-\beta\varepsilon_i}=\frac1{N!}z_0^N,\qquad\text{{理想气体}}.
$$

$$
\begin{aligned} N&=\sum_i\bar a_i=\sum_ig_ie^{-\alpha}e^{-\beta\varepsilon_i}=e^{-\alpha}z_0,\qquad \alpha=\ln\frac zN,\\ U&=\sum_i\bar a_i\varepsilon_i=-e^{-\alpha}\frac{\partial z}{\partial\beta}=-N\frac{\partial\ln z}{\partial\beta}=-\frac{\partial}{\partial\beta}\ln Z,\\ Y&=\sum_i\bar a_i\frac{\partial\varepsilon_i}{\partial y}=-\frac N\beta\frac{\partial}{\partial y}\ln z=-\frac1\beta\frac{\partial}{\partial y}\ln Z,\qquad Z=\Big(\frac1{N!}\Big)z^N, \end{aligned}
$$

熵：

$$
S=k\Big(\ln Z-\beta\frac{\partial}{\partial\beta}\ln Z\Big)=kN\Big(\ln z-\beta\frac{\partial}{\partial\beta}\ln z\Big)+\begin{cases}-k\ln N! & \text{（全同）}\\ 0 & \text{（可区分）}\end{cases}
$$

$$
F=U-TS=-kT\ln Z,\qquad \mu=\Big(\frac{\partial F}{\partial N}\Big)_{T,y},\qquad \mathrm{d}F=-S\mathrm{d}T-p\mathrm{d}V+\mu\mathrm{d}N.
$$

### 半经典近似

- 非简并条件 $e^{-\alpha}\ll1$ **（半经典分布，Boltzmann 分布）**；

- 经典极限条件 $\dfrac{\Delta\varepsilon_n}{kT}\ll1$ **（求和可变为积分）**。

$$
z(\beta,y)=\int\mathrm{d}\varepsilon\,g(\varepsilon)e^{-\beta\varepsilon}=\sum_se^{-\beta\varepsilon_s},
$$

$g(\varepsilon)$：能态密度，即 $(\varepsilon,\varepsilon+\mathrm{d}\varepsilon)$ 内的简并度。

$$
g(\varepsilon)\,\mathrm{d}\varepsilon=\frac1{h^r}\int_{(\varepsilon,\varepsilon+\mathrm{d}\varepsilon)}\mathrm{d}\omega=\frac1{h^r}\mathrm{d}\Omega(\varepsilon).
$$

> **【极限定理】**
>
> 一个量子数状态在 $\mu$ 空间中对应 $h^r$ 的相体积。

**例 1** 2 维谐振子

$$
\varepsilon=\frac1{2m}(p_x^2+p_y^2)+\frac12m\omega^2(x^2+y^2)\ \to\ p_x'^2+p_y'^2+x'^2+y'^2=1,\qquad p_x'=\frac{p_x}{\sqrt{2m\varepsilon}},\quad x'=\frac{x}{\sqrt{2\varepsilon/m\omega^2}} .
$$

体积为 $V_4\Big(\sqrt{2m\varepsilon},\sqrt{2m\varepsilon},\sqrt{\tfrac{2\varepsilon}{m\omega^2}},\sqrt{\tfrac{2\varepsilon}{m\omega^2}}\Big)$（四个半轴）。

$$
V_N(R)=\frac{2\pi^{N/2}}{\Gamma(N/2)}\frac1NR^N=\frac{\pi^2}{2}R^4=\frac{\pi^2}{2}\,2m\varepsilon\cdot\frac{2\varepsilon}{m\omega^2}=\frac{2\pi^2\varepsilon^2}{\omega^2},
$$

$$
g(\varepsilon)\Delta\varepsilon=\frac1{h^2}\frac{4\pi^2\varepsilon}{\omega^2}\Delta\varepsilon .
$$

$\varepsilon_n\sim\varepsilon_{n+1}$，$\Delta\varepsilon=\hbar\omega$，则有

$$
g(\varepsilon)\Delta\varepsilon=\frac{4\pi^2\hbar^2}{h^2}(n+1)=n+1=\omega_n .
$$

从而一个态占据 $h^2$ 的相体积。

**例 2** 转子

$$
\varepsilon=\frac1{2I}\Big(p_\theta^2+\frac1{\sin^2\theta}p_\varphi^2\Big),
$$

相体积：

$$
\begin{aligned} \Omega(\varepsilon)&=\int_{\le\varepsilon}\mathrm{d}\omega=\int\mathrm{d}\theta\,\mathrm{d}\varphi\int_{\le\varepsilon}\mathrm{d}p_\theta\,\mathrm{d}p_\varphi=\int\mathrm{d}\theta\,\mathrm{d}\varphi\times\pi\sqrt{2I\varepsilon}\sqrt{2I\varepsilon\sin^2\theta}\\ &=\int_0^\pi\mathrm{d}\theta\int_0^{2\pi}\mathrm{d}\varphi\ \pi\,2I\varepsilon\,|\sin\theta|=8\pi^2I\varepsilon . \end{aligned}
$$

从而

$$
g(\varepsilon)\,\mathrm{d}\varepsilon=\frac1{h^2}8\pi^2I\,\mathrm{d}\varepsilon=\frac2{\hbar^2}I\,\mathrm{d}\varepsilon .
$$

$\varepsilon_l=\dfrac{\hbar^2}{2I}l(l+1)$，从 $\varepsilon_l\to\varepsilon_{l+1}$ 有 $m=-l,\dots,l$ 共 $2l+1$ 个态：

$$
g(\varepsilon)\Delta\varepsilon=g(\varepsilon_l)\frac{\hbar^2}{2I}\cdot2l=\frac2{\hbar^2}I\Big(\frac{\hbar^2}{2I}2l\Big)\approx2l+1=\omega_l,\quad\text{一致}.
$$

### 理想气体

理想气体：① 质心平动；② 内部运动。

**① 质心平动.** $\varepsilon_t=\dfrac1{2m}(p_x^2+p_y^2+p_z^2)+U(x,y,z)$。

$$
\begin{aligned} z_t&=h^{-3}\int\mathrm{d}\omega\,e^{-\beta\varepsilon_t}=h^{-3}\int\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z\int\mathrm{d}p_x\,\mathrm{d}p_y\,\mathrm{d}p_z\,e^{-\beta\varepsilon_t}\\ &=h^{-3}V\int\mathrm{d}p_x\,\mathrm{d}p_y\,\mathrm{d}p_z\,e^{-\beta\frac1{2m}(p_x^2+\cdots)}=h^{-3}V\Big(\frac{2\pi m}{\beta}\Big)^{3/2}, \end{aligned}
$$

$$
\bar N=\sum_i\bar a_i=\sum_ig_ie^{-\alpha}e^{-\beta\varepsilon_i}=e^{-\alpha}z_t\ \Rightarrow\ e^\alpha=\frac VN\Big(\frac{2\pi m}{\beta h^2}\Big)^{3/2},
$$

$$
U=\sum_i\varepsilon_i\bar a_i=e^{-\alpha}\Big(-\frac{\partial}{\partial\beta}z_t\Big)=-\bar N\frac{\partial}{\partial\beta}\ln z_t=\frac32\bar N\frac1\beta=\frac32NkT,\qquad C_V=\Big(\frac{\partial U}{\partial T}\Big)_V=\frac32Nk .
$$

压强与熵：

$$
p=-\sum_i\bar a_i\frac{\partial\varepsilon_i}{\partial V}=\frac{e^{-\alpha}}{\beta}\frac{\partial}{\partial V}z_t=\frac N\beta\frac{\partial}{\partial V}\ln z_t=\frac{NkT}{V},
$$

$$
S=k\Big(\ln Z-\beta\frac{\partial}{\partial\beta}\ln Z\Big)=Nk\Big(\ln z_t-\beta\frac{\partial}{\partial\beta}\ln z_t\Big)-k\ln N!,
$$

$$
F=-kT\ln Z=-kT(N\ln z_t-\ln N!),
$$

$$
\mu=\Big(\frac{\partial F}{\partial N}\Big)_{V,T}=-kT\ln z_t+kT\frac{\partial}{\partial N}\underbrace{(N\ln N-N)}_{\to\ \ln N} ={-kT\ln\frac{z_t}{N}} .
$$

**② 内部运动.**

*振动.*

$$
\varepsilon_v(n)=h\nu\Big(n+\frac12\Big),\qquad \Delta\varepsilon_v=h\nu\sim0.1\,\text{eV},\qquad k_BT\sim0.025\,\text{eV},\qquad \text{振动特征温度}\ \theta_v=\frac{\Delta\varepsilon_v}{k}.
$$

$$
z_v=\sum\omega_v(n)e^{-\beta\varepsilon_v(n)}=e^{-\frac12\beta h\nu}\sum_ne^{-n\beta h\nu}=\frac{e^{-\frac12\beta h\nu}}{1-e^{-\beta h\nu}}=e^{-\frac{\theta_v}{2T}}\frac1{1-e^{-\theta_v/T}} .
$$

以下求内能：

$$
\begin{aligned} U&=-\frac{\partial}{\partial\beta}\ln Z=-N\frac{\partial}{\partial\beta}\ln z_v=-N\frac{\partial}{\partial\beta}\Big(\ln\frac{e^{-\frac12\beta h\nu}}{1-e^{-\beta h\nu}}\Big) =-Nh\nu\frac{\partial}{\partial(\beta h\nu)}\Big(\ln\frac{e^{-\frac12\beta h\nu}}{1-e^{-\beta h\nu}}\Big)\\ &=-Nh\nu\,\frac{1-e^{-\beta h\nu}}{e^{-\frac12\beta h\nu}}\cdot\frac{-\frac12e^{-\frac12\beta h\nu}(1-e^{-\beta h\nu})-e^{-\frac32\beta h\nu}}{(1-e^{-\beta h\nu})^2} =Nh\nu\Big[\frac12+\underbrace{\frac{e^{-\beta h\nu}}{1-e^{-\beta h\nu}}}_{=\frac1{e^{\beta h\nu}-1}}\Big]. \end{aligned}
$$

比热：

$$
\begin{aligned} C_V&=\frac{\partial E_v}{\partial T}=\frac{\partial\beta}{\partial T}h\nu\frac{\partial E_v}{\partial(\beta h\nu)} =-\frac{h\nu}{kT^2}\cdot Nh\nu\,\frac{-e^{-\beta h\nu}(1-e^{-\beta h\nu})-e^{-\beta h\nu}e^{-\beta h\nu}}{(1-e^{-\beta h\nu})^2}\\ &=Nk\frac{(\beta h\nu)^2e^{-\beta h\nu}}{(1-e^{-\beta h\nu})^2}=Nk\frac{(\theta_v/T)^2e^{-\theta_v/T}}{(1-e^{-\theta_v/T})^2}. \end{aligned}
$$

- 低温极限 $\theta_v/T\gg1$：$C_V^v\approx Nk_B\big(\frac{\theta_v}{T}\big)^2e^{-\theta_v/T}\to0$，低温不贡献比热。

- 高温极限：① 准连续，积分求 $z$；② $C_V\sim Nk$，$E\sim\big(\frac12+\frac1{\beta h\nu}\big)Nh\nu\approx NkT$。

*转动.*

$$
\varepsilon_r(l)=\frac{\hbar^2}{2I}l(l+1),\qquad \text{转动特征温度}\ \theta_r=\frac{\hbar^2/2I}{k}\approx10\,\text{K},
$$

$$
z^r=\sum_lg_le^{-\beta\varepsilon_r(l)}=\sum_l(2l+1)e^{-\beta\frac{\hbar^2}{2I}l(l+1)} .
$$

- 高温 $\to$ 准连续积分，$\varepsilon=\frac1{2I}\big(p_\theta^2+\frac1{\sin^2\theta}p_\varphi^2\big)$；

- 低温 $\to$ 仅取前 $n$ 项，$z^r=1+3e^{-2\theta_r/T}+\cdots$。

对于全同双原子分子：正氢：$l$ 奇数，占 $3/4$；仲氢：$l$ 偶数，占 $1/4$。

### Einstein 模型：$3N$ 个谐振子

$$
E=3Nh\nu\Big(\frac12+\underbrace{\frac1{e^{\beta h\nu}-1}}_{\text{平均占据数（Bose 分布）}}\Big),\qquad C_V=3Nk\,\underbrace{\frac{(\theta_E/T)^2\exp(\theta_E/T)}{\big(\exp(\theta_E/T)-1\big)^2}}_{\mathcal E(\theta_E/T)},
$$

$$
\theta_E=\frac{h\nu}{k}\approx10^2\,\text{K}\qquad\text{（Einstein 温度）}.
$$

### 顺磁磁性

磁子能级 $\varepsilon_{m_i}=-\vec{\mu}\cdot\vec{B}=-\mu_Bg\vec{J}\cdot\vec{B}=-\mu_0\mu_Bgm_iH$。从而子系配分函数为

$$
\begin{aligned} z&=\sum g_{\varepsilon_i}e^{-\beta\varepsilon_i}=\sum_{m=-J}^{J}e^{\beta\mu_0\mu_BgHm_i} =\frac{1-\big(e^{-\beta\mu_0\mu_BgH}\big)^{2J+1}}{1-e^{-\beta\mu_0\mu_BgH}}\,e^{\beta\mu_0\mu_BgHJ}\\ &=\frac{e^{aJ}-e^{-a(J+1)}}{1-e^{-a}}=\frac{\sinh\big(a(J+\frac12)\big)}{\sinh(\frac a2)},\qquad a=\beta\mu_0\mu_BgH . \end{aligned}
$$

### 负绝对温度

$$
\frac1T=\Big(\frac{\partial S}{\partial U}\Big)_y
$$

内能愈高，$S$ 越小、越有序 $\to$ 负温度。例：核自旋系统（有能量上限）。

条件：

- 系统能量有上界；

- 系统本身达到平衡的弛豫时间**远小于**系统与环境达到平衡的弛豫时间。

### 破坏非简并条件

下面不考虑半经典近似，现在破坏非简并条件 $e^{-\alpha}\ll1$，s.t. MB 分布 $\to$ BE/FD 分布。

非简并条件 $e^\alpha\gg1$。理想气体 $\to$ $\bar N=\sum_ig_ie^{-\alpha-\beta\varepsilon_i}=e^{-\alpha}z_t$，从而 $e^\alpha=z_t/N=\frac VN\big(\frac{2\pi mkT}{h^2}\big)^{3/2}=\frac1{n\lambda_T^3}\gg1$，即 $\lambda_T\ll\delta r$。

$$
\lambda_T=\frac{h}{\sqrt{2\pi mkT}} .
$$

- $n\lambda_T^3\ll1$ $\Rightarrow$ 半经典分布；

- $n\lambda_T^3<1$：**弱简并**（weak degeneracy），此时可按 $n\lambda_T^3$ 展开（一般会收敛）；

- $n\lambda_T^3\ge1$：**强简并**。

### 量子理想气体的巨配分函数

$$
\Xi=\sum_N\sum_se^{-\alpha N}e^{-\beta\varepsilon_i}=\prod_i\big(1\pm e^{-\alpha-\beta\varepsilon_i}\big)^{\pm\omega_i},\qquad \begin{cases}+&\text{Fermi}\\-&\text{Bose}\end{cases}
$$

（由特殊分布得出的。）

$$
\ln\Xi=\pm\sum_i\omega_i\ln\big(1\pm e^{-\alpha-\beta\varepsilon_i}\big)\ \longrightarrow\ \sum_i\omega_ie^{-\alpha-\beta\varepsilon_i}\quad\text{（半经典）}.
$$

**热力学量.**

$$
\bar N=-\frac{\partial}{\partial\alpha}\ln\Xi=\sum_i\bar a_i=\sum_i\frac{\omega_i}{e^{\alpha+\beta\varepsilon_i}\pm1}\qquad\text{（由最 general 的讨论得出）},
$$

$$
\begin{gathered} U=\sum a_i\varepsilon_i=-\frac{\partial}{\partial\beta}\ln\Xi,\qquad Y=\sum a_i\frac{\partial\varepsilon_i}{\partial y_k}=-\frac1\beta\frac{\partial}{\partial y}\ln\Xi,\\ S=k\Big(\ln\Xi-\alpha\frac{\partial}{\partial\alpha}\ln\Xi-\beta\frac{\partial}{\partial\beta}\ln\Xi\Big). \end{gathered}
$$

### 弱简并情形

$$
\ln\Xi=\pm\sum_ig_i\ln\big(1\pm e^{-\alpha-\beta\varepsilon_i}\big)=\pm\int_0^\infty g(\varepsilon)\,\mathrm{d}\varepsilon\,\ln\big(1\pm e^{-\alpha-\beta\varepsilon}\big).
$$

理想气体：

$$
g(\varepsilon)\,\mathrm{d}\varepsilon=\frac1{h^3}\int_{\mathrm{d}\varepsilon}\mathrm{d}\omega=\frac V{h^3}\int_{\mathrm{d}\varepsilon}\mathrm{d}^3p=\frac V{h^3}4\pi p^2\mathrm{d}p,\qquad \varepsilon=\frac{p^2}{2m},\quad p=\sqrt{2m\varepsilon},\quad \mathrm{d}p=\frac12\sqrt{\frac{2m}{\varepsilon}},
$$

$$
g(\varepsilon)\,\mathrm{d}\varepsilon=\frac{2\pi V}{h^3}2m\sqrt{2m\varepsilon}\,\mathrm{d}\varepsilon\qquad\text{（可能有自旋简并度 }g_s\text{）}.
$$

Then

$$
\ln\Xi=\pm\frac{2\pi V}{h^3}(2m)^{3/2}\int_0^\infty\sqrt\varepsilon\,\mathrm{d}\varepsilon\,\ln\big(1\pm e^{-\alpha-\beta\varepsilon}\big),\qquad \ln\big(1\pm e^{-\alpha-\beta\varepsilon}\big)=\pm\sum_{n=1}^\infty\frac{(\mp1)^{n-1}}{n}\big(e^{-\alpha-\beta\varepsilon}\big)^n .
$$

从而

$$
\begin{aligned} \ln\Xi&=\frac{2\pi V}{h^3}(2m)^{3/2}\sum_{n=1}^\infty\frac{(\mp1)^{n-1}}{n}(e^{-\alpha})^n\int_0^\infty\sqrt\varepsilon\,e^{-\beta n\varepsilon}\mathrm{d}\varepsilon\\ &=\frac{2\pi V}{h^3}(2m)^{3/2}\sum_{n=1}^\infty\frac{(\mp1)^{n-1}}{n}(e^{-\alpha})^n(\beta n)^{-3/2}\int_0^\infty\sqrt x\,e^{-x}\mathrm{d}x, \end{aligned}
$$

$$
\int_0^\infty\sqrt x\,e^{-x}\mathrm{d}x=\Gamma\Big(\frac32\Big)=\frac12\Gamma\Big(\frac12\Big)=\frac{\sqrt\pi}2,\qquad \Gamma\Big(\frac12\Big)=\int_0^\infty\frac1{\sqrt x}e^{-x}\mathrm{d}x=2\int_0^\infty e^{-t^2}\mathrm{d}t=\sqrt\pi .
$$

于是

$$
\ln\Xi=\frac{2\pi V}{h^3}(2m)^{3/2}\sum_{n=1}^\infty\frac{(\mp1)^{n-1}}{n^{5/2}}(e^{-\alpha})^n\beta^{-3/2}\frac{\sqrt\pi}2 =\frac V{\lambda_T^3}\,g^\mp_{5/2}(e^{-\alpha}),
$$

> **【$g$ 函数】**
> 
> $$g^\mp_m(z)\equiv\sum_{n=1}^\infty\frac{(\mp)^{n-1}}{n^m}z^n,\qquad z\frac{\mathrm{d}}{\mathrm{d}z}g^\mp_m(z)=g^\mp_{m-1}(z).$$
>

由粒子数守恒反解 $e^{-\alpha}$：

$$
\bar N=-\frac{\partial}{\partial\alpha}\ln\Xi=\frac V{\lambda_T^3}e^{-\alpha}\frac{\partial}{\partial(e^{-\alpha})}g^\mp_{5/2}(e^{-\alpha})=\frac V{\lambda_T^3}\underbrace{g^\mp_{3/2}(e^{-\alpha})}_{\text{上限 }g^\mp_{3/2}(1)\text{}},
$$

$$
\begin{aligned} n\lambda_T^3&=g^\mp_{3/2}(e^{-\alpha})=e^{-\alpha}\mp2^{-3/2}(e^{-\alpha})^2+\cdots=e^{-\alpha}\big(1\mp2^{-3/2}e^{-\alpha}+\cdots\big),\\ e^{-\alpha}&=\frac{n\lambda_T^3}{1\mp2^{-3/2}e^{-\alpha}+\cdots}=n\lambda_T^3\big(1\pm2^{-3/2}n\lambda_T^3+\cdots\big). \end{aligned}
$$

内能：

$$
\begin{aligned} U&=-\frac{\partial}{\partial\beta}\ln\Xi=-\frac{\partial}{\partial\beta}V\Big(\frac{2\pi m}{\beta h^2}\Big)^{3/2}g^\mp_{5/2}(e^{-\alpha}) =\frac32\frac{\ln\Xi}{\beta}=\frac32NkT\frac1{n\lambda_T^3}g^\mp_{5/2}(e^{-\alpha})\\ &=\frac32NkT\frac1{n\lambda_T^3}\Big(n\lambda_T^3\big(1\pm2^{-3/2}n\lambda_T^3+\cdots\big)\mp2^{-5/2}\big(n\lambda_T^3(1\pm2^{-3/2}n\lambda_T^3+\cdots)\big)^2+\cdots\Big)\\ &=\frac32NkT\big(1\pm2^{-5/2}n\lambda_T^3\big), \end{aligned}
$$

（$T\cdot n\lambda_T^3\propto T/T^{3/2}=T^{-1/2}$，求导出因子 $-\tfrac12$。）

$$
C_V=\frac{\partial U}{\partial T}=\frac32Nk\big(1\mp2^{-7/2}n\lambda_T^3\big),
$$

$$
p=\frac1\beta\frac{\partial}{\partial V}\ln\Xi=\frac{\ln\Xi}{\beta V}=\frac{2U}{3V}=\frac{NkT}V\big(1\pm2^{-5/2}n\lambda_T^3+\cdots\big),
$$

$$
S=k\Big(\ln\Xi-\alpha\frac{\partial}{\partial\alpha}\ln\Xi-\beta\frac{\partial}{\partial\beta}\ln\Xi\Big).
$$

低温时 $\lambda_T\propto T^{-1/2}$ 增大，从而量子修正变得显著。

### 二维弱简并气体

$$
\ln\Xi=\pm\sum_ig_i\ln\big(1\pm e^{-\alpha-\beta\varepsilon_i}\big)=\pm\int g(\varepsilon)\,\mathrm{d}\varepsilon\,\ln\big(1\pm e^{-\alpha-\beta\varepsilon}\big),
$$

$$
g(\varepsilon)\,\mathrm{d}\varepsilon=g_s\frac S{h^2}2\pi p\,\mathrm{d}p=g_s\frac{\pi S}{h^2}(2m)\,\mathrm{d}\varepsilon,\qquad \pm\ln\big(1\pm e^{-\alpha-\beta\varepsilon}\big)=\sum_{n=1}^\infty\frac{(\mp1)^{n-1}}{n}\big(e^{-\alpha-\beta\varepsilon}\big)^n,
$$

$$
\begin{aligned} \ln\Xi&=g_s\frac S{h^2}2\pi m\sum_{n=1}^\infty\frac{(\mp1)^{n-1}}{n}(e^{-\alpha})^n\int_0^\infty(e^{-\beta\varepsilon})^n\mathrm{d}\varepsilon =g_s\frac S{h^2}\frac{2\pi m}\beta\sum_{n=1}^\infty\frac{(\mp1)^{n-1}}{n^2}(e^{-\alpha})^n\\ &=g_s\frac S{\lambda_T^2}g^\mp_2(e^{-\alpha}). \end{aligned}
$$

粒子数：

$$
\bar N=-\frac{\partial}{\partial\alpha}\ln\Xi=g_s\frac S{\lambda_T^2}e^{-\alpha}\frac{\mathrm{d}}{\mathrm{d}(e^{-\alpha})}g^\mp_2(e^{-\alpha}) =g_s\frac S{\lambda_T^2}g^\mp_1(e^{-\alpha})=g_s\frac S{\lambda_T^2}\big(\pm\ln(1\pm e^{-\alpha})\big),
$$

$$
\frac{n\lambda_T^2}{g_s}=g^\mp_1(e^{-\alpha})=\pm\ln(1\pm e^{-\alpha}).
$$

对 Bose 子取 $-$：$-\ln(1-e^{-\alpha})$，$e^{-\alpha}\to1$ 时无上限 $\Rightarrow$ 无 BEC。

$$
p=\frac1\beta\frac{\partial}{\partial S}\ln\Xi=\frac{\ln\Xi}{\beta S},\qquad S=k\Big(\ln\Xi-\alpha\frac{\partial}{\partial\alpha}\ln\Xi-\beta\frac{\partial}{\partial\beta}\ln\Xi\Big).
$$

### BEC

Bose 气体的化学势：

$$
a_i=\frac{g_i}{e^{\beta(\varepsilon_i-\mu)}-1},\qquad a_i\ge0\ \Rightarrow\ \varepsilon_i\ge\mu;\qquad \text{取}\ \varepsilon_0=0\ \Rightarrow\ \mu\le0 .
$$

$$
N=\sum a_i=\sum\frac{g_i}{e^{\beta(\varepsilon_i-\mu)}-1}.
$$

$N$ 恒定：$T\searrow$，$\beta\nearrow$，$\mu\nearrow$ $\Rightarrow$ $\dfrac{\partial\mu}{\partial T}<0$。

$T\to T_c$ s.t. $\mu=0$。

![图 4](/posts/statistical-mechanics-crash-notes/fig_4.png)

$$
N=\int_0^\infty g(\varepsilon)\,\mathrm{d}\varepsilon\,\frac1{e^{\varepsilon/kT_c}-1}=CV(k_BT_c)^{3/2}\underbrace{\int_0^\infty\mathrm{d}x\,\frac{\sqrt x}{e^x-1}}_{\Gamma(\frac32)\times\zeta(\frac32)=\frac12\Gamma(\frac12)\times2.612=\frac{\sqrt\pi}2\times2.612},
$$

$$
\zeta(s)=\sum\frac1{n^s}=\prod_p(1-p^{-s})^{-1},\qquad \int_0^\infty\mathrm{d}x\,\frac{x^{n-1}}{e^x-1}=\Gamma(n)\zeta(n),
$$

> **【BEC 临界温度】**
> 
> $$C=g_s\frac{2\pi(2m)^{3/2}}{h^3}\ \Rightarrow\ T_c=\frac{h^2}{2\pi mk_B}\Big(\frac n{2.612\,g_s}\Big)^{2/3}.$$
>

对于 2D / 1D：

$$
N=CV(k_BT_c)^{d/2}\int_0^\infty\mathrm{d}x\,\frac{x^{\frac d2-1}}{e^x-1}=CV(k_BT_c)^{d/2}\,\Gamma\Big(\frac d2\Big)\zeta\Big(\frac d2\Big),
$$

$d=2$：$\zeta(1)=1+\frac12+\frac13+\cdots\to\infty$，$T_c\to0$。

### 基态的宏观占据数

$T< T_c$ 时，$\varepsilon_0$ 态有宏观占据。从而

$$
N=N_0+N_{i\neq0}=N_0+\int_0^\infty g(\varepsilon)\,\mathrm{d}\varepsilon\,\frac1{e^{\varepsilon/kT}-1}=N_0+N\Big(\frac T{T_c}\Big)^{3/2},
$$

> **【凝聚粒子数】**
> 
> $$N_0=N\Big(1-\Big(\frac T{T_c}\Big)^{3/2}\Big)\qquad\text{凝聚在 }\vec{p}=0\text{ 态}.$$
>

### BEC 的宏观性质

**$\vec{p}=0$ 粒子.** $\varepsilon_0=0\Rightarrow U_0=0$，$\dfrac{\mathrm{d}\varepsilon_0}{\mathrm{d}V}=0\Rightarrow$ 对压强无贡献；

$$
G=N\mu=0=U+pV-ST,\qquad S=\frac1T(U+pV)=0 .
$$

$\varepsilon=0$ 的粒子起到粒子源的作用。

**$|\vec{p}|>0$ 粒子.**

$$
\begin{aligned} \ln\Xi&=-\sum_ig_i\ln\big(1-e^{-\beta\varepsilon_i}\big)=-\int g(\varepsilon)\,\mathrm{d}\varepsilon\,\ln\big(1-e^{-\beta\varepsilon}\big) =-CV\int_0^\infty\mathrm{d}\varepsilon\,\sqrt\varepsilon\,\ln\big(1-e^{-\beta\varepsilon}\big)\\ &=-CV\Big(\frac23\varepsilon^{3/2}\ln\big(1-e^{-\beta\varepsilon}\big)\Big|-\frac23\int_0^\infty\frac{\beta\varepsilon^{3/2}}{e^{\beta\varepsilon}-1}\mathrm{d}\varepsilon\Big) =\frac23CV\beta^{-3/2}\int_0^\infty\frac{x^{3/2}\mathrm{d}x}{e^x-1}\\ &=\frac23CV\beta^{-3/2}\,\Gamma\Big(\frac52\Big)\zeta\Big(\frac52\Big)=\frac23CV\beta^{-3/2}\,\frac34\sqrt\pi\times1.341, \end{aligned}
$$

$$
U=-\frac{\partial}{\partial\beta}\ln\Xi=CV\beta^{-5/2}\times\frac{3\sqrt\pi}4\times1.341\ \propto\ m^{3/2}g_sVT^{5/2},\qquad C=g_s\frac{2\pi(2m)^{3/2}}{h^3}.
$$

压强

$$
p=\frac1\beta\frac{\partial}{\partial V}\ln\Xi=\frac23\frac UV\ \propto\ m^{3/2}g_sT^{5/2}\qquad\text{（与 }V\text{ 无关）},
$$

$$
S=k(\ln\Xi+\alpha N+\beta E)=k(\ln\Xi+\beta E)=\frac53k_BCV\beta^{-3/2}\times\frac{3\sqrt\pi}4\times1.341\ \propto\ m^{3/2}g_sVT^{3/2},
$$

$$
C_V=\frac{\partial U}{\partial T}=1.926\,Nk_B\Big(\frac T{T_c}\Big)^{3/2}.
$$

**BEC 讨论.** $T\to0$：$U\to0$，$p\to0$，$S\to0$。

![图 5](/posts/statistical-mechanics-crash-notes/fig_5.png)

半经典极限：$pV=NkT$；BEC：$p\propto T^{5/2}$，$p$ 不依赖于 $V$。

**$V_c$：凝聚体积.** 固定 $T$，求 $V_c$；$V< V_c$ 时 $\mu\to0$。类似计算：

$$
\begin{aligned} N&=\int g(\varepsilon)\,\mathrm{d}\varepsilon\,\frac1{e^{\beta\varepsilon}-1}=\frac{2\pi(2m)^{3/2}}{h^3}V_c\int_0^\infty\frac{\sqrt\varepsilon\,\mathrm{d}\varepsilon}{e^{\beta\varepsilon}-1} =\frac{2\pi(2m/\beta)^{3/2}}{h^3}V_c\,\Gamma\Big(\frac32\Big)\zeta\Big(\frac32\Big)\\ &=\big(2\pi m/\beta h^2\big)^{3/2}V_c\times2.612=\Big(\frac{2\pi mkT}{h^2}\Big)^{3/2}V_c\times2.612, \end{aligned}
$$

$$
V_c=\frac1{\zeta(\frac32)}N\lambda_T^3 .
$$

**液 He 的 $\lambda$ 相变.** 相互作用强，$C_V$ 峰值无限高。

### 光子气体

$\underline{\varepsilon=h\nu=pc}$，光子数不守恒，$\alpha=0\Rightarrow\mu=0$。

$$
\begin{gathered} g(\varepsilon)\,\mathrm{d}\varepsilon=g_s\frac1{h^3}\int\mathrm{d}\omega=g_s\frac V{h^3}4\pi p^2\mathrm{d}p=g_s\frac V{h^3c^3}4\pi\varepsilon^2\mathrm{d}\varepsilon,\\ g(\nu)\,\mathrm{d}\nu=g(\varepsilon)\,\mathrm{d}\varepsilon=\frac{8\pi V}{h^3c^3}\varepsilon^2\mathrm{d}\varepsilon=\frac{8\pi V}{c^3}\nu^2\mathrm{d}\nu . \end{gathered}
$$

光子数：

$$
N=\int g(\nu)\,\mathrm{d}\nu\,\frac1{e^{\beta h\nu}-1}=\frac{8\pi V}{c^3}\int_0^\infty\frac{\nu^2\mathrm{d}\nu}{e^{\beta h\nu}-1}=\int n(\nu)\,\mathrm{d}\nu =\frac{8\pi V}{c^3}\Big(\frac{kT}h\Big)^3\Gamma(3)\zeta(3).
$$

能量

$$
E=\int U(\nu)\,\mathrm{d}\nu,\qquad U(\nu)\,\mathrm{d}\nu=\frac{8\pi V}{c^3}\frac{h\nu^3\mathrm{d}\nu}{e^{\beta h\nu}-1}.
$$

- 低 $\nu$ 高 $T$ 极限：$e^{\beta h\nu}-1\approx\beta h\nu\Rightarrow U(\nu)\,\mathrm{d}\nu=8\pi Vc^{-3}kT\nu^2\mathrm{d}\nu$， **瑞利–金斯律**（Rayleigh–Jeans law）；**紫外灾难**。

- 高 $\nu$ 低 $T$ 极限：$U(\nu)=8\pi Vc^{-3}h\nu^3e^{-\beta h\nu}$。

$$
U=Vu,\qquad u=\frac{8\pi}{h^3c^3}k^4T^4\int_0^\infty\frac{x^3}{e^x-1}=\frac{8\pi}{h^3c^3}k^4T^4\underbrace{\Gamma(4)}_{3!}\underbrace{\zeta(4)}_{\pi^4/90}.
$$

辐射通量密度：

> **【辐射通量密度】**
> 
> $$J=\frac c4u=\sigma T^4,\qquad \sigma=\frac{2\pi^5k^4}{15h^3c^2}.$$
>

### 光子气体热力学

$$
\begin{aligned} \ln\Xi&=-\sum_ig_i\ln\big(1-e^{-\beta\varepsilon_i}\big)=-\int_0^\infty g(\varepsilon)\,\mathrm{d}\varepsilon\,\ln\big(1-e^{-\beta\varepsilon}\big) =-\int_0^\infty\frac{8\pi V}{h^3c^3}\varepsilon^2\mathrm{d}\varepsilon\,\ln\big(1-e^{-\beta\varepsilon}\big)\\ &=\int_0^\infty\frac{8\pi V}{3h^3c^3}\frac{\beta\varepsilon^3\mathrm{d}\varepsilon}{e^{\beta\varepsilon}-1} =\frac{8\pi V}{3h^3c^3}\beta^{-3}\underbrace{\int_0^\infty\frac{x^3\mathrm{d}x}{e^x-1}}_{\Gamma(4)\zeta(4)=6\cdot\frac{\pi^4}{90}}=\frac{8\pi^5V}{45h^3c^3}\beta^{-3}, \end{aligned}
$$

$$
U=-\frac{\partial}{\partial\beta}\ln\Xi=\frac{8\pi^5V}{15h^3c^3}\beta^{-4},\qquad p=\frac1\beta\frac{\partial}{\partial V}\ln\Xi=\frac13u,
$$

$$
S=k\Big(\ln\Xi-\beta\frac{\partial}{\partial\beta}\ln\Xi\Big)=4k\ln\Xi=\frac43bVT^3 .
$$

### 声子气体：Debye 模型

（重新考虑长波部分。）

$$
a_i=\frac{g_i}{e^{\beta h\nu_i}-1},\qquad \varepsilon_n=\underbrace{(n}_{\text{{视为声子数}}}+\tfrac12)\hbar\omega .
$$

2 种振动模式：横波 $v_t$，纵波 $v_l$。

$$
\varepsilon=\hbar\omega,\quad p=\hbar k=\frac{2\pi\hbar}\lambda,\quad \lambda=\frac{2\pi v}\omega\ \to\ \varepsilon=vp,\quad p=\frac{\hbar\omega}v .
$$

$\mathrm{d}\omega$ 中

$$
\begin{aligned} \text{纵波声子状态数}&=h^{-3}\mathrm{d}\omega=4\pi Vh^{-3}p_l^2\mathrm{d}p_l=\frac V{2\pi^2}\frac1{v_l^3}\omega^2\mathrm{d}\omega,\\ \text{横波声子状态数}&=h^{-3}\mathrm{d}\omega=\frac V{\pi^2}\frac1{v_t^3}\omega^2\mathrm{d}\omega . \end{aligned}
$$

从而令

$$
B=\frac V{2\pi^2}\big(v_l^{-3}+2v_t^{-3}\big),\qquad g(\omega)\,\mathrm{d}\omega=B\omega^2\mathrm{d}\omega,
$$

$$
\underbrace{\int_0^{\omega_D}\mathrm{d}\omega\,g(\omega)=3N}_{\text{总自由度（声子模式数守恒）$\to$ 给定 $\omega_D$ 上限}}=\int_0^{\omega_D}B\omega^2\mathrm{d}\omega=\frac13B\omega_D^3 ,
$$

> **【Debye 态密度】**
> 
> $$g(\omega)=9N\omega^2/\omega_D^3,\qquad 0\le\omega\le\omega_D .$$
>

$\omega_D\Leftrightarrow\lambda\sim\big(\frac{4\pi V}{3N}\big)^{1/3}\sim\big(\frac VN\big)^{1/3}$，合理。

声子数 $N=\displaystyle\int_0^{\omega_D}g(\omega)\,\mathrm{d}\omega\,\frac1{e^{\beta\hbar\omega}-1}$。

内能

$$
\begin{aligned} U&=U_0+U_{ph}=U_0+\int_0^{\omega_D}\hbar\omega\,g(\omega)\,\mathrm{d}\omega\,\frac1{e^{\beta\hbar\omega}-1} =U_0+\frac{9N}{\omega_D^3}\int_0^{\omega_D}\frac{\hbar\omega^3\mathrm{d}\omega}{e^{\beta\hbar\omega}-1}\\ &=U_0+\frac{9N}{\hbar^3\omega_D^3}\beta^{-4}\int_0^{\beta\hbar\omega_D}\frac{x^3\mathrm{d}x}{e^x-1}. \end{aligned}
$$

比热（$\beta=\frac1{kT}$，$\frac{\partial\beta}{\partial T}=-\frac1{kT^2}=-\frac k{(kT)^2}=-\beta^2k$）：

$$
C_V=\Big(\frac{\partial U}{\partial T}\Big)_V=\frac{9Nk}{\omega_D^3}\beta^2\int_0^{\omega_D}\frac{\hbar^2\omega^4\mathrm{d}\omega}{(e^{\beta\hbar\omega}-1)^2}e^{\beta\hbar\omega} =3Nk\frac3{y_D^3}\int_0^{y_D}\mathrm{d}x\,\frac{x^4e^x}{(e^x-1)^2}.
$$

Debye 温度 $\theta_D=\dfrac{\hbar\omega_D}k\sim200\,\text{K}$（$10^2\sim10^3\,\text{K}$）。

$$
\int_0^{y_D}\frac{x^4e^x\mathrm{d}x}{(e^x-1)^2}=-\int x^4\,\mathrm{d}\Big(\frac1{e^x-1}\Big)=-\frac{y_D^4}{e^{y_D}-1}+\int_0^{y_D}\frac{4x^3\mathrm{d}x}{e^x-1},
$$

> **【Debye 比热】**
> 
> $$C_V=3Nk_B\Big[4D(y_D)-\frac{3y_D}{e^{y_D}-1}\Big],\qquad D(y_D)=\frac3{y_D^3}\int_0^{y_D}\mathrm{d}x\,\frac{x^3}{e^x-1}.$$
>

内能

$$
U=U_0+\frac{9N\hbar}{\omega_D^3}\int_0^{\omega_D}\omega^3\mathrm{d}\omega\,\big(e^{\beta\hbar\omega}-1\big)^{-1}=U_0+3NkT\,D(y_D).
$$

两种极限 ：

- 高温 $y_D=\dfrac{\theta_D}T\ll1$：$D(y_D)\to1$，$\dfrac{3y_D}{e^{y_D}-1}\to3$，$C_V\to3Nk$；

- 低温 $y_D\gg1$：$D(y_D)\to\dfrac3{y_D^3}\Gamma(4)\zeta(4)=\dfrac{\pi^4}{5y_D^3}$，$\dfrac{3y_D}{e^{y_D}-1}\to0$，

$$
C_V\to3Nk_B\frac{4\pi^4}{5y_D^3}=\frac{12\pi^4}5Nk_B\Big(\frac T{\theta_D}\Big)^3 .
$$

1.  固体中原子作用强，不能直接用近独立粒子统计；$T$ 较小时简谐成立。

2.  声子为**准粒子**（quasiparticle）（有特定的色散关系），仅存在于固体中。

3.  实际固体比热：Debye $\to$ 分子间振动，**声频**；Einstein $\to$ 分子内振动，**光频**。

### Fermi 统计行为

$$
g(\varepsilon)\,\mathrm{d}\varepsilon=g_s\frac{2\pi V}{h^3}(2m)^{3/2}\sqrt\varepsilon\,\mathrm{d}\varepsilon .
$$

**0 温 Fermi 气体.**

$$
N=\int_0^{E_F}g(\varepsilon)\,\mathrm{d}\varepsilon=\frac23g_s\frac{2\pi V}{h^3}(2m)^{3/2}E_F^{3/2},\qquad \varepsilon_F=\Big(\frac{3h^3n}{4g_s\pi(2m)^{3/2}}\Big)^{2/3}=\frac{h^2}{2m}\Big(\frac{3n}{4g_s\pi}\Big)^{2/3},
$$

$$
U_0=\int_0^{E_F}\varepsilon g(\varepsilon)\,\mathrm{d}\varepsilon=\frac25g_s\frac{2\pi V}{h^3}(2m)^{3/2}E_F^{5/2}=\frac35NE_F,
$$

平均能量：

$$
\bar\varepsilon_0=\frac35E_F,\qquad E_F=\tfrac12mv_F^2,\qquad v_F\sim10^6\,\text{m/s},\quad\varepsilon_F\sim1\,\text{eV},
$$

$$
F=U-TS,\quad F_0=U_0;\qquad p_0=-\Big(\frac{\partial F}{\partial V}\Big)_T=-\frac{\partial U_0}{\partial V}=-\frac{\mathrm{d}\varepsilon_F}{\mathrm{d}V}\frac{\mathrm{d}U_0}{\mathrm{d}\varepsilon_F}=\frac{2U_0}{3V},\qquad p_0\sim10^4\,\text{atm},
$$

$$
S=k\ln\Omega_F=0 .
$$

**低温情形.**

$$
N=\int g(\varepsilon)\,\mathrm{d}\varepsilon\,\frac1{e^{\beta(\varepsilon-\mu)}+1}=CV\int_0^\infty\frac{\sqrt\varepsilon\,\mathrm{d}\varepsilon}{e^{\beta(\varepsilon-\mu)}+1},\qquad C=g_s\frac{2\pi(2m)^{3/2}}{h^3},
$$

$$
U=\int g(\varepsilon)\,\varepsilon\,\mathrm{d}\varepsilon\,\frac1{e^{\beta(\varepsilon-\mu)}+1}=CV\int_0^\infty\frac{\varepsilon^{3/2}\mathrm{d}\varepsilon}{e^{\beta(\varepsilon-\mu)}+1}.
$$

由于 $f(\varepsilon)$ 十分接近阶跃函数，用分部积分：

$$
\int_0^\infty\varepsilon^l\mathrm{d}\varepsilon\,f(\varepsilon)=\frac1{l+1}\varepsilon^{l+1}f(\varepsilon)\Big|_0^\infty-\int_0^\infty\frac{\varepsilon^{l+1}}{l+1}\frac{\mathrm{d}f}{\mathrm{d}\varepsilon}\mathrm{d}\varepsilon \approx\int_0^\infty\frac{\varepsilon^{l+1}}{l+1}\,{\delta(\varepsilon-\mu)}\,\mathrm{d}\varepsilon .
$$

将 $\frac{\varepsilon^{l+1}}{l+1}$ 在 $\mu$ 附近展开（严格相等）：

$$
v(\varepsilon)=\frac{\varepsilon^{l+1}}{l+1},\qquad \int_0^\infty\varepsilon^l\mathrm{d}\varepsilon\,f(\varepsilon)=-\sum_{n=0}^\infty\frac{v^{(n)}(\mu)}{n!}\int_0^\infty f'(\varepsilon)(\varepsilon-\mu)^n\mathrm{d}\varepsilon .
$$

$$
\eta=\beta(\varepsilon-\mu),\qquad f(\varepsilon)=\frac1{e^\eta+1},\qquad f'(\varepsilon)=-\beta\frac{e^\eta}{(e^\eta+1)^2},
$$

$$
\int_0^\infty f'(\varepsilon)(\varepsilon-\mu)^n\mathrm{d}\varepsilon=\beta^{-n}\int_{{-\beta\mu}}^\infty-\frac{e^\eta\eta^n}{(e^\eta+1)^2}\mathrm{d}\eta .
$$

从而（$v(\varepsilon)=\frac{\varepsilon^{l+1}}{l+1}$，$v^{(1)}(\varepsilon)=\varepsilon^l$，$v^{(2)}(\varepsilon)=l\varepsilon^{l-1}$）

$$
\int_0^\infty\varepsilon^l\mathrm{d}\varepsilon\,f(\varepsilon)=\sum_{n=0}^\infty\frac{v^{(n)}(\mu)}{n!}\beta^{-n}\int_{-\infty}^\infty\frac{e^\eta\eta^n\mathrm{d}\eta}{(e^\eta+1)^2} \approx\Big(\frac{\mu^{l+1}}{l+1}\times1+\frac{l\mu^{l-1}}{2!}\beta^{-2}\times\frac{\pi^2}3+\cdots\Big).
$$

低温下积分下限 $-\beta\mu\to-\infty$；仅有偶数项非零。

从而

$$
\begin{aligned} N&=CV\int_0^\infty\varepsilon^{1/2}\mathrm{d}\varepsilon\,f(\varepsilon)=CV\times\Big(\frac23\mu^{3/2}+\frac14\mu^{-1/2}(kT)^2\times\frac{\pi^2}3+\cdots\Big)\\ &=\frac23CV\mu^{3/2}\Big(1+\frac{\pi^2}8\Big(\frac{kT}\mu\Big)^2+\cdots\Big). \end{aligned}
$$

Then

> **【低温化学势】**
> 
> $$\mu=\Big(\frac{3n}{2C}\Big)^{2/3}\Big(1+\frac{\pi^2}8\Big(\frac{kT}\mu\Big)^2+\cdots\Big)^{-2/3}\approx E_F\Big(1-\frac{\pi^2}{12}\Big(\frac{kT}{E_F}\Big)^2+\cdots\Big).$$
>

$$
\begin{aligned} U&=CV\int_0^\infty\varepsilon^{3/2}f(\varepsilon)\,\mathrm{d}\varepsilon=CV\sum_{n=0}^\infty\frac{v^{(n)}(\mu)}{n!}\beta^{-n}\int_{-\infty}^{+\infty}\frac{e^\eta\eta^n\mathrm{d}\eta}{(e^\eta+1)^2}\\ &=CV\Big(\frac25\mu^{5/2}+\frac{\frac32\mu^{1/2}}{2!}\beta^{-2}\frac{\pi^2}3+\cdots\Big)\\ &=\frac25CV\mu^{5/2}\Big(1+\frac58\pi^2\Big(\frac{kT}\mu\Big)^2+\cdots\Big)\\ &=\frac25CVE_F^{5/2}\Big(1-\frac{\pi^2}{12}\Big(\frac{kT}{E_F}\Big)^2+\cdots\Big)^{5/2}\Big(1+\frac58\pi^2\Big(\frac{kT}{E_F}\Big)^2\Big(1-\frac{\pi^2}{12}\Big(\frac{kT}{E_F}\Big)^2+\cdots\Big)^{-2}+\cdots\Big)\\ &=\frac25CVE_F^{5/2}\Big(1+\Big(-\frac5{24}\pi^2+\frac58\pi^2\Big)\Big(\frac{kT}{E_F}\Big)^2+\cdots\Big)\\ &=\frac25CVE_F^{5/2}\Big(1+\frac5{12}\pi^2\Big(\frac{kT}{E_F}\Big)^2\Big), \end{aligned}
$$

> **【电子气比热：线性热容】**
> 
> $$C_V=\frac{\partial U}{\partial T}=\frac25CVE_F^{5/2}\times\frac56\pi^2\Big(\frac{kT}{E_F}\Big)^2\frac1T=\frac{\pi^2}2Nk\Big(\frac{kT}{\mu_0}\Big).$$
>

$$
\ln\Xi=\sum_ig_i\ln\big(1+e^{-\alpha-\beta\varepsilon_i}\big)=\int_0^\infty g(\varepsilon)\,\mathrm{d}\varepsilon\,\ln\big(1+e^{-\alpha-\beta\varepsilon}\big)=\beta^{-3/2}\times\cdots
$$

$\Rightarrow\ln\Xi=\frac23\beta U$：$-\frac{\partial}{\partial\beta}\ln\Xi=U=\frac32\frac{\ln\Xi}\beta$。

$$
\ln\Xi=\frac23\beta U=\frac4{15}CV\beta\mu^{5/2}\Big(1+\frac{5\pi^2}8\Big(\frac{kT}\mu\Big)^2+\cdots\Big),
$$

压强

$$
\begin{aligned} p&=\frac1\beta\frac{\partial}{\partial V}\ln\Xi=\frac4{15}C\mu^{5/2}\Big(1+\frac{5\pi^2}8\Big(\frac{kT}\mu\Big)^2+\cdots\Big)\\ &=\frac4{15}CE_F^{5/2}\Big(1-\frac{\pi^2}{12}\Big(\frac{kT}{E_F}\Big)^2+\cdots\Big)^{5/2}\Big(1+\frac{5\pi^2}8\Big(\frac{kT}\mu\Big)^2+\cdots\Big)\\ &=p_0\Big(1+\Big(-\frac5{24}\pi^2+\frac{5\pi^2}8\Big)\Big(\frac T{T_F}\Big)^2+\cdots\Big)=p_0\Big(1+\frac5{12}\pi^2\Big(\frac T{T_F}\Big)^2+\cdots\Big), \end{aligned}
$$

$$
S=k\Big(\ln\Xi-\alpha\frac{\partial}{\partial\alpha}\ln\Xi-\beta\frac{\partial}{\partial\beta}\ln\Xi\Big),\qquad G=U+pV-TS=N\mu,
$$

自由能与熵：

$$
F=U-TS=\underline{N\mu-pV},\qquad S=-\Big(\frac{\partial F}{\partial T}\Big)_{V,N}=\ \cdots
$$

**化学势变化.**

- $T=0$：$\mu=\mu_0>0$；

- $T>0$ 增大：$\mu$ 减小，$\propto(T/T_F)^2$；

- $T\gg T_F$：$\mu<0$。

**金属热容.**

$$
C_V\ \begin{cases}\sim\alpha T+\beta T^3 & \text{低温}\\ \sim Nk_B & \text{高温}\end{cases}\qquad \frac CT\sim T^2
$$

$$
C_V^e=\frac32Nk\Big(\frac{\pi^2}3\frac T{T_F}\Big),\qquad C_V^v=3Nk\frac{4\pi^4}5\Big(\frac T{\theta_D}\Big)^3,\qquad \text{Cu：}\theta_D=300\,\text{K},\ T_F=8\times10^4\,\text{K}.
$$

### 相对论电子气

$\varepsilon=cp$，则

$$
g(\varepsilon)\,\mathrm{d}\varepsilon=g_s\int_{\mathrm{d}\varepsilon}\frac{\mathrm{d}\omega}{h^3}=2\cdot\frac V{h^3}4\pi p^2\mathrm{d}p=\frac{8\pi V}{h^3c^3}\varepsilon^2\mathrm{d}\varepsilon,
$$

$$
N=\int_0^{\varepsilon_F}g(\varepsilon)\,\mathrm{d}\varepsilon=\frac{8\pi V}{(hc)^3}\frac13\varepsilon_F^3\ \Rightarrow\ \Big(\frac{3n(hc)^3}{8\pi}\Big)^{1/3}=\varepsilon_F=\Big(\frac{3n}{8\pi}\Big)^{1/3}hc .
$$

**低温情形.**

$$
\begin{aligned} N&=\int_0^\infty g(\varepsilon)\,\mathrm{d}\varepsilon\,f(\varepsilon)=\Omega(\varepsilon)f(\varepsilon)\Big|_0^\infty-\int_0^\infty\Omega(\varepsilon)f'(\varepsilon)\,\mathrm{d}\varepsilon =-\sum_{n=0}^\infty\frac{\Omega^{(n)}(\mu)}{n!}\int_0^\infty f'(\varepsilon)(\varepsilon-\mu)^n\mathrm{d}\varepsilon, \end{aligned}
$$

$$
f'(\varepsilon)=\frac{\mathrm{d}\eta}{\mathrm{d}\varepsilon}\frac{\mathrm{d}}{\mathrm{d}\eta}\frac1{e^\eta+1}=-\frac{\beta e^\eta}{(e^\eta+1)^2},
$$

$$
\begin{aligned} N&=\sum_{n=0}^\infty\frac{\Omega^{(n)}(\mu)}{n!}\beta^{-n}\int_{\eta_0}^{+\infty}\frac{\eta^ne^\eta\mathrm{d}\eta}{(e^\eta+1)^2}\\ &=\frac{8\pi V}{(hc)^3}\Big(\frac13\mu^3+\frac{2\mu}{2!}\beta^{-2}\frac{\pi^2}3+\cdots\Big) =\frac{8\pi V}{(hc)^3}\frac13\mu^3\Big(1+\pi^2\Big(\frac{kT}\mu\Big)^2+\cdots\Big), \end{aligned}
$$

$$
\mu=hc\Big(\frac{3n}{8\pi}\Big)^{1/3}\Big(1+\pi^2\Big(\frac{kT}\mu\Big)^2+\cdots\Big)^{-1/3}=\mu_0\Big(1-\frac{\pi^2}3\Big(\frac{kT}{\mu_0}\Big)^2+\cdots\Big),
$$

$$
U=\int_0^\infty\varepsilon g(\varepsilon)\,\mathrm{d}\varepsilon\,f(\varepsilon)=\frac{8\pi V}{(hc)^3}\Big(\frac14\mu^4+\frac{3\mu^2}{2!}\beta^{-2}\times\frac{\pi^2}3+\cdots\Big) \qquad\Big(\int\varepsilon g(\varepsilon)\,\mathrm{d}\varepsilon=\Omega(\varepsilon)=\frac14\varepsilon^4\times\frac{8\pi V}{(hc)^3}\Big),
$$

$$
\begin{aligned} U&=\frac{8\pi V}{(hc)^3}\frac14\mu^4\Big(1+2\pi^2\Big(\frac{kT}\mu\Big)^2+\cdots\Big) =\frac{8\pi V}{(hc)^3}\frac14\mu_0^4\Big(1-\frac{\pi^2}3\Big(\frac{kT}{\mu_0}\Big)^2+\cdots\Big)^4\Big(1+2\pi^2\Big(\frac{kT}{\mu_0}\Big)^2+\cdots\Big)\\ &=\frac34N\mu_0\Big(1+\frac23\pi^2\Big(\frac{kT}{\mu_0}\Big)^2+\cdots\Big), \end{aligned}
$$

比热

$$
C_V=N\pi^2k\Big(\frac{kT}{\mu_0}\Big).
$$

## 2.4　正则系综的连续形式

（之前研究大量近独立子系。）

能量准连续：

$$
\prod_i(\mathrm{d}q_i\,\mathrm{d}p_i)\ \text{中态的个数}=\frac1{h^f}\prod_i(\mathrm{d}p_i\,\mathrm{d}q_i),
$$

$$
\text{系统处于}\ \prod_i(\mathrm{d}q_i\,\mathrm{d}p_i)\ \text{的概率}=\rho(q,p)\prod_i(\mathrm{d}p_i\,\mathrm{d}q_i)=\underbrace{Z^{-1}e^{-\beta E(q,p,y)}}_{\text{正则系综}}\prod_i(\mathrm{d}p_i\,\mathrm{d}q_i).
$$

此时态能量可以有分布；**巨正则系综进一步让粒子数也有分布。**

![图 6](/posts/statistical-mechanics-crash-notes/fig_6.png)

**按能量的分布.**

$$
\Omega(E)=\int_{H\le E}\prod_i\mathrm{d}p_i\,\mathrm{d}q_i\qquad\text{（相体积）},
$$

考虑全同性：

$$
\Omega(E)=\frac1{N!}\frac1{h^f}\int_{H\le E}\prod_i\mathrm{d}p_i\,\mathrm{d}q_i\qquad\text{（含状态数）},\qquad\text{{对整个系统而言}}.
$$

$E\sim E+\mathrm{d}E$ 的状态数与几率：

$$
\Gamma(E)\,\mathrm{d}E=\mathrm{d}\Omega(E)=\underbrace{\frac1{N!}\frac1{h^f}\Omega'(E)}_{\text{相当于简并度}},\qquad \rho(E)\,\mathrm{d}E=Z^{-1}\exp(-\beta E)\,\Gamma(E)\,\mathrm{d}E .
$$

**最可几能量分布.**

$$
\rho(E)\propto\exp(-\beta E)\,\Gamma(E)
$$

$N\to\infty$ 时一般很尖锐。

![图 7](/posts/statistical-mechanics-crash-notes/fig_7.png)

## 2.5　实际气体

$$
E=\underbrace{E_{(t)}}_{\text{分子平动}}+\underbrace{E_{(i)}}_{\text{分子内部}}+\underbrace{\Phi}_{\text{分子间势}},
$$

$$
Z=\sum\rho=\frac1{N!h^{3N}}\underbrace{\int\prod_{i=1}^{3N}\mathrm{d}p_i\,\exp(-\beta E_{(t)})}_{\text{与 }V\text{ 无关}}\ \underbrace{\int\prod_{i=1}^{3N}\mathrm{d}q_i\,\exp(-\beta\Phi)}_{\text{不再为 }V^N\text{}}\cdot\underbrace{Z_{(i)}}_{\text{内部自由度相关}}.
$$

此时物态方程

$$
p=\frac1\beta\frac{\partial}{\partial V}\ln Z=\frac1\beta\frac{\partial}{\partial V}\ln Q,\qquad Q=\int\prod_{i=1}^{3N}\mathrm{d}q_i\,\exp(-\beta\Phi) .
$$

**二体作用**：

$$
\Phi=\sum_{i< j}\phi(r_{ij})\ \to\ \exp(-\beta\Phi)=\prod_{i< j}\exp(-\beta\phi_{ij}),
$$

$$
f_{ij}\equiv f(r_{ij})=\exp(-\beta\phi_{ij})-1\ \to\ \begin{cases}0,& r_{ij}\to\infty\\ -1,& r_{ij}\to0\end{cases}
$$

从而 $\exp(-\beta\Phi)=\prod_{i< j}(1+f_{ij})$。**一般有 $r\to\infty$，可将 $f_{ij}$ 视为小量展开。**

![图 8](/posts/statistical-mechanics-crash-notes/fig_8.png)

$$
\begin{aligned} Q&=\int\prod_{i=1}^{3N}\mathrm{d}q_i\prod_{i< j}(1+f_{ij}) =\int\prod_{i=1}^{3N}\mathrm{d}q_i\Big(1+\sum_{i< j}f_{ij}+\frac12\sum_{i< j}\sum_{i'< j'}f_{ij}f_{i'j'}+\cdots\Big)\\ &=V^N+\frac12N(N-1)V^{N-2}\int\mathrm{d}\vec{r}_1\,\mathrm{d}\vec{r}_2\,f(r_{12}). \end{aligned}
$$

引入质心坐标 $\vec{R}$ 与相对坐标 $\vec{r}=\vec{r}_{ij}$： $\int\mathrm{d}\vec{r}_1\,\mathrm{d}\vec{r}_2\,f(r_{12})=\int\mathrm{d}\vec{R}\,\mathrm{d}\vec{r}\,f(\vec{r})$，$\int\mathrm{d}\vec{R}\to V$；3D：$\int\mathrm{d}\vec{r}\,f(\vec{r})=\int_0^\infty4\pi r^2\mathrm{d}r\,f(r)$。

从而

$$
Q=V^N+\frac12N(N-1)V^{N-1}\underbrace{\int_0^\infty\mathrm{d}r\,4\pi r^2\big(e^{-\beta\phi(r)}-1\big)}_{\equiv\,-2a_2(T)},\qquad\text{}a_2\text{：第二 Virial 系数},
$$

$$
Q=V^N\Big(1-\frac{N^2}Va_2(T)\Big),\qquad \ln Q=N\ln V+\ln\Big(1-\frac{N^2}Va_2(T)\Big)\approx N\ln V-\frac{N^2}Va_2(T) .
$$

从而

$$
p=\frac1\beta\frac{\partial}{\partial V}\ln Q=\frac1\beta\Big[\frac NV+\frac{N^2}{V^2}a_2(T)\Big],\qquad \frac{pv}{kT}=1+\frac{a_2(T)}v .
$$

$$
a_2(T)=-\frac12\int_0^\infty4\pi r^2\mathrm{d}r\,\big[e^{-\beta\phi(r)}-1\big]
$$

$$
=\underbrace{-\frac12\int_0^{r_0}4\pi r^2\mathrm{d}r\,(-1)}_{b}\ \underbrace{-\frac12\int_{r_0}^\infty4\pi r^2\big(e^{\beta\phi_0(r_0/r)^n}-1\big)}_{-a(T)/kT}
$$

![图 9](/posts/statistical-mechanics-crash-notes/fig_9.png)

$$
{\frac{pv}{kT}=1+\frac bv-\frac{a(T)}{kTv}\approx\frac1{1-\frac bv}-\frac{a(T)}{kTv}},
$$

$$
\Big(\frac{pv}{kT}+\frac{a(T)}{kTv}\Big)=\frac1{1-\frac bv},
$$

> **【van der Waals 方程】**
> 
> $$\Big(p+\frac{a(T)}{v^2}\Big)(v-b)=kT$$
>

## 2.6　广义能均分定理

（在满足能量准连续的近似下。）

> **【广义能均分定理】**
>
> 设 $\xi$ 为 $E(p,q,y)$ 中某一个广义坐标或广义动量，且当 $\xi\to\pm\infty$（上下限）时 $E\to\infty$，则
> 
> $$\overline{\xi_i\frac{\partial E}{\partial\xi_i}}=kT .$$
>

$$
\overline{\xi\frac{\partial E}{\partial\xi}}=\frac{\int\prod(\mathrm{d}q_i\,\mathrm{d}p_i)\,\xi\frac{\partial E}{\partial\xi}\exp(-\beta E)}{\int\prod(\mathrm{d}q_i\,\mathrm{d}p_i)\exp(-\beta E)},
$$

$$
\text{分子}=\int\Big(\prod_{i\neq\xi}\mathrm{d}q_i\,\mathrm{d}p_i\Big)\int\mathrm{d}\xi\,\xi\frac{\partial E}{\partial\xi}\exp(-\beta E),
$$

$\displaystyle\int\mathrm{d}\xi\,\xi\frac{\partial E}{\partial\xi}e^{-\beta E}=-\frac1\beta\int\xi\,\mathrm{d}\big(e^{-\beta E}\big)=-\frac1\beta\Big(\xi e^{-\beta E}\Big|-\int e^{-\beta E}\mathrm{d}\xi\Big)$，

$$
\overline{\xi\frac{\partial E}{\partial\xi}}=\frac1\beta=kT .
$$

## 2.7　巨正则系综的应用

$$
\Xi(\alpha,\beta,V)=\sum_Nq^NZ_N(\beta,N),\qquad q=e^{-\alpha},\qquad \underbrace{Z_N=\frac1{N!}z^N}_{\text{经典理想气体}} .
$$

对经典理想气体：

$$
\Xi=\sum_Nq^N\frac1{N!}z^N=e^{qz},\qquad z=\frac V{h^3}\int\mathrm{d}^3p\,e^{-\beta\varepsilon(p)}=\frac V{h^3}\int\mathrm{d}^3p\,e^{-\beta\frac{p^2}{2m}}=\frac V{h^3}\Big(\frac{2\pi m}\beta\Big)^{3/2}.
$$

从而

$$
\begin{gathered} \bar N=-\frac{\partial}{\partial\alpha}\ln\Xi=-\frac{\partial}{\partial\alpha}\Big(e^{-\alpha}\frac V{h^3}\Big(\frac{2\pi m}\beta\Big)^{3/2}\Big)=\ln\Xi,\\ E=-\frac{\partial}{\partial\beta}\ln\Xi=\frac32\frac1\beta\ln\Xi=\frac32\bar NkT,\qquad J=-kT\ln\Xi . \end{gathered}
$$

熵：

$$
\begin{aligned} S&=k\Big(\ln\Xi-\alpha\frac{\partial}{\partial\alpha}\ln\Xi-\beta\frac{\partial}{\partial\beta}\ln\Xi\Big)=k(N+\alpha N+\beta E)\\ &=k\Big(N+\alpha N+\frac32N\Big)=\frac52Nk-Nk\ln e^{-\alpha}. \end{aligned}
$$

**理想固体**（可区分振子）. 此时 $Z_N=z^N$，

$$
\Xi=\sum_Nq^Nz^N=\frac1{1-qz},\qquad z=\Big(\frac{e^{-\frac12\beta h\nu}}{1-e^{-\beta h\nu}}\Big)^3,
$$

此时

$$
\bar N=-\frac{\partial}{\partial\alpha}\ln\Xi=\frac{\partial}{\partial\alpha}\ln(1-e^{-\alpha}z)=\frac{ze^{-\alpha}}{1-e^{-\alpha}z}=\frac1{\frac{e^\alpha}z-1},
$$

以及

$$
\bar E=-\frac{\partial\ln\Xi}{\partial\beta}=\frac{\partial}{\partial\beta}\ln\Big(1-e^{-\alpha}\Big(\frac{e^{-\frac12\beta h\nu}}{1-e^{-\beta h\nu}}\Big)^3\Big).
$$

## 2.8　气体的吸附

气体分子有全同粒子半经典分布：

$$
Z=\frac1{N!}z^N,\qquad z=V\Big(\frac{2\pi m}{\beta h^2}\Big)^{3/2}.
$$

从而

$$
\begin{aligned} F&=-kT\ln Z=(U-TS)=-\frac{\partial}{\partial\beta}\ln Z-kT\Big(\ln Z-\beta\frac{\partial}{\partial\beta}\ln Z\Big)=-kT\ln Z\\ &=-kT\big(N\ln z-N(\ln N-1)\big), \end{aligned}
$$

$$
\mathrm{d}F=-S\mathrm{d}T-p\mathrm{d}V+\mu\mathrm{d}N,
$$

$$
\mu=\Big(\frac{\partial F}{\partial N}\Big)_{T,V}=-kT(\ln z-\ln N)=-kT\ln\frac zN,\qquad p=-\Big(\frac{\partial F}{\partial V}\Big)_{T,N}=NkT\frac{\partial}{\partial V}\ln z=\frac{NkT}V .
$$

**被吸附分子.**

$$
z=\sum_i\Omega_ie^{-\beta E_i},\qquad E_i=\varepsilon_{i_1}^{(1)}+\cdots+\varepsilon_{i_n}^{(n)}-N\varepsilon_0,\qquad \Omega_i=\frac{N_0!}{N!(N_0-N)!}\cdot\underbrace{\omega_{i_1}^{(1)}\omega_{i_2}^{(2)}\cdots\omega_{i_n}^{(n)}}_{\text{对应内部自由度}} .
$$

$N_0$ 个可区分位置被 $N$ 个不可区分分子占据。

![图 10](/posts/statistical-mechanics-crash-notes/fig_10.png)

$$
\begin{aligned} Z&=\frac{N_0!}{N!(N_0-N)!}\Big(\sum_i\omega_{i_1}^{(1)}e^{-\beta\varepsilon_{i_1}^{(1)}}\Big)^Ne^{N\beta\varepsilon_0}=\frac{N_0!}{N!(N_0-N)!}z_v^Ne^{N\beta\varepsilon_0},\\ \Xi&=\sum_Nq^NZ_N=\sum_Ne^{-\alpha N}\frac{N_0!}{N!(N_0-N)!}z_v^Ne^{\beta\varepsilon_0N}=\big(1+z_ve^{-\alpha}e^{\beta\varepsilon_0}\big)^{N_0},\\ \bar N&=-\frac{\partial}{\partial\alpha}\ln\Xi=N_0\frac1{1+z_v^{-1}e^\alpha e^{-\beta\varepsilon_0}} . \end{aligned}
$$

气体：$e^\alpha=\dfrac zN$，$\dfrac{\mu'}{kT}=-\ln\dfrac z{N_{\text{gas}}}$。 $\mu=\mu'$ $\Rightarrow$

> **【吸附率】**
> 
> $$\theta=\frac{\bar N}{N_0}=\frac1{1+z_v^{-1}e^\alpha e^{-\beta\varepsilon_0}} =\frac{\frac{NkT}V}{\frac{NkT}V+\frac zVe^{-\beta\varepsilon_0}z_v^{-1}kT} =\frac p{p+\big(\frac{2\pi m}{\beta h^2}\big)^{3/2}e^{-\beta\varepsilon_0}\frac{kT}{z_v}}$$
>

$\theta\ll1$

## 2.9　相变理论

- **复相系统**（multiphase system）：由 $n$ 个物理性质均匀的部分构成，每一个均匀部分称为一**相**（phase）。

- 单元复相系统：<u>化学成分相同</u>，但由<u>不同相</u>构成。

- 粒子数可变系统：开放系统。$k$ 个组元，粒子数为 $N_1,\dots,N_k$（**化学参量**）。

$G$ 为广延量 $\Rightarrow$ $G(T,p,\lambda\{N_i\})=\lambda G(T,p,\{N_i\})$，

$$
G=\sum_{i=1}^kN_i\Big(\frac{\partial G}{\partial N_i}\Big)_{T,p,N_{j\neq i}}=\sum_{i=1}^kN_i\mu_i .
$$

**摩尔吉布斯函数**：$G(T,p,n)=nG_m(T,p)$，$G_m=\Big(\dfrac{\partial G}{\partial n}\Big)_{T,p}=\mu_m=g$，$\mu_m=N_A\mu$。

$$
\mathrm{d}G=-S\mathrm{d}T+V\mathrm{d}p+\sum_i\mu_{m,i}\mathrm{d}n_i .
$$

**偏摩尔热力学函数.** 体积、能量、熵为广延量，为各组元的物质的量的一次齐函数：

$$
\begin{gathered} V=\sum n_i\Big(\frac{\partial V}{\partial n_i}\Big)_{T,p,n_{j\neq i}}\equiv\sum n_iv_i\quad\text{（$v_i$：第 $i$ 组元的偏摩尔体积）},\\ U=\sum_in_iu_i,\qquad S=\sum_in_is_i . \end{gathered}
$$

### 单元复相系的平衡条件

孤立系，两相 $\alpha$ 与 $\beta$：

$$
U_\alpha+U_\beta=\text{恒定}\ \to\ \delta U_\alpha+\delta U_\beta=0,\qquad V_\alpha+V_\beta=\text{恒定},\qquad N_\alpha+N_\beta=\text{恒定}.
$$

平衡时 $S$ 取极值：$\underline{\delta S=\delta S_\alpha+\delta S_\beta=0}$（孤立系的平衡条件）。

$$
\delta S_\alpha=\frac1{T_\alpha}(\delta U_\alpha+p_\alpha\delta V_\alpha-\mu_\alpha\delta N_\alpha),
$$

从而

$$
\delta S=\delta U_\alpha\Big(\frac1{T_\alpha}-\frac1{T_\beta}\Big)+\delta V_\alpha\Big(\frac{p_\alpha}{T_\alpha}-\frac{p_\beta}{T_\beta}\Big)-\delta N_\alpha\Big(\frac{\mu_\alpha}{T_\alpha}-\frac{\mu_\beta}{T_\beta}\Big).
$$

> **【平衡条件】**
>
> $T_\alpha=T_\beta$；热平衡条件。
>
> $p_\alpha=p_\beta$；力学平衡条件。
>
> $\mu_\alpha=\mu_\beta$；化学平衡条件。

### 多元复相系的平衡条件

$k$：组元总数；$A_i$：$i$ 组元分子式；$\nu_i$：$i$ 组元系数。

无化学反应：

$$
T_1=T_2=\cdots=T_\varphi,\qquad p_1=p_2=\cdots=p_\varphi,\qquad \mu_1^{(i)}=\mu_2^{(i)}=\cdots=\mu_\varphi^{(i)}\quad(i=1,2,\dots,k).
$$

有化学反应时，如 $2\text{H}_2+\text{O}_2=2\text{H}_2\text{O}$：

$$
2\text{H}_2\text{O}-2\text{H}_2-\text{O}_2=0,\qquad \sum_i^k\nu_iA_i=0 .
$$

**反应时，每一组元按方程式比例变化**：$\delta N_i=\nu_i\delta n$。

等温等压条件下，吉布斯函数极小，$\delta G=0$：

$$
\delta G=-S\delta T+V\delta p+\sum_i\mu_i\delta N_i=\sum_i\mu_i\delta N_i=\delta n\sum_i\nu_i\mu_i .
$$

> **【化学平衡】**
> 
> $$\sum_i\nu_i\mu_i=0\qquad\text{（{不同组元之间的平衡条件}）}$$
>

相同组元不同相之间：$\mu_1^{(i)}=\mu_2^{(i)}=\cdots$。

### 相变平衡条件

- 2 相平衡：$\mu^{\mathrm I}(T,Y)=\mu^{\mathrm{II}}(T,Y)\ \to\ Y=Y(T)$；

- 3 相平衡 $\to$ 3 相点。（外参量数为 1。）

### Gibbs 相律

$k$ 种组元、$\varphi$ 个共存相的情形。平衡条件：

$$
\begin{gathered} T_1=T_2=\cdots=T_\varphi,\qquad p_1=p_2=\cdots=p_\varphi,\\ \mu_1^{(i)}=\mu_2^{(i)}=\cdots=\mu_\varphi^{(i)}\quad(i=1,2,\dots,k),\qquad \sum x_i=\sum\frac{N_i}N=1. \end{gathered}
$$

> **【Gibbs 相律】**
> 
> $$\text{独立变量数}\ f=\underbrace{(k+1)\varphi}_{\text{变量数}}-\underbrace{(k+2)(\varphi-1)}_{\text{方程数}}=k+2-\varphi,\qquad \varphi\le k+2 .$$
>

**（$k+1$：单元系仅有 $p,T$。）**

## 2.10　Landau 相变理论

**序参量**：无序相为 0；有序相非 0，对称破缺。

**相变分类.**

$$
G=U-TS-Yy=\sum_i\mu_iN_i,\qquad \mathrm{d}G=-S\mathrm{d}T-y\mathrm{d}Y+\sum\mu_i\mathrm{d}N_i .
$$

固定 $Y,T$ 的过程（等温等压）：$\mathrm{d}G=\sum\mu_i\mathrm{d}N_i$，$\mu_i$ 必须相等。

但对导数

$$
y=-\Big(\frac{\partial G}{\partial Y}\Big)_{T,\{n_i\}},\qquad S=-\Big(\frac{\partial G}{\partial T}\Big)_{y,\{n_i\}}
$$

无限制。

- 一级微分 $\big(\frac{\partial G}{\partial Y}\big)$、$\big(\frac{\partial G}{\partial T}\big)$ 在相变点不连续：**$y,S$ 不连续，一级相变**；

- 二级微分：**二级相变**。

**pVT 系统的一级相变.** 相变潜热 $\Delta H=T\Delta S$ 非零。

![图 11](/posts/statistical-mechanics-crash-notes/fig_11.png)

**二级相变**（超导–正常相变）：

$$
\frac{C_p}T=\Big(\frac{\partial S}{\partial T}\Big)_p,
$$

则热容可以不连续。

### 临界现象和临界指数

- **临界点**（critical point）：连续相变的相变点，临界温度 $T_c$。

- **临界现象**（critical phenomena）：物质在连续相变临界点邻域的统计热力学行为。

- **临界指数（critical exponents）描述临界现象中的奇异性。**

临界指数：

$$
\text{磁化率}\quad \chi_T\equiv-\Big(\frac{\partial^2G}{\partial H^2}\Big)_T=\begin{cases}C\big(\frac T{T_c}-1\big)^{-\gamma}, & T>T_c\\[2pt] C'\big(1-\frac T{T_c}\big)^{-\gamma'}, & T< T_c\end{cases}
$$

$$
\text{比热}\quad C_H\equiv-T\Big(\frac{\partial^2G}{\partial T^2}\Big)_H=\begin{cases}A\big(\frac T{T_c}-1\big)^{-\alpha}, & T>T_c\\[2pt] A'\big(1-\frac T{T_c}\big)^{-\alpha'}, & T< T_c\end{cases}
$$

**$\alpha\to$ 比热（尖峰）；$\gamma\to$ 磁化率（尖峰）；$\beta\to$ 磁化强度；$\delta\to$ 临界点的状态方程 $M=DH^{1/\delta}$。**

$$
\text{磁化强度}\quad M_s=B\Big(1-\frac T{T_c}\Big)^\beta,\qquad \text{状态方程}\quad M=DH^{1/\delta}\quad(T=T_c).
$$

**关联函数.** $m$：序参量密度。

$$
\Gamma(\vec{r})=\langle m(\vec{r})m(0)\rangle-\langle m(\vec{r})\rangle\langle m(\vec{0})\rangle\qquad\text{（描述序参量的空间相关性）},
$$

$$
\Gamma(r)\sim r^{-p}e^{-r/\xi},\qquad p=d-2+\eta\quad\text{{（$\eta$ 描述 $r\sim0$ 的关联行为）}},
$$

$$
\xi=\begin{cases}\xi\big(T/T_c-1\big)^{-\nu}\\[2pt] \xi'\big(1-\frac T{T_c}\big)^{-\nu'}\end{cases}\qquad\text{{在临界点附近 $\xi$ 发散；$\nu$ 描述 $\xi$ 的尖峰行为。}}
$$

> **【Scaling laws】**
>
> **6 个临界指数仅有 2 个独立（还与维度 $d$ 相关）。**
> 
> $$\gamma=\nu(2-\eta),\qquad \alpha+2\beta+\gamma=2,\qquad \gamma=\beta(\delta-1),\qquad \nu d=2-\alpha .$$
>

### Landau 理论

（平均场理论，忽略 $m$ 的涨落。）

临界点序参量小：

$$
F(T)=F_0(T)+\frac12a(T)m^2+\frac14b(T)m^4 .
$$

平衡时 $F(T)$ 极小：

$$
\underbrace{m=0}_{\text{无序态}},\qquad \underbrace{m=\pm\sqrt{\frac{-a(T)}b}}_{\text{有序态}}
$$

**$T$ 降低；$T=T_c$ 时 $a(T)=0$。**

![图 12](/posts/statistical-mechanics-crash-notes/fig_12.png)

### Landau 理论的临界指数

若 $a(T)=a_0\Big(\dfrac{T-T_c}{T_c}\Big)\equiv a_0t$，则

$$
m=\begin{cases}0\\ \pm\sqrt{\dfrac{a_0}b}\,(-t)^{1/2}\end{cases}\qquad\text{磁化强度：}\beta=\tfrac12\text{}.
$$

**比热对应 $\alpha$**：$C_H\sim|T-T_c|^{-\alpha}$。

$$
F=\begin{cases}F_0\\ F_0-\dfrac{a^2}{4b}\end{cases}\qquad F'=\begin{cases}F_0'(T)\\ F_0'(T)-\dfrac{a'a}{2b}\end{cases}\qquad F''=\begin{cases}F_0''\\ F_0''-\dfrac{(a')^2}{2b}\end{cases}
$$

$$
S=-\Big(\frac{\partial F}{\partial T}\Big),\qquad C_H=-T\Big(\frac{\partial^2F}{\partial T^2}\Big),\qquad \underline{\Delta C_H=\frac{a_0^2}{2bT_c}},\qquad \alpha=0.
$$

**加入外场**（等温等压）：

$$
G(m,B)=F_0+\frac12am^2+\frac14bm^4-Bm .
$$

平衡时

$$
\frac{\partial G}{\partial m}=am+bm^3-B=0;\qquad T=T_c,\ a=0:\ B=bm^3,
$$

$$
m\sim B^{1/3},\qquad \delta=3\qquad\text{（}\delta\to\text{ 临界点的磁化）}.
$$

**磁化率.**

$$
\chi=\mu_0\Big(\frac{\partial m}{\partial B}\Big)_T=\mu_0\frac1{a+3bm^2}\ \Rightarrow
$$

因此

$$
T>T_c,\ m=0:\ \ \frac{\mu_0}a\sim|T-T_c|^{-1};\qquad T< T_c,\ m^2=-\frac ab:\ \ -\frac{\mu_0}{2a}\sim|T-T_c|^{-1};\qquad \gamma=1 .
$$

综上，Landau 平均场理论给出的临界指数：

> **【Landau 平均场临界指数】**
>
> $\alpha$：比热的发散；$C\sim|T-T_c|^{-\alpha}$；$\alpha=0$。
>
> $\beta$：自发磁化强度；$M\sim|T-T_c|^{\beta}$；$\beta=\frac12$。
>
> $\gamma$：磁化率发散；$\chi\sim|T-T_c|^{-\gamma}$；$\gamma=1$。
>
> $\delta$：$T_c$ 时的磁化；$M\sim H^{1/\delta}$；$\delta=3$。
>
> $\nu$：关联长度发散；$\xi\sim|T-T_c|^{-\nu}$。
>
> $\eta$：近程关联；$\Gamma\sim r^{-p}$，$p=d-2+\eta$。

与实验有出入，因为无涨落。

### Landau 自由能（$m^4$ 系数小于 0 时）用于解释一级相变

将 Landau 自由能展开至 $m^6$（**$c<0$ 但 $d>0$**，从而稳定）：

$$
G(T,m)=a(T)+\frac12bm^2+\frac14cm^4+\frac16dm^6 .
$$

![图 13](/posts/statistical-mechanics-crash-notes/fig_13.png)

此时平衡态对应 $\dfrac{\partial G}{\partial m}=0$。得

$$
\frac{\partial G}{\partial m}=m(b+cm^2+dm^4),
$$

得

$$
m=0\quad\text{或}\quad m^2=\frac{-c\pm\sqrt{c^2-4bd}}{2d}\qquad\text{（“$-$”对应极大，“$+$”对应极小）}.
$$

**亚稳相.** $c^2-4bd=0$ 对应极大、极小合并（拐点）。

$$
\Downarrow\qquad b=b_0(T-T_c),\qquad T^\dagger=T_c+\frac{c^2}{4b_0d}>T_c .
$$

- $T>T^\dagger$ 时仅在 $m=0$ 有极小值；

- $T=T^\dagger$ 时 $m=\pm\big(\frac{-c}{2d}\big)^{1/2}$，拐点；

- $T\le T^\dagger$ 时还有一对极小值，即 $m^2=\dfrac{(-c)+\sqrt{c^2-4bd}}{2d}$。

![图 14](/posts/statistical-mechanics-crash-notes/fig_14.png)

考虑 $m\neq0$ 对应的 $G$：

$$
\begin{aligned} G(m=0)&=a(T),\\ G(m\neq0\ \text{极小})&=a(T)+\frac12b\,\frac{(-c)+\sqrt{c^2-4bd}}{2d}\\&\quad+\frac14c\Big(\frac{(-c)+\sqrt{c^2-4bd}}{2d}\Big)^2+\frac16d\Big(\frac{(-c)+\sqrt{c^2-4bd}}{2d}\Big)^3\\ &=a(T)+\frac16m^2\Big(3b+\frac32cm^2+(-b-cm^2)\Big)\qquad(dm^4+cm^2+b=0)\\ &=a(T)+\frac1{12}m^2\,\underline{(4b+cm^2)} . \end{aligned}
$$

当 $m^2\ge\dfrac{4b}{-c}$ 时，即 $\dfrac{-c+\sqrt{c^2-4bd}}{2d}\ge\dfrac{4b}{-c}$ 时，$m^2\neq0$ 的极小值更稳定，从而 $m$ 从 $m=0\to m\neq0$ 突变。

此时

$$
\frac12bm^2+\frac14cm^4+\frac16dm^6=0,
$$

![图 15](/posts/statistical-mechanics-crash-notes/fig_15.png)

得

$$
m^2=\frac{-\frac c4\pm\sqrt{\big(\frac c4\big)^2-\frac13bd}}{\frac13d} .
$$

开始有实根出现在 $\big(\frac c4\big)^2-\frac13bd=0$。

$$
b=b_0(T-T_c)\ \Rightarrow\ T_t=T_c+\frac{3c^2}{16b_0d}< T^\dagger .
$$

此时发生相变：

$$
\underbrace{m=0}_{\text{亚稳相}}\ \longrightarrow\ \underbrace{m=\pm\Big(\frac{-3c}{4d}\Big)^{1/2}}_{\text{稳定相}} .
$$

进一步 $T< T_c$ 时，$m=0$ 变为极大值，不稳定；$m^2=\dfrac{-c+\sqrt{c^2-4bd}}{2d}$ 仍为稳定相。

### 相变潜热

$$
G=a_0\quad(T>T_t),\qquad G=a_0+\frac12b_0(T-T_c)m^2+\frac14cm^4+\frac16dm^6\quad(T< T_t),
$$

在 $T=T_t=T_c+\dfrac{3c^2}{16b_0d}$ 处展开：

$$
\begin{aligned} m^2&=\frac{-c+\sqrt{c^2-4b_0d(T-T_c)}}{2d} =-\frac c{2d}+\frac{(-c)}{4d}\sqrt{1-\frac{16b_0d(T-T_t)}{c^2}}\\ &=-\frac c{2d}+\frac{-c}{4d}\Big(1-\frac{8b_0d(T-T_t)}{c^2}\Big)\\ &=-\frac{3c}{4d}-\frac{2b_0(T-T_t)}{(-c)}=\frac{3(-c)}{4d}\Big(1-\frac{8b_0d(T-T_t)}{3c^2}\Big). \end{aligned}
$$

从而

$$
\begin{aligned} G(T< T_t)=a_0&+\frac12b_0(T-T_c)\frac{3(-c)}{4d}\Big(1-\frac{8b_0d(T-T_t)}{3c^2}\Big) +\frac14c\,\frac{9c^2}{16d^2}\Big(1-\frac{16b_0d(T-T_t)}{3c^2}\Big)\\ &+\frac16d\,\frac{27(-c)^3}{64d^3}\Big(1-\frac{24b_0d(T-T_t)}{3c^2}\Big). \end{aligned}
$$

$S=-\dfrac{\partial G}{\partial T}$（在 $T=T_t$ 处）：

$$
\begin{aligned} S_1&=-a'(T),\\ S_2&=-a'(T)-\frac12b_0\frac{3(-c)}{4d}+\frac{8b_0d}{3c^2}\frac{3(-c)}{4d}\frac12b_0\underbrace{(T_t-T_c)}_{3c^2/16b_0d} +\frac14c\frac{9c^2}{16d^2}\frac{16b_0d}{3c^2}+\frac16d\frac{27(-c)^3}{64d^3}\frac{24b_0d}{3c^2}\\ &=-a'(T)+\frac{b_0c}d\Big(\frac38-\frac83\times\frac34\times\frac12\times\frac3{16}+\frac14\times\frac9{16}\times\frac{16}3-\frac16\times\frac{27}{64}\times\frac{24}3\Big)\\ &=-a'(T)+\frac38\frac{b_0c}d . \end{aligned}
$$

相变潜热

$$
T(S_1-S_2)=T_t\frac{3b_0(-c)}{8d} .
$$

## 2.11　Ising 模型

$$
\mathcal H=-\sum_{\{ij\}}\varepsilon_{ij}S_iS_j-\mu_0\mu H\sum_iS_i .
$$

仅考虑最近邻作用：

$$
\mathcal H=-\varepsilon\sum_{\langle ij\rangle}S_iS_j-\mu_0\mu H\sum_iS_i .
$$

$\varepsilon>0$：基态为铁磁体；$\varepsilon<0$：基态为反铁磁序。

$$
Z=\sum_{S_1}\cdots\sum_{S_N}\exp\Big[-\beta\Big(-\varepsilon\sum_{\langle ij\rangle}S_iS_j-\mu_0\mu H\sum_iS_i\Big)\Big],
$$

$$
\begin{gathered} \bar E=-\frac{\partial}{\partial\beta}\ln Z,\qquad \overline{\sum_iS_i}=\frac1{\mu_0\mu}\frac1\beta\frac{\partial\ln Z}{\partial H},\\ \text{总磁矩}\ \mu\overline{\sum_iS_i}=\frac1\beta\frac{\partial}{\partial(\mu_0H)}\ln Z,\qquad \text{热容}\ C_H(H,T)=\Big(\frac{\partial E}{\partial T}\Big)_H . \end{gathered}
$$

### 平均场近似

作用于 $S_i$ 的力：

$$
\begin{aligned} -\frac{\partial E}{\partial S_i}&=\mu_0\mu H+\varepsilon\sum_{\langle ij\rangle}S_j=\mu_0\mu\Big(H+\frac\varepsilon{\mu_0\mu}\sum_{\langle ij\rangle}S_j\Big)\\ &\approx\mu_0\mu\Big(H+\frac\varepsilon{\mu_0\mu}\sum_{\langle ij\rangle}\bar S_j\Big)\qquad\text{（忽略涨落）}\\ &=\mu_0\mu\Big(H+\underbrace{\frac\varepsilon{\mu_0\mu}z\bar S_i}_{\text{平均场}}\Big). \end{aligned}
$$

从而

$$
\begin{aligned} Z&=\sum_{S_1}\cdots\sum_{S_N}e^{\beta\mu_0\mu\left(H+\frac\varepsilon{\mu_0\mu}z\bar S_i\right)\sum S_i} =\prod_i\Big(\sum_{S_i}e^{\beta\mu_0\mu\left(H+\frac{z\varepsilon}{\mu_0\mu}\bar S_i\right)S_i}\Big)\\ &=\Big[2\cosh\Big(\beta\mu_0\mu\Big(H+\frac{z\varepsilon}{\mu_0\mu}\bar S_i\Big)\Big)\Big]^N, \end{aligned}
$$

$$
\begin{aligned} M&=\frac1\beta\frac1{\mu_0}\frac{\partial}{\partial H}\ln Z=\frac N\beta\frac{\partial}{\partial(\mu_0H)}\ln z_1 =\frac N\beta\,\beta\mu\tanh\beta\mu\mu_0\Big(H+\frac{z\varepsilon}{\mu\mu_0}\bar S_i\Big)\\ &=N\mu\tanh\beta\mu\mu_0\Big(H+\frac{z\varepsilon}{\mu\mu_0}\bar S_i\Big)=N\mu\bar S_i . \end{aligned}
$$

> **【自洽方程】**
> 
> $$\bar S_i=\tanh\Big[\beta\mu\mu_0\Big(H+\frac{z\varepsilon}{\mu\mu_0}\bar S_i\Big)\Big]$$
>

### $H=0$ 时的自发磁化

$$
\bar S=\tanh[\beta z\varepsilon\bar S]\qquad\begin{cases}\beta z\varepsilon>1:&\text{有自发磁化}\\ \beta z\varepsilon<1:&\text{无自发磁化}\end{cases}
$$

对应临界温度

$$
\frac{z\varepsilon}{k_BT_c}=1,\qquad T_c=\frac{z\varepsilon}{k_B}.
$$

**比热.**

$$
\bar E=-\frac{\partial}{\partial\beta}\ln Z=-N\frac{\partial}{\partial\beta}\ln z_1,\qquad z_1=2\cosh\Big(\beta\mu_0\mu\Big(H+\frac{z\varepsilon}{\mu_0\mu}\bar S\Big)\Big)\overset{H=0}{=}2\cosh(\beta z\varepsilon\bar S),
$$

$$
\bar E=-Nz\varepsilon\bar S\tanh[\beta z\varepsilon\bar S]=-Nz\varepsilon\bar S^2 .
$$

在 $T\to T_c$ 附近：

$$
\sinh x\approx x+\frac1{3!}x^3,\qquad \cosh x\approx1+\frac1{2!}x^2,\qquad \tanh x=x\Big(1+\frac16x^2\Big)\Big(1-\frac12x^2\Big),
$$

$$
\bar S=\tanh\Big(\frac{T_c}T\bar S\Big)\approx\frac{T_c}T\bar S\Big(1-\frac13\Big(\frac{T_c}T\Big)^2\bar S^2\Big),\qquad \frac{T-T_c}{T_c}\bar S=-\frac13\Big(\frac{T_c}T\Big)^2\bar S^3,\qquad \bar S^2=3\frac{T_c-T}{T_c},
$$

$$
\bar E=\begin{cases}0, & T>T_c\\ -Nz\varepsilon\bar S^2=-3Nz\varepsilon\Big(\dfrac{T_c-T}{T_c}\Big), & T< T_c\end{cases}\qquad C_H=\begin{cases}0, & T>T_c\\ \dfrac{3Nz\varepsilon}{T_c}, & T\lesssim T_c\end{cases}
$$

![图 16](/posts/statistical-mechanics-crash-notes/fig_16.png)

则得到临界指数 $\alpha$：$C_H\sim|T-T_c|^{-\alpha}$，$\alpha=0$。

- $\beta$：$M\sim(T-T_c)^\beta$；$\bar S\sim(T-T_c)^{1/2}$，则 $\beta=\frac12$。

- $\gamma$：$\chi\sim(T-T_c)^{-\gamma}$；$\delta$：$M\sim H^{1/\delta}$，$T=T_c$。

下面考虑弱场 $H$ 情形。

$$
\begin{aligned} \bar S&=\tanh\Big(\frac{T_c}T\Big(\bar S+\frac{\mu\mu_0}{z\varepsilon}H\Big)\Big)\approx\frac{T_c}T\Big(\bar S+\frac{\mu\mu_0}{z\varepsilon}H\Big),\\ (T-T_c)\bar S&\approx T_c\frac{\mu\mu_0}{z\varepsilon}H,\qquad N\mu\bar S\approx N\frac{T_c}{T-T_c}\frac{\mu^2\mu_0}{z\varepsilon}H,\qquad \frac{\partial M}{\partial H}\approx\frac{N\mu^2\mu_0}{z\varepsilon}\frac{T_c}{T-T_c},\qquad \gamma=1 . \end{aligned}
$$

$T=T_c$ 时：

$$
\bar S=\tanh\Big(\bar S+\frac{\mu\mu_0}{z\varepsilon}H\Big)\approx\Big(\bar S+\frac{\mu\mu_0}{z\varepsilon}H\Big)-\frac13\Big(\bar S+\frac{\mu\mu_0}{z\varepsilon}H\Big)^3,
$$

$$
\frac{\mu\mu_0H}{z\varepsilon}\ll\bar S\ \Rightarrow\ \Big(3\frac{\mu\mu_0H}{z\varepsilon}\Big)^{1/3}=\bar S,\qquad M\sim H^{1/3},\qquad \delta=3 .
$$

即 $H\sim\bar S^3$，$H\ll\bar S$ 成立。

## 2.12　涨落

**粒子数涨落.** $\overline{(\Delta N)^2}=\overline{N^2}-(\bar N)^2$。

$$
\bar N=\frac{\sum_N\sum_sNe^{-\alpha N-\beta E_s}}{\sum_N\sum_se^{-\alpha N-\beta E_s}}=-\frac{\partial}{\partial\alpha}\ln\Xi,
$$

二阶矩：

$$
\overline{N^2}=\frac{\sum_N\sum_sN^2e^{-\alpha N-\beta E_s}}{\sum_N\sum_se^{-\alpha N-\beta E_s}}=\Xi^{-1}\frac{\partial^2}{\partial\alpha^2}\Xi,
$$

$$
\frac{\partial^2}{\partial\alpha^2}\ln\Xi=\Xi^{-1}\frac{\partial^2\Xi}{\partial\alpha^2}-\Xi^{-2}\Big(\frac{\partial\Xi}{\partial\alpha}\Big)^2,\qquad \overline{N^2}-\bar N^2=\Xi^{-1}\frac{\partial^2}{\partial\alpha^2}\Xi-\Big(-\frac{\partial}{\partial\alpha}\ln\Xi\Big)^2=\frac{\partial^2}{\partial\alpha^2}\ln\Xi,
$$

由 $\alpha=-\mu/kT$ 得：

> **【粒子数涨落】**
> 
> $$\overline{(\Delta N)^2}=-\Big(\frac{\partial\bar N}{\partial\alpha}\Big)_{\beta,V}=kT\Big(\frac{\partial N}{\partial\mu}\Big)_{\beta,V}$$
>

**能量涨落**（正则系综）.

$$
\bar E=Z^{-1}\sum_sE_se^{-\beta E_s}=-\frac{\partial}{\partial\beta}\ln Z,\qquad \overline{E^2}=Z^{-1}\sum_sE_s^2e^{-\beta E_s}=Z^{-1}\frac{\partial^2}{\partial\beta^2}Z,
$$

$$
\frac{\partial^2}{\partial\beta^2}\ln Z=Z^{-1}\frac{\partial^2}{\partial\beta^2}Z-Z^{-2}\Big(\frac{\partial}{\partial\beta}Z\Big)^2=\overline{E^2}-(\bar E)^2,
$$

$$
\overline{(\Delta E)^2}=\frac{\partial^2}{\partial\beta^2}\ln\Xi=-\frac{\partial T}{\partial\beta}\frac{\partial}{\partial T}(\bar E)=-\frac{\big(\frac{\partial\bar E}{\partial T}\big)_{\alpha,V}}{\underbrace{\big(\frac{\partial\beta}{\partial T}\big)}_{-1/kT^2}}=kT^2\Big(\frac{\partial\bar E}{\partial T}\Big)_{\alpha,V},
$$

$$
\frac{\overline{(\Delta E)^2}}{(\bar E)^2}=\frac{kT^2}{(\bar E)^2}\Big(\frac{\partial\bar E}{\partial T}\Big)_{\alpha,V},\qquad \Big(\frac{\partial\bar E}{\partial T}\Big)_{\alpha,V}=\Big(\frac{\partial\bar E}{\partial T}\Big)_{N,V}
$$

可测量：

> **【能量涨落】**
> 
> $$\frac{\overline{(\Delta E)^2}}{(\bar E)^2}=\frac{kT^2C_V}{(\bar E)^2}+\frac{\overline{(\Delta N)^2}}{(\bar E)^2}\Big(\frac{\partial\bar E}{\partial N}\Big)_{T,V}^2$$
>

## 参考文献

1. Nijun 老师. 统计力学（课程 PPT）.
