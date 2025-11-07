# Node.js Outline

1. Node
    * node -v (引擎)
    * node --help
    * node
    * mkdir src && cd src
    * node hello.js 
        * export.js 
            * export (module.exports)
        * node hello.js 
            * import (require)
        * node server.js 
            * 內建模組 (http)
2. npm
    * npm -v (工具，套件管理工具)
    * npm --help
    * npm init
        * main
        * script
            * npm run hello
        * type (CommonJS & ES Module)
            * 改用 ES Module { "type": "module" }
                * mv export.js export.cjs
                * mv hello.js hello.cjs
                * mv server.js server.cjs
                * server.cjs 改用 module -> index.js
    * npm install chalk
        * color.js (新版為 ES Module)
            * npm run color
        * color.cjs
    * npm install figlet ora
        * npm uninstall figlet ora
        * npm install --save-dev figlet ora
        * npm install --save-prod figlet ora
        * rm -r node_modules
        * npm install
    * npm install -g nodemon
        * npm run dev
    * env (process.env)
        * NODE_ENV=production node src/server.js
        * NODE_ENV=production npm run start
        * npm run start
        * .env
            * npm install dotenv
              (讓 index.js 支援 .env)
    * args (process.argv)
        * arg.js 
            * npm run arg main -- --port 3002
3. npx
    * npx -v (npm 內建的輔助工具，直接執行 npm 套件，而不用先安裝到全域或本地)
    * npx --help
    * npx cowsay "Hello Node.js"
        * npm list cowsay -g
    * Next.js 全端框架： 
        * npx create-next-app@latest
    * React + Vite 前端框架： 
        * npm create vite@latest my-app -- --template react
        * npx create-vite@latest my-app --template react
4. Git
    * git init
    * .gitignore
        * https://docs.github.com/zh/get-started/git-basics/ignoring-files#further-reading
    * git add .
    * git commit -m "node.js demo"
    * git show / git log
    * 建立 GitHub 儲存庫
        * 請先建立好 GitHub 與本機電腦溝通的 KEY 或 Token
    * 連結遠端儲存庫並 push
