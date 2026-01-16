# 📂  File Organizer

## 🧩 Problem Statement


The Downloads folder often becomes cluttered with files from different sources such as images, documents, media files, installers, and archives. Over time, this leads to a disorganized structure where all files are stored in a single location.

This makes it difficult to quickly find a particular file, wastes time, and reduces productivity. Manually sorting these files is repetitive and error-prone.

This project addresses the problem by **automatically organizing downloaded files into well-defined folders based on their file types**, keeping the Downloads directory clean, structured, and easy to navigate.

---

## ▶️ How to Run the Program

### Prerequisites
- Node.js (v16 or later recommended)

### Steps
1. Clone or download this repository.
2. Open a terminal in the project directory.
3. Run the script using:

   ```bash
   node organizer.js
## 🛠️ Design Decisions
### 3.1 Core Logic & Flow

The utility follows a strict Identify → Map → Move logic. It avoids touching existing directories or the script itself, ensuring that only loose files are organized safely.

### 3.2 Asynchronous Performance

The fs/promises module is used to perform non-blocking file system operations. This allows the script to remain performant even when handling large directories, without freezing the application.

### 3.3 Robust Error Handling

- **Validation**: Before execution, the script verifies whether the provided path exists and confirms that it is a directory using fs.stat.

- **Atomic Safety**: Each file move operation is wrapped in a try-catch block. If a file is in use or permission is denied, the error is logged and the script continues without terminating.

### 3.4 Modern CLI Interaction

A Promise-based wrapper is implemented over the readline interface. This enables the use of async/await, resulting in cleaner and more readable code compared to traditional callback-based approaches.

### 3.5 Cross-Platform Compatibility

The built-in path module is used to handle file paths, ensuring compatibility across Windows, macOS, and Linux by automatically managing path delimiters.

## 4. ⚙️ Technical Specifications

- Language: Node.js (JavaScript ES6+)
- Modules Used: fs/promises, path, readline
- Dependencies: None (Native Node.js APIs)

## 5. 📌 Folder Categories

- Images
- Documents
- Archives
- Scripts
- Media
- Others