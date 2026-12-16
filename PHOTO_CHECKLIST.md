# GEOTEK Website Photo Checklist / 网站照片清单

All files go in `assets/images/`. File names MUST match exactly (lowercase, no spaces).
所有照片放进 `assets/images/`，文件名必须完全一致（小写，无空格）。

The site auto-detects each file. Once the file exists, the placeholder disappears automatically.
网站会自动检测，文件存在后占位块自动退掉，不用改代码。

---

## TIER 1 — 最优先，收益最大（先拍这 5 张）

| 文件名 | 拍什么 | 为什么关键 |
|---|---|---|
| `hero.jpg` | 填埋场或水库现场铺设土工膜的宽景，最好有工人正在焊接/展开 | 首页第一屏，客户 3 秒内判断"这厂真做过工程" |
| `factory-line.jpg` | HDPE 挤出/轧压生产线，整卷膜从机器出来 | 证明工厂直销，不是贸易商 |
| `factory-loading.jpg` | 装柜现场，卷膜叠放整齐、集装箱门开着 | 外贸客户最关心能不能按时发货 |
| `app-landfill.jpg` | 垃圾填埋场防渗施工（糙面膜 + 锚固沟） | 应用场景页最大流量入口 |
| `app-pond.jpg` | 鱼塘/虾池铺膜，最好有水面 | 养殖客户量大、订单快 |

---

## TIER 2 — 产品卡片（8 张）

| 文件名 | 拍什么 |
|---|---|
| `geomembrane.jpg` | HDPE 膜卷特写，能看出厚度（最好卷边切面 + 卡尺） |
| `composite.jpg` | 复合土工膜：膜 + 无纺布两层结构，最好有剥开露出两层的样子 |
| `geotextile.jpg` | 针刺无纺布卷，近距纹理 |
| `geogrid.jpg` | 双向/单向格栅展开，能看出网格尺寸 |
| `gcl.jpg` | 膨润土防水毯卷，最好撕开一角露出膨润土颗粒 |
| `drainage.jpg` | 排水板凸点特写，或排水网 |
| `pond.jpg` | 养殖塘实际铺膜（与 app-pond.jpg 可同一张） |
| `custom.jpg` | 定制/异形件，比如特殊卷宽、焊接试样、客户标签 |

---

## TIER 3 — 工厂页（4 张）

| 文件名 | 拍什么 |
|---|---|
| `factory-line.jpg` | 挤出与轧压车间（同 Tier 1） |
| `factory-needle.jpg` | 针刺与复合车间，无纺布生产 |
| `factory-grid.jpg` | 格栅与排水板生产线 |
| `factory-loading.jpg` | 装柜与单据（同 Tier 1） |

---

## TIER 4 — 应用场景页（6 张，可重复用）

| 文件名 | 场景 |
|---|---|
| `app-landfill.jpg` | 市政填埋场 |
| `app-reservoir.jpg` | 水库 / 渠道 / 灌溉 |
| `app-tailings.jpg` | 尾矿库 |
| `app-road.jpg` | 公路 / 铁路 / 边坡 |
| `app-basement.jpg` | 地下室 / 屋顶花园 / 挡墙 |
| `app-pond.jpg` | 鱼塘 / 虾池 |

---

## TIER 5 — 项目案例页（5 张）

| 文件名 | 场景 |
|---|---|
| `landfill-case.jpg` | 填埋场项目 |
| `reservoir-case.jpg` | 水库项目 |
| `tailings-case.jpg` | 尾矿库项目 |
| `road-case.jpg` | 公路项目 |
| `pond-case.jpg` | 养殖塘项目 |

⚠️ 案例照片必须有真实现场。如果没有实拍，建议把标题改成"典型项目类型"，比用假案例安全。
⚠️ 如果某场景确实没有照片，留空即可，占位块会显示，不会报破图。

---

## 拍摄标准（尽量符合）

- 尺寸：宽 >= 1600px，hero 建议 >= 2000px
- 比例：横图优先，hero 用 16:9 或 3:2；产品卡片用 4:3
- 格式：JPG（质量 80%）或 WEBP；单文件 < 500KB，太大影响加载速度
- 光线：白天自然光最好，车间内避免逆光
- 内容：避免出现明显第三方品牌 logo、水印、其他公司名字
- 不要放：图库网下载的照片、AI 生成图。土工材料客户识别能力很强，一张假图会毁掉整站信任

## 没有相机怎么办

1. 手机拍摄也够（现在手机 12MP 足够），注意横拍、光线好
2. 车间照片可以让工厂同事用手机拍，不用专业摄影
3. 现场施工照片向客户索要 —— 很多客户项目完工后会发照片，向他们要授权即可

---

## 放好之后怎么确认生效

打开 https://www.sdgeotek.com 检查占位块是否变成真实照片。
或运行：

```
python -c "import os;print(sorted(os.listdir('assets/images')))"
```
