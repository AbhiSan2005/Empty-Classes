import pdfplumber
import json
from pathlib import Path

def extract_timetables(data_folder):
    folder_path = Path(data_folder)
    extracted_data = {}

    for pdf_file in folder_path.glob('*.pdf'):
        try:
            with pdfplumber.open(pdf_file) as pdf:
                if not pdf.pages:
                    continue

                page = pdf.pages[0]
                table = page.extract_table(table_settings={
                    "vertical_strategy": "lines", 
                    "horizontal_strategy": "lines",
                    "snap_tolerance": 3,
                })

                if table:
                    clean_table = []
                    for row in table:
                        clean_row = [
                            cell.replace('\n', ' ').strip() if cell else "" 
                            for cell in row
                        ]
                        clean_table.append(clean_row)
                    
                    extracted_data[pdf_file.name] = clean_table
                    
        except Exception as e:
            print(f"Failed to process {pdf_file.name}: {str(e)}")

    return extracted_data

if __name__ == "__main__":
    data = extract_timetables("data")
    
    with open("raw_timetables.json", "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)
        
    print(f"Extracted {len(data)} timetables to raw_timetables.json")