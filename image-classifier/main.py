import json
import os
import shutil
from pathlib import Path
from typing import Dict, List, Tuple
import argparse
from tqdm import tqdm


class EmotionClassifier:
    def __init__(self, json_path: str, source_dir: str, output_dir: str):
        self.json_path = Path(json_path)
        self.source_dir = Path(source_dir)
        self.output_dir = Path(output_dir)
        
        self.emotion_labels = {}
        self.classification_results = []
        
    def load_json_data(self) -> Dict:
        print(f"JSON 파일 로딩 중: {self.json_path}")
        
        try:
            with open(self.json_path, 'r', encoding='utf-8') as f:
                data = json.load(f)
            
            self.emotion_labels = data.get('emotion_labels', {})
            self.classification_results = data.get('results', [])
            
            print(f"총 {len(self.classification_results)}개의 이미지 분류 결과를 로드했습니다.")
            print(f"감정 라벨: {self.emotion_labels}")
            
            return data
            
        except FileNotFoundError:
            raise FileNotFoundError(f"JSON 파일을 찾을 수 없습니다: {self.json_path}")
        except json.JSONDecodeError as e:
            raise ValueError(f"JSON 파일 형식이 올바르지 않습니다: {e}")
    
    def create_emotion_directories(self) -> None:
        print("감정별 디렉토리 생성 중...")
        for emotion_id, emotion_name in self.emotion_labels.items():
            emotion_dir = self.output_dir / emotion_name.lower()
            emotion_dir.mkdir(parents=True, exist_ok=True)
            print(f"  - {emotion_name.lower()}/")
    
    def classify_images(self, copy_mode: bool = True) -> Dict[str, int]:
        print(f"이미지 분류 시작... (모드: {'복사' if copy_mode else '이동'})")
        emotion_stats = {emotion.lower(): 0 for emotion in self.emotion_labels.values()}

        with tqdm(total=len(self.classification_results), desc="이미지 분류") as pbar:
            for result in self.classification_results:
                try:
                    filename = result['filename']
                    predicted_emotion = result['predicted_emotion']
                    confidence = result['confidence']
                    
                    source_file = self.source_dir / filename
                    target_dir = self.output_dir / predicted_emotion.lower()
                    target_file = target_dir / filename
                    
                    if not source_file.exists():
                        print(f"경고: 소스 파일을 찾을 수 없습니다: {source_file}")
                        pbar.update(1)
                        continue
                    
                    if copy_mode:
                        shutil.copy2(source_file, target_file)
                    else:
                        shutil.move(str(source_file), str(target_file))
                    
                    emotion_stats[predicted_emotion.lower()] += 1
                    
                    pbar.update(1)
                    
                except Exception as e:
                    print(f"오류: {filename} 처리 중 오류 발생 - {e}")
                    pbar.update(1)
                    continue
        
        return emotion_stats
    
    def print_statistics(self, emotion_stats: Dict[str, int]) -> None:
        print("\n" + "="*50)
        print("분류 완료 통계")
        print("="*50)
        
        total_images = sum(emotion_stats.values())
        
        for emotion, count in sorted(emotion_stats.items()):
            percentage = (count / total_images * 100) if total_images > 0 else 0
            print(f"{emotion:12}: {count:4d}개 ({percentage:5.1f}%)")
        
        print(f"{'Total':12}: {total_images:4d}개 (100.0%)")
        print("="*50)
    
    def run(self, copy_mode: bool = True) -> None:
        print("FFHQ 이미지 감정 분류기 시작")
        print("="*50)
        
        self.load_json_data()
        self.create_emotion_directories()
        emotion_stats = self.classify_images(copy_mode)
        self.print_statistics(emotion_stats)
        
        print(f"\n분류 완료! 결과는 '{self.output_dir}' 폴더에서 확인하세요.")


def main():
    try:
        classifier = EmotionClassifier(
            json_path="./json/ffhq_emotions.json",
            source_dir="./ffhq-1024",
            output_dir="./classified"
        )
        classifier.run(copy_mode=True)
    except Exception as e:
        print(f"오류 발생: {e}")
        return

if __name__ == "__main__":
    main()
