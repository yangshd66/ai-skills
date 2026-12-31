## 检查一份竖屏漫剧工程为什么导出后变小了

交付要求是 1080 × 1920、24 帧/秒。工程面板里写着 1080 × 1920，但还要检查渲染百分比。如果只设了 50%，实际输出是 540 × 960。确认这些设置比先移动相机更省时间。

### 在工程副本旁检查环境

本机需要可用的 Blender 和 Python 3。先审阅脚本，在测试目录中将 `blender-core/` 与 `shot-copy.blend` 放在同一级，从该测试目录执行。

```sh
python3 blender-core/scripts/run_in_blender.py --which
python3 blender-core/scripts/run_in_blender.py --list
python3 blender-core/scripts/run_in_blender.py --blend shot-copy.blend --tool env_report -- --limit 20
```

| 先核对 | 常见误判 |
| --- | --- |
| 场景和相机名 | 把预览相机当成交付相机 |
| 有效尺寸和像素比例 | 只看设置框的宽高，忽略缩放 |
| 实际帧率和起止帧 | 只按整数帧率估算时长，忽略时间基准 |

## 下一步交给取景检查

把需要保持可见的对象名记下来。若想验证每一帧会不会裁掉道具，可以再装 [Blender 镜头取景](#/skill/blender-camera-framing)。两个技能目录应并排放置。再次查看工具列表，确认已出现 `camera_frame`，再使用相机检查命令。
