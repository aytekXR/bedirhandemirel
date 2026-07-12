# Yayınlama Rehberi / Deployment Guide

- [🇹🇷 Türkçe — Bedirhan için](#türkçe)
- [🇬🇧 English — for Bedirhan](#english)
- [⚙️ Operator setup (one time, technical)](#operator-setup)

---

<a id="türkçe"></a>

# 🇹🇷 Türkçe — sunucuya hiç girmeden yayınlamak

**Kısa cevap: evet.** Sunucuya bağlanmanıza, terminal kullanmanıza veya şifre girmenize gerek
yok. Tarayıcınızdan **github.com** üzerinde çalışırsınız; sunucu değişikliği kendisi fark eder ve
siteyi birkaç dakika içinde günceller.

Deponuz: **https://github.com/aytekXR/bedirhandemirel**

> ⚠️ Bu depo **herkese açıktır** (public). Yüklediğiniz her şeyi herkes görebilir. Sadece
> yayınlamak istediğiniz işleri koyun — özel dosya, sözleşme, müşteri sırrı koymayın.

## Nasıl çalışır

```
Siz GitHub'da klasör eklersiniz  →  Sunucu 5 dakikada bir kontrol eder
                                 →  Değişiklik görürse siteyi yeniden derler
                                 →  Site güncellenir (~1-2 dakika)
```

Toplam süre: **en fazla 5-7 dakika.**

## Yeni proje ekleme (adım adım, sadece tarayıcı)

Önce projenizi nasıl hazırlayacağınızı okuyun: **[`ADDING-PROJECTS.md`](ADDING-PROJECTS.md)**.
Burada sadece **yayınlama** kısmı var.

1. **https://github.com/aytekXR/bedirhandemirel** adresine gidin ve GitHub hesabınızla giriş yapın.
2. `content` → `projects` klasörüne tıklayın. Mevcut projeleri burada görürsünüz.
3. Sağ üstteki **`Add file`** → **`Upload files`** düğmesine basın.
4. Bilgisayarınızda hazırladığınız **proje klasörünü** (içinde `project.json`, `cover.jpg` ve
   `gallery/` olan klasör) sürükleyip bu sayfaya bırakın. GitHub klasörü olduğu gibi yükler.
5. Sayfanın altındaki kutuya ne yaptığınızı kısaca yazın (örn. `yeni proje: kahve ambalajı`).
6. Yeşil **`Commit changes`** düğmesine basın.
7. **Bitti.** Yaklaşık 5 dakika sonra https://bedirhandemirel.beyondkaira.com adresini açıp
   yenileyin — projeniz orada olacak.

## Yazı düzeltme (tarayıcıdan)

1. Düzeltmek istediğiniz `project.json` dosyasına GitHub'da tıklayın.
2. Sağ üstteki **kalem simgesine** (✏️ Edit) basın.
3. Yazıyı düzeltin. **JSON kurallarına dikkat edin** — virgül ve tırnak hataları siteyi
   bozar (bkz. [`ADDING-PROJECTS.md`](ADDING-PROJECTS.md) bölüm 7).
4. Aşağıdaki **`Commit changes`** düğmesine basın.

## Proje silme (tarayıcıdan)

1. Silmek istediğiniz projenin klasörüne girin.
2. Klasördeki her dosyayı tek tek açıp sağ üstteki **çöp kutusu** simgesiyle silin
   (GitHub web arayüzü klasörü tek seferde silemez; tüm dosyalar silinince klasör de gider).
3. Her silme işleminden sonra **`Commit changes`** deyin.

## Görsel değiştirme

Aynı isimli yeni dosyayı yükleyin (örn. yeni bir `cover.jpg`). GitHub eskisinin üzerine yazar.

## ❗ Bir hata yaparsanız ne olur?

**Site çökmez.** Yükleme sonrası sunucu siteyi yeniden derler; `project.json` bozuksa **derleme
başarısız olur ve sunucu eski, çalışan siteyi yayında tutmaya devam eder.** Yani kırık bir JSON
siteyi asla karartmaz — sadece yeni projeniz görünmez.

Değişikliğiniz 10 dakika sonra hâlâ sitede görünmüyorsa, büyük ihtimalle `project.json` bozuktur.
Dosyayı https://jsonlint.com adresine yapıştırıp kontrol edin, düzeltin ve tekrar commit edin.

---

<a id="english"></a>

# 🇬🇧 English — publishing without touching the server

**Short answer: yes.** You never log into the server, never open a terminal, never type a
password. You work on **github.com** in your browser; the server notices your change by itself
and republishes the site within a few minutes.

Your repository: **https://github.com/aytekXR/bedirhandemirel**

> ⚠️ This repository is **public** — anyone can see everything you upload. Only put work in it
> that you're happy to publish. No private files, contracts, or client secrets.

## How it works

```
You add a folder on GitHub  →  The server checks every 5 minutes
                            →  It sees the change and rebuilds the site
                            →  The site updates (~1-2 minutes)
```

Total: **5–7 minutes at most.**

## Adding a project (browser only)

First read how to prepare the project itself: **[`ADDING-PROJECTS.md`](ADDING-PROJECTS.md)**.
This section is only about **publishing** it.

1. Go to **https://github.com/aytekXR/bedirhandemirel** and sign in.
2. Click into `content` → `projects`.
3. Press **`Add file`** → **`Upload files`** (top right).
4. **Drag your project folder** (the one containing `project.json`, `cover.jpg` and `gallery/`)
   onto the page. GitHub uploads the whole folder as-is.
5. Write a short note at the bottom of the page (e.g. `new project: coffee packaging`).
6. Press the green **`Commit changes`**.
7. **Done.** Wait ~5 minutes, then open https://bedirhandemirel.beyondkaira.com and refresh.

## Editing text (browser only)

1. Click the `project.json` you want to change.
2. Press the **pencil icon** (✏️ Edit) at the top right.
3. Edit the text. **Mind the JSON rules** — a stray comma or a curly quote breaks it
   (see [`ADDING-PROJECTS.md`](ADDING-PROJECTS.md), section 7).
4. Press **`Commit changes`**.

## Removing a project

Open the project's folder, delete each file with the **trash icon** (the GitHub web UI can't
delete a whole folder at once — once every file is gone, the folder disappears too), committing
each time.

## Replacing an image

Upload a new file with the same name (e.g. a new `cover.jpg`). GitHub overwrites the old one.

## ❗ What if you make a mistake?

**The site will not go down.** After each push the server rebuilds; if your `project.json` is
broken, **the build fails and the server keeps serving the previous, working site.** A broken
JSON file can never black out the site — your new project simply won't appear.

If your change still isn't live after 10 minutes, your `project.json` is almost certainly
malformed. Paste it into https://jsonlint.com, fix what it flags, and commit again.

---

<a id="operator-setup"></a>

# ⚙️ Operator setup (one time)

This is for the person with server access, not for Bedirhan.

## Why cron, not systemd

**This box has no password-less sudo**, so a systemd unit cannot be installed by an agent. It
doesn't need one: `brier-web` already runs from the user crontab (`@reboot
/home/aytek/brier-web-start.sh`, whose own comment reads *"no systemd/sudo available on this
box"*). We follow the same, proven pattern — which means **no sudo is required at all**, and it
also closes the "site doesn't survive a reboot" gap that the systemd unit was meant to fix.

`deploy/bedirhan-portfolio.service` is left in the repo for a future box that does have root.

## The two pieces

| File | Job |
|---|---|
| `scripts/serve.sh` | Starts the built site on `:3200`. Idempotent — does nothing if `:3200` is already taken. |
| `scripts/auto-deploy.sh` | Asks GitHub whether `main` moved. If not, exits in milliseconds. If it did: pull → `npm ci` → build → restart. |

### Safety properties (they matter — other people's sites live on this host)

- **It never `pkill`s by name.** Six `next-server` processes run on this box (brier and others);
  `pkill -f next` would take them all down. The script finds the PID listening on `:3200` and
  **refuses to kill it unless that process's `cwd` is `/home/aytek/repo/bedo`.** If something
  else owns `:3200` it aborts and logs, rather than shooting a stranger.
- **It never touches** Caddy, Docker, or any other project's files.
- **A failed build cannot take the site down.** The previous `.next` is copied aside first and
  restored if `npm run build` fails; the old build is restarted and served.
- **`flock`** stops two cron ticks from deploying at once.
- It **hard-resets** to `origin/main` — the server checkout is a mirror of GitHub, never a place
  to edit. Don't commit on the server; it will be discarded.

## Install (no sudo)

```bash
crontab -e
```

Add these two lines (keep the existing brier `@reboot` line):

```cron
@reboot /home/aytek/repo/bedo/scripts/serve.sh
*/5 * * * * /home/aytek/repo/bedo/scripts/auto-deploy.sh
```

- The `@reboot` line makes the site **survive a reboot** — the thing the missing systemd unit
  was blocking.
- The `*/5` line is the auto-publish poller. Change `*/5` to `*/2` for faster publishing, or
  delete it entirely if you'd rather deploy by hand.

Verify:

```bash
crontab -l                        # both lines present, brier's still there
tail -f ~/repo/bedo/deploy.log    # deploy history
```

## Deploying by hand (no cron needed)

If you'd rather not auto-deploy, this is the whole job — pull the repo and republish, on the
server:

```bash
cd ~/repo/bedo && ./scripts/auto-deploy.sh --force
```

It pulls `origin/main`, reinstalls, rebuilds, restarts `:3200`, and waits until the site answers.
Everything it does is logged to `~/repo/bedo/deploy.log`. `npm run deploy` is an alias for it.

To just (re)start the site without pulling anything:

```bash
cd ~/repo/bedo && ./scripts/serve.sh
```

## Still open

`:3200` is reachable from the internet (the app must bind `0.0.0.0`, because the containerized
Caddy reaches it via the public IP). Firewalling it needs real sudo — see `operator-expected.md`
§4. This is the only remaining sudo-gated item.
