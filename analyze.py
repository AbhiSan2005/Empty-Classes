import json
import re #For Regex
from collections import defaultdict

def is_valid_room(text):
    #AI- Could not for the life of me figure out how to get this to work
    pattern = r'\b(AC|NC|Cogni)[-\s]?\d+\w*(\(NC-\d+\))?'
    return re.search(pattern, text, re.IGNORECASE) #Returns a match object

def clean_room_name(text):
    match = is_valid_room(text)
    if match:
        return match.group(0).strip() #strips the object
    return None

def analyze_occupancy(input_file):
    with open(input_file, 'r') as f:
        raw_data = json.load(f)

    all_rooms = set() #Set for uniques (Still wont deal with AC and AC-NC separately)
    occupancy = defaultdict(lambda: defaultdict(set)) #Map
    
    time_slots = ["08:30", "09:30", "10:30", "11:30", "12:30", "13:30", "14:30", "15:30", "16:30", "17:30", "18:30"]
    days = ["Mon", "Tue", "Wed", "Thu", "Fri"]

    for filename, table in raw_data.items():
        if not table or len(table) < 2:
            continue

        header_idx = 0
        for i, row in enumerate(table):
            row_str = " ".join(row)
            if "08:30" in row_str or "09:30" in row_str:
                header_idx = i  #start at correct row
                break
        
        header = table[header_idx]
        col_map = {}
        for idx, cell in enumerate(header):
            for time in time_slots:
                if time in cell:
                    col_map[idx] = time
                    break
        
        #Some days have multiple rows
        current_day = None 

        for row in table[header_idx+1:]:
            first_cell = row[0].replace('\n', '').replace(' ', '').lower()
            
            day_found = False
            for d in days:
                if d.lower() in first_cell:
                    current_day = d
                    day_found = True
                    break
            
            if not day_found and not current_day:
                continue 

            for col_idx, cell_content in enumerate(row):
                if col_idx not in col_map or not cell_content:
                    continue
                
                time_slot = col_map[col_idx]
                tokens = cell_content.replace('\n', ' ').split()
                
                for token in tokens:
                    room = clean_room_name(token)
                    if room:
                        room = room.upper()
                        all_rooms.add(room)
                        occupancy[current_day][time_slot].add(room)

    return all_rooms, occupancy

def generate_report(all_rooms, occupancy):
    report = {}
    time_slots = ["08:30", "09:30", "10:30", "11:30", "12:30", "13:30", "14:30", "15:30", "16:30", "17:30", "18:30"]
    days = ["Mon", "Tue", "Wed", "Thu", "Fri"]

    for day in days:
        report[day] = {}
        for time in time_slots:
            occupied = occupancy[day][time]
            empty = list(all_rooms - occupied)
            report[day][time] = sorted(empty)
            
    return report

if __name__ == "__main__":
    rooms, occupancy_data = analyze_occupancy("raw_timetables.json")
    final_report = generate_report(rooms, occupancy_data)

    with open("empty_classrooms.json", "w") as f:
        json.dump(final_report, f, indent=2)