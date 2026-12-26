# roambrook.

吴辰雨的个人主页。纯静态文件，无需构建、安装依赖或加载第三方字体。双击 `index.html` 即可打开，也可以在当前目录运行 `python3 -m http.server 8421 --bind 127.0.0.1`，访问 [本地预览](http://127.0.0.1:8421/)。

## 更新内容

- 在 [site.js](site.js) 顶部的 `profiles` 中填写 Twitter / X、小红书和哔哩哔哩的完整个人主页网址。留空的账号不显示。
- 将一两张照片放进 [photos](photos/) 目录，在 `site.js` 的 `photos` 数组里取消相应示例行前面的 `//`，改好文件名和中英文图注。一张图独占一行，两张图在宽屏并排。没有照片时会隐藏相册和导航入口。
- [index.html](index.html) 里可以改 GitHub、三个项目的地址、简介和「关于我」。中文写在标签内，英文在相应的 `data-en` 属性里。
- [style.css](style.css) 开头设置了纸色、墨色和强调色。

## 页面文案

- 首页主句为 *Roam freely. Flow steadily.*，中文模式下另起一行显示「随心漫游，细水长流。」
- 「关于我」以 *The brook wanders. So do I.* 收尾。
- 页脚的水波纹下写着 *Where rain falls, a brook begins.*

## 发布

[roambrook.com](https://roambrook.com/) 由 GitHub Pages 从 `main` 分支的根目录发布。提交改动后运行 `git push origin main`，可在 [Actions](https://github.com/Leohc92/roambrook/actions) 查看发布进度。仓库及其历史记录公开可见，只提交准备公开的照片和资料。

请保留根目录的 `CNAME` 和 `.nojekyll`。Cloudflare 中，根域名的 CNAME 指向 `leohc92.github.io`（仅 DNS）。`www.roambrook.com` 跳转到主域名，[百寺行记](https://temples.roambrook.com/) 仍独立部署。

## 插画

使用内置 imagegen 生成，转为 WebP 后保存在 [assets/brook.webp](assets/brook.webp) 和 [assets/projects.webp](assets/projects.webp)。第二幅基于第一幅的画风，三个图案共用一张图。站点标记为手写 SVG。

<details>
<summary>山径与溪流的生成提示词</summary>

Create a finely crafted standalone landscape illustration for the right hand side of a personal homepage. Landscape horizontal aspect ratio 3:2. A beautiful airy Japanese outdoor journal pen-and-watercolor vignette on pure white uncoated paper, absolutely no text. A clear rocky turquoise green mountain brook winds from a distant mountain valley in the middle, makes several visible S bends over small boulders and little white rapids towards the viewer in lower middle-left foreground. A SINGLE small trail runner in vermilion burnt orange shirt, black shorts, pale cap, small dark running vest, in natural running stride going away from us, seen from behind, on an ochre path on the right bank at x=67%, y=64%; runner is about 11% of image height. The orange shirt pops. Richly detailed clusters of irregular dark forest green pines on the right hillside with one or two tall characterful pines. A few more pines left bank, low grasses, ferns and sun-warmed rocks. Layered distant peaks in misty muted mineral slate blue-green and sage recede in airy perspective in the upper center. Three minute distant ink birds. Quiet light sky left blank white. Composed as a vignette, not rectangular: the entire scene is surrounded on ALL FOUR sides by narrow pure white margins, the edges break up into loose unfinished fine pen strokes, tiny rocks and flecks of paint dissolving softly into blank white paper, especially left and bottom. NO cropped elements at canvas edges. The tallest pine on the right extends up nearly to top. Lush and serene but with lively personal sketchbook energy and asymmetrical silhouette. Sophisticated hand drawn editorial travel sketch, masterful detailed scratchy fine fountain pen hatching over fresh transparent areas of muted watercolor pigment, restrained natural colors, white highlights, dark pine green ink, loose, tactile and spontaneous. No sun, no buildings, no other people, no lettering, no logo, no border, no mockup, no 3d, no gradients, no vector art, no sepia or beige ground.

</details>

<details>
<summary>项目插画的生成提示词</summary>

Generate one wide 3:1 horizontal strip of three separate, isolated, small spot illustrations on clean pure white paper for a personal outdoor journal. Match the reference's pen lines, delicate hand-painted watercolor style and palette only. Do not reproduce the reference landscape. Three equally spaced, equally sized images, no text or labels, each fully centered within its own invisible square third, with wide white margins. Each drawing spans 76% of its square's width. At left x 16.7%: a charming three-quarter view of a traditional Chinese Buddhist temple gatehouse with curved dark grey tiled roof, warm red-orange wooden pillars, stone steps, foliage and small pine. At center x 50%: a single beautiful orange trail running shoe in side view (toe points right), dark treaded sole, white midsole, intricately inked black laces, just tiny hints of grass and gravel beneath. At right x 83.3%: a dark pine green sports GPS running wristwatch shown in three-quarter view with a round glass face, visible curved vented dark green silicone strap, the watch face shows a winding emerald route line on a light topo map with a tiny orange dot. No numbers or words on watch. Exquisite loose scratchy thin dark pen lines, lively hand inked shadows and expressive fresh watercolor. Sophisticated travel journal spot art that is clear at small scale. No brands, no logos, absolutely no letters or text, no dividing lines, no background decoration, no border, no shadows beyond a few small strokes. White white ground. No overlap between objects.

</details>
