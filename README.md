# 驯函手册

从方程读出图形，再从图形写出方程。本手册用坐标替换、指示函数、隐式曲线和周期函数，把简单的曲线变成桃心、裂纹、平铺图案和函数棋的解。

## 目录

1. [基础变形与换轴](chapters/01-coordinate-transforms.md) · 平移、伸缩、反射、旋转、翻折、描边和弯曲坐标。
2. [逻辑门与定义域](chapters/02-logic-gates.md) · 用 0 和 1 选择点、区间和区域，拼接分段表达式。
3. [曲线合成与拼接融合](chapters/03-curve-blending.md) · 乘积并线、倒数裂缝、连续权重和指数融合。
4. [周期铺图与自相似](chapters/04-periodicity.md) · 坐标回卷、无限等值线和等比嵌套。
5. [填充、虚线与插值](chapters/05-patterns-and-interpolation.md) · 用条件限制纹理和线段，从给定点构造多项式。
6. [函数棋的窄平台解法](chapters/06-function-chess.md) · 为每个目标格选一个横坐标和高度，用窄闸门组成单个函数。
7. [不用加法、减法和对数构造指示函数](chapters/07-restricted-indicators.md) · 用高斯窄峰编码高度，用乘积合成并截取定义域。
8. [待研究 · 从形状到方程，再从方程到形状](chapters/08-inverse-geometry.md) · 从参考点画出星星与桃心，用[十种数学工具](chapters/08-inverse-geometry.md#十种数学工具)构造和变换轮廓，反求参数并估计误差。

把隐式方程写成 $F(x,y)=0$ 可以画出轮廓，写成 $F(x,y)\le 0$ 可以填充指定一侧。各章例子给出函数、参数和预期图形，三角函数统一使用弧度。

![坐标回卷生成的桃心平铺](figures/periodic-hearts.png)
