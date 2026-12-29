"""供 4.21 各阶段构建脚本共用。"""
import sys
from pathlib import Path

COURSE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(COURSE.parent / "scripts"))
from report_asr import load_report_asr


def evidence_at(transcript, time):
    if isinstance(time, str):
        seconds = 0
        for part in time.split(":"):
            seconds = seconds * 60 + int(part)
    else:
        seconds = time
    # 平台引用时间取整方式不同，允许相差 1 秒。保留同秒发言的原始顺序。
    nearest = min(transcript, key=lambda row: abs(row["time"] - seconds))
    if abs(nearest["time"] - seconds) > 1:
        raise ValueError(f"请核查 {time} 对应的优化转写")
    return nearest["text"]
