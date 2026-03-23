# ⚡ bolt-deploy-cli

Deploy your website to your own server by typing one command.

---

## 🚀 What does this do?

You know how Vercel deploys your website?  
This tool does the same thing.  
But on **YOUR** server.  
And it is **FREE**. 🎉

### 😵 Before this tool

- You had to SSH into server by hand.
- Copy files one by one.
- Restart app yourself.
- 10 steps every time.

### 😎 After this tool

Just type this:

```bash
deploy run production
```

Done.  
Website live in around 30 seconds. ⚡

---

## 📦 Install it

```bash
npm install -g bolt-deploy-cli
```

That is it. ✅  
Now `deploy` command works everywhere on your computer.

---

## 🛠️ Setup your project (do this once)

Go to your project folder:

```bash
cd my-project
```

Run the setup wizard:

```bash
deploy init
```

It will ask you:

- Your server IP (from DigitalOcean / AWS)
- Your SSH key location
- Your domain name
- Your build command

Answer the questions.  
Config file is saved. ✅

---

## 🌍 Deploy your website

```bash
deploy run production
```

What happens automatically:

1. Build your project (`npm run build`)
2. Upload files to your server
3. Install dependencies on server
4. Restart app with PM2
5. Website is LIVE 🎉

---

## 📚 All commands

| Command | What it does |
|---|---|
| `deploy init` | First time setup wizard |
| `deploy run production` | Deploy to production |
| `deploy run staging` | Deploy to staging |
| `deploy run --skip-build` | Deploy without building |
| `deploy rollback` | Oops! Go back to last version |
| `deploy status` | Is my server running? |
| `deploy logs` | Show server logs live |

---

## 📄 deploy.config.json

This file is created by `deploy init`.  
It saves your server details.

Example (with simple comments):

```jsonc
{
  "production": {
    "host": "13.235.243.77", // Your server IP
    "port": 22, // SSH port (usually 22)
    "user": "ubuntu", // Server username
    "sshKey": "~/.ssh/id_rsa", // Path to your private SSH key
    "domain": "myapp.com", // Your live domain
    "buildCmd": "npm run build", // Build command on your laptop
    "localPath": "./dist", // Folder to upload
    "remotePath": "/var/www/myapp", // Folder on server
    "appName": "myapp" // PM2 app name
  },
  "staging": {
    "host": "13.235.243.77",
    "port": 22,
    "user": "ubuntu",
    "sshKey": "~/.ssh/id_rsa",
    "domain": "staging.myapp.com",
    "buildCmd": "npm run build",
    "localPath": "./dist",
    "remotePath": "/var/www/myapp-staging",
    "appName": "myapp-staging"
  }
}
```

---

## ✅ What do you need?

- [ ] A server (DigitalOcean $6/month or AWS Free Tier)
- [ ] Node.js on your computer
- [ ] SSH key (deploy init helps you)
- [ ] PM2 on server:

```bash
sudo npm install -g pm2
```

---

## 🧩 VS Code users

1. Press `Ctrl + Shift + P`
2. Type: `Deploy App`
3. Pick environment
4. Watch logs in Output panel

No terminal needed. 🎉

---

## ⚙️ How it works inside

```text
Your Laptop ──SSH tunnel──► Your Server
     |                           |
deploy run                  Files arrive
     |                           |
Build project              npm install
     |                           |
Upload files               pm2 restart
     |                           |
Done!                      Website LIVE!
```

---

## 🧠 Tech used

- **TypeScript** - Safer code. Fewer bugs.
- **Commander** - Reads CLI commands like `deploy run`.
- **Inquirer** - Nice question wizard in terminal.
- **Node-SSH** - Sends files and runs commands on server.
- **Execa** - Runs build commands cleanly.
- **PM2** - Keeps your app running forever.
- **Chalk + Ora** - Pretty colors and spinners.
- **VS Code Extension API** - Run deploy from VS Code.

---

## 🔮 Coming soon

### Phase 2: Free hosting! 🆓

No server needed.

```bash
deploy run
```

Then live at:

```text
yourname.bolt-deploy.com
```

FREE forever. 🚀

---

## ❤️ Made by

**Maaz Zafar** (`maaz_17` on npm)

- GitHub: [github.com/maazzafar1234/bolt-deploy-cli](https://github.com/maazzafar1234/bolt-deploy-cli)
- npm: [npmjs.com/package/bolt-deploy-cli](https://www.npmjs.com/package/bolt-deploy-cli)
- Live demo: [http://13.235.243.77:3000](http://13.235.243.77:3000)

