"""读取报告和模型共用的优化转写。按课程目录传入报告文件夹。"""
import json
import re
from pathlib import Path


def read_array(path, pattern):
    source = path.read_text(encoding="utf-8")
    match = re.search(pattern, source)
    if not match:
        raise ValueError(f"{path} 缺少转写数组")
    return json.JSONDecoder().raw_decode(source, match.end())[0]


def load_report_asr(course_dir, source_rows=None):
    course = Path(course_dir)
    if source_rows is None:
        source_rows = read_array(course / "recording-data.js", r'\btranscript"?\s*:\s*(?=\[)')
    corrections = read_array(course / "asr-optimized.js", r"export\s+const\s+optimizedAsr\s*=\s*")
    if not source_rows or len(corrections) != len(source_rows):
        raise ValueError(f"{course} 的优化稿条数与课堂发言不符")
    transcript = []
    for index, (row, edit) in enumerate(zip(source_rows, corrections), 1):
        role = "老师" if row["speaker"] == "教师" else row["speaker"]
        if (edit["id"], edit["time"], edit["role"]) != (index, row["time"], role):
            raise ValueError(f"{course} 第 {index} 条发言的 ID、时间或角色不匹配")
        if not isinstance(edit["after"], str) or not edit["after"].strip():
            raise ValueError(f"{course} 第 {index} 条优化文本为空")
        transcript.append({"id": index, "time": row["time"], "role": role, "text": edit["after"]})
    return transcript


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("course_dir", type=Path)
    args = parser.parse_args()
    print(json.dumps(load_report_asr(args.course_dir), ensure_ascii=False))
