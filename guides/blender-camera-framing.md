## 信封递出去时会不会挡住字幕

在《雾港邮差》里，邮差把信递到画面下方。人物可以出画，信封上的封印必须留在字幕上方。先把 [Blender Core](#/skill/blender-core) 和本技能解压到同一技能目录，确认场景报告里存在对应相机和物体。

### 算出可用画面

1080 × 1920 的竖屏，下方要留 192 像素，即高度的 10%。坐标原点在左下角。左右和上方留 5%，所以安全区依次是 `0.05 0.10 0.95 0.95`。

在测试副本中，核对名称和脚本后可按下例检查。假设两个包都放在项目的 `.agents/skills/` 下。

```sh
python3 .agents/skills/blender-core/scripts/run_in_blender.py --blend shot-copy.blend --tool camera_frame --require-pass -- --objects Letter --camera Main --frames 1-96 --safe 0.05 0.10 0.95 0.95
```

| 报告字段 | 用途 |
| --- | --- |
| `failed_count` | 统计有问题的帧数 |
| `failures` | 查看前 20 个失败样本和越界方向 |
| `tightest_frames` | 找到最贴近各条边的时刻 |

## 通过后还要看什么

把信封最靠下的那帧和前后各一帧渲染出来，叠上字幕检查。即使边界检查通过，手指也可能挡住封印。切换相机后单独检查下一个镜头，别用一台相机概括整段剪辑。
