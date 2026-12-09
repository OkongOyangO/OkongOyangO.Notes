---
title: "🤐固体物理note(3)｜能带论、金属电子论、半导体电子论基础"
date: 2021-05-16T12:29:44+08:00
draft: false
math: true
tags: ["Solid State Physics", "Condensed Matter", "Band Theory", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 Bloch定理、近自由电子近似、紧束缚近似、赝势法、正交平面波法

要考试了要考试了要考试了要考试了要考试了要考试了要考试了要考试了要考试了

<!--more-->

没复习没复习没复习没复习没复习没复习没复习没复习没复习没复习没复习没复习

**手写原稿 PDF：**[solidstate_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_03/solidstate_03_handwritten.pdf)

**LaTeX 排版 PDF：**[solidstate_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_03/solidstate_03_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/372697426>

---

## Chap. 4　能带论

![图 1](/posts/solid-state-physics-note-3/fig_1.png)

**此前**：Drude、Lorentz 的**自由电子气模型**（free electron gas model），用唯象的弛豫时间 $\tau$ 来描述碰撞。

- 成功：解释 **Wiedemann–Franz 经验定律**（Wiedemann–Franz law）

$$
\frac{\kappa}{\sigma T}\approx\frac32\,\frac{k_B^2}{e^2},
$$

这说明金属电导和热导由同一种载流子引起。

- 困难 ①：无法解释 $n$ 很大（原子实中）自由程又很大。

- 困难 ②：无法解释自由电子对比热容贡献很小。若电子自由度也计入，$N$ 个原子、$n$ 个电子应再贡献 $\frac32nk_B$ 的“平动”热容， 但并没有！而仍是 $3Nk_B$（Dulong–Petit 定律）。

**QM 的引入** $\longrightarrow$ FD 分布取代 MB 分布，指出：

1.  比热问题：金属电子气是高度简并的，有强统计关联；简并 Fermi 电子气比热 $\ll$ 经典值 $\frac32nk_B$。

2.  电导问题：与经典类似的电导公式，但仅有 Fermi 面附近的电子参与。

**固体**：众多离子实和电子组成的复杂系统。能带论为近似理论：

1.  **绝热近似**（adiabatic approximation）。电子运动时，离子实固定在格位不动；即使有体积变化，体积变化特征时间 $\gg$ 电子运动特征时间。

2.  **单电子近似**（single-electron approximation）。用平均场描写电子间复杂作用 $\to$ 平均而固定的 Hamiltonian $\to$ 定态，且电子在这些定态中满足 FD 分布。 各定态按 Hartree–Fock 近似自洽选定，从而使所有电子分布相协调。多电子问题 $\to$ 单电子问题。

3.  **周期性势场**（periodic potential）（对有限晶体，还需有 Born–Karman 条件）。

> **【能带论：解周期势场中的单电子定态】**
>
> 基本方程：
> 
> $$\begin{cases} \Big(-\dfrac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big)\psi(\vec r)=E\psi(\vec r),\\[6pt] V(\vec r+\vec R_l)=V(\vec r),\qquad \vec R_l=\sum_i l_i\vec a_i . \end{cases}$$
>

这仍是周期场中波的传播问题，但 $\psi(\vec r)$ 为标量场，而晶格振动涉及矢量方程。

## 4.1　Bloch 定理与 Bloch 波

### 4.1.1　平移算符、周期场中单电子状态的标志

QM 一般用一组量子数（**相容可观测量**（compatible observables））标志状态。

- 自由电子：$[\hat H,\hat{\vec p}]=0$，可用 $\vec k$ 描述动量本征态 $\Psi_{\vec k}=\frac{1}{\sqrt V}e^{i\vec k\cdot\vec r}$；

- 周期场内电子：$[\hat H,\hat{\vec p}]\neq0$，不可用 $\vec k$ 描述，动量不确定。

① **平移算符** $\hat T(\vec a_1),\ \hat T(\vec a_2),\ \hat T(\vec a_3)$。作用效果

$$
\hat T(\vec a_i)\,\varphi(\vec r)=\varphi(\vec r+\vec a_i),\qquad \hat T^{N_i}(\vec a_i)\,\varphi(\vec r)=\varphi(\vec r+N_i\vec a_i),\qquad [\hat T(\vec a_i),\hat T(\vec a_j)]=0 .
$$

另一方面有 $[\hat H,\hat T(\vec a_i)]=0$，则可用 $\hat T(\vec a_i)$ 的本征值 / 本征态来描述电子状态： $\hat H$，$\hat T(\vec a_1)$，$\hat T(\vec a_2)$，$\hat T(\vec a_3)$ 有共同的本征函数，可用它们对应本征值的量子数来标志周期场中单电子的状态。

② **平移算符及其本征值**。共同本征函数

$$
\begin{cases}\hat H\varphi=E_n\varphi, & E_n\ \text{能量本征值},\ n\ \text{主量子数},\\ \hat T(\vec a_i)\varphi=\lambda(\vec a_i)\varphi, & \lambda(\vec a_i)\ \text{为}\ \hat T(\vec a_i)\ \text{本征值}.\end{cases}
$$

$$
\hat T(\vec a_i)\hat H\varphi=E_n\hat T(\vec a_i)\varphi=\hat H\hat T(\vec a_i)\varphi,
$$

从而 $\varphi$ 与 $\hat T(\vec a_i)\varphi$ 均为 $E_n$ 本征态。

由晶格周期性 $V(\vec r+\vec a_i)=V(\vec r)$，电子在 $\vec r$ 与 $\vec r+\vec a_i$ 概率相同，从而

$$
{}|\varphi|^2=|\hat T(\vec a_i)\varphi|^2=|\lambda(\vec a_i)\varphi|^2\ \Longrightarrow\ |\lambda(\vec a_i)|=1 .
$$

又由 $\hat T(\vec a_i)\hat T(\vec a_j)=\hat T(\vec a_i+\vec a_j)$，有 $\lambda(\vec a_i+\vec a_j)=\lambda(\vec a_i)\lambda(\vec a_j)$。两者结合，可令

$$
\lambda(\vec a_i)=e^{i\vec k\cdot\vec a_i},
$$

则 $\vec k$ 为平移算符本征值对应的量子数（生成元 $\hat{\vec k}$）。但由于 $\vec k$ 不是动量算符的量子数，仅是**准动量**（quasi-momentum）、**晶体动量**（crystal momentum）。

**有限晶体，Born–Karman 条件**：

$$
\varphi(\vec r+N_i\vec a_i)=\hat T^{N_i}(\vec a_i)\varphi(\vec r)=\lambda^{N_i}(\vec a_i)\varphi(\vec r)=\varphi(\vec r) \ \Longrightarrow\ \lambda^{N_i}=e^{iN_i\vec k\cdot\vec a_i}=1 .
$$

则量子数有离散取值 $N_i\vec k\cdot\vec a_i=2\pi h_i$，

$$
\vec k=\frac{h_1}{N_1}\vec b_1+\frac{h_2}{N_2}\vec b_2+\frac{h_3}{N_3}\vec b_3,\qquad \vec b_i\ \text{即倒格矢},
$$

从而 $\vec k$ 依赖于点阵结构。

### 4.1.2　Bloch 定理与 Bloch 波

周期场中单电子波函数可写为 $\psi^n_{\vec k}(\vec r)$，$n$、$\vec k$ 为量子数。平移任一正格矢 $\vec R_l=l_1\vec a_1+l_2\vec a_2+l_3\vec a_3$，有

> **【Bloch 定理】**
> 
> $$\psi^n_{\vec k}(\vec r+\vec R_l)=\hat T(\vec R_l)\psi^n_{\vec k}(\vec r)=\prod_{i=1}^{3}\hat T^{l_i}(\vec a_i)\,\psi^n_{\vec k}(\vec r)=e^{i\vec k\cdot\vec R_l}\,\psi^n_{\vec k}(\vec r).$$
>
> 平移 $\vec R_l$ $\iff$ 增加相因子 $e^{i\vec k\cdot\vec R_l}$。
>

**推论.** Bloch 定理 $\to$ 周期场中的单电子波函数应为**调幅平面波**（amplitude-modulated plane wave）

$$
\psi^n_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}\,u^n_{\vec k}(\vec r),\qquad \text{调幅因子限制}\ u^n_{\vec k}(\vec r)=u^n_{\vec k}(\vec r+\vec R_l).
$$

可证明它满足 Bloch 定理 $\psi^n_{\vec k}(\vec r+\vec R_l)\overset{?}{=}e^{i\vec k\cdot\vec R_l}\psi^n_{\vec k}(\vec r)$：

$$
\psi^n_{\vec k}(\vec r+\vec R_l)=e^{i\vec k\cdot\vec r}e^{i\vec k\cdot\vec R_l}u^n_{\vec k}(\vec r+\vec R_l)=e^{i\vec k\cdot\vec R_l}\big(e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r)\big).
$$

- 自由电子：$\psi_{\vec k}=e^{i\vec k\cdot\vec r}$，$\vec k$ 为真实动量，平面波；

- 周期场中电子：$\psi^n_{\vec k}=e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r)$，$\vec k$ 为准动量；平面波受一个正点阵周期函数的调制，称为 **Bloch 波**（Bloch wave）。 它无衰减地在晶体中传播，不再受势场散射。

### 4.1.3　Bloch 波能谱特征

① 对一个**确定的 $\vec k$**，有无穷多个分立的能量本征值 $E_n(\vec k)$ 和相应本征函数 $\psi^n_{\vec k}(\vec r)$，$n=1,2,3,\dots$

$$
\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big]e^{i\vec k\cdot\vec r}u_{\vec k}(\vec r)=E(\vec k)\,e^{i\vec k\cdot\vec r}u_{\vec k}(\vec r).
$$

用 $e^{-i\vec k\cdot\vec r}$ 作用：

$$
\hat H_{\vec k}u_{\vec k}(\vec r)=E(\vec k)u_{\vec k}(\vec r),\qquad \hat H_{\vec k}\equiv e^{-i\vec k\cdot\vec r}\hat H e^{i\vec k\cdot\vec r}=\hat H+\frac{\hbar^2}{2m}k^2-\frac{i\hbar^2}{m}\vec k\cdot\nabla ,
$$

相当于对 $\hat H$ 作规范变化。则 $u_{\vec k}(\vec r)$ 对于 $\hat H_{\vec k}$ 和 $\psi_{\vec k}(\vec r)$ 对于 $\hat H$ 本征值相同，均为 $E(\vec k)$。 由 $u_{\vec k}(\vec r)=u_{\vec k}(\vec r+\vec R_l)$，方程 $\hat H_{\vec k}u_{\vec k}=E_{\vec k}u_{\vec k}$ 可在一个正点阵元胞内求解，为有限区域的厄米本征值问题， 应有无穷多分立的本征值 $E_n(\vec k)$ 和 $u^n_{\vec k}(\vec r)$，因而对应无穷多 $\psi^n_{\vec k}(\vec r)$（$n=1,2,3,\dots$）。

② 对于一个**确定的 $n$**，$E_n(\vec k)$ 是 $\vec k$ 的周期函数：

$$
E_n(\vec k)=E_n(\vec k+\vec K_n),\qquad \psi^n_{\vec k}(\vec r)=\psi^n_{\vec k+\vec K_n}(\vec r),\qquad \vec K_n=\sum_i h_i\vec b_i .
$$

$$
\psi^n_{\vec k+\vec K_n}(\vec r)=e^{i(\vec k+\vec K_n)\cdot\vec r}u^n_{\vec k+\vec K_n}(\vec r)=e^{i\vec k\cdot\vec r}\big[e^{i\vec K_n\cdot\vec r}u^n_{\vec k+\vec K_n}(\vec r)\big]=e^{i\vec k\cdot\vec r}\,\bar u^n_{\vec k+\vec K_n}(\vec r),
$$

$\bar u^n_{\vec k+\vec K_n}(\vec r)\equiv e^{i\vec K_n\cdot\vec r}u^n_{\vec k+\vec K_n}(\vec r)$ 仍为正点阵的周期函数（因为 $\vec K_n\cdot\vec R_l=2\pi n$）。将 $\psi^n_{\vec k+\vec K_n}(\vec r)$ 代入能量本征值方程：

$$
\hat H\psi^n_{\vec k+\vec K_n}(\vec r)=\hat H e^{i\vec k\cdot\vec r}\bar u^n_{\vec k+\vec K_n}(\vec r)=E_n(\vec k+\vec K_n)\,e^{i\vec k\cdot\vec r}\bar u^n_{\vec k+\vec K_n}(\vec r).
$$

类似 ① 用 $e^{-i\vec k\cdot\vec r}$ 操作，有 $\hat H_{\vec k}\bar u^n_{\vec k+\vec K_n}(\vec r)=E_n(\vec k+\vec K_n)\bar u^n_{\vec k+\vec K_n}(\vec r)$， 而这与方程 $\hat H_{\vec k}u^n_{\vec k}(\vec r)=E_n(\vec k)u^n_{\vec k}(\vec r)$ 完全相同。从而

$$
\psi^n_{\vec k}(\vec r)=\psi^n_{\vec k+\vec K_n}(\vec r),\qquad E_n(\vec k)=E_n(\vec k+\vec K_n).
$$

从而可将 $\vec k$ 限制在倒点阵元胞内，$\vec k\in1\mathrm{BZ}$，这样的 $\vec k$ 称为**简约波矢**（reduced wave vector）。

③ **能谱成带结构**。对一个确定的 $n$，$E_n(\vec k)$ 为 $\vec k$ 的周期函数，则必有能量的上下界 $E_n^{\max}$、$E_n^{\min}$。 同时晶体有限大，$\vec k$ 准连续分布，，形成准连续**能带**（energy band）。

![图 2](/posts/solid-state-physics-note-3/fig_2.png)

④ **能谱的对称性**。若不考虑 spin–orbit 相互作用，在 1BZ 中，晶体能谱具有与晶体点阵一样的对称性

$$
\hat Q E(\vec k)=E(\vec k),\qquad \hat Q\ \text{为对称点群操作},\quad E(\vec k)\ \text{为能谱}.
$$

可直观感受：$\hat Q$ 操作后晶体完全复原。 有时间反演对称性，则 $E(\vec k)=E(-\vec k)$：对 $\hat H_{\vec k}u^n_{\vec k}(\vec r)=E_n(\vec k)u^n_{\vec k}(\vec r)$ 取共轭，$\vec k\to-\vec k$，

$$
\hat H_{\vec k}\,u^n_{-\vec k}(\vec r)=E_n(-\vec k)\,u^n_{-\vec k}(\vec r)\qquad(\text{}\hat H\text{ 不变！}),
$$

对比有方程相同。

⑤ **等能面垂直于 BZ 界面**。**等能面**（constant-energy surface）定义为在 $\vec k$ 空间能量相同的 $\vec k$ 值构成的曲面。 BZ 界面为 $\vec K_n$ 的中垂面，从而**镜面对称**。

过 $a$、$b$ 的等能面法线 $\vec e_{na}\parallel\nabla_{\vec k}E(\vec k)|_a$，$\vec e_{nb}\parallel\nabla_{\vec k}E(\vec k)|_b$。 记 $\perp$ 为垂直于 $m$ 的分量，$\parallel$ 为平行分量。

![图 3](/posts/solid-state-physics-note-3/fig_3.png)

根据 $E(\vec k)=E(\vec k+\vec K_n)$，则 $\nabla E|_{\vec k}=\nabla E|_{\vec k+\vec K_n}$，有

$$
\begin{cases}\nabla_{\vec k}E(\vec k)_\perp|_a=\nabla_{\vec k}E(\vec k)_\perp|_b\\ \nabla_{\vec k}E(\vec k)_\parallel|_a=\nabla_{\vec k}E(\vec k)_\parallel|_b\end{cases}
$$

但由于 $a$、$b$ 关于 $m$ 对称，必须有

$$
\begin{cases}\nabla_{\vec k}E(\vec k)_\perp|_a=-\nabla_{\vec k}E(\vec k)_\perp|_b\\ \nabla_{\vec k}E(\vec k)_\parallel|_a=\nabla_{\vec k}E(\vec k)_\parallel|_b\end{cases}
$$

要同时满足，则 $\nabla_{\vec k}E(\vec k)_\perp|_a=\nabla_{\vec k}E(\vec k)_\perp|_b=0$。

> **【等能面 $\perp$ BZ 边界】**
>
> 等能面法线在垂直 BZ 边界方向的分量为 0，即等能面与 BZ 边界正交。

![图 4](/posts/solid-state-physics-note-3/fig_4.png)

**Bloch Thm** $\longrightarrow$ 周期结构中波传播的（所有）一切特征：

- 声子能谱：有限支，**格波**。$3nN$ 种格波，有不同振幅，再叠加：$u_{lj\sigma}(\vec q,s)=A_{j\sigma}(\vec q,s)e^{i\vec q\cdot\vec R_l}$； 对应 $\vec q\to\vec k$，$s\to n$，与 Bloch 波类似；$A_{j\sigma}$ 仅在原子上有意义，分立的 $(j,\sigma)\to$ 连续的 $\vec r$。

- 电子能谱：无限支，**Bloch 波**。

> **【Summary：Bloch 定理与能谱特征】**
>
> $[\hat H,\hat T(\vec a_i)]=0$ $\Rightarrow$ 共同本征态 $\psi^n_{\vec k}(\vec r)$，$\lambda(\vec a_i)=e^{i\vec k\cdot\vec a_i}$。 解：$\psi^n_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r)$（调幅平面波；$u^n_{\vec k}$ 是以 $\vec a_i$ 为周期的函数）。能谱特征：
>
> 1.  $\vec k$ 对应无穷多分立能量本征值 $E_n(\vec k)$ 和本征函数 $\psi^n_{\vec k}(\vec r)$；
>
> 2.  $E_n(\vec k)=E_n(\vec k+\vec K_n)$，$\psi^n_{\vec k}(\vec r)=\psi^n_{\vec k+\vec K_n}(\vec r)$；
>
> 3.  能谱成带结构，每支有 $E_n^{\max}$、$E_n^{\min}$；
>
> 4.  能谱对称性；
>
> 5.  等能面 $\perp$ BZ 界面。

## 4.2　平面波法

\[如何严格求解能谱\]

由 Bloch Thm，$\psi_{\vec k}(\vec r)=u_{\vec k}(\vec r)e^{i\vec k\cdot\vec r}$，$\vec k\in1\mathrm{BZ}$，单电子波为调幅平面波。 之前留下 $u_{\vec k}(\vec r)$ 为周期函数，并未将性质用尽。 Fourier 展开（由于 $u_{\vec k}(\vec r)$ 是 $\vec K_n$ 周期函数）：

$$
u_{\vec k}(\vec r)=u_{\vec k}(\vec r+\vec R_l)=\frac{1}{\sqrt{N\Omega}}\sum_{\vec K_n}a_{\vec k}(\vec K_n)e^{i\vec K_n\cdot\vec r},\qquad a_{\vec k}(\vec K_n)=\frac{1}{\sqrt{N\Omega}}\int u_{\vec k}(\vec r)e^{-i\vec K_n\cdot\vec r}d\vec r .
$$

波函数可写为

$$
\psi_{\vec k}(\vec r)=\frac{1}{\sqrt{N\Omega}}\sum_{\vec K_n}a_{\vec k}(\vec K_n)e^{i(\vec k+\vec K_n)\cdot\vec r}.
$$

从而

$$
\begin{aligned} a_{\vec k}(\vec K_n)&=\frac{1}{\sqrt{N\Omega}}\int u_{\vec k}(\vec r)e^{-i\vec K_n\cdot\vec r}d\vec r =\frac{1}{\sqrt{N\Omega}}\int\psi_{\vec k}(\vec r)e^{-i(\vec k+\vec K_n)\cdot\vec r}d\vec r\\ &=\frac{1}{\sqrt{N\Omega}}\int\psi_{\vec k+\vec K_n}(\vec r)e^{-i(\vec k+\vec K_n)\cdot\vec r}d\vec r =a(\vec k+\vec K_n), \end{aligned}
$$

（第三步用 $\psi_{\vec k}=\psi_{\vec k+\vec K_n}$），说明 $a_{\vec k}(\vec K_n)$ 本身为**宗量为 $(\vec k+\vec K_n)$ 的函数**，与 $\vec k$ 和 $\vec K_n$ 的和有关（$\vec k\in1\mathrm{BZ}$）， 从而 $a$ 为倒格矢 $\vec k$ 空间的函数。

![图 5](/posts/solid-state-physics-note-3/fig_5.png)

$\psi_{\vec k}(\vec r)$ 用 Dirac 符号写为

$$
\psi_{\vec k}(\vec r)=\frac{1}{\sqrt{N\Omega}}\sum_{\vec K_n}a(\vec k+\vec K_n)e^{i(\vec k+\vec K_n)\cdot\vec r},\qquad |\psi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)|\vec k+\vec K_n\rangle ,
$$

$|\vec k+\vec K_n\rangle$：动量为 $\vec k+\vec K_n$ 的平面波 $\frac{1}{\sqrt{N\Omega}}e^{i(\vec k+\vec K_n)\cdot\vec r}$。 可见周期场中单电子波函数 $|\psi_{\vec k}\rangle$ 为一系列平面波的加权叠加。

![图 6](/posts/solid-state-physics-note-3/fig_6.png)

为了求出待定系数（之前我们用势场的周期性质得 $|\psi_{\vec k}\rangle$ 为调幅平面波，这是很普遍的性质，并未代入具体的势场方程）， 代入方程 $\hat H|\psi_{\vec k}\rangle=E|\psi_{\vec k}\rangle$，$\hat H=\hat T+\hat V$，从而

$$
\sum_{\vec K_n}a(\vec k+\vec K_n)(\hat T+\hat V-E)|\vec k+\vec K_n\rangle=0 .
$$

其中 $\hat T=-\frac{\hbar^2}{2m}\nabla^2$；$\hat V=V(\vec r)$ 也是周期的，也展开，便于最大限度利用其 property：

$$
V(\vec r)=\sum_{\vec K_n}\tilde V(\vec K_n)e^{i\vec K_n\cdot\vec r}=\bar V+\sum_{\vec K_n\neq0}\tilde V(\vec K_n)e^{i\vec K_n\cdot\vec r}=\bar V+\Delta V\qquad(\text{通常令 }\bar V=0\text{}),
$$

$\tilde V(\vec K_n)$ 为 Fourier transform：$\tilde V(\vec K_n)=\dfrac{1}{N\Omega}\displaystyle\int V(\vec r)e^{-i\vec K_n\cdot\vec r}d\vec r$。

由 $\langle\vec k+\vec K_{n'}|\vec k+\vec K_n\rangle=\delta_{\vec K_{n'},\vec K_n}$，$\hat T|\vec k+\vec K_n\rangle=\dfrac{\hbar^2}{2m}(\vec k+\vec K_n)^2|\vec k+\vec K_n\rangle$，从而

$$
\Big\langle\vec k+\vec K_{n'}\Big|\sum_{\vec K_n}a(\vec k+\vec K_n)(\hat T+\hat V-E)\Big|\vec k+\vec K_n\Big\rangle=0 \tag*{$(*)$}
$$

$$
=\sum_{\vec K_{n'}}\Big\{\Big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]\delta_{\vec K_n,\vec K_{n'}}+\langle\vec k+\vec K_n|\hat V|\vec k+\vec K_{n'}\rangle\Big\}a(\vec k+\vec K_{n'})=0 .
$$

矩阵元

$$
\begin{aligned} \langle\vec k+\vec K_n|\hat V|\vec k+\vec K_{n'}\rangle&=\frac{1}{N\Omega}\int e^{-i(\vec k+\vec K_n)\cdot\vec r}V(\vec r)e^{i(\vec k+\vec K_{n'})\cdot\vec r}d\vec r\\ &=\frac{1}{N\Omega}\int V(\vec r)e^{-i(\vec K_n-\vec K_{n'})\cdot\vec r}d\vec r=\tilde V(\vec K_n-\vec K_{n'}),\qquad \vec K_n\neq\vec K_{n'} . \end{aligned}
$$

方程为

$$
\Big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]a(\vec k+\vec K_n)+\sum_{\vec K_{n'}\neq\vec K_n}\tilde V(\vec K_n-\vec K_{n'})\,a(\vec k+\vec K_{n'})=0 .
$$

![图 7](/posts/solid-state-physics-note-3/fig_7.png)

方程使 $a$ 有非零解，应有系数行列式为零，从而可得 $E(\vec k)$ 方程（能带）：

> **【平面波法的久期方程】**
> 
> $$\det\Big|\Big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]\delta_{\vec K_{n'},\vec K_n}+\tilde V(\vec K_n-\vec K_{n'})\Big|=0,\qquad (\vec K_n,\vec K_{n'})\ \text{元素}.$$
>

$\vec K_n$ 与 $\vec K_{n'}$ 要遍及所有倒格矢，从而为 $\infty\times\infty$ 阶行列式： 对角元 $\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)$；非对角元 $\tilde V(\vec K_n-\vec K_{n'})=\langle\vec k+\vec K_n|\hat V|\vec k+\vec K_{n'}\rangle$ （因为 $\vec K_n=\vec K_{n'}$ 时 $\bar V=0$）。

**实际计算**：只取有限阶行列式，例如 $|\vec k+\vec K_1\rangle,|\vec k+\vec K_2\rangle,\dots,|\vec k+\vec K_{100}\rangle$，100 个平面波的叠加，得 100 阶行列式， 得 $E(\vec k)$ 的 100 次代数方程，原则上可解 100 个能量本征值 $E_n(\vec k)$，$n=1,2,\dots,100$。 $\vec k$ 限制在 1BZ 内，可令波矢沿 1BZ 某些对称轴变化，从而得沿这些对称轴的能谱 $E(\vec k)$。

**例 1** 3D 简单立方晶格　 1BZ 为 $(\frac{2\pi}{a})^3$ 立方体。1BZ 中心为 $\Gamma$，面心为 $X$，$\Delta$ 为 $\Gamma$–$X$ 连线。可解出 $E(\vec k)$ 在 $\vec k$ 空间中沿着 $\Delta$ 的变化。

![图 8](/posts/solid-state-physics-note-3/fig_8.png)

**Note**：$\tilde V(\vec K_n)$ 反映周期为 $\frac{2\pi}{|\vec K_n|}$ 的波动的占比。$\vec K_n$ 越小，越接近长波（更能修正局域特征，占比应更大？）。 $\vec K_n$ 取无限个，则解出无限条能谱。

![图 9](/posts/solid-state-physics-note-3/fig_9.png)

## 4.3　近自由电子假设

4.2 中平面波法

$$
\det\big|\big(T_{\vec k+\vec K_n}-E(\vec k)\big)\delta_{n,n'}+\tilde V(\vec K_n-\vec K_{n'})\big|=0
$$

是严格求解能谱的方法。但这涉及 $n$ 阶 determinant 求解，收敛性较差，实际运用中往往用近似方法： 将 $\bar V+\Delta V$ 中的 $\Delta V$ 视为微扰，从而得到**近自由电子假设**（nearly-free-electron approximation）。

### 4.3.1　零级近似

$\Delta V=0$（$\bar V=0$），从而电子完全自由：

$$
\begin{cases}\psi_{\vec k}(\vec r)=\dfrac{1}{\sqrt{N\Omega}}\displaystyle\sum_{\vec K_n}a(\vec k+\vec K_n)e^{i(\vec k+\vec K_n)\cdot\vec r}\\ E(\vec k)\end{cases} \ \longrightarrow\ \begin{cases}\psi^0_{\vec k}(\vec r)=\dfrac{1}{\sqrt{N\Omega}}e^{i\vec k\cdot\vec r}\quad(\text{仅有}\ \vec K_n=0\ \text{部分})\\[4pt] E^0(\vec k)=\dfrac{\hbar^2}{2m}k^2\end{cases}
$$

无限晶格：波矢 $\vec k$ 可连续取值；有限晶格（规则 6 面体，边 $N_i\vec a_i$）：用 Born–Karman 边条件，有 $\psi^0_{\vec k}(\vec r)=\psi^0_{\vec k}(\vec r+N_i\vec a_i)$，从而

$$
N_i\vec k\cdot\vec a_i=2\pi h_i,\quad h_i\ \text{取整数},\qquad \vec k=\sum_i\frac{h_i}{N_i}\vec b_i .
$$

$\vec k$ 仅可取分立值，在 $\vec k$ 空间中准连续分布，密度为 $\frac{N\Omega}{(2\pi)^3}$。波函数有正交归一关系

$$
\int\psi^{0*}_{\vec k'}(\vec r)\psi^0_{\vec k}(\vec r)\,d\vec r=\delta_{\vec k',\vec k},\qquad \sum_{\vec k}\psi^{0*}_{\vec k}(\vec r')\psi^0_{\vec k}(\vec r)=\delta(\vec r-\vec r').
$$

### 4.3.2　非简并微扰

$$
\psi_{\vec k}(\vec r)=\frac{1}{\sqrt{N\Omega}}a(\vec k)e^{i\vec k\cdot\vec r}+\frac{1}{\sqrt{N\Omega}}\sum_{\vec K_n\neq0}a(\vec k+\vec K_n)e^{i(\vec k+\vec K_n)\cdot\vec r}.
$$

设 $\Delta V$ 为小量，从而 $a(\vec k)\approx1$，而 $a(\vec k+\vec K_n)$ 均为小量，$\tilde V(\vec K_n-\vec K_{n'})$ 均为小量。 在确定待定系数 $a(\vec k+\vec K_n)$ 的方程中，仅保留一阶小量，并用 $E^0(\vec k)$ 代替 $E(\vec k)$（这样做是因为 $\Delta E(\vec k)$ 为 2 阶小）：

$$
\Big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]a(\vec k+\vec K_n)+\sum_{\vec K_{n'}\neq\vec K_n}\tilde V(\vec K_n-\vec K_{n'})\,a(\vec k+\vec K_{n'})=0 ,
$$

求和中仅有 $\vec K_{n'}=0$ 时不是 2 阶小，则

$$
\Big(\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-\frac{\hbar^2}{2m}k^2\Big)a(\vec k+\vec K_n)+\tilde V(\vec K_n)=0, \qquad a(\vec k+\vec K_n)=\frac{\tilde V(\vec K_n)}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_n)^2\big]} .
$$

从而得一阶近似的波函数

$$
\psi_{\vec k}(\vec r)=\frac{1}{\sqrt{N\Omega}}e^{i\vec k\cdot\vec r}+\frac{1}{\sqrt{N\Omega}}\sum_{\vec K_n\neq0}\frac{\tilde V(\vec K_n)}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_n)^2\big]}e^{i(\vec k+\vec K_n)\cdot\vec r} =\frac{1}{\sqrt{N\Omega}}e^{i\vec k\cdot\vec r}u_{\vec k}(\vec r),
$$

$$
u_{\vec k}(\vec r)=1+\sum_{\vec K_n\neq0}\frac{\tilde V(\vec K_n)}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_n)^2\big]}e^{i\vec K_n\cdot\vec r}\qquad(\text{一阶近似下的调制幅}),
$$

满足 $u_{\vec k}(\vec r)=u_{\vec k}(\vec r+\vec R_l)$。

在严格方程 $\big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\big]a(\vec k+\vec K_n)+\sum_{\vec K_{n'}\neq\vec K_n}\tilde V(\vec K_n-\vec K_{n'})a(\vec k+\vec K_{n'})=0$（对任意 $\vec K_n$ 成立） 中取 $\vec K_n=0$，并将 $a(\vec k+\vec K_{n'})$ 的一阶近似代入（$\Delta E=E(\vec k)-E^0(\vec k)$）：

$$
-\Delta E\cdot a(\vec k)+\sum_{\vec K_{n'}\neq0}\tilde V(-\vec K_{n'})\frac{\tilde V(\vec K_{n'})}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_{n'})^2\big]}=0 ,
$$

从而有

> **【近自由电子：二阶能量修正】**
> 
> $$E(\vec k)=\frac{\hbar^2}{2m}k^2+\sum_{\vec K_n\neq0}\frac{|\tilde V(\vec K_n)|^2}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_n)^2\big]} .$$
>

考虑周期势场扰动后，电子波函数（波矢为 $\vec k$）$=$ 零级平面波 $+$ 散射波。

散射波份额 $\longrightarrow$ 取决于与零级状态的能量差以及 $\tilde V(\vec K_n)$：

$$
a(\vec k+\vec K_n)=\frac{\tilde V(\vec K_n)}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_n)^2\big]},
$$

不将 $E(\vec k)$ 的 2 阶修正放入，因为仅考虑一阶修正。进一步地，

$$
\tilde V(\vec K_n)=\langle\vec k+\vec K_n|V|\vec k\rangle=\frac{1}{N\Omega}\int V(\vec r)e^{-i\vec K_n\cdot\vec r}d\vec r ,
$$

即 $|\vec k\rangle$ 与 $|\vec k+\vec K_n\rangle$ 的**散射矩阵元**（scattering matrix element）（以 $V$ 为散射势）。 由于散射势为周期势，则 $\langle\vec k'|V|\vec k\rangle=\langle\vec k'|V|\vec k\rangle\,\delta_{\vec k'-\vec k,\vec K_n}$，有严格的**选择定则**。

另一方面，上述波函数与能谱仅适用于 $\frac{\hbar^2}{2m}\big|k^2-(\vec k+\vec K_n)^2\big|\gg|\tilde V(\vec K_n)|$ 的情况，否则 $a(\vec k+\vec K_n)\sim1$，不适用。

### 4.3.3　简并微扰

在 $E^0(\vec k)=\frac{k^2}{2m}$ 层面，若 $k^2-(\vec k+\vec K_n)^2=0$，此时 $|\vec k\rangle$ 与 $|\vec k+\vec K_n\rangle$ **能级简并**， 从而小扰动将引起两态之间很强的耦合。从而在散射波中，仅有 $|\vec k+\vec K_n\rangle$ 显著，其余可忽略：

$$
{}|\psi_{\vec k}\rangle=a(\vec k)|\vec k\rangle+a(\vec k+\vec K_n)|\vec k+\vec K_n\rangle .
$$

从而在平面波法确定待定系数的方程

$$
\Big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]a(\vec k+\vec K_n)+\sum_{\vec K_{n'}\neq\vec K_n}\tilde V(\vec K_n-\vec K_{n'})a(\vec k+\vec K_{n'})=0
$$

中仅保留 2 个方程（其余不含 $|\vec k\rangle$ 与 $|\vec k+\vec K_n\rangle$ 的等于 0 的式子显然成立）：

$$
\begin{cases} \Big[\dfrac{\hbar^2}{2m}k^2-E(\vec k)\Big]a(\vec k)+\tilde V(-\vec K_n)a(\vec k+\vec K_n)=0 & (\vec K_n\to0,\ \vec K_{n'}=\vec K_n)\\[8pt] \Big[\dfrac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]a(\vec k+\vec K_n)+\tilde V(\vec K_n)a(\vec k)=0 & (\vec K_{n'}=0) \end{cases}
$$

相应确定能量本征值的 determinant 变为 2 阶 determinant：

$$
\begin{vmatrix}\frac{\hbar^2}{2m}k^2-E(\vec k) & \tilde V(-\vec K_n)\\ \tilde V(\vec K_n) & \frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\end{vmatrix}=0 .
$$

能量本征值解为

$$
E_\pm(\vec k)=\frac12\Big\{\frac{\hbar^2}{2m}\big[k^2+(\vec k+\vec K_n)^2\big]\pm\sqrt{\frac{\hbar^4}{4m^2}\big[k^2-(\vec k+\vec K_n)^2\big]^2+4|\tilde V(\vec K_n)|^2}\Big\}.
$$

由 $E^0(\vec k)=\frac{\hbar^2k^2}{2m}=E^0(\vec k+\vec K_n)=\frac{\hbar^2(\vec k+\vec K_n)^2}{2m}$，$\tilde V^*(\vec K_n)=\tilde V(-\vec K_n)$：

> **【简并点的能级劈裂】**
> 
> $$E_\pm(\vec k)=\frac{\hbar^2k^2}{2m}\pm|\tilde V(\vec K_n)| .$$
>

从而能量简并消除（实际本无简并，但 0 阶处理使其产生 degeneracy）。

### 4.3.4　BZ、能隙、能带、禁带

4.3.3 中 $k^2=(\vec k+\vec K_n)^2$ 的 0 阶简并现象使计算微扰时发散：

$$
k^2=(\vec k+\vec K_n)^2\ \iff\ \vec K_n\cdot\Big(\vec k+\frac12\vec K_n\Big)=0 .
$$

满足上述条件的 $\vec k$ 形成 $\vec K_n$ 的**中垂面**，即 0 阶简并发生在 BZ 界面。

- 1BZ，2BZ，…… 包围但不相交，体积均为 $\Omega^*$；

- 1BZ 即倒点阵的 W–S 元胞。

![图 10](/posts/solid-state-physics-note-3/fig_10.png)

**例 2** 一维晶格　

![图 11](/posts/solid-state-physics-note-3/fig_11.png)

**例 3** 二维正方晶格　（单位 $\pi/a$）

![图 12](/posts/solid-state-physics-note-3/fig_12.png)

**例 4** 3D 晶系的 1BZ　 正点阵 $\to$ 1BZ 形状：sc $\to$ sc，fcc $\to$ bcc，bcc $\to$ fcc。

由近自由电子近似，$\vec k$ 落在 BZ 界面时电子能量发生突变，形成宽度 $E_g=2|\tilde V(\vec K_n)|$ 的**能隙**（energy gap） （这是对所有 $\vec k$ 考虑的结果，而 $\vec k$ 也无法连续分布） $\longrightarrow$ **每个 BZ 内 $\vec k$ 状态能量准连续分布，形成能带**。每个能带允许状态数

$$
\underbrace{2}_{\text{电子自旋}}\times\frac{N\Omega}{(2\pi)^3}\times\Omega^*=2N .
$$

能带之间无 Schrödinger Eq. 本征解：**禁带**（forbidden band） $\to$ 能隙。

**例 5** 一维近自由电子近似能谱　 仅有 1 个方向，能带与带隙一一对应。

![图 13](/posts/solid-state-physics-note-3/fig_13.png)

**例 6** 2D、3D　 不同方向 $\vec k$ 的能带可能重叠，从而能带与带隙可能不一一对应。

![图 14](/posts/solid-state-physics-note-3/fig_14.png)

在界面 $M$ 点、$k_M$ 方向第一能带带顶 $E^1_{\text{顶}}(k_M)=\frac{\hbar^2k_M^2}{2m}-|V_1|$； 沿 $k_x$ 方向的第一能带带顶、第二能带带底

$$
E^1_{\text{顶}}(k_x)=\frac{\hbar^2k_x^2}{2m}-|V_1|,\qquad E^2_{\text{底}}(k_x)=\frac{\hbar^2k_x^2}{2m}+|V_1| .
$$

若 $E^1_{\text{顶}}(k_M)>E^2_{\text{底}}(k_x)$，则有交叠，即 $\frac{\hbar^2}{2m}(k_M^2-k_x^2)>2|V_1|$。

### 4.3.5　能隙成因

现讨论能隙产生原因。近自由电子近似 $\longrightarrow$ 能隙在 BZ 界面产生：$\vec k$ 在 BZ 界面，存在与之相差一个倒格矢的 $\vec k'=\vec k+\vec K_n$ 能量相等，即

$$
\begin{cases}\vec k'-\vec k=\vec K_n\\ k'^2=k^2\end{cases}\qquad\text{（Bragg 反射条件）},\qquad E(\vec k)=E(\vec k+\vec K_n).
$$

对一个确定的 $n$，$E_n(\vec k)$ 是 $\vec k$ 的周期函数：$E_n(\vec k)=E_n(\vec k+\vec K_n)$，$\psi^n_{\vec k}(\vec r)=\psi^n_{\vec k+\vec K_n}(\vec r)$，$\vec K_n=\sum_ih_i\vec b_i$。 而 $E(\vec k)\approx\frac{\hbar^2k^2}{2m}$ 在不同 BZ 区域赋予了不同的 $n$。

为简便起见，讨论 1D 情形：$k=-\frac{\pi}{a}$，$k'=\frac{\pi}{a}$，从而波函数为 $e^{-i\frac{\pi}{a}x}$ 与 $e^{i\frac{\pi}{a}x}$ 的线性组合

$$
\psi=a\psi^0_k+b\psi^0_{k'} .
$$

系数 $a,b$ 由简并微扰部分的方程得到（因为能量相同，耦合强，从而为主导模式）：

$$
\begin{cases}(E^0_k-E)a+V_{-1}b=0\\ V_1a+(E^0_{k'}-E)b=0\end{cases} \qquad\text{行列式为零}\ \longrightarrow\ E_\pm=E^0_k\pm|V_1| .
$$

代入方程，得

$$
\begin{aligned} E_+:&\quad -|V_1|a+V_{-1}b=0\ \to\ \Big(\frac ab\Big)_+=\frac{V_{-1}}{|V_1|},\qquad E_+\ \text{对应的态}\ a_+\psi^0_k+b_+\psi^0_{k'};\\ E_-:&\quad |V_1|a+V_{-1}b=0\ \to\ \Big(\frac ab\Big)_-=-\frac{V_{-1}}{|V_1|},\qquad E_-\ \text{对应的态}\ a_-\psi^0_k+b_-\psi^0_{k'} . \end{aligned}
$$

假定 $V_1$ 为实数，且 $V_1<0$（相反电荷势能），得 $(\frac ab)_\pm=\mp1$。则相应于这些 $k$ 值，波函数为 $e^{i\frac{\pi}{a}x}$ 与 $e^{-i\frac{\pi}{a}x}$ 行波叠加而成的驻波

$$
\psi_+=a\big[e^{-i\pi x/a}-e^{i\pi x/a}\big]=\sqrt{\tfrac2L}\,i\sin\frac{\pi x}{a},\qquad \psi_-=\sqrt{\tfrac2L}\cos\frac{\pi x}{a},\qquad L\ \text{为晶链长度}.
$$

在 $k\to$ BZ 界面时将形成这两种**驻波模式**，对应

$$
\rho_+=|\psi_+|^2=\frac2L\sin^2\frac{\pi x}{a},\qquad \rho_-=\frac2L\cos^2\frac{\pi x}{a}.
$$

$\psi_+$ 趋于将电子聚集在离子实之间空隙（势能高）；$\psi_-$ 趋于将电子聚集在离子实周围（势能低）。这便是 $2|V_1|$ 能隙的成因。

若将线性链势能取为 $V(x)=2V_1\cos\frac{2\pi x}{a}=V_1\big(e^{\frac{2\pi ix}{a}}+e^{-\frac{2\pi ix}{a}}\big)$，其 Fourier 系数即 $V_1$ （$V(x)$ 其他傅里叶成分将正交，故可不用考虑），

$$
\Delta E=\int_0^LV(x)(\rho_+-\rho_-)\,dx=-2V_1=2|V_1| .
$$

> **【能隙成因】**
>
> 晶体中电子波的 Bragg 反射（并形成驻波）正是形成能隙的原因。

但当电子波矢落在 BZ 界面时，是否一定产生能隙？还与周期势分量 $V_1$ 是否为 0 有关：若 $\Delta E=2|V_1|=0$，则无能隙。

一般，周期势 $V(\vec r)=\sum_l\sum_iU(\vec r-\vec R_l-\vec r_i)$，$\vec R_l$：格点，$\vec r_i$：第 $i$ 个原子。 Fourier 变换： 令 $\vec\xi=\vec r-\vec R_l-\vec r_i$，则

$$
\begin{aligned} \tilde V(\vec K_n)&=\frac{1}{N\Omega}\sum_l\sum_ie^{-i\vec K_n\cdot\vec R_l}e^{-i\vec K_n\cdot\vec r_i}\int U(\vec\xi)e^{-i\vec K_n\cdot\vec\xi}d\vec\xi\\ &=\sum_ie^{-i\vec K_n\cdot\vec r_i}\,\frac{1}{\Omega}\int U(\vec\xi)e^{-i\vec K_n\cdot\vec\xi}d\vec\xi=F(\vec K_n), \end{aligned}
$$

即晶体的**几何结构因子**（geometric structure factor）。

- Chap. 1 中：散射势 $V\propto$ 电子密度 $\rho$；

- Chap. 4 中：散射势为 $e^-$ 与离子实作用。

当 $F(\vec K_n)=0$，则在 BZ 界面、满足 Bragg 反射条件，也无能隙。

### 4.3.6　简约波矢 $\bar{\vec k}$ 与自由电子波矢 $\vec k$

近自由电子近似以自由电子为零级近似，并用自由电子波矢 $\vec k$ 标志周期势场中单电子状态 $\to$ $\hbar\vec k$ 为 $\hat{\vec p}$ 本征值，$\vec k$ 为量子数。 波函数仍为调幅平面波 $\begin{cases}\psi_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}u_{\vec k}(\vec r)\\ u_{\vec k}(\vec r+\vec R_l)=u_{\vec k}(\vec r)\end{cases}$， 波函数和能谱并非倒空间的周期函数，属于不同能带的状态分布在不同 BZ 之内。

![图 15](/posts/solid-state-physics-note-3/fig_15.png)

周期势能仅为微扰，则 $E(\vec k)$ 与 $\frac{\hbar^2k^2}{2m}$ 偏离应很小。

但严格来说，周期势场中单电子状态应用简约波矢 $\bar{\vec k}$，而 $\bar{\vec k}$ 限制在 1BZ。任意处于 1BZ 以外的 $\vec k$ 可写为 $\vec k=\bar{\vec k}+\vec K_n$， 则波函数形式上可以写为

$$
\psi_{\vec k}(\vec r)=e^{i\bar{\vec k}\cdot\vec r}\big[e^{i\vec K_n\cdot\vec r}u_{\bar{\vec k}+\vec K_n}(\vec r)\big]=e^{i\bar{\vec k}\cdot\vec r}\,\overline{u_{\bar{\vec k}}}(\vec r).
$$

之前已证 $\overline{u_{\bar{\vec k}}}(\vec r)=e^{i\vec K_n\cdot\vec r}u_{\bar{\vec k}+\vec K_n}(\vec r)$ 仍为正点阵周期函数。但在近自由电子近似下，$\vec k$ 与 $\bar{\vec k}$ 并不同。 由 Bloch 定理：将近自由电子近似下的能谱从 1BZ 外平移 $\vec K_n$ 进到 1BZ 时，为区别从何 BZ 移入，引入新量子数 $n$（能带序号）。 现在，原来的波函数可写为

$$
\psi_{\vec k}(\vec r)=\psi_{\bar{\vec k}+\vec K_n}(\vec r)=e^{i\bar{\vec k}\cdot\vec r}u^n_{\bar{\vec k}}(\vec r)=\psi^n_{\bar{\vec k}}(\vec r),\qquad u^n_{\bar{\vec k}}(\vec r)=e^{i\vec K_n\cdot\vec r}u_{\bar{\vec k}+\vec K_n}.
$$

### 4.3.7　能带的能区图式

**一维情形** $\longrightarrow$

![图 16](/posts/solid-state-physics-note-3/fig_16.png)

**二、三维情形** $\longrightarrow$ 绘出等能面 / 线。

**Summary.** 至此，讨论了周期势场中单电子的运动规律。这里的推导同样适用于 **X 射线衍射动力学**（dynamical theory of X-ray diffraction）： 在周期结构中也为 Bloch 波 $\sum C_{\vec K_n}|\vec k+\vec K_n\rangle$。满足 Bragg 条件时，$\vec k$ 在 BZ 边界（$|\vec k|=|\vec k+\vec K_n|$），需考虑耦合，从而形成 2 个波的混合波。 从 Maxwell Eq. 可得光子能量二次方程 $\to$ X 射线速度色散。

![图 17](/posts/solid-state-physics-note-3/fig_17.png)

## 4.4　紧束缚近似

与自由电子的弱束缚相对，假设每个电子几乎束缚在离子实周围，各电子近似孤立 $\longrightarrow$ 用这种孤立电子本征态将严格解展开。

### 4.4.1　Wannier Function

$\psi^n_{\vec k}(\vec r)=\psi^n_{\vec k+\vec K_n}(\vec r)$，可按正格矢展开：

$$
\psi^n_{\vec k}(\vec r)=\frac{1}{\sqrt N}\sum_{\vec R_l}a_n(\vec R_l,\vec r)\,e^{i\vec k\cdot\vec R_l},
$$

系数 $a_n(\vec R_l,\vec r)$（$\vec R_l$ 的系数）称为 **Wannier 函数**（Wannier function）：

$$
a_n(\vec R_l,\vec r)=\frac{1}{\sqrt N}\sum_{\vec k}e^{-i\vec k\cdot\vec R_l}\psi^n_{\vec k}(\vec r)\quad(\vec k\in1\mathrm{BZ}) =\frac{1}{\sqrt N}\sum_{\vec k}e^{i\vec k\cdot(\vec r-\vec R_l)}u^n_{\vec k}(\vec r-\vec R_l),
$$

（用到 $\psi^n_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r-\vec R_l)$）。由此我们可知 $a_n(\vec R_l,\vec r)$ 仅与宗量 $\vec r-\vec R_l$ 有关，记为 $a_n(\vec r-\vec R_l)$。

① **Wannier 函数的正交性**

$$
\begin{aligned} \int a_n^*(\vec r-\vec R_l)a_{n'}(\vec r-\vec R_{l'})\,d\vec r &=\frac1N\sum_{\vec k}\sum_{\vec k'}e^{i(\vec k\cdot\vec R_l-\vec k'\cdot\vec R_{l'})}\int\psi^{n*}_{\vec k}(\vec r)\psi^{n'}_{\vec k'}(\vec r)\,d\vec r\\ &=\frac1N\sum_{\vec k}\sum_{\vec k'}e^{i(\vec k\cdot\vec R_l-\vec k'\cdot\vec R_{l'})}\delta_{n,n'}\delta_{\vec k,\vec k'}\\ &=\frac1N\sum_{\vec k}e^{i\vec k\cdot(\vec R_l-\vec R_{l'})}\delta_{n,n'}=\delta_{\vec R_l,\vec R_{l'}}\delta_{n,n'} . \end{aligned}
$$

② **Wannier 函数的完备性**

$$
\begin{aligned} \sum_n\sum_{\vec R_l}a_n^*(\vec r-\vec R_l)a_n(\vec r\,{}'-\vec R_l) &=\frac1N\sum_{\vec k}\sum_{\vec k'}\sum_{\vec R_l}e^{i(\vec k-\vec k')\cdot\vec R_l}\sum_n\psi^{n*}_{\vec k}(\vec r)\psi^n_{\vec k'}(\vec r\,{}')\\ &=\sum_{\vec k}\sum_{\vec k'}\delta_{\vec k,\vec k'}\sum_n\psi^{n*}_{\vec k}(\vec r)\psi^n_{\vec k'}(\vec r\,{}')\\ &=\sum_{\vec k}\sum_n\psi^{n*}_{\vec k}(\vec r)\psi^n_{\vec k}(\vec r\,{}')=\delta(\vec r-\vec r\,{}') . \end{aligned}
$$

利用 Wannier function 的正交、完备性：

> **【Bloch 波与 Wannier 函数】**
>
> 可将 Wannier 表示为 Bloch 波的叠加，也可将 Bloch 波表示为 Wannier 的叠加，且这些都是一一对应的：
> 
> $$a_n(\vec r-\vec R_l)=\frac{1}{\sqrt N}\sum_{\vec k}e^{-i\vec k\cdot\vec R_l}\psi^n_{\vec k}(\vec r),\qquad \psi^n_{\vec k}(\vec r)=\frac{1}{\sqrt N}\sum_{\vec R_l}a_n(\vec r-\vec R_l)e^{i\vec k\cdot\vec R_l}.$$
>

### 4.4.2　紧束缚近似

已严格证明，可用 Wannier 展开 Bloch。Q：如何选取 Wannier 基？

晶体中离子对 $e^-$ 束缚强时，$a_n(\vec r-\vec R_l)\to\varphi_n(\vec r-\vec R_l)$（孤立电子波函数），满足

$$
\Big[-\frac{\hbar^2}{2m}\nabla^2+U(\vec r-\vec R_l)\Big]\varphi_n(\vec r-\vec R_l)=E_n\varphi_n(\vec r-\vec R_l)\qquad(U:\ \text{孤立原子势}),
$$

$n$ $\to$ 相当于不同轨道。从而展开为

$$
\psi^n_{\vec k}(\vec r)=\frac{1}{\sqrt N}\sum_{\vec R_l}e^{i\vec k\cdot\vec R_l}\varphi_n(\vec r-\vec R_l)
$$

（类似各个 $\vec R_l$ 处有一个局域的单电子波，又有一定的相位变化），

$$
\psi^n_{\vec k}(\vec r)=\frac{1}{\sqrt N}e^{i\vec k\cdot\vec r}\Big[\sum_{\vec R_l}e^{-i\vec k\cdot(\vec r-\vec R_l)}\varphi_n(\vec r-\vec R_l)\Big]=\frac{1}{\sqrt N}e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r).
$$

这要求各孤立原子波函数正交 $\to$ 交叠很少，可这样处理。代入方程

$$
\sum_{\vec R_{l'}}\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)-E(\vec k)\Big]\frac{1}{\sqrt N}e^{i\vec k\cdot\vec R_{l'}}\varphi_n(\vec r-\vec R_{l'})=0,\qquad V(\vec r)=\text{周期势}\ \sum_{\vec R_l}U(\vec r-\vec R_l),
$$

从而

$$
\sum_{\vec R_{l'}}\frac{1}{\sqrt N}e^{i\vec k\cdot\vec R_{l'}}\big[(E_n-E(\vec k))+V(\vec r)-U(\vec r-\vec R_{l'})\big]\varphi_n(\vec r-\vec R_{l'})=0,
$$

利用了 $\big[-\frac{\hbar^2}{2m}\nabla^2+U(\vec r-\vec R_{l'})\big]\varphi_n(\vec r-\vec R_{l'})=E_n\varphi_n(\vec r-\vec R_{l'})$。再左乘 $\varphi_n^*(\vec r-\vec R_l)$ 并积分：

$$
\begin{aligned} &\int\varphi_n^*(\vec r-\vec R_l)\sum_{\vec R_{l'}}\frac{1}{\sqrt N}e^{i\vec k\cdot\vec R_{l'}}\big[(E_n-E(\vec k))+V(\vec r)-U(\vec r-\vec R_{l'})\big]\varphi_n(\vec r-\vec R_{l'})\,d^3r\\ &=\frac{1}{\sqrt N}e^{i\vec k\cdot\vec R_l}\big[E_n-E(\vec k)\big]+\sum_{\vec R_{l'}}\frac{1}{\sqrt N}e^{i\vec k\cdot\vec R_{l'}}\int\varphi_n^*(\vec r-\vec R_l)\big[V(\vec r)-U(\vec r-\vec R_{l'})\big]\varphi_n(\vec r-\vec R_{l'})\,d\vec r=0 . \end{aligned}
$$

令 $\vec\xi=\vec r-\vec R_{l'}$：

$$
\int\varphi_n^*\big(\vec\xi-(\vec R_l-\vec R_{l'})\big)\big(V(\vec\xi)-U(\vec\xi)\big)\varphi_n(\vec\xi)\,d\vec\xi=-J(\vec R_l-\vec R_{l'})=-J(\vec R_s),
$$

此积分仅为 $\vec R_s=\vec R_l-\vec R_{l'}$ 的格位差函数。

![图 18](/posts/solid-state-physics-note-3/fig_18.png)

从而

$$
E(\vec k)=E_n-\sum_{\vec R_s}J(\vec R_s)e^{-i\vec k\cdot\vec R_s}.
$$

在紧束缚近似下，各格位孤立原子波函数交叠少，求和仅涉及近邻项。$\vec R_s=0$ 时

$$
J(0)=-\int\big[V(\vec\xi)-U(\vec\xi)\big]|\varphi_n(\vec\xi)|^2d\vec\xi ,
$$

$J(0)$ 称为晶场劈裂，一般大于零且数值不大（因为 $|\varphi(\vec\xi)|^2$ 较大，即紧靠中心处有 $V(\vec\xi)-U(\vec\xi)\sim0$）。 $\vec R_s\neq0$ 时 $J(\vec R_s)$ 为**交叠积分**（overlap integral）。从而

> **【紧束缚近似的能带】**
> 
> $$E(\vec k)=E_n-J(0)-\sum_{\text{n.n.}}J(\vec R_s)e^{-i\vec k\cdot\vec R_s}.$$
>

$\vec k$ 限制在 1BZ，取 $N$ 个准连续值，形成 $N$ 能级能带；能带中心相对 $E_n$ 有 $-J(0)$ 的平移。

$N$ 原子相距很远、完全孤立，则整个体系的单电子态 $N$ 重简并；相靠近后，近邻原子波函数交叠，简并解除，展宽为能带： $N$ 简并孤立原子的**局域态**变为 $N$ 个不同 $\vec k$ 标记的**扩展态**，电子退局域，动能 $-\frac{\hbar^2}{2m}\nabla^2$ 将下降。

![图 19](/posts/solid-state-physics-note-3/fig_19.png)

**例 7** sc 晶体　 以 sc 晶体为例，取原子的 s 态电子构成的能带：

$$
E_s(\vec k)=E_s-J_0-J_1\big(e^{ik_xa}+e^{-ik_xa}+\cdots\big)=E_s-J_0-2J_1(\cos k_xa+\cos k_ya+\cos k_za).
$$

$\vec k=0$ 处极小，$E_{s,\min}=E_s-J_0-6J_1$；$\vec k=(\pm\frac{\pi}{a},\pm\frac{\pi}{a},\pm\frac{\pi}{a})$ 处 $E_{s,\max}=E_s-J_0+6J_1$。能带宽度为 $\Delta E=12J_1$。

则能带宽度与交叠积分有关，交叠积分越大，宽度越宽，则与原子间距离有关。 紧束缚近似下，能带由**原子能级演化而来**，故常用原子能级量子数表示：3s，3p，3d。

当简并存在，如 p 态 3 重简并、d 态 5 重简并，则应计入各轨道的线性组合：

$$
\psi^n_{\vec k}(\vec r)=\frac{1}{\sqrt N}\sum_{\vec R_l}a_n(\vec r-\vec R_l)e^{i\vec k\cdot\vec R_l}\ \longrightarrow\ \psi_{\vec k}(\vec r)=\sum_nC_n(\vec k)\frac{1}{\sqrt N}\sum_{\vec R_l}e^{i\vec k\cdot\vec R_l}\varphi_n(\vec r-\vec R_l),
$$

代入方程定系数。

## 4.5　正交平面波法

严格的平面波法收敛性差 $\longleftarrow$ 离子实中心处波函数振荡剧烈，需大量平面波叠加。

1940，Herring。固体能带：

- 内层电子能带，**窄带**：可用紧束缚波函数描述

$$
{}|\psi_c\rangle=\frac{1}{\sqrt N}\sum_{\vec R_l}e^{i\vec k\cdot\vec R_l}|\varphi_c^{\mathrm{at}}(\vec r-\vec R_l)\rangle,\qquad
$$

$$
\hat H|\psi_c\rangle=E_c|\psi_c\rangle\ (\text{晶格 Hamiltonian}),\qquad \langle\psi_c|\psi_{c'}\rangle=\delta_{cc'}\ (\text{内层电子能带});
$$

- 外层电子能带，**宽带**：**价带**（valence band）——最高被电子占满的能带；**导带**（conduction band）——最低空带 or 半满带。

![图 20](/posts/solid-state-physics-note-3/fig_20.png)

固体的物理性质主要取决于导带 or 价带电子：离子实内快速振荡，外平滑。 最好用壳层能带波函数 $|\psi_c\rangle$ 与平面波 $|\vec k+\vec K_n\rangle$ 线性组合：

$$
{}|\psi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)|\vec k+\vec K_n\rangle+\sum_c^M\beta_c|\psi_c\rangle\qquad(\text{求和遍及 }M\text{ 个内层电子态}).
$$

$\beta_c$ 由 $\langle\psi_c|\psi_{\vec k}\rangle=0$ 的正交化条件决定，从而 $\beta_c=-\sum_{\vec K_n}a(\vec k+\vec K_n)\langle\psi_c|\vec k+\vec K_n\rangle$，

$$
{}|\psi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)\Big[|\vec k+\vec K_n\rangle-\sum_c|\psi_c\rangle\langle\psi_c|\vec k+\vec K_n\rangle\Big]=\sum_{\vec K_n}a(\vec k+\vec K_n)|\mathrm{OPW}_{\vec k+\vec K_n}\rangle .
$$

> **【正交化平面波（OPW）】**
> 
> $$|\mathrm{OPW}_{\vec k}\rangle=|\vec k\rangle-\sum_c|\psi_c\rangle\langle\psi_c|\vec k\rangle,$$
>
> 从平面波 $|\vec k\rangle$ 中去掉与内层波函数有内积的部分，有 $\langle\psi_c|\mathrm{OPW}_{\vec k}\rangle=0$（因为去掉了内积部分）。
>

![图 21](/posts/solid-state-physics-note-3/fig_21.png)

从而导带 or 价带电子的 Bloch 波函数可用 $|\mathrm{OPW}_{\vec k}\rangle$ 展开。由于 $|\mathrm{OPW}_{\vec k}\rangle$ 兼顾了离子实内、外波函数的特性，故取几个便足够精确。

现在，我们用 $|\mathrm{OPW}_{\vec k}\rangle$ 来展开 Bloch 波函数：

$$
{}|\psi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)|\mathrm{OPW}_{\vec k+\vec K_n}\rangle
$$

（与之对比，平面波法是 $|\psi_{\vec k}\rangle=\sum_{\vec K_n}c(\vec k+\vec K_n)|\vec k+\vec K_n\rangle$）。 $|\psi_{\vec k}\rangle$ 满足 $(T+V-E(\vec k))|\psi_{\vec k}\rangle=0$ 的 Schrödinger 方程，代入展开式：

$$
\begin{aligned} &\sum_{\vec K_n}a(\vec k+\vec K_n)\big[(T+V-E(\vec k))|\mathrm{OPW}_{\vec k+\vec K_n}\rangle\big]\\ &=\sum_{\vec K_n}a(\vec k+\vec K_n)\Big[(T+V-E(\vec k))|\vec k+\vec K_n\rangle-(T+V-E(\vec k))\sum_c|\psi_c\rangle\langle\psi_c|\vec k+\vec K_n\rangle\Big]=0 . \end{aligned}
$$

由于 $(T+V)|\psi_c\rangle=E_c|\psi_c\rangle$，$T|\vec k+\vec K_n\rangle=\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2|\vec k+\vec K_n\rangle$，从而

$$
\sum_{\vec K_n}a(\vec k+\vec K_n)\Big\{\Big[\frac{\hbar^2(\vec k+\vec K_n)^2}{2m}-E(\vec k)\Big]|\vec k+\vec K_n\rangle+V|\vec k+\vec K_n\rangle +\sum_c\big[E(\vec k)-E_c\big]|\psi_c\rangle\langle\psi_c|\vec k+\vec K_n\rangle\Big\}=0 .
$$

用 $\langle\vec k+\vec K_{n'}|$ 作用，有

$$
\sum_{\vec K_n}a(\vec k+\vec K_n)\Big\{\Big[\frac{\hbar^2(\vec k+\vec K_n)^2}{2m}-E(\vec k)\Big]\delta_{\vec K_n,\vec K_{n'}}+\langle\vec k+\vec K_{n'}|U|\vec k+\vec K_n\rangle\Big\}=0,
$$

其中令 $U=V+\sum_c(E(\vec k)-E_c)|\psi_c\rangle\langle\psi_c|$。方程有非零解 $\to$

$$
\det\Big\{\Big[\frac{\hbar^2(\vec k+\vec K_n)^2}{2m}-E(\vec k)\Big]\delta_{\vec K_n,\vec K_{n'}}+\langle\vec k+\vec K_{n'}|U|\vec k+\vec K_n\rangle\Big\}=0
$$

（此项在平面波法中是 $\langle\,|V|\,\rangle$）。原则上 $(\vec K_n,\vec K_{n'})$ 为 $\infty\times\infty$ 阶，但 $|\mathrm{OPW}_{\vec k}\rangle$ 性质足够好，则少取几项即可足够精确。

**例 8** 金属 Li　 电子组态 $1s^22s^1$。内层电子仅有一个带，用正交化平面波构造导带电子 Bloch 波：

$$
{}|\psi_{\vec k}\rangle=a(\vec k)\big[|\vec k\rangle-|\psi_c\rangle\langle\psi_c|\vec k\rangle\big],\qquad \begin{cases} |\vec k\rangle=\dfrac{1}{\sqrt{N\Omega}}e^{i\vec k\cdot\vec r},\\[6pt] |\psi_c\rangle=\dfrac{1}{\sqrt N}\displaystyle\sum_{\vec R_l}e^{i\vec k\cdot\vec R_l}\varphi^{\mathrm{at}}_{1s}(\vec r-\vec R_l),\\[6pt] \varphi^{\mathrm{at}}_{1s}(r)=\dfrac{1}{\sqrt\pi}\Big(\dfrac{3}{a_B}\Big)^{3/2}e^{-3r/a_B}. \end{cases}
$$

从而易得 Li 合理的导带能谱 $E(\vec k)=\dfrac{\langle\psi_{\vec k}|\hat H|\psi_{\vec k}\rangle}{\langle\psi_{\vec k}|\psi_{\vec k}\rangle}$。

正交化 $\to$ 离子实处振荡剧烈 $\to$ **等价于强烈排斥，与 $V$ 的吸引势抵消**，从而 $\langle\cdots|U|\cdots\rangle$ 比 $\langle\cdots|V|\cdots\rangle$ 小很多，此方法的收敛性更好。

## 4.6　赝势法

4.5 中已看到 $\longrightarrow$ 正交化后的 $|\mathrm{OPW}_{\vec k}\rangle$ 在离子实附近振荡剧烈，抵消 $V$ 的大半部分 $\longrightarrow$ 有效势 $U$。

1959，J. C. Phillips、L. Kleinman，**赝势方法**（pseudopotential method）。改写正交化波函数：

$$
{}|\psi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)\Big[|\vec k+\vec K_n\rangle-\sum_c|\psi_c\rangle\langle\psi_c|\vec k+\vec K_n\rangle\Big]=|\chi_{\vec k}\rangle-\sum_c|\psi_c\rangle\langle\psi_c|\chi_{\vec k}\rangle,
$$

$$
{}|\chi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)|\vec k+\vec K_n\rangle .
$$

$|\chi_{\vec k}\rangle$ 由平面波叠加而成，$a(\vec k+\vec K_n)$ 由正交化平面波法确定。

下面来看 $|\chi_{\vec k}\rangle$ 满足的方程。晶体中的 Bloch 波满足 Schrödinger Eq. $\hat H|\psi_{\vec k}\rangle=E_{\vec k}|\psi_{\vec k}\rangle$，$\hat H=T+V$。从而

$$
\hat H|\chi_{\vec k}\rangle-\sum_c\langle\psi_c|\chi_{\vec k}\rangle\underbrace{\hat H|\psi_c\rangle}_{=E_c|\psi_c\rangle}=E_{\vec k}|\chi_{\vec k}\rangle-E_{\vec k}\sum_c\langle\psi_c|\chi_{\vec k}\rangle|\psi_c\rangle ,
$$

$$
\hat H|\chi_{\vec k}\rangle+\sum_c(E_{\vec k}-E_c)|\psi_c\rangle\langle\psi_c|\chi_{\vec k}\rangle=E_{\vec k}|\chi_{\vec k}\rangle .
$$

> **【赝势】**
>
> 写为 $(T+U)|\chi_{\vec k}\rangle=E_{\vec k}|\chi_{\vec k}\rangle$，其中
> 
> $$U=V+\sum_c(E_{\vec k}-E_c)|\psi_c\rangle\langle\psi_c|$$
>
> 称为 **赝势**（pseudopotential），$|\chi_{\vec k}\rangle$ 为赝势作用下电子的波函数（**赝波函数**（pseudo-wavefunction））。
>

对比

$$
(T+U)|\chi_{\vec k}\rangle=E_{\vec k}|\chi_{\vec k}\rangle,\qquad (T+V)|\psi_{\vec k}\rangle=E_{\vec k}|\psi_{\vec k}\rangle\qquad(V\to U,\ |\psi_{\vec k}\rangle\to|\chi_{\vec k}\rangle),
$$

但本征值均为 $E_{\vec k}$。而且我们更多关注能量本征值 $\to$ 对应的能带结构（此处求的是价带、导带电子的 $E_{\vec k}$）， 并不特别关心波函数（对能带论）。则用 $(T+U)$ 作为 Hamiltonian 来求本征值 $\to$ 与 $T+V$ 一样，也可求出能带结构。

**Note**：由 $U$ 相当于将 $V$ 抵消了大半部分，则 $U$ 相当平缓 $\to$ **对 $U$ 作近自由电子近似是合适的** （从而近自由电子近似要求的 $U$ 较小将满足）。

$\bigstar$ 另一角度：采取微弱周期势，结果也符合良好（可自己选弱周期势，结果偏差不大）。

赝势选取不唯一。一般：**离子实中尽量简单，并留可调参数**，再用匹配条件，使离子实外 $|\psi_{\vec k}\rangle$、$|\chi_{\vec k}\rangle$ 一致。

Heine：离子实区 $\to$ 方阱，

$$
U=\begin{cases}-A_l, & r\le a_M,\\[2pt] -\dfrac{Ze^2}{r}, & r>a_M.\end{cases}
$$

![图 22](/posts/solid-state-physics-note-3/fig_22.png)

## 4.7　能态密度

固体中的能级准连续分布，完全可用**态密度**来描述：在 $\vec k$ 空间中均匀分布，而以 $E$ 为自变量则用**能态密度**（density of states, DOS）。 对一个确定的能带

$$
N_n(E)=\frac{2V}{(2\pi)^3}\int_{\Omega^*}d^3k\,\delta\big[E-E_n(\vec k)\big]\qquad(\text{因子 2 来自自旋；}\Omega^*\text{：倒格子元胞}).
$$

用等能面：

$$
\delta(E-E_n(\vec k))\,d^3k=dS_E\,dq_\perp\,\delta(E-E_n)=dS_E\frac{dE\,\delta(E-E_n)}{|\nabla_{\vec k}E_n(\vec k)|}\ \longrightarrow\ \frac{dS_E}{|\nabla_{\vec k}E_n(\vec k)|}.
$$

![图 23](/posts/solid-state-physics-note-3/fig_23.png)

从而

$$
N_n(E)=\begin{cases} \dfrac{2V}{(2\pi)^3}\displaystyle\iint\frac{dS_E}{|\nabla_{\vec k}E_n(\vec k)|}, & 3\mathrm D,\\[10pt] \dfrac{2S}{(2\pi)^2}\displaystyle\int\frac{dl_E}{|\nabla_{\vec k}E_n(\vec k)|}, & 2\mathrm D,\\[10pt] \dfrac{2L}{2\pi}\,\dfrac{2}{|dE_n/dk|_E}, & 1\mathrm D. \end{cases} \qquad\text{总能态密度}\quad N(E)=\sum_nN_n(E).
$$

### 4.7.1　自由电子能态密度

$E(\vec k)=\frac{\hbar^2k^2}{2m}$，$|\nabla_{\vec k}E(\vec k)|=\frac{\hbar^2k}{m}=\frac{\hbar}{m}\sqrt{2mE}$，从而

$$
N(E)=\frac{2V}{(2\pi)^3}\int\frac{dS}{|\nabla_{\vec k}E(\vec k)|}=\frac{V}{2\pi^2}\Big(\frac{2m}{\hbar^2}\Big)^{3/2}\sqrt E , \qquad N(E)\propto\begin{cases}\sqrt E, & 3\mathrm D\\ 1, & 2\mathrm D\\ 1/\sqrt E, & 1\mathrm D\end{cases}
$$

低激发态能态密度在低温配分函数中贡献最大：低激发态被热运动激发概率大 $\hookrightarrow$ $N(E\to0)$ 大，涨落大，有序度小。 **低激发态能态密度决定体系的有序度 & 相变**。自由电子气体系：

- 1D：$N(E\to0)\to\infty$，涨落大，无长程序；

- 2D：$N(E\to0)\to\text{Const}$，准长程序（K–T 相变）；

- 3D：$N(E\to0)\to0$。

实际问题中，$\{\mathrm{C{=}H}\}$ 聚乙炔视为**准一维**链状分子。准一维体系：链与链之间波函数弱耦合； 现象：Peierls 失稳，Kohn 反常。半导体反型层、异质结构、液 He 表面吸附单层电子视为**二维电子气**系统；现象：量子 Hall 效应，K–T 相变，分数统计。

### 4.7.2　能带电子的态密度

取决于近似计算方法。

**例 9** 3D 紧束缚立方晶体 s 电子能带　 紧束缚的能带级数 $n$ 的划分与孤立原子能带划分一致。

$$
E_s(\vec k)=E_s-J_0-2J_1(\cos k_xa+\cos k_ya+\cos k_za)\qquad(\text{}J_1\text{ 各向同性：s 电子}).
$$

在极小值 $E_{s,\min}=E_s-J_0-6J_1$ 附近展开：

$$
\begin{aligned}E_s(\vec k\to0)&=E_s-J_0-6J_1+a^2J_1(k_x^2+k_y^2+k_z^2)=E_s-J_0-6J_1+a^2J_1k^2\\&=E_{s,\min}+\frac{\hbar^2}{2m^*_-}k^2,\qquad m^*_-=\frac{\hbar^2}{2a^2J_1}\ (\text{带底有效质量}).\end{aligned}
$$

此附近的能态密度

$$
N(E)=\frac{2V}{(2\pi)^3}\int\frac{dS_E}{|\nabla_{\vec k}E(\vec k)|}=\frac{V}{2\pi^2}\Big(\frac{2m^*_-}{\hbar^2}\Big)^{3/2}(E-E_{\min})^{1/2}.
$$

在极大值 $E_{s,\max}=E_s-J_0+6J_1$ 附近展开：

$$
E_s\Big(\vec k\to\big(\pm\tfrac{\pi}{a},\pm\tfrac{\pi}{a},\pm\tfrac{\pi}{a}\big)\Big)=E_{\max}-a^2J_1(\delta k_x^2+\cdots)=E_{\max}+\frac{\hbar^2}{2m^*_+}\delta k^2,
$$

$$
m^*_+=-\frac{\hbar^2}{2a^2J_1}\ (\text{带顶有效质量}),
$$

$$
N(E)=\frac{V}{2\pi^2}\Big(\frac{2|m^*_+|}{\hbar^2}\Big)^{3/2}(E_{\max}-E)^{1/2}.
$$

在极值附近，能谱、能态密度与自由电子气一致。

一般而言

$$
N(E)=\frac{V}{(2\pi)^3aJ_1}\int\frac{dS_E}{\sqrt{\sin^2k_xa+\sin^2k_ya+\sin^2k_za}} .
$$

在 $|\nabla_{\vec k}E(\vec k)|=0$ 的各点，将出现奇异性：**van Hove 奇点**（van Hove singularity）。 $\vec k=(\frac{\pi}{a},0,0)$、$\vec k=(\frac{\pi}{a},\frac{\pi}{a},0)$：2 类鞍点。在 van Hove 奇点处，$N(E)$ 一阶导不连续。

![图 24](/posts/solid-state-physics-note-3/fig_24.png)

---

## Part.2　自由电子气、Bloch 电子的准经典运动、能带论的局限

今天久违的运动了，结果大退步😣

不过至少运动了，补充了久违的多巴胺😄

最近考了电动考炸了，原因是考前在泛读广相，但广相qs有趣，虽然张量算来算去也记不住，但是看到一些之前听过的高大上的“Schwarzschild解”、“水星进动”啥的还是很 亦可赛艇 的。

最近还想学QFT啥的但是能力有限，感觉得先把群论、量子（2）补上才能继续TAT

要期末了还要考托福，冲冲冲！

（P.S. 很久没学固体了QAQ）

## Chap. 5　金属电子论

先进入 Chap. 5 金属电子论。

## 5.1　自由电子 Fermi 气体

### 5.1.1　Fermi–Dirac 分布

金属物理性质 $\longrightarrow$ 导带电子。 单电子近似下（其他电子化为平均场势），导带电子可看作**近似独立的粒子系**。 电子在其中有一系列本征态（这由能带理论确定），而宏观上，电子按照 Fermi–Dirac 分布排布在这些本征态上（平衡态）：

$$
f(E)=\frac{1}{e^{(E-E_F)/k_BT}+1} .
$$

这给出一个能量为 $E$ 的量子态被电子（1 个，因为 Pauli 原理）占据的概率。归一化条件

$$
\sum_{\text{所有量子态}}f(E)=N\ (\text{电子总数}),
$$

将对态的求和（能级求和）变为对 $E$ 的积分，由能带论

$$
\int_0^\infty f(E)N(E)\,dE=N .
$$

归一化条件用于确定**费米能**（Fermi energy） $E_F$（亦即化学势 $\mu(T)$）。

### 5.1.2　基态（$T=0$ K）分布函数 $f_0(E)$ & 自由电子气费米能 $E_F^0$

$$
T=0:\qquad f_0(E)=\begin{cases}1, & E\le E_F^0\\ 0, & E>E_F^0\end{cases}=H(E_F^0-E).
$$

$E\le E_F^0$ 态全被占满，$E>E_F^0$ 态全空，$E_F^0$ 为价电子最高能量。有 $-\frac{\partial f_0}{\partial E}=-H'(E_F^0-E)=\delta(E_F^0-E)$。

对自由电子气 $E(\vec k)=\frac{\hbar^2k^2}{2m}$，$N(E)=\frac{V}{2\pi^2}\big(\frac{2m}{\hbar^2}\big)^{3/2}\sqrt E$，从而

$$
N=\int_0^\infty f_0(E)N(E)\,dE=\frac{V}{2\pi^2}\Big(\frac{2m}{\hbar^2}\Big)^{3/2}\int_0^{E_F^0}\sqrt E\,dE ,
$$

> **【自由电子气的 0 K 费米能】**
> 
> $$E_F^0=\frac{\hbar^2}{2m}\Big(\frac{3\pi^2N}{V}\Big)^{2/3}=\frac{\hbar^2}{2m}(3\pi^2n)^{2/3},$$
>
> 0 K 费米能仅与数密度 $n$ 有关。
>

基态能 $U_0=\int_0^\infty EN(E)f_0(E)\,dE$，电子平均能量 $\bar\varepsilon_0=\frac{U_0}{N}=\frac35E_F^0$。零温压强

$$
p_0=-\Big(\frac{\partial F_0}{\partial V}\Big)_T=-\Big(\frac{\partial(U-TS)}{\partial V}\Big)_{T=0\,\mathrm K}=-\Big(\frac{\partial U_0}{\partial V}\Big)=\frac23\frac{U_0}{V}=\frac25nE_F^0 .
$$

一般金属 $n\sim10^{23}/\mathrm{cm}^3$，$m\sim10^{-27}$ g，$E_F^0\sim1.6$ eV，$\bar v_0\sim10^8$ cm/s，$p_0\sim10^{10}$ Pa，**压强很大**。

### 5.1.3　激发态（$T\neq0$ K）的费米能 $E_F$

基态费米能 $E_F^0$ 很高，$T_F=E_F^0/k_B\sim50000$ K；一般 $T/T_F\sim10^{-2}$，则与基态相差很小。

$$
f(E)=\frac{1}{e^{(E-E_F)/k_BT}+1}=\begin{cases}1, & E-E_F\ll-k_BT\quad(e^{(E-E_F)/k_BT}\to0)\\ 1/2, & E=E_F\\ 0, & E-E_F\gg k_BT\quad(e^{(E-E_F)/k_BT}\to\infty)\end{cases}
$$

且

$$
-\frac{\partial f(E)}{\partial E}=\frac{1}{k_BT}\,\frac{1}{\big(e^{(E-E_F)/k_BT}+1\big)\big(e^{-(E-E_F)/k_BT}+1\big)}\approx\delta(E-E_F).
$$

则归一化条件 $\int_0^\infty f(E)N(E)\,dE=N$ 可用近似：令 $Q(E)=\int_0^EN(E')\,dE'$，$Q'(E)=N(E)$，则

$$
N=\int_0^\infty f(E)N(E)\,dE=\int_0^\infty f(E)\,d\big(Q(E)\big)=f(E)Q(E)\Big|_0^\infty-\int_0^\infty Q(E)f'(E)\,dE .
$$

由于 $f(\infty)=Q(0)=0$，$N=\int_0^\infty Q(E)\big(-f'(E)\big)dE$。$-f'(E)\approx\delta(E_F-E)$ 仅在 $E_F$ 附近很高，可将 $Q(E)$ 在 $E_F$ 附近展开

$$
Q(E)\approx Q(E_F)+Q'(E_F)(E-E_F)+\tfrac12Q''(E_F)(E-E_F)^2+\cdots
$$

从而

$$
\begin{aligned} N&\approx Q(E_F)\int_{-\infty}^{+\infty}\Big(-\frac{\partial f}{\partial E}\Big)dE \\&\quad+Q'(E_F)\underbrace{\int_{-\infty}^{+\infty}(E-E_F)\frac{1}{k_BT}\frac{1}{\big(e^{(E-E_F)/k_BT}+1\big)\big(e^{-(E-E_F)/k_BT}+1\big)}dE}_{\text{奇函数}\ =0}\\ &\quad+\frac12Q''(E_F)\int_{-\infty}^{+\infty}(E-E_F)^2\frac{1}{k_BT}\frac{1}{\big(e^{(E-E_F)/k_BT}+1\big)\big(e^{-(E-E_F)/k_BT}+1\big)}dE\\ &=Q(E_F)+\frac12N'(E_F)(k_BT)^2\underbrace{\int_{-\infty}^{+\infty}\frac{\xi^2d\xi}{(e^\xi+1)(e^{-\xi}+1)}}_{=\pi^2/3}\\ &=Q(E_F)+\frac{\pi^2}{6}N'(E_F)(k_BT)^2 , \end{aligned}
$$

其中第一项 $=\big(f(0)-f(\infty)\big)Q(E_F)=Q(E_F)$。由于 $E_F$ 与 $E_F^0$ 很接近，展开至 $(k_BT)^2$：

$$
N\approx\underbrace{Q(E_F^0)}_{=N}+(E_F-E_F^0)Q'(E_F^0)+\frac{\pi^2}{6}Q''(E_F^0)(k_BT)^2 ,
$$

从而

> **【有限温度费米能】**
> 
> $$E_F=E_F^0-\frac{\pi^2}{6}\frac{Q''(E_F^0)}{Q'(E_F^0)}(k_BT)^2=E_F^0-\frac{\pi^2}{6}\frac{N'(E_F^0)}{N(E_F^0)}(k_BT)^2 .$$
>

由于 $N(E)\propto\sqrt E$（3D），则

$$
E_F=E_F^0\Big[1-\frac{\pi^2}{12}\Big(\frac{k_BT}{E_F^0}\Big)^2\Big].
$$

自由电子 Fermi 气的**简并性很强**，与 MB 分布很不同。条件

$$
E_F(T)\approx E_F^0\gg k_BT\qquad\text{or}\qquad n\gg n_{\text{临界}}=\frac{1}{3\pi^2}\Big(\frac{2mk_B}{\hbar^2}\Big)^{3/2}T^{3/2}.
$$

### 5.1.4　自由电子气比热容

$U(T)=\int_0^\infty EN(E)f(E)\,dE$，利用类似的近似方法计算：令 $R(E)\equiv\int_0^EE'N(E')\,dE'$，$R'(E)=EN(E)$，得

$$
U(T)=\int_0^\infty f(E)\,d\big(R(E)\big)=f(E)R(E)\Big|_0^\infty+\int_0^\infty R(E)\big(-f'(E)\big)dE .
$$

$f(\infty)=0$，$R(0)=0$，则 $U(T)=\int_0^\infty R(E)\big(-f'(E)\big)dE$。类似得

$$
U(T)=R(E_F^0)+(E_F-E_F^0)R'(E_F^0)+\frac{\pi^2}{6}R''(E_F^0)(k_BT)^2 ,
$$

$$
E_F^0-E_F\approx\frac{\pi^2}{12E_F^0}(k_BT)^2,\qquad R'(E_F^0)=E_F^0N(E_F^0),\qquad R''(E_F^0)=N(E_F^0)+E_F^0N'(E_F^0).
$$

由 $N(E)\propto\sqrt E$ 得

$$
U(T)=U_0+\underbrace{\frac{\pi^2}{6}N(E_F^0)(k_BT)^2}_{\text{热激发能量}} .
$$

**定性分析**：在温度 $T$ 时，仅 $E_F^0$ 附近 $k_BT$ 范围内的电子被热激发：激发数 $\sim N(E_F^0)k_BT$，激发能量 $\sim k_BT$ （再加 $\frac{\pi^2}{6}$ 因子即得 $U(T)$）。

![图 25](/posts/solid-state-physics-note-3/fig_25.png)

比热

$$
C_V=\Big(\frac{\partial U}{\partial T}\Big)_V=\frac{\pi^2}{3}N(E_F^0)k_B^2T,\qquad N(E_F^0)=\frac{V}{2\pi^2}\Big(\frac{2m}{\hbar^2}\Big)^{3/2}\sqrt{E_F^0}=\frac{3N}{2E_F^0},
$$

> **【自由电子气比热】**
> 
> $$C_V=\frac{\pi^2}{2}Nk_B\frac{T}{T_F}.$$
>

这也解释了固体比热中无电子平动部分 $\frac32nk_B$：因为室温下 $T/T_F^0\sim1\%$，且此时仅费米面上电子被热激发，从而 $C_V^{\text{electron}}$ 对 $C_V^{\text{total}}$ 贡献很小。

$$
C_V^{\text{total}}=C_V^{\text{lattice}}+C_V^{\text{electron}}\xrightarrow{\ T\to0\ }\gamma T+bT^3,\qquad \gamma=\frac{\pi^2}{2}\frac{Nk_B}{T_F},\quad b=\frac{12}{5}\pi^4\frac{Nk_B}{\Theta_D^3},
$$

其中 $T\to0$ 时 $C_V^{\text{lattice}}\propto T^3$，$C_V^{\text{electron}}\propto T$。$\gamma T=bT^3$：很低温下 $C_V^{\text{lattice}}$ 和 $C_V^{\text{electron}}$ 占主导地位分界的特征温度

$$
T^c=\sqrt{\frac{5}{24\pi^2}\frac{\Theta_D^3}{T_F}},\qquad\text{e.g.}\ T^c_{\mathrm{Cu}}=4.6\,\mathrm K .
$$

$\frac{C_V}{T}=\gamma+bT^2$，则斜率为 $b$、截距为 $\gamma$，可用直线拟合求 $\gamma$、$b$。

很多金属在自由电子气 model 下符合很好；过渡金属符合差 $\to$ free electron gas model 太粗糙。

元素；$\gamma_{\exp}$/(mJ mol$^{-1}$ K$^{-2}$)；$\gamma_{\exp}/\gamma_{\text{free}}$；元素；$\gamma_{\exp}$/(mJ mol$^{-1}$ K$^{-2}$)；$\gamma_{\exp}/\gamma_{\text{free}}$。

Li；1.6；2.2；Bi；0.08；0.045。

Na；1.4；1.3；Sb；0.11；0.067。

K；2.1；1.3；Ti；3.4；6.1。

Cu；0.70；1.4；V；9.3；16。

Ag；0.65；1.0；Cr；1.4；1.8。

Au；0.73；1.1；Mn（$\gamma$ 相）；9.2；15。

Mg；1.3；1.3；Fe；5.0；8.0。

Al；1.4；1.5；Co；4.7；7.1。

Pb；3.0；2.0；Ni；7.0；11。

。

一些金属元素电子比热容系数的实验值 $\gamma_{\exp}$ 及其与自由电子气体理论值 $\gamma_{\text{free}}$ 的比较（过渡族金属 $\gamma_{\text{free}}$ 的计算除 Cr 的 $Z$ 取 1 外，其他 $Z=2$）。

应考虑周期势场，求严格的（而非自由电子气的）能态密度 $N(E_F^0)$：不同金属 $N(E_F^0)$ 不一样；但在 free electron gas 中 $N(E_F^0)=\frac{V}{2\pi^2}\big(\frac{2m}{\hbar^2}\big)^{3/2}\sqrt{\frac{\hbar^2}{2m}\big(\frac{3\pi^2N}{V}\big)^{2/3}}$ 十分确定。

过渡金属：未满的 s 带、d 带 $\to$ 内层电子窄能带，5 个 d 带能带交叠，态密度大；且 d、s 带交叠大，$E_F^0$ 位于 d 带中。 从而过渡金属 $N(E_F)$ 很大，有很大的电子比热容。

1970s 以来，发现高 $\gamma$ 合金，$N(E_F)$ 很大，**电子有效质量 $m^*$ 大**，从而称为**重费米子**（heavy fermion）。

![图 26](/posts/solid-state-physics-note-3/fig_26.png)

## 5.2　金属的 Fermi 面

$\vec k$ 空间中 $E(\vec k)=E_F$ 的曲面，且在 $T=0$ K 时，$E_F$ 为电子占据态与未占据态的分界面。

回到第 4 章。

## 4.8　Bloch 电子的动力学性质

之前讨论了周期势场中单电子的本征态和本征能量（解周期势场中的定态 Schrödinger 方程），这是很有意义的：

- 之后便可以根据统计物理，讨论电子平衡态（按能量分布）；

- 还可以讨论外场的量子跃迁问题（热激发、光吸收）。

讨论电子在外场中的行为时，还应考虑**外场势 $U$**。此时电子态、能量随 $t$ 变化，必须求解包括外势场在内的 **TDSE**：

$$
-\frac{\hbar}{i}\frac{\partial\psi}{\partial t}=(\hat H+U)\psi\quad(U\ \text{为外场}),
$$

$$
\hat H=T+V=-\frac{\hbar^2}{2m}\nabla^2+V(\vec r),\quad V(\vec r)=V(\vec r+\vec R_l)\ (\text{晶体周期势}).
$$

对此问题的处理：

- 将 $\psi$ 以本征函数为基展开：**Bloch 表象**；

- or 用 Bloch 函数定义完备的 Wannier 局域函数：**Wannier 表象**。

但某些情况下可将电子视为**经典粒子**。

### 4.8.1　电子的准经典近似

① **波包、电子的坐标**。晶体中 $\longrightarrow$ 电子本征态 $\vec k$、本征能量 $E(\vec k)$（Bloch 本征态）：波矢完全确定，坐标完全不确定。 实际：$(\vec k-\Delta\vec k,\vec k+\Delta\vec k)$ 形成的**波包**（wave packet）。

$$
\text{Bloch 本征态}\quad\psi^n_{\vec k}(\vec r,t)=e^{i[\vec k\cdot\vec r-E_n(\vec k)t/\hbar]}u^n_{\vec k}(\vec r) \ \xrightarrow{\ \text{波包}\ }
$$

$$
\psi^n_{\vec k}(\vec r,t)=\frac{1}{\Delta k}\int_{k_0-\frac{\Delta k}{2}}^{k_0+\frac{\Delta k}{2}}u^n_{\vec k}(\vec r)\exp\Big[i\Big(\vec k\cdot\vec r-\frac{E_n(\vec k)}{\hbar}t\Big)\Big]dk
$$

（$\vec k$ 准连续分布，可用积分）。$u^n_{\vec k}(\vec r)$ 随 $\vec k$ 变化缓慢，令 $\delta\vec k=\vec k-\vec k_0$：

$$
\psi^n_{\vec k}(\vec r,t)=\frac{u^n_{\vec k_0}(\vec r)}{\Delta k}\exp\Big(i\Big(\vec k_0\cdot\vec r-\frac{E_n(\vec k_0)}{\hbar}t\Big)\Big) \int_{-\frac{\Delta k}{2}}^{\frac{\Delta k}{2}}\exp\Big\{i\Big[\delta\vec k\cdot\Big(\vec r-\frac{\nabla_{\vec k}E_n(\vec k)|_{\vec k_0}}{\hbar}t\Big)\Big]\Big\}d(\delta\vec k).
$$

写为 3 重积分：

$$
\psi^n_{\vec k}(\vec r,t)\approx\psi^n_{\vec k_0}(\vec r,t)\prod_{i=1}^3\frac{\sin\big(\frac{\Delta k_i}{2}\xi_i\big)}{\frac{\Delta k_i}{2}\xi_i}=\psi^n_{\vec k_0}(\vec r,t)\,\underbrace{A(\vec r,t)}_{\text{波包}}, \qquad \xi_i=x_i-\frac1\hbar\Big(\frac{\partial E_n(\vec k)}{\partial k_i}\Big)_{\vec k_0}t ,
$$

$$
{}|\psi^n_{\vec k}(\vec r,t)|^2=|\psi^n_{\vec k_0}(\vec r,t)|^2\,|A(\vec r,t)|^2 .
$$

![图 27](/posts/solid-state-physics-note-3/fig_27.png)

> **【波包的中心与速度】**
>
> 中心位置 $\bar{\vec r}=\frac1\hbar\nabla_{\vec k}E_n(\vec k)\big|_{\vec k_0}t$，速度 $\bar{\vec v}=\nabla_{\vec k}E_n(\vec k)\big|_{\vec k_0}/\hbar=\frac1m\langle\vec k|\hat{\vec p}|\vec k\rangle$。

$k$ 不确定度 $|\Delta k|$，$r$ 不确定度 $\frac{2\pi}{|\Delta k|}$。

### 4.8.2　波包在外场中的运动，Bloch 电子的准动量

Ehrenfest Thm：$\dfrac{d\langle A\rangle}{dt}=\dfrac{i}{\hbar}\langle[H,A]\rangle$。

**1D**：$T(a)\psi_k(x)=e^{ika}\psi_k(x)$。这通常是对一个能带的结果（确定 $n$，即 $\psi^n_k(\vec r)$ 为本征函数）， 但即使是多个能带相同 $k$ 的组合，只要在简约能区中 $\vec k$ 是相同波矢，仍成立。

**均匀外力作用**：$H=H_0-Fx$，$H_0$ 为无外力的周期势场内单电子 Hamiltonian，有 $[H_0,T]=0$（$T$ 为平移算符）。

$$
[\hat H,T(a)]=\hat HT(a)-T(a)\hat H=\hat HT(a)-(\hat H-Fa)T(a)=Fa\,\hat T(a),
$$

从而

$$
\frac{d\langle T\rangle}{dt}=\frac{i}{\hbar}\langle[\hat H,\hat T(a)]\rangle=\frac{iFa}{\hbar}\langle T\rangle , \qquad \langle T\rangle^*\frac{d\langle T\rangle}{dt}=\frac{iFa}{\hbar}|\langle T\rangle|^2,\quad \langle T\rangle\frac{d\langle T\rangle^*}{dt}=-\frac{iFa}{\hbar}|\langle T\rangle|^2,
$$

从而 $\dfrac{d|\langle T\rangle|^2}{dt}=0$。此为复平面内的圆方程（复平面内实轴、虚轴代表 $\hat T$ 的本征值的实部、虚部）。 若最初 $\psi_k$ 是满足周期性边界条件的 Bloch 波，$|\langle T\rangle|^2=e^{ika}\cdot e^{-ika}=1$，之后受外力，则 $|\langle T\rangle|^2=\text{Const}=1$， 从而 $\langle T\rangle$ 沿复平面的**单位圆运动**。写为

$$
\langle T\rangle=e^{ik(t)a}\quad\&\quad\frac{d\langle T\rangle}{dt}=\frac{i}{\hbar}(Fa)\langle T\rangle\quad\Longrightarrow\quad ia\frac{dk(t)}{dt}=\frac{iFa}{\hbar},
$$

> **【准动量的运动方程】**
> 
> $$\hbar\frac{dk(t)}{dt}=\hbar\dot k(t)=F\qquad(\text{动量变化率}=\text{外力}),\qquad\text{三维类似有}\ \hbar\dot{\vec k}(t)=\vec F .$$
>

这与 classical 的情形**相似**，但 $\vec k$ 是**晶体动量**：电子动量不会这样变化，因为还有 lattice 的作用。 从整体来看，整个电子–晶格系统的机械动量将以 $\vec F$ 速率改变。

### 4.8.3　加速度 & 有效质量

以上给出了 Bloch 电子动力学的动量表述。准经典近似中仍可用坐标表述，对群速度

$$
\frac{d\vec v}{dt}=\frac1\hbar\frac{d}{dt}\nabla_{\vec k}E(\vec k)=\frac1\hbar\Big(\frac{d\vec k}{dt}\cdot\nabla_{\vec k}\Big)\nabla_{\vec k}E(\vec k)=\Big(\vec F\cdot\frac{1}{\hbar^2}\nabla_{\vec k}\Big)\nabla_{\vec k}E(\vec k),
$$

这给出了平均加速度 & 外力的关系。与牛顿方程比较：**有效质量**（effective mass） $\{m^{-1}\}=\frac{1}{\hbar^2}\nabla_{\vec k}\nabla_{\vec k}E(\vec k)$。 这样定义的有效质量是二阶张量，可写成分量形式

> **【有效质量张量】**
> 
> $$\Big(\frac{1}{m^*}\Big)_{\alpha\beta}=\frac{1}{\hbar^2}\frac{\partial^2E(\vec k)}{\partial k_\alpha\partial k_\beta},\qquad \frac{dv_\alpha}{dt}=\Big(\frac{1}{m^*}\Big)_{\alpha\beta}F_\beta .$$
>

由微分可交换次序 $\to$ $(\frac{1}{m^*})_{\alpha\beta}=(\frac{1}{m^*})_{\beta\alpha}$ $\to$ 可对角化。在主轴坐标下

$$
\frac{1}{m^*_{\alpha\alpha}}=\frac{1}{\hbar^2}\frac{\partial^2E(\vec k)}{\partial k_\alpha^2},\qquad m^*_{\alpha\alpha}\frac{dv_\alpha}{dt}=F_\alpha .
$$

**例 10** sc 晶体 s 电子紧束缚近似能带　 $E_s(\vec k)=E_s-J_0-2J_1(\cos k_xa+\cos k_ya+\cos k_za)$，易得 $k_x,k_y,k_z$ 已为主轴坐标，则

$$
m^*_{\alpha\alpha}=\frac{\hbar^2}{2a^2J_1}(\cos k_\alpha a)^{-1}.
$$

1.  能带底 $\vec k=(0,0,0)$：$m^*_{\alpha\alpha}=\frac{\hbar^2}{2a^2J_1}$，正标量；

2.  能带顶 $\vec k=(\pm\frac{\pi}{a},\pm\frac{\pi}{a},\pm\frac{\pi}{a})$：$m^*_{\alpha\alpha}=-\frac{\hbar^2}{2a^2J_1}$，负标量；

3.  鞍点 $\vec k=(\pm\frac{\pi}{a},0,0)$：$m^*_{xx}=-\frac{\hbar^2}{2a^2J_1}$，$m^*_{yy}=m^*_{zz}=\frac{\hbar^2}{2a^2J_1}$。

**Note**：从而电子对外场的响应与能带结构有关。宽能带，$E(\vec k)$ 随 $\vec k$ 变化大 $\to$ $m^*$ 小；窄——反之。 从紧束缚观点来看：外层电子波函数交叠多，$J_1$ 大，能带宽，有效质量 $m^*$ 较小；内层电子 $m^*$ 较大，**定域性更强**。

### 4.8.4　准经典近似的物理含义

外场作为一种**力**出现在 $\vec r$（波包位置）和 $\vec k$（波矢）变化的方程中。这要求外场相比波包尺度是时空缓变场 （一个波包尺度上外场几乎不变；一个周期……），而内场的周期势无法做到，or Bloch 电子本身已考虑周期势 $\longrightarrow$ **部分经典处理**：对外场经典处理，对离子周期势量子处理。

## 4.9　Bloch 电子在恒定电场中的准经典运动

准经典运动方程 $\hbar\dfrac{d\vec k}{dt}=-e\vec E$，$\vec k(t)=\vec k(0)-\dfrac{e\vec E}{\hbar}t$：每个电子的波矢以同一速率向 $\vec E$ 反向运动。

1.  自由电子，无内势场，无能带：$E(\vec k)=\frac{\hbar^2k^2}{2m}$，从而 $\vec v(\vec k)=\frac{\hbar\vec k}{m}$，$\vec v(t)=\frac{\hbar}{m}\vec k(0)-\frac{e\vec E}{m}t$，电子将被不断加速。

2.  Bloch 电子：$\vec v(\vec k(t))=\vec v\big[\vec k(0)-\frac{e\vec E}{\hbar}t\big]$，$\vec v(\vec k)=\frac1\hbar\nabla_{\vec k}E(\vec k)$，能带结构复杂。

而由于 $\vec v(\vec k)$ 和 $E(\vec k)$ 均为 $\vec k$ 空间的周期函数，从而当若 $\vec E\parallel\vec K_n$，则 $\vec v(\vec k(t))$ 将**随时间振荡**。

以 1D 情形为例：$t=0$ 时 $k=0$，$m^*>0$，则 $k$ 变大，$v(k)$ 变大；而过 $A$ 点后，$m^*<0$，$k$ 变大但 $v(k)$ 减小。 过了 1BZ 后，$C$ 与 $C'$ 等价，电子在 $k$ 空间中循环运动。**这种特性是周期场造成的**，具体体现在能带 $E(\vec k)$ 的作用。

![图 28](/posts/solid-state-physics-note-3/fig_28.png)

而 $\vec v$ 的周期运动将导致**交变电流**：**Bloch 振荡**（Bloch oscillation），

$$
T_B=\frac{2\pi/d}{eE/\hbar}\quad(2\pi/d:\ \text{沿电场方向区界距离}),\qquad 1\mathrm D:\ \omega_B=eEd/\hbar .
$$

### 4.9.2　碰撞、弛豫时间、金属电导率公式

从电子的准经典动力学方程出发，得到违背实验结论：因为准经典动力学无碰撞机制的弹道方程。 自由电子完全忽略原子实散射；Bloch 电子的离子势是严格周期势，得到的 Bloch 波函数是定态解，处于 $\psi^n(\vec k)$ 态有永不衰减的速度 $\frac1\hbar\nabla_{\vec k}E(\vec k)$。

实际晶体总有碰撞，可唯象地用**弛豫时间**（relaxation time） $\tau$（平均碰撞时间间隔）描述。从而仅当 $\tau\gg T_B$ 可观察到 Bloch 振荡，这要求晶体纯净 & 温度低。 等效阻力：

$$
\hbar\Big(\frac{d}{dt}+\frac1\tau\Big)\delta k=F .
$$

对自由电子气，$\vec v(\vec k)=\frac{\hbar\vec k}{m}$，则上式变为 $m\big(\frac{d}{dt}+\frac1\tau\big)v_d=F$；稳定时 $\frac{d}{dt}\vec v_d=0$，从而有

$$
\vec v_d=-\frac{e\tau\vec E}{m},\qquad \vec J=n(-e)\vec v_d=\frac{ne^2\tau}{m}\vec E=\sigma\vec E,\qquad \sigma=\frac{ne^2\tau}{m}.
$$

这是**仅适用于自由电子气的唯象理论**！对于 Bloch 电子，由于 $v=\frac1\hbar\nabla_{\vec k}E(\vec k)$ 且有能带结构，不同粒子的 $m^*$、$\tau$ etc. 与 $\vec k$ 有关，应将电子按能量分布加入考虑。

### 4.9.3　满带电子不导电（准经典运动方程的结论）

固体能带对称性 $E_n(\vec k)=E_n(-\vec k)$，$\vec v(\vec k)=\frac1\hbar\nabla_{\vec k}E_n(\vec k)$ $\to$ $\vec v(-\vec k)=-\vec v(\vec k)$。 一个能带对电流的贡献 $\vec I=\sum_{\text{有电子占据的}\,\vec k}-e\vec v(\vec k)$。对于满带，$\vec k$ 态有，$-\vec k$ 态也有：$-e\vec v(\vec k)+(-e)\vec v(-\vec k)=0$，从而无贡献。

再外加恒定电场，有 $\dot{\vec k}=-\frac1\hbar e\vec E$：所有态以 $\dot{\vec k}=-\frac1\hbar e\vec E$ 移动，这对于均匀填充的满带仍有均匀的对称性 $\to$ $I_{\text{tot}}=0$。

### 4.9.4　近满带 & 空穴

（仅有少数电子的带，电子视为载流子即可。）

① **空穴**。满带 $\xrightarrow{\text{没填满}}$ 近满带，e.g. $\vec k_e$ 位缺失：

$$
\vec I=\sum_{\text{填充的}\,\vec k}(-e)\vec v(\vec k)=\sum_{\text{所有}\,\vec k}(-e)\vec v(\vec k)-(-e)\vec v(\vec k_e)=e\,\vec v(\vec k_e),
$$

相当于有带 $+e$ 的载流子以 $\vec v(\vec k_e)=\frac1\hbar\nabla_{\vec k}E|_{\vec k_e}$ 移动 $\to$ **空穴**（hole）。 缺了少数电子的近满带 $\longrightarrow$ 仅用几个空穴描述，simple！

② **空穴的性质**

1.  遗失 $\vec k_e$ 电子。定义剩余电子总波矢 $\sum_{\vec k\neq\vec k_e}\vec k\equiv\vec k_h=-\vec k_e$，将此系统视为一个空穴：**空穴的波矢 $-\vec k_e$**。

2.  空穴的能量 $E_h(\vec k_h)=-E_e(\vec k_e)$，定义能量零点为满带态。如右图，将原点设在带顶。

3.  $\vec v_h(\vec k_h)\overset{?}{=}\vec v_e(\vec k_e)$：$\nabla_{\vec k_h}E_h(\vec k_h)=(-\nabla_{\vec k_e})(-E(\vec k_e))$，**空穴速度 $=$ 遗失电子速度**。

4.  $m_h^*=-m_e^*$：$m^*\propto1/\frac{d^2E}{dk^2}$，而两者 $E(\vec k)$ 相反；在价带顶附近 $m_e^*<0$，则 $m_h^*>0$。

5.  外加电磁场时空穴的 quasi-classical 运动方程

$$
\hbar\frac{d\vec k_h}{dt}=e\big(\vec E+\vec v_h\times\vec B\big)\qquad(\text{正电荷运动方程}).
$$

![图 29](/posts/solid-state-physics-note-3/fig_29.png)

### 4.9.5　导体、绝缘体、半导体的能带特征

经过以上讨论：

- 导体：有未满带；

- 绝缘体：所有能带中仅有全满 or 全空带；

- 半导体：0 K 时全满 / 空，禁带很窄；有限温度时，少量满带电子激发到空带，形成有少量空穴的价带及有少量电子的。

对一个 $N$ 个初基元胞的晶体，每个能带可容纳 $2N$ 个电子。从而

- 每个初基元胞有**奇数个**价电子 $\to$ 导体（不可能填满整数个能带：$2N\times\mathbb Z$）；

- **偶数个**价电子：若有能带重叠，则为导体；若有小的带隙（$\sim1$ eV），则为半导体；大带隙则为绝缘体。

e.g.

- 一价碱金属：1 个价电子 $\longrightarrow$ 良导体；

- 二价碱土金属：2 个价电子，但 s、p 带有交叠 $\longrightarrow$ 金属特性；

- Si、Ge：f.c.c. 结构，电子组态 $ns^2np^2$，8 个价电子，能带不交叠，禁带宽度 $\sim1$ eV，半导体；金刚石 $\sim5$ eV，绝缘体。

能带论成功解释了金属、半导体、绝缘体，也有无法解释的情况。

## 4.10　Bloch 电子在恒定磁场中的准经典运动

### 4.10.1　恒定磁场下的动力学

准经典动力学

$$
\begin{cases}\hbar\dot{\vec k}=-e\vec v(\vec k)\times\vec B,\\[2pt] \vec v(\vec k)=\dot{\vec r}=\dfrac1\hbar\nabla_{\vec k}E(\vec k).\end{cases}
$$

从而 $\vec k$ 沿 $\vec B$ 方向分量守恒；同时 $\vec v\parallel\nabla_{\vec k}E(\vec k)$，则 $\dot{\vec k}\perp\nabla_{\vec k}E(\vec k)$，仅在等能面上移动 $\longrightarrow$ 在与 $\vec B$ 垂直的平面 & 等能面交线上运动。$\vec v(\vec k)$ 从低能量指向高能量（假定 $\vec H\parallel k_z$）。

电子在 $\vec r$ 空间轨道绕磁场螺旋运动：

$$
\hat B\times\hbar\dot{\vec k}=-eB\big[\dot{\vec r}-\hat B(\hat B\cdot\dot{\vec r})\big]=-eB\,\dot{\vec r}_\perp,\qquad \dot{\vec r}_\perp=\dot{\vec r}-\hat B(\hat B\cdot\dot{\vec r})\ \ (\dot{\vec r}\ \text{在垂直}\ \hat B\ \text{方向的投影}).
$$

积分：

$$
\vec r_\perp(t)-\vec r_\perp(0)=-\frac{\hbar}{eB}\hat B\times\big[\vec k(t)-\vec k(0)\big]=-\frac{\hbar}{eB}\hat B\times\big(\vec k_\perp(t)-\vec k_\perp(0)\big).
$$

$\vec k(t)-\vec k(0)$ 在与 $\hat B$ 垂直平面内，$\hat B\times\Delta\vec k$ 得与 $\vec k(t)$ 轨迹相似而绕 $\hat B$ 转 $-\pi/2$ 的曲线：

> **【$r$ 空间与 $k$ 空间轨道】**
>
> $r$ 空间电子轨道在与 $\hat B$ 垂直方向上的投影与 $k$ 轨道**相似**（尺度 $\frac{\hbar}{eB}$，转 $-\pi/2$）。

对自由电子，等能面为球面 $\to$ $k$ 空间轨道为平面切出的圆，闭轨道；但 Bloch 电子等能面一般非球面 $\to$ 不一定为圆，不一定闭合。

沿一条轨道从 $\vec k_1$ 到 $\vec k_2$ 的时间

$$
t_2-t_1=\int_{k_1}^{k_2}\frac{dk}{|\dot{\vec k}|},\qquad |\dot{\vec k}|=\frac{eB}{\hbar^2}\big|\nabla_{\vec k}E(\vec k)_\perp\big|\ (\text{垂直于}\ \vec B\ \text{的分量}),
$$

从而

$$
t_2-t_1=\frac{\hbar^2}{eB}\int_{k_1}^{k_2}\frac{dk}{|\nabla_{\vec k}E(\vec k)_\perp|}\qquad(\text{对应}\ \nabla_{\vec k}E(\vec k)\ \text{的垂直分量}).
$$

由

$$
\delta E=\nabla_{\vec k}E(\vec k)\cdot\delta\vec k=\big|\nabla_{\vec k}E(\vec k)_\perp\big|\,\delta k_\perp
$$

（$\delta\vec k$：沿某方向走 $\delta\vec k$；$\perp$：沿与 $\vec B$ 垂直平面），$\delta k_\perp$ 为相邻 $E$、$E+\delta E$ 等能面垂直 $\vec B$ 截出的等能线的**法线距离**， 从而有 $|\nabla_{\vec k}E_\perp|$，

$$
t_2-t_1=\frac{\hbar^2}{eB}\frac{1}{\delta E}\int_{k_1}^{k_2}\underbrace{\delta k_\perp dk}_{\text{面积元}},\qquad \int_{k_1}^{k_2}\delta k_\perp dk=\delta A_{21}=A_{21}(E+\delta E)-A_{21}(E),
$$

$A_{21}(E)$ 为垂直 $\hat B$ 平面上 $\vec k_1$ 到 $\vec k_2$ 的等能线扫过的面积。

![图 30](/posts/solid-state-physics-note-3/fig_30.png)

从而

$$
t_2-t_1=\frac{\hbar^2}{eB}\frac{\partial A_{21}}{\partial E},\qquad A_{21}=\frac12\int_{k_1}^{k_2}\hat B\cdot(\vec k\times d\vec k)=\frac12\int_{k_1}^{k_2}d\vec k\cdot(\hat B\times\vec k).
$$

对于闭合轨道可求周期（$E$ 与 $E+\delta E$ 等能线要求 $k_z$ 不变）：

> **【回旋周期与回旋频率】**
> 
> $$T(E,k_z)=\frac{\hbar^2}{eB}\frac{\partial A(E,k_z)}{\partial E},\qquad \omega_c(E,k_z)=\frac{2\pi eB}{\hbar^2}\Big(\frac{\partial A(E,k_z)}{\partial E}\Big)^{-1}.$$
>

特别地，对于自由电子气，等能面为球面，从而

$$
A(E,k_z)=\pi(k_E^2-k_z^2)=\pi\Big(\frac{2mE}{\hbar^2}-k_z^2\Big),\qquad \frac{\partial A}{\partial E}=\frac{2\pi m}{\hbar^2},\qquad \omega_c=\frac{eB}{m}\ \text{为常数}.
$$

![图 31](/posts/solid-state-physics-note-3/fig_31.png)

而对于一般的 Bloch 电子，可定义**回旋有效质量**（cyclotron effective mass）（并非有效质量，还与轨道性质有关）：

$$
m_c^*(E,k_z)=\frac{\hbar^2}{2\pi}\frac{\partial A(E,k_z)}{\partial E},\qquad \omega_c(E,k_z)=\frac{eB}{m_c^*(E,k_z)} .
$$

不过当极值点附近有 $E(\mathbf k)=\dfrac{\hbar^2k^2}{2m^*}$ 时，等能面为<u>球面</u>，从而类似自由电子，$m_c^*(E,k_z)=m^*$。

若为 $E(\mathbf k)=\dfrac{\hbar^2}{2}\Big(\dfrac{k_x^2}{m_x^*}+\dfrac{k_y^2}{m_y^*}+\dfrac{k_z^2}{m_z^*}\Big)$，假设外磁场为 $\mathbf B=(\alpha\hat x+\beta\hat y+\gamma\hat z)B$，则

$$
A(E,\hat{\mathbf B})=\frac{2\pi}{\hbar^2}\,\frac{E}{\Big(\dfrac{\alpha^2}{m_y^*m_z^*}+\dfrac{\beta^2}{m_z^*m_x^*}+\dfrac{\gamma^2}{m_x^*m_y^*}\Big)^{1/2}},\qquad \frac{1}{m_c^*}=\Big(\frac{m_x^*\alpha^2+m_y^*\beta^2+m_z^*\gamma^2}{m_x^*m_y^*m_z^*}\Big)^{1/2}.
$$

对一个椭球等能面，电子回旋频率依赖磁场取向。

**稳相原理（stationary-phase principle）.** 一般形状等能面，不同截面对应不同 $\omega_c$ 值，总效果将为所有截面贡献的混合。 但非极值区域相位差相互抵消，极值区域才能叠加，从而起主导作用。 实验上观察这些叠加值，看到的主要是极值轨道的贡献。

![图 32](/posts/solid-state-physics-note-3/fig_32.png)

### 4.10.2　轨道量子化

施加磁场将破坏电子状态的基本量子化图像。

**自由电子气.** $E(\mathbf k)=\dfrac{\hbar^2}{2m}k^2=\dfrac{\hbar^2}{2m}(k_x^2+k_y^2+k_z^2)$，状态用 $k_x,k_y,k_z$ 描述。 若限制在 $L^3$ 立方体内，则 $k_i=\dfrac{2\pi h_i}{L}$ 取分立值，$h_i\in\mathbb Z$。 从而 $\mathbf k$ 在 $k$ 空间密度为 $2L^3/(2\pi)^3$。

在 $k_z$ 方向施加 $\mathbf B$，则 $k_x,k_y$ 不再为好量子数（$k_x,k_y$ 的量子化形式改变）；有新的守恒量：绕 $z$ 的角动量。

$$
\underbrace{E(k_z,n)=\frac{\hbar^2}{2m}k_z^2+\Big(n+\frac12\Big)\hbar\omega_c}_{\text{Landau 能级}},\qquad \omega_c=\frac{eB}{m}\ \text{（自由电子气的回旋频率）}.
$$

这将 $k$ 空间等分为横截面为常量的 **Landau 管**（Landau tube）：$k_x$–$k_y$ 平面动能 $\dfrac{\hbar^2}{2m}(k_x^2+k_y^2)$ 将以 $\hbar\omega_c$ 为单位量子化。

相邻 Landau 环面积差为 $\pi\Delta(k_x^2+k_y^2)=\dfrac{2\pi eB}{\hbar}$，从而电子在 $k$ 空间中回旋轨道面积以 $\dfrac{2\pi eB}{\hbar}$ 为单位量子化。 原先的以 $2L^3/(2\pi)^3$ 为密度分布的本征态，聚集到最近的 Landau 环（总能量不变）。

粗略认为<u>两个 Landau 环之间</u>的态简并到一个 Landau 环上，简并度

$$
D=\frac{2L^2}{(2\pi)^2}\cdot\Delta A=\frac{eBL^2}{\pi\hbar}.
$$

**Bloch 电子.** 但对于 Bloch 电子，将很复杂。不过周期运动总有**玻尔–索末菲量子化条件**（Bohr–Sommerfeld quantization）

$$
\oint_{\mathbf p}\mathbf p\cdot d\mathbf r=(n+\gamma)\,2\pi\hbar,
$$

$\gamma$ 为小于 1 的相位修正因子，自由电子 $\gamma=\tfrac12$。

磁场中电子动量：$\left\{\begin{aligned}&\text{机械动量}\quad \hbar\mathbf k\\ &\text{场动量}\quad -e\mathbf A\end{aligned}\right.$，从而 $\oint\mathbf p\cdot d\mathbf r=\oint\hbar\mathbf k\cdot d\mathbf r-\oint e\mathbf A\cdot d\mathbf r$。

由于 $\hbar\dot{\mathbf k}=-e\,\dot{\mathbf r}\times\mathbf B$，积分 $\hbar\mathbf k=-e\,\mathbf r\times\mathbf B+\mathbf C$，从而

$$
\oint\hbar\mathbf k\cdot d\mathbf r=-e\oint\Big(\mathbf r\times\mathbf B-\frac{\mathbf C}{e}\Big)\cdot d\mathbf r=e\,\mathbf B\cdot\oint\mathbf r\times d\mathbf r=2e\Phi ,
$$

$\Phi$ 为坐标空间中轨道包围磁通。由 Stokes 定理

$$
-e\oint\mathbf A\cdot d\mathbf r=-e\int\nabla\times\mathbf A\cdot d\boldsymbol\sigma=-e\int\mathbf B\cdot d\boldsymbol\sigma=-e\Phi .
$$

从而

$$
\oint\mathbf p\cdot d\mathbf r=e\Phi=(n+\gamma)\,2\pi\hbar .
$$

从而磁通量子化（坐标轨道包围）：

$$
\Phi_n=(n+\gamma)\frac{2\pi\hbar}{e},
$$

即坐标轨道在 $\hat{\mathbf B}$ 投影是量子化的：

$$
A(n,r_\perp)=\frac{2\pi\hbar}{eB}(n+\gamma).
$$

由于 $\mathbf r_\perp(t)-\mathbf r_\perp(0)=-\dfrac{\hbar}{eB}\hat{\mathbf B}\times[\mathbf k(t)-\mathbf k(0)]$，则 $\mathbf r$ 轨道与 $\mathbf k$ 轨道有相似性（面积为长度平方）：

$$
A(n,k_z)=\Big(\frac{eB}{\hbar}\Big)^2A(n,r_\perp)=\frac{2\pi eB}{\hbar}(n+\gamma).
$$

$k$ 空间轨道面积以 $\dfrac{2\pi eB}{\hbar}$ 量子化，这与自由电子一致。

作为一个好的近似，取

$$
\frac{\partial A(n,k_z)}{\partial E}=\frac{A(n+1,k_z)-A(n,k_z)}{E_{n+1}(k_z)-E_n(k_z)}, \qquad\text{从而}\quad E_{n+1}(k_z)-E_n(k_z)=\hbar\omega_c .
$$

## 4.11　Bloch 电子在垂直的恒定电场、磁场中的运动

### 4.11.1　霍尔效应和磁致电阻

从自由电子气的漂移速度理论解释：

$$
m\Big(\frac{d}{dt}+\frac1\tau\Big)\mathbf v=-e(\mathbf E+\mathbf v\times\mathbf B).
$$

在稳定情况下 $\mathbf v=-\dfrac{e\tau}{m}(\mathbf E+\mathbf v\times\mathbf B)$。 以 $\mathbf B$ 沿 $z$ 方向为例，得

$$
\left\{\begin{aligned} v_x&=-\frac{e\tau}{m}E_x-\omega_c\tau\,v_y\\ v_y&=-\frac{e\tau}{m}E_y+\omega_c\tau\,v_x\\ v_z&=0 \end{aligned}\right.\qquad \omega_c=\frac{eB}{m}\ \text{为回旋频率}.
$$

$\mathbf J=-ne\mathbf v$，得 $x$–$y$ 平面内电流密度 $\mathbf J$ 与电场 $\mathbf E$ 的关系

$$
\begin{pmatrix}J_x\\J_y\end{pmatrix}=\frac{\sigma_0}{1+(\omega_c\tau)^2}\begin{pmatrix}1&-\omega_c\tau\\ \omega_c\tau&1\end{pmatrix}\begin{pmatrix}E_x\\E_y\end{pmatrix}, \qquad \sigma_0\equiv\frac{ne^2\tau}{m}\ \text{即无磁场的电导率}.
$$

从而电导率 $\sigma$ 或电阻率 $\rho$ 为一个<u>张量</u>，$\rho$ 为 $\sigma$ 的逆张量：

$$
\begin{pmatrix}E_x\\E_y\end{pmatrix}=\hat\rho\begin{pmatrix}J_x\\J_y\end{pmatrix}=\begin{pmatrix}\dfrac1{\sigma_0}&\dfrac{\omega_c\tau}{\sigma_0}\\[2mm] -\dfrac{\omega_c\tau}{\sigma_0}&\dfrac1{\sigma_0}\end{pmatrix}\begin{pmatrix}J_x\\J_y\end{pmatrix}.
$$

对一个棒形导体 $J_y=0$，从而

$$
E_y=-\frac{\omega_c\tau}{\sigma_0}J_x=-\frac{B}{ne}J_x .
$$

产生与电流横向的电场：**霍尔场** $E_H$。

![图 33](/posts/solid-state-physics-note-3/fig_33.png)

霍尔角 $\theta_H$： $\tan\theta_H=\dfrac{E_H}{E_\parallel}=\dfrac{E_y}{E_x}\Big|_{J_y=0}=-\omega_c\tau=-\dfrac{eB}{m}\tau$。

> **【霍尔系数】**
> 
> $$R_H=\frac{E_y}{BJ_x}=-\frac{1}{ne},\qquad\text{即}\quad E_\perp=R_H\cdot B\cdot J_\parallel\quad(B\text{：磁场；}J_\parallel\text{：平行电流}).$$
>

**磁致电阻**（magnetoresistance）：由于外加磁场导致电阻率的改变。 在自由电子气模型中 $J_y=0\ \to\ E_x=\dfrac1{\sigma_0}J_x=\rho_0J_x$，无改变。 但实验上均观测到了此改变，因为电子气漂移理论忽略能带结构，并假定粒子 $m,\tau$ 等均相同，则所有粒子的 Lorentz 力与 Hall 场力抵消——**单电子模型的缺陷**。

### 4.11.2　双能带模型：霍尔效应和磁致电阻

实际情况下，电子并非自由电子，等能面也并非球面。 速度 $v(\mathbf k)$、有效质量、弛豫时间依赖于能带结构 $E(\mathbf k)$，从而总的<u>平均 Hall Field</u> 不能平衡不同电子在 $\mathbf B$ 中的 Lorentz 力。

更复杂的金属或半导体：输运性质往往由几个（多个）<u>未满能带</u>决定，这对应多种载流子。

![图 34](/posts/solid-state-physics-note-3/fig_34.png)

**双能带模型的 Hall Effect & 磁致电阻.** 前提假设：能带各向同性 $\to$ 各载流子均为<u>单一等效质量</u>。 对应运动方程（quasi-classical）：

$$
m_1\Big(\frac{d}{dt}+\frac1{\tau_1}\Big)\mathbf v_1=-e(\mathbf E+\mathbf v_1\times\mathbf B),\qquad m_2\Big(\frac{d}{dt}+\frac1{\tau_2}\Big)\mathbf v_2=-e(\mathbf E+\mathbf v_2\times\mathbf B),
$$

$\tau_1,\tau_2$ 为平均弛豫时间。令 $\mathbf B$ 沿着 $z$ 轴方向，$\mathbf E$ 在 $x$–$y$ 平面，从而直接沿用<u>单能带模型的结论</u>：

$$
\begin{pmatrix}J_{1x}\\J_{1y}\end{pmatrix}=\frac{\sigma_1}{1+(\omega_1\tau_1)^2}\begin{pmatrix}1&-\omega_1\tau_1\\ \omega_1\tau_1&1\end{pmatrix}\begin{pmatrix}E_x\\E_y\end{pmatrix},\qquad \begin{pmatrix}J_{2x}\\J_{2y}\end{pmatrix}=\frac{\sigma_2}{1+(\omega_2\tau_2)^2}\begin{pmatrix}1&-\omega_2\tau_2\\ \omega_2\tau_2&1\end{pmatrix}\begin{pmatrix}E_x\\E_y\end{pmatrix},
$$

其中 $\omega_i=\dfrac{eB}{m_i}$，$\sigma_i=\dfrac{n_ie^2\tau_i}{m_i}$，$i=1,2$。总电流 $\mathbf J=\mathbf J_1+\mathbf J_2$：

$$
\begin{pmatrix}J_x\\J_y\end{pmatrix}= \begin{pmatrix} \dfrac{\sigma_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2}{1+(\omega_2\tau_2)^2} & -\Big(\dfrac{\sigma_1\omega_1\tau_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2\omega_2\tau_2}{1+(\omega_2\tau_2)^2}\Big)\\[3mm] \dfrac{\sigma_1\omega_1\tau_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2\omega_2\tau_2}{1+(\omega_2\tau_2)^2} & \dfrac{\sigma_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2}{1+(\omega_2\tau_2)^2} \end{pmatrix} \begin{pmatrix}E_x\\E_y\end{pmatrix}.
$$

此为严格表达式。

**1. 低场情况下**，$\omega_1\tau_1\ll1$，$\omega_2\tau_2\ll1$（$\omega\tau=\frac{e\tau}{m}B\propto B$，低场指 $B$ 小到一定程度）。令 $J_y=0$（仅在 $x$ 方向通电流），则

$$
\left\{\begin{aligned} J_x&=(\sigma_1+\sigma_2)E_x-(\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2)E_y\\ J_y&=(\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2)E_x+(\sigma_1+\sigma_2)E_y=0 \end{aligned}\right.
$$

由 $J_y=0$，从而得 $E_x=-\dfrac{\sigma_1+\sigma_2}{\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2}E_y$，再代入 $J_x$ 式：

$$
J_x=-\Big[\frac{(\sigma_1+\sigma_2)^2}{\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2}+(\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2)\Big]E_y ,
$$

或

$$
\underbrace{E_y=E_H}_{\text{Hall field}}=-\frac{1}{\dfrac{(\sigma_1+\sigma_2)^2}{\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2}+(\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2)}\,J_x \approx-\frac{\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2}{(\sigma_1+\sigma_2)^2}J_x .
$$

由 Hall 系数的定义

$$
R_H=\frac{E_y}{BJ_x}=-\frac{\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2}{B(\sigma_1+\sigma_2)^2}=\frac{\sigma_1^2R_1+\sigma_2^2R_2}{(\sigma_1+\sigma_2)^2},
$$

$R_i=-\dfrac{1}{n_ie}$ 为第 $i$ 种载流子单独存在时的 Hall 系数，$n_i$ 为载流子浓度。

**2. 高场近似**，$\omega_1\tau_1\gg1$，$\omega_2\tau_2\gg1$。从而有

$$
\begin{aligned} J_x&=\Big[\frac{\sigma_1}{(\omega_1\tau_1)^2}+\frac{\sigma_2}{(\omega_2\tau_2)^2}\Big]E_x-\Big[\frac{\sigma_1}{\omega_1\tau_1}+\frac{\sigma_2}{\omega_2\tau_2}\Big]E_y,\\ J_y&=\Big[\frac{\sigma_1}{\omega_1\tau_1}+\frac{\sigma_2}{\omega_2\tau_2}\Big]E_x+\Big[\frac{\sigma_1}{(\omega_1\tau_1)^2}+\frac{\sigma_2}{(\omega_2\tau_2)^2}\Big]E_y=0 . \end{aligned}
$$

类似得

$$
R_H=-\frac{1}{B\Big(\dfrac{\sigma_1}{\omega_1\tau_1}+\dfrac{\sigma_2}{\omega_2\tau_2}\Big)}=-\frac{1}{(n_1+n_2)e}=-\frac{1}{n_{\text{eff}}\,e},
$$

$n_{\text{eff}}=n_1+n_2$ 为载流子总密度。高场时载流子个性体现不出来。

**磁致电阻**：因外场导致的电阻率变化（单载流子已证明无改变）。$J_y=0$ 代入解得

$$
\begin{aligned} \rho=\frac{E_x}{J_x} &=\frac{\dfrac{\sigma_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2}{1+(\omega_2\tau_2)^2}} {\Big[\dfrac{\sigma_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2}{1+(\omega_2\tau_2)^2}\Big]^2+\Big[\dfrac{\sigma_1\omega_1\tau_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2\omega_2\tau_2}{1+(\omega_2\tau_2)^2}\Big]^2}\\ &\overset{\text{将 }B\text{ 写出}}{=}\frac{\dfrac{\sigma_1}{1+\mu_1^2B^2}+\dfrac{\sigma_2}{1+\mu_2^2B^2}} {\Big[\dfrac{\sigma_1}{1+\mu_1^2B^2}+\dfrac{\sigma_2}{1+\mu_2^2B^2}\Big]^2+\Big[\dfrac{\sigma_1\mu_1B}{1+\mu_1^2B^2}+\dfrac{\sigma_2\mu_2B}{1+\mu_2^2B^2}\Big]^2}, \end{aligned}
$$

$\mu_i=\dfrac{e\tau_i}{m_i}$ 为载流子的<u>迁移率</u>。 不存在磁场时的电阻率 $\rho_0=\dfrac{1}{\sigma_1+\sigma_2}$，从而

$$
\frac{\Delta\rho}{\rho_0}=\frac{\rho-\rho_0}{\rho_0}=\frac{\sigma_1\sigma_2(\mu_1-\mu_2)^2B^2}{(\sigma_1+\sigma_2)^2+(\mu_1\sigma_1+\mu_2\sigma_2)^2B^2}.
$$

Note：

1.  $\Delta\rho$ 总是取**正值**，仅当 $\mu_1=\mu_2$ 有 $\Delta\rho=0$；

2.  低场：$\dfrac{\Delta\rho}{\rho_0}\approx\dfrac{\sigma_1\sigma_2(\mu_1-\mu_2)^2}{(\sigma_1+\sigma_2)^2}B^2$**$\propto B^2$**；

3.  高场：$\dfrac{\Delta\rho}{\rho_0}\approx\dfrac{\sigma_1\sigma_2(\mu_1-\mu_2)^2}{(\mu_1\sigma_1+\mu_2\sigma_2)^2}\ \to$ **饱和**。

![图 35](/posts/solid-state-physics-note-3/fig_35.png)

缺陷：实际情况是载流子有一定分布，情况更复杂，不过上述特征有保留。

**开轨道 & 磁致电阻.** 上述讨论均建立在闭合轨道的基础上：外磁场中载流子在 $\mathbf k$ 空间的闭合轨道运动。 但能带结构可能使在 $\mathbf k$ 空间中走<u>开轨道</u>。

对于高场情况（$\mathbf B$ 比 $\mathbf E$ 大很多，以致几乎只有 $\mathbf B$，从而可视为仅有 $\mathbf B$ 的运动），方程为

$$
\begin{pmatrix}J_x\\J_y\end{pmatrix}=\begin{pmatrix}\sigma_{xx}&\dfrac{1}{R_HB}\\[2mm] -\dfrac{1}{R_HB}&\sigma_{yy}\end{pmatrix}\begin{pmatrix}E_x\\E_y\end{pmatrix},
$$

$$
\sigma_{xx}=\sigma_{yy}=\underbrace{\frac{\sigma_1}{(\omega_1\tau_1)^2}+\frac{\sigma_2}{(\omega_2\tau_2)^2}}_{\text{高场情形}}=\Big(\frac{n_1m_1}{\tau_1}+\frac{n_2m_2}{\tau_2}\Big)\Big/B^2=A/B^2,\qquad \underbrace{R_H=-\frac{1}{n_{\text{eff}}e}}_{\text{高场情形}},
$$

$$
\rho=\frac{E_x}{J_x}=\frac{1}{\sigma_{xx}+1/(R_H^2B^2\sigma_{yy})}\qquad\text{（磁致电阻在高场下的近似）}.
$$

若所有轨道均为闭轨道，$\sigma_{xx}=\sigma_{yy}\to0$，$\rho\approx AR_H^2$，磁致电阻 $\to$ 饱和。

但对于<u>开轨道</u>，载流子不会因磁场（限制在闭轨道）而在 $\mathbf E$ 方向上作周期运动，磁场不再有效阻止载流子从电场中获取能量。

若 $\mathbf k$ 上的开轨道沿 $k_x$ 延伸，而 $\mathbf r$ 中轨道即在与 $\mathbf B$（$k_z$）垂直平面内转 $\pi/2$：

![图 36](/posts/solid-state-physics-note-3/fig_36.png)

黑箭头：$k$ 空间中运动方向；蓝箭头：$r$ 空间中运动方向（$\perp$ 等能线）。

这样在 $\mathbf B$ 很大的高场近似下，载流子在 $\mathbf r$ 空间 $y$ 方向有<u>净</u>运动速度，对 $J_y$ 贡献非零：$\sigma_{yy}$ 不会趋于 0，而是趋于一个常量 $\sigma_{yy}\to S$。从而

$$
\rho=\frac{1}{\dfrac{A}{B^2}+\dfrac{1}{R_H^2B^2S}}\ \longrightarrow\ \frac{B^2}{A+\dfrac{1}{R_H^2S}}\propto B^2,
$$

随 $B^2$ 无限增加。

Note：

1.  磁致电阻效应始终与<u>能带结构</u>相关，并受 Hall Effect 支配。然而在低磁场时，开闭轨道差别无关紧要： $\omega\tau\ll1$，载流子（无论在开 or 闭轨）只能走一小段开轨道，从而 $\rho$ 总是局部曲率、载流子速度对整个等能面的平均。

2.  可用闭轨道的饱和效应、开轨道的无限增加效应：取不同 $\mathbf B$ 方向并加大 $B$，从而得<u>等能面形状</u>。

## 4.12　能带论的局限性

基本假设 $\left\{\begin{aligned}&\text{严格周期势}\\&\text{单电子近似}\end{aligned}\right.$

成功之处：

1.  用满、非满带解释金属、非金属；

2.  能隙宽度与原子间距有关：加压 $\to$ 间距小 $\to$ 能带展宽大 $\to$ 能隙消失 $\to$ 满带非金属变为金属，Wilson 相变。

局限：解释过渡元素的导电性。 e.g. MnO：每个元胞有 5 个 3d 电子，并未填满 3d 能带；氧 2p 能带满带。

$$
\text{能带论}\ \Rightarrow\ \text{金属},\qquad \text{实际}\ \Rightarrow\ \text{绝缘体}.
$$

并非因为 d 带太窄，d 带电子<u>局域性太强</u>。而 TiO、VO、ReO$_3$ 等为很好的导体。

### 4.12.1　电子间的关联效应

单电子近似，忽略 $\left\{\begin{aligned}&\text{电子--声子相互作用}\\&\text{电子间关联}\end{aligned}\right.$。在窄能带中电子<u>关联强</u>。

为描述窄能带中电子的关联作用，常采用适用于局域表示的 Wannier 表象来处理，即 **Hubbard 模型**（Hubbard model）：

$$
H=-\underbrace{\sum_{\langle ll'\rangle\sigma}J(R_{ll'})\,|l\sigma\rangle\langle l'\sigma|}_{\text{近邻格点电子跳迁能量}} +\underbrace{U\sum_l|l\uparrow\rangle|l\downarrow\rangle\langle l\downarrow|\langle l\uparrow|}_{\text{位屏蔽后电子--电子短程库仑排斥势}}
$$

**（也可看成产生、湮灭算符。）**

- 第一项：由于电子退局域导致动能降低，使 $E\downarrow$；

- 第二项：仅在占据同一轨道、自旋相反时存在 $U$，使 $E\uparrow$。

二者共同作用，决定电子**局域**还是**巡游**。

![图 37](/posts/solid-state-physics-note-3/fig_37.png)

![图 38](/posts/solid-state-physics-note-3/fig_38.png)

对此 $H$ 求解本征值、本征态 $\to$ 从而更严格的修正能带论。但复杂！仅 1D Model 有严格解。 定性可看出：电子退局域 $\to$ 电子定域 / 巡游 $\leftarrow$ 电子局域化。

**半定量考察.**

① 先考察第 1 项，<u>电子退局域作用</u>。$U=0$ 时，系统本征态为 Bloch 波

$$
{}|l\sigma\rangle=\frac{1}{\sqrt N}\sum_k e^{-i\mathbf k\cdot\mathbf R_l}|\mathbf k\sigma\rangle,\qquad \langle l\sigma|=\frac{1}{\sqrt N}\sum_k e^{i\mathbf k\cdot\mathbf R_l}\langle\mathbf k\sigma| ,
$$

$|l\sigma\rangle$ 为 Wannier 表象的基（电子具体局域于一个 $l$ 格点），**也可视为 $|\mathbf k\sigma\rangle$ 按 $e^{-i\mathbf k\cdot\mathbf R_l}$ 展开各 $\mathbf R_l$ 的系数。** Hamiltonian 此时为

$$
\begin{aligned}&H_{U=0}=\sum_{k\sigma}E(\mathbf k)\,|\mathbf k\sigma\rangle\langle\mathbf k\sigma|,\\& E(\mathbf k)=-\sum_sJ(\mathbf R_s)\,e^{-i\mathbf k\cdot\mathbf R_s} \ \Longleftrightarrow\ \text{TB 近似中}\ E(\mathbf k)=E_s-\sum_sJ(\mathbf R_s)\,e^{-i\mathbf k\cdot\mathbf R_s},\end{aligned}
$$

两者相差孤立原子能级 $E_s$，是常数。

取 TB 中考虑的<u>最简</u> Model：仅考虑<u>近邻</u>跃迁及<u>各向同性</u>的波，能带宽度 $W=2zJ_1$，$z$ 为配位数。$J_1$ 正比于能带宽度。

② 再考察第 2 项，<u>电子局域化作用</u>。令 $J_1=0$（即晶格常量 $\to\infty$ 时）。 $N_1,N_2$ 为晶格单 / 双电子占据的格位数，电子总数 $N=N_1+2N_2$。系统能量 $E=UN_2$，$U>0$。 基态：$N_1=N$，$N_2=0$，严格局域化。

③ 再结合 1、2 项同时考虑，$J_1\neq0$，$U\neq0$。系统相邻格点波函数有交叠，能谱形成以 $0$ 和 $U$ 为中心的 2 个子能带。

![图 39](/posts/solid-state-physics-note-3/fig_39.png)

带宽与 $W/U$（$\propto J_1/U$）有关。

![图 40](/posts/solid-state-physics-note-3/fig_40.png)

当 $E(\mathbf k)$ 半满，若 $\dfrac WU<\dfrac{2}{\sqrt3}$，则下 Hubbard 带全满、上 Hubbard 带全空 $\to$ 绝缘； 若 $\dfrac WU>\dfrac{2}{\sqrt3}$，能带重叠 $\to$ 金属性。

> **【Mott 相变】**
>
> $\Big(\dfrac WU\Big)_c=\dfrac{2}{\sqrt3}$ 为金属–绝缘体相变点（M–I）。此相变依赖 e–e 关联，称为**莫特相变**（Mott transition）。

考虑到窄能带中的 e–e 关联，便能解释过渡金属氧化物的导电性。

### 4.12.2　无序系统的局域化

在 Chap. 3 的格波中有类似效应（无序 $\to$ 局域化）。 e.g. 半导体掺杂 $\to$ 电子态局域化。

1958 Anderson：<u>无序导致电子局域化</u>，先研究了无规势场中电子的运动。无规势场足够强 $\to$ 波的局域化。 给出一个简单的无序模型：

$$
H=\sum_i\varepsilon_i|i\rangle\langle i|+\sum_{i\neq j}t_{ij}\,|i\rangle\langle j|,\qquad t_{ij}\ \text{：}i,j\ \text{格位交叠积分}.
$$

假定近邻格位之间距离大致相等 $\to$ 令 $t_{ij}=\begin{cases}t,&\langle i,j\rangle\ \text{最近邻}\\0\end{cases}$，这给出系统的**短程序**。 假设电子能量 $\varepsilon_i$ 在 $\pm\dfrac\Delta2$ 内等概率随机分布，这破坏了<u>平移对称性</u> & <u>长程序</u>。

TB 波函数 $|\psi\rangle=\sum_ia_i|i\rangle$，$|i\rangle$ 为 $i$ 格位原子波函数。由 $H|\psi\rangle=E|\psi\rangle$ 得到 $a_i$ 满足的方程：

$$
Ea_i=\varepsilon_ia_i+t\sum_{\alpha=1}^{z}a_{i+\alpha}.
$$

在 $\Delta=0$ 的极端条件下，没有无序，从而能带宽度为 $W=2zt$；$\dfrac\Delta W=0$，完全有序。

另一极端 $\Delta\neq0$，有限，而 $t=0$，耦合为 0，此时 $W=0$。从而每个格位都是<u>完全局域化</u>的原子轨道波函数，$\varepsilon_i$ 仍随机分布： $\dfrac\Delta W\to\infty$，完全无序。

显然可用 $\delta=\dfrac{\Delta}{W}\in[0,\infty)$（$\Delta$：能量变化；$W$：能带宽度）。 可以想像 M–I 相变（扩展–局域的转变）会对应一个临界 $\delta_c$。Anderson：基于微扰论的 Green 函数方法。

Mott：进一步提出**迁移率边**（mobility edge）。

$N(E)$：电子能态密度，$dE$ 内有多少个态。

![图 41](/posts/solid-state-physics-note-3/fig_41.png)

> **【Summary】**
>
> M–I 相变 $\left\{\begin{aligned}&\text{Mott 相变：e--e 关联，多体效应}\\&\text{Anderson 相变：改变无序度}\end{aligned}\right.$

---

## Part.3　金属电子论、半导体电子论基础

开始爆肝论文，没时间学物理了，难受😣

但是因为不想写论文一直在摸鱼，低效推进中😣

还有逼近的小测，但是完全不想复习呢，这就是我的高傲（摸鱼）😤

## 5.2　金属的费米面

$\mathbf k$ 空间能量为 $E_F$ 的曲面；$T=0$ 时即严格占据态、未占据态分界面。

Chap. 4 看到，Bloch 电子动力学性质强烈依赖等能面形状。 由于金属中传导电子<u>高度简并</u>，有外场时，仅费米面附近能态占据情形改变。

绝缘体、非简并半导体：化学势 $\mu$ 正处在禁带。 严格讲，禁带内无电子的允许态，从而 Fermi 面概念失去意义；处理绝缘体 or 非简并半导体时，通常用导带底附近 or 价带顶附近的等能面。

### 5.2.1　金属 Fermi 面构造：哈里森构图法（Harrison construction）

赝势方法 $\to$ 近自由电子近似好，则电子 $\simeq$ 自由电子。

W. A. Harrison：不用理论计算，从自由电子 $\to$ Bloch 电子费米面的方法。

1.  电子与点阵的相互作用在 BZ 边界产生能隙，形成能带结构；

2.  点阵周期势使等能面 $\perp$ BZ 边界；

3.  费米面包围总体积仅取决于电子浓度，不依赖周期势细节。

![图 42](/posts/solid-state-physics-note-3/fig_42.png)

![图 43](/posts/solid-state-physics-note-3/fig_43.png)

周期能区图示（每个面板为 $3\times3$ 个 1BZ）

$k_F=(3\pi^2n)^{1/3}$ 为费米面半径。

Harrison 给出更直接程序作自由电子费米面：以每一个倒格点为球心作半径为 $k_F$ 的球。 处于 $\ge1$ 个球内：1BZ 的被占据态；处于 $\ge2$ 个球内：2BZ 的被占据态；……

而真实的费米面相比自由电子，会产生畸变：费米面 $\perp$ 边界，且尖角圆滑化。

费米面的<u>形状</u>在简约能区图示中能表现出来，但其<u>连通性</u>却能在周期能区图示中表现出来。

### 5.2.2　实际金属的费米面

① **碱金属.** bcc 结构，元胞仅有 1 个价电子；晶格常量为 $a$，则 $n=2/a^3$，则 $k_F=(3\pi^2n)^{1/3}=0.620\,\dfrac{2\pi}{a}$。 bcc 的 1BZ 为菱形十二面体，内切球半径为 $0.707\,\dfrac{2\pi}{a}$。 从而费米面完全包含在 1BZ，实际稍有形变。

② **碱土金属.** fcc 结构，1 元胞含 2 价电子（$n$ 更大），费米球延伸至 1BZ 之外，到 2BZ。

③ **三价金属.** Al，fcc 结构，费米球延伸至 1BZ 之外，在 3、4 BZ 变得支离破碎。

④ **贵金属.**

Cu：fcc 结构，每个初基元胞仅含一个 4s 电子，$k_F=0.782\,\Big(\dfrac{2\pi}{a}\Big)$； 1BZ 为 14 面体，内切球半径为 $\dfrac{\sqrt3}{2}\Big(\dfrac{2\pi}{a}\Big)$。

事实上畸变严重，形成复连通费米面：\[111\] 拉成圆柱凸起。

![图 44](/posts/solid-state-physics-note-3/fig_44.png)

**共价键.** atom $a$：$\chi_a(\mathbf r)=\sum_nA_{an}\Phi_{an}(\mathbf r)$；2 atom：$\psi(\mathbf r)=C_a\chi_a(\mathbf r-\mathbf R_a)+C_b\chi_b(\mathbf r-\mathbf R_b)$。

p orbit：

$$
\Phi_{px}(\mathbf r)=\frac xr f_p(r),\quad \Phi_{py}(\mathbf r)=\frac yr f_p(r),\quad \Phi_{pz}(\mathbf r)=\frac zr f_p(r),
$$

$$
\chi(\mathbf r)=\alpha\Phi_{px}(\mathbf r)+\beta\Phi_{py}(\mathbf r)+\gamma\Phi_{pz}(\mathbf r)=\frac{\mathbf n\cdot\mathbf r}{r}f_p(r).
$$

![图 45](/posts/solid-state-physics-note-3/fig_45.png)

Strong bond：

![图 46](/posts/solid-state-physics-note-3/fig_46.png)

还要考虑 s-orbit & p-orbit 的线性叠加：$f_s(r)+\Phi_{ps}(r)\ \to$

![图 47](/posts/solid-state-physics-note-3/fig_47.png)

$\sigma$ bond：$\chi(\mathbf r)=A_sf_s(r)+A_p\dfrac{\mathbf n\cdot\mathbf r}{r}f_p(r)$，例如

$$
\chi_1(\mathbf r)=A_sf_s(r)+\frac{A_p}{\sqrt3}(x+y+z)\frac{f_p(r)}{r},
$$

$\chi_2(\mathbf r),\chi_3(\mathbf r),\chi_4(\mathbf r)$：$(x,y,z)$ 前的符号依次取 $(-,-,+)$、$(+,-,-)$、$(-,+,-)$。

## 5.3　费米面的实验测定

### 5.3.1　回旋共振

§4.10：$\mathbf B$ 场中 $\mathbf k$ 空间中轨迹为费米面 & 与 $\mathbf B$ 垂直平面的交线，闭合轨道回旋频率为 $\omega_c=\dfrac{eB}{m_c^*}$。

回旋共振方法：$\mathbf B$ 场 $+$ <u>微波场</u> $\to$ 共振来观测频率。 微波场 $f$ 不变，改变 $B$ 直至共振：从场中迅速吸收能量，从一个 Landau 能级跳至另一高 Landau 能级。

要求：

1.  样品纯净，否则因杂质走不完整周期；

2.  温度低，$B$ 很大：要看到明显吸收峰，$\omega_c\tau\gg1$，能走够几个周期。 室温下普通金属 $\tau\sim10^{-14}$ s，则 $B\gg10^2$ T 才可；即使 $T\sim4$ K，$B\sim10$ T 才可！

仍有困难：**趋肤效应**（skin effect） $\to$ 穿透深度小，不能让场与电子耦合（周围电子气的屏蔽效应）。 **克服方法**：M. Y. Azbel、E. A. Kaner，磁场与表面平行。

![图 48](/posts/solid-state-physics-note-3/fig_48.png)

即使电子离表面远，但若轨迹过 $(0,\delta)$ 范围时恰与电场同相，将吸收微波场能量： 电场 1 周期 $\to$ 同相；电场 2 周期 $\to$ 同相；……；电场 $n$ 周期，即 $nT_{rf}=T_c$。这对应一系列频率， 则峰值中包含共振频率 $\omega_c$。$\omega_{rf}$：微波频率，得

> **【阿兹贝尔–卡纳共振（Azbel–Kaner resonance）】**
> 
> $$\omega_{rf}=n\omega_c=n\frac{eB}{m^*},\qquad \frac1B=n\frac{e}{m^*\omega_{rf}} .$$
>

![图 49](/posts/solid-state-physics-note-3/fig_49.png)

§4.10 还提到**仅极值轨道稳定**（相位相消，仅极值附近相长）$\to$ 观测到的共振几乎是极值贡献的。

e.g. Cu：$[100]$ 仅有 1 个共振，因为仅有一个极值轨道；$[111]$ 有 2 个极值轨道；$[110]$“狗骨”形轨道。 改变 $\mathbf B$ 方向，大致得费米面信息。

### 5.3.2　de Haas–van Alphen 效应

**德哈斯–范阿尔芬效应**（de Haas–van Alphen effect）。 回旋共振 $\to$ 仅给出费米面大致信息；de Haas–van Alphen $\to$ 极值轨道面积： 金属磁化率<u>随外加磁场变化发生振荡</u>，起源：外磁场中电子轨道的量子化。

<u>2 维自由电子</u>：$N$ 电子，边长 $L$ 正方形样品。加磁场：电子在 $\mathbf k$ 空间轨道<u>量子化</u>，简并到一系列 Landau 环上：

$$
\begin{aligned} &\text{Landau 环能量}\ E_n=\Big(n+\frac12\Big)\hbar\omega_c,\quad \omega_c=\frac{eB}{m^*};\\ &\text{简并度}\ D=\frac{e}{\pi\hbar}BL^2;\qquad \text{环面积}\ A_n=\frac{2\pi eB}{\hbar}\Big(n+\frac12\Big). \end{aligned}
$$

在 $B$ 增加的过程中将看到一系列有奇异特性的<u>磁场特定取值</u>： 若 $B_n$ 磁场下，零场 Fermi 能恰在 $n$、$n+1$ Landau 能级之间，而且此时 $n$ 及其以下的 Landau 能级全被填满，没有部分填充的能级，则

$$
D_nn=N,\qquad D_n=\frac{e}{\pi\hbar}B_nL^2 ,
$$

$n$ 个 $D$ 简并能级恰好完全填布。此时电子系统总能量恰与 0 场时一样。 每个 Landau 环面积 $A_n=\dfrac{2\pi eB}{\hbar}\Big(n+\dfrac12\Big)$，环间面积 $\Delta A=\dfrac{2\pi eB}{\hbar}$，

$$
2\cdot\Delta A\cdot\Big(\frac{L}{2\pi}\Big)^2=D ,
$$

这是大致的，因为开始为 $\tfrac12$，且 $N$ 很大，很好；看成环 & 环之间全部简并到一个环（圆周）上。

![图 50](/posts/solid-state-physics-note-3/fig_50.png)

随 $B$ 增加，Landau 环向外扩展，$E_F$ 以下的 Landau 能级不断减少，简并度增加。

在磁场 $B_{n-\frac12}$ 时，第 $n$ 个 Landau 能级恰好与 $E_F$ 相等：第 $n$ Landau 环与 $E_F$ 等能面重合，则

$$
D_{n-\frac12}\Big(n-\frac12\Big)=N,\qquad D_{n-\frac12}=\frac{e}{\pi\hbar}B_{n-\frac12}L^2 .
$$

此时电子系统总能量达到极大，因为与零场情形相比，靠近 $E_F$ 的电子能量更高。

进一步，磁场增大到 $B_{n-1}$ 时，$E_F$ 在 $n$、$n-1$ 能级之间，电子系统总能量又与 0 场一样，达极小： $D_{n-1}(n-1)=N$，$D_{n-1}=\dfrac{e}{\pi\hbar}B_{n-1}L^2$，……

综上，随 $B$ 增加，Landau 环相继越过 Fermi 面，总能量振荡，周期取决于相邻轨道的增量：此 2 轨道在 $\mathbf k$ 空间面积均为费米面面积，从而

$$
A_n=\frac{2\pi eB_n}{\hbar}\Big(n+\frac12\Big)=S_F,\qquad A_{n-1}=\frac{2\pi eB_{n-1}}{\hbar}\Big(n-\frac12\Big)=S_F,
$$

从而 $S_F\Big(\dfrac1{B_n}-\dfrac1{B_{n-1}}\Big)=\dfrac{2\pi e}{\hbar}$。

> **【dHvA 振荡周期】**
>
> 振荡以 $1/B$ 的相等间隔为周期：$U\sim\dfrac1B$ 周期振荡，
> 
> $$\Delta\Big(\frac1B\Big)=\frac{2\pi e}{\hbar S_F}.$$
>
> 在绝对零度下，磁化强度 $M=-\dfrac{\partial F}{\partial B}=-\dfrac{\partial U}{\partial B}$ 将以 $\dfrac1B$ 为变量振荡；磁化率 $\chi=\mu_0M/B$ 也随磁场振荡。
>

3D 情形，这种振荡取决于 Fermi 面上的极值轨道。 de Haas–van Alphen 效应 $\to$ 找 $\chi\sim\dfrac1B$ 周期 $T_{1/B}=\dfrac{2\pi e}{\hbar S_F}$，得费米面面积 $S_F$（一般给出极值轨道的）。

实验条件：

1.  $\omega_c\tau\gg1$：碰撞不会破坏轨道的确定 & 量子化；

2.  $\hbar\omega_c\gg k_BT$：低温，Landau 环从 Fermi 面的脱离不会因热激发使 Fermi 面模糊不清。

上述方法仅能测闭轨道信息，开轨道可利用高磁场磁致电阻来测量。

## 5.4　输运现象

唯象关系：

$$
\underbrace{\mathbf J_u=-\kappa\nabla T,\qquad \mathbf J_n=-D\nabla n,\qquad \mathbf J_e=-\sigma\nabla\varphi}_{\text{（}\mathbf J_e\text{：电导）}}\ \longrightarrow\ \text{扩散过程，必定同时伴随频繁的碰撞}.
$$

### 5.4.1　非平衡分布函数

以电导问题为例，§4.11 用漂移速度模型解释。更严格的电导公式

$$
\mathbf J_e=-\frac{2e}{(2\pi)^3}\int\underbrace{\mathbf v(\mathbf k)}_{\text{群速}}\underbrace{f(\mathbf k)}_{\text{}k\text{ 空间中的分布}}d^3k .
$$

① 若 $f(\mathbf k)$ 不受 $\mathbf E$ 场影响，仍为平衡态分布（极不合理的假设）：假设 $\mathbf E$ 不影响 $\mathbf k$ 空间中的分布，

$$
f_0(E(\mathbf k),T)=\frac{1}{e^{[E(\mathbf k)-\mu]/k_BT}+1},
$$

则 $f_0(\mathbf k)=f_0(-\mathbf k)$。由 $\mathbf v(\mathbf k)=\dfrac1\hbar\nabla_{\mathbf k}E(\mathbf k)$，$\mathbf v(\mathbf k)=-\mathbf v(-\mathbf k)$，平衡态下 $\mathbf J_e=0$。

② 实际，在 $\mathbf E$ 场下，电子在 $\mathbf k$ 空间漂移 $\dot{\mathbf k}=-\dfrac{e\mathbf E}{\hbar}$，则非平衡分布函数 $f(\mathbf k,T)\neq f(-\mathbf k,T)$。 若外场不改变能带结构，$\mathbf v(\mathbf k)=-\mathbf v(-\mathbf k)$，此时 $\mathbf J_e\neq0$ （极定性地解释 $\mathbf J_e\neq0$ 的来源：$\mathbf E$ 场破坏分布对称性）。

严格周期势 $\to$ $\dot{\mathbf k}=-e\mathbf E/\hbar$ $\to$ 仅导致 Bloch 振荡，不产生电阻。

**电阻来源**：晶体中的非周期因素

1.  晶格振动引起声子对电子的无规散射，$\sim$ 温度 $T$；

2.  晶格缺陷、杂质对电子的无规散射。

电导过程：

- **外场加速** $\to$ 纯粹动力学过程，<u>无不可逆因素</u>：撤去电场，分布函数也不会自动趋于平衡；

- **无规散射** $\to$ 不可逆：能量耗散，系统趋于平衡。

综上，漂移 $+$ 碰撞 $\to$ 使体系趋于定态 $\to$ 非平衡定态分布函数。

### 5.4.2　Boltzmann Eq.

说明如何作用于 $f(\mathbf k)$：要求 $f(\mathbf k)$ 分布函数 $\leftarrow$ 漂移、碰撞。 前提：近平衡态过程，局域平衡近似 $\tau\ll\Delta t\ll T$。

$$
\frac{\partial f}{\partial t}=\Big(\frac{\partial f}{\partial t}\Big)_{\text{漂}}+\Big(\frac{\partial f}{\partial t}\Big)_{\text{碰}} .
$$

① **漂移.** $f(\mathbf k,\mathbf r,t)$ 视为相空间流体密度，$\dfrac{d\mathbf k}{dt}$、$\dfrac{d\mathbf r}{dt}$ 为沿 $\mathbf k$、$\mathbf r$ 坐标的漂移速度分量。由流体的连续性方程

$$
\begin{aligned} \Big(\frac{\partial f}{\partial t}\Big)_{\text{drift}} &=-\nabla_{\mathbf k}\cdot\Big[\underbrace{f\frac{d\mathbf k}{dt}}_{k\text{ 流}}\Big]-\nabla_{\mathbf r}\cdot\Big[\underbrace{f\frac{d\mathbf r}{dt}}_{r\text{ 流}}\Big]\\ &=-\frac{d\mathbf k}{dt}\cdot\nabla_{\mathbf k}f-\frac{d\mathbf r}{dt}\cdot\nabla_{\mathbf r}f-f\,\nabla_{\mathbf k}\cdot\frac{d\mathbf k}{dt}-f\,\nabla_{\mathbf r}\cdot\frac{d\mathbf r}{dt}. \end{aligned}
$$

由于 $\nabla_{\mathbf k}\cdot\Big(\dfrac{d\mathbf k}{dt}\Big)=\dfrac{d}{dt}(\nabla_{\mathbf k}\cdot\mathbf k)\equiv0$，$\nabla_{\mathbf r}\cdot\Big(\dfrac{d\mathbf r}{dt}\Big)=\dfrac{d}{dt}(\nabla_{\mathbf r}\cdot\mathbf r)\equiv0$（$\nabla$ 与 $\dfrac{d}{dt}$ 相互独立），则

$$
\Big(\frac{\partial f}{\partial t}\Big)_{d}=-\frac{d\mathbf k}{dt}\cdot\nabla_{\mathbf k}f-\frac{d\mathbf r}{dt}\cdot\nabla_{\mathbf r}f ,
$$

描述两次碰撞间的纯动力学行为，无不可逆因素。

② **碰撞.** 碰撞对应不可逆过程，迫使系统趋于平衡。声子 or 杂质散射 $\to$ 可使粒子从 $\mathbf k$ 态跃迁到 $\mathbf k'$ 态。 令 $\theta(\mathbf k,\mathbf k')$、$\theta(\mathbf k',\mathbf k)$ 为单位时间 $\mathbf k\to\mathbf k'$、$\mathbf k'\to\mathbf k$ 的散射概率，并假定自旋不变。

1.  单位时间从 $\mathbf k$ 散射到所有自旋相同 $\mathbf k'$ 态，**净减概率**：

$$
a=\frac{1}{(2\pi)^3}\int\underbrace{f(\mathbf k,\mathbf r,t)}_{\text{有电子处于 }\mathbf k\text{ 态}}\big[1-\underbrace{f(\mathbf k',\mathbf r,t)}_{\text{有电子处于 }\mathbf k'\text{ 态}}\big]\theta(\mathbf k,\mathbf k')\,d\mathbf k' ,
$$

不是 $\dfrac{2}{(2\pi)^3}$：仅考虑自旋相同态的跃迁。

2.  单位时间从 $\mathbf k'\to\mathbf k$，净增概率：

$$
b=\frac{1}{(2\pi)^3}\int f(\mathbf k',\mathbf r,t)\big[1-f(\mathbf k,\mathbf r,t)\big]\theta(\mathbf k',\mathbf k)\,d\mathbf k' .
$$

则 $\Big(\dfrac{\partial f}{\partial t}\Big)_{\text{collision}}=b-a$。综合 ① drift、② collision：

> **【Boltzmann 方程】**
> 
> $$\frac{\partial f}{\partial t}=-\frac{d\mathbf k}{dt}\cdot\nabla_{\mathbf k}f-\frac{d\mathbf r}{dt}\cdot\nabla_{\mathbf r}f+b-a ,$$
>
> 即描述分布函数随时间变化的 Boltzmann Eq.。定态问题 $\dfrac{\partial f}{\partial t}=0\ \to\ \dfrac{d\mathbf k}{dt}\cdot\nabla_{\mathbf k}f+\dfrac{d\mathbf r}{dt}\cdot\nabla_{\mathbf r}f=b-a$。
>

而 $\dfrac{d\mathbf k}{dt}=\dfrac{\mathbf F}{\hbar}$（$k$ 空间流速场），$\dfrac{d\mathbf r}{dt}=\mathbf v$，

$$
\nabla_{\mathbf k}f=\nabla_{\mathbf k}E(\mathbf k)\frac{\partial f}{\partial E},\qquad \nabla_{\mathbf r}f=\underbrace{\nabla_{\mathbf r}T}_{\text{温度梯度}}\frac{\partial f}{\partial T}+\underbrace{\nabla_{\mathbf r}\mu}_{\text{化学势梯度}}\frac{\partial f}{\partial\mu}.
$$

考虑纯粹电导问题 $\to$ $\nabla_{\mathbf r}T=0$，$\nabla_{\mathbf r}\mu=0$，$\mathbf F=-e\mathbf E$，则定态方程为

$$
-\frac{e\mathbf E}{\hbar}\cdot\nabla_{\mathbf k}f(\mathbf k)=b-a .
$$

## 5.5　金属的电导率

Boltzmann Eq. 为复杂的积分微分方程 $\to$ 唯象性近似：

$$
\Big(\frac{\partial f}{\partial t}\Big)_c=b-a=-\frac{f-f_0}{\tau(\mathbf k)} .
$$

用 $\tau(\mathbf k)$ 来描述 collision 对分布函数影响：不同 $\mathbf k$ 的恢复速度不同；空间上仍然具对称性，故不是 $\mathbf r$ 的函数。 解：$f(t)-f_0=[f(0)-f_0]\exp[-t/\tau(\mathbf k)]$。

Cu 晶体：$T\sim10^2$ K，$\tau\sim10^{-13}$ s；$T\sim4$ K，$\tau\sim10^{-9}$ s。

### 5.5.2　电导率公式

弛豫时间近似下的定态 Boltzmann 方程：

$$
\frac{e}{\hbar}\mathbf E\cdot\nabla_{\mathbf k}f(\mathbf k)=\frac{f-f_0}{\tau(\mathbf k)} .
$$

分布函数显然依赖于电场 $\mathbf E$。$|e\mathbf E a|$ 相对于 $E_F$ 很小时（$a$ 为晶格常数），可按 $\mathbf E$ 将 $f$ 用幂级数展开 $f=f_0+f_1+f_2+\cdots$。 <u>再来近似</u>：仅保留线性项 $f=f_0+f_1$，从而

$$
f_1=\frac{e\tau(\mathbf k)}{\hbar}\mathbf E\cdot\nabla_{\mathbf k}f_0=\frac{e\tau(\mathbf k)}{\hbar}\mathbf E\cdot\nabla_{\mathbf k}E(\mathbf k)\Big(\frac{\partial f_0}{\partial E}\Big) =-e\tau(\mathbf k)\,\mathbf E\cdot\mathbf v(\mathbf k)\Big(-\frac{\partial f_0}{\partial E}\Big).
$$

从而

$$
\begin{aligned} \mathbf J_e&=-\frac{2e}{(2\pi)^3}\int\mathbf v(\mathbf k)f(\mathbf k)\,d^3k =-\frac{2e}{(2\pi)^3}\Big[\underbrace{\int\mathbf v(\mathbf k)f_0(\mathbf k)\,d^3k}_{=0}+\int\mathbf v(\mathbf k)f_1(\mathbf k)\,d^3k\Big]\\ &=\frac{2e^2}{(2\pi)^3}\int\tau(\mathbf k)\,\mathbf v(\mathbf k)\,[\mathbf v(\mathbf k)\cdot\mathbf E]\Big(-\frac{\partial f_0}{\partial E}\Big)d\mathbf k . \end{aligned}
$$

由 $d\mathbf k=dS\,dk_\perp=\dfrac{dS}{|\nabla_{\mathbf k}E(\mathbf k)|}dE=\dfrac{dS\,dE}{\hbar|\mathbf v(\mathbf k)|}$，可将 $d\mathbf k$ 积分变为对等能面积分：

$$
\mathbf J_e=\frac{2e^2}{(2\pi)^3}\int\tau(\mathbf k)\,\mathbf v(\mathbf k)\,[\mathbf v(\mathbf k)\cdot\mathbf E]\Big(-\frac{\partial f_0}{\partial E}\Big)\frac{dS}{\hbar|\mathbf v(\mathbf k)|}dE .
$$

由于 $-\dfrac{\partial f_0}{\partial E}\approx\delta(E-\mu)\approx\delta(E-E_F)$，则上述积分可仅在费米面 $S_F$ 上进行，即

$$
\mathbf J_e=\Big[\frac{2e^2}{(2\pi)^3}\frac1\hbar\int\tau(\mathbf k_F)\frac{\mathbf v(\mathbf k_F)\mathbf v(\mathbf k_F)}{|\mathbf v(\mathbf k_F)|}dS_F\Big]\cdot\mathbf E .
$$

从而电导率

> **【电导率公式】**
> 
> $$\sigma=\frac{1}{4\pi^3}\frac{e^2}{\hbar}\int\tau(\mathbf k_F)\frac{\mathbf v(\mathbf k_F)\mathbf v(\mathbf k_F)}{|\mathbf v(\mathbf k_F)|}dS_F,\qquad \sigma_{\alpha\beta}=\frac{1}{4\pi^3}\frac{e^2}{\hbar}\int\tau(\mathbf k_F)\frac{v_\alpha(\mathbf k_F)v_\beta(\mathbf k_F)}{|\mathbf v(\mathbf k_F)|}dS_F,$$
>
> $\mathbf v(\mathbf k)=\frac1\hbar\nabla_{\mathbf k}E(\mathbf k)$。电导率依赖费米面（及能谱 / 带形状）。
>

**各向同性的情形.** 费米面是一个球面，则有单一的有效质量 $m^*$，从而 $\tau(\mathbf k)$ 与 $\mathbf k$ 方向无关。 从而除 $v_\alpha v_\beta$ 其他因子均全对称，从而 $\sigma_{\alpha\beta}=0$（$\alpha\neq\beta$），$\sigma_{\alpha\beta}\neq0$（$\alpha=\beta$）； 且由球对称性 $\sigma_{\alpha\alpha}\equiv\sigma_0$ 为标量：

$$
\sigma_0=\frac13(\sigma_{11}+\sigma_{22}+\sigma_{33})=\frac{1}{4\pi^3}\frac{e^2}{\hbar}\frac13\int\tau(k_F)v_F\,dS_F=\frac{1}{4\pi^3}\frac{e^2}{\hbar}\frac13\tau(k_F)v_F\,4\pi k_F^2 .
$$

由 $\underbrace{v_F=\dfrac{\hbar k_F}{m^*},\ k_F=(3\pi^2n)^{1/3}}_{\text{自由电子气}}$，变成上一 Chapter 的结果 $\sigma_0=\dfrac{ne^2\tau(k_F)}{m^*}$，只是用有效质量代替。

## 5.6　弛豫时间 $\tau(\mathbf k)$ 与碰撞概率 $\theta(\mathbf k,\mathbf k')$ 关系

$\tau$：唯象；$\theta$：严格。关系？一般很复杂，但在各向同性弹性散射下有明确关系。

平衡态下，碰撞不改变平衡态分布函数：（$\mathbf k$ 态的）碰撞的增益和耗减相等，

$$
\theta(\mathbf k',\mathbf k)f_0(\mathbf k')[1-f_0(\mathbf k)]=\theta(\mathbf k,\mathbf k')f_0(\mathbf k)[1-f_0(\mathbf k')], \qquad\text{从而}\quad \theta(\mathbf k',\mathbf k)\,e^{\frac{E(\mathbf k)-E(\mathbf k')}{k_BT}}=\theta(\mathbf k,\mathbf k').
$$

对于弹性散射 $E(\mathbf k)=E(\mathbf k')$，有 $\theta(\mathbf k',\mathbf k)=\theta(\mathbf k,\mathbf k')$： **弹性散射情况下系综的细致平衡原理**，在 QM 中体现为<u>跃迁矩阵元平方值相同</u>。

进一步假设晶格各向同性，则 $\theta(\mathbf k',\mathbf k)$ 与 $\mathbf k'$、$\mathbf k$ 方向无关，仅与 $\mathbf k'$ 与 $\mathbf k$ 的夹角 $\eta$ 有关，从而 $\theta(\mathbf k',\mathbf k)=\theta(k,k',\eta)\,\delta_{k,k'}$，

$$
\Big(\frac{\partial f}{\partial t}\Big)_{\text{碰}}=b-a=\frac{1}{(2\pi)^3}\int\theta(k',k,\eta)\,[f(\mathbf k')-f(\mathbf k)]\,\delta_{k,k'}\,d\mathbf k' .
$$

在弱场近似下 $f(\mathbf k)=f_0+f_1(\mathbf k)$，

$$
\Big(\frac{\partial f}{\partial t}\Big)_{\text{碰}}=\frac{1}{(2\pi)^3}\int\theta(k,k',\eta)\,[f_1(\mathbf k')-f_1(\mathbf k)]\,\delta_{k,k'}\,d\mathbf k' .
$$

与弛豫时间近似的定义式，在弱场下有 $\Big(\dfrac{\partial f}{\partial t}\Big)_{\text{碰}}=-\dfrac{f_1(\mathbf k)}{\tau(\mathbf k)}$，对比得

$$
\frac{1}{\tau(\mathbf k)}=\frac{1}{(2\pi)^3}\int\theta(k,k',\eta)\Big[1-\frac{f_1(\mathbf k')}{f_1(\mathbf k)}\Big]\delta_{k,k'}\,d\mathbf k' .
$$

再由弱场近似下 Boltzmann 方程的解

$$
f_1=-e\tau(\mathbf k)\,\mathbf E\cdot\mathbf v(\mathbf k)\Big(-\frac{\partial f_0}{\partial E}\Big)=\frac{e\tau(\mathbf k)\hbar}{m^*}\,\mathbf k\cdot\mathbf E\Big(\frac{\partial f_0}{\partial E}\Big)\qquad\text{（用到了 }\mathbf v(\mathbf k)=\hbar\mathbf k/m^*\text{）},
$$

代入 $\tau\sim\theta$ 关系：

$$
\frac{1}{\tau(\mathbf k)}=\frac{1}{(2\pi)^3}\int\theta(k,k',\eta)\Big(1-\frac{\mathbf k'\cdot\mathbf E}{\mathbf k\cdot\mathbf E}\Big)\delta_{k',k}\,d\mathbf k' .
$$

取 $\mathbf E$ 沿 $\mathbf k$ 空间中的 $\mathbf k_E$ 方向，$\mathbf k$ 与 $\mathbf k'$ 夹角为 $\eta$，$\mathbf k$、$\mathbf k'$ 与 $\mathbf E$ 夹角为 $\alpha$、$\beta$， 从而 $\mathbf k'\cdot\mathbf E=k'E\cos\beta$，$\mathbf k\cdot\mathbf E=kE\cos\alpha$。

球面三角公式：$\cos\beta=\cos\alpha\cos\eta+\sin\alpha\sin\eta\cos\varphi$。

以 $\mathbf k$ 为 $z$ 轴，$\mathbf k_E$ 在 $xy$ 平面投影为 $x$ 轴（球坐标）。被积函数<u>球对称</u>， $d\mathbf k'=k'^2\sin\eta\,d\eta\,d\varphi\,dk'$。

![图 51](/posts/solid-state-physics-note-3/fig_51.png)

则改写弛豫时间为

$$
\frac{1}{\tau(\mathbf k)}=\frac{1}{(2\pi)^3}\int\theta(k,k,\eta)\big(1-\cos\eta-\underbrace{\tan\alpha\sin\eta\cos\varphi}_{\text{对 }\varphi\text{ 积分为 0}}\big)k^2\sin\eta\,d\eta\,d\varphi ,
$$

$$
\Longrightarrow\quad\frac{1}{\tau(\mathbf k)}=\frac{2\pi}{(2\pi)^3}\int\theta(k,k,\eta)(1-\cos\eta)\,k_F^2\sin\eta\,d\eta .
$$

> **【弛豫时间与散射概率】**
>
> 弛豫时间<u>反比</u>于所有散射过程的散射概率的<u>加权积分</u>，权重因子为 $(1-\cos\eta)$，$\eta$ 为散射角。

权重因子来自 $\Big(1-\dfrac{\mathbf k'\cdot\mathbf E}{\mathbf k\cdot\mathbf E}\Big)$（散射电子沿电场方向的动量损失比）；当 $\mathbf k$、$\mathbf k_E$ 同向时 $\Big(1-\dfrac{\mathbf k'\cdot\mathbf E}{\mathbf k\cdot\mathbf E}\Big)=1-\cos\eta$。从而大角散射（$\eta\to\pi$）对 $\tau(\mathbf k)$ 的贡献大。 上面也求出了 $(1-\cos\eta)$ 因子，而 $\alpha$ ……在积分中消失。

## 5.7　电子–声子相互作用 & 金属电阻率

5.5 $\to$ 唯象的弛豫时间，修正了原先为自由电子、现在为能带电子的金属电导率

$$
\sigma=\frac{ne^2\tau(k_F)}{m^*}\ \text{（即设为有效质量）},\qquad \text{电阻率}\ \rho=\frac{m^*}{ne^2}\frac{1}{\tau(k_F)} ,
$$

但 $\tau(k_F)$ 为唯象的参数。

5.6 $\to$ $\dfrac{1}{\tau(\mathbf k)}=\dfrac{2\pi}{(2\pi)^3}\int\theta(k,k,\eta)(1-\cos\eta)k_F^2\sin\eta\,d\eta$：进一步从微观机制上说明 $\tau(\mathbf k)$， 用各向同性假设 $\theta(\mathbf k',\mathbf k)=\theta(k',k,\eta)$ 让积分更好计算，**但还留下了 $\theta$**：**如何进一步解 $\theta(\mathbf k',\mathbf k)$**？

电阻起源 $\left\{\begin{aligned}&\text{声子散射}\ \to\ \text{与温度有关}\\&\text{杂质散射}\ \to\ \text{与温度无关的剩余电阻}\end{aligned}\right.$ （Cu 室温电阻率外推）

### 5.7.1　随时间变化的微扰势

$T=0$ 时，晶体严格的周期势可写为 $V(\mathbf r)=\sum_lU(\mathbf r-\mathbf R_l)$，$\mathbf R_l=\sum_il_i\mathbf a_i$，$U(\mathbf r-\mathbf R_l)$ 为 $\mathbf R_l$ 的局域离子势。 $T\neq0$ 时，<u>晶格振动</u>导致偏离周期势：

$$
\hat H'=\sum_l\big[U(\mathbf r-\mathbf R_l-\mathbf u_l)-U(\mathbf r-\mathbf R_l)\big]\approx-\sum_l\mathbf u_l\cdot\nabla U\big|_{\mathbf r-\mathbf R_l}.
$$

为简单起见，仅考虑<u>简单晶格</u>（元胞为 1 个原子），仅有声学波声子，写出实数形式：

$$
\mathbf u_l=A_q\hat{\mathbf e}\cos[\mathbf q\cdot\mathbf R_l-\omega(q)t]=\frac12A_q\hat{\mathbf e}\big[e^{i(\mathbf q\cdot\mathbf R_l-\omega(q)t)}+e^{-i(\mathbf q\cdot\mathbf R_l-\omega(q)t)}\big],
$$

$A_q$ 为振幅，$\hat{\mathbf e}$ 为振幅方向：$\hat{\mathbf e}\perp\mathbf q$ 横波，$\hat{\mathbf e}\parallel\mathbf q$ 纵波。 将具体的 $\mathbf u_l$ 代入 $H'$ 的表达式，则可得微扰势

$$
\hat H'=-\frac12A_qe^{-i\omega(q)t}\sum_le^{i\mathbf q\cdot\mathbf R_l}\,\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l) -\frac12A_qe^{i\omega(q)t}\sum_le^{-i\mathbf q\cdot\mathbf R_l}\,\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l).
$$

### 5.7.2　散射概率 $\theta(\mathbf k',\mathbf k)$

由微扰论，含时微扰 $H'$ $\to$ 本征态之间的跃迁，$\mathbf k$ 态跃迁到 $\mathbf k'$ 态概率（直接给出结果）

$$
\begin{aligned} \theta(\mathbf k,\mathbf k')=\frac{2\pi^2}{\hbar}\Big\{&\Big|\Big\langle\mathbf k'\Big|-\frac A2\sum_le^{i\mathbf q\cdot\mathbf R_l}\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l)\Big|\mathbf k\Big\rangle\Big|^2\delta[E(\mathbf k')-E(\mathbf k)-\hbar\omega(q)]\\ +&\Big|\Big\langle\mathbf k'\Big|-\frac A2\sum_le^{-i\mathbf q\cdot\mathbf R_l}\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l)\Big|\mathbf k\Big\rangle\Big|^2\delta[E(\mathbf k')-E(\mathbf k)+\hbar\omega(q)]\Big\}. \end{aligned}
$$

① **能量守恒**（$\mathbf k\to\mathbf k'$）。跃迁条件：$E(\mathbf k')=E(\mathbf k)\pm\hbar\omega(q)$，$+$：吸收声子；$-$：发射声子。 由 Debye 理论，声子最大能量 $k_B\Theta_D\approx0.03$ eV，散射主要发生在 Fermi 面附近（因为 $E< E_F$ 的态均被占满），而 $E_F\sim5$ eV $\gg k_B\Theta_D$，从而可视为弹性散射。

② **动量守恒.** 计算吸收 & 发射矩阵元 $\to$ 可得<u>动量守恒条件</u>（这与 phonon–phonon 作用很像，但从量子角度出发）：

$$
\frac{A_q}{2}\Big\langle\mathbf k'\Big|\sum_le^{\pm i\mathbf q\cdot\mathbf R_l}\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l)\Big|\mathbf k\Big\rangle,\qquad |\mathbf k\rangle=e^{i\mathbf k\cdot\mathbf r}u_{\mathbf k}(\mathbf r)\ \text{为 Bloch 波}.
$$

从而矩阵元为

$$
\begin{aligned} &\frac{A_q}{2}\sum_le^{\pm i\mathbf q\cdot\mathbf R_l}\int e^{-i(\mathbf k'-\mathbf k)\cdot\mathbf r}u_{\mathbf k'}^*(\mathbf r)u_{\mathbf k}(\mathbf r)\,\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l)\,d\mathbf r\\ ={}&\frac{A_q}{2}\Big(\underbrace{\sum_le^{-i(\mathbf k'-\mathbf k\mp\mathbf q)\cdot\mathbf R_l}}\Big)\Big(\hat{\mathbf e}\cdot\int e^{-i(\mathbf k'-\mathbf k)\cdot\boldsymbol\xi}u_{\mathbf k'}^*(\boldsymbol\xi)u_{\mathbf k}(\boldsymbol\xi)\,\nabla U(\boldsymbol\xi)\,d\boldsymbol\xi\Big) =\frac{A_q}{2}\hat{\mathbf e}\cdot\mathbf I_{\mathbf k'\mathbf k}\,\delta_{\mathbf k'-\mathbf k\mp\mathbf q,\mathbf K_n}, \end{aligned}
$$

$$
\mathbf I_{\mathbf k'\mathbf k}=N\int e^{-i(\mathbf k'-\mathbf k)\cdot\boldsymbol\xi}u_{\mathbf k'}^*(\boldsymbol\xi)u_{\mathbf k}(\boldsymbol\xi)\,\nabla U(\boldsymbol\xi)\,d\boldsymbol\xi,\qquad \text{并利用}\ \frac1N\sum_le^{-i(\mathbf k'-\mathbf k\mp\mathbf q)\cdot\mathbf R_l}=\delta_{\mathbf k'-\mathbf k\mp\mathbf q,\mathbf K_n}.
$$

从而有准动量守恒条件 $\mathbf k'=\mathbf k\pm\mathbf q+\mathbf K_n$（$+$：吸收声子；$-$：发射声子）。 $\mathbf I_{\mathbf k'\mathbf k}$ 正比于 $\nabla U$：金属 $U$ 平缓，$\nabla U$ 较小，散射较弱，电导率较大。

③ **正常（N）过程 & 倒逆（U）过程.**

1. **N 过程**：$\mathbf K_n=0$，则 $\mathbf k'=\mathbf k\pm\mathbf q$，$\mathbf k',\mathbf k,\mathbf q$ 均在 1BZ 中。此过程对应小角散射，

$$
q=|\mathbf k_F'-\mathbf k_F|=2k_F\sin\frac\eta2 .
$$

![图 52](/posts/solid-state-physics-note-3/fig_52.png)

一个原子对应一个电子，$n$ 相同：对<u>简单单价金属</u>，由自由电子模型 $k_F=(3\pi^2n)^{1/3}$，而 Debye 模型，最大声子波矢 $q_D=(6\pi^2n)^{1/3}$，从而 $\dfrac{k_F}{q_D}\approx\Big(\dfrac12\Big)^{1/3}$。 对 N 过程 $q\le q_D$ $\to$ $\eta\le2\arcsin2^{-2/3}$：散射角的限定范围（很粗略的估计）。

2. **U 过程**：$\mathbf K_n\neq0$，$\mathbf k'=\mathbf k\pm\mathbf q+\mathbf K_n$，此时 $\mathbf k'-\mathbf k$ 在 1BZ 之外，对应大角散射。 且当费米面接近 BZ 边界时，很小的 $\mathbf q$ 也可导致散射。

![图 53](/posts/solid-state-physics-note-3/fig_53.png)

区界处两个费米球最小间距 $q_{\min}$ 对应发生 U 过程最小声子波矢 $q_{\min}$，以及能量 $\hbar\omega_{\min}$， 从而温度 $T<\hbar\omega_{\min}/k_B$ 时，热激发无法给出对应声子能，U 过程被冻结。

综上所述，可将 $\mathbf q$ 声子参与散射的散射概率写为

$$
\theta(\mathbf k',\mathbf k,\mathbf q)_\pm=\frac{\pi^2}{2\hbar}|A_q|^2\,|\hat{\mathbf e}\cdot\mathbf I_{\mathbf k\mathbf k'}|^2\,\delta[E(\mathbf k')-E(\mathbf k)\mp\hbar\omega(q)]\,\delta_{\mathbf k'-\mathbf k\mp\mathbf q,\mathbf K_n},
$$

$+$：吸收声子；$-$：发射声子。

### 5.7.3　电阻率的温度关系

上述讨论的最终结果

$$
\theta(\mathbf k',\mathbf k,\mathbf q)_\pm=\frac{\pi^2}{2\hbar}\underbrace{|A_q|^2\,|\hat{\mathbf e}\cdot\mathbf I_{\mathbf k\mathbf k'}|^2}_{\text{还有讨论余地}}\,\delta[E(\mathbf k')-E(\mathbf k)\mp\hbar\omega(q)]\,\delta_{\mathbf k'-\mathbf k\mp\mathbf q,\mathbf K_n}.
$$

之后的讨论仅限于各向同性、近似弹性散射、N 过程——相当于温度较低的情形。

简单晶格 $\to$ 1 元胞 1 原子，3D $\Rightarrow$ $3N$ 声学波声子（2 横 1 纵）。由于振动模式正交，可分别计算各振动模式影响。

**对任一个振动模式**：振幅 $|A_q|^2$ 与温度有关，由简正模平均能量来估计：

$$
T=\sum_l\frac12m\dot u_l^2=\sum_l\frac m2A_q^2\omega^2(q)\sin^2[\mathbf q\cdot\mathbf R_l-\omega(q)t],\qquad \langle T\rangle=\frac N4m|A_q|^2\omega^2(q)=\frac12\langle n(q)\rangle\hbar\omega(q),
$$

从而

$$
{}|A_q|^2=\frac{2\hbar\langle n(q)\rangle}{Nm\omega(q)},\qquad \langle n(q)\rangle=\frac{1}{e^{\hbar\omega(q)/k_BT}-1}\ \text{（平均占据数）}.
$$

（再用一个极简化 Model）Debye Model：忽略纵横波波速差别 $\big(\frac{d\omega}{dq}\big)$，$\omega(q)=\bar cq$。从而有

$$
\theta(\mathbf k,\mathbf k',\mathbf q)=\frac{\pi^2}{Nm\bar c^2}\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf q|}\Big|^2\langle n(q)\rangle\,\omega(q)\,\delta_{\mathbf k_F'-\mathbf k_F,\pm\mathbf q}\,\delta[E(\mathbf k')-E(\mathbf k)] .
$$

**现在把所有格波振动模式加以考虑**（2 横 1 纵，按 $\mathbf q$ 空间来积分，各声子模式均匀分布）：

$$
\theta(\mathbf k,\mathbf k')=\frac{3}{(2\pi)^3}\frac{\pi^2}{Nm\bar c^2}\int\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf q|}\Big|^2\langle n(q)\rangle\,\omega(q)\,\delta_{\mathbf k_F'-\mathbf k_F,\pm\mathbf q}\,\delta[E(\mathbf k')-E(\mathbf k)]\,d^3q .
$$

再由 $\dfrac{1}{\tau(\mathbf k)}=\dfrac{1}{(2\pi)^2}\int\theta(k,k,\eta)(1-\cos\eta)k_F^2\sin\eta\,d\eta$，得

$$
\begin{aligned} \frac{1}{\tau(\mathbf k)}&=\frac{1}{(2\pi)^2}\frac{3}{(2\pi)^3}\frac{\pi^2}{Nm\bar c^2}\int d\mathbf k'\int d\mathbf q\,\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf q|}\Big|^2\langle n(q)\rangle\,\omega(q)(1-\cos\eta)\,\delta_{\mathbf k_F'-\mathbf k_F,\pm\mathbf q}\,\delta[E(\mathbf k')-E(\mathbf k)]\\ &\overset{\text{$k'$ 积分换为 $E'$ 积分}}{=}\frac{1}{(2\pi)^2}\frac{3}{(2\pi)^3}\frac{\pi^2}{Nm\bar c^2} \iiint\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf q|}\Big|^2\langle n(q)\rangle\,\omega(q)(1-\cos\eta)\,\delta_{\mathbf k_F'-\mathbf k_F,\pm\mathbf q}\,\delta[E'-E]\\ &\hspace{14em}\times\underbrace{2\pi\sin\eta\,k'^2\Big(\frac{dE'}{dk'}\Big)^{-1}d\eta\,dE'}\,dq\\ &=\frac{3}{(2\pi)^4}\frac{\pi^2}{Nm\bar c^2}k_F^2\Big(\frac{dE'}{dk'}\Big)^{-1}_{k_F}\int\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf k_F'-\mathbf k_F|}\Big|^2\langle n(\mathbf k_F'-\mathbf k_F)\rangle\,\omega(\mathbf k_F'-\mathbf k_F)(1-\cos\eta)\sin\eta\,d\eta . \end{aligned}
$$

下面来讨论高温、低温极限：$\mathbf I_{\mathbf k\mathbf k'}\sim\nabla U$，$|\mathbf k_F'-\mathbf k_F|\approx\dfrac1a$（$a$ 为元胞尺度），则 $\dfrac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf k_F'-\mathbf k_F|}\approx a\nabla U$，大约为 eV 数量级，**粗略认为**与散射角关系不大。

① **高温极限.** $\langle n(\mathbf k_F'-\mathbf k_F)\rangle=\dfrac{1}{e^{\hbar\omega(\mathbf k_F'-\mathbf k_F)/k_BT}-1}\approx\dfrac{k_BT}{\hbar\omega(\mathbf k_F'-\mathbf k_F)}$，代入得

$$
\frac{1}{\tau(k_F)}=\frac{3}{(2\pi)^4}\frac{\pi^2}{Nm\bar c^2}k_F^2\Big(\frac{dE}{dk}\Big)^{-1}_{k_F}\frac{k_BT}{\hbar}\underbrace{\int\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf k_F'-\mathbf k_F|}\Big|^2(1-\cos\eta)\sin\eta\,d\eta}_{\text{对可能的散射角积分}} ,
$$

则 $\dfrac{1}{\tau(k_F)}\propto T$，由 $\rho=\dfrac{m^*}{ne^2}\dfrac{1}{\tau(k_F)}$ 得

> **【高温极限（无 U 过程）】**
>
> 电阻率 $\rho\propto T$。

② **低温极限.**

$T\ll\Theta_D$，只有小声子才能参与散射 $\to$ 散射角 $\eta$ 小：

$$
1-\cos\eta\approx\frac12\eta^2,\quad \sin\eta\approx\eta,\quad \omega=\bar c|\mathbf k_F'-\mathbf k_F|\approx\bar ck_F\eta .
$$

![图 54](/posts/solid-state-physics-note-3/fig_54.png)

从而

$$
\frac{1}{\tau(k_F)}=\frac{3}{(2\pi)^4}\frac{\pi^2}{Nm\bar c^2}\frac{1}{2(\bar ck_F)^4}k_F^2\Big(\frac{dE}{dk}\Big)^{-1}_{k_F}\int_0^{\omega_D}\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf k_F'-\mathbf k_F|}\Big|^2\frac{\omega^4}{e^{\hbar\omega/k_BT}-1}d\omega ,
$$

$\omega_D$ 为 Debye 频率，$\omega_D=\bar cq_D$ $\to$ 决定声子 $q$ 和 $\omega$ 上限。令 $\xi=\hbar\omega/k_BT$，有

$$
\frac{1}{\tau(k_F)}=\frac{3}{(2\pi)^4}\frac{\pi^2}{Nm\bar c^2}\frac{1}{2(\bar ck_F)^4}k_F^2\Big(\frac{dE}{dk}\Big)^{-1}_{k_F}\Big(\frac{k_BT}{\hbar}\Big)^5\int_0^\infty\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf k_F'-\mathbf k_F|}\Big|^2\frac{\xi^4}{e^\xi-1}d\xi .
$$

> **【Bloch–$T^5$ 定律】**
>
> 低温下有 $\rho\propto T^5$。

$(dE/dk)^{-1}_{k_F}$ 此项在各向同性条件下的化简：对于球形费米面，单位体积能态密度

$$
N(E)=\frac{2}{(2\pi)^3}\int\frac{dS_E}{|\nabla_{\mathbf k}E(\mathbf k)|}=\frac{1}{4\pi^3}\frac{4\pi k_F^2\,dk}{dE}=\frac{k_F^2}{\pi^2}\Big(\frac{dE}{dk}\Big)^{-1}_{k_F}=\frac{m^*k_F}{\pi^2\hbar^2}.
$$

可见 $\dfrac1\tau\propto$ 费米面处有效质量 $m^*$：不仅与 $T$ 有关，还与<u>有效质量</u>有关。 由能带理论，过渡金属 d 带很窄 $\to$ $m^*$ 大，$N(E)$ 大，这解释了为何过渡金属有<u>高电阻率</u>。（？） Review：4.12 能带论局限性——过渡金属氧化物理应为导体，却为 insulator。

## 5.8　等离激元 & 准电子

金属电子论建立在独立电子基础之上，将 e–e 作用视为<u>平均场</u>。下面来讨论为何对金属而言，独立电子假设仍然成立。

### 5.8.1　等离激元

$e^-$–$e^-$ 间作用 $\to$ Coulomb $\to$ **长程**作用，即电子并非仅与近邻有相互作用。 宏观尺度上，力的长程性可借晶体**局部**<u>非电中性引起的电场</u>表现出来（在整个晶体中都有）， 从而长程相互作用 $\to$ 近似用<u>宏观方法</u>处理。

自由电子气 Model：分散正离子 $\to$ 均匀不动的阳电荷背景（电中性可令 e–e 不会因 Coulomb 排斥而爆炸式分离） $\to$ 金属的自由电子气凝胶 Model：<u>等离子体</u>，2 种电荷至少有一种可以迁移。 正电荷密度 $=$ 平均电子电荷密度 $\rho_0=-ne$；电子可动 $\to$ 密度写为 $\rho(\mathbf r,t)$。 从而局部非电中性电场 $\mathbf E$ 满足 $\nabla\cdot\mathbf E=(\rho-\rho_0)/\varepsilon_0$。

电场中，电子加速 $m\dfrac{d\mathbf v}{dt}=-e\mathbf E$，此处忽略欧姆定律的碰撞效应。 为求解电荷分布，有电荷守恒定律

$$
\frac{\partial\rho}{\partial t}+\nabla\cdot(\rho\mathbf v)=0 .
$$

若 $\rho-\rho_0\ll\rho_0$，则 $\dfrac{\partial\rho}{\partial t}+\rho_0\nabla\cdot\underbrace{\mathbf v}_{v\text{ 场}}=0$，再 $\dfrac{\partial}{\partial t}$ $\to$

$$
\frac{\partial^2\rho}{\partial t^2}=-\rho_0\nabla\cdot\underbrace{\frac{d\mathbf v}{dt}}_{a\text{ 场}}=+\frac{\rho_0e}{m}\nabla\cdot\mathbf E=-\frac{ne^2}{m\varepsilon_0}(\rho-\rho_0).
$$

（$\dfrac{D\mathbf v}{Dt}=\dfrac{\partial\mathbf v}{\partial t}+\mathbf v\cdot\nabla\mathbf v$，$m\dfrac{\partial\mathbf v}{\partial t}\approx-e\mathbf E$？）

> **【等离子体振荡】**
> 
> $$\frac{\partial^2(\rho-\rho_0)}{\partial t^2}+\omega_p^2(\rho-\rho_0)=0,\qquad \omega_p^2=\frac{ne^2}{m\varepsilon_0}.$$
>
> 这说明来自均匀电荷密度任一扰动都以 $\omega_p$ 振荡。
>

由于 Coulomb 势长程性，e–e 关联将在此集体运动中体现。

上述仅为长波极限（$q\to0$）情形，更详细理论 $\omega_q=\omega_p+\dfrac{3q^2v_F^2}{10\omega_p}$，$v_F$ 为电子费米速度。

金属中等离子体集体振荡起源于电子间 Coulomb 力的长程部分。由于 Coulomb 势场为纵场，此为一种纵等离子体振荡，即<u>电荷密度波</u>。 似等离子体振荡的量子为 $\hbar\omega_p$：**等离激元**（plasmon）。

估计量级：$n\sim10^{29}\,\mathrm m^{-3}$，$\omega_p\sim10^{16}\,\mathrm s^{-1}$，$\hbar\omega_p\sim10^{-18}\,\mathrm J\sim10$ eV，高于金属费米能。 故金属中等离子振荡<u>不是通常温度下的正常受激</u>；但高能电子束穿过金属薄膜时，可激发<u>等离子振荡</u>： 测量电子束的<u>能量损失谱</u>，可得以 $\hbar\omega_p$ 为周期的振荡曲线（用于激发<u>等离激元</u> $\Delta E=(n+\frac12)\hbar\omega_p$）。

而碰撞弛豫时间 $\sim10^{-12}$ s，$\omega_p\tau\gg1$，故忽略碰撞是好的近似：等离激元在 2 次碰撞间已经过可观数量的振荡。

### 5.8.2　电子气的个别激发

<u>等离激元</u>是金属电子气的<u>集体激发</u>，这与金属电子论中的单电子很不同。（可为声子：正电荷集体振动。） 除此之外，还存在电子的<u>个别激发</u>。

![图 55](/posts/solid-state-physics-note-3/fig_55.png)

电子气基态：$\mathbf k$ 态 $\to$ $\mathbf k+\mathbf q$ 空状态，产生 $\mathbf k+\mathbf q$ 态电子 & $\mathbf k$ 空穴。 这种电子–空穴对的个别激发能量：

$$
\hbar\omega_{kq}=\frac{\hbar^2(\mathbf k+\mathbf q)^2}{2m}-\frac{\hbar^2\mathbf k^2}{2m}=\frac{\hbar^2}{2m}(q^2+2\mathbf k\cdot\mathbf q).
$$

Pauli Principle：$k\le k_F$，$|\mathbf k+\mathbf q|>k_F$，

$$
\hbar\omega_{kq}^{\max}=\frac{\hbar^2}{2m}(q^2+2k_Fq),\qquad \hbar\omega_{kq}^{\min}=\begin{cases}\dfrac{\hbar^2}{2m}(q^2-2k_Fq),&q>2k_F\\[2mm] 0,&q\le2k_F\end{cases}.
$$

![图 56](/posts/solid-state-physics-note-3/fig_56.png)

![图 57](/posts/solid-state-physics-note-3/fig_57.png)

$q_c$ 为集体激发 & 个别激发分界点：

1.  $q< q_c$ 时 $\omega_p(q)>\omega_{kq}^{\max}$，从而集体激发不可能被个别对激发，也不可能衰减为个别激发： （电子）集体激发 $\not\rightleftarrows$ 个别激发，此时集体激发是稳定的；

2.  $q>q_c$ 时，等离子体集体激发是<u>不稳定</u>的。

从而 $0< q< q_c$ 长波区才有等离激元存在；$q>q_c$ 等离激元<u>不稳定</u>，仅有<u>个别激发存在</u>。似乎这就是单电子假设合理性的来源。

### 5.8.3　静电屏蔽，准电子

等离激元 $\to$ 来自 Coulomb <u>长程作用</u>；金属电子的等效相互作用 $\to$ Coulomb 势<u>短程部分</u>。

由于电子间的 Coulomb 排斥 $\to$ 电子排开周围电子，使正电荷凝胶裸露，形成正电<u>屏蔽云</u>： 这种带着正电荷移动的电子 $\to$ **准电子**（quasi-electron），这使 e–e 之间的势能不再是长程 Coulomb Potential，but 屏蔽势。

Q：屏蔽势具体形式？<u>传导电子海洋中的点电荷 $q\delta(\mathbf r)$</u>，其电势为 $\varphi(\mathbf r)$：缓变的屏蔽势。 假设和 $\lambda_e$ 相比 $\varphi(\mathbf r)$ 为缓变势，从而电子感受到静电势在很大范围内近似为常量：**Thomas–Fermi 近似**（Thomas–Fermi approximation）。

电荷 $q\delta(\mathbf r)$ 带来更缓变的势 $\varphi(\mathbf r)$，改变周围电荷分布。此近似下，<u>电子密度</u>可写为

$$
n(\mathbf r)=\int f\big(\underbrace{E-e\varphi(\mathbf r)}_{\text{能量}}\big)N(E)\,dE ,
$$

$f(E)$ 为费米分布函数（一个态的平均占据数 $\in(0,1)$），$N(E)$ 为能态密度。 $e\varphi(\mathbf r)$ 很小 $\to$

$$
n(\mathbf r)\approx\int\Big[f(E)-e\varphi(\mathbf r)\frac{\partial f}{\partial E}\Big]N(E)\,dE =n+e\varphi(\mathbf r)\int\underbrace{\Big(-\frac{\partial f}{\partial E}\Big)}_{\approx\delta(E-E_F)}N(E)\,dE =\underbrace{n}_{\text{平均电子密度}}+e\varphi(\mathbf r)N(E_F),
$$

$n$ 与背景正电荷抵消；$e\varphi N(E_F)$ 为相对平均的分布多出的额外分布。$\mathbf r$ 处总电荷密度

$$
\rho(\mathbf r)=\underbrace{q\delta(\mathbf r)}_{\text{点电荷}}-e^2N(E_F)\varphi(\mathbf r).
$$

屏蔽势：$\nabla^2\varphi(\mathbf r)=-\dfrac{1}{\varepsilon_0}\big[q\delta(\mathbf r)-e^2N(E_F)\varphi(\mathbf r)\big]$。 将 $\varphi(\mathbf r)$、$\delta(\mathbf r)$ FT $\to$ $\varphi(\mathbf r)=\dfrac{1}{(2\pi)^3}\displaystyle\int d\mathbf k\,\varphi(\mathbf k)e^{i\mathbf k\cdot\mathbf r}$， $\delta(\mathbf r)=\dfrac{1}{(2\pi)^3}\displaystyle\int d\mathbf k\,e^{i\mathbf k\cdot\mathbf r}$，解得

$$
\varphi(\mathbf k)=\frac{q}{\varepsilon_0(k^2+k_s^2)},\qquad k_s^2=\frac{e^2}{\varepsilon_0}N(E_F)=\frac{e^2mk_F}{\varepsilon_0\pi^2\hbar^2}.
$$

从而得到浸没在自由电子气中电荷的势

$$
\begin{aligned} \varphi(\mathbf r)&=\frac{1}{(2\pi)^3}\int d\mathbf k\,\varphi(\mathbf k)e^{i\mathbf k\cdot\mathbf r}=\frac{q}{(2\pi)^3\varepsilon_0}\int d^3k\,\frac{1}{k^2+k_s^2}e^{i\mathbf k\cdot\mathbf r}\\ &=\frac{q}{(2\pi)^3\varepsilon_0}\int_0^\infty dk\,\frac{2\pi k^2}{k^2+k_s^2}\int_{-1}^{1}e^{ikr\cos\theta}d(\cos\theta)\\ &=\frac{q}{2\pi^2\varepsilon_0r}\int_0^\infty dk\,\frac{k\sin(kr)}{k^2+k_s^2}=\frac{q}{4\pi\varepsilon_0r}\underbrace{e^{-k_sr}}_{\text{屏蔽因子}} . \end{aligned}
$$

> **【Yukawa 势（汤川势）】**
> 
> $$\varphi(\mathbf r)=\frac{q}{4\pi\varepsilon_0r}e^{-k_sr},\qquad \lambda=1/k_s\ \text{为屏蔽长度}\sim\text{力程}.$$
>
> 多出了屏蔽因子，使 Coulomb 变为短程作用。
>

一般金属 $n\sim10^{29}\,\mathrm m^{-3}$， $\lambda=\dfrac1{k_s}=\sqrt{\dfrac{\varepsilon_0\pi^2\hbar^2}{e^2m}}\,(3\pi^2n)^{-1/6}\sim1$ Å， 从而<u>准电子</u>可近似视为独立粒子。

$\lambda\propto n^{-1/6}$：$n$ 越大，屏蔽作用越强，电子间关联越弱；$E_{\text{Coulomb}}>E_F$， 电子处于扩展态 $\to$ 单电子 $\to$ 个别激发。

1930s Wigner：$n$ 很小时电子强关联 $\to$ 电子态局域化，使之在均匀正电荷背景下形成规则晶格——<u>Wigner 晶格</u>。1979 实验发现。

屏蔽效应用于正离子 $\to$ 点阵正离子势对电子可视为短程作用。

> **【综上所述】**
>
> $n$ 很大时屏蔽效应强 $\left\{\begin{aligned}&\text{电子}\to\text{扩展态}\\&\text{电子--电子、电子--晶格关联弱}\to\text{阻止束缚态形成}\end{aligned}\right.$； 而当 $n$ 小到某一临界值 $n_c$ 时，形成束缚态（TB $\to$ 能隙大）：Mott 相变，金属 $\to$ 绝缘体。

### 5.8.4　等离子体中的横振动

之前讨论纵振动，也可讨论<u>横振动情形</u>，e.g. <u>电磁波穿过金属</u>：$\nabla\cdot\mathbf E=0$，有 $\rho=\rho_0$， 则横向扰动激发的等离子体横振荡<u>并非密度波</u>。此时 $\nabla\cdot\mathbf E=(\rho-\rho_0)/\varepsilon_0$、$\dfrac{\partial\rho}{\partial t}+\rho_0\nabla\cdot\mathbf v=0$ 无足轻重。

加速度方程 $m\dfrac{d\mathbf v}{dt}=-e\mathbf E$；Maxwell：$-\nabla\times\nabla\times\mathbf E=\dfrac{1}{c^2}\dfrac{\partial^2\mathbf E}{\partial t^2}+\mu_0\dfrac{\partial\mathbf J}{\partial t}$。 $\mathbf J=-ne\mathbf v$，则

$$
-\nabla\times\nabla\times\mathbf E=\frac{1}{c^2}\frac{\partial^2\mathbf E}{\partial t^2}+\mu_0\frac{ne^2}{m}\mathbf E=\frac{1}{c^2}\Big(\frac{\partial^2\mathbf E}{\partial t^2}+\omega_p^2\mathbf E\Big).
$$

注：纵振动 $\nabla\times\mathbf E=0$，从而 $\dfrac{1}{c^2}\Big(\dfrac{\partial^2\mathbf E}{\partial t^2}+\omega_p^2\mathbf E\Big)=0$； 而对横振动 $\nabla\cdot\mathbf E=0$ $\Rightarrow$ $\nabla^2\mathbf E=\dfrac{1}{c^2}\Big(\dfrac{\partial^2\mathbf E}{\partial t^2}+\omega_p^2\mathbf E\Big)$。

此方程有类波解 $e^{i(\mathbf k\cdot\mathbf r-\omega t)}$，$k^2=\dfrac{\omega^2-\omega_p^2}{c^2}$，得介电函数

$$
\varepsilon(\omega)=\frac{c^2k^2}{\omega^2}=1-\frac{\omega_p^2}{\omega^2}
$$

（与极化激元不同，$\mathbf E$ 作用于可连续变化的 plasma 介质）。 则 $\omega<\omega_p$ 时 $\varepsilon(\omega)<0$，$k$ 为虚数，电磁波无法传播，全反射；$\omega>\omega_p$ 时 $k\in\mathbb R$，金属对这样的电磁波透明。 一般 $\omega_p\sim10^{16}\,\mathrm s^{-1}$，<u>可反射可见光</u>（金属光泽），而在紫外波段透明。 与金属类似，<u>大气电离层</u> $\omega_p$ 小，反射无线电波。

## Chap. 6　半导体电子论

## 6.1　半导体基本特征 & 分类

电阻温度系数 TCR $\Big(\dfrac{dR}{dT}\Big)$：金属 $>0$；半导体 $<0$。

元素半导体：金刚石结构；化合物半导体：ZnS 结构。

![图 58](/posts/solid-state-physics-note-3/fig_58.png)

$E_g=E_--E_+$：禁带 $\sim1$ eV。

**$T=0$**：价带满、导带空，此时为绝缘体 $\big(\frac{dR}{dT}<0\big)$——纯净半导体。

**$T$ 有限**：热激发、杂质、点阵缺陷、化学组分偏离 $\to$ 价带激发至导带 $\to$ 导电。

2 种载流子：电子、空穴。

### 6.1.1　本征半导体——纯净

本征激发：价带 $\to$ 导带，载流子浓度 $n=p\sim\dfrac{k_BT}{E_g}$（$n$：电子，$p$：空穴；正相关）。

<u>键合观点</u>：价带 $=$ 共价键中束缚态电子 $\xrightarrow{\text{热激发}}$ 导带 $=$ 传导电子。

### 6.1.2　杂质半导体

<u>掺杂</u>、<u>组分改变</u>（化合物）$\to$ 显著改变电学性质。

① **施主杂质、受主杂质.** 杂质 $\to$ 破坏周期性 $\to$ <u>禁带中产生局域态</u>。

![图 59](/posts/solid-state-physics-note-3/fig_59.png)

在靠近导带边提供**带有电子**（可能是多出的电子）局域能级 $E_D$：施主杂质； 在靠近价带顶提供**带有空穴**（少电子，则多出空穴）局域能级 $E_A$。

施主电离能 $E_i^D=E_--E_D$，受主电离能 $E_i^A=E_A-E_+$，$\ll E_g$：更容易激发。 含施主杂质 $\to$ n 型半导体：导带电子浓度 $n>$ 价带空穴浓度 $p$；含受主杂质 $\to$ p 型半导体：$n< p$。

② **施主杂质态 & 受主杂质态.** IV 族元素半导体掺入少量 V 族元素，<u>多出电子</u>：来求其能级、电离能。 相当于 As$^+$ 和 $e^-$：类氢原子。

$$
\text{施主电离能}\quad E_i^D=\frac{e^4m^*}{2(4\pi\varepsilon_0\varepsilon\hbar)^2}=\frac{m^*}{m\varepsilon^2}E_H ,
$$

$m^*$ 为等效质量，$\varepsilon$ 为相对介电函数 $\to$ 均为周围离子的影响。对 Si：$m^*\sim0.2m$，$\varepsilon\sim11.8$，$E_i^D\sim19.5$ meV，$E_g\sim1.17$ eV。

施主的玻尔半径 $a_D=\dfrac{4\pi\varepsilon_0\varepsilon\hbar^2}{m^*e^2}=\dfrac{\varepsilon m}{m^*}a_B$，$a_D\sim30$ Å，相当大，则杂质浓度大时将发生<u>波函数重叠</u>：杂质能级展宽为能带。

对受主杂质，将电子换为空穴半定量分析有相同结果。Au 等杂质可在禁带中形成远离带边的深能级。

### 6.1.3　半导体的带隙

本征光吸收：光照引起的电子由价带到导带的跃迁（光敏电阻）。

$$
\text{能动量守恒}\quad\left\{\begin{aligned}&E_c(\mathbf k^{\prime})-E_v(\mathbf k)=\hbar\omega_{\text{光}}\\&\hbar\mathbf k^{\prime}-\hbar\mathbf k=\hbar\mathbf k_{\text{光}}\ (+\hbar\mathbf K_n)\end{aligned}\right.
$$

但 $k_{\text{光}}$ 很小，几乎不会有 U 过程。 发生本征光吸收最小光子能量 $\hbar\omega_{\text{光}}^{\min}=E_g$，阈值波长 $\lambda_0=2\pi\hbar c/E_g$：本征光吸收边。 一般 $\lambda_{\text{光}}\sim10^{-4}$ cm，$k_{\text{光}}\sim10^4\,\mathrm{cm}^{-1}\ll k_{\text{电子}}\sim\dfrac{2\pi}{a}\sim10^8\,\mathrm{cm}^{-1}$， 从而几乎有 $\mathbf k=\mathbf k'$，只是在不同能带间直接跃迁 or 竖直跃迁。 受动量守恒限制，$\mathbf k'=\mathbf k$ 几乎成立，但不是所有半导体都发生带边直接跃迁。

![图 60](/posts/solid-state-physics-note-3/fig_60.png)

间接能隙：过程中产生 or 湮灭一个声子，则

$$
\hbar\mathbf k'-\hbar\mathbf k=\underbrace{\pm\hbar\mathbf q}_{\text{主导}}+\hbar\mathbf k_{\text{光}},\qquad E_g=E_--E_+=\underbrace{\hbar\omega_{\text{光}}}_{\text{主导}}\pm\hbar\omega_{\text{声}},\qquad \hbar\omega_{\text{声}}\sim0.01\,\text{eV}\ll E_g .
$$

有声子参与的带边跃迁 $\to$ <u>间接跃迁、非竖直跃迁</u>，跃迁概率小得多。

本征光吸收是<u>半导体带隙</u>的最佳测量办法：

![图 61](/posts/solid-state-physics-note-3/fig_61.png)

直接能隙：$E_g=\hbar\omega_g$（$T=0$ K 更好，不过直接跃迁对应本征光吸收最小频率即 $\omega_g$）。 间接能隙：$E_{\text{vert}}$ 这对应直接跃迁阈值。一般，i：间接带隙；d：直接带隙。

### 6.1.4　激子

上述讨论：激发使得价带电子跃入导带，形成一个电子与空穴，但尚未考虑两者相互作用。 Coulomb 势 $V(r)=-\dfrac{e^2}{4\pi\varepsilon_0\varepsilon r}$ 可能形成束缚态。 （简化）若电子、空穴等能面为球形，且非简并 $\to$ 可视为类氢原子。以价带顶为能量原点：

$$
\text{能级}\quad E_n=E_g-\frac{\mu e^4}{2(4\pi\varepsilon_0\varepsilon\hbar)^2n^2}\quad(n\ \text{为能级数}),
$$

$$
\text{Bohr 半径}\quad a=\frac{4\pi\varepsilon_0\varepsilon\hbar^2}{\mu e^2},\qquad \mu=\frac{m_+^*m_-^*}{m_+^*+m_-^*}\ \text{（约化质量）}.
$$

![图 62](/posts/solid-state-physics-note-3/fig_62.png)

$n=1$，得**最大能量差** between <u>导带底</u> & <u>激子束缚态</u>。 估算量级：对 Si，$a_{\text{Bohr}}\gg a_{\text{Lattice}}$，$\Delta E\sim$ meV：这样的激子看成在多个晶格格点中运动并相互束缚。 弱束缚，很容易吸收光子能量，变为自由电子 & 空穴：**Wannier–Mott 激子**（Wannier–Mott exciton）。

![图 63](/posts/solid-state-physics-note-3/fig_63.png)

Q：是否可改变激子寿命？ 高浓度激子 $\to$ 激子凝聚相：**电子–空穴液滴**（electron–hole droplet），更低能量，更稳定。 液滴中的激子 $\to$ 形成导电的电子 & 空穴；发光 $\to$ 光谱。

分子晶体、离子晶体 $\to$ 可激发局域在单一原子、分子上的激子 $\to$ 紧束缚激子：**Frenkel 激子**（Frenkel exciton）。 由于激子局域在分子、原子附近，几乎相当于<u>原子激发态</u>；不过借助相邻原子的耦合，激子可从一个原子跳跃至另一原子，以波的形式在晶体中传播。

金属中价电子激发后空穴寿命短，但用 X 射线激发可延长，从而形成激子 $\to$ X 射线吸收的奇异特性。

## 6.2　半导体带边的能带结构 & 有效质量

### 6.2.1　能带计算的 $\mathbf k\cdot\mathbf p$ 方法

求高对称点附近。Bloch 波 $\psi_{\mathbf k}^n(\mathbf r)=e^{i\mathbf k\cdot\mathbf r}u_{\mathbf k}^n(\mathbf r)$，周期因子满足的方程

$$
\Big(\frac{p^2}{2m}+\frac{\hbar\mathbf k\cdot\mathbf p}{m}+\frac{\hbar^2k^2}{2m}+V\Big)u_{\mathbf k}^n(\mathbf r)=E_n(\mathbf k)\,u_{\mathbf k}^n(\mathbf r).
$$

取带边波矢 $\mathbf k_0$，e.g. $\Gamma$ 点 $\mathbf k_0=(0,0,0)$：

$$
\Big(\frac{p^2}{2m}+V\Big)u_0^n(\mathbf r)=E_n(0)\,u_0^n(\mathbf r)\qquad(\text{对 }H_0\text{}),
$$

若完全求解，可将一般方程中多出的项视为微扰；<u>$u_0^n(\mathbf r)$ 的解构成正交完备集</u>。 微扰项 $\propto k$，则适合求 $k$ 较小的能谱。原则上只要 $\mathbf k_0$ 的解被完全解出，则 $\mathbf k_0+\Delta\mathbf k$ 也可用微扰。

① **非简并极值点附近的有效质量.** 若 $\mathbf k_0=0$ 为**极值点**（能量一阶项为 0）、非简并，则

$$
\begin{aligned} u_{\mathbf k}^n(\mathbf r)&=u_0^n(\mathbf r)+\frac\hbar m\sum_{n'\neq n}\frac{\langle u_0^n|\mathbf k\cdot\mathbf p|u_0^{n'}\rangle}{E_n(0)-E_{n'}(0)}u_0^{n'}(\mathbf r),\\ E_n(\mathbf k)&=E_n(0)+\frac{\hbar^2k^2}{2m}+\frac{\hbar^2}{m^2}\sum_{n'\neq n}\frac{\langle u_0^n|\mathbf k\cdot\mathbf p|u_0^{n'}\rangle\langle u_0^{n'}|\mathbf k\cdot\mathbf p|u_0^n\rangle}{E_n(0)-E_{n'}(0)}\\ &=E_n(0)+\frac{\hbar^2k^2}{2m}+\frac{\hbar^2}{m^2}\sum_{n'\neq n}\sum_{\alpha,\beta}\frac{\langle u_0^n|p_\alpha|u_0^{n'}\rangle\langle u_0^{n'}|p_\beta|u_0^n\rangle}{E_n(0)-E_{n'}(0)}k_\alpha k_\beta,\qquad \alpha,\beta=x,y,z. \end{aligned}
$$

适当选取主轴坐标（对角化），有

$$
E_n(\mathbf k)=E_n(0)+\frac{\hbar^2k^2}{2m}+\frac{\hbar^2}{m^2}\sum_{n'\neq n}\sum_\alpha\frac{|\langle u_0^n|p_\alpha|u_0^{n'}\rangle|^2}{E_n(0)-E_{n'}(0)}k_\alpha^2 .
$$

此处仅涉及对 $\mathbf k\cdot\mathbf p$ 能量的二级修正。一般在能带极值点附近

$$
E_n(\mathbf k)=E_n(0)+\frac12\Big[\frac{\partial^2E_n(\mathbf k)}{\partial k_x^2}\Big]_0k_x^2+\cdots=E_n(0)+\frac{\hbar^2}{2}\sum_\alpha\frac{k_\alpha^2}{m_\alpha^*}\quad\text{（有效质量定义）},
$$

从而 $m_\alpha^{*-1}=\dfrac{1}{\hbar^2}\Big[\dfrac{\partial^2E_n(\mathbf k)}{\partial k_\alpha^2}\Big]_0$。与微扰论对比

> **【$\mathbf k\cdot\mathbf p$ 有效质量】**
> 
> $$\frac{1}{m_\alpha^*}=\frac1m+\underbrace{\frac{2}{m^2}\sum_{n'\neq n}\frac{|\langle u_0^n|p_\alpha|u_0^{n'}\rangle|^2}{E_n(0)-E_{n'}(0)}}_{\mathbf k\cdot\mathbf p\ \text{耦合项}} .$$
>
> 说明<u>不同能带</u>电子态之间借助 $\mathbf k\cdot\mathbf p$ 耦合导致晶体中电子有效质量改变，是**不同能带之间**耦合的结果！
>

耦合项 $\dfrac{|\langle u_0^n|\mathbf k\cdot\mathbf p|u_0^{n'}\rangle|^2}{E_n(0)-E_{n'}(0)}$：分子为矩阵元（非零才有耦合），分母为能量差（$\Delta E$ 越大贡献越小 $\to$ 可取近邻的几个能带）。

综上，可以从简单的<u>双带模型</u>出发（导带 c 和价带 v）：

$$
\frac{1}{m_\alpha^*}=\frac1m+\frac{2}{m^2}\frac{1}{E_g}|\langle u_0^c|p_\alpha|u_0^v\rangle|^2 .
$$

小能隙 $E_g$ $\to$ 小的有效质量。

![图 64](/posts/solid-state-physics-note-3/fig_64.png)

立方对称晶体，一般有 $\dfrac{1}{m_\alpha^*}$ 为标量：各向同性。

对 Si、Ge 等半导体，导带边不在 BZ 中心的 $\Gamma$ 点，则 $\mathbf k_0\neq0$，但由于对称性，总位于某些对称轴上。 用 $\mathbf k\cdot\mathbf p$ 近似得类似结果

$$
\frac{1}{m_\alpha^*}=\frac1m+\frac{2}{m^2}\sum_{n'\neq n}\frac{|\langle u_{\mathbf k_0}^n|p_\alpha|u_{\mathbf k_0}^{n'}\rangle|^2}{E_n(\mathbf k_0)-E_{n'}(\mathbf k_0)},
$$

一般各向异性 $\to$ 沿对称轴 $m_l^*$，垂直对称轴 $m_t^*$。

② **简并极值点附近能带结构 & 有效质量.**
