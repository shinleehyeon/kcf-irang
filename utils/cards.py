import os, shutil, kagglehub
from .store import JsonHandler

class CardLoader:
    def __init__(self):
        self.dataset_name = "fatihkgg/affectnet-yolo-format"
        self.asset_path = "./asset"
        self.cards_path = os.path.join(self.asset_path, "cards")

    def process(self):
        self._download_dataset()
        self._setup_directories()
        self._find_folders()
        self._create_mapping()
        self._cleanup()
        self._show_results()

    def _download_dataset(self):
        download_path = kagglehub.dataset_download(self.dataset_name)
        print(f"Dataset downloaded to: {download_path}")

        if os.path.exists(self.asset_path):
            shutil.rmtree(self.asset_path)

        valid_folder = None
        for root, dirs, files in os.walk(download_path):
            if 'valid' in dirs:
                valid_folder = os.path.join(root, 'valid')
                break

        if not valid_folder or not os.path.exists(valid_folder):
            raise Exception("'valid' folder not found")

        self.valid_folder = valid_folder

    def _setup_directories(self):
        os.makedirs(self.asset_path, exist_ok=True)
        temp_valid = os.path.join(self.asset_path, "temp_valid")
        shutil.copytree(self.valid_folder, temp_valid)

        if os.path.exists(self.cards_path):
            shutil.rmtree(self.cards_path)

        shutil.move(temp_valid, self.cards_path)
        print(f"Renamed 'valid' folder to 'cards'")

    def _find_folders(self):
        self.images_folder = None
        self.labels_folder = None

        for item in os.listdir(self.cards_path):
            item_path = os.path.join(self.cards_path, item)
            if os.path.isdir(item_path):
                item_lower = item.lower()
                if any(name in item_lower for name in ['images', 'image', 'img', 'data']):
                    self.images_folder = item_path
                elif any(name in item_lower for name in ['labels', 'label', 'annotations', 'txt']):
                    self.labels_folder = item_path

        if not self.images_folder:
            raise Exception("Images folder not found")

        print(f"Images folder: {self.images_folder}")
        print(f"Labels folder: {self.labels_folder}")

    def _create_mapping(self):
        mapping_list = []
        image_extensions = {'.jpg', '.jpeg', '.png', '.bmp', '.gif', '.tiff'}

        for root, dirs, files in os.walk(self.images_folder):
            for file in files:
                if any(file.lower().endswith(ext) for ext in image_extensions):
                    image_path = os.path.join(root, file)
                    relative_image_path = os.path.relpath(image_path, self.cards_path)

                    label_value = None

                    if self.labels_folder and os.path.exists(self.labels_folder):
                        image_name = os.path.splitext(file)[0]
                        label_file = os.path.join(self.labels_folder, f"{image_name}.txt")

                        if os.path.exists(label_file):
                            try:
                                with open(label_file, 'r', encoding='utf-8') as f:
                                    content = f.read().strip()
                                    if content:
                                        label_value = int(content[0])
                            except:
                                pass

                    mapping_entry = {
                        "image_path": relative_image_path,
                        "label": label_value
                    }
                    mapping_list.append(mapping_entry)

        json_path = os.path.join(self.cards_path, "cards.json")
        json_handler = JsonHandler(json_path, [])
        json_handler.write(mapping_list)

        self.mapping_count = len(mapping_list)
        print(f"Found {self.mapping_count} image-label mappings")
        print(f"Mapping saved to: {json_path}")

    def _cleanup(self):
        if self.labels_folder and os.path.exists(self.labels_folder):
            shutil.rmtree(self.labels_folder)
            print(f"Removed labels folder")

    def _show_results(self):
        print("Dataset processing completed!")

        print("\n=== Final folder structure ===")
        self._list_folder_structure(self.cards_path, max_depth=3)

        json_path = os.path.join(self.cards_path, "cards.json")
        if os.path.exists(json_path):
            json_handler = JsonHandler(json_path)
            data = json_handler.read()
            print(f"\n=== Sample from cards.json (first 3 entries) ===")
            for i, entry in enumerate(data[:3]):
                print(f"Entry {i+1}: {entry}")

    def _list_folder_structure(self, path, max_depth=2, current_depth=0):
        if current_depth > max_depth or not os.path.exists(path):
            return

        indent = "  " * current_depth
        if os.path.isdir(path):
            print(f"{indent}{os.path.basename(path)}/")
            try:
                for item in sorted(os.listdir(path)):
                    item_path = os.path.join(path, item)
                    self._list_folder_structure(item_path, max_depth, current_depth + 1)
            except PermissionError:
                print(f"{indent}  [Permission Denied]")
        else:
            print(f"{indent}{os.path.basename(path)}")
