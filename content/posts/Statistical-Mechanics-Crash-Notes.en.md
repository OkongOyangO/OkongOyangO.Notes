---
title: "😴Statistical Mechanics Notes | Final-Exam Crash Edition"
date: 2022-01-08T00:09:48+08:00
draft: false
math: true
tags: ["Statistical Mechanics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

This morning I'm off to take Prof. Jun Ni's statistical mechanics final. Time was short: in the mere two days I had, I only managed to derive my way through the lecture slides once, while slacking off like crazy along the way. I'm uploading the notes here, partly to record the cramming of my junior-year fall final, and partly to offer some ideas to readers who need to crash-learn statistical mechanics in two days (?)

<!--more-->

These notes mainly cover:

+ Non-equilibrium part (yes, it comes first): the Boltzmann equation and the H-theorem

+ Equilibrium part: the three ensembles, nearly independent subsystems, the three distributions, various models, fluctuations of thermodynamic quantities

+ Phase transitions: the thermodynamic part, the Landau model of phase transitions (mean-field models of first & second order), the Ising model

Hope I pass stat mech today ,,Ծ^Ծ,,

**Handwritten original (PDF):** [statmech_crash_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/statmech_crash/statmech_crash_handwritten.pdf)

**LaTeX typeset version (PDF):** [statmech_crash_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/statmech_crash/statmech_crash_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/454632478>

---

## 1　Non-Equilibrium Part

## 1.1　Boltzmann $H$-Theorem

We discuss the properties of the distribution function as the system approaches equilibrium.

$$
H(t)\equiv\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\ f(\vec{r},\vec{v},t)\ln f(\vec{r},\vec{v},t)
$$

The $H$ function is a functional of the distribution function $f$; the integrand is analogous to $\hat\rho\ln\hat\rho$.

> **[Boltzmann $H$-theorem]**
>
> If $f(\vec{r},\vec{v},t)$ satisfies the Boltzmann transport equation, then
> 
> $$\frac{\mathrm{d}H(t)}{\mathrm{d}t}\le 0,$$
>
> with equality if and only if the **detailed balance** condition $f'f_1'=ff_1$ is reached.
>

## 1.2　Boltzmann Transport Equation (Evolution of the Distribution Function)

$$
f(\vec{r},\vec{v},t)\,\mathrm{d}^3r\,\mathrm{d}^3v=t\ \text{(time) number of molecules in the}\ (\vec{r},\vec{v})\ \text{phase-space cell}.
$$

($\mu$ space: the space spanned by the particles' generalized coordinates $q_i$ and generalized momenta $p_i$.) When $\lambda_T\ll\delta r$ (mean intermolecular spacing), a classical phase-point description is possible.

**Dilute-gas approximation**: molecules move freely except during the short time of a collision.  
**Molecular chaos hypothesis**: $F=ff_1$.

$$
\frac{\partial f}{\partial t}=\underbrace{\Big(\frac{\partial f}{\partial t}\Big)_d}_{\text{drift}}+\underbrace{\Big(\frac{\partial f}{\partial t}\Big)_c}_{\text{collision}}
$$

drift: the part of the evolution due to free motion; collision: the collision part.

**①**

$$
\Big(\frac{\partial f}{\partial t}\Big)_d=-\vec{v}\cdot\nabla_r f-\vec{a}\cdot\nabla_v f
$$

First term: molecules escape from $\mathrm{d}\vec{r}$ due to their motion; second term: acceleration by the external field makes them escape from $\mathrm{d}\vec{v}$.

**②** (Elastic hard-sphere collisions, molecular chaos hypothesis.)

- **Direct collision**: a molecule leaves the phase-space cell after colliding with another molecule;

- **Inverse collision**: a molecule enters the phase-space cell after colliding with another molecule.

**Direct collision**: within time $\mathrm{d}t$, molecules in $\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}$ collide with molecules in $\mathrm{d}\vec{r}_1\,\mathrm{d}\vec{v}_1$. The number of molecules in the phase-space cell decreases by

$$
\underbrace{f(\vec{r},\vec{v},t)\,\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}}_{\text{number of molecules}}\cdot f(\vec{r},\vec{v}_1,t)\,\mathrm{d}\vec{v}_1\,\underbrace{\sigma^2\mathrm{d}\Omega}_{\text{cylinder base area}}\ \underbrace{g\,\mathrm{d}t\cos\theta}_{\text{cylinder height}} =ff_1\Lambda\,\mathrm{d}t\,\mathrm{d}\Omega\,\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,\mathrm{d}\vec{v}_1,
$$

$$
\Lambda=|\vec{v}-\vec{v}_1|\,\sigma^2\cos\theta .
$$

In $f_1$ we also substitute $\vec{r}$: all collisions are with nearby molecules. $\sigma^2\mathrm{d}\Omega\,g\,\mathrm{d}t\cos\theta$ is exactly the $\mathrm{d}\vec{r}_1$ in which a collision will occur.

![Figure 1](/posts/statistical-mechanics-crash-notes/fig_1.png)

Within time $\mathrm{d}t$, the number of molecules lost from $\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}$:

$$
\mathrm{d}t\,\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\int\mathrm{d}\Omega\int\mathrm{d}\vec{v}_1\,ff_1\Lambda .
$$

**Inverse collision**: $\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}'$ collides with $\mathrm{d}\vec{v}_1'$ and then enters $\mathrm{d}\vec{v}$:

$$
f(\vec{r},\vec{v}',t)\,\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}'\cdot f(\vec{r},\vec{v}_1',t)\,\mathrm{d}\vec{v}_1'\ \sigma^2\mathrm{d}\Omega\cdot g'\,\mathrm{d}t\cos\theta .
$$

Since for direct and inverse collisions $\mathrm{d}\vec{v}\,\mathrm{d}\vec{v}_1=\mathrm{d}\vec{v}'\mathrm{d}\vec{v}_1'$ etc., the number of molecules gained is

$$
\mathrm{d}t\,\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\int\mathrm{d}\Omega\int\mathrm{d}\vec{v}_1\,f'f_1'\Lambda,
$$

$$
f'\equiv f(\vec{r},\vec{v}',t)=f\big(\vec{r},\vec{v}'(\vec{v},\vec{v}_1,\vec{n}),t\big),\qquad f_1'\equiv f\big(\vec{r},\vec{v}_1'(\vec{v},\vec{v}_1,\vec{n}),t\big).
$$

Combining direct and inverse collisions:

$$
\Big(\frac{\partial f}{\partial t}\Big)_c\mathrm{d}t\,\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}=\mathrm{d}t\,\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\iint\mathrm{d}\Omega\,\mathrm{d}\vec{v}_1\,(f'f_1'-ff_1)\Lambda .
$$

In $f'f_1'$ substitute $\vec{v}',\vec{v}_1'$, in $ff_1$ substitute $\vec{v},\vec{v}_1$; $\mathrm{d}\Omega$ corresponds to $\vec{n}$, and $\mathrm{d}\vec{v}_1$ to $\vec{v}_1$.

> **[Boltzmann transport equation]**
>
> A nonlinear integro-differential equation.
> 
> $$\frac{\partial f}{\partial t}=\Big(\frac{\partial f}{\partial t}\Big)_{\text{drift}}+\Big(\frac{\partial f}{\partial t}\Big)_{\text{collision}} =-(\vec{v}\cdot\nabla_r f+\vec{a}\cdot\nabla_v f)+\iint\mathrm{d}\Omega\,\mathrm{d}\vec{v}_1\,(f'f_1'-ff_1)\Lambda,\qquad \theta\in[0,\tfrac\pi2],$$
> 
> $$\frac{\partial f}{\partial t}+(\vec{v}\cdot\nabla_r+\vec{a}\cdot\nabla_v)f\equiv\frac{\mathrm{d}f}{\mathrm{d}t}=\iint\mathrm{d}\Omega\,\mathrm{d}\vec{v}_1\,(f'f_1'-ff_1)\Lambda .$$
>

**Multi-component systems.**

$$
\frac{\mathrm{d}f^{(i)}}{\mathrm{d}t}=\sum_j\iint\mathrm{d}\Omega\,\mathrm{d}\vec{v}_1\,\big(f^{(i)\prime}f_1^{(j)\prime}-f^{(i)}f_1^{(j)}\big)\Lambda_{ij},\qquad \frac{\mathrm{d}f^{(i)}}{\mathrm{d}t}=\frac{\partial f^{(i)}}{\partial t}+\big(\vec{v}^{(i)}\cdot\nabla_{r^{(i)}}f^{(i)}+\vec{a}^{(i)}\cdot\nabla_{v^{(i)}}f^{(i)}\big),
$$

$$
\Lambda_{ij}=\sigma_{ij}^2\,|\vec{v}-\vec{v}_1|\cos\theta,\qquad \sigma_{ij}=\tfrac12(\sigma_i+\sigma_j)\quad\text{(sum of the molecular radii)}.
$$

**Generalizing the hard-sphere model to general collisions.**

$$
\Lambda=|\vec{v}-\vec{v}_1|\,\frac{\mathrm{d}\Sigma}{\mathrm{d}\Omega}\qquad\text{({differential cross section})}.
$$

**Molecular chaos hypothesis: the velocities of the 2 particles are independently distributed, with no correlation.** If there are correlations:

$$
\frac{\mathrm{d}f}{\mathrm{d}t}=\iint\mathrm{d}\Omega\,\mathrm{d}\vec{v}_1\,\big[F(\vec{r},\vec{v}',\vec{v}_1',t)-F(\vec{r},\vec{v},\vec{v}_1,t)\big]\,|\vec{v}-\vec{v}_1|\,\frac{\mathrm{d}\Sigma}{\mathrm{d}\Omega},
$$

$F$ is the 2-particle correlation function. Then obtaining the $(N-1)$-particle correlation function requires the $N$-particle correlation function: the **BBGKY hierarchy**.

### Proof of the $H$-Theorem

$$
H(t)\equiv\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,f\ln f,
$$

$$
\begin{aligned} \frac{\mathrm{d}H(t)}{\mathrm{d}t}&=\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,(1+\ln f)\frac{\partial f}{\partial t} =\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,(1+\ln f)\Big[\Big(\frac{\partial f}{\partial t}\Big)_d+\Big(\frac{\partial f}{\partial t}\Big)_c\Big]. \end{aligned}
$$

The drift term contributes 0:

$$
\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,(1+\ln f)\big[-\vec{v}\cdot\nabla_r f-\vec{a}\cdot\nabla_v f\big].
$$

$$
\begin{aligned} \text{first term}&=-\int\mathrm{d}\vec{v}\,\vec{v}\cdot\int\mathrm{d}\vec{r}\,\nabla_r(f\ln f) =-\int\mathrm{d}\vec{v}\int\mathrm{d}\vec{r}\,\nabla_r\cdot(\vec{v} f\ln f)\qquad\Big(\int\mathrm{d}^3r\,\nabla\cdot\vec{R}=\oint\vec{R}\cdot\mathrm{d}\vec{S}\Big)\\ &=-\int\mathrm{d}\vec{v}\,\vec{v}\cdot\underbrace{\oint\mathrm{d}\vec{S}\,f\ln f}_{\text{boundary}}=0 . \end{aligned}
$$

If $\vec{a}$ is independent of $\vec{v}$, i.e. the acceleration field does not depend on $\vec{v}$, then similarly

$$
\text{second term}=-\int\mathrm{d}\vec{r}\int\mathrm{d}\vec{v}\,\nabla_v\cdot(\vec{a} f\ln f)=-\int\mathrm{d}\vec{r}\,\vec{a}\cdot\underbrace{\oint\mathrm{d}\vec{S}_v\,f\ln f}_{v\ \text{boundary}}=0 .
$$

Only the collision contribution remains:

$$
\begin{aligned} &\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,(1+\ln f)\Big(\frac{\partial f}{\partial t}\Big)_c =\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\int\mathrm{d}\Omega\,\mathrm{d}\vec{v}_1\,(1+\ln f)(f'f_1'-ff_1)\Lambda\\ \overset{\vec{v}\leftrightarrow\vec{v}_1}{=\!=}\ &\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}_1\int\mathrm{d}\Omega\,\mathrm{d}\vec{v}\,(1+\ln f_1)(f'f_1'-ff_1)\Lambda =\frac12\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\int\mathrm{d}\Omega\,\mathrm{d}\vec{v}_1\,(2+\ln ff_1)(f'f_1'-ff_1)\Lambda . \end{aligned}
$$

Using the symmetry between direct and inverse collisions:

$$
\begin{aligned} &=\frac12\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}'\mathrm{d}\vec{v}_1'\,\mathrm{d}\Omega\,\big[2+\ln f'f_1'\big](ff_1-f'f_1')\Lambda' &&(\Lambda'=\Lambda)\\ &=\frac12\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,\mathrm{d}\vec{v}_1\,\mathrm{d}\Omega\,(2+\ln f'f_1')(ff_1-f'f_1')\Lambda &&(\mathrm{d}\vec{v}'\mathrm{d}\vec{v}_1'=\mathrm{d}\vec{v}\,\mathrm{d}\vec{v}_1). \end{aligned}
$$

Hence (averaging the two expressions)

$$
\begin{aligned} \frac{\mathrm{d}H}{\mathrm{d}t}&=\frac14\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,\mathrm{d}\vec{v}_1\,\mathrm{d}\Omega\,(\ln ff_1-\ln f'f_1')(f'f_1'-ff_1)\Lambda\\ &=\frac14\int\mathrm{d}\vec{r}\,\mathrm{d}\vec{v}\,\mathrm{d}\vec{v}_1\,\mathrm{d}\Omega\,ff_1\Big(1-\frac{f'f_1'}{ff_1}\Big)\ln\frac{f'f_1'}{ff_1}\,|\vec{v}-\vec{v}_1|\frac{\mathrm{d}\Sigma}{\mathrm{d}\Omega}. \end{aligned}
$$

$(1-x)\ln x\le0$, vanishing only when $x=1$. Hence

$$
\frac{\mathrm{d}H}{\mathrm{d}t}\le0 .
$$

1.  Collisions change $f$, which makes $H$ decrease; equilibrium is reached when $H$ is minimal.

2.  Definition of entropy: $S=-k_BH+\text{Const}$. $H$-theorem $\cong$ principle of entropy increase.

    1.  $H$ can be defined for any state, but $S$ is only defined for equilibrium states. The Boltzmann relation can be used to generalize the definition of $S$.

    2.  Principle of entropy increase $\to$ any isolated system; $H$-theorem $\to$ systems obeying the Boltzmann transport equation, **which requires the molecular chaos hypothesis $F_2=ff_1$ to hold**.

    3.  The $H$-theorem gives the rate at which the system approaches equilibrium, whereas the principle of entropy increase cannot.

3.  **Statistical character** of the $H$-theorem: $H$ itself is the average of $\ln f(\vec{r},\vec{v},t)$ over the distribution $f(\vec{r},\vec{v},t)$ (**$\ln f$ has a statistical nature**), i.e. a "double average".

    The time evolution of $H$ is also statistical rather than mechanical in nature, and it is discontinuous: it can change abruptly due to collisions.

4.  **Microscopic reversibility vs. macroscopic irreversibility.** The $H$-theorem is statistical: on average, a decrease of $H$ is the most probable; $H(t)$ can also increase due to collisions, but with very small probability. That is, **macroscopic irreversibility is statistical**.

5.  **The recurrence problem of microscopic motion.** **Poincaré theorem** (Poincaré recurrence theorem): a system with finite energy confined to a finite region will, after a sufficiently long time, return to a state arbitrarily close to its initial state; this is called the Poincaré cycle.

    Boltzmann argued that the Poincaré period is extremely long, so the system cannot return to its initial state within any observation time.

## 1.3　Detailed Balance and the Equilibrium Distribution

**Detailed balance** $f'f_1'=ff_1$. Then

$$
\frac{\partial f}{\partial t}=0\ \underset{H\text{-theorem}}{\Longrightarrow}\ \Big(\frac{\partial f}{\partial t}\Big)_c=0\ \underset{\text{Boltzmann equation}}{\Longrightarrow}\ \Big(\frac{\partial f}{\partial t}\Big)_d=0 .
$$

The premise is the molecular chaos hypothesis.

### Deriving the Equilibrium Distribution from Detailed Balance

Detailed balance:

$$
\underbrace{\ln f+\ln f_1=\ln f'+\ln f_1'}_{\text{the same function evaluated at the 4 velocities before and after the collision}},
$$

so $\ln f$ is a collisional invariant:

$$
\ln f=\vec{c}\cdot\vec{p}+c_4E+c_5 \ \Rightarrow\ f=n\Big(\frac{m}{2\pi kT}\Big)^{3/2}\exp\Big(-\frac{m}{2kT}(\vec{v}-\vec{v}_0)^2\Big).
$$

Imposing the constraint $-\big(\frac{\partial f}{\partial t}\big)_d=\vec{v}\cdot\nabla_rf+\vec{a}\cdot\nabla_vf=0$:

$$
\Rightarrow\ \vec{v}\cdot\frac{\nabla_rf}{f}+\vec{a}\cdot\frac{\nabla_vf}{f}=0 \ \Rightarrow\ \vec{v}\cdot\nabla_r\Big(\ln n+\frac32\ln\frac{m}{2\pi kT}-\frac{m}{2kT}(\vec{v}-\vec{v}_0)^2\Big)-\frac{m}{kT}\vec{a}\cdot(\vec{v}-\vec{v}_0)=0 .
$$

**① $\vec{v}_0=0$.**

$$
\vec{v}\cdot\nabla_r\Big(\ln n+\frac32\ln\frac{m}{2\pi kT}-\frac{m}{2kT}v^2\Big)-\frac{m}{kT}\vec{a}\cdot\vec{v}=0 .
$$

$\vec{a}$ does not contain $\vec{v}$ $\Rightarrow$ the coefficient of every power of $v$ vanishes:

- $v^3$: $\nabla_rT=0$, the temperature is the same everywhere;

- $v^1$: $\nabla_r(\ln n)-\dfrac{m}{kT}\vec{a}=0$.

If $\vec{F}=m\vec{a}=-\nabla_ru(\vec{r})$, then $\nabla_r\Big(\ln n+\dfrac{u(\vec{r})}{k_BT}\Big)=0$, hence $n=n_0e^{-u(\vec{r})/kT}$. Finally, substituting into $f=n\big(\frac{m}{2\pi kT}\big)^{3/2}e^{-m(\vec{v}-\vec{v}_0)^2/2kT}$:

> **[Maxwell distribution]**
> 
> $$f=n_0\Big(\frac{m}{2\pi kT}\Big)^{3/2}e^{-\varepsilon/kT},\qquad \varepsilon=\frac12mv^2+u(\vec{r}).$$
>

**② $\vec{v}_0\neq0$.**

- $v^2$: $\vec{v}\cdot\nabla_r(\vec{v}\cdot\vec{v}_0)=0$, which requires the whole to move as a rigid body (translation or rotation);

- $v^1$: $\nabla_r\Big(\ln n-\dfrac{mv_0^2}{2kT}\Big)-\dfrac{m\vec{a}}{kT}=0$, $m\vec{a}=-\nabla_ru(\vec{r})$ $\Rightarrow\nabla_r\Big(\ln n-\dfrac{mv_0^2}{2kT}+\dfrac{u(\vec{r})}{kT}\Big)=0$, hence

$$
n=n_0\exp\Big(\frac{mv_0^2}{2kT}-\frac{u(\vec{r})}{kT}\Big)\quad\text{(equivalent to introducing an effective potential energy }-\tfrac12mv_0^2(\vec{r})\text{)};
$$

- $v^0$: $\vec{a}\cdot\vec{v}_0=0$, the external force is $\perp\vec{v}_0$ everywhere.

Hence

$$
f=n_0\Big(\frac{m}{2\pi kT}\Big)^{3/2}e^{-\frac{m(\vec{v}-\vec{v}_0)^2}{2kT}}\,e^{-\frac1{kT}\left(u-\frac{mv_0^2}{2}\right)} .
$$

![Figure 2](/posts/statistical-mechanics-crash-notes/fig_2.png)

## 1.4　Collision Frequency of Gas Molecules

![Figure 3](/posts/statistical-mechanics-crash-notes/fig_3.png)

*Labels: 不同考虑如此细致 = no need to consider things in such detail.*

$$
\theta_{12}(\vec{r},t)=\frac{\displaystyle\int\pi\sigma_{12}^2|\vec{v}_1-\vec{v}_2|\,f(\vec{r},\vec{v}_1,\vec{v}_2,t)\,\mathrm{d}\vec{v}_1\,\mathrm{d}\vec{v}_2}{\displaystyle\int\mathrm{d}\vec{v}_1\,f_1(\vec{r},\vec{v}_1,t)},\qquad f(\vec{r},\vec{v}_1,\vec{v}_2,t)=f_1(\vec{r},\vec{v}_1,t)\,f_2(\vec{r},\vec{v}_2,t),
$$

**I.e. the average number of collisions per type-1 molecule.**

$$
\theta_{12}(\vec{v}_1)=\pi\sigma_{12}^2\,\Gamma=\pi\sigma_{12}^2\int\mathrm{d}\vec{v}_2\,|\vec{g}_{21}|\,f_2(\vec{r},\vec{v}_2,t).
$$

**Wall-collision rate.**

$$
\Gamma(\vec{r},t)=\int f(\vec{r},\vec{v},t)\,\mathrm{d}^3v\cdot v_x=\int_0^\infty\mathrm{d}v_x\int_{-\infty}^{+\infty}\mathrm{d}v_y\int_{-\infty}^{+\infty}\mathrm{d}v_z\ v_xf(\vec{r},\vec{v},t).
$$

## 2　Equilibrium Part

## 2.1　Canonical Ensemble

> **[Partition function]**
> 
> $$Z=\sum_s\exp(-\beta E_s)$$
>

**Summing over $s$: all microscopic configurations are collected together $\to$ this is where indistinguishability shows up.** Subsystem partition function:

### Thermodynamic Formulas of the Canonical Distribution

**Internal energy.**

$$
U=E=\sum_s\rho_sE_s=Z^{-1}\sum_sE_se^{-\beta E_s}=-Z^{-1}\frac{\partial Z}{\partial\beta}=-\frac{\partial}{\partial\beta}\ln Z .
$$

**Equation of state.** $\text{đ}Q=\mathrm{d}U-\text{đ}W$ ($\text{đ}W$: work done on the system by the surroundings),

$$
\mathrm{d}U=\underbrace{\sum_s(\mathrm{d}\rho_s)E_s}_{\text{đ}Q}+\underbrace{\sum_s\rho_s\,\mathrm{d}E_s}_{\text{đ}W}.
$$

In an adiabatic process $\mathrm{d}\rho_s=0$, because the quantum states do not change.

$$
Y_i=\sum_s\rho_s\frac{\partial E_s}{\partial y_i}=\sum_sZ^{-1}\frac{\partial E_s}{\partial y_i}e^{-\beta E_s}=-\frac1\beta\frac{\partial}{\partial y_i}\ln Z,
$$

$\partial E_s/\partial y_i$: the change of the energy levels caused by the external parameters. The work done on the system by the surroundings is $\text{đ}W=-p\,\mathrm{d}V$, hence

$$
p=\frac1\beta\frac{\partial}{\partial V}\ln Z .
$$

**Entropy.**

$$
\begin{aligned} S&=k\ln\Omega_{\{n_i\}}\\ &=k\ln N!+k\sum_i(n_i\ln g_i-n_i\ln n_i+n_i)\\ &=kN(\ln N-1)+k\sum_in_i(\alpha+\beta\varepsilon_i+1)\\ &=kN(\ln Z_{\text{sub}}+\beta\bar E_{\text{sub}})\\ &=k(\ln Z+\beta E)\\ &=k\Big(\ln Z-\beta\frac{\partial}{\partial\beta}\ln Z\Big)\qquad\text{(can also be obtained from }T\mathrm{d}S=\mathrm{d}U+Y\mathrm{d}y\text{)}, \end{aligned}
$$

$$
\Omega_{\{n_i\}}=\begin{cases} N!\displaystyle\prod_i\frac{g_i^{n_i}}{n_i!} & \text{distinguishable}\\[8pt] \displaystyle\prod_i\frac{g_i!}{n_i!(g_i-n_i)!} & \text{FD}\\[8pt] \displaystyle\prod_i\frac{(g_i+n_i-1)!}{n_i!(g_i-1)!} & \text{BE} \end{cases}
$$

$$
\rho_s=Z^{-1}e^{-\beta E_s},\qquad \ln\rho_s=-\ln Z-\beta E_s,\qquad S=-k\,\overline{\ln\rho}.
$$

> **[Helmholtz free energy]**
> 
> $$F=U-TS=-kT\ln Z$$
>

## 2.2　Grand Canonical Ensemble

$q\equiv e^{-\alpha}$: the **fugacity**.

> **[Grand partition function]**
> 
> $$\Xi(\alpha,\beta,y_i)=\sum_Ne^{-\alpha N}\sum_se^{-\beta E_s}=\sum_Nq^NZ_N(\beta,y)$$
>

**In quantum statistics $\Xi$ is more convenient than $Z$.**

**Thermodynamic equations of an open system.**

$$
\begin{aligned} \mathrm{d}U&=T\mathrm{d}S+Y\mathrm{d}y+\mu\mathrm{d}N &&(Y\mathrm{d}y=-p\mathrm{d}V)\\ \mathrm{d}H&=T\mathrm{d}S+V\mathrm{d}p+\mu\mathrm{d}N\\ \mathrm{d}F&=-S\mathrm{d}T-p\mathrm{d}V+\mu\mathrm{d}N\\ \mathrm{d}G&=-S\mathrm{d}T+V\mathrm{d}p+\mu\mathrm{d}N \end{aligned}
$$

$\mu=\Big(\dfrac{\partial F}{\partial N}\Big)_{y,T}=\dfrac{\partial}{\partial N}\Big(-\dfrac1\beta\ln Z\Big)\Big|_{y,\beta}$

**$\bigstar$ $F$ is extensive**: $F(T,\alpha V,\alpha N)=\alpha F(T,V,N)$,

$$
\begin{aligned} F&=\Big[V\frac{\partial}{\partial(\alpha V)}F(T,\alpha V,\alpha N)+N\frac{\partial}{\partial(\alpha N)}F(T,\alpha V,\alpha N)\Big]_{\alpha=1}=-PV+\mu N, \end{aligned}
$$

$$
E=TS-PV+\mu N\qquad\text{(Gibbs--Duhem relation)},\qquad G=E-TS+PV=\mu N .
$$

### Thermodynamic Quantities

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

> **[Grand thermodynamic potential]**
> 
> $$J=-pV=-k_BT\ln\Xi$$
>

$J=F-G=-k_BT\ln\Xi$; $J(T,V,\mu)$ is a characteristic function. $\mathrm{d}F=-p\mathrm{d}V-S\mathrm{d}T+\mu\mathrm{d}N$, $\mathrm{d}G=\mu\mathrm{d}N+N\mathrm{d}\mu$ $\Rightarrow$ $\mathrm{d}J=-p\mathrm{d}V-S\mathrm{d}T-N\mathrm{d}\mu$.

## 2.3　Equilibrium Distributions of Nearly Independent Particle Systems

**(Grand canonical ensemble, which takes particle-number fluctuations into account.)**

Probability that the system, with particle number $N$ and energy $E_s$, is in a particular state $s$:

$$
\rho_{Ns}=\Xi^{-1}\exp(-\alpha N-\beta E_s).
$$

Probability that the system has particle number $N$ and energy $E_s$:

$$
\rho_{Na}=\Xi^{-1}\,\Omega_s\exp(-\alpha N-\beta E_s),\qquad \Omega_s:\ E_s\ \text{degeneracy}.
$$

$$
\begin{aligned} \rho_{\{a_i\}}&=\Xi^{-1}\,\Omega_{\{a_i\}}\exp\big(-\alpha N_{\{a_i\}}-\beta E_{\{a_i\}}\big) =\Xi^{-1}\prod_i\Omega_{a_i}\exp(-\alpha a_i-\beta a_i\varepsilon_i),\\ \Xi&=\sum_{\{a_i\}}\prod_i\Omega_{a_i}e^{-\alpha a_i-\beta a_i\varepsilon_i} =\prod_i\sum_{a_i}\Omega_{a_i}e^{-\alpha a_i-\beta a_i\varepsilon_i} =\prod_i\Xi_i,\\ \Xi_i&=\sum_{a_i}\big[\Omega_{a_i}\exp(-\alpha a_i-\beta a_i\varepsilon_i)\big]. \end{aligned}
$$

Mean particle number on each energy level:

$$
\begin{aligned} \bar a_i&=\sum_{\{a_i\}}a_i\rho_{\{a_i\}} =\Xi^{-1}\sum_{\{a_i\}}a_i\Omega_{a_i}\exp(-\alpha a_i-\beta a_i\varepsilon_i)\prod_{j\neq i}\big[\Omega_{a_j}\exp(-\alpha a_j-\beta a_j\varepsilon_j)\big]\\ &=\Xi_i^{-1}\sum_{a_i}a_i\Omega_{a_i}\exp(-\alpha a_i-\beta a_i\varepsilon_i) =-\frac{\partial\ln\Xi_i}{\partial\alpha}=-\frac{\partial\ln\Xi_i}{\partial(\beta\varepsilon_i)} . \end{aligned}
$$

### Bose Distribution

$$
\begin{aligned} \Omega_{a_i}&=\frac{(g_i+a_i-1)!}{(g_i-1)!\,a_i!},\\ \Xi_i&=\sum_{a_i}\Omega_{a_i}\exp(-\alpha a_i-\beta a_i\varepsilon_i) =\sum_{a_i}\frac{(g_i+a_i-1)!}{(g_i-1)!\,a_i!}\big(\exp(-\alpha-\beta\varepsilon_i)\big)^{a_i} =\big[1-\exp(-\alpha-\beta\varepsilon_i)\big]^{-g_i}. \end{aligned}
$$

**$\bigstar$**

$$
\begin{aligned} (1-x)^{-\omega}&=1+(-\omega)(-x)+\frac1{2!}(-\omega)(-\omega-1)(-x)^2+\cdots =1+\omega x+\frac1{2!}\omega(\omega+1)x^2+\cdots\\ &=\sum_{n=0}^\infty\frac{(\omega+n-1)!}{(\omega-1)!\,n!}x^n . \end{aligned}
$$

**Using this formula gives a rigorous derivation.** Hence

$$
\ln\Xi_i=-g_i\ln\big(1-e^{-\alpha-\beta\varepsilon_i}\big),\qquad \bar a_i=-\frac{\partial}{\partial\alpha}\ln\Xi_i=\frac{g_ie^{-\alpha-\beta\varepsilon_i}}{1-e^{-\alpha-\beta\varepsilon_i}}=\frac{g_i}{e^{\alpha+\beta\varepsilon_i}-1}.
$$

### Fermi Distribution

Degeneracy:

$$
\Omega_{a_i}=\frac{g_i!}{a_i!\,(g_i-a_i)!},\qquad \Xi_i=\big(1+e^{-\alpha-\beta\varepsilon_i}\big)^{g_i},\qquad \ln\Xi_i=g_i\ln\big(1+e^{-\alpha-\beta\varepsilon_i}\big)\quad\text{{(by the binomial formula)}},
$$

$$
\bar a_i=-\frac{\partial}{\partial\alpha}\ln\Xi_i=\frac{g_i}{e^{\alpha+\beta\varepsilon_i}+1}.
$$

### Semiclassical Distribution

$$
e^\alpha\gg1\ \Longleftrightarrow\ \frac{a_i}{g_i}\ll1\quad\text{({nondegeneracy condition})},\qquad \bar a_i\sim g_ie^{-(\alpha+\beta\varepsilon_i)} .
$$

**Corresponding thermodynamic probability.** $\bar a_i=\dfrac{g_i}{e^{\alpha+\beta\varepsilon_i}-1}$, $e^{\alpha+\beta\varepsilon_i}=\dfrac{g_i}{a_i}+1$.

Bose distribution:

$$
\begin{aligned} \ln\Omega_B\{a_i\}&=\sum_i\ln\Omega_i=\sum_i\ln\frac{(g_i+a_i-1)!}{(g_i-1)!\,a_i!}\\ &=\sum_i\big[(g_i+a_i-1)\ln(g_i+a_i-1)-(g_i-1)\ln(g_i-1)-a_i\ln a_i\big]\\ &=\sum_ig_i\Big(1+\frac{a_i}{g_i}\Big)\Big(\ln g_i+\ln\Big(1+\frac{a_i}{g_i}\Big)\Big)-g_i\ln g_i-a_i\ln a_i\\ &=\sum_i\Big(a_i\ln\frac{g_i}{a_i}+a_i\Big) =\sum_i\ln g_i^{a_i}-(a_i\ln a_i-a_i)=\sum_i\ln\frac{g_i^{a_i}}{a_i!}. \end{aligned}
$$

Then $\Omega_{\text{semi}}\{a_i\}=\displaystyle\prod_i\frac{g_i^{a_i}}{a_i!}$, a **semiclassical system of identical particles**, corresponding to the Boltzmann distribution $\bar a_i=-\dfrac{\partial\ln\Xi_i}{\partial\alpha}=g_ie^{-\alpha-\beta\varepsilon_i}$.

Whereas for localized systems, such as a solid lattice: $\Omega\{a_i\}=N!\displaystyle\prod_i\frac{g_i^{a_i}}{a_i!}$.

### Thermodynamic Quantities of the Boltzmann Distribution

- Distinguishable particles: $Z=z_0^N$, $z_0=\sum_je^{-\beta\varepsilon_j}$ (subsystem partition function), the **ideal solid**;

- Semiclassical case of identical particles (every particle has the same choice of energy levels):

$$
Z=\sum_se^{-\beta E_s}=\frac1{N!}\sum_{j_1}\cdots\sum_{j_N}\prod_ie^{-\beta\varepsilon_i}=\frac1{N!}z_0^N,\qquad\text{{ideal gas}}.
$$

$$
\begin{aligned} N&=\sum_i\bar a_i=\sum_ig_ie^{-\alpha}e^{-\beta\varepsilon_i}=e^{-\alpha}z_0,\qquad \alpha=\ln\frac zN,\\ U&=\sum_i\bar a_i\varepsilon_i=-e^{-\alpha}\frac{\partial z}{\partial\beta}=-N\frac{\partial\ln z}{\partial\beta}=-\frac{\partial}{\partial\beta}\ln Z,\\ Y&=\sum_i\bar a_i\frac{\partial\varepsilon_i}{\partial y}=-\frac N\beta\frac{\partial}{\partial y}\ln z=-\frac1\beta\frac{\partial}{\partial y}\ln Z,\qquad Z=\Big(\frac1{N!}\Big)z^N, \end{aligned}
$$

Entropy:

$$
S=k\Big(\ln Z-\beta\frac{\partial}{\partial\beta}\ln Z\Big)=kN\Big(\ln z-\beta\frac{\partial}{\partial\beta}\ln z\Big)+\begin{cases}-k\ln N! & \text{(identical)}\\ 0 & \text{(distinguishable)}\end{cases}
$$

$$
F=U-TS=-kT\ln Z,\qquad \mu=\Big(\frac{\partial F}{\partial N}\Big)_{T,y},\qquad \mathrm{d}F=-S\mathrm{d}T-p\mathrm{d}V+\mu\mathrm{d}N.
$$

### Semiclassical Approximation

- Nondegeneracy condition $e^{-\alpha}\ll1$ **(semiclassical distribution, Boltzmann distribution)**;

- Classical-limit condition $\dfrac{\Delta\varepsilon_n}{kT}\ll1$ **(sums can be turned into integrals)**.

$$
z(\beta,y)=\int\mathrm{d}\varepsilon\,g(\varepsilon)e^{-\beta\varepsilon}=\sum_se^{-\beta\varepsilon_s},
$$

$g(\varepsilon)$: density of states, i.e. the degeneracy within $(\varepsilon,\varepsilon+\mathrm{d}\varepsilon)$.

$$
g(\varepsilon)\,\mathrm{d}\varepsilon=\frac1{h^r}\int_{(\varepsilon,\varepsilon+\mathrm{d}\varepsilon)}\mathrm{d}\omega=\frac1{h^r}\mathrm{d}\Omega(\varepsilon).
$$

> **[Limit theorem]**
>
> In $\mu$ space, one quantum state corresponds to a phase volume of $h^r$.

**Example 1** 2D harmonic oscillator

$$
\varepsilon=\frac1{2m}(p_x^2+p_y^2)+\frac12m\omega^2(x^2+y^2)\ \to\ p_x'^2+p_y'^2+x'^2+y'^2=1,\qquad p_x'=\frac{p_x}{\sqrt{2m\varepsilon}},\quad x'=\frac{x}{\sqrt{2\varepsilon/m\omega^2}} .
$$

The volume is $V_4\Big(\sqrt{2m\varepsilon},\sqrt{2m\varepsilon},\sqrt{\tfrac{2\varepsilon}{m\omega^2}},\sqrt{\tfrac{2\varepsilon}{m\omega^2}}\Big)$ (four semi-axes).

$$
V_N(R)=\frac{2\pi^{N/2}}{\Gamma(N/2)}\frac1NR^N=\frac{\pi^2}{2}R^4=\frac{\pi^2}{2}\,2m\varepsilon\cdot\frac{2\varepsilon}{m\omega^2}=\frac{2\pi^2\varepsilon^2}{\omega^2},
$$

$$
g(\varepsilon)\Delta\varepsilon=\frac1{h^2}\frac{4\pi^2\varepsilon}{\omega^2}\Delta\varepsilon .
$$

$\varepsilon_n\sim\varepsilon_{n+1}$, $\Delta\varepsilon=\hbar\omega$, so we have

$$
g(\varepsilon)\Delta\varepsilon=\frac{4\pi^2\hbar^2}{h^2}(n+1)=n+1=\omega_n .
$$

Hence one state occupies a phase volume of $h^2$.

**Example 2** Rotor

$$
\varepsilon=\frac1{2I}\Big(p_\theta^2+\frac1{\sin^2\theta}p_\varphi^2\Big),
$$

Phase volume:

$$
\begin{aligned} \Omega(\varepsilon)&=\int_{\le\varepsilon}\mathrm{d}\omega=\int\mathrm{d}\theta\,\mathrm{d}\varphi\int_{\le\varepsilon}\mathrm{d}p_\theta\,\mathrm{d}p_\varphi=\int\mathrm{d}\theta\,\mathrm{d}\varphi\times\pi\sqrt{2I\varepsilon}\sqrt{2I\varepsilon\sin^2\theta}\\ &=\int_0^\pi\mathrm{d}\theta\int_0^{2\pi}\mathrm{d}\varphi\ \pi\,2I\varepsilon\,|\sin\theta|=8\pi^2I\varepsilon . \end{aligned}
$$

Hence

$$
g(\varepsilon)\,\mathrm{d}\varepsilon=\frac1{h^2}8\pi^2I\,\mathrm{d}\varepsilon=\frac2{\hbar^2}I\,\mathrm{d}\varepsilon .
$$

$\varepsilon_l=\dfrac{\hbar^2}{2I}l(l+1)$; going from $\varepsilon_l\to\varepsilon_{l+1}$ there are $m=-l,\dots,l$, i.e. $2l+1$ states in total:

$$
g(\varepsilon)\Delta\varepsilon=g(\varepsilon_l)\frac{\hbar^2}{2I}\cdot2l=\frac2{\hbar^2}I\Big(\frac{\hbar^2}{2I}2l\Big)\approx2l+1=\omega_l,\quad\text{consistent}.
$$

### Ideal Gas

Ideal gas: ① center-of-mass translation; ② internal motion.

**① Center-of-mass translation.** $\varepsilon_t=\dfrac1{2m}(p_x^2+p_y^2+p_z^2)+U(x,y,z)$.

$$
\begin{aligned} z_t&=h^{-3}\int\mathrm{d}\omega\,e^{-\beta\varepsilon_t}=h^{-3}\int\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z\int\mathrm{d}p_x\,\mathrm{d}p_y\,\mathrm{d}p_z\,e^{-\beta\varepsilon_t}\\ &=h^{-3}V\int\mathrm{d}p_x\,\mathrm{d}p_y\,\mathrm{d}p_z\,e^{-\beta\frac1{2m}(p_x^2+\cdots)}=h^{-3}V\Big(\frac{2\pi m}{\beta}\Big)^{3/2}, \end{aligned}
$$

$$
\bar N=\sum_i\bar a_i=\sum_ig_ie^{-\alpha}e^{-\beta\varepsilon_i}=e^{-\alpha}z_t\ \Rightarrow\ e^\alpha=\frac VN\Big(\frac{2\pi m}{\beta h^2}\Big)^{3/2},
$$

$$
U=\sum_i\varepsilon_i\bar a_i=e^{-\alpha}\Big(-\frac{\partial}{\partial\beta}z_t\Big)=-\bar N\frac{\partial}{\partial\beta}\ln z_t=\frac32\bar N\frac1\beta=\frac32NkT,\qquad C_V=\Big(\frac{\partial U}{\partial T}\Big)_V=\frac32Nk .
$$

Pressure and entropy:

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

**② Internal motion.**

*Vibration.*

$$
\varepsilon_v(n)=h\nu\Big(n+\frac12\Big),\qquad \Delta\varepsilon_v=h\nu\sim0.1\,\text{eV},\qquad k_BT\sim0.025\,\text{eV},\qquad \text{vibrational characteristic temperature}\ \theta_v=\frac{\Delta\varepsilon_v}{k}.
$$

$$
z_v=\sum\omega_v(n)e^{-\beta\varepsilon_v(n)}=e^{-\frac12\beta h\nu}\sum_ne^{-n\beta h\nu}=\frac{e^{-\frac12\beta h\nu}}{1-e^{-\beta h\nu}}=e^{-\frac{\theta_v}{2T}}\frac1{1-e^{-\theta_v/T}} .
$$

Next we compute the internal energy:

$$
\begin{aligned} U&=-\frac{\partial}{\partial\beta}\ln Z=-N\frac{\partial}{\partial\beta}\ln z_v=-N\frac{\partial}{\partial\beta}\Big(\ln\frac{e^{-\frac12\beta h\nu}}{1-e^{-\beta h\nu}}\Big) =-Nh\nu\frac{\partial}{\partial(\beta h\nu)}\Big(\ln\frac{e^{-\frac12\beta h\nu}}{1-e^{-\beta h\nu}}\Big)\\ &=-Nh\nu\,\frac{1-e^{-\beta h\nu}}{e^{-\frac12\beta h\nu}}\cdot\frac{-\frac12e^{-\frac12\beta h\nu}(1-e^{-\beta h\nu})-e^{-\frac32\beta h\nu}}{(1-e^{-\beta h\nu})^2} =Nh\nu\Big[\frac12+\underbrace{\frac{e^{-\beta h\nu}}{1-e^{-\beta h\nu}}}_{=\frac1{e^{\beta h\nu}-1}}\Big]. \end{aligned}
$$

Specific heat:

$$
\begin{aligned} C_V&=\frac{\partial E_v}{\partial T}=\frac{\partial\beta}{\partial T}h\nu\frac{\partial E_v}{\partial(\beta h\nu)} =-\frac{h\nu}{kT^2}\cdot Nh\nu\,\frac{-e^{-\beta h\nu}(1-e^{-\beta h\nu})-e^{-\beta h\nu}e^{-\beta h\nu}}{(1-e^{-\beta h\nu})^2}\\ &=Nk\frac{(\beta h\nu)^2e^{-\beta h\nu}}{(1-e^{-\beta h\nu})^2}=Nk\frac{(\theta_v/T)^2e^{-\theta_v/T}}{(1-e^{-\theta_v/T})^2}. \end{aligned}
$$

- Low-temperature limit $\theta_v/T\gg1$: $C_V^v\approx Nk_B\big(\frac{\theta_v}{T}\big)^2e^{-\theta_v/T}\to0$, no contribution to the specific heat at low temperature.

- High-temperature limit: ① quasi-continuous, compute $z$ by integration; ② $C_V\sim Nk$, $E\sim\big(\frac12+\frac1{\beta h\nu}\big)Nh\nu\approx NkT$.

*Rotation.*

$$
\varepsilon_r(l)=\frac{\hbar^2}{2I}l(l+1),\qquad \text{rotational characteristic temperature}\ \theta_r=\frac{\hbar^2/2I}{k}\approx10\,\text{K},
$$

$$
z^r=\sum_lg_le^{-\beta\varepsilon_r(l)}=\sum_l(2l+1)e^{-\beta\frac{\hbar^2}{2I}l(l+1)} .
$$

- High temperature $\to$ quasi-continuous integral, $\varepsilon=\frac1{2I}\big(p_\theta^2+\frac1{\sin^2\theta}p_\varphi^2\big)$;

- Low temperature $\to$ keep only the first $n$ terms, $z^r=1+3e^{-2\theta_r/T}+\cdots$.

For homonuclear diatomic molecules: orthohydrogen: $l$ odd, fraction $3/4$; parahydrogen: $l$ even, fraction $1/4$.

### Einstein Model: $3N$ Harmonic Oscillators

$$
E=3Nh\nu\Big(\frac12+\underbrace{\frac1{e^{\beta h\nu}-1}}_{\text{mean occupation number (Bose distribution)}}\Big),\qquad C_V=3Nk\,\underbrace{\frac{(\theta_E/T)^2\exp(\theta_E/T)}{\big(\exp(\theta_E/T)-1\big)^2}}_{\mathcal E(\theta_E/T)},
$$

$$
\theta_E=\frac{h\nu}{k}\approx10^2\,\text{K}\qquad\text{(Einstein temperature)}.
$$

### Paramagnetism

Magnetic sublevels $\varepsilon_{m_i}=-\vec{\mu}\cdot\vec{B}=-\mu_Bg\vec{J}\cdot\vec{B}=-\mu_0\mu_Bgm_iH$. Hence the subsystem partition function is

$$
\begin{aligned} z&=\sum g_{\varepsilon_i}e^{-\beta\varepsilon_i}=\sum_{m=-J}^{J}e^{\beta\mu_0\mu_BgHm_i} =\frac{1-\big(e^{-\beta\mu_0\mu_BgH}\big)^{2J+1}}{1-e^{-\beta\mu_0\mu_BgH}}\,e^{\beta\mu_0\mu_BgHJ}\\ &=\frac{e^{aJ}-e^{-a(J+1)}}{1-e^{-a}}=\frac{\sinh\big(a(J+\frac12)\big)}{\sinh(\frac a2)},\qquad a=\beta\mu_0\mu_BgH . \end{aligned}
$$

### Negative Absolute Temperature

$$
\frac1T=\Big(\frac{\partial S}{\partial U}\Big)_y
$$

The higher the internal energy, the smaller $S$ and the more ordered $\to$ negative temperature. Example: nuclear spin systems (energy bounded from above).

Conditions:

- the system's energy has an upper bound;

- the relaxation time for the system itself to reach equilibrium is **much shorter** than the relaxation time for the system to equilibrate with its environment.

### Breaking the Nondegeneracy Condition

From here on we drop the semiclassical approximation and break the nondegeneracy condition $e^{-\alpha}\ll1$, s.t. MB distribution $\to$ BE/FD distribution.

Nondegeneracy condition $e^\alpha\gg1$. Ideal gas $\to$ $\bar N=\sum_ig_ie^{-\alpha-\beta\varepsilon_i}=e^{-\alpha}z_t$, hence $e^\alpha=z_t/N=\frac VN\big(\frac{2\pi mkT}{h^2}\big)^{3/2}=\frac1{n\lambda_T^3}\gg1$, i.e. $\lambda_T\ll\delta r$.

$$
\lambda_T=\frac{h}{\sqrt{2\pi mkT}} .
$$

- $n\lambda_T^3\ll1$ $\Rightarrow$ semiclassical distribution;

- $n\lambda_T^3<1$: **weak degeneracy**; one can then expand in $n\lambda_T^3$ (usually convergent);

- $n\lambda_T^3\ge1$: **strong degeneracy**.

### Grand Partition Function of Quantum Ideal Gases

$$
\Xi=\sum_N\sum_se^{-\alpha N}e^{-\beta\varepsilon_i}=\prod_i\big(1\pm e^{-\alpha-\beta\varepsilon_i}\big)^{\pm\omega_i},\qquad \begin{cases}+&\text{Fermi}\\-&\text{Bose}\end{cases}
$$

(Obtained from the particular distributions.)

$$
\ln\Xi=\pm\sum_i\omega_i\ln\big(1\pm e^{-\alpha-\beta\varepsilon_i}\big)\ \longrightarrow\ \sum_i\omega_ie^{-\alpha-\beta\varepsilon_i}\quad\text{(semiclassical)}.
$$

**Thermodynamic quantities.**

$$
\bar N=-\frac{\partial}{\partial\alpha}\ln\Xi=\sum_i\bar a_i=\sum_i\frac{\omega_i}{e^{\alpha+\beta\varepsilon_i}\pm1}\qquad\text{(from the most general discussion)},
$$

$$
\begin{gathered} U=\sum a_i\varepsilon_i=-\frac{\partial}{\partial\beta}\ln\Xi,\qquad Y=\sum a_i\frac{\partial\varepsilon_i}{\partial y_k}=-\frac1\beta\frac{\partial}{\partial y}\ln\Xi,\\ S=k\Big(\ln\Xi-\alpha\frac{\partial}{\partial\alpha}\ln\Xi-\beta\frac{\partial}{\partial\beta}\ln\Xi\Big). \end{gathered}
$$

### Weakly Degenerate Case

$$
\ln\Xi=\pm\sum_ig_i\ln\big(1\pm e^{-\alpha-\beta\varepsilon_i}\big)=\pm\int_0^\infty g(\varepsilon)\,\mathrm{d}\varepsilon\,\ln\big(1\pm e^{-\alpha-\beta\varepsilon}\big).
$$

Ideal gas:

$$
g(\varepsilon)\,\mathrm{d}\varepsilon=\frac1{h^3}\int_{\mathrm{d}\varepsilon}\mathrm{d}\omega=\frac V{h^3}\int_{\mathrm{d}\varepsilon}\mathrm{d}^3p=\frac V{h^3}4\pi p^2\mathrm{d}p,\qquad \varepsilon=\frac{p^2}{2m},\quad p=\sqrt{2m\varepsilon},\quad \mathrm{d}p=\frac12\sqrt{\frac{2m}{\varepsilon}},
$$

$$
g(\varepsilon)\,\mathrm{d}\varepsilon=\frac{2\pi V}{h^3}2m\sqrt{2m\varepsilon}\,\mathrm{d}\varepsilon\qquad\text{(possibly with a spin degeneracy }g_s\text{)}.
$$

Then

$$
\ln\Xi=\pm\frac{2\pi V}{h^3}(2m)^{3/2}\int_0^\infty\sqrt\varepsilon\,\mathrm{d}\varepsilon\,\ln\big(1\pm e^{-\alpha-\beta\varepsilon}\big),\qquad \ln\big(1\pm e^{-\alpha-\beta\varepsilon}\big)=\pm\sum_{n=1}^\infty\frac{(\mp1)^{n-1}}{n}\big(e^{-\alpha-\beta\varepsilon}\big)^n .
$$

Hence

$$
\begin{aligned} \ln\Xi&=\frac{2\pi V}{h^3}(2m)^{3/2}\sum_{n=1}^\infty\frac{(\mp1)^{n-1}}{n}(e^{-\alpha})^n\int_0^\infty\sqrt\varepsilon\,e^{-\beta n\varepsilon}\mathrm{d}\varepsilon\\ &=\frac{2\pi V}{h^3}(2m)^{3/2}\sum_{n=1}^\infty\frac{(\mp1)^{n-1}}{n}(e^{-\alpha})^n(\beta n)^{-3/2}\int_0^\infty\sqrt x\,e^{-x}\mathrm{d}x, \end{aligned}
$$

$$
\int_0^\infty\sqrt x\,e^{-x}\mathrm{d}x=\Gamma\Big(\frac32\Big)=\frac12\Gamma\Big(\frac12\Big)=\frac{\sqrt\pi}2,\qquad \Gamma\Big(\frac12\Big)=\int_0^\infty\frac1{\sqrt x}e^{-x}\mathrm{d}x=2\int_0^\infty e^{-t^2}\mathrm{d}t=\sqrt\pi .
$$

Then

$$
\ln\Xi=\frac{2\pi V}{h^3}(2m)^{3/2}\sum_{n=1}^\infty\frac{(\mp1)^{n-1}}{n^{5/2}}(e^{-\alpha})^n\beta^{-3/2}\frac{\sqrt\pi}2 =\frac V{\lambda_T^3}\,g^\mp_{5/2}(e^{-\alpha}),
$$

> **[$g$ functions]**
> 
> $$g^\mp_m(z)\equiv\sum_{n=1}^\infty\frac{(\mp)^{n-1}}{n^m}z^n,\qquad z\frac{\mathrm{d}}{\mathrm{d}z}g^\mp_m(z)=g^\mp_{m-1}(z).$$
>

Inverting particle-number conservation for $e^{-\alpha}$:

$$
\bar N=-\frac{\partial}{\partial\alpha}\ln\Xi=\frac V{\lambda_T^3}e^{-\alpha}\frac{\partial}{\partial(e^{-\alpha})}g^\mp_{5/2}(e^{-\alpha})=\frac V{\lambda_T^3}\underbrace{g^\mp_{3/2}(e^{-\alpha})}_{\text{upper bound }g^\mp_{3/2}(1)\text{}},
$$

$$
\begin{aligned} n\lambda_T^3&=g^\mp_{3/2}(e^{-\alpha})=e^{-\alpha}\mp2^{-3/2}(e^{-\alpha})^2+\cdots=e^{-\alpha}\big(1\mp2^{-3/2}e^{-\alpha}+\cdots\big),\\ e^{-\alpha}&=\frac{n\lambda_T^3}{1\mp2^{-3/2}e^{-\alpha}+\cdots}=n\lambda_T^3\big(1\pm2^{-3/2}n\lambda_T^3+\cdots\big). \end{aligned}
$$

Internal energy:

$$
\begin{aligned} U&=-\frac{\partial}{\partial\beta}\ln\Xi=-\frac{\partial}{\partial\beta}V\Big(\frac{2\pi m}{\beta h^2}\Big)^{3/2}g^\mp_{5/2}(e^{-\alpha}) =\frac32\frac{\ln\Xi}{\beta}=\frac32NkT\frac1{n\lambda_T^3}g^\mp_{5/2}(e^{-\alpha})\\ &=\frac32NkT\frac1{n\lambda_T^3}\Big(n\lambda_T^3\big(1\pm2^{-3/2}n\lambda_T^3+\cdots\big)\mp2^{-5/2}\big(n\lambda_T^3(1\pm2^{-3/2}n\lambda_T^3+\cdots)\big)^2+\cdots\Big)\\ &=\frac32NkT\big(1\pm2^{-5/2}n\lambda_T^3\big), \end{aligned}
$$

($T\cdot n\lambda_T^3\propto T/T^{3/2}=T^{-1/2}$; differentiating gives the factor $-\tfrac12$.)

$$
C_V=\frac{\partial U}{\partial T}=\frac32Nk\big(1\mp2^{-7/2}n\lambda_T^3\big),
$$

$$
p=\frac1\beta\frac{\partial}{\partial V}\ln\Xi=\frac{\ln\Xi}{\beta V}=\frac{2U}{3V}=\frac{NkT}V\big(1\pm2^{-5/2}n\lambda_T^3+\cdots\big),
$$

$$
S=k\Big(\ln\Xi-\alpha\frac{\partial}{\partial\alpha}\ln\Xi-\beta\frac{\partial}{\partial\beta}\ln\Xi\Big).
$$

At low temperature $\lambda_T\propto T^{-1/2}$ grows, so the quantum corrections become significant.

### 2D Weakly Degenerate Gas

$$
\ln\Xi=\pm\sum_ig_i\ln\big(1\pm e^{-\alpha-\beta\varepsilon_i}\big)=\pm\int g(\varepsilon)\,\mathrm{d}\varepsilon\,\ln\big(1\pm e^{-\alpha-\beta\varepsilon}\big),
$$

$$
g(\varepsilon)\,\mathrm{d}\varepsilon=g_s\frac S{h^2}2\pi p\,\mathrm{d}p=g_s\frac{\pi S}{h^2}(2m)\,\mathrm{d}\varepsilon,\qquad \pm\ln\big(1\pm e^{-\alpha-\beta\varepsilon}\big)=\sum_{n=1}^\infty\frac{(\mp1)^{n-1}}{n}\big(e^{-\alpha-\beta\varepsilon}\big)^n,
$$

$$
\begin{aligned} \ln\Xi&=g_s\frac S{h^2}2\pi m\sum_{n=1}^\infty\frac{(\mp1)^{n-1}}{n}(e^{-\alpha})^n\int_0^\infty(e^{-\beta\varepsilon})^n\mathrm{d}\varepsilon =g_s\frac S{h^2}\frac{2\pi m}\beta\sum_{n=1}^\infty\frac{(\mp1)^{n-1}}{n^2}(e^{-\alpha})^n\\ &=g_s\frac S{\lambda_T^2}g^\mp_2(e^{-\alpha}). \end{aligned}
$$

Particle number:

$$
\bar N=-\frac{\partial}{\partial\alpha}\ln\Xi=g_s\frac S{\lambda_T^2}e^{-\alpha}\frac{\mathrm{d}}{\mathrm{d}(e^{-\alpha})}g^\mp_2(e^{-\alpha}) =g_s\frac S{\lambda_T^2}g^\mp_1(e^{-\alpha})=g_s\frac S{\lambda_T^2}\big(\pm\ln(1\pm e^{-\alpha})\big),
$$

$$
\frac{n\lambda_T^2}{g_s}=g^\mp_1(e^{-\alpha})=\pm\ln(1\pm e^{-\alpha}).
$$

For bosons take $-$: $-\ln(1-e^{-\alpha})$, which has no upper bound as $e^{-\alpha}\to1$ $\Rightarrow$ no BEC.

$$
p=\frac1\beta\frac{\partial}{\partial S}\ln\Xi=\frac{\ln\Xi}{\beta S},\qquad S=k\Big(\ln\Xi-\alpha\frac{\partial}{\partial\alpha}\ln\Xi-\beta\frac{\partial}{\partial\beta}\ln\Xi\Big).
$$

### BEC

Chemical potential of the Bose gas:

$$
a_i=\frac{g_i}{e^{\beta(\varepsilon_i-\mu)}-1},\qquad a_i\ge0\ \Rightarrow\ \varepsilon_i\ge\mu;\qquad \text{taking}\ \varepsilon_0=0\ \Rightarrow\ \mu\le0 .
$$

$$
N=\sum a_i=\sum\frac{g_i}{e^{\beta(\varepsilon_i-\mu)}-1}.
$$

$N$ fixed: $T\searrow$, $\beta\nearrow$, $\mu\nearrow$ $\Rightarrow$ $\dfrac{\partial\mu}{\partial T}<0$.

$T\to T_c$ s.t. $\mu=0$.

![Figure 4](/posts/statistical-mechanics-crash-notes/fig_4.png)

$$
N=\int_0^\infty g(\varepsilon)\,\mathrm{d}\varepsilon\,\frac1{e^{\varepsilon/kT_c}-1}=CV(k_BT_c)^{3/2}\underbrace{\int_0^\infty\mathrm{d}x\,\frac{\sqrt x}{e^x-1}}_{\Gamma(\frac32)\times\zeta(\frac32)=\frac12\Gamma(\frac12)\times2.612=\frac{\sqrt\pi}2\times2.612},
$$

$$
\zeta(s)=\sum\frac1{n^s}=\prod_p(1-p^{-s})^{-1},\qquad \int_0^\infty\mathrm{d}x\,\frac{x^{n-1}}{e^x-1}=\Gamma(n)\zeta(n),
$$

> **[BEC critical temperature]**
> 
> $$C=g_s\frac{2\pi(2m)^{3/2}}{h^3}\ \Rightarrow\ T_c=\frac{h^2}{2\pi mk_B}\Big(\frac n{2.612\,g_s}\Big)^{2/3}.$$
>

For 2D / 1D:

$$
N=CV(k_BT_c)^{d/2}\int_0^\infty\mathrm{d}x\,\frac{x^{\frac d2-1}}{e^x-1}=CV(k_BT_c)^{d/2}\,\Gamma\Big(\frac d2\Big)\zeta\Big(\frac d2\Big),
$$

$d=2$: $\zeta(1)=1+\frac12+\frac13+\cdots\to\infty$, $T_c\to0$.

### Macroscopic Occupation of the Ground State

For $T< T_c$, the $\varepsilon_0$ state is macroscopically occupied. Hence

$$
N=N_0+N_{i\neq0}=N_0+\int_0^\infty g(\varepsilon)\,\mathrm{d}\varepsilon\,\frac1{e^{\varepsilon/kT}-1}=N_0+N\Big(\frac T{T_c}\Big)^{3/2},
$$

> **[Number of condensed particles]**
> 
> $$N_0=N\Big(1-\Big(\frac T{T_c}\Big)^{3/2}\Big)\qquad\text{condensed in the }\vec{p}=0\text{ state}.$$
>

### Macroscopic Properties of BEC

**$\vec{p}=0$ particles.** $\varepsilon_0=0\Rightarrow U_0=0$, $\dfrac{\mathrm{d}\varepsilon_0}{\mathrm{d}V}=0\Rightarrow$ no contribution to the pressure;

$$
G=N\mu=0=U+pV-ST,\qquad S=\frac1T(U+pV)=0 .
$$

The $\varepsilon=0$ particles act as a particle reservoir.

**$|\vec{p}|>0$ particles.**

$$
\begin{aligned} \ln\Xi&=-\sum_ig_i\ln\big(1-e^{-\beta\varepsilon_i}\big)=-\int g(\varepsilon)\,\mathrm{d}\varepsilon\,\ln\big(1-e^{-\beta\varepsilon}\big) =-CV\int_0^\infty\mathrm{d}\varepsilon\,\sqrt\varepsilon\,\ln\big(1-e^{-\beta\varepsilon}\big)\\ &=-CV\Big(\frac23\varepsilon^{3/2}\ln\big(1-e^{-\beta\varepsilon}\big)\Big|-\frac23\int_0^\infty\frac{\beta\varepsilon^{3/2}}{e^{\beta\varepsilon}-1}\mathrm{d}\varepsilon\Big) =\frac23CV\beta^{-3/2}\int_0^\infty\frac{x^{3/2}\mathrm{d}x}{e^x-1}\\ &=\frac23CV\beta^{-3/2}\,\Gamma\Big(\frac52\Big)\zeta\Big(\frac52\Big)=\frac23CV\beta^{-3/2}\,\frac34\sqrt\pi\times1.341, \end{aligned}
$$

$$
U=-\frac{\partial}{\partial\beta}\ln\Xi=CV\beta^{-5/2}\times\frac{3\sqrt\pi}4\times1.341\ \propto\ m^{3/2}g_sVT^{5/2},\qquad C=g_s\frac{2\pi(2m)^{3/2}}{h^3}.
$$

Pressure

$$
p=\frac1\beta\frac{\partial}{\partial V}\ln\Xi=\frac23\frac UV\ \propto\ m^{3/2}g_sT^{5/2}\qquad\text{(independent of }V\text{)},
$$

$$
S=k(\ln\Xi+\alpha N+\beta E)=k(\ln\Xi+\beta E)=\frac53k_BCV\beta^{-3/2}\times\frac{3\sqrt\pi}4\times1.341\ \propto\ m^{3/2}g_sVT^{3/2},
$$

$$
C_V=\frac{\partial U}{\partial T}=1.926\,Nk_B\Big(\frac T{T_c}\Big)^{3/2}.
$$

**BEC discussion.** $T\to0$: $U\to0$, $p\to0$, $S\to0$.

![Figure 5](/posts/statistical-mechanics-crash-notes/fig_5.png)

Semiclassical limit: $pV=NkT$; BEC: $p\propto T^{5/2}$, $p$ does not depend on $V$.

**$V_c$: condensation volume.** Fix $T$ and find $V_c$; for $V< V_c$, $\mu\to0$. A similar calculation gives:

$$
\begin{aligned} N&=\int g(\varepsilon)\,\mathrm{d}\varepsilon\,\frac1{e^{\beta\varepsilon}-1}=\frac{2\pi(2m)^{3/2}}{h^3}V_c\int_0^\infty\frac{\sqrt\varepsilon\,\mathrm{d}\varepsilon}{e^{\beta\varepsilon}-1} =\frac{2\pi(2m/\beta)^{3/2}}{h^3}V_c\,\Gamma\Big(\frac32\Big)\zeta\Big(\frac32\Big)\\ &=\big(2\pi m/\beta h^2\big)^{3/2}V_c\times2.612=\Big(\frac{2\pi mkT}{h^2}\Big)^{3/2}V_c\times2.612, \end{aligned}
$$

$$
V_c=\frac1{\zeta(\frac32)}N\lambda_T^3 .
$$

**The $\lambda$ transition of liquid He.** Strong interactions; the peak of $C_V$ is infinitely high.

### Photon Gas

$\underline{\varepsilon=h\nu=pc}$; the photon number is not conserved, $\alpha=0\Rightarrow\mu=0$.

$$
\begin{gathered} g(\varepsilon)\,\mathrm{d}\varepsilon=g_s\frac1{h^3}\int\mathrm{d}\omega=g_s\frac V{h^3}4\pi p^2\mathrm{d}p=g_s\frac V{h^3c^3}4\pi\varepsilon^2\mathrm{d}\varepsilon,\\ g(\nu)\,\mathrm{d}\nu=g(\varepsilon)\,\mathrm{d}\varepsilon=\frac{8\pi V}{h^3c^3}\varepsilon^2\mathrm{d}\varepsilon=\frac{8\pi V}{c^3}\nu^2\mathrm{d}\nu . \end{gathered}
$$

Photon number:

$$
N=\int g(\nu)\,\mathrm{d}\nu\,\frac1{e^{\beta h\nu}-1}=\frac{8\pi V}{c^3}\int_0^\infty\frac{\nu^2\mathrm{d}\nu}{e^{\beta h\nu}-1}=\int n(\nu)\,\mathrm{d}\nu =\frac{8\pi V}{c^3}\Big(\frac{kT}h\Big)^3\Gamma(3)\zeta(3).
$$

Energy

$$
E=\int U(\nu)\,\mathrm{d}\nu,\qquad U(\nu)\,\mathrm{d}\nu=\frac{8\pi V}{c^3}\frac{h\nu^3\mathrm{d}\nu}{e^{\beta h\nu}-1}.
$$

- Low-$\nu$, high-$T$ limit: $e^{\beta h\nu}-1\approx\beta h\nu\Rightarrow U(\nu)\,\mathrm{d}\nu=8\pi Vc^{-3}kT\nu^2\mathrm{d}\nu$, the **Rayleigh–Jeans law**; the **ultraviolet catastrophe**.

- High-$\nu$, low-$T$ limit: $U(\nu)=8\pi Vc^{-3}h\nu^3e^{-\beta h\nu}$.

$$
U=Vu,\qquad u=\frac{8\pi}{h^3c^3}k^4T^4\int_0^\infty\frac{x^3}{e^x-1}=\frac{8\pi}{h^3c^3}k^4T^4\underbrace{\Gamma(4)}_{3!}\underbrace{\zeta(4)}_{\pi^4/90}.
$$

Radiant flux density:

> **[Radiant flux density]**
> 
> $$J=\frac c4u=\sigma T^4,\qquad \sigma=\frac{2\pi^5k^4}{15h^3c^2}.$$
>

### Thermodynamics of the Photon Gas

$$
\begin{aligned} \ln\Xi&=-\sum_ig_i\ln\big(1-e^{-\beta\varepsilon_i}\big)=-\int_0^\infty g(\varepsilon)\,\mathrm{d}\varepsilon\,\ln\big(1-e^{-\beta\varepsilon}\big) =-\int_0^\infty\frac{8\pi V}{h^3c^3}\varepsilon^2\mathrm{d}\varepsilon\,\ln\big(1-e^{-\beta\varepsilon}\big)\\ &=\int_0^\infty\frac{8\pi V}{3h^3c^3}\frac{\beta\varepsilon^3\mathrm{d}\varepsilon}{e^{\beta\varepsilon}-1} =\frac{8\pi V}{3h^3c^3}\beta^{-3}\underbrace{\int_0^\infty\frac{x^3\mathrm{d}x}{e^x-1}}_{\Gamma(4)\zeta(4)=6\cdot\frac{\pi^4}{90}}=\frac{8\pi^5V}{45h^3c^3}\beta^{-3}, \end{aligned}
$$

$$
U=-\frac{\partial}{\partial\beta}\ln\Xi=\frac{8\pi^5V}{15h^3c^3}\beta^{-4},\qquad p=\frac1\beta\frac{\partial}{\partial V}\ln\Xi=\frac13u,
$$

$$
S=k\Big(\ln\Xi-\beta\frac{\partial}{\partial\beta}\ln\Xi\Big)=4k\ln\Xi=\frac43bVT^3 .
$$

### Phonon Gas: the Debye Model

(Reconsidering the long-wavelength part.)

$$
a_i=\frac{g_i}{e^{\beta h\nu_i}-1},\qquad \varepsilon_n=\underbrace{(n}_{\text{{regarded as the phonon number}}}+\tfrac12)\hbar\omega .
$$

2 kinds of vibrational modes: transverse waves $v_t$, longitudinal waves $v_l$.

$$
\varepsilon=\hbar\omega,\quad p=\hbar k=\frac{2\pi\hbar}\lambda,\quad \lambda=\frac{2\pi v}\omega\ \to\ \varepsilon=vp,\quad p=\frac{\hbar\omega}v .
$$

Within $\mathrm{d}\omega$:

$$
\begin{aligned} \text{number of longitudinal phonon states}&=h^{-3}\mathrm{d}\omega=4\pi Vh^{-3}p_l^2\mathrm{d}p_l=\frac V{2\pi^2}\frac1{v_l^3}\omega^2\mathrm{d}\omega,\\ \text{number of transverse phonon states}&=h^{-3}\mathrm{d}\omega=\frac V{\pi^2}\frac1{v_t^3}\omega^2\mathrm{d}\omega . \end{aligned}
$$

Hence, letting

$$
B=\frac V{2\pi^2}\big(v_l^{-3}+2v_t^{-3}\big),\qquad g(\omega)\,\mathrm{d}\omega=B\omega^2\mathrm{d}\omega,
$$

$$
\underbrace{\int_0^{\omega_D}\mathrm{d}\omega\,g(\omega)=3N}_{\text{total degrees of freedom (number of phonon modes is conserved) $\to$ fixes the upper limit $\omega_D$}}=\int_0^{\omega_D}B\omega^2\mathrm{d}\omega=\frac13B\omega_D^3 ,
$$

> **[Debye density of states]**
> 
> $$g(\omega)=9N\omega^2/\omega_D^3,\qquad 0\le\omega\le\omega_D .$$
>

$\omega_D\Leftrightarrow\lambda\sim\big(\frac{4\pi V}{3N}\big)^{1/3}\sim\big(\frac VN\big)^{1/3}$, which is reasonable.

Phonon number $N=\displaystyle\int_0^{\omega_D}g(\omega)\,\mathrm{d}\omega\,\frac1{e^{\beta\hbar\omega}-1}$.

Internal energy

$$
\begin{aligned} U&=U_0+U_{ph}=U_0+\int_0^{\omega_D}\hbar\omega\,g(\omega)\,\mathrm{d}\omega\,\frac1{e^{\beta\hbar\omega}-1} =U_0+\frac{9N}{\omega_D^3}\int_0^{\omega_D}\frac{\hbar\omega^3\mathrm{d}\omega}{e^{\beta\hbar\omega}-1}\\ &=U_0+\frac{9N}{\hbar^3\omega_D^3}\beta^{-4}\int_0^{\beta\hbar\omega_D}\frac{x^3\mathrm{d}x}{e^x-1}. \end{aligned}
$$

Specific heat ($\beta=\frac1{kT}$, $\frac{\partial\beta}{\partial T}=-\frac1{kT^2}=-\frac k{(kT)^2}=-\beta^2k$):

$$
C_V=\Big(\frac{\partial U}{\partial T}\Big)_V=\frac{9Nk}{\omega_D^3}\beta^2\int_0^{\omega_D}\frac{\hbar^2\omega^4\mathrm{d}\omega}{(e^{\beta\hbar\omega}-1)^2}e^{\beta\hbar\omega} =3Nk\frac3{y_D^3}\int_0^{y_D}\mathrm{d}x\,\frac{x^4e^x}{(e^x-1)^2}.
$$

Debye temperature $\theta_D=\dfrac{\hbar\omega_D}k\sim200\,\text{K}$ ($10^2\sim10^3\,\text{K}$).

$$
\int_0^{y_D}\frac{x^4e^x\mathrm{d}x}{(e^x-1)^2}=-\int x^4\,\mathrm{d}\Big(\frac1{e^x-1}\Big)=-\frac{y_D^4}{e^{y_D}-1}+\int_0^{y_D}\frac{4x^3\mathrm{d}x}{e^x-1},
$$

> **[Debye specific heat]**
> 
> $$C_V=3Nk_B\Big[4D(y_D)-\frac{3y_D}{e^{y_D}-1}\Big],\qquad D(y_D)=\frac3{y_D^3}\int_0^{y_D}\mathrm{d}x\,\frac{x^3}{e^x-1}.$$
>

Internal energy

$$
U=U_0+\frac{9N\hbar}{\omega_D^3}\int_0^{\omega_D}\omega^3\mathrm{d}\omega\,\big(e^{\beta\hbar\omega}-1\big)^{-1}=U_0+3NkT\,D(y_D).
$$

Two limits:

- High temperature $y_D=\dfrac{\theta_D}T\ll1$: $D(y_D)\to1$, $\dfrac{3y_D}{e^{y_D}-1}\to3$, $C_V\to3Nk$;

- Low temperature $y_D\gg1$: $D(y_D)\to\dfrac3{y_D^3}\Gamma(4)\zeta(4)=\dfrac{\pi^4}{5y_D^3}$, $\dfrac{3y_D}{e^{y_D}-1}\to0$,

$$
C_V\to3Nk_B\frac{4\pi^4}{5y_D^3}=\frac{12\pi^4}5Nk_B\Big(\frac T{\theta_D}\Big)^3 .
$$

1.  Atoms in a solid interact strongly, so the statistics of nearly independent particles cannot be applied directly; the harmonic approximation holds when $T$ is small.

2.  Phonons are **quasiparticles** (with a specific dispersion relation) and exist only in solids.

3.  Specific heat of real solids: Debye $\to$ intermolecular vibrations, **acoustic frequencies**; Einstein $\to$ intramolecular vibrations, **optical frequencies**.

### Fermi Statistics

$$
g(\varepsilon)\,\mathrm{d}\varepsilon=g_s\frac{2\pi V}{h^3}(2m)^{3/2}\sqrt\varepsilon\,\mathrm{d}\varepsilon .
$$

**Fermi gas at zero temperature.**

$$
N=\int_0^{E_F}g(\varepsilon)\,\mathrm{d}\varepsilon=\frac23g_s\frac{2\pi V}{h^3}(2m)^{3/2}E_F^{3/2},\qquad \varepsilon_F=\Big(\frac{3h^3n}{4g_s\pi(2m)^{3/2}}\Big)^{2/3}=\frac{h^2}{2m}\Big(\frac{3n}{4g_s\pi}\Big)^{2/3},
$$

$$
U_0=\int_0^{E_F}\varepsilon g(\varepsilon)\,\mathrm{d}\varepsilon=\frac25g_s\frac{2\pi V}{h^3}(2m)^{3/2}E_F^{5/2}=\frac35NE_F,
$$

Mean energy:

$$
\bar\varepsilon_0=\frac35E_F,\qquad E_F=\tfrac12mv_F^2,\qquad v_F\sim10^6\,\text{m/s},\quad\varepsilon_F\sim1\,\text{eV},
$$

$$
F=U-TS,\quad F_0=U_0;\qquad p_0=-\Big(\frac{\partial F}{\partial V}\Big)_T=-\frac{\partial U_0}{\partial V}=-\frac{\mathrm{d}\varepsilon_F}{\mathrm{d}V}\frac{\mathrm{d}U_0}{\mathrm{d}\varepsilon_F}=\frac{2U_0}{3V},\qquad p_0\sim10^4\,\text{atm},
$$

$$
S=k\ln\Omega_F=0 .
$$

**Low-temperature case.**

$$
N=\int g(\varepsilon)\,\mathrm{d}\varepsilon\,\frac1{e^{\beta(\varepsilon-\mu)}+1}=CV\int_0^\infty\frac{\sqrt\varepsilon\,\mathrm{d}\varepsilon}{e^{\beta(\varepsilon-\mu)}+1},\qquad C=g_s\frac{2\pi(2m)^{3/2}}{h^3},
$$

$$
U=\int g(\varepsilon)\,\varepsilon\,\mathrm{d}\varepsilon\,\frac1{e^{\beta(\varepsilon-\mu)}+1}=CV\int_0^\infty\frac{\varepsilon^{3/2}\mathrm{d}\varepsilon}{e^{\beta(\varepsilon-\mu)}+1}.
$$

Since $f(\varepsilon)$ is very close to a step function, integrate by parts:

$$
\int_0^\infty\varepsilon^l\mathrm{d}\varepsilon\,f(\varepsilon)=\frac1{l+1}\varepsilon^{l+1}f(\varepsilon)\Big|_0^\infty-\int_0^\infty\frac{\varepsilon^{l+1}}{l+1}\frac{\mathrm{d}f}{\mathrm{d}\varepsilon}\mathrm{d}\varepsilon \approx\int_0^\infty\frac{\varepsilon^{l+1}}{l+1}\,{\delta(\varepsilon-\mu)}\,\mathrm{d}\varepsilon .
$$

Expand $\frac{\varepsilon^{l+1}}{l+1}$ around $\mu$ (exact equality):

$$
v(\varepsilon)=\frac{\varepsilon^{l+1}}{l+1},\qquad \int_0^\infty\varepsilon^l\mathrm{d}\varepsilon\,f(\varepsilon)=-\sum_{n=0}^\infty\frac{v^{(n)}(\mu)}{n!}\int_0^\infty f'(\varepsilon)(\varepsilon-\mu)^n\mathrm{d}\varepsilon .
$$

$$
\eta=\beta(\varepsilon-\mu),\qquad f(\varepsilon)=\frac1{e^\eta+1},\qquad f'(\varepsilon)=-\beta\frac{e^\eta}{(e^\eta+1)^2},
$$

$$
\int_0^\infty f'(\varepsilon)(\varepsilon-\mu)^n\mathrm{d}\varepsilon=\beta^{-n}\int_{{-\beta\mu}}^\infty-\frac{e^\eta\eta^n}{(e^\eta+1)^2}\mathrm{d}\eta .
$$

Hence ($v(\varepsilon)=\frac{\varepsilon^{l+1}}{l+1}$, $v^{(1)}(\varepsilon)=\varepsilon^l$, $v^{(2)}(\varepsilon)=l\varepsilon^{l-1}$)

$$
\int_0^\infty\varepsilon^l\mathrm{d}\varepsilon\,f(\varepsilon)=\sum_{n=0}^\infty\frac{v^{(n)}(\mu)}{n!}\beta^{-n}\int_{-\infty}^\infty\frac{e^\eta\eta^n\mathrm{d}\eta}{(e^\eta+1)^2} \approx\Big(\frac{\mu^{l+1}}{l+1}\times1+\frac{l\mu^{l-1}}{2!}\beta^{-2}\times\frac{\pi^2}3+\cdots\Big).
$$

At low temperature the lower integration limit $-\beta\mu\to-\infty$; only the even terms are nonzero.

Hence

$$
\begin{aligned} N&=CV\int_0^\infty\varepsilon^{1/2}\mathrm{d}\varepsilon\,f(\varepsilon)=CV\times\Big(\frac23\mu^{3/2}+\frac14\mu^{-1/2}(kT)^2\times\frac{\pi^2}3+\cdots\Big)\\ &=\frac23CV\mu^{3/2}\Big(1+\frac{\pi^2}8\Big(\frac{kT}\mu\Big)^2+\cdots\Big). \end{aligned}
$$

Then

> **[Low-temperature chemical potential]**
> 
> $$\mu=\Big(\frac{3n}{2C}\Big)^{2/3}\Big(1+\frac{\pi^2}8\Big(\frac{kT}\mu\Big)^2+\cdots\Big)^{-2/3}\approx E_F\Big(1-\frac{\pi^2}{12}\Big(\frac{kT}{E_F}\Big)^2+\cdots\Big).$$
>

$$
\begin{aligned} U&=CV\int_0^\infty\varepsilon^{3/2}f(\varepsilon)\,\mathrm{d}\varepsilon=CV\sum_{n=0}^\infty\frac{v^{(n)}(\mu)}{n!}\beta^{-n}\int_{-\infty}^{+\infty}\frac{e^\eta\eta^n\mathrm{d}\eta}{(e^\eta+1)^2}\\ &=CV\Big(\frac25\mu^{5/2}+\frac{\frac32\mu^{1/2}}{2!}\beta^{-2}\frac{\pi^2}3+\cdots\Big)\\ &=\frac25CV\mu^{5/2}\Big(1+\frac58\pi^2\Big(\frac{kT}\mu\Big)^2+\cdots\Big)\\ &=\frac25CVE_F^{5/2}\Big(1-\frac{\pi^2}{12}\Big(\frac{kT}{E_F}\Big)^2+\cdots\Big)^{5/2}\Big(1+\frac58\pi^2\Big(\frac{kT}{E_F}\Big)^2\Big(1-\frac{\pi^2}{12}\Big(\frac{kT}{E_F}\Big)^2+\cdots\Big)^{-2}+\cdots\Big)\\ &=\frac25CVE_F^{5/2}\Big(1+\Big(-\frac5{24}\pi^2+\frac58\pi^2\Big)\Big(\frac{kT}{E_F}\Big)^2+\cdots\Big)\\ &=\frac25CVE_F^{5/2}\Big(1+\frac5{12}\pi^2\Big(\frac{kT}{E_F}\Big)^2\Big), \end{aligned}
$$

> **[Specific heat of the electron gas: linear heat capacity]**
> 
> $$C_V=\frac{\partial U}{\partial T}=\frac25CVE_F^{5/2}\times\frac56\pi^2\Big(\frac{kT}{E_F}\Big)^2\frac1T=\frac{\pi^2}2Nk\Big(\frac{kT}{\mu_0}\Big).$$
>

$$
\ln\Xi=\sum_ig_i\ln\big(1+e^{-\alpha-\beta\varepsilon_i}\big)=\int_0^\infty g(\varepsilon)\,\mathrm{d}\varepsilon\,\ln\big(1+e^{-\alpha-\beta\varepsilon}\big)=\beta^{-3/2}\times\cdots
$$

$\Rightarrow\ln\Xi=\frac23\beta U$: $-\frac{\partial}{\partial\beta}\ln\Xi=U=\frac32\frac{\ln\Xi}\beta$.

$$
\ln\Xi=\frac23\beta U=\frac4{15}CV\beta\mu^{5/2}\Big(1+\frac{5\pi^2}8\Big(\frac{kT}\mu\Big)^2+\cdots\Big),
$$

Pressure

$$
\begin{aligned} p&=\frac1\beta\frac{\partial}{\partial V}\ln\Xi=\frac4{15}C\mu^{5/2}\Big(1+\frac{5\pi^2}8\Big(\frac{kT}\mu\Big)^2+\cdots\Big)\\ &=\frac4{15}CE_F^{5/2}\Big(1-\frac{\pi^2}{12}\Big(\frac{kT}{E_F}\Big)^2+\cdots\Big)^{5/2}\Big(1+\frac{5\pi^2}8\Big(\frac{kT}\mu\Big)^2+\cdots\Big)\\ &=p_0\Big(1+\Big(-\frac5{24}\pi^2+\frac{5\pi^2}8\Big)\Big(\frac T{T_F}\Big)^2+\cdots\Big)=p_0\Big(1+\frac5{12}\pi^2\Big(\frac T{T_F}\Big)^2+\cdots\Big), \end{aligned}
$$

$$
S=k\Big(\ln\Xi-\alpha\frac{\partial}{\partial\alpha}\ln\Xi-\beta\frac{\partial}{\partial\beta}\ln\Xi\Big),\qquad G=U+pV-TS=N\mu,
$$

Free energy and entropy:

$$
F=U-TS=\underline{N\mu-pV},\qquad S=-\Big(\frac{\partial F}{\partial T}\Big)_{V,N}=\ \cdots
$$

**Change of the chemical potential.**

- $T=0$: $\mu=\mu_0>0$;

- $T>0$ increasing: $\mu$ decreases, $\propto(T/T_F)^2$;

- $T\gg T_F$: $\mu<0$.

**Heat capacity of metals.**

$$
C_V\ \begin{cases}\sim\alpha T+\beta T^3 & \text{low temperature}\\ \sim Nk_B & \text{high temperature}\end{cases}\qquad \frac CT\sim T^2
$$

$$
C_V^e=\frac32Nk\Big(\frac{\pi^2}3\frac T{T_F}\Big),\qquad C_V^v=3Nk\frac{4\pi^4}5\Big(\frac T{\theta_D}\Big)^3,\qquad \text{Cu: }\theta_D=300\,\text{K},\ T_F=8\times10^4\,\text{K}.
$$

### Relativistic Electron Gas

$\varepsilon=cp$, then

$$
g(\varepsilon)\,\mathrm{d}\varepsilon=g_s\int_{\mathrm{d}\varepsilon}\frac{\mathrm{d}\omega}{h^3}=2\cdot\frac V{h^3}4\pi p^2\mathrm{d}p=\frac{8\pi V}{h^3c^3}\varepsilon^2\mathrm{d}\varepsilon,
$$

$$
N=\int_0^{\varepsilon_F}g(\varepsilon)\,\mathrm{d}\varepsilon=\frac{8\pi V}{(hc)^3}\frac13\varepsilon_F^3\ \Rightarrow\ \Big(\frac{3n(hc)^3}{8\pi}\Big)^{1/3}=\varepsilon_F=\Big(\frac{3n}{8\pi}\Big)^{1/3}hc .
$$

**Low-temperature case.**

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

Specific heat

$$
C_V=N\pi^2k\Big(\frac{kT}{\mu_0}\Big).
$$

## 2.4　Continuous Form of the Canonical Ensemble

(Previously we studied large numbers of nearly independent subsystems.)

Quasi-continuous energy:

$$
\prod_i(\mathrm{d}q_i\,\mathrm{d}p_i)\ \text{number of states within}=\frac1{h^f}\prod_i(\mathrm{d}p_i\,\mathrm{d}q_i),
$$

$$
\text{probability of the system being in}\ \prod_i(\mathrm{d}q_i\,\mathrm{d}p_i)\ \text{}=\rho(q,p)\prod_i(\mathrm{d}p_i\,\mathrm{d}q_i)=\underbrace{Z^{-1}e^{-\beta E(q,p,y)}}_{\text{canonical ensemble}}\prod_i(\mathrm{d}p_i\,\mathrm{d}q_i).
$$

The energy of the states can now be distributed; **the grand canonical ensemble goes further and lets the particle number be distributed as well.**

![Figure 6](/posts/statistical-mechanics-crash-notes/fig_6.png)

**Distribution over energy.**

$$
\Omega(E)=\int_{H\le E}\prod_i\mathrm{d}p_i\,\mathrm{d}q_i\qquad\text{(phase volume)},
$$

Accounting for indistinguishability:

$$
\Omega(E)=\frac1{N!}\frac1{h^f}\int_{H\le E}\prod_i\mathrm{d}p_i\,\mathrm{d}q_i\qquad\text{(number of states contained)},\qquad\text{{for the system as a whole}}.
$$

Number of states and probability in $E\sim E+\mathrm{d}E$:

$$
\Gamma(E)\,\mathrm{d}E=\mathrm{d}\Omega(E)=\underbrace{\frac1{N!}\frac1{h^f}\Omega'(E)}_{\text{plays the role of a degeneracy}},\qquad \rho(E)\,\mathrm{d}E=Z^{-1}\exp(-\beta E)\,\Gamma(E)\,\mathrm{d}E .
$$

**Most probable energy distribution.**

$$
\rho(E)\propto\exp(-\beta E)\,\Gamma(E)
$$

Generally very sharp as $N\to\infty$.

![Figure 7](/posts/statistical-mechanics-crash-notes/fig_7.png)

## 2.5　Real Gases

$$
E=\underbrace{E_{(t)}}_{\text{molecular translation}}+\underbrace{E_{(i)}}_{\text{molecular internal}}+\underbrace{\Phi}_{\text{intermolecular potential}},
$$

$$
Z=\sum\rho=\frac1{N!h^{3N}}\underbrace{\int\prod_{i=1}^{3N}\mathrm{d}p_i\,\exp(-\beta E_{(t)})}_{\text{independent of }V\text{}}\ \underbrace{\int\prod_{i=1}^{3N}\mathrm{d}q_i\,\exp(-\beta\Phi)}_{\text{no longer }V^N\text{}}\cdot\underbrace{Z_{(i)}}_{\text{internal degrees of freedom}}.
$$

The equation of state is then

$$
p=\frac1\beta\frac{\partial}{\partial V}\ln Z=\frac1\beta\frac{\partial}{\partial V}\ln Q,\qquad Q=\int\prod_{i=1}^{3N}\mathrm{d}q_i\,\exp(-\beta\Phi) .
$$

**Two-body interaction**:

$$
\Phi=\sum_{i< j}\phi(r_{ij})\ \to\ \exp(-\beta\Phi)=\prod_{i< j}\exp(-\beta\phi_{ij}),
$$

$$
f_{ij}\equiv f(r_{ij})=\exp(-\beta\phi_{ij})-1\ \to\ \begin{cases}0,& r_{ij}\to\infty\\ -1,& r_{ij}\to0\end{cases}
$$

Hence $\exp(-\beta\Phi)=\prod_{i< j}(1+f_{ij})$. **Generally $r\to\infty$, so $f_{ij}$ can be treated as a small quantity and expanded.**

![Figure 8](/posts/statistical-mechanics-crash-notes/fig_8.png)

$$
\begin{aligned} Q&=\int\prod_{i=1}^{3N}\mathrm{d}q_i\prod_{i< j}(1+f_{ij}) =\int\prod_{i=1}^{3N}\mathrm{d}q_i\Big(1+\sum_{i< j}f_{ij}+\frac12\sum_{i< j}\sum_{i'< j'}f_{ij}f_{i'j'}+\cdots\Big)\\ &=V^N+\frac12N(N-1)V^{N-2}\int\mathrm{d}\vec{r}_1\,\mathrm{d}\vec{r}_2\,f(r_{12}). \end{aligned}
$$

Introduce the center-of-mass coordinate $\vec{R}$ and the relative coordinate $\vec{r}=\vec{r}_{ij}$: $\int\mathrm{d}\vec{r}_1\,\mathrm{d}\vec{r}_2\,f(r_{12})=\int\mathrm{d}\vec{R}\,\mathrm{d}\vec{r}\,f(\vec{r})$, $\int\mathrm{d}\vec{R}\to V$; 3D: $\int\mathrm{d}\vec{r}\,f(\vec{r})=\int_0^\infty4\pi r^2\mathrm{d}r\,f(r)$.

Hence

$$
Q=V^N+\frac12N(N-1)V^{N-1}\underbrace{\int_0^\infty\mathrm{d}r\,4\pi r^2\big(e^{-\beta\phi(r)}-1\big)}_{\equiv\,-2a_2(T)},\qquad\text{}a_2\text{: second virial coefficient},
$$

$$
Q=V^N\Big(1-\frac{N^2}Va_2(T)\Big),\qquad \ln Q=N\ln V+\ln\Big(1-\frac{N^2}Va_2(T)\Big)\approx N\ln V-\frac{N^2}Va_2(T) .
$$

Hence

$$
p=\frac1\beta\frac{\partial}{\partial V}\ln Q=\frac1\beta\Big[\frac NV+\frac{N^2}{V^2}a_2(T)\Big],\qquad \frac{pv}{kT}=1+\frac{a_2(T)}v .
$$

$$
a_2(T)=-\frac12\int_0^\infty4\pi r^2\mathrm{d}r\,\big[e^{-\beta\phi(r)}-1\big]
$$

$$
=\underbrace{-\frac12\int_0^{r_0}4\pi r^2\mathrm{d}r\,(-1)}_{b}\ \underbrace{-\frac12\int_{r_0}^\infty4\pi r^2\big(e^{\beta\phi_0(r_0/r)^n}-1\big)}_{-a(T)/kT}
$$

![Figure 9](/posts/statistical-mechanics-crash-notes/fig_9.png)

$$
{\frac{pv}{kT}=1+\frac bv-\frac{a(T)}{kTv}\approx\frac1{1-\frac bv}-\frac{a(T)}{kTv}},
$$

$$
\Big(\frac{pv}{kT}+\frac{a(T)}{kTv}\Big)=\frac1{1-\frac bv},
$$

> **[van der Waals equation]**
> 
> $$\Big(p+\frac{a(T)}{v^2}\Big)(v-b)=kT$$
>

## 2.6　Generalized Equipartition Theorem

(Under the approximation that the energy is quasi-continuous.)

> **[Generalized equipartition theorem]**
>
> Let $\xi$ be one of the generalized coordinates or generalized momenta in $E(p,q,y)$, such that as $\xi\to\pm\infty$ (the integration limits), $E\to\infty$. Then
> 
> $$\overline{\xi_i\frac{\partial E}{\partial\xi_i}}=kT .$$
>

$$
\overline{\xi\frac{\partial E}{\partial\xi}}=\frac{\int\prod(\mathrm{d}q_i\,\mathrm{d}p_i)\,\xi\frac{\partial E}{\partial\xi}\exp(-\beta E)}{\int\prod(\mathrm{d}q_i\,\mathrm{d}p_i)\exp(-\beta E)},
$$

$$
\text{numerator}=\int\Big(\prod_{i\neq\xi}\mathrm{d}q_i\,\mathrm{d}p_i\Big)\int\mathrm{d}\xi\,\xi\frac{\partial E}{\partial\xi}\exp(-\beta E),
$$

$\displaystyle\int\mathrm{d}\xi\,\xi\frac{\partial E}{\partial\xi}e^{-\beta E}=-\frac1\beta\int\xi\,\mathrm{d}\big(e^{-\beta E}\big)=-\frac1\beta\Big(\xi e^{-\beta E}\Big|-\int e^{-\beta E}\mathrm{d}\xi\Big)$,

$$
\overline{\xi\frac{\partial E}{\partial\xi}}=\frac1\beta=kT .
$$

## 2.7　Applications of the Grand Canonical Ensemble

$$
\Xi(\alpha,\beta,V)=\sum_Nq^NZ_N(\beta,N),\qquad q=e^{-\alpha},\qquad \underbrace{Z_N=\frac1{N!}z^N}_{\text{classical ideal gas}} .
$$

For the classical ideal gas:

$$
\Xi=\sum_Nq^N\frac1{N!}z^N=e^{qz},\qquad z=\frac V{h^3}\int\mathrm{d}^3p\,e^{-\beta\varepsilon(p)}=\frac V{h^3}\int\mathrm{d}^3p\,e^{-\beta\frac{p^2}{2m}}=\frac V{h^3}\Big(\frac{2\pi m}\beta\Big)^{3/2}.
$$

Hence

$$
\begin{gathered} \bar N=-\frac{\partial}{\partial\alpha}\ln\Xi=-\frac{\partial}{\partial\alpha}\Big(e^{-\alpha}\frac V{h^3}\Big(\frac{2\pi m}\beta\Big)^{3/2}\Big)=\ln\Xi,\\ E=-\frac{\partial}{\partial\beta}\ln\Xi=\frac32\frac1\beta\ln\Xi=\frac32\bar NkT,\qquad J=-kT\ln\Xi . \end{gathered}
$$

Entropy:

$$
\begin{aligned} S&=k\Big(\ln\Xi-\alpha\frac{\partial}{\partial\alpha}\ln\Xi-\beta\frac{\partial}{\partial\beta}\ln\Xi\Big)=k(N+\alpha N+\beta E)\\ &=k\Big(N+\alpha N+\frac32N\Big)=\frac52Nk-Nk\ln e^{-\alpha}. \end{aligned}
$$

**Ideal solid** (distinguishable oscillators). Now $Z_N=z^N$,

$$
\Xi=\sum_Nq^Nz^N=\frac1{1-qz},\qquad z=\Big(\frac{e^{-\frac12\beta h\nu}}{1-e^{-\beta h\nu}}\Big)^3,
$$

Then

$$
\bar N=-\frac{\partial}{\partial\alpha}\ln\Xi=\frac{\partial}{\partial\alpha}\ln(1-e^{-\alpha}z)=\frac{ze^{-\alpha}}{1-e^{-\alpha}z}=\frac1{\frac{e^\alpha}z-1},
$$

and

$$
\bar E=-\frac{\partial\ln\Xi}{\partial\beta}=\frac{\partial}{\partial\beta}\ln\Big(1-e^{-\alpha}\Big(\frac{e^{-\frac12\beta h\nu}}{1-e^{-\beta h\nu}}\Big)^3\Big).
$$

## 2.8　Adsorption of Gases

Gas molecules follow the semiclassical distribution of identical particles:

$$
Z=\frac1{N!}z^N,\qquad z=V\Big(\frac{2\pi m}{\beta h^2}\Big)^{3/2}.
$$

Hence

$$
\begin{aligned} F&=-kT\ln Z=(U-TS)=-\frac{\partial}{\partial\beta}\ln Z-kT\Big(\ln Z-\beta\frac{\partial}{\partial\beta}\ln Z\Big)=-kT\ln Z\\ &=-kT\big(N\ln z-N(\ln N-1)\big), \end{aligned}
$$

$$
\mathrm{d}F=-S\mathrm{d}T-p\mathrm{d}V+\mu\mathrm{d}N,
$$

$$
\mu=\Big(\frac{\partial F}{\partial N}\Big)_{T,V}=-kT(\ln z-\ln N)=-kT\ln\frac zN,\qquad p=-\Big(\frac{\partial F}{\partial V}\Big)_{T,N}=NkT\frac{\partial}{\partial V}\ln z=\frac{NkT}V .
$$

**Adsorbed molecules.**

$$
z=\sum_i\Omega_ie^{-\beta E_i},\qquad E_i=\varepsilon_{i_1}^{(1)}+\cdots+\varepsilon_{i_n}^{(n)}-N\varepsilon_0,\qquad \Omega_i=\frac{N_0!}{N!(N_0-N)!}\cdot\underbrace{\omega_{i_1}^{(1)}\omega_{i_2}^{(2)}\cdots\omega_{i_n}^{(n)}}_{\text{internal degrees of freedom}} .
$$

$N_0$ distinguishable sites are occupied by $N$ indistinguishable molecules.

![Figure 10](/posts/statistical-mechanics-crash-notes/fig_10.png)

$$
\begin{aligned} Z&=\frac{N_0!}{N!(N_0-N)!}\Big(\sum_i\omega_{i_1}^{(1)}e^{-\beta\varepsilon_{i_1}^{(1)}}\Big)^Ne^{N\beta\varepsilon_0}=\frac{N_0!}{N!(N_0-N)!}z_v^Ne^{N\beta\varepsilon_0},\\ \Xi&=\sum_Nq^NZ_N=\sum_Ne^{-\alpha N}\frac{N_0!}{N!(N_0-N)!}z_v^Ne^{\beta\varepsilon_0N}=\big(1+z_ve^{-\alpha}e^{\beta\varepsilon_0}\big)^{N_0},\\ \bar N&=-\frac{\partial}{\partial\alpha}\ln\Xi=N_0\frac1{1+z_v^{-1}e^\alpha e^{-\beta\varepsilon_0}} . \end{aligned}
$$

Gas: $e^\alpha=\dfrac zN$, $\dfrac{\mu'}{kT}=-\ln\dfrac z{N_{\text{gas}}}$. $\mu=\mu'$ $\Rightarrow$

> **[Adsorption fraction]**
> 
> $$\theta=\frac{\bar N}{N_0}=\frac1{1+z_v^{-1}e^\alpha e^{-\beta\varepsilon_0}} =\frac{\frac{NkT}V}{\frac{NkT}V+\frac zVe^{-\beta\varepsilon_0}z_v^{-1}kT} =\frac p{p+\big(\frac{2\pi m}{\beta h^2}\big)^{3/2}e^{-\beta\varepsilon_0}\frac{kT}{z_v}}$$
>

$\theta\ll1$

## 2.9　Theory of Phase Transitions

- **Multiphase system**: consists of $n$ parts, each with uniform physical properties; each uniform part is called a **phase**.

- Single-component multiphase system: <u>the same chemical composition</u>, but made of <u>different phases</u>.

- Systems with variable particle number: open systems. $k$ components with particle numbers $N_1,\dots,N_k$ (**chemical parameters**).

$G$ is extensive $\Rightarrow$ $G(T,p,\lambda\{N_i\})=\lambda G(T,p,\{N_i\})$,

$$
G=\sum_{i=1}^kN_i\Big(\frac{\partial G}{\partial N_i}\Big)_{T,p,N_{j\neq i}}=\sum_{i=1}^kN_i\mu_i .
$$

**Molar Gibbs function**: $G(T,p,n)=nG_m(T,p)$, $G_m=\Big(\dfrac{\partial G}{\partial n}\Big)_{T,p}=\mu_m=g$, $\mu_m=N_A\mu$.

$$
\mathrm{d}G=-S\mathrm{d}T+V\mathrm{d}p+\sum_i\mu_{m,i}\mathrm{d}n_i .
$$

**Partial molar thermodynamic functions.** Volume, energy and entropy are extensive, i.e. homogeneous functions of degree one in the amounts of substance of the components:

$$
\begin{gathered} V=\sum n_i\Big(\frac{\partial V}{\partial n_i}\Big)_{T,p,n_{j\neq i}}\equiv\sum n_iv_i\quad\text{($v_i$: partial molar volume of component $i$)},\\ U=\sum_in_iu_i,\qquad S=\sum_in_is_i . \end{gathered}
$$

### Equilibrium Conditions for a Single-Component Multiphase System

Isolated system, two phases $\alpha$ and $\beta$:

$$
U_\alpha+U_\beta=\text{const.}\ \to\ \delta U_\alpha+\delta U_\beta=0,\qquad V_\alpha+V_\beta=\text{const.},\qquad N_\alpha+N_\beta=\text{const.}.
$$

At equilibrium $S$ is extremal: $\underline{\delta S=\delta S_\alpha+\delta S_\beta=0}$ (equilibrium condition for an isolated system).

$$
\delta S_\alpha=\frac1{T_\alpha}(\delta U_\alpha+p_\alpha\delta V_\alpha-\mu_\alpha\delta N_\alpha),
$$

Hence

$$
\delta S=\delta U_\alpha\Big(\frac1{T_\alpha}-\frac1{T_\beta}\Big)+\delta V_\alpha\Big(\frac{p_\alpha}{T_\alpha}-\frac{p_\beta}{T_\beta}\Big)-\delta N_\alpha\Big(\frac{\mu_\alpha}{T_\alpha}-\frac{\mu_\beta}{T_\beta}\Big).
$$

> **[Equilibrium conditions]**
>
> $T_\alpha=T_\beta$; thermal equilibrium condition.
>
> $p_\alpha=p_\beta$; mechanical equilibrium condition.
>
> $\mu_\alpha=\mu_\beta$; chemical equilibrium condition.

### Equilibrium Conditions for a Multi-Component Multiphase System

$k$: total number of components; $A_i$: molecular formula of component $i$; $\nu_i$: coefficient of component $i$.

Without chemical reactions:

$$
T_1=T_2=\cdots=T_\varphi,\qquad p_1=p_2=\cdots=p_\varphi,\qquad \mu_1^{(i)}=\mu_2^{(i)}=\cdots=\mu_\varphi^{(i)}\quad(i=1,2,\dots,k).
$$

With chemical reactions, e.g. $2\text{H}_2+\text{O}_2=2\text{H}_2\text{O}$:

$$
2\text{H}_2\text{O}-2\text{H}_2-\text{O}_2=0,\qquad \sum_i^k\nu_iA_i=0 .
$$

**In a reaction, each component changes in the proportion given by the reaction equation**: $\delta N_i=\nu_i\delta n$.

At constant temperature and pressure the Gibbs function is minimal, $\delta G=0$:

$$
\delta G=-S\delta T+V\delta p+\sum_i\mu_i\delta N_i=\sum_i\mu_i\delta N_i=\delta n\sum_i\nu_i\mu_i .
$$

> **[Chemical equilibrium]**
> 
> $$\sum_i\nu_i\mu_i=0\qquad\text{({equilibrium condition between different components})}$$
>

Between different phases of the same component: $\mu_1^{(i)}=\mu_2^{(i)}=\cdots$.

### Equilibrium Conditions at a Phase Transition

- Two-phase equilibrium: $\mu^{\mathrm I}(T,Y)=\mu^{\mathrm{II}}(T,Y)\ \to\ Y=Y(T)$;

- Three-phase equilibrium $\to$ triple point. (The number of external parameters is 1.)

### Gibbs Phase Rule

The case of $k$ components and $\varphi$ coexisting phases. Equilibrium conditions:

$$
\begin{gathered} T_1=T_2=\cdots=T_\varphi,\qquad p_1=p_2=\cdots=p_\varphi,\\ \mu_1^{(i)}=\mu_2^{(i)}=\cdots=\mu_\varphi^{(i)}\quad(i=1,2,\dots,k),\qquad \sum x_i=\sum\frac{N_i}N=1. \end{gathered}
$$

> **[Gibbs phase rule]**
> 
> $$\text{number of independent variables}\ f=\underbrace{(k+1)\varphi}_{\text{number of variables}}-\underbrace{(k+2)(\varphi-1)}_{\text{number of equations}}=k+2-\varphi,\qquad \varphi\le k+2 .$$
>

**($k+1$: a single-component system has only $p,T$.)**

## 2.10　Landau Theory of Phase Transitions

**Order parameter**: zero in the disordered phase; nonzero in the ordered phase, with broken symmetry.

**Classification of phase transitions.**

$$
G=U-TS-Yy=\sum_i\mu_iN_i,\qquad \mathrm{d}G=-S\mathrm{d}T-y\mathrm{d}Y+\sum\mu_i\mathrm{d}N_i .
$$

A process at fixed $Y,T$ (isothermal, isobaric): $\mathrm{d}G=\sum\mu_i\mathrm{d}N_i$, so the $\mu_i$ must be equal.

But there is no restriction on the derivatives

$$
y=-\Big(\frac{\partial G}{\partial Y}\Big)_{T,\{n_i\}},\qquad S=-\Big(\frac{\partial G}{\partial T}\Big)_{y,\{n_i\}}
$$

whatsoever.

- First derivatives $\big(\frac{\partial G}{\partial Y}\big)$, $\big(\frac{\partial G}{\partial T}\big)$ discontinuous at the transition point: **$y,S$ discontinuous, first-order transition**;

- Second derivatives: **second-order transition**.

**First-order transitions of pVT systems.** The latent heat $\Delta H=T\Delta S$ is nonzero.

![Figure 11](/posts/statistical-mechanics-crash-notes/fig_11.png)

**Second-order transition** (superconducting–normal transition):

$$
\frac{C_p}T=\Big(\frac{\partial S}{\partial T}\Big)_p,
$$

so the heat capacity can be discontinuous.

### Critical Phenomena and Critical Exponents

- **Critical point**: the transition point of a continuous phase transition, with critical temperature $T_c$.

- **Critical phenomena**: the statistical-thermodynamic behavior of matter in the neighborhood of the critical point of a continuous transition.

- **Critical exponents describe the singularities in critical phenomena.**

Critical exponents:

$$
\text{susceptibility}\quad \chi_T\equiv-\Big(\frac{\partial^2G}{\partial H^2}\Big)_T=\begin{cases}C\big(\frac T{T_c}-1\big)^{-\gamma}, & T>T_c\\[2pt] C'\big(1-\frac T{T_c}\big)^{-\gamma'}, & T< T_c\end{cases}
$$

$$
\text{specific heat}\quad C_H\equiv-T\Big(\frac{\partial^2G}{\partial T^2}\Big)_H=\begin{cases}A\big(\frac T{T_c}-1\big)^{-\alpha}, & T>T_c\\[2pt] A'\big(1-\frac T{T_c}\big)^{-\alpha'}, & T< T_c\end{cases}
$$

**$\alpha\to$ specific heat (peak); $\gamma\to$ susceptibility (peak); $\beta\to$ magnetization; $\delta\to$ equation of state at the critical point $M=DH^{1/\delta}$.**

$$
\text{magnetization}\quad M_s=B\Big(1-\frac T{T_c}\Big)^\beta,\qquad \text{equation of state}\quad M=DH^{1/\delta}\quad(T=T_c).
$$

**Correlation function.** $m$: order-parameter density.

$$
\Gamma(\vec{r})=\langle m(\vec{r})m(0)\rangle-\langle m(\vec{r})\rangle\langle m(\vec{0})\rangle\qquad\text{(describes the spatial correlation of the order parameter)},
$$

$$
\Gamma(r)\sim r^{-p}e^{-r/\xi},\qquad p=d-2+\eta\quad\text{{($\eta$ describes the correlation behavior at $r\sim0$)}},
$$

$$
\xi=\begin{cases}\xi\big(T/T_c-1\big)^{-\nu}\\[2pt] \xi'\big(1-\frac T{T_c}\big)^{-\nu'}\end{cases}\qquad\text{{$\xi$ diverges near the critical point; $\nu$ describes the peak behavior of $\xi$.}}
$$

> **[Scaling laws]**
>
> **Of the 6 critical exponents only 2 are independent (they also depend on the dimension $d$).**
> 
> $$\gamma=\nu(2-\eta),\qquad \alpha+2\beta+\gamma=2,\qquad \gamma=\beta(\delta-1),\qquad \nu d=2-\alpha .$$
>

### Landau Theory

(Mean-field theory, neglecting fluctuations of $m$.)

Near the critical point the order parameter is small:

$$
F(T)=F_0(T)+\frac12a(T)m^2+\frac14b(T)m^4 .
$$

At equilibrium $F(T)$ is minimal:

$$
\underbrace{m=0}_{\text{disordered state}},\qquad \underbrace{m=\pm\sqrt{\frac{-a(T)}b}}_{\text{ordered state}}
$$

**$T$ decreases; at $T=T_c$, $a(T)=0$.**

![Figure 12](/posts/statistical-mechanics-crash-notes/fig_12.png)

### Critical Exponents of Landau Theory

If $a(T)=a_0\Big(\dfrac{T-T_c}{T_c}\Big)\equiv a_0t$, then

$$
m=\begin{cases}0\\ \pm\sqrt{\dfrac{a_0}b}\,(-t)^{1/2}\end{cases}\qquad\text{magnetization: }\beta=\tfrac12\text{}.
$$

**The specific heat corresponds to $\alpha$**: $C_H\sim|T-T_c|^{-\alpha}$.

$$
F=\begin{cases}F_0\\ F_0-\dfrac{a^2}{4b}\end{cases}\qquad F'=\begin{cases}F_0'(T)\\ F_0'(T)-\dfrac{a'a}{2b}\end{cases}\qquad F''=\begin{cases}F_0''\\ F_0''-\dfrac{(a')^2}{2b}\end{cases}
$$

$$
S=-\Big(\frac{\partial F}{\partial T}\Big),\qquad C_H=-T\Big(\frac{\partial^2F}{\partial T^2}\Big),\qquad \underline{\Delta C_H=\frac{a_0^2}{2bT_c}},\qquad \alpha=0.
$$

**Adding an external field** (isothermal, isobaric):

$$
G(m,B)=F_0+\frac12am^2+\frac14bm^4-Bm .
$$

At equilibrium

$$
\frac{\partial G}{\partial m}=am+bm^3-B=0;\qquad T=T_c,\ a=0:\ B=bm^3,
$$

$$
m\sim B^{1/3},\qquad \delta=3\qquad\text{(}\delta\to\text{ magnetization at the critical point)}.
$$

**Susceptibility.**

$$
\chi=\mu_0\Big(\frac{\partial m}{\partial B}\Big)_T=\mu_0\frac1{a+3bm^2}\ \Rightarrow
$$

Therefore

$$
T>T_c,\ m=0:\ \ \frac{\mu_0}a\sim|T-T_c|^{-1};\qquad T< T_c,\ m^2=-\frac ab:\ \ -\frac{\mu_0}{2a}\sim|T-T_c|^{-1};\qquad \gamma=1 .
$$

In summary, the critical exponents given by Landau mean-field theory:

> **[Landau mean-field critical exponents]**
>
> $\alpha$: divergence of the specific heat; $C\sim|T-T_c|^{-\alpha}$; $\alpha=0$.
>
> $\beta$: spontaneous magnetization; $M\sim|T-T_c|^{\beta}$; $\beta=\frac12$.
>
> $\gamma$: divergence of the susceptibility; $\chi\sim|T-T_c|^{-\gamma}$; $\gamma=1$.
>
> $\delta$: magnetization at $T_c$; $M\sim H^{1/\delta}$; $\delta=3$.
>
> $\nu$: divergence of the correlation length; $\xi\sim|T-T_c|^{-\nu}$.
>
> $\eta$: short-range correlation; $\Gamma\sim r^{-p}$, $p=d-2+\eta$.

These deviate from experiment, because fluctuations are absent.

### Landau Free Energy (with a Negative $m^4$ Coefficient) Applied to First-Order Transitions

Expand the Landau free energy up to $m^6$ (**$c<0$ but $d>0$**, so that it is stable):

$$
G(T,m)=a(T)+\frac12bm^2+\frac14cm^4+\frac16dm^6 .
$$

![Figure 13](/posts/statistical-mechanics-crash-notes/fig_13.png)

The equilibrium states now correspond to $\dfrac{\partial G}{\partial m}=0$. This gives

$$
\frac{\partial G}{\partial m}=m(b+cm^2+dm^4),
$$

which gives

$$
m=0\quad\text{or}\quad m^2=\frac{-c\pm\sqrt{c^2-4bd}}{2d}\qquad\text{(“$-$” gives the maximum, “$+$” the minimum)}.
$$

**Metastable phase.** $c^2-4bd=0$ corresponds to the maximum and minimum merging (inflection point).

$$
\Downarrow\qquad b=b_0(T-T_c),\qquad T^\dagger=T_c+\frac{c^2}{4b_0d}>T_c .
$$

- For $T>T^\dagger$ there is a minimum only at $m=0$;

- At $T=T^\dagger$, $m=\pm\big(\frac{-c}{2d}\big)^{1/2}$, an inflection point;

- For $T\le T^\dagger$ there is also a pair of minima, namely $m^2=\dfrac{(-c)+\sqrt{c^2-4bd}}{2d}$.

![Figure 14](/posts/statistical-mechanics-crash-notes/fig_14.png)

Consider, for $m\neq0$, the corresponding $G$:

$$
\begin{aligned} G(m=0)&=a(T),\\ G(m\neq0\ \text{minimum})&=a(T)+\frac12b\,\frac{(-c)+\sqrt{c^2-4bd}}{2d}\\&\quad+\frac14c\Big(\frac{(-c)+\sqrt{c^2-4bd}}{2d}\Big)^2+\frac16d\Big(\frac{(-c)+\sqrt{c^2-4bd}}{2d}\Big)^3\\ &=a(T)+\frac16m^2\Big(3b+\frac32cm^2+(-b-cm^2)\Big)\qquad(dm^4+cm^2+b=0)\\ &=a(T)+\frac1{12}m^2\,\underline{(4b+cm^2)} . \end{aligned}
$$

When $m^2\ge\dfrac{4b}{-c}$, i.e. when $\dfrac{-c+\sqrt{c^2-4bd}}{2d}\ge\dfrac{4b}{-c}$, the minimum with $m^2\neq0$ is more stable, so $m$ jumps abruptly from $m=0\to m\neq0$.

Then

$$
\frac12bm^2+\frac14cm^4+\frac16dm^6=0,
$$

![Figure 15](/posts/statistical-mechanics-crash-notes/fig_15.png)

which gives

$$
m^2=\frac{-\frac c4\pm\sqrt{\big(\frac c4\big)^2-\frac13bd}}{\frac13d} .
$$

Real roots begin to appear at $\big(\frac c4\big)^2-\frac13bd=0$.

$$
b=b_0(T-T_c)\ \Rightarrow\ T_t=T_c+\frac{3c^2}{16b_0d}< T^\dagger .
$$

The phase transition then occurs:

$$
\underbrace{m=0}_{\text{metastable phase}}\ \longrightarrow\ \underbrace{m=\pm\Big(\frac{-3c}{4d}\Big)^{1/2}}_{\text{stable phase}} .
$$

For still lower $T< T_c$, $m=0$ becomes a maximum and is unstable; $m^2=\dfrac{-c+\sqrt{c^2-4bd}}{2d}$ remains the stable phase.

### Latent Heat of the Transition

$$
G=a_0\quad(T>T_t),\qquad G=a_0+\frac12b_0(T-T_c)m^2+\frac14cm^4+\frac16dm^6\quad(T< T_t),
$$

Expanding at $T=T_t=T_c+\dfrac{3c^2}{16b_0d}$:

$$
\begin{aligned} m^2&=\frac{-c+\sqrt{c^2-4b_0d(T-T_c)}}{2d} =-\frac c{2d}+\frac{(-c)}{4d}\sqrt{1-\frac{16b_0d(T-T_t)}{c^2}}\\ &=-\frac c{2d}+\frac{-c}{4d}\Big(1-\frac{8b_0d(T-T_t)}{c^2}\Big)\\ &=-\frac{3c}{4d}-\frac{2b_0(T-T_t)}{(-c)}=\frac{3(-c)}{4d}\Big(1-\frac{8b_0d(T-T_t)}{3c^2}\Big). \end{aligned}
$$

Hence

$$
\begin{aligned} G(T< T_t)=a_0&+\frac12b_0(T-T_c)\frac{3(-c)}{4d}\Big(1-\frac{8b_0d(T-T_t)}{3c^2}\Big) +\frac14c\,\frac{9c^2}{16d^2}\Big(1-\frac{16b_0d(T-T_t)}{3c^2}\Big)\\ &+\frac16d\,\frac{27(-c)^3}{64d^3}\Big(1-\frac{24b_0d(T-T_t)}{3c^2}\Big). \end{aligned}
$$

$S=-\dfrac{\partial G}{\partial T}$ (at $T=T_t$):

$$
\begin{aligned} S_1&=-a'(T),\\ S_2&=-a'(T)-\frac12b_0\frac{3(-c)}{4d}+\frac{8b_0d}{3c^2}\frac{3(-c)}{4d}\frac12b_0\underbrace{(T_t-T_c)}_{3c^2/16b_0d} +\frac14c\frac{9c^2}{16d^2}\frac{16b_0d}{3c^2}+\frac16d\frac{27(-c)^3}{64d^3}\frac{24b_0d}{3c^2}\\ &=-a'(T)+\frac{b_0c}d\Big(\frac38-\frac83\times\frac34\times\frac12\times\frac3{16}+\frac14\times\frac9{16}\times\frac{16}3-\frac16\times\frac{27}{64}\times\frac{24}3\Big)\\ &=-a'(T)+\frac38\frac{b_0c}d . \end{aligned}
$$

Latent heat of the transition

$$
T(S_1-S_2)=T_t\frac{3b_0(-c)}{8d} .
$$

## 2.11　Ising Model

$$
\mathcal H=-\sum_{\{ij\}}\varepsilon_{ij}S_iS_j-\mu_0\mu H\sum_iS_i .
$$

Considering only nearest-neighbor interactions:

$$
\mathcal H=-\varepsilon\sum_{\langle ij\rangle}S_iS_j-\mu_0\mu H\sum_iS_i .
$$

$\varepsilon>0$: the ground state is a ferromagnet; $\varepsilon<0$: the ground state has antiferromagnetic order.

$$
Z=\sum_{S_1}\cdots\sum_{S_N}\exp\Big[-\beta\Big(-\varepsilon\sum_{\langle ij\rangle}S_iS_j-\mu_0\mu H\sum_iS_i\Big)\Big],
$$

$$
\begin{gathered} \bar E=-\frac{\partial}{\partial\beta}\ln Z,\qquad \overline{\sum_iS_i}=\frac1{\mu_0\mu}\frac1\beta\frac{\partial\ln Z}{\partial H},\\ \text{total magnetic moment}\ \mu\overline{\sum_iS_i}=\frac1\beta\frac{\partial}{\partial(\mu_0H)}\ln Z,\qquad \text{heat capacity}\ C_H(H,T)=\Big(\frac{\partial E}{\partial T}\Big)_H . \end{gathered}
$$

### Mean-Field Approximation

The force acting on $S_i$:

$$
\begin{aligned} -\frac{\partial E}{\partial S_i}&=\mu_0\mu H+\varepsilon\sum_{\langle ij\rangle}S_j=\mu_0\mu\Big(H+\frac\varepsilon{\mu_0\mu}\sum_{\langle ij\rangle}S_j\Big)\\ &\approx\mu_0\mu\Big(H+\frac\varepsilon{\mu_0\mu}\sum_{\langle ij\rangle}\bar S_j\Big)\qquad\text{(neglecting fluctuations)}\\ &=\mu_0\mu\Big(H+\underbrace{\frac\varepsilon{\mu_0\mu}z\bar S_i}_{\text{mean field}}\Big). \end{aligned}
$$

Hence

$$
\begin{aligned} Z&=\sum_{S_1}\cdots\sum_{S_N}e^{\beta\mu_0\mu\left(H+\frac\varepsilon{\mu_0\mu}z\bar S_i\right)\sum S_i} =\prod_i\Big(\sum_{S_i}e^{\beta\mu_0\mu\left(H+\frac{z\varepsilon}{\mu_0\mu}\bar S_i\right)S_i}\Big)\\ &=\Big[2\cosh\Big(\beta\mu_0\mu\Big(H+\frac{z\varepsilon}{\mu_0\mu}\bar S_i\Big)\Big)\Big]^N, \end{aligned}
$$

$$
\begin{aligned} M&=\frac1\beta\frac1{\mu_0}\frac{\partial}{\partial H}\ln Z=\frac N\beta\frac{\partial}{\partial(\mu_0H)}\ln z_1 =\frac N\beta\,\beta\mu\tanh\beta\mu\mu_0\Big(H+\frac{z\varepsilon}{\mu\mu_0}\bar S_i\Big)\\ &=N\mu\tanh\beta\mu\mu_0\Big(H+\frac{z\varepsilon}{\mu\mu_0}\bar S_i\Big)=N\mu\bar S_i . \end{aligned}
$$

> **[Self-consistency equation]**
> 
> $$\bar S_i=\tanh\Big[\beta\mu\mu_0\Big(H+\frac{z\varepsilon}{\mu\mu_0}\bar S_i\Big)\Big]$$
>

### Spontaneous Magnetization at $H=0$

$$
\bar S=\tanh[\beta z\varepsilon\bar S]\qquad\begin{cases}\beta z\varepsilon>1:&\text{spontaneous magnetization}\\ \beta z\varepsilon<1:&\text{no spontaneous magnetization}\end{cases}
$$

The corresponding critical temperature

$$
\frac{z\varepsilon}{k_BT_c}=1,\qquad T_c=\frac{z\varepsilon}{k_B}.
$$

**Specific heat.**

$$
\bar E=-\frac{\partial}{\partial\beta}\ln Z=-N\frac{\partial}{\partial\beta}\ln z_1,\qquad z_1=2\cosh\Big(\beta\mu_0\mu\Big(H+\frac{z\varepsilon}{\mu_0\mu}\bar S\Big)\Big)\overset{H=0}{=}2\cosh(\beta z\varepsilon\bar S),
$$

$$
\bar E=-Nz\varepsilon\bar S\tanh[\beta z\varepsilon\bar S]=-Nz\varepsilon\bar S^2 .
$$

Near $T\to T_c$:

$$
\sinh x\approx x+\frac1{3!}x^3,\qquad \cosh x\approx1+\frac1{2!}x^2,\qquad \tanh x=x\Big(1+\frac16x^2\Big)\Big(1-\frac12x^2\Big),
$$

$$
\bar S=\tanh\Big(\frac{T_c}T\bar S\Big)\approx\frac{T_c}T\bar S\Big(1-\frac13\Big(\frac{T_c}T\Big)^2\bar S^2\Big),\qquad \frac{T-T_c}{T_c}\bar S=-\frac13\Big(\frac{T_c}T\Big)^2\bar S^3,\qquad \bar S^2=3\frac{T_c-T}{T_c},
$$

$$
\bar E=\begin{cases}0, & T>T_c\\ -Nz\varepsilon\bar S^2=-3Nz\varepsilon\Big(\dfrac{T_c-T}{T_c}\Big), & T< T_c\end{cases}\qquad C_H=\begin{cases}0, & T>T_c\\ \dfrac{3Nz\varepsilon}{T_c}, & T\lesssim T_c\end{cases}
$$

![Figure 16](/posts/statistical-mechanics-crash-notes/fig_16.png)

This gives the critical exponent $\alpha$: $C_H\sim|T-T_c|^{-\alpha}$, $\alpha=0$.

- $\beta$: $M\sim(T-T_c)^\beta$; $\bar S\sim(T-T_c)^{1/2}$, so $\beta=\frac12$.

- $\gamma$: $\chi\sim(T-T_c)^{-\gamma}$; $\delta$: $M\sim H^{1/\delta}$, at $T=T_c$.

Next we consider the case of a weak field $H$.

$$
\begin{aligned} \bar S&=\tanh\Big(\frac{T_c}T\Big(\bar S+\frac{\mu\mu_0}{z\varepsilon}H\Big)\Big)\approx\frac{T_c}T\Big(\bar S+\frac{\mu\mu_0}{z\varepsilon}H\Big),\\ (T-T_c)\bar S&\approx T_c\frac{\mu\mu_0}{z\varepsilon}H,\qquad N\mu\bar S\approx N\frac{T_c}{T-T_c}\frac{\mu^2\mu_0}{z\varepsilon}H,\qquad \frac{\partial M}{\partial H}\approx\frac{N\mu^2\mu_0}{z\varepsilon}\frac{T_c}{T-T_c},\qquad \gamma=1 . \end{aligned}
$$

At $T=T_c$:

$$
\bar S=\tanh\Big(\bar S+\frac{\mu\mu_0}{z\varepsilon}H\Big)\approx\Big(\bar S+\frac{\mu\mu_0}{z\varepsilon}H\Big)-\frac13\Big(\bar S+\frac{\mu\mu_0}{z\varepsilon}H\Big)^3,
$$

$$
\frac{\mu\mu_0H}{z\varepsilon}\ll\bar S\ \Rightarrow\ \Big(3\frac{\mu\mu_0H}{z\varepsilon}\Big)^{1/3}=\bar S,\qquad M\sim H^{1/3},\qquad \delta=3 .
$$

That is, $H\sim\bar S^3$, so $H\ll\bar S$ holds.

## 2.12　Fluctuations

**Particle-number fluctuations.** $\overline{(\Delta N)^2}=\overline{N^2}-(\bar N)^2$.

$$
\bar N=\frac{\sum_N\sum_sNe^{-\alpha N-\beta E_s}}{\sum_N\sum_se^{-\alpha N-\beta E_s}}=-\frac{\partial}{\partial\alpha}\ln\Xi,
$$

Second moment:

$$
\overline{N^2}=\frac{\sum_N\sum_sN^2e^{-\alpha N-\beta E_s}}{\sum_N\sum_se^{-\alpha N-\beta E_s}}=\Xi^{-1}\frac{\partial^2}{\partial\alpha^2}\Xi,
$$

$$
\frac{\partial^2}{\partial\alpha^2}\ln\Xi=\Xi^{-1}\frac{\partial^2\Xi}{\partial\alpha^2}-\Xi^{-2}\Big(\frac{\partial\Xi}{\partial\alpha}\Big)^2,\qquad \overline{N^2}-\bar N^2=\Xi^{-1}\frac{\partial^2}{\partial\alpha^2}\Xi-\Big(-\frac{\partial}{\partial\alpha}\ln\Xi\Big)^2=\frac{\partial^2}{\partial\alpha^2}\ln\Xi,
$$

From $\alpha=-\mu/kT$ we get:

> **[Particle-number fluctuations]**
> 
> $$\overline{(\Delta N)^2}=-\Big(\frac{\partial\bar N}{\partial\alpha}\Big)_{\beta,V}=kT\Big(\frac{\partial N}{\partial\mu}\Big)_{\beta,V}$$
>

**Energy fluctuations** (canonical ensemble).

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

Measurable:

> **[Energy fluctuations]**
> 
> $$\frac{\overline{(\Delta E)^2}}{(\bar E)^2}=\frac{kT^2C_V}{(\bar E)^2}+\frac{\overline{(\Delta N)^2}}{(\bar E)^2}\Big(\frac{\partial\bar E}{\partial N}\Big)_{T,V}^2$$
>

## References

1. Nijun 老师. 统计力学（课程 PPT）.
