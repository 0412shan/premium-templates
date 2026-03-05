# Presenton 啟動指南

本指南將教您如何快速啟動並運行 Presenton 系統。

## 📋 前置需求

在開始之前，請確保您的電腦已安裝以下軟體：

1.  **Node.js & npm**: 網頁前端所需。
    *   建議版本：18+
2.  **Python**: 後端服務所需。
    *   建議版本：3.11+
3.  **uv** (Python 套件管理器): 用於快速安裝 Python 依賴。
    *   **Windows (PowerShell)**: `powershell -c "irm https://astral.sh/uv/install.ps1 | iex"`
4.  **Git**: 用於下載原始碼。

---

## 🚀 快速啟動方法

我們提供了自動化腳本，可以一鍵啟動所有必要的服務（前端、後端、以及 MCP 伺服器）。

### Windows 用戶
1.  在專案根目錄打開 **PowerShell**。
2.  執行啟動腳本：
    ```powershell
    .\start.ps1
    ```

### macOS / Linux 用戶
1.  在終端機 (Terminal) 中切換至專案目錄。
2.  賦予腳本執行權限（僅需執行一次）：
    ```bash
    chmod +x start.sh
    ```
3.  執行啟動腳本：
    ```bash
    ./start.sh
    ```

---

## 🌐 訪問服務

啟動成功後，您可以透過以下網址訪問各項服務：

*   **前端介面 (UI)**: [http://localhost:11001](http://localhost:11001)
    *   *這是您創建和查看簡報的地方。*
*   **後端 API**: [http://localhost:11003](http://localhost:11003)
*   **API 文件 (Swagger)**: [http://localhost:11003/docs](http://localhost:11003/docs)
*   **MCP 伺服器**: [http://localhost:11002](http://localhost:11002)

---

## 🛠️ 常見問題排查

*   **連接埠衝突**: 如果啟動失敗，請檢查 `11001`、`11003` 或 `11002` 是否已被其他程式佔用。
*   **依賴錯誤**: 如果遇到模組缺失，請嘗試刪除 `servers/nextjs/node_modules` 或 `servers/fastapi/.venv` 後重新啟動。
*   **權限問題 (Windows)**: 如果無法執行腳本，請在 PowerShell 執行：
    `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser`

---

## 💡 提示
預設配置下，系統會使用遠端模型：`http://llm.leonthepro.space`
