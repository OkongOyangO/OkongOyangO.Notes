---
title: "😧非厄米物理note(1)｜非厄米物理学简介"
date: 2021-12-07T17:54:05+08:00
draft: false
math: true
tags: ["Non-Hermitian Physics", "Exceptional Points", "Handwritten Notes"]
categories: ["Physics Notes"]
---

最近关注了自己Seminar相关的方向，并开始大量啃文献（指三天摸鱼两天晒网

<!--more-->

半年前在导师的推荐下开始啃Ueda的长达200页的综述，由于数学定理开始看，直接失去5个月的兴趣。最近重拾之后，才发现非厄米是一个非常有趣而新颖（？）的领域。

契机是去年的棒球大会（划掉），咳咳，契机是导师和师兄的一篇综述，讲的很清楚，至少不像review前面的数学定理那样forbidding（其实是我太菜），读完之后直接plagerize到了我的一篇知乎回答里：

[可以介绍一下广义布里渊区是如何引入的吗？](https://www.zhihu.com/question/475328059/answer/2256469459)

之后开始想了解一些关于NHQM（Non-Hermitian Quantum Mechanics）以及Quantum Open System一类的知识，不过Ueda的综述虽然很清楚，但是我太菜了还是觉得很forbidding。

于是在万能B站找到了一份**史前非厄米物理学驯服人类**的视频XP：

[非厄米物理学简介 寇谡鹏_哔哩哔哩_bilibili](https://www.bilibili.com/video/BV1tv411n7tM)

下面还有一份**史前人类尝试做的笔记**，请笑纳（

**手写原稿 PDF：**[nonhermitian_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/nonhermitian_01/nonhermitian_01_handwritten.pdf)

**LaTeX 排版 PDF：**[nonhermitian_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/nonhermitian_01/nonhermitian_01_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/442374945>

---

## 1　From Quantum Open System To Non-Hermitian System

- e.g. 粒子衰变 $\leftrightarrow$ 能级虚部；

- e.g. 自发跃迁 $\Rightarrow$ 原子与真空电磁场耦合；

- 多体 non-hermiticity：能量虚部 $\Leftrightarrow$ 能级展宽，

$$
G^R(\omega)=\big(\omega-H(k,\omega)\big)^{-1},\qquad H(k,\omega)=H_0(k)+\underbrace{\Sigma(k,\omega)}_{\text{Self-Energy}} ;
$$

- e.g. 退相干。

**Master Equation.**

$$
\begin{aligned} \dot\rho&=-\frac i\hbar[H,\rho]-\frac12\gamma\sum_i\big(L_i^\dagger L_i\rho+\rho L_i^\dagger L_i-2L_i\rho L_i^\dagger\big)\\ &=-i\big[H_{\rm eff}\rho-\rho H_{\rm eff}^\dagger\big]+\underbrace{\gamma\sum_iL_i\rho L_i^\dagger}_{\text{Jump Term}} , \end{aligned}
$$

Jump Term 导致退相干，需要投影掉。

> **【effective NH Hamiltonian】**
> 
> $$H_{\rm eff}=H-\frac i2\gamma\sum_iL_i^\dagger L_i ,$$
>
> $\mathrm{Re}(E)$：Effective Energy；$\mathrm{Im}(E)$：Decay Rate of each Eigenstate。
>

**NH Quantum System $\neq$ Quantum Open System.** 需要：

- 子系可分，不纠缠；

- 不关心 Env 微观信息；

- 子系统独立性；

- 系统可控性；

- 特殊 Coupling。

弱测量 $+$ 态选择：特殊受控的开放系统 $\to$ 直接研究模型。

$$
\text{NH Quantum System}\ \overset{\text{约化}}{\Longrightarrow}\ \text{NH Matrix}.
$$

> **【Summary】**
>
> 对于特殊的开放系统，研究系统 $\Leftrightarrow$ 研究等效 NH $\hat H_{\rm eff}$。

## Hermitian Coupling 与 NH Coupling

![图 1](/posts/non-hermitian-physics-note-1/fig_1.png)

$$
(\sigma_x)^\beta=S\sigma_xS^{-1}=\cosh\beta\,\sigma_x+i\sinh\beta\,\sigma_y=\begin{pmatrix}0&e^\beta\\ e^{-\beta}&0\end{pmatrix}.
$$

## 注入–输出型非厄米

![图 2](/posts/non-hermitian-physics-note-1/fig_2.png)

$H=[a+ib]$，虚部代表 $\begin{cases}\text{gain}&(b>0)\\ \text{loss}&(b<0)\end{cases}$。

## Toy Model for PT Symmetry

$P$：Parity，$T$：Time。

$$
H=\begin{bmatrix}a+ib&0\\0&a-ib\end{bmatrix}
$$

![图 3](/posts/non-hermitian-physics-note-1/fig_3.png)

发现系统不变。也可以加入 Hermitian Coupling：

![图 4](/posts/non-hermitian-physics-note-1/fig_4.png)

此时也有 PT-Symmetry，$H=\begin{bmatrix}a+ib&g\\ g&a-ib\end{bmatrix}$。

当 $g$ 很大时，$A$、$B$ 转换很快，从而快速平衡，可出现无 Dissipation 的 Eigenstate，or 实本征谱； 而 $g\to0$ 时，$A$、$B$ 近独立，$ib$ 使得 $A\nearrow$、$B\searrow$ $\to$ 复本征谱。

**PT-phase transition.**

$$
\det(E\mathbb 1-H)=0\ \Rightarrow\ \begin{vmatrix}E-a-ib&-g\\-g&E-a+ib\end{vmatrix}=(E-a)^2+b^2-g^2=0,\qquad E=a\pm\sqrt{g^2-b^2}.
$$

从而 $g^2>b^2$ 时实本征谱，$g^2< b^2$ 时复本征谱。

**PT-Symmetry Generalized.**

$$
[PT,H]=0\ \ \text{PT-sym},\qquad \{PT,H\}=0\ \ \text{Anti-PT-sym};\qquad \text{当 }(PT)^2=\begin{cases}+1&\text{实本征值}\\-1&\text{复本征值}\end{cases}
$$

**Spectrum.** e.g. $H=\begin{pmatrix}i\Gamma&g\\g&-i\Gamma\end{pmatrix}$，$E_\pm=\pm\sqrt{g^2-\Gamma^2}$；$\Gamma=g$：**PT 自发破缺对称性**。

## PT Symmetry Phase

e.g. $H=s\begin{pmatrix}i\sin\alpha&1\\1&-i\sin\alpha\end{pmatrix}$，$E_\pm=\pm s\cos\alpha$，

$$
{}|E_+(\alpha)\rangle=\frac{e^{i\alpha/2}}{\sqrt{\cos\alpha}}\begin{pmatrix}1\\ e^{-i\alpha}\end{pmatrix},\qquad |E_-(\alpha)\rangle=\frac{ie^{-i\alpha/2}}{\sqrt{\cos\alpha}}\begin{pmatrix}1\\ -e^{i\alpha}\end{pmatrix}.
$$

怎么定系数？

**Non-orthogonality of wave function：**$\langle E_+(\alpha)|E_-(\alpha)\rangle\neq0$。 （对于 $2\times2$ 都能用）Hermitian $2\times2$：$H=\varepsilon\mathbb 1+\vec B\cdot\vec\sigma$，画在 Bloch 球上更直观：

![图 5](/posts/non-hermitian-physics-note-1/fig_5.png)

在能级简并点 $\alpha\to\pm\pi/2$：**奇异点**（exceptional point, EP），$E_+=E_-$，有 $|E_+(\alpha)\rangle=|E_-(\alpha)\rangle$，波函数也相等。

有 EP 的 Hamiltonian：

$$
H\ \xrightarrow[\text{Bloch 球上转动}]{\text{Unitary 转动}}\ M(\kappa)=\begin{pmatrix}0&\kappa\\0&0\end{pmatrix}\quad\text{（Jordan 块）}.
$$

Generalize $\to$ **约当正规形式**（Jordan normal form）——任意非厄米矩阵的一般形式：

$$
M=V\big(\textstyle\bigoplus\text{Jordan Block}\big)V^{-1}\qquad\text{（相似变换）}.
$$

**Topological property of EPs.**

$$
i^{-1}\oint_{2C}\mathrm dk\,\boldsymbol l_\pm^\dagger\frac{\mathrm d}{\mathrm dk}\boldsymbol r_\pm=\frac\pi2\oint_{2C}\frac{\mathrm dk}{2\pi i}\frac1k=\pi .
$$

## 波函数归一化系数怎么定

$$
\rho=\eta^{1/2},\qquad \eta=\frac1{\cos\alpha}\begin{pmatrix}1&-i\sin\alpha\\ i\sin\alpha&1\end{pmatrix},\qquad H=s\begin{pmatrix}i\sin\alpha&1\\1&-i\sin\alpha\end{pmatrix}\ \ (\text{non-Hermitian}),
$$

$$
h=\rho H\rho^{-1}=s\cos\alpha\begin{pmatrix}0&1\\1&0\end{pmatrix}\ \ (\text{Hermitian}),
$$

$\rho$ 是非幺正变换；两者能谱完全相同。

## NH 相似变换（相似变换下谱不变）

> **【Theorem 1】**
>
> Under non-Hermitian similarity transformation, the energy levels $E_n(\beta)$ of $H^{\beta_{\rm NH}}$ are all real and same to those of the Hermitian model $E_n(\beta=0)$ of $H^0$, i.e. $E_n(\beta)=E_n(\beta=0)$.

例：$S=\begin{pmatrix}1&0\\0&e^{-\beta}\end{pmatrix}$，

$$
\begin{aligned} (\sigma^a)^{\beta_{\rm NH}}&=S(\beta_{\rm NH})\sigma^aS(\beta_{\rm NH})^{-1}=\cosh(\beta_{\rm NH})\sigma^a+i\sinh(\beta_{\rm NH})\sigma^b,\qquad a=x,y,z,\\ (\sigma^b)^{\beta_{\rm NH}}&=S(\beta_{\rm NH})\sigma^bS(\beta_{\rm NH})^{-1}=\cosh(\beta_{\rm NH})\sigma^b-i\sinh(\beta_{\rm NH})\sigma^a,\\ (\sigma^c)^{\beta_{\rm NH}}&=S(\beta_{\rm NH})\sigma^cS(\beta_{\rm NH})^{-1}=\sigma^c ; \end{aligned}
$$

例如

$$
\begin{gathered} \sigma_x\to(\sigma_x)^\beta=S\sigma_xS^{-1}=\cosh\beta\,\sigma_x+i\sinh\beta\,\sigma_y=\begin{pmatrix}0&e^\beta\\ e^{-\beta}&0\end{pmatrix},\\ \sigma_y\to(\sigma_y)^\beta=\cosh\beta\,\sigma_y-i\sinh\beta\,\sigma_x=\begin{pmatrix}0&-ie^\beta\\ ie^{-\beta}&0\end{pmatrix}. \end{gathered}
$$

一般地 $H^{\beta_{\rm NH}}=S(\beta_{\rm NH})H^0S(\beta_{\rm NH})^{-1}$，$S(\beta)=\begin{pmatrix}1&0\\0&e^{-\beta}\end{pmatrix}$。

## Quasi-Hermitian（谱是实的）

总可以用相似变换变为 Hermitian：

$$
\begin{gathered} \hat H_{\rm NH}=\hat S\hat H_0\hat S^{-1},\qquad \hat H_{\rm NH}^\dagger=\hat S^{-1}\hat H_0\hat S,\\ \hat S=e^{\beta_{\rm NH}\hat H'},\qquad \hat H_0=\hat H_0^\dagger,\ \ \hat H'=\hat H'^\dagger\ \text{（均为 Hermitian）}. \end{gathered}
$$

$\beta_{\rm NH}$ 为实参数，表达系统 NH 程度，构造出一个 $\hat H_{\rm NH}\neq\hat H_{\rm NH}^\dagger$ 的 NH Hamiltonian。

因为 $\hat H_{\rm NH}$ 与 $\hat H_0$ 一个厄米、一个 NH，但是仅差一个**相似变换**，由之前的 Theorem，它们的能谱（实）是一样的！！！

e.g. （之前 toy model 的 Similarity Transformation 解法）

$$
\hat H_{\rm NH}=h_x\sigma_x+ih_z\sigma_z=h_x\begin{pmatrix}&1\\1&\end{pmatrix}+ih_z\begin{pmatrix}1&\\&-1\end{pmatrix}=\begin{pmatrix}i\Gamma&g\\g&-i\Gamma\end{pmatrix}\quad\text{（之前的 toy Model）},
$$

$$
\hat H_0=\sqrt{h_x^2-h_z^2}\,\sigma_x,\qquad \hat S=e^{\beta_{\rm NH}\hat H'},\qquad \beta_{\rm NH}=\frac12\ln\frac{h_x+h_z}{h_x-h_z}.
$$

## Quasi-Hermitian 的基

Review：$\hat H_{\rm NH}$ 在 Quasi-Hermitian 时与 Hermitian Hamiltonian $H_0$ 之间差一个相似变换，而 Similarity Transformation 可由厄米 $\hat H'$ 与实参数 $\beta_{\rm NH}$（用于反映 NH 程度）“生成”：

$$
H_{\rm NH}=SH_0S^{-1},\qquad S=e^{\beta_{\rm NH}H'} .
$$

$$
\hat H_{\rm NH}|\Psi^R\rangle=E|\Psi^R\rangle,\qquad \hat H_{\rm NH}^\dagger|\Psi^L\rangle=E^*|\Psi^L\rangle.
$$

由于能谱相同，有 $\hat H_0|\Psi_0\rangle=E|\Psi_0\rangle$，可由 $|\Psi_0\rangle$ 来构造 $|\Psi^L\rangle$、$|\Psi^R\rangle$：

$$
\langle \Psi^L|=\langle \Psi_0|S^{-1}=\langle \Psi_0|e^{-\beta_{\rm NH}H'},\qquad |\Psi^R\rangle=S|\Psi_0\rangle=e^{\beta_{\rm NH}H'}|\Psi_0\rangle
$$

（这合理吗？）$\Downarrow\quad\langle \Psi_n^L|\Psi_m^R\rangle=\delta_{nm}$，这是正交的。

## 一般非厄米模型的基：双正交基

> **【双正交基】**
> 
> $$\left\{\begin{aligned} |\tilde\Psi_n^R\rangle&=\frac{|\Psi_n^R\rangle}{\sqrt{\langle \Psi_n^L|\Psi_n^R\rangle}}\\ |\tilde\Psi_n^L\rangle&=\frac{|\Psi_n^L\rangle}{\sqrt{\langle \Psi_n^R|\Psi_n^L\rangle}} \end{aligned}\right. \quad\Rightarrow\quad \left\{\begin{aligned} H&=\sum E_n|\tilde\Psi_n^R\rangle\langle \tilde\Psi_n^L|\\ H^\dagger&=\sum E_n^*|\tilde\Psi_n^L\rangle\langle \tilde\Psi_n^R| \end{aligned}\right.$$
> 
> $$\sum_n|\tilde\Psi_n^L\rangle\langle \tilde\Psi_n^R|=1,\qquad \langle \Psi_m^L|\Psi_n^R\rangle=\delta_{nm}.$$
>

## pseudo-Hermitian（PT 自发对称破缺）

> **【Theorem 2.1】**
>
> Let $H$ be a linear operator acting in a Hilbert space $\mathcal{H}$. Suppose that the spectrum of $H$ is discrete, that its eigenvalues have finite algebraic multiplicity, and that (2.7) holds. Then the following conditions are equivalent:
>
> 1.  the eigenvalues of $H$ are either real or come in complex-conjugate pairs and the geometric multiplicity and the Jordan dimension of the complex-conjugate pairs coincide;
>
> 2.  $H$ is pseudo-Hermitian.

> **【Summary】**
>
> 1⃝ 能级虚部（$+ib$ gain；$-ib$ loss）；2⃝ 波函数基的非归一性；3⃝ 波函数的非正交性。

下面来看 Classical/Quantum System 中具体的 NH 体系。

## 2　Classical NH System

Q：如何构建一个“Hamiltonian”s.t. $i\dfrac{\mathrm d}{\mathrm dt}|\psi\rangle=H_{\rm eff}|\psi\rangle$？

e.g. 耦合振；e.g. 阻尼振子：

$$
\ddot x=-Dx+\Gamma\dot x\ \Rightarrow\ \frac{\mathrm d}{\mathrm dt}\begin{pmatrix}x\\\dot x\end{pmatrix}=\begin{pmatrix}0&1\\-D&\Gamma\end{pmatrix}\begin{pmatrix}x\\\dot x\end{pmatrix} \ \overset{u=[\sqrt Dx,\ i\dot x]}{\Longrightarrow}\ i\frac{\mathrm d}{\mathrm dt}u=\begin{pmatrix}0&\sqrt D\\\sqrt D&i\Gamma\end{pmatrix}u ,
$$

已经 NH，但可以让它变得更像 Schrödinger Eqn.，从而让 $H$ 更加 NH：Passive PT Model。

## 阻尼耦合多振子系统（模拟 CMP 晶体）

$$
\ddot{\mathbf x}_k=-D(\mathbf k)\mathbf x_k+\Gamma(\mathbf k)\dot{\mathbf x}_k\ \Longrightarrow\ H(\mathbf k)=\begin{bmatrix}0&Q(\mathbf k)\\Q(\mathbf k)&i\Gamma(\mathbf k)\end{bmatrix},
$$

$$
\begin{aligned} D(\mathbf k)&=\frac{3\kappa}m\Big(1-\frac\eta2\Big)\sigma_0\otimes\sigma_0+\frac\kappa m\sigma^x\otimes[\gamma_3+\gamma_1\cos(\mathbf k\cdot\mathbf a_1)+\gamma_2\cos(\mathbf k\cdot\mathbf a_2)]\\ &\quad+\frac\kappa m\sigma^y\otimes[\gamma_1\sin(\mathbf k\cdot\mathbf a_1)+\gamma_2\sin(\mathbf k\cdot\mathbf a_2)],\\ \Gamma(\mathbf k)&=\Big(i\Omega_0\sigma^y-\frac{b_A+b_B}2\sigma_0-\frac{b_A-b_B}2\sigma^z\Big)\otimes\sigma_0 . \end{aligned}
$$

## Non-Hermiticity：Joule heating

同样的，如何构建一个“Hamiltonian”？

**基尔霍夫定律**（Kirchhoff’s law）：

$$
I_a=\frac{V_a}{Z_a}+\sum_{b\neq a}\frac{V_a-V_b}{Z_{ab}}=\sum_{b=1}^NJ_{ab}V_b ,
$$

$J_{ab}$：电路 Laplacian $\Rightarrow$ “Hamiltonian”。

e.g. 简单并联 RLC 电路，有效 NH Hamiltonian：

![图 6](/posts/non-hermitian-physics-note-1/fig_6.png)

$J=i\omega J_C+J_R+(i\omega)^{-1}J_L$

$$
\begin{aligned} &i\omega\vec I(\omega)=i\omega\overleftrightarrow J\vec V(\omega)\ \xrightarrow{\ \text{特征解 }I=0\ }\ \Big(J_C\frac{\mathrm d^2}{\mathrm dt^2}-J_R\frac{\mathrm d}{\mathrm dt}+J_L\Big)V=0\\ &\xrightarrow{\ \tilde V\equiv\sqrt{J_C}V\ }\ \frac{\mathrm d}{\mathrm dt}\begin{pmatrix}\tilde V\\\dot{\tilde V}\end{pmatrix}=\begin{pmatrix}0&\mathbb 1\\-J_C^{-1/2}J_LJ_C^{-1/2}&J_C^{-1/2}J_RJ_C^{-1/2}\end{pmatrix}\begin{pmatrix}\tilde V\\\dot{\tilde V}\end{pmatrix}\\ &\xrightarrow{\ \psi=(V,\ \sqrt{L/C}\,I)^{\rm T}\ }\ i\partial_t\psi_k=H(k)\psi_k\qquad\text{（Passive PT Model）}. \end{aligned}
$$

Q：PT 对称性破缺的意义？

还有 Optics / Photonics / Hydrodynamics / Biological Physics。

Classical NH System $\Rightarrow$ 可模拟 Quantum System 中复杂的拓扑结构。

## 3　Quantum NH System

$$
\text{受控开放体系}\ \longrightarrow\ \text{约化}\ \longrightarrow\ \text{NH Problem}.
$$

思路：

1.  密度矩阵 Projection & Lindblad master eqn.；

2.  Quantum NH Sys $=$ 特殊受控量子开放系统；

3.  PT 对称 2-level NH Quantum System（an example）。

## Lindblad master Eqn

**Liouville–von Neumann eqn. in interaction picture.**

$$
\frac{\mathrm d}{\mathrm dt}\rho(t)=-i[H(t),\rho(t)]\equiv\mathcal L(t)\rho(t)\qquad\text{（Schr\"odinger Picture）}.
$$

$H(t)=H_0+H_I(t)$，$U_I(t,t_0)=U_0^\dagger(t,t_0)U(t,t_0)$（仅含 $H_I$ 的演化），$i\dfrac{\partial}{\partial t}U_I(t,t_0)=H_I(t)U_I(t,t_0)$；

$$
\rho_I(t)\equiv U_I(t,t_0)\rho(t_0)U_I^\dagger(t,t_0)
$$

设为 Interaction Picture 下的 Density Matrix Operator。对应的 Liouville–von Neumann eqn. in Interaction Picture：

$$
\frac{\mathrm d}{\mathrm dt}\rho_I(t)=-i[H_I(t),\rho_I(t)],\qquad\text{积分形式}\quad \rho_I(t)=\rho_I(t_0)-i\int_{t_0}^t\mathrm ds\,[H_I(s),\rho_I(s)].
$$

**System $\otimes$ Bath.**

$$
H(t)=H_S\otimes I_B+I_S\otimes H_B+\underbrace{\hat H_I(t)}_{\text{Coupling}\Rightarrow\text{interaction}} .
$$

由于 $\langle A_S\rangle=\operatorname{Tr}_S(A_S\rho_S)$，$\rho_S$ 由 Partial Trace of Bath Space 得到，其 Dynamical Equation 类似得到：

$$
\frac{\mathrm d}{\mathrm dt}\rho_S(t)=-i\operatorname{Tr}_B[H(t),\rho(t)].
$$

## Quantum Markov Process（一类简单的过程）

将约化定义为 **Dynamical Map**（一种动力学映射）：

$$
\rho_S(0)\mapsto\rho_S(t)=V(t)\{\rho_S(0)\}\equiv\operatorname{Tr}_B\big\{U(t,0)[\rho_S(0)\otimes\rho_B]U^\dagger(t,0)\big\},
$$

其中

$$
V(t)\{\rho_S\}=\sum_{\alpha,\beta}W_{\alpha\beta}(t)\rho_SW_{\alpha\beta}^\dagger(t),\qquad W_{\alpha\beta}(t)=\sqrt{\lambda_\beta}\langle \varphi_\alpha|U(t,0)|\varphi_\beta\rangle,\qquad \sum_{\alpha\beta}W_{\alpha\beta}^\dagger(t)W_{\alpha\beta}(t)=I_S .
$$

（$\rho_B$ 不带 $t$？$\rho_B$ 不变？）

![图 7](/posts/non-hermitian-physics-note-1/fig_7.png)

**Quantum dynamical semigroups：**$V(t_1)V(t_2)=V(t_1+t_2)$，$t_1,t_2\ge0$。无记忆性 $\to$ Quantum Markov Process。

## Lindblad master eqn. 的物理近似

1⃝ Born；2⃝ RWA；3⃝ Markov（时间维度局域化）。可以不考虑 NH System 过程变化对 $H_{\rm eff}$ 的影响。

- **Born 近似**：即弱耦合近似。在这个近似的条件下，子系统才能具有物理上的独立性和与环境的可分性，成为开放系统。这个近似还保证了子系统的物理变化不会影响环境。类比于费曼图的图像，我们可以只考虑“单圈”修正；

- **旋波假设**：可以等价于粗粒化近似，即将“快速的”和环境有关的交换过程平均化为一个包络的缓慢变化。类比于费曼图的图像，我们只考虑“真空图”修正。因此，有效非厄米项不含时；

- **Markov 近似**：时间维度局域化，“时间”参数化，约化密度矩阵满足半群结构。根据这个近似的条件，我们可以不考虑非厄米子系统过程变化对有效非厄米模型哈密顿量本身的影响。

（环境通过微扰意义的“真空量子涨落”影响开放系统。）

## 刘维超算子的本征值问题

（$\mathcal L$ 的本征值问题也可研究。）

1.  $\mathcal L[\rho_i]=\lambda_i\rho_i$，$\mathrm{Re}(\lambda_i)\le0$ $\Rightarrow$ 耗散系统；

2.  NESS（Non-equilibrium Steady State）：$\mathcal L[\rho_0]=0$，$\lambda_0=0$，不随时间演化。

![图 8](/posts/non-hermitian-physics-note-1/fig_8.png)

$$
\text{Liouvillian gap}\quad g:=-\max_{\lambda_i\neq0}\big(\mathrm{Re}\{\lambda_i\}\big),\qquad \text{relaxation time}\quad \tau=1/g .
$$

**例 1** Dephasing　 $H=0$，$L=\sqrt\gamma\,\sigma^z$（相当于一个测量过程）：

$$
\mathcal L[\rho]=\frac{\mathrm d\rho}{\mathrm dt}=\gamma(\sigma^z\rho\sigma^z-\rho)\ \xrightarrow{\text{eigen-operators}}\ \mathcal L(I_2)=\mathcal L(\sigma^z)=0,\quad \mathcal L(\sigma^x)=-2\gamma\sigma^x,\quad \mathcal L(\sigma^y)=-2\gamma\sigma^y .
$$

四个本征值：2 个 $0$（2 NESS），2 个 $-2\gamma$，对应 Liouvillian gap $=2\gamma$。

**例 2** Spontaneous Emission　 $H=\sigma^z$，$L=\sqrt\gamma\,\sigma^-$，$\sigma^\pm=\dfrac{\sigma^x\pm i\sigma^y}2$（2-level sys，向下跃迁）：

$$
\mathcal L[\rho]=\frac{\mathrm d\rho}{\mathrm dt}=-i[\sigma^z,\rho]+\gamma\Big(\sigma^-\rho\sigma^+-\frac12\{\sigma^+\sigma^-,\rho\}\Big).
$$

eigen operators：

$$
\mathcal L\Big[\begin{pmatrix}0&0\\0&1\end{pmatrix}\Big]=0\ \ (\text{Single NESS}),\qquad \mathcal L\Big[\begin{pmatrix}1&\\&-1\end{pmatrix}\Big]=-\gamma\begin{pmatrix}1&\\&-1\end{pmatrix},\qquad \mathcal L[\sigma^\pm]=\Big[-\frac\gamma2\mp2i\Big]\sigma^\pm ,
$$

Liouvillian gap $=\gamma/2$。

以上对 Liouvillian Equation / Super Operator 的讨论都是对 General Quantum Open System，而非 NH System。 下面讨论 Quantum Open System $\to$ NH System 的过渡。

## 受控量子开系统 $\to$ 非厄米量子系统

![图 9](/posts/non-hermitian-physics-note-1/fig_9.png)

这样通过控制热库，保证开放系统的态的问题的原始性和独立性。在保证粒子数不变化的前提下，后选择的态的权重变化最终被有效地表示为模型的非厄米项。

## Quantum Measurement

**（强）测量投影.**

$$
{}|\psi\rangle=\sum_ic_i|a_i\rangle\ \xrightarrow[\text{我们看成投影操作，坍缩到 }|a_i\rangle\text{ 态}]{\text{测量 }\hat A}\ |a_i\rangle=\frac{\hat P_i|\psi\rangle}{\sqrt{p_i}},\qquad \text{概率}\ p_i=|\langle a_i|\psi\rangle|^2=|c_i|^2 ,
$$

$$
{}|\psi\rangle\ \xrightarrow{\text{先投影}}\ \hat P_i|\psi\rangle\ \xrightarrow{\text{再归一化}}\ \frac{\hat P_i|\psi\rangle}{\sqrt{p_i}} .
$$

本征值为 Degenerate State，测量概率 $p_i=\langle \psi|\hat P_i|\psi\rangle$，看成 $|a_i\rangle=\dfrac{\hat P_i|\psi\rangle}{\sqrt{p_i}}$。 对于混态，测量概率 $p_i=\operatorname{Tr}(\hat P_i\rho)$，

$$
\rho\ \to\ \frac{\hat P_i\rho\hat P_i}{p_i}\qquad\text{（测量后的 density matrix，态的权重被修改）}.
$$

## The positive operator valued measurement

（可以测得非本征值。）

A set of positive operators $\hat E_n$ which sum to the identity: $\sum_n\hat E_n=\hat 1$。 个人认为 $\hat E_n=|a_n\rangle\langle a_n|$ 是强测量过程，此处 $\hat E_n$ 作用后，后态不确定。 The probability of outcome $n$ is $p_n=\langle \psi|\hat E_n|\psi\rangle$, or for a mixed state $p_n=\operatorname{Tr}\{\hat E_n\rho\}$. Unlike a projective measurement, knowing the operators $\hat E_n$ is not sufficient to determine the state of the system after measurement. One must further know a set of operators $\hat A_{nk}$ such that $\hat E_n=\sum_k\hat A_{nk}^\dagger\hat A_{nk}$. After measurement outcome $n$ the state is

$$
\rho\to\rho'=(1/p_n)\sum_k\hat A_{nk}\rho\hat A_{nk}^\dagger .
$$

This measurement will not preserve the purity of states （不保证系统 purity）, in general, unless there is only a single $\hat A_{nk}$ for each $\hat E_n$ (that is, $\hat E_n=\hat A_n^\dagger\hat A_n$), in which case $|\psi'\rangle=\hat A_n|\psi\rangle/\sqrt{p_n}$ （和强测量无区别）.

**例 3** 二能级纯态　 $|\psi\rangle=\alpha|0\rangle+\beta|1\rangle$，$|\alpha|^2+|\beta|^2=1$。选择投影算符：

$$
\begin{aligned} \hat E_0&=\Big(\frac{1+\epsilon}2\Big)|0\rangle\langle 0|+\Big(\frac{1-\epsilon}2\Big)|1\rangle\langle 1|=\hat A_0^2 &&\text{向 }|0\rangle\text{ 态偏移一些},\\ \hat E_1&=\Big(\frac{1-\epsilon}2\Big)|0\rangle\langle 0|+\Big(\frac{1+\epsilon}2\Big)|1\rangle\langle 1|=\hat A_1^2 &&\text{向 }|1\rangle\text{ 态偏移一些},\\ \hat A_0&=\sqrt{\frac{1+\epsilon}2}|0\rangle\langle 0|+\sqrt{\frac{1-\epsilon}2}|1\rangle\langle 1|,\qquad \hat A_1=\sqrt{\frac{1-\epsilon}2}|0\rangle\langle 0|+\sqrt{\frac{1+\epsilon}2}|1\rangle\langle 1| . \end{aligned}
$$

态投影 $|\psi_j\rangle=\hat A_j|\psi\rangle/\sqrt{p_j}$：

$$
\begin{aligned} |\psi_0\rangle&=\frac1{\sqrt{1+\epsilon(|\alpha|^2-|\beta|^2)}}\big(\alpha\sqrt{1+\epsilon}|0\rangle+\beta\sqrt{1-\epsilon}|1\rangle\big)\approx\alpha(1+\epsilon|\beta|^2)|0\rangle+\beta(1-\epsilon|\alpha|^2)|1\rangle,\\ |\psi_1\rangle&=\frac1{\sqrt{1-\epsilon(|\alpha|^2-|\beta|^2)}}\big(\alpha\sqrt{1-\epsilon}|0\rangle+\beta\sqrt{1+\epsilon}|1\rangle\big)\approx\alpha(1-\epsilon|\beta|^2)|0\rangle+\beta(1+\epsilon|\alpha|^2)|1\rangle . \end{aligned}
$$

（弱）测量：对于这种类型的弱测量，测量结果几乎是随机的，但确实包含有关状态的少量信息。通过执行重复的弱测量和检查结果的统计……，状态将倾向于向状态 0 或状态 1 漂移，总概率为 $|\alpha|^2$ 和 $|\beta|^2$。

## 4　从弱测量出发，再推一次 Lindblad master eqn.

## Quantum Trajectory Theory

What about the kind of discrete time evolution we’ve been assuming? Suppose that a system and environment in an initial product state undergo some unitary transformation $\hat U$:

$$
{}|\Psi\rangle=|\psi\rangle\otimes|E\rangle\ \to\ |\Psi'\rangle=\hat U(|\psi\rangle\otimes|E\rangle).
$$

How does the state of the system alone change? We can write any operator on $\mathcal H_S\otimes\mathcal H_E$ as a sum of product operators $\hat U=\sum_j\hat A_j\otimes\hat B_j$.

初始约化密度矩阵（Original reduced density operator）：

$$
\rho_{\rm sys}=\operatorname{Tr}_{\rm env}\{|\Psi\rangle\langle \Psi|\}=\sum_{j,j',k}|\psi_j\rangle\langle \psi_{j'}|\langle e_k|E_j\rangle\langle E_{j'}|e_k\rangle=\sum_{j,j'}|\psi_j\rangle\langle \psi_{j'}|\langle E_{j'}|E_j\rangle,
$$

where the $\{|e_k\rangle\}$ are some complete set of orthonormal basis vectors on the environment Hilbert space $\mathcal H_E$.

The state of the system after the unitary transformation is（幺正演化的约化密度矩阵，transformed reduced density operator）

$$
\begin{aligned} \rho_S'&=\operatorname{Tr}_{\rm env}\{\hat U|\Psi\rangle\langle \Psi|\hat U^\dagger\} =\sum_{j,j'}\operatorname{Tr}_{\rm env}\big\{(\hat A_j|\psi\rangle\langle \psi|\hat A_{j'}^\dagger)\otimes(\hat B_j|E\rangle\langle E|\hat B_{j'}^\dagger)\big\}\\ &=\sum_{j,j'}\hat A_j|\psi\rangle\langle \psi|\hat A_{j'}^\dagger\langle E|\hat B_{j'}^\dagger\hat B_j|E\rangle . \end{aligned}
$$

The self-adjoint matrix $M_{jj'}\equiv\langle E|\hat B_{j'}^\dagger\hat B_j|E\rangle$（这个量不含时：旋波近似）has a set of orthonormal eigenvectors $\vec\mu_k=\{\mu_{kj}\}$ with real eigenvalues $\lambda_k$ such that

$$
\sum_{j'}M_{jj'}\mu_{kj'}=\lambda_k\mu_{kj}\ \Rightarrow\ M_{jj'}=\sum_k\lambda_k\mu_{kj}\mu_{kj'}^* .
$$

We define new operators $\hat O_k\equiv\sqrt{\lambda_k}\sum_j\mu_{kj}\hat A_j$. Time-dependent reduced density operator：

$$
\rho_S'=\operatorname{Tr}_{\rm env}\{\hat U|\Psi\rangle\langle \Psi|\hat U^\dagger\}=\sum_k\hat O_k|\psi\rangle\langle \psi|\hat O_k^\dagger .
$$

**弱耦合假设：Born 近似.** $\hat U=\exp\big\{-i\epsilon\sum_j\hat A_j\otimes\hat B_j\big\}$，

$$
\begin{aligned} \rho_S'&=\operatorname{Tr}_{\rm env}\{\hat U|\Psi\rangle\langle \Psi|\hat U^\dagger\} \approx|\psi\rangle\langle \psi|-i\epsilon\sum_j[\hat A_j,|\psi\rangle\langle \psi|]\langle E|\hat B_j|E\rangle\\ &\quad+\frac{\epsilon^2}2\sum_{jj'}\langle E|\hat B_{j'}\hat B_j|E\rangle\times\big(2\hat A_j|\psi\rangle\langle \psi|\hat A_{j'}-\hat A_{j'}\hat A_j|\psi\rangle\langle \psi|-|\psi\rangle\langle \psi|\hat A_{j'}\hat A_j\big), \end{aligned}
$$

其中（弱耦合假设：Born 近似）$\sum_j\hat A_j\langle E|\hat B_j|E\rangle=0$。令 $\hat L_k=\sqrt{\dfrac{\epsilon^2\lambda_k}{\delta t}}\sum_j\mu_{kj}\hat A_j$，

**时间半群假设：Markov 近似.**

$$
\frac{\rho'-\rho}{\delta t}=\sum_k\Big[\hat L_k\rho\hat L_k^\dagger-(1/2)\hat L_k^\dagger\hat L_k\rho-(1/2)\rho\hat L_k^\dagger\hat L_k\Big]
$$

$\Downarrow$

> **【Lindblad 主方程】**
> 
> $$\frac{\mathrm d\rho}{\mathrm dt}=-\frac i\hbar[\hat H_S,\rho]+\sum_k\Big[\hat L_k\rho\hat L_k^\dagger-(1/2)\hat L_k^\dagger\hat L_k\rho-(1/2)\rho\hat L_k^\dagger\hat L_k\Big].$$
>

## 有效 NH Hamiltonian 的导出

quantum master equation（Von Neuman equation $+$ coupling to the environment）：

$$
\begin{aligned} \dot\rho&=-\frac i\hbar[H,\rho]-\frac12\gamma\sum_i\big(L_i^\dagger L_i\rho+\rho L_i^\dagger L_i-2L_i\rho L_i^\dagger\big)\\ &=\underbrace{-i(H_{\rm eff}\rho-\rho H_{\rm eff}^\dagger)}_{\text{NH term}}+\underbrace{\gamma\sum_iL_i\rho L_i^\dagger}_{\text{Jump term}} . \end{aligned}
$$

Jump term 导致退相干，需要被投影掉（具体如言，去掉 Jump term 的方法）：

- 通过测量环境量子态发现跃迁，将所有跃迁的态排除在原体系外；

- 不同态被排除方式由 $L_i$ 算子决定；

- $L_i$ 的差异决定了不同的非厄米模型。

Effective non-Hermitian (NH) Hamiltonian $H_{\rm eff}=H-\frac i2\gamma\sum_iL_i^\dagger L_i$；Eigenvalue of $H_{\rm eff}$：complex，$\mathrm{Re}\,E\to$ Effective energy，$\mathrm{Im}\,E\to$ Decay rate of each eigenstate。

示意图：

![图 10](/posts/non-hermitian-physics-note-1/fig_10.png)

环境影响对 Quantum States 修正带来波函数模的变化 & 退相干。将退相干影响投影之后，不同态模变化的不同有效投影效应，由非厄米项描述：模变化 $\to$ 相对权重变化 $\to$ 用 NH Hamiltonian 表示。

## 进一步讨论：Coupling between Bath & System 十分特殊

$|\Psi\rangle=|\psi\rangle_S\otimes|0\rangle_E$。

- e.g. Dephasing：$H=0$，$L=\sqrt\gamma\,\sigma^z$，$\mathcal L[\rho]=\dfrac{\mathrm d\rho}{\mathrm dt}=\gamma(\sigma^z\rho\sigma^z-\rho)$。 不存在非厄米项 $-\frac i2\gamma\sum_iL_i^\dagger L_i$（此时它正比于单位矩阵）：此非厄米效应不由 NH Model 描述。

- e.g. Spontaneous emission：$H=\sigma^z$，$L=\sqrt\gamma\,\sigma^-$（从一个 $|e\rangle$ 跑到 $|g\rangle$）， $\mathcal L[\rho]=-i[\sigma^z,\rho]+\gamma\big(\sigma^-\rho\sigma^+-\frac12\{\sigma^+\sigma^-,\rho\}\big)$：有对应非厄米项。

只有特定 Coupling，才能写成 $H_{\rm eff}=H-\frac i2\gamma\sum_iL_i^\dagger L_i$，从而用非厄米等效 Hamiltonian 描述非厄米……

## 还有其他描述 NH Model 的方法

**1⃝（Ueda Review 4.1）（Feshbach Projection）.** 对一个大系统，有 $H|\Psi\rangle=E|\Psi\rangle$，投影到子空间：

$$
\begin{gathered} H_{\rm eff}(E)P|\Psi\rangle=EP|\Psi\rangle,\\ H_{\rm eff}(E)=\underbrace{H_{PP}}_{\text{子空间有效模型}}+H_{PQ}\frac1{E-\underbrace{H_{QQ}}_{\text{剩余空间有效模型}}}\underbrace{H_{QP}}_{\text{子空间与剩余空间作用}}\equiv H_{PP}+\Delta(E)-\frac i2\Gamma(E), \end{gathered}
$$

$H_{QQ}=\sum_\alpha\int\mathrm d\lambda\,\lambda\,|\phi_{\lambda\alpha}\rangle_Q{}_Q\langle \phi_{\lambda\alpha}|$。其中

$$
\Delta(E)=\mathcal P\int\mathrm d\lambda\,\frac{A^\dagger(\lambda)A(\lambda)}{E-\lambda},\qquad \Gamma(E)=2\pi A^\dagger(E)A(E),\qquad [A(\lambda)]_{\alpha i}={}_Q\langle \phi_{\lambda\alpha}|H_{QP}|\phi_i\rangle_P ,
$$

剩余空间对子空间微扰的一阶修正。

**2⃝ 一阶 Monte Carlo wavefunction method.**

## 多体平衡态中准粒子的有限寿命 $\leftrightarrow$ 非厄米

它们之间的关系是？能级虚部 $\leftrightarrow$ 能级展宽（没有 NH？）。Green Function $\to$ 平均输入耗散，有真的 NH。

PRL 124 96401 (2020)：Hubbard Model 只取一个 $k$ 为子系统，用主方程研究和 GF 问题（相互作用 $U$ 弱，两者等价；$U$ 强 $\to$ Mott phase）。 此时问题：Strong Correlation $\to$ non-Markov，之前的 Lindblad master eqn. 推导 breakdown。

## Summary of Quantum Open System & NH System

![图 11](/posts/non-hermitian-physics-note-1/fig_11.png)

**两类不同的 NH 现象.**

![图 12](/posts/non-hermitian-physics-note-1/fig_12.png)

Q：NH Hamiltonian 只能描述单粒子态吗？

## 多体系统的 non-Hermitian System

粒子数控制，不致近到 2nd Quantization 层面的其他态。

## Summary：Subsystem to be a non-Hermitian System

子系统成为非厄米系统的条件：

- 子系统可分性（子系统和环境不纠缠，或形成直积态）；

- 信息投影：不关心环境的微观信息；

- 子系统独立性（子系统可以独立定义，构成研究对象，可以进行独立测量）；

- 系统可控性（弱测量进行选择保持子系统归于初态）；

- 特殊的子系统与热库耦合形式。

环境的外在控制：弱测量 $+$ 态选择（（后）选择）$\to$ 保持从系统（有效的）归于初态。

> **【非厄米模型】**
>
> 开系统 $+$ 可控性 $+$ 特殊的子系统与热库耦合形式 $=$ 非厄米模型。

## 非厄米模型的物理实现

**1⃝ 超导传输电路.** 在具有可调谐拉比驱动、耗散和失谐的三能级超导传输电路上进行后选择，以便在其异常点附近对单个耗散量子位进行量子态层析成像： Sub-manifold evolution given by non-Hermitian Hamiltonian:

$$
H_{\rm eff}=J(|f\rangle\langle e|+|e\rangle\langle f|)-i(\gamma_e/2)|e\rangle\langle e| ;
$$

$$
\text{Master equation:}\quad \dot\rho=-i[H_c,\rho]+L\rho L^\dagger-\frac12\{L^\dagger L,\rho\},\qquad H_c=J(|e\rangle\langle f|+|f\rangle\langle e|),\qquad L=\sqrt\gamma|g\rangle\langle e| .
$$

$$
H_{\rm eff}=\begin{pmatrix}-i\gamma/2&J\\J&0\end{pmatrix}=\underbrace{\begin{pmatrix}-i\gamma/4&J\\J&i\gamma/4\end{pmatrix}}_{\text{PT symmetric}}\underbrace{-\,i\frac\gamma4\mathbb 1}_{\text{Overall Loss}} ,
$$

EP occurs at $J=\gamma/4$：Passive PT Model。真实而不难实现的物理现象。

**2⃝ 离子阱.**（激发态存在衰变）

$$
H_{\rm eff}=\frac\Omega2\sigma_x-i\gamma|1\rangle\langle 1|=\underbrace{H_{PT}}_{\text{PT Symmetric}}\underbrace{-\,i\frac\gamma2\mathbb 1}_{\text{Overall Loss}},
$$

也发生 PT Broken，出现 EP。

**3⃝ 冷原子；4⃝ 金刚石 NV 色心的自旋**；etc.

总之，NH System 有其物理实现……

## 5　非厄米前沿的其他问题

对于非厄米物理系统，人们会有各种问题？如：

- 多体玻色/费米系统在考虑非厄米情况时如何描述？是否存在新的物理性质？非厄米相互作用是否带来新的物理效应？对称性自发破缺和长程序的概念是否需要修改？

- 非厄米拓扑超导是否不同于厄米情况？Majorana 费米子的性质是否会有所变化？

- 拓扑序在考虑非厄米扰动时是否依旧稳定？拓扑场论是否存在非厄米的不平庸扩张（像非幺正共性场一样）？是否存在新的非厄米张量范畴？

- 如何描述一个非厄米多体系统的输运问题？非厄米拓扑绝缘体的量子输运有什么不同于厄米的结果？霍尔电导是否还是量子化的？

- ……

## Non-Hermiticity 之于 Condensed Matter Physics

![图 13](/posts/non-hermitian-physics-note-1/fig_13.png)

## Non-hermitian 物理模型分类

1.  通过对厄米模型进行相似变换下得到的非厄米模型（准厄米问题）；

2.  加入 Gain 和 Loss 的 PT 对称的非厄米模型（赝厄米问题）；

3.  加入单体/多体 Loss 的真实的非厄米模型（耗散问题）；

4.  其它通过物理参数进行复数化得到的非厄米模型（非厄米相互作用问题），e.g. 相互作用复数化。

<strong>非厄米问题中与传统厄米问题很不同之处：</strong>1⃝ 非微扰；2⃝ 态与能谱的非对应性；3⃝ 反常物理现象。

**经典非厄米 Model：**

1.  Interacting Hatano–Nelson Model；

2.  Bose–Hubbard Model with loss；

3.  Fermi–Hubbard Model with loss；

4.  Non-Hermitian Ising Model；

5.  Non-Hermitian topological SC；

6.  Non-Hermitian topological order；

7.  Non-Hermitian TI transport。

**例 1** Interacting Hatano–Nelson Model　

1.  模型的提出：倾斜磁通 $\Leftrightarrow$ NH Bose–Hubbard（1996）；

2.  去掉 $U$ 相互作用项，asymmetric hopping：NHSE（OBC 时的非厄米趋肤效应），非拓扑结构；外场下 1D Hatano–Nelson 的波包演化；

3.  冷原子系统中 Hatano–Nelson 模型的实现；

4.  GS of Interacting Hatano–Nelson Model & Mott Insulator 电离问题，PRB 58 16051：严格求解。

Interacting Hatano–Nelson Model 有阻挫度性质：出现实空间 Fermi Surface（PRB 102 081115(R)）。

PRL 123 170401 (2019) 注意：不去掉投影项，仍有 NHSE；正负虚部能相互抵消，仍体现 NH 的性质。

**例 2** Fermi–Hubbard Model with Loss　 BCS Hamiltonian $+$ Complex-valued interaction：

$$
H_{\rm eff}=\sum_{k\sigma}\epsilon_kc_{k\sigma}^\dagger c_{k\sigma}-U\sum_ic_{i\uparrow}^\dagger c_{i\downarrow}^\dagger c_{i\downarrow}c_{i\uparrow}.
$$

物理实际：2-body loss of Cooper pair，2 个 Fermion 有概率复合成新粒子，从而有 loss：

$$
U=U_1+i\gamma/2,\qquad L_i=c_{i\downarrow}c_{i\uparrow}\quad\text{（同时湮灭 2 个 Fermion）}.
$$

Ueda PRL 123 123601：

$$
\begin{gathered} \text{Partition function}\quad Z=\sum_ne^{-\beta E_n}=\sum_n{}_L\langle E_n|e^{-\beta H_{\rm eff}}|E_n\rangle_R ,\\ {}_L\langle E_n|E_m\rangle_R=\delta_{nm}\ \ \text{(normalization)},\qquad \sum_n|E_n\rangle_R{}_L\langle E_n|=1\ \ \text{(completeness)}, \end{gathered}
$$

（存在疑问；用双正交基。） Path-integral and Hubbard–Stratonovich transformation：

$$
S_{\rm eff}(\bar\Delta,\Delta)=-\sum_{\omega_n,\mathbf k}\log(\omega_n^2+\epsilon_{\mathbf k}^2+\bar\Delta\Delta)+\frac{\beta N}U\bar\Delta\Delta .
$$

Saddle point condition $\partial S_{\rm eff}/\partial\bar\Delta=\partial S_{\rm eff}/\partial\Delta=0$：

> **【NH gap equation】**
> 
> $$\frac NU=\sum_{\mathbf k}\frac1{2\sqrt{\epsilon_{\mathbf k}^2+\bar\Delta\Delta}}\tanh\frac{\beta\sqrt{\epsilon_{\mathbf k}^2+\bar\Delta\Delta}}2 ,$$
>
> $U$ 与 $\bar\Delta\Delta$ 都是 Complex：Different from the Hermitian case。
>

Breakdown & Restoration：Exotic Phase Transition，Exceptional Point。

## 6　Non-Hermitian System 中尚未解决的问题

- 凝聚态物理中有效非厄米问题？

- 非厄米多体模型的物理实现和调控？

- 非厄米系统的纠缠问题和量子相变？

- 非厄米拓扑绝缘体正确的输运问题？

- 非厄米具有长程纠缠的拓扑序中点拓扑是否新的意义？

- 开放系统非马尔科夫过程的强关联系统？

- 非平衡态的非厄米问题：是否新的物理结果？（之前都在考虑基态。）

- ……

Hermitian System 中基础概念需要 Check。

**例 1** Kitaev Model with Loss　 PRL 126 077201，量子自旋液体。

- Anomalous non-Abelian statistics for non-Hermitian Majorana zero modes（$\checkmark$）；

- Integrable Systems and non-Hermitian Yang–Baxter equation（?）；

- Non-Hermitian Moore–Read state in FQHE（?）；

- Non-Hermitian topological superconductors（$\checkmark$）；

- Non-Abelian anyons in non-Hermitian Kitaev model（?）；

- SU(2) level-2 non-Hermitian topological field theories（?）；

- Non-unitary modular tensor category（?）；

- Topological quantum computations with Pi/8 gate（$\checkmark$）；

- SU(2) non-unitary knot theories and non-unitary braiding group（?）；

- Non unitary conformal field theory（?）。

## 参考文献

1. Y. Ashida, Z. Gong, M. Ueda. Non-Hermitian physics. *Adv. Phys.* **69**, 249 (2020).
2. 寇谡鹏. 非厄米物理学简介（报告录像）. bilibili BV1tv411n7tM.
3. Y. Ashida, M. Ueda. Full-counting many-particle dynamics: nonlocal and chiral propagation of correlations. *Phys. Rev. Lett.* **120**, 185301 (2018).
